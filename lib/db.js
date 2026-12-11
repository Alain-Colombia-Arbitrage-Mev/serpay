// Acceso a PostgreSQL desde el sitio Next.js.
//
// En producción (Cloudflare) se usa el binding de Hyperdrive si existe; si no,
// las variables DATABASE_* del Worker. En local se leen del .env.
import { env as readEnv } from './portal/env';

// node-postgres no entiende sslrootcert=system; quitamos ese parámetro y
// dejamos TLS sin verificación de CA (la conexión sigue cifrada).
function normalize(url) {
  const u = new URL(url);
  u.searchParams.delete('sslrootcert');
  u.searchParams.delete('sslmode');
  return u.toString();
}

async function connectionConfig() {
  const env = await readEnv();

  if (env.HYPERDRIVE && env.HYPERDRIVE.connectionString) {
    return { connectionString: env.HYPERDRIVE.connectionString };
  }
  if (env.CONNECTION_URI) {
    // Puerta de enlace de PlanetScale (PgBouncer) para no agotar conexiones.
    const uri = new URL(env.CONNECTION_URI);
    if (uri.hostname.endsWith('.psdb.cloud')) uri.port = '6432';
    return { connectionString: normalize(uri.toString()), ssl: { rejectUnauthorized: false } };
  }
  if (!env.DATABASE_HOST) throw new Error('base_de_datos_no_configurada');
  return {
    host: env.DATABASE_HOST,
    port: Number(env.DATABASE_PORT || 6432),
    database: env.DATABASE_NAME || 'postgres',
    user: env.DATABASE_USERNAME,
    password: env.DATABASE_PASSWORD,
    // Postgres local (Docker) no usa TLS; en gestionados sí.
    ssl: env.DATABASE_SSL === 'disable' ? false : { rejectUnauthorized: false },
  };
}

// Una conexión por consulta: los Workers tienen sockets de vida corta y un pool
// persistente acaba devolviendo conexiones cerradas (error 1101).
export async function query(text, params) {
  const { Client } = await import('pg');
  const config = await connectionConfig();
  const client = new Client({ ...config, connectionTimeoutMillis: 10_000 });
  await client.connect();
  try {
    return await client.query(text, params);
  } finally {
    await client.end().catch(() => {});
  }
}

export async function one(text, params) {
  const res = await query(text, params);
  return res.rows[0] || null;
}
