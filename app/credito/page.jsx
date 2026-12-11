// Generado desde se-pay-landing/credito.html por tools/html2jsx.py
export const metadata = {
  title: "Crédito y lending — inkuby",
  description: "Presta en dos pools: tarjeta inkuby (15 % anual) y empresas de remesas (1,3 % mensual).",
};

export default function Credito() {
  return (
    <main className="sub">
    {/* CREDIT HERO */}
    <section className="cr-hero">
      <div className="wrap cr-hero-grid">
        <div>
          <span className="pill">
            <span className="dot"></span>
            {" Crédito y lending · 2 pools"}
          </span>
          <h1 className="page-title" style={{textAlign: "left", margin: "20px 0 18px"}}>
            Presta a quien mueve
            <br />
            dinero real.
            <br />
            <em>Cobra cada día.</em>
          </h1>
          <p className="lead">
            Tu dinero financia solo dos cosas: las líneas de crédito de la tarjeta inkuby y la liquidez de empresas de remesas. Los intereses se reparten cada día y cada préstamo queda registrado en Avalanche.
          </p>
          <div className="cr-hero-ctas">
            <a href="#prestar" className="btn btn-lime btn-lg">Prestar y ganar →</a>
            <a href="#pedir" className="btn btn-ghost btn-lg">Mi línea de crédito</a>
          </div>
          <div className="cr-hero-stats">
            <div>
              <b>15 %</b>
              <small>anual · pool tarjeta</small>
            </div>
            <div>
              <b>1,3 %</b>
              <small>mensual · pool remesas</small>
            </div>
            <div>
              <b>2</b>
              <small>capas de protección antes que tú</small>
            </div>
          </div>
        </div>
        <div className="cr-hero-media">
          <div className="cr-hero-img" style={{backgroundImage: "url(assets/img/credito-hero.webp)"}} role="img" aria-label="Pago con la tarjeta inkuby"></div>
          <div className="cr-chip c1">
            <span>▭</span>
            <div>
              <b>Pool tarjeta</b>
              <small>15 % anual para quien presta</small>
            </div>
          </div>
          <div className="cr-chip c2">
            <span>⇄</span>
            <div>
              <b>Pool remesas</b>
              <small>1,3 % mensual para quien presta</small>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* POOLS */}
    <section id="prestar" style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Prestar · lending</span>
          <h2>
            Dos pools.
            <br />
            Tú eliges a quién le prestas.
          </h2>
          <p className="lead">
            Cada pool presta a un solo tipo de cliente, con sus propias reglas. Cobras intereses cada día y retiras lo que no esté prestado en ese momento.
          </p>
        </div>
        <div className="cr-pools">
          <article className="card cr-pool reveal">
            <div className="cr-pool-img" style={{backgroundImage: "linear-gradient(180deg,rgba(10,11,12,0) 40%,rgba(10,11,12,.85)),url(assets/img/credito-tarjeta.webp)"}}>
              <span className="pill">
                <span className="dot"></span>
                {" Abierto"}
              </span>
              <h3>Pool tarjeta inkuby</h3>
            </div>
            <div className="cr-pool-body">
              <p>
                Financia las compras y avances de los titulares de la tarjeta, evaluados en buró de crédito y con garantía.
              </p>
              <div className="cr-rate">
                <b>15 %</b>
                <span>anual para ti</span>
              </div>
              <div className="kv">
                <div>
                  <small>Paga el titular</small>
                  <b>1,8 % mes</b>
                </div>
                <div>
                  <small>Plazo típico</small>
                  <b>1–6 m</b>
                </div>
                <div>
                  <small>Uso del pool</small>
                  <b>82 %</b>
                </div>
              </div>
              <div className="bar">
                <i style={{width: "82%"}}></i>
              </div>
              <button type="button" className="btn btn-ghost cr-pick" data-p="tarjeta">Calcular con este pool ↓</button>
            </div>
          </article>
          <article className="card cr-pool reveal">
            <div className="cr-pool-img" style={{backgroundImage: "linear-gradient(180deg,rgba(10,11,12,0) 40%,rgba(10,11,12,.85)),url(assets/img/credito-remesas.webp)"}}>
              <span className="pill">
                <span className="dot"></span>
                {" Abierto"}
              </span>
              <h3>Pool empresas de remesas</h3>
            </div>
            <div className="cr-pool-body">
              <p>
                Liquidez para que empresas de remesas con licencia paguen al instante en cada país mientras reciben el dinero del envío.
              </p>
              <div className="cr-rate">
                <b>1,3 %</b>
                <span>mensual para ti · ≈15,6 % anual</span>
              </div>
              <div className="kv">
                <div>
                  <small>Paga la empresa</small>
                  <b>2,7 % mes</b>
                </div>
                <div>
                  <small>Plazo típico</small>
                  <b>7–90 d</b>
                </div>
                <div>
                  <small>Uso del pool</small>
                  <b>76 %</b>
                </div>
              </div>
              <div className="bar">
                <i style={{width: "76%"}}></i>
              </div>
              <button type="button" className="btn btn-ghost cr-pick" data-p="remesas">Calcular con este pool ↓</button>
            </div>
          </article>
        </div>
        <div className="card calc reveal" id="lend-sim" style={{marginTop: "22px"}}>
          <div className="in">
            <div>
              <span className="eyebrow">Simulador para prestamistas</span>
              <h3 style={{fontSize: "22px", fontWeight: "600", marginTop: "8px", letterSpacing: "-.02em"}}>¿Cuánto genera tu dinero?</h3>
            </div>
            <div className="field">
              <label>Pool</label>
              <div className="seg" id="ld-pool" style={{width: "100%"}}>
                <button data-p="tarjeta" className="on">Tarjeta · 15 % anual</button>
                <button data-p="remesas">Remesas · 1,3 % mes</button>
              </div>
            </div>
            <div className="field">
              <label>
                {"Monto que prestas "}
                <b id="ld-amt-v"></b>
              </label>
              <input type="range" id="ld-amt" min="100" max="100000" step="100" value="5000" />
            </div>
            <div className="field">
              <label>
                {"Plazo "}
                <b id="ld-m-v"></b>
              </label>
              <input type="range" id="ld-m" min="1" max="36" step="1" value="12" />
            </div>
          </div>
          <div className="out">
            <div id="ld-rows"></div>
            <div className="total">
              <small>Intereses para ti</small>
              <b id="ld-tot">US$0</b>
              <small id="ld-sub"></small>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* PROTECCIÓN */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="card cr-protect reveal">
          <div className="cr-protect-img" style={{backgroundImage: "url(assets/img/credito-proteccion.webp)"}} role="img" aria-label="Bóveda"></div>
          <div className="cr-protect-body">
            <span className="eyebrow">Cómo se protege tu dinero</span>
            <h2 style={{fontSize: "clamp(28px,3.6vw,40px)"}}>Dos capas absorben las pérdidas antes que tú.</h2>
            <div className="layers" style={{marginTop: "18px"}}>
              <div>
                <span>1</span>
                <b>Fondo de protección</b>
                <small>10 % de cada interés cobrado se guarda para cubrir impagos.</small>
              </div>
              <div>
                <span>2</span>
                <b>Capital de inkuby</b>
                <small>
                  inkuby respalda ambos pools con su propio capital, que asume las pérdidas antes que los prestamistas.
                </small>
              </div>
              <div className="you">
                <span>3</span>
                <b>Tu capital</b>
                <small>Solo se vería afectado si las pérdidas superan las dos capas anteriores.</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* REPARTO */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Cómo se reparte el interés</span>
          <h2>
            Lo que paga cada cliente,
            <br />
            y lo que recibes tú.
          </h2>
        </div>
        <div className="cr-split">
          <div className="card fall reveal">
            <div className="cr-split-h">
              <span>▭</span>
              <b>Pool tarjeta</b>
            </div>
            <div className="row">
              <span className="k">%</span>
              <div>
                <b>El titular paga</b>
                <small>1,8 % mensual sobre lo usado</small>
              </div>
              <span className="v">21,6 % anual</span>
            </div>
            <div className="row hl">
              <span className="k">1</span>
              <div>
                <b>Prestamistas</b>
                <small>Tu retorno en el pool</small>
              </div>
              <span className="v" style={{color: "var(--lime)"}}>15 %</span>
            </div>
            <div className="row">
              <span className="k">2</span>
              <div>
                <b>Fondo de protección</b>
                <small>10 % del interés cobrado</small>
              </div>
              <span className="v">2,16 %</span>
            </div>
            <div className="row">
              <span className="k">3</span>
              <div>
                <b>inkuby</b>
                <small>Evaluación, cobranza y operación</small>
              </div>
              <span className="v">4,44 %</span>
            </div>
          </div>
          <div className="card fall reveal">
            <div className="cr-split-h">
              <span>⇄</span>
              <b>Pool remesas</b>
            </div>
            <div className="row">
              <span className="k">%</span>
              <div>
                <b>La empresa de remesas paga</b>
                <small>Mensual sobre el saldo prestado</small>
              </div>
              <span className="v">2,7 % mes</span>
            </div>
            <div className="row hl">
              <span className="k">1</span>
              <div>
                <b>Prestamistas</b>
                <small>≈ 15,6 % al año</small>
              </div>
              <span className="v" style={{color: "var(--lime)"}}>1,3 % mes</span>
            </div>
            <div className="row">
              <span className="k">2</span>
              <div>
                <b>inkuby</b>
                <small>Originación, evaluación, cobranza y respaldo</small>
              </div>
              <span className="v">1,4 % mes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* BORROW */}
    <section id="pedir" style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Tu línea de crédito</span>
          <h2>
            Crédito en tu tarjeta,
            <br />
            con reglas claras.
          </h2>
        </div>
        <div className="paths" style={{gridTemplateColumns: "repeat(3,1fr)"}}>
          <div className="card path reveal">
            <span className="ic">▭</span>
            <h3>Solo con la tarjeta</h3>
            <p>
              El crédito se usa exclusivamente con tu tarjeta inkuby, física o virtual, en cualquier comercio.
            </p>
            <span className="go">1,8 % mensual sobre lo usado</span>
          </div>
          <div className="card path reveal">
            <span className="ic">◎</span>
            <h3>Evaluación en buró</h3>
            <p>
              Tu límite depende de tu historial en buró de crédito, tus ingresos y tu actividad en inkuby.
            </p>
            <span className="go">El límite crece si pagas a tiempo</span>
          </div>
          <div className="card path reveal">
            <span className="ic">◆</span>
            <h3>Con garantía</h3>
            <p>
              Cada línea está respaldada por una garantía del titular, lo que permite ofrecer mejores límites.
            </p>
            <span className="go">Sin garantía, no hay línea</span>
          </div>
        </div>
        <div className="card calc reveal" id="borrow-sim" style={{marginTop: "22px"}}>
          <div className="in">
            <div>
              <span className="eyebrow">Simulador de crédito</span>
              <h3 style={{fontSize: "22px", fontWeight: "600", marginTop: "8px", letterSpacing: "-.02em"}}>¿Cuánto cuesta usar tu línea?</h3>
            </div>
            <div className="field">
              <label>
                {"Monto que usas "}
                <b id="bw-amt-v"></b>
              </label>
              <input type="range" id="bw-amt" min="100" max="20000" step="100" value="2000" />
            </div>
            <div className="field">
              <label>
                {"Meses para pagarlo "}
                <b id="bw-m-v"></b>
              </label>
              <input type="range" id="bw-m" min="1" max="12" step="1" value="6" />
            </div>
          </div>
          <div className="out">
            <div id="bw-rows"></div>
            <div className="total">
              <small>Intereses totales</small>
              <b id="bw-tot">US$0</b>
              <small id="bw-sub"></small>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* RISK */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Control de riesgo del crédito</span>
          <h2>Reglas para prestar bien.</h2>
        </div>
        <div className="riskgrid2">
          <div className="card reveal">
            <span className="rn">Buró</span>
            <b>Evaluación previa</b>
            <p>Ningún titular recibe crédito sin revisión de buró, ingresos y actividad.</p>
          </div>
          <div className="card reveal">
            <span className="rn">Garantía</span>
            <b>Toda línea respaldada</b>
            <p>Cada línea de crédito de la tarjeta tiene una garantía del titular.</p>
          </div>
          <div className="card reveal">
            <span className="rn">Licencia</span>
            <b>Remesas autorizadas</b>
            <p>
              Solo prestamos a empresas de remesas con licencia, estados financieros revisados y garantía de sus cuentas por cobrar.
            </p>
          </div>
          <div className="card reveal">
            <span className="rn">90 d</span>
            <b>Plazos cortos</b>
            <p>Los préstamos a remesas duran de 7 a 90 días y se pagan con los flujos de los envíos.</p>
          </div>
          <div className="card reveal">
            <span className="rn">10 %</span>
            <b>Fondo de protección</b>
            <p>Cubre impagos antes de que afecten a quienes prestan.</p>
          </div>
          <div className="card reveal">
            <span className="rn">1.ª</span>
            <b>Pérdida de inkuby</b>
            <p>El capital de inkuby absorbe pérdidas antes que los prestamistas.</p>
          </div>
          <div className="card reveal">
            <span className="rn">0,5 % · 15 %</span>
            <b>Diversificación</b>
            <p>Máximo 0,5 % del pool de la tarjeta por titular y 15 % del pool de remesas por empresa.</p>
          </div>
          <div className="card reveal">
            <span className="rn">On-chain</span>
            <b>Todo visible</b>
            <p>Créditos, pagos, intereses y uso del fondo de protección se registran en Avalanche.</p>
          </div>
        </div>
        <p className="note">
          El 15 % anual y el 1,3 % mensual son los retornos que inkuby busca pagar y respalda con el fondo de protección y su propio capital. No es un depósito bancario ni está asegurado por ningún gobierno: si las pérdidas superan esas dos capas, podrías recibir menos de lo prestado. El crédito se ofrece a través de socios regulados en cada país, sujeto a la regulación local.
        </p>
      </div>
    </section>
    {/* CTA */}
    <section id="final" className="cta-end">
      <div className="wrap">
        <div className="card cta-card reveal">
          <span className="eyebrow">Tu dinero, trabajando</span>
          <h2>
            Presta a quien mueve dinero real,
            <br />
            <em>con dos capas antes que tú.</em>
          </h2>
          <p className="lead">
            Para quienes quieren un retorno claro y saber exactamente a quién le prestan: titulares de la tarjeta o empresas de remesas. Te avisamos cuando haya cupo.
          </p>
          <div className="cta-row">
            <a href="registro.html?goal=credito" className="btn btn-lime btn-lg">Quiero prestar y ganar intereses →</a>
            <a href="/credito#pedir" className="btn btn-ghost btn-lg">Quiero mi línea de crédito</a>
          </div>
          <ul className="cta-trust">
            <li>2 minutos</li>
            <li>Sin compromiso de aportar</li>
            <li>Tú eliges canal y frecuencia</li>
          </ul>
        </div>
      </div>
    </section>
    </main>
  );
}
