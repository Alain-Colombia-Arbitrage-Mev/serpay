'use client';

import { useState } from 'react';
import Icon from './Icon';

const ITEMS = [
  { id: 'risk', icon: 'shield', title: 'Risk Assessment', text: 'Evaluación de riesgos del proyecto y del equipo antes de su publicación en el catálogo. No garantiza resultados ni elimina el riesgo de pérdida.' },
  { id: 'vault', icon: 'lock', title: 'Vault Infrastructure', text: 'Infraestructura de custodia para la administración de fondos del proyecto. El alcance del seguro del Vault se publicará cuando exista una póliza contratada.' },
  { id: 'contracts', icon: 'chip', title: 'Smart Contract Security', text: 'Los contratos se prueban antes de usarse y tendrán auditoría externa antes de mover fondos reales; hoy esa auditoría está pendiente. Una auditoría no implica ausencia total de vulnerabilidades.' },
  { id: 'oversight', icon: 'chart', title: 'Financial Oversight', text: 'Seguimiento financiero del proyecto y de la distribución de utilidades según las condiciones de cada operación.' },
];

export default function Trust() {
  const [open, setOpen] = useState('');
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {ITEMS.map((it) => (
        <div key={it.id} className="rounded-card border border-line bg-white p-5">
          <span className="inline-flex rounded-lg bg-inset p-2 text-petrol"><Icon name={it.icon} /></span>
          <p className="mt-4 text-[14px] font-semibold text-petrol">{it.title}</p>
          <button
            type="button"
            onClick={() => setOpen(open === it.id ? '' : it.id)}
            aria-expanded={open === it.id}
            className="mt-2 text-[12px] font-semibold text-accent underline-offset-2 hover:underline"
          >
            {open === it.id ? 'Ocultar detalle' : 'Ver detalle'}
          </button>
          {open === it.id && <p className="mt-3 text-[12px] leading-relaxed text-muted">{it.text}</p>}
        </div>
      ))}
    </div>
  );
}
