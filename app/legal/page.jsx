import LegalDoc, { P, L, Table, Pend, CONTACT_COMPLIANCE, CONTACT_LEGAL } from '@/components/legal/LegalDoc';

export const metadata = {
  title: 'Estado regulatorio y centro legal · inkuby',
  description:
    'Qué registros tiene en trámite INKUBY, qué hacen nuestros socios regulados, cómo verificamos usuarios y cómo comprobar que hablas con nosotros.',
};

const sections = [
  {
    id: 'quienes-somos',
    title: 'Quiénes somos',
    body: (
      <>
        <P>
          INKUBY (antes SE-PAY) es una plataforma tecnológica para cobrar con criptomonedas, financiar proyectos y administrar smart wallets. El sitio y los servicios los opera <Pend>razón social, jurisdicción de constitución, número de registro y domicilio de la entidad que opera INKUBY</Pend> (en adelante, «INKUBY»).
        </P>
        <P>
          INKUBY es una empresa independiente. No forma parte de ningún otro grupo empresarial y no usa los registros ni las licencias de terceros como propios. Cuando un servicio requiere una licencia que INKUBY no tiene, lo presta un socio regulado y te lo decimos antes de que operes.
        </P>
      </>
    ),
  },
  {
    id: 'registros',
    title: 'Registros y licencias: dónde estamos hoy',
    body: (
      <>
        <P>Publicamos el estado real de cada trámite. Ninguno de los registros en trámite está otorgado hasta que lo indiquemos aquí con su número.</P>
        <Table
          head={['Registro', 'Autoridad', 'Estado', 'Qué significa para ti']}
          rows={[
            [
              'Asesor de inversiones registrado (RIA)',
              'U.S. Securities and Exchange Commission (SEC)',
              <>En trámite. <Pend>fecha de presentación del Form ADV y entidad solicitante</Pend></>,
              'Mientras el registro no esté aprobado, INKUBY no presta asesoría de inversiones personalizada ni se presenta como asesor registrado.',
            ],
            [
              'Money Services Business (MSB)',
              'FinCEN (Departamento del Tesoro de EE. UU.)',
              <>En trámite. <Pend>confirmar estado y número de registro a nombre de INKUBY</Pend></>,
              'Las remesas, la conversión de dinero y el crédito se prestan a través de socios regulados en cada país.',
            ],
            [
              'Licencias estatales de transmisión de dinero (MTL)',
              'Reguladores estatales de EE. UU.',
              <Pend>confirmar si aplican y en qué estados</Pend>,
              'Donde se requiera una licencia que no tengamos, el servicio no se ofrece o lo presta un socio con licencia.',
            ],
          ]}
        />
        <P>
          El registro ante la SEC o ante FinCEN no significa que esas autoridades aprueben, recomienden o supervisen la calidad de un producto, ni implica un nivel determinado de habilidad o formación. Ninguna autoridad ha revisado ni aprobado los proyectos publicados en la plataforma.
        </P>
      </>
    ),
  },
  {
    id: 'modelo',
    title: 'Cómo funciona el dinero en INKUBY',
    body: (
      <L
        items={[
          <><b>Pagos y cobros con criptomonedas:</b> el pago va directamente de la wallet de quien paga a la wallet del comercio. INKUBY no recibe ni retiene esos fondos; cobra su comisión según la tarifa publicada.</>,
          <><b>Smart wallets de proyectos:</b> los fondos quedan en una wallet multifirma. INKUBY actúa como cofirmante y no puede mover fondos por sí solo; los retiros solo pueden ir a la dirección registrada del titular, con un periodo de espera visible para cancelarlos.</>,
          <><b>Remesas, crédito y conversión:</b> los prestan socios regulados en cada país. Antes de operar verás qué socio presta el servicio y bajo qué condiciones.</>,
          <><b>Donaciones:</b> se procesan con una pasarela de pagos y se reciben en una cuenta de INKUBY para transferirlas a la organización beneficiaria. En cada campaña informamos el destino y los plazos.</>,
        ]}
      />
    ),
  },
  {
    id: 'cumplimiento',
    title: 'Cómo prevenimos fraude y lavado de dinero',
    body: (
      <>
        <L
          items={[
            'Verificación de identidad (KYC) de personas y de empresas (KYB) con proveedores especializados: Sumsub, Didit y los servicios de verificación y screening de nuestro proveedor bancario Bridge.',
            'Análisis de riesgo de wallets antes de operar, con las herramientas de nuestros proveedores de wallets BitGo y Reown.',
            'Revisión contra listas de sanciones (OFAC, ONU, Unión Europea y Reino Unido) y de personas expuestas políticamente.',
            'Bloqueo de acceso desde jurisdicciones restringidas mediante Cloudflare.',
            'Monitoreo continuo de operaciones y revisión manual de alertas.',
          ]}
        />
        <P>
          Los detalles están en la <a className="text-accent underline" href="/legal/aml">Política AML/CFT y sanciones</a> y en las <a className="text-accent underline" href="/legal/kyc-kyb">Reglas KYC y KYB</a>.
        </P>
      </>
    ),
  },
  {
    id: 'verificar',
    title: 'Cómo comprobar que hablas con INKUBY',
    body: (
      <>
        <L
          items={[
            'Nuestro único dominio es inkuby.com. Revisa la dirección antes de iniciar sesión o firmar una transacción.',
            'Nunca te pediremos tu frase semilla, tu clave privada ni que envíes fondos a una wallet personal de un empleado.',
            'Nunca prometemos rendimientos garantizados. Si alguien lo hace en nuestro nombre, no es INKUBY.',
            <>Los canales oficiales de soporte son: <Pend>correo de soporte, WhatsApp y Telegram oficiales</Pend>.</>,
          ]}
        />
        <P>
          Si un servicio de seguridad, un navegador o un antivirus marca inkuby.com como sospechoso, o si detectas una página o un perfil que suplanta a INKUBY, escríbenos a <a className="text-accent underline" href={`mailto:${CONTACT_COMPLIANCE}`}>{CONTACT_COMPLIANCE}</a>. Revisamos cada reporte y, cuando el marcado es un error, pedimos la corrección al proveedor con la documentación de esta página.
        </P>
      </>
    ),
  },
  {
    id: 'documentos',
    title: 'Documentos legales',
    body: (
      <>
        <L
          items={[
            <><a className="text-accent underline" href="/legal/terminos">Términos y condiciones</a>: reglas de uso de la plataforma, comisiones y riesgos.</>,
            <><a className="text-accent underline" href="/legal/privacidad">Política de privacidad</a>: qué datos tratamos, para qué y cómo ejercer tus derechos.</>,
            <><a className="text-accent underline" href="/legal/aml">Política AML/CFT y sanciones</a>: cómo prevenimos el lavado de dinero y la financiación del terrorismo.</>,
            <><a className="text-accent underline" href="/legal/kyc-kyb">Reglas KYC y KYB</a>: qué te pedimos para verificar tu identidad o la de tu empresa.</>,
          ]}
        />
        <P>
          Consultas legales: <a className="text-accent underline" href={`mailto:${CONTACT_LEGAL}`}>{CONTACT_LEGAL}</a>.
        </P>
      </>
    ),
  },
];

export default function LegalHome() {
  return (
    <LegalDoc
      path="/legal"
      eyebrow="Centro legal"
      title="Estado regulatorio y transparencia"
      intro={<p>Qué registros tenemos en trámite, quién presta cada servicio y cómo protegemos tu dinero y tus datos. Sin letra pequeña.</p>}
      sections={sections}
    />
  );
}
