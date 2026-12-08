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

/* ===== Caja flotante: nuevos inversionistas =====
   Abajo a la izquierda, una tarjeta a la vez. Usa /assets/investors.json cuando trae
   aportes confirmados; mientras esté vacío rota los perfiles ilustrativos del diseño
   (INV_DEMO, generado por tools/make_inversionistas.py) siempre marcados DEMO. */
const INVESTORS={endpoint:'/assets/investors.json'};
(async function(){
  const box=document.getElementById('inv-float');if(!box)return;
  if(document.getElementById('lf-form')||document.getElementById('ob-form'))return;
  try{if(sessionStorage.getItem('ik_invf_off'))return}catch(e){}
  let data=null;
  if(INVESTORS.endpoint){try{const r=await fetch(INVESTORS.endpoint);if(r.ok)data=await r.json()}catch(e){}}
  const demo=!(Array.isArray(data)&&data.length);
  const list=(demo?(typeof INV_DEMO!=='undefined'?INV_DEMO:[]):data).slice(0,60);
  if(!list.length)return;

  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const money=n=>'US$'+Math.round(+n||0).toLocaleString('de-DE');
  const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  const when=v=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(v||''));const d=m?new Date(+m[1],+m[2]-1,+m[3]):new Date(v);return isNaN(d)?String(v||''):d.getDate()+' '+MES[d.getMonth()]+' '+d.getFullYear()};
  const ini=n=>String(n||'').trim().split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
  const img=v=>typeof v==='string'&&/^(https:\/\/|\/|assets\/)/.test(v);

  const card=document.getElementById('inv-card'),photo=document.getElementById('inv-photo'),flagImg=document.getElementById('inv-flag');
  const iniEl=document.getElementById('inv-ini'),nameEl=document.getElementById('inv-name'),subEl=document.getElementById('inv-sub'),metaEl=document.getElementById('inv-meta');
  const prev=document.getElementById('inv-prev'),next=document.getElementById('inv-next'),playEl=document.getElementById('inv-play'),closeEl=document.getElementById('inv-close');
  const tag=box.querySelector('.ik-if-tag em');
  if(tag)tag.hidden=!demo;

  let i=0;
  function render(step){
    i=(i+(step||0)+list.length)%list.length;
    const p=list[i]||{};
    if(img(p.photo)){photo.src=p.photo;photo.hidden=false;if(iniEl)iniEl.hidden=true}
    else{photo.removeAttribute('src');photo.hidden=true;if(iniEl){iniEl.textContent=ini(p.name);iniEl.hidden=false}}
    if(img(p.flag)){flagImg.src=p.flag;flagImg.hidden=false}else{flagImg.removeAttribute('src');flagImg.hidden=true}
    nameEl.textContent=(p.name||'')+(p.country?' · '+p.country:'');
    subEl.textContent=money(p.amount)+(p.project?' · '+p.project:'');
    metaEl.textContent=when(p.at)+' · '+(demo?'Datos de muestra':'Confirmado');
    card.classList.remove('enter');void card.offsetWidth;card.classList.add('enter');
  }

  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let playing=!reduce,timer=0,hold=false;
  const schedule=()=>{clearInterval(timer);if(playing&&!reduce&&!hold&&!document.hidden)timer=setInterval(()=>render(1),5000);
    if(playEl){playEl.textContent=playing?'Pausar':'Reproducir';playEl.setAttribute('aria-pressed',String(!playing))}};
  const stop=()=>{clearInterval(timer);timer=0};
  const hide=()=>{stop();box.classList.remove('show');document.body.classList.remove('has-inv-float');setTimeout(()=>{box.hidden=true},300);
    try{sessionStorage.setItem('ik_invf_off','1')}catch(e){}};

  if(prev)prev.onclick=()=>{render(-1);schedule()};
  if(next)next.onclick=()=>{render(1);schedule()};
  if(playEl)playEl.onclick=()=>{playing=!playing;schedule()};
  if(closeEl)closeEl.onclick=hide;
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)hide()});
  box.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hold=true;stop()}});
  box.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hold=false;schedule()}});
  box.addEventListener('focusin',()=>{hold=true;stop()});
  box.addEventListener('focusout',e=>{if(!box.contains(e.relatedTarget)){hold=false;schedule()}});
  document.addEventListener('visibilitychange',schedule);

  render(0);
  box.hidden=false;
  document.body.classList.add('has-inv-float');
  requestAnimationFrame(()=>box.classList.add('show'));
  schedule();
})();
