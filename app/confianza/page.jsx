import { COMPANY, REGULATORY, STATE_LABEL, LEGAL_LINKS } from '@/lib/company';

export const metadata = {
  title: 'Centro de confianza — inkuby',
  description:
    'Qué está regulado y qué está en trámite, cómo se mueve tu dinero sin custodia de inkuby, quién verifica tu identidad y cómo reconocer los canales oficiales.',
};

const FLOW = [
  ['01', 'Tu wallet', 'Tú firmas el pago desde una wallet que solo tú controlas.'],
  ['02', 'Red blockchain', 'La transacción queda registrada con su hash y se puede consultar en un explorador público.'],
  ['03', 'Wallet del proyecto o comercio', 'El pago llega directo. inkuby no recibe ni retiene el dinero en el camino.'],
];

const WILL = [
  'Escribirte desde un correo que termina en @inkuby.com.',
  'Mostrarte las condiciones, comisiones y riesgos por escrito antes de cualquier pago.',
  'Pedirte la verificación de identidad a través de nuestro proveedor de KYC.',
  'Darte el hash de cada transacción para que lo compruebes por tu cuenta.',
];

const NEVER = [
  'Pedirte tu frase semilla, tus claves privadas o el código de tu autenticador.',
  'Prometerte un retorno garantizado ni presionarte con plazos de minutos.',
  'Pedirte que envíes dinero a una wallet personal o que no aparezca en la ficha del proyecto.',
  'Pedirte acceso remoto a tu computador o a tu teléfono.',
];

