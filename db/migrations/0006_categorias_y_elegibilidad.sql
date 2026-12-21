-- 0006 · Catálogo cerrado a tres categorías y reglas de elegibilidad de proyectos.

-- 1. Categorías del portal (subida de proyectos): solo tres.
DELETE FROM categories WHERE id NOT IN ('real-estate', 'productos-digitales', 'productos-financieros');

INSERT INTO categories (id, name, description, sort_order, is_featured) VALUES
  ('real-estate',           'Real Estate',            'Inmuebles, suelo y renta dolarizada',        10, false),
  ('productos-digitales',   'Productos digitales',    'Software, IA, apps y suscripciones',         20, false),
  ('productos-financieros', 'Productos financieros',  'Crédito, pagos y servicios financieros',     30, false)
ON CONFLICT (id) DO UPDATE SET
  name = excluded.name,
  description = excluded.description,
  sort_order = excluded.sort_order;

-- 2. Categorías de precios: la misma lista cerrada, sin porcentajes aprobados.
DELETE FROM pricing_categories WHERE id IN (
  'energia', 'logistica', 'agro', 'inmobiliario', 'tecnologia', 'mineria', 'impacto', 'otros'
);

INSERT INTO pricing_categories (id, name, icon, sort_order) VALUES
  ('real-estate',           'Real Estate',           'building', 10),
  ('productos-digitales',   'Productos digitales',   'chip',     20),
  ('productos-financieros', 'Productos financieros', 'card',     30)
ON CONFLICT (id) DO UPDATE SET name = excluded.name, icon = excluded.icon, sort_order = excluded.sort_order;

-- 3. Elegibilidad: retorno anual mínimo 20 % y control de cadenas de comida.
ALTER TABLE projects ADD COLUMN IF NOT EXISTS is_food_business boolean NOT NULL DEFAULT false;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS is_chain boolean NOT NULL DEFAULT false;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS locations_count integer NOT NULL DEFAULT 0;

UPDATE projects SET is_food_business = false WHERE is_food_business IS NULL;

-- El retorno objetivo (target_bps) no puede ser menor al 20 % anual.
ALTER TABLE projects DROP CONSTRAINT IF EXISTS projects_min_return_chk;
ALTER TABLE projects ADD CONSTRAINT projects_min_return_chk CHECK (target_bps >= 2000);

-- Un negocio de comida debe declararse como cadena.
ALTER TABLE projects DROP CONSTRAINT IF EXISTS projects_food_chain_chk;
ALTER TABLE projects ADD CONSTRAINT projects_food_chain_chk
  CHECK (is_food_business = false OR (is_chain = true AND locations_count >= 2));
