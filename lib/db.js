// Acceso a PostgreSQL desde el sitio Next.js.
//
// En producción (Cloudflare) se usa el binding de Hyperdrive si existe; si no,
// las variables DATABASE_* del Worker. En local se leen del .env.
import { Pool } from 'pg';
import { env as readEnv } from './portal/env';

let poolPromise;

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
    return { connectionString: normalize(env.CONNECTION_URI), ssl: { rejectUnauthorized: false } };
  }
  if (!env.DATABASE_HOST) throw new Error('base_de_datos_no_configurada');
  return {
    host: env.DATABASE_HOST,
    port: Number(env.DATABASE_PORT || 6432),
    database: env.DATABASE_NAME || 'postgres',
    user: env.DATABASE_USERNAME,
    password: env.DATABASE_PASSWORD,
    ssl: { rejectUnauthorized: false },
  };
}

function getPool() {
  if (!poolPromise) {
    poolPromise = connectionConfig().then((cfg) => new Pool({
      ...cfg,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    }));
  }
  return poolPromise;
}

export async function query(text, params) {
  const pool = await getPool();
  return pool.query(text, params);
}

export async function one(text, params) {
  const res = await query(text, params);
  return res.rows[0] || null;
}