export default function Confianza() {
  const legal = LEGAL_LINKS.filter((l) => l.href);
  const entity = [COMPANY.legalName, COMPANY.jurisdiction, COMPANY.address].filter(Boolean);

  return (
    <main className="sub">
      <section className="vox-hero">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <span className="pill">
            <span className="dot"></span> Centro de confianza
          </span>
          <h1 className="page-title">
            Antes de confiar en nosotros,
            <br />
            <em>revisa cómo operamos.</em>
          </h1>
          <p className="lead" style={{ margin: '0 auto' }}>
            Aquí está lo que tenemos vigente, lo que está en trámite y lo que no hacemos. Si algo no cuadra con lo que te dijeron por otro canal, confía en esta página y escríbenos.
          </p>
          <div className="ik-toc" role="navigation" aria-label="En esta página">
            <a href="#regulacion">Estado regulatorio</a>
            <a href="#fondos">Tu dinero</a>
            <a href="#kyc">Verificación</a>
            <a href="#seguridad">Cómo reconocernos</a>
            <a href="#empresa">La empresa</a>
          </div>
        </div>
      </section>

      <section id="regulacion" className="ik-sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="ik-kicker">Estado regulatorio</span>
          <h2 className="ik-h2" style={{ fontSize: 'clamp(30px,3.4vw,42px)', marginTop: 10 }}>
            Lo que tenemos, y lo que todavía no.
          </h2>
          <p className="ik-p" style={{ maxWidth: 720, marginTop: 12 }}>
            Un sitio que exagera sus licencias es la primera señal de alerta. Por eso cada punto dice su estado real.
          </p>
          <div className="ik-reg">
            {REGULATORY.map((r) => (
              <article className={'ik-reg-i ' + r.state} key={r.title}>
                <span className="st">{STATE_LABEL[r.state]}</span>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
          <p className="ik-reg-note">
            El estado de registro de un asesor de inversiones en EE. UU. se puede consultar en el sitio público de la SEC (Investment Adviser Public Disclosure, adviserinfo.sec.gov). Mientras nuestra solicitud esté en trámite, no apareceremos como registrados.
          </p>
        </div>
      </section>

      <section id="fondos" className="ik-sec petrol">
        <div className="wrap">
          <span className="ik-kicker">Tu dinero</span>
          <h2 className="ik-h2" style={{ fontSize: 'clamp(30px,3.4vw,42px)', marginTop: 10 }}>
            inkuby no guarda tu dinero.
          </h2>
          <p className="ik-p" style={{ maxWidth: 720, marginTop: 12 }}>
            La plataforma es no custodial: los pagos se liquidan de la wallet de quien paga a la wallet del proyecto o del comercio. Nosotros cobramos nuestra comisión según las condiciones publicadas de cada operación.
          </p>
          <ol className="ik-flowline">
            {FLOW.map(([n, b, p]) => (
              <li key={n}>
                <small>{n}</small>
                <b>{b}</b>
                <p>{p}</p>
              </li>
            ))}
          </ol>
          <p className="ik-note">
            <span>ⓘ</span>
            <span>
              Que inkuby no custodie fondos no elimina el riesgo del proyecto: un proyecto puede rendir menos de lo estimado o fracasar. Lee el{' '}
              <a href="/plataforma#riesgos" style={{ textDecoration: 'underline' }}>aviso de riesgos</a>.
            </span>
          </p>
        </div>
      </section>

      <section id="kyc" className="ik-sec">
        <div className="wrap ik-two">
          <div>
            <span className="ik-kicker">Verificación de identidad</span>
            <h2 className="ik-h2" style={{ fontSize: 'clamp(30px,3.4vw,42px)', marginTop: 10 }}>
              Sabemos con quién operamos.
            </h2>
          </div>
          <div>
            <p className="ik-p">
              Personas (KYC) y empresas (KYB) pasan por un proveedor de verificación especializado antes de operar. El proveedor revisa el documento, la prueba de vida y las listas de sanciones, y monitorea las operaciones.
            </p>
            <p className="ik-p" style={{ marginTop: 14 }}>
              Los proyectos que presentan su ronda en inkuby también pasan KYB, y un analista revisa su información antes de publicarla.
            </p>
          </div>
        </div>
      </section>

      <section id="seguridad" className="ik-sec white">
        <div className="wrap">
          <span className="ik-kicker">Cómo reconocernos</span>
          <h2 className="ik-h2" style={{ fontSize: 'clamp(30px,3.4vw,42px)', marginTop: 10 }}>
            Si alguien usa nuestro nombre, así lo detectas.
          </h2>
          <p className="ik-p" style={{ maxWidth: 720, marginTop: 12 }}>
            Nuestro único dominio es <b>{COMPANY.domain}</b>. Revisa la barra de direcciones antes de iniciar sesión o pagar.
          </p>
          <div className="ik-dodont">
            <div className="do">
              <h3>inkuby sí va a</h3>
              <ul>{WILL.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div className="dont">
              <h3>inkuby nunca va a</h3>
              <ul>{NEVER.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
          <div className="ik-report">
            <div>
              <b>¿Recibiste algo sospechoso a nombre de inkuby?</b>
              <span>Reenvíalo con capturas. No pagues ni compartas datos hasta que te respondamos.</span>
            </div>
            <a className="btn btn-petrol" href={'mailto:' + COMPANY.securityEmail + '?subject=Reporte%20de%20suplantaci%C3%B3n'}>
              Reportar a {COMPANY.securityEmail}
            </a>
          </div>
        </div>
      </section>

      <section id="empresa" className="ik-sec">
        <div className="wrap ik-two">
          <div>
            <span className="ik-kicker">La empresa</span>
            <h2 className="ik-h2" style={{ fontSize: 'clamp(30px,3.4vw,42px)', marginTop: 10 }}>
              Quién está detrás.
            </h2>
          </div>
          <div>
            {entity.length > 0 && (
              <ul className="ik-facts">
                {entity.map((t) => <li key={t}>{t}</li>)}
              </ul>
            )}
            <p className="ik-p">
              Publicamos el código del sitio y de los contratos en{' '}
              <a href="https://github.com/Alain-Colombia-Arbitrage-Mev/serpay" target="_blank" rel="noopener" style={{ textDecoration: 'underline' }}>GitHub</a>{' '}
              y los movimientos de nuestra tesorería en <a href="/tesoreria" style={{ textDecoration: 'underline' }}>tiempo real</a>. Para cualquier consulta, escríbenos a{' '}
              <a href={'mailto:' + COMPANY.email} style={{ textDecoration: 'underline' }}>{COMPANY.email}</a>.
            </p>
            {legal.length > 0 && (
              <ul className="ik-legal-links">
                {legal.map((l) => <li key={l.href}><a href={l.href}>{l.label} →</a></li>)}
              </ul>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
