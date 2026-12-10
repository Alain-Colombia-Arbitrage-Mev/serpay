// Envía un código OTP y un enlace mágico para entrar al panel.
import { createHash, randomBytes } from 'node:crypto';
import { json, fail } from '@/lib/portal/auth-helpers';
import { query } from '@/lib/db';
import { canRequestCode, createCode } from '@/lib/portal/otp';

export const dynamic = 'force-dynamic';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const email = String((body && body.email) || '').trim().toLowerCase();
  if (!emailRe.test(email)) return fail('email_invalido', 422);

  if (!(await canRequestCode(email))) {
    return fail('demasiados_envios', 429);
  }

  const token = randomBytes(24).toString('hex');
  const hash = createHash('sha256').update(token).digest('hex');
  await query(
    `insert into login_tokens (token_hash, email, expires_at) values ($1, $2, now() + interval '30 minutes')`,
    [hash, email]
  );
  const code = await createCode(email);

  const origin = process.env.SITE_URL || new URL(request.url).origin;
  const link = `${origin}/api/portal/auth/verify?token=${token}`;

  if (process.env.RESEND_API_KEY) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || 'inkuby <hola@inkuby.com>',
        to: [email],
        subject: `Tu código de acceso: ${code}`,
        html: `<p>Tu código para entrar a inkuby es:</p>
               <p style="font-size:28px;font-weight:700;letter-spacing:6px">${code}</p>
               <p>Caduca en 10 minutos. También puedes entrar con este enlace de un solo uso:</p>
               <p><a href="${link}">Abrir mi panel</a> (vale 30 minutos)</p>`,
      }),
    });
    const sent = await res.json().catch(() => null);
    if (!res.ok) {
      console.error('[portal] error de Resend', res.status, sent && sent.message);
      return fail('no_se_pudo_enviar_email', 502);
    }
    console.log('[portal] acceso enviado', email, '· resend:', sent && sent.id);
    return json({ ok: true });
  }

  // Sin proveedor de correo solo se muestran los datos en desarrollo.
  if (process.env.NODE_ENV === 'production') return fail('correo_no_configurado', 503);
  console.log('[portal] enlace mágico:', email, link, '· código:', code);
  return json({ ok: true, dev_link: link, dev_code: code });
}
