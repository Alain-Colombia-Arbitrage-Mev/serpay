import Icon from './Icon';

export default function CommissionChart({ categories }) {
  const rows = (categories || []).map((c) => ({
    ...c,
    pct: c.commission_bps === null || c.commission_bps === undefined ? null : Number(c.commission_bps) / 100,
  }));
  const max = Math.max(30, ...rows.map((r) => r.pct || 0));

  const meta = {
    'real-estate': { icon: 'building', color: '#103d40', note: 'Sobre capital desembolsado · 2–4 etapas' },
    'productos-digitales': { icon: 'chip', color: '#ccf36b', note: 'Sobre capital levantado' },
    'productos-financieros': { icon: 'card', color: '#90aaa4', note: 'Sobre capital levantado · riesgo de crash' },
    colegios: { icon: 'users', color: '#17564f', note: 'Sector educativo · comisión por definir' },
    clinicas: { icon: 'shield', color: '#2f6f68', note: 'Sector salud · comisión por definir' },
    ong: { icon: 'heart', color: '#6f8f88', note: 'Impacto social · comisión por definir' },
  };

  return (
    <div className="rounded-card border border-line bg-white p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-petrol">Comisión de Inkuby por categoría</h3>
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">% aprobado</span>
      </div>
      <ul className="mt-5 grid list-none gap-4 pl-0">
        {rows.map((r) => {
          const m = meta[r.id] || { icon: 'dots', color: '#103d40', note: '' };
          return (
            <li key={r.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
              <span className="rounded-lg bg-inset p-2 text-petrol"><Icon name={m.icon} /></span>
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[14px] font-semibold text-petrol">{r.name}</p>
                  <p className="text-[11px] text-muted">{m.note}</p>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-inset">
                  <span
                    className="block h-full rounded-full transition-all duration-200"
                    style={{ width: `${r.pct === null ? 0 : Math.max(6, (r.pct / max) * 100)}%`, backgroundColor: m.color }}
                  />
                </div>
              </div>
              <p className="w-16 text-right font-sans text-[22px] font-semibold tabular-nums text-petrol">
                {r.pct === null ? '—' : `${r.pct.toFixed(r.pct % 1 === 0 ? 0 : 1)} %`}
              </p>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-[12px] text-muted">Los productos financieros se cobran al 8 % por el riesgo de crash del mercado.</p>
    </div>
  );
}
