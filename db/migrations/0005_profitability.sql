-- 0005 · Costos internos de operación y rentabilidad por proyecto (solo admin).
ALTER TABLE projects ADD COLUMN IF NOT EXISTS commission_bps_override integer;

CREATE TABLE IF NOT EXISTS pricing_service_costs (
  id           text PRIMARY KEY,
  group_key    text NOT NULL,
  group_name   text NOT NULL,
  service      text NOT NULL,
  cost_cents   bigint NOT NULL DEFAULT 0,
  notes        text,
  sort_order   integer NOT NULL DEFAULT 0,
  updated_at   timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT pricing_service_costs_cost_chk CHECK (cost_cents >= 0)
);

CREATE TABLE IF NOT EXISTS project_economics (
  project_id               uuid PRIMARY KEY REFERENCES projects(id) ON DELETE CASCADE,
  raised_cents             bigint NOT NULL DEFAULT 0,
  direct_costs_cents       bigint NOT NULL DEFAULT 0,
  commercial_costs_cents   bigint NOT NULL DEFAULT 0,
  third_party_costs_cents  bigint NOT NULL DEFAULT 0,
  commission_bps_override  integer,
  notes                    text,
  updated_at               timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT project_economics_values_chk CHECK (
    raised_cents >= 0 AND direct_costs_cents >= 0 AND commercial_costs_cents >= 0 AND third_party_costs_cents >= 0
  ),
  CONSTRAINT project_economics_bps_chk CHECK (commission_bps_override IS NULL OR commission_bps_override BETWEEN 0 AND 10000)
);

CREATE INDEX IF NOT EXISTS project_economics_project_idx ON project_economics (project_id);

INSERT INTO pricing_service_costs (id, group_key, group_name, service, sort_order) VALUES
  ('custodia:admin',        'custodia',      'Custodia y seguridad',            'Administración del Vault', 10),
  ('custodia:infra',        'custodia',      'Custodia y seguridad',            'Infraestructura del Vault', 20),
  ('custodia:seguro',       'custodia',      'Custodia y seguridad',            'Seguro del Vault', 30),
  ('custodia:auditoria',    'custodia',      'Custodia y seguridad',            'Auditoría de Smart Contracts', 40),
  ('custodia:ciberseg',     'custodia',      'Custodia y seguridad',            'Ciberseguridad y monitoreo', 50),
  ('cumplimiento:kyc',      'cumplimiento',  'Evaluación y cumplimiento',       'KYC: verificación de identidad', 60),
  ('cumplimiento:kyb',      'cumplimiento',  'Evaluación y cumplimiento',       'KYB: verificación empresarial', 70),
  ('cumplimiento:aml',      'cumplimiento',  'Evaluación y cumplimiento',       'AML: prevención de lavado', 80),
  ('cumplimiento:dd',       'cumplimiento',  'Evaluación y cumplimiento',       'Due diligence del proyecto', 90),
  ('cumplimiento:ia',       'cumplimiento',  'Evaluación y cumplimiento',       'Análisis de riesgo con IA', 100),
  ('cumplimiento:financiera','cumplimiento', 'Evaluación y cumplimiento',       'Auditoría financiera', 110),
  ('marketing:red',         'marketing',     'Marketing y distribución',        'Marketing a la red de Inkuby', 120),
  ('marketing:embudos',     'marketing',     'Marketing y distribución',        'Embudos de captación y conversión', 130),
  ('marketing:comisiones',  'marketing',     'Marketing y distribución',        'Comisiones de la red comercial', 140),
  ('operaciones:pagos',     'operaciones',   'Administración y operaciones',    'Pagos administrativos', 150),
  ('operaciones:proceso',   'operaciones',   'Administración y operaciones',    'Procesamiento de utilidades', 160),
  ('operaciones:distrib',   'operaciones',   'Administración y operaciones',    'Distribución de utilidades', 170)
ON CONFLICT (id) DO NOTHING;
