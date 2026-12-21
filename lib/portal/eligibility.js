// Reglas de elegibilidad del catálogo de proyectos.
export const ALLOWED_CATEGORIES = ['real-estate', 'productos-digitales', 'productos-financieros', 'colegios', 'clinicas', 'ong'];
export const MIN_RETURN_BPS = 2000; // 20 % anual mínimo
export const MIN_CHAIN_LOCATIONS = 2;

export const CATEGORY_OPTIONS = [
  { id: 'real-estate', name: 'Real Estate', description: 'Inmuebles, suelo y renta dolarizada' },
  { id: 'productos-digitales', name: 'Productos digitales', description: 'Software, IA, apps y suscripciones' },
  { id: 'productos-financieros', name: 'Productos financieros', description: 'Crédito, pagos y servicios financieros' },
  { id: 'colegios', name: 'Colegios', description: 'Infraestructura, operación y proyectos educativos' },
  { id: 'clinicas', name: 'Clínicas', description: 'Salud, infraestructura y servicios clínicos' },
  { id: 'ong', name: 'ONG', description: 'Programas sociales, impacto y fundaciones' },
];

export const FOOD_OPTIONS = [
  { id: 'no', name: 'No es un negocio de comida' },
  { id: 'chain', name: 'Sí, es una cadena (2 o más locales)' },
  { id: 'independent', name: 'Sí, es un local independiente' },
];

// Devuelve { ok } o { ok:false, error, message } con un mensaje para la persona.
export function checkEligibility({ categoryId, targetBps, foodType, locationsCount }) {
  if (!ALLOWED_CATEGORIES.includes(categoryId)) {
    return {
      ok: false,
      error: 'categoria_no_permitida',
      message: 'El catálogo solo acepta Real Estate, Productos digitales, Productos financieros, Colegios, Clínicas y ONG.',
    };
  }
  const target = Number(targetBps);
  if (!Number.isFinite(target) || target < MIN_RETURN_BPS) {
    return {
      ok: false,
      error: 'retorno_minimo',
      message: 'El interés anual mínimo aceptado es del 20 %. Ajusta el retorno estimado para continuar.',
    };
  }
  const isFood = foodType === 'chain' || foodType === 'independent';
  const isChain = foodType === 'chain';
  const locations = Number(locationsCount || 0);
  if (isFood && (!isChain || locations < MIN_CHAIN_LOCATIONS)) {
    return {
      ok: false,
      error: 'comida_sin_cadena',
      message: 'No aceptamos restaurantes ni negocios de comida rápida independientes. Solo cadenas con 2 o más locales.',
    };
  }
  return { ok: true, isFood, isChain, locations };
}
