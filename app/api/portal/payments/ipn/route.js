// Webhook de NOWPayments: verifica la firma, actualiza el pago y el proyecto.
import { one, query } from '@/lib/db';
import { env } from '@/lib/portal/env';
import { recordEvent } from '@/lib/portal/events';
import { hmacSha512Hex, mapStatus, safeEqual, sortKeys } from '@/lib/listing';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  const raw = await request.text();
  const e = await env();
  const secret = e.NOWPAYMENTS_IPN_SECRET;
  if (!secret) return new Response('ipn_no_configurado', { status: 503 });

  const signature = request.headers.get('x-nowpayments-sig') || '';
  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return new Response('json_invalido', { status: 400 });
  }
  const expected = await hmacSha512Hex(secret, JSON.stringify(sortKeys(payload)));
  if (!safeEqual(expected, signature)) return new Response('firma_invalida', { status: 401 });

  const orderId = payload.order_id;
  if (!orderId) return Response.json({ ok: true, ignored: 'sin_orden' });

  const project = await one('select id, status from projects where id = $1', [orderId]);
  if (!project) return Response.json({ ok: true, ignored: 'orden_desconocida' });

  const status = mapStatus(payload.payment_status);
  // El CHECK de payments usa 'confirmed'; mapStatus devuelve 'paid' para el proyecto.
  const paymentStatus = status === 'paid' ? 'confirmed' : status === 'confirming' ? 'pending' : status;
  await query(
    `update payments set status = $2, provider_payment_id = $3, raw = $4::jsonb, updated_at = now()
     where project_id = $1 and (provider_invoice_id = $5 or provider_invoice_id is null)`,
    [project.id, paymentStatus, String(payload.payment_id || ''), JSON.stringify(payload), String(payload.invoice_id || '')]
  );

  if (status === 'paid' && project.status !== 'published') {
    await query(`update projects set status = 'paid' where id = $1`, [project.id]);
    await recordEvent(project.id, 'payment_confirmed', {
      actor: 'system',
      data: { paymentStatus: payload.payment_status, amount: payload.price_amount },
    });
  }
  return Response.json({ ok: true });
}
