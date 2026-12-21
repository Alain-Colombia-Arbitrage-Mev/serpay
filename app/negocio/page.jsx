// Generado desde se-pay-landing/negocio.html por tools/html2jsx.py
export const metadata = {
  title: "Cómo ganamos dinero — inkuby",
  description: "Todas las comisiones de inkuby: depósito, retiro, administración, desembolso, remesas, rampas fiat, banca y tarjetas.",
};

export default function Negocio() {
  return (
    <main className="sub">
    {/* BIZ HERO */}
    <section className="vox-hero">
      <div className="wrap" style={{textAlign: "center"}}>
        <span className="pill">
          <span className="dot"></span>
          {" Modelo de negocio · transparencia total"}
        </span>
        <h1 className="page-title">
          Así ganamos dinero.
          <br />
          <em>Cada comisión, a la vista.</em>
        </h1>
        <p className="lead" style={{margin: "0 auto"}}>
          Nuestra fuente principal de ingresos es el éxito de los proyectos: si tú no ganas, nosotros tampoco. Aquí está todo lo que cobramos, a quién y cuándo. Sin letra pequeña.
        </p>
      </div>
    </section>
    {/* STREAMS */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Nuestro motor</span>
          <h2>Ganamos cuando los proyectos ganan.</h2>
        </div>
        <div className="engines">
          <div className="card engine reveal">
            <span className="pill">
              <span className="dot"></span>
              {" Fuente principal"}
            </span>
            <div className="big">20 %</div>
            <h3>Success fee</h3>
            <p>
              Del excedente que supera el 8 % anual para el participante. Primero recuperas tu capital y tu retorno preferente; solo después cobramos.
            </p>
          </div>
          <div className="card engine reveal">
            <span className="pill">
              <span className="dot"></span>
              {" Fuente principal"}
            </span>
            <div className="big">⇄</div>
            <h3>Ganancias de los proyectos que ejecutamos</h3>
            <p>
              En los proyectos que inkuby opera directamente, participamos de las ganancias como operador, siempre después de que los participantes reciben su capital y su retorno preferente.
            </p>
          </div>
        </div>
        <div className="sec-head reveal" style={{marginTop: "56px"}}>
          <span className="eyebrow">Ingresos complementarios</span>
          <h2>Lo que mantiene la plataforma en marcha.</h2>
        </div>
        <div className="streams">
          <div className="card reveal">
            <span className="pill">Participantes</span>
            <b>Depósito y retiro</b>
            <p>1,5 % al depositar y 1,5 % al retirar dinero de la plataforma.</p>
          </div>
          <div className="card reveal">
            <span className="pill">Participantes</span>
            <b>Cuota de administración</b>
            <p>2 % anual sobre el capital aportado, para análisis, gestión, reportes y auditoría.</p>
          </div>
          <div className="card reveal">
            <span className="pill">Proyectos</span>
            <b>Comisión de desembolso</b>
            <p>3 % del capital que recibe el proyecto, cobrado en cada tramo liberado.</p>
          </div>
          <div className="card reveal">
            <span className="pill">Participantes</span>
            <b>Mercado secundario</b>
            <p>0,75 % por cada compraventa de tokens entre participantes.</p>
          </div>
          <div className="card reveal">
            <span className="pill">Participantes</span>
            <b>inkuby Quant</b>
            <p>
              0 % de administración. Tú cobras primero hasta 30 % anual; luego 30 % sobre ese 30 %; sobre 39 %, el excedente se reparte 50 % inkuby y 50 % bonus para la comunidad.
            </p>
          </div>
          <div className="card reveal">
            <span className="pill">Proyectos</span>
            <b>Vox Populi</b>
            <p>
              De los US$15.000 de cada proyecto, el 40 % se reparte en la comunidad y el 60 % cubre el trabajo de inkuby.
            </p>
          </div>
          <div className="card reveal">
            <span className="pill">Usuarios</span>
            <b>Remesas instantáneas</b>
            <p>
              {"Desde 1,2 % según el país, con un mínimo por envío. La cotización es la del mercado, sin recargo. "}
              <a href="/remesas" className="go" style={{fontSize: "13px"}}>Ver tarifas →</a>
            </p>
          </div>
          <div className="card reveal">
            <span className="pill">Proyectos</span>
            <b>Revisión y lanzamiento</b>
            <p>
              {"US$15.000 que incluyen la revisión experta de negocio, runway y finanzas y, si se aprueba, el programa de lanzamiento con 4 campañas. "}
              <a href="/lanza-tu-proyecto" className="go" style={{fontSize: "13px"}}>Ver detalle →</a>
            </p>
          </div>
          <div className="card reveal">
            <span className="pill">Prestatarios</span>
            <b>Crédito y lending</b>
            <p>
              Tarjeta: el titular paga 1,8 % mensual y el prestamista recibe 15 % anual. Remesas: la empresa paga 2,7 % mensual, el prestamista recibe 1,3 % y inkuby toma el resto.
            </p>
          </div>
          <div className="card reveal">
            <span className="pill">Comercios</span>
            <b>Tarjetas</b>
            <p>Interchange: una parte de cada compra que paga el comercio, no tú.</p>
          </div>
          <div className="card reveal">
            <span className="pill">Usuarios</span>
            <b>Suscripciones</b>
            <p>Plan Pro de US$20 al mes e Institucional a medida.</p>
          </div>
        </div>
      </div>
    </section>
    {/* FEES TABLE */}
    <section id="comisiones" style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="card reveal" style={{overflow: "hidden"}}>
          <div style={{padding: "26px 26px 6px"}}>
            <span className="eyebrow">Tabla de comisiones</span>
            <h3 style={{fontSize: "24px", fontWeight: "600", letterSpacing: "-.02em", marginTop: "8px"}}>Todo lo que cobramos, en un solo lugar.</h3>
          </div>
          <div className="tscroll">
            <table className="matrix">
              <thead>
                <tr>
                  <th>Concepto</th>
                  <th>Quién paga</th>
                  <th>Comisión</th>
                  <th>Cuándo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Fee de depósito</td>
                  <td>Usuario</td>
                  <td className="hl">1,5 %</td>
                  <td>Al cargar saldo (on-ramp)</td>
                </tr>
                <tr>
                  <td>Fee de retiro</td>
                  <td>Usuario</td>
                  <td className="hl">1,5 %</td>
                  <td>Al retirar a tu banco (off-ramp)</td>
                </tr>
                <tr>
                  <td>Cuota de administración</td>
                  <td>Participante</td>
                  <td className="hl">2 % anual</td>
                  <td>Mensual, sobre capital aportado</td>
                </tr>
                <tr>
                  <td>Success fee proyectos</td>
                  <td>Participante</td>
                  <td className="hl">20 %</td>
                  <td>Solo sobre excedente del 8 % anual</td>
                </tr>
                <tr>
                  <td>Comisión de desembolso</td>
                  <td>Proyecto</td>
                  <td className="hl">3 %</td>
                  <td>En cada tramo liberado</td>
                </tr>
                <tr>
                  <td>Mercado secundario</td>
                  <td>Vendedor</td>
                  <td className="hl">0,75 %</td>
                  <td>Por operación</td>
                </tr>
                <tr>
                  <td>inkuby Quant</td>
                  <td>Participante</td>
                  <td className="hl">30 % sobre tu 30 % + 50 % del excedente</td>
                  <td>
                    Solo después de que recibes 30 % en el año; el otro 50 % del excedente es bonus para la comunidad
                  </td>
                </tr>
                <tr>
                  <td>Remesas</td>
                  <td>Quien envía</td>
                  <td className="hl">Desde 1,2 %</td>
                  <td>Según el país, con mínimo por envío; la cotización es la del mercado, sin recargo</td>
                </tr>
                <tr>
                  <td>Revisión y lanzamiento de proyectos</td>
                  <td>Proyecto</td>
                  <td className="hl">US$15.000</td>
                  <td>
                    Al aplicar. Incluye el informe siempre y, si se aprueba, el lanzamiento completo; el 40 % se reparte en la comunidad Vox Populi
                  </td>
                </tr>
                <tr>
                  <td>Tarjeta</td>
                  <td>Comercio</td>
                  <td className="hl">Interchange</td>
                  <td>En cada compra</td>
                </tr>
                <tr>
                  <td>Crédito de la tarjeta</td>
                  <td>Titular</td>
                  <td className="hl">1,8 % mensual</td>
                  <td>Sobre lo usado: 15 % anual a prestamistas, 2,16 % al fondo de protección, 4,44 % a inkuby</td>
                </tr>
                <tr>
                  <td>Préstamos a empresas de remesas</td>
                  <td>Empresa de remesas</td>
                  <td className="hl">2,7 % mensual</td>
                  <td>1,3 % mensual a prestamistas; inkuby toma el 1,4 % restante</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <p className="note">
          Si un proyecto no alcanza su soft cap, devolvemos el 100 % de lo aportado, incluido el fee de depósito.
        </p>
      </div>
    </section>
    {/* END TO END EXAMPLE */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap split" style={{alignItems: "stretch"}}>
        <div className="card reveal" style={{padding: "30px"}}>
          <span className="eyebrow">Ejemplo de punta a punta</span>
          <h3 style={{fontSize: "26px", fontWeight: "600", letterSpacing: "-.02em", margin: "12px 0 10px"}}>Depositas US$10.000 en un proyecto a 3 años.</h3>
          <p style={{color: "var(--mute)", fontSize: "15px"}}>
            El proyecto devuelve 1,4 veces el capital, ya descontados sus gastos y la cuota de administración. Así se reparte cada dólar hasta que vuelve a tu banco.
          </p>
          <p style={{color: "var(--mute)", fontSize: "13px", marginTop: "22px"}}>Ejemplo ilustrativo. Un proyecto puede devolver menos de lo aportado.</p>
        </div>
        <div className="card fall reveal">
          <div className="row">
            <span className="k">1</span>
            <div>
              <b>Fee de depósito 1,5 %</b>
              <small>Quedan US$9.850 aportados</small>
            </div>
            <span className="v">− US$150</span>
          </div>
          <div className="row">
            <span className="k">2</span>
            <div>
              <b>Capital + 8 % anual × 3</b>
              <small>100 % para ti</small>
            </div>
            <span className="v">US$12.214</span>
          </div>
          <div className="row">
            <span className="k">3</span>
            <div>
              <b>Excedente US$1.576</b>
              <small>80 % tú · 20 % inkuby</small>
            </div>
            <span className="v">US$1.261 / US$315</span>
          </div>
          <div className="row">
            <span className="k">4</span>
            <div>
              <b>Fee de retiro 1,5 %</b>
              <small>Sobre US$13.475</small>
            </div>
            <span className="v">− US$202</span>
          </div>
          <div className="row hl">
            <span className="k">⇄</span>
            <div>
              <b>Llega a tu banco</b>
              <small>Ganancia neta de 32,7 % en 3 años</small>
            </div>
            <span className="v" style={{color: "var(--lime)", fontSize: "18px"}}>US$13.273</span>
          </div>
        </div>
      </div>
    </section>
    {/* CARD */}
    <section id="tarjeta" style={{paddingTop: "0"}}>
      <div className="wrap split">
        <div className="reveal">
          <span className="eyebrow">Cuenta y tarjeta</span>
          <h2>
            Tus dólares digitales,
            <br />
            en cualquier comercio.
          </h2>
          <p className="lead">
            Una cuenta en USDC y una tarjeta de débito física y virtual. Pagas en tu moneda local en millones de comercios, y tus comisiones de Vox Populi y tus ganancias llegan directo a tu saldo.
          </p>
          <ul className="checks">
            <li>Tarjeta virtual al instante y física a domicilio.</li>
            <li>Recarga con transferencia local, tarjeta o USDC.</li>
            <li>Sin cuota de manejo: ganamos el interchange que paga el comercio.</li>
            <li>Bloqueo, límites y notificaciones desde la app.</li>
          </ul>
          <div style={{display: "flex", gap: "12px", marginTop: "28px", flexWrap: "wrap"}}>
            <a href="/registro" className="btn btn-lime">Pedir mi tarjeta →</a>
          </div>
        </div>
        <div className="reveal">
          <div className="cards-stage">
            <div className="ccard lime">
              <span className="arcdeco"></span>
              <div className="row1">
                <svg width="34" height="34" viewBox="0 0 100 100">
                  <use href="#s-logo" color="#0a0b0c"></use>
                </svg>
                <span style={{fontSize: "12px", fontWeight: "600", letterSpacing: ".1em"}}>DÉBITO</span>
              </div>
              <div className="chipc"></div>
              <div className="num">•••• •••• •••• 4552</div>
              <div className="row3">
                <span>
                  TITULAR
                  <br />
                  <b>ANA PÉREZ</b>
                </span>
                <b style={{fontSize: "16px"}}>inkuby</b>
              </div>
            </div>
            <div className="ccard dark">
              <span className="arcdeco"></span>
              <div className="row1">
                <svg width="34" height="34" viewBox="0 0 100 100">
                  <use href="#s-logo" color="#d4ff1e"></use>
                </svg>
                <span style={{fontSize: "12px", fontWeight: "600", letterSpacing: ".1em", color: "var(--mute)"}}>VIRTUAL</span>
              </div>
              <div className="chipc" style={{opacity: ".0"}}></div>
              <div className="num">•••• •••• •••• 0917</div>
              <div className="row3">
                <span style={{color: "var(--mute)"}}>
                  TITULAR
                  <br />
                  <b style={{color: "var(--ink)"}}>ANA PÉREZ</b>
                </span>
                <b style={{fontSize: "16px"}}>inkuby</b>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap" style={{marginTop: "22px"}}>
        <div className="photo reveal" style={{backgroundImage: "url(assets/img/tarjeta.webp)", minHeight: "clamp(240px,40vw,460px)"}} role="img" aria-label="Pago con la tarjeta inkuby en un comercio"></div>
        <p className="note">Imagen ilustrativa. La tarjeta se emite a través de un socio emisor regulado.</p>
      </div>
    </section>
    {/* PAYMENTS */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Banca, pagos y tarjetas</span>
          <h2>
            El dinero entra, se mueve y sale.
            <br />
            En cada paso, simple.
          </h2>
        </div>
        <div className="paths">
          <div className="card path reveal">
            <span className="ic">↓</span>
            <h3>Fiat on-ramp</h3>
            <p>
              Carga saldo con transferencia local, tarjeta o USDC. Tu dinero se convierte a dólares digitales en segundos. Fee de depósito de 1,5 %.
            </p>
          </div>
          <div className="card path reveal">
            <span className="ic">↑</span>
            <h3>Fiat off-ramp</h3>
            <p>
              Retira a tu cuenta bancaria en tu moneda local. Ves el tipo de cambio antes de confirmar. Fee de retiro de 1,5 %.
            </p>
          </div>
          <a href="/remesas" className="card path reveal">
            <span className="ic">⇄</span>
            <h3>Remesas instantáneas</h3>
            <p>
              Envía dinero a otro país y llega en minutos, no en días. Desde 1,2 %, con el costo total a la vista.
            </p>
            <span className="go">Calcular mi envío →</span>
          </a>
          <div className="card path reveal">
            <span className="ic">▭</span>
            <h3>Cuenta y tarjeta</h3>
            <p>
              Cuenta en dólares digitales y tarjeta de débito para pagar en cualquier comercio. Ganamos el interchange que paga el comercio.
            </p>
          </div>
        </div>
      </div>
    </section>
    {/* FLOAT */}
    <section style={{paddingTop: "0"}}>
      <div className="wrap split">
        <div className="reveal">
          <span className="eyebrow">Saldo operativo</span>
          <h2>Por qué tus remesas llegan en minutos.</h2>
          <p className="lead">
            Para que un envío llegue al instante, alguien tiene que tener el dinero listo del otro lado. Mantenemos saldos operativos en cada país que pagamos y los reponemos después.
          </p>
          <ul className="checks">
            <li>Los saldos operativos se financian con capital propio de inkuby y de socios de liquidez.</li>
            <li>
              <b style={{color: "var(--ink)"}}>El dinero aportado en proyectos nunca se usa como saldo operativo.</b>
              {" Está en la garantía de cada ronda."}
            </li>
            <li>El saldo de tu tarjeta es tuyo, lo cargas tú y lo puedes retirar cuando quieras.</li>
          </ul>
        </div>
        <div className="card fall reveal">
          <div className="row">
            <span className="k">🇺🇸</span>
            <div>
              <b>Envías US$500 a Colombia</b>
              <small>Comisión 1,9 %: US$9,50 · cotización del mercado</small>
            </div>
            <span className="v">US$509,50</span>
          </div>
          <div className="row">
            <span className="k">⇄</span>
            <div>
              <b>Saldo operativo en Colombia</b>
              <small>Paga al instante en pesos</small>
            </div>
            <span className="v">≈ 2 min</span>
          </div>
          <div className="row hl">
            <span className="k">🇨🇴</span>
            <div>
              <b>Tu familia recibe</b>
              <small>Tipo de cambio mostrado antes de enviar</small>
            </div>
            <span className="v" style={{color: "var(--lime)"}}>en pesos</span>
          </div>
          <div className="row">
            <span className="k">↺</span>
            <div>
              <b>Reposición</b>
              <small>inkuby repone el saldo operativo en lote</small>
            </div>
            <span className="v">diario</span>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="card compliance reveal">
          <span className="pill">
            <span className="dot" style={{background: "var(--amber)", boxShadow: "0 0 10px var(--amber)"}}></span>
            {" Licencia MSB en trámite"}
          </span>
          <p>
            {"inkuby tiene en trámite su registro como "}
            <b>Money Services Business (MSB)</b>
            . Mientras se aprueba, remesas, rampas de dinero, cuentas y tarjetas se ofrecen a través de socios regulados en cada país. Disponibilidad sujeta a la regulación local.
          </p>
        </div>
      </div>
    </section>
    {/* CTA */}
    <section id="final" className="cta-end">
      <div className="wrap">
        <div className="card cta-card reveal">
          <span className="eyebrow">Sin letra pequeña</span>
          <h2>
            Ya sabes cómo ganamos.
            <br />
            <em>Ahora decide tú.</em>
          </h2>
          <p className="lead">
            Cuéntanos qué te interesa y te escribimos solo para eso, por el canal y con la frecuencia que elijas.
          </p>
          <div className="cta-row">
            <a href="/registro?goal=explorar" className="btn btn-lime btn-lg">Crear cuenta →</a>
            <a href="/negocio#comisiones" className="btn btn-ghost btn-lg">Ver todas las comisiones</a>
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
