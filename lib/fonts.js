import localFont from 'next/font/local';

// Urbanist (OFL), la tipografía del archivo de diseño. Se sirve desde el propio sitio.
export const urbanist = localFont({
  src: '../app/fonts/urbanist-latin.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--home-font',
});
