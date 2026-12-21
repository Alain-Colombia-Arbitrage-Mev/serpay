// Iconografía lineal del módulo de precios (trazo 1.6, 24px).
const PATHS = {
  bolt: 'M13 2 4 14h6l-1 8 9-12h-6l1-8Z',
  building: 'M4 21V7l8-4 8 4v14M9 21v-4h6v4M8 11h.01M12 11h.01M16 11h.01M8 15h.01M16 15h.01',
  chip: 'M8 8h8v8H8zM4 4h16v16H4zM9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2',
  bridge: 'M3 18h18M5 18V8M19 18V8M5 8c4 6 10 6 14 0M9 18v-3M15 18v-3',
  leaf: 'M20 4C10 4 4 9 4 16c0 2 1 3 1 3s7-1 11-5 4-10 4-10Z M4 20c4-6 8-8 12-10',
  card: 'M3 6h18v12H3zM3 10h18M7 15h4',
  pick: 'M4 20 20 4M14 4l6-2-2 6M4 14l6 6M6 12l6 6',
  heart: 'M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9Z',
  dots: 'M6 12h.01M12 12h.01M18 12h.01',
  shield: 'M12 3 20 6v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z',
  lock: 'M6 11h12v10H6zM9 11V7a3 3 0 0 1 6 0v4',
  check: 'M4 12l5 5L20 6',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20V7',
  gavel: 'M4 20h10M14 4l6 6M12 6l6 6M9 9l6 6',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  wallet: 'M3 7h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Zm0 0 3-3h10l3 3M16 13h.01',
  users: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20c0-3 3-5 6-5s6 2 6 5M17 11a3 3 0 1 0 0-6M22 20c0-3-2-4.5-5-4.9',
};

export default function Icon({ name, className = 'h-5 w-5' }) {
  const path = PATHS[name] || PATHS.dots;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

export const ICON_NAMES = Object.keys(PATHS);
