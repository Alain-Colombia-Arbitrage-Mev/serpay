'use client';

import { use, useCallback, useEffect, useState } from 'react';
import { api, fileUrl, isConfigured, money } from '@/lib/portal';
import { Button, Card, Notice, SectionTitle } from '@/components/portal/ui';
import StatusBadge from '@/components/portal/StatusBadge';
import UploadZone from '@/components/portal/UploadZone';
import FileList from '@/components/portal/FileList';
import FeeCard from '@/components/portal/FeeCard';
import ProjectForm from '@/components/portal/ProjectForm';

const UPLOADS = [
  { kind: 'brochure', label: 'Brochure (PDF)', accept: 'application/pdf', hint: 'La ficha completa en PDF.' },
  { kind: 'video', label: 'Vídeo profesional', accept: 'video/mp4,video/webm,video/quicktime', hint: 'MP4, WebM o MOV · hasta 100 MB.' },
  { kind: 'logo', label: 'Logo del proyecto', accept: 'image/jpeg,image/png,image/webp', hint: 'PNG, JPG o WebP con fondo transparente.' },
  { kind: 'banner', label: 'Banner de promoción', accept: 'image/jpeg,image/png,image/webp', hint: 'Imagen horizontal para la ficha y el catálogo.' },
  { kind: 'image', label: 'Imagen de portada', accept: 'image/jpeg,image/png,image/webp', hint: 'Foto principal del proyecto.' },
];

const toForm = (p) => ({
  title: p.title || '', summary: p.summary || '', sector: p.sector || '', country: p.country || '',
  category: p.category || 'recomendado',
  soft_cap: String((p.soft_cap || 0) / 100), hard_cap: String((p.hard_cap || 0) / 100),
  ticket: String((p.ticket || 0) / 100), target: String((p.target || 0) / 100),
  term_months: String(p.term_months || 0),
});

