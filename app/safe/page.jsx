// Generado desde se-pay-landing/safe.html por tools/html2jsx.py
export const metadata = {
  title: "Multisig Safe — inkuby",
  description: "Cómo funcionan las wallets multisig Safe de inkuby en Avalanche: 2 de 3 firmas, permisos limitados para el bot y qué pasa si algo sale mal.",
};

export default function Safe() {
  return (
    <main className="sub">
    {/* SAFE HERO */}
    <section className="vox-hero">
      <div className="wrap" style={{textAlign: "center"}}>
        <span className="pill">
          <span className="dot"></span>
          {" Multisig Safe · Avalanche"}
        </span>
        <h1 className="page-title">
          Una caja fuerte con tres llaves.
          <br />
          <em>Se abre con dos.</em>
        </h1>
        <p className="lead" style={{margin: "0 auto"}}>
          El dinero de inkuby Quant, de cada proyecto y de inkuby vive en wallets multisig Safe: cuentas que necesitan varias firmas para mover un dólar. Ninguna persona, ni siquiera inkuby, puede hacerlo sola.
        </p>
        <div style={{display: "flex", gap: "12px", justifyContent: "center", marginTop: "34px", flexWrap: "wrap"}}>
          <a href="#como-funciona" className="btn btn-lime">Cómo funciona →</a>
          <a href="#escenarios" className="btn btn-ghost">¿Y si algo sale mal?</a>
        </div>
      </div>
    </section>
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="pillars reveal">
          <div>
            <b>2 de 3</b>
            <span>firmas para mover el dinero de tu Safe de inkuby Quant</span>
          </div>
          <div>
            <b>0</b>
            <span>retiros posibles por parte del bot: solo puede operar</span>
          </div>
          <div>
            <b>
              48
              <i>{" h"}</i>
            </b>
            <span>de espera en retiros sin tu firma, que puedes cancelar</span>
          </div>
          <div>
            <b>
              100
              <i>%</i>
            </b>
            <span>de las firmas y movimientos, visibles en la blockchain</span>
          </div>
        </div>
      </div>
    </section>
    {/* WHAT */}
    <section id="como-funciona" style={{paddingTop: "0"}}>
      <div className="wrap split" style={{alignItems: "center"}}>
        <div className="reveal">
          <span className="eyebrow">Qué es una multisig</span>
          <h2>
            Varias llaves.
            <br />
            Una sola regla.
          </h2>
          <p className="lead">
            Una wallet normal tiene una llave: quien la tiene, mueve el dinero. Una multisig Safe es un smart contract con varios dueños y un número mínimo de firmas. Para mover fondos, alguien propone la transacción y los demás la firman. Si no se juntan las firmas, no pasa nada.
          </p>
          <ul className="checks">
            <li>
              Safe es el estándar de multisig más usado en redes compatibles con Ethereum, incluida Avalanche.
            </li>
            <li>Cada firma y cada transacción quedan registradas y se pueden revisar en el explorador.</li>
            <li>Los dueños y el mínimo de firmas solo se cambian con las mismas firmas.</li>
          </ul>
        </div>
        <div className="card safe-dia reveal" aria-label="Diagrama de una Safe 2 de 3">
          <div className="sd-owners">
            <div className="sd-o you">
              <span>🔑</span>
              <b>Tú</b>
              <small>Llave en tu teléfono</small>
            </div>
            <div className="sd-o sp">
              <span>🔑</span>
              <b>inkuby</b>
              <small>Llave de operación</small>
            </div>
            <div className="sd-o cu">
              <span>🔑</span>
              <b>Custodio</b>
              <small>Independiente y regulado</small>
            </div>
          </div>
          <div className="sd-lines">
            <i></i>
            <i></i>
            <i></i>
          </div>
          <div className="sd-safe">
            <small>Tu Safe</small>
            <b>2 de 3 firmas</b>
            <span>USDC y posiciones de inkuby Quant</span>
          </div>
          <div className="sd-mods">
            <div>
              <small>Módulo de roles</small>
              <b>El bot solo opera</b>
            </div>
            <div>
              <small>Guardia + espera</small>
              <b>Retiros a tu dirección</b>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* FLOW */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Cómo se mueve el dinero</span>
          <h2>Proponer, firmar, ejecutar.</h2>
        </div>
        <div className="steps">
          <div className="card step reveal">
            <span className="n">01 · Proponer</span>
            <h3>Alguien propone</h3>
            <p>Uno de los dueños crea la transacción: por ejemplo, retirar US$2.000 a tu cuenta.</p>
          </div>
          <div className="card step reveal">
            <span className="n">02 · Firmar</span>
            <h3>Se juntan las firmas</h3>
            <p>Los demás dueños la revisan y firman desde su wallet. Hacen falta 2 de las 3.</p>
          </div>
          <div className="card step reveal">
            <span className="n">03 · Ejecutar</span>
            <h3>El contrato la ejecuta</h3>
            <p>Con las firmas completas, la Safe hace la transacción. Sin ellas, es imposible.</p>
          </div>
          <div className="card step reveal">
            <span className="n">04 · Registrar</span>
            <h3>Queda a la vista</h3>
            <p>Quién propuso, quién firmó y a dónde fue el dinero: todo público en Avalanche.</p>
          </div>
        </div>
      </div>
    </section>
    {/* ROLES */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">El bot de inkuby Quant dentro de tu Safe</span>
          <h2>
            Permiso para operar.
            <br />
            Nunca para retirar.
          </h2>
          <p className="lead">
            El bot no es dueño de tu Safe. Tiene un permiso limitado a través de un módulo de roles, que revisa cada operación antes de dejarla pasar.
          </p>
        </div>
        <div className="split" style={{alignItems: "start"}}>
          <div className="card reveal" style={{overflow: "hidden"}}>
            <table>
              <thead>
                <tr>
                  <th>El bot puede</th>
                  <th>El bot no puede</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="up">Comprar y vender en exchanges aprobados</td>
                  <td className="down">Enviar dinero a otra dirección</td>
                </tr>
                <tr>
                  <td className="up">Operar solo tokens de la lista aprobada</td>
                  <td className="down">Aprobar gastos a contratos desconocidos</td>
                </tr>
                <tr>
                  <td className="up">Devolver cada resultado a tu Safe</td>
                  <td className="down">Cambiar los dueños o las firmas</td>
                </tr>
                <tr>
                  <td className="up">Respetar el tamaño máximo por operación</td>
                  <td className="down">Operar después del freno de −15 %</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="code card reveal">
            <div className="code-h">
              <span className="lights">
                <i></i>
                <i></i>
                <i></i>
              </span>
              <span className="mono">roles-quant.json · permisos del bot (ejemplo)</span>
            </div>
            <pre className="mono" dangerouslySetInnerHTML={{__html: "<code>{\n  <span class=\"s\">\"role\"</span>: <span class=\"s\">\"SE_QUANT_BOT\"</span>,\n  <span class=\"s\">\"allow\"</span>: [\n    {\n      <span class=\"s\">\"target\"</span>: <span class=\"s\">\"DEX_ROUTER_APROBADO\"</span>,\n      <span class=\"s\">\"function\"</span>: <span class=\"s\">\"swapExactTokensForTokens\"</span>,\n      <span class=\"s\">\"conditions\"</span>: {\n        <span class=\"s\">\"path\"</span>: <span class=\"s\">\"solo tokens de la lista aprobada\"</span>,\n        <span class=\"s\">\"to\"</span>: <span class=\"s\">\"== esta misma Safe\"</span>,\n        <span class=\"s\">\"amountIn\"</span>: <span class=\"s\">\"&lt;= límite por operación\"</span>\n      }\n    }\n  ],\n  <span class=\"s\">\"deny\"</span>: [<span class=\"s\">\"transfer\"</span>, <span class=\"s\">\"approve a terceros\"</span>, <span class=\"s\">\"cambiar dueños\"</span>]\n}</code>"}} />
          </div>
        </div>
      </div>
    </section>
    {/* SCENARIOS */}
    <section id="escenarios" style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Qué pasa si algo sale mal</span>
          <h2>Diseñado para el peor día.</h2>
        </div>
        <div className="scen">
          <div className="card reveal">
            <small>Escenario</small>
            <b>Pierdes tu teléfono o tu llave</b>
            <p>
              inkuby y el custodio pueden retirar tu dinero, pero solo a tu dirección registrada y con 48 horas de espera. Para reemplazar tu llave por una nueva hacen falta 7 días de aviso, que puedes cancelar si no fuiste tú.
            </p>
          </div>
          <div className="card reveal">
            <small>Escenario</small>
            <b>inkuby deja de operar</b>
            <p>Tú y el custodio suman 2 de 3 firmas: puedes sacar tu dinero sin depender de inkuby.</p>
          </div>
          <div className="card reveal">
            <small>Escenario</small>
            <b>Alguien en inkuby intenta retirar sin ti</b>
            <p>
              Una sola firma no alcanza. Y aunque consiguiera la del custodio, el retiro solo puede ir a tu dirección y tú ves el aviso durante 48 horas para cancelarlo.
            </p>
          </div>
          <div className="card reveal">
            <small>Escenario</small>
            <b>Hackean el bot</b>
            <p>
              El atacante solo tendría permiso para operar dentro de los límites, con tokens aprobados y devolviendo todo a tu Safe. No puede sacar el dinero.
            </p>
          </div>
          <div className="card reveal">
            <small>Escenario</small>
            <b>El custodio falla</b>
            <p>Tú y inkuby siguen siendo 2 de 3 y pueden reemplazarlo por otro custodio con sus firmas.</p>
          </div>
          <div className="card reveal">
            <small>Escenario</small>
            <b>Quieres verificarlo tú mismo</b>
            <p>
              Abre tu Safe en la app de Safe o en el explorador de Avalanche: verás dueños, firmas mínimas, módulos y cada transacción.
            </p>
          </div>
        </div>
      </div>
    </section>
    {/* CONTRACTS */}
    <section id="contratos" style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Las protecciones, en código</span>
          <h2>
            Dos contratos cuidan
            <br />
            tu Safe.
          </h2>
          <p className="lead">
            No es una promesa en un documento: son contratos públicos que se conectan a cada Safe y que ni inkuby puede saltarse.
          </p>
        </div>
        <div className="cx-cards">
          <div className="card cx reveal">
            <div className="cx-top">
              <span className="cx-ic out">⛨</span>
              <span className="cx-tag mono">SignerGuard.sol</span>
            </div>
            <h3>Guardia de firma</h3>
            <p className="cx-lead">Sin tu firma, la Safe no ejecuta nada.</p>
            <p>
              Revisa cada transacción antes de ejecutarla. Si no está tu firma, la bloquea: nadie puede mover fondos, cambiar dueños ni quitar el guardia sin ti.
            </p>
            <div className="cx-foot">
              <span className="cx-dot out"></span>
              Siempre activo
            </div>
          </div>
          <div className="card cx reveal">
            <div className="cx-top">
              <span className="cx-ic soft">◷</span>
              <span className="cx-tag mono">DelayedRecovery.sol</span>
            </div>
            <h3>Retiros con espera</h3>
            <p className="cx-lead">La única salida sin ti: a tu dirección y con 48 horas.</p>
            <p>
              inkuby y el custodio pueden proponer un retiro si no puedes firmar. El dinero solo va a tu dirección registrada, tras 48 horas en las que puedes cancelarlo.
            </p>
            <div className="cx-foot">
              <span className="cx-dot soft"></span>
              48 h para retiros · 7 días para cambiar tu llave
            </div>
          </div>
          <div className="card cx reveal">
            <div className="cx-top">
              <span className="cx-ic hard">✓</span>
              <span className="cx-tag">Pruebas</span>
            </div>
            <h3>12 pruebas contra la Safe oficial</h3>
            <p className="cx-lead">Cada escenario de esta página, probado.</p>
            <p>
              Retiros sin tu firma bloqueados, espera de 48 horas, cancelación, cambio de llave, cambio de dirección de retiro y pagos en AVAX o USDC.
            </p>
            <div className="cx-foot">
              <span className="cx-dot hard"></span>
              <a href="https://github.com/Alain-Colombia-Arbitrage-Mev/serpay/tree/main/contracts" target="_blank" rel="noopener" className="go" style={{fontSize: "12.5px"}}>Ver el código en GitHub ↗</a>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* WALLETS */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="card reveal" style={{overflow: "hidden"}}>
          <div style={{padding: "26px 26px 6px"}}>
            <span className="eyebrow">Dónde usamos Safe</span>
            <h3 style={{fontSize: "24px", fontWeight: "600", letterSpacing: "-.02em", marginTop: "8px"}}>Todas nuestras wallets importantes son multisig.</h3>
          </div>
          <div className="tscroll">
            <table className="wallets">
              <thead>
                <tr>
                  <th>Safe</th>
                  <th>Dueños</th>
                  <th>Firmas mínimas</th>
                  <th>Protección extra</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>Tu Safe de inkuby Quant</b>
                  </td>
                  <td>Tú · inkuby · custodio</td>
                  <td>2 de 3</td>
                  <td>Módulo de roles para el bot · retiros solo a tu dirección con 48 h de espera</td>
                </tr>
                <tr>
                  <td>
                    <b>Wallet administrativa de cada proyecto</b>
                  </td>
                  <td>inkuby · operador del proyecto · auditor</td>
                  <td>2 de 3</td>
                  <td>Desembolsos solo por hitos verificados</td>
                </tr>
                <tr>
                  <td>
                    <b>Tesorería inkuby</b>
                  </td>
                  <td>5 responsables de inkuby</td>
                  <td>3 de 5</td>
                  <td>Cambios anunciados con espera pública</td>
                </tr>
                <tr>
                  <td>
                    <b>Reserva de riesgo inkuby Quant</b>
                  </td>
                  <td>5 responsables de inkuby</td>
                  <td>3 de 5</td>
                  <td>Solo puede pagar a Safes de participantes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <p className="note">
          Las direcciones de cada Safe se publican al desplegarse. Los contratos de protección están publicados en GitHub y probados contra la Safe oficial, pero todavía no tienen auditoría externa: no se usarán con fondos reales hasta completarla.
        </p>
      </div>
    </section>
    {/* CTA */}
    <section id="final" className="cta-end">
      <div className="wrap">
        <div className="card cta-card reveal">
          <span className="eyebrow">Ya viste cómo se protege</span>
          <h2>
            Tu dinero, en tu Safe.
            <br />
            <em>Tus reglas, en el contrato.</em>
          </h2>
          <p className="lead">
            Cuéntanos qué te interesa y te escribimos solo para eso, por el canal y con la frecuencia que elijas.
          </p>
          <div className="cta-row">
            <a href="/registro?goal=explorar" className="btn btn-lime btn-lg">Crear cuenta →</a>
            <a href="/trading" className="btn btn-ghost btn-lg">Ver inkuby Quant</a>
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
