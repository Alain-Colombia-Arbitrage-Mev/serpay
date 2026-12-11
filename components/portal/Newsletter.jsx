'use client';

import { useState } from 'react';

// Alta rápida de email marketing desde el footer.
export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');

  async function submit(e) {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch('/api/portal/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'footer', interest: 'newsletter', tags: ['footer'], consent: true }),
      });
      setState(res.ok ? 'done' : 'error');
    } catch {
      setState('error');
    }
  }

  if (state === 'done') {
    return <p className="text-[13px] text-[#c6d5d2]">Listo, te escribiremos con lo importante.</p>;
  }

  return (
    <form onSubmit={submit} className="flex flex-wrap items-center gap-2">
      <label htmlFor="nl-email" className="sr-only">Correo para novedades</label>
      <input
        id="nl-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="tu@correo.com"
        className="h-10 w-full max-w-[240px] rounded-lg border border-white/20 bg-white/5 px-3 text-[13px] text-white placeholder:text-[#869e9b] outline-none focus:border-white/60"
      />
      <button
        type="submit"
        disabled={state === 'sending'}
        className="h-10 rounded-full border-0 bg-[#ccf36b] px-4 text-[13px] font-semibold text-[#103d40] transition hover:bg-[#d9f78c] disabled:opacity-60"
      >
        {state === 'sending' ? 'Enviando…' : 'Recibir novedades'}
      </button>
      {state === 'error' && <p className="text-[12px] text-[#f0b8b3]">No pudimos suscribirte.</p>}
    </form>
  );
}
