import Script from 'next/script';
import Defs from '@/components/Defs';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Community from '@/components/Community';
import InvestorsFloat from '@/components/InvestorsFloat';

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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Urbanist:wght@300;400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/styles.css" />
      </head>
      <body>
        <Defs />
        <Nav />
        {children}
        <Footer />
        <Community />
        <InvestorsFloat />
        <Script src="/assets/projects.js" strategy="beforeInteractive" />
        <Script src="/assets/app.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
