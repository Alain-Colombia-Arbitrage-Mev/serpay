'use client';

import { useEffect, useState } from 'react';
import { api, isConfigured } from '@/lib/portal';

const FIELDS = [
  { name: 'title', label: 'Nombre del proyecto', placeholder: 'Parque Solar Atacama II', required: true },
  { name: 'summary', label: 'Resumen (una o dos frases)', placeholder: 'Planta fotovoltaica de 12 MW con contrato de venta a 10 años.', required: true, textarea: true },
  { name: 'sector', label: 'Sector', placeholder: 'Energía' },
  { name: 'country', label: 'País', placeholder: 'Chile' },
];

export default function NuevoProyecto() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ title: '', summary: '', sector: '', country: '', category: 'recomendado', softCap: '', hardCap: '', target: '', term: '', ticket: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api('/api/categories').then((d) => setCategories(d.categories || [])).catch(() => {});
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const usd = (v) => Math.round(Number(String(v).replace(/[^\d.]/g, '') || 0) * 100);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const p = await api('/api/projects', {
        method: 'POST',
        body: JSON.stringify({
          title: form.title, summary: form.summary, sector: form.sector, country: form.country,
          category: form.category, soft_cap: usd(form.softCap), hard_cap: usd(form.hardCap),
          target: Math.round(Number(form.target || 0) * 100), term_months: Number(form.term || 0),
          ticket: usd(form.ticket),
        }),
      });
      window.location.href = `/panel/proyecto/${p.id}`;
    } catch (err) {
      setError(err.status === 422 ? 'Revisa el título y que el hard cap sea mayor o igual al soft cap.' : 'No pudimos guardar el proyecto.');
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <a href="/panel" className="text-sm font-semibold text-accent">← Volver</a>
      <h1 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-petrol">Nuevo proyecto</h1>
      <p className="mt-1 text-sm text-muted">Primero los datos. Después subes brochure y vídeos, y pagas el listing fee.</p>

      <form onSubmit={submit} className="mt-8 grid gap-5 rounded-card border border-line bg-white p-6 shadow-card">
        {FIELDS.map((f) => (
          <div key={f.name}>
            <label htmlFor={f.name} className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">{f.label}</label>
            {f.textarea ? (
              <textarea id={f.name} required={f.required} rows={3} value={form[f.name]} onChange={set(f.name)} placeholder={f.placeholder}
                className="mt-2 w-full rounded-lg border border-line p-3 text-[15px] outline-none focus:border-petrol" />
            ) : (
              <input id={f.name} required={f.required} value={form[f.name]} onChange={set(f.name)} placeholder={f.placeholder}
                className="mt-2 h-12 w-full rounded-lg border border-line px-4 text-[15px] outline-none focus:border-petrol" />
            )}
          </div>
        ))}

        <div>
          <label htmlFor="category" className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Categoría</label>
          <select id="category" value={form.category} onChange={set('category')}
            className="mt-2 h-12 w-full rounded-lg border border-line bg-white px-3 text-[15px] outline-none focus:border-petrol">
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name} — {c.hint}</option>)}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[['softCap', 'Soft cap (USD)'], ['hardCap', 'Hard cap (USD)'], ['ticket', 'Ticket mínimo (USD)']].map(([k, label]) => (
            <div key={k}>
              <label htmlFor={k} className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">{label}</label>
              <input id={k} inputMode="decimal" value={form[k]} onChange={set(k)} placeholder="800000"
                className="mt-2 h-12 w-full rounded-lg border border-line px-4 text-[15px] outline-none focus:border-petrol" />
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="target" className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Retorno objetivo (%)</label>
            <input id="target" inputMode="decimal" value={form.target} onChange={set('target')} placeholder="11"
              className="mt-2 h-12 w-full rounded-lg border border-line px-4 text-[15px] outline-none focus:border-petrol" />
          </div>
          <div>
            <label htmlFor="term" className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Plazo (meses)</label>
            <input id="term" inputMode="numeric" value={form.term} onChange={set('term')} placeholder="48"
              className="mt-2 h-12 w-full rounded-lg border border-line px-4 text-[15px] outline-none focus:border-petrol" />
          </div>
        </div>

        {error && <p className="text-sm text-danger">{error}</p>}
        <button disabled={busy} className="h-12 rounded-full border-0 bg-petrol px-6 font-semibold text-white transition hover:bg-petrol-deep disabled:opacity-60">
          {busy ? 'Guardando…' : 'Crear proyecto'}
        </button>
      </form>
    </div>
  );
}
