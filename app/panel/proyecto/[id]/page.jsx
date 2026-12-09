'use client';

import { use, useCallback, useEffect, useState } from 'react';
import { api, API, isConfigured, money, STATUS_LABEL, STATUS_STYLE } from '@/lib/portal';

const UPLOADS = [
  { kind: 'brochure', label: 'Brochure (PDF)', accept: 'application/pdf', hint: 'La ficha completa en PDF.' },
  { kind: 'video', label: 'Vídeo de marketing', accept: 'video/mp4,video/webm,video/quicktime', hint: 'MP4, WebM o MOV · hasta 512 MB.' },
  { kind: 'image', label: 'Imagen de portada', accept: 'image/jpeg,image/png,image/webp', hint: 'JPG, PNG o WebP.' },
];

export default function Proyecto({ params }) {
  const { id } = use(params);
  const [project, setProject] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busyKind, setBusyKind] = useState('');

  const load = useCallback(async () => {
    try {
      setProject(await api(`/api/projects/${id}`));
    } catch (err) {
      setError(err.status === 404 ? 'Ese proyecto no existe.' : 'No pudimos cargar el proyecto.');
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  async function upload(kind, file) {
    if (!file) return;
    setBusyKind(kind);
    setError('');
    setNotice('');
    const body = new FormData();
    body.append('kind', kind);
    body.append('file', file);
    try {
      await api(`/api/projects/${id}/files`, { method: 'POST', body });
      setNotice('Archivo subido y cifrado.');
      await load();
    } catch (err) {
      const map = {
        403: 'No tienes permiso sobre este proyecto.',
        413: 'El archivo supera los 512 MB.',
        415: 'Formato no permitido.',
        503: 'El almacenamiento no está configurado.',
      };
      setError(map[err.status] || 'No pudimos subir el archivo.');
    } finally {
      setBusyKind('');
    }
  }

  async function pay() {
    setError('');
    try {
      const res = await api(`/api/projects/${id}/checkout`, { method: 'POST' });
      window.location.href = res.invoice_url;
    } catch (err) {
      setError(err.status === 503 ? 'El cobro aún no está configurado.' : 'No pudimos crear la factura.');
    }
  }

  if (!project) {
    return <p className="text-sm text-muted">{error || 'Cargando…'}</p>;
  }

  const files = project.files || [];

  return (
    <div className="mx-auto max-w-3xl">
      <a href="/panel" className="text-sm font-semibold text-accent">← Mis proyectos</a>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-sans text-3xl font-semibold tracking-tight text-petrol">{project.title}</h1>
          <p className="mt-1 text-sm text-muted">{project.sector} · {project.country}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-[12px] font-semibold ${STATUS_STYLE[project.status] || 'bg-inset text-muted'}`}>
          {STATUS_LABEL[project.status] || project.status}
        </span>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-4 rounded-card border border-line bg-white p-5 sm:grid-cols-4">
        {[
          ['Soft cap', money(project.soft_cap)],
          ['Hard cap', money(project.hard_cap)],
          ['Retorno', `${(project.target / 100).toFixed(1)} %`],
          ['Plazo', `${project.term_months} meses`],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">{k}</dt>
            <dd className="mt-1 text-[17px] font-semibold text-petrol tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-petrol">Documentos y vídeos</h2>
        <p className="mt-1 text-sm text-muted">Se guardan cifrados en R2. Solo tú y el equipo de inkuby pueden abrirlos hasta que se publique el proyecto.</p>

        <div className="mt-4 grid gap-3">
          {UPLOADS.map((u) => (
            <label key={u.kind} className="flex cursor-pointer flex-wrap items-center justify-between gap-3 rounded-card border border-line bg-white p-4 hover:border-line-strong">
              <div>
                <p className="text-[15px] font-semibold text-petrol">{u.label}</p>
                <p className="text-[13px] text-muted">{u.hint}</p>
              </div>
              <span className="rounded-full bg-inset px-4 py-2 text-[13px] font-semibold text-petrol">
                {busyKind === u.kind ? 'Subiendo…' : 'Elegir archivo'}
              </span>
              <input type="file" accept={u.accept} className="hidden" disabled={busyKind !== ''}
                onChange={(e) => { upload(u.kind, e.target.files && e.target.files[0]); e.target.value = ''; }} />
            </label>
          ))}
        </div>

        {files.length > 0 && (
          <ul className="mt-4 grid gap-2">
            {files.map((f) => (
              <li key={f.id} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-white px-4 py-3 text-sm">
                <span className="truncate">
                  <b className="font-semibold text-petrol">{f.kind}</b> · {f.name}
                </span>
                <a className="font-semibold text-accent" href={`${API}/api/files/${f.id}`} target="_blank" rel="noopener">Abrir ↗</a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-8 rounded-card border border-line bg-white p-6">
        <h2 className="text-lg font-semibold text-petrol">Listing fee</h2>
        <p className="mt-1 text-sm text-muted">
          US$15.000 en cripto con NOWPayments. Al confirmarse, el proyecto pasa a revisión para publicarse en el catálogo.
        </p>
        <button onClick={pay} className="mt-4 h-12 rounded-full border-0 bg-lime px-6 font-semibold text-petrol transition hover:bg-lime-soft">
          Pagar con NOWPayments
        </button>
        {notice && <p className="mt-3 text-sm text-accent">{notice}</p>}
        {error && <p className="mt-3 text-sm text-danger">{error}</p>}
      </div>
    </div>
  );
}
