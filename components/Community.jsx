import { COMMUNITY_LINKS } from '@/lib/company';

const NETS = [
  ['whatsapp', 'wa', '✆', 'WhatsApp', 'Canal de novedades y soporte'],
  ['discord', 'dc', '◈', 'Discord', 'Comunidad, rangos y eventos'],
  ['telegram', 'tg', '➤', 'Telegram', 'Anuncios de proyectos y rondas'],
];

// Solo muestra los canales oficiales configurados. Un enlace vacío o genérico
// (wa.me/ sin número) parece un sitio a medio hacer, así que no se pinta.
export default function Community() {
  const nets = NETS.filter(([k]) => COMMUNITY_LINKS[k]);
  if (!nets.length) return null;
  return (
    <div className="comm" id="comm">
      <div className="comm-panel" id="comm-panel" role="dialog" aria-label="Comunidad inkuby">
        <div className="comm-h">
          <b>Únete a la comunidad</b>
          <small>Canales oficiales. inkuby nunca te pedirá tu frase semilla ni tus claves privadas.</small>
        </div>
        {nets.map(([k, cls, ic, name, desc]) => (
          <a className={'comm-i ' + cls} data-net={k} href={COMMUNITY_LINKS[k]} target="_blank" rel="noopener" key={k}>
            <span className="comm-ic">{ic}</span>
            <span>
              <b>{name}</b>
              <small>{desc}</small>
            </span>
            <em>→</em>
          </a>
        ))}
      </div>
      <button className="comm-btn" id="comm-btn" aria-expanded="false" aria-controls="comm-panel" aria-label="Abrir comunidad">
        <span className="o">💬</span>
        <span className="c">✕</span>
        <em>Comunidad</em>
      </button>
    </div>
  );
}
