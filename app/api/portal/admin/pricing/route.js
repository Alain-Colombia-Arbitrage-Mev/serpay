// Administración de tarifas: lectura, actualización y audit log.
import { json, fail, isAdmin } from '@/lib/portal/auth-helpers';
import { query } from '@/lib/db';
import { getPricing } from '@/lib/portal/pricing';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  if (!isAdmin(request)) return fail('no_autorizado', 401);
  const pricing = await getPricing();
  const { rows: audit } = await query(
    `select id, actor, action, entity, entity_id, before, after, created_at
     from pricing_audit order by created_at desc limit 50`
  );
  return json({ ...pricing, audit });
}

export async function PUT(request) {
  if (!isAdmin(request)) return fail('no_autorizado', 401);
  const body = await request.json().catch(() => null);
  if (!body) return fail('json_invalido', 400);

  const before = await getPricing();
  const changed = [];

  if (Array.isArray(body.tiers)) {
    for (const t of body.tiers) {
      if (!t.id) continue;
      const min = Math.max(0, Math.round(Number(t.min_cents ?? 0)));
      const max = t.max_cents === null || t.max_cents === '' ? null : Math.round(Number(t.max_cents));
      const fee = Math.max(0, Math.round(Number(t.fee_cents ?? 0)));
      if (max !== null && max <= min) return fail('rango_invalido', 422);
      await query(
        `update pricing_tiers set name = coalesce(nullif($2,''), name), min_cents = $3, max_cents = $4,
           fee_cents = $5, active = coalesce($6, active), updated_at = now()
         where id = $1`,
        [t.id, String(t.name || ''), min, max, fee, t.active === undefined ? null : Boolean(t.active)]
      );
      changed.push({ entity: 'tier', entity_id: t.id });
    }
  }

  if (Array.isArray(body.categories)) {
    for (const c of body.categories) {
      if (!c.id) continue;
      const bps = c.commission_bps === null || c.commission_bps === '' ? null : Number(c.commission_bps);
      if (bps !== null && (!Number.isInteger(bps) || bps < 0 || bps > 10_000)) return fail('porcentaje_invalido', 422);
      await query(
        `update pricing_categories set name = coalesce(nullif($2,''), name), commission_bps = $3,
           active = coalesce($4, active), updated_at = now() where id = $1`,
        [c.id, String(c.name || ''), bps, c.active === undefined ? null : Boolean(c.active)]
      );
      changed.push({ entity: 'category', entity_id: c.id });
    }
  }

  if (body.settings && typeof body.settings === 'object') {
    for (const [key, value] of Object.entries(body.settings)) {
      await query(
        `insert into pricing_settings (key, value) values ($1, $2::jsonb)
         on conflict (key) do update set value = excluded.value, updated_at = now()`,
        [key, JSON.stringify(value)]
      );
      changed.push({ entity: 'setting', entity_id: key });
    }
  }

  const after = await getPricing();
  await query(
    `insert into pricing_audit (actor, action, entity, entity_id, before, after)
     values ('admin', 'pricing_updated', $1, null, $2::jsonb, $3::jsonb)`,
    [changed.map((c) => `${c.entity}:${c.entity_id}`).join(','), JSON.stringify(before), JSON.stringify(after)]
  );

  return json(after);
}
