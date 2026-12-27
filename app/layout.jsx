import Script from 'next/script';
import FontLoader from '@/components/FontLoader';
import './tailwind.css';
import Defs from '@/components/Defs';
import Nav from '@/components/Nav';
import SearchBox from '@/components/SearchBox';
import Footer from '@/components/Footer';
import Community from '@/components/Community';
import InvestorsFloat from '@/components/InvestorsFloat';
import { COMPANY, SITE_INDEXABLE, SITE_URL } from '@/lib/company';


const V = process.env.ASSET_V || '1';

// Datos de la organización para buscadores y agentes de IA. Solo hechos de lib/company.js.
const ORG_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY.brand,
  alternateName: 'INKUBY',
  url: SITE_URL,
  logo: SITE_URL + '/assets/img/inkuby-logo.png',
  description: 'Plataforma tecnológica para financiar proyectos con smart wallets y contabilidad abierta.',
  email: COMPANY.email,
  ...(COMPANY.legalName && { legalName: COMPANY.legalName }),
  ...(COMPANY.address && { address: COMPANY.address }),
  contactPoint: { '@type': 'ContactPoint', contactType: 'security', email: COMPANY.securityEmail },
}).replace(/</g, '\\u003c');

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'inkuby — Proyectos con smart wallet', template: '%s' },
  description: 'Antes de invertir, conoce el proyecto. Proyectos con smart wallet, contabilidad abierta y comisiones con base, tasa y tope definidos.',
  robots: { index: SITE_INDEXABLE, follow: SITE_INDEXABLE },
  icons: { icon: '/assets/img/inkuby-logo.png' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#103D40',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="stylesheet" href={`/assets/styles.css?v=${V}`} />
      </head>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ORG_LD }} />
        <FontLoader />
        <Defs />
        <Nav />
        <SearchBox />
        {children}
        <Footer />
        <Community />
        <InvestorsFloat />
        <Script src={`/assets/projects.js?v=${V}`} strategy="beforeInteractive" />
        <Script src={`/assets/app.js?v=${V}`} strategy="afterInteractive" />
      </body>
    </html>
  );
}
