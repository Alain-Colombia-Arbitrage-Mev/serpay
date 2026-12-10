'use client';

import { useEffect, useMemo, useState } from 'react';
import { Button, Card, Field, Input, Notice, Select } from './ui';
import { CATEGORY_OPTIONS, FOOD_OPTIONS, checkEligibility } from '@/lib/portal/eligibility';
import { MIN_CAPITAL_CENTS, MAX_CAPITAL_CENTS, feeForCapital, tierForCapital, usd } from '@/lib/listing-tiers';

const STEPS = ['Proyecto', 'Contacto', 'Plan y pago'];
const EMPTY = {
  project: '', category: '', country: '', pitch: '', target: '', softcap: '', hardcap: '',
  term: '', website: '', food_type: 'no', locations_count: '',
  name: '', email: '', phone: '', company: '', taxid: '', city: '', legal: '', consent: false,
};
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const digits = (v) => String(v ?? '').replace(/[^\d]/g, '');
const grouped = (v) => (digits(v) ? Number(digits(v)).toLocaleString('en-US') : '');
const CAP_PRESETS = [
  { label: '$1M', value: 1000000 },
  { label: '$5M', value: 5000000 },
  { label: '$15M', value: 15000000 },
  { label: '$20M', value: 20000000 },
];

export default function ListingForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [solicitud, setSolicitud] = useState(null);

  // Al volver de NOWPayments mostramos el estado del pago.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('solicitud');
    if (id) setSolicitud(id);
  }, []);

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
  };

  const eligibility = useMemo(
    () => checkEligibility({
      categoryId: form.category,
      targetBps: Math.round(Number(form.target || 0) * 100),
      foodType: form.food_type,
      locationsCount: Number(form.locations_count || 0),
    }),
    [form.category, form.target, form.food_type, form.locations_count]
  );

  // El plan se calcula con el HARD CAP (capital objetivo máximo).
  const feeInfo = useMemo(() => feeForCapital(Math.round(Number(digits(form.hardcap)) * 100)), [form.hardcap]);
  const capitalAlerts = useMemo(() => {
    const soft = Number(digits(form.softcap));
    const hard = Number(digits(form.hardcap));
    if (hard > 0 && (hard < 1000000 || hard > 20000000)) return 'El hard cap debe estar entre $1M y $20M.';
    if (soft > 0 && hard > 0 && soft > hard) return 'El soft cap no puede ser mayor que el hard cap.';
    return '';
  }, [form.softcap, form.hardcap]);

  const stepValid = useMemo(() => {
    if (step === 0) {
      return form.project.trim().length >= 3 && form.pitch.trim().length >= 30 && Boolean(form.country.trim())
        && eligibility.ok && Number(digits(form.softcap)) > 0 && Number(digits(form.softcap)) <= Number(digits(form.hardcap))
        && Number(digits(form.hardcap)) >= 1000000 && Number(digits(form.hardcap)) <= 20000000;
    }
    if (step === 1) {
      return form.name.trim().length >= 3 && EMAIL.test(form.email) && form.phone.replace(/\D/g, '').length >= 7
        && Boolean(form.company.trim()) && Boolean(form.taxid.trim()) && Boolean(form.city.trim())
        && Boolean(form.legal.trim()) && form.consent;
    }
    return Boolean(feeInfo);
  }, [step, form, eligibility, feeInfo]);

  function next() {
    setError('');
    if (!stepValid) {
      setError(
        step === 0
          ? (capitalAlerts || 'Completa proyecto, resumen, categoría, retorno ≥ 20 % y los caps (hard cap entre $1M y $20M).')
          : step === 1
            ? 'Completa los datos de contacto y empresa, y acepta que te contactemos.'
            : 'Tu capital debe estar entre $1M y $20M. Fuera de ese rango hacemos una evaluación a medida.'
      );
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  async function pay() {
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/listing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project: form.project, category: form.category, country: form.country, pitch: form.pitch,
          target: Math.round(Number(form.target || 0) * 100), softcap: Number(digits(form.softcap)),
          hardcap: Number(digits(form.hardcap)), horizon: Number(form.term || 0), url: form.website,
          food_type: form.food_type, locations_count: Number(form.locations_count || 0),
          name: form.name, email: form.email, phone: form.phone, company: form.company,
          taxid: form.taxid, city: form.city, legal: form.legal, consent_contact: form.consent,
          website: '',
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.invoice_url) {
        setError(data?.message || data?.error || 'No pudimos crear la factura de pago.');
        setBusy(false);
        return;
      }
      window.location.href = data.invoice_url;
    } catch {
      setError('No pudimos conectar con el procesador de pagos. Inténtalo de nuevo.');
      setBusy(false);
    }
  }

  if (solicitud) return <PaymentStatus id={solicitud} onReset={() => { setSolicitud(null); window.history.replaceState({}, '', window.location.pathname); }} />;

  return (
    <Card className="p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">Paso {step + 1} de {STEPS.length}</p>
        <span className="text-[12px] text-muted">{STEPS[step]}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-inset">
        <span className="block h-full rounded-full bg-lime transition-all duration-200" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
      </div>

      <div className="mt-6 grid gap-5">
        {step === 0 && (
          <>
            <Field id="project" label="Nombre del proyecto"><Input id="project" value={form.project} onChange={set('project')} placeholder="Parque Solar Atacama II" maxLength={120} /></Field>
            <Field id="pitch" label="Resumen del proyecto" hint="Qué haces, a quién atiendes y qué permitiría lograr la inversión.">
              <textarea id="pitch" rows={4} value={form.pitch} onChange={set('pitch')} maxLength={3000}
                className="w-full rounded-lg border border-line-strong bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-petrol" />
            </Field>
            <Field id="category" label="Categoría">
              <Select id="category" value={form.category} onChange={set('category')}>
                <option value="">Elige una categoría</option>
                {CATEGORY_OPTIONS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </Select>
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="country" label="País"><Input id="country" value={form.country} onChange={set('country')} placeholder="Chile" /></Field>
              <Field id="target" label="Interés anual estimado (%)" hint="Mínimo 20 % anual."><Input id="target" inputMode="decimal" value={form.target} onChange={set('target')} placeholder="20" /></Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="softcap" label="Capital objetivo mínimo (soft cap, USD)" hint="Desde $1M.">
                <Input id="softcap" inputMode="numeric" value={grouped(form.softcap)} onChange={(e) => setForm((f) => ({ ...f, softcap: digits(e.target.value) }))} placeholder="1,000,000" />
              </Field>
              <Field id="hardcap" label="Capital objetivo máximo (hard cap, USD)" hint="Hasta $20M. El plan se calcula con este valor.">
                <Input id="hardcap" inputMode="numeric" value={grouped(form.hardcap)} onChange={(e) => setForm((f) => ({ ...f, hardcap: digits(e.target.value) }))} placeholder="5,000,000" />
              </Field>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[12px] text-muted">Valores rápidos:</span>
              {CAP_PRESETS.map((p) => (
                <button key={p.label} type="button"
                  onClick={() => setForm((f) => ({ ...f, hardcap: String(p.value) }))}
                  className={`rounded-full border px-3 py-1 text-[12px] font-semibold transition ${
                    digits(form.hardcap) === String(p.value) ? 'border-petrol bg-petrol text-white' : 'border-line bg-white text-muted hover:border-petrol'
                  }`}>
                  {p.label}
                </button>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="term" label="Plazo estimado (meses)"><Input id="term" inputMode="numeric" value={form.term} onChange={set('term')} placeholder="48" /></Field>
              <Field id="website" label="Sitio web (opcional)"><Input id="website" value={form.website} onChange={set('website')} placeholder="https://…" /></Field>
            </div>
            <Field id="food_type" label="¿Es un restaurante o negocio de comida?">
              <Select id="food_type" value={form.food_type} onChange={set('food_type')}>
                {FOOD_OPTIONS.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
              </Select>
            </Field>
            {form.food_type === 'chain' && (
              <Field id="locations_count" label="Locales de la cadena"><Input id="locations_count" inputMode="numeric" value={form.locations_count} onChange={set('locations_count')} placeholder="2" /></Field>
            )}
            {!eligibility.ok && <Notice tone="warning">{eligibility.message}</Notice>}
            {capitalAlerts && <Notice tone="warning">{capitalAlerts}</Notice>}
            {!capitalAlerts && feeInfo && (
              <Notice tone="success">
                Con tu hard cap de <b>{usd(Math.round(Number(digits(form.hardcap)) * 100))}</b> el plan es <b>{feeInfo.tier.name}</b>: {usd(feeInfo.fee_cents)}.
              </Notice>
            )}
          </>
        )}

        {step === 1 && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Nombre y apellido"><Input id="name" value={form.name} onChange={set('name')} autoComplete="name" /></Field>
              <Field id="email" label="Email"><Input id="email" type="email" value={form.email} onChange={set('email')} placeholder="tu@empresa.com" autoComplete="email" /></Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="phone" label="Teléfono / WhatsApp"><Input id="phone" value={form.phone} onChange={set('phone')} placeholder="+57 300 123 4567" autoComplete="tel" /></Field>
              <Field id="company" label="Empresa"><Input id="company" value={form.company} onChange={set('company')} /></Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="taxid" label="Identificación fiscal"><Input id="taxid" value={form.taxid} onChange={set('taxid')} placeholder="NIT / RUT / VAT" /></Field>
              <Field id="city" label="Ciudad"><Input id="city" value={form.city} onChange={set('city')} autoComplete="address-level2" /></Field>
            </div>
            <Field id="legal" label="Representante legal"><Input id="legal" value={form.legal} onChange={set('legal')} placeholder="Nombre completo" /></Field>
            <label className="flex items-start gap-3 rounded-lg border border-line p-3 text-[13px] text-soft">
              <input type="checkbox" checked={form.consent} onChange={set('consent')} className="mt-0.5 h-4 w-4 accent-[#103d40]" />
              <span>Acepto que inkuby me contacte por email o WhatsApp sobre esta solicitud y los siguientes pasos.</span>
            </label>
          </>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-[16px] font-semibold text-petrol">Plan y pago</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-card border border-line bg-white p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">Capital objetivo (hard cap)</p>
                <p className="mt-1 text-[22px] font-semibold tabular-nums text-petrol">${Number(digits(form.hardcap) || 0).toLocaleString('en-US')}</p>
              </div>
              <div className="rounded-card border border-petrol bg-petrol p-4 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#a9c1bd]">Valor a pagar</p>
                <p className="mt-1 text-[22px] font-semibold tabular-nums text-white">{feeInfo ? usd(feeInfo.fee_cents) : 'A medida'}</p>
                <p className="text-[12px] text-[#c6d5d2]">{feeInfo ? `Plan ${feeInfo.tier.name} · una sola vez` : 'Fuera de $1M–$20M'}</p>
              </div>
            </div>
            {!feeInfo && (
              <div className="mt-3">
                <Notice tone="warning">Tu capital está fuera de $1M–$20M. Escríbenos y evaluamos tu caso a medida.</Notice>
              </div>
            )}
            <ul className="mt-4 grid list-none gap-2 pl-0 text-[13px] text-soft">
              <li>• Incluye evaluación, tokenización y 60 días de visibilidad destacada.</li>
              <li>• Pagas con la criptomoneda que elijas dentro de NOWPayments.</li>
              <li>• Si se solicita revisión, recibes el informe de validación con los ajustes.</li>
            </ul>
            <p className="mt-4 text-[12px] text-muted">
              Al continuar abrimos la factura de NOWPayments. {feeInfo ? `Importe: ${usd(feeInfo.fee_cents)}.` : ''}
            </p>
          </div>
        )}

        {error && <p className="rounded-lg bg-warning-soft p-3 text-[13px] font-medium text-warning" role="alert">{error}</p>}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button type="button" variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0 || busy}>Atrás</Button>
          {step < STEPS.length - 1 ? (
            <Button type="button" onClick={next} disabled={!stepValid}>Continuar</Button>
          ) : (
            <Button type="button" variant="accent" onClick={pay} disabled={busy || !feeInfo}>{busy ? 'Abriendo pago…' : `Pagar ${feeInfo ? usd(feeInfo.fee_cents) : ''}`}</Button>
          )}
        </div>
      </div>
    </Card>
  );
}

function PaymentStatus({ id, onReset }) {
  const [status, setStatus] = useState('pending');
  const [tries, setTries] = useState(0);

  useEffect(() => {
    let alive = true;
    async function poll() {
      try {
        const res = await fetch(`/api/listing/status?id=${id}`);
        const data = await res.json().catch(() => null);
        if (alive && data?.ok) setStatus(data.status);
      } catch {}
      if (alive) setTries((t) => t + 1);
    }
    poll();
    const timer = setInterval(() => { if (tries < 60) poll(); }, 6000);
    return () => { alive = false; clearInterval(timer); };
  }, [id, tries]);

  const copy = {
    paid: ['Pago confirmado', 'Tu solicitud quedó registrada. El equipo revisará el proyecto y te escribirá con los siguientes pasos.'],
    confirming: ['Confirmando en la red', 'La transacción está en la blockchain. Esto puede tardar unos minutos.'],
    partially_paid: ['Pago parcial', 'Recibimos menos del importe. Escríbenos para completar el pago.'],
    failed: ['Pago no completado', 'La factura expiró o no se completó. Puedes iniciar una nueva solicitud.'],
    pending: ['Esperando tu pago', 'Abrimos la factura de NOWPayments. Cuando el pago se confirme, esta página se actualiza sola.'],
  }[status] || ['Esperando confirmación', 'Estamos revisando el estado de tu pago.'];

  return (
    <Card className="p-6 sm:p-8">
      <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">Solicitud <span className="font-mono text-[11px]">{id.slice(0, 8)}</span></p>
      <h2 className="mt-2 font-sans text-2xl font-semibold text-petrol">{copy[0]}</h2>
      <p className="mt-2 text-sm text-muted">{copy[1]}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {status !== 'paid' && status !== 'failed' && (
          <Button as="a" href={`https://nowpayments.io`} target="_blank" rel="noopener">Abrir pago</Button>
        )}
        <Button variant="ghost" onClick={onReset}>Nueva solicitud</Button>
      </div>
      {status === 'paid' && <Notice tone="success">Pago recibido. Te contactamos en 24–48 h.</Notice>}
    </Card>
  );
}
