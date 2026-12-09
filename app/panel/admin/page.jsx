'use client';

import { useCallback, useEffect, useState } from 'react';
import { api, isConfigured, money, STATUS_LABEL, STATUS_STYLE } from '@/lib/portal';

const TABS = [
  ['paid', 'Pagados · por publicar'],
  ['pending', 'Pendientes de pago'],
  ['draft', 'Borradores'],
  ['published', 'Publicados'],
  ['', 'Todos'],
];

export default function AdminPanel() {
  const [token, setToken] = useState('');
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState('paid');
  const [projects, setProjects] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? sessionStorage.getItem('inkuby_admin') : '';
    if (saved) {
      setToken(saved);
      setReady(true);
    }
  }, []);

  const load = useCallback(async (status) => {
    setError('');
    try {
      const query = status ? `?status=${status}` : '';
      const data = await api(`/api/admin/projects${query}`, { headers: { 'X-Admin-Token': token } });
      setProjects(data.projects || []);
    } catch (err) {
      if (err.status === 401) setError('Token de administración inválido.');
      else setError('No pudimos cargar la cola de revisión.');
      setProjects([]);
    }
  }, [token]);

  useEffect(() => {
    if (ready && token) load(tab);
  }, [ready, token, tab, load]);

  function enter(e) {
    e.preventDefault();
    sessionStorage.setItem('inkuby_admin', token);
    setReady(true);
  }

  async function action(id, kind) {
    setBusy(id);
    setError('');
    try {
      if (kind === 'publish') {
        await api(`/api/admin/projects/${id}/publish`, { method: 'POST', headers: { 'X-Admin-Token': token } });
      } else {
        await api(`/api/admin/projects/${id}/unpublish`, { method: 'POST', headers: { 'X-Admin-Token': token } });
      }
      await load(tab);
    } catch (err) {
      setError(err.status === 409 ? 'Solo se publican proyectos ya pagados.' : 'No pudimos actualizar el proyecto.');
    } finally {
      setBusy('');
    }
  }

  if (!isConfigured()) {
    return <p className="text-sm text-muted">El servicio del portal no está conectado en este entorno.</p>;
  }

  if (!ready) {
    return (
      <div className="mx-auto max-w-md">
        <h1 className="font-sans text-3xl font-semibold tracking-tight text-petrol">Revisión de proyectos</h1>
        <p className="mt-2 text-sm text-muted">Acceso del equipo de inkuby.</p>
        <form onSubmit={enter} className="mt-8 rounded-card border border-line bg-white p-6 shadow-card">
          <label htmlFor="token" className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Token de administración</label>
          <input id="token" type="password" required value={token} onChange={(e) => setToken(e.target.value)}
            className="mt-2 h-12 w-full rounded-lg border border-line px-4 text-[15px] outline-none focus:border-petrol" />
          <button className="mt-5 h-12 w-full rounded-full border-0 bg-petrol px-6 font-semibold text-white hover:bg-petrol-deep">Entrar</button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-accent">Equipo inkuby</p>
          <h1 className="mt-1 font-sans text-3xl font-semibold tracking-tight text-petrol">Revisión de proyectos</h1>
        </div>
        <button onClick={() => { sessionStorage.removeItem('inkuby_admin'); setReady(false); setToken(''); setProjects(null); }}
          className="h-11 rounded-full border border-line bg-white px-5 text-sm font-semibold text-muted hover:border-petrol">
          Salir
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {TABS.map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)}
            className={`rounded-full border px-4 py-2 text-[13px] font-semibold ${tab === id ? 'border-petrol bg-petrol text-white' : 'border-line bg-white text-muted hover:border-petrol'}`}>
            {label}
          </button>
        ))}
      </div>

      {error && <p className="mt-4 text-sm text-danger">{error}</p>}

      {projects === null ? (
        <p className="mt-8 text-sm text-muted">Cargando…</p>
      ) : projects.length === 0 ? (
        <p className="mt-8 rounded-card border border-dashed border-line bg-white p-8 text-center text-sm text-muted">No hay proyectos en esta vista.</p>
      ) : (
        <ul className="mt-6 grid list-none gap-3 pl-0">
          {projects.map((p) => (
            <li key={p.id} className="rounded-card border border-line bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-[17px] font-semibold text-petrol">{p.title}</p>
                  <p className="mt-1 text-sm text-muted">
                    {p.sector} · {p.country} · {money(p.soft_cap)} – {money(p.hard_cap)} · plazo {p.term_months} meses
                  </p>
                  <p className="mt-1 text-[12px] text-muted">
                    {(p.files || []).length} archivo(s) · {(p.files || []).map((f) => f.kind).join(', ') || 'sin documentos'}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1 text-[12px] font-semibold ${STATUS_STYLE[p.status] || 'bg-inset text-muted'}`}>
                  {STATUS_LABEL[p.status] || p.status}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {(p.status === 'paid' || p.status === 'published') && (
                  <button disabled={busy === p.id} onClick={() => action(p.id, 'publish')}
                    className="h-10 rounded-full border-0 bg-lime px-5 text-[13px] font-semibold text-petrol hover:bg-lime-soft disabled:opacity-60">
                    {p.status === 'published' ? 'Republicar' : 'Publicar en el catálogo'}
                  </button>
                )}
                {p.status !== 'draft' && (
                  <button disabled={busy === p.id} onClick={() => action(p.id, 'draft')}
                    className="h-10 rounded-full border border-line bg-white px-5 text-[13px] font-semibold text-muted hover:border-petrol disabled:opacity-60">
                    Devolver a borrador
                  </button>
                )}
                <a href={`/oportunidad/${p.id}`} className="inline-flex h-10 items-center rounded-full border border-line bg-white px-5 text-[13px] font-semibold text-accent hover:border-petrol">
                  Ver ficha pública ↗
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
