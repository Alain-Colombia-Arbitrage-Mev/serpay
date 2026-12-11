import Script from 'next/script';
import FontLoader from '@/components/FontLoader';
import './tailwind.css';
import Defs from '@/components/Defs';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Community from '@/components/Community';
import InvestorsFloat from '@/components/InvestorsFloat';


const V = process.env.ASSET_V || '1';

export const metadata = {
  title: { default: 'inkuby — Proyectos con smart wallet', template: '%s' },
  description: 'Antes de invertir, conoce el proyecto. Proyectos con smart wallet, contabilidad abierta y comisiones con base, tasa y tope definidos.',
  robots: { index: false, follow: false },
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
        <FontLoader />
        <Defs />
        <Nav />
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
