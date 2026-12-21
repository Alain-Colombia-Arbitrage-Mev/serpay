// Comprobante de pago profesional enviado por email al confirmarse el listing fee.
import { BILLING, BILLING_ROWS } from './billing';

const usd = (cents) => `$${(Number(cents || 0) / 100).toLocaleString('en-US')}`;
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = (iso) => {
  try {
    return new Date(iso).toLocaleString('es-CO', { dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Bogota' });
  } catch {
    return String(iso || '');
  }
};

export function receiptHtml(r) {
  const a = r.application || {};
  const plan = r.tier_name || '—';
  const fee = r.fee_cents ? usd(r.fee_cents) : usd(Math.round(Number(r.fee_usd || 0) * 100));
  const rows = [
    ['Proyecto', a.project || '—'],
    ['Plan', `${plan} · fee de ingreso`],
    ['Importe pagado', `${fee} USD`],
    ['Estado', 'Pagado'],
    ['Fecha de pago', fmtDate(r.paid_at || r.updated_at)],
    ['Referencia', r.id],
    ['Factura NOWPayments', r.invoice_id || '—'],
    ['Método', 'NOWPayments (cripto)'],
  ];
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f7f6;font-family:'Helvetica Neue',Arial,sans-serif;color:#103d40">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7f6;padding:24px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #cfdcd9;border-radius:16px;overflow:hidden">
  <tr><td style="background:#103d40;padding:22px 28px">
    <p style="margin:0;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#ccf36b;font-weight:700">inkuby</p>
    <h1 style="margin:6px 0 0;font-size:22px;line-height:1.2;color:#ffffff">Comprobante de pago</h1>
    <p style="margin:6px 0 0;font-size:13px;color:#c6d5d2">Listing fee · ${esc(plan)}</p>
  </td></tr>
  <tr><td style="padding:26px 28px">
    <p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#3c5451">Hola ${esc(a.name || '')}, confirmamos tu pago. Este documento sirve como comprobante del fee de ingreso pagado a ${esc(BILLING.company)}.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #cfdcd9;border-radius:12px;overflow:hidden;font-size:13px">
      ${rows.map(([k, v], i) => `<tr style="background:${i % 2 ? '#f4f7f6' : '#ffffff'}">
        <td style="padding:10px 14px;color:#516867;width:46%">${esc(k)}</td>
        <td style="padding:10px 14px;font-weight:600;color:#103d40">${esc(v)}</td>
      </tr>`).join('')}
    </table>

    <h2 style="margin:24px 0 8px;font-size:14px;color:#103d40">Datos del emisor</h2>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #cfdcd9;border-radius:12px;overflow:hidden;font-size:13px">
      ${BILLING_ROWS.map(([k, v], i) => `<tr style="background:${i % 2 ? '#f4f7f6' : '#ffffff'}">
        <td style="padding:9px 14px;color:#516867;width:46%">${esc(k)}</td>
        <td style="padding:9px 14px;font-weight:600;color:#103d40">${esc(v)}</td>
      </tr>`).join('')}
    </table>

    <p style="margin:20px 0 0;font-size:12px;line-height:1.6;color:#516867">Este comprobante cubre únicamente el <b>fee de ingreso</b>, cobrado neto. Los fees de éxito y comisiones de Inkuby se descuentan más adelante, del desembolso efectivo, y se facturan por separado. No incluye impuestos aplicables distintos de los aquí indicados.</p>
    <p style="margin:10px 0 0;font-size:12px;color:#516867">Si necesitas una factura electrónica o algún ajuste, responde a este correo desde ${esc(BILLING.email)}.</p>
  </td></tr>
  <tr><td style="background:#0b2023;padding:16px 28px;color:#9db3b0;font-size:11px;line-height:1.5">
    ${esc(BILLING.company)} · NIT ${esc(BILLING.nit)}-${esc(BILLING.dv)} · ${esc(BILLING.address)}, ${esc(BILLING.city)}, ${esc(BILLING.department)}, ${esc(BILLING.country)}<br>
    Comprobante generado automáticamente por inkuby · referencia ${esc(r.id || '')}
  </td></tr>
</table>
</td></tr></table></body></html>`;
}

// Envía el comprobante con Resend. Devuelve true si se envió.
export async function sendReceiptEmail(env, record) {
  const key = env.RESEND_API_KEY;
  const to = record.application && record.application.email;
  if (!key || !to) return false;
  const from = env.EMAIL_FROM || 'inkuby <hola@inkuby.com>';
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Comprobante de pago · ${record.tier_name || 'Listing fee'} · inkuby`,
      html: receiptHtml(record),
    }),
  });
  if (!res.ok) {
    console.error('resend_receipt_error', res.status, (await res.text().catch(() => '')).slice(0, 200));
    return false;
  }
  return true;
}
