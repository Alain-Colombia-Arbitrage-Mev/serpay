// Bitácora de eventos de un proyecto.
import { query } from '@/lib/db';

export async function recordEvent(projectId, event, { actor = 'system', actorId = null, data = {} } = {}) {
  try {
    await query(
      `insert into project_events (project_id, event, actor, actor_id, data)
       values ($1, $2, $3, $4, $5::jsonb)`,
      [projectId, event, actor, actorId, JSON.stringify(data)]
    );
  } catch (err) {
    // La bitácora nunca debe tumbar la operación principal.
    console.error('[portal] evento fallido', event, err.message);
  }
}
