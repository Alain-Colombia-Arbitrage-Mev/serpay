-- 0007 · Cerrar también las categorías de precios a las tres del catálogo.
DELETE FROM pricing_categories
WHERE id NOT IN ('real-estate', 'productos-digitales', 'productos-financieros');
