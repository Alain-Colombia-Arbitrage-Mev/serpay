/* Live ledger (demo) */
(function(){
  const items=[
    ['⇄','Distribución a participantes','Atacama II','− US$31.900'],
    ['↓','Venta de energía','Atacama II','+ US$48.210'],
    ['↓','Renta mensual inquilino A','Hub Bajío','+ US$62.400'],
    ['↓','Exportación lote #14','Café Huila','+ US$27.850'],
    ['◎','Cuota de administración','Hub Bajío','− US$5.170'],
    ['⇄','Distribución a participantes','Hub Bajío','− US$44.300'],
    ['↑','Compra de fertilizante','Café Huila','− US$8.120'],
    ['↓','Nueva participación','Atacama II','+ US$1.500'],
  ];
  const box=document.getElementById('txs');if(!box)return;let i=0;
  const hx=()=>'0x'+Math.random().toString(16).slice(2,6)+'…'+Math.random().toString(16).slice(2,6);
  function add(){
    const [ic,t,p,a]=items[i++%items.length];
    const el=document.createElement('div');el.className='tx';
    el.innerHTML=`<span class="ic">${ic}</span><div>${t}<small>${p} · <span class="mono">${hx()}</span></small></div><span class="amt" style="color:${a.startsWith('+')?'var(--lime)':'var(--ink)'}">${a}</span>`;
    box.prepend(el);while(box.children.length>4)box.lastChild.remove();
  }
  for(let k=0;k<4;k++)add();setInterval(add,2600);
})();

/* Reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* inkuby Quant (demo). Reemplazar EA_DATA con el historial real auditado.
   Reparto anual: 0–30 % para el participante · 30–39 % fee del fondo (30 % sobre el 30 %) · >39 % prima de ejecución inkuby. */
const EA_DATA={
  capital:1000000,
  grossProfit:402300, grossLoss:215300,
  target:.30, fundFee:.30, reserveShare:.10, networkShare:.50,
  months:[['Oct',2.0],['Nov',3.2],['Dic',-1.6],['Ene',2.6],['Feb',1.4],['Mar',-2.5],['Abr',3.9],['May',1.9],['Jun',1.6],['Jul',2.8],['Ago',-0.8],['Sep',3.0]],
  risk:[['Caída desde el máximo',2.5,15,'%'],['Pérdida del día',0.4,3,'%'],['Apalancamiento',1.4,3,'x'],['Mayor exposición (BTC)',21,25,'%']],
};
function quantSplit(r,D){
  const cap=D.target, feeTop=D.target*(1+D.fundFee);
  if(r<=0)return {inv:r,fee:0,exec:0,res:0};
  const inv=Math.min(r,cap), fee=Math.min(Math.max(r-cap,0),feeTop-cap), exec=Math.max(r-feeTop,0);
  return {inv,fee,exec,net:exec*D.networkShare,co:exec*(1-D.networkShare),res:exec*D.reserveShare};
}
(function(){
  if(!document.getElementById('eq'))return;
  const D=EA_DATA, $=id=>document.getElementById(id);
  const usd=n=>(n<0?'− ':'')+'US$'+Math.abs(Math.round(n)).toLocaleString('de-DE');
  const pct=n=>(n>0?'+':'')+n.toFixed(1).replace('.',',')+' %';
  const trading=D.grossProfit-D.grossLoss, r=trading/D.capital, sp=quantSplit(r,D);
  const inv=sp.inv*D.capital, fee=sp.fee*D.capital, exec=sp.exec*D.capital;
  $('aum').textContent=usd(D.capital);
  let e=1,peak=1,dd=0; const pts=[1];
  D.months.forEach(([,m])=>{e*=1+m/100;pts.push(e);peak=Math.max(peak,e);dd=Math.min(dd,e/peak-1)});
  function render(v){
    const isNet=v==='net';
    $('k1l').textContent=isNet?'Neto para el participante 12 meses':'Resultado bruto del EA';
    $('k1').textContent=pct((isNet?inv:trading)/D.capital*100);
    $('k2').textContent=usd(D.grossProfit); $('k3').textContent=usd(-D.grossLoss); $('k4').textContent=pct(dd*100);
    $('flow').innerHTML=[
      ['Ganancias de operaciones',D.grossProfit,'up'],['Pérdidas de operaciones',-D.grossLoss,'down'],['Resultado bruto '+pct(r*100),trading,'',1],
      ['1 · Para participantes (hasta 30 %)',inv,'up'],
      [fee>0?'2 · Fee del fondo (30 % sobre el 30 %)':'2 · Fee del fondo: 0 (no se llegó a 30 %)',-fee,''],
      [exec>0?'3 · Excedente: 50 % inkuby · 50 % bonus comunidad':'3 · Excedente sobre 39 %: 0',-exec,''],
      ['Neto para participantes',inv,'up',1]
    ].map(([k,v,c,t])=>`<div class="r${t?' t':''}"><span>${k}</span><span class="${c}">${usd(v)}</span></div>`).join('');
  }
  $('tview').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;document.querySelectorAll('#tview button').forEach(x=>x.classList.toggle('on',x===b));render(b.dataset.v)});
  render('net');
  const W=600,H=200,min=Math.min(...pts)*.99,max=Math.max(...pts)*1.01;
  const xy=pts.map((p,i)=>[i/(pts.length-1)*W,H-(p-min)/(max-min)*H]);
  const line=xy.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' ');
  $('eq').innerHTML=`<defs><linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4ff1e" stop-opacity=".25"/><stop offset="1" stop-color="#d4ff1e" stop-opacity="0"/></linearGradient></defs>
    ${[.25,.5,.75].map(f=>`<line x1="0" x2="${W}" y1="${H*f}" y2="${H*f}" stroke="#22262a"/>`).join('')}
    <path d="${line} L${W} ${H} L0 ${H} Z" fill="url(#eg)"/><path d="${line}" fill="none" stroke="#d4ff1e" stroke-width="2.5" vector-effect="non-scaling-stroke"/>`;
  $('eqv').textContent='Base 100 → '+(pts[pts.length-1]*100).toFixed(1).replace('.',',');
  $('months').innerHTML=D.months.map(([m,x])=>{const a=Math.min(1,Math.abs(x)/3.5);return `<div style="background:${x>=0?`rgba(212,255,30,${.08+a*.22})`:`rgba(255,107,91,${.08+a*.25})`}"><small>${m}</small><span class="${x>=0?'up':'down'}">${pct(x)}</span></div>`}).join('');
  $('gauges').innerHTML=D.risk.map(([k,v,lim,u])=>{const f=Math.min(100,v/lim*100),c=f<60?'var(--lime)':f<85?'var(--amber)':'var(--red)';return `<div class="gauge"><div><span>${k}</span><b class="mono">${String(v).replace('.',',')}${u} <small>/ ${lim}${u}</small></b></div><div class="bar"><i style="width:${f}%;background:${c}"></i></div></div>`}).join('');
  const P=[['BTCUSDT','buy',1840],['ETHUSDT','sell',-420],['SOLUSDT','buy',960],['XRPUSDT','sell',-180]];
  function tick(){
    P.forEach(p=>p[2]+=Math.round((Math.random()-.5)*120));
    $('positions').innerHTML=P.map(([s,sd,v])=>`<div class="pos"><span class="mono">${s}</span><span class="side ${sd}">${sd==='buy'?'COMPRA':'VENTA'}</span><span class="mono ${v>=0?'up':'down'}">${v>=0?'+':'−'}US$${Math.abs(v).toLocaleString('de-DE')}</span></div>`).join('');
    $('clock').textContent=new Date().toLocaleTimeString('es-ES');
  }
  tick();setInterval(tick,2000);
})();

/* Simulador de reparto inkuby Quant */
(function(){
  if(!document.getElementById('qs-ret'))return;
  const D=EA_DATA, $=id=>document.getElementById(id);
  const usd=n=>(n<0?'− ':'')+'US$'+Math.abs(Math.round(n)).toLocaleString('de-DE');
  const pc=n=>(Math.round(n*1000)/10).toString().replace('.',',')+' %';
  function calc(){
    const cap=+$('qs-cap').value, r=+$('qs-ret').value/100, s=quantSplit(r,D);
    $('qs-cap-v').textContent=usd(cap); $('qs-ret-v').textContent=Math.round(r*100)+' %';
    const rows=[
      ['Resultado bruto del EA',r*cap,r>=0?'up':'down'],
      ['1 · Tu parte ('+pc(s.inv)+')',s.inv*cap,s.inv>=0?'up':'down'],
      ['2 · Fee del fondo ('+pc(s.fee)+')',-s.fee*cap,''],
      ['3 · Excedente ('+pc(s.exec)+')',-s.exec*cap,''],
      ['   ↳ 50 % para inkuby',s.co*cap,'mute'],
      ['   ↳ 50 % bonus para la comunidad Vox Populi',s.net*cap,'mute'],
    ];
    if(s.res>0)rows.push(['   ↳ de la parte de inkuby, a la reserva',s.res*cap,'mute']);
    $('qs-rows').innerHTML=rows.map(([k,v,c])=>`<div class="res-row"><span>${k}</span><b class="${c}">${usd(v)}</b></div>`).join('');
    $('qs-tot').textContent=usd(cap*(1+s.inv)); $('qs-tot').style.color=s.inv<0?'var(--red)':'var(--lime)';
    $('qs-sub').textContent=r<=0?'Año negativo: inkuby no cobra. El freno automático limita la caída a −15 %.':r<=D.target?'Todo el rendimiento es tuyo. inkuby no cobra este año.':'Recibiste tu 30 % completo antes de que inkuby cobrara.';
    const w=x=>Math.max(0,x)/Math.max(r,.3001)*100;
    $('qs-bar').innerHTML=r>0?`<i class="b1" style="width:${w(s.inv)}%"></i><i class="b2" style="width:${w(s.fee)}%"></i><i class="b3" style="width:${w(s.co)}%"></i><i class="b4" style="width:${w(s.net)}%"></i>`:`<i class="bneg" style="width:${Math.abs(r)/.15*100}%"></i>`;
  }
  document.querySelectorAll('#quant-sim input').forEach(x=>x.addEventListener('input',calc));calc();
})();

/* Prueba social: SOLO con datos reales.
   Conectar FEED.endpoint a los eventos on-chain de depósitos (nombre abreviado + país del KYC)
   y LEADERBOARD.endpoint a los pagos reales de Vox Populi. En modo demo se marca "DEMO". */
const FEED={endpoint:null, interval:9000};
const LEADERBOARD={endpoint:null};
const DEMO_LB=[
  ['🇲🇽','Rodrigo A.','Embajador Corona',184,4210],['🇨🇴','Natalia V.','Diamante',152,3680],['🇪🇸','Pablo M.','Red Pro',97,2140],
  ['🇦🇷','Florencia D.','Red Pro',81,1795],['🇨🇱','Tomás R.','Red',46,960],['🇵🇪','Mariana Q.','Red',39,815],['🇺🇸','Kevin O.','Comunidad',21,430],
];
(async function(){
  const usd=n=>'US$'+Math.round(n).toLocaleString('de-DE');
  const hx=()=>'0x'+Math.random().toString(16).slice(2,6)+'…'+Math.random().toString(16).slice(2,6);
  const get=async ep=>{try{const r=await fetch(ep);return await r.json()}catch(e){return null}};
  // leaderboard
  if(document.getElementById('lbody')){
  let lb=LEADERBOARD.endpoint?await get(LEADERBOARD.endpoint):null, lbDemo=!lb;
  lb=lb||DEMO_LB;
  document.getElementById('lbody').innerHTML=lb.map(([f,n,r,c,m],i)=>`<tr><td><span class="pos-n">${i+1}</span></td><td><div class="who"><span>${f}</span>${n}</div></td><td>${r}</td><td>${c}</td><td class="up" style="font-weight:600">${usd(m)}</td></tr>`).join('');
  if(lbDemo)document.getElementById('lbsrc').innerHTML='<span class="dot" style="background:var(--mute);box-shadow:none"></span> Datos ilustrativos';
  }
})();

/* Red ⇄ calculator */
(function(){
  if(!document.getElementById('n1')||!document.getElementById('cap'))return;
  const SUB=[.25,.10,.07,.05,.03], MGMT=[.15,.06,.04,.03,.02];
  const names=['Enlace','Conector','Red','Red Pro','Embajador'];
  const PRO_YEAR=240, FEE=.02;
  const $=id=>document.getElementById(id);
  const fmt=n=>'US$'+Math.round(n).toLocaleString('de-DE');
  function calc(){
    const n=[1,2,3,4,5].map(k=>+$('n'+k).value), cap=+$('cap').value, pro=+$('pro').value/100;
    n.forEach((v,k)=>$('v'+(k+1)).textContent=v); $('vc').textContent=fmt(cap); $('vp').textContent=Math.round(pro*100)+' %';
    const net=n.reduce((a,b)=>a+b,0), mg=cap*FEE, sb=pro*PRO_YEAR;
    const unlocked=[true,n[0]>=3,n[0]>=5,n[0]>=8&&net>=25,n[0]>=10&&net>=60];
    let tot=0,html='',rank=0;
    n.forEach((v,k)=>{
      if(unlocked[k]){rank=k;const c=v*(mg*MGMT[k]+sb*SUB[k]);tot+=c;html+=`<div class="res-row"><span>N${k+1} · ${v} clientes</span><b>${fmt(c)}</b></div>`}
      else html+=`<div class="res-row lock"><span>N${k+1} · bloqueado</span><b>requiere ${names[k]}</b></div>`;
    });
    $('rows').innerHTML=html;$('tot').textContent=fmt(tot);$('totm').textContent='≈ '+fmt(tot/12)+' al mes · '+net+' clientes en tu red';
    $('rank').innerHTML='<span class="dot"></span> Rango: '+names[rank];
    const nxt=unlocked.indexOf(false);
    if(nxt<0){$('next').innerHTML='⇄ Tienes los <b>5 niveles</b> desbloqueados.';return}
    const need=[0,3,5,8,10][nxt], needNet=[0,0,0,25,60][nxt];
    const extra=n[nxt]*(mg*MGMT[nxt]+sb*SUB[nxt]);
    const parts=[]; if(n[0]<need)parts.push(`${need-n[0]} directos más`); if(net<needNet)parts.push(`${needNet-net} clientes más en tu red`);
    $('next').innerHTML=`⇄ Con ${parts.join(' y ')} llegas a <b>${names[nxt]}</b> y desbloqueas N${nxt+1}: <b style="color:var(--lime)">+${fmt(extra)}</b> al año con tu red actual.`;
  }
  document.querySelectorAll('#simulador input').forEach(el=>el.addEventListener('input',calc));calc();
})();

