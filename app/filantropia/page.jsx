import DonationForm from '@/components/DonationForm';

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
    <section className="ik-sec" style={{padding: "48px 0 8px"}}>
      <div className="wrap">
        <span className="ik-kicker">Conoce su trabajo</span>
        <h2 className="ik-h2" style={{fontSize: "clamp(30px,3.4vw,42px)", marginTop: "10px"}}>Oportunidades reales para personas con capacidades reducidas.</h2>
        <div style={{marginTop: "22px", borderRadius: "18px", overflow: "hidden", border: "1px solid var(--ik-line)", background: "#000"}}>
          <video
            controls
            playsInline
            preload="metadata"
            style={{display: "block", width: "100%", maxHeight: "520px"}}
            src="https://pub-6ced3f181a69453faa39a33f1c190a0f.r2.dev/WhatsApp%20Video%202026-12-01%20at%2011.06.27%20AM.mp4"
          />
        </div>
        <p style={{marginTop: "10px", fontSize: "13px", color: "var(--ik-soft)"}}>Vídeo de SER ESPECIAL · alojado en el bucket público <b>inkuby-marketing</b>.</p>
      </div>
    </section>
    <section className="ik-sec inset" style={{padding: "64px 0"}}>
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
