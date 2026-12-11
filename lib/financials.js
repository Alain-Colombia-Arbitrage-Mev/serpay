// Perfil financiero de proyectos no inmobiliarios (productos digitales y financieros).
export const STAGES = [
  { id: 'idea', name: 'Idea / validación' },
  { id: 'mvp', name: 'MVP sin ingresos' },
  { id: 'traccion', name: 'Tracción temprana' },
  { id: 'crecimiento', name: 'Crecimiento' },
  { id: 'escala', name: 'Escala' },
];
export const BUSINESS_MODELS = [
  { id: 'suscripcion', name: 'Suscripción (SaaS)' },
  { id: 'transaccional', name: 'Transaccional / comisión' },
  { id: 'marketplace', name: 'Marketplace' },
  { id: 'licencias', name: 'Licencias / enterprise' },
  { id: 'fintech', name: 'Fintech / servicios financieros' },
  { id: 'otro', name: 'Otro' },
];

const num = (v) => Number(String(v ?? '').replace(/[^\d.]/g, ''));

export function runwayMonths(cash, burn) {
  const c = num(cash), b = num(burn);
  if (!(c > 0) || !(b > 0)) return null;
  return Math.round((c / b) * 10) / 10;
}
export function ltvCac(ltv, cac) {
  const l = num(ltv), c = num(cac);
  if (!(l > 0) || !(c > 0)) return null;
  return Math.round((l / c) * 10) / 10;
}

export function validateFinancial(f = {}) {
  if (!STAGES.some((s) => s.id === f.stage)) return { ok: false, error: 'etapa', message: 'Elige la etapa actual del negocio.' };
  if (!BUSINESS_MODELS.some((b) => b.id === f.business_model)) return { ok: false, error: 'modelo', message: 'Elige el modelo de negocio.' };
  if (String(f.plan_summary || '').trim().length < 60) {
    return { ok: false, error: 'plan', message: 'El business plan debe tener al menos 60 caracteres: problema, solución, cliente y monetización.' };
  }
  if (String(f.use_of_funds || '').trim().length < 40) {
    return { ok: false, error: 'uso', message: 'Describe el uso de fondos con al menos 40 caracteres.' };
  }
  const cash = num(f.cash);
  const burn = num(f.burn);
  if (!(cash > 0)) return { ok: false, error: 'caja', message: 'Indica la caja disponible en USD.' };
  if (!(burn > 0)) return { ok: false, error: 'burn', message: 'Indica el burn mensual en USD.' };
  const margin = num(f.gross_margin);
  if (f.gross_margin !== undefined && f.gross_margin !== '' && (margin < 0 || margin > 100)) {
    return { ok: false, error: 'margen', message: 'El margen bruto debe estar entre 0 y 100 %.' };
  }
  const growth = num(f.growth_mom);
  if (f.growth_mom !== undefined && f.growth_mom !== '' && growth > 1000) {
    return { ok: false, error: 'crecimiento', message: 'Revisa el crecimiento mensual.' };
  }
  for (const k of ['mrr', 'customers', 'cac', 'ltv', 'churn']) {
    if (f[k] !== undefined && f[k] !== '' && num(f[k]) < 0) return { ok: false, error: k, message: 'Revisa las métricas financieras (no pueden ser negativas).' };
  }
  if (num(f.churn) > 100) return { ok: false, error: 'churn', message: 'El churn no puede superar 100 %.' };
  return { ok: true };
}

// Documentación obligatoria para proyectos que no son Real Estate.
export const FINANCIAL_DOCS = [
  { id: 'business_plan', group: 'Business plan', name: 'Business plan completo (problema, solución, mercado, modelo)', required: false },
  { id: 'projections', group: 'Business plan', name: 'Proyecciones financieras a 24–36 meses (modelo)', required: false },
  { id: 'unit_economics', group: 'Business plan', name: 'Unit economics: CAC, LTV, margen y churn', required: false },
  { id: 'pitch_deck', group: 'Business plan', name: 'Pitch deck ejecutivo', required: false },
  { id: 'kyc_emisor', group: 'Legal', name: 'KYC/KYB del fundador o empresa', required: true },
];
