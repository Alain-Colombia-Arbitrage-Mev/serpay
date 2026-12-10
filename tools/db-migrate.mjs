// Aplica db/schema.sql a la base configurada en ../.env (desarrollo) o al
// DATABASE_* del entorno. Uso: node tools/db-migrate.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const envFile = path.resolve(root, '../.env');

if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const { Pool } = await import('pg');
const url = new URL(process.env.CONNECTION_URI);
url.searchParams.delete('sslrootcert');
url.searchParams.delete('sslmode');

const pool = new Pool({ connectionString: url.toString(), ssl: { rejectUnauthorized: false }, connectionTimeoutMillis: 10000 });
try {
  const sql = fs.readFileSync(path.join(root, 'db/schema.sql'), 'utf8');
  await pool.query(sql);
  const { rows } = await pool.query(`select table_name from information_schema.tables where table_schema='public' order by table_name`);
  console.log('· esquema aplicado · tablas:', rows.map((r) => r.table_name).join(', '));
} finally {
  await pool.end();
}
