'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { api } from '@/lib/portal';
import { Button, Card, Field, Input, Textarea } from './ui';
import { CATEGORY_OPTIONS, FOOD_OPTIONS, MIN_RETURN_BPS, checkEligibility } from '@/lib/portal/eligibility';

const STEPS = [
  { id: 'category', label: 'Categoría' },
  { id: 'eligibility', label: 'Negocio y retorno' },
  { id: 'details', label: 'Datos' },
  { id: 'review', label: 'Revisión' },
];

const EMPTY = {
  category: '',
  target: '',
  food_type: 'no',
  locations_count: '',
  title: '',
  summary: '',
  sector: '',
  country: '',
  soft_cap: '',
  hard_cap: '',
  ticket: '',
  term_months: '',
};

const DRAFT_KEY = 'inkuby_wizard_v1';
const usd = (v) => Math.round(Number(String(v).replace(/[^\d.]/g, '') || 0) * 100);

function StepDots({ index }) {
  return (
    <ol className="flex list-none flex-wrap gap-2 pl-0" aria-label="Pasos del formulario">
      {STEPS.map((s, i) => {
        const state = i < index ? 'done' : i === index ? 'current' : 'todo';
        return (
          <li key={s.id} aria-current={state === 'current' ? 'step' : undefined} className="flex items-center gap-2">
            <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold ${
              state === 'done' ? 'bg-petrol text-white' : state === 'current' ? 'bg-lime text-petrol' : 'bg-inset text-muted'
            }`}>{state === 'done' ? '✓' : i + 1}</span>
            <span className={`text-[12px] font-semibold ${state === 'current' ? 'text-petrol' : 'text-muted'}`}>{s.label}</span>
            {i < STEPS.length - 1 && <span className="mx-1 h-px w-5 bg-line" aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  );
}

export default function ProjectWizard() {
  const [index, setIndex] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [pricing, setPricing] = useState(null);

  // Borrador local: recargar la página no pierde lo avanzado.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setForm({ ...EMPTY, ...parsed.form });
        setIndex(Math.min(Number(parsed.index) || 0, STEPS.length - 1));
      }
    } catch {}
    api('/api/pricing').then(setPricing).catch(() => {});
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify({ form, index }));
    } catch {}
  }, [form, index]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const eligibility = useMemo(
    () => checkEligibility({
      categoryId: form.category,
      targetBps: Math.round(Number(form.target || 0) * 100),
      foodType: form.food_type,
      locationsCount: Number(form.locations_count || 0),
    }),
    [form.category, form.target, form.food_type, form.locations_count]
  );

  const tier = useMemo(() => {
    if (!pricing) return null;
    const soft = usd(form.soft_cap);
    return (pricing.tiers || []).find(
      (t) => soft >= Number(t.min_cents) && (t.max_cents === null || soft < Number(t.max_cents))
    ) || null;
  }, [pricing, form.soft_cap]);

  const stepValid = useMemo(() => {
    if (index === 0) return Boolean(form.category);
    if (index === 1) return eligibility.ok;
    if (index === 2) {
      const soft = usd(form.soft_cap);
      const hard = usd(form.hard_cap);
      return form.title.trim().length >= 3 && form.summary.trim().length >= 20 && Boolean(form.country.trim()) && soft > 0 && hard >= soft;
    }
    return eligibility.ok;
  }, [index, form, eligibility]);

  function next() {
    setError('');
    if (!stepValid) {
      setError(
        index === 0 ? 'Elige una de las tres categorías del catálogo.'
          : index === 1 ? (eligibility.message || 'Revisa las condiciones de elegibilidad.')
          : index === 2 ? 'Completa el nombre, un resumen de al menos 20 caracteres, el país y los caps (hard cap ≥ soft cap).'
          : 'Revisa la información antes de continuar.'
      );
      return;
    }
    setIndex((i) => Math.min(i + 1, STEPS.length - 1));
  }

  function back() {
    setError('');
    setIndex((i) => Math.max(0, i - 1));
  }

  async function submit() {
    setBusy(true);
    setError('');
    try {
      const project = await api('/api/projects', {
        method: 'POST',
        body: JSON.stringify({
          title: form.title,
          summary: form.summary,
          sector: form.sector,
          country: form.country,
          category: form.category,
          target: Math.round(Number(form.target) * 100),
          term_months: Number(form.term_months || 0),
          soft_cap: usd(form.soft_cap),
          hard_cap: usd(form.hard_cap),
          ticket: usd(form.ticket),
          food_type: form.food_type,
          locations_count: Number(form.locations_count || 0),
        }),
      });
      window.localStorage.removeItem(DRAFT_KEY);
      window.location.href = `/panel/proyecto/${project.id}`;
    } catch (err) {
      setError(err.data?.message || err.data?.error || 'No pudimos crear el proyecto. Revisa los datos e inténtalo de nuevo.');
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-accent">Nuevo proyecto</p>
          <h1 className="mt-1 font-sans text-3xl font-semibold tracking-tight text-petrol">Sube tu proyecto en 4 pasos</h1>
          <p className="mt-1 text-sm text-muted">Se guarda como borrador en este navegador mientras avanzas.</p>
        </div>
        <Button as="a" href="/panel" variant="ghost" size="sm">Salir</Button>
      </div>

      <div className="mt-6"><StepDots index={index} /></div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-inset" role="progressbar" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={index + 1}>
        <span className="block h-full rounded-full bg-lime transition-all duration-200" style={{ width: `${((index + 1) / STEPS.length) * 100}%` }} />
      </div>

      <Card className="mt-6 p-6">
        {index === 0 && (
          <fieldset className="m-0 border-0 p-0">
            <legend className="p-0 text-[15px] font-semibold text-petrol">¿En qué categoría encaja tu proyecto?</legend>
            <p className="mt-1 text-[13px] text-muted">El catálogo está cerrado a estas tres categorías.</p>
            <div className="mt-4 grid gap-3">
              {CATEGORY_OPTIONS.map((c) => (
                <label key={c.id} className={`flex cursor-pointer items-start gap-3 rounded-card border p-4 transition ${
                  form.category === c.id ? 'border-petrol bg-white shadow-card ring-1 ring-petrol' : 'border-line bg-white hover:border-line-strong'
                }`}>
                  <input type="radio" name="category" value={c.id} checked={form.category === c.id} onChange={set('category')} className="mt-1 h-4 w-4 accent-[#103d40]" />
                  <span>
                    <span className="block text-[15px] font-semibold text-petrol">{c.name}</span>
                    <span className="block text-[13px] text-muted">{c.description}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {index === 1 && (
          <div className="grid gap-5">
            <Field id="target" label="Interés anual estimado (%)" hint="Mínimo aceptado: 20 % anual. Los proyectos por debajo no entran al catálogo.">
              <Input id="target" inputMode="decimal" value={form.target} onChange={set('target')} placeholder="20" />
            </Field>
            <Field id="food_type" label="¿Es un restaurante o negocio de comida?">
              <div className="grid gap-2">
                {FOOD_OPTIONS.map((f) => (
                  <label key={f.id} className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-[14px] ${
                    form.food_type === f.id ? 'border-petrol bg-white' : 'border-line bg-white'
                  }`}>
                    <input type="radio" name="food_type" value={f.id} checked={form.food_type === f.id} onChange={set('food_type')} className="h-4 w-4 accent-[#103d40]" />
                    <span className={f.id === 'independent' ? 'text-muted' : 'text-petrol'}>{f.name}</span>
                  </label>
                ))}
              </div>
            </Field>
            {form.food_type === 'chain' && (
              <Field id="locations_count" label="Número de locales de la cadena" hint="Solo aceptamos cadenas con 2 o más locales.">
                <Input id="locations_count" inputMode="numeric" value={form.locations_count} onChange={set('locations_count')} placeholder="2" />
              </Field>
            )}
            {!eligibility.ok && (
              <p className="rounded-card border border-line bg-warning-soft p-4 text-[13px] font-medium text-warning">{eligibility.message}</p>
            )}
            {eligibility.ok && Number(form.target) >= MIN_RETURN_BPS / 100 && (
              <p className="rounded-card border border-line bg-white p-4 text-[13px] text-accent">Cumple las condiciones del catálogo.</p>
            )}
          </div>
        )}

        {index === 2 && (
          <div className="grid gap-5">
            <Field id="title" label="Nombre del proyecto">
              <Input id="title" value={form.title} onChange={set('title')} placeholder="Parque Solar Atacama II" maxLength={140} />
            </Field>
            <Field id="summary" label="Resumen (una o dos frases)">
              <Textarea id="summary" rows={3} value={form.summary} onChange={set('summary')} placeholder="Planta de 12 MW con contrato de venta de energía a 10 años." maxLength={600} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="country" label="País">
                <Input id="country" value={form.country} onChange={set('country')} placeholder="Chile" />
              </Field>
              <Field id="sector" label="Sector (opcional)">
                <Input id="sector" value={form.sector} onChange={set('sector')} placeholder="Energía" />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="soft_cap" label="Soft cap (USD)">
                <Input id="soft_cap" inputMode="decimal" value={form.soft_cap} onChange={set('soft_cap')} placeholder="1200000" />
              </Field>
              <Field id="hard_cap" label="Hard cap (USD)">
                <Input id="hard_cap" inputMode="decimal" value={form.hard_cap} onChange={set('hard_cap')} placeholder="2400000" />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="ticket" label="Ticket mínimo (USD)">
                <Input id="ticket" inputMode="decimal" value={form.ticket} onChange={set('ticket')} placeholder="250" />
              </Field>
              <Field id="term_months" label="Plazo (meses)">
                <Input id="term_months" inputMode="numeric" value={form.term_months} onChange={set('term_months')} placeholder="48" />
              </Field>
            </div>
          </div>
        )}

        {index === 3 && (
          <div>
            <h2 className="text-[15px] font-semibold text-petrol">Revisa antes de crear</h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                ['Categoría', CATEGORY_OPTIONS.find((c) => c.id === form.category)?.name || '—'],
                ['Interés anual', `${Number(form.target || 0).toFixed(2)} %`],
                ['Comida', FOOD_OPTIONS.find((f) => f.id === form.food_type)?.name || '—'],
                ['Nombre', form.title],
                ['País', form.country],
                ['Resumen', form.summary],
                ['Soft cap', `$${Number(form.soft_cap || 0).toLocaleString('en-US')}`],
                ['Hard cap', `$${Number(form.hard_cap || 0).toLocaleString('en-US')}`],
                ['Ticket mínimo', `$${Number(form.ticket || 0).toLocaleString('en-US')}`],
                ['Plazo', `${form.term_months || 0} meses`],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg border border-line bg-white p-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">{k}</dt>
                  <dd className="mt-1 text-[14px] font-medium text-petrol">{v || '—'}</dd>
                </div>
              ))}
            </dl>
            {tier && (
              <p className="mt-4 rounded-card border border-line bg-white p-4 text-[13px] text-soft">
                Por el tamaño del levantamiento, el fee de ingreso corresponde a <b className="text-petrol">{tier.name}</b>: ${(Number(tier.fee_cents) / 100).toLocaleString('en-US')}.
              </p>
            )}
            <p className="mt-3 text-[12px] text-muted">Al crear el borrador podrás subir el brochure y los vídeos, y pagar el listing fee.</p>
          </div>
        )}

        {error && <p className="mt-4 rounded-lg bg-white p-3 text-[13px] text-danger" role="alert">{error}</p>}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Button variant="ghost" onClick={back} disabled={index === 0 || busy}>Atrás</Button>
          {index < STEPS.length - 1 ? (
            <Button onClick={next} disabled={!stepValid}>Continuar</Button>
          ) : (
            <Button variant="accent" onClick={submit} disabled={busy || !eligibility.ok}>{busy ? 'Creando…' : 'Crear proyecto y continuar'}</Button>
          )}
        </div>
      </Card>
    </div>
  );
}
