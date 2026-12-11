'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { api } from '@/lib/portal';
import { Button, Card, Field, Input, Notice, Textarea } from './ui';
import { CATEGORY_OPTIONS, FOOD_OPTIONS, MIN_RETURN_BPS, checkEligibility } from '@/lib/portal/eligibility';
import { MAX_STAGES, MIN_STAGES, defaultStages, normalizeStages } from '@/lib/portal/stages';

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
  stages: [],
};

const DRAFT_KEY = 'inkuby_wizard_v2';
const usd = (v) => Math.round(Number(String(v).replace(/[^\d.]/g, '') || 0) * 100);
const stepList = (category) => {
  const base = [{ id: 'category', label: 'Categoría' }, { id: 'eligibility', label: 'Negocio y retorno' }];
  if (category === 'real-estate') base.push({ id: 'stages', label: 'Desembolsos' });
  base.push({ id: 'details', label: 'Datos' }, { id: 'review', label: 'Revisión' });
  return base;
};

function Progress({ steps, index }) {
  return (
    <div>
      <ol className="flex list-none flex-wrap gap-2 pl-0" aria-label="Pasos del formulario">
        {steps.map((s, i) => {
          const state = i < index ? 'done' : i === index ? 'current' : 'todo';
          return (
            <li key={s.id} aria-current={state === 'current' ? 'step' : undefined} className="flex items-center gap-2">
              <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold ${
                state === 'done' ? 'bg-petrol text-white' : state === 'current' ? 'bg-lime text-petrol' : 'bg-inset text-muted'
              }`}>{state === 'done' ? '✓' : i + 1}</span>
              <span className={`text-[12px] font-semibold ${state === 'current' ? 'text-petrol' : 'text-muted'}`}>{s.label}</span>
              {i < steps.length - 1 && <span className="mx-1 h-px w-5 bg-line" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-inset" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={index + 1}>
        <span className="block h-full rounded-full bg-lime transition-all duration-200" style={{ width: `${((index + 1) / steps.length) * 100}%` }} />
      </div>
    </div>
  );
}

export default function ProjectWizard() {
  const [index, setIndex] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [pricing, setPricing] = useState(null);

  const steps = useMemo(() => stepList(form.category), [form.category]);
  const isInstitution = ['colegios', 'clinicas', 'ong'].includes(form.category);
  const current = steps[Math.min(index, steps.length - 1)];

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setForm({ ...EMPTY, ...parsed.form });
        setIndex(Math.min(Number(parsed.index) || 0, 3));
      }
    } catch {}
    api('/api/portal/pricing').then(setPricing).catch(() => {});
  }, []);

  useEffect(() => {
    try { window.localStorage.setItem(DRAFT_KEY, JSON.stringify({ form, index })); } catch {}
  }, [form, index]);

  // Al cambiar de categoría el número de pasos puede cambiar.
  useEffect(() => {
    setIndex((i) => Math.min(i, steps.length - 1));
  }, [steps.length]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const setStr = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const eligibility = useMemo(
    () => checkEligibility({
      categoryId: form.category,
      targetBps: Math.round(Number(form.target || 0) * 100),
      foodType: isInstitution ? 'no' : form.food_type,
      locationsCount: Number(form.locations_count || 0),
    }),
    [form.category, form.target, form.food_type, form.locations_count]
  );

  const stageCheck = useMemo(() => normalizeStages(form.category, form.stages), [form.category, form.stages]);

  const tier = useMemo(() => {
    if (!pricing) return null;
    const soft = usd(form.soft_cap);
    return (pricing.tiers || []).find((t) => soft >= Number(t.min_cents) && (t.max_cents === null || soft < Number(t.max_cents))) || null;
  }, [pricing, form.soft_cap]);

  const realEstateBps = pricing ? (pricing.categories || []).find((c) => c.id === 'real-estate')?.commission_bps : null;

  const stepValid = useMemo(() => {
    if (!current) return false;
    if (current.id === 'category') return Boolean(form.category);
    if (current.id === 'eligibility') return eligibility.ok;
    if (current.id === 'stages') return stageCheck.ok;
    if (current.id === 'details') {
      const soft = usd(form.soft_cap);
      const hard = usd(form.hard_cap);
      return form.title.trim().length >= 3 && form.summary.trim().length >= 20 && Boolean(form.country.trim()) && soft > 0 && hard >= soft;
    }
    return eligibility.ok && stageCheck.ok;
  }, [current, form, eligibility, stageCheck]);

  const stepError = useCallback((id) => {
    if (id === 'category') return 'Elige una de las tres categorías del catálogo.';
    if (id === 'eligibility') return eligibility.message || 'Revisa las condiciones de elegibilidad.';
    if (id === 'stages') return stageCheck.message || 'Define entre 2 y 4 etapas que sumen 100 %.';
    if (id === 'details') return 'Completa el nombre, un resumen de al menos 20 caracteres, el país y los caps (hard cap ≥ soft cap).';
    return 'Revisa la información antes de continuar.';
  }, [eligibility, stageCheck]);

  function next() {
    setError('');
    if (!stepValid) { setError(stepError(current.id)); return; }
    setIndex((i) => Math.min(i + 1, steps.length - 1));
  }

  function back() {
    setError('');
    setIndex((i) => Math.max(0, i - 1));
  }

  function chooseCategory(id) {
    setForm((f) => ({
      ...f,
      category: id,
      stages: id === 'real-estate' && f.stages.length === 0 ? defaultStages(4) : id === 'real-estate' ? f.stages : [],
    }));
  }

  function setStageCount(count) {
    setForm((f) => ({ ...f, stages: defaultStages(count) }));
  }

  function updateStage(i, key, value) {
    setForm((f) => {
      const stages = f.stages.map((s, j) => (j === i ? { ...s, [key]: value } : s));
      return { ...f, stages };
    });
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
          food_type: isInstitution ? 'no' : form.food_type,
          locations_count: Number(form.locations_count || 0),
          stages: form.category === 'real-estate' ? form.stages.map((s) => ({ name: s.name, percent: Number(s.percent) })) : [],
        }),
      });
      window.localStorage.removeItem(DRAFT_KEY);
      window.location.href = `/panel/proyecto/${project.id}`;
    } catch (err) {
      setError(err.data?.message || err.data?.error || 'No pudimos crear el proyecto. Revisa los datos e inténtalo de nuevo.');
      setBusy(false);
    }
  }

  const stageTotal = (form.stages || []).reduce((acc, s) => acc + Number(s.percent || 0), 0);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-accent">Nuevo proyecto</p>
          <h1 className="mt-1 font-sans text-3xl font-semibold tracking-tight text-petrol">Sube tu proyecto paso a paso</h1>
          <p className="mt-1 text-sm text-muted">Guardamos tu avance en este navegador. Puedes volver cuando quieras.</p>
        </div>
        <Button as="a" href="/panel" variant="ghost" size="sm">Salir</Button>
      </div>

      <div className="mt-6"><Progress steps={steps} index={Math.min(index, steps.length - 1)} /></div>

      <Card className="mt-6 p-6">
        {current?.id === 'category' && (
          <fieldset className="m-0 border-0 p-0">
            <legend className="p-0 text-[15px] font-semibold text-petrol">¿En qué categoría encaja tu proyecto?</legend>
            <p className="mt-1 text-[13px] text-muted">El catálogo está cerrado a estas tres categorías.</p>
            <div className="mt-4 grid gap-3">
              {CATEGORY_OPTIONS.map((c) => (
                <label key={c.id} className={`flex cursor-pointer items-start gap-3 rounded-card border p-4 transition ${
                  form.category === c.id ? 'border-petrol bg-white shadow-card ring-1 ring-petrol' : 'border-line bg-white hover:border-line-strong'
                }`}>
                  <input type="radio" name="category" value={c.id} checked={form.category === c.id} onChange={() => chooseCategory(c.id)} className="mt-1 h-4 w-4 accent-[#103d40]" />
                  <span>
                    <span className="block text-[15px] font-semibold text-petrol">{c.name}</span>
                    <span className="block text-[13px] text-muted">{c.description}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {current?.id === 'eligibility' && (
          <div className="grid gap-5">
            <Field id="target" label="Interés anual estimado (%)" hint="Mínimo aceptado: 20 % anual. Los proyectos por debajo no entran al catálogo.">
              <Input id="target" inputMode="decimal" value={form.target} onChange={set('target')} placeholder="20" />
            </Field>
            {!isInstitution && (
              <>
                <Field id="food_type" label="¿Es un restaurante o negocio de comida?">
                  <div className="grid gap-2">
                    {FOOD_OPTIONS.map((f) => (
                      <label key={f.id} className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-[14px] ${form.food_type === f.id ? 'border-petrol bg-white' : 'border-line bg-white'}`}>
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
              </>
            )}
            {!eligibility.ok ? (
              <Notice tone="warning">{eligibility.message}</Notice>
            ) : (
              <Notice tone="success">Cumple las condiciones del catálogo.</Notice>
            )}
          </div>
        )}

        {current?.id === 'stages' && (
          <div>
            <h2 className="text-[15px] font-semibold text-petrol">Desembolsos por etapas</h2>
            <p className="mt-1 text-[13px] text-muted">
              En Real Estate el capital se libera por etapas según el avance del proyecto. Elige 2 o 4 etapas y define qué porcentaje va a cada una. El dinero se envía a tu vault o por pay-out internacional.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {Array.from({ length: MAX_STAGES - MIN_STAGES + 1 }, (_, i) => MIN_STAGES + i).map((n) => (
                <button key={n} type="button" onClick={() => setStageCount(n)}
                  className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition ${
                    form.stages.length === n ? 'border-petrol bg-petrol text-white' : 'border-line bg-white text-muted hover:border-petrol'
                  }`}>
                  {n} etapas
                </button>
              ))}
            </div>
            <div className="mt-4 grid gap-2">
              {form.stages.map((s, i) => (
                <div key={i} className="grid items-end gap-3 rounded-lg border border-line bg-white p-3 sm:grid-cols-[1fr_130px]">
                  <Field id={`stage-name-${i}`} label={`Etapa ${i + 1}`}>
                    <Input id={`stage-name-${i}`} value={s.name} onChange={(e) => updateStage(i, 'name', e.target.value)} />
                  </Field>
                  <Field id={`stage-percent-${i}`} label="Porcentaje">
                    <Input id={`stage-percent-${i}`} inputMode="numeric" value={s.percent} onChange={(e) => updateStage(i, 'percent', e.target.value.replace(/[^\d]/g, ''))} />
                  </Field>
                </div>
              ))}
            </div>
            <p className={`mt-3 text-[13px] font-semibold ${stageTotal === 100 ? 'text-accent' : 'text-warning'}`}>Suma: {stageTotal} % {stageTotal !== 100 && '· debe sumar 100 %'}</p>
            {!stageCheck.ok && <div className="mt-2"><Notice tone="warning">{stageCheck.message}</Notice></div>}
          </div>
        )}

        {current?.id === 'details' && (
          <div className="grid gap-5">
            <Field id="title" label="Nombre del proyecto">
              <Input id="title" value={form.title} onChange={set('title')} placeholder="Torre Digital Andina" maxLength={140} />
            </Field>
            <Field id="summary" label="Resumen (una o dos frases)">
              <Textarea id="summary" rows={3} value={form.summary} onChange={set('summary')} placeholder="Edificio de oficinas con servicios digitales para empresas tecnológicas." maxLength={600} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="country" label="País"><Input id="country" value={form.country} onChange={set('country')} placeholder="Colombia" /></Field>
              <Field id="sector" label="Sector (opcional)"><Input id="sector" value={form.sector} onChange={set('sector')} placeholder="Inmobiliario" /></Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="soft_cap" label="Soft cap (USD)"><Input id="soft_cap" inputMode="decimal" value={form.soft_cap} onChange={set('soft_cap')} placeholder="1200000" /></Field>
              <Field id="hard_cap" label="Hard cap (USD)"><Input id="hard_cap" inputMode="decimal" value={form.hard_cap} onChange={set('hard_cap')} placeholder="2400000" /></Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="ticket" label="Ticket mínimo (USD)"><Input id="ticket" inputMode="decimal" value={form.ticket} onChange={set('ticket')} placeholder="250" /></Field>
              <Field id="term_months" label="Plazo (meses)"><Input id="term_months" inputMode="numeric" value={form.term_months} onChange={set('term_months')} placeholder="48" /></Field>
            </div>
            <p className="text-[12px] text-muted">Después podrás subir brochure, logo, banner y vídeos desde la ficha del proyecto.</p>
          </div>
        )}

        {current?.id === 'review' && (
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
            {form.category === 'real-estate' && (
              <div className="mt-4 rounded-lg border border-line bg-white p-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">Desembolsos</p>
                <p className="mt-1 text-[14px] text-petrol">
                  {form.stages.map((s) => `${s.name} ${s.percent}%`).join(' · ')}
                </p>
                {realEstateBps !== null && realEstateBps !== undefined && (
                  <p className="mt-2 text-[13px] text-soft">
                    Comisión de Inkuby para Real Estate: {(Number(realEstateBps) / 100).toFixed(2)} % sobre el capital desembolsado.
                  </p>
                )}
              </div>
            )}
            {tier && (
              <p className="mt-4 rounded-card border border-line bg-white p-4 text-[13px] text-soft">
                Por el tamaño del levantamiento, el fee de ingreso corresponde a <b className="text-petrol">{tier.name}</b>: ${(Number(tier.fee_cents) / 100).toLocaleString('en-US')}.
              </p>
            )}
            <p className="mt-3 text-[12px] text-muted">Al crear el borrador podrás subir el material de marketing y pagar el listing fee.</p>
          </div>
        )}

        {error && <p className="mt-4 rounded-lg bg-white p-3 text-[13px] text-danger" role="alert">{error}</p>}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Button variant="ghost" onClick={back} disabled={index === 0 || busy}>Atrás</Button>
          {index < steps.length - 1 ? (
            <Button onClick={next} disabled={!stepValid}>Continuar</Button>
          ) : (
            <Button variant="accent" onClick={submit} disabled={busy || !eligibility.ok || !stageCheck.ok}>
              {busy ? 'Creando…' : 'Crear proyecto y continuar'}
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
