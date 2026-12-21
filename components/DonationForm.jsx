'use client';

import { useEffect, useMemo, useState } from 'react';

const PRESETS = [25, 50, 100];
const MIN = 5;

export default function DonationForm() {
  const [amount, setAmount] = useState(25);
  const [custom, setCustom] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [donationId, setDonationId] = useState(null);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setDonationId(params.get('donacion'));
  }, []);

  useEffect(() => {
    if (!donationId) return;
    let alive = true;
    async function poll() {
      try {
        const res = await fetch(`/api/donations/status?id=${donationId}`);
        const data = await res.json().catch(() => null);
        if (alive && data?.ok) setStatus(data);
      } catch {}
    }
    poll();
    const timer = setInterval(poll, 7000);
    return () => { alive = false; clearInterval(timer); };
  }, [donationId]);

  const value = useMemo(() => {
    const n = Number(String(custom || '').replace(/[^\d.]/g, ''));
    return custom === '' ? amount : n;
  }, [amount, custom]);

  const valid = value >= MIN && consent && !busy;

  async function donate(e) {
    e.preventDefault();
    if (!valid) {
      setError(value < MIN ? `La donación mínima es de $${MIN} USD.` : 'Acepta la condición de la donación.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/donations/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: value, name, email, message, website: '' }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.invoice_url) {
        setError(data?.message || 'No pudimos abrir el pago de la donación.');
        setBusy(false);
        return;
      }
      window.location.href = data.invoice_url;
    } catch {
      setError('No pudimos conectar con el procesador de pagos.');
      setBusy(false);
    }
  }

  if (donationId) {
    const copy = {
      paid: ['¡Gracias por tu donación!', 'Recibimos tu aporte y lo transferimos a SER ESPECIAL (Brasil). Te enviamos una confirmación si dejaste tu email.'],
      confirming: ['Confirmando el pago', 'La red está confirmando la transacción. Esta página se actualiza sola.'],
      failed: ['Pago no completado', 'La factura expiró o no se completó. Puedes intentarlo de nuevo.'],
      pending: ['Esperando tu pago', 'Abrimos la factura de NOWPayments. Cuando se confirme, esta página se actualiza.'],
    }[status?.status] || ['Revisando tu donación', 'Estamos consultando el estado del pago.'];

    return (
      <div className="ik-donate-box">
        <h3>{copy[0]}</h3>
        <p style={{ fontSize: 15, color: 'var(--ik-soft)', marginBottom: 14 }}>{copy[1]}</p>
        {status?.amount_usd ? <p style={{ fontWeight: 700, color: 'var(--ik-petrol)', marginBottom: 14 }}>Importe: ${Number(status.amount_usd).toLocaleString('en-US')} USD · destino: SER ESPECIAL (Brasil)</p> : null}
        <button type="button" className="btn btn-lime" onClick={() => { window.location.href = '/filantropia'; }}>Hacer otra donación</button>
      </div>
    );
  }

  return (
    <div className="ik-donate-box">
      <h3>Quiero donar</h3>
      <p id="dn-l" style={{ fontWeight: 700, fontSize: 15, color: 'var(--ik-petrol)' }}>Importe en dólares estadounidenses (USD)</p>
      <div className="ik-amts" role="group" aria-labelledby="dn-l">
        {PRESETS.map((v) => (
          <button key={v} type="button" aria-pressed={custom === '' && amount === v}
            onClick={() => { setAmount(v); setCustom(''); }}>
            {v} USD
          </button>
        ))}
        <button type="button" aria-pressed={custom !== ''} onClick={() => setCustom(custom || '')}>Otro importe</button>
      </div>
      {custom !== '' && (
        <div className="ik-field">
          <label htmlFor="dn-amt">Otro importe (USD)</label>
          <input id="dn-amt" inputMode="decimal" placeholder="Por ejemplo, 250" value={custom} onChange={(e) => setCustom(e.target.value)} />
        </div>
      )}
      <div className="ik-field">
        <label htmlFor="dn-name">Nombre (opcional)</label>
        <input id="dn-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      </div>
      <div className="ik-field">
        <label htmlFor="dn-email">Email para la confirmación (opcional)</label>
        <input id="dn-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
      </div>
      <div className="ik-field">
        <label htmlFor="dn-msg">Mensaje (opcional)</label>
        <input id="dn-msg" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={300} />
      </div>
      <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13, color: 'var(--ik-soft)', margin: '10px 0 16px' }}>
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ marginTop: 2 }} />
        <span>Entiendo que inkuby recauda la donación con NOWPayments y la transfiere a <b>SER ESPECIAL (Brasil)</b>.</span>
      </label>
      <button type="button" className="btn btn-lime" style={{ width: '100%', justifyContent: 'center' }} onClick={donate} disabled={busy}>
        {busy ? 'Abriendo pago…' : `Donar ${value >= MIN ? `$${Number(value).toLocaleString('en-US')}` : ''}`}
      </button>
      {error && <p style={{ color: '#b3261e', fontSize: 13, marginTop: 12 }} role="alert">{error}</p>}
      <p style={{ fontSize: 13, color: 'var(--ik-soft)', marginTop: 14 }}>
        Pago procesado con <b>NOWPayments</b>. Aceptamos donaciones desde ${MIN} USD. No se suman comisiones de la pasarela al importe.
      </p>
    </div>
  );
}
