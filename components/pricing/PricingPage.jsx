'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { MIN_CAPITAL_CENTS, MAX_CAPITAL_CENTS, tierFor, feeFromCapital as resolveFeeFromCapital, simulate, usdCompact } from '@/lib/pricing-math';
import Hero from './Hero';
import TierCards from './TierCards';
import CategoryGrid from './CategoryGrid';
import Infrastructure from './Infrastructure';
import { Simulator, BreakdownBar } from './Calculator';
import Trust from './Trust';
import FinalCta from './FinalCta';

function Section({ id, eyebrow, title, description, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-14">
      <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 max-w-3xl font-sans text-2xl font-semibold tracking-tight text-petrol sm:text-3xl">{title}</h2>
      {description && <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-soft">{description}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Skeleton() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse px-6 py-16">
      <div className="h-3 w-32 rounded bg-line" />
      <div className="mt-4 h-10 w-2/3 rounded bg-line" />
      <div className="mt-3 h-4 w-1/2 rounded bg-line" />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((i) => <div key={i} className="h-56 rounded-card border border-line bg-white" />)}
      </div>
    </div>
  );
}

export default function PricingPage() {
  const [pricing, setPricing] = useState(null);
  const [error, setError] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [categoryId, setCategoryId] = useState('');
  const [targetCents, setTargetCents] = useState(800_000_000); // $8M por defecto
  const [expectedCents, setExpectedCents] = useState(800_000_000);
  const [feeDiscounted, setFeeDiscounted] = useState(false);
  const simulatorRef = useRef(null);

  useEffect(() => {
    let alive = true;
    Promise.all([
      fetch('/api/portal/pricing').then((r) => r.json()),
      fetch('/api/portal/auth/me').then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ])
      .then(([config, me]) => {
        if (!alive) return;
        if (config.error) throw new Error(config.error);
        setPricing(config);
        setAuthenticated(Boolean(me && (me.email || me.wallet)));
        setCategoryId((current) => current || (config.categories[0] && config.categories[0].id) || '');
        setFeeDiscounted(resolveFeeFromCapital(config.settings));
      })
      .catch(() => alive && setError('No pudimos cargar la configuración económica.'));
    return () => { alive = false; };
  }, []);

  const tier = useMemo(() => (pricing ? tierFor(pricing.tiers, targetCents) : null), [pricing, targetCents]);
  const simulation = useMemo(() => (pricing ? simulate({
    tiers: pricing.tiers,
    categories: pricing.categories,
    settings: pricing.settings,
    categoryId,
    targetCents,
    expectedCents,
    feeFromCapital: feeDiscounted,
  }) : null), [pricing, categoryId, targetCents, expectedCents, feeDiscounted]);

  if (error) {
    return <div className="mx-auto max-w-2xl px-6 py-24 text-center text-sm text-muted">{error}</div>;
  }
  if (!pricing) return <Skeleton />;

  const scrollToSimulator = () => simulatorRef.current && simulatorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <main className="bg-paper">
      <Hero onSimulate={scrollToSimulator} />

      <Section
        id="planes"
        eyebrow="Costos de ingreso"
        title="Un fee de entrada según el tamaño de tu levantamiento."
        description="La diferenciación es por volumen de capital objetivo. Los costos operativos están incluidos en el modelo."
      >
        <TierCards
          tiers={pricing.tiers}
          selectedId={tier ? tier.id : ''}
          onSelect={(id) => {
            const t = pricing.tiers.find((x) => x.id === id);
            if (!t) return;
            const next = Math.max(Number(t.min_cents), Math.min(Number(t.max_cents || MAX_CAPITAL_CENTS) - 1, 800_000_000));
            setTargetCents(next);
            setExpectedCents(next);
          }}
        />
        <p className="mt-4 text-[12px] text-muted">
          Proyectos fuera de los rangos ({usdCompact(MIN_CAPITAL_CENTS)} – {usdCompact(MAX_CAPITAL_CENTS)}) requieren una evaluación personalizada.
        </p>
      </Section>

      <Section
        id="categorias"
        eyebrow="Categorías"
        title="El porcentaje depende del tipo de proyecto."
        description="Se calcula sobre el capital efectivamente levantado. Las tarifas por categoría se configuran desde administración."
      >
        <CategoryGrid categories={pricing.categories} selectedId={categoryId} onSelect={setCategoryId} />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-card border border-line bg-white p-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Real Estate</p>
            <p className="mt-1 text-[13px] text-soft">
              Comisión del 5 % sobre el capital desembolsado, con liberación por etapas (2 o 4 según el avance del proyecto).
            </p>
          </div>
          <div className="rounded-card border border-line bg-white p-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Desembolsos</p>
            <p className="mt-1 text-[13px] text-soft">
              Enviamos el capital recaudado a tu vault o mediante pay-out internacional, siempre ligado a las etapas acordadas.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="infraestructura"
        eyebrow="Infraestructura operativa"
        title="Todo lo que incluye el modelo económico."
        description="Custodia, cumplimiento, distribución y operación financiera: servicios incluidos, no cargos adicionales."
      >
        <Infrastructure />
      </Section>

      <section ref={simulatorRef} id="simulador" className="border-y border-line bg-white/60">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent">Simulador</p>
          <h2 className="mt-3 max-w-3xl font-sans text-2xl font-semibold tracking-tight text-petrol sm:text-3xl">
            Calcula el costo total y el capital neto de tu proyecto.
          </h2>
          <div className="mt-8">
            <Simulator
              pricing={pricing}
              result={simulation}
              categoryId={categoryId}
              setCategoryId={setCategoryId}
              targetCents={targetCents}
              setTargetCents={setTargetCents}
              expectedCents={expectedCents}
              setExpectedCents={setExpectedCents}
              feeFromCapital={feeDiscounted}
              setFeeFromCapital={setFeeDiscounted}
            />
          </div>
        </div>
      </section>

      <Section
        id="distribucion"
        eyebrow="Desglose financiero"
        title="Dónde va cada dólar del capital levantado."
        description="Los costos operativos no se descuentan aparte. El fee solo se descuenta si eliges pagarlo desde el capital."
      >
        <BreakdownBar result={simulation} />
      </Section>

      <Section
        id="confianza"
        eyebrow="Transparencia"
        title="Controles que respaldan cada operación."
        description="Información verificable. Ninguna de estas capas garantiza el capital ni elimina el riesgo."
      >
        <Trust />
      </Section>

      <FinalCta authenticated={authenticated} categoryId={categoryId} targetCents={targetCents} />
    </main>
  );
}
