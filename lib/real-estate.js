// Catálogo y validación de proyectos inmobiliarios tokenizables (RWA).
export const RE_TYPES = [
  { id: 'oficinas', name: 'Oficinas' },
  { id: 'casas', name: 'Casas' },
  { id: 'bodegas', name: 'Bodegas / industriales' },
  { id: 'consultorios', name: 'Consultorios' },
  { id: 'residencial', name: 'Residencial (apartamentos)' },
  { id: 'locales', name: 'Locales comerciales' },
  { id: 'mixto', name: 'Uso mixto' },
  { id: 'terreno', name: 'Terreno / suelo' },
];
export const RE_STATUS = [
  { id: 'en_operacion', name: 'En operación (genera renta)' },
  { id: 'en_construccion', name: 'En construcción' },
  { id: 'remodelacion', name: 'En remodelación' },
  { id: 'preventa', name: 'En preventa' },
];
export const TOKEN_TYPES = [
  { id: 'renta', name: 'Token de renta (ingresos por arriendo)' },
  { id: 'fraccionamiento', name: 'Fraccionamiento de propiedad' },
  { id: 'flipping', name: 'Flipping inmobiliario (compra–reforma–venta)' },
];
export const CHAINS = [
  { id: 'ethereum', name: 'Ethereum' },
  { id: 'polygon', name: 'Polygon' },
  { id: 'bitcoin', name: 'Bitcoin / Lightning' },
];
export const DISTRIBUTIONS = [
  { id: 'mensual', name: 'Mensual' },
  { id: 'trimestral', name: 'Trimestral' },
  { id: 'anual', name: 'Anual' },
];

export const DOC_IDS = [
  'escritura', 'certificado', 'identidad', 'poder', 'avalúo', 'planos', 'uso_suelo',
  'estados', 'arriendo', 'presupuesto', 'seguro', 'vehiculo', 'token_terms', 'kyc',
  // documentación general para proyectos no inmobiliarios
  'pitch_deck', 'financieros', 'kyc_emisor', 'business_plan', 'projections', 'unit_economics',
];

const num = (v) => Number(String(v ?? '').replace(/[^\d.]/g, ''));
const has = (v) => String(v ?? '').trim().length > 0;

// Documentación requerida según el tipo de inmueble, estado y flipping.
export function requiredDocs(re = {}) {
  const docs = [
    { id: 'escritura', group: 'Legal', name: 'Escritura / título de propiedad', required: true },
    { id: 'certificado', group: 'Legal', name: 'Certificado de libertad y gravámenes', required: true },
    { id: 'identidad', group: 'Legal', name: 'Documento de identidad del titular o representante legal', required: true },
    { id: 'poder', group: 'Legal', name: 'Poder de representación (si es empresa)', required: has(re.owner_kind) && re.owner_kind === 'company' },
    { id: 'avalúo', group: 'Técnico', name: 'Avalúo comercial del inmueble', required: true },
    { id: 'planos', group: 'Técnico', name: 'Planos y licencia de construcción', required: ['en_construccion', 'remodelacion', 'preventa'].includes(re.status) },
    { id: 'uso_suelo', group: 'Técnico', name: 'Certificado de uso de suelo', required: true },
    { id: 'estados', group: 'Financiero', name: 'Estados financieros (últimos 2 años)', required: re.status === 'en_operacion' },
    { id: 'arriendo', group: 'Financiero', name: 'Contrato de arrendamiento vigente', required: re.status === 'en_operacion' && re.token_type === 'renta' },
    { id: 'presupuesto', group: 'Financiero', name: 'Presupuesto de obra / reforma', required: ['en_construccion', 'remodelacion'].includes(re.status) || re.flipping === 'si' },
    { id: 'seguro', group: 'Financiero', name: 'Póliza de seguro del inmueble', required: false },
    { id: 'vehiculo', group: 'Tokenización', name: 'Estructura legal del vehículo (SPV / fideicomiso)', required: true },
    { id: 'token_terms', group: 'Tokenización', name: 'Términos de la tokenización y distribución', required: true },
    { id: 'kyc', group: 'Tokenización', name: 'KYC/KYB del emisor', required: true },
  ];
  return docs;
}

