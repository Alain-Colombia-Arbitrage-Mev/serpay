-- 0011 · Suscripciones de email marketing capturadas desde los formularios del sitio.
CREATE TABLE IF NOT EXISTS subscriptions (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email           text NOT NULL,
  source          text NOT NULL,
  interest        text,
  consent         boolean NOT NULL DEFAULT true,
  status          text NOT NULL DEFAULT 'active',
  tags            jsonb NOT NULL DEFAULT '[]'::jsonb,
  metadata        jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  unsubscribed_at timestamptz,
  CONSTRAINT subscriptions_status_chk CHECK (status IN ('active', 'unsubscribed')),
  CONSTRAINT subscriptions_source_chk CHECK (source IN ('registro', 'lead', 'proyecto', 'footer', 'presentar', 'contacto', 'pricing')),
  CONSTRAINT subscriptions_email_chk CHECK (position('@' in email) > 1)
);

CREATE UNIQUE INDEX IF NOT EXISTS subscriptions_email_source_key ON subscriptions (lower(email), source);
CREATE INDEX IF NOT EXISTS subscriptions_status_idx ON subscriptions (status, created_at DESC);
COMMENT ON TABLE subscriptions IS 'Email marketing: altas por formulario con consentimiento y bajas.';
