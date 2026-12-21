import LegalDoc, { P, L, Table, Pend, CONTACT_PRIVACY } from '@/components/legal/LegalDoc';

export const metadata = {
  title: 'Política de privacidad · inkuby',
  description: 'Qué datos personales trata INKUBY, para qué, con quién los comparte, cuánto tiempo los guarda y cómo ejercer tus derechos.',
};

const mail = <a className="text-accent underline" href={`mailto:${CONTACT_PRIVACY}`}>{CONTACT_PRIVACY}</a>;

const sections = [
  {
    id: 'responsable',
    title: 'Responsable del tratamiento',
    body: (
      <P>
        El responsable de tus datos es <Pend>razón social, identificación fiscal y domicilio</Pend>. Para cualquier asunto de privacidad escríbenos a {mail}. <Pend>nombre del oficial de protección de datos, si se designa</Pend>
      </P>
    ),
  },
  {
    id: 'datos',
    title: 'Qué datos tratamos',
    body: (
      <Table
        head={['Categoría', 'Ejemplos', 'Origen']}
        rows={[
          ['Identificación', 'Nombre, documento de identidad, fecha de nacimiento, nacionalidad, foto y prueba de vida.', 'Tú, a través de nuestros proveedores de verificación.'],
          ['Contacto', 'Correo, teléfono, WhatsApp, Telegram, dirección.', 'Tú.'],
          ['Empresa (KYB)', 'Razón social, identificación fiscal, documentos de constitución, beneficiarios finales, representantes.', 'Tú y registros públicos.'],
          ['Financieros y de cumplimiento', 'Origen de fondos, actividad económica, resultado de listas de sanciones y PEP, nivel de riesgo.', 'Tú, proveedores de verificación y fuentes públicas.'],
          ['Blockchain', 'Direcciones de wallet, transacciones y su análisis de riesgo.', 'Redes públicas y proveedores de análisis de wallets.'],
          ['Proyectos', 'Documentos, estados financieros y archivos que subes al presentar un proyecto.', 'Tú.'],
          ['Técnicos', 'Dirección IP, país aproximado, dispositivo, navegador, cookies de sesión y registros de seguridad.', 'Tu navegador y nuestra infraestructura.'],
        ]}
      />
    ),
  },
  {
    id: 'finalidades',
    title: 'Para qué los usamos y con qué base',
    body: (
      <Table
        head={['Finalidad', 'Base']}
        rows={[
          ['Crear y administrar tu cuenta y prestar los servicios.', 'Ejecución del contrato.'],
          ['Verificar tu identidad (KYC/KYB), revisar sanciones y PEP, monitorear operaciones y prevenir fraude y lavado de dinero.', 'Obligación legal e interés legítimo en proteger la plataforma.'],
          ['Cumplir requerimientos de autoridades y conservar registros.', 'Obligación legal.'],
          ['Seguridad, geobloqueo y prevención de abusos.', 'Interés legítimo.'],
          ['Enviarte novedades y boletines.', 'Tu consentimiento, que puedes retirar en cualquier momento.'],
        ]}
      />
    ),
  },
  {
    id: 'terceros',
    title: 'Con quién los compartimos',
    body: (
      <>
        <P>No vendemos tus datos. Los compartimos solo con quien los necesita para prestar el servicio:</P>
        <L
          items={[
            'Verificación de identidad y screening: Sumsub, Didit y Bridge.',
            'Análisis de riesgo de wallets: BitGo y Reown.',
            'Infraestructura, seguridad y geobloqueo: Cloudflare.',
            'Correo transaccional: Resend.',
            'Pagos con criptomonedas: NOWPayments.',
            'Socios regulados que prestan remesas, crédito o conversión, cuando usas esos servicios.',
            'Autoridades, cuando la ley o una orden válida lo exija.',
            <>Base de datos de la plataforma: <Pend>proveedor de alojamiento de la base de datos</Pend>.</>,
          ]}
        />
        <P>Cada proveedor trata los datos bajo contrato y con medidas de seguridad acordes.</P>
      </>
    ),
  },
  {
    id: 'transferencias',
    title: 'Transferencias internacionales',
    body: (
      <P>
        Nuestros proveedores pueden estar en Estados Unidos, la Unión Europea u otros países. Cuando transferimos datos fuera de tu país usamos garantías adecuadas, como cláusulas contractuales tipo, y lo hacemos conforme a la ley aplicable. <Pend>confirmar con el abogado la autorización de transferencia internacional según la Ley 1581 de 2012 (Colombia) y el RGPD si aplica</Pend>
      </P>
    ),
  },
  {
    id: 'conservacion',
    title: 'Cuánto tiempo los guardamos',
    body: (
      <L
        items={[
          'Datos de verificación y registros de operaciones: mínimo 5 años desde el cierre de la cuenta o la última operación, o el plazo mayor que exija la ley.',
          'Datos de cuenta: mientras la cuenta esté activa.',
          'Datos de marketing: hasta que retires tu consentimiento.',
          'Registros técnicos y de seguridad: hasta 12 meses, salvo que se necesiten para una investigación.',
        ]}
      />
    ),
  },
  {
    id: 'derechos',
    title: 'Tus derechos',
    body: (
      <>
        <P>Puedes pedir acceso, corrección, actualización, eliminación, portabilidad u oposición al tratamiento de tus datos, y retirar tu consentimiento, escribiendo a {mail}. Respondemos en un máximo de 15 días hábiles.</P>
        <P>
          Algunos datos no se pueden eliminar mientras dure la obligación legal de conservarlos (por ejemplo, los de verificación y prevención de lavado de dinero). Si eres residente en Colombia puedes acudir a la Superintendencia de Industria y Comercio; en la Unión Europea, a la autoridad de protección de datos de tu país.
        </P>
        <P>Ten en cuenta que las transacciones en blockchain son públicas e inmutables: no podemos borrar información registrada en una red.</P>
      </>
    ),
  },
  {
    id: 'seguridad',
    title: 'Seguridad',
    body: <P>Ciframos los datos en tránsito, limitamos el acceso al personal que lo necesita y revisamos los registros de acceso. Si ocurre un incidente que afecte tus datos te avisaremos en los plazos que exija la ley.</P>,
  },
  {
    id: 'cookies',
    title: 'Cookies',
    body: <P>Usamos cookies técnicas para mantener tu sesión y proteger la plataforma. <Pend>confirmar si se usan cookies de analítica o publicidad; si es así, añadir el banner de consentimiento y su detalle</Pend></P>,
  },
  {
    id: 'menores',
    title: 'Menores de edad',
    body: <P>La plataforma no está dirigida a menores de 18 años y no recolectamos sus datos a sabiendas.</P>,
  },
  {
    id: 'cambios',
    title: 'Cambios',
    body: <P>Si cambiamos esta política de forma relevante te avisaremos antes de que el cambio tenga efecto.</P>,
  },
];

export default function Privacidad() {
  return (
    <LegalDoc
      path="/legal/privacidad"
      eyebrow="Política de privacidad"
      title="Tus datos, con propósito y con límites"
      intro={<p>Pedimos solo lo que la ley y la seguridad de la plataforma exigen, no vendemos tus datos y te decimos con quién los compartimos.</p>}
      sections={sections}
    />
  );
}
