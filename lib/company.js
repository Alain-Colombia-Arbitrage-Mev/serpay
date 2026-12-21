// Datos de la empresa y estado regulatorio que muestran el footer, la barra de confianza
// y /confianza. Es la única fuente: cambia aquí y se actualiza todo el sitio.
//
// Regla: solo afirmaciones verificables. Lo que está en trámite se dice "en trámite";
// lo que no tenemos no se insinúa. Un campo vacío ('' o []) no se muestra.

export const COMPANY = {
  brand: 'inkuby',
  // Razón social, jurisdicción y dirección de la entidad que opera inkuby.
  // Completar antes de publicar: un sitio financiero sin entidad identificable
  // es la señal de fraude más usada por los filtros y por los usuarios.
  legalName: '',
  jurisdiction: '',
  address: '',
  email: 'hola@inkuby.com',
  securityEmail: 'hola@inkuby.com',
  domain: 'inkuby.com',
};

// Estado regulatorio. `state`: 'activo' | 'tramite' | 'socio'.
export const REGULATORY = [
  {
    state: 'tramite',
    title: 'Registro como asesor de inversiones (RIA) ante la SEC',
    body: 'Presentamos la solicitud de registro como Registered Investment Adviser ante la Securities and Exchange Commission de EE. UU. y está en trámite. Mientras no se apruebe, inkuby no está registrada como RIA y no presta asesoría de inversión personalizada.',
  },
  {
    state: 'tramite',
    title: 'Registro como Money Services Business (MSB) ante FinCEN',
    body: 'inkuby tiene en trámite su propio registro como Money Services Business ante FinCEN, la red de control de delitos financieros del Departamento del Tesoro de EE. UU. Hasta su aprobación, los servicios de remesas y conversión de dinero se prestan a través de socios regulados.',
  },
  {
    state: 'socio',
    title: 'Verificación de identidad (KYC y KYB) con proveedores especializados',
    body: 'La verificación de personas y empresas y el monitoreo de operaciones los hacen proveedores de KYC como servicio. Cada operación pide la verificación que le corresponde antes de habilitarse.',
  },
  {
    state: 'socio',
    title: 'Remesas, cuentas y conversión de dinero a través de socios regulados',
    body: 'Los servicios que requieren licencia de transmisión de dinero en cada país los presta un socio autorizado en esa jurisdicción. Esto aplica mientras el registro MSB propio está en trámite. La disponibilidad depende de tu país.',
  },
];

export const STATE_LABEL = { activo: 'Vigente', tramite: 'En trámite', socio: 'Con socios' };

// Enlaces legales. El hilo de documentos legales completa las rutas; un enlace sin href no se muestra.
export const LEGAL_LINKS = [
  { label: 'Términos y condiciones', href: '/legal/terminos' },
  { label: 'Política de privacidad', href: '/legal/privacidad' },
  { label: 'Política AML', href: '/legal/aml' },
  { label: 'Reglas KYC y KYB', href: '/legal/kyc-kyb' },
];

// Canales oficiales de comunidad. Un canal vacío no se muestra; sin ninguno, el botón no aparece.
export const COMMUNITY_LINKS = { whatsapp: '', discord: '', telegram: '' };
