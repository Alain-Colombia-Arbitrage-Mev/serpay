'use client';

import { useMemo, useState } from 'react';
import { Button, Card, Field, Input, Select } from './ui';

const COUNTRIES = [
  'Argentina', 'Brasil', 'Chile', 'Colombia', 'Costa Rica', 'Ecuador', 'El Salvador', 'España',
  'Estados Unidos', 'Guatemala', 'Honduras', 'México', 'Panamá', 'Paraguay', 'Perú',
  'República Dominicana', 'Uruguay', 'Venezuela', 'Otro',
];
const INTERESTS = [
  ['invertir', 'Invertir en proyectos'],
  ['presentar', 'Presentar mi proyecto'],
  ['ambos', 'Ambas cosas'],
];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EMPTY = {
  kind: 'person',
  full_name: '', company_name: '', tax_id: '',
  country: '', address: '', city: '', postal_code: '', phone: '',
  email: '', whatsapp: '', telegram: '', interest: 'invertir', consent: false,
};

const STEPS = ['Tipo de cuenta', 'Datos', 'Contacto'];

export default function RegistrationForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
  };

  const errors = useMemo(() => {
    const list = {};
    if (step === 0 && !form.kind) list.kind = 'Elige persona o empresa.';
    if (step === 1) {
      if (form.kind === 'person' && form.full_name.trim().length < 3) list.full_name = 'Escribe tu nombre completo.';
      if (form.kind !== 'person' && form.company_name.trim().length < 2) list.company_name = 'Escribe la razón social.';
      if (form.kind !== 'person' && form.full_name.trim().length > 0 && form.full_name.trim().length < 3) list.full_name = 'Revisa el nombre del representante legal.';
      if (form.tax_id.trim().length < 3) list.tax_id = 'Escribe tu documento o identificación fiscal.';
      if (!form.country) list.country = 'Elige tu país.';
      if (!form.address.trim()) list.address = 'Escribe la dirección.';
      if (!form.city.trim()) list.city = 'Escribe la ciudad.';
      if (!form.postal_code.trim()) list.postal_code = 'Escribe el código postal.';
      if (!form.phone.trim()) list.phone = 'Escribe un teléfono.';
    }
    if (step === 2) {
      if (!EMAIL.test(form.email)) list.email = 'Escribe un correo válido.';
      if (!form.whatsapp.trim()) list.whatsapp = 'Escribe tu WhatsApp con código de país.';
      if (form.telegram && !/^@?[a-zA-Z0-9_]{4,64}$/.test(form.telegram)) list.telegram = 'Usuario de Telegram inválido.';
      if (!form.consent) list.consent = 'Necesitamos tu consentimiento para contactarte.';
    }
    return list;
  }, [step, form]);

  const stepValid = Object.keys(errors).length === 0;

  function next() {
    setError('');
    if (!stepValid) { setError('Revisa los campos marcados.'); return; }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  async function submit(e) {
    e.preventDefault();
    if (!stepValid) { setError('Revisa los campos marcados.'); return; }
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/portal/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setError(data?.message || 'No pudimos guardar el registro. Revisa los datos.');
        setBusy(false);
        return;
      }
      // Email marketing: misma alta con consentimiento, origen del formulario.
      fetch('/api/portal/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email,
          source: 'registro',
          interest: form.interest,
          tags: [form.kind, form.interest].filter(Boolean),
          metadata: { country: form.country },
          consent: true,
        }),
      }).catch(() => {});
      setDone(true);
    } catch {
      setError('No pudimos guardar el registro. Revisa tu conexión.');
      setBusy(false);
    }
  }

  if (done) {
    return (
      <Card className="p-8 text-center">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">Registro recibido</p>
        <h2 className="mt-2 font-sans text-2xl font-semibold text-petrol">Gracias, te contactamos pronto.</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          Te escribiremos por correo o WhatsApp para confirmar tus datos y darte acceso al panel.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Button as="a" href="/proyectos" variant="accent">Ver proyectos</Button>
          <Button as="a" href="/" variant="ghost">Volver al inicio</Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">Paso {step + 1} de {STEPS.length}</p>
        <span className="text-[12px] text-muted">{STEPS[step]}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-inset">
        <span className="block h-full rounded-full bg-lime transition-all duration-200" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
      </div>

      <form onSubmit={submit} className="mt-6 grid gap-5">
        {step === 0 && (
          <>
            <Field id="kind" label="¿Cómo te registras?">
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ['person', 'Persona', 'Inversor individual'],
                  ['company', 'Empresa', 'Fondo, family office o sociedad'],
                  ['colegios', 'Colegio', 'Institución educativa'],
                  ['clinicas', 'Clínica', 'Centro de salud o clínica'],
                  ['ong', 'ONG', 'Fundación u organización social'],
                ].map(([id, title, desc]) => (
                  <label key={id} className={`flex cursor-pointer items-start gap-3 rounded-card border p-4 ${form.kind === id ? 'border-petrol ring-1 ring-petrol' : 'border-line'}`}>
                    <input type="radio" name="kind" value={id} checked={form.kind === id} onChange={set('kind')} className="mt-1 h-4 w-4 accent-[#103d40]" />
                    <span>
                      <span className="block text-[15px] font-semibold text-petrol">{title}</span>
                      <span className="block text-[13px] text-muted">{desc}</span>
                    </span>
                  </label>
                ))}
              </div>
            </Field>
            <Field id="country" label="País de residencia o constitución">
              <Select id="country" value={form.country} onChange={set('country')}>
                <option value="">Elige un país</option>
                {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
            </Field>
          </>
        )}

        {step === 1 && (
          <>
            {form.kind !== 'person' ? (
              <Field id="company_name" label="Razón social de la institución">
                <Input id="company_name" value={form.company_name} onChange={set('company_name')} placeholder="Inversiones Andinas S.A.S." />
              </Field>
            ) : (
              <Field id="full_name" label="Nombre completo">
                <Input id="full_name" value={form.full_name} onChange={set('full_name')} placeholder="Ana María Restrepo" autoComplete="name" />
              </Field>
            )}
            {form.kind !== 'person' && (
              <Field id="full_name" label="Representante legal (opcional)">
                <Input id="full_name" value={form.full_name} onChange={set('full_name')} placeholder="Ana María Restrepo" />
              </Field>
            )}
            <Field id="tax_id" label={form.kind !== 'person' ? 'Identificación fiscal / VAT / RUT' : 'Documento de identidad'}>
              <Input id="tax_id" value={form.tax_id} onChange={set('tax_id')} placeholder={form.kind !== 'person' ? 'NIT / VAT / Tax ID' : 'Cédula / DNI / Pasaporte'} />
            </Field>
            <Field id="address" label="Dirección">
              <Input id="address" value={form.address} onChange={set('address')} placeholder="Calle 93 # 11-27, oficina 502" autoComplete="street-address" />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="city" label="Ciudad"><Input id="city" value={form.city} onChange={set('city')} placeholder="Bogotá" /></Field>
              <Field id="postal_code" label="Código postal"><Input id="postal_code" value={form.postal_code} onChange={set('postal_code')} placeholder="110221" autoComplete="postal-code" /></Field>
            </div>
            <Field id="phone" label="Teléfono con código de país"><Input id="phone" value={form.phone} onChange={set('phone')} placeholder="+57 601 555 0000" autoComplete="tel" /></Field>
          </>
        )}

        {step === 2 && (
          <>
            <Field id="email" label="Correo electrónico">
              <Input id="email" type="email" value={form.email} onChange={set('email')} placeholder="ana@empresa.com" autoComplete="email" />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="whatsapp" label="WhatsApp" hint="Incluye el código de país.">
                <Input id="whatsapp" value={form.whatsapp} onChange={set('whatsapp')} placeholder="+57 300 123 4567" />
              </Field>
              <Field id="telegram" label="Telegram (opcional)">
                <Input id="telegram" value={form.telegram} onChange={set('telegram')} placeholder="@usuario" />
              </Field>
            </div>
            <Field id="interest" label="¿Qué quieres hacer primero?">
              <Select id="interest" value={form.interest} onChange={set('interest')}>
                {INTERESTS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </Select>
            </Field>
            <label className="flex items-start gap-3 rounded-lg border border-line p-3 text-[13px] text-soft">
              <input type="checkbox" checked={form.consent} onChange={set('consent')} className="mt-0.5 h-4 w-4 accent-[#103d40]" />
              <span>Acepto que inkuby me contacte por correo, WhatsApp o Telegram con información sobre proyectos y mi registro.</span>
            </label>
          </>
        )}

        {error && <p className="rounded-lg bg-warning-soft p-3 text-[13px] font-medium text-warning" role="alert">{error}</p>}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button type="button" variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0 || busy}>Atrás</Button>
          {step < STEPS.length - 1 ? (
            <Button type="button" onClick={next} disabled={!stepValid}>Continuar</Button>
          ) : (
            <Button type="submit" variant="accent" disabled={busy || !stepValid}>{busy ? 'Enviando…' : 'Crear mi registro'}</Button>
          )}
        </div>
      </form>
    </Card>
  );
}