/* Agente inkuby · respuestas guiadas sobre categorías, planes, requisitos y proyectos */
(function(){
  const msgs=document.getElementById('msgs');if(!msgs)return;
  const say=(t,who)=>{const d=document.createElement('div');d.className='m '+who;d.innerHTML=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d};
  const link=(href,text)=>'<a href="'+href+'" style="color:inherit;font-weight:700;text-decoration:underline">'+text+'</a>';
  const kb=[
    [/regulad|regulaci|licencia|\bsec\b|\bria\b|legal|fraude|estafa|scam|confiable|leg[ií]tim|custodi/i,'inkuby tiene <b>en trámite</b> su solicitud de registro como asesor de inversiones (RIA) ante la SEC; todavía no está registrada como RIA. También tiene <b>en trámite</b> su registro MSB; mientras tanto, las remesas se prestan con socios regulados. <b>No custodiamos tus fondos</b>: los pagos van de tu wallet a la del proyecto o comercio. El KYC y KYB lo hacen proveedores especializados. Nunca te pediremos tu frase semilla. Todo el detalle, en '+link('/confianza','el centro de confianza')+'.'],
    [/categor|acept|sector|real estate|digital|financier|colegio|cl[ií]nica|clinica|ong/i,'Trabajamos con seis categorías: <b>Real Estate</b> (5 % sobre capital desembolsado, con 2–4 etapas), <b>Productos digitales</b> (30 %), <b>Productos financieros</b> (8 %, por riesgo de crash) y <b>Colegios, Clínicas y ONG</b> con tarifa personalizada. Solo aceptamos proyectos con interés anual mínimo del 20 % y no aceptamos restaurantes o comida rápida independientes (solo cadenas de 2 o más locales). '+link('/pricing','Ver comisiones')],
    [/filantrop|donaci|ser especial|brasil/i,'La filantropía está activa: puedes <b>donar a SER ESPECIAL (Brasil)</b> desde '+link('/filantropia','la página de Filantropía')+'. inkuby recauda la donación con NOWPayments y transfiere el aporte a la asociación. Desde US$5 y con confirmación por email si dejas tu correo.'],
    [/dep[oó]sit|retir|rampa|wallet|saldo/i,'En las rampas de dinero cobramos <b>1,5 % al depositar</b> y <b>1,5 % al retirar</b>. En proyectos, el fee de ingreso se cobra además según el plan, y las comisiones por categoría se descuentan del desembolso efectivo: Real Estate 5 %, digitales 30 %, financieros 8 %; colegios, clínicas y ONG con tarifa personalizada. Si una ronda no alcanza su soft cap, se devuelve el 100 %, fee incluido.'],
    [/comisi|fee|cu[aá]nto cobr|cu[aá]nto cuesta|precio|vale|presentar|listing|plan|starter|growth|enterprise/i,'Nuestros costos actuales: <b>fee de ingreso por proyecto</b> según el hard cap: Starter <b>US$10.000</b> (US$1M–5M), Growth <b>US$15.000</b> (US$5M–15M) y Enterprise <b>US$20.000</b> (US$15M–20M), cobrado neto con NOWPayments. Después, <b>comisión por categoría sobre el desembolso</b>: Real Estate 5 %, productos digitales 30 %, productos financieros 8 % y colegios/clínicas/ONG con tarifa personalizada. Depósito y retiro: 1,5 % cada uno. Si una ronda no alcanza el soft cap, se devuelve el 100 %, fee incluido. '+link('/pricing','Ver comisiones')+' · '+link('/presentar-proyecto','Presentar proyecto')],
    [/interes|inter[eé]s|rendimiento|20 ?%|retorno|anual/i,'El interés anual mínimo que aceptamos es del <b>20 %</b>. El plan de pago se calcula con tu <b>hard cap</b> (capital objetivo máximo). '+link('/presentar-proyecto','Calcular mi plan')],
    [/real estate|inmobili|tokeniz|rwa|inmueble|flipping|habitaci|apartamento|oficina|bodega|local/i,'Real Estate se tokeniza como RWA: pedimos tipo de inmueble (oficinas, casas, bodegas, consultorios, residencial, locales, mixto o terreno), unidades y habitaciones, avalúo, renta, ocupación, máximo de inversionistas, si harán flipping y el diseño del token: renta, fraccionamiento o flipping en <b>Ethereum o Bitcoin Lightning</b>. El KYC/KYB es obligatorio; el resto de documentos se puede subir después. '+link('/presentar-proyecto','Empezar')],
    [/runway|caja|burn|business plan|modelo financiero|mrr|arr|ltv|churn/i,'El runway es <b>caja disponible ÷ burn mensual</b>. Un fondo suele pedir 12–18 meses de operación o el siguiente hito de ingresos. En el formulario pedimos MRR/ARR, crecimiento, clientes, caja, burn, margen, CAC, LTV y churn; si aún no lo tienes claro, puedes omitirlo y compartirlo en privado. '+link('/presentar-proyecto','Completar modelo')],
    [/document|kyc|kyb|papel|escritura|aval[uú]o/i,'Para cobrar solo exigimos el <b>KYC/KYB</b>. Los demás documentos (escritura, avalúo, estados financieros, business plan, proyecciones) se pueden omitir; un analista los solicita en privado o después. '+link('/presentar-proyecto','Ver el formulario')],
    [/pago|pagar|nowpayments|factura|comprobante|cripto|lightning|ethereum/i,'El pago se hace con <b>NOWPayments</b> por el valor exacto del plan, sin sumarle comisiones de la pasarela (las asume inkuby). Al confirmarse te enviamos por email un <b>comprobante de pago</b> con los datos del emisor (VANDERCORE S.A.S, NIT 902085630-7). '+link('/presentar-proyecto','Ir al pago')],
    [/registro|registr|mi cuenta/i,'Puedes registrarte como <b>persona, empresa, colegio, clínica u ONG</b>. Pedimos datos internacionales (identificación fiscal, dirección, ciudad, código postal) y contacto por email, WhatsApp y Telegram. '+link('/registro','Registrarme')],
    [/riesgo|perder|garant|seguro/i,'Son inversiones de alto riesgo: un proyecto puede rendir menos de lo esperado o fracasar, y podrías perder capital. Cada ficha muestra riesgo, supuestos y contabilidad. Diversifica y aporta solo lo que puedas permitirte perder. '+link('/proyectos','Ver proyectos')],
    [/qui[eé]nes son|equipo|empresa|inkuby es|qui[eé]n es/i,'inkuby es una plataforma de financiamiento de proyectos con fichas claras, tokenización y comisiones basadas en resultados. '+link('/negocio','Así ganamos')],
    [/contacto|hablar|email|correo|whatsapp|telegram|soporte/i,'Escríbenos a <b>hola@inkuby.com</b> y verifica que el correo termine en <b>@inkuby.com</b>. También puedes registrarte en '+link('/registro','/registro')+'.'],
    [/proyecto|oportunidad|invertir|ronda|cat[aá]logo/i,'En el catálogo ves cada proyecto con su soft cap, hard cap, plazo y ficha de riesgo. Pregúntame por un proyecto por su nombre y te doy el resumen. '+link('/proyectos','Ver catálogo')],
    [/gracias|genial|perfecto|listo/i,'¡Con gusto! Si quieres, te explico comisiones, los planes de presentación o cómo tokenizar un proyecto.'],
    [/hola|buenas|hey|qu[eé] tal/i,'Hola 👋 Soy el Agente inkuby. Puedo explicarte las categorías, comisiones, planes de pago, requisitos, runway, RWA y los proyectos del catálogo. ¿Qué quieres saber?']
  ];
  function projectAnswer(q){
    const list=(typeof window!=='undefined'&&Array.isArray(window.PROJECTS))?window.PROJECTS:[];
    if(!list.length)return '';
    const norm=(x)=>String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    const words=norm(q).split(/[^a-z0-9]+/).filter((w)=>w.length>3);
    if(!words.length)return '';
    const hit=list.find((p)=>words.some((w)=>norm(p.name+' '+(p.sector||'')+' '+(p.summary||'')).includes(w)));
    if(!hit)return '';
    return '<b>'+hit.name+'</b> · '+(hit.sector||'')+'<br>'+String(hit.summary||'').slice(0,220)+' '+link('/proyecto?p='+hit.slug,'Ver ficha del proyecto');
  }
  function answer(q){
    const typing=say('<span class="ag-dots">Escribiendo…</span>','a');
    setTimeout(function(){
      const hit=kb.find((r)=>r[0].test(q));
      const p=hit?'':projectAnswer(q);
      typing.innerHTML=hit?hit[1]:(p||'No tengo una respuesta exacta para eso todavía. Puedo ayudarte con: categorías aceptadas, comisiones (5 %/30 %/8 %), planes de pago (US$10.000/15.000/20.000), requisitos, runway, documentación, tokenización RWA o el registro. También puedes escribir a <b>hola@inkuby.com</b>. Temas: categorías, comisiones y planes, requisitos, runway, RWA, documentos, pagos, registro, donaciones y proyectos.');
      msgs.scrollTop=msgs.scrollHeight;
    },550);
  }
  say('Hola, soy el <b>Agente inkuby</b>. Te explico las categorías, comisiones, planes y requisitos de un proyecto antes de que decidas. ¿Qué quieres saber?','a');
  const sugg=document.getElementById('sugg');
  if(sugg)sugg.addEventListener('click',function(e){if(e.target.tagName==='BUTTON'){say(e.target.textContent,'u');answer(e.target.textContent)}});
  const chatf=document.getElementById('chatf');
  if(chatf)chatf.addEventListener('submit',function(e){e.preventDefault();const i=document.getElementById('chati');const q=i.value.trim();if(!q)return;say(q.replace(/</g,'&lt;'),'u');i.value='';answer(q)});
  /* Evita que las tarjetas flotantes tapen el chat mientras el agente está en pantalla. */
  const agente=document.getElementById('agente');
  if(agente&&'IntersectionObserver' in window){
    new IntersectionObserver(function(entries){entries.forEach(function(en){document.body.classList.toggle('agente-activo',en.isIntersecting)})},{threshold:0.25}).observe(agente);
  }
})();

/* En formularios largos ocultamos las tarjetas flotantes para no tapar campos */
if(/^\/(presentar-proyecto|registro)/.test(location.pathname))document.body.classList.add('floats-hidden');

/* Vox Populi simulator */
(function(){
  if(!document.getElementById('vx-c'))return;
  const OV=[.10,.06,.04,.03,.02], names=['Conector','Comunidad','Esmeralda','Rubí','Diamante'];
  const $=id=>document.getElementById(id), fmt=n=>'US$'+Math.round(n).toLocaleString('de-DE');
  function calc(){
    const c=+$('vx-c').value,l=+$('vx-l').value,e=+$('vx-e').value,n1=+$('vx-1').value,d=+$('vx-d').value,a=+$('vx-a').value;
    $('vx-c-v').textContent=c;$('vx-l-v').textContent=l;$('vx-e-v').textContent=e;$('vx-1-v').textContent=n1;$('vx-d-v').textContent=d;$('vx-a-v').textContent=fmt(a);
    const team=n1+d, own=c*20+l*8+e*150;
    const unlocked=[true,n1>=3,n1>=5,n1>=8&&team>=25,n1>=10&&team>=60];
    const per=[n1,d/4,d/4,d/4,d/4];
    let tot=own, rank=0, html=`<div class="res-row"><span>Tu actividad</span><b>${fmt(own)}</b></div>`;
    per.forEach((p,k)=>{
      if(unlocked[k]){rank=k;const v=p*a*OV[k];tot+=v;html+=`<div class="res-row"><span>Equipo N${k+1} · ${Math.round(OV[k]*100)} %</span><b>${fmt(v)}</b></div>`}
      else html+=`<div class="res-row lock"><span>Equipo N${k+1} · bloqueado</span><b>requiere ${names[k]}</b></div>`;
    });
    $('vx-rows').innerHTML=html;$('vx-tot').textContent=fmt(tot);$('vx-sub').textContent='≈ '+fmt(tot*12)+' al año · '+team+' promotores en tu equipo';
    $('vx-rank').innerHTML='<span class="dot"></span> Rango: '+names[rank];
  }
  document.querySelectorAll('#vox-sim input').forEach(x=>x.addEventListener('input',calc));calc();
})();

/* ===== Utilidades de proyectos ===== */
const SE = {
  usd: n => 'US$' + Math.round(n).toLocaleString('de-DE'),
  compact: n => n >= 1e6 ? 'US$' + String(+(n / 1e6).toFixed(2)).replace('.', ',') + 'M' : n >= 1e3 ? 'US$' + Math.round(n / 1e3) + 'k' : 'US$' + n,
  riskLabel: r => r === 'high' ? ['Riesgo alto', 'r-high'] : ['Riesgo medio-alto', 'r-mid'],
  goLive: p => {
    if (!p.golive) return { short: 'Ya está al aire', long: 'Ya está operando: no hay tiempo de espera.', date: null };
    const d = new Date(p.deadline + 'T12:00'); d.setMonth(d.getMonth() + p.golive);
    const date = d.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
    return { short: p.golive + (p.golive === 1 ? ' mes' : ' meses') + ' tras el cierre', long: p.golive + (p.golive === 1 ? ' mes' : ' meses') + ' desde el cierre de la ronda, estimado para ' + date + '.', date };
  },
  daysLeft: d => Math.ceil((new Date(d + 'T23:59:59') - new Date()) / 864e5),
  statusClass: s => s === 'Abierto' ? 'st-open' : s === 'Financiado' ? 'st-done' : 'st-soon',
  capmeter: (p, lg) => {
    const pct = Math.min(100, p.raised / p.hardcap * 100), soft = p.softcap / p.hardcap * 100, ok = p.raised >= p.softcap;
    const state = p.status === 'Financiado' ? '<b class="up">✓ Hard cap completado</b>'
      : p.status === 'Próximamente' ? '<b style="color:#8fd0ff">Abre pronto</b>'
      : ok ? '<b class="up">✓ Soft cap alcanzado</b>' : '<b style="color:var(--amber)">Faltan ' + SE.compact(p.softcap - p.raised) + ' para el soft cap</b>';
    return `<div class="cm${ok ? ' ok' : ''}${lg ? ' lg' : ''}">
      <div class="cm-top">${state}<span class="mono">${pct.toFixed(0)} %</span></div>
      <div class="cm-track"><span class="cm-guard" style="width:${soft}%"></span><i class="cm-fill" style="width:${pct}%"></i><span class="cm-mk" style="left:${soft}%"></span><span class="cm-mk end"></span></div>
      <div class="cm-leg"><div><small>Recaudado</small><b>${SE.compact(p.raised)}</b></div><div class="c" style="left:${Math.min(66, Math.max(34, soft))}%"><small>Soft cap</small><b>${SE.compact(p.softcap)}</b></div><div class="r"><small>Hard cap</small><b>${SE.compact(p.hardcap)}</b></div></div>
      ${lg ? `<div class="cm-note"><span class="cm-sw g"></span>Zona de garantía: si la ronda cierra aquí, recibes el 100 % de vuelta.<span class="cm-sw f"></span>Recaudado</div>` : ''}
    </div>`;
  },
  capbar: p => {
    const pct = Math.min(100, p.raised / p.hardcap * 100), soft = p.softcap / p.hardcap * 100;
    return `<div class="capbar${p.raised >= p.softcap ? ' reached' : ''}"><i style="width:${pct}%"></i><span class="mk" style="left:${soft}%"><em>Soft cap</em></span></div>`;
  }
};

