'use client';

// Navegación principal. Los enlaces son <a> (recarga completa) para que los
// scripts de página (assets/app.js) se inicialicen igual que en el sitio original.
import { usePathname } from 'next/navigation';
import { urbanist } from '@/lib/fonts';
import { NAV_GROUPS, NAV_SIMPLE } from '@/lib/nav-data';

const LANGS = [
  ['es', '🇪🇸', 'Español'],
  ['en', '🇺🇸', 'English'],
  ['hi', '🇮🇳', 'हिन्दी'],
  ['pt', '🇧🇷', 'Português (Brasil)'],
  ['ar', '🇸🇦', 'العربية'],
];

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
  </svg>
);

export default function Nav() {
  const pathname = usePathname() || '/';
  const on = (href) => {
    const path = (href || '').split('#')[0];
    return path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(path + '/');
  };

  const isHome = pathname === '/';
  return (
    <nav className={'ik-nav' + (isHome ? ` ik-nav-home ${urbanist.variable}` : '')} aria-label="Principal">
      <div className="ik-bar">
        <a href="/" className="ik-brand" aria-label="inkuby, inicio">
          <svg viewBox="0 0 32 32" aria-hidden="true"><use href="#ik-logo" /></svg>
          <b>inkuby</b>
        </a>
        <div className="ik-links" id="links">
          <button type="button" className="ik-m ik-m-search" data-open-search>
            <SearchIcon />Buscar en inkuby
          </button>
          {NAV_GROUPS.map((g, i) => (
            <div className={'ng' + ((isHome && i === 0) || g.items.some((it) => !it.href.includes('#') && on(it.href)) ? ' on' : '')} key={g.title}>
              <button type="button" className="ng-btn" aria-haspopup="true" aria-expanded="false">
                {g.title} <span className="car">▾</span>
              </button>
              <div className="dd">
                <small className="dd-h">{g.title}</small>
                {g.items.map((i) => (
                  <a href={i.href} className={'dd-i' + (on(i.href) ? ' on' : '')} key={i.href + i.title}>
                    <span className="dd-ic">{i.icon}</span>
                    <span><b>{i.title}</b><small>{i.desc}</small></span>
                  </a>
                ))}
              </div>
            </div>
          ))}
          {isHome && <a href="/filantropia" className="home-link">Filantropía</a>}
          {NAV_SIMPLE.map((l) => (
            <a href={l.href} className={on(l.href) ? 'on' : undefined} key={l.href}>{l.label}</a>
          ))}
          {/* Solo en móvil: idioma y acciones al pie del menú */}
          <div className="ik-m ik-m-foot">
            <div className="ik-m-langs" role="group" aria-label="Idioma">
              {LANGS.map(([code, , name]) => (
                <button type="button" data-l={code} lang={code} aria-label={name} aria-current={code === 'es' ? 'true' : undefined} key={code}>
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <a href="/presentar-proyecto" className="ik-m-cta">Presentar proyecto <span aria-hidden="true">↗</span></a>
            <a href="/registro" className="ik-m-alt">Crear cuenta</a>
          </div>
        </div>
        <div className="ik-right">
          <div className="ik-lang" id="lang">
            <button type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="Idioma: Español">
              <span className="ik-flag">🇪🇸</span><span className="lbl">ES</span><span className="car">▾</span>
            </button>
            <ul role="listbox">
              {LANGS.map(([code, flag, name]) => (
                <li key={code}>
                  <button type="button" data-l={code} lang={code} aria-current={code === 'es' ? 'true' : undefined}>
                    <span className="ik-flag">{flag}</span>{name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <a href="/presentar-proyecto" className="ik-cta" aria-label="Presentar proyecto"><span className="s">Presentar<span className="t"> proyecto</span></span> ↗</a>
          <button type="button" className="ik-icon-btn" id="srch-btn" aria-label="Buscar (Ctrl+K)">
            <SearchIcon />
          </button>
          <button className="ik-icon-btn ik-menu" id="menu" aria-label="Abrir menú" aria-expanded="false" aria-controls="links"><i /><i /></button>
        </div>
      </div>
    </nav>
  );
}
