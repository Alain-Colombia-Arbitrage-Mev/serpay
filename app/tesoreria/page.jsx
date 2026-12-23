// Generado desde se-pay-landing/tesoreria.html por tools/html2jsx.py
export const metadata = {
  title: "Tesorería — inkuby",
  description: "Cómo opera inkuby su propia tesorería en OKX: solo BTC/USD y AVAX/USD, con límites de riesgo y sin dinero de clientes.",
};

export default function Tesoreria() {
  return (
    <main className="sub">
    {/* TESORERÍA */}
    <section className="vox-hero">
      <div className="wrap" style={{textAlign: "center"}}>
        <span className="pill">
          <span className="dot"></span>
          {" Tesorería de inkuby"}
        </span>
        <h1 className="page-title">
          Nuestro dinero también se ve.
          <br />
          <em>Cada dólar, cada posición.</em>
        </h1>
        <p className="lead" style={{margin: "0 auto"}}>
          La tesorería de inkuby, formada por las comisiones que cobramos, se opera en OKX solo en BTC/USD y AVAX/USD. Aquí ves lo que tenemos, lo que está en juego y lo que ganamos o perdimos, leído directo del exchange.
        </p>
      </div>
    </section>
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="card ts-note reveal">
          <span className="cx-ic out">⛨</span>
          <div>
            <b>Aquí solo hay dinero de inkuby.</b>
            <p>
              Nunca operamos con el dinero de los clientes: los aportes a proyectos quedan en garantía, los pools de crédito solo prestan a la tarjeta y a remesas, y el dinero de inkuby Quant vive en la Safe de cada participante. El capital que respalda a los prestamistas y el fondo de protección tampoco se opera.
            </p>
          </div>
        </div>
        <div className="card term reveal" style={{marginTop: "16px"}}>
          <div className="term-bar">
            <div className="l">
              <span className="lights">
                <i></i>
                <i></i>
                <i></i>
              </span>
              {" Tesorería · OKX "}
              <span className="pill" id="ts-src" style={{fontWeight: "400"}}>
                <span className="dot"></span>
                {" Conectando…"}
              </span>
            </div>
            <span className="mono" id="ts-upd" style={{fontSize: "12px", color: "var(--mute)"}}></span>
          </div>
          <div className="kpis">
            <div>
              <small>Tesorería total</small>
              <b id="ts-total">—</b>
            </div>
            <div>
              <small>En posiciones abiertas</small>
              <b id="ts-open">—</b>
            </div>
            <div>
              <small>Resultado no realizado</small>
              <b id="ts-upl">—</b>
            </div>
            <div>
              <small>Resultado de las últimas operaciones</small>
              <b id="ts-pnl">—</b>
            </div>
          </div>
          <div className="term-body">
            <div>
              <div className="t-h">
                <span>Posiciones abiertas</span>
                <span>solo BTC/USD y AVAX/USD</span>
              </div>
              <div className="tscroll">
                <table className="ts-table">
                  <thead>
                    <tr>
                      <th>Par</th>
                      <th>Lado</th>
                      <th>Tamaño</th>
                      <th>Entrada</th>
                      <th>Precio actual</th>
                      <th>Resultado</th>
                    </tr>
                  </thead>
                  <tbody id="ts-pos"></tbody>
                </table>
              </div>
            </div>
            <div>
              <div className="t-h">
                <span>Últimas operaciones</span>
              </div>
              <div id="ts-fills"></div>
            </div>
          </div>
        </div>
        <p className="note" id="ts-disclaimer">
          El trading de criptoactivos es de alto riesgo. Mostramos ganancias y pérdidas reales; los resultados pasados no garantizan resultados futuros.
        </p>
      </div>
    </section>
    {/* REGLAS */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Reglas de la tesorería</span>
          <h2>
            Cómo arriesgamos
            <br />
            nuestro propio dinero.
          </h2>
          <p className="lead">
            Los bots están calibrados para mercados difíciles, pero ningún bot elimina el riesgo. Por eso la tesorería tiene límites que protegen a la empresa y, con ella, a sus clientes.
          </p>
        </div>
        <div className="riskgrid2">
          <div className="card reveal">
            <span className="rn">2</span>
            <b>Solo dos pares</b>
            <p>BTC/USD y AVAX/USD. Ningún otro activo, sin excepciones.</p>
          </div>
          <div className="card reveal">
            <span className="rn">40 %</span>
            <b>Tope en trading</b>
            <p>Como máximo el 40 % de la tesorería libre se opera; el resto queda en USDC.</p>
          </div>
          <div className="card reveal">
            <span className="rn">0 %</span>
            <b>Capital comprometido</b>
            <p>El capital que respalda los pools de crédito y el fondo de protección no se opera nunca.</p>
          </div>
          <div className="card reveal">
            <span className="rn">3x</span>
            <b>Apalancamiento máximo</b>
            <p>Nunca más de 3 veces en exposición total.</p>
          </div>
          <div className="card reveal">
            <span className="rn">1 %</span>
            <b>Riesgo por operación</b>
            <p>
              Cada operación arriesga como máximo el 1 % de lo asignado al trading, con stop-loss obligatorio.
            </p>
          </div>
          <div className="card reveal">
            <span className="rn">−15 %</span>
            <b>Freno automático</b>
            <p>
              Si lo asignado al trading cae 15 % desde su máximo, los bots se detienen y se revisa la estrategia.
            </p>
          </div>
          <div className="card reveal">
            <span className="rn">R/O</span>
            <b>Clave de solo lectura</b>
            <p>Esta página lee OKX con una clave que no puede operar ni retirar: solo mirar.</p>
          </div>
          <div className="card reveal">
            <span className="rn">30 s</span>
            <b>Actualización</b>
            <p>Los datos se leen del exchange y se actualizan cada 30 segundos.</p>
          </div>
        </div>
      </div>
    </section>
    {/* CTA */}
    <section id="final" className="cta-end">
      <div className="wrap">
        <div className="card cta-card reveal">
          <span className="eyebrow">Nada que esconder</span>
          <h2>
            Si mostramos nuestro dinero,
            <br />
            <em>imagina cómo cuidamos el tuyo.</em>
          </h2>
          <p className="lead">
            Cuéntanos qué te interesa y te escribimos solo para eso, por el canal y con la frecuencia que elijas.
          </p>
          <div className="cta-row">
            <a href="/registro?goal=explorar" className="btn btn-lime btn-lg">Crear cuenta →</a>
            <a href="/safe" className="btn btn-ghost btn-lg">Cómo protegemos el dinero de clientes</a>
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
