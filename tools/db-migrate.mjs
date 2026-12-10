// Aplica las migraciones de db/migrations en orden, una sola vez cada una.
// Uso: node tools/db-migrate.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// En desarrollo toma la conexión del .env de la carpeta padre.
const envFile = path.resolve(root, '../.env');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const { Pool } = await import('pg');

// Conexión: CONNECTION_URI (PlanetScale) o DATABASE_* (Postgres local en Docker).
function poolConfig() {
  if (process.env.CONNECTION_URI) {
    const url = new URL(process.env.CONNECTION_URI);
    url.searchParams.delete('sslrootcert');
    url.searchParams.delete('sslmode');
    url.port = '6432';
    return { connectionString: url.toString(), ssl: { rejectUnauthorized: false } };
  }
  return {
    host: process.env.DATABASE_HOST || 'localhost',
    port: Number(process.env.DATABASE_PORT || 5432),
    database: process.env.DATABASE_NAME || 'inkuby',
    user: process.env.DATABASE_USERNAME || 'inkuby',
    password: process.env.DATABASE_PASSWORD || 'inkuby',
    ssl: false,
  };
}

const dryRun = process.argv.includes('--dry-run');
const pool = new Pool(poolConfig());
const dir = path.join(root, 'db/migrations');

try {
  await pool.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
    version text PRIMARY KEY,
    applied_at timestamptz NOT NULL DEFAULT now()
  )`);

  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.sql') && !f.startsWith('._')).sort();
  const { rows } = await pool.query('SELECT version FROM schema_migrations');
  const applied = new Set(rows.map((r) => r.version));

  let pending = 0;
  for (const file of files) {
    const version = file.replace(/\.sql$/, '');
    if (applied.has(version)) continue;
    pending += 1;
    const sql = fs.readFileSync(path.join(dir, file), 'utf8');
    if (dryRun) {
      console.log('· pendiente:', version);
      continue;
    }
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(sql);
      await client.query('INSERT INTO schema_migrations (version) VALUES ($1)', [version]);
      await client.query('COMMIT');
      console.log('✓ aplicada:', version);
    } catch (err) {
      await client.query('ROLLBACK').catch(() => {});
      throw new Error(`${version}: ${err.message}`);
    } finally {
      client.release();
    }
  }
  if (!pending) console.log('· todo al día');
} finally {
  await pool.end();
}
