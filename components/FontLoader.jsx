'use client';

import { useEffect } from 'react';

// Carga Inter sin bloquear la página; si falla, el sitio usa la pila del sistema (SF Pro/Segoe UI).
export default function FontLoader() {
  useEffect(() => {
    if (document.getElementById('inkuby-font-inter')) return;
    const pre = document.createElement('link');
    pre.rel = 'preconnect';
    pre.href = 'https://fonts.gstatic.com';
    pre.crossOrigin = 'anonymous';
    document.head.appendChild(pre);
    const link = document.createElement('link');
    link.id = 'inkuby-font-inter';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap';
    link.onload = () => {
      if (!document.fonts || !document.fonts.check) return;
      const stack = "'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', 'Segoe UI', Roboto, Arial, sans-serif";
      document.documentElement.style.setProperty('--font-sans', stack);
      document.documentElement.style.setProperty('--ik-font', stack);
    };
    document.head.appendChild(link);
  }, []);
  return null;
}
