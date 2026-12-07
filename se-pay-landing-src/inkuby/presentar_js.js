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
