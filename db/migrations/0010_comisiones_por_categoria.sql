-- 0010 · Comisiones aprobadas por categoría.
-- Real Estate ya estaba en 5 % (500 bps). Productos digitales 30 %, productos financieros 8 %.
UPDATE pricing_categories SET commission_bps = 3000, updated_at = now() WHERE id = 'productos-digitales';
UPDATE pricing_categories SET commission_bps = 800, updated_at = now() WHERE id = 'productos-financieros';
