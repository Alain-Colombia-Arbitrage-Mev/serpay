// Panel de finanzas: pagos del listing, pendientes y gastos para control de caja.
import { json, fail, isAdmin } from '@/lib/portal/auth-helpers';
import { one, query } from '@/lib/db';

export const dynamic = 'force-dynamic';

const USD = (v) => {
  const n = Number(String(v ?? '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) : 0;
};

export async function GET(request) {
  if (!isAdmin(request)) return fail('no_autorizado', 401);

  const { rows: orders } = await query(
    `select id, email, project, category, plan_id, tier_name, fee_cents, fee_usd, status, np_status,
            invoice_url, paid_at, created_at, docs_count, docs_skipped, financial_skipped, real_estate_type
     from listing_orders order by created_at desc limit 500`
  );
  const { rows: expenses } = await query(
    `select id, concept, category, amount_cents, expense_date, notes, created_by, created_at
     from admin_expenses order by expense_date desc, created_at desc limit 500`
  );
  const { rows: summary } = await query(
    `select
       coalesce(sum(fee_cents) filter (where status = 'paid'), 0)::bigint as paid_cents,
       coalesce(sum(fee_cents) filter (where status in ('pending', 'confirming')), 0)::bigint as pending_cents,
       count(*) filter (where status = 'paid')::int as paid_count,
       count(*) filter (where status in ('pending', 'confirming'))::int as pending_count,
       count(*)::int as total_count
     from listing_orders`
  );
  const { rows: exp } = await query(`select coalesce(sum(amount_cents), 0)::bigint as expenses_cents from admin_expenses`);

  const s = summary[0] || { paid_cents: 0, pending_cents: 0, paid_count: 0, pending_count: 0, total_count: 0 };
  const expensesCents = Number(exp[0]?.expenses_cents || 0);
  return json({
    orders,
    expenses,
    stats: {
      paid_cents: Number(s.paid_cents),
      pending_cents: Number(s.pending_cents),
      paid_count: Number(s.paid_count),
      pending_count: Number(s.pending_count),
      total_count: Number(s.total_count),
      expenses_cents: expensesCents,
      balance_cents: Number(s.paid_cents) - expensesCents,
    },
  });
}

export async function POST(request) {
  if (!isAdmin(request)) return fail('no_autorizado', 401);
  const body = await request.json().catch(() => null);
  if (!body) return fail('json_invalido', 400);
  const concept = String(body.concept || '').trim().slice(0, 160);
  const category = String(body.category || 'operacion').trim().slice(0, 40) || 'operacion';
  const amountCents = USD(body.amount);
  const date = /^\d{4}-\d{2}-\d{2}$/.test(String(body.date || '')) ? String(body.date) : null;
  const notes = String(body.notes || '').trim().slice(0, 600);

  if (concept.length < 3) return fail('concepto_invalido', 422, 'Escribe el concepto del gasto.');
  if (!amountCents) return fail('monto_invalido', 422, 'Escribe un monto mayor a cero.');

  const row = await one(
    `insert into admin_expenses (concept, category, amount_cents, expense_date, notes)
     values ($1, $2, $3, coalesce($4::date, current_date), $5)
     returning id, concept, amount_cents, expense_date`,
    [concept, category, amountCents, date, notes]
  );
  return json({ ok: true, expense: row }, 201);
}

export async function DELETE(request) {
  if (!isAdmin(request)) return fail('no_autorizado', 401);
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!/^[0-9a-f-]{36}$/.test(id)) return fail('id_invalido', 422);
  await query('delete from admin_expenses where id = $1', [id]);
  return json({ ok: true });
}
