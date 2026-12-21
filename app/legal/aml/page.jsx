import LegalDoc, { P, L, Table, Pend, CONTACT_COMPLIANCE } from '@/components/legal/LegalDoc';

export const metadata = {
  title: 'Política AML/CFT y sanciones · inkuby',
  description: 'Cómo INKUBY previene el lavado de dinero, la financiación del terrorismo y la evasión de sanciones.',
};

const sections = [
  {
    id: 'objetivo',
    title: 'Objetivo y alcance',
    body: (
      <>
        <P>
          Esta política resume cómo INKUBY previene que su plataforma se use para lavar dinero, financiar el terrorismo o la proliferación de armas, o evadir sanciones. Aplica a todos los usuarios, promotores de proyectos, comercios, empleados y proveedores.
        </P>
        <P>
          Se basa en un enfoque de riesgo y sigue las recomendaciones del GAFI (FATF), incluidas las aplicables a activos virtuales. <Pend>citar la normativa concreta aplicable a la entidad operadora una vez confirmada su jurisdicción y su registro MSB</Pend>
        </P>
      </>
    ),
  },
  {
    id: 'gobierno',
    title: 'Responsables',
    body: (
      <L
        items={[
          <>Oficial de cumplimiento AML de INKUBY: <Pend>nombre del oficial designado por INKUBY</Pend>. Es responsable del programa, de las alertas y de los reportes.</>,
          'La dirección de INKUBY aprueba esta política y le asigna recursos suficientes.',
          <>El programa se revisa al menos una vez al año, con una revisión independiente. <Pend>revisor independiente de INKUBY</Pend></>,
          'Todo el personal con acceso a clientes u operaciones recibe capacitación al ingresar y una vez al año.',
        ]}
      />
    ),
  },
  {
    id: 'riesgo',
    title: 'Evaluación de riesgo',
    body: (
      <>
        <P>Cada usuario recibe un nivel de riesgo (bajo, medio o alto) según:</P>
        <L
          items={[
            'País de residencia y nacionalidad.',
            'Tipo de cliente: persona, empresa, organización sin ánimo de lucro, promotor de proyecto.',
            'Actividad económica y origen de los fondos.',
            'Condición de persona expuesta políticamente (PEP).',
            'Volumen, frecuencia y tipo de operaciones.',
            'Riesgo de las wallets con las que opera.',
          ]}
        />
        <P>El nivel define la verificación que pedimos y la intensidad del monitoreo. Lo revisamos cuando cambian los datos o el comportamiento del usuario.</P>
      </>
    ),
  },
  {
    id: 'debida-diligencia',
    title: 'Debida diligencia de clientes',
    body: (
      <P>
        Verificamos a cada persona (KYC) y empresa (KYB) antes de habilitar operaciones, con proveedores especializados: Sumsub, Didit y los servicios de verificación y screening de Bridge. Aplicamos debida diligencia reforzada a clientes de riesgo alto, PEP y promotores de proyectos. El detalle está en las <a className="text-accent underline" href="/legal/kyc-kyb">Reglas KYC y KYB</a>.
      </P>
    ),
  },
  {
    id: 'sanciones',
    title: 'Sanciones y jurisdicciones restringidas',
    body: (
      <>
        <P>Revisamos a usuarios, beneficiarios finales y contrapartes contra las listas de:</P>
        <L
          items={[
            'OFAC (Oficina de Control de Activos Extranjeros de EE. UU.), incluida la lista SDN.',
            'Consejo de Seguridad de las Naciones Unidas.',
            'Unión Europea y Reino Unido (HM Treasury / OFSI).',
          ]}
        />
        <P>
          La revisión se hace al registrarse y de forma continua cuando las listas cambian. No prestamos servicio a personas o entidades sancionadas ni a residentes de jurisdicciones sujetas a sanciones integrales o señaladas por el GAFI como de llamado a la acción. El acceso desde esas jurisdicciones se bloquea mediante Cloudflare y el uso de VPN para eludir el bloqueo está prohibido.
        </P>
        <P>
          <Pend>lista de jurisdicciones restringidas vigente (por ejemplo: Corea del Norte, Irán, Cuba, Myanmar y las regiones de Crimea, Donetsk y Luhansk), revisada con el abogado</Pend>
        </P>
      </>
    ),
  },
  {
    id: 'wallets',
    title: 'Screening de wallets',
    body: (
      <>
        <P>Antes de procesar una operación analizamos el riesgo de las wallets involucradas con las herramientas de nuestros proveedores de wallets BitGo y Reown. Revisamos, entre otros, la exposición a:</P>
        <L
          items={[
            'Direcciones sancionadas.',
            'Mezcladores y servicios de anonimización.',
            'Mercados de la darknet, ransomware, estafas y fondos robados.',
            'Plataformas sin controles de cumplimiento.',
          ]}
        />
        <P>Una wallet de riesgo alto se bloquea o pasa a revisión manual antes de cualquier operación.</P>
      </>
    ),
  },
  {
    id: 'monitoreo',
    title: 'Monitoreo de operaciones',
    body: (
      <>
        <P>Monitoreamos las operaciones para detectar, entre otras, estas señales:</P>
        <L
          items={[
            'Operaciones que no corresponden al perfil o a la actividad declarada.',
            'Fraccionamiento de montos para evitar umbrales.',
            'Movimiento rápido de fondos sin propósito económico aparente.',
            'Uso de múltiples cuentas o wallets por una misma persona.',
            'Cambios frecuentes de datos o accesos desde ubicaciones inconsistentes.',
            'Promotores de proyectos que no justifican el uso de los fondos.',
          ]}
        />
        <P>Las alertas las revisa el equipo de cumplimiento, que documenta su decisión.</P>
      </>
    ),
  },
  {
    id: 'reportes',
    title: 'Reporte de operaciones sospechosas',
    body: (
      <>
        <P>
          Cuando una operación es sospechosa, INKUBY puede suspenderla, pedir información adicional o cerrar la cuenta. Cuando la ley aplicable lo exija, INKUBY o el socio regulado que presta el servicio reportará la operación a la autoridad competente.
        </P>
        <P>La ley nos prohíbe informar al usuario que su operación fue reportada.</P>
        <P><Pend>definir con el abogado la autoridad y el procedimiento de reporte aplicables a la entidad operadora</Pend></P>
      </>
    ),
  },
  {
    id: 'travel-rule',
    title: 'Regla de viaje (Travel Rule)',
    body: (
      <P>
        Cuando una transferencia esté sujeta a la regla de viaje, recabamos y transmitimos los datos de quien envía y de quien recibe en la forma y con los umbrales que exija la regulación aplicable. <Pend>confirmar si la regla de viaje aplica al modelo no custodial de INKUBY y con qué proveedor se cumple</Pend>
      </P>
    ),
  },
  {
    id: 'registros',
    title: 'Conservación de registros',
    body: <P>Conservamos los datos de verificación, las operaciones, las alertas y los reportes durante al menos 5 años, o el plazo mayor que exija la ley, y los ponemos a disposición de las autoridades cuando lo pidan de forma válida.</P>,
  },
  {
    id: 'cooperacion',
    title: 'Cooperación con autoridades y socios',
    body: (
      <P>
        Respondemos a los requerimientos válidos de las autoridades y compartimos información con nuestros socios regulados en la medida que la ley lo permita. Para consultas de cumplimiento escribe a <a className="text-accent underline" href={`mailto:${CONTACT_COMPLIANCE}`}>{CONTACT_COMPLIANCE}</a>.
      </P>
    ),
  },
  {
    id: 'resumen',
    title: 'Resumen de controles',
    body: (
      <Table
        head={['Control', 'Herramienta', 'Cuándo']}
        rows={[
          ['Identidad de personas (KYC)', 'Sumsub, Didit, Bridge', 'Al registrarse y cuando cambia el riesgo'],
          ['Verificación de empresas (KYB)', 'Sumsub, Bridge', 'Antes de operar y al menos una vez al año'],
          ['Sanciones y PEP', 'Proveedores de verificación', 'Al registrarse y de forma continua'],
          ['Riesgo de wallets', 'BitGo, Reown', 'Antes de cada operación'],
          ['Geobloqueo', 'Cloudflare', 'En cada acceso'],
          ['Monitoreo de operaciones', 'Reglas internas y revisión manual', 'Continuo'],
        ]}
      />
    ),
  },
];

export default function Aml() {
  return (
    <LegalDoc
      path="/legal/aml"
      eyebrow="Política AML/CFT y sanciones"
      title="Prevención del lavado de dinero y de la financiación del terrorismo"
      intro={<p>Verificamos a cada usuario, analizamos cada wallet y monitoreamos cada operación. Si algo no cuadra, lo detenemos.</p>}
      sections={sections}
    />
  );
}
