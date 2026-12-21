// Generado desde se-pay-landing/remesas.html por tools/html2jsx.py
export const metadata = {
  title: "Remesas — inkuby",
  description: "Envía dinero desde 1,2 %: una comisión clara y la cotización del mercado, sin recargo.",
};

export default function Remesas() {
  return (
    <main className="sub">
    {/* REMESAS */}
    <section className="rm-hero">
      <div className="wrap rm-hero-grid">
        <div className="rm-hero-copy">
          <span className="pill">
            <span className="dot"></span>
            {" Remesas instantáneas"}
          </span>
          <h1 className="page-title" style={{textAlign: "left", margin: "20px 0 18px"}}>
            Tu familia recibe más.
            <br />
            <em>Tú pagas menos.</em>
          </h1>
          <p className="lead">
            Una sola comisión, desde 1,2 %. La cotización es la del mercado, sin recargo, y ves cuánto llega antes de enviar. En minutos, no en días.
          </p>
          <ul className="rm-trust">
            <li>
              <span>%</span>
              <div>
                <b>Una comisión clara</b>
                <small>Sin cargos escondidos en el tipo de cambio.</small>
              </div>
            </li>
            <li>
              <span>⚡</span>
              <div>
                <b>Llega en minutos</b>
                <small>A cuentas bancarias y billeteras en el país de destino.</small>
              </div>
            </li>
            <li>
              <span>⛓</span>
              <div>
                <b>Comprobante on-chain</b>
                <small>Cada envío queda registrado en Avalanche.</small>
              </div>
            </li>
            <li>
              <span>✓</span>
              <div>
                <b>Bajo la meta de la ONU</b>
                <small>Menos de 3 % en nuestros principales destinos.</small>
              </div>
            </li>
          </ul>
        </div>
        <div className="card rm-calc" id="rm-sim">
          <div className="rm-calc-h">
            <b>Calcula tu envío</b>
            <span className="pill">
              <span className="dot"></span>
              {" Cotización en vivo"}
            </span>
          </div>
          <label className="rm-label" htmlFor="rm-amt">Envías</label>
          <div className="rm-input">
            <input type="number" id="rm-amt" min="20" max="10000" step="10" value="300" inputMode="decimal" />
            <span>USD</span>
          </div>
          <label className="rm-label">A dónde</label>
          <div className="rm-dest" id="rm-dest">
            <button data-c="co" className="on">🇨🇴 Colombia</button>
            <button data-c="us">🇺🇸 EE. UU.</button>
            <button data-c="br">🇧🇷 Brasil</button>
            <button data-c="as">🌏 Asia</button>
            <button data-c="rw">🌎 Otros</button>
          </div>
          <div className="rm-lines" id="rm-lines"></div>
          <div className="rm-get">
            <small>Tu familia recibe</small>
            <b id="rm-get">—</b>
            <span id="rm-get-usd"></span>
          </div>
          <a href="/registro?goal=tarjeta" className="btn btn-lime btn-lg" style={{justifyContent: "center", width: "100%"}}>Enviar con inkuby →</a>
          <p className="rm-save" id="rm-save"></p>
        </div>
      </div>
    </section>
    {/* COMPARACIÓN */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="card rm-cmp reveal">
          <div>
            <span className="eyebrow">Cuánto pagas, de verdad</span>
            <h2 style={{fontSize: "clamp(28px,4vw,42px)"}}>
              Enviar US$
              <span id="rm-cmp-amt">300</span>
              {" a "}
              <span id="rm-cmp-dest">Colombia</span>
              .
            </h2>
            <p className="lead">Comparado con el costo promedio mundial de enviar dinero, según el Banco Mundial.</p>
          </div>
          <div className="rm-bars" id="rm-bars"></div>
        </div>
      </div>
    </section>
    {/* TARIFAS */}
    <section id="tarifas" style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Tarifas por destino</span>
          <h2>Una comisión. Cero sorpresas.</h2>
          <p className="lead">
            Pagas una comisión por envío, con un mínimo para los montos pequeños. La comisión no tiene nada que ver con la cotización: el tipo de cambio es el del mercado, sin recargo.
          </p>
        </div>
        <div className="rm-cards" id="rm-cards"></div>
        <p className="note">
          En Colombia, EE. UU., Brasil y Asia cobramos menos del 3 %, la meta de la ONU para el costo de las remesas. El promedio mundial es una referencia del Banco Mundial para envíos de US$200 y varía por país. La cotización mostrada es referencial y se fija al confirmar el envío.
        </p>
      </div>
    </section>
    {/* CÓMO FUNCIONA */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Por qué es tan barato y tan rápido</span>
          <h2>
            Dólares digitales por dentro.
            <br />
            Moneda local por fuera.
          </h2>
        </div>
        <div className="rm-flow reveal">
          <div>
            <span>1</span>
            <b>Pagas en tu moneda</b>
            <p>Transferencia bancaria o saldo de inkuby. Ves el costo total antes de confirmar.</p>
          </div>
          <i>→</i>
          <div>
            <span>2</span>
            <b>Viaja en USDC</b>
            <p>
              Cruza la frontera como dólares digitales en Avalanche: segundos y centavos de costo de red.
            </p>
          </div>
          <i>→</i>
          <div>
            <span>3</span>
            <b>Se paga al instante</b>
            <p>Una empresa de remesas aliada paga en moneda local con liquidez que ya tiene en el país.</p>
          </div>
          <i>→</i>
          <div>
            <span>4</span>
            <b>Queda registrado</b>
            <p>Tu envío tiene su transacción on-chain y un comprobante que puedes compartir.</p>
          </div>
        </div>
      </div>
    </section>
    {/* FAQ */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap" style={{maxWidth: "920px"}}>
        <div className="sec-head reveal" style={{textAlign: "center"}}>
          <span className="eyebrow">Preguntas frecuentes</span>
          <h2>Lo que todos preguntan antes de enviar.</h2>
        </div>
        <details>
          <summary>¿La comisión cambia según el tipo de cambio?</summary>
          <p>
            No. La comisión es un porcentaje fijo según el destino, con un mínimo por envío. La cotización es la del mercado en el momento de confirmar, sin recargo.
          </p>
        </details>
        <details>
          <summary>¿Cuánto tarda en llegar?</summary>
          <p>
            A Colombia, EE. UU. y Brasil (por PIX), en minutos. A Asia y otros destinos, entre 1 y 48 horas según el banco o la billetera de destino.
          </p>
        </details>
        <details>
          <summary>¿Cómo puedo pagar el envío?</summary>
          <p>
            Con transferencia bancaria o con tu saldo de inkuby, al precio publicado. Si pagas con tarjeta, se suma el fee de depósito de 1,5 %.
          </p>
        </details>
        <details>
          <summary>¿Por qué hay un mínimo por envío?</summary>
          <p>
            Mover dinero tiene costos fijos aunque el envío sea pequeño. El mínimo nos permite mantener comisiones bajas en todos los montos.
          </p>
        </details>
        <details>
          <summary>¿Está regulado?</summary>
          <p>
            inkuby tiene en trámite su registro como Money Services Business (MSB). Mientras se aprueba, las remesas se prestan a través de socios regulados en cada país.
          </p>
        </details>
      </div>
    </section>
    {/* CTA */}
    <section id="final" className="cta-end">
      <div className="wrap">
        <div className="card cta-card reveal">
          <span className="eyebrow">Para quienes cuidan cada dólar</span>
          <h2>
            Tu familia recibe más.
            <br />
            <em>Tú ves cada centavo.</em>
          </h2>
          <p className="lead">
            Déjanos tu contacto y te avisamos cuando las remesas estén disponibles en tu país, por el canal que elijas.
          </p>
          <div className="cta-row">
            <a href="/registro?goal=tarjeta" className="btn btn-lime btn-lg">Quiero enviar con inkuby →</a>
            <a href="#rm-sim" className="btn btn-ghost btn-lg">Calcular otro envío</a>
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
