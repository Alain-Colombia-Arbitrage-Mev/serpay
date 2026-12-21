-- 0008 · Comisión de Real Estate (5 %), desembolsos por etapas y registro de personas/empresas.

-- Comisión aprobada para Real Estate: 5 % sobre el capital desembolsado.
UPDATE pricing_categories
SET commission_bps = 500, updated_at = now()
WHERE id = 'real-estate';

-- Etapas de desembolso (2 a 4) para proyectos de Real Estate.
ALTER TABLE projects ADD COLUMN IF NOT EXISTS disbursement_stages jsonb NOT NULL DEFAULT '[]'::jsonb;

-- Registro de personas y empresas con datos internacionales y contacto.
CREATE TABLE IF NOT EXISTS registrations (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind          text NOT NULL,
  full_name     text,
  company_name  text,
  tax_id        text,
  country       text NOT NULL DEFAULT '',
  address       text NOT NULL DEFAULT '',
  city          text NOT NULL DEFAULT '',
  postal_code   text NOT NULL DEFAULT '',
  phone         text NOT NULL DEFAULT '',
  email         text NOT NULL,
  whatsapp      text NOT NULL DEFAULT '',
  telegram      text NOT NULL DEFAULT '',
  interest      text NOT NULL DEFAULT '',
  consent       boolean NOT NULL DEFAULT false,
  created_at    timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT registrations_kind_chk CHECK (kind IN ('person', 'company')),
  CONSTRAINT registrations_email_chk CHECK (position('@' in email) > 1)
);

CREATE INDEX IF NOT EXISTS registrations_created_idx ON registrations (created_at DESC);
CREATE INDEX IF NOT EXISTS registrations_email_idx ON registrations (lower(email));
COMMENT ON TABLE registrations IS 'Altas de personas y empresas (datos internacionales + WhatsApp/Telegram).';
