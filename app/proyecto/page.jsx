// Generado desde se-pay-landing/proyecto.html por tools/html2jsx.py
export const metadata = {
  // La ficha se arma en el navegador con proyectos de ejemplo: no debe aparecer como oferta real.
  robots: { index: false, follow: true },
  title: "Proyecto — inkuby",
  description: "Ficha del proyecto: ronda, soft cap, hard cap, uso de fondos, hitos, contrato ERC-6960 y contabilidad.",
};

export default function Proyecto() {
  return (
    <main className="sub">
    <section className="pd">
      <div className="wrap" id="pd"></div>
    </section>
    {/* CTA */}
    <section id="final" className="cta-end">
      <div className="wrap">
        <div className="card cta-card reveal">
          <span className="eyebrow">Rondas con hard cap</span>
          <h2>
            Cuando llega al hard cap,
            <br />
            <em>la ronda se cierra.</em>
          </h2>
          <p className="lead">
            El límite está escrito en el contrato desde el primer día. Déjanos tu contacto y te avisamos cuando abra una ronda, sin compromiso de aportar.
          </p>
          <div className="cta-row">
            <a href="/registro?goal=proyectos" className="btn btn-lime btn-lg">Avisarme de esta ronda →</a>
            <a href="/proyectos" className="btn btn-ghost btn-lg">Ver otros proyectos</a>
          </div>
          <ul className="cta-trust">
            <li>Sin compromiso de aportar</li>
            <li>Identidad verificada por un proveedor KYC</li>
            <li>Tú eliges canal y frecuencia</li>
          </ul>
        </div>
      </div>
    </section>
    </main>
  );
}
