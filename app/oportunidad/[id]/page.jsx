'use client';

import { use, useEffect, useState } from 'react';
import { api, fileUrl, money, isConfigured } from '@/lib/portal';

export default function Oportunidad({ params }) {
  const { id } = use(params);
  const [p, setP] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isConfigured()) {
      setError('El portal todavía no está conectado.');
      return;
    }
    api(`/api/projects/${id}`).then(setP).catch(() => setError('No encontramos este proyecto.'));
  }, [id]);

  if (error) return <div className="mx-auto max-w-3xl px-6 py-24 text-center text-muted">{error}</div>;
  if (!p) return <div className="mx-auto max-w-3xl px-6 py-24 text-center text-muted">Cargando…</div>;

  const files = p.files || [];
  const brochure = files.find((f) => f.kind === 'brochure');
  const video = files.find((f) => f.kind === 'video');
  const banner = files.find((f) => f.kind === 'banner');
  const logo = files.find((f) => f.kind === 'logo');

  return (
    <main className="bg-paper">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <a href="/proyectos" className="text-sm font-semibold text-accent">← Proyectos</a>
        <div className="mt-4 flex items-center gap-3">
          {logo && <img src={fileUrl(logo.id)} alt={`Logo de ${p.title}`} className="h-10 w-10 rounded-lg border border-line object-cover" />}
          <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-accent">{p.sector} · {p.country}</p>
        </div>
        <h1 className="mt-2 font-sans text-4xl font-semibold tracking-tight text-petrol">{p.title}</h1>
        <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-soft">{p.summary}</p>

        {banner && (
          <img
            src={fileUrl(banner.id)}
            alt={`Banner de ${p.title}`}
            className="mt-6 w-full rounded-card border border-line object-cover"
          />
        )}

        <dl className="mt-8 grid grid-cols-2 gap-4 rounded-card border border-line bg-white p-6 sm:grid-cols-4">
          {[
            ['Soft cap', money(p.soft_cap)],
            ['Hard cap', money(p.hard_cap)],
            ['Retorno objetivo', `${(p.target / 100).toFixed(1)} %`],
            ['Plazo', `${p.term_months} meses`],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">{k}</dt>
              <dd className="mt-1 text-[19px] font-semibold text-petrol tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>

        {video && (
          <video
            className="mt-8 w-full rounded-card border border-line bg-black"
            controls
            preload="metadata"
            playsInline
            src={fileUrl(video.id)}
          />
        )}

        {brochure && (
          <div className="mt-6">
            <a href={fileUrl(brochure.id)} target="_blank" rel="noopener"
              className="inline-flex h-12 items-center rounded-full border border-line bg-white px-6 font-semibold text-petrol hover:border-petrol">
              Brochure (PDF) ↗
            </a>
          </div>
        )}

        <p className="mt-10 text-[13px] text-muted">
          Proyecto en ronda de financiación. Las cifras y condiciones las define el equipo del proyecto; la
          inversión implica riesgo y pérdida posible del capital.
        </p>
      </div>
    </main>
  );
}
