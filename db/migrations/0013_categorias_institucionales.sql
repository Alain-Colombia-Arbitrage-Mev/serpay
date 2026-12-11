-- 0013 · Categorías institucionales: colegios, clínicas y ONG.
INSERT INTO categories (id, name, description, sort_order, is_featured) VALUES
  ('colegios', 'Colegios', 'Infraestructura, operación y proyectos educativos', 40, false),
  ('clinicas', 'Clínicas', 'Salud, infraestructura y servicios clínicos', 50, false),
  ('ong', 'ONG', 'Programas sociales, impacto y fundaciones', 60, false)
ON CONFLICT (id) DO UPDATE SET
  name = excluded.name,
  description = excluded.description,
  sort_order = excluded.sort_order;

INSERT INTO pricing_categories (id, name, icon, sort_order, commission_bps) VALUES
  ('colegios', 'Colegios', 'users', 40, NULL),
  ('clinicas', 'Clínicas', 'shield', 50, NULL),
  ('ong', 'ONG', 'heart', 60, NULL)
ON CONFLICT (id) DO UPDATE SET
  name = excluded.name,
  icon = excluded.icon,
  sort_order = excluded.sort_order;

-- El registro acepta ahora instituciones además de persona y empresa.
ALTER TABLE registrations DROP CONSTRAINT IF EXISTS registrations_kind_chk;
ALTER TABLE registrations ADD CONSTRAINT registrations_kind_chk
  CHECK (kind IN ('person', 'company', 'colegio', 'clinica', 'ong'));
