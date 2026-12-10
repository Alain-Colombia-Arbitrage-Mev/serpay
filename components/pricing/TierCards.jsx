import { usd, usdCompact } from '@/lib/pricing-math';

export default function TierCards({ tiers, selectedId, onSelect }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {tiers.map((t) => {
        const active = t.id === selectedId;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onSelect(t.id)}
            aria-pressed={active}
            className={`group rounded-card border p-6 text-left transition duration-200 ${
              active ? 'border-petrol bg-white shadow-card ring-1 ring-petrol' : 'border-line bg-white hover:border-line-strong'
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">{t.name}</p>
              <span className={`h-2.5 w-2.5 rounded-full transition ${active ? 'bg-lime' : 'bg-line'}`} />
            </div>
            <p className="mt-4 font-sans text-3xl font-semibold tabular-nums text-petrol">{usd(t.fee_cents)}</p>
            <p className="mt-1 text-[12px] font-medium uppercase tracking-[0.08em] text-muted">Fee de ingreso</p>
            <p className="mt-5 text-sm text-soft">
              Capital objetivo: <b className="font-semibold text-petrol">{usdCompact(t.min_cents)} – {t.max_cents === null ? 'sin tope' : usdCompact(t.max_cents)}</b>
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-[12px] text-muted">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime" /> Costos operativos incluidos
            </p>
            <span className={`mt-5 inline-flex h-10 items-center rounded-full px-4 text-[13px] font-semibold transition ${
              active ? 'bg-petrol text-white' : 'bg-inset text-petrol group-hover:bg-line'
            }`}>
              {active ? 'Plan seleccionado' : 'Seleccionar plan'}
            </span>
          </button>
        );
      })}
    </div>
  );
}
