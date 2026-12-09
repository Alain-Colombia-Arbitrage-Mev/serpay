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
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(null);
  const [paidNotice, setPaidNotice] = useState('');
  const [progress, setProgress] = useState({ kind: '', pct: 0 });
  const [fee, setFee] = useState(15000);

  const load = useCallback(async () => {
    try {
      setProject(await api(`/api/projects/${id}`));
    } catch (err) {
      setError(err.status === 404 ? 'Ese proyecto no existe.' : 'No pudimos cargar el proyecto.');
    }
  }, [id]);

  useEffect(() => {
    load();
    api('/api/portal/config').then((c) => setFee(c.listing_fee_usd)).catch(() => {});
  }, [load]);

  // Al volver de NOWPayments, refresca el estado unas cuantas veces.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!new URLSearchParams(window.location.search).get('pago')) return;
    setPaidNotice('Estamos confirmando el pago con la red. Esto puede tardar unos minutos.');
    let tries = 0;
    const timer = setInterval(async () => {
      tries += 1;
      try {
        const fresh = await api(`/api/projects/${id}`);
        setProject(fresh);
        if (['paid', 'published'].includes(fresh.status)) {
          setPaidNotice('Pago confirmado. Tu proyecto pasa a revisión para publicarse.');
          clearInterval(timer);
        }
      } catch {}
      if (tries >= 12) clearInterval(timer);
    }, 5000);
    return () => clearInterval(timer);
  }, [id]);

  function startEdit() {
    setForm({
      title: project.title, summary: project.summary, sector: project.sector, country: project.country,
      soft_cap: String(project.soft_cap / 100), hard_cap: String(project.hard_cap / 100),
      target: String(project.target / 100), term_months: String(project.term_months), ticket: String(project.ticket / 100),
    });
    setEditing(true);
  }

  async function saveEdit(e) {
    e.preventDefault();
    setError('');
    try {
      const usd = (v) => Math.round(Number(v || 0) * 100);
      const fresh = await api(`/api/projects/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          title: form.title, summary: form.summary, sector: form.sector, country: form.country,
          soft_cap: usd(form.soft_cap), hard_cap: usd(form.hard_cap), target: Math.round(Number(form.target || 0) * 100),
          term_months: Number(form.term_months || 0), ticket: usd(form.ticket),
        }),
      });
      setProject(fresh);
      setEditing(false);
      setNotice('Ficha actualizada.');
    } catch {
      setError('No pudimos guardar los cambios.');
    }
  }

  // Subida con progreso: los vídeos pueden pesar cientos de MB.
  function upload(kind, file) {
    if (!file) return;
    setBusyKind(kind);
    setProgress({ kind, pct: 0 });
    setError('');
    setNotice('');
    const body = new FormData();
    body.append('kind', kind);
    body.append('file', file);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API}/api/projects/${id}/files`);
    xhr.withCredentials = true;
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) setProgress({ kind, pct: Math.round((e.loaded / e.total) * 100) });
    };
    xhr.onload = async () => {
      setBusyKind('');
      setProgress({ kind: '', pct: 0 });
      if (xhr.status === 201) {
        setNotice(`${file.name} subido y cifrado.`);
        await load();
        return;
      }
      let code = '';
      try { code = JSON.parse(xhr.responseText).error; } catch {}
      const map = {
        sin_permiso: 'No tienes permiso sobre este proyecto.',
        archivo_demasiado_grande: 'El archivo supera los 512 MB.',
        formato_no_permitido: 'Formato no permitido.',
        almacenamiento_no_configurado: 'El almacenamiento no está configurado.',
      };
      setError(map[code] || 'No pudimos subir el archivo.');
    };
    xhr.onerror = () => {
      setBusyKind('');
      setProgress({ kind: '', pct: 0 });
      setError('Se cortó la subida. Revisa tu conexión e inténtalo de nuevo.');
    };
    xhr.send(body);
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

  async function removeProject() {
    if (typeof window !== 'undefined' && !window.confirm('¿Eliminar este borrador y sus archivos? No se puede deshacer.')) return;
    try {
      await api(`/api/projects/${id}`, { method: 'DELETE' });
      window.location.href = '/panel';
    } catch (err) {
      setError(err.status === 409 ? 'Solo se pueden eliminar borradores o proyectos sin pagar.' : 'No pudimos eliminar el proyecto.');
    }
  }

  if (!project) {
    return <p className="text-sm text-muted">{error || 'Cargando…'}</p>;
  }

  const files = project.files || [];
  const hasBrochure = files.some((f) => f.kind === 'brochure');

  return (
    <div className="mx-auto max-w-3xl">
      <a href="/panel" className="text-sm font-semibold text-accent">← Mis proyectos</a>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-sans text-3xl font-semibold tracking-tight text-petrol">{project.title}</h1>
          <p className="mt-1 text-sm text-muted">{project.sector} · {project.country}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-[12px] font-semibold ${STATUS_STYLE[project.status] || 'bg-inset text-muted'}`}>
            {STATUS_LABEL[project.status] || project.status}
          </span>
          {!editing && (
            <button onClick={startEdit} className="h-9 rounded-full border border-line bg-white px-4 text-[13px] font-semibold text-muted hover:border-petrol">
              Editar ficha
            </button>
          )}
        </div>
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

      {paidNotice && (
        <p className="mt-6 rounded-card border border-line bg-warning-soft p-4 text-sm text-warning">{paidNotice}</p>
      )}

      {editing && form && (
        <form onSubmit={saveEdit} className="mt-8 grid gap-4 rounded-card border border-line bg-white p-6">
          {[
            ['title', 'Nombre'], ['summary', 'Resumen', true], ['sector', 'Sector'], ['country', 'País'],
            ['soft_cap', 'Soft cap (USD)'], ['hard_cap', 'Hard cap (USD)'], ['ticket', 'Ticket mínimo (USD)'],
            ['target', 'Retorno objetivo (%)'], ['term_months', 'Plazo (meses)'],
          ].map(([k, label, textarea]) => (
            <div key={k}>
              <label htmlFor={`e-${k}`} className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">{label}</label>
              {textarea ? (
                <textarea id={`e-${k}`} rows={3} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                  className="mt-2 w-full rounded-lg border border-line p-3 text-[15px] outline-none focus:border-petrol" />
              ) : (
                <input id={`e-${k}`} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                  className="mt-2 h-12 w-full rounded-lg border border-line px-4 text-[15px] outline-none focus:border-petrol" />
              )}
            </div>
          ))}
          <div className="flex gap-2">
            <button className="h-12 rounded-full border-0 bg-petrol px-6 font-semibold text-white hover:bg-petrol-deep">Guardar cambios</button>
            <button type="button" onClick={() => setEditing(false)} className="h-12 rounded-full border border-line bg-white px-6 font-semibold text-muted">Cancelar</button>
          </div>
        </form>
      )}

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
                {busyKind === u.kind ? `Subiendo ${progress.pct}%` : 'Elegir archivo'}
              </span>
              <input type="file" accept={u.accept} className="hidden" disabled={busyKind !== ''}
                onChange={(e) => { upload(u.kind, e.target.files && e.target.files[0]); e.target.value = ''; }} />
            </label>
          ))}
        </div>

        {files.some((f) => f.kind === 'video') && (
          <video
            className="mt-4 w-full rounded-card border border-line bg-black"
            controls
            preload="metadata"
            playsInline
            src={`${API}/api/files/${files.find((f) => f.kind === 'video').id}`}
          />
        )}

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
          US${fee.toLocaleString('de-DE')} en cripto con NOWPayments. Al confirmarse, el proyecto pasa a revisión para publicarse en el catálogo.
        </p>
        <button onClick={pay} disabled={!hasBrochure}
          className="mt-4 h-12 rounded-full border-0 bg-lime px-6 font-semibold text-petrol transition hover:bg-lime-soft disabled:cursor-not-allowed disabled:opacity-50">
          Pagar con NOWPayments
        </button>
        {!hasBrochure && (
          <p className="mt-2 text-[13px] text-muted">Sube primero el brochure en PDF: es lo que revisa el equipo antes de publicar.</p>
        )}
        {(project.status === 'draft' || project.status === 'pending') && (
          <button onClick={removeProject} className="mt-4 ml-2 h-12 rounded-full border border-line bg-white px-6 font-semibold text-danger hover:border-danger">
            Eliminar borrador
          </button>
        )}
        {notice && <p className="mt-3 text-sm text-accent">{notice}</p>}
        {error && <p className="mt-3 text-sm text-danger">{error}</p>}
      </div>
    </div>
  );
}
