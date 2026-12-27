// POST /api/lead — guarda un registro del formulario en Workers KV (binding LEADS).
import { cfEnv, cfRequest } from '../../../lib/cf.js';
import { subscribe } from '../../../lib/portal/subscriptions.js';

export const dynamic = 'force-dynamic';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const clean = (v, max) => String(v ?? '').trim().slice(0, max);

export async function POST(request) {
  const env = await cfEnv();
  if (!env.LEADS) return json({ ok: false, error: 'Almacenamiento no configurado.' }, 503);

  let d;
  try {
    d = await request.json();
  } catch {
    return json({ ok: false, error: 'bad_json' }, 400);
  }

  // Campo trampa: los bots lo llenan, las personas no lo ven.
  if (clean(d.website, 200)) return json({ ok: true });

  const cf = await cfRequest(request);

  // Formularios de la portada: piden solo el correo y, si es un proyecto, su descripción.
  if (d.form === 'incubadora') {
    const kind = d.kind === 'proyecto' ? 'proyecto' : 'inversionista';
    const entry = {
      form: 'incubadora',
      kind,
      email: clean(d.email, 120).toLowerCase(),
      project: kind === 'proyecto' ? clean(d.project, 1500) : null,
      page: clean(d.page, 80),
      country: cf.country || null,
      created_at: new Date().toISOString(),
    };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(entry.email) || (kind === 'proyecto' && !entry.project)) {
      return json({ ok: false, error: 'invalid' }, 422);
    }
    const key = `lead:${entry.created_at}:${crypto.randomUUID().slice(0, 8)}`;
    await env.LEADS.put(key, JSON.stringify(entry), { metadata: { email: entry.email, interest: `incubadora-${kind}`, goal: null } });
    return json({ ok: true });
  }

  const lead = {
    name: clean(d.name, 80),
    email: clean(d.email, 120).toLowerCase(),
    whatsapp: clean(d.whatsapp, 24),
    interest: clean(d.interest, 60),
    consent_contact: d.consent_contact === true,
    consent_marketing: d.consent_marketing === true,
    ref: clean(d.ref, 40) || null,
    project: clean(d.project, 40) || null,
    page: clean(d.page, 80),
    goal: clean(d.goal, 20) || null,
    amount: clean(d.amount, 60) || null,
    channel: ['whatsapp', 'email', 'ambos'].includes(d.channel) ? d.channel : null,
    frequency: ['relevante', 'semanal'].includes(d.frequency) ? d.frequency : null,
    country: cf.country || null,
    created_at: new Date().toISOString(),
  };

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email);
  const validPhone = lead.whatsapp.replace(/\D/g, '').length >= 7;
  if (!lead.name || !validEmail || !validPhone || !lead.consent_contact) return json({ ok: false, error: 'invalid' }, 422);

  const key = `lead:${lead.created_at}:${crypto.randomUUID().slice(0, 8)}`;
  await env.LEADS.put(key, JSON.stringify(lead), { metadata: { email: lead.email, interest: lead.interest, goal: lead.goal } });

  // Email marketing: el lead queda suscrito si aceptó contacto.
  try {
    await subscribe({
      email: lead.email,
      source: 'lead',
      interest: lead.interest || lead.goal,
      tags: [lead.goal, lead.channel, lead.frequency].filter(Boolean),
      metadata: { page: lead.page, ref: lead.ref, country: lead.country },
      consent: lead.consent_contact === true,
    });
  } catch (err) {
    console.error('[lead] suscripción fallida', err.message);
  }
  return json({ ok: true });
}

export async function GET() {
  return json({ ok: false, error: 'method_not_allowed' }, 405);
}
