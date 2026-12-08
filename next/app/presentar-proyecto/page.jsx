// Generado desde se-pay-landing/presentar-proyecto.html por tools/html2jsx.py
export const metadata = {
  title: "Presentar proyecto — inkuby",
  description: "Presenta tu plan de crecimiento: evaluación, informe de validación, tokenización y difusión a 300.000 inversionistas. Pago único de US$15.000 en cripto con NOWPayments.",
};

export default function PresentarProyecto() {
  return (
    <main>
    {/* HERO */}
    <section className="ik-phero">
      <div className="wrap ik-phero-in">
        <div>
          <h1>Presenta tu plan de crecimiento</h1>
          <p className="ik-p">
            ¿Qué cambiaría en tu negocio si consiguieras el capital? Primero escuchamos tu plan. Después validamos contigo las cifras y acordamos cómo presentar tu proyecto a nuestra red privada.
          </p>
          <div className="ik-hero-ctas">
            <a href="#solicitud" className="btn btn-lime btn-lg">
              {"Empezar la solicitud "}
              <span className="arrow">→</span>
            </a>
          </div>
        </div>
        <div className="ik-phero-img" role="img" aria-label="Equipo fundador revisando su plan"></div>
      </div>
    </section>
    <section className="ik-band" aria-label="Lo que incluye">
      <div className="wrap ik-band-in">
        <div>
          <b>300.000</b>
          <strong>Inversionistas</strong>
          <span>Red cerrada a la que presentamos tu proyecto.</span>
        </div>
        <div>
          <b>12 al año</b>
          <strong>Campañas de difusión</strong>
          <span>Invitaciones para visitar tu sitio o conocer la demo.</span>
        </div>
        <div>
          <b>60 días</b>
          <strong>Visibilidad en el catálogo</strong>
          <span>Apareces como proyecto destacado o recomendado.</span>
        </div>
      </div>
    </section>
    {/* CÓMO TRABAJAMOS */}
    <section className="ik-sec white" style={{padding: "48px 0 64px"}}>
      <div className="wrap ik-work">
        <div className="ik-work-steps">
          <h2>Cómo trabajamos contigo</h2>
          <div className="ik-wstep">
            <span className="n">01</span>
            <div>
              <b>Escuchamos tu proyecto</b>
              <p>Cuéntanos qué haces, a quién atiendes y qué te permitiría lograr la inversión.</p>
            </div>
          </div>
          <div className="ik-wstep">
            <span className="n">02</span>
            <div>
              <b>Validamos contigo los datos de la ronda</b>
              <p>
                Verificamos la documentación de la empresa, los supuestos de la ronda, los riesgos y el destino de los fondos. Plasmamos los hallazgos y las recomendaciones en el informe.
              </p>
            </div>
          </div>
          <div className="ik-wstep">
            <span className="n">03</span>
            <div>
              <b>Tokenizamos el activo</b>
              <p>
                Acordamos contigo qué representa el token y cuáles son sus reglas. Según ese diseño, emitimos el activo en Ethereum o en Bitcoin. Los activos compatibles en Bitcoin pueden transferirse por Lightning Network.
              </p>
            </div>
          </div>
          <div className="ik-wstep">
            <span className="n">04</span>
            <div>
              <b>Llevamos inversionistas a conocer tu producto</b>
              <p>
                Presentamos el proyecto por los canales autorizados y dirigimos a los interesados a tu sitio, catálogo o demo para que conozcan el producto de primera mano.
              </p>
            </div>
          </div>
        </div>
        <aside className="ik-price" aria-label="Tarifa">
          <div className="ik-price-top">
            <small>Pago único por proyecto</small>
            <span className="big">US$15.000</span>
            <b>Recibes un informe de validación</b>
            <p>
              El informe reúne las cifras que revisamos contigo, los riesgos identificados y los pasos acordados para preparar el lanzamiento.
            </p>
          </div>
          <div className="ik-price-body">
            <h3>¿Cómo pasamos de la idea al lanzamiento?</h3>
            <p>
              Tu equipo conoce el negocio. El nuestro te acompaña para que la ronda refleje lo que necesitas y puedas explicar cómo usarás el capital.
            </p>
            <dl>
              <div>
                <dt>Primero, te escuchamos</dt>
                <dd>Conversamos sobre tu producto, tus clientes y lo que quieres financiar.</dd>
              </div>
              <div>
                <dt>Aclaramos lo que falte</dt>
                <dd>
                  Si un dato necesita respaldo o una cifra requiere ajuste, te explicamos qué falta y lo revisamos contigo.
                </dd>
              </div>
              <div>
                <dt>Acordamos el inicio</dt>
                <dd>
                  Con la información validada, acordamos el plan de lanzamiento. El pago incluye la tokenización, 12 campañas al año y 60 días de visibilidad destacada.
                </dd>
              </div>
            </dl>
          </div>
          <div className="ik-price-cta">
            <a href="#solicitud" className="btn btn-petrol">
              {"Presentar mi proyecto "}
              <span className="arrow">→</span>
            </a>
          </div>
        </aside>
      </div>
    </section>
    {/* SOLICITUD */}
    <section className="ik-sec ik-apply" id="solicitud" style={{padding: "56px 0 80px"}}>
      <div className="wrap ik-apply-grid">
        <div>
          {/* Estado del pago (al volver de NOWPayments) */}
          <div className="ik-review" id="lf-status" hidden>
            <span className="ik-kicker">
              {"Solicitud "}
              <span id="lf-st-id" className="mono"></span>
            </span>
            <h2 id="lf-st-title">Estamos confirmando tu pago</h2>
            <div className="ik-status wait" id="lf-st-box">
              <span className="ic">
                <span className="ik-spin"></span>
              </span>
              <div>
                <b id="lf-st-head">Esperando la confirmación de la red</b>
                <p id="lf-st-text">
                  NOWPayments nos avisa cuando la transacción se confirma en la blockchain. Puede tardar unos minutos; esta página se actualiza sola.
                </p>
              </div>
            </div>
            <div className="ik-btns" style={{justifyContent: "flex-start"}}>
              <a id="lf-st-pay" className="btn btn-lime" hidden>
                {"Volver a la factura "}
                <span className="arrow">↗</span>
              </a>
              <button type="button" className="btn btn-ghost" id="lf-st-new">Nueva solicitud</button>
            </div>
          </div>
          <form className="ik-form" id="lf-form" noValidate>
            <input type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{position: "absolute", left: "-9999px"}} />
            <fieldset>
              <legend>Contacto y proyecto</legend>
              <div className="ik-row">
                <div className="ik-field">
                  <label htmlFor="lf-name">Nombre y apellido</label>
                  <input id="lf-name" name="name" autoComplete="name" required />
                </div>
                <div className="ik-field">
                  <label htmlFor="lf-email">Email</label>
                  <input id="lf-email" name="email" type="email" autoComplete="email" required />
                </div>
              </div>
              <div className="ik-row">
                <div className="ik-field">
                  <label htmlFor="lf-phone">WhatsApp</label>
                  <input id="lf-phone" name="phone" type="tel" autoComplete="tel" placeholder="+57 300 000 0000" required />
                </div>
                <div className="ik-field">
                  <label htmlFor="lf-project">Nombre del proyecto</label>
                  <input id="lf-project" name="project" required />
                </div>
              </div>
              <div className="ik-field">
                <label htmlFor="lf-url">
                  {"Sitio web, catálogo o demo "}
                  <span className="opt">(opcional)</span>
                </label>
                <input id="lf-url" name="url" type="url" placeholder="https://" />
              </div>
              <div className="ik-field">
                <label htmlFor="lf-pitch">¿Qué haces y qué te permitiría lograr la inversión?</label>
                <textarea id="lf-pitch" name="pitch" rows="3" required></textarea>
              </div>
            </fieldset>
            <fieldset>
              <legend>Empresa y representación legal</legend>
              <div className="ik-row">
                <div className="ik-field">
                  <label htmlFor="lf-company">Razón social</label>
                  <input id="lf-company" name="company" autoComplete="organization" required />
                </div>
                <div className="ik-field">
                  <label htmlFor="lf-taxid">Identificación fiscal o registral</label>
                  <input id="lf-taxid" name="taxid" placeholder="Tipo y número de registro" required />
                </div>
              </div>
              <div className="ik-row">
                <div className="ik-field">
                  <label htmlFor="lf-city">Ciudad o región del proyecto</label>
                  <input id="lf-city" name="city" required />
                </div>
                <div className="ik-field">
                  <label htmlFor="lf-legal">Representante legal</label>
                  <input id="lf-legal" name="legal" required />
                </div>
              </div>
            </fieldset>
            <fieldset>
              <legend>Métricas y liquidez</legend>
              <div className="ik-field">
                <label htmlFor="lf-kpis">Indicadores del proyecto</label>
                <textarea id="lf-kpis" name="kpis" rows="3" placeholder="Para cada indicador, incluye nombre, valor, unidad y período. Por ejemplo: ventas mensuales, clientes activos o producción."></textarea>
              </div>
              <div className="ik-row">
                <div className="ik-field">
                  <label htmlFor="lf-cash">Efectivo disponible (USD)</label>
                  <input id="lf-cash" name="cash" inputMode="decimal" />
                </div>
                <div className="ik-field">
                  <label htmlFor="lf-burn">Consumo neto mensual (USD)</label>
                  <input id="lf-burn" name="burn" inputMode="decimal" />
                </div>
              </div>
              <p className="ik-help">
                Resta a las salidas mensuales de efectivo las entradas operativas. Si entra más dinero del que sale, introduce un valor negativo.
              </p>
              <div className="ik-runway" aria-live="polite">
                <small>Runway estimado</small>
                <b id="lf-runway">Completa los dos importes.</b>
                <a href="#" id="lf-runway-how">Cómo se calcula</a>
                <p id="lf-runway-exp" className="ik-help" style={{margin: "8px 0 0"}} hidden>
                  Runway = efectivo disponible ÷ consumo neto mensual. Indica cuántos meses puede operar el proyecto con el efectivo actual si nada cambia.
                </p>
              </div>
            </fieldset>
            <fieldset>
              <legend>Condiciones de la ronda</legend>
              <div className="ik-row">
                <div className="ik-field">
                  <label htmlFor="lf-soft">Mínimo de captación · soft cap (USD)</label>
                  <input id="lf-soft" name="softcap" inputMode="decimal" required />
                </div>
                <div className="ik-field">
                  <label htmlFor="lf-hard">Máximo de captación · hard cap (USD)</label>
                  <input id="lf-hard" name="hardcap" inputMode="decimal" required />
                </div>
              </div>
              <div className="ik-row">
                <div className="ik-field">
                  <label htmlFor="lf-val">Valor esperado del proyecto (USD)</label>
                  <input id="lf-val" name="valuation" inputMode="decimal" />
                </div>
                <div className="ik-field">
                  <label htmlFor="lf-hz">Horizonte de esa valoración (meses)</label>
                  <input id="lf-hz" name="horizon" inputMode="numeric" />
                </div>
              </div>
              <div className="ik-field">
                <label htmlFor="lf-use">Destino de los fondos</label>
                <textarea id="lf-use" name="use" rows="3" placeholder="Por ejemplo: 60 % equipos, 25 % obra, 15 % capital de trabajo."></textarea>
              </div>
            </fieldset>
            <fieldset>
              <legend>Revisión y pago</legend>
              <label className="ik-check">
                <input type="checkbox" name="accept_terms" required />
                <span>
                  Confirmo que la información es correcta y que represento a la empresa o tengo autorización para presentarla.
                </span>
              </label>
              <label className="ik-check">
                <input type="checkbox" name="accept_fee" required />
                <span>
                  Entiendo que la tarifa de US$15.000 cubre la evaluación y el informe de validación, y que el lanzamiento depende de su resultado.
                </span>
              </label>
              <label className="ik-check">
                <input type="checkbox" name="accept_contact" />
                <span>Acepto que inkuby me contacte por email y WhatsApp sobre esta solicitud.</span>
              </label>
              <div className="ik-err" id="lf-err" role="alert" hidden></div>
              <div className="ik-submit">
                <small>Podrás revisar la solicitud antes de abrir la factura.</small>
                <button className="btn btn-petrol btn-lg" type="submit">
                  {"Revisar solicitud "}
                  <span className="arrow">→</span>
                </button>
              </div>
            </fieldset>
          </form>
          {/* Revisión antes de pagar */}
          <div className="ik-review" id="lf-review" hidden>
            <span className="ik-kicker">Paso final</span>
            <h2>Revisa tu solicitud</h2>
            <p className="ik-p" style={{fontSize: "16px"}}>
              Al continuar abriremos una factura de NOWPayments. Eliges la criptomoneda allí y el importe se calcula al tipo de cambio del momento.
            </p>
            <dl id="lf-sum"></dl>
            <div className="ik-total">
              <span>Total a pagar</span>
              <b>US$15.000</b>
            </div>
            <div className="ik-err" id="lf-err2" role="alert" hidden></div>
            <div className="ik-btns" style={{justifyContent: "flex-start"}}>
              <button type="button" className="btn btn-lime btn-lg" id="lf-pay">
                {"Pagar con cripto "}
                <span className="arrow">↗</span>
              </button>
              <button type="button" className="btn btn-ghost btn-lg" id="lf-edit">Editar datos</button>
            </div>
          </div>
        </div>
        <aside className="ik-side" aria-label="Qué pasa después">
          <dl>
            <div>
              <dt>Si se solicitan cambios</dt>
              <dd>El informe identifica los ajustes para presentar una propuesta revisada.</dd>
            </div>
            <div>
              <dt>Si se rechaza</dt>
              <dd>
                Recibes el informe con los motivos y las recomendaciones. Puedes mejorar el proyecto y volver a presentarlo.
              </dd>
            </div>
            <div>
              <dt>Si se aprueba</dt>
              <dd>
                Preparamos la ronda y tokenizamos el activo en Ethereum o en Bitcoin, según el diseño aprobado. Lightning Network permite transferir activos compatibles en Bitcoin.
              </dd>
            </div>
          </dl>
          <details>
            <summary>Difusión incluida tras la aprobación</summary>
            <ul>
              <li>Presentación a la red de 300.000 inversionistas.</li>
              <li>12 campañas de difusión al año.</li>
              <li>60 días de visibilidad destacada en el catálogo.</li>
            </ul>
          </details>
          <div className="pay">
            <b>Pago con NOWPayments</b>
            <p>
              Podrás revisar la solicitud antes de abrir la factura. Paga con la criptomoneda que prefieras.
            </p>
            <div className="ik-coins">
              <span>USDT</span>
              <span>USDC</span>
              <span>BTC</span>
              <span>ETH</span>
              <span>+300</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
    </main>
  );
}
