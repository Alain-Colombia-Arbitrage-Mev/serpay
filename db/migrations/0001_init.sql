-- 0001 · Estructura base del portal de clientes.
-- Diseño: identidades separadas (usuario puede tener email y/o wallet), catálogo de
-- categorías como tabla de referencia, proyectos con reglas de negocio en CHECK,
-- archivos cifrados con clave única de objeto, pagos auditables y bitácora de eventos.

BEGIN;

-- Esquema anterior (vacío) de la primera versión del portal.
DROP TABLE IF EXISTS files, projects, login_tokens, wallet_challenges, users CASCADE;

CREATE TABLE IF NOT EXISTS categories (
  id          text PRIMARY KEY,
  name        text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT '',
  sort_order  integer NOT NULL DEFAULT 0,
  is_featured boolean NOT NULL DEFAULT false
);

COMMENT ON TABLE categories IS 'Catálogo de categorías del portal (destacadas y sectoriales).';

CREATE TABLE IF NOT EXISTS users (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email      text,
  wallet     text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT users_identity_chk CHECK (email IS NOT NULL OR wallet IS NOT NULL)
);

CREATE UNIQUE INDEX IF NOT EXISTS users_email_key ON users (lower(email)) WHERE email IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS users_wallet_key ON users (lower(wallet)) WHERE wallet IS NOT NULL;
COMMENT ON TABLE users IS 'Clientes del portal. La identidad puede ser email, wallet o ambas.';

CREATE TABLE IF NOT EXISTS login_tokens (
  token_hash text PRIMARY KEY,
  email      text NOT NULL,
  expires_at timestamptz NOT NULL,
  used_at    timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT login_tokens_expiry_chk CHECK (expires_at > created_at)
);

CREATE INDEX IF NOT EXISTS login_tokens_email_idx ON login_tokens (lower(email));
CREATE INDEX IF NOT EXISTS login_tokens_expiry_idx ON login_tokens (expires_at);
COMMENT ON TABLE login_tokens IS 'Enlaces mágicos de un solo uso (se guarda el hash, nunca el token).';

CREATE TABLE IF NOT EXISTS wallet_challenges (
  nonce      text PRIMARY KEY,
  address    text NOT NULL,
  message    text NOT NULL,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS wallet_challenges_address_idx ON wallet_challenges (lower(address));
COMMENT ON TABLE wallet_challenges IS 'Retos EIP-191 pendientes de firma para entrar con wallet.';

CREATE TABLE IF NOT EXISTS projects (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  slug          text NOT NULL,
  title         text NOT NULL,
  summary       text NOT NULL DEFAULT '',
  sector        text NOT NULL DEFAULT '',
  country       text NOT NULL DEFAULT '',
  category      text NOT NULL REFERENCES categories(id) ON UPDATE CASCADE,
  status        text NOT NULL DEFAULT 'draft',
  currency      char(3) NOT NULL DEFAULT 'USD',
  soft_cap      bigint NOT NULL,
  hard_cap      bigint NOT NULL,
  target_bps    integer NOT NULL DEFAULT 0,
  term_months   integer NOT NULL DEFAULT 0,
  ticket_min    bigint NOT NULL DEFAULT 0,
  score         smallint NOT NULL DEFAULT 0,
  cover_file_id uuid,
  wrapped_key   text NOT NULL,
  published_at  timestamptz,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT projects_status_chk CHECK (status IN ('draft','pending','paid','published','rejected','archived')),
  CONSTRAINT projects_caps_chk CHECK (soft_cap > 0 AND hard_cap >= soft_cap),
  CONSTRAINT projects_target_chk CHECK (target_bps BETWEEN 0 AND 10000),
  CONSTRAINT projects_term_chk CHECK (term_months BETWEEN 0 AND 240),
  CONSTRAINT projects_score_chk CHECK (score BETWEEN 0 AND 100),
  CONSTRAINT projects_title_chk CHECK (char_length(title) BETWEEN 3 AND 140),
  CONSTRAINT projects_currency_chk CHECK (currency = 'USD'),
  CONSTRAINT projects_slug_key UNIQUE (slug)
);

CREATE INDEX IF NOT EXISTS projects_status_idx ON projects (status, score DESC, created_at DESC);
CREATE INDEX IF NOT EXISTS projects_category_idx ON projects (category, status);
CREATE INDEX IF NOT EXISTS projects_user_idx ON projects (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS projects_published_idx ON projects (published_at) WHERE status = 'published';
COMMENT ON COLUMN projects.target_bps IS 'Retorno objetivo en puntos base (1100 = 11 %).';
COMMENT ON COLUMN projects.ticket_min IS 'Ticket mínimo de participación en centavos de USD.';
COMMENT ON COLUMN projects.wrapped_key IS 'Clave de datos del proyecto cifrada con la clave maestra (base64).';
COMMENT ON COLUMN projects.score IS 'Ranking interno 0-100 para destacar proyectos.';

CREATE TABLE IF NOT EXISTS files (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id   uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  kind         text NOT NULL,
  name         text NOT NULL,
  content_type text NOT NULL,
  size_bytes   bigint NOT NULL,
  object_key   text NOT NULL UNIQUE,
  checksum     text,
  created_at   timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT files_kind_chk CHECK (kind IN ('brochure','video','image')),
  CONSTRAINT files_size_chk CHECK (size_bytes >= 0)
);

CREATE INDEX IF NOT EXISTS files_project_idx ON files (project_id, created_at);
COMMENT ON COLUMN files.object_key IS 'Ruta del objeto cifrado en R2 (nunca la ruta pública del original).';

CREATE TABLE IF NOT EXISTS payments (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id          uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  provider            text NOT NULL DEFAULT 'nowpayments',
  provider_invoice_id text,
  provider_payment_id text,
  amount_cents        bigint NOT NULL,
  currency            char(3) NOT NULL DEFAULT 'USD',
  status              text NOT NULL DEFAULT 'created',
  raw                 jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT payments_status_chk CHECK (status IN ('created','pending','confirmed','failed','expired','refunded')),
  CONSTRAINT payments_amount_chk CHECK (amount_cents > 0)
);

CREATE UNIQUE INDEX IF NOT EXISTS payments_invoice_key ON payments (provider, provider_invoice_id) WHERE provider_invoice_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS payments_project_idx ON payments (project_id, created_at DESC);
COMMENT ON TABLE payments IS 'Facturas del listing fee y su estado final tras el webhook.';

CREATE TABLE IF NOT EXISTS project_events (
  id         bigserial PRIMARY KEY,
  project_id uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  event      text NOT NULL,
  actor      text NOT NULL DEFAULT 'system',
  actor_id   text,
  data       jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS project_events_project_idx ON project_events (project_id, created_at DESC);
COMMENT ON TABLE project_events IS 'Bitácora de lo que pasa con cada proyecto (creación, archivos, pagos, revisión).';

-- updated_at automático
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS users_updated_at ON users;
CREATE TRIGGER users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION set_updated_at();
DROP TRIGGER IF EXISTS projects_updated_at ON projects;
CREATE TRIGGER projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION set_updated_at();
DROP TRIGGER IF EXISTS payments_updated_at ON payments;
CREATE TRIGGER payments_updated_at BEFORE UPDATE ON payments FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Vista del catálogo público
CREATE OR REPLACE VIEW public_projects AS
SELECT id, slug, title, summary, sector, country, category, currency,
       soft_cap, hard_cap, target_bps AS target, term_months, ticket_min AS ticket,
       score, cover_file_id, published_at, created_at, updated_at
FROM projects
WHERE status = 'published';

COMMIT;
