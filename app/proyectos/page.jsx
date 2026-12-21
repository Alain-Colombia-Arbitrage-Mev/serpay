// Generado desde se-pay-landing/proyectos.html por tools/html2jsx.py
export const metadata = {
  title: "Proyectos — inkuby",
  description: "Catálogo de proyectos tokenizados con soft cap, hard cap y contabilidad on-chain.",
};

export default function Proyectos() {
  return (
    <main className="sub">
    {/* CATALOG */}
    <section className="vox-hero">
      <div className="wrap" style={{textAlign: "center"}}>
        <span className="pill">
          <span className="dot"></span>
          {" Proyectos tokenizados"}
        </span>
        <h1 className="page-title">
          Cada proyecto, con su ficha.
          <br />
          <em>Cada ronda, con sus reglas.</em>
        </h1>
        <p className="lead" style={{margin: "0 auto"}}>
          Cada proyecto tiene su página, su contabilidad on-chain, un mínimo para arrancar (soft cap) y un máximo que no se puede superar (hard cap). Si no llega al mínimo, la ronda se cancela y se devuelven los aportes.
        </p>
        <p style={{marginTop: "18px"}}><span className="ik-example">ⓘ Los proyectos que ves abajo son ejemplos con cifras ilustrativas</span></p>
      </div>
    </section>
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="filters reveal" id="filters">
          <button className="on" data-f="all">Todos</button>
          <button data-f="Abierto">Abiertos</button>
          <button data-f="Próximamente">Próximamente</button>
          <button data-f="Financiado">Financiados</button>
          <button data-f="app">Apps de bienestar</button>
        </div>
        <div className="filters catfilters reveal" id="catfilters" role="group" aria-label="Categorías de proyectos">
          <button className="on" data-c="all">Todas</button>
          <button data-c="recomendado">★ Recomendado</button>
          <button data-c="alto">Mayor retorno estimado</button>
          <span className="filters-sep" aria-hidden="true"></span>
          <button data-c="energia">Energía</button>
          <button data-c="logistica">Logística</button>
          <button data-c="agro">Agro</button>
          <button data-c="inmobiliario">Inmobiliario</button>
          <button data-c="tecnologia">Tecnología</button>
          <button data-c="impacto">Impacto</button>
        </div>
        <p className="cat-count"><b id="cat-count">12</b> <span>proyectos en esta vista · ordenados por afinidad</span></p>
        <div className="projects" id="catalog" data-api={process.env.NEXT_PUBLIC_PORTAL_API || ""}></div>
        <p className="note">
          Proyectos de ejemplo con fines ilustrativos. El retorno estimado es una estimación, no una promesa: puedes recibir menos de lo aportado o perderlo por completo.
        </p>
      </div>
    </section>
    {/* CAPS EXPLAINER */}
    <section id="caps" style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal" style={{textAlign: "center", margin: "0 auto 40px", maxWidth: "760px"}}>
          <span className="eyebrow">Soft cap y hard cap</span>
          <h2>
            Tu dinero solo se usa
            <br />
            si el proyecto es viable.
          </h2>
          <p className="lead" style={{margin: "0 auto"}}>
            Cada ronda tiene dos límites escritos en su contrato desde el primer día. Nadie los cambia a mano.
          </p>
        </div>
        <div className="card cx-demo reveal">
          <div className="cx-demo-h">
            <div>
              <small>Ejemplo</small>
              <b>Ronda de US$2,4M</b>
            </div>
            <span className="pill">Serie A · 62 días restantes</span>
          </div>
          <div data-capdemo></div>
        </div>
        <div className="cx-cards">
          <div className="card cx reveal">
            <div className="cx-top">
              <span className="cx-ic soft">↺</span>
              <span className="cx-tag">Mínimo</span>
            </div>
            <h3>Soft cap</h3>
            <p className="cx-lead">Lo mínimo que necesita el proyecto para ejecutarse.</p>
            <p>
              Si no se alcanza antes de la fecha límite, el contrato devuelve el 100 % de lo aportado, incluido el fee de depósito.
            </p>
            <div className="cx-foot">
              <span className="cx-dot soft"></span>
              Protección: reembolso total
            </div>
          </div>
          <div className="card cx reveal">
            <div className="cx-top">
              <span className="cx-ic hard">▮</span>
              <span className="cx-tag">Máximo</span>
            </div>
            <h3>Hard cap</h3>
            <p className="cx-lead">El tope de la ronda.</p>
            <p>
              Al alcanzarlo, el contrato deja de aceptar aportes automáticamente. Nadie puede sobrefinanciar el proyecto.
            </p>
            <div className="cx-foot">
              <span className="cx-dot hard"></span>
              Protección: sin sobrefinanciar
            </div>
          </div>
          <div className="card cx reveal">
            <div className="cx-top">
              <span className="cx-ic out">⇢</span>
              <span className="cx-tag">Desembolso</span>
            </div>
            <h3>Por tramos</h3>
            <p className="cx-lead">El dinero sale solo contra hitos cumplidos.</p>
            <p>
              Se desembolsa cuando la ronda supera el soft cap y cierra, y cada tramo se libera al verificar un hito del proyecto.
            </p>
            <div className="cx-foot">
              <span className="cx-dot out"></span>
              Protección: control por hitos
            </div>
          </div>
        </div>
        <div className="card cx-flow reveal">
          <div className="cx-step">
            <small>1</small>
            <b>Ronda abierta</b>
            <span>Los aportes quedan en garantía en el contrato.</span>
          </div>
          <div className="cx-arrow">→</div>
          <div className="cx-step q">
            <small>2</small>
            <b>¿Llegó al soft cap antes de la fecha?</b>
            <span>El contrato lo verifica solo.</span>
          </div>
          <div className="cx-arrow">→</div>
          <div className="cx-branch">
            <div className="cx-step no">
              <small>No</small>
              <b>Reembolso del 100 %</b>
              <span>Incluido el fee de depósito.</span>
            </div>
            <div className="cx-step yes">
              <small>Sí</small>
              <b>Cierre y desembolso por hitos</b>
              <span>Por hard cap o por fecha límite.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* CTA */}
    <section id="final" className="cta-end">
      <div className="wrap">
        <div className="card cta-card reveal">
          <span className="eyebrow">Las rondas tienen cupo</span>
          <h2>
            Cuando llega al hard cap,
            <br />
            <em>la ronda se cierra.</em>
          </h2>
          <p className="lead">
            No es una táctica: es una regla escrita en el contrato. Déjanos tu contacto y te avisamos antes de que abra o se llene la próxima ronda.
          </p>
          <div className="cta-row">
            <a href="/registro?goal=proyectos" className="btn btn-lime btn-lg">Avisarme de las rondas →</a>
            <a href="/proyectos#caps" className="btn btn-ghost btn-lg">Cómo funcionan las rondas</a>
          </div>
          <ul className="cta-trust">
            <li>Identidad verificada con proveedor KYC</li>
            <li>Sin compromiso de aportar</li>
            <li>Tú eliges canal y frecuencia</li>
          </ul>
        </div>
      </div>
    </section>
    </main>
  );
}
