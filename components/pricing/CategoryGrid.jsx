import Icon from './Icon';
import { COMMISSION_PENDING_LABEL } from '@/lib/pricing-math';

export default function CategoryGrid({ categories, selectedId, onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {categories.map((c) => {
        const active = c.id === selectedId;
        const bps = c.commission_bps;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelect(c.id)}
            aria-pressed={active}
            className={`flex items-start gap-3 rounded-card border p-4 text-left transition duration-200 ${
              active ? 'border-petrol bg-white shadow-card ring-1 ring-petrol' : 'border-line bg-white hover:border-line-strong'
            }`}
          >
            <span className={`mt-0.5 rounded-lg p-2 ${active ? 'bg-lime text-petrol' : 'bg-inset text-petrol'}`}>
              <Icon name={c.icon} />
            </span>
            <span>
              <span className="block text-[14px] font-semibold text-petrol">{c.name}</span>
              <span className="mt-0.5 block text-[12px] text-muted">
                {bps === null || bps === undefined
                  ? COMMISSION_PENDING_LABEL
                  : `${(Number(bps) / 100).toFixed(2)} % ${c.id === 'real-estate' ? 'sobre desembolsado' : 'sobre levantado'}`}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
