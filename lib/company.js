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

export const SITE_URL = 'https://inkuby.com';

// Interruptor de visibilidad para buscadores y agentes de IA (robots.txt, sitemap y meta robots).
// Con `false` se les pide no leer ni indexar el sitio.
export const SITE_INDEXABLE = false;

// Páginas públicas que se listan en sitemap.xml y llms.txt.
export const PUBLIC_PAGES = [
  ['/', 'Portada', 'La incubadora: programa, inversionistas y cómo presentar un proyecto'],
  ['/plataforma', 'Plataforma', 'Proyectos con smart wallet, flujo del dinero, agente y riesgos'],
  ['/confianza', 'Centro de confianza', 'Estado regulatorio, custodia, KYC y canales oficiales'],
  ['/legal', 'Estado regulatorio', 'Registros en trámite y quién presta cada servicio'],
  ['/legal/terminos', 'Términos y condiciones', 'Reglas de uso, comisiones y riesgos'],
  ['/legal/privacidad', 'Privacidad', 'Qué datos se tratan y cómo ejercer los derechos'],
  ['/legal/aml', 'Política AML/CFT', 'Prevención de lavado de dinero y sanciones'],
  ['/legal/kyc-kyb', 'Reglas KYC y KYB', 'Documentos de verificación de personas y empresas'],
  ['/proyectos', 'Proyectos', 'Catálogo; los marcados como ejemplo no aceptan aportes'],
  ['/pricing', 'Costos', 'Costos de ingreso y comisiones por categoría'],
  ['/negocio', 'Cómo ganamos dinero', 'Todas las comisiones'],
  ['/presentar-proyecto', 'Presentar proyecto', 'Solicitud para proyectos'],
  ['/lanza-tu-proyecto', 'Lanza tu proyecto', 'Revisión y programa de lanzamiento'],
  ['/tecnologia', 'Tecnología', 'Arquitectura y contratos'],
  ['/safe', 'Multisig Safe', 'Firmas, límites y recuperación'],
  ['/tesoreria', 'Tesorería', 'Tesorería propia de inkuby'],
  ['/trading', 'inkuby Quant', 'Trading algorítmico de alto riesgo; cifras ilustrativas'],
  ['/credito', 'Crédito', 'Pools de préstamo'],
  ['/remesas', 'Remesas', 'Tarifas de envío; el servicio lo prestan socios regulados'],
  ['/red', 'Programa de referidos', 'Comisiones de hasta 5 niveles'],
  ['/vox-populi', 'Campañas Vox Populi', 'Marketing de comunidad pagado'],
  ['/economia-apps', 'Economía de las apps', 'Simulación del flujo de las apps'],
  ['/filantropia', 'Filantropía', 'Donaciones a Ser Especial (Brasil)'],
  ['/registro', 'Registro', 'Alta de personas y empresas'],
];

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
  { label: 'Privacidad', href: '/legal/privacidad' },
  { label: 'Política AML/CFT', href: '/legal/aml' },
  { label: 'Reglas KYC y KYB', href: '/legal/kyc-kyb' },
];

// Canales oficiales de comunidad. Un canal vacío no se muestra; sin ninguno, el botón no aparece.
export const COMMUNITY_LINKS = { whatsapp: '', discord: '', telegram: '' };
