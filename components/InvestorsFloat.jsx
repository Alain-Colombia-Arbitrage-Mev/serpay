export default function InvestorsFloat() {
  return (
    <aside
      className="ik-inv-float"
      id="inv-float"
      role="complementary"
      aria-label="Aportes recientes"
      aria-hidden="true"
    >
      <div className="ik-if-bar">
        <div className="ik-if-ctrl">
          <button type="button" className="ik-if-btn" id="inv-prev" aria-label="Aporte anterior">‹</button>
          <button type="button" className="ik-if-btn ik-if-play" id="inv-play" aria-pressed="false">Pausar</button>
          <button type="button" className="ik-if-btn" id="inv-next" aria-label="Siguiente aporte">›</button>
          <button type="button" className="ik-if-btn ik-if-x" id="inv-close" aria-label="Ocultar la tarjeta">×</button>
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
          <b id="inv-name">Aportes recientes</b>
          <span id="inv-sub">Proyectos de la comunidad</span>
          <small id="inv-meta">Comunidad inkuby</small>
        </div>
      </article>
    </aside>
  );
}
