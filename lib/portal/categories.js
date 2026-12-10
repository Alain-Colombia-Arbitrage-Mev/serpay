export const CATEGORIES = [
  { id: 'recomendado', name: 'Recomendado', hint: 'Revisión completa y equipo con historial' },
  { id: 'alto-rendimiento', name: 'Alto rendimiento', hint: 'Retorno objetivo por encima de la media' },
  { id: 'energia', name: 'Energía', hint: 'Solar, eólica y almacenamiento' },
  { id: 'logistica', name: 'Logística', hint: 'Bodegas, flotas y última milla' },
  { id: 'agro', name: 'Agro', hint: 'Café, cacao y exportación' },
  { id: 'inmobiliario', name: 'Inmobiliario', hint: 'Vivienda y renta dolarizada' },
  { id: 'tecnologia', name: 'Tecnología', hint: 'Software, IA y marketplaces' },
  { id: 'impacto', name: 'Impacto', hint: 'Educación, clima y comunidad' },
];

export const STATUS = ['draft', 'pending', 'paid', 'published'];
export const LISTING_FEE_USD = Number(process.env.LISTING_FEE_USD || 15000);

export const CATEGORY_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.name]));
