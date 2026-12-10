'use client';

import Icon from './Icon';
import { LISTING_TIERS, usd, usdBand } from '@/lib/listing-tiers';
import { usePlan } from '@/components/portal/plan-context';

const COPY = {
  starter: { name: 'Starter', featured: false },
  growth: { name: 'Growth', featured: true },
  enterprise: { name: 'Enterprise', featured: false },
};

export default function BentoPlans() {
  const { selected, planId, setPlanId } = usePlan();

  return (
    <div>
      <div className="grid gap-3 md:grid-cols-6">
        {LISTING_TIERS.map((t) => {
          const active = selected === t.id;
          const featured = COPY[t.id]?.featured;
          const manual = planId === t.id;
          return (
            <article
              key={t.id}
              className={`relative flex flex-col justify-between rounded-card border p-6 md:col-span-2 transition ${
                active
                  ? 'border-petrol bg-petrol text-white shadow-card'
                  : 'border-line bg-white'
              }`}
            >
              {featured && !active && (
                <span className="absolute right-4 top-4 rounded-full bg-lime px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.06em] text-petrol">
                  Más elegido
                </span>
              )}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className={`text-[12px] font-semibold uppercase tracking-[0.12em] ${active ? 'text-lime' : 'text-muted'}`}>{COPY[t.id]?.name}</p>
                  {active && <span className="rounded-full bg-lime px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.06em] text-petrol">Plan seleccionado</span>}
                </div>
                <p className={`mt-3 font-sans text-4xl font-semibold tracking-tight ${active ? 'text-white' : 'text-petrol'}`}>{usd(t.fee_cents)}</p>
                <p className={`mt-1 text-[13px] ${active ? 'text-[#c6d5d2]' : 'text-muted'}`}>Fee de ingreso · se cobra neto</p>
              </div>
              <dl className={`mt-6 divide-y ${active ? 'divide-white/15' : 'divide-line'}`}>
                <div className="py-2.5">
                  <dt className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${active ? 'text-[#a9c1bd]' : 'text-muted'}`}>Capital objetivo</dt>
                  <dd className={`mt-0.5 text-[15px] font-semibold ${active ? 'text-white' : 'text-petrol'}`}>{usdBand(t)}</dd>
                </div>
                <div className="flex items-center gap-2 py-2.5">
                  <span className={`rounded-md p-1 ${active ? 'bg-white/10 text-lime' : 'bg-inset text-petrol'}`}><Icon name="check" /></span>
                  <dd className={`text-[13px] ${active ? 'text-[#d5e2df]' : 'text-soft'}`}>Costos operativos incluidos</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => setPlanId(manual ? null : t.id)}
                className={`mt-5 h-10 rounded-full border text-[13px] font-semibold transition ${
                  active
                    ? 'border-lime bg-lime text-petrol hover:bg-[#d9f78c]'
                    : 'border-line-strong bg-white text-petrol hover:border-petrol'
                }`}
              >
                {active ? 'Plan seleccionado' : 'Seleccionar plan'}
              </button>
            </article>
          );
        })}

        <article className="rounded-card border border-line bg-white p-5 md:col-span-3">
          <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">Pago único, neto</p>
          <p className="mt-2 text-[14px] text-soft">
            Cobramos el fee del plan tal como se muestra. Los fees de éxito y comisiones se descuentan después, del desembolso efectivo.
          </p>
        </article>
        <article className="rounded-card border border-line bg-white p-5 md:col-span-3">
          <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">Se calcula con tu capital</p>
          <p className="mt-2 text-[14px] text-soft">El formulario sugiere el plan según tu hard cap. Puedes confirmarlo o cambiarlo aquí.</p>
        </article>
      </div>
    </div>
  );
}
