import Newsletter from './portal/Newsletter';

export default function Footer() {
  return (
    <footer className="ik-foot">
      <div className="wrap">
        <div className="ik-foot-cta">
          <div className="ik-foot-cta-copy">
            <p className="ik-foot-cta-k">Project Economics</p>
            <p className="ik-foot-cta-t">Claridad en cada etapa de tu proyecto.</p>
          </div>
          <a className="ik-foot-cta-b" href="/pricing">Ver costos e infraestructura →</a>
        </div>
        <div className="ik-foot-top">
          <div>
            <a href="/" className="ik-brand">
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <use href="#ik-logo"></use>
              </svg>
              <b>inkuby</b>
            </a>
            <p>Plataforma tecnológica para el financiamiento de proyectos.</p>
          </div>
          <div>
            <h4>Plataforma</h4>
            <a href="/proyectos">Proyectos</a>
            <a href="/tecnologia">Tecnología</a>
            <a href="/safe">Smart wallet</a>
            <a href="/tesoreria">Tesorería</a>
            <a href="/negocio">Cómo ganamos</a>
            <a href="/registro">Empezar</a>
          </div>
          <div>
            <h4>Operaciones</h4>
            <a href="/negocio#comisiones">Comisiones por operación</a>
            <a href="/vox-populi">Comercialización de proyectos</a>
            <a href="/trading">inkuby Quant</a>
            <a href="/#agente">Agente inkuby</a>
          </div>
          <div>
            <h4>Incubadora</h4>
            <a href="/presentar-proyecto">Presentar mi proyecto</a>
            <a href="/lanza-tu-proyecto">Lanza tu proyecto</a>
            <a href="/pricing">Economía de proyectos</a>
            <a href="/filantropia">Filantropía</a>
            <a href="https://github.com/Alain-Colombia-Arbitrage-Mev/serpay" target="_blank" rel="noopener">GitHub ↗</a>
          </div>
          <div>
            <h4>Legal</h4>
            <a href="/legal">Estado regulatorio</a>
            <a href="/legal/terminos">Términos y condiciones</a>
            <a href="/legal/privacidad">Privacidad</a>
            <a href="/legal/aml">Política AML/CFT</a>
            <a href="/legal/kyc-kyb">Reglas KYC y KYB</a>
            <a href="/#riesgos">Aviso de riesgos</a>
          </div>
        </div>
        <p className="ik-foot-legal">
          inkuby es una plataforma de proyectos y servicios fintech con smart wallets y pagos Bitcoin Lightning. Las comisiones corresponden a ventas confirmadas, fondos liberados y utilidades del proyecto, según las condiciones de cada operación. Participar implica riesgo, baja liquidez y posible pérdida del capital. Los datos de ejemplo son ilustrativos y la información no constituye asesoramiento financiero, legal ni fiscal. inkuby tiene en trámite su registro como asesor de inversiones (RIA) ante la SEC y como Money Services Business (MSB) ante FinCEN; ninguno ha sido otorgado todavía. Hasta su aprobación, inkuby no presta asesoría de inversiones personalizada y los servicios de remesas y conversión de dinero se prestan a través de socios regulados. Consulta el <a href="/legal">estado regulatorio</a>.
        </p>
        <p className="ik-foot-copy">© 2026 inkuby. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
