-- 0014 · Corregir los tipos de registro a los identificadores institucionales en plural.
ALTER TABLE registrations DROP CONSTRAINT IF EXISTS registrations_kind_chk;
ALTER TABLE registrations ADD CONSTRAINT registrations_kind_chk
  CHECK (kind IN ('person', 'company', 'colegios', 'clinicas', 'ong'));
