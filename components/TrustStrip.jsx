// Franja de confianza: cuatro hechos verificables, cada uno enlazado a su explicación en /confianza.
const ITEMS = [
  ['⛨', 'No custodiamos tus fondos', 'Los pagos van de tu wallet a la del proyecto o comercio.', '/confianza#fondos'],
  ['◎', 'Identidad verificada', 'KYC y KYB con proveedores especializados.', '/confianza#kyc'],
  ['§', 'Registro RIA ante la SEC en trámite', 'Te decimos qué está vigente y qué no.', '/confianza#regulacion'],
  ['⧉', 'Cada movimiento con comprobante', 'Tesorería y contabilidad que puedes revisar.', '/tesoreria'],
];

export default function TrustStrip({ tone = 'light' }) {
  return (
    <ul className={'ik-trust ' + tone} aria-label="Por qué puedes confiar en inkuby">
      {ITEMS.map(([ic, b, s, href]) => (
        <li key={b}>
          <a href={href}>
            <span className="ic" aria-hidden="true">{ic}</span>
            <span><b>{b}</b><small>{s}</small></span>
          </a>
        </li>
      ))}
    </ul>
  );
}
