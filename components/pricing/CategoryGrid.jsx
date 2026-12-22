import Icon from './Icon';
import { COMMISSION_PENDING_LABEL } from '@/lib/pricing-math';

const META = {
  'real-estate': { icon: 'building', risk: 'Riesgo medio' },
  'productos-digitales': { icon: 'chip', risk: 'Riesgo medio' },
  'productos-financieros': { icon: 'card', risk: 'Riesgo de crash' },
  'colegios': { icon: 'users', risk: 'Educación' },
  'clinicas': { icon: 'shield', risk: 'Salud' },
  'ong': { icon: 'heart', risk: 'Impacto social' },
};

export default function CategoryGrid({ categories, selectedId, onSelect }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {categories.map((c) => {
        const active = c.id === selectedId;
        const pct = c.commission_bps === null || c.commission_bps === undefined ? null : Number(c.commission_bps) / 100;
        const m = META[c.id] || { icon: 'dots', risk: '' };
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelect(c.id)}
            aria-pressed={active}
            className={`group rounded-card border p-5 text-left transition duration-200 ${
              active ? 'border-petrol bg-white shadow-card ring-1 ring-petrol' : 'border-line bg-white hover:border-line-strong'
            }`}
          >
            <div className="flex items-start justify-between">
              <span className={`rounded-lg p-2 ${active ? 'bg-lime text-petrol' : 'bg-inset text-petrol'}`}><Icon name={m.icon} /></span>
              <span className="rounded-full bg-inset px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-muted">{m.risk}</span>
            </div>
            <p className="mt-4 font-sans text-3xl font-semibold tabular-nums text-petrol">
              {pct === null ? <span className="text-[16px] font-semibold">Personalizada</span> : `${pct.toFixed(pct % 1 === 0 ? 0 : 1)} %`}
            </p>
            <p className="mt-1 text-[13px] font-semibold text-petrol">{c.name}</p>
            <p className="mt-0.5 text-[12px] text-muted">{pct === null ? COMMISSION_PENDING_LABEL : c.id === 'real-estate' ? 'sobre desembolsado' : 'sobre levantado'}</p>
          </button>
        );
      })}
    </div>
  );
}
