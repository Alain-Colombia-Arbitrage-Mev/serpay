// Buscador del sitio. Lo abre assets/app.js (botón de la barra, menú móvil o Ctrl+K).
export default function SearchBox() {
  return (
    <div className="ik-search" id="srch" role="dialog" aria-modal="true" aria-label="Buscar en inkuby">
      <div className="ik-search-box">
        <label>
          <span aria-hidden="true">⌕</span>
          <input type="search" placeholder="Buscar páginas" aria-label="Buscar páginas" autoComplete="off" />
          <kbd>Esc</kbd>
        </label>
        <div className="ik-search-res" />
      </div>
    </div>
  );
}
