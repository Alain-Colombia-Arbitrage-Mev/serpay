// Plantilla de correo del acceso al panel: tabla con estilos en línea,
// legible en Gmail/Outlook y con el código fácil de copiar en el móvil.

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace";

export function renderAccessEmail({ code, link, email }) {
  const minutes = 10;
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>Tu acceso a inkuby</title>
</head>
<body style="margin:0;padding:0;background:#eef3f2;font-family:${FONT};color:#123537;">
<div style="display:none;font-size:1px;color:#eef3f2;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">
  Tu código de acceso a inkuby: ${code}
</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef3f2;padding:28px 12px;">
  <tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #cfdcd9;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="background:#0b2023;padding:22px 32px;">
          <span style="font-family:${FONT};font-size:21px;font-weight:700;letter-spacing:-0.02em;color:#ccf36b;">inkuby</span>
        </td>
      </tr>
      <tr>
        <td style="padding:36px 32px 8px;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#17564f;">Acceso al panel</p>
          <h1 style="margin:0 0 10px;font-family:${FONT};font-size:24px;line-height:1.25;font-weight:600;color:#103d40;">Tu código de acceso</h1>
          <p style="margin:0;font-size:14px;line-height:1.6;color:#516867;">
            Escribe este código en la página de acceso. Caduca en ${minutes} minutos y solo se puede usar una vez.
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 32px;">
          <div style="background:#f4f7f6;border:1px solid #cfdcd9;border-radius:12px;padding:22px 16px;text-align:center;">
            <div style="font-family:${MONO};font-size:34px;line-height:1;font-weight:700;letter-spacing:10px;color:#103d40;user-select:all;-webkit-user-select:all;-moz-user-select:all;cursor:text;">${code}</div>
          </div>
          <p style="margin:10px 0 0;font-size:12px;color:#6b8482;text-align:center;">
            Toca el código para seleccionarlo y cópialo.
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:0 32px 8px;">
          <p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#516867;">
            ¿Prefieres no escribir el código? Entra con este enlace de un solo uso (vale 30 minutos):
          </p>
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto;">
            <tr>
              <td style="background:#103d40;border-radius:999px;">
                <a href="${link}" style="display:inline-block;padding:14px 26px;font-family:${FONT};font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;">Abrir mi panel</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 32px 30px;">
          <hr style="border:0;border-top:1px solid #e4ecea;margin:0 0 16px;">
          <p style="margin:0;font-size:12px;line-height:1.6;color:#869e9b;">
            Este correo se envió a ${email}. Si no solicitaste el acceso, ignóralo: nadie puede entrar sin el código o el enlace.
          </p>
        </td>
      </tr>
      <tr>
        <td style="background:#f7faf9;border-top:1px solid #e4ecea;padding:16px 32px;">
          <p style="margin:0;font-size:11px;line-height:1.5;color:#869e9b;">
            inkuby · plataforma de financiamiento de proyectos · <a href="https://inkuby.com" style="color:#17564f;text-decoration:none;">inkuby.com</a>
          </p>
        </td>
      </tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}
