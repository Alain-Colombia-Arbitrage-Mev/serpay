// El acceso con código OTP o enlace mágico está limitado a estos correos.
export const ALLOWED_LOGIN_EMAILS = ['guardcolombia@gmail.com', 'vandercore.col@gmail.com'];

export function isAllowedLoginEmail(email) {
  const e = String(email || '').trim().toLowerCase();
  return ALLOWED_LOGIN_EMAILS.includes(e);
}

export const RESTRICTED_MESSAGE = 'Este correo no está autorizado para entrar al panel.';
