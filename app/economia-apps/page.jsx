// Generado desde se-pay-landing/economia-apps.html por tools/html2jsx.py
export const metadata = {
  title: "Economía de las apps — inkuby",
  description: "Flujo económico de las apps de bienestar a US$29,99 al mes y runway de la reserva de comisiones de la comunidad.",
};

export default function EconomiaApps() {
  return (
    <main className="sub">
    {/* APPS HERO */}
    <section className="vox-hero">
      <div className="wrap" style={{textAlign: "center"}}>
        <span className="pill">
          <span className="dot"></span>
          {" Economía de las apps de bienestar"}
        </span>
        <h1 className="page-title">
          Cada suscripción, contada
          <br />
          <em>de principio a fin.</em>
        </h1>
        <p className="lead" style={{margin: "0 auto"}}>
          Pausa, Nutre y Fuerza Libre cobran US$29,99 al mes. Aquí ves a dónde va cada dólar: la tienda de apps, la comunidad Vox Populi, la operación y la utilidad que se reparte en el proyecto. Y cuánta reserva hace falta para pagar comisiones al instante.
        </p>
      </div>
    </section>
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="pillars reveal">
          <div>
            <b>200k</b>
            <span>suscriptores de pago por app en el escenario meta</span>
          </div>
          <div>
            <b>
              US$29
              <i>,99</i>
            </b>
            <span>precio mensual de cada plan</span>
          </div>
          <div>
            <b>
              US$6
              <i>M</i>
            </b>
            <span>de ingreso bruto al mes por app en la meta</span>
          </div>
          <div>
            <b>3</b>
            <span>apps: meditación, nutrición y calistenia</span>
          </div>
        </div>
      </div>
    </section>
    {/* PER SUB FLOW */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Una suscripción de US$29,99</span>
          <h2>A dónde va cada dólar.</h2>
          <p className="lead">
            Escenario base: 22 % de comisión promedio de la tienda, 60 % de suscriptores llegados por la comunidad y 20 % de costos de operación.
          </p>
        </div>
        <div className="card reveal" style={{padding: "28px"}}>
          <div className="dollar" id="dollar"></div>
          <div className="dollar-leg" id="dollar-leg"></div>
        </div>
      </div>
    </section>
    {/* CALCULATOR */}
    <section id="modelo" style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Flujo económico mensual</span>
          <h2>
            Mueve los supuestos.
            <br />
            Mira el resultado.
          </h2>
        </div>
        <div className="card calc reveal" id="app-sim">
          <div className="in">
            <div className="field">
              <label>
                {"Suscriptores de pago "}
                <b id="ap-subs-v"></b>
              </label>
              <input type="range" id="ap-subs" min="10000" max="400000" step="5000" value="200000" />
            </div>
            <div className="field">
              <label>
                {"Precio mensual "}
                <b id="ap-price-v"></b>
              </label>
              <input type="range" id="ap-price" min="4.99" max="39.99" step="1" value="29.99" />
            </div>
            <div className="field">
              <label>
                {"Comisión promedio de la tienda "}
                <b id="ap-store-v"></b>
              </label>
              <input type="range" id="ap-store" min="0" max="30" step="1" value="22" />
            </div>
            <div className="field">
              <label>
                {"Suscriptores que llegan por la comunidad Vox Populi "}
                <b id="ap-ref-v"></b>
              </label>
              <input type="range" id="ap-ref" min="0" max="100" step="5" value="60" />
            </div>
            <div className="field">
              <label>
                {"Niveles desbloqueados en promedio "}
                <b id="ap-eff-v"></b>
              </label>
              <input type="range" id="ap-eff" min="20" max="100" step="5" value="75" />
            </div>
            <div className="field">
              <label>
                {"Costos de operación (% del bruto) "}
                <b id="ap-opex-v"></b>
              </label>
              <input type="range" id="ap-opex" min="5" max="50" step="1" value="20" />
            </div>
            <div className="field">
              <label>
                {"Cancelación mensual "}
                <b id="ap-churn-v"></b>
              </label>
              <input type="range" id="ap-churn" min="1" max="15" step="0.5" value="6" />
            </div>
            <div className="field">
              <label>
                {"Costo por suscriptor fuera de la comunidad "}
                <b id="ap-cac-v"></b>
              </label>
              <input type="range" id="ap-cac" min="0" max="150" step="5" value="40" />
            </div>
          </div>
          <div className="out">
            <div id="ap-rows"></div>
            <div className="total">
              <small>Utilidad operativa al mes</small>
              <b id="ap-profit">US$0</b>
              <small id="ap-profit-sub"></small>
            </div>
          </div>
        </div>
        <p className="note">
          Escenario ilustrativo por app. Las apps tienen hoy entre 9.400 y 46.200 suscriptores: 200.000 es una meta, no un resultado.
        </p>
      </div>
    </section>
    {/* RUNWAY */}
    <section id="runway" style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Runway de la comunidad</span>
          <h2>¿Cuánto aguanta el pago inmediato de comisiones?</h2>
          <p className="lead">
            La comunidad cobra al instante, pero las tiendas de apps pagan con retraso. La diferencia la cubre la reserva de comisiones. Estos números dicen cuánta reserva hace falta y cuántos meses cubre.
          </p>
        </div>
        <div className="card calc reveal" id="runway-sim">
          <div className="in">
            <div className="field">
              <label>
                {"Días que tarda la tienda en pagar "}
                <b id="rw-lag-v"></b>
              </label>
              <input type="range" id="rw-lag" min="15" max="90" step="5" value="60" />
            </div>
            <div className="field">
              <label>
                {"Reserva de comisiones disponible "}
                <b id="rw-res-v"></b>
              </label>
              <input type="range" id="rw-res" min="0" max="5000000" step="50000" value="2200000" />
            </div>
            <div className="field">
              <label>
                {"Crecimiento mensual de suscriptores "}
                <b id="rw-g-v"></b>
              </label>
              <input type="range" id="rw-g" min="0" max="20" step="1" value="5" />
            </div>
            <div className="field">
              <label>
                {"Parte del 65 % de inkuby que va a la reserva "}
                <b id="rw-top-v"></b>
              </label>
              <input type="range" id="rw-top" min="0" max="40" step="1" value="15" />
            </div>
            <p style={{fontSize: "12px", color: "var(--mute)"}}>Usa los supuestos del flujo económico de arriba.</p>
          </div>
          <div className="out">
            <div id="rw-rows"></div>
            <div className="total">
              <small>Runway de la reserva</small>
              <b id="rw-months">0</b>
              <small id="rw-sub"></small>
            </div>
          </div>
        </div>
        <div className="rules" style={{marginTop: "22px"}}>
          <div className="card reveal">
            <b>La comunidad no puede quebrar a la empresa</b>
            Las comisiones salen del ingreso neto real y tienen tope (35 %). Si la reserva se agota, los pagos esperan en cola: se retrasan, nunca se pagan con deuda.
          </div>
          <div className="card reveal">
            <b>El tope de 24 meses casi no se usa</b>
            Con 6 % de cancelación mensual, un suscriptor dura unos 17 meses en promedio. Solo el 23 % sigue activo al mes 24: desde ahí, todo su ingreso neto queda en el proyecto.
          </div>
          <div className="card reveal">
            <b>La reserva se recarga sola</b>
            El 12 % de cada ronda arranca la reserva y después inkuby aporta el 15 % de su 65 % hasta cubrir 1,5 veces lo que la comunidad cobra por adelantado. Al llegar a la meta el aporte se detiene; si la reserva baja, vuelve a activarse.
          </div>
          <div className="card reveal">
            <b>Sin pago por reclutar</b>
            La comunidad gana solo cuando alguien paga una suscripción real. No hay cuota de entrada ni pago por sumar personas: si la app no retiene suscriptores, la comunidad no cobra.
          </div>
          <div className="card reveal">
            <b>Lo que gana un miembro</b>
            Por cada suscriptor directo a US$29,99, un Conector recibe unos US$4,21 al mes. Con 50 suscriptores directos activos son ≈US$210 al mes.
          </div>
          <div className="card reveal">
            <b>Riesgo de precio</b>
            US$29,99 al mes es un precio premium: entre 2 y 5 veces lo que cobran las apps globales más conocidas. Si la cancelación sube a 10 %, la reserva y la utilidad cambian: pruébalo en el simulador.
          </div>
        </div>
      </div>
    </section>
    {/* CTA */}
    <section id="final" className="cta-end">
      <div className="wrap">
        <div className="card cta-card reveal">
          <span className="eyebrow">Números a la vista</span>
          <h2>
            Cada suscripción, contada.
            <br />
            <em>Cada comisión, pagada al instante.</em>
          </h2>
          <p className="lead">
            Si quieres ser parte de la comunidad que recomienda estas apps, tu código Vox Populi llega con tu acceso.
          </p>
          <div className="cta-row">
            <a href="/registro?goal=vox" className="btn btn-lime btn-lg">Obtener mi código Vox Populi →</a>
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
