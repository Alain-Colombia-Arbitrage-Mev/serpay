'use client';

import { useCallback, useEffect, useState } from 'react';
import { api, isConfigured, money, STATUS_LABEL, STATUS_STYLE } from '@/lib/portal';

export default function PanelHome() {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState(null);
  const [email, setEmail] = useState('');
  const [link, setLink] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const me = await api('/api/auth/me');
      setUser(me);
      const data = await api('/api/my/projects');
      setProjects(data.projects || []);
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function sendLink(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await api('/api/auth/email', { method: 'POST', body: JSON.stringify({ email }) });
      setLink(res.dev_link || 'Revisa tu correo: te enviamos el enlace de acceso.');
    } catch (err) {
      setError(err.status === 422 ? 'Ese correo no parece válido.' : 'No pudimos enviar el enlace.');
    } finally {
      setBusy(false);
    }
  }

  async function walletLogin() {
    setError('');
    if (!window.ethereum) {
      setError('No detectamos una wallet en este navegador.');
      return;
    }
    try {
      const [address] = await window.ethereum.request({ method: 'eth_requestAccounts' });
      const ch = await api(`/api/auth/wallet/challenge?address=${address}`);
      const signature = await window.ethereum.request({ method: 'personal_sign', params: [ch.message, address] });
      await api('/api/auth/wallet/verify', {
        method: 'POST',
        body: JSON.stringify({ address, signature, nonce: ch.nonce }),
      });
      await load();
    } catch (err) {
      setError('No pudimos verificar la firma de tu wallet.');
    }
  }

  async function logout() {
    await api('/api/auth/logout', { method: 'POST' });
    setUser(null);
    setProjects(null);
  }

  if (!isConfigured()) {
    return (
      <div className="mx-auto max-w-xl rounded-card border border-line bg-white p-8 shadow-card">
        <h1 className="font-sans text-2xl font-semibold tracking-tight text-petrol">Panel en preparación</h1>
        <p className="mt-2 text-[15px] text-muted">
          El servicio del portal todavía no está conectado en este entorno. En cuanto se despliegue el API,
          aquí podrás entrar con tu correo o tu wallet y subir tus proyectos.
        </p>
      </div>
    );
  }

  if (user === null) {
    return (
      <div className="mx-auto max-w-md">
        <h1 className="font-sans text-3xl font-semibold tracking-tight text-petrol">Acceso al panel</h1>
        <p className="mt-2 text-[15px] text-muted">Te enviamos un enlace de un solo uso. También podrás entrar con tu wallet.</p>
        <form onSubmit={sendLink} className="mt-8 rounded-card border border-line bg-white p-6 shadow-card">
          <label className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-muted" htmlFor="email">Correo</label>
          <input
            id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@proyecto.com"
            className="mt-2 h-12 w-full rounded-lg border border-line px-4 text-[15px] outline-none focus:border-petrol"
          />
          <button disabled={busy} className="mt-5 h-12 w-full rounded-full border-0 bg-lime px-6 font-semibold text-petrol transition hover:bg-lime-soft disabled:opacity-60">
            {busy ? 'Enviando…' : 'Enviar enlace de acceso'}
          </button>
          <button type="button" onClick={walletLogin} className="mt-3 h-12 w-full rounded-full border border-line bg-white px-6 font-semibold text-petrol transition hover:border-petrol">
            Entrar con wallet
          </button>
          {link && <p className="mt-4 break-all text-[13px] text-accent">{link}</p>}
          {error && <p className="mt-3 text-[13px] text-danger">{error}</p>}
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-accent">Panel del cliente</p>
          <h1 className="mt-1 font-sans text-3xl font-semibold tracking-tight text-petrol">Mis proyectos</h1>
          <p className="mt-1 text-sm text-muted">{user.email || user.wallet}</p>
        </div>
        <div className="flex gap-2">
          <a href="/panel/nuevo" className="inline-flex h-11 items-center rounded-full border-0 bg-petrol px-5 text-sm font-semibold text-white hover:bg-petrol-deep">
            Nuevo proyecto
          </a>
          <button onClick={logout} className="inline-flex h-11 items-center rounded-full border border-line bg-white px-5 text-sm font-semibold text-muted hover:border-petrol">
            Salir
          </button>
        </div>
      </div>

      {projects === null ? (
        <p className="mt-10 text-sm text-muted">Cargando…</p>
      ) : projects.length === 0 ? (
        <div className="mt-10 rounded-card border border-dashed border-line bg-white p-10 text-center">
          <p className="text-lg font-semibold text-petrol">Todavía no tienes proyectos</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Crea el primero: ficha, brochure en PDF y vídeos de marketing. Cuando lo envíes y pagues el listing fee,
            entra en revisión para publicarse en el catálogo.
          </p>
          <a href="/panel/nuevo" className="mt-6 inline-flex h-11 items-center rounded-full bg-lime px-6 text-sm font-semibold text-petrol hover:bg-lime-soft">
            Crear mi proyecto
          </a>
        </div>
      ) : (
        <ul className="mt-8 grid list-none gap-3 pl-0">
          {projects.map((p) => (
            <li key={p.id}>
              <a href={`/panel/proyecto/${p.id}`} className="flex flex-wrap items-center justify-between gap-4 rounded-card border border-line bg-white p-5 transition hover:border-line-strong hover:shadow-card">
                <div className="min-w-0">
                  <p className="truncate text-[17px] font-semibold text-petrol">{p.title}</p>
                  <p className="mt-1 text-sm text-muted">
                    {p.sector} · {p.country} · {money(p.soft_cap)} – {money(p.hard_cap)}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1 text-[12px] font-semibold ${STATUS_STYLE[p.status] || 'bg-inset text-muted'}`}>
                  {STATUS_LABEL[p.status] || p.status}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
