import { Button } from '@/components/portal/ui';
import { usdCompact } from '@/lib/pricing-math';

export default function Hero({ onSimulate, tiers }) {
  const minFee = tiers && tiers.length ? Math.min(...tiers.map((t) => Number(t.fee_cents))) : 1000000;
  return (
    <section className="border-b border-line bg-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-16 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">Project Economics</p>
          <h1 className="mt-4 max-w-2xl font-sans text-4xl font-semibold leading-[1.05] tracking-tight text-petrol sm:text-5xl">
            Tu proyecto, en números claros.
          </h1>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-soft">
            Qué cuesta entrar, qué comisión se aplica y cuánto capital queda para ejecutar.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={onSimulate}>Simular mi proyecto</Button>
            <span className="text-[13px] text-muted">Infraestructura operativa incluida</span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ['Fee de entrada', `Desde ${usdCompact(minFee)}`, 'Según el capital objetivo'],
            ['Comisión', '5 % · 30 % · 8 %', 'Por categoría de proyecto'],
            ['Desembolsos', '2 – 4 etapas', 'Real Estate, por avance de obra'],
            ['Pay-out', 'Vault o internacional', 'Enviamos el capital recaudado'],
          ].map(([k, v, hint]) => (
            <div key={k} className="rounded-card border border-line bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">{k}</p>
              <p className="mt-1 font-sans text-[18px] font-semibold tracking-tight text-petrol">{v}</p>
              <p className="mt-0.5 text-[12px] text-muted">{hint}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
