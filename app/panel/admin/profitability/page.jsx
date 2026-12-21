'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/portal';
import { Button, Card, EmptyState, Input, SectionTitle } from '@/components/portal/ui';

const usd = (cents) => `$${Math.round(Number(cents || 0) / 100).toLocaleString('en-US')}`;
const toCents = (value) => Math.round(Number(String(value).replace(/[^\d.]/g, '') || 0) * 100);
const fromCents = (cents) => String(Math.round(Number(cents || 0) / 100));

export default function AdminProfitability() {
  const [token, setToken] = useState('');
  const [ready, setReady] = useState(false);
  const [projects, setProjects] = useState([]);
  const [serviceCosts, setServiceCosts] = useState([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? sessionStorage.getItem('inkuby_admin') : '';
    if (saved) { setToken(saved); setReady(true); }
  }, []);

  const load = useCallback(async () => {
    setError('');
    try {
      const data = await api('/api/portal/admin/profitability', { headers: { 'X-Admin-Token': token } });
      setServiceCosts(data.service_costs.map((s) => ({ ...s, cost: fromCents(s.cost_cents) })));
      setProjects(data.projects.map((p) => ({
        id: p.id,
        title: p.title,
        status: p.status,
        raised: fromCents(p.economics.raised_cents),
        direct: fromCents(p.economics.direct_costs_cents),
        commercial: fromCents(p.economics.commercial_costs_cents),
        third: fromCents(p.economics.third_party_costs_cents),
        bps: p.economics.commission_bps_override === null ? '' : String(p.economics.commission_bps_override),
        computed: p,
      })));
    } catch (err) {
      setError(err.status === 401 ? 'Token de administración inválido.' : 'No pudimos cargar la rentabilidad.');
    }
  }, [token]);

  useEffect(() => { if (ready && token) load(); }, [ready, token, load]);

  function enter(e) {
    e.preventDefault();
    sessionStorage.setItem('inkuby_admin', token);
    setReady(true);
  }

  function updateProject(id, patch) {
    setProjects((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  async function save() {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const data = await api('/api/portal/admin/profitability', {
        method: 'PUT',
        headers: { 'X-Admin-Token': token },
        body: JSON.stringify({
          service_costs: serviceCosts.map((s) => ({ id: s.id, cost_cents: toCents(s.cost), notes: s.notes || '' })),
          projects: projects.map((p) => ({
            id: p.id,
            raised_cents: toCents(p.raised),
            direct_costs_cents: toCents(p.direct),
            commercial_costs_cents: toCents(p.commercial),
            third_party_costs_cents: toCents(p.third),
            commission_bps_override: p.bps === '' ? null : Number(p.bps),
          })),
        }),
      });
      setServiceCosts(data.service_costs.map((s) => ({ ...s, cost: fromCents(s.cost_cents) })));
      setProjects(data.projects.map((p) => ({
        id: p.id, title: p.title, status: p.status,
        raised: fromCents(p.economics.raised_cents), direct: fromCents(p.economics.direct_costs_cents),
        commercial: fromCents(p.economics.commercial_costs_cents), third: fromCents(p.economics.third_party_costs_cents),
        bps: p.economics.commission_bps_override === null ? '' : String(p.economics.commission_bps_override),
        computed: p,
      })));
      setNotice('Rentabilidad guardada.');
    } catch (err) {
      setError(err.data?.error === 'porcentaje_invalido' ? 'El porcentaje debe estar entre 0 y 10000 bps.' : 'No pudimos guardar.');
    } finally {
      setBusy(false);
    }
  }

  if (!ready) {
    return (
      <div className="mx-auto max-w-md">
        <SectionTitle title="Rentabilidad por proyecto" description="Uso interno del equipo de inkuby." />
        <Card as="form" onSubmit={enter} className="mt-8 p-6">
          <label htmlFor="token" className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Token de administración</label>
          <Input id="token" type="password" required value={token} onChange={(e) => setToken(e.target.value)} className="mt-2" />
          <Button type="submit" size="lg" className="mt-5 w-full">Entrar</Button>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle eyebrow="Administración" title="Rentabilidad por proyecto" description="Ingresos, costos internos y margen bruto. Solo visible para administración." />
        <div className="flex gap-2">
          <Button as="a" href="/panel/admin/pricing" variant="ghost">Tarifas</Button>
          <Button variant="ghost" onClick={() => { sessionStorage.removeItem('inkuby_admin'); setReady(false); setToken(''); }}>Salir</Button>
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-danger">{error}</p>}
      {notice && <p className="mt-4 text-sm text-accent">{notice}</p>}

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-petrol">Por proyecto</h2>
        {projects.length === 0 ? (
          <div className="mt-3"><EmptyState title="No hay proyectos todavía" description="Cuando exista un proyecto podrás cargar sus costos internos y estimar el margen." /></div>
        ) : (
          <div className="mt-3 grid gap-3">
            {projects.map((p) => (
              <Card key={p.id} className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[15px] font-semibold text-petrol">{p.title}</p>
                  <span className="rounded-full bg-inset px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">{p.status}</span>
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-5">
                  {[
                    ['raised', 'Capital levantado'],
                    ['direct', 'Costos directos'],
                    ['commercial', 'Costos comerciales'],
                    ['third', 'Costos de terceros'],
                  ].map(([key, label]) => (
                    <label key={key} className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                      {label} (USD)
                      <Input value={p[key]} onChange={(e) => updateProject(p.id, { [key]: e.target.value })} className="mt-1" />
                    </label>
                  ))}
                  <label className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                    % Inkuby (bps)
                    <Input value={p.bps} placeholder="hereda" onChange={(e) => updateProject(p.id, { bps: e.target.value.replace(/[^\d]/g, '') })} className="mt-1" />
                  </label>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-3 text-[12px] sm:grid-cols-6">
                  {[
                    ['Fee de entrada', usd(p.computed.fee_income_cents)],
                    ['Comisión', p.computed.commission_income_cents === null ? 'Por determinar' : usd(p.computed.commission_income_cents)],
                    ['Ingresos', usd(p.computed.revenue_cents)],
                    ['Costos', usd(p.computed.total_costs_cents)],
                    ['Margen bruto', usd(p.computed.gross_margin_cents)],
                    ['Margen %', p.computed.gross_margin_pct === null ? '—' : `${p.computed.gross_margin_pct} %`],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">{k}</dt>
                      <dd className={`mt-0.5 tabular-nums ${v.startsWith('-') ? 'text-danger' : 'text-petrol'} font-semibold`}>{v}</dd>
                    </div>
                  ))}
                </dl>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-petrol">Costos internos por servicio</h2>
        <p className="mt-1 text-sm text-muted">Solo administración. No se publican en la web.</p>
        <div className="mt-3 grid gap-2">
          {serviceCosts.map((s) => (
            <Card key={s.id} className="grid items-end gap-3 p-3 sm:grid-cols-[1fr_160px_1fr]">
              <div>
                <p className="text-[13px] font-semibold text-petrol">{s.service}</p>
                <p className="text-[11px] uppercase tracking-[0.08em] text-muted">{s.group_name}</p>
              </div>
              <label className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                Costo (USD)
                <Input value={s.cost} onChange={(e) => setServiceCosts((list) => list.map((x) => (x.id === s.id ? { ...x, cost: e.target.value } : x)))} className="mt-1" />
              </label>
              <label className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                Nota
                <Input value={s.notes || ''} onChange={(e) => setServiceCosts((list) => list.map((x) => (x.id === s.id ? { ...x, notes: e.target.value } : x)))} className="mt-1" />
              </label>
            </Card>
          ))}
        </div>
      </section>

      <div className="mt-8 flex gap-2">
        <Button size="lg" onClick={save} disabled={busy}>{busy ? 'Guardando…' : 'Guardar rentabilidad'}</Button>
        <Button variant="ghost" size="lg" onClick={load}>Recargar</Button>
      </div>
    </div>
  );
}
