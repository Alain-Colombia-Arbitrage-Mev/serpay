// Generado desde se-pay-landing/tecnologia.html por tools/html2jsx.py
export const metadata = {
  title: "Tecnología — inkuby",
  description: "Cómo funcionan la blockchain y los smart contracts de inkuby: arquitectura, ERC-6960, ciclo de una ronda y repositorio.",
};

export default function Tecnologia() {
  return (
    <main className="sub">
    {/* TECH HERO */}
    <section className="vox-hero">
      <div className="wrap" style={{textAlign: "center"}}>
        <span className="pill">
          <span className="dot"></span>
          {" Tecnología · smart contracts · código abierto"}
        </span>
        <h1 className="page-title">
          Reglas escritas en código.
          <br />
          <em>Que nadie puede cambiar a escondidas.</em>
        </h1>
        <p className="lead" style={{margin: "0 auto"}}>
          En un banco tradicional, las reglas viven en un contrato de papel y en sistemas que no ves. En inkuby viven en smart contracts públicos: cualquiera puede leerlos, auditarlos y comprobar que se cumplen.
        </p>
        <div style={{display: "flex", gap: "12px", justifyContent: "center", marginTop: "34px", flexWrap: "wrap"}}>
          <a href="#avalanche" className="btn btn-lime">Ver en Avalanche →</a>
          <a href="https://github.com/Alain-Colombia-Arbitrage-Mev/serpay" target="_blank" rel="noopener" className="btn btn-ghost">Repositorio en GitHub ↗</a>
          <a href="#erc6960" className="btn btn-ghost">Estándar ERC-6960</a>
        </div>
      </div>
    </section>
    {/* BASICS */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Blockchain, sin tecnicismos</span>
          <h2>Cuatro piezas. Eso es todo.</h2>
        </div>
        <div className="steps">
          <div className="card step reveal">
            <span className="n">01 · Wallet</span>
            <h3>Tu cuenta, tu llave</h3>
            <p>
              Tus tokens y tu saldo en USDC viven en una wallet a tu nombre. inkuby no puede moverlos sin las reglas del contrato.
            </p>
          </div>
          <div className="card step reveal">
            <span className="n">02 · Smart contract</span>
            <h3>Un programa que cumple</h3>
            <p>
              Código publicado en la blockchain que ejecuta las reglas: cobra comisiones pactadas, bloquea fondos, reparte ganancias.
            </p>
          </div>
          <div className="card step reveal">
            <span className="n">03 · Token</span>
            <h3>Tu participación</h3>
            <p>
              Cada token representa una fracción de los derechos económicos de un proyecto. Se registra a tu nombre y se puede transferir.
            </p>
          </div>
          <div className="card step reveal">
            <span className="n">04 · Libro público</span>
            <h3>Todo queda registrado</h3>
            <p>
              Cada movimiento tiene un hash. Cualquiera puede verificarlo en un explorador de bloques, sin pedir permiso.
            </p>
          </div>
        </div>
      </div>
    </section>
    {/* AVALANCHE */}
    <section id="avalanche" style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Nuestra red · Avalanche</span>
          <h2>
            Todo corre en Avalanche.
            <br />
            Nada que esconder.
          </h2>
          <p className="lead">
            Usamos la red C-Chain de Avalanche (AVAX) para registrar eventos, pagar comisiones, distribuir saldos y operar nuestras wallets administrativas. Cualquier persona puede verlo en el explorador de bloques.
          </p>
        </div>
        <div className="pillars reveal" style={{marginBottom: "22px"}}>
          <div>
            <b>
              ~1
              <i>{" s"}</i>
            </b>
            <span>para que una transacción quede confirmada y sea definitiva</span>
          </div>
          <div>
            <b>¢</b>
            <span>centavos de comisión de red por transacción</span>
          </div>
          <div>
            <b>USDC</b>
            <span>nativo en Avalanche: pagos y distribuciones en dólares digitales</span>
          </div>
          <div>
            <b>EVM</b>
            <span>compatible con Ethereum: estándares y herramientas auditadas</span>
          </div>
        </div>
        <div className="split" style={{alignItems: "start"}}>
          <div className="reveal">
            <h3 style={{fontSize: "24px", fontWeight: "600", letterSpacing: "-.02em", marginBottom: "10px"}}>Eventos públicos: suscríbete tú mismo.</h3>
            <p style={{color: "var(--soft)", fontSize: "15px"}}>
              Cada acción importante emite un evento en la blockchain. Tú, un auditor o un periodista pueden escucharlos en tiempo real, sin pedirnos permiso.
            </p>
            <div className="card" style={{marginTop: "20px", overflow: "hidden"}}>
              <table>
                <thead>
                  <tr>
                    <th>Evento</th>
                    <th>Cuándo se emite</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono up">Invested</td>
                    <td>Alguien aporta a una ronda</td>
                  </tr>
                  <tr>
                    <td className="mono up">Refunded</td>
                    <td>Una ronda no alcanza su soft cap</td>
                  </tr>
                  <tr>
                    <td className="mono up">Disbursed</td>
                    <td>Se libera un tramo al proyecto</td>
                  </tr>
                  <tr>
                    <td className="mono up">WentLive</td>
                    <td>El proyecto sale al aire, con su fecha comprometida</td>
                  </tr>
                  <tr>
                    <td className="mono up">Distribution</td>
                    <td>Se reparten ganancias a los tenedores</td>
                  </tr>
                  <tr>
                    <td className="mono up">Commission</td>
                    <td>Se paga una comisión de Vox Populi</td>
                  </tr>
                  <tr>
                    <td className="mono up">FeeCollected</td>
                    <td>inkuby cobra una comisión</td>
                  </tr>
                  <tr>
                    <td className="mono up">AdminTransfer</td>
                    <td>Sale dinero de una wallet administrativa</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="code card reveal">
            <div className="code-h">
              <span className="lights">
                <i></i>
                <i></i>
                <i></i>
              </span>
              <span className="mono">escuchar-comisiones.js</span>
            </div>
            <pre className="mono" dangerouslySetInnerHTML={{__html: "<code><span class=\"c\">// Escucha en vivo las comisiones pagadas en Avalanche C-Chain</span>\n<span class=\"k\">import</span> { ethers } <span class=\"k\">from</span> <span class=\"s\">\"ethers\"</span>;\n\n<span class=\"k\">const</span> provider = <span class=\"k\">new</span> ethers.JsonRpcProvider(\n  <span class=\"s\">\"https://api.avax.network/ext/bc/C/rpc\"</span>\n);\n<span class=\"k\">const</span> splitter = <span class=\"k\">new</span> ethers.Contract(\n  COMMISSION_SPLITTER, <span class=\"c\">// dirección publicada al desplegar</span>\n  [<span class=\"s\">\"event Commission(address indexed to, address indexed subscriber, uint8 level, uint256 amount)\"</span>],\n  provider\n);\n\nsplitter.on(<span class=\"s\">\"Commission\"</span>, (to, subscriber, level, amount) =&gt; {\n  console.log(<span class=\"s\">`N${level} → ${to}: ${ethers.formatUnits(amount, 6)} USDC`</span>);\n});</code>"}} />
          </div>
        </div>
        <div className="card reveal" style={{overflow: "hidden", marginTop: "22px"}}>
          <div style={{padding: "26px 26px 6px", display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap", alignItems: "flex-end"}}>
            <div>
              <span className="eyebrow">Wallets administrativas</span>
              <h3 style={{fontSize: "24px", fontWeight: "600", letterSpacing: "-.02em", marginTop: "8px"}}>Una wallet separada por proyecto.</h3>
            </div>
            <p style={{fontSize: "13px", color: "var(--mute)", maxWidth: "460px"}}>
              El dinero de un proyecto nunca se mezcla con el de otro ni con el de inkuby. Cada wallet es multisig y su saldo e historial son públicos.
            </p>
          </div>
          <div className="tscroll">
            <table className="wallets">
              <thead>
                <tr>
                  <th>Wallet</th>
                  <th>Para qué sirve</th>
                  <th>Firmas</th>
                  <th>Dirección</th>
                </tr>
              </thead>
              <tbody id="wallet-rows">
                <tr>
                  <td>
                    <b>Tesorería inkuby</b>
                  </td>
                  <td>Comisiones cobradas por inkuby</td>
                  <td>3 de 5</td>
                  <td className="mono mute">Se publica al desplegar</td>
                </tr>
                <tr>
                  <td>
                    <b>Reserva de comisiones</b>
                  </td>
                  <td>Pago inmediato de Vox Populi</td>
                  <td>Contrato</td>
                  <td className="mono mute">Se publica al desplegar</td>
                </tr>
                <tr>
                  <td>
                    <b>Reserva de riesgo inkuby Quant</b>
                  </td>
                  <td>Amortigua meses negativos de los participantes</td>
                  <td>3 de 5</td>
                  <td className="mono mute">Se publica al desplegar</td>
                </tr>
                <tr>
                  <td>
                    <b>Saldo operativo de remesas</b>
                  </td>
                  <td>Pagos instantáneos en cada país</td>
                  <td>2 de 3</td>
                  <td className="mono mute">Se publica al desplegar</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    {/* ARCHITECTURE */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Arquitectura</span>
          <h2>Cómo se mueve un dólar dentro de inkuby.</h2>
          <p className="lead">Cada contrato hace una sola cosa. Así es más fácil de auditar y más difícil de romper.</p>
        </div>
        <div className="card arch reveal">
          <div className="arch-row">
            <div className="node">
              <small>Entrada</small>
              <b>On-ramp</b>
              <span>Pesos, dólares o USDC</span>
            </div>
            <div className="arrow">→</div>
            <div className="node">
              <small>FeeRouter</small>
              <b>Fee de depósito</b>
              <span>1,5 % a tesorería</span>
            </div>
            <div className="arrow">→</div>
            <div className="node hl">
              <small>RaiseVault</small>
              <b>Garantía de la ronda</b>
              <span>Soft cap · hard cap · reembolso</span>
            </div>
            <div className="arrow">→</div>
            <div className="node">
              <small>SEProjectToken</small>
              <b>ERC-6960</b>
              <span>Tokens a tu wallet</span>
            </div>
          </div>
          <div className="arch-down">↓ al cerrar la ronda</div>
          <div className="arch-row">
            <div className="node">
              <small>Disbursement</small>
              <b>Desembolso por hitos</b>
              <span>Comisión de desembolso</span>
            </div>
            <div className="arrow">→</div>
            <div className="node">
              <small>Proyecto</small>
              <b>Operación real</b>
              <span>Ingresos y gastos on-chain</span>
            </div>
            <div className="arrow">→</div>
            <div className="node hl">
              <small>Waterfall</small>
              <b>Reparto de ganancias</b>
              <span>Capital · 8 % · excedente</span>
            </div>
            <div className="arrow">→</div>
            <div className="node">
              <small>Off-ramp</small>
              <b>Tu retiro</b>
              <span>Fee de retiro 1,5 %</span>
            </div>
          </div>
        </div>
        <div className="rules" style={{marginTop: "16px"}}>
          <div className="card reveal">
            <b className="mono" style={{fontSize: "13px"}}>RaiseVault.sol</b>
            Custodia los aportes de cada ronda. Aplica soft cap, hard cap, fecha límite y reembolsos automáticos.
          </div>
          <div className="card reveal">
            <b className="mono" style={{fontSize: "13px"}}>SEProjectToken.sol</b>
            Token ERC-6960. Un solo contrato para todos los proyectos: mainId = proyecto, subId = serie.
          </div>
          <div className="card reveal">
            <b className="mono" style={{fontSize: "13px"}}>FeeRouter.sol</b>
            Calcula y cobra cada comisión pactada. Los porcentajes tienen un máximo fijado en el código.
          </div>
          <div className="card reveal">
            <b className="mono" style={{fontSize: "13px"}}>Waterfall.sol</b>
            Reparte las ganancias en orden: capital, retorno preferente, excedente.
          </div>
          <div className="card reveal">
            <b className="mono" style={{fontSize: "13px"}}>CommissionSplitter.sol · VoxEscrow.sol</b>
            Pagan al instante las comisiones de Vox Populi, hasta 5 niveles, en la misma transacción.
          </div>
          <div className="card reveal">
            <b className="mono" style={{fontSize: "13px"}}>QuantRoles</b>
            {"Módulo de permisos de las Safes de inkuby Quant: el EA puede operar, nunca retirar. "}
            <a href="/safe" className="go" style={{fontSize: "13px"}}>Cómo funciona la multisig →</a>
          </div>
        </div>
      </div>
    </section>
    {/* ERC-6960 */}
    <section id="erc6960" style={{paddingTop: "0"}}>
      <div className="wrap split" style={{alignItems: "start"}}>
        <div className="reveal">
          <span className="eyebrow">Formato de contrato · ERC-6960</span>
          <h2>Un estándar pensado para activos reales.</h2>
          <p className="lead">
            ERC-6960, o Dual Layer Token, organiza los tokens en dos capas: una principal y una secundaria. Es ideal para tokenizar activos reales que se dividen en series, tramos o lotes.
          </p>
          <div className="card" style={{marginTop: "26px", overflow: "hidden"}}>
            <table>
              <thead>
                <tr>
                  <th>Capa</th>
                  <th>En inkuby</th>
                  <th>Ejemplo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="mono">mainId</td>
                  <td>El proyecto</td>
                  <td>1 = Atacama II</td>
                </tr>
                <tr>
                  <td className="mono">subId</td>
                  <td>La serie de la ronda</td>
                  <td>1 = Serie A</td>
                </tr>
                <tr>
                  <td className="mono">amount</td>
                  <td>Tu participación</td>
                  <td>9.850 tokens = US$9.850</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="checks">
            <li>Un solo contrato para todo el catálogo: más simple de auditar.</li>
            <li>Cada serie puede tener sus propias condiciones sin crear un token nuevo.</li>
            <li>Transferencias y permisos por proyecto y por serie.</li>
          </ul>
        </div>
        <div className="reveal">
          <div className="code card">
            <div className="code-h">
              <span className="lights">
                <i></i>
                <i></i>
                <i></i>
              </span>
              <span className="mono">IDLT.sol · extracto de la interfaz ERC-6960</span>
            </div>
            <pre className="mono" dangerouslySetInnerHTML={{__html: "<code><span class=\"c\">// Dual Layer Token: dos capas de identificadores</span>\n<span class=\"k\">interface</span> IDLT {\n  <span class=\"k\">event</span> Transfer(<span class=\"t\">address</span> <span class=\"k\">indexed</span> sender, <span class=\"t\">address</span> <span class=\"k\">indexed</span> recipient,\n    <span class=\"t\">uint256</span> <span class=\"k\">indexed</span> mainId, <span class=\"t\">uint256</span> subId, <span class=\"t\">uint256</span> amount);\n\n  <span class=\"k\">function</span> safeTransferFrom(<span class=\"t\">address</span> sender, <span class=\"t\">address</span> recipient,\n    <span class=\"t\">uint256</span> mainId, <span class=\"t\">uint256</span> subId, <span class=\"t\">uint256</span> amount,\n    <span class=\"t\">bytes</span> <span class=\"k\">calldata</span> data) <span class=\"k\">external returns</span> (<span class=\"t\">bool</span>);\n\n  <span class=\"k\">function</span> approve(<span class=\"t\">address</span> spender, <span class=\"t\">uint256</span> mainId,\n    <span class=\"t\">uint256</span> subId, <span class=\"t\">uint256</span> amount) <span class=\"k\">external returns</span> (<span class=\"t\">bool</span>);\n\n  <span class=\"k\">function</span> subBalanceOf(<span class=\"t\">address</span> account, <span class=\"t\">uint256</span> mainId,\n    <span class=\"t\">uint256</span> subId) <span class=\"k\">external view returns</span> (<span class=\"t\">uint256</span>);\n}</code>"}} />
          </div>
          <div className="code card" style={{marginTop: "14px"}}>
            <div className="code-h">
              <span className="lights">
                <i></i>
                <i></i>
                <i></i>
              </span>
              <span className="mono">RaiseVault.sol · ejemplo simplificado</span>
            </div>
            <pre className="mono" dangerouslySetInnerHTML={{__html: "<code><span class=\"k\">function</span> invest(<span class=\"t\">uint256</span> mainId, <span class=\"t\">uint256</span> subId, <span class=\"t\">uint256</span> amount) <span class=\"k\">external</span> {\n  Raise <span class=\"k\">storage</span> r = raises[mainId][subId];\n  <span class=\"k\">require</span>(block.timestamp &lt; r.deadline, <span class=\"s\">\"Ronda cerrada\"</span>);\n  <span class=\"t\">uint256</span> fee = amount * DEPOSIT_FEE_BPS / <span class=\"n\">10_000</span>; <span class=\"c\">// 1,5 %</span>\n  <span class=\"t\">uint256</span> net = amount - fee;\n  <span class=\"k\">require</span>(r.raised + net &lt;= r.hardCap, <span class=\"s\">\"Hard cap alcanzado\"</span>);\n\n  usdc.transferFrom(msg.sender, <span class=\"k\">address</span>(<span class=\"k\">this</span>), amount);\n  paid[mainId][subId][msg.sender] += amount; <span class=\"c\">// incluye el fee</span>\n  r.raised += net;\n  token.mint(msg.sender, mainId, subId, net);\n}\n\n<span class=\"k\">function</span> markLive(<span class=\"t\">uint256</span> mainId, <span class=\"t\">uint256</span> subId) <span class=\"k\">external</span> onlyOperatorAndOracle {\n  Raise <span class=\"k\">storage</span> r = raises[mainId][subId];\n  <span class=\"k\">require</span>(r.closed, <span class=\"s\">\"Ronda abierta\"</span>);\n  r.liveAt = block.timestamp;           <span class=\"c\">// desde aquí puede haber distribuciones</span>\n  <span class=\"k\">emit</span> WentLive(mainId, subId, block.timestamp, r.goLiveBy);\n}\n\n<span class=\"k\">function</span> isDelayed(<span class=\"t\">uint256</span> mainId, <span class=\"t\">uint256</span> subId) <span class=\"k\">public view returns</span> (<span class=\"t\">bool</span>) {\n  Raise <span class=\"k\">storage</span> r = raises[mainId][subId];\n  <span class=\"k\">return</span> r.liveAt == <span class=\"n\">0</span> &amp;&amp; block.timestamp &gt; r.goLiveBy + <span class=\"n\">90 days</span>;\n}\n\n<span class=\"k\">function</span> refund(<span class=\"t\">uint256</span> mainId, <span class=\"t\">uint256</span> subId) <span class=\"k\">external</span> {\n  Raise <span class=\"k\">storage</span> r = raises[mainId][subId];\n  <span class=\"k\">require</span>(block.timestamp &gt;= r.deadline &amp;&amp; r.raised &lt; r.softCap, <span class=\"s\">\"Sin reembolso\"</span>);\n  <span class=\"t\">uint256</span> back = paid[mainId][subId][msg.sender];\n  paid[mainId][subId][msg.sender] = <span class=\"n\">0</span>;\n  token.burn(msg.sender, mainId, subId, token.subBalanceOf(msg.sender, mainId, subId));\n  usdc.transfer(msg.sender, back); <span class=\"c\">// 100 %, fee incluido</span>\n}</code>"}} />
          </div>
          <p className="note">
            Código ilustrativo y simplificado. La versión de producción incluirá controles de acceso, pausas de emergencia y protección contra reentrada.
          </p>
        </div>
      </div>
    </section>
    {/* INSTANT COMMISSIONS */}
    <section id="comisiones-instantaneas" style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Comisiones al instante</span>
          <h2>
            Se confirma un pago.
            <br />
            Cinco wallets cobran en el mismo segundo.
          </h2>
          <p className="lead">
            Las comisiones de Vox Populi no esperan a fin de mes. Un contrato las reparte en la misma transacción en que se confirma cada suscripción o acción verificada, y inkuby cobra su parte primero.
          </p>
        </div>
        <div className="card arch reveal">
          <div className="arch-row">
            <div className="node">
              <small>Evento</small>
              <b>Pago confirmado</b>
              <span>Suscripción, renovación o acción Vox</span>
            </div>
            <div className="arrow">→</div>
            <div className="node">
              <small>Origen del dinero</small>
              <b>USDC directo o reserva</b>
              <span>Pago en la app o CommissionReserve</span>
            </div>
            <div className="arrow">→</div>
            <div className="node hl">
              <small>CommissionSplitter</small>
              <b>65 % inkuby primero</b>
              <span>35 % máximo para la comunidad</span>
            </div>
            <div className="arrow">→</div>
            <div className="node">
              <small>Destino</small>
              <b>Wallet o banco</b>
              <span>{"Wallet al instante · banco en < 5 min"}</span>
            </div>
          </div>
        </div>
        <div className="split" style={{marginTop: "16px", alignItems: "start"}}>
          <div className="reveal">
            <div className="rules" style={{gridTemplateColumns: "1fr", marginTop: "0"}}>
              <div className="card">
                <b>Pagos dentro de la app</b>
                Si la suscripción se paga en USDC o con tarjeta en inkuby, el dinero entra al contrato y se reparte en el mismo bloque: 65 % a inkuby y el resto a los niveles desbloqueados.
              </div>
              <div className="card">
                <b>Pagos por el App Store</b>
                Apple avisa cada compra o renovación al servidor de inkuby al momento (App Store Server Notifications). Un oráculo firma el evento y el contrato paga desde CommissionReserve, una reserva que solo se llena con ingresos ya cobrados.
              </div>
              <div className="card">
                <b>Cómo se llena la reserva</b>
                Sale de la parte de inkuby, nunca de la comunidad ni de los participantes: el 15 % del 65 % de inkuby (≈9,75 % del ingreso neto) va a CommissionReserve hasta que cubre 1,5 veces lo que la comunidad cobra antes de que pague la tienda. Al llegar a esa meta, el aporte se detiene solo, y se reactiva si la reserva baja.
              </div>
              <div className="card">
                <b>Si la reserva no alcanza</b>
                El pago queda en cola y se ejecuta en cuanto entra el siguiente ingreso. El contrato nunca paga más de lo que hay: inkuby no se endeuda con la comunidad.
              </div>
              <div className="card">
                <b>A tu wallet o a tu banco</b>
                Por defecto la comisión llega en USDC a tu wallet en segundos. Si eliges cobro bancario, se convierte y se envía automáticamente a tu cuenta local en menos de 5 minutos por transferencia instantánea, con el fee de retiro de 1,5 %.
              </div>
              <div className="card">
                <b>Reembolsos</b>
                Si una suscripción se reembolsa, el contrato descuenta esa comisión de los siguientes pagos de cada nivel.
              </div>
            </div>
          </div>
          <div className="code card reveal">
            <div className="code-h">
              <span className="lights">
                <i></i>
                <i></i>
                <i></i>
              </span>
              <span className="mono">CommissionSplitter.sol · ejemplo simplificado</span>
            </div>
            <pre className="mono" dangerouslySetInnerHTML={{__html: "<code><span class=\"t\">uint16</span>[<span class=\"n\">5</span>] LEVEL_BPS = [<span class=\"n\">1800</span>, <span class=\"n\">700</span>, <span class=\"n\">500</span>, <span class=\"n\">300</span>, <span class=\"n\">200</span>]; <span class=\"c\">// 35 %</span>\n\n<span class=\"k\">function</span> payout(<span class=\"t\">address</span> subscriber, <span class=\"t\">uint256</span> netAmount) <span class=\"k\">external</span> onlyTrusted {\n  <span class=\"c\">// 1. inkuby primero: 65 %. Si la reserva está bajo su meta,</span>\n  <span class=\"c\">//    el 15 % de esa parte la recarga automáticamente</span>\n  <span class=\"t\">uint256</span> inkuby = netAmount * <span class=\"n\">6500</span> / <span class=\"n\">10_000</span>;\n  <span class=\"t\">uint256</span> topUp = reserve.belowTarget() ? inkuby * <span class=\"n\">1500</span> / <span class=\"n\">10_000</span> : <span class=\"n\">0</span>;\n  usdc.transfer(<span class=\"k\">address</span>(reserve), topUp);\n  usdc.transfer(treasury, inkuby - topUp);\n\n  <span class=\"c\">// 2. Sube por el árbol de referidos, hasta 5 niveles</span>\n  <span class=\"t\">address</span> up = referrerOf[subscriber];\n  <span class=\"k\">for</span> (<span class=\"t\">uint256</span> i; i &lt; <span class=\"n\">5</span> &amp;&amp; up != <span class=\"k\">address</span>(<span class=\"n\">0</span>); i++) {\n    <span class=\"t\">uint256</span> fee = netAmount * LEVEL_BPS[i] / <span class=\"n\">10_000</span>;\n    <span class=\"k\">if</span> (rankOf(up) &gt; i) {            <span class=\"c\">// nivel desbloqueado</span>\n      fee = _settleDebt(up, fee);        <span class=\"c\">// descuenta reembolsos</span>\n      usdc.transfer(up, fee);            <span class=\"c\">// pago inmediato</span>\n      <span class=\"k\">emit</span> Commission(up, subscriber, i + <span class=\"n\">1</span>, fee);\n    } <span class=\"k\">else</span> {\n      usdc.transfer(treasury, fee);      <span class=\"c\">// sin arrastre</span>\n    }\n    up = referrerOf[up];\n  }\n}</code>"}} />
          </div>
        </div>
      </div>
    </section>
    {/* LIFECYCLE */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Ciclo de vida de una ronda</span>
          <h2>Del primer aporte a la última distribución.</h2>
        </div>
        <div className="timeline reveal">
          <div>
            <span>1</span>
            <b>Publicación</b>
            <p>
              Se despliega la serie con soft cap, hard cap, fecha límite y fecha comprometida para estar al aire.
            </p>
          </div>
          <div>
            <span>2</span>
            <b>Ronda abierta</b>
            <p>Los aportes quedan en garantía en RaiseVault.</p>
          </div>
          <div>
            <span>3</span>
            <b>Soft cap</b>
            <p>Si no se alcanza: reembolso del 100 %. Si se alcanza: sigue.</p>
          </div>
          <div>
            <span>4</span>
            <b>Cierre</b>
            <p>Por hard cap o por fecha. No se aceptan más aportes.</p>
          </div>
          <div>
            <span>5</span>
            <b>Desembolso</b>
            <p>Por tramos ligados a hitos verificados, con comisión de desembolso.</p>
          </div>
          <div>
            <span>6</span>
            <b>Al aire</b>
            <p>
              Tras el tiempo de espera fijado en el contrato. Si se retrasa más de 90 días, queda marcado en público.
            </p>
          </div>
          <div>
            <span>7</span>
            <b>Operación</b>
            <p>Ingresos y gastos registrados on-chain, a la vista de los participantes.</p>
          </div>
          <div>
            <span>8</span>
            <b>Distribuciones</b>
            <p>Waterfall reparte en USDC a las wallets de los tenedores.</p>
          </div>
        </div>
      </div>
    </section>
    {/* REPO */}
    <section id="repositorio" style={{paddingTop: "0"}}>
      <div className="wrap split" style={{alignItems: "start"}}>
        <div className="reveal">
          <span className="eyebrow">Repositorio</span>
          <h2>Código abierto. Revísalo tú mismo.</h2>
          <p className="lead">
            El código de inkuby es público en GitHub. Los contratos todavía no tienen auditoría externa y no se usarán con fondos reales hasta completarla. Cuando se desplieguen en Avalanche C-Chain, publicaremos su dirección, su código fuente verificado, sus pruebas y el informe de auditoría.
          </p>
          <div style={{display: "flex", gap: "12px", marginTop: "28px", flexWrap: "wrap"}}>
            <a href="https://github.com/Alain-Colombia-Arbitrage-Mev/serpay" target="_blank" rel="noopener" className="btn btn-lime">Ver en GitHub ↗</a>
            <a href="#" className="btn btn-ghost">Contratos verificados en Snowtrace ↗</a>
          </div>
          <div className="rules" style={{gridTemplateColumns: "1fr 1fr", marginTop: "26px"}}>
            <div className="card">
              <b>Auditoría externa</b>
              Pendiente. Publicaremos el informe antes de cada despliegue a producción.
            </div>
            <div className="card">
              <b>Bug bounty</b>
              Recompensas para quien reporte vulnerabilidades de forma responsable.
            </div>
            <div className="card">
              <b>Límites en el código</b>
              Ninguna comisión puede superar su máximo, ni siquiera por decisión de inkuby.
            </div>
            <div className="card">
              <b>Pausa de emergencia</b>
              Multisig con retraso público: cualquier cambio se anuncia antes de aplicarse.
            </div>
          </div>
        </div>
        <div className="code card reveal">
          <div className="code-h">
            <span className="lights">
              <i></i>
              <i></i>
              <i></i>
            </span>
            <span className="mono">Estructura prevista de los contratos</span>
          </div>
          <pre className="mono" dangerouslySetInnerHTML={{__html: "<code><span class=\"c\">inkuby-contracts/</span>\n├── contracts/\n│   ├── token/\n│   │   ├── <span class=\"t\">SEProjectToken.sol</span>   <span class=\"c\">// ERC-6960</span>\n│   │   └── IDLT.sol\n│   ├── raise/\n│   │   ├── <span class=\"t\">RaiseVault.sol</span>       <span class=\"c\">// soft cap · hard cap</span>\n│   │   └── Disbursement.sol\n│   ├── fees/\n│   │   └── <span class=\"t\">FeeRouter.sol</span>\n│   ├── distribution/\n│   │   └── <span class=\"t\">Waterfall.sol</span>\n│   ├── programs/\n│   │   ├── <span class=\"t\">CommissionSplitter.sol</span> <span class=\"c\">// pago inmediato</span>\n│   │   ├── CommissionReserve.sol\n│   │   └── VoxEscrow.sol\n│   ├── quant/\n│   │   └── QuantRoles.sol\n│   └── safe/                <span class=\"c\">// ya publicados en GitHub</span>\n│       ├── <span class=\"t\">SignerGuard.sol</span>\n│       └── <span class=\"t\">DelayedRecovery.sol</span>\n├── test/                    <span class=\"c\">// pruebas unitarias y de invariantes</span>\n├── audits/                  <span class=\"c\">// informes publicados</span>\n├── deployments/avalanche/   <span class=\"c\">// direcciones en C-Chain</span>\n└── README.md</code>"}} />
        </div>
      </div>
    </section>
    {/* CTA */}
    <section id="final" className="cta-end">
      <div className="wrap">
        <div className="card cta-card reveal">
          <span className="eyebrow">Ya viste cómo funciona</span>
          <h2>
            Ahora decide con calma.
            <br />
            <em>Nosotros te acompañamos.</em>
          </h2>
          <p className="lead">
            Cuéntanos qué te interesa y te escribimos solo para eso, por el canal y con la frecuencia que elijas.
          </p>
          <div className="cta-row">
            <a href="/registro?goal=explorar" className="btn btn-lime btn-lg">Crear cuenta →</a>
            <a href="/safe" className="btn btn-ghost btn-lg">Cómo funciona la multisig</a>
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
