'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { api, isConfigured } from '@/lib/portal';
import { Button, Card, EmptyState, Input, SectionTitle } from '@/components/portal/ui';
import ProjectCard from '@/components/portal/ProjectCard';

export default function PanelHome() {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState(null);
  const [email, setEmail] = useState('');
  const [link, setLink] = useState('');
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState('');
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
      setSent(true);
      setLink(res.dev_link || '');
      if (res.dev_code) setCode(res.dev_code);
    } catch (err) {
      const map = { acceso_restringido: 'Este correo no está autorizado para entrar al panel.',
        422: 'Ese correo no parece válido.',
        429: 'Has pedido varios códigos seguidos. Espera unos minutos.',
      };
      setError(map[err.status] || 'No pudimos enviar el acceso.');
    } finally {
      setBusy(false);
    }
  }

  // Con 6 dígitos se envía solo y el campo acepta pegar el código completo.
  useEffect(() => {
    if (sent && code.length === 6 && !busy && !error) {
      const timer = setTimeout(() => verifyCode({ preventDefault() {} }), 250);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [code, sent, busy, error]);

  async function verifyCode(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api('/api/auth/otp/verify', { method: 'POST', body: JSON.stringify({ email, code }) });
      await load();
    } catch (err) {
      const map = { acceso_restringido: 'Este correo no está autorizado para entrar al panel.',
        codigo_invalido: `Código incorrecto.${err.data?.intentos >= 0 ? ` Te quedan ${err.data.intentos} intentos.` : ''}`,
        codigo_expirado: 'El código caducó. Pide otro.',
        demasiados_intentos_otp: 'Demasiados intentos con este código. Pide uno nuevo.',
      };
      setError(map[err.data?.error] || 'No pudimos validar el código.');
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
      const challenge = await api(`/api/auth/wallet/challenge?address=${address}`);
      const signature = await window.ethereum.request({ method: 'personal_sign', params: [challenge.message, address] });
      await api('/api/auth/wallet/verify', {
        method: 'POST',
        body: JSON.stringify({ address, signature, nonce: challenge.nonce }),
      });
      await load();
    } catch {
      setError('No pudimos verificar la firma de tu wallet.');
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
        <SectionTitle title="Acceso al panel" description="Te enviamos un código de 6 dígitos y un enlace de un solo uso. También puedes entrar con tu wallet." />
        <Card as="form" onSubmit={sendLink} className="mt-8 p-6">
          <label className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-muted" htmlFor="email">Correo</label>
          <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@proyecto.com" className="mt-2" />
          <Button type="submit" variant="accent" size="lg" className="mt-5 w-full" disabled={busy}>
            {busy ? 'Enviando…' : 'Enviar código de acceso'}
          </Button>
          <Button type="button" variant="ghost" size="lg" className="mt-3 w-full" onClick={walletLogin}>
            Entrar con wallet
          </Button>
          {error && <p className="mt-3 text-[13px] text-danger">{error}</p>}
        </Card>

        {sent && (
          <Card as="form" onSubmit={verifyCode} className="mt-4 p-6">
            <p className="text-sm text-muted">
              Te enviamos un código de 6 dígitos a <b className="text-petrol">{email}</b>. Escríbelo aquí:
            </p>
            <Input
              id="otp"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="000000"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className="mt-3 text-center text-[22px] tracking-[10px]"
            />
            <Button type="submit" size="lg" className="mt-4 w-full" disabled={busy || code.length !== 6}>
              {busy ? 'Validando…' : 'Entrar con código'}
            </Button>
            <p className="mt-3 text-[12px] text-muted">También puedes abrir el enlace del correo: caduca en 30 minutos.</p>
            {link && <p className="mt-2 break-all text-[13px] text-accent">{link}</p>}
          </Card>
        )}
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
