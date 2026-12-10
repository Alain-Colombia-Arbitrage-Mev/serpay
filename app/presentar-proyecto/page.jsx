import ListingForm from '@/components/portal/ListingForm';
import BentoPlans from '@/components/pricing/BentoPlans';
import { PlanProvider } from '@/components/portal/plan-context';

export const metadata = {
  title: 'Presentar proyecto — inkuby',
  description:
    'Presenta tu proyecto en 3 pasos: evaluación, informe de validación, tokenización y difusión a la red. Fee de ingreso según el capital objetivo (Starter $5.000, Growth $15.000, Enterprise $20.000).',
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
                {'Empezar la solicitud '}
                <span className="arrow">→</span>
              </a>
              <a href="#costos" className="btn btn-ghost btn-lg">Ver costos</a>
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
            <span>Invitaciones para visitar tu sitio o conocer el producto.</span>
          </div>
          <div>
            <b>60 días</b>
            <strong>Visibilidad en el catálogo</strong>
            <span>Apareces como proyecto destacado o recomendado.</span>
          </div>
        </div>
      </section>

      <PlanProvider>
      {/* COSTOS · TARJETAS BENTO */}
      <section className="ik-sec white" id="costos" style={{ padding: '56px 0 64px' }}>
        <div className="wrap">
          <p className="ik-kicker">Costos de ingreso</p>
          <h2 style={{ marginTop: '10px' }}>Un fee de entrada según el tamaño.</h2>
          <p className="ik-p" style={{ marginTop: '10px', maxWidth: '620px' }}>
            La diferencia es solo el volumen de capital objetivo.
          </p>
          <div className="mt-8">
            <BentoPlans />
          </div>
        </div>
      </section>

      {/* CÓMO TRABAJAMOS */}
      <section className="ik-sec white" style={{ padding: '48px 0 64px' }}>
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
                <b>Validamos las cifras</b>
                <p>Revisamos el plan contigo y te decimos qué falta antes de presentarlo a la red.</p>
              </div>
            </div>
            <div className="ik-wstep">
              <span className="n">03</span>
              <div>
                <b>Acordamos el lanzamiento</b>
                <p>Tokenización, campañas y visibilidad destacada en el catálogo.</p>
              </div>
            </div>
          </div>
          <aside className="ik-price" aria-label="Qué incluye el fee">
            <div className="ik-price-top">
              <small>Pago único por proyecto</small>
              <span className="big">Según capital</span>
              <b>Incluye evaluación, tokenización y difusión</b>
            </div>
            <div className="ik-price-body">
              <h3>Qué incluye tu fee</h3>
              <dl>
                <div>
                  <dt>Informe de validación</dt>
                  <dd>Las cifras revisadas, los riesgos identificados y los pasos acordados.</dd>
                </div>
                <div>
                  <dt>Tokenización</dt>
                  <dd>Preparación del activo en Ethereum o Bitcoin, según el diseño aprobado.</dd>
                </div>
                <div>
                  <dt>Difusión incluida</dt>
                  <dd>Presentación a la red, 12 campañas al año y 60 días de visibilidad destacada.</dd>
                </div>
              </dl>
            </div>
            <div className="ik-price-cta">
              <a href="#solicitud" className="btn btn-petrol">
                {'Presentar mi proyecto '}
                <span className="arrow">→</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* SOLICITUD */}
      <section className="ik-sec ik-apply" id="solicitud" style={{ padding: '56px 0 80px' }}>
        <div className="wrap ik-apply-grid">
          <ListingForm />
          <aside className="ik-side" aria-label="Qué pasa después">
            <dl>
              <div>
                <dt>Si se solicitan cambios</dt>
                <dd>El informe identifica los ajustes para presentar una propuesta revisada.</dd>
              </div>
              <div>
                <dt>Si se rechaza</dt>
                <dd>Recibes el informe con los motivos y las recomendaciones. Puedes mejorar el proyecto y volver a presentarlo.</dd>
              </div>
              <div>
                <dt>Si se aprueba</dt>
                <dd>Preparamos la ronda y tokenizamos el activo en Ethereum o en Bitcoin, según el diseño aprobado.</dd>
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
              <p>El importe se calcula con tu capital objetivo. Paga con la criptomoneda que prefieras.</p>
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
      </PlanProvider>
    </main>
  );
}