/* Tarjetas de proyecto con categorías y ranking */
const CAT_LABEL={energia:'Energía',logistica:'Logística',agro:'Agro',inmobiliario:'Inmobiliario',tecnologia:'Tecnología',impacto:'Impacto'};
const maxTarget=p=>parseFloat(String(p.target||'').split('–').pop())||0;
const isRec=p=>(p.score||0)>=86;
const isHigh=p=>((typeof p.targetMax==='number')?p.targetMax:maxTarget(p))>=18;
function projectBadges(p){
  // Los proyectos del catálogo estático son ejemplos: se marcan siempre para no confundirlos con rondas reales.
  return (p.real?'':'<span class="badge demo">Ejemplo</span>')+(isRec(p)?'<span class="badge rec">★ Recomendado</span>':'')+(isHigh(p)?'<span class="badge high">Mayor retorno estimado</span>':'');
}
function projectCard(p){
  const [rl,rc]=SE.riskLabel(p.risk);
  return `<a href="/proyecto?p=${p.slug}" class="card proj reveal on">
    <div class="top img" style="background:linear-gradient(180deg,rgba(10,11,12,.05) 30%,rgba(10,11,12,.85)),url(assets/img/${p.slug}-card.webp) center/cover,#171a1c">
      <span class="pill">${p.flag} ${p.sector} · ${p.country}</span><span class="risk ${rc}">${rl}</span>
      <span class="status ${SE.statusClass(p.status)}">${p.status}</span>
    </div>
    <div class="body">
      <div class="bages">${projectBadges(p)}</div>
      <div><h3>${p.name}</h3><p>${p.summary}</p></div>
      <div class="kv"><div><small>Retorno estimado</small><b>${p.target}</b></div><div><small>Plazo</small><b>${p.term} meses</b></div><div><small>Ticket mín.</small><b>US$${p.ticket}</b></div></div>
      <div>${SE.capmeter(p)}</div>
      <div class="go-row"><span class="go">Ver proyecto →</span><span class="cat">${CAT_LABEL[p.category]||p.sector}</span></div>
    </div></a>`;
}

/* ===== Catálogo ===== */
(function () {
  const box = document.getElementById('catalog'); if (!box || !window.PROJECTS) return;
  const state = { status: 'all', cat: 'all' };
  let portal = [];

  // Normaliza los proyectos del portal para que compartan filtros y ranking con
  // el catálogo ilustrativo.
  const asItem = p => ({
    kind: 'portal', raw: p, name: p.title, summary: p.summary, sector: p.sector, country: p.country,
    category: p.category, score: p.score || 0, targetMax: (p.target || 0) / 100, status: 'Abierto',
  });
  const asStatic = p => ({ kind: 'static', raw: p, name: p.name, category: p.category, score: p.score || 0, targetMax: maxTarget(p), status: p.status });

  const matches = it => {
    const p = it.raw;
    if (state.cat === 'recomendado' && !isRec(it)) return false;
    if (state.cat === 'alto' && !isHigh(it)) return false;
    if (state.cat !== 'all' && state.cat !== 'recomendado' && state.cat !== 'alto' && it.category !== state.cat) return false;
    if (state.status === 'all') return true;
    if (state.status === 'app') return it.kind === 'static' && !!p.app;
    return it.status === state.status;
  };

  function render() {
    const items = [...portal.map(asItem), ...PROJECTS.map(asStatic)]
      .filter(matches)
      .sort((a, b) => b.score - a.score);
    box.innerHTML = items.length
      ? items.map(it => (it.kind === 'portal' ? portalCard(it.raw) : projectCard(it.raw))).join('')
      : '<p class="cat-empty">Todavía no hay proyectos en esta categoría.</p>';
    const n = document.getElementById('cat-count');
    if (n) n.textContent = items.length;
  }

  const portalCard = p => {
    const cat = CAT_LABEL[p.category] || p.sector || 'Proyecto';
    const cover = p.cover_file_id ? `url(${(box.dataset.api || '').replace(/\/$/, '')}/api/files/${p.cover_file_id}) center/cover,` : '';
    return `<a href="/oportunidad/${p.id}" class="card proj reveal on portal">
      <div class="top img portal-top${cover ? ' con-foto' : ''}"${cover ? ` style="background:linear-gradient(180deg,rgba(10,11,12,.15) 40%,rgba(10,11,12,.85)),${cover}#173B3D"` : ''}><span class="pill">${p.country}</span><span class="status">Nuevo</span></div>
      <div class="body">
        <div class="bages"><span class="badge rec">★ Publicado</span>${isHigh({ raw: p, targetMax: (p.target || 0) / 100 }) ? '<span class="badge high">Alto rendimiento</span>' : ''}</div>
        <div><h3>${p.title}</h3><p>${p.summary}</p></div>
        <div class="kv"><div><small>Retorno objetivo</small><b>${(p.target / 100).toFixed(1)} %</b></div><div><small>Plazo</small><b>${p.term_months} meses</b></div><div><small>Ticket mín.</small><b>US$${Math.round(p.ticket / 100)}</b></div></div>
        <div class="capinfo mute"><span>Soft cap ${Math.round(p.soft_cap / 100).toLocaleString('de-DE')} USD</span><span>Hard cap ${Math.round(p.hard_cap / 100).toLocaleString('de-DE')} USD</span></div>
        <div class="go-row"><span class="go">Ver proyecto →</span><span class="cat">${cat}</span></div>
      </div></a>`;
  };

  const statusBar = document.getElementById('filters');
  if (statusBar) statusBar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    statusBar.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    state.status = b.dataset.f; render();
  });
  const catBar = document.getElementById('catfilters');
  if (catBar) catBar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    catBar.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    state.cat = b.dataset.c; render();
  });

  const apiBase = (box.dataset.api || '').replace(/\/$/, '');
  if (apiBase) {
    fetch(apiBase + '/api/projects?status=published&limit=24')
      .then(r => (r.ok ? r.json() : null))
      .then(d => { portal = (d && d.projects) || []; render(); })
      .catch(() => {});
  }
  render();
})();

