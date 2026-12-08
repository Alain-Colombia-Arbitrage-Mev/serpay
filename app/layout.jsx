import Script from 'next/script';
import './tailwind.css';
import { Urbanist, IBM_Plex_Mono } from 'next/font/google';
import Defs from '@/components/Defs';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Community from '@/components/Community';
import InvestorsFloat from '@/components/InvestorsFloat';

const urbanist = Urbanist({ subsets: ['latin'], variable: '--font-urbanist', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-mono', display: 'swap' });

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
    <html lang="es" className={`${urbanist.variable} ${mono.variable}`}>
      <head>
        <link rel="stylesheet" href={`/assets/styles.css?v=${V}`} />
      </head>
      <body className="antialiased">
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
