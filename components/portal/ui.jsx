// Componentes base del portal (Tailwind, sin dependencias externas).
export function Badge({ tone = 'muted', children }) {
  const tones = {
    muted: 'bg-inset text-muted',
    lime: 'bg-lime-soft text-petrol',
    dark: 'bg-petrol text-white',
    warning: 'bg-warning-soft text-warning',
    danger: 'bg-white text-danger border border-danger',
  };
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-[12px] font-semibold ${tones[tone] || tones.muted}`}>{children}</span>;
}

export function Button({ as = 'button', variant = 'primary', size = 'md', className = '', children, ...props }) {
  const base = 'inline-flex items-center justify-center rounded-full border-0 font-semibold transition disabled:cursor-not-allowed disabled:opacity-60';
  const sizes = { sm: 'h-9 px-4 text-[13px]', md: 'h-11 px-5 text-sm', lg: 'h-12 px-6' };
  const variants = {
    primary: 'bg-petrol text-white hover:bg-petrol-deep',
    accent: 'bg-lime text-petrol hover:bg-lime-soft',
    ghost: 'border border-line bg-white text-muted hover:border-petrol',
    danger: 'border border-line bg-white text-danger hover:border-danger',
    onDark: 'border border-white/30 bg-transparent text-white hover:border-white',
  };
  const cls = `${base} ${sizes[size] || sizes.md} ${variants[variant] || variants.primary} ${className}`;
  if (as === 'a') return <a className={cls} {...props}>{children}</a>;
  return <button className={cls} {...props}>{children}</button>;
}

export function Card({ as: Tag = 'div', className = '', children, ...props }) {
  return <Tag className={`rounded-card border border-line bg-white shadow-card ${className}`} {...props}>{children}</Tag>;
}

export function Field({ id, label, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">{label}</label>
      <div className="mt-2">{children}</div>
      {hint && <p className="mt-1 text-[12px] text-muted">{hint}</p>}
    </div>
  );
}

const controlClass = 'w-full rounded-lg border border-line px-4 text-[15px] outline-none focus:border-petrol';

export function Input({ className = '', ...props }) {
  return <input className={`h-12 ${controlClass} ${className}`} {...props} />;
}

export function Textarea({ className = '', ...props }) {
  return <textarea className={`${controlClass} p-3 ${className}`} {...props} />;
}

export function Select({ className = '', children, ...props }) {
  return <select className={`h-12 ${controlClass} bg-white ${className}`} {...props}>{children}</select>;
}

export function Notice({ tone = 'info', children }) {
  const tones = {
    info: 'border-line bg-white text-muted',
    warning: 'border-line bg-warning-soft text-warning',
    danger: 'border-line bg-white text-danger',
    success: 'border-line bg-white text-accent',
  };
  return <p className={`rounded-card border p-4 text-sm ${tones[tone] || tones.info}`}>{children}</p>;
}

export function EmptyState({ title, description, action }) {
  return (
    <Card className="border-dashed p-10 text-center">
      <p className="text-lg font-semibold text-petrol">{title}</p>
      {description && <p className="mx-auto mt-2 max-w-md text-sm text-muted">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </Card>
  );
}

export function SectionTitle({ eyebrow, title, description }) {
  return (
    <div>
      {eyebrow && <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-accent">{eyebrow}</p>}
      <h1 className="mt-1 font-sans text-3xl font-semibold tracking-tight text-petrol">{title}</h1>
      {description && <p className="mt-1 text-sm text-muted">{description}</p>}
    </div>
  );
}
