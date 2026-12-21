'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/portal';
import { Button, Card, Input, SectionTitle, Select } from '@/components/portal/ui';

const usdInput = (cents) => String(Math.round(Number(cents || 0) / 100));
const toCents = (value) => Math.round(Number(String(value).replace(/[^\d.]/g, '') || 0) * 100);

export default function AdminPricing() {
  const [token, setToken] = useState('');
  const [ready, setReady] = useState(false);
  const [pricing, setPricing] = useState(null);
  const [tiers, setTiers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [settings, setSettings] = useState({ fee_timing: '', vault_insurance: { status: 'pending', text: '' } });
  const [audit, setAudit] = useState([]);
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
      const data = await api('/api/portal/admin/pricing', { headers: { 'X-Admin-Token': token } });
      setPricing(data);
      setTiers(data.tiers.map((t) => ({ ...t, min: usdInput(t.min_cents), max: t.max_cents === null ? '' : usdInput(t.max_cents), fee: usdInput(t.fee_cents) })));
      setCategories(data.categories.map((c) => ({ ...c, bps: c.commission_bps === null ? '' : String(c.commission_bps) })));
      setSettings({ fee_timing: data.settings.fee_timing || '', vault_insurance: data.settings.vault_insurance || { status: 'pending', text: '' } });
      setAudit(data.audit || []);
    } catch (err) {
      if (err.status === 401) setError('Token de administración inválido.');
      else setError('No pudimos cargar la configuración.');
    }
  }, [token]);

  useEffect(() => { if (ready && token) load(); }, [ready, token, load]);

  function enter(e) {
    e.preventDefault();
    sessionStorage.setItem('inkuby_admin', token);
    setReady(true);
  }

  async function save() {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const data = await api('/api/portal/admin/pricing', {
        method: 'PUT',
        headers: { 'X-Admin-Token': token },
        body: JSON.stringify({
          tiers: tiers.map((t) => ({
            id: t.id,
            name: t.name,
            min_cents: toCents(t.min),
            max_cents: t.max === '' ? null : toCents(t.max),
            fee_cents: toCents(t.fee),
            active: t.active,
          })),
          categories: categories.map((c) => ({
            id: c.id,
            name: c.name,
            commission_bps: c.bps === '' ? null : Number(c.bps),
            active: c.active,
          })),
          settings: {
            fee_timing: settings.fee_timing === '' ? null : settings.fee_timing,
            vault_insurance: settings.vault_insurance,
          },
        }),
      });
      setPricing(data);
      setAudit(data.audit || []);
      setNotice('Configuración guardada y registrada en el historial.');
    } catch (err) {
      setError(err.data?.error === 'porcentaje_invalido' ? 'El porcentaje debe estar entre 0 y 10000 puntos base (0 % – 100 %).' : 'No pudimos guardar.');
    } finally {
      setBusy(false);
    }
  }

  if (!ready) {
    return (
      <div className="mx-auto max-w-md">
        <SectionTitle title="Economía de proyectos" description="Acceso del equipo de inkuby." />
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
        <SectionTitle eyebrow="Administración" title="Economía de proyectos" description="Tramos de fee, porcentajes por categoría y condiciones de pago." />
        <div className="flex gap-2">
          <Button as="a" href="/panel/admin/profitability" variant="ghost">Rentabilidad</Button>
          <Button variant="ghost" onClick={() => { sessionStorage.removeItem('inkuby_admin'); setReady(false); setToken(''); }}>Salir</Button>
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-danger">{error}</p>}
      {notice && <p className="mt-4 text-sm text-accent">{notice}</p>}

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-petrol">Tramos de capital</h2>
        <div className="mt-3 grid gap-3">
          {tiers.map((t, i) => (
            <Card key={t.id} className="grid gap-3 p-4 sm:grid-cols-4">
              <label className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
                Plan
                <Input value={t.name} onChange={(e) => setTiers(tiers.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} className="mt-1" />
              </label>
              <label className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
                Fee de ingreso (USD)
                <Input value={t.fee} onChange={(e) => setTiers(tiers.map((x, j) => (j === i ? { ...x, fee: e.target.value } : x)))} className="mt-1" />
              </label>
              <label className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
                Desde (USD)
                <Input value={t.min} onChange={(e) => setTiers(tiers.map((x, j) => (j === i ? { ...x, min: e.target.value } : x)))} className="mt-1" />
              </label>
              <label className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
                Hasta (USD, vacío = sin tope)
                <Input value={t.max} onChange={(e) => setTiers(tiers.map((x, j) => (j === i ? { ...x, max: e.target.value } : x)))} className="mt-1" />
              </label>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-petrol">Porcentaje por categoría</h2>
        <p className="mt-1 text-sm text-muted">Puntos base sobre el capital levantado (100 bps = 1 %). Vacío = tarifa personalizada.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {categories.map((c, i) => (
            <Card key={c.id} className="grid grid-cols-[1fr_120px] items-end gap-3 p-4">
              <span className="text-[14px] font-semibold text-petrol">{c.name}</span>
              <label className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                bps
                <Input
                  value={c.bps}
                  placeholder="personalizada"
                  onChange={(e) => setCategories(categories.map((x, j) => (j === i ? { ...x, bps: e.target.value.replace(/[^\d]/g, '') } : x)))}
                  className="mt-1"
                />
              </label>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-petrol">Condiciones</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Card className="p-4">
            <label className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
              Momento del fee de ingreso
              <Select value={settings.fee_timing || ''} onChange={(e) => setSettings((s) => ({ ...s, fee_timing: e.target.value }))} className="mt-1">
                <option value="">Sin definir</option>
                <option value="upfront">Anticipado</option>
                <option value="from_capital">Descontado del capital levantado</option>
              </Select>
            </label>
          </Card>
          <Card className="p-4">
            <label className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
              Seguro del Vault
              <Select
                value={settings.vault_insurance?.status || 'pending'}
                onChange={(e) => setSettings((s) => ({ ...s, vault_insurance: { ...s.vault_insurance, status: e.target.value } }))}
                className="mt-1"
              >
                <option value="pending">Sin póliza contratada</option>
                <option value="active">Póliza activa</option>
              </Select>
            </label>
            <label className="mt-3 block text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
              Alcance / condiciones
              <Input value={settings.vault_insurance?.text || ''} onChange={(e) => setSettings((s) => ({ ...s, vault_insurance: { ...s.vault_insurance, text: e.target.value } }))} className="mt-1" />
            </label>
          </Card>
        </div>
      </section>

      <div className="mt-8 flex gap-2">
        <Button size="lg" onClick={save} disabled={busy}>{busy ? 'Guardando…' : 'Guardar cambios'}</Button>
        <Button variant="ghost" size="lg" onClick={load}>Recargar</Button>
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-petrol">Historial de cambios</h2>
        {audit.length === 0 ? (
          <p className="mt-3 text-sm text-muted">Todavía no hay modificaciones.</p>
        ) : (
          <ul className="mt-3 grid list-none gap-2 pl-0">
            {audit.map((a) => (
              <li key={a.id} className="rounded-lg border border-line bg-white px-4 py-3 text-[12px] text-muted">
                <b className="font-semibold text-petrol">{a.action}</b> · {a.entity_id || '—'} · {new Date(a.created_at).toLocaleString('es-CO')}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
