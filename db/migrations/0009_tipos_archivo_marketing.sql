-- 0009 · Permitir logo y banner como material de marketing.
ALTER TABLE files DROP CONSTRAINT IF EXISTS files_kind_chk;
ALTER TABLE files ADD CONSTRAINT files_kind_chk
  CHECK (kind IN ('brochure', 'video', 'image', 'logo', 'banner'));
