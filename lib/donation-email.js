// Agradecimiento por email tras una donación confirmada a SER ESPECIAL.
const usd = (n) => `$${Number(n || 0).toLocaleString('en-US')}`;
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function sendDonationEmail(env, r) {
  const key = env.RESEND_API_KEY;
  const to = r.donor && r.donor.email;
  if (!key || !to) return false;
  const from = env.EMAIL_FROM || 'inkuby <hola@inkuby.com>';
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#f4f7f6;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;color:#103d40">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border:1px solid #cfdcd9;border-radius:16px;overflow:hidden">
  <tr><td style="background:#103d40;padding:22px 28px"><p style="margin:0;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#ccf36b;font-weight:700">inkuby</p>
  <h1 style="margin:6px 0 0;font-size:22px;color:#fff">Gracias por tu donación</h1></td></tr>
  <tr><td style="padding:26px 28px">
  <p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#3c5451">Hola ${esc(r.donor?.name || '')}, recibimos tu donación de <b>${usd(r.amount_usd)} USD</b> para <b>SER ESPECIAL (Brasil)</b>. inkuby procesa el pago y transfiere el importe a la asociación.</p>
  <p style="margin:0 0 14px;font-size:13px;color:#516867">Referencia: ${esc(r.id)}</p>
  <p style="margin:0;font-size:12px;color:#516867">Este correo confirma el procesamiento del pago. Si necesitas un comprobante adicional, responde a este correo o escribe a hola@inkuby.com.</p>
  </td></tr>
  <tr><td style="background:#0b2023;padding:14px 28px;color:#9db3b0;font-size:11px">inkuby · donaciones para SER ESPECIAL (Brasil)</td></tr>
  </table></td></tr></table></body></html>`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [to], subject: 'Gracias por tu donación a SER ESPECIAL', html }),
  });
  if (!res.ok) {
    console.error('resend_donation_error', res.status, (await res.text().catch(() => '')).slice(0, 200));
    return false;
  }
  return true;
}
