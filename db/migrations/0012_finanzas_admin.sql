-- 0012 · Panel de finanzas: pedidos de listing (pagos) y gastos para control de caja.

CREATE TABLE IF NOT EXISTS listing_orders (
  id                  uuid PRIMARY KEY,
  email               text NOT NULL DEFAULT '',
  project             text NOT NULL DEFAULT '',
  category            text NOT NULL DEFAULT '',
  plan_id             text NOT NULL DEFAULT '',
  tier_name           text NOT NULL DEFAULT '',
  fee_cents           bigint NOT NULL DEFAULT 0,
  fee_usd             numeric(12,2) NOT NULL DEFAULT 0,
  status              text NOT NULL DEFAULT 'pending',
  np_status           text NOT NULL DEFAULT 'waiting',
  invoice_id          text,
  invoice_url         text,
  paid_at             timestamptz,
  docs_count          integer NOT NULL DEFAULT 0,
  docs_skipped        jsonb NOT NULL DEFAULT '[]'::jsonb,
  financial_skipped   boolean NOT NULL DEFAULT false,
  real_estate_type    text,
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS listing_orders_status_idx ON listing_orders (status, created_at DESC);
CREATE INDEX IF NOT EXISTS listing_orders_email_idx ON listing_orders (lower(email));

CREATE TABLE IF NOT EXISTS admin_expenses (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  concept       text NOT NULL,
  category      text NOT NULL DEFAULT 'operacion',
  amount_cents  bigint NOT NULL CHECK (amount_cents > 0),
  expense_date  date NOT NULL DEFAULT CURRENT_DATE,
  listing_id    uuid,
  notes         text NOT NULL DEFAULT '',
  created_by    text NOT NULL DEFAULT 'admin',
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS admin_expenses_date_idx ON admin_expenses (expense_date DESC, created_at DESC);
COMMENT ON TABLE listing_orders IS 'Espejo de las solicitudes de listing para reportes y control de caja.';
COMMENT ON TABLE admin_expenses IS 'Gastos internos para el control de caja del equipo.';
