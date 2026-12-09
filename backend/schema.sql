-- Esquema D1 del portal de clientes.
CREATE TABLE IF NOT EXISTS projects (
  id           TEXT PRIMARY KEY,
  slug         TEXT NOT NULL,
  title        TEXT NOT NULL,
  summary      TEXT NOT NULL DEFAULT '',
  sector       TEXT NOT NULL DEFAULT '',
  country      TEXT NOT NULL DEFAULT '',
  category     TEXT NOT NULL DEFAULT 'recomendado',
  status       TEXT NOT NULL DEFAULT 'draft',
  currency     TEXT NOT NULL DEFAULT 'USD',
  soft_cap     INTEGER NOT NULL DEFAULT 0,
  hard_cap     INTEGER NOT NULL DEFAULT 0,
  target       INTEGER NOT NULL DEFAULT 0,
  term_months  INTEGER NOT NULL DEFAULT 0,
  ticket       INTEGER NOT NULL DEFAULT 0,
  score        INTEGER NOT NULL DEFAULT 0,
  cover_file_id TEXT,
  owner_email  TEXT,
  owner_wallet TEXT,
  wrapped_key  TEXT NOT NULL, -- base64 de la clave envuelta
  created_at   TEXT NOT NULL,
  updated_at   TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_projects_status   ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_created  ON projects(created_at DESC);

CREATE TABLE IF NOT EXISTS files (
  id           TEXT PRIMARY KEY,
  project_id   TEXT NOT NULL REFERENCES projects(id),
  kind         TEXT NOT NULL,
  name         TEXT NOT NULL,
  content_type TEXT NOT NULL,
  size         INTEGER NOT NULL,
  r2_key       TEXT NOT NULL,
  created_at   TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_files_project ON files(project_id);
