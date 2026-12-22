// /llms.txt: resumen del sitio para agentes de IA. Dice lo mismo que ven las personas,
// incluidos los trámites pendientes y los riesgos; no agregar aquí nada que el sitio no diga.
import { COMPANY, PUBLIC_PAGES, REGULATORY, SITE_URL, STATE_LABEL } from '@/lib/company';

export const dynamic = 'force-static';

export function GET() {
  const entity = [COMPANY.legalName, COMPANY.jurisdiction, COMPANY.address].filter(Boolean).join(' · ');
  const body = `# ${COMPANY.brand}

> Plataforma tecnológica para financiar proyectos con smart wallets y contabilidad abierta. Sitio en español. Único dominio: ${COMPANY.domain}.

- Entidad operadora: ${entity || 'todavía no publicada en el sitio'}
- Contacto: ${COMPANY.email}
- Los proyectos del catálogo marcados "Ejemplo" son ilustrativos y no aceptan aportes.
- Los retornos publicados son objetivos o estimaciones, no garantías. Se puede perder todo el capital.
- Las cifras del terminal de inkuby Quant y de la clasificación de referidos son ilustrativas.
- Los contratos inteligentes no tienen todavía auditoría externa.
- inkuby nunca pide frases semilla ni claves privadas.

## Estado regulatorio

${REGULATORY.map((r) => `- ${r.title} (${STATE_LABEL[r.state]}): ${r.body}`).join('\n')}

## Páginas

${PUBLIC_PAGES.map(([path, name, desc]) => `- [${name}](${SITE_URL}${path}): ${desc}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
