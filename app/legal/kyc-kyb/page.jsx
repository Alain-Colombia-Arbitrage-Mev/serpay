import LegalDoc, { P, L, Table, Pend, CONTACT_COMPLIANCE } from '@/components/legal/LegalDoc';

export const metadata = {
  title: 'Reglas KYC y KYB · inkuby',
  description: 'Qué documentos pide INKUBY para verificar a personas y empresas, por qué y cuánto tarda.',
};

const sections = [
  {
    id: 'por-que',
    title: 'Por qué verificamos',
    body: (
      <P>
        Verificar quién eres protege tu cuenta, a los demás usuarios y a la plataforma frente al fraude y el lavado de dinero. La verificación la hacen nuestros proveedores especializados, Sumsub, Didit y Bridge, que nos comparten el resultado. Tus datos se tratan según la <a className="text-accent underline" href="/legal/privacidad">Política de privacidad</a>.
      </P>
    ),
  },
  {
    id: 'kyc',
    title: 'Personas (KYC)',
    body: (
      <>
        <Table
          head={['Nivel', 'Qué te pedimos', 'Qué habilita']}
          rows={[
            [
              'Básico',
              'Nombre, fecha de nacimiento, país, correo y teléfono verificados.',
              'Explorar proyectos y la plataforma. No habilita operaciones.',
            ],
            [
              'Estándar',
              'Documento de identidad vigente (pasaporte, cédula o licencia de conducción), selfie con prueba de vida y dirección.',
              <>Operar hasta <Pend>límite del nivel estándar</Pend>.</>,
            ],
            [
              'Reforzado',
              'Prueba de domicilio (menos de 3 meses), actividad económica y prueba del origen de los fondos (extractos, declaración de renta, contrato de venta, etc.).',
              <>Montos superiores a <Pend>umbral</Pend>, clientes de riesgo alto y PEP.</>,
            ],
          ]}
        />
        <P>Además, revisamos tu nombre en listas de sanciones y de personas expuestas políticamente (PEP), y analizamos el riesgo de las wallets que registras.</P>
      </>
    ),
  },
  {
    id: 'kyb',
    title: 'Empresas y organizaciones (KYB)',
    body: (
      <>
        <P>Para comercios, promotores de proyectos, organizaciones sin ánimo de lucro y otras entidades pedimos:</P>
        <L
          items={[
            'Certificado de constitución y de existencia y representación legal vigente (menos de 3 meses).',
            'Estatutos o documento equivalente.',
            'Identificación fiscal (por ejemplo EIN, NIT, RFC o RUT).',
            'Prueba del domicilio de la empresa.',
            'Beneficiarios finales: toda persona que tenga directa o indirectamente el 25 % o más de la propiedad, y al menos una persona con control efectivo (por ejemplo, el representante legal o el gerente). Cada una pasa por KYC estándar.',
            'Representante o firmante autorizado, con su KYC y el documento que le da facultades.',
            'Descripción de la actividad, sitio web y países donde opera.',
            'Licencias o registros, si la actividad está regulada (por ejemplo, empresas de remesas).',
          ]}
        />
      </>
    ),
  },
  {
    id: 'promotores',
    title: 'Promotores de proyectos',
    body: (
      <>
        <P>Quien presenta un proyecto para recibir fondos pasa por KYB y, además, por una debida diligencia reforzada:</P>
        <L
          items={[
            'Estados financieros recientes o proyecciones, según la etapa del proyecto.',
            'Plan de uso de los fondos y responsables de aprobar desembolsos.',
            'Contratos, títulos o permisos que respaldan el proyecto (por ejemplo, títulos de propiedad en proyectos inmobiliarios).',
            'Antecedentes de los socios y administradores.',
          ]}
        />
        <P>Puedes subir primero el documento KYC/KYB y el resto después, o entregarlo en privado a un analista.</P>
      </>
    ),
  },
  {
    id: 'pep',
    title: 'Personas expuestas políticamente (PEP)',
    body: <P>Si eres PEP, o familiar o colaborador cercano de una, debes declararlo. No es un impedimento para usar la plataforma, pero exige verificación reforzada, prueba del origen de los fondos y la aprobación de un responsable de cumplimiento.</P>,
  },
  {
    id: 'no-aceptamos',
    title: 'Qué no aceptamos',
    body: (
      <L
        items={[
          'Documentos vencidos, editados, ilegibles o fotocopias de fotocopias.',
          'Cuentas abiertas en nombre de otra persona o empresas pantalla sin actividad real.',
          'Personas o entidades sancionadas, o residentes de jurisdicciones restringidas.',
          'Negarse a entregar información de beneficiarios finales.',
        ]}
      />
    ),
  },
  {
    id: 'plazos',
    title: 'Plazos y actualización',
    body: (
      <>
        <L
          items={[
            'La verificación de personas suele resolverse en minutos. La de empresas puede tardar hasta 5 días hábiles, según la documentación.',
            'Pedimos actualizar la información cuando cambia y de forma periódica: cada año para riesgo alto y empresas, y cada 2 o 3 años para el resto.',
            'Podemos pedir información adicional en cualquier momento si cambia tu perfil de riesgo.',
          ]}
        />
        <P><Pend>confirmar plazos reales de los proveedores y límites por nivel</Pend></P>
      </>
    ),
  },
  {
    id: 'rechazo',
    title: 'Si tu verificación es rechazada',
    body: (
      <P>
        Te diremos qué falta cuando podamos hacerlo. Puedes corregir y volver a intentar o escribirnos a <a className="text-accent underline" href={`mailto:${CONTACT_COMPLIANCE}`}>{CONTACT_COMPLIANCE}</a>. Por razones legales, a veces no podemos explicar el motivo de un rechazo.
      </P>
    ),
  },
];

export default function KycKyb() {
  return (
    <LegalDoc
      path="/legal/kyc-kyb"
      eyebrow="Reglas KYC y KYB"
      title="Verificación de personas y empresas"
      intro={<p>Qué te pedimos, por qué y cuánto tarda. Pedimos más información solo cuando el monto o el riesgo lo exigen.</p>}
      sections={sections}
    />
  );
}
