'use client';

import { useCallback, useEffect, useState } from 'react';
import { api, money } from '@/lib/portal';
import { Button, Card, EmptyState, Field, Input, Notice, SectionTitle, Select } from '@/components/portal/ui';

const STATUS_LABEL = {
  paid: 'Pagado', pending: 'Pendiente', confirming: 'Confirmando',
  partially_paid: 'Pago parcial', failed: 'Fallido',
};
const CATEGORIES = [
  ['operacion', 'Operación'],
  ['marketing', 'Marketing'],
  ['tecnologia', 'Tecnología'],
  ['equipo', 'Equipo'],
  ['legal', 'Legal / cumplimiento'],
  ['otros', 'Otros'],
];

export default function AdminFinanzas() {
  const [token, setToken] = useState('');
  const [ready, setReady] = useState(false);
  const [data, setData] = useState(null);
  const [tab, setTab] = useState('pagos');
  const [error, setError] = useState('');
  const [form, setForm] = useState({ concept: '', amount: '', category: 'operacion', date: '', notes: '' });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? sessionStorage.getItem('inkuby_admin') : '';
    if (saved) { setToken(saved); setReady(true); }
  }, []);

  const load = useCallback(async () => {
    setError('');
    try {
      setData(await api('/api/portal/admin/finanzas', { headers: { 'X-Admin-Token': token } }));
    } catch (err) {
      setError(err.status === 401 ? 'Token de administración inválido.' : 'No pudimos cargar las finanzas.');
      setData(null);
    }
  }, [token]);

  useEffect(() => { if (ready && token) load(); }, [ready, token, load]);

  function enter(e) {
    e.preventDefault();
    sessionStorage.setItem('inkuby_admin', token);
    setReady(true);
  }

  async function addExpense(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api('/api/portal/admin/finanzas', {
        method: 'POST',
        headers: { 'X-Admin-Token': token },
        body: JSON.stringify(form),
      });
      setForm({ concept: '', amount: '', category: 'operacion', date: '', notes: '' });
      await load();
    } catch (err) {
      setError(err.data?.message || 'No pudimos guardar el gasto.');
    }
    setBusy(false);
  }

  async function removeExpense(id) {
    if (!window.confirm('¿Borrar este gasto?')) return;
    await api(`/api/portal/admin/finanzas?id=${id}`, { method: 'DELETE', headers: { 'X-Admin-Token': token } }).catch(() => {});
    await load();
  }

  if (!ready || !token) {
    return (
      <div className="mx-auto max-w-md">
        <SectionTitle title="Finanzas" description="Acceso del equipo de inkuby." />
        <Card className="mt-6 p-6">
          <form onSubmit={enter} className="grid gap-3">
            <label htmlFor="token" className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Token de administración</label>
            <Input id="token" type="password" value={token} onChange={(e) => setToken(e.target.value)} autoComplete="off" />
            <Button type="submit">Entrar</Button>
          </form>
        </Card>
      </div>
    );
  }

  const s = data?.stats || { paid_cents: 0, pending_cents: 0, expenses_cents: 0, balance_cents: 0, paid_count: 0, pending_count: 0 };
  const paid = (data?.orders || []).filter((o) => o.status === 'paid');
  const pending = (data?.orders || []).filter((o) => ['pending', 'confirming'].includes(o.status));
  const expenses = data?.expenses || [];

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SectionTitle eyebrow="Equipo inkuby" title="Finanzas · pagos y caja" />
        <div className="flex gap-2">
          <Button as="a" href="/panel/admin" variant="ghost" size="sm">Proyectos</Button>
          <Button variant="ghost" size="sm" onClick={load}>Actualizar</Button>
        </div>
      </div>

      {error && <div className="mt-4"><Notice tone="warning">{error}</Notice></div>}

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Ingresos cobrados', money(s.paid_cents), `${s.paid_count} pagos`],
          ['Pendientes de pago', money(s.pending_cents), `${s.pending_count} solicitudes`],
          ['Gastos', money(s.expenses_cents), 'control interno'],
          ['Saldo de caja', money(s.balance_cents), 'cobrado − gastos'],
        ].map(([k, v, h]) => (
          <Card key={k} className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">{k}</p>
            <p className="mt-1 font-sans text-[22px] font-semibold tabular-nums text-petrol">{v}</p>
            <p className="text-[11px] text-muted">{h}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {[['pagos', 'Pagos'], ['pendientes', 'Pendientes'], ['gastos', 'Gastos']].map(([id, label]) => (
          <button key={id} type="button" onClick={() => setTab(id)}
            className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition ${
              tab === id ? 'border-petrol bg-petrol text-white' : 'border-line bg-white text-muted hover:border-petrol'
            }`}>
            {label}
          </button>
        ))}
      </div>

      {!data ? (
        <Card className="mt-4 p-6"><p className="text-sm text-muted">Cargando…</p></Card>
      ) : tab === 'pagos' ? (
        <OrdersTable orders={paid} empty="Aún no hay pagos cobrados." />
      ) : tab === 'pendientes' ? (
        <OrdersTable orders={pending} empty="No hay solicitudes pendientes." showLink />
      ) : (
        <div className="mt-4 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="p-5">
            <h2 className="text-[15px] font-semibold text-petrol">Registrar gasto</h2>
            <form onSubmit={addExpense} className="mt-4 grid gap-4">
              <Field id="concept" label="Concepto"><Input id="concept" value={form.concept} onChange={(e) => setForm((f) => ({ ...f, concept: e.target.value }))} placeholder="Campaña de lanzamiento" /></Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="amount" label="Monto (USD)"><Input id="amount" inputMode="decimal" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} placeholder="3500" /></Field>
                <Field id="expense_date" label="Fecha"><Input id="expense_date" type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} /></Field>
              </div>
              <Field id="expense_category" label="Categoría">
                <Select id="expense_category" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
                  {CATEGORIES.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                </Select>
              </Field>
              <Field id="notes" label="Notas (opcional)"><Input id="notes" value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} placeholder="Factura, proveedor…" /></Field>
              <Button type="submit" variant="accent" disabled={busy}>{busy ? 'Guardando…' : 'Guardar gasto'}</Button>
            </form>
          </Card>
          <Card className="p-5">
            <h2 className="text-[15px] font-semibold text-petrol">Gastos registrados</h2>
            {expenses.length === 0 ? (
              <p className="mt-3 text-sm text-muted">Todavía no hay gastos registrados.</p>
            ) : (
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-[13px]">
                  <thead><tr className="border-b border-line text-[11px] uppercase tracking-[0.06em] text-muted">
                    <th className="py-2 pr-2">Fecha</th><th className="py-2 pr-2">Concepto</th><th className="py-2 pr-2">Categoría</th><th className="py-2 pr-2 text-right">Monto</th><th /></tr></thead>
                  <tbody>
                    {expenses.map((x) => (
                      <tr key={x.id} className="border-b border-line/60">
                        <td className="py-2 pr-2 text-muted">{String(x.expense_date).slice(0, 10)}</td>
                        <td className="py-2 pr-2 font-medium text-petrol">{x.concept}</td>
                        <td className="py-2 pr-2 text-muted">{x.category}</td>
                        <td className="py-2 pr-2 text-right tabular-nums font-semibold text-petrol">{money(x.amount_cents)}</td>
                        <td className="py-2 text-right"><button type="button" onClick={() => removeExpense(x.id)} className="text-[12px] font-semibold text-danger underline">Borrar</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}

function OrdersTable({ orders, empty, showLink }) {
  if (!orders.length) return <Card className="mt-4 p-6"><EmptyState title={empty} /></Card>;
  return (
    <Card className="mt-4 overflow-x-auto p-5">
      <table className="w-full text-left text-[13px]">
        <thead>
          <tr className="border-b border-line text-[11px] uppercase tracking-[0.06em] text-muted">
            <th className="py-2 pr-3">Fecha</th>
            <th className="py-2 pr-3">Proyecto</th>
            <th className="py-2 pr-3">Email</th>
            <th className="py-2 pr-3">Plan</th>
            <th className="py-2 pr-3 text-right">Fee</th>
            <th className="py-2 pr-3">Estado</th>
            <th className="py-2 pr-3">Docs</th>
            {showLink && <th className="py-2">Factura</th>}
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-b border-line/60">
              <td className="py-2 pr-3 text-muted">{String(o.paid_at || o.created_at).slice(0, 10)}</td>
              <td className="py-2 pr-3 font-medium text-petrol">{o.project}</td>
              <td className="py-2 pr-3 text-muted">{o.email}</td>
              <td className="py-2 pr-3 text-petrol">{o.tier_name || o.plan_id}</td>
              <td className="py-2 pr-3 text-right tabular-nums font-semibold text-petrol">{money(o.fee_cents)}</td>
              <td className="py-2 pr-3 text-muted">{STATUS_LABEL[o.status] || o.status}</td>
              <td className="py-2 pr-3 text-muted">{o.docs_count} subidos · {(o.docs_skipped || []).length} omitidos</td>
              {showLink && (
                <td className="py-2">{o.invoice_url ? <a href={o.invoice_url} target="_blank" rel="noopener" className="text-[12px] font-semibold text-accent underline">Abrir</a> : '—'}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
