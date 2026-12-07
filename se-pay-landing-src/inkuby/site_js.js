/* ===== inkuby · navegación, idioma, buscador y banners ===== */
(function(){
  /* Menú móvil y desplegables */
  const b=document.getElementById('menu'),l=document.getElementById('links');
  if(b&&l){
    const set=o=>{l.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.innerHTML=o?'✕':'☰'};
    b.onclick=()=>set(!l.classList.contains('open'));
    l.querySelectorAll('.ng-btn').forEach(x=>x.addEventListener('click',()=>{if(innerWidth<=1060){const g=x.parentElement;g.classList.toggle('open');x.setAttribute('aria-expanded',g.classList.contains('open'))}}));
    addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
    addEventListener('resize',()=>{if(innerWidth>1060)set(false)});
  }
  /* Idioma: el sitio está en español; los demás idiomas se sirven con Google Translate */
  const lang=document.getElementById('lang');
  if(lang){
    const btn=lang.querySelector('button');
    btn.onclick=e=>{e.stopPropagation();lang.classList.toggle('open');btn.setAttribute('aria-expanded',lang.classList.contains('open'))};
    document.addEventListener('click',()=>{lang.classList.remove('open');btn.setAttribute('aria-expanded','false')});
    lang.querySelectorAll('li button').forEach(o=>o.onclick=()=>{
      const tl=o.dataset.l;if(tl==='es')return;
      const h=location.hostname;
      if(/^(localhost|127\.)/.test(h)){alert('La traducción automática funciona en el sitio publicado.');return}
      const host=h.replace(/-/g,'--').replace(/\./g,'-')+'.translate.goog';
      location.href='https://'+host+location.pathname+'?_x_tr_sl=es&_x_tr_tl='+tl+'&_x_tr_hl='+tl+location.hash;
    });
  }
  /* Buscador */
  const PAGES=[
    ['index.html','Inicio','Proyectos con smart wallet y contabilidad abierta'],['proyectos.html','Proyectos','Catálogo de rondas con soft cap y hard cap'],
    ['presentar-proyecto.html','Presentar proyecto','Listing fee US$15.000, evaluación e informe de validación'],['lanza-tu-proyecto.html','Lanza tu proyecto','Programa de lanzamiento para fundadores'],
    ['trading.html','inkuby Quant','EA para MQL5, fee de activación y utilidades'],['credito.html','Crédito y lending','Pools de crédito de la tarjeta y de remesas'],
    ['remesas.html','Remesas','Envía dinero desde 1,2 %'],['negocio.html','Cómo ganamos','Modelo de negocio y comisiones'],['negocio.html#comisiones','Comisiones por operación','Venta, liberación de fondos y utilidades'],
    ['vox-populi.html','Comercialización de proyectos','Ventas atribuidas y campañas'],['tesoreria.html','Tesorería','Nuestro dinero, en vivo'],['tecnologia.html','Tecnología','Blockchain, contratos y repositorio'],
    ['safe.html','Smart wallet','Firmas, límites y recuperación'],['economia-apps.html','Ingresos recurrentes','Economía de las apps por suscripción'],['red.html','Comunidad','Programa de recomendación'],
    ['filantropia.html','Filantropía','Ser Especial · Brasil'],['registro.html','Empezar','Crea tu cuenta en 2 minutos']];
  const so=document.getElementById('srch'),sb=document.getElementById('srch-btn');
  if(so&&sb){
    const inp=so.querySelector('input'),res=so.querySelector('.ik-search-res');
    const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
    let sel=0;
    const draw=()=>{const q=norm(inp.value.trim());const r=PAGES.filter(p=>!q||norm(p[1]+' '+p[2]).includes(q));sel=0;
      res.innerHTML=r.length?r.map((p,i)=>`<a href="${p[0]}"${i?'':' class="sel"'}><b>${p[1]}</b><small>${p[2]}</small></a>`).join(''):'<p class="ik-search-empty">Sin resultados. Prueba con “proyectos” o “comisiones”.</p>'};
    const open=o=>{so.classList.toggle('open',o);if(o){inp.value='';draw();setTimeout(()=>inp.focus(),10)}else sb.focus()};
    sb.onclick=()=>open(true);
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

/* ===== Slider de inversionistas =====
   Perfiles ilustrativos (se marcan DEMO). Para datos reales, define INVESTORS.endpoint:
   debe devolver [{name:'Andrés M.', country:'Colombia', flag:'🇨🇴', amount:2500, project:'Parque Solar Atacama II', at:'ISO'}]
   solo con depósitos confirmados y nombres abreviados con permiso del participante. */
const INVESTORS={endpoint:'/assets/investors.json'};
const DEMO_INVESTORS=[
  ['Andrés M.','Colombia','🇨🇴',2500,'Parque Solar Atacama II'],['Valeria R.','México','🇲🇽',1200,'Hub Logístico Bajío'],
  ['Javier L.','España','🇪🇸',5000,'Hub Logístico Bajío'],['Camila S.','Chile','🇨🇱',800,'Café de Especialidad Huila'],
  ['Martín G.','Argentina','🇦🇷',3000,'Crédito Vecino'],['Lucía F.','Perú','🇵🇪',1500,'Parque Solar Atacama II'],
  ['Daniel P.','Estados Unidos','🇺🇸',10000,'Hub Logístico Bajío'],['Sofía C.','Ecuador','🇪🇨',600,'Crédito Vecino'],
  ['Carlos T.','Rep. Dominicana','🇩🇴',2000,'Café de Especialidad Huila'],['Gabriela N.','Venezuela','🇻🇪',900,'Parque Solar Atacama II'],
  ['Rafael O.','Brasil','🇧🇷',4200,'Flota EV Lima'],['Priya S.','India','🇮🇳',750,'Bosque Vivo'],
  ['Omar K.','Emiratos Árabes','🇦🇪',15000,'Hub Logístico Bajío'],['Mariana Q.','Panamá','🇵🇦',350,'Crédito Vecino'],
  ['Lucas B.','Uruguay','🇺🇾',1800,'Verde Medellín'],['Ana P.','Costa Rica','🇨🇷',250,'Café de Especialidad Huila'],
  ['Thomas W.','Canadá','🇨🇦',6500,'Parque Solar Atacama II'],['Fernanda L.','Guatemala','🇬🇹',500,'Bosque Vivo']
];
(async function(){
  const box=document.getElementById('inv-rows');if(!box)return;
  let data=null;
  if(INVESTORS.endpoint){try{const r=await fetch(INVESTORS.endpoint);if(r.ok)data=await r.json()}catch(e){}}
  const demo=!Array.isArray(data)||!data.length;
  const list=demo?DEMO_INVESTORS.map(([name,country,flag,amount,project],i)=>({name,country,flag,amount,project,mins:2+((i*7)%55)})):
    data.map(d=>({...d,mins:Math.max(1,Math.round((Date.now()-new Date(d.at))/60000))}));
  if(!demo){const s=document.getElementById('inv-src');s.innerHTML='<span class="dot"></span> Depósitos confirmados';}
  const C=['#103D40','#17564F','#285452','#4D7A3A','#24618E','#6542A0','#875514','#3A5C5E'];
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ago=m=>m<60?'hace '+m+' min':m<1440?'hace '+Math.round(m/60)+' h':'hace '+Math.round(m/1440)+' d';
  const card=(p,i)=>{const ini=p.name.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
    const ph=!demo&&typeof p.photo==='string'&&/^(https:\/\/|\/assets\/)/.test(p.photo);
    return `<div class="ik-pc"><span class="ik-av" style="background:${ph?'#fff':C[i%C.length]}">${ph?`<img src="${esc(p.photo)}" alt="" loading="lazy">`:esc(ini)}<i aria-hidden="true">${esc(p.flag||'')}</i></span><div><b>${esc(p.name)}</b><small>${esc(p.country)} · ${esc(p.project)}</small></div><div class="amt"><b>US$${Math.round(p.amount).toLocaleString('de-DE')}</b><small>${ago(p.mins)}</small></div></div>`};
  const half=Math.ceil(list.length/2),rows=[list.slice(0,half),list.slice(half)];
  box.innerHTML=rows.map((r,k)=>{const h=r.map((p,i)=>card(p,i+k*3)).join('');
    return `<div class="ik-mrow${k?' rev':''}" style="--d:${50+k*12}s" role="list" aria-label="Aportes recientes">${h}<span style="display:contents" aria-hidden="true">${h}</span></div>`}).join('');
})();

/* ===== Aviso lateral de aportes (aparece y desaparece) =====
   Usa los mismos datos que el slider. Con INVESTORS.endpoint, cada aporte puede traer
   photo:'https://…' (foto real del participante, publicada con su permiso); sin foto se usan sus iniciales.
   Sin endpoint se muestran los perfiles ilustrativos marcados DEMO, siempre sin fotos. */
(async function(){
  const t=document.getElementById('ik-ptoast');if(!t||document.getElementById('lf-form'))return;
  if(sessionStorage.getItem('ik_pt_off'))return;
  let data=null;
  if(INVESTORS.endpoint){try{const r=await fetch(INVESTORS.endpoint);if(r.ok)data=await r.json()}catch(e){}}
  const demo=!Array.isArray(data)||!data.length;
  const list=demo?DEMO_INVESTORS.map(([name,country,flag,amount,project],i)=>({name,country,flag,amount,project,mins:1+((i*5)%28)})):
    data.map(d=>({...d,mins:Math.max(1,Math.round((Date.now()-new Date(d.at))/60000))}));
  const C=['#103D40','#17564F','#285452','#4D7A3A','#24618E','#6542A0','#875514','#3A5C5E'];
  const ago=m=>m<60?'Hace '+m+' min':m<1440?'Hace '+Math.round(m/60)+' h':'Hace '+Math.round(m/1440)+' d';
  const q=s=>t.querySelector(s), img=q('.ik-pav img'), ini=q('.ik-pav em'), flag=q('.ik-pav i');
  q('.pt-demo').hidden=!demo;
  let i=0,off=false,hover=false,timer;
  t.addEventListener('mouseenter',()=>hover=true);t.addEventListener('mouseleave',()=>hover=false);
  q('.pt-x').onclick=()=>{off=true;clearTimeout(timer);t.classList.remove('show');sessionStorage.setItem('ik_pt_off',1)};
  function show(){
    if(off)return;
    const a=document.activeElement;if(a&&a.closest&&a.closest('form')){timer=setTimeout(show,8000);return}
    const p=list[i++%list.length];
    const photo=!demo&&typeof p.photo==='string'&&/^(https:\/\/|\/assets\/)/.test(p.photo);
    img.hidden=!photo;if(photo)img.src=p.photo;else img.removeAttribute('src');
    ini.textContent=photo?'':String(p.name).split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
    q('.ik-pav').style.background=photo?'#fff':C[(i-1)%C.length];
    flag.textContent=p.flag||'';
    q('.pt-n').textContent=p.name+' · '+p.country;
    q('.pt-t').innerHTML='';q('.pt-t').append('Aportó ');const b=document.createElement('strong');b.textContent='US$'+Math.round(p.amount).toLocaleString('de-DE');q('.pt-t').append(b,' en '+p.project);
    q('.pt-h').textContent=ago(p.mins)+(demo?'':' · Confirmado');
    t.hidden=false;requestAnimationFrame(()=>t.classList.add('show'));
    timer=setTimeout(function hide(){if(hover){timer=setTimeout(hide,1500);return}
      t.classList.remove('show');timer=setTimeout(show,9000)},6500);
  }
  timer=setTimeout(show,5000);
})();
