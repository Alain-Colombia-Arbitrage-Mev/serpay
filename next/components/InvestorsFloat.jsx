export default function InvestorsFloat() {
  return (
    <aside className="ik-inv-float" id="inv-float" role="complementary" aria-label="Nuevos inversionistas" hidden>
      <div className="ik-if-bar">
        <span className="ik-if-tag">
          <span className="dot"></span>
          {" Nuevos inversionistas "}
          <em>DEMO</em>
        </span>
        <div className="ik-if-ctrl">
          <button type="button" className="ik-if-btn" id="inv-prev" aria-label="Inversionista anterior">‹</button>
          <button type="button" className="ik-if-btn ik-if-play" id="inv-play" aria-pressed="false">Pausar</button>
          <button type="button" className="ik-if-btn" id="inv-next" aria-label="Siguiente inversionista">›</button>
          <button type="button" className="ik-if-btn ik-if-x" id="inv-close" aria-label="Ocultar la caja">×</button>
        </div>
      </div>
      <article className="ik-if-card" id="inv-card">
        <span className="ik-if-av">
          <em id="inv-ini" hidden></em>
          <img id="inv-photo" alt="" width="60" height="60" loading="lazy" decoding="async" />
          <i>
            <img id="inv-flag" alt="" width="24" height="24" loading="lazy" decoding="async" />
          </i>
        </span>
        <div className="ik-if-b">
          <b id="inv-name">Nuevos inversionistas</b>
          <span id="inv-sub">Aportes a proyectos reales</span>
          <small id="inv-meta">Comunidad inkuby</small>
        </div>
      </article>
    </aside>
  );
}
