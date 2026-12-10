-- Esquema del portal de clientes en PostgreSQL.
CREATE TABLE IF NOT EXISTS users (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email      text UNIQUE,
  wallet     text UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS login_tokens (
  token_hash text PRIMARY KEY,
  email      text NOT NULL,
  expires_at timestamptz NOT NULL,
  used_at    timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS projects (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  slug          text NOT NULL,
  title         text NOT NULL,
  summary       text NOT NULL DEFAULT '',
  sector        text NOT NULL DEFAULT '',
  country       text NOT NULL DEFAULT '',
  category      text NOT NULL DEFAULT 'recomendado',
  status        text NOT NULL DEFAULT 'draft',
  currency      text NOT NULL DEFAULT 'USD',
  soft_cap      bigint NOT NULL DEFAULT 0,
  hard_cap      bigint NOT NULL DEFAULT 0,
  target        integer NOT NULL DEFAULT 0,
  term_months   integer NOT NULL DEFAULT 0,
  ticket        bigint NOT NULL DEFAULT 0,
  score         integer NOT NULL DEFAULT 0,
  cover_file_id uuid,
  wrapped_key   text NOT NULL,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_projects_status   ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_user     ON projects(user_id);

CREATE TABLE IF NOT EXISTS files (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id   uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  kind         text NOT NULL,
  name         text NOT NULL,
  content_type text NOT NULL,
  size         bigint NOT NULL DEFAULT 0,
  r2_key       text NOT NULL,
  created_at   timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_files_project ON files(project_id);

CREATE TABLE IF NOT EXISTS wallet_challenges (
  nonce      text PRIMARY KEY,
  address    text NOT NULL,
  message    text NOT NULL,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
