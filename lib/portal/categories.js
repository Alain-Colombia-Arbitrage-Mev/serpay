import { query } from '@/lib/db';

export const LISTING_FEE_USD = Number(process.env.LISTING_FEE_USD || 15000);

// Categorías desde la base; si falla la consulta usa este respaldo.
export const FALLBACK_CATEGORIES = [
  { id: 'recomendado', name: 'Recomendado', description: 'Revisión completa y equipo con historial', is_featured: true },
  { id: 'alto-rendimiento', name: 'Alto rendimiento', description: 'Retorno objetivo por encima de la media', is_featured: true },
  { id: 'energia', name: 'Energía', description: 'Solar, eólica y almacenamiento', is_featured: false },
  { id: 'logistica', name: 'Logística', description: 'Bodegas, flotas y última milla', is_featured: false },
  { id: 'agro', name: 'Agro', description: 'Café, cacao y exportación', is_featured: false },
  { id: 'inmobiliario', name: 'Inmobiliario', description: 'Vivienda y renta dolarizada', is_featured: false },
  { id: 'tecnologia', name: 'Tecnología', description: 'Software, IA y marketplaces', is_featured: false },
  { id: 'impacto', name: 'Impacto', description: 'Educación, clima y comunidad', is_featured: false },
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
