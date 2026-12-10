'use client';

import { Button, Card, Field, Input, Select, Textarea } from './ui';

const TEXT_FIELDS = [
  { name: 'title', label: 'Nombre del proyecto', placeholder: 'Parque Solar Atacama II', required: true },
  { name: 'summary', label: 'Resumen (una o dos frases)', placeholder: 'Planta fotovoltaica de 12 MW con contrato de venta a 10 años.', textarea: true, required: true },
  { name: 'sector', label: 'Sector', placeholder: 'Energía' },
  { name: 'country', label: 'País', placeholder: 'Chile' },
];

const MONEY_FIELDS = [
  ['soft_cap', 'Soft cap (USD)', '1200000'],
  ['hard_cap', 'Hard cap (USD)', '2400000'],
  ['ticket', 'Ticket mínimo (USD)', '250'],
];

export default function ProjectForm({ form, setForm, categories, onSubmit, busy, error, submitLabel = 'Crear proyecto' }) {
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  return (
    <Card as="form" onSubmit={onSubmit} className="mt-8 grid gap-5 p-6">
      {TEXT_FIELDS.map((f) => (
        <Field key={f.name} id={f.name} label={f.label}>
          {f.textarea ? (
            <Textarea id={f.name} rows={3} required={f.required} value={form[f.name]} onChange={set(f.name)} placeholder={f.placeholder} />
          ) : (
            <Input id={f.name} required={f.required} value={form[f.name]} onChange={set(f.name)} placeholder={f.placeholder} />
          )}
        </Field>
      ))}

      {categories && (
        <Field id="category" label="Categoría">
          <Select id="category" value={form.category} onChange={set('category')}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}{c.description ? ` — ${c.description}` : ''}</option>
            ))}
          </Select>
        </Field>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        {MONEY_FIELDS.map(([key, label, placeholder]) => (
          <Field key={key} id={key} label={label}>
            <Input id={key} inputMode="decimal" value={form[key]} onChange={set(key)} placeholder={placeholder} />
          </Field>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="target" label="Retorno objetivo (%)">
          <Input id="target" inputMode="decimal" value={form.target} onChange={set('target')} placeholder="11" />
        </Field>
        <Field id="term_months" label="Plazo (meses)">
          <Input id="term_months" inputMode="numeric" value={form.term_months} onChange={set('term_months')} placeholder="48" />
        </Field>
      </div>

      {error && <p className="text-sm text-danger">{error}</p>}
      <Button type="submit" size="lg" disabled={busy}>{busy ? 'Guardando…' : submitLabel}</Button>
    </Card>
  );
}
