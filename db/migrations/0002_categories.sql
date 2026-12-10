-- 0002 · Categorías del catálogo (destacadas + sectores).
INSERT INTO categories (id, name, description, sort_order, is_featured) VALUES
  ('recomendado',       'Recomendado',       'Revisión completa y equipo con historial',        0,  true),
  ('alto-rendimiento',  'Alto rendimiento',  'Retorno objetivo por encima de la media',         1,  true),
  ('energia',           'Energía',           'Solar, eólica y almacenamiento',                 10,  false),
  ('logistica',         'Logística',         'Bodegas, flotas y última milla',                 20,  false),
  ('agro',              'Agro',              'Café, cacao y exportación',                      30,  false),
  ('inmobiliario',      'Inmobiliario',      'Vivienda y renta dolarizada',                    40,  false),
  ('tecnologia',        'Tecnología',        'Software, IA y marketplaces',                    50,  false),
  ('impacto',           'Impacto',           'Educación, clima y comunidad',                   60,  false)
ON CONFLICT (id) DO UPDATE SET
  name = excluded.name,
  description = excluded.description,
  sort_order = excluded.sort_order,
  is_featured = excluded.is_featured;
