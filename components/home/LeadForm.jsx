'use client';

import { useState } from 'react';
import s from '@/app/home.module.css';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const Arrow = () => (
  <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

// Formularios de la portada. kind: 'inversionista' (solo correo) | 'proyecto' (correo y descripción).
export default function LeadForm({ kind }) {
  const isProject = kind === 'proyecto';
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    const fail = (field, text) => {
      setMsg({ tone: 'err', text });
      form.elements[field].focus();
    };
    if (!EMAIL.test(d.email.trim())) return fail('email', 'Escribe un correo válido.');
    if (isProject && !d.project.trim()) return fail('project', 'Cuéntanos brevemente tu proyecto.');
    setBusy(true);
    setMsg({ text: 'Enviando…' });
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...d, form: 'incubadora', kind, page: '/' }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error('lead');
      form.reset();
      setMsg({ tone: 'ok', text: isProject ? 'Recibimos tu proyecto. Te escribiremos a tu correo.' : 'Listo. Te enviaremos la información a tu correo.' });
    } catch {
      setMsg({ tone: 'err', text: 'No pudimos enviar el formulario. Inténtalo de nuevo en un momento.' });
    } finally {
      setBusy(false);
    }
  }

  const trap = <input className={s.hp} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />;
  const status = <p className={[s.msg, msg?.tone && s[msg.tone]].filter(Boolean).join(' ')} role="status">{msg?.text}</p>;

  if (isProject) {
    return (
      <form className={s.form} onSubmit={submit} noValidate>
        <label>Tu correo<input name="email" type="email" placeholder="nombre@correo.com" autoComplete="email" required maxLength={120} /></label>
        <label>Tu proyecto<textarea name="project" placeholder="Describe tu idea o tu plan de expansión" maxLength={1500} required /></label>
        {trap}
        <button className={`${s.btn} ${s['btn-dark']}`} type="submit" disabled={busy}>Presentar mi proyecto <Arrow /></button>
        {status}
      </form>
    );
  }
  return (
    <form className={s.mini} onSubmit={submit} noValidate>
      <label htmlFor="inv-email">Tu correo</label>
      <div className={s.row}>
        <input id="inv-email" name="email" type="email" placeholder="nombre@correo.com" autoComplete="email" required maxLength={120} />
        {trap}
        <button className={s.btn} type="submit" disabled={busy}>Solicitar información</button>
      </div>
      {status}
    </form>
  );
}
