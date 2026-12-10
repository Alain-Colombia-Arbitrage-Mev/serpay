'use client';

import { useState } from 'react';
import Icon from './Icon';

const GROUPS = [
  {
    id: 'custodia', title: 'Custodia y seguridad', icon: 'lock',
    items: ['Administración del Vault', 'Infraestructura del Vault', 'Seguro del Vault', 'Auditoría de Smart Contracts', 'Ciberseguridad y monitoreo'],
  },
  {
    id: 'cumplimiento', title: 'Evaluación y cumplimiento', icon: 'shield',
    items: ['KYC: verificación de identidad', 'KYB: verificación empresarial', 'AML: prevención de lavado', 'Due diligence del proyecto', 'Análisis de riesgo con IA', 'Auditoría financiera'],
  },
  {
    id: 'marketing', title: 'Marketing y distribución', icon: 'users',
    items: ['Marketing a la red de Inkuby', 'Embudos de captación y conversión', 'Comisiones de la red comercial'],
  },
  {
    id: 'operaciones', title: 'Administración y operaciones', icon: 'wallet',
    items: ['Pagos administrativos', 'Procesamiento de utilidades', 'Distribución de utilidades'],
  },
];

export default function Infrastructure() {
  const [open, setOpen] = useState('custodia');
  return (
    <div className="grid items-start gap-3 md:grid-cols-2">
      {GROUPS.map((g) => {
        const expanded = open === g.id;
        return (
          <div key={g.id} className="rounded-card border border-line bg-white transition duration-200">
            <button
              type="button"
              onClick={() => setOpen(expanded ? '' : g.id)}
              aria-expanded={expanded}
              className="flex w-full items-center justify-between gap-4 p-5 text-left"
            >
              <span className="flex items-center gap-3">
                <span className="rounded-lg bg-inset p-2 text-petrol"><Icon name={g.icon} /></span>
                <span>
                  <span className="block text-[15px] font-semibold text-petrol">{g.title}</span>
                  <span className="text-[12px] text-muted">{g.items.length} servicios incluidos</span>
                </span>
              </span>
              <span className={`text-muted transition-transform duration-200 ${expanded ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
            </button>
            {expanded && (
              <ul className="grid list-none gap-2 border-t border-line px-5 py-4 pl-5">
                {g.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[13px] text-soft">
                    <span className="mt-1 text-lime"><Icon name="check" className="h-3.5 w-3.5" /></span>
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
