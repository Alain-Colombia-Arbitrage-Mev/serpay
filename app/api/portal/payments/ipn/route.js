// Webhook de NOWPayments: verifica la firma y marca el proyecto como pagado.
import { one, query } from '@/lib/db';
import { env } from '@/lib/portal/env';
import { hmacSha512Hex, safeEqual, sortKeys } from '@/lib/listing';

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

  const paid =
    (payload.payment_status === 'finished' || payload.payment_status === 'confirmed') &&
    String(payload.price_currency || '').toLowerCase() === 'usd' &&
    Number(payload.price_amount || 0) >= Number(e.LISTING_FEE_USD || 15000);

  if (paid && project.status !== 'published') {
    await query(`update projects set status = 'paid', updated_at = now() where id = $1`, [project.id]);
  }
  return Response.json({ ok: true });
}
