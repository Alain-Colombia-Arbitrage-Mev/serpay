// Rentabilidad por proyecto (uso interno): ingresos, costos y margen bruto.
import { query } from '@/lib/db';
import { tierFor } from '@/lib/pricing-math';

export async function getServiceCosts() {
  const { rows } = await query(
    `select id, group_key, group_name, service, cost_cents, notes, sort_order
     from pricing_service_costs order by sort_order`
  );
  return rows;
}

export async function getProjectEconomics(projectId) {
  const row = (await query('select * from project_economics where project_id = $1', [projectId])).rows[0];
  return row || null;
}

// Calcula el margen de un proyecto con los datos disponibles.
export function computeProfitability({ project, economics, tiers, paidCents, commissionBps }) {
  const raised = Number(economics?.raised_cents || 0);
  const override = economics?.commission_bps_override ?? project?.commission_bps_override ?? null;
  const bps = override !== null && override !== undefined ? Number(override) : commissionBps;
  const tier = tiers ? tierFor(tiers, Number(project?.soft_cap || 0)) : null;
  const feeIncome = tier ? Number(tier.fee_cents) : 0;
  const collectedFee = Number(paidCents || 0);
  const commissionIncome = bps === null || bps === undefined ? null : Math.round((raised * Number(bps)) / 10_000);
  const directCosts = Number(economics?.direct_costs_cents || 0);
  const commercialCosts = Number(economics?.commercial_costs_cents || 0);
  const thirdPartyCosts = Number(economics?.third_party_costs_cents || 0);
  const totalCosts = directCosts + commercialCosts + thirdPartyCosts;
  const revenue = feeIncome + (commissionIncome || 0);
  return {
    tier: tier ? { id: tier.id, name: tier.name } : null,
    fee_income_cents: feeIncome,
    fee_collected_cents: collectedFee,
    commission_bps: bps ?? null,
    commission_income_cents: commissionIncome,
    direct_costs_cents: directCosts,
    commercial_costs_cents: commercialCosts,
    third_party_costs_cents: thirdPartyCosts,
    total_costs_cents: totalCosts,
    revenue_cents: revenue,
    gross_margin_cents: revenue - totalCosts,
    gross_margin_pct: revenue > 0 ? Math.round(((revenue - totalCosts) / revenue) * 10000) / 100 : null,
  };
}

export async function listProfitability() {
  const { rows: projects } = await query(
    `select p.id, p.title, p.slug, p.status, p.soft_cap, p.category, p.commission_bps_override,
            pe.raised_cents, pe.direct_costs_cents, pe.commercial_costs_cents, pe.third_party_costs_cents,
            pe.commission_bps_override as economics_override, pe.notes,
            coalesce((select sum(amount_cents) from payments pay where pay.project_id = p.id and pay.status = 'confirmed'), 0)::bigint as paid_cents
     from projects p left join project_economics pe on pe.project_id = p.id
     order by p.created_at desc limit 100`
  );
  const { rows: tiers } = await query(`select id, name, min_cents, max_cents, fee_cents from pricing_tiers where active order by sort_order`);
  const { rows: categories } = await query(`select id, commission_bps from pricing_categories`);
  const categoryBps = Object.fromEntries(categories.map((c) => [c.id, c.commission_bps]));
  return projects.map((p) => {
    const economics = {
      raised_cents: p.raised_cents,
      direct_costs_cents: p.direct_costs_cents,
      commercial_costs_cents: p.commercial_costs_cents,
      third_party_costs_cents: p.third_party_costs_cents,
      commission_bps_override: p.economics_override,
      notes: p.notes,
    };
    return {
      id: p.id,
      title: p.title,
      status: p.status,
      category: p.category,
      soft_cap_cents: p.soft_cap,
      economics,
      ...computeProfitability({
        project: p,
        economics,
        tiers,
        paidCents: p.paid_cents,
        commissionBps: categoryBps[p.category] ?? null,
      }),
    };
  });
}
