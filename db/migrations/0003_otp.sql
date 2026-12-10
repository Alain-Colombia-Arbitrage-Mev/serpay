-- 0003 · Códigos de un solo uso (OTP) para entrar sin abrir el correo en el móvil.
CREATE TABLE IF NOT EXISTS otp_codes (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email      text NOT NULL,
  code_hash  text NOT NULL,
  expires_at timestamptz NOT NULL,
  attempts   smallint NOT NULL DEFAULT 0,
  used_at    timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT otp_attempts_chk CHECK (attempts BETWEEN 0 AND 20)
);

CREATE INDEX IF NOT EXISTS otp_codes_email_idx ON otp_codes (lower(email), created_at DESC);
CREATE INDEX IF NOT EXISTS otp_codes_expiry_idx ON otp_codes (expires_at);
COMMENT ON TABLE otp_codes IS 'Códigos de 6 dígitos (guardados con HMAC) para el acceso al panel.';
