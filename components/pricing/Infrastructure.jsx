import Icon from './Icon';

const GROUPS = [
  { id: 'custodia', title: 'Custodia y seguridad', icon: 'lock', items: ['Vault administrado', 'Infraestructura', 'Seguro', 'Auditoría de contratos', 'Ciberseguridad'] },
  { id: 'cumplimiento', title: 'Evaluación y cumplimiento', icon: 'shield', items: ['KYC', 'KYB', 'AML', 'Due diligence', 'Riesgo con IA', 'Auditoría financiera'] },
  { id: 'marketing', title: 'Marketing y distribución', icon: 'users', items: ['Marketing a la red', 'Embudos de conversión', 'Red comercial'] },
  { id: 'operaciones', title: 'Operaciones financieras', icon: 'wallet', items: ['Pagos administrativos', 'Procesamiento de utilidades', 'Distribución'] },
];

export default function Infrastructure() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {GROUPS.map((g) => (
        <div key={g.id} className="rounded-card border border-line bg-white p-5">
          <span className="inline-flex rounded-lg bg-inset p-2 text-petrol"><Icon name={g.icon} /></span>
          <p className="mt-3 text-[14px] font-semibold text-petrol">{g.title}</p>
          <p className="text-[12px] text-muted">{g.items.length} servicios incluidos</p>
          <ul className="mt-3 grid list-none gap-1 pl-0">
            {g.items.slice(0, 3).map((item) => (
              <li key={item} className="flex items-center gap-1.5 text-[12px] text-soft">
                <span className="h-1 w-1 rounded-full bg-lime" /> {item}
              </li>
            ))}
            {g.items.length > 3 && <li className="text-[12px] font-medium text-muted">+{g.items.length - 3} más</li>}
          </ul>
        </div>
      ))}
    </div>
  );
}
