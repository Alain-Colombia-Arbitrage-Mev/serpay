-- 0004 · Economía de proyectos: tramos de fee, categorías y configuración administrable.
CREATE TABLE IF NOT EXISTS pricing_tiers (
  id          text PRIMARY KEY,
  name        text NOT NULL,
  min_cents   bigint NOT NULL,
  max_cents   bigint,
  fee_cents   bigint NOT NULL,
  sort_order  integer NOT NULL DEFAULT 0,
  active      boolean NOT NULL DEFAULT true,
  updated_at  timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT pricing_tiers_range_chk CHECK (max_cents IS NULL OR max_cents > min_cents),
  CONSTRAINT pricing_tiers_fee_chk CHECK (fee_cents >= 0)
);

CREATE TABLE IF NOT EXISTS pricing_categories (
  id             text PRIMARY KEY,
  name           text NOT NULL,
  icon           text NOT NULL DEFAULT '',
  commission_bps integer,
  sort_order     integer NOT NULL DEFAULT 0,
  active         boolean NOT NULL DEFAULT true,
  updated_at     timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT pricing_categories_bps_chk CHECK (commission_bps IS NULL OR commission_bps BETWEEN 0 AND 10000)
);

CREATE TABLE IF NOT EXISTS pricing_settings (
  key        text PRIMARY KEY,
  value      jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS pricing_audit (
  id         bigserial PRIMARY KEY,
  actor      text NOT NULL DEFAULT 'admin',
  actor_id   text,
  action     text NOT NULL,
  entity     text NOT NULL,
  entity_id  text,
  before     jsonb,
  after      jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS pricing_audit_created_idx ON pricing_audit (created_at DESC);

INSERT INTO pricing_tiers (id, name, min_cents, max_cents, fee_cents, sort_order) VALUES
  ('starter',    'Starter',    100000000,  500000000,  500000,  0),
  ('growth',     'Growth',     500000000, 1500000000, 1500000,  1),
  ('enterprise', 'Enterprise', 1500000000, 2000000000, 2000000,  2)
ON CONFLICT (id) DO NOTHING;

INSERT INTO pricing_categories (id, name, icon, sort_order) VALUES
  ('real-estate',   'Real Estate',        'building', 10),
  ('energia',       'Energía',            'bolt',     20),
  ('tecnologia',    'Tecnología',         'chip',     30),
  ('infraestructura','Infraestructura',   'bridge',   40),
  ('agroindustria', 'Agroindustria',      'leaf',     50),
  ('fintech',       'Fintech',            'card',     60),
  ('mineria',       'Minería',            'pick',     70),
  ('impacto',       'Impacto social',     'heart',    80),
  ('otros',         'Otros',              'dots',     90)
ON CONFLICT (id) DO NOTHING;

INSERT INTO pricing_settings (key, value) VALUES
  ('fee_timing', 'null'::jsonb),
  ('vault_insurance', '{"status":"pending","text":""}'::jsonb),
  ('fees_disclaimer', '"Las tarifas de ingreso están sujetas a confirmación por el equipo de inkuby."'::jsonb)
ON CONFLICT (key) DO NOTHING;
