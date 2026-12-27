// Portada de inkuby. Diseño: nodo S0rXl de square-us-es.pen.
import LeadForm from '@/components/home/LeadForm';
import { LEGAL_LINKS } from '@/lib/company';
import { urbanist } from '@/lib/fonts';
import s from './home.module.css';

export const metadata = {
  title: 'inkuby — La incubadora',
  description: 'inkuby te conecta con socios inversionistas para poner en marcha tu idea, ampliar tu operación o llegar a nuevos mercados.',
};

const IMG = '/assets/img/inicio/';
const cx = (...names) => names.map((n) => s[n]).join(' ');

const ICONS = {
  right: <path d="M5 12h14M13 6l6 6-6 6" />,
  down: <path d="M12 5v14M6 13l6 6 6-6" />,
  upRight: <path d="M7 17 17 7M8 7h9v9" />,
  downLeft: <path d="M17 7 7 17M16 17H7V8" />,
  swap: <path d="M4 8h16M16 4l4 4-4 4M20 16H4M8 12l-4 4 4 4" />,
  users: <><circle cx="9" cy="8" r="4" /><path d="M2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 9M22 21a7 7 0 0 0-4-6.3" /></>,
  video: <><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m22 8-6 4 6 4z" /></>,
  info: <><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></>,
};
const Icon = ({ name }) => <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>;

// Cifras y nombres que aparecen en el diseño. Confirmar su respaldo antes de publicar.
const REFERENTES = [
  ['paradigm', 'Paradigm', 65, 18],
  ['pantera', 'Pantera Capital', 67, 12],
  ['usv', 'Union Square Ventures', 32, 32],
  ['kirkbi', 'KIRKBI', 58, 16],
  ['kirk-kapital', 'Kirk Kapital', 66, 15],
];
const CIFRAS = [
  { tone: 'dark', title: 'Capital fondeado', amount: '900 millones', note: 'Total de los últimos cuatro años' },
  { tone: 'light', title: 'Inversión promedio', amount: '12.000', note: 'Por inversionista, al año' },
];
const COMUNIDAD = '300.000';
const TARIFA = '15.000';

const PASOS = [
  ['Define tu oferta', 'Define a quién quieres ayudar y qué problema vas a resolver. Resume tu propuesta en una frase y ponla a prueba.'],
  ['Valida la demanda', 'Muestra tu oferta a posibles clientes. Averigua qué valoran, qué dudas tienen y qué problema pagarían por resolver.', 'alt'],
  ['Diseña el lanzamiento', 'Fija un precio, elige un canal de venta y define cómo entregarás lo que prometes.'],
  ['Mide y ajusta', 'Compara consultas, pedidos y ventas. Elige un cambio para tu próxima prueba y define cómo medirlo.', 'dark'],
];
const RETRATOS = ['a', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'b'];
const MOVIMIENTOS = [
  ['Cobro por ventas', '+1.200,00', '1.200,00', true],
  ['Pago a un proveedor', '−180,00', '1.020,00'],
  ['Pago de envíos', '−320,00', '700,00'],
];

