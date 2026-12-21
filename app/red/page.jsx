// Generado desde se-pay-landing/red.html por tools/html2jsx.py
export const metadata = {
  title: "Vox Populi · Comunidad — inkuby",
  description: "Programa de referidos de inkuby: cobra cada mes por los clientes de tu comunidad, hasta 5 niveles, pagado en USDC on-chain.",
};

export default function Red() {
  return (
    <main className="sub">
    {/* RED */}
    <section id="red" className="red-sec">
      <div className="wrap">
        <div className="sec-head reveal" style={{textAlign: "center", marginLeft: "auto", marginRight: "auto", maxWidth: "880px"}}>
          <span className="pill" style={{margin: "0 auto"}}>
            <span className="dot"></span>
            {" Programa de referidos · Vox Populi"}
          </span>
          <h1 className="ik-h2" style={{marginTop: "20px"}}>
            Recomienda una vez.
            <br />
            <span style={{color: "var(--lime)"}}>Cobra por tres caminos.</span>
          </h1>
          <p className="lead" style={{margin: "0 auto"}}>
            No necesitas aportar. Cobras al instante una parte de cada suscripción a nuestras apps y, cuando los aportes de tu comunidad generan ganancias, una parte del success fee que cobramos. Hasta 5 niveles.
          </p>
          <div className="duo trio">
            <div>
              <span className="ic">▭</span>
              <b>Suscripciones</b>
              <small>18 % a 2 % del ingreso neto de cada plan</small>
            </div>
            <div>
              <span className="ic">▲</span>
              <b>Éxito de los proyectos</b>
              <small>15 % a 2 % del success fee de tu comunidad</small>
            </div>
            <div>
              <span className="ic">⌁</span>
              <b>Bonus inkuby Quant</b>
              <small>50 % del excedente del bot sobre 39 %</small>
            </div>
          </div>
          <div style={{display: "flex", gap: "12px", justifyContent: "center", marginTop: "30px", flexWrap: "wrap"}}>
            <a href="/registro?goal=vox" className="btn btn-lime">Obtener mi código ⇄</a>
            <a href="#simulador" className="btn btn-ghost">Calcular mis ingresos</a>
          </div>
        </div>
        <div className="pillars reveal" style={{marginBottom: "22px"}}>
          <div>
            <b>
              US$
              <i>0</i>
            </b>
            <span>para participar. No aportas, no compras nada</span>
          </div>
          <div>
            <b>
              35
              <i>%</i>
            </b>
            <span>del ingreso neto de cada suscripción se reparte en la comunidad</span>
          </div>
          <div>
            <b>5</b>
            <span>niveles: cobras por tus referidos y por los de ellos</span>
          </div>
          <div>
            <b>
              0
              <i>{" s"}</i>
            </b>
            <span>de espera: la comisión llega a tu wallet en el momento del pago</span>
          </div>
        </div>
        <div className="steps" style={{marginBottom: "22px"}}>
          <div className="card step reveal">
            <span className="n">01</span>
            <h3>Recibe tu código</h3>
            <p>
              Al registrarte obtienes un código y un enlace personal a las apps de inkuby en el App Store.
            </p>
          </div>
          <div className="card step reveal">
            <span className="n">02</span>
            <h3>Recomienda</h3>
            <p>Quien descarga la app con tu enlace o ingresa tu código queda ligado a ti en blockchain.</p>
          </div>
          <div className="card step reveal">
            <span className="n">03</span>
            <h3>Se suscriben</h3>
            <p>
              Cuando esa persona paga un plan, generas comisión. Si ella recomienda, tu comunidad crece por debajo.
            </p>
          </div>
          <div className="card step reveal">
            <span className="n">04</span>
            <h3>Cobras al instante</h3>
            <p>
              El contrato reparte en la misma transacción: a tu wallet en segundos, o a tu banco en menos de 5 minutos.
            </p>
          </div>
        </div>
        {/* RANKS */}
        <div className="sec-head reveal" style={{margin: "10px 0 22px"}}>
          <span className="eyebrow">Tu camino en la comunidad</span>
          <h3 style={{fontSize: "clamp(26px,3.4vw,38px)", fontWeight: "600", letterSpacing: "-.03em", marginTop: "10px"}}>De Conector a Embajador Corona.</h3>
          <p className="lead">
            Cada rango desbloquea un nivel más de comisiones. Tu rango se ve en tu perfil, en tu tarjeta y en el leaderboard.
          </p>
        </div>
        <div className="ranks">
          <div className="card rk reveal">
            <span className="gem big g-con"></span>
            <small>Rango 1</small>
            <b>Conector</b>
            <p>Registrarte</p>
            <em>Desbloquea N1 · 18 %</em>
          </div>
          <div className="card rk reveal">
            <span className="gem big g-red"></span>
            <small>Rango 2</small>
            <b>Comunidad</b>
            <p>3 suscriptores directos activos</p>
            <em>+ N2 · 7 %</em>
          </div>
          <div className="card rk reveal">
            <span className="gem big g-esm"></span>
            <small>Rango 3</small>
            <b>Esmeralda</b>
            <p>5 directos activos</p>
            <em>+ N3 · 5 %</em>
          </div>
          <div className="card rk reveal">
            <span className="gem big g-rub"></span>
            <small>Rango 4</small>
            <b>Rubí</b>
            <p>8 directos y 25 en tu comunidad</p>
            <em>+ N4 · 3 %</em>
          </div>
          <div className="card rk reveal">
            <span className="gem big g-dia"></span>
            <small>Rango 5</small>
            <b>Diamante</b>
            <p>10 directos y 60 en tu comunidad</p>
            <em>+ N5 · 2 %</em>
          </div>
          <div className="card rk crown reveal">
            <span className="gem big g-cor"></span>
            <small>Rango máximo</small>
            <b>Embajador Corona</b>
            <p>25 directos y 300 en tu comunidad</p>
            <em>Acceso anticipado, eventos privados y voz en nuevos lanzamientos</em>
          </div>
        </div>
        {/* inkuby FIRST */}
        <div className="split" style={{marginBottom: "22px", alignItems: "stretch"}}>
          <div className="card reveal" style={{padding: "30px"}}>
            <span className="eyebrow">Primero la empresa, después la comunidad</span>
            <h3 style={{fontSize: "26px", fontWeight: "600", letterSpacing: "-.02em", margin: "12px 0 10px"}}>Un programa que puede pagar siempre.</h3>
            <p style={{color: "var(--mute)", fontSize: "15px"}}>
              Muchos programas de referidos quiebran porque reparten más de lo que la empresa gana. En Vox Populi las comisiones salen solo del ingreso neto que ya cobramos, y inkuby se reserva su parte antes de repartir.
            </p>
            <ul className="checks">
              <li>Se descuenta primero la comisión del App Store.</li>
              <li>
                inkuby conserva siempre al menos el 65 % de cada suscripción y el 70 % de cada success fee.
              </li>
              <li>De su 65 %, inkuby aparta el 15 % para la reserva que paga tus comisiones al instante.</li>
              <li>
                Pago inmediato desde una reserva que ya está cobrada. Nunca pagamos con dinero que no entró.
              </li>
            </ul>
          </div>
          <div className="card fall reveal">
            <div className="row">
              <span className="k">$</span>
              <div>
                <b>Plan Pro mensual</b>
                <small>Lo que paga el suscriptor</small>
              </div>
              <span className="v">US$19,99</span>
            </div>
            <div className="row">
              <span className="k">−</span>
              <div>
                <b>Comisión del App Store</b>
                <small>15 % (programa para pequeños desarrolladores)</small>
              </div>
              <span className="v">− US$3,00</span>
            </div>
            <div className="row">
              <span className="k">=</span>
              <div>
                <b>Ingreso neto</b>
                <small>Base de todas las comisiones</small>
              </div>
              <span className="v">US$16,99</span>
            </div>
            <div className="row">
              <span className="k">65</span>
              <div>
                <b>inkuby, primero</b>
                <small>Producto, operación, soporte y margen</small>
              </div>
              <span className="v">US$11,04</span>
            </div>
            <div className="row">
              <span className="k">↳</span>
              <div>
                <b>De ahí, a la reserva de comisiones</b>
                <small>15 % de la parte de inkuby, hasta llegar a la meta</small>
              </div>
              <span className="v">US$1,66</span>
            </div>
            <div className="row hl">
              <span className="k">35</span>
              <div>
                <b>Vox Populi, hasta 5 niveles</b>
                <small>Máximo que se puede repartir</small>
              </div>
              <span className="v" style={{color: "var(--lime)"}}>US$5,95</span>
            </div>
          </div>
        </div>
        <div className="card reveal" style={{overflow: "hidden"}}>
          <div style={{padding: "26px 26px 6px", display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap", alignItems: "flex-end"}}>
            <div>
              <span className="eyebrow">Tabla de comisiones</span>
              <h3 style={{fontSize: "24px", fontWeight: "600", letterSpacing: "-.02em", marginTop: "8px"}}>Cuanto más directo, más ganas.</h3>
            </div>
            <p style={{fontSize: "13px", color: "var(--mute)", maxWidth: "440px"}}>
              % del ingreso neto de cada suscripción (después de la comisión del App Store), cada mes que el suscriptor siga activo.
            </p>
          </div>
          <div className="tscroll">
            <table className="matrix">
              <thead>
                <tr>
                  <th>Nivel</th>
                  <th>Rango necesario</th>
                  <th>% del ingreso neto</th>
                  <th>Por cada plan Pro al mes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>N1</b>
                    {" · tus directos"}
                  </td>
                  <td>
                    <span className="gem g-con"></span>
                    Conector · registrarte
                  </td>
                  <td className="hl">18 %</td>
                  <td>US$3,06</td>
                </tr>
                <tr>
                  <td>
                    <b>N2</b>
                  </td>
                  <td>
                    <span className="gem g-red"></span>
                    Comunidad · 3 suscriptores directos activos
                  </td>
                  <td className="hl">7 %</td>
                  <td>US$1,19</td>
                </tr>
                <tr>
                  <td>
                    <b>N3</b>
                  </td>
                  <td>
                    <span className="gem g-esm"></span>
                    Esmeralda · 5 directos activos
                  </td>
                  <td className="hl">5 %</td>
                  <td>US$0,85</td>
                </tr>
                <tr>
                  <td>
                    <b>N4</b>
                  </td>
                  <td>
                    <span className="gem g-rub"></span>
                    Rubí · 8 directos y 25 en tu comunidad
                  </td>
                  <td className="hl">3 %</td>
                  <td>US$0,51</td>
                </tr>
                <tr>
                  <td>
                    <b>N5</b>
                  </td>
                  <td>
                    <span className="gem g-dia"></span>
                    Diamante · 10 directos y 60 en tu comunidad
                  </td>
                  <td className="hl">2 %</td>
                  <td>US$0,34</td>
                </tr>
                <tr>
                  <td>
                    <b>Corona</b>
                  </td>
                  <td>
                    <span className="gem g-cor"></span>
                    Embajador Corona · 25 directos y 300 en tu comunidad
                  </td>
                  <td className="hl">5 niveles</td>
                  <td>+ beneficios exclusivos</td>
                </tr>
                <tr className="sum">
                  <td>
                    <b>Total comunidad</b>
                  </td>
                  <td></td>
                  <td className="hl">
                    <b>35 %</b>
                  </td>
                  <td>
                    <b>US$5,95</b>
                  </td>
                </tr>
                <tr className="sum">
                  <td>
                    <b>inkuby</b>
                  </td>
                  <td>Se reserva antes de repartir</td>
                  <td>
                    <b>65 %</b>
                  </td>
                  <td>
                    <b>US$11,04</b>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* INVEST COMMISSIONS */}
        <div className="card reveal" style={{overflow: "hidden", marginTop: "22px"}}>
          <div style={{padding: "26px 26px 6px", display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap", alignItems: "flex-end"}}>
            <div>
              <span className="eyebrow">Comisiones por los aportes de tu comunidad</span>
              <h3 style={{fontSize: "24px", fontWeight: "600", letterSpacing: "-.02em", marginTop: "8px"}}>Ganas cuando tu comunidad gana.</h3>
            </div>
            <p style={{fontSize: "13px", color: "var(--mute)", maxWidth: "460px"}}>
              % del success fee que inkuby cobra por los aportes de cada persona de tu comunidad. Solo existe si el proyecto supera el 8 % anual para el participante.
            </p>
          </div>
          <div className="tscroll">
            <table className="matrix">
              <thead>
                <tr>
                  <th>Nivel</th>
                  <th>Rango necesario</th>
                  <th>% del success fee</th>
                  <th>Ejemplo: US$10.000 a 3 años</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>N1</b>
                    {" · tus directos"}
                  </td>
                  <td>
                    <span className="gem g-con"></span>
                    Conector
                  </td>
                  <td className="hl">15 %</td>
                  <td>US$47</td>
                </tr>
                <tr>
                  <td>
                    <b>N2</b>
                  </td>
                  <td>
                    <span className="gem g-red"></span>
                    Comunidad
                  </td>
                  <td className="hl">6 %</td>
                  <td>US$19</td>
                </tr>
                <tr>
                  <td>
                    <b>N3</b>
                  </td>
                  <td>
                    <span className="gem g-esm"></span>
                    Esmeralda
                  </td>
                  <td className="hl">4 %</td>
                  <td>US$13</td>
                </tr>
                <tr>
                  <td>
                    <b>N4</b>
                  </td>
                  <td>
                    <span className="gem g-rub"></span>
                    Rubí
                  </td>
                  <td className="hl">3 %</td>
                  <td>US$9</td>
                </tr>
                <tr>
                  <td>
                    <b>N5</b>
                  </td>
                  <td>
                    <span className="gem g-dia"></span>
                    Diamante
                  </td>
                  <td className="hl">2 %</td>
                  <td>US$6</td>
                </tr>
                <tr className="sum">
                  <td>
                    <b>Total comunidad</b>
                  </td>
                  <td></td>
                  <td className="hl">
                    <b>30 %</b>
                  </td>
                  <td>
                    <b>US$94</b>
                  </td>
                </tr>
                <tr className="sum">
                  <td>
                    <b>inkuby</b>
                  </td>
                  <td>Se reserva antes de repartir</td>
                  <td>
                    <b>70 %</b>
                  </td>
                  <td>
                    <b>US$221</b>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="note" style={{padding: "0 26px 22px"}}>
            {"Ejemplo sobre un success fee de US$315 (ver "}
            <a href="/negocio" className="go" style={{fontSize: "12px"}}>Cómo ganamos</a>
            ). Se paga al instante cuando el proyecto reparte ganancias. Si el proyecto no supera el 8 % anual, no hay success fee ni comisión.
          </p>
        </div>
        {/* QUANT BONUS */}
        <div className="card reveal" style={{overflow: "hidden", marginTop: "22px"}}>
          <div style={{padding: "26px 26px 6px", display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap", alignItems: "flex-end"}}>
            <div>
              <span className="eyebrow">Bonus inkuby Quant</span>
              <h3 style={{fontSize: "24px", fontWeight: "600", letterSpacing: "-.02em", marginTop: "8px"}}>Cuando el bot supera el 39 %, la comunidad también gana.</h3>
            </div>
            <p style={{fontSize: "13px", color: "var(--mute)", maxWidth: "460px"}}>
              Lo que inkuby Quant gana por encima de 39 % anual se divide en dos: 50 % para inkuby y 50 % como bonus para la comunidad de cada participante. Solo se paga después de que el participante recibió su 30 % y inkuby su fee.
            </p>
          </div>
          <div className="tscroll">
            <table className="matrix">
              <thead>
                <tr>
                  <th>Nivel</th>
                  <th>Rango necesario</th>
                  <th>% del excedente</th>
                  <th>Ejemplo: US$10.000 que rinden 45 %</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>N1</b>
                    {" · tus directos"}
                  </td>
                  <td>
                    <span className="gem g-con"></span>
                    Conector
                  </td>
                  <td className="hl">20 %</td>
                  <td>US$120</td>
                </tr>
                <tr>
                  <td>
                    <b>N2</b>
                  </td>
                  <td>
                    <span className="gem g-red"></span>
                    Comunidad
                  </td>
                  <td className="hl">12 %</td>
                  <td>US$72</td>
                </tr>
                <tr>
                  <td>
                    <b>N3</b>
                  </td>
                  <td>
                    <span className="gem g-esm"></span>
                    Esmeralda
                  </td>
                  <td className="hl">8 %</td>
                  <td>US$48</td>
                </tr>
                <tr>
                  <td>
                    <b>N4</b>
                  </td>
                  <td>
                    <span className="gem g-rub"></span>
                    Rubí
                  </td>
                  <td className="hl">6 %</td>
                  <td>US$36</td>
                </tr>
                <tr>
                  <td>
                    <b>N5</b>
                  </td>
                  <td>
                    <span className="gem g-dia"></span>
                    Diamante
                  </td>
                  <td className="hl">4 %</td>
                  <td>US$24</td>
                </tr>
                <tr className="sum">
                  <td>
                    <b>Total comunidad</b>
                  </td>
                  <td></td>
                  <td className="hl">
                    <b>50 %</b>
                  </td>
                  <td>
                    <b>US$300</b>
                  </td>
                </tr>
                <tr className="sum">
                  <td>
                    <b>inkuby</b>
                  </td>
                  <td>Incluye la reserva de riesgo</td>
                  <td>
                    <b>50 %</b>
                  </td>
                  <td>
                    <b>US$300</b>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="note" style={{padding: "0 26px 22px"}}>
            Con 45 % de rendimiento sobre US$10.000, el excedente sobre 39 % es US$600. Si un nivel no está desbloqueado, su parte queda en inkuby. Pago inmediato al cierre anual del reparto.
          </p>
        </div>
        <div className="source">
          <div className="card reveal">
            <h4 style={{color: "var(--lime)"}}>⇄ Genera comisión</h4>
            <ul>
              <li>Suscripciones y renovaciones a las apps de inkuby</li>
              <li>Success fee de los aportes de tu comunidad, cuando hay ganancias</li>
              <li>Excedente de inkuby Quant sobre 39 % (bonus)</li>
              <li>Cambios a un plan superior</li>
            </ul>
          </div>
          <div className="card reveal">
            <h4 style={{color: "var(--mute)"}}>✕ Nunca genera comisión</h4>
            <ul>
              <li>El dinero que deposita o aporta tu comunidad</li>
              <li>Fees de depósito y retiro</li>
              <li>Periodos de prueba gratis y reembolsos</li>
            </ul>
          </div>
        </div>
        {/* LEADERBOARD */}
        <div className="card reveal" style={{overflow: "hidden", marginTop: "22px"}}>
          <div style={{padding: "24px 24px 8px", display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: "wrap", alignItems: "flex-end"}}>
            <div>
              <span className="eyebrow">Leaderboard · este mes</span>
              <h3 style={{fontSize: "24px", fontWeight: "600", letterSpacing: "-.02em", marginTop: "8px"}}>Los que más están construyendo.</h3>
            </div>
            <span className="pill" id="lbsrc">
              <span className="dot"></span>
              {" Pagos verificables on-chain"}
            </span>
          </div>
          <div className="tscroll">
            <table className="lb">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Miembro</th>
                  <th>Rango</th>
                  <th>Suscriptores activos</th>
                  <th>Comisiones del mes</th>
                </tr>
              </thead>
              <tbody id="lbody"></tbody>
            </table>
          </div>
        </div>
        {/* CALCULATOR */}
        <div className="card calc reveal" id="simulador">
          <div className="in">
            <div>
              <span className="eyebrow">Simulador</span>
              <h3 style={{fontSize: "22px", fontWeight: "600", marginTop: "8px", letterSpacing: "-.02em"}}>¿Cuánto puede generar tu comunidad?</h3>
            </div>
            <div className="field">
              <label>
                {"Personas directas (N1) "}
                <b id="v1">10</b>
              </label>
              <input type="range" id="n1" min="0" max="100" value="10" />
            </div>
            <div className="field">
              <label>
                {"Personas en N2 "}
                <b id="v2">20</b>
              </label>
              <input type="range" id="n2" min="0" max="300" value="20" />
            </div>
            <div className="field">
              <label>
                {"Personas en N3 "}
                <b id="v3">30</b>
              </label>
              <input type="range" id="n3" min="0" max="600" value="30" />
            </div>
            <div className="field">
              <label>
                {"Personas en N4 "}
                <b id="v4">40</b>
              </label>
              <input type="range" id="n4" min="0" max="1000" value="40" />
            </div>
            <div className="field">
              <label>
                {"Personas en N5 "}
                <b id="v5">60</b>
              </label>
              <input type="range" id="n5" min="0" max="2000" value="60" />
            </div>
            <div className="field">
              <label>
                {"Precio promedio del plan "}
                <b id="vprice">US$19,99</b>
              </label>
              <input type="range" id="price" min="4.99" max="49.99" step="5" value="19.99" />
            </div>
            <div className="field">
              <label>
                {"Comisión del App Store "}
                <b id="vstore">15 %</b>
              </label>
              <input type="range" id="store" min="15" max="30" step="15" value="15" />
            </div>
            <div className="field">
              <label>
                {"Aporte promedio por persona de tu comunidad "}
                <b id="vinv">US$2.000</b>
              </label>
              <input type="range" id="inv" min="0" max="20000" step="500" value="2000" />
            </div>
            <p style={{fontSize: "12px", color: "var(--mute)"}}>
              Supuesto: success fee de ≈1 % anual del capital aportado, si los proyectos superan el 8 %.
            </p>
          </div>
          <div className="out">
            <div className="pill" id="rank" style={{alignSelf: "flex-start"}}></div>
            <div id="rows"></div>
            <div className="total">
              <small>Comisión estimada al mes</small>
              <b id="tot">US$0</b>
              <small id="totm"></small>
            </div>
            <div id="next" style={{fontSize: "13px", color: "var(--soft)", background: "var(--panel-2)", borderRadius: "12px", padding: "12px 14px"}}></div>
          </div>
        </div>
        <div className="rules">
          <div className="card reveal">
            <b>Wallet o banco, automático</b>
            Cada pago dispara tu comisión: en USDC a tu wallet en segundos, o convertida y enviada a tu cuenta bancaria en menos de 5 minutos (fee de retiro 1,5 %). Todo registrado en Avalanche.
          </div>
          <div className="card reveal">
            <b>24 meses por suscriptor</b>
            Cobras al instante cada renovación durante 24 meses. Si hay un reembolso, se descuenta de tu siguiente comisión.
          </div>
          <div className="card reveal">
            <b>Sin arrastre</b>
            Si un nivel no está desbloqueado, esa comisión se queda en inkuby. Nunca sube al siguiente.
          </div>
          <div className="card reveal">
            <b>Tope fijo en el contrato</b>
            La comunidad nunca recibe más del 35 % de una suscripción ni del 30 % de un success fee. Está en el código.
          </div>
          <div className="card reveal">
            <b>Una persona, un código</b>
            Sin auto-referidos ni cuentas falsas. Las suscripciones fraudulentas no pagan.
          </div>
          <div className="card reveal">
            <b>Sin promesas</b>
            Prohibido prometer ingresos. Solo materiales aprobados por inkuby.
          </div>
        </div>
        <p className="note">
          Resultados ilustrativos. Dependen de las suscripciones reales de tu comunidad. Los precios de los planes y la comisión del App Store pueden cambiar.
        </p>
      </div>
    </section>
    {/* CTA */}
    <section id="final" className="cta-end">
      <div className="wrap">
        <div className="card cta-card reveal">
          <span className="eyebrow">Gente que recomienda lo que usa</span>
          <h2>
            Si ya lo recomiendas,
            <br />
            <em>que tu comunidad también te pague.</em>
          </h2>
          <p className="lead">
            Vox Populi es para quienes comparten lo que les funciona. Tu código llega con tu acceso, sin aportar un dólar.
          </p>
          <div className="cta-row">
            <a href="/registro?goal=vox" className="btn btn-lime btn-lg">Obtener mi código Vox Populi →</a>
            <a href="/red#simulador" className="btn btn-ghost btn-lg">Calcular mis ingresos</a>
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
