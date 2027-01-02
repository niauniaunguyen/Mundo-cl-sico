// ============================================================ JUGABILIDAD Q (17/12), 9-10: NOTAS EN EL PLANO · LO QUE DICE LA FUENTE · CUADERNO DE VIAJE
//  (9) El plano ya se descubre al andar (128, niebla de 40 m). Ahora: botón ✎ para clavar notas propias en el plano (se guardan con la
//      partida), y botón 📜 que abre «lo que dice la fuente»: la descripción antigua de la ciudad (Heraclides Crítico para Atenas;
//      Plinio III 66-67 y Estrabón V 3.8 para Roma, ¡escritos en estos mismos años!) junto a cuánto has recorrido tú y tus notas, para
//      comparar lo que ves con lo que dice el texto.
// (10) CUADERNO DE VIAJE. Las fotos que haces (modo foto) se guardan en miniatura (hasta 12, en el navegador); con los lugares, las
//      notas del plano, los rumores, las excavaciones, los vecinos y el vaso del Cerámico se arma un cuaderno que se puede imprimir o
//      descargar. Botón en la Ficha del diario, junto a la agenda de los vecinos.
// Prefijos mnt (notas), mfu (fuente), cdv (cuaderno).

// ---------------------------------------------------------------- (9) notas del plano
const MNTQ={on:false};
function mntZ(){return qjz('notas',{});}
function mntKey(){try{return regionOf(player.x);}catch(e){return 'atenas';}}
function mntEsc(t){return String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
(function mntUI(){const z=$('mapZoom');if(!z)return;const b1=document.createElement('button');b1.id='mapNote';b1.title='Clavar una nota en el plano';b1.textContent='✎';
  const b2=document.createElement('button');b2.id='mapSrc';b2.title='Lo que dice la fuente';b2.textContent='📜';z.appendChild(b1);z.appendChild(b2);
  b1.onclick=()=>{MNTQ.on=!MNTQ.on;b1.style.background=MNTQ.on?'#d9874a':'';const h=$('mapHint');if(h)h.textContent=MNTQ.on?'Haz clic donde quieras dejar una nota (clic en una nota para borrarla).':'Rueda o + para ampliar, arrastra para moverte; clic en un lugar descubierto para viajar.';};
  b2.onclick=()=>mfuOpen();
  $('mapc').addEventListener('click',e=>{if(!MNTQ.on||MV.moved||(typeof MED!=='undefined'&&MED.on))return;e.stopImmediatePropagation();const c=$('mapc'),m=mapPt(e),v=mapVB(),wx=v.x0+m[0]/c.width*v.w,wz=v.z0+m[1]/c.height*v.h;
    const L=mntZ()[mntKey()]||[];for(let i=0;i<L.length;i++){const q=mapV(L[i][0],L[i][1],c.width,c.height);if(Math.hypot(q[0]-m[0],q[1]-m[1])<10){mntAsk(e,null,i);return;}}mntAsk(e,[wx,wz],-1);},true);})();
function mntAsk(e,pos,idx){let f=$('mntForm');if(f)f.remove();const w=$('mapWrap');if(!w)return;f=document.createElement('div');f.id='mntForm';const r=w.getBoundingClientRect();
  f.style.cssText='position:absolute;z-index:5;left:'+Math.min(r.width-260,Math.max(4,e.clientX-r.left-120))+'px;top:'+Math.min(r.height-90,Math.max(4,e.clientY-r.top+12))+'px;background:#f1e8d8;color:#16100c;border:1px solid #5a2e10;border-radius:6px;padding:8px;width:240px;box-shadow:0 4px 14px rgba(0,0,0,.4);font:14px Alegreya,Georgia,serif';
  const L=mntZ()[mntKey()]||[];
  f.innerHTML=idx>=0?'<div style="margin-bottom:6px">«'+mntEsc(L[idx][2])+'»</div><button id="mntDel">Borrar la nota</button> <button id="mntX">Dejarla</button>':'<input id="mntT" maxlength="60" placeholder="Tu nota (p. ej. «fuente con agua fresca»)" style="width:100%;box-sizing:border-box;margin-bottom:6px;font:inherit"><button id="mntOk">Guardar</button> <button id="mntX">Cancelar</button>';
  w.style.position=w.style.position||'relative';w.appendChild(f);f.addEventListener('keydown',ev=>{ev.stopPropagation();if(ev.key==='Enter'&&$('mntOk'))$('mntOk').click();if(ev.key==='Escape')f.remove();});f.addEventListener('keyup',ev=>ev.stopPropagation());
  $('mntX').onclick=()=>f.remove();
  if(idx>=0)$('mntDel').onclick=()=>{L.splice(idx,1);save();f.remove();drawMap();};
  else{const t=$('mntT');setTimeout(()=>t.focus(),20);$('mntOk').onclick=()=>{const s=(t.value||'').replace(/[<>]/g,'').trim().slice(0,60);if(s){const Z=mntZ(),k=mntKey();(Z[k]=Z[k]||[]).push([Math.round(pos[0]),Math.round(pos[1]),s,qjDay()]);if(Z[k].length>40)Z[k].shift();save();}f.remove();drawMap();};}}
{const f=drawMap;drawMap=function(){const r=f.apply(this,arguments);try{if(!(typeof MED!=='undefined'&&MED.on)&&state&&state.qj)mntDraw();}catch(e){}return r;};}
function mntDraw(){const L=mntZ()[mntKey()];if(!L||!L.length)return;const c=$('mapc'),x=c.getContext('2d'),W=c.width,H=c.height,big=MV.s>=1.8;x.save();x.font='italic 12px Alegreya, Georgia, serif';x.textAlign='left';
  for(const n of L){const q=mapV(n[0],n[1],W,H);if(q[0]<-20||q[1]<-20||q[0]>W+20||q[1]>H+20)continue;x.fillStyle='#2a5a8a';x.strokeStyle='#f1e8d8';x.lineWidth=1.5;x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(q[0]-5,q[1]-11);x.lineTo(q[0]+5,q[1]-11);x.closePath();x.fill();x.stroke();
    if(big){x.lineWidth=3;x.strokeStyle='rgba(241,232,216,.9)';x.strokeText(n[2],q[0]+7,q[1]-6);x.fillStyle='#1a3a5a';x.fillText(n[2],q[0]+7,q[1]-6);}}x.restore();}

// ---------------------------------------------------------------- (9b) lo que dice la fuente
const MFU={atenas:{t:'Atenas, según un viajero',txt:[['«La ciudad es toda seca y no tiene buena agua; está mal trazada, por ser tan antigua. La mayoría de las casas son pobres y pocas cómodas. Un forastero, al verla de pronto, dudaría de que esta sea la famosa ciudad de los atenienses; pero enseguida lo creería: allí está lo más bello del mundo, el teatro, grande y admirable, y el templo de Atenea, magnífico, que llaman Partenón, que domina el teatro y deja asombrado a quien lo ve».','Heraclides Crítico, Sobre las ciudades de Grecia I 1 (algo más de un siglo después del 386)'],
   ['«Antes, la ciudad era lo que ahora es la Acrópolis, y la parte que hay al pie de ella, sobre todo hacia el sur».','Tucídides II 15.3']],
  q:[['¿Las calles son estrechas y tortuosas?','Fíjate en el barrio de Melite y junto al Areópago.'],['¿Hay agua por todas partes?','Busca las fuentes públicas: la gente hace cola en ellas.'],['¿Las casas son pobres frente a los templos?','Compara el adobe de las casas con el mármol de la Acrópolis.']]},
 roma:{t:'Roma, en estos mismos años',txt:[['«Las murallas, medidas en el censo de los emperadores Vespasianos, el año 826 de la fundación, tienen un perímetro de trece millas y doscientos pasos y abarcan siete colinas. La ciudad se divide en catorce regiones, con doscientas sesenta y cinco encrucijadas de los Lares».','Plinio el Viejo, Historia natural III 66 (escrito hacia el 77 d.C.)'],
   ['«El tamaño del Campo es admirable: deja sitio a la vez, y sin estorbo, a las carreras de carros y de caballos y a la multitud que se ejercita con la pelota, el aro y la lucha; las obras que lo rodean, la hierba que verdea todo el año y las colinas que llegan hasta el río ofrecen una vista de la que cuesta apartarse».','Estrabón V 3.8']],
  q:[['¿Siete colinas dentro de la ciudad?','Mira el relieve desde el Capitolio o el Palatino.'],['¿Encrucijadas con altares de los Lares?','Busca los pequeños altares en los cruces de la Subura.'],['¿Un Campo de Marte verde y abierto?','Compáralo con el Foro, todo piedra.']]}};
function mfuPct(){try{const key='atenas',B=regionBounds(key);const gx=Math.ceil((B.x1-B.x0)/40),gz=Math.ceil((B.z1-B.z0)/40),a=(state.fog&&state.fog[key])||[];return Math.min(100,Math.round(a.length/(gx*gz)*100*1.25));}catch(e){return 0;}}
function mfuOpen(){const D=MFU[qjRO()?'roma':'atenas'],notes=(mntZ().atenas||[]),pl=PLACES.filter(p=>state.places.includes(p.id)).length;
  qjSay('📜',D.t,'lo que dice la fuente, y lo que has visto tú',D.txt.map(t=>'<p><i>'+t[0]+'</i></p><p class="sub">'+t[1]+'</p>').join('')+
    '<h3 style="margin:10px 0 4px">Compruébalo tú</h3><ul style="margin:0 0 8px 18px;padding:0">'+D.q.map(q=>'<li><b>'+q[0]+'</b> '+q[1]+'</li>').join('')+'</ul>'+
    '<p class="sub">Has recorrido cerca del '+mfuPct()+' % de la ciudad y descubierto '+pl+' de '+PLACES.length+' lugares.</p>'+
    (notes.length?'<h3 style="margin:10px 0 4px">Tus notas</h3><ul style="margin:0 0 0 18px;padding:0">'+notes.map(n=>'<li>'+mntEsc(n[2])+' <span class="sub">(día '+(n[3]||1)+')</span></li>').join('')+'</ul>':'<p class="sub">Usa el botón ✎ del plano para apuntar lo que encuentres.</p>'),[vmBye]);}

// ---------------------------------------------------------------- (10) cuaderno de viaje
function cdvK(){return 'nostos-cuaderno-'+MODE;}
function cdvGet(){try{return JSON.parse(localStorage.getItem(cdvK())||'{}')||{};}catch(e){return {};}}
function cdvSet(o){for(let i=0;i<6;i++){try{localStorage.setItem(cdvK(),JSON.stringify(o));return;}catch(e){if(!o.f||!o.f.length)return;o.f.shift();}}}
{const f=phPreview;phPreview=function(){const r=f.apply(this,arguments);try{cdvGrab();}catch(e){}return r;};}
function cdvGrab(){if(!PH||!PH.url)return;const im=new Image();im.onload=()=>{try{const W=360,H=Math.round(W*im.height/im.width),c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(im,0,0,W,H);
    let place='';try{let b=null,bd=1e9;for(const p of PLACES){const d=Math.hypot(p.x-player.x,p.z-player.z);if(d<bd){bd=d;b=p;}}if(b&&bd<220)place=b.name;}catch(e){}
    const o=cdvGet();o.f=o.f||[];o.f.push({u:c.toDataURL('image/jpeg',0.72),p:place,d:qjDay(),c:(typeof phCaption==='function'?String(phCaption()||''):'').replace(/<[^>]*>/g,'').slice(0,120)});while(o.f.length>12)o.f.shift();cdvSet(o);}catch(e){}};im.src=PH.url;}
function cdvHTML(){const ro=qjRO(),nm=(state.pj&&state.pj.name)||'Sin nombre',o=cdvGet(),z=state.qj||{},e=mntEsc;
  const sec=(t,b)=>b?'<h2>'+t+'</h2>'+b:'';
  const places=PLACES.filter(p=>state.places.includes(p.id)).map(p=>'<li><b>'+e(p.name)+'</b> <span class="g">'+e(p.greek||'')+'</span></li>').join('');
  const fotos=(o.f||[]).map(f=>'<figure><img src="'+f.u+'" alt=""><figcaption>'+e(f.p||'')+(f.p?' · ':'')+'día '+f.d+'</figcaption></figure>').join('');
  const notas=Object.keys(z.notas||{}).map(k=>(z.notas[k]||[]).map(n=>'<li>'+e(n[2])+' <span class="g">(día '+(n[3]||1)+')</span></li>').join('')).join('');
  let rum='';try{const R=rmrZ();const vl=v=>(RMR_V[v]&&RMR_V[v][0])||v;rum=Object.keys(R.done||{}).map(id=>{const x=rmrList().find(r=>r[0]===id);return x?'<li>«'+e(x[1])+'» → dije <b>'+e(vl(R.done[id]))+'</b>'+(R.done[id]===x[2]?' ✓':'; era <b>'+e(vl(x[2]))+'</b>')+' ('+e(x[4])+')</li>':'';}).join('');}catch(err){}
  let exc='';try{const X=excZ();exc=Object.keys(X.done||{}).map(id=>{const s=excList().find(q=>q[0]===id);return s?'<li>'+e(s[1])+'</li>':'';}).join('');}catch(err){}
  let vec='';try{const V=vchZ();vec=vchList().filter(N=>V.met[N[0]]).map(N=>'<li>'+e(N[1])+(V.f&&V.f[N[0]]?' · amistad '+V.f[N[0]]:'')+'</li>').join('');}catch(err){}
  let vaso='';try{const H=hilGet();if(H.vaso)vaso='<p>Una '+e(H.vaso.f)+' de figuras rojas: '+e(H.vaso.e)+'. Firmada por Teodoto; bajo el pie, «soy de '+e(H.vaso.n)+'».'+(H.compra?' Comprada en Roma, 465 años después, en los Saepta.':'')+'</p>';}catch(err){}
  return '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Cuaderno de viaje de '+e(nm)+'</title><style>body{font:15px/1.5 Georgia,serif;color:#1a120c;background:#f6efe2;max-width:760px;margin:24px auto;padding:0 16px}h1{font-size:28px;margin:0}h2{border-bottom:1px solid #8a7050;font-size:19px;margin:22px 0 8px}.g{color:#7a6a5a;font-size:13px}.fotos{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}figure{margin:0;break-inside:avoid}img{width:100%;border:1px solid #8a7050}figcaption{font-size:12px;color:#5a4a3a}ul{padding-left:20px}@media print{body{background:#fff;margin:0}}</style></head><body>'+
    '<h1>Cuaderno de viaje</h1><p class="g">'+e(nm)+' · '+(ro?'Roma, año 80 d.C.':'Atenas, año 386 a.C.')+' · '+qjDay()+' días · hecho con Nóstos</p>'+
    sec('Fotos',fotos?'<div class="fotos">'+fotos+'</div>':'')+sec('Lugares visitados',places?'<ul>'+places+'</ul>':'')+sec('Mis notas del plano',notas?'<ul>'+notas+'</ul>':'')+
    sec('Rumores que comprobé',rum?'<ul>'+rum+'</ul>':'')+sec('Lo que excavé',exc?'<ul>'+exc+'</ul>':'')+sec('Mis vecinos',vec?'<ul>'+vec+'</ul>':'')+sec('Mi vaso del Cerámico',vaso)+
    '<p class="g" style="margin-top:28px">Las citas de los textos antiguos están en el diario del juego, con su autor y su pasaje.</p></body></html>';}
function cdvOpen(){const h=cdvHTML();let d=$('cdvBox');if(d)d.remove();d=document.createElement('div');d.id='cdvBox';
  d.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(10,6,4,.78);display:flex;flex-direction:column;align-items:center;padding:12px;box-sizing:border-box';
  d.innerHTML='<div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap;justify-content:center"><button class="main" id="cdvPr">Imprimir</button><button id="cdvDl">Descargar</button><button id="cdvX">Cerrar</button></div><iframe id="cdvFr" title="Cuaderno de viaje" style="flex:1;width:min(820px,100%);border:0;background:#f6efe2;border-radius:6px"></iframe>';
  document.body.appendChild(d);const fr=$('cdvFr');fr.srcdoc=h;
  $('cdvX').onclick=()=>d.remove();
  $('cdvPr').onclick=()=>{try{fr.contentWindow.focus();fr.contentWindow.print();}catch(e){toast('No se puede imprimir desde aquí: descárgalo y ábrelo en el navegador.');}};
  $('cdvDl').onclick=async()=>{const name='cuaderno-'+(qjRO()?'roma':'atenas')+'-dia'+qjDay()+'.html',blob=new Blob([h],{type:'text/html'});
    try{const dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null;if(dl){await dl.save({filename:name,data:blob});toast('<span class="label">Cuaderno guardado</span><br>'+name);return;}}catch(e){if(e&&e.code==='declined')return;}
    try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);toast('<span class="label">Cuaderno guardado</span><br>'+name);}catch(e){toast('No se ha podido guardar.');}};}
{const f=renderJournal;renderJournal=function(){const r=f.apply(this,arguments);try{if(jTab==='ficha'&&state&&state.qj){const el=$('jBody'),s=document.createElement('div');
    s.innerHTML='<h3 style="margin:18px 0 6px">Tus vecinos</h3>'+vchAgendaHTML()+'<h3 style="margin:18px 0 6px">Cuaderno de viaje</h3><p style="margin:0 0 8px;max-width:68ch">Tus fotos, lugares, notas del plano, rumores, excavaciones y vecinos, en un cuaderno que puedes imprimir o descargar. Fotos guardadas: '+((cdvGet().f||[]).length)+' de 12.</p><button class="linkbtn" id="cdvBtn">Abrir el cuaderno</button>';
    el.appendChild(s);$('cdvBtn').onclick=cdvOpen;}}catch(e){}return r;};}