/* ===== Página de proyecto ===== */
(function () {
  const root = document.getElementById('pd'); if (!root || !window.PROJECTS) return;
  const slug = new URLSearchParams(location.search).get('p');
  const p = PROJECTS.find(x => x.slug === slug) || PROJECTS[0];
  document.title = p.name + ' — inkuby';
  const [rl, rc] = SE.riskLabel(p.risk), pct = p.raised / p.hardcap * 100, days = SE.daysLeft(p.deadline);
  const cta = !p.real ? `<a href="/registro?goal=proyectos" class="btn btn-lime" style="justify-content:center;width:100%">Avisarme cuando abra una ronda →</a>`
    : p.status === 'Abierto' ? `<a href="/registro?p=${p.slug}" class="btn btn-lime" style="justify-content:center;width:100%">Participar en este proyecto →</a>`
    : p.status === 'Próximamente' ? `<a href="/registro?p=${p.slug}" class="btn btn-lime" style="justify-content:center;width:100%">Avisarme cuando abra →</a>`
    : `<span class="btn btn-ghost" style="justify-content:center;width:100%;cursor:default">Ronda completada</span><a href="/registro?p=${p.slug}" class="btn btn-ghost" style="justify-content:center;width:100%">Comprar en mercado secundario</a>`;
  root.innerHTML = `
  <nav class="crumbs"><a href="/proyectos">Proyectos</a> / <span>${p.name}</span></nav>
  <div class="pd-hero-img" style="background-image:linear-gradient(180deg,rgba(10,11,12,0) 50%,rgba(10,11,12,.6)),url(assets/img/${p.slug}.webp)" role="img" aria-label="${p.name}"></div>
  <div class="pd-head" style="--c:${p.color}">
    <div class="tags"><span class="pill">${p.flag} ${p.sector} · ${p.country}</span><span class="status ${SE.statusClass(p.status)}">${p.status}</span><span class="risk ${rc}">${rl}</span></div>
    ${p.real ? '' : '<p style="margin-top:14px"><span class="ik-example">ⓘ Proyecto de ejemplo: muestra cómo se ve una ficha. Las cifras son ilustrativas y no se aceptan aportes.</span></p>'}
    <h1 class="page-title" style="margin:18px 0 12px;text-align:left">${p.name}</h1>
    <p class="lead">${p.summary}</p>
  </div>
  <div class="pd-grid">
    <div class="pd-main">
      <div class="kv big-kv"><div><small>Retorno estimado</small><b>${p.target}</b></div><div><small>Plazo</small><b>${p.term} meses</b></div><div><small>Ticket mínimo</small><b>US$${p.ticket}</b></div><div><small>Participantes</small><b>${p.investors.toLocaleString('de-DE')}</b></div><div><small>Al aire</small><b>${p.golive ? p.golive + ' m tras el cierre' : 'Ya opera'}</b></div></div>
      <div class="card pd-sec"><h3>Sobre el proyecto</h3><p>${p.about}</p></div>
      <div class="card pd-sec golive">
        <h3>Tiempo hasta estar al aire</h3>
        <div class="gl-track">
          <div class="gl-step done"><span></span><small>Hoy</small><b>Ronda ${p.status === 'Financiado' ? 'cerrada' : p.status === 'Próximamente' ? 'por abrir' : 'abierta'}</b></div>
          <div class="gl-line"></div>
          <div class="gl-step ${p.status === 'Financiado' ? 'done' : ''}"><span></span><small>${new Date(p.deadline + 'T12:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}</small><b>Cierre de la ronda</b></div>
          <div class="gl-wait" style="flex:${Math.max(1, p.golive)}"><em>${p.golive ? p.golive + (p.golive === 1 ? ' mes' : ' meses') + ' de espera' : 'sin espera'}</em></div>
          <div class="gl-step live ${p.golive === 0 ? 'done' : ''}"><span></span><small>${SE.goLive(p).date || 'Ya opera'}</small><b>Al aire</b></div>
        </div>
        <p>${SE.goLive(p).long} Durante la espera no hay distribuciones: el proyecto está construyendo, contratando o lanzando. La fecha queda escrita en el contrato de la ronda y, si se retrasa más de 90 días, el contrato lo marca públicamente como retrasado.</p>
      </div>
      <div class="card pd-sec rc" id="calc">
        <h3>Calculadora de retorno estimado</h3>
        <p class="rc-intro">Cuánto podrías recibir al final de los ${p.term} meses, ya descontados el fee de depósito, el success fee y el fee de retiro.</p>
        <div class="rc-in">
          <label for="rc-amt">¿Cuánto quieres aportar?</label>
          <div class="rc-amt"><span>US$</span><input type="number" id="rc-amt" min="${p.ticket}" max="1000000" step="50" value="${Math.max(p.ticket, 1000)}" inputmode="numeric"></div>
          <input type="range" id="rc-range" min="${p.ticket}" max="50000" step="50" value="${Math.max(p.ticket, 1000)}" aria-label="Monto a aportar">
          <div class="rc-quick">${[500, 1000, 5000, 10000, 25000].filter(v => v >= p.ticket).map(v => `<button type="button" data-v="${v}">${SE.compact(v)}</button>`).join('')}</div>
        </div>
        <div class="rc-sc" id="rc-sc"></div>
        <div class="flow" id="rc-flow"></div>
        <p class="note" style="margin-top:12px">Escenarios calculados con el retorno estimado del proyecto (${p.target} anual) y el plazo de ${p.term} meses${p.golive ? `, que incluye ${p.golive} ${p.golive === 1 ? 'mes' : 'meses'} de espera hasta estar al aire sin distribuciones` : ''}. Es una estimación, no una promesa: un proyecto puede devolver menos de lo aportado o nada.</p>
      </div>
      ${p.app ? (() => { const a = p.app, net = a.price * .78, gross = a.subsTarget * a.price; return `<div class="card pd-sec"><h3>Economía de la app</h3>
        <div class="kv big-kv" style="margin-bottom:18px"><div><small>Suscriptores hoy</small><b>${a.subsNow.toLocaleString('de-DE')}</b></div><div><small>Meta</small><b>${a.subsTarget.toLocaleString('de-DE')}</b></div><div><small>Precio mensual</small><b>US$${a.price.toFixed(2).replace('.', ',')}</b></div><div><small>Bruto al mes en la meta</small><b>${SE.compact(gross)}</b></div></div>
        <div class="usebar"><div><span>Avance hacia la meta de suscriptores</span><b>${(a.subsNow / a.subsTarget * 100).toFixed(0)} %</b></div><div class="bar"><i style="width:${a.subsNow / a.subsTarget * 100}%"></i></div></div>
        <div class="flow" style="margin-top:14px">
          <div class="r"><span>Suscripción mensual</span><span>US$${a.price.toFixed(2).replace('.', ',')}</span></div>
          <div class="r"><span>Comisión de la tienda (≈22 %)</span><span>− US$${(a.price * .22).toFixed(2).replace('.', ',')}</span></div>
          <div class="r t"><span>Ingreso neto por suscriptor</span><span>US$${net.toFixed(2).replace('.', ',')}</span></div>
          <div class="r"><span>Vox Populi, máximo 35 % del neto</span><span>hasta US$${(net * .35).toFixed(2).replace('.', ',')}</span></div>
          <div class="r"><span>Cancelación mensual estimada</span><span>${(a.churn * 100).toFixed(0)} %</span></div>
        </div>
        <a href="/economia-apps" class="go" style="display:inline-block;margin-top:14px">Ver el flujo económico completo y el runway de la red →</a>
      </div>`; })() : ''}
      <div class="card pd-sec"><h3>Uso de los fondos</h3>${p.use.map(([k, v]) => `<div class="usebar"><div><span>${k}</span><b>${v} %</b></div><div class="bar"><i style="width:${v}%"></i></div></div>`).join('')}</div>
      <div class="card pd-sec"><h3>Hitos</h3><div class="miles">${p.milestones.map(([d, t, ok]) => `<div class="${ok ? 'ok' : ''}"><span></span><small>${d}</small><b>${t}</b></div>`).join('')}</div></div>
      <div class="card pd-sec"><h3>Comisiones de este proyecto</h3>
        <div class="flow">
          <div class="r"><span>Fee de depósito</span><span>1,5 %</span></div>
          <div class="r"><span>Cuota de administración</span><span>2 % anual</span></div>
          <div class="r"><span>Success fee</span><span>20 % del excedente sobre 8 % anual</span></div>
          <div class="r"><span>Comisión de desembolso (la paga el proyecto)</span><span>${(p.disbursementFee * 100).toFixed(0)} %</span></div>
          <div class="r"><span>Fee de retiro</span><span>1,5 %</span></div>
        </div>
        <p class="note" style="margin-top:12px">Si la ronda no alcanza el soft cap antes del ${new Date(p.deadline + 'T12:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}, recibes el 100 % de vuelta, incluido el fee de depósito.</p>
      </div>
      <div class="card pd-sec"><h3>Contrato inteligente</h3>
        <div class="flow">
          <div class="r"><span>Red</span><span class="mono avax-badge">Avalanche C-Chain</span></div>
          <div class="r"><span>Estándar</span><span class="mono">ERC-6960 · Dual Layer Token</span></div>
          <div class="r"><span>mainId · subId</span><span class="mono">${p.mainId} · ${p.subId} (Serie A)</span></div>
          <div class="r"><span>Precio por token</span><span class="mono">US$1</span></div>
          <div class="r"><span>Soft cap · hard cap</span><span class="mono">${SE.usd(p.softcap)} · ${SE.usd(p.hardcap)}</span></div>
          <div class="r"><span>Al aire comprometido (goLiveBy)</span><span class="mono">${SE.goLive(p).date || 'ya opera'}</span></div>
          <div class="r"><span>Tolerancia antes de marcar retraso</span><span class="mono">90 días</span></div>
          <div class="r"><span>Contrato del token</span><span class="mono mute">Se publica al desplegar</span></div>
          <div class="r"><span>Wallet administrativa del proyecto</span><span class="mono mute">Multisig 2 de 3 · se publica al desplegar</span></div>
        </div>
        <a href="/tecnologia#erc6960" class="go" style="display:inline-block;margin-top:14px">Cómo funcionan nuestros contratos →</a>
      </div>
      <div class="card pd-sec"><h3>Contabilidad on-chain <span class="pill" style="font-weight:400;margin-left:8px">Vista de ejemplo</span></h3>
        ${p.ledger.length ? `<div class="tscroll"><table><thead><tr><th>Fecha</th><th>Concepto</th><th>Monto</th><th>Tx</th></tr></thead><tbody>${p.ledger.map(([d, c, a]) => `<tr><td>${d}</td><td>${c}</td><td class="${a > 0 ? 'up' : ''}">${a > 0 ? '+ ' : '− '}${SE.usd(Math.abs(a))}</td><td class="mono hash">0x${Math.random().toString(16).slice(2, 6)}…${Math.random().toString(16).slice(2, 6)}</td></tr>`).join('')}</tbody></table></div>`
        : '<p>La contabilidad se abre con el primer aporte de la ronda.</p>'}
      </div>
      <div class="pd-2">
        <div class="card pd-sec"><h3>Documentos</h3><ul class="docs">${p.docs.map(d => `<li><span>▤</span>${d}</li>`).join('')}</ul></div>
        <div class="card pd-sec riskbox" style="padding:24px"><h3 style="color:var(--amber)">Riesgos principales</h3><ul class="docs">${p.risks.map(r => `<li><span style="color:var(--amber)">!</span>${r}</li>`).join('')}</ul></div>
      </div>
    </div>
    <aside class="pd-side">
      <div class="card invest">
        <div class="t-h"><span>Ronda Serie A</span><span class="mono up">${pct.toFixed(1).replace('.', ',')} %</span></div>
        <div class="bigraised">${SE.usd(p.raised)}</div>
        <small class="mute">de ${SE.usd(p.hardcap)} · hard cap</small>
        ${SE.capmeter(p, true)}
        <div class="flow" style="margin-top:18px">
          <div class="r"><span>Soft cap</span><span>${p.raised >= p.softcap ? '<b class="up">Alcanzado ✓</b>' : 'Faltan ' + SE.usd(p.softcap - p.raised)}</span></div>
          <div class="r"><span>${days > 0 ? 'Cierra en' : 'Cerró'}</span><span>${days > 0 ? days + ' días' : new Date(p.deadline + 'T12:00').toLocaleDateString('es-ES')}</span></div>
        </div>
        ${p.real && p.status === 'Abierto' ? `<div class="field" style="margin-top:18px"><label for="amt">¿Cuánto quieres depositar? <b id="amt-v"></b></label><input type="range" id="amt" min="${p.ticket}" max="20000" step="50" value="1000"></div>
        <div class="flow" id="amt-flow"></div>` : ''}
        <div style="display:grid;gap:10px;margin-top:18px">${cta}<a href="#calc" class="btn btn-ghost" style="justify-content:center;width:100%">Calcular mi retorno estimado ↓</a></div>
        <small class="fine">Retorno estimado, no garantizado. Puedes perder parte o todo tu capital.</small>
      </div>
    </aside>
  </div>`;
  /* Calculadora de retorno estimado */
  (function () {
    const nums = (p.target.match(/[\d,.]+/g) || ['0']).map(x => parseFloat(x.replace(',', '.')) / 100);
    const lo = nums[0], hi = nums[1] ?? nums[0], mid = (lo + hi) / 2, years = p.term / 12;
    const pc = n => (Math.round(n * 1000) / 10).toString().replace('.', ',') + ' %';
    const est = (a, r) => {
      const fee = a * .015, cap = a - fee, gross = r * years, pref = .08 * years;
      const inv = gross <= pref ? gross : pref + (gross - pref) * .8;
      const sf = gross > pref ? (gross - pref) * .2 * cap : 0;
      const before = cap * (1 + inv), wfee = before * .015, back = before - wfee;
      return { fee, cap, grossAmt: cap * gross, pref: Math.min(gross, pref) * cap, sf, wfee, back, gain: back - a, annual: Math.pow(back / a, 1 / years) - 1 };
    };
    const $a = document.getElementById('rc-amt'), $r = document.getElementById('rc-range');
    function draw(a) {
      a = Math.max(p.ticket, Math.min(1000000, +a || 0));
      const sc = [['Bajo', lo], ['Estimado', mid], ['Alto', hi]].map(([k, r]) => [k, r, est(a, r)]);
      document.getElementById('rc-sc').innerHTML = sc.map(([k, r, e], i) => `<div class="${i === 1 ? 'on' : ''}"><small>Escenario ${k.toLowerCase()} · ${pc(r)} anual</small><b>${SE.usd(e.back)}</b><span class="up">+ ${SE.usd(e.gain)}</span><em>≈ ${pc(e.annual)} neto al año</em></div>`).join('')
        + `<div class="loss"><small>Si el proyecto fracasa</small><b>Hasta −${SE.usd(a)}</b><span>Puedes perder todo lo aportado</span></div>`;
      const e = sc[1][2];
      document.getElementById('rc-flow').innerHTML = [
        ['Aportas', SE.usd(a)], ['Fee de depósito 1,5 %', '− ' + SE.usd(e.fee)], ['Tokens que recibes', Math.round(e.cap).toLocaleString('de-DE') + ' tokens'],
        ['Ganancia del proyecto en ' + p.term + ' meses (escenario estimado)', '+ ' + SE.usd(e.grossAmt)], ['Success fee de inkuby (20 % sobre el 8 % anual)', '− ' + SE.usd(e.sf)],
        ['Fee de retiro 1,5 %', '− ' + SE.usd(e.wfee)], ['Recibes al final', SE.usd(e.back)]
      ].map(([k, v], i, arr) => `<div class="r${i === arr.length - 1 ? ' t' : ''}"><span>${k}</span><span${i === arr.length - 1 ? ' class="up"' : ''}>${v}</span></div>`).join('');
    }
    $a.addEventListener('input', () => { $r.value = $a.value; draw($a.value); });
    $a.addEventListener('change', () => { const v = Math.max(p.ticket, +$a.value || p.ticket); $a.value = v; $r.value = v; draw(v); });
    $r.addEventListener('input', () => { $a.value = $r.value; draw($r.value); });
    document.querySelector('.rc-quick').addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; $a.value = $r.value = b.dataset.v; draw(b.dataset.v); });
    draw($a.value);
  })();
  const amt = document.getElementById('amt');
  if (amt) {
    const upd = () => {
      const a = +amt.value, fee = a * .015, net = a - fee;
      document.getElementById('amt-v').textContent = SE.usd(a);
      document.getElementById('amt-flow').innerHTML = `<div class="r"><span>Fee de depósito 1,5 %</span><span>− ${SE.usd(fee)}</span></div><div class="r t"><span>Recibes en tokens</span><span class="up">${Math.round(net).toLocaleString('de-DE')} tokens</span></div>`;
    };
    amt.addEventListener('input', upd); upd();
  }
})();

/* ===== Formulario de registro =====
   Conectar FORM.endpoint a tu backend o CRM (recibe JSON por POST). */
const FORM = { endpoint: /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? null : '/api/lead' };
(function () {
  const params = new URLSearchParams(location.search);
  let ref = params.get('ref');
  try { if (ref) localStorage.setItem('se_ref', ref); else ref = localStorage.getItem('se_ref'); } catch (e) {}
  document.querySelectorAll('.lead-form').forEach(f => {
    if (ref) f.elements['ref'].value = ref;
    const proj = params.get('p');
    const byPage = { credito: 'Prestar o pedir crédito', trading: 'inkuby Quant (trading)', red: 'Vox Populi (referidos)', 'vox-populi': 'Vox Populi (promover proyectos)', negocio: 'Remesas y tarjeta' };
    const pg = location.pathname.split('/').pop();
    if (byPage[pg]) f.elements['interest'].value = byPage[pg];
    if (proj) f.elements['interest'].value = 'Participar en proyectos';
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const err = f.querySelector('.err'), name = f.elements['name'].value.trim(), email = f.elements['email'].value.trim(), wa = f.elements['whatsapp'].value.replace(/\D/g, '');
      const bad = !name ? 'Escribe tu nombre.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? 'Revisa tu email.' : wa.length < 7 ? 'Revisa tu número de WhatsApp.' : !f.elements['consent_contact'].checked ? 'Necesitamos tu consentimiento para contactarte.' : '';
      if (bad) { err.textContent = bad; err.hidden = false; return; }
      err.hidden = true;
      const data = { website: f.elements['website'].value, name, email, whatsapp: f.elements['cc'].value + wa, interest: f.elements['interest'].value, consent_contact: true, consent_marketing: f.elements['consent_marketing'].checked, ref: f.elements['ref'].value || null, project: proj || null, page: location.pathname, ts: new Date().toISOString() };
      const btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Creando tu cuenta…';
      let demo = !FORM.endpoint;
      if (!demo) { try { const r = await fetch(FORM.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); if (!r.ok) throw 0; } catch (x) { btn.disabled = false; btn.textContent = 'Crear mi cuenta gratis →'; err.textContent = 'No pudimos enviar tus datos. Inténtalo de nuevo.'; err.hidden = false; return; } }
      f.querySelector('.fields').hidden = true;
      const ok = f.querySelector('.ok-state'); ok.hidden = false; ok.querySelector('.ok-name').textContent = name.split(' ')[0];
      ok.querySelector('.ok-demo').hidden = !demo;
    });
  });
})();

/* Destacados en la portada */
(function(){
  const box=document.getElementById('featured'); if(!box||!window.PROJECTS)return;
  const count=document.getElementById('pcount'); if(count)count.textContent=PROJECTS.length;
  const top=[...PROJECTS].sort((a,b)=>(b.score||0)-(a.score||0)).slice(0,3);
  box.innerHTML=top.map(projectCard).join('');
})();

/* Medidor de ejemplo en proyectos.html */
(function(){const el=document.querySelector('[data-capdemo]');if(el&&typeof SE!=='undefined')el.innerHTML=SE.capmeter({raised:1620000,softcap:1200000,hardcap:2400000,status:'Abierto'},true)})();

