// Plantilla común de las páginas legales (/legal/*).
// Mientras LEGAL_DRAFT sea true, cada página muestra un aviso de borrador y los
// datos marcados con <Pend> se ven resaltados. Los textos deben pasar por la
// revisión de un abogado antes de publicarse como versión definitiva.
// Se usan <div> y no <section>: el CSS heredado da 110px de padding a todo <section>.

export const LEGAL_DRAFT = true;
export const LEGAL_UPDATED = '21 de diciembre de 2026';
export const LEGAL_VERSION = '2.0';
export const CONTACT_LEGAL = 'legal@inkuby.com';
export const CONTACT_COMPLIANCE = 'compliance@inkuby.com';
export const CONTACT_PRIVACY = 'privacidad@inkuby.com';

export const LEGAL_PAGES = [
  ['/legal', 'Estado regulatorio'],
  ['/legal/terminos', 'Términos y condiciones'],
  ['/legal/privacidad', 'Política de privacidad'],
  ['/legal/aml', 'Política AML/CFT y sanciones'],
  ['/legal/kyc-kyb', 'Reglas KYC y KYB'],
];

// Dato que falta confirmar. Se ve resaltado mientras el texto es un borrador.
export function Pend({ children }) {
  if (!LEGAL_DRAFT) return <span>{children}</span>;
  return (
    <span className="rounded bg-warning-soft px-1 font-medium text-warning" title="Dato pendiente de confirmar">
      [Pendiente: {children}]
    </span>
  );
}

export function P({ children }) {
  return <p className="mt-3 text-[15px] leading-relaxed text-ink">{children}</p>;
}

export function L({ items }) {
  return (
    <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink">
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ul>
  );
}

export function Table({ head, rows }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-card border border-line bg-white">
      <table className="w-full border-collapse text-left text-[14px]">
        <thead className="bg-inset text-petrol">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-line align-top">
              {r.map((c, j) => (
                <td key={j} className="px-4 py-3 text-ink">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function LegalDoc({ path, eyebrow, title, intro, sections }) {
  return (
    <main className="bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-14">
        {LEGAL_DRAFT && (
          <div className="mb-8 rounded-card border border-warning/40 bg-warning-soft px-5 py-4 text-[14px] text-warning">
            <b>Versión preliminar en revisión legal.</b> Este texto se publicará como definitivo cuando lo apruebe nuestro asesor legal. Los datos marcados como pendientes aún no están confirmados.
          </div>
        )}
        <div className="grid items-start gap-10 lg:grid-cols-[240px_1fr]">
          <aside className="lg:sticky lg:top-24">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Centro legal</p>
            <nav className="mt-3 grid gap-1">
              {LEGAL_PAGES.map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className={`rounded-lg px-3 py-2 text-[14px] ${href === path ? 'bg-petrol text-white' : 'text-ink hover:bg-inset'}`}
                  aria-current={href === path ? 'page' : undefined}
                >
                  {label}
                </a>
              ))}
            </nav>
            {sections?.length > 0 && (
              <>
                <p className="mt-8 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">En esta página</p>
                <ol className="mt-3 grid list-none gap-1 pl-0 text-[13px]">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="text-muted hover:text-petrol">
                        {i + 1}. {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </aside>
          <article className="min-w-0">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">{eyebrow}</p>
            <h1 className="mt-3 font-sans text-4xl font-semibold leading-[1.08] tracking-tight text-petrol">{title}</h1>
            <p className="mt-3 text-[13px] text-muted">
              Última actualización: {LEGAL_UPDATED} · Versión {LEGAL_VERSION}
            </p>
            {intro && <div className="mt-6 max-w-3xl text-[16px] leading-relaxed text-ink">{intro}</div>}
            <div className="mt-6 max-w-3xl">
              {sections.map((s, i) => (
                <div key={s.id} id={s.id} className="scroll-mt-24 border-t border-line pt-8 pb-2">
                  <h2 className="text-[22px] font-semibold tracking-tight text-petrol">
                    {i + 1}. {s.title}
                  </h2>
                  {s.body}
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
