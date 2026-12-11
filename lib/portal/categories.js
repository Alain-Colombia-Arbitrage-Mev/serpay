import { query } from '@/lib/db';

export const LISTING_FEE_USD = Number(process.env.LISTING_FEE_USD || 15000);

// Categorías desde la base; si falla la consulta usa este respaldo.
export const FALLBACK_CATEGORIES = [
  { id: 'real-estate', name: 'Real Estate', description: 'Inmuebles, suelo y renta dolarizada', is_featured: false },
  { id: 'productos-digitales', name: 'Productos digitales', description: 'Software, IA, apps y suscripciones', is_featured: false },
  { id: 'productos-financieros', name: 'Productos financieros', description: 'Crédito, pagos y servicios financieros', is_featured: false },
  { id: 'colegios', name: 'Colegios', description: 'Infraestructura, operación y proyectos educativos', is_featured: false },
  { id: 'clinicas', name: 'Clínicas', description: 'Salud, infraestructura y servicios clínicos', is_featured: false },
  { id: 'ong', name: 'ONG', description: 'Programas sociales, impacto y fundaciones', is_featured: false },
];

export async function listCategories() {
  try {
    const { rows } = await query(
      `select id, name, description, is_featured from categories order by sort_order, name`
    );
    return rows.length ? rows : FALLBACK_CATEGORIES;
  } catch {
    return FALLBACK_CATEGORIES;
  }
}

export const CATEGORY_LABEL = Object.fromEntries(FALLBACK_CATEGORIES.map((c) => [c.id, c.name]));
