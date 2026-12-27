'use client';

import { usePathname } from 'next/navigation';
import { COMPANY, LEGAL_LINKS } from '@/lib/company';

export default function Footer() {
  // La portada trae el pie de su propio diseño.
  const isHome = usePathname() === '/';
  if (isHome) return null;
  const legal = LEGAL_LINKS.filter((l) => l.href);
  const entity = [COMPANY.legalName, COMPANY.jurisdiction].filter(Boolean).join(' · ');
  return (
    <footer className="ik-foot">
      <div className="wrap">
        <div className="ik-foot-cta">
          <div className="ik-foot-cta-copy">
            <p className="ik-foot-cta-k">Centro de confianza</p>
            <p className="ik-foot-cta-t">Qué está regulado, qué está en trámite y cómo se mueve tu dinero.</p>
          </div>
          <a className="ik-foot-cta-b" href="/confianza">Ver el centro de confianza →</a>
        </div>
        <div className="ik-foot-top">
          <div>
            <a href="/" className="ik-brand">
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <use href="#ik-logo"></use>
              </svg>
              <b>inkuby</b>
            </a>
            <p>Plataforma tecnológica para financiar proyectos con smart wallets y contabilidad abierta.</p>
            {entity && <p className="ik-foot-entity">{entity}</p>}
            {COMPANY.address && <p className="ik-foot-entity">{COMPANY.address}</p>}
            <p className="ik-foot-entity">
              <a href={'mailto:' + COMPANY.email}>{COMPANY.email}</a>
            </p>
          </div>
          <div>
            <h4>Plataforma</h4>
            <a href="/plataforma">La plataforma</a>
            <a href="/proyectos">Proyectos</a>
            <a href="/tecnologia">Tecnología</a>
            <a href="/negocio">Cómo ganamos</a>
            <a href="/pricing">Costos e infraestructura</a>
            <a href="/registro">Crear cuenta</a>
          </div>
          <div>
            <h4>Operaciones</h4>
            <a href="/negocio#comisiones">Comisiones por operación</a>
            <a href="/vox-populi">Comercialización de proyectos</a>
            <a href="/trading">inkuby Quant</a>
            <a href="/plataforma#agente">Agente inkuby</a>
          </div>
          <div>
            <h4>Incubadora</h4>
            <a href="/presentar-proyecto">Presentar mi proyecto</a>
            <a href="/lanza-tu-proyecto">Lanza tu proyecto</a>
            <a href="/filantropia">Filantropía</a>
            <a href="https://github.com/Alain-Colombia-Arbitrage-Mev/serpay" target="_blank" rel="noopener">Código en GitHub ↗</a>
          </div>
          <div>
            <h4>Confianza y legal</h4>
            <a href="/confianza">Centro de confianza</a>
            <a href="/legal">Estado regulatorio</a>
            <a href="/confianza#seguridad">Cómo reconocer a inkuby</a>
            {legal.map((l) => (
              <a href={l.href} key={l.href}>{l.label}</a>
            ))}
            <a href="/plataforma#riesgos">Aviso de riesgos</a>
            <a href="/tesoreria">Tesorería</a>
          </div>
        </div>
        <p className="ik-foot-legal">
          inkuby es una plataforma tecnológica de proyectos y servicios fintech con smart wallets y pagos en cripto. inkuby no custodia los fondos de sus usuarios: los pagos se liquidan de la wallet de quien paga a la wallet del proyecto o del comercio. La verificación de identidad (KYC y KYB) la realizan proveedores especializados. inkuby tiene en trámite su solicitud de registro como asesor de inversiones (RIA) ante la SEC de EE. UU.; mientras no se apruebe no presta asesoría de inversión personalizada. inkuby tiene en trámite su registro como Money Services Business (MSB); hasta su aprobación, los servicios de remesas y conversión de dinero se prestan a través de socios regulados.
        </p>
        <p className="ik-foot-legal">
          Participar en proyectos implica riesgo, baja liquidez y posible pérdida total del capital. Los retornos son estimaciones, no promesas. Los proyectos y cifras marcados como ejemplo son ilustrativos. La información de este sitio no constituye asesoramiento financiero, legal ni fiscal.
        </p>
        <p className="ik-foot-copy">© 2026 inkuby. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
