import LegalDoc, { P, L, Pend, CONTACT_LEGAL } from '@/components/legal/LegalDoc';

export const metadata = {
  title: 'Términos y condiciones · inkuby',
  description: 'Reglas de uso de la plataforma INKUBY: cuentas, verificación, comisiones, riesgos, wallets y responsabilidades.',
};

const a = (href, text) => (
  <a className="text-accent underline" href={href}>{text}</a>
);

const sections = [
  {
    id: 'aceptacion',
    title: 'Quiénes somos y aceptación',
    body: (
      <>
        <P>
          Estos términos regulan el uso del sitio inkuby.com y de los servicios de INKUBY, operados por <Pend>razón social, jurisdicción y domicilio</Pend> («INKUBY», «nosotros»). Al crear una cuenta o usar la plataforma aceptas estos términos, la {a('/legal/privacidad', 'Política de privacidad')}, la {a('/legal/aml', 'Política AML/CFT')} y las {a('/legal/kyc-kyb', 'Reglas KYC y KYB')}.
        </P>
        <P>Si usas la plataforma en nombre de una empresa, declaras que tienes facultades para obligarla.</P>
      </>
    ),
  },
  {
    id: 'servicios',
    title: 'Qué hace y qué no hace INKUBY',
    body: (
      <>
        <P>INKUBY ofrece tecnología para:</P>
        <L
          items={[
            'Emitir facturas y cobrar con criptomonedas, con liquidación directa de la wallet de quien paga a la wallet del comercio.',
            'Publicar proyectos, su información financiera y sus condiciones, y administrar sus fondos con smart wallets multifirma.',
            'Registrar comisiones por ventas, liberación de fondos y utilidades de los proyectos.',
            'Conectar a los usuarios con socios regulados que prestan remesas, crédito, conversión de moneda y otros servicios financieros.',
          ]}
        />
        <P>INKUBY no:</P>
        <L
          items={[
            'Es un banco, no recibe depósitos y no tiene control unilateral de los fondos de sus usuarios.',
            'Presta asesoría de inversiones personalizada. Su registro como asesor de inversiones (RIA) ante la SEC está en trámite y no ha sido otorgado.',
            'Garantiza rendimientos, tasas ni la devolución del capital.',
            'Presta por sí mismo servicios que exigen una licencia que no tiene. Esos servicios los presta el socio regulado identificado en cada operación, bajo sus propios términos.',
          ]}
        />
        <P>
          La información publicada es general y no constituye asesoramiento financiero, legal ni fiscal. Consulta a tus propios asesores antes de decidir.
        </P>
      </>
    ),
  },
  {
    id: 'elegibilidad',
    title: 'Quién puede usar la plataforma',
    body: (
      <L
        items={[
          'Personas mayores de 18 años (o de la mayoría de edad de su país, si es mayor) con capacidad legal para contratar.',
          'Empresas y organizaciones válidamente constituidas que superen la verificación KYB.',
          'No pueden usar la plataforma personas o entidades incluidas en listas de sanciones, ni residentes de jurisdicciones restringidas según la Política AML/CFT.',
          <>Algunos servicios, como la participación en proyectos, pueden estar limitados por país o por perfil de inversionista según la regulación aplicable. <Pend>definir con el abogado las restricciones por país y los requisitos de inversionista para cada tipo de proyecto</Pend></>,
          'No está permitido usar VPN, proxies u otros medios para ocultar tu ubicación o eludir restricciones.',
        ]}
      />
    ),
  },
  {
    id: 'cuenta',
    title: 'Tu cuenta y la verificación',
    body: (
      <>
        <L
          items={[
            'Debes dar información veraz, completa y actualizada, y avisarnos cuando cambie.',
            'Verificamos tu identidad (KYC) o la de tu empresa (KYB) antes de habilitar operaciones, y podemos pedir información adicional en cualquier momento.',
            'Eres responsable de la seguridad de tus credenciales, dispositivos, claves y frases semilla. INKUBY nunca te las pedirá.',
            'Una cuenta es personal e intransferible. No puedes operar por cuenta de terceros sin declararlo.',
          ]}
        />
        <P>Podemos rechazar, limitar o cerrar una cuenta cuando la verificación no sea satisfactoria o la ley lo exija, sin estar obligados a explicar el motivo cuando hacerlo esté prohibido.</P>
      </>
    ),
  },
  {
    id: 'wallets',
    title: 'Wallets, transacciones y redes blockchain',
    body: (
      <L
        items={[
          'Las transacciones en blockchain son irreversibles. Revisa la dirección, la red y el monto antes de firmar.',
          'En las smart wallets multifirma, INKUBY es cofirmante: no puede mover fondos por sí solo y los retiros solo pueden ir a la dirección registrada del titular, con un periodo de espera durante el cual puedes cancelarlos.',
          'Las comisiones de red (gas o Lightning) las fija la red y no INKUBY.',
          'No respondemos por fallas, congestión, bifurcaciones o cambios de protocolo de redes blockchain, ni por errores de wallets o servicios de terceros que no controlamos.',
          'Podemos negarnos a procesar operaciones con wallets que nuestro análisis de riesgo califique como de alto riesgo.',
        ]}
      />
    ),
  },
  {
    id: 'proyectos',
    title: 'Proyectos y participación',
    body: (
      <>
        <L
          items={[
            'Cada proyecto tiene su ficha con su información, riesgos, uso de los fondos y condiciones económicas. Esas condiciones, y los documentos propios del proyecto, prevalecen para esa participación.',
            'Las tasas publicadas son efectivas anuales (E.A.), objetivo y no garantizadas. El resultado depende del desempeño del proyecto y puedes perder todo o parte del capital.',
            'Las participaciones tienen baja liquidez: puede que no puedas venderlas ni retirarte antes del plazo.',
            'INKUBY revisa la documentación de los promotores y su verificación KYB, pero no garantiza la veracidad de la información que ellos entregan ni el éxito del proyecto.',
            'Los ejemplos, simulaciones y calculadoras del sitio son ilustrativos.',
          ]}
        />
        <P>
          <Pend>confirmar con el abogado el régimen bajo el cual se ofrecen las participaciones en cada país (por ejemplo, exenciones de registro de valores) y añadir aquí la referencia</Pend>
        </P>
      </>
    ),
  },
  {
    id: 'comisiones',
    title: 'Comisiones y cargos',
    body: (
      <>
        <L
          items={[
            <>Las comisiones vigentes se publican en {a('/pricing', 'Economía de proyectos')} y en {a('/negocio#comisiones', 'Comisiones por operación')}, con su base, tasa y tope.</>,
            'El fee administrativo mensual se informa antes de contratarlo y puede descontarse de las comisiones pendientes por pagar.',
            'Los servicios de socios regulados pueden tener cargos propios, que verás antes de confirmar.',
            'Cada usuario es responsable de sus impuestos. INKUBY puede retener o reportar información cuando la ley lo exija.',
          ]}
        />
        <P>Avisaremos cualquier cambio de comisiones con al menos 30 días de anticipación. Los cambios no afectan operaciones ya confirmadas.</P>
      </>
    ),
  },
  {
    id: 'prohibido',
    title: 'Usos prohibidos',
    body: (
      <>
        <P>No puedes usar INKUBY para:</P>
        <L
          items={[
            'Lavar dinero, financiar el terrorismo o la proliferación de armas, o evadir sanciones.',
            'Fraude, estafas, esquemas piramidales o Ponzi, o actividades de cualquier tipo ilegales en tu país o en el nuestro.',
            'Juegos de azar sin licencia, mezcladores o servicios de anonimización, mercados de la darknet, material de abuso sexual infantil, armas o drogas ilegales.',
            'Suplantar a otra persona, usar documentos falsos o fraccionar operaciones para evitar controles.',
            'Atacar, sobrecargar o hacer ingeniería inversa de la plataforma.',
          ]}
        />
        <P>Si detectamos un uso prohibido podemos suspender la cuenta, bloquear operaciones e informar a las autoridades competentes.</P>
      </>
    ),
  },
  {
    id: 'suspension',
    title: 'Suspensión y cierre',
    body: (
      <L
        items={[
          'Puedes cerrar tu cuenta en cualquier momento, sujeto a que no tengas operaciones en curso.',
          'Podemos suspender o cerrar una cuenta por incumplimiento de estos términos, por orden de autoridad o por riesgo de fraude o de lavado de dinero.',
          'Al cierre conservamos la información que la ley nos obliga a guardar, según la Política de privacidad.',
        ]}
      />
    ),
  },
  {
    id: 'propiedad',
    title: 'Propiedad intelectual',
    body: <P>La marca INKUBY, el sitio y su software pertenecen a INKUBY o a sus licenciantes. Te damos una licencia limitada, no exclusiva y revocable para usarlos conforme a estos términos.</P>,
  },
  {
    id: 'responsabilidad',
    title: 'Limitación de responsabilidad',
    body: (
      <>
        <P>
          En la medida permitida por la ley, INKUBY no responde por pérdidas de inversión, lucro cesante, ni daños indirectos, ni por actos de terceros, redes blockchain o socios regulados. Nuestra responsabilidad total frente a ti se limita a las comisiones que nos hayas pagado en los 12 meses anteriores al hecho.
        </P>
        <P>Nada en estos términos limita la responsabilidad que la ley no permite limitar, como la que resulta de dolo o culpa grave.</P>
      </>
    ),
  },
  {
    id: 'ley',
    title: 'Ley aplicable y disputas',
    body: (
      <P>
        Estos términos se rigen por las leyes de <Pend>jurisdicción</Pend>. Antes de cualquier reclamo te pedimos escribirnos para buscar una solución directa durante 30 días. Si no hay acuerdo, la disputa se resolverá ante <Pend>tribunal o centro de arbitraje</Pend>, sin perjuicio de los derechos que te reconozca la ley de protección al consumidor de tu país.
      </P>
    ),
  },
  {
    id: 'cambios',
    title: 'Cambios y contacto',
    body: (
      <P>
        Podemos actualizar estos términos. Te avisaremos por correo o en la plataforma con al menos 30 días de anticipación cuando el cambio sea relevante. Consultas: <a className="text-accent underline" href={`mailto:${CONTACT_LEGAL}`}>{CONTACT_LEGAL}</a>.
      </P>
    ),
  },
];

export default function Terminos() {
  return (
    <LegalDoc
      path="/legal/terminos"
      eyebrow="Términos y condiciones"
      title="Reglas claras para usar INKUBY"
      intro={<p>Lo esencial: INKUBY es tecnología, no un banco. No tenemos control unilateral de tus fondos, no garantizamos rendimientos y te decimos siempre quién presta cada servicio.</p>}
      sections={sections}
    />
  );
}
