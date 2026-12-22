// /.well-known/security.txt (RFC 9116). Renovar Expires antes de que venza.
import { COMPANY, SITE_URL } from '@/lib/company';

export const dynamic = 'force-static';

export function GET() {
  const body = `Contact: mailto:${COMPANY.securityEmail}
Expires: 2027-12-01T00:00:00.000Z
Preferred-Languages: es, en
Canonical: ${SITE_URL}/.well-known/security.txt
Policy: ${SITE_URL}/confianza#seguridad
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
