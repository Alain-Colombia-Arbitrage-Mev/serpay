// Factura del listing fee con NOWPayments para un proyecto del portal.
import { json, fail, userRow, isAdmin } from '@/lib/portal/auth-helpers';
import { one, query } from '@/lib/db';
import { env } from '@/lib/portal/env';
import { recordEvent } from '@/lib/portal/events';
import { apiBase, feeUsd } from '@/lib/listing';

export const dynamic = 'force-dynamic';

export async function POST(request, { params }) {
  const { id } = await params;
  const project = await one('select id, user_id, status, title from projects where id = $1', [id]);
  if (!project) return fail('no_encontrado', 404);

  const user = await userRow();
  if (!(isAdmin(request) || (user && user.id === project.user_id))) return fail('sin_permiso', 403);
  if (project.status === 'published' || project.status === 'paid') return fail('ya_pagado', 409);

  const brochure = await one(`select id from files where project_id = $1 and kind = 'brochure' limit 1`, [id]);
  if (!brochure) return fail('se_requiere_brochure', 409);

  const e = await env();
  if (!e.NOWPAYMENTS_API_KEY) return fail('pagos_no_configurados', 503);

  const site = e.SITE_URL || new URL(request.url).origin;
  const amount = feeUsd(e);
  const res = await fetch(`${apiBase(e)}/invoice`, {
    method: 'POST',
    headers: { 'x-api-key': e.NOWPAYMENTS_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      price_amount: amount,
      price_currency: 'usd',
      order_id: id,
      order_description: `Listing fee inkuby · ${project.title}`,
      ipn_callback_url: `${site}/api/portal/payments/ipn`,
      success_url: `${site}/panel/proyecto/${id}?pago=ok`,
      cancel_url: `${site}/panel/proyecto/${id}?pago=cancelado`,
    }),
  });
  const invoice = await res.json().catch(() => null);
  if (!res.ok || !invoice || !invoice.invoice_url) return fail('no_se_pudo_crear_factura', 502);

  await query(
    `insert into payments (project_id, provider, provider_invoice_id, amount_cents, currency, status, raw)
     values ($1, 'nowpayments', $2, $3, 'USD', 'pending', $4::jsonb)
     on conflict (provider, provider_invoice_id) where provider_invoice_id is not null
     do update set status = 'pending', updated_at = now()`,
    [id, String(invoice.id || ''), Math.round(amount * 100), JSON.stringify(invoice)]
  );
  await query(`update projects set status = 'pending' where id = $1 and status = 'draft'`, [id]);
  await recordEvent(id, 'checkout_created', {
    actor: user ? 'user' : 'admin',
    actorId: user ? user.id : null,
    data: { invoiceId: invoice.id, amount },
  });
  return json({ invoice_url: invoice.invoice_url, invoice_id: invoice.id, order_id: id });
}
