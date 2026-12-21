// Generado desde se-pay-landing/index.html por tools/html2jsx.py
import TrustStrip from '@/components/TrustStrip';

export const metadata = {
  title: "inkuby — Proyectos con smart wallet",
  description: "Antes de invertir, conoce el proyecto. Fichas con uso de fondos, riesgos y contabilidad abierta. inkuby no custodia tus fondos y verifica la identidad de cada usuario con proveedores KYC.",
};

export default function Home() {
  return (
    <main>
      <link rel="preload" as="image" href="/assets/img/atacama-ii.webp" fetchPriority="high" />
    {/* HERO */}
    <div className="ik-hero-wrap">
      <section className="ik-hero" aria-labelledby="hero-t">
        <div className="ik-hero-in">
          <div>
            <span className="ik-kicker">Proyectos con smart wallet</span>
            <h1 className="ik-h1" id="hero-t">
              Antes de invertir,
              <br />
              <em>conoce el proyecto.</em>
            </h1>
            <p className="ik-p">
              Cada proyecto publica qué quiere financiar, cuándo espera operar, qué puede salir mal y cada movimiento de su wallet. Decides con esa información a la vista, y el dinero va de tu wallet a la del proyecto sin pasar por nosotros.
            </p>
            <div className="ik-hero-ctas">
              <a href="/proyectos" className="btn btn-lime btn-lg">Explorar proyectos</a>
              <a href="/registro" className="btn btn-outline-light btn-lg">
                {"Crear cuenta "}
                <span className="arrow">→</span>
              </a>
            </div>
            <p className="ik-hero-micro">Crear la cuenta no te compromete a aportar.</p>
            <p className="ik-hero-proof">
              <i>⛨</i>
              {" Sin custodia de fondos · Registro RIA ante la SEC en trámite · "}
              <a href="/confianza" style={{textDecoration: "underline"}}>Ver estado</a>
            </p>
          </div>
          <div className="ik-ledger" role="figure" aria-label="Libro contable de ejemplo">
            <div className="ik-ledger-h">
              <b>Libro contable</b>
            </div>
            <div className="ik-ledger-bal">
              <div>
                <small>PROYECTO · EJEMPLO</small>
                <b>Atacama II</b>
              </div>
              <div style={{textAlign: "right"}}>
                <small>SALDO ILUSTRATIVO</small>
                <span className="amt">
                  700,00
                  <small>USD</small>
                </span>
              </div>
            </div>
            <table>
              <thead>
                <tr>
                  <th scope="col">MOVIMIENTO</th>
                  <th scope="col">IMPORTE · USD</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    ↙ Depósito recibido
                    <small>Pago LN · 01</small>
                  </td>
                  <td>
                    <span className="in-amt">+1.200,00</span>
                    <small className="ok">✓ Confirmada</small>
                  </td>
                </tr>
                <tr>
                  <td>
                    ↗ Pago a proveedor
                    <small>Pago LN · 02</small>
                  </td>
                  <td>
                    −180,00
                    <small className="ok">✓ Confirmada</small>
                  </td>
                </tr>
                <tr>
                  <td>
                    ↗ Distribución a wallets
                    <small>Pago LN · 03</small>
                  </td>
                  <td>
                    −320,00
                    <small className="ok">✓ Confirmada</small>
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="ik-ledger-note">ⓘ Ejemplo ilustrativo. Importes en USD.</p>
          </div>
        </div>
      </section>
    </div>
    <section className="ik-sec tight" style={{paddingTop: "34px"}}>
      <div className="wrap">
        <div className="reveal">
          <TrustStrip />
        </div>
      </div>
    </section>
    {/* PROYECTOS */}
    <section className="ik-sec" style={{paddingTop: "48px"}}>
      <div className="wrap">
        <div className="ik-head-row reveal">
          <div>
            <h2 className="ik-h2" style={{fontSize: "clamp(34px,3.6vw,44px)"}}>
              Explora proyectos
              <br />
              y sus condiciones.
            </h2>
            <p style={{marginTop: "14px"}}><span className="ik-example">ⓘ Proyectos de ejemplo · cifras ilustrativas</span></p>
          </div>
          <a href="/proyectos" className="btn btn-ghost">
            {"Ver los "}
            <span id="pcount"></span>
            {" proyectos "}
            <span className="arrow">→</span>
          </a>
        </div>
        <div className="projects" id="featured"></div>
      </div>
    </section>
    {/* VERIFICAR */}
    <section className="ik-sec inset ik-verify">
      <div className="wrap">
        <h2 className="ik-h2 reveal" style={{fontSize: "clamp(40px,5.6vw,72px)"}}>
          Tú no tienes que creernos.
          <br />
          Puedes verificarlo.
        </h2>
        <div className="ik-verify-row reveal">
          <div>
            <b>Cada movimiento</b>
            <span>con su comprobante de pago</span>
          </div>
          <div>
            <b>Cada comisión</b>
            <span>base, tasa y tope definidos</span>
          </div>
          <div>
            <b>Cada wallet</b>
            <span>administrativa, pública y separada</span>
          </div>
        </div>
        <div className="ik-btns reveal">
          <a href="/tesoreria" className="btn btn-petrol">
            {"Ver movimientos "}
            <span className="arrow">→</span>
          </a>
          <a href="/negocio" className="btn btn-ghost">Cómo ganamos dinero</a>
        </div>
      </div>
    </section>
    {/* FLUJO */}
    <section className="ik-sec petrol">
      <div className="wrap">
        <div className="ik-head-row" style={{marginBottom: "0"}}>
          <div className="reveal">
            <h2 className="ik-h2" style={{fontSize: "clamp(32px,3.4vw,42px)"}}>
              Del capital al proyecto.
              <br />
              Del resultado al reparto.
            </h2>
            <p className="ik-p" style={{maxWidth: "760px", marginTop: "16px", fontSize: "17px"}}>
              Tres momentos, tres bases de comisión. El registro conecta el pago de la venta, el capital liberado y la utilidad elegible sin confundir sus importes.
            </p>
          </div>
          <span className="ik-tag reveal" style={{background: "transparent", color: "#DCE6E4", borderColor: "rgba(255,255,255,.3)", letterSpacing: ".08em"}}>FLUJO ECONÓMICO / POR PROYECTO</span>
        </div>
        <div className="ik-flow">
          <article className="ik-stage s1 reveal">
            <small>ETAPA / 01</small>
            <h3>Aporte al proyecto</h3>
            <p>El pago se confirma y se concilia con la operación.</p>
            <div className="ft">
              <b>Comisión por aporte</b>
              <span>Sobre la base elegible del aporte.</span>
            </div>
          </article>
          <span className="arr" aria-hidden="true">→</span>
          <article className="ik-stage s2 reveal">
            <small>ETAPA / 02</small>
            <h3>Capital al proyecto</h3>
            <p>Se valida el hito y se ejecuta el desembolso.</p>
            <div className="ft">
              <b>Comisión por liberación</b>
              <span>Sobre el capital efectivamente liberado.</span>
            </div>
          </article>
          <span className="arr" aria-hidden="true">→</span>
          <article className="ik-stage s3 reveal">
            <small>ETAPA / 03</small>
            <h3>Resultado y reparto</h3>
            <p>Membresías, regalías y ventas generan ingresos. El cierre determina la utilidad.</p>
            <div className="ft">
              <b>Comisión por utilidades</b>
              <span>Sobre el resultado neto elegible.</span>
            </div>
          </article>
        </div>
        <p className="ik-note">
          <span>ⓘ</span>
          <span>
            Los derechos de participación, las comisiones y los beneficiarios se definen en cada proyecto. La smart wallet organiza los pagos; los documentos establecen las condiciones.
          </span>
        </p>
      </div>
    </section>
    {/* PLATAFORMA */}
    <section className="ik-sec white">
      <div className="wrap">
        <h2 className="ik-h2 ik-center reveal" style={{textAlign: "center", fontSize: "clamp(38px,5vw,64px)"}}>
          Proyectos, cobros y comisiones.
          <br />
          Una misma plataforma.
        </h2>
        <p className="ik-p ik-center reveal" style={{textAlign: "center", maxWidth: "700px", marginTop: "20px", fontSize: "17px"}}>
          Consulta oportunidades, acompaña el uso del capital y revisa cada operación. La información del proyecto reúne sus documentos, sus riesgos y sus condiciones económicas.
        </p>
        <div className="ik-bento">
          <a href="/proyectos" className="ik-tile t1 reveal">
            <span className="ic">◈</span>
            <h3>Proyectos con wallet</h3>
            <p>
              Energía, logística y agro. Cada ficha muestra uso de fondos, hitos, riesgos y la contabilidad de su wallet.
            </p>
            <span className="go">
              {"Explorar proyectos "}
              <span className="arrow">→</span>
            </span>
          </a>
          <a href="/trading" className="ik-tile t2 reveal">
            <span className="ic">▟</span>
            <h3>inkuby Quant</h3>
            <p>
              EA en la cuenta MQL5 del cliente. Fee de activación y porcentaje de utilidades con factura mensual.
            </p>
            <span className="go">
              {"Ver el terminal "}
              <span className="arrow">→</span>
            </span>
          </a>
          <a href="/negocio#comisiones" className="ik-tile t3 reveal">
            <span className="ic">⇄</span>
            <h3>Comisiones por operación</h3>
            <p>
              Consulta cómo se registran y liquidan las comisiones por ventas, liberación de fondos y utilidades del proyecto.
            </p>
            <span className="go">
              {"Ver condiciones "}
              <span className="arrow">→</span>
            </span>
          </a>
          <a href="/vox-populi" className="ik-tile t4 reveal">
            <span className="ic">⌘</span>
            <h3>Comercialización de proyectos</h3>
            <p>
              Presenta proyectos y registra ventas atribuidas. La comisión se liquida según las condiciones acordadas.
            </p>
            <span className="go">
              {"Ver comercialización "}
              <span className="arrow">→</span>
            </span>
          </a>
        </div>
      </div>
    </section>
    {/* CUENTA */}
    <section className="ik-sec inset">
      <div className="wrap">
        <div className="ik-account reveal">
          <div>
            <span className="ik-kicker">Cuenta inkuby / movimientos</span>
            <h2 className="ik-h2" style={{fontSize: "clamp(34px,3.6vw,44px)"}}>
              Cada cobro.
              <br />
              Cada reparto.
              <br />
              En un solo lugar.
            </h2>
            <p className="ik-p" style={{fontSize: "17px", maxWidth: "560px"}}>
              Consulta ventas confirmadas, capital liberado y utilidades. Cada movimiento conserva su origen, su beneficiario y sus condiciones de comisión.
            </p>
            <div className="ik-hero-ctas">
              <a href="/tesoreria" className="btn btn-lime">
                {"Ver tesorería "}
                <span className="arrow">→</span>
              </a>
              <a href="/remesas" className="btn btn-outline-light">Consultar remesas</a>
            </div>
          </div>
          <div className="ik-cards" aria-hidden="true">
            <div className="ik-card c1">
              <div className="tp">
                <svg viewBox="0 0 32 32">
                  <use href="#ik-logo"></use>
                </svg>
                <span>DÉBITO</span>
              </div>
              <span className="num">•••• •••• •••• 4552</span>
              <small>TITULAR · ANA PÉREZ</small>
            </div>
            <div className="ik-card c2">
              <div className="tp">
                <svg viewBox="0 0 32 32">
                  <use href="#ik-logo"></use>
                </svg>
                <span>VIRTUAL</span>
              </div>
              <span className="num">•••• •••• •••• 0917</span>
              <small>TITULAR</small>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* PASOS */}
    <section className="ik-sec">
      <div className="wrap">
        <h2 className="ik-h2 reveal" style={{fontSize: "clamp(34px,3.6vw,44px)"}}>
          De la evaluación
          <br />
          al seguimiento del proyecto.
        </h2>
        <div className="ik-steps">
          <div className="ik-step reveal">
            <span className="n">01</span>
            <b>Verifica tu cuenta</b>
            <p>Completa tus datos y la verificación requerida para las operaciones que quieras realizar.</p>
          </div>
          <div className="ik-step reveal">
            <span className="n">02</span>
            <b>Elige un proyecto</b>
            <p>Revisa el análisis, los riesgos y la contabilidad completa antes de decidir.</p>
          </div>
          <div className="ik-step reveal">
            <span className="n">03</span>
            <b>Configura tu wallet</b>
            <p>
              Revisa responsables, límites, destinos y condiciones. Tu aporte queda asociado al proyecto.
            </p>
          </div>
          <div className="ik-step reveal">
            <span className="n">04</span>
            <b>Sigue el proyecto</b>
            <p>
              Consulta el capital liberado, el resultado y las distribuciones previstas en las condiciones.
            </p>
          </div>
        </div>
      </div>
    </section>
    {/* FEE */}
    <section className="ik-sec white">
      <div className="wrap">
        <h2 className="ik-h2 reveal" style={{fontSize: "clamp(34px,3.6vw,44px)"}}>Administración clara.</h2>
        <div className="ik-fee">
          <div className="ik-fee-card a reveal">
            <small className="k" style={{color: "#BBCBCD"}}>FEE ADMINISTRATIVO</small>
            <div className="big">US$9,99</div>
            <p style={{color: "#DCE6E4", fontSize: "18px"}}>por mes · cargo administrativo mensual</p>
            <p style={{color: "#DCE6E4", marginTop: "18px"}}>Puede descontarse de las comisiones pendientes por pagar.</p>
          </div>
          <div className="ik-fee-card b reveal">
            <b style={{fontSize: "22px"}}>El fee puede descontarse</b>
            <p>
              <small className="k">EJEMPLO ILUSTRATIVO / UN MES</small>
            </p>
            <div className="row">
              <span>Comisiones pendientes</span>
              <b>US$100,00</b>
            </div>
            <div className="row">
              <span>Fee administrativo mensual</span>
              <b>− US$9,99</b>
            </div>
            <div className="row t">
              <span>Saldo tras el descuento</span>
              <span>US$90,01</span>
            </div>
          </div>
        </div>
        <p className="ik-p reveal" style={{fontSize: "15px", marginTop: "18px", maxWidth: "900px"}}>
          El fee administrativo es mensual. Puede descontarse de las comisiones pendientes por pagar y se identifica en el detalle de la liquidación. Las demás comisiones aplicables se definen en las condiciones de cada servicio.
        </p>
      </div>
    </section>
    <section className="ik-sec white" id="agente-wrap">
      {/* AGENT */}
      <div id="agente">
        <div className="wrap agent">
          <div className="reveal">
            <span className="eyebrow">Agente inkuby · IA financiera</span>
            <h2>
              Entiende el proyecto.
              <br />
              Antes de decidir.
            </h2>
            <p className="lead">
              Consulta documentos, movimientos y riesgos en un mismo lugar. El Agente inkuby te ayuda a interpretar la información del proyecto en lenguaje claro.
            </p>
            <ul className="checks">
              <li>Explica cada proyecto, sus números y sus riesgos.</li>
              <li>Explica las bases de comisión y las condiciones de reparto.</li>
              <li>Te avisa si algo cambia en la contabilidad de tus proyectos.</li>
            </ul>
            <p className="note">El Agente inkuby ofrece información general, no asesoramiento financiero personalizado.</p>
          </div>
          <div className="card chat reveal">
            <div className="chat-h">
              <div className="av">
                <svg width="24" height="24" viewBox="0 0 100 100">
                  <use href="#s-logo" color="#CCF36B"></use>
                </svg>
              </div>
              <div>
                <b>Agente inkuby</b>
                <small>
                  <span className="dot"></span>
                  {" En línea"}
                </small>
              </div>
            </div>
            <div className="msgs" id="msgs"></div>
            <div className="sugg" id="sugg">
              <button>¿Qué categorías aceptan?</button>
              <button>¿Cuánto cuesta presentar un proyecto?</button>
              <button>¿inkuby está regulada?</button>
              <button>¿Cómo tokenizan un inmueble?</button>
            </div>
            <form id="chatf">
              <input id="chati" placeholder="Escribe tu pregunta…" autoComplete="off" />
              <button aria-label="Enviar">→</button>
            </form>
          </div>
        </div>
      </div>
    </section>
    {/* RIESGOS */}
    <section className="ik-sec" id="riesgos" style={{paddingTop: "24px"}}>
      <div className="wrap">
        <span className="eyebrow">Riesgo con contexto</span>
        <h2 className="ik-h2 reveal" style={{fontSize: "clamp(34px,3.6vw,44px)", marginTop: "10px"}}>
          Decide con información.
          <br />
          Sin sorpresas.
        </h2>
        <p className="ik-p reveal" style={{maxWidth: "660px", marginTop: "12px"}}>
          No escondemos el riesgo: lo mostramos con reglas, números y salidas claras. Así la decisión es tuya, a tu ritmo y con el contexto completo.
        </p>
        <div className="ik-risks">
          <div className="ik-risk reveal">
            <div className="ik-risk-head">
              <span className="ik-risk-ic" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 20 6v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="M9 12l2 2 4-4"/></svg>
              </span>
              <b>Cada proyecto, su perfil</b>
            </div>
            <p>Nivel de riesgo, reglas de entrada y salida y factores clave en una misma ficha. Compara antes de decidir.</p>
          </div>
          <div className="ik-risk reveal">
            <div className="ik-risk-head">
              <span className="ik-risk-ic" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19V5M4 19h16"/><path d="m7 15 4-5 3 3 5-7"/></svg>
              </span>
              <b>Tu capital busca rendimiento</b>
            </div>
            <p>Trabajamos para generar valor. Los resultados no están garantizados y el valor de tu participación puede variar con el desempeño del proyecto.</p>
          </div>
          <div className="ik-risk reveal">
            <div className="ik-risk-head">
              <span className="ik-risk-ic" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
              </span>
              <b>Liquidez con calendario</b>
            </div>
            <p>Conoces el plazo desde el inicio. Si quieres salir antes, el mercado secundario depende de encontrar contraparte y de las condiciones de la ficha.</p>
          </div>
          <div className="ik-risk reveal">
            <div className="ik-risk-head">
              <span className="ik-risk-ic" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 18 9 5 9-5"/></svg>
              </span>
              <b>Diversificar suma calma</b>
            </div>
            <p>Reparte entre varios proyectos y evita concentrar una parte importante de tu patrimonio en una sola decisión.</p>
          </div>
        </div>
        <div className="ik-risks-cta">
          <a href="/proyectos" className="btn btn-lime">Ver proyectos y comparar perfiles <span className="arrow">→</span></a>
          <span className="ik-risks-chip">Ficha con supuestos · Reglas de salida · Contabilidad visible</span>
        </div>
        <p className="ik-risks-foot">
          Invertir conlleva riesgo, incluida la posible pérdida del capital aportado. Esta información no constituye asesoramiento financiero personalizado: revisa la ficha y los documentos de cada proyecto antes de decidir.
        </p>
      </div>
    </section>
    {/* FAQ */}
    <section className="ik-sec deep">
      <div className="wrap ik-faq">
        <h2 className="ik-h2 reveal" style={{fontSize: "clamp(32px,3.4vw,42px)"}}>
          Respuestas para
          <br />
          decidir con información.
        </h2>
        <div>
          <details open>
            <summary>¿inkuby está regulada?</summary>
            <p>
              Tenemos en trámite la solicitud de registro como asesor de inversiones (RIA) ante la SEC de EE. UU.; todavía no estamos registrados como RIA y no damos asesoría de inversión personalizada. La verificación de identidad la hacen proveedores de KYC y KYB, y el registro como Money Services Business (MSB) también está en trámite; hasta su aprobación, las remesas se prestan con socios regulados. El detalle está en el <a href="/confianza#regulacion" style={{textDecoration: "underline"}}>centro de confianza</a>.
            </p>
          </details>
          <details>
            <summary>¿inkuby guarda mi dinero?</summary>
            <p>
              No. Los pagos van de tu wallet a la wallet del proyecto o del comercio, y cada transacción se puede consultar en la blockchain. inkuby nunca te pedirá tu frase semilla ni tus claves privadas.
            </p>
          </details>
          <details>
            <summary>¿Cómo funciona la smart wallet?</summary>
            <p>
              Cada proyecto tiene su propia wallet con responsables, límites y destinos definidos. Los pagos salen solo cuando se cumplen las reglas acordadas y cada movimiento queda registrado con su comprobante.
            </p>
          </details>
          <details>
            <summary>¿Cómo sé que la contabilidad es real?</summary>
            <p>
              Cada ingreso, gasto y distribución se registra con su comprobante de pago verificable. La ficha de cada proyecto muestra los movimientos y los documentos que los respaldan.
            </p>
          </details>
          <details>
            <summary>¿Qué comisiones aplican a cada operación?</summary>
            <p>
              El fee administrativo es de US$9,99 al mes y puede descontarse de las comisiones pendientes por pagar. Las comisiones por venta, liberación de fondos y utilidades se detallan en las condiciones de cada proyecto. Quant tiene un fee de activación y un porcentaje de utilidades facturado al cierre del mes.
            </p>
          </details>
          <details>
            <summary>¿Cómo se calculan y liquidan las utilidades?</summary>
            <p>
              Al cierre de cada periodo se calcula el resultado neto elegible del proyecto. Las distribuciones siguen el orden y los porcentajes definidos en sus documentos.
            </p>
          </details>
          <details>
            <summary>¿Qué evento genera una comisión?</summary>
            <p>
              Tres eventos: el aporte al proyecto, la liberación de capital contra un hito validado y la distribución de utilidades. Cada uno tiene su base, su tasa y su tope.
            </p>
          </details>
          <details>
            <summary>¿Qué pasa si inkuby deja de operar?</summary>
            <p>
              Tus derechos sobre cada proyecto se instrumentan en una sociedad vehículo independiente, con un administrador de respaldo designado en los documentos legales.
            </p>
          </details>
        </div>
      </div>
    </section>
    {/* CTA */}
    <section className="ik-sec" style={{padding: "60px 0"}}>
      <div className="wrap">
        <div className="ik-final reveal">
          <h2 className="ik-h2">Es para quienes quieren ver cada dólar antes de decidir.</h2>
          <p className="ik-p">
            Si lees la letra pequeña, revisas los números y prefieres verificar antes que creer, aquí vas a estar cómodo. Empieza por revisar cómo operamos y abre tu cuenta cuando estés listo.
          </p>
          <div className="ik-btns" style={{marginTop: "28px"}}>
            <a href="/registro" className="btn btn-lime btn-lg">
              {"Crear cuenta "}
              <span className="arrow">→</span>
            </a>
            <a href="/confianza" className="btn btn-ghost btn-lg">Revisar cómo operamos</a>
          </div>
          <ul className="ik-checks">
            <li>Sin compromiso de aportar</li>
            <li>Identidad verificada por un proveedor KYC</li>
            <li>Tú eliges canal y frecuencia</li>
          </ul>
        </div>
      </div>
    </section>
    </main>
  );
}