/* ===== Economía de las apps + runway de la red ===== */
(function(){
  if(!document.getElementById('app-sim'))return;
  const $=id=>document.getElementById(id);
  const usd=n=>(n<0?'− ':'')+'US$'+Math.abs(Math.round(n)).toLocaleString('de-DE');
  const usd2=n=>'US$'+n.toFixed(2).replace('.',',');
  const pc=n=>(Math.round(n*10)/10).toString().replace('.',',')+' %';
  function model(){
    const subs=+$('ap-subs').value, price=+$('ap-price').value, store=+$('ap-store').value/100, ref=+$('ap-ref').value/100,
      eff=+$('ap-eff').value/100, opex=+$('ap-opex').value/100, churn=+$('ap-churn').value/100, cac=+$('ap-cac').value;
    const gross=subs*price, st=gross*store, net=gross-st, red=net*.35*ref*eff, op=gross*opex, newSubs=subs*churn, mkt=newSubs*(1-ref)*cac;
    return {subs,price,store,ref,eff,opex,churn,cac,gross,st,net,red,op,newSubs,mkt,profit:net-red-op-mkt};
  }
  function render(){
    const m=model();
    $('ap-subs-v').textContent=m.subs.toLocaleString('de-DE'); $('ap-price-v').textContent=usd2(m.price); $('ap-store-v').textContent=pc(m.store*100);
    $('ap-ref-v').textContent=pc(m.ref*100); $('ap-eff-v').textContent=pc(m.eff*100); $('ap-opex-v').textContent=pc(m.opex*100);
    $('ap-churn-v').textContent=pc(m.churn*100); $('ap-cac-v').textContent=usd(m.cac);
    $('ap-rows').innerHTML=[
      ['Ingreso bruto',m.gross,'up'],['Comisión de la tienda',-m.st,''],['Ingreso neto',m.net,'',1],
      ['Comisiones Vox Populi ('+pc(m.red/m.net*100)+' del neto)',-m.red,''],['Costos de operación',-m.op,''],
      ['Marketing: '+Math.round(m.newSubs*(1-m.ref)).toLocaleString('de-DE')+' altas fuera de la comunidad',-m.mkt,'']
    ].map(([k,v,c,t])=>`<div class="res-row"${t?' style="font-weight:600"':''}><span>${k}</span><b class="${c}">${usd(v)}</b></div>`).join('');
    $('ap-profit').textContent=usd(m.profit); $('ap-profit').style.color=m.profit<0?'var(--red)':'var(--lime)';
    $('ap-profit-sub').textContent=pc(m.profit/m.gross*100)+' del bruto · '+usd(m.profit*12)+' al año · se reparte en el proyecto con los participantes primero';
    // una suscripción
    const per=x=>x/m.subs, segs=[
      ['Tienda de apps',per(m.st),'#4a5056'],['Vox Populi',per(m.red),'var(--c-rd)'],['Operación',per(m.op),'var(--c-fee)'],
      ['Marketing',per(m.mkt),'var(--c-co)'],['Utilidad del proyecto',Math.max(0,per(m.profit)),'var(--lime)']];
    $('dollar').innerHTML=segs.map(([k,v,c])=>`<i style="flex:${Math.max(v,0.0001)};background:${c}" title="${k}"></i>`).join('');
    $('dollar-leg').innerHTML=`<div class="dl-total"><small>Suscripción</small><b>${usd2(m.price)}</b></div>`+segs.map(([k,v,c])=>`<div><span class="xs-sw" style="background:${c}"></span><small>${k}</small><b>${usd2(v)}</b><em>${pc(v/m.price*100)}</em></div>`).join('');
    runway(m);
  }
  function runway(m){
    if(!$('rw-lag'))return;
    const lag=+$('rw-lag').value, res=+$('rw-res').value, g=+$('rw-g').value/100, lm=lag/30, top=+$('rw-top').value/100;
    $('rw-top-v').textContent=pc(top*100);
    $('rw-lag-v').textContent=lag+' días'; $('rw-res-v').textContent=usd(res); $('rw-g-v').textContent=pc(g*100);
    const float=m.red*lm*Math.pow(1+g,lm), rec=float*1.5, cover=float>0?res/float:99, months=m.red>0?res/m.red:99, topUp=m.net*.65*top, gap=Math.max(0,rec-res), fill=gap<=0?0:(topUp>0?gap/topUp:Infinity);
    const st=cover>=1.5?['Holgada','up']:cover>=1?['Justa','']:['Insuficiente: pagos en cola','down'];
    $('rw-rows').innerHTML=[
      ['Comisiones a la comunidad al mes',usd(m.red)],['Dinero que la comunidad cobra antes de que pague la tienda',usd(float)],
      ['Reserva recomendada (1,5 veces)',usd(rec)],['Cobertura de la reserva',(Math.round(cover*100)/100).toString().replace('.',',')+'x'],
      ['Aporte mensual de inkuby a la reserva',usd(topUp)+' <small class="mute">('+pc(topUp/m.net*100)+' del neto)</small>'],
      ['Tiempo para llegar a la reserva recomendada',gap<=0?'<span class="up">Meta cubierta · aporte en pausa</span>':(fill===Infinity?'<span class="down">Sin aporte</span>':fill.toFixed(1).replace('.',',')+' meses')],
      ['Estado',`<span class="${st[1]}">${st[0]}</span>`]
    ].map(([k,v])=>`<div class="res-row"><span>${k}</span><b>${v}</b></div>`).join('');
    $('rw-months').textContent=(months>=99?'99+':months.toFixed(1).replace('.',','))+' meses';
    $('rw-months').style.color=cover>=1?'var(--lime)':'var(--red)';
    $('rw-sub').textContent='Si la tienda dejara de pagar por completo, la reserva cubriría ese tiempo de comisiones.';
  }
  document.querySelectorAll('#app-sim input,#runway-sim input').forEach(x=>x.addEventListener('input',render)); render();
})();

/* ===== Crédito con la tarjeta inkuby ===== */
(function(){
  if(!document.getElementById('lend-sim'))return;
  const $=id=>document.getElementById(id);
  const usd=n=>(n<0?'− ':'')+'US$'+Math.abs(Math.round(n)).toLocaleString('de-DE');
  const LEND=.15, MONTHLY=.018, REM=.013;
  let pool='tarjeta';
  $('ld-pool').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('ld-pool').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));pool=b.dataset.p;lend()});
  function lend(){
    const a=+$('ld-amt').value, m=+$('ld-m').value, fee=a*.015, lent=a-fee, rem=pool==='remesas', int=rem?lent*REM*m:lent*LEND*m/12;
    $('ld-amt-v').textContent=usd(a); $('ld-m-v').textContent=m+(m===1?' mes':' meses');
    $('ld-rows').innerHTML=[['Depósito',usd(a)],['Fee de depósito 1,5 %','− '+usd(fee)],['Prestado en el pool',usd(lent)],['Retorno',rem?'1,3 % mensual (≈15,6 % anual)':'15 % anual'],['Destino',rem?'Empresas de remesas':'Tarjeta inkuby']]
      .map(([k,v])=>`<div class="res-row"><span>${k}</span><b>${v}</b></div>`).join('');
    $('ld-tot').textContent=usd(int); $('ld-sub').textContent='≈ '+usd(int/m)+' al mes · respaldado por el fondo de protección y el capital de inkuby';
  }
  function borrow(){
    // Cuotas iguales con 1,8 % mensual sobre el saldo pendiente.
    const a=+$('bw-amt').value, m=+$('bw-m').value, q=a*MONTHLY/(1-Math.pow(1+MONTHLY,-m)), total=q*m, int=total-a;
    $('bw-amt-v').textContent=usd(a); $('bw-m-v').textContent=m+(m===1?' mes':' meses');
    $('bw-rows').innerHTML=[['Monto usado',usd(a)],['Interés','1,8 % mensual (21,6 % anual)'],['Cuota mensual',usd(q)],['Total a pagar',usd(total)]]
      .map(([k,v])=>`<div class="res-row"><span>${k}</span><b>${v}</b></div>`).join('');
    $('bw-tot').textContent=usd(int); $('bw-sub').textContent='Pagando en '+m+(m===1?' cuota':' cuotas')+' iguales. Si pagas antes, pagas menos interés.';
  }
  document.querySelectorAll('#lend-sim input').forEach(x=>x.addEventListener('input',lend));
  document.querySelectorAll('#borrow-sim input').forEach(x=>x.addEventListener('input',borrow));
  document.querySelectorAll('.cr-pick').forEach(b=>b.addEventListener('click',()=>{
    const t=$('ld-pool').querySelector('[data-p="'+b.dataset.p+'"]'); if(t)t.click();
    $('lend-sim').scrollIntoView({behavior:'smooth',block:'center'});
  }));
  lend(); borrow();
})();

/* ===== Onboarding de 3 pasos (permiso de contacto) ===== */
(function(){
  const root=document.getElementById('ob'); if(!root)return;
  const $=id=>document.getElementById(id);
  const params=new URLSearchParams(location.search);
  const Q2={
    vox:['¿Cuántas personas crees que podrías invitar?',['Aún no lo sé','Menos de 10','Entre 10 y 50','Más de 50']],
    financiar:['¿Cuánto necesita tu proyecto?',['Menos de US$250.000','US$250.000 – US$1M','Más de US$1M','Quiero una campaña de marketing']],
    tarjeta:['¿Qué usarías más?',['La tarjeta para pagar','Enviar dinero a otro país','Recibir pagos','Todo lo anterior']],
    explorar:['¿Qué te gustaría entender primero?',['Cómo funcionan los proyectos','Cómo se protege mi dinero','Cómo gana dinero inkuby','Cómo ganar recomendando']],
    _:['¿Con cuánto te gustaría empezar?',['Aún no lo sé, quiero aprender','Menos de US$500','US$500 – US$5.000','Más de US$5.000']]
  };
  const NEXT={
    proyectos:['Mientras tanto, revisa los proyectos abiertos y usa la calculadora de cada uno.',[['/proyectos','Ver proyectos abiertos →',1],['/tecnologia#avalanche','Cómo verificarlo en la blockchain']]],
    quant:['Mientras tanto, mira el reparto y los límites de riesgo de inkuby Quant.',[['/trading#reparto','Ver cómo se reparte →',1],['/safe','Cómo funciona tu Safe']]],
    credito:['Mientras tanto, calcula lo que generaría tu dinero en cada pool.',[['/credito#prestar','Abrir el simulador →',1],['/credito#pedir','Cómo funciona la línea de crédito']]],
    vox:['Tu código de Vox Populi llega con tu acceso. Mientras tanto, calcula lo que podría generar tu comunidad.',[['/vox-populi#campanas','Ver campañas activas']]],
    tarjeta:['Mientras tanto, conoce la tarjeta y cuánto cuestan las remesas.',[['/negocio#tarjeta','Ver la tarjeta →',1],['/negocio#comisiones','Todas las comisiones']]],
    financiar:['Nuestro equipo te escribe para entender tu proyecto.',[['/vox-populi#para-proyectos','Lanzar una campaña →',1],['/proyectos#caps','Cómo funcionan las rondas']]],
    explorar:['Empieza por aquí: tres páginas que explican todo.',[['/tecnologia','Cómo funciona →',1],['/safe','Cómo se protege el dinero'],['/negocio','Cómo ganamos dinero']]]
  };
  const state={goal:null,amount:null,channel:'whatsapp',frequency:'relevante',project:params.get('p')||null,ref:null};
  try{state.ref=params.get('ref')||localStorage.getItem('se_ref');if(params.get('ref'))localStorage.setItem('se_ref',params.get('ref'))}catch(e){}

  function show(n){
    root.querySelectorAll('.ob-step').forEach(s=>s.hidden=+s.dataset.step!==n);
    $('ob-bar').style.width=Math.min(100,n/3*100)+'%';
    $('ob-step-label').textContent=n>3?'¡Listo!':'Paso '+n+' de 3';
    $('ob-back').hidden=n===1||n>3;
    root.dataset.step=n;
  }
  function pickGoal(g,advance){
    state.goal=g;
    $('ob-goals').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.goal===g));
    const [q,opts]=Q2[g]||Q2._;
    $('ob-q2').textContent=q;
    $('ob-amounts').innerHTML=opts.map(o=>`<button type="button" data-v="${o}"><b>${o}</b></button>`).join('');
    if(advance)show(2);
  }
  $('ob-goals').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pickGoal(b.dataset.goal,true)});
  $('ob-amounts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;state.amount=b.dataset.v;$('ob-amounts').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));setTimeout(()=>show(3),150)});
  $('ob-back').addEventListener('click',()=>show(Math.max(1,+root.dataset.step-1)));
  root.querySelectorAll('.ob-chips').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));state[g.dataset.name]=b.dataset.v}));

  // Llegada desde una página o un proyecto: preselecciona y avanza.
  const g=params.get('goal')||(state.project?'proyectos':null);
  if(state.project&&window.PROJECTS){const p=PROJECTS.find(x=>x.slug===state.project);if(p){$('ob-context').hidden=false;$('ob-context').innerHTML='Te interesa <b>'+p.name+'</b>. Te avisaremos de su ronda.'}}
  if(g&&(Q2[g]||NEXT[g])){pickGoal(g,true)}else{show(1)}

  const f=$('ob-form');
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const err=f.querySelector('.err'), el=n=>f.elements[n];
    const name=el('name').value.trim(), email=el('email').value.trim(), wa=el('whatsapp').value.replace(/\D/g,'');
    const bad=!name?'Escribe tu nombre.':!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)?'Revisa tu email.':wa.length<7?'Revisa tu número de WhatsApp.':!el('consent_contact').checked?'Necesitamos tu permiso para contactarte.':'';
    if(bad){err.textContent=bad;err.hidden=false;return}
    err.hidden=true;
    const labels={proyectos:'Participar en proyectos',quant:'inkuby Quant (trading)',credito:'Prestar o pedir crédito',vox:'Vox Populi (referidos)',tarjeta:'Remesas y tarjeta',financiar:'Tengo un proyecto para financiar',explorar:'Quiero entender primero'};
    const data={website:el('website').value,name,email,whatsapp:el('cc').value+wa,interest:labels[state.goal]||'',goal:state.goal,amount:state.amount,channel:state.channel,frequency:state.frequency,
      consent_contact:true,consent_marketing:el('consent_marketing').checked,ref:state.ref||null,project:state.project,page:location.pathname+'#onboarding',ts:new Date().toISOString()};
    const btn=f.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='Enviando…';
    const demo=!FORM.endpoint;
    if(!demo){try{const r=await fetch(FORM.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!r.ok)throw 0}catch(x){btn.disabled=false;btn.textContent='Listo, quiero empezar →';err.textContent='No pudimos enviar tus datos. Inténtalo de nuevo.';err.hidden=false;return}}
    const [txt,links]=NEXT[state.goal]||NEXT.explorar;
    const via=state.channel==='email'?'tu email':state.channel==='ambos'?'WhatsApp y email':'WhatsApp';
    $('ob-done-name').textContent=name.split(' ')[0];
    $('ob-done-text').textContent='Te escribimos por '+via+(state.frequency==='semanal'?' con un resumen semanal. ':' solo cuando haya algo para ti. ')+txt;
    $('ob-next').innerHTML=links.map(([h,t,p])=>`<a href="${h}" class="btn ${p?'btn-lime':'btn-ghost'}" style="justify-content:center">${t}</a>`).join('')+'<button type="button" class="btn btn-ghost" style="justify-content:center" onclick="document.getElementById(\'comm-btn\')?.click()">Unirme a la comunidad</button>';
    $('ob-demo').hidden=!demo;
    show(4);
  });
})();

