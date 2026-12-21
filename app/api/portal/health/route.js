// Comprobación de la base de datos del portal.
import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const { rows } = await query(
      `select
         (select count(*) from users)::int    as usuarios,
         (select count(*) from projects)::int as proyectos,
         (select count(*) from files)::int    as archivos,
         (select count(*) from categories)::int as categorias`
    );
    return NextResponse.json({ ok: true, db: 'ok', ...rows[0] });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: 'base_de_datos', detail: String(err.message || err) },
      { status: 500 }
    );
  }
}
