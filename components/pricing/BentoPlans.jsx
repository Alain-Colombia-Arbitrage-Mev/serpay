import Icon from './Icon';

const PLANS = [
  { id: 'starter', name: 'Starter', fee: '$5,000', band: '$1M – $5M', featured: false },
  { id: 'growth', name: 'Growth', fee: '$15,000', band: '$5M – $15M', featured: true },
  { id: 'enterprise', name: 'Enterprise', fee: '$20,000', band: '$15M – $20M', featured: false },
];

export default function BentoPlans() {
  return (
    <div className="grid gap-3 md:grid-cols-6">
      {PLANS.map((p) => (
        <article
          key={p.id}
          className={`relative flex flex-col justify-between rounded-card border p-6 md:col-span-2 ${
            p.featured
              ? 'border-petrol bg-petrol text-white shadow-card'
              : 'border-line bg-white'
          }`}
        >
          {p.featured && (
            <span className="absolute right-4 top-4 rounded-full bg-lime px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.06em] text-petrol">
              Más elegido
            </span>
          )}
          <div>
            <p className={`text-[12px] font-semibold uppercase tracking-[0.12em] ${p.featured ? 'text-lime' : 'text-muted'}`}>{p.name}</p>
            <p className={`mt-3 font-sans text-4xl font-semibold tracking-tight ${p.featured ? 'text-white' : 'text-petrol'}`}>{p.fee}</p>
            <p className={`mt-1 text-[13px] ${p.featured ? 'text-[#c6d5d2]' : 'text-muted'}`}>Fee de ingreso</p>
          </div>
          <dl className={`mt-6 divide-y ${p.featured ? 'divide-white/15' : 'divide-line'}`}>
            <div className="py-2.5">
              <dt className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${p.featured ? 'text-[#a9c1bd]' : 'text-muted'}`}>Capital objetivo</dt>
              <dd className={`mt-0.5 text-[15px] font-semibold ${p.featured ? 'text-white' : 'text-petrol'}`}>{p.band}</dd>
            </div>
            <div className="flex items-center gap-2 py-2.5">
              <span className={`rounded-md p-1 ${p.featured ? 'bg-white/10 text-lime' : 'bg-inset text-petrol'}`}><Icon name="check" /></span>
              <dd className={`text-[13px] ${p.featured ? 'text-[#d5e2df]' : 'text-soft'}`}>Costos operativos incluidos</dd>
            </div>
          </dl>
        </article>
      ))}

      <article className="rounded-card border border-line bg-white p-5 md:col-span-3">
        <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">Pago único</p>
        <p className="mt-2 text-[14px] text-soft">Un solo pago por proyecto, en la criptomoneda que elijas dentro de NOWPayments.</p>
      </article>
      <article className="rounded-card border border-line bg-white p-5 md:col-span-3">
        <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">Se calcula con tu capital</p>
        <p className="mt-2 text-[14px] text-soft">El formulario detecta tu rango automáticamente. Fuera de $1M–$20M evaluamos tu caso a medida.</p>
      </article>
    </div>
  );
}