/* ===== Remesas: tarifas por destino, calculadora y comparación ===== */
// La comisión no depende del tipo de cambio: la cotización es la del mercado, sin recargo.
const REMESAS={
  co:{name:'Colombia',flag:'🇨🇴',fee:.019,min:2.49,eta:'minutos',ccy:'COP'},
  us:{name:'EE. UU.',flag:'🇺🇸',fee:.012,min:1.99,eta:'minutos',ccy:'USD'},
  br:{name:'Brasil',flag:'🇧🇷',fee:.022,min:2.49,eta:'minutos (PIX)',ccy:'BRL'},
  as:{name:'Asia',flag:'🌏',fee:.025,min:3.49,eta:'1–24 horas',ccy:'USD'},
  rw:{name:'Otros destinos',flag:'🌎',fee:.035,min:4.99,eta:'1–48 horas',ccy:'USD'},
};
const MARKET_AVG=.062;
(function(){
  if(!document.getElementById('rm-sim'))return;
  const $=id=>document.getElementById(id);
  const usd=n=>'US$'+n.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2});
  const pc=n=>(Math.round(n*1000)/10).toString().replace('.',',')+' %';
  const quote=(c,a)=>{const r=REMESAS[c],fee=Math.max(a*r.fee,r.min);return {fee,gets:Math.max(0,a-fee)}};
  const rates={USD:1};
  let c='co';

  // Cotización referencial del mercado (se fija al confirmar el envío).
  fetch('https://open.er-api.com/v6/latest/USD').then(r=>r.json()).then(d=>{if(d&&d.rates){Object.assign(rates,d.rates);calc()}}).catch(()=>{});

  $('rm-cards').innerHTML=Object.entries(REMESAS).map(([k,r])=>{const q=quote(k,300);return `<button class="card rm-card" data-c="${k}">
    <span class="rm-flag">${r.flag}</span><b>${r.name}</b><span class="rm-pct">${pc(r.fee)}</span>
    <small>Mínimo ${usd(r.min)} · llega en ${r.eta}</small><em>Envías US$300 → pagas ${usd(q.fee)}</em></button>`}).join('');

  function select(k){c=k;$('rm-dest').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.c===k));calc()}
  $('rm-dest').addEventListener('click',e=>{const b=e.target.closest('button');if(b)select(b.dataset.c)});
  $('rm-cards').addEventListener('click',e=>{const b=e.target.closest('.rm-card');if(!b)return;select(b.dataset.c);document.getElementById('rm-sim').scrollIntoView({behavior:'smooth',block:'center'})});

  function calc(){
    const a=Math.max(0,+$('rm-amt').value||0), r=REMESAS[c], q=quote(c,a), rate=rates[r.ccy];
    const local=r.ccy!=='USD'&&rate&&rate!==1;
    $('rm-lines').innerHTML=[
      ['Comisión '+(a*r.fee<r.min?'(mínimo por envío)':pc(r.fee)),'− '+usd(q.fee)],
      ['Cotización',local?'1 USD = '+rate.toLocaleString('de-DE',{maximumFractionDigits:2})+' '+r.ccy:'del mercado, sin recargo'],
      ['Llega en',r.eta]
    ].map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('');
    $('rm-get').textContent=local?(q.gets*rate).toLocaleString('de-DE',{maximumFractionDigits:0})+' '+r.ccy:usd(q.gets);
    $('rm-get-usd').textContent=local?'≈ '+usd(q.gets):'';
    const mkt=a*MARKET_AVG;
    $('rm-save').innerHTML=a?`Ahorras <b class="up">${usd(Math.max(0,mkt-q.fee))}</b> frente al promedio mundial`:'';
    $('rm-cmp-amt').textContent=a.toLocaleString('de-DE'); $('rm-cmp-dest').textContent=r.name;
    const max=Math.max(mkt,q.fee)||1;
    $('rm-bars').innerHTML=[['inkuby',q.fee,'lime'],['Promedio mundial (≈6 %)',mkt,'gray']]
      .map(([k,v,cl])=>`<div class="rm-bar"><div><span>${k}</span><b>${usd(v)}</b></div><i class="${cl}" style="width:${Math.max(2,v/max*100)}%"></i></div>`).join('');
  }
  $('rm-amt').addEventListener('input',calc); calc();
})();

/* ===== Tesorería en vivo (OKX, solo lectura) ===== */
(function(){
  if(!document.getElementById('ts-pos'))return;
  const $=id=>document.getElementById(id);
  const usd=n=>n==null?'—':(n<0?'− ':'')+'US$'+Math.abs(Math.round(n)).toLocaleString('de-DE');
  const px=n=>n==null?'—':n.toLocaleString('de-DE',{maximumFractionDigits:n<100?3:1});
  const cls=n=>n==null?'':n>=0?'up':'down';
  const DEMO={demo:true,totalEquityUsd:1250000,positions:[
      {instId:'BTC-USD-SWAP',side:'long',size:4.2,avgPx:61850,markPx:62410,lever:2,upl:2352,notionalUsd:262122},
      {instId:'AVAX-USD-SWAP',side:'short',size:9000,avgPx:27.4,markPx:27.9,lever:2,upl:-4500,notionalUsd:251100}],
    fills:[['BTC-USD-SWAP','sell',62120,1.1,1840],['AVAX-USD-SWAP','buy',27.1,4000,-620],['BTC-USD-SWAP','buy',61500,1.5,0],['AVAX-USD-SWAP','sell',28.3,3500,910],['BTC-USD-SWAP','sell',60980,0.8,-410]]
      .map(([instId,side,px,size,pnl],i)=>({instId,side,px,size,pnl,ts:Date.now()-(i+1)*5.4e6}))};
  function render(d){
    const pos=d.positions||[], fills=d.fills||[];
    const open=pos.reduce((a,p)=>a+Math.abs(p.notionalUsd||0),0), upl=pos.reduce((a,p)=>a+(p.upl||0),0), pnl=fills.reduce((a,f)=>a+(f.pnl||0),0);
    $('ts-total').textContent=usd(d.totalEquityUsd); $('ts-open').textContent=usd(open);
    $('ts-upl').textContent=usd(upl); $('ts-upl').className=cls(upl);
    $('ts-pnl').textContent=usd(pnl); $('ts-pnl').className=cls(pnl);
    $('ts-pos').innerHTML=pos.length?pos.map(p=>`<tr><td class="mono">${p.instId.split('-').slice(0,2).join('/')}</td><td><span class="side ${p.side==='short'?'sell':'buy'}">${p.side==='short'?'CORTO':'LARGO'}</span></td><td class="mono">${px(Math.abs(p.size))}</td><td class="mono">${px(p.avgPx)}</td><td class="mono">${px(p.markPx)}</td><td class="mono ${cls(p.upl)}">${usd(p.upl)}</td></tr>`).join('')
      :'<tr><td colspan="6" style="color:var(--mute)">Sin posiciones abiertas en este momento.</td></tr>';
    $('ts-fills').innerHTML=fills.slice(0,8).map(f=>`<div class="pos"><span class="mono">${f.instId.split('-').slice(0,2).join('/')} <small style="color:var(--mute)">${new Date(f.ts).toLocaleString('es-ES',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}</small></span><span class="side ${f.side==='sell'?'sell':'buy'}">${f.side==='sell'?'VENTA':'COMPRA'}</span><span class="mono ${cls(f.pnl)}">${f.pnl?usd(f.pnl):'abre'}</span></div>`).join('')||'<p style="color:var(--mute);font-size:13px">Sin operaciones recientes.</p>';
    $('ts-src').innerHTML=d.demo?'<span class="dot" style="background:var(--mute)"></span> Datos ilustrativos':'<span class="dot"></span> En vivo desde OKX';
    $('ts-upd').textContent=d.demo?'':'Actualizado '+new Date(d.updatedAt).toLocaleTimeString('es-ES');
  }
  async function load(){
    try{const r=await fetch('/api/tesoreria',{cache:'no-store'});const d=await r.json();if(d.configured&&!d.error){render(d);return}}catch(e){}
    render(DEMO);
  }
  load(); setInterval(load,30000);
})();
/* Perfiles ilustrativos del diseno square-us-es.pen (slider inferior).
   Generado por tools/make_inversionistas.py: no editar a mano. */
