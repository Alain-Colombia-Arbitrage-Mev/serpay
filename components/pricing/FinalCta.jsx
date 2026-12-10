import { Button } from '@/components/portal/ui';

export default function FinalCta({ authenticated, categoryId, targetCents }) {
  const params = new URLSearchParams();
  if (targetCents) params.set('capital', String(Math.round(targetCents / 100)));
  if (categoryId) params.set('category', categoryId);
  const mainHref = authenticated ? `/panel/nuevo?${params.toString()}` : `/presentar-proyecto?${params.toString()}`;

  return (
    <section className="border-t border-line bg-petrol">
      <div className="mx-auto max-w-6xl px-6 py-16 text-center">
        <h2 className="font-sans text-3xl font-semibold tracking-tight text-white sm:text-4xl">El siguiente paso para tu proyecto.</h2>
        <p className="mx-auto mt-3 max-w-xl text-[15px] text-white/70">Conoce las condiciones económicas aplicables a tu proyecto.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button as="a" href={mainHref} variant="accent" size="lg">Iniciar evaluación</Button>
          <Button as="a" href="/#contacto" variant="ghost" size="lg" className="border-white/20 bg-transparent text-white hover:border-white">Hablar con un especialista</Button>
        </div>
      </div>
    </section>
  );
}
