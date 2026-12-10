'use client';

import { useCallback, useEffect, useState } from 'react';
import { api, isConfigured } from '@/lib/portal';
import { Button, Card, EmptyState, Input, SectionTitle } from '@/components/portal/ui';
import ProjectCard from '@/components/portal/ProjectCard';

export default function PanelHome() {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState(null);
  const [email, setEmail] = useState('');
  const [link, setLink] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      setUser(await api('/api/auth/me'));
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

  async function logout() {
    await api('/api/auth/logout', { method: 'POST' });
    setUser(null);
    setProjects(null);
  }

  if (!isConfigured()) {
    return <Card className="mx-auto max-w-xl p-8"><SectionTitle title="Panel en preparación" /></Card>;
  }

  if (user === null) {
    return (
      <div className="mx-auto max-w-md">
        <SectionTitle title="Acceso al panel" description="Te enviamos un enlace de un solo uso. También puedes entrar con tu wallet." />
        <Card as="form" onSubmit={sendLink} className="mt-8 p-6">
          <label className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-muted" htmlFor="email">Correo</label>
          <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@proyecto.com" className="mt-2" />
          <Button type="submit" variant="accent" size="lg" className="mt-5 w-full" disabled={busy}>
            {busy ? 'Enviando…' : 'Enviar enlace de acceso'}
          </Button>
          {link && <p className="mt-4 break-all text-[13px] text-accent">{link}</p>}
          {error && <p className="mt-3 text-[13px] text-danger">{error}</p>}
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle eyebrow="Panel del cliente" title="Mis proyectos" description={user.email || user.wallet} />
        <div className="flex gap-2">
          <Button as="a" href="/panel/nuevo">Nuevo proyecto</Button>
          <Button variant="ghost" onClick={logout}>Salir</Button>
        </div>
      </div>

      {projects === null ? (
        <p className="mt-10 text-sm text-muted">Cargando…</p>
      ) : projects.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title="Todavía no tienes proyectos"
            description="Crea el primero: ficha, brochure en PDF y vídeos de marketing. Cuando lo envíes y pagues el listing fee, entra en revisión para publicarse en el catálogo."
            action={<Button as="a" href="/panel/nuevo" variant="accent">Crear mi proyecto</Button>}
          />
        </div>
      ) : (
        <ul className="mt-8 grid list-none gap-3 pl-0">
          {projects.map((p) => (
            <li key={p.id}><ProjectCard project={p} /></li>
          ))}
        </ul>
      )}
    </div>
  );
}