export default function Home() {
  return (
    <div className={`${s.home} ${urbanist.variable}`}>
      <main>
        <section className={s.hero} id="incubadora">
          <link rel="preload" as="image" href={`${IMG}hero.webp`} fetchPriority="high" />
          <div className={s['hero-ph']}>
            <div className={s['hero-c']}>
              <h1>Ya tienes clientes.<br />¿Qué falta para crecer?</h1>
              <p>Quizá sea otra máquina para atender los pedidos que hoy quedan en espera. En inkuby revisamos cuánto necesitas, qué cambiaría en tu negocio y cómo contárselo a quienes podrían financiarlo.</p>
              <div className={s['hero-cta']}>
                <a href="#presenta" className={cx('btn', 'btn-lime')}>Presentar mi proyecto <Icon name="right" /></a>
                <a href="/proyectos" className={cx('btn', 'btn-glass')}>Explorar proyectos <Icon name="down" /></a>
              </div>
            </div>
          </div>
          <div className={s.refs}>
            <b>Referentes <br />de inversión</b>
            <ul>
              {REFERENTES.map(([file, name, w, h]) => (
                <li key={file}><img src={`${IMG}ref-${file}.webp`} alt={name} width={w} height={h} /></li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.sect}>
          <div className={s.wrap}>
            <div className={s['sect-head']}>
              <h2>¿Qué pedido podrías<br />aceptar mañana?</h2>
              <p>Buscamos empresas que ya venden y pueden explicar qué les permitiría hacer una inversión. Empieza por ese pedido, esa máquina o esa nueva sede.</p>
            </div>
            <div className={s.bento}>
              <article className={s['b-ind']}>
                <h3>Industria y<br />distribución</h3>
                <p>Aumentar la capacidad de producción, modernizar una línea o distribuir el producto en nuevas regiones.</p>
              </article>
              <div className={s['b-right']}>
                <div className={s['b-top']}>
                  <article className={s['b-serv']}>
                    <div className={s.ph} />
                    <div className={s.tx}>
                      <h3>Servicios empresariales</h3>
                      <p>Amplía tu equipo para atender más contratos o abre una sede cerca de tus nuevos clientes.</p>
                    </div>
                  </article>
                  <article className={s['b-ti']}>
                    <h3>TI, AI o SaaS</h3>
                    <p>Escala tu infraestructura, despliega modelos de IA o lleva tu plataforma a nuevos mercados.</p>
                    <div className={s.ph} />
                  </article>
                </div>
                <article className={s['b-br']}>
                  <div className={s.tx}>
                    <h3>Bienes raíces</h3>
                    <p>Desarrolla una nueva etapa de tu proyecto o prepara inmuebles para su venta o alquiler.</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className={s.prog} id="programa">
          <div className={cx('wrap', 'prog-g')}>
            <div className={s['prog-intro']}>
              <span className={s.kicker}>Programa de incubación</span>
              <h2>De la idea<br />al mercado.</h2>
              <p>Trabaja con un especialista en mercadeo para probar tu oferta con clientes reales y decidir qué lanzar.</p>
            </div>
            {PASOS.map(([title, text, tone], i) => (
              <article className={tone ? cx('step', tone) : s.step} key={title}>
                <span className={s.n}>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="inversionistas">
          <div className={cx('wrap', 'figs')}>
            {CIFRAS.map((f) => (
              <div className={cx('fig', f.tone)} key={f.title}>
                {f.tone === 'dark' && <span className={s.dots} aria-hidden="true" />}
                <h3>{f.title}</h3>
                <div className={s.amt}><b>{f.amount}</b><span>USD</span></div>
                <p>{f.note}</p>
              </div>
            ))}
          </div>
          <div className={s.abun}>
            <div className={s.wrap}>
              <b className={s.num}>{COMUNIDAD}</b>
              <div className={s.nm}><span>inversionistas forman parte de</span><strong>Abundantes.</strong></div>
            </div>
          </div>
          <div className={s.faces}>
            {RETRATOS.map((r) => (
              <img className={/[ab]/.test(r) ? s.tall : undefined} src={`${IMG}retrato-${r}.webp`} alt="" loading="lazy" key={r} />
            ))}
          </div>
          <div className={s.info}>
            <div className={s.wrap}>
              <div>
                <h2>Conoce los proyectos antes de invertir</h2>
                <p>Solicita información sobre cada proyecto, sus riesgos y las condiciones para participar o retirarte.</p>
              </div>
              <LeadForm kind="inversionista" />
            </div>
          </div>
        </section>

        <section className={s.grow} id="expansion">
          <div className={s.wrap}>
            <div className={s.port}>
              <div className={s.pay}>
                <small><Icon name="swap" />Fintech</small>
                <b>Recibe y envía pagos sin fronteras.</b>
              </div>
            </div>
            <div>
              <h2>Lleva tu negocio<span>más lejos.</span></h2>
              <p>Nuestros especialistas te ayudan a captar clientes con campañas locales, abrir canales de venta con socios comerciales y coordinar la logística de cada envío.</p>
            </div>
          </div>
        </section>

        <section className={s.mkt}>
          <div className={s.wrap}>
            <div>
              <span className={s.kicker}>Marketing</span>
              <h2>Campañas mixtas</h2>
            </div>
            <div className={s.modes}>
              <div className={s.mode}>
                <span className={s.ic}><Icon name="users" /></span>
                <div>
                  <h3>Campañas internas</h3>
                  <p>Presentamos tu negocio y tus planes de expansión a inversionistas privados de nuestra comunidad.</p>
                </div>
              </div>
              <div className={s.mode}>
                <span className={s.ic}><Icon name="video" /></span>
                <div>
                  <h3>Campañas en redes sociales</h3>
                  <p>Con aliados como Wunk.agency, creamos videos que muestran lo que haces y ayudan a que más personas conozcan tu marca.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={s.ledger} id="recursos">
          <div className={s.wrap}>
            <div className={s.intro}>
              <h2>Sigue el dinero de tu negocio.</h2>
              <p>¿Cuánto queda después de una venta? Observa cómo cambia el saldo cuando cobras una venta, pagas a un proveedor y cubres los gastos de envío.</p>
            </div>
            <div className={s.book}>
              <div className={s['book-h']}><b>Libro de movimientos</b><span className={s.tag}>Ejemplo</span></div>
              <div className={s.pct}>
                <svg viewBox="0 0 68 68" aria-hidden="true">
                  <circle cx="34" cy="34" r="29.4" fill="none" stroke="#CFDCD9" strokeWidth="9.2" />
                  <circle cx="34" cy="34" r="29.4" fill="none" stroke="#F5813B" strokeWidth="9.2" strokeDasharray="107.7 184.7" transform="rotate(-90 34 34)" />
                </svg>
                <div><b>58,3 %</b><p>del cobro queda en el saldo del ejemplo.</p></div>
              </div>
              <div className={s.sum}>
                <div><small>Negocio</small><strong>Taller Norte</strong></div>
                <div className={s.r}><small>Saldo final</small><strong>700,00<em>USD</em></strong></div>
              </div>
              <table className={s.tbl}>
                <thead><tr><th scope="col">Movimiento</th><th scope="col">Importe</th><th scope="col">Saldo</th></tr></thead>
                <tbody>
                  {MOVIMIENTOS.map(([name, amount, balance, income]) => (
                    <tr key={name}>
                      <td><span className={s.mv}><span className={s.dir}><Icon name={income ? 'downLeft' : 'upRight'} /></span>{name}</span></td>
                      <td className={income ? s.in : undefined}>{amount}</td>
                      <td>{balance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className={s.note}><Icon name="info" />El saldo inicial es de 0,00 USD. Todos los importes son ilustrativos.</p>
            </div>
          </div>
        </section>

        <section className={s.access}>
          <div className={s.wrap}>
            <div>
              <h2>Acceso al<br />programa</h2>
              <a href="#presenta" className={cx('btn', 'btn-dark')}>Presentar mi proyecto <Icon name="down" /></a>
            </div>
            <div className={s.pass}>
              <div className={s.body}>
                <span>Tarifa de entrada</span>
                <div className={s.price}><b>{TARIFA}</b><em>USD</em></div>
                <p>Pago único por proyecto</p>
              </div>
              <span className={s.perf} aria-hidden="true" />
              <span className={s.stub} aria-hidden="true"><svg><use href="#ik-logo" /></svg></span>
            </div>
          </div>
        </section>

        <section className={s.apply} id="presenta">
          <div className={s.wrap}>
            <div>
              <h2>¿Qué sigue para<br />tu negocio?</h2>
              <p className={s.lead}>Cuéntanos qué quieres lanzar o cómo te gustaría ampliar tu operación con socios inversionistas.</p>
              <LeadForm kind="proyecto" />
            </div>
            <div className={s.meeting} />
          </div>
        </section>
      </main>

      <footer className={s.foot}>
        <div className={s.ftr}>
          <div className={s.wrap}>
            <a href="/" className={s.brand} aria-label="inkuby, inicio"><svg aria-hidden="true"><use href="#ik-logo" /></svg>inkuby</a>
            <nav aria-label="Pie de página">
              <a href="#programa">Programa</a>
              <a href="#inversionistas">Comunidad Abundantes</a>
              <a href="#expansion">Expansión</a>
              <a href="#presenta">Presentar mi proyecto</a>
            </nav>
          </div>
        </div>
        <div className={s.legal}>
          <div className={s.wrap}>
            <p>Invertir en proyectos privados implica riesgo, incluida la pérdida del capital. Los importes del libro de movimientos son ilustrativos. ¿Buscas la banca de proyectos tokenizados? <a href="/plataforma">Ir a la plataforma INKUBY</a>.</p>
            <p>
              <a href="/confianza">Centro de confianza</a>
              <a href="/legal">Estado regulatorio</a>
              {LEGAL_LINKS.filter((l) => l.href).map((l) => <a href={l.href} key={l.href}>{l.label}</a>)}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
