export default function Community() {
  return (
    <div className="comm" id="comm">
      <div className="comm-panel" id="comm-panel" role="dialog" aria-label="Comunidad inkuby">
        <div className="comm-h">
          <b>Únete a la comunidad</b>
          <small>Resuelve dudas y conoce a otros miembros de la red.</small>
        </div>
        <a className="comm-i wa" data-net="whatsapp" target="_blank" rel="noopener">
          <span className="comm-ic">✆</span>
          <span>
            <b>WhatsApp</b>
            <small>Canal de novedades y soporte</small>
          </span>
          <em>→</em>
        </a>
        <a className="comm-i dc" data-net="discord" target="_blank" rel="noopener">
          <span className="comm-ic">◈</span>
          <span>
            <b>Discord</b>
            <small>Comunidad, rangos y eventos</small>
          </span>
          <em>→</em>
        </a>
        <a className="comm-i tg" data-net="telegram" target="_blank" rel="noopener">
          <span className="comm-ic">➤</span>
          <span>
            <b>Telegram</b>
            <small>Anuncios de proyectos y rondas</small>
          </span>
          <em>→</em>
        </a>
      </div>
      <button className="comm-btn" id="comm-btn" aria-expanded="false" aria-controls="comm-panel" aria-label="Abrir comunidad">
        <span className="o">💬</span>
        <span className="c">✕</span>
        <em>Comunidad</em>
      </button>
    </div>
  );
}
