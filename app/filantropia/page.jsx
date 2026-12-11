import DonationForm from '@/components/DonationForm';
import VideoPlayer from '@/components/VideoPlayer';

// Generado desde se-pay-landing/filantropia.html por tools/html2jsx.py
export const metadata = {
  title: "Filantropía — inkuby",
  description: "Donaciones para SER ESPECIAL (Brasil): inkuby recauda con NOWPayments y transfiere el importe a la asociación.",
};

export default function Filantropia() {
  return (
    <main>
    <section className="ik-sec petrol ik-fhero" style={{padding: "0"}}>
      <div className="wrap ik-fhero-in">
        <div>
          <span className="k">Filantropía en Brasil</span>
          <h1>
            Educación y
            <br />
            empleo digno
          </h1>
        </div>
        <p className="r">
          En Brasil, inkuby colabora con Ser Especial, una asociación sin fines de lucro fundada en 2002 que ofrece <b>oportunidades profesionales a personas con capacidades reducidas</b>. Ahora puedes donar desde aquí: inkuby recauda el aporte con NOWPayments y lo transfiere a la asociación.
        </p>
      </div>
    </section>
    <section className="ik-sec" style={{padding: "56px 0 24px"}}>
      <div className="wrap">
        <span className="ik-kicker">Conoce su trabajo</span>
        <div className="mt-6 grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="mx-auto w-full max-w-[340px]">
            <VideoPlayer
              src="https://pub-6ced3f181a69453faa39a33f1c190a0f.r2.dev/marketing/videos/9803ee6b-fc10-4b11-9a2d-976f8facf98e/video-746955f2-8073-49b1-9550-18e056dd5623.mp4"
              poster="https://pub-6ced3f181a69453faa39a33f1c190a0f.r2.dev/marketing/media/9803ee6b-fc10-4b11-9a2d-976f8facf98e/banner-9a9d876e-d217-42e1-bb8a-237c0791c0c9.png"
              title="Vídeo de SER ESPECIAL"
            />
            <p className="mt-3 text-center text-[12px] text-muted">Vídeo de SER ESPECIAL</p>
          </div>
          <div>
            <h2 className="ik-h2" style={{fontSize: "clamp(30px,3.4vw,42px)", marginTop: "4px", textAlign: "left"}}>Oportunidades reales para personas con capacidades reducidas.</h2>
            <p className="mt-4 text-[16px] leading-relaxed" style={{color: "var(--ik-soft)", maxWidth: "560px"}}>
              SER ESPECIAL es una asociación sin fines de lucro fundada en 2002 en Brasil. Forma a personas con discapacidad, las prepara para entrevistas y acompaña a trabajadores y empresas después de la contratación.
            </p>
            <ul className="mt-5 grid list-none gap-2 pl-0 text-[15px]" style={{color: "var(--ik-soft)"}}>
              <li>✓ Formación y preparación para entrevistas.</li>
              <li>✓ Búsqueda de empleo y acompañamiento en la contratación.</li>
              <li>✓ Apoyo continuo a la persona y a la empresa.</li>
              <li>✓ Tu donación se transfiere íntegramente a la asociación.</li>
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#donar" className="btn btn-lime">Donar a SER ESPECIAL <span className="arrow">→</span></a>
              <span className="text-[13px] text-muted">Aceptamos desde US$5 con NOWPayments.</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="ik-sec inset" id="donar" style={{padding: "64px 0", scrollMarginTop: "96px"}}>
      <div className="wrap ik-donate">
        <div>
          <span className="ik-kicker" style={{color: "var(--ik-text)"}}>Ser Especial · Brasil</span>
          <h2>
            Quiero hacer
            <br />
            una donación
          </h2>
          <p className="ik-p" style={{fontSize: "17px", maxWidth: "500px"}}>
            Ser Especial prepara a personas con discapacidad para entrevistas y acompaña a trabajadores y empresas después de la contratación. Elige un importe y dona en cripto: el 100 % del aporte se transfiere a la asociación.
          </p>
          <p style={{marginTop: "22px"}}>
            <a className="ik-link" data-se="site" href="#" target="_blank" rel="noopener">Conocer la asociación ↗</a>
          </p>
        </div>
        <DonationForm />
      </div>
    </section>
    <section className="ik-sec" style={{padding: "64px 0"}}>
      <div className="wrap">
        <h2 className="ik-h2" style={{fontSize: "clamp(34px,3.6vw,44px)"}}>Otras formas de participar</h2>
        <div className="ik-ways">
          <div>
            <span className="ic">▦</span>
            <b>Compartir oportunidades</b>
            <p>
              Difunde las vacantes de Ser Especial entre personas que buscan empleo y organizaciones de tu comunidad.
            </p>
            <p style={{marginTop: "12px"}}>
              <a className="ik-link" data-se="jobs" href="#" target="_blank" rel="noopener" style={{fontSize: "15px"}}>Ver oportunidades de empleo ↗</a>
            </p>
          </div>
          <div>
            <span className="ic">◫</span>
            <b>Aportar conocimientos</b>
            <p>
              Propón a la ONG un taller, una mentoría o una práctica de entrevistas en el área que conoces.
            </p>
          </div>
          <div>
            <span className="ic">◇</span>
            <b>Colaborar desde tu empresa</b>
            <p>
              Si tu empresa tiene una vacante o puede aportar recursos para la formación, conversa con Ser Especial sobre cómo colaborar.
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="ik-talk">
      <div className="wrap">
        <b>Habla con Ser Especial</b>
        <a className="ik-link" data-se="site" href="#" target="_blank" rel="noopener">Visitar el sitio oficial de la ONG ↗</a>
      </div>
    </section>
    </main>
  );
}
