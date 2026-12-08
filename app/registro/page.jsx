// Generado desde se-pay-landing/registro.html por tools/html2jsx.py
export const metadata = {
  title: "Empieza en 2 minutos — inkuby",
  description: "Cuéntanos qué te interesa y cómo quieres que te contactemos. Sin compromiso.",
};

export default function Registro() {
  return (
    <main className="sub">
    {/* ONBOARDING */}
    <section className="ob-sec">
      <div className="wrap ob-grid">
        <aside className="ob-side">
          <span className="pill">
            <span className="dot"></span>
            {" 3 pasos · 2 minutos"}
          </span>
          <h1 className="ob-title">
            Empieza por lo que
            <br />
            <em>te importa a ti.</em>
          </h1>
          <p className="lead">
            No te vamos a llenar de mensajes. Nos dices qué te interesa, por dónde y cada cuánto quieres saber de nosotros, y solo te escribimos para eso.
          </p>
          <ul className="ob-promise">
            <li>
              <b>Tú eliges el canal</b>
              <span>WhatsApp, email o los dos.</span>
            </li>
            <li>
              <b>Tú eliges la frecuencia</b>
              <span>Solo cuando haya algo para ti, o un resumen semanal.</span>
            </li>
            <li>
              <b>Te vas cuando quieras</b>
              <span>Un mensaje y dejamos de escribirte.</span>
            </li>
            <li>
              <b>Sin compromiso</b>
              <span>Registrarte no te obliga a aportar ni a comprar nada.</span>
            </li>
          </ul>
        </aside>
        <div className="card ob-card" id="ob">
          <div className="ob-progress">
            <i id="ob-bar"></i>
          </div>
          <div className="ob-steps-h">
            <span id="ob-step-label">Paso 1 de 3</span>
            <button type="button" className="ob-back" id="ob-back" hidden>← Atrás</button>
          </div>
          <p className="ob-ctx" id="ob-context" hidden></p>
          {/* Paso 1 */}
          <div className="ob-step" data-step="1">
            <h2>¿Qué te gustaría hacer primero?</h2>
            <div className="ob-options" id="ob-goals">
              <button type="button" data-goal="proyectos">
                <span>▦</span>
                <b>Participar en proyectos</b>
                <small>Energía, logística, apps y más, con contabilidad abierta.</small>
              </button>
              <button type="button" data-goal="quant">
                <span>⌁</span>
                <b>Activar inkuby Quant</b>
                <small>Trading algorítmico cripto desde tu propia Safe.</small>
              </button>
              <button type="button" data-goal="credito">
                <span>%</span>
                <b>Prestar y ganar intereses</b>
                <small>Tarjeta inkuby (15 % anual) o empresas de remesas (1,3 % mensual).</small>
              </button>
              <button type="button" data-goal="vox">
                <span>⇄</span>
                <b>Ganar con Vox Populi</b>
                <small>Recomienda y compra, sin aportar.</small>
              </button>
              <button type="button" data-goal="tarjeta">
                <span>▭</span>
                <b>Tarjeta y remesas</b>
                <small>Cuenta en dólares digitales, tarjeta y envíos.</small>
              </button>
              <button type="button" data-goal="financiar">
                <span>◆</span>
                <b>Financiar mi proyecto</b>
                <small>Tokeniza tu proyecto o lanza una campaña.</small>
              </button>
              <button type="button" data-goal="explorar" className="wide">
                <span>◎</span>
                <b>Primero quiero entender cómo funciona</b>
                <small>Te enviamos lo esencial, sin prisa.</small>
              </button>
            </div>
          </div>
          {/* Paso 2 */}
          <div className="ob-step" data-step="2" hidden>
            <h2 id="ob-q2">¿Con cuánto te gustaría empezar?</h2>
            <p className="ob-hint">Solo para mostrarte lo que tiene sentido para ti. Puedes cambiarlo después.</p>
            <div className="ob-options single" id="ob-amounts"></div>
          </div>
          {/* Paso 3 */}
          <form className="ob-step" data-step="3" id="ob-form" hidden noValidate>
            <h2>¿Cómo quieres que te contactemos?</h2>
            <div className="fields">
              <div className="field">
                <label htmlFor="ob-name">Nombre</label>
                <input id="ob-name" name="name" autoComplete="given-name" placeholder="Tu nombre" required />
              </div>
              <div className="field">
                <label htmlFor="ob-email">Email</label>
                <input id="ob-email" name="email" type="email" autoComplete="email" placeholder="tu@email.com" required />
              </div>
              <div className="field">
                <label htmlFor="ob-wa">WhatsApp</label>
                <div className="wa">
                  <select name="cc" aria-label="Código de país">
                    <option value="+57">🇨🇴 +57</option>
                    <option value="+52">🇲🇽 +52</option>
                    <option value="+54">🇦🇷 +54</option>
                    <option value="+56">🇨🇱 +56</option>
                    <option value="+51">🇵🇪 +51</option>
                    <option value="+593">🇪🇨 +593</option>
                    <option value="+502">🇬🇹 +502</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+34">🇪🇸 +34</option>
                    <option value="+58">🇻🇪 +58</option>
                    <option value="+1809">🇩🇴 +1 809</option>
                  </select>
                  <input id="ob-wa" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="300 123 4567" required />
                </div>
              </div>
              <div className="field">
                <label>¿Por dónde prefieres?</label>
                <div className="ob-chips" data-name="channel">
                  <button type="button" data-v="whatsapp" className="on">WhatsApp</button>
                  <button type="button" data-v="email">Email</button>
                  <button type="button" data-v="ambos">Los dos</button>
                </div>
              </div>
              <div className="field">
                <label>¿Cada cuánto?</label>
                <div className="ob-chips" data-name="frequency">
                  <button type="button" data-v="relevante" className="on">Solo cuando haya algo para mí</button>
                  <button type="button" data-v="semanal">Resumen semanal</button>
                </div>
              </div>
              <label className="chk">
                <input type="checkbox" name="consent_contact" required />
                <span>
                  {"Acepto la "}
                  <a href="#">política de privacidad</a>
                  {" y que inkuby me contacte por el canal y con la frecuencia que elegí."}
                </span>
              </label>
              <label className="chk">
                <input type="checkbox" name="consent_marketing" />
                <span>Avísame también cuando abra una ronda nueva (opcional).</span>
              </label>
              <input type="text" name="website" className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" />
              <p className="err" hidden></p>
              <button className="btn btn-lime" type="submit" style={{justifyContent: "center", width: "100%"}}>Listo, quiero empezar →</button>
              <small className="fine">Participar implica riesgo. Registrarte no te obliga a aportar.</small>
            </div>
          </form>
          {/* Final */}
          <div className="ob-step ob-done" data-step="4" hidden>
            <div className="ok-ic">⇄</div>
            <h2>
              {"Bienvenido, "}
              <span id="ob-done-name"></span>
              .
            </h2>
            <p id="ob-done-text"></p>
            <div className="ob-next" id="ob-next"></div>
            <small className="ok-demo" id="ob-demo" hidden>Modo demostración: en esta vista local el formulario no se envía.</small>
          </div>
        </div>
      </div>
    </section>
    <section style={{paddingTop: "0"}}>
      <div className="wrap">
        <div className="steps" style={{gridTemplateColumns: "repeat(3,1fr)"}}>
          <div className="card step reveal">
            <span className="n">01</span>
            <h3>Te escribimos una vez</h3>
            <p>Por el canal que elegiste, con tu acceso y el siguiente paso según lo que te interesa.</p>
          </div>
          <div className="card step reveal">
            <span className="n">02</span>
            <h3>Verificas tu identidad</h3>
            <p>Solo cuando decidas aportar o retirar. Documento y selfie desde el celular.</p>
          </div>
          <div className="card step reveal">
            <span className="n">03</span>
            <h3>Decides con los números</h3>
            <p>Contabilidad, riesgos y calculadora de cada proyecto antes de mover un dólar.</p>
          </div>
        </div>
      </div>
    </section>
    </main>
  );
}
