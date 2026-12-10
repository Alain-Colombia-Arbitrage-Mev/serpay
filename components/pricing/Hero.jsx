import { Button } from '@/components/portal/ui';

export default function Hero({ onSimulate }) {
  return (
    <section className="border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6 pb-14 pt-16 sm:pt-20">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">Project Economics</p>
        <h1 className="mt-4 max-w-3xl font-sans text-4xl font-semibold leading-[1.08] tracking-tight text-petrol sm:text-5xl">
          Claridad en cada etapa de tu proyecto.
        </h1>
        <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-soft">
          Conoce los costos, la infraestructura y los recursos que respaldan tu levantamiento de capital.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] font-semibold text-petrol">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime" /> Infraestructura operativa incluida
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] font-semibold text-petrol">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime" /> Modelo económico transparente
          </span>
        </div>

        <div className="mt-10">
          <Button size="lg" onClick={onSimulate}>Simular mi proyecto</Button>
        </div>
      </div>
    </section>
  );
}