export default function Proyecto({ params }) {
  const { id } = use(params);
  const [project, setProject] = useState(null);
  const [categories, setCategories] = useState([]);
  const [fee, setFee] = useState(15000);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [paidNotice, setPaidNotice] = useState('');
  const [busyKind, setBusyKind] = useState('');
  const [progress, setProgress] = useState(0);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(null);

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
    api('/api/categories').then((c) => setCategories(c.categories || [])).catch(() => {});
  }, [load]);

  // Al volver de NOWPayments, refresca hasta que el webhook confirme.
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

  function upload(kind, file) {
    setBusyKind(kind);
    setProgress(0);
    setError('');
    setNotice('');
    const body = new FormData();
    body.append('kind', kind);
    body.append('file', file);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `/api/portal/projects/${id}/files`);
    xhr.withCredentials = true;
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = async () => {
      setBusyKind('');
      setProgress(0);
      if (xhr.status === 201) {
        setNotice(`${file.name} subido y cifrado.`);
        await load();
        return;
      }
      let code = '';
      try { code = JSON.parse(xhr.responseText).error; } catch {}
      const map = {
        sin_permiso: 'No tienes permiso sobre este proyecto.',
        archivo_demasiado_grande: 'El archivo supera los 100 MB.',
        formato_no_permitido: 'Formato no permitido.',
        almacenamiento_no_configurado: 'El almacenamiento no está configurado.',
      };
      setError(map[code] || 'No pudimos subir el archivo.');
    };
    xhr.onerror = () => {
      setBusyKind('');
      setProgress(0);
      setError('Se cortó la subida. Revisa tu conexión e inténtalo de nuevo.');
    };
    xhr.send(body);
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
          category: form.category, soft_cap: usd(form.soft_cap), hard_cap: usd(form.hard_cap),
          target: Math.round(Number(form.target || 0) * 100), term_months: Number(form.term_months || 0),
          ticket: usd(form.ticket),
        }),
      });
      setProject(fresh);
      setEditing(false);
      setNotice('Ficha actualizada.');
    } catch (err) {
      setError(err.data?.message || 'No pudimos guardar los cambios.');
    }
  }

  async function pay() {
    setError('');
    try {
      const res = await api(`/api/projects/${id}/checkout`, { method: 'POST' });
      window.location.href = res.invoice_url;
    } catch (err) {
      const map = {
        se_requiere_brochure: 'Sube el brochure antes de pagar.',
        ya_pagado: 'Este proyecto ya está pagado.',
        pagos_no_configurados: 'El cobro todavía no está configurado.',
      };
      setError(map[err.data?.error] || 'No pudimos crear la factura.');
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

  if (!project) return <p className="text-sm text-muted">{error || 'Cargando…'}</p>;

  const files = project.files || [];
  const hasBrochure = files.some((f) => f.kind === 'brochure');
  const video = files.find((f) => f.kind === 'video');
  const metrics = [
    ['Soft cap', money(project.soft_cap)],
    ['Hard cap', money(project.hard_cap)],
    ['Retorno', `${(project.target / 100).toFixed(1)} %`],
    ['Plazo', `${project.term_months} meses`],
  ];

  if (editing && form) {
    return (
      <div className="mx-auto max-w-3xl">
        <SectionTitle title="Editar ficha" description={project.title} />
        <ProjectForm form={form} setForm={setForm} categories={categories} onSubmit={saveEdit} busy={false} error={error} submitLabel="Guardar cambios" />
        <Button variant="ghost" className="mt-4" onClick={() => setEditing(false)}>Cancelar</Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Button as="a" href="/panel" variant="ghost" size="sm">← Mis proyectos</Button>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <SectionTitle title={project.title} description={`${project.sector} · ${project.country}`} />
        <div className="flex items-center gap-2">
          <StatusBadge status={project.status} />
          <Button size="sm" onClick={() => { setForm(toForm(project)); setEditing(true); }}>Editar ficha</Button>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-4 rounded-card border border-line bg-white p-5 sm:grid-cols-4">
        {metrics.map(([k, v]) => (
          <div key={k}>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">{k}</dt>
            <dd className="mt-1 text-[17px] font-semibold text-petrol tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>

      {paidNotice && <div className="mt-6"><Notice tone="warning">{paidNotice}</Notice></div>}

      {project.category === 'real-estate' && Array.isArray(project.disbursement_stages) && project.disbursement_stages.length > 0 && (
        <div className="mt-6 rounded-card border border-line bg-white p-5">
          <h2 className="text-[15px] font-semibold text-petrol">Desembolsos por etapas</h2>
          <p className="mt-1 text-[13px] text-muted">El capital se libera por etapas. El dinero se envía a tu vault o por pay-out internacional.</p>
          <ol className="mt-3 grid list-none gap-2 pl-0">
            {project.disbursement_stages.map((st, i) => (
              <li key={i} className="flex items-center justify-between rounded-lg border border-line px-4 py-2 text-[13px]">
                <span className="font-medium text-petrol">{st.name}</span>
                <span className="tabular-nums font-semibold text-petrol">{st.percent} %</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-petrol">Documentos y vídeos</h2>
        <p className="mt-1 text-sm text-muted">Se guardan cifrados en R2. Solo tú y el equipo de inkuby pueden abrirlos hasta que se publique el proyecto.</p>
        <div className="mt-4 grid gap-3">
          {UPLOADS.map((u) => (
            <UploadZone
              key={u.kind}
              kind={u.kind}
              label={u.label}
              accept={u.accept}
              hint={u.hint}
              busy={busyKind === u.kind}
              progress={progress}
              onFile={upload}
            />
          ))}
        </div>

        {video && (
          <video className="mt-4 w-full rounded-card border border-line bg-black" controls preload="metadata" playsInline src={fileUrl(video.id)} />
        )}

        <FileList files={files} />
        {notice && <p className="mt-3 text-sm text-accent">{notice}</p>}
        {error && <p className="mt-3 text-sm text-danger">{error}</p>}
      </div>

      <FeeCard fee={fee} hasBrochure={hasBrochure} onPay={pay} notice={notice} error={error} />

      {(project.status === 'draft' || project.status === 'pending') && (
        <Button variant="danger" className="mt-4" onClick={removeProject}>Eliminar borrador</Button>
      )}
    </div>
  );
}