export function validateRealEstate(re = {}) {
  if (!RE_TYPES.some((t) => t.id === re.type)) {
    return { ok: false, error: 'tipo_inmueble', message: 'Elige el tipo de inmueble que estás construyendo o tokenizando.' };
  }
  if (String(re.address || '').trim().length < 8) {
    return { ok: false, error: 'direccion', message: 'Escribe la dirección completa del inmueble.' };
  }
  if (String(re.city || '').trim().length < 2) {
    return { ok: false, error: 'ciudad', message: 'Escribe la ciudad del inmueble.' };
  }
  if (!has(re.status) || !RE_STATUS.some((s) => s.id === re.status)) {
    return { ok: false, error: 'estado_inmueble', message: 'Elige el estado del inmueble (en operación, construcción, remodelación o preventa).' };
  }
  if (['casas', 'residencial', 'consultorios', 'oficinas', 'bodegas', 'locales', 'mixto'].includes(re.type)) {
    if (num(re.units) < 1) {
      return { ok: false, error: 'unidades', message: 'Indica cuántas unidades tiene el inmueble.' };
    }
  }
  if (['casas', 'residencial'].includes(re.type) && num(re.bedrooms) < 1) {
    return { ok: false, error: 'habitaciones', message: 'Indica la cantidad de habitaciones por unidad.' };
  }
  if (num(re.m2_built) < 1) {
    return { ok: false, error: 'metros', message: 'Indica los metros cuadrados construidos.' };
  }
  if (num(re.appraisal) < 1) {
    return { ok: false, error: 'avaluo', message: 'Indica el avalúo comercial del inmueble en USD.' };
  }
  if (num(re.max_investors) < 2 || num(re.max_investors) > 10000) {
    return { ok: false, error: 'max_inversionistas', message: 'El máximo de inversionistas por propiedad debe estar entre 2 y 10.000.' };
  }
  if (!has(re.token_type) || !TOKEN_TYPES.some((t) => t.id === re.token_type)) {
    return { ok: false, error: 'token', message: 'Elige el tipo de token (renta, fraccionamiento o flipping).' };
  }
  if (!has(re.chain) || !CHAINS.some((c) => c.id === re.chain)) {
    return { ok: false, error: 'red', message: 'Elige la red para el token (Ethereum, Polygon o Bitcoin).' };
  }
  if (num(re.num_tokens) < 1) {
    return { ok: false, error: 'tokens', message: 'Indica cuántos tokens se emitirán.' };
  }
  if (num(re.token_price) < 1) {
    return { ok: false, error: 'precio_token', message: 'Indica el precio por token en USD.' };
  }
  if (num(re.min_investment) < 1) {
    return { ok: false, error: 'inversion_minima', message: 'Indica la inversión mínima por inversionista.' };
  }
  if (!DISTRIBUTIONS.some((d) => d.id === re.distribution)) {
    return { ok: false, error: 'distribucion', message: 'Elige la frecuencia de distribución (mensual, trimestral o anual).' };
  }
  if (re.flipping === 'si') {
    if (num(re.flip_buy_price) < 1) return { ok: false, error: 'flip_compra', message: 'Indica el precio de compra del inmueble para el flipping.' };
    if (num(re.flip_renovation) < 0) return { ok: false, error: 'flip_reforma', message: 'Indica el presupuesto de reforma.' };
    if (num(re.flip_months) < 1) return { ok: false, error: 'flip_meses', message: 'Indica el horizonte del flipping en meses.' };
    if (num(re.flip_target_sale) <= num(re.flip_buy_price) + num(re.flip_renovation)) {
      return { ok: false, error: 'flip_venta', message: 'El precio objetivo de venta debe superar la compra más la reforma.' };
    }
  }
  if (num(re.monthly_rent) < 0) return { ok: false, error: 'renta', message: 'Revisa la renta mensual.' };
  if (re.occupancy !== undefined && re.occupancy !== '' && (num(re.occupancy) < 0 || num(re.occupancy) > 100)) {
    return { ok: false, error: 'ocupacion', message: 'La ocupación debe estar entre 0 y 100 %.' };
  }
  return { ok: true };
}