const INV_DEMO=[{"name":"Andrés M.","country":"Colombia","amount":2500,"project":"Parque Solar Atacama II","at":"2026-11-20","photo":"assets/img/comunidad/retratos/andres-m.webp","flag":"assets/img/comunidad/banderas/co.webp"},{"name":"Valentina R.","country":"Uruguay","amount":1800,"project":"Parque Solar Atacama II","at":"2026-11-19","photo":"assets/img/comunidad/retratos/valentina-r.webp","flag":"assets/img/comunidad/banderas/uy.webp"},{"name":"Camila P.","country":"Argentina","amount":3600,"project":"Parque Solar Atacama II","at":"2026-11-18","photo":"assets/img/comunidad/retratos/camila-p.webp","flag":"assets/img/comunidad/banderas/ar.webp"},{"name":"Diego A.","country":"México","amount":5000,"project":"Parque Solar Atacama II","at":"2026-11-17","photo":"assets/img/comunidad/retratos/diego-a.webp","flag":"assets/img/comunidad/banderas/mx.webp"},{"name":"Lucía G.","country":"Ecuador","amount":950,"project":"Parque Solar Atacama II","at":"2026-11-16","photo":"assets/img/comunidad/retratos/lucia-g.webp","flag":"assets/img/comunidad/banderas/ec.webp"},{"name":"Santiago V.","country":"Brasil","amount":2250,"project":"Parque Solar Atacama II","at":"2026-11-15","photo":"assets/img/comunidad/retratos/santiago-v.webp","flag":"assets/img/comunidad/banderas/br.webp"},{"name":"Mariana C.","country":"Perú","amount":3200,"project":"Parque Solar Atacama II","at":"2026-11-14","photo":"assets/img/comunidad/retratos/mariana-c.webp","flag":"assets/img/comunidad/banderas/pe.webp"},{"name":"Sebastián L.","country":"Costa Rica","amount":2750,"project":"Parque Solar Atacama II","at":"2026-11-13","photo":"assets/img/comunidad/retratos/sebastian-l.webp","flag":"assets/img/comunidad/banderas/cr.webp"},{"name":"Isabel T.","country":"España","amount":1200,"project":"Parque Solar Atacama II","at":"2026-11-12","photo":"assets/img/comunidad/retratos/isabel-t.webp","flag":"assets/img/comunidad/banderas/es.webp"},{"name":"Mateo S.","country":"Chile","amount":4000,"project":"Parque Solar Atacama II","at":"2026-11-11","photo":"assets/img/comunidad/retratos/mateo-s.webp","flag":"assets/img/comunidad/banderas/cl.webp"},{"name":"Daniela F.","country":"México","amount":1000,"project":"Parque Solar Atacama II","at":"2026-11-10","photo":"assets/img/comunidad/retratos/daniela-f.webp","flag":"assets/img/comunidad/banderas/mx.webp"},{"name":"Gabriel N.","country":"Ecuador","amount":750,"project":"Parque Solar Atacama II","at":"2026-11-09","photo":"assets/img/comunidad/retratos/gabriel-n.webp","flag":"assets/img/comunidad/banderas/ec.webp"},{"name":"Sofía D.","country":"Brasil","amount":1500,"project":"Parque Solar Atacama II","at":"2026-11-08","photo":"assets/img/comunidad/retratos/sofia-d.webp","flag":"assets/img/comunidad/banderas/br.webp"},{"name":"Julián H.","country":"Perú","amount":2500,"project":"Parque Solar Atacama II","at":"2026-11-07","photo":"assets/img/comunidad/retratos/julian-h.webp","flag":"assets/img/comunidad/banderas/pe.webp"},{"name":"Emilia B.","country":"Costa Rica","amount":1800,"project":"Parque Solar Atacama II","at":"2026-11-06","photo":"assets/img/comunidad/retratos/emilia-b.webp","flag":"assets/img/comunidad/banderas/cr.webp"},{"name":"Nicolás J.","country":"España","amount":3600,"project":"Parque Solar Atacama II","at":"2026-11-05","photo":"assets/img/comunidad/retratos/nicolas-j.webp","flag":"assets/img/comunidad/banderas/es.webp"},{"name":"Elena Z.","country":"Chile","amount":5000,"project":"Parque Solar Atacama II","at":"2026-11-04","photo":"assets/img/comunidad/retratos/elena-z.webp","flag":"assets/img/comunidad/banderas/cl.webp"},{"name":"Rafael O.","country":"Colombia","amount":950,"project":"Parque Solar Atacama II","at":"2026-11-03","photo":"assets/img/comunidad/retratos/rafael-o.webp","flag":"assets/img/comunidad/banderas/co.webp"},{"name":"Paula E.","country":"Uruguay","amount":2250,"project":"Parque Solar Atacama II","at":"2026-11-20","photo":"assets/img/comunidad/retratos/paula-e.webp","flag":"assets/img/comunidad/banderas/uy.webp"},{"name":"Tomás I.","country":"Argentina","amount":3200,"project":"Parque Solar Atacama II","at":"2026-11-19","photo":"assets/img/comunidad/retratos/tomas-i.webp","flag":"assets/img/comunidad/banderas/ar.webp"},{"name":"Clara U.","country":"Perú","amount":2750,"project":"Parque Solar Atacama II","at":"2026-11-18","photo":"assets/img/comunidad/retratos/clara-u.webp","flag":"assets/img/comunidad/banderas/pe.webp"},{"name":"Martín Q.","country":"Costa Rica","amount":1200,"project":"Parque Solar Atacama II","at":"2026-11-17","photo":"assets/img/comunidad/retratos/martin-q.webp","flag":"assets/img/comunidad/banderas/cr.webp"},{"name":"Renata W.","country":"España","amount":4000,"project":"Parque Solar Atacama II","at":"2026-11-16","photo":"assets/img/comunidad/retratos/renata-w.webp","flag":"assets/img/comunidad/banderas/es.webp"},{"name":"Felipe K.","country":"Chile","amount":1000,"project":"Parque Solar Atacama II","at":"2026-11-15","photo":"assets/img/comunidad/retratos/felipe-k.webp","flag":"assets/img/comunidad/banderas/cl.webp"},{"name":"Sara Y.","country":"Colombia","amount":750,"project":"Parque Solar Atacama II","at":"2026-11-14","photo":"assets/img/comunidad/retratos/sara-y.webp","flag":"assets/img/comunidad/banderas/co.webp"},{"name":"Hugo R.","country":"Uruguay","amount":1500,"project":"Parque Solar Atacama II","at":"2026-11-13","photo":"assets/img/comunidad/retratos/hugo-r.webp","flag":"assets/img/comunidad/banderas/uy.webp"},{"name":"Julia M.","country":"Argentina","amount":2500,"project":"Parque Solar Atacama II","at":"2026-11-12","photo":"assets/img/comunidad/retratos/julia-m.webp","flag":"assets/img/comunidad/banderas/ar.webp"},{"name":"Bruno P.","country":"México","amount":1800,"project":"Parque Solar Atacama II","at":"2026-11-11","photo":"assets/img/comunidad/retratos/bruno-p.webp","flag":"assets/img/comunidad/banderas/mx.webp"},{"name":"Andrea S.","country":"Ecuador","amount":3600,"project":"Parque Solar Atacama II","at":"2026-11-10","photo":"assets/img/comunidad/retratos/andrea-s.webp","flag":"assets/img/comunidad/banderas/ec.webp"},{"name":"Luis V.","country":"Brasil","amount":5000,"project":"Parque Solar Atacama II","at":"2026-11-09","photo":"assets/img/comunidad/retratos/luis-v.webp","flag":"assets/img/comunidad/banderas/br.webp"},{"name":"Natalia G.","country":"Chile","amount":950,"project":"Parque Solar Atacama II","at":"2026-11-08","photo":"assets/img/comunidad/retratos/natalia-g.webp","flag":"assets/img/comunidad/banderas/cl.webp"},{"name":"Manuel T.","country":"Colombia","amount":2250,"project":"Parque Solar Atacama II","at":"2026-11-07","photo":"assets/img/comunidad/retratos/manuel-t.webp","flag":"assets/img/comunidad/banderas/co.webp"},{"name":"Carolina A.","country":"Uruguay","amount":3200,"project":"Parque Solar Atacama II","at":"2026-11-06","photo":"assets/img/comunidad/retratos/carolina-a.webp","flag":"assets/img/comunidad/banderas/uy.webp"},{"name":"Pablo C.","country":"Argentina","amount":2750,"project":"Parque Solar Atacama II","at":"2026-11-05","photo":"assets/img/comunidad/retratos/pablo-c.webp","flag":"assets/img/comunidad/banderas/ar.webp"},{"name":"Alicia L.","country":"México","amount":1200,"project":"Parque Solar Atacama II","at":"2026-11-04","photo":"assets/img/comunidad/retratos/alicia-l.webp","flag":"assets/img/comunidad/banderas/mx.webp"},{"name":"David F.","country":"Ecuador","amount":4000,"project":"Parque Solar Atacama II","at":"2026-11-03","photo":"assets/img/comunidad/retratos/david-f.webp","flag":"assets/img/comunidad/banderas/ec.webp"},{"name":"Inés N.","country":"Brasil","amount":1000,"project":"Parque Solar Atacama II","at":"2026-11-20","photo":"assets/img/comunidad/retratos/ines-n.webp","flag":"assets/img/comunidad/banderas/br.webp"},{"name":"Ricardo B.","country":"Perú","amount":750,"project":"Parque Solar Atacama II","at":"2026-11-19","photo":"assets/img/comunidad/retratos/ricardo-b.webp","flag":"assets/img/comunidad/banderas/pe.webp"},{"name":"Gabriela D.","country":"Costa Rica","amount":1500,"project":"Parque Solar Atacama II","at":"2026-11-18","photo":"assets/img/comunidad/retratos/gabriela-d.webp","flag":"assets/img/comunidad/banderas/cr.webp"},{"name":"Miguel H.","country":"España","amount":2500,"project":"Parque Solar Atacama II","at":"2026-11-17","photo":"assets/img/comunidad/retratos/miguel-h.webp","flag":"assets/img/comunidad/banderas/es.webp"},{"name":"Laura J.","country":"Argentina","amount":1800,"project":"Parque Solar Atacama II","at":"2026-11-16","photo":"assets/img/comunidad/retratos/laura-j.webp","flag":"assets/img/comunidad/banderas/ar.webp"},{"name":"Jorge Z.","country":"México","amount":3600,"project":"Parque Solar Atacama II","at":"2026-11-15","photo":"assets/img/comunidad/retratos/jorge-z.webp","flag":"assets/img/comunidad/banderas/mx.webp"},{"name":"Beatriz E.","country":"Ecuador","amount":5000,"project":"Parque Solar Atacama II","at":"2026-11-14","photo":"assets/img/comunidad/retratos/beatriz-e.webp","flag":"assets/img/comunidad/banderas/ec.webp"},{"name":"Álvaro O.","country":"Brasil","amount":950,"project":"Parque Solar Atacama II","at":"2026-11-13","photo":"assets/img/comunidad/retratos/alvaro-o.webp","flag":"assets/img/comunidad/banderas/br.webp"},{"name":"Ana I.","country":"Perú","amount":2250,"project":"Parque Solar Atacama II","at":"2026-11-12","photo":"assets/img/comunidad/retratos/ana-i.webp","flag":"assets/img/comunidad/banderas/pe.webp"},{"name":"Rodrigo U.","country":"Costa Rica","amount":3200,"project":"Parque Solar Atacama II","at":"2026-11-11","photo":"assets/img/comunidad/retratos/rodrigo-u.webp","flag":"assets/img/comunidad/banderas/cr.webp"},{"name":"Teresa R.","country":"España","amount":2750,"project":"Parque Solar Atacama II","at":"2026-11-10","photo":"assets/img/comunidad/retratos/teresa-r.webp","flag":"assets/img/comunidad/banderas/es.webp"},{"name":"Carlos M.","country":"Chile","amount":1200,"project":"Parque Solar Atacama II","at":"2026-11-09","photo":"assets/img/comunidad/retratos/carlos-m.webp","flag":"assets/img/comunidad/banderas/cl.webp"},{"name":"Alejandro P.","country":"Colombia","amount":4000,"project":"Parque Solar Atacama II","at":"2026-11-08","photo":"assets/img/comunidad/retratos/alejandro-p.webp","flag":"assets/img/comunidad/banderas/co.webp"},{"name":"Victoria S.","country":"Uruguay","amount":1000,"project":"Parque Solar Atacama II","at":"2026-11-07","photo":"assets/img/comunidad/retratos/victoria-s.webp","flag":"assets/img/comunidad/banderas/uy.webp"}];
/* ===== inkuby · navegación, idioma, buscador y banners ===== */
(function(){
  /* Menú móvil: pantalla completa con un solo grupo abierto a la vez */
  const b=document.getElementById('menu'),l=document.getElementById('links');
  if(b&&l){
    const mq=matchMedia('(max-width:1060px)'),groups=[...l.querySelectorAll('.ng')];
    const openGroup=g=>groups.forEach(x=>{const o=x===g;x.classList.toggle('open',o);x.querySelector('.ng-btn').setAttribute('aria-expanded',o)});
    const isOpen=()=>l.classList.contains('open');
    const set=o=>{
      if(o===isOpen())return;
      l.classList.toggle('open',o);document.body.classList.toggle('menu-open',o);
      b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');
      document.querySelectorAll('main,footer').forEach(x=>{x.inert=o});
      if(o){openGroup(groups.find(g=>g.classList.contains('on')));l.scrollTop=0}else openGroup(null);
    };
    b.onclick=()=>set(!isOpen());
    groups.forEach(g=>g.querySelector('.ng-btn').addEventListener('click',()=>{if(mq.matches)openGroup(g.classList.contains('open')?null:g)}));
    l.addEventListener('click',e=>{if(e.target.closest('a,[data-open-search]'))set(false)});
    addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen()){set(false);b.focus()}});
    mq.addEventListener('change',()=>set(false));
  }
  /* Idioma: el sitio está en español; los demás idiomas se sirven con Google Translate */
  const lang=document.getElementById('lang');
  if(lang){
    const btn=lang.querySelector('button');
    btn.onclick=e=>{e.stopPropagation();lang.classList.toggle('open');btn.setAttribute('aria-expanded',lang.classList.contains('open'))};
    document.addEventListener('click',()=>{lang.classList.remove('open');btn.setAttribute('aria-expanded','false')});
    document.querySelectorAll('.ik-nav [data-l]').forEach(o=>o.onclick=()=>{
      const tl=o.dataset.l;if(tl==='es')return;
      const h=location.hostname;
      if(/^(localhost|127\.)/.test(h)){alert('La traducción automática funciona en el sitio publicado.');return}
      const host=h.replace(/-/g,'--').replace(/\./g,'-')+'.translate.goog';
      location.href='https://'+host+location.pathname+'?_x_tr_sl=es&_x_tr_tl='+tl+'&_x_tr_hl='+tl+location.hash;
    });
  }
  /* Buscador */
  const PAGES=[
    ['/','Inicio','La incubadora: programa e inversionistas'],['/plataforma','La plataforma','Proyectos con smart wallet y agente inkuby'],['/proyectos','Proyectos','Catálogo de rondas con soft cap y hard cap'],
    ['/presentar-proyecto','Presentar proyecto','Listing fee US$15.000, evaluación e informe de validación'],['/lanza-tu-proyecto','Lanza tu proyecto','Programa de lanzamiento para fundadores'],
    ['/trading','inkuby Quant','EA para MQL5, fee de activación y utilidades'],['/credito','Crédito y lending','Pools de crédito de la tarjeta y de remesas'],
    ['/remesas','Remesas','Envía dinero desde 1,2 %'],['/negocio','Cómo ganamos','Modelo de negocio y comisiones'],['/negocio#comisiones','Comisiones por operación','Venta, liberación de fondos y utilidades'],
    ['/vox-populi','Comercialización de proyectos','Ventas atribuidas y campañas'],['/tesoreria','Tesorería','Nuestro dinero, en vivo'],['/tecnologia','Tecnología','Blockchain, contratos y repositorio'],
    ['/safe','Smart wallet','Firmas, límites y recuperación'],['/economia-apps','Ingresos recurrentes','Economía de las apps por suscripción'],['/red','Comunidad','Programa de recomendación'],
    ['/confianza','Centro de confianza','Regulación, custodia, KYC y cómo reconocer a inkuby'],['/filantropia','Filantropía','Donaciones para Ser Especial · Brasil'],['/registro','Crear cuenta','Crea tu cuenta y verifica tu identidad']];
  const so=document.getElementById('srch'),sb=document.getElementById('srch-btn');
  if(so&&sb){
    const inp=so.querySelector('input'),res=so.querySelector('.ik-search-res');
    const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
    let sel=0;
    const draw=()=>{const q=norm(inp.value.trim());const r=PAGES.filter(p=>!q||norm(p[1]+' '+p[2]).includes(q));sel=0;
      res.innerHTML=r.length?r.map((p,i)=>`<a href="${p[0]}"${i?'':' class="sel"'}><b>${p[1]}</b><small>${p[2]}</small></a>`).join(''):'<p class="ik-search-empty">Sin resultados. Prueba con “proyectos” o “comisiones”.</p>'};
    const open=o=>{so.classList.toggle('open',o);if(o){inp.value='';draw();setTimeout(()=>inp.focus(),10)}else sb.focus()};
    sb.onclick=()=>open(true);
    document.querySelectorAll('[data-open-search]').forEach(x=>x.addEventListener('click',()=>open(true)));
    so.addEventListener('click',e=>{if(e.target===so)open(false)});
    inp.addEventListener('input',draw);
    inp.addEventListener('keydown',e=>{const a=[...res.querySelectorAll('a')];
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!a.length)return;a[sel].classList.remove('sel');sel=(sel+(e.key==='ArrowDown'?1:a.length-1))%a.length;a[sel].classList.add('sel');a[sel].scrollIntoView({block:'nearest'})}
      if(e.key==='Enter'&&a[sel])location.href=a[sel].getAttribute('href')});
    addEventListener('keydown',e=>{if(e.key==='Escape'&&so.classList.contains('open'))open(false);if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open(true)}});
  }
})();

/* ===== Filantropía · Ser Especial =====
   Completa los datos de contacto oficiales de la ONG antes de publicar. */
const SER_ESPECIAL={whatsapp:'', site:'', jobs:''};
(function(){
  const go=document.getElementById('dn-go');if(!go)return;
  document.querySelectorAll('[data-se]').forEach(a=>{const u=SER_ESPECIAL[a.dataset.se]||SER_ESPECIAL.site;if(u)a.href=u;else a.hidden=true});
  let amt='25';const other=document.getElementById('dn-other'),inp=document.getElementById('dn-amt');
  const upd=()=>{const v=amt===''?(inp.value.replace(/[^\d.,]/g,'')||'___'):amt;
    const msg=`Olá, equipe Ser Especial! Conheci o trabalho de vocês pela inkuby e gostaria de fazer uma doação de ${v} USD. Como posso concluir a doação?`;
    go.href='https://wa.me/'+SER_ESPECIAL.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(msg)};
  document.querySelectorAll('.ik-amts button').forEach(x=>x.onclick=()=>{document.querySelectorAll('.ik-amts button').forEach(y=>y.setAttribute('aria-pressed',y===x));amt=x.dataset.v;other.hidden=amt!=='';if(amt==='')inp.focus();upd()});
  inp.addEventListener('input',upd);upd();
})();

/* ===== Actividad del proyecto (banner + aviso reciente) =====
   Reglas del diseño: solo depósitos confirmados, personas únicas, ventana de 24 h, datos con menos de 5 min,
   sin nombres ni importes, un aviso como máximo por proyecto y sesión, nunca durante un depósito.
   ACTIVITY.endpoint debe devolver {participants24h, updatedAt, recent:[{at}]} para el proyecto (?p=slug). */
const ACTIVITY={endpoint:null};
(function(){
  const box=document.getElementById('pd-activity');if(!box||!ACTIVITY.endpoint)return;
  const slug=new URLSearchParams(location.search).get('p');if(!slug)return;
  fetch(ACTIVITY.endpoint+'?p='+encodeURIComponent(slug)).then(r=>r.ok?r.json():null).then(d=>{
    if(!d||!(d.participants24h>0))return;const age=(Date.now()-new Date(d.updatedAt))/60000;if(!(age<5))return;
    const n=d.participants24h;
    box.innerHTML=`<div class="ik-activity" role="status"><span class="ic">👥</span><div><small>ACTIVIDAD DEL PROYECTO</small><b>${n===1?'Una persona ya depositó':n+' personas ya depositaron'} en este proyecto.</b><span>Últimas 24 h · Actualizado hace ${Math.max(1,Math.round(age))} min</span></div><a href="#ledger">Ver actividad</a></div>`;
    const last=(d.recent||[])[0],k='ik_toast_'+slug;
    if(last&&(Date.now()-new Date(last.at))<15*60000&&!sessionStorage.getItem(k))setTimeout(()=>{
      if(document.activeElement&&document.activeElement.closest('form'))return;sessionStorage.setItem(k,1);
      const t=document.createElement('div');t.className='ik-toast';t.setAttribute('role','status');
      t.innerHTML=`<span class="ic">✓</span><div><small>${(window.PROJECTS||[]).find(p=>p.slug===slug)?.name?.toUpperCase()||'PROYECTO'}</small><b>Otra persona depositó en este proyecto.</b><span>Confirmado · Hace ${Math.max(1,Math.round((Date.now()-new Date(last.at))/60000))} min</span></div><button aria-label="Cerrar">×</button>`;
      t.querySelector('button').onclick=()=>t.remove();document.body.appendChild(t);setTimeout(()=>t.remove(),10000);
    },10000);
  }).catch(()=>{});
})();

