'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/portal';
import { Button } from '@/components/portal/ui';
import { SectionTitle } from '@/components/portal/ui';
import ProjectForm from '@/components/portal/ProjectForm';

const EMPTY = {
  title: '', summary: '', sector: '', country: '', category: 'recomendado',
  soft_cap: '', hard_cap: '', ticket: '', target: '', term_months: '',
};

export default function NuevoProyecto() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api('/api/categories').then((d) => setCategories(d.categories || [])).catch(() => {});
  }, []);

  const usd = (v) => Math.round(Number(String(v).replace(/[^\d.]/g, '') || 0) * 100);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const p = await api('/api/projects', {
        method: 'POST',
        body: JSON.stringify({
          title: form.title, summary: form.summary, sector: form.sector, country: form.country,
          category: form.category, soft_cap: usd(form.soft_cap), hard_cap: usd(form.hard_cap),
          target: Math.round(Number(form.target || 0) * 100), term_months: Number(form.term_months || 0),
          ticket: usd(form.ticket),
        }),
      });
      window.location.href = `/panel/proyecto/${p.id}`;
    } catch (err) {
      const map = { revisa_titulo_y_caps: 'Revisa el título y que el hard cap sea mayor o igual al soft cap.', categoria_invalida: 'Categoría no válida.' };
      setError(map[err.data?.error] || 'No pudimos guardar el proyecto.');
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between">
        <SectionTitle title="Nuevo proyecto" description="Primero los datos. Después subes brochure y vídeos, y pagas el listing fee." />
        <Button as="a" href="/panel" variant="ghost" size="sm">← Volver</Button>
      </div>
      <ProjectForm form={form} setForm={setForm} categories={categories} onSubmit={submit} busy={busy} error={error} />
    </div>
  );
}
