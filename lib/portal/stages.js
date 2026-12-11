// Desembolsos por etapas para proyectos de Real Estate.
export const MIN_STAGES = 2;
export const MAX_STAGES = 4;

export function normalizeStages(categoryId, stages) {
  if (categoryId !== 'real-estate') return { ok: true, stages: [] };
  const list = Array.isArray(stages) ? stages : [];
  if (list.length < MIN_STAGES || list.length > MAX_STAGES) {
    return {
      ok: false,
      error: 'etapas_invalidas',
      message: 'Real Estate requiere entre 2 y 4 etapas de desembolso.',
    };
  }
  const cleaned = list.map((s) => ({
    name: String(s?.name || '').trim().slice(0, 80) || 'Etapa',
    percent: Math.round(Number(s?.percent || 0)),
  }));
  for (const s of cleaned) {
    if (!Number.isFinite(s.percent) || s.percent <= 0 || s.percent > 99) {
      return { ok: false, error: 'etapas_invalidas', message: 'Cada etapa debe tener entre 1 % y 99 %.' };
    }
  }
  const total = cleaned.reduce((acc, s) => acc + s.percent, 0);
  if (total !== 100) {
    return { ok: false, error: 'etapas_invalidas', message: `Las etapas deben sumar 100 % (ahora suman ${total} %).` };
  }
  return { ok: true, stages: cleaned };
}

export function defaultStages(count = 4) {
  const n = Math.max(MIN_STAGES, Math.min(MAX_STAGES, count));
  const base = Math.floor(100 / n);
  const rest = 100 - base * n;
  return Array.from({ length: n }, (_, i) => ({
    name: `Desembolso ${i + 1}`,
    percent: base + (i < rest ? 1 : 0),
  }));
}
