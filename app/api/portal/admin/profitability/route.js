// Rentabilidad por proyecto y costos internos (solo administración).
import { json, fail, isAdmin } from '@/lib/portal/auth-helpers';
import { query } from '@/lib/db';
import { computeProfitability, getServiceCosts, listProfitability } from '@/lib/portal/profitability';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  if (!isAdmin(request)) return fail('no_autorizado', 401);
  const [rows, serviceCosts] = await Promise.all([listProfitability(), getServiceCosts()]);
  return json({ projects: rows, service_costs: serviceCosts });
}

export async function PUT(request) {
  if (!isAdmin(request)) return fail('no_autorizado', 401);
  const body = await request.json().catch(() => null);
  if (!body) return fail('json_invalido', 400);

  if (Array.isArray(body.service_costs)) {
    for (const item of body.service_costs) {
      if (!item.id) continue;
      const cost = Math.max(0, Math.round(Number(item.cost_cents || 0)));
      await query(
        `update pricing_service_costs set cost_cents = $2, notes = $3, updated_at = now() where id = $1`,
        [item.id, cost, item.notes == null ? null : String(item.notes)]
      );
    }
  }

  if (Array.isArray(body.projects)) {
    for (const p of body.projects) {
      if (!p.id) continue;
      const raised = Math.max(0, Math.round(Number(p.raised_cents || 0)));
      const direct = Math.max(0, Math.round(Number(p.direct_costs_cents || 0)));
      const commercial = Math.max(0, Math.round(Number(p.commercial_costs_cents || 0)));
      const third = Math.max(0, Math.round(Number(p.third_party_costs_cents || 0)));
      const rawBps = p.commission_bps_override;
      const bps = rawBps === null || rawBps === undefined || rawBps === '' ? null : Number(rawBps);
      if (bps !== null && (!Number.isInteger(bps) || bps < 0 || bps > 10_000)) return fail('porcentaje_invalido', 422);
      await query(
        `insert into project_economics
           (project_id, raised_cents, direct_costs_cents, commercial_costs_cents, third_party_costs_cents, commission_bps_override)
         values ($1,$2,$3,$4,$5,$6)
         on conflict (project_id) do update set
           raised_cents = excluded.raised_cents,
           direct_costs_cents = excluded.direct_costs_cents,
           commercial_costs_cents = excluded.commercial_costs_cents,
           third_party_costs_cents = excluded.third_party_costs_cents,
           commission_bps_override = excluded.commission_bps_override,
           updated_at = now()`,
        [p.id, raised, direct, commercial, third, bps]
      );
    }
  }

  await query(
    `insert into pricing_audit (actor, action, entity, before, after)
     values ('admin', 'profitability_updated', 'project_economics', null, $1::jsonb)`,
    [JSON.stringify({ projects: (body.projects || []).length, service_costs: (body.service_costs || []).length })]
  );

  const [rows, serviceCosts] = await Promise.all([listProfitability(), getServiceCosts()]);
  return json({ projects: rows, service_costs: serviceCosts });
}