/* ===== Tarjeta flotante de aportes (aparece y desaparece) =====
   Abajo a la izquierda: entra, se queda unos segundos, sale y vuelve con otro aporte.
   Usa /assets/investors.json cuando trae aportes confirmados; si está vacío rota los
   perfiles de INV_DEMO. */
const INVESTORS={endpoint:'/assets/investors.json'};
(async function(){
  const box=document.getElementById('inv-float');if(!box)return;
  if(document.getElementById('lf-form')||document.getElementById('ob-form')||document.getElementById('panel'))return;
  try{if(sessionStorage.getItem('ik_invf_off'))return}catch(e){}
  let data=null;
  if(INVESTORS.endpoint){try{const r=await fetch(INVESTORS.endpoint);if(r.ok)data=await r.json()}catch(e){}}
  const demo=!(Array.isArray(data)&&data.length);
  const list=(demo?(typeof INV_DEMO!=='undefined'?INV_DEMO:[]):data).slice(0,60);
  if(!list.length)return;

  const money=n=>'US$'+Math.round(+n||0).toLocaleString('de-DE');
  const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  const when=v=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(v||''));const d=m?new Date(+m[1],+m[2]-1,+m[3]):new Date(v);return isNaN(d)?String(v||''):d.getDate()+' '+MES[d.getMonth()]+' '+d.getFullYear()};
  const ini=n=>String(n||'').trim().split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
  const img=v=>typeof v==='string'&&/^(https:\/\/|\/|assets\/)/.test(v);
  const abs=v=>v.startsWith('/')||v.startsWith('http')?v:'/'+v;

  const card=document.getElementById('inv-card'),photo=document.getElementById('inv-photo'),flagImg=document.getElementById('inv-flag');
  const iniEl=document.getElementById('inv-ini'),nameEl=document.getElementById('inv-name'),subEl=document.getElementById('inv-sub'),metaEl=document.getElementById('inv-meta');
  const prev=document.getElementById('inv-prev'),next=document.getElementById('inv-next'),playEl=document.getElementById('inv-play'),closeEl=document.getElementById('inv-close');

  const SHOW=7000,GAP=5500,FIRST=2600;
  let i=0,visible=false,paused=false,hold=false,firstShow=true,showT=0,hideT=0;

  function render(step){
    i=(i+(step||0)+list.length)%list.length;
    const p=list[i]||{};
    if(img(p.photo)){photo.src=abs(p.photo);photo.hidden=false;if(iniEl)iniEl.hidden=true}
    else{photo.removeAttribute('src');photo.hidden=true;if(iniEl){iniEl.textContent=ini(p.name);iniEl.hidden=false}}
    if(img(p.flag)){flagImg.src=abs(p.flag);flagImg.hidden=false}else{flagImg.removeAttribute('src');flagImg.hidden=true}
    nameEl.textContent=(p.name||'')+(p.country?' · '+p.country:'');
    subEl.textContent=money(p.amount)+(p.project?' · '+p.project:'');
    metaEl.textContent=when(p.at);
    card.classList.remove('enter');void card.offsetWidth;card.classList.add('enter');
  }
  function syncPlay(){if(!playEl)return;playEl.textContent=paused?'Reproducir':'Pausar';playEl.setAttribute('aria-pressed',String(paused))}
  function scheduleHide(){clearTimeout(hideT);if(!visible||paused)return;hideT=setTimeout(hide,SHOW)}
  function scheduleShow(){clearTimeout(showT);if(paused||hold||document.hidden)return;showT=setTimeout(show,GAP)}
  function show(){
    if(visible)return;
    visible=true;render(firstShow?0:1);firstShow=false;
    box.classList.add('on');box.removeAttribute('inert');box.setAttribute('aria-hidden','false');
    document.body.classList.add('has-inv-float');
    scheduleHide();
  }
  function hide(){
    if(!visible)return;
    visible=false;
    box.classList.remove('on');box.setAttribute('aria-hidden','true');box.setAttribute('inert','');
    document.body.classList.remove('has-inv-float');
    scheduleShow();
  }
  function off(){clearTimeout(showT);clearTimeout(hideT);visible=false;box.classList.remove('on');
    box.setAttribute('aria-hidden','true');box.setAttribute('inert','');document.body.classList.remove('has-inv-float');
    try{sessionStorage.setItem('ik_invf_off','1')}catch(e){}}

  if(prev)prev.onclick=()=>{render(-1);if(!visible)show();else scheduleHide()};
  if(next)next.onclick=()=>{render(1);if(!visible)show();else scheduleHide()};
  if(playEl)playEl.onclick=()=>{paused=!paused;clearTimeout(hideT);if(paused&&!visible)show();else if(!paused)scheduleHide();syncPlay()};
  if(closeEl)closeEl.onclick=off;
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&visible)off()});
  box.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;hold=true;clearTimeout(hideT)});
  box.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse')return;hold=false;if(visible)scheduleHide()});
  box.addEventListener('focusin',()=>{hold=true;clearTimeout(hideT)});
  box.addEventListener('focusout',e=>{if(!box.contains(e.relatedTarget)){hold=false;if(visible)scheduleHide()}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(showT);clearTimeout(hideT)}else{if(visible)scheduleHide();else scheduleShow()}});

  syncPlay();
  box.setAttribute('inert','');
  showT=setTimeout(show,FIRST);
})();

/* ===== Presentar proyecto: solicitud + pago del listing fee con NOWPayments =====
   POST /api/listing/checkout  → crea la solicitud y la factura (devuelve id e invoice_url)
   GET  /api/listing/status?id → estado del pago, que actualiza el webhook IPN */
(function(){
  const f=document.getElementById('lf-form'); if(!f)return;
  const $=id=>document.getElementById(id);
  const review=$('lf-review'), status=$('lf-status');
  const num=v=>{v=String(v||'').replace(/[^\d,.\-]/g,'');if(/,\d{1,2}$/.test(v))v=v.replace(/\./g,'').replace(',','.');else v=v.replace(/[.,](?=\d{3}\b)/g,'').replace(',','.');const n=parseFloat(v);return isNaN(n)?null:n};
  const usd=n=>'US$'+Math.round(n).toLocaleString('de-DE');
  const LS='ik_listing';
  // Runway
  function runway(){
    const c=num(f.cash.value),b=num(f.burn.value),o=$('lf-runway');
    if(c==null||b==null){o.textContent='Completa los dos importes.';return}
    if(b<=0){o.textContent='Sin consumo neto: el proyecto genera más efectivo del que usa.';return}
    const m=c/b;o.textContent=(m>=100?'Más de 100':m.toLocaleString('es',{maximumFractionDigits:1}))+' meses';
  }
  f.cash.addEventListener('input',runway);f.burn.addEventListener('input',runway);
  $('lf-runway-how').onclick=e=>{e.preventDefault();const p=$('lf-runway-exp');p.hidden=!p.hidden};
  // Validación
  const req=['name','email','phone','project','pitch','company','taxid','city','legal','softcap','hardcap'];
  let data=null;
  function validate(){
    let first=null;const bad=[];
    f.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
    const mark=(n,msg)=>{const el=f.elements[n];el.setAttribute('aria-invalid','true');bad.push(msg);first=first||el};
    req.forEach(n=>{if(!f.elements[n].value.trim())mark(n,'Completa los campos marcados.')});
    if(f.email.value&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()))mark('email','Revisa tu email.');
    if(f.phone.value&&f.phone.value.replace(/\D/g,'').length<7)mark('phone','Revisa tu número de WhatsApp.');
    if(f.url.value&&!/^https?:\/\/\S+\.\S+/.test(f.url.value.trim()))mark('url','El sitio debe empezar por https://');
    const s=num(f.softcap.value),h=num(f.hardcap.value);
    if(f.softcap.value&&(s==null||s<=0))mark('softcap','Revisa el soft cap.');
    if(f.hardcap.value&&(h==null||h<=0))mark('hardcap','Revisa el hard cap.');
    if(s&&h&&h<s)mark('hardcap','El hard cap no puede ser menor que el soft cap.');
    if(!f.accept_terms.checked||!f.accept_fee.checked)bad.push('Acepta las dos confirmaciones para continuar.');
    const err=$('lf-err');
    if(bad.length){err.textContent=[...new Set(bad)].join(' ');err.hidden=false;(first||f.accept_terms).focus();return null}
    err.hidden=true;
    const v=n=>f.elements[n].value.trim();
    return {website:v('website'),name:v('name'),email:v('email'),phone:v('phone'),project:v('project'),url:v('url'),pitch:v('pitch'),
      company:v('company'),taxid:v('taxid'),city:v('city'),legal:v('legal'),kpis:v('kpis'),cash:num(v('cash')),burn:num(v('burn')),
      softcap:s,hardcap:h,valuation:num(v('valuation')),horizon:num(v('horizon')),use:v('use'),consent_contact:f.accept_contact.checked};
  }
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  f.addEventListener('submit',e=>{
    e.preventDefault();data=validate();if(!data)return;
    const rows=[['Proyecto',data.project],['Empresa',data.company],['Representante legal',data.legal],['Ciudad o región',data.city],['Contacto',data.name+' · '+data.email],['WhatsApp',data.phone],['Soft cap',usd(data.softcap)],['Hard cap',usd(data.hardcap)]];
    $('lf-sum').innerHTML=rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
    f.hidden=true;review.hidden=false;$('lf-err2').hidden=true;review.scrollIntoView({behavior:'smooth',block:'start'});
  });
  $('lf-edit').onclick=()=>{review.hidden=true;f.hidden=false;f.scrollIntoView({behavior:'smooth',block:'start'})};
  $('lf-pay').onclick=async()=>{
    const b=$('lf-pay'),err=$('lf-err2');b.disabled=true;b.innerHTML='Creando la factura…';err.hidden=true;
    try{
      const r=await fetch('/api/listing/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      const j=await r.json().catch(()=>({}));
      if(!r.ok||!j.invoice_url)throw new Error(j.error||'No pudimos crear la factura.');
      try{localStorage.setItem(LS,JSON.stringify({id:j.id,invoice_url:j.invoice_url}))}catch(x){}
      location.href=j.invoice_url;
    }catch(x){
      err.textContent=(x.message||'No pudimos crear la factura.')+' Inténtalo de nuevo o escríbenos si el problema continúa.';err.hidden=false;
      b.disabled=false;b.innerHTML='Pagar con cripto <span class="arrow">↗</span>';
    }
  };
  // Estado al volver de NOWPayments
  const q=new URLSearchParams(location.search);let saved=null;try{saved=JSON.parse(localStorage.getItem(LS)||'null')}catch(x){}
  const id=q.get('solicitud')||(q.has('pago')&&saved&&saved.id);
  if(!id)return;
  f.hidden=true;status.hidden=false;$('lf-st-id').textContent='#'+String(id).slice(0,8).toUpperCase();
  if(saved&&saved.id===id&&saved.invoice_url){$('lf-st-pay').href=saved.invoice_url}
  $('lf-st-new').onclick=()=>{try{localStorage.removeItem(LS)}catch(x){};location.href=location.pathname+'#solicitud'};
  const UI={
    paid:['ok','✓','¡Pago confirmado!','Recibimos el pago de la tarifa. Te escribiremos en un máximo de 2 días hábiles para agendar la primera conversación.','Pago confirmado'],
    pending:['wait',null,'Esperando tu pago','Aún no vemos la transacción. Si ya pagaste, la confirmación puede tardar unos minutos.','Estamos confirmando tu pago'],
    confirming:['wait',null,'Confirmando en la blockchain','Vimos tu transacción. Esperamos las confirmaciones de la red; esta página se actualiza sola.','Estamos confirmando tu pago'],
    partially_paid:['bad','!','Pago incompleto','El importe recibido es menor al de la factura. Escríbenos y te ayudamos a completar o devolver el pago.','Revisemos tu pago'],
    failed:['bad','✕','El pago no se completó','La factura expiró o el pago falló. Puedes crear una nueva solicitud cuando quieras.','El pago no se completó']
  };
  let tries=0;
  async function poll(){
    let st='pending';
    try{const r=await fetch('/api/listing/status?id='+encodeURIComponent(id));if(r.ok){const j=await r.json();st=j.status||st}}catch(x){}
    const [cls,ic,h,t,title]=UI[st]||UI.pending;
    $('lf-st-box').className='ik-status '+cls;$('lf-st-box').querySelector('.ic').innerHTML=ic||'<span class="ik-spin"></span>';
    $('lf-st-head').textContent=h;$('lf-st-text').textContent=t;$('lf-st-title').textContent=title;
    $('lf-st-pay').hidden=!(st==='pending'&&$('lf-st-pay').href);
    if(st==='paid'){try{localStorage.removeItem(LS)}catch(x){}return}
    if((st==='pending'||st==='confirming')&&++tries<120)setTimeout(poll,tries<10?6000:15000);
  }
  poll();
})();

/* Botón de comunidad. Los enlaces salen de lib/company.js (COMMUNITY_LINKS). */
(function(){
  const w=document.getElementById('comm'); if(!w)return;
  const b=document.getElementById('comm-btn');
  const set=o=>{w.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
  b.onclick=e=>{e.stopPropagation();set(!w.classList.contains('open'))};
  document.addEventListener('click',e=>{if(!w.contains(e.target))set(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
})();

/* Nav al hacer scroll + reveal escalonado */
(function(){
  const n=document.querySelector('nav'); const on=()=>n.classList.toggle('scrolled',scrollY>20); addEventListener('scroll',on,{passive:true}); on();
  document.querySelectorAll('.reveal').forEach(el=>{const sib=[...el.parentElement.children].filter(x=>x.classList.contains('reveal'));const i=sib.indexOf(el);if(i>0)el.style.transitionDelay=Math.min(i,5)*70+'ms'});
})();
