// Generado desde se-pay-landing/trading.html por tools/html2jsx.py
export const metadata = {
  title: "inkuby Quant — inkuby",
  description: "Trading algorítmico cripto opcional desde una wallet multisig a tu nombre, con terminal transparente de ganancias y pérdidas.",
};

export default function Trading() {
  return (
    <main className="sub">
    {/* TRADING */}
    <section id="trading" className="vox-hero">
      <div className="wrap" style={{textAlign: "center"}}>
        <span className="pill">
          <span className="dot"></span>
          {" inkuby Quant · fondo de trading algorítmico cripto"}
        </span>
        <h1 className="page-title">
          Si el bot no rinde,
          <br />
          <em>inkuby no cobra.</em>
        </h1>
        <p className="lead" style={{margin: "0 auto"}}>
          inkuby Quant opera criptoactivos 24/7 desde una wallet multisig a tu nombre, con un freno automático de pérdidas. El contrato fija el orden del reparto: el resultado hasta un objetivo de 30 % anual es tuyo, e inkuby solo cobra sobre lo que pase de ahí. El objetivo no es una promesa: en un año malo puedes perder capital.
        </p>
        <div style={{display: "flex", gap: "12px", justifyContent: "center", marginTop: "34px", flexWrap: "wrap"}}>
          <a href="/registro?goal=quant" className="btn btn-lime">Activar inkuby Quant →</a>
          <a href="#reparto" className="btn btn-ghost">Ver cómo se reparte</a>
        </div>
        <p className="fine" style={{marginTop: "22px", color: "var(--amber)"}}>
          Operación cripto de alto riesgo. El 30 % es un objetivo, no un retorno garantizado: puedes perder parte o todo tu capital.
        </p>
      </div>
    </section>
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="pillars reveal">
          <div>
            <b>
              30
              <i>%</i>
            </b>
            <span>objetivo anual para ti, antes de que inkuby cobre un dólar</span>
          </div>
          <div>
            <b id="aum">US$1.000.000</b>
            <span>en operación, verificable en las Safes de los participantes</span>
          </div>
          <div>
            <b>
              0
              <i>%</i>
            </b>
            <span>cuota de administración. Solo ganamos si tú ganas</span>
          </div>
          <div>
            <b>
              −15
              <i>%</i>
            </b>
            <span>caída máxima: el EA se detiene solo</span>
          </div>
        </div>
      </div>
    </section>
    {/* REPARTO */}
    <section id="reparto" style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Cómo se reparte la ganancia</span>
          <h2>
            Tres escalones.
            <br />
            Tú siempre en el primero.
          </h2>
          <p className="lead">
            El contrato reparte el resultado anual del EA en este orden. Si el año termina por debajo de 30 %, todo es para ti y inkuby no cobra nada.
          </p>
        </div>
        <div className="tiers">
          <div className="card tier t1 reveal">
            <span className="tn">1</span>
            <small>Del 0 % al 30 %</small>
            <b>100 % para ti</b>
            <p>Todo el rendimiento hasta tu objetivo anual de 30 % va a tu Safe.</p>
          </div>
          <div className="card tier t2 reveal">
            <span className="tn">2</span>
            <small>Del 30 % al 39 %</small>
            <b>Fee del fondo: 30 % sobre tu 30 %</b>
            <p>Solo cuando ya recibiste tu 30 %, inkuby cobra 9 puntos: el 30 % de tu 30 %.</p>
          </div>
          <div className="card tier t3 reveal">
            <span className="tn">3</span>
            <small>Más de 39 % · el excedente</small>
            <b>50 % inkuby · 50 % bonus comunidad</b>
            <p>
              Lo que el EA gane por encima de 39 % se divide en dos: la mitad para inkuby (de ella sale la reserva de riesgo) y la otra mitad como bonus para la comunidad Vox Populi de quien aportó.
            </p>
          </div>
        </div>
        {/* EXCEDENTE DIAGRAM */}
        <div className="card xs-card reveal" style={{marginTop: "22px"}}>
          <div className="xs-copy">
            <span className="eyebrow">El excedente, explicado</span>
            <h3>¿Qué pasa con lo que el bot gana por encima de 39 %?</h3>
            <p>
              {"Cuando el año supera el 39 %, ya se pagó "}
              <b>tu 30 %</b>
              {" y el "}
              <b>fee del fondo</b>
              {". Todo lo que quede por encima es el "}
              <b>excedente</b>
              , y se divide en dos partes iguales:
            </p>
            <div className="xs-halves">
              <div>
                <span className="xs-sw co"></span>
                <b>50 % para inkuby</b>
                <small>Por la ejecución. De aquí sale la reserva de riesgo (10 % del excedente).</small>
              </div>
              <div>
                <span className="xs-sw rd"></span>
                <b>50 % bonus para la comunidad Vox Populi</b>
                <small>Para quienes te recomendaron, hasta 5 niveles: 20, 12, 8, 6 y 4 %.</small>
              </div>
            </div>
            <div className="xs-cases">
              <small>Con US$10.000 aportados:</small>
              <div className="xs-case">
                <span>Rinde 25 %</span>
                <b>Excedente US$0</b>
                <em>Todo para ti: US$2.500</em>
              </div>
              <div className="xs-case">
                <span>Rinde 45 %</span>
                <b>Excedente US$600</b>
                <em>US$300 inkuby · US$300 comunidad</em>
              </div>
              <div className="xs-case">
                <span>Rinde 60 %</span>
                <b>Excedente US$2.100</b>
                <em>US$1.050 inkuby · US$1.050 comunidad</em>
              </div>
            </div>
          </div>
          <div className="xs" aria-label="Diagrama del reparto de un año con 45 % de rendimiento">
            <div className="xs-axis">
              <span style={{flex: "5"}} className="top">50 %</span>
              <span style={{flex: "6"}}>45 %</span>
              <span style={{flex: "9"}}>39 %</span>
              <span style={{flex: "30"}}>30 %</span>
              <span className="zero">0 %</span>
            </div>
            <div className="xs-bar">
              <div className="xs-seg xs-empty" style={{flex: "5"}}></div>
              <div className="xs-seg xs-split" style={{flex: "6"}}>
                <i className="co"></i>
                <i className="rd"></i>
              </div>
              <div className="xs-seg xs-fee" style={{flex: "9"}}></div>
              <div className="xs-seg xs-inv" style={{flex: "30"}}></div>
            </div>
            <div className="xs-lab">
              <div style={{flex: "5"}} className="xs-note">
                <small>Ejemplo: el bot rinde 45 % en el año</small>
              </div>
              <div style={{flex: "6"}}>
                <b>
                  {"3 · Excedente "}
                  <span className="mono">US$600</span>
                </b>
                <small>
                  <span className="xs-sw co"></span>
                  {"US$300 inkuby · "}
                  <span className="xs-sw rd"></span>
                  US$300 Vox Populi
                </small>
              </div>
              <div style={{flex: "9"}}>
                <b>
                  {"2 · Fee del fondo "}
                  <span className="mono">US$900</span>
                </b>
                <small>30 % sobre tu 30 % = 9 puntos</small>
              </div>
              <div style={{flex: "30"}}>
                <b>
                  {"1 · Tu 30 % "}
                  <span className="mono up">US$3.000</span>
                </b>
                <small>
                  Se paga primero. Si el año queda por debajo de 30 %, todo lo que se gane es tuyo y nadie más cobra.
                </small>
              </div>
            </div>
          </div>
        </div>
        <div className="card calc reveal" id="quant-sim" style={{marginTop: "22px"}}>
          <div className="in">
            <div>
              <span className="eyebrow">Simulador de reparto</span>
              <h3 style={{fontSize: "22px", fontWeight: "600", marginTop: "8px", letterSpacing: "-.02em"}}>¿Qué pasa según cómo le vaya al EA?</h3>
            </div>
            <div className="field">
              <label>
                {"Capital que activas "}
                <b id="qs-cap-v">US$10.000</b>
              </label>
              <input type="range" id="qs-cap" min="1000" max="100000" step="1000" value="10000" />
            </div>
            <div className="field">
              <label>
                {"Rendimiento bruto del EA en el año "}
                <b id="qs-ret-v">45 %</b>
              </label>
              <input type="range" id="qs-ret" min="-15" max="70" step="1" value="45" />
            </div>
            <div className="split-bar" id="qs-bar"></div>
            <div className="xs-legend">
              <span>
                <i className="xs-sw inv"></i>
                Tu parte
              </span>
              <span>
                <i className="xs-sw fee"></i>
                Fee del fondo
              </span>
              <span>
                <i className="xs-sw co"></i>
                inkuby
              </span>
              <span>
                <i className="xs-sw rd"></i>
                Bonus Vox Populi
              </span>
            </div>
            <p style={{fontSize: "12px", color: "var(--mute)"}}>
              Mueve el rendimiento por debajo de 30 % o a negativo: inkuby no cobra y la caída máxima está limitada por el freno automático de −15 %.
            </p>
          </div>
          <div className="out">
            <div id="qs-rows"></div>
            <div className="total">
              <small id="qs-tl">Recibes al final del año</small>
              <b id="qs-tot">US$0</b>
              <small id="qs-sub"></small>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* TERMINAL */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Terminal transparente</span>
          <h2>
            Lo que gana. Lo que pierde.
            <br />
            Todo, en tiempo real.
          </h2>
        </div>
        <div className="card term reveal">
          <div className="term-bar">
            <div className="l">
              <span className="lights">
                <i></i>
                <i></i>
                <i></i>
              </span>
              {" inkuby Quant · Terminal "}
              <span className="pill" style={{fontWeight: "400"}}>
                <span className="dot"></span>
                {" Datos del terminal"}
              </span>
            </div>
            <div className="seg" id="tview">
              <button data-v="net" className="on">Neto para el participante</button>
              <button data-v="gross">Bruto del EA</button>
            </div>
          </div>
          <div className="kpis">
            <div>
              <small id="k1l">Resultado neto 12 meses</small>
              <b id="k1" className="up"></b>
            </div>
            <div>
              <small>Ganancias brutas</small>
              <b id="k2" className="up"></b>
            </div>
            <div>
              <small>Pérdidas brutas</small>
              <b id="k3" className="down"></b>
            </div>
            <div>
              <small>Máxima caída (drawdown)</small>
              <b id="k4" className="down"></b>
            </div>
          </div>
          <div className="term-body">
            <div>
              <div className="t-h">
                <span>Curva de capital</span>
                <span id="eqv" className="mono"></span>
              </div>
              <svg id="eq" viewBox="0 0 600 200" preserveAspectRatio="none" style={{width: "100%", height: "200px"}}></svg>
              <div className="months" id="months"></div>
            </div>
            <div>
              <div className="t-h">
                <span>Del resultado bruto a tu bolsillo</span>
              </div>
              <div className="flow" id="flow"></div>
              <div className="t-h" style={{marginTop: "22px"}}>
                <span>Posiciones abiertas</span>
                <span className="mono" id="clock"></span>
              </div>
              <div id="positions"></div>
            </div>
          </div>
          <div className="riskpanel">
            <div className="t-h" style={{padding: "0 18px"}}>
              <span>Control de riesgo en vivo</span>
              <span className="mono up">● Todos los límites OK</span>
            </div>
            <div className="gauges" id="gauges"></div>
          </div>
        </div>
      </div>
    </section>
    {/* RISK CONTROL */}
    <section id="riesgo" style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Control del riesgo</span>
          <h2>
            Reglas que el algoritmo
            <br />
            no puede romper.
          </h2>
          <p className="lead">
            Un buen trader no es el que más gana, es el que sobrevive a los malos meses. Estos límites están en el código del EA y en los permisos de tu Safe: no dependen de la voluntad de nadie.
          </p>
        </div>
        <div className="riskgrid2">
          <div className="card reveal">
            <span className="rn">1 %</span>
            <b>Riesgo por operación</b>
            <p>
              Ninguna operación puede arriesgar más del 1 % del capital. Cada orden sale con stop-loss obligatorio.
            </p>
          </div>
          <div className="card reveal">
            <span className="rn">3 %</span>
            <b>Pérdida máxima diaria</b>
            <p>Si el día acumula −3 %, el EA deja de abrir operaciones hasta el día siguiente.</p>
          </div>
          <div className="card reveal">
            <span className="rn">−15 %</span>
            <b>Freno de emergencia</b>
            <p>
              Si la caída desde el máximo llega a −15 %, el EA cierra posiciones, se detiene y se revisa la estrategia.
            </p>
          </div>
          <div className="card reveal">
            <span className="rn">3x</span>
            <b>Apalancamiento máximo</b>
            <p>Nunca más de 3 veces el capital en exposición total, sin excepciones.</p>
          </div>
          <div className="card reveal">
            <span className="rn">25 %</span>
            <b>Exposición por activo</b>
            <p>
              Ningún activo puede concentrar más del 25 % del riesgo. Solo cripto de alta liquidez: BTC, ETH, SOL y similares.
            </p>
          </div>
          <div className="card reveal">
            <span className="rn">10 %</span>
            <b>Reserva de riesgo</b>
            <p>
              El 10 % del excedente, tomado de la mitad de inkuby, va a una reserva que amortigua meses negativos de los participantes.
            </p>
          </div>
          <div className="card reveal">
            <span className="rn">2 de 3</span>
            <b>Tu dinero en tu Safe</b>
            <p>
              Multisig a tu nombre: el EA solo puede operar en exchanges y tokens aprobados. Nunca retirar.
            </p>
          </div>
          <div className="card reveal">
            <span className="rn">24/7</span>
            <b>Monitoreo y pruebas</b>
            <p>
              Alertas en tiempo real, pruebas de estrés con escenarios históricos (2018, 2020, 2022) y auditoría del historial.
            </p>
          </div>
        </div>
      </div>
    </section>
    {/* TRADER */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="card trader reveal" style={{marginTop: "0"}}>
          <div className="ph">
            <span>Foto del trader</span>
          </div>
          <div>
            <span className="eyebrow">Estrategia diseñada por</span>
            <h3 style={{fontSize: "22px", fontWeight: "600", letterSpacing: "-.02em", margin: "6px 0 4px"}}>Julián Velásquez</h3>
            <p style={{fontSize: "14px", color: "var(--mute)", maxWidth: "620px"}}>
              Trader de criptoactivos y creador de la estrategia de inkuby Quant. Su historial real está auditado por un tercero y publicado para que lo revises antes de decidir.
            </p>
          </div>
          <div style={{display: "grid", gap: "8px"}}>
            <a href="#" className="btn btn-ghost" style={{height: "42px", fontSize: "13px"}}>Ver historial verificado ↗</a>
            <a href="#" className="btn btn-ghost" style={{height: "42px", fontSize: "13px"}}>Perfil público del trader ↗</a>
          </div>
        </div>
        <div className="steps" style={{marginTop: "22px"}}>
          <div className="card step reveal">
            <span className="n">01</span>
            <h3>Activas inkuby Quant</h3>
            <p>Es opcional. Eliges cuánto de tu saldo disponible quieres operar, desde US$1.000.</p>
          </div>
          <div className="card step reveal">
            <span className="n">02</span>
            <h3>Se crea tu Safe</h3>
            <p>
              {"Wallet multisig a tu nombre. Para mover el dinero hacen falta 2 de 3 firmas: tú, inkuby y un custodio. "}
              <a href="/safe" className="go" style={{fontSize: "13px"}}>Cómo funciona →</a>
            </p>
          </div>
          <div className="card step reveal">
            <span className="n">03</span>
            <h3>El EA opera, no retira</h3>
            <p>Todo resultado vuelve a tu Safe. No puede enviar dinero a otra dirección.</p>
          </div>
          <div className="card step reveal">
            <span className="n">04</span>
            <h3>Reparto anual</h3>
            <p>Al cierre de cada año el contrato reparte: tu 30 % primero, luego el fee del fondo.</p>
          </div>
        </div>
        <p className="note">
          El trading de criptoactivos es de alto riesgo y puedes perder todo tu capital. El 30 % anual es un objetivo, no un retorno garantizado. Las cifras del terminal son ilustrativas hasta conectar el historial auditado. Los resultados pasados no garantizan resultados futuros.
        </p>
      </div>
    </section>
    {/* CTA */}
    <section id="final" className="cta-end">
      <div className="wrap">
        <div className="card cta-card reveal">
          <span className="eyebrow">Para quienes miden el riesgo</span>
          <h2>
            Tú cobras primero.
            <br />
            <em>Nosotros, solo sobre lo que pase de tu objetivo.</em>
          </h2>
          <p className="lead">
            Si prefieres un socio que gane contigo y no a costa tuya, empieza por conocer tu Safe y los límites del bot. Te escribimos cuando haya cupo.
          </p>
          <div className="cta-row">
            <a href="/registro?goal=quant" className="btn btn-lime btn-lg">Quiero activar inkuby Quant →</a>
            <a href="/safe" className="btn btn-ghost btn-lg">Cómo se protege mi dinero</a>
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
