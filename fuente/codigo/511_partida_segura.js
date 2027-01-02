// ============================================================ PARTIDA SEGURA Y REINICIO DE LA GRÁFICA (v517)
// 1. Avisos de la partida: no se puede guardar, o estaba dañada y se ha abierto una copia. Las copias las hace 013 (SAV).
// 2. Volver a una copia automática: «Cargar partida» › «Volver a una copia automática».
// 3. Si la gráfica se reinicia (suspender el ordenador, controladores, poca memoria), three.js vuelve a crear lo suyo, pero no lo que
//    otros módulos guardan por su cuenta en la gráfica: desaparecían muros. Se guarda, se avisa y se recarga en el mismo punto (SEG).
// ---- seguir donde se estaba después de recargar
const SEG=(()=>{try{const v=sessionStorage.getItem('nostos-seguir');sessionStorage.removeItem('nostos-seguir');const d=v&&JSON.parse(v);if(d&&EPOCAS[d.modo]&&Date.now()-d.t<6e5)return d;}catch(e){}return{};})();
function segRecarga(key){SAV.stop=true;const m=Object.keys(EPOCAS).find(k=>(key||'').startsWith(EPOCAS[k][0]))||MODE;try{sessionStorage.setItem('nostos-seguir',JSON.stringify({modo:m,k:key?(/-historia$/.test(key)?'historia':/-clase$/.test(key)?'clase':'libre'):'',t:Date.now()}));}catch(e){}
  // Tebas es otro paquete de código: el cargador lo elige por la dirección
  if((m==='tebas')!==(MODE==='tebas')){const u=new URLSearchParams(location.search);u.set('modo',m);location.href=location.pathname+'?'+u+location.hash;}else location.reload();}
function segEntra(){if(!SEG.k)return;try{VUELO.seen=true;}catch(e){}if(SEG.k==='historia')startStory();else if(SEG.k==='clase')startClase();else startGame();}
// ---- cambiar la partida por otra (un archivo o una copia): la que había se guarda aparte
function savCambia(key,raw){const a=savGet(key);if(savLee(a))savCopia(key,'~imp',a);
  try{savPon(key,raw);}catch(e){alert('No se ha podido cargar: este navegador no deja guardar datos o no queda sitio. Tu partida sigue como estaba.');return;}segRecarga(key);}
function savHora(t){const d=new Date(t),h=new Date(),dd=Math.round((new Date(h.toDateString())-new Date(d.toDateString()))/864e5);
  return (dd===0?'hoy':dd===1?'ayer':d.toLocaleDateString('es-ES',{day:'numeric',month:'long'}))+' a las '+d.getHours()+':'+String(d.getMinutes()).padStart(2,'0');}
function savN(n,a,b){return n+' '+(n===1?a:b);}
function savElige(){const base=EPOCAS[MODE][0],L=[],N={'~min':'de hace poco','~ses':'al abrir el juego','~dia':'de un día anterior','~imp':'antes de cargar otra partida'};
  for(const[k,m]of[['','Libre'],['-historia','Historia'],['-clase','Clase']]){const ya=new Set([savGet(base+k)]);
    for(const c of savCopias(base+k)){if(ya.has(c.raw))continue;ya.add(c.raw);L.push([m+' · '+savHora(c.t)+' ('+N[c.c]+'): día '+(+c.s.day||1)+', '+savN(c.s.lessons.length,'lección','lecciones')+', '+savN((c.s.places||[]).length||0,'lugar','lugares'),()=>savCambia(base+k,c.raw)]);}}
  saveDlg('Copias automáticas',L.length?'<p>El juego guarda solo varias copias de cada partida en este navegador. Elige una para volver a ella; la partida de ahora no se pierde, queda también como copia.</p>':'<p>Todavía no hay ninguna copia distinta de tu partida de ahora.</p>',L);}
// ---- la tira de aviso
const SVA={el:null,k:'',no:0};
function svaPon(k,html,B){if(SVA.k===k)return;if(SVA.el)SVA.el.remove();SVA.el=null;SVA.k=k;if(!k)return;const d=SVA.el=document.createElement('div');d.id='savAviso';d.setAttribute('role','alert');
  d.style.cssText='position:fixed;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);z-index:9000;box-sizing:border-box;max-width:min(620px,94vw);width:max-content;padding:10px 14px;border-radius:10px;border:1px solid #d9874a;background:rgba(26,18,12,.97);color:#f1e8d8;font:15px/1.4 Alegreya,Georgia,serif;box-shadow:0 4px 18px rgba(0,0,0,.5)';
  d.innerHTML='<div>'+html+'</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px"></div>';for(const[t,fn]of B){const b=document.createElement('button');b.textContent=t;b.style.cssText='font:inherit;padding:5px 12px;border-radius:7px;border:1px solid #d9874a;background:transparent;color:#f0c890;cursor:pointer';b.onclick=fn;d.lastChild.appendChild(b);}
  document.body.appendChild(d);}
function svaTick(){if(SAV.stop||GRF.on)return;
  if(SAV.fail){if(Date.now()<SVA.no)return;const w=SAV.fail==='lleno'?'No queda sitio en este navegador':SAV.fail==='datos'?'Ha habido un fallo al preparar la partida':'Este navegador no deja guardar datos';
    svaPon('f'+SAV.fail,'<b>Tu partida no se está guardando.</b> '+w+'. Si cierras el juego, perderás lo que hagas desde ahora'+(SAV.fail==='datos'?'.':'. Descárgala para no perderla.'),
      (SAV.fail==='datos'?[]:[['Descargar la partida',()=>{releasePointer();offerDownload(EPOCAS[MODE][1]+'-dia'+(state.day||1)+'.json',saveData());}]]).concat([['Ahora no',()=>{SVA.no=Date.now()+6e5;svaPon('');}]]));return;}
  if(SVA.k[0]==='f')svaPon('');
  if(SAV.rec&&ui!=='start'){const r=SAV.rec;SAV.rec=null;const x=[['Entendido',()=>svaPon('')]];
    svaPon('rec',r.t?'<b>Partida recuperada.</b> La última estaba dañada, así que has vuelto a la copia de '+savHora(r.t)+'.':'<b>Tu partida guardada estaba dañada</b> y no había ninguna copia, así que empiezas de nuevo. Si descargaste un archivo, puedes usarlo en «Cargar partida».',x);}}
setInterval(svaTick,1500);
// al cambiar de pestaña o cerrar (en el móvil no siempre llega «beforeunload»)
function savYa(){if(state&&ui!=='start')save();}
document.addEventListener('visibilitychange',()=>{if(document.hidden)savYa();});addEventListener('pagehide',savYa);
// pedir al navegador que no borre las partidas si le falta sitio (Firefox pregunta con una ventana: ahí no se pide)
{const f=startGame;startGame=function(){const r=f.apply(this,arguments);try{if(!/Firefox/.test(navigator.userAgent)&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});}catch(e){}return r;};}
// ---- la gráfica se ha reiniciado
const GRF={on:false,n:0,el:null,to:0};
function grfVeces(){let L=[];try{L=JSON.parse(sessionStorage.getItem('nostos-grafica')||'[]').filter(t=>Date.now()-t<9e5);L.push(Date.now());sessionStorage.setItem('nostos-grafica',JSON.stringify(L));}catch(e){L=[1,1,1];}return L.length;}   // sin memoria entre recargas, nada de recargar solo
function grfSeguir(ligero){clearTimeout(GRF.to);if(ligero)try{ACC.lite=true;ACC.tier='bajo';ACC.tierSet=1;localStorage.setItem('nostos-acc',JSON.stringify(ACC));}catch(e){}segRecarga(startGame.done?SAVE_KEY:'');}
function grfPerdida(){if(GRF.on||SAV.stop||typeof RND!=='undefined'&&(RND.on||RND.meas))return;
  const juega=!!startGame.done;if(juega)save(/^(dialog|journal|map|library|edu|gmenu|zurron)$/.test(ui));GRF.on=true;GRF.n=grfVeces();   // con una ventana abierta también se apunta el sitio (en el mar, las esferas y los minijuegos, no)
  const mal=juega&&SAV.fail,solo=!mal&&GRF.n<3;svaPon('');try{releasePointer();}catch(e){}if(juega)ui='grafica';
  const d=GRF.el=document.createElement('div');d.id='grafica';d.setAttribute('role','alertdialog');d.setAttribute('aria-label','La gráfica se ha reiniciado');d.style.cssText='position:fixed;inset:0;z-index:99998;display:flex;align-items:center;justify-content:center;background:rgba(23,17,12,.97);color:#f1e8d8;font:18px/1.5 Alegreya,Georgia,serif;padding:24px;overflow:auto';
  d.innerHTML='<div style="max-width:560px"><h2 style="color:#f0c890;margin:0 0 10px">La gráfica del ordenador se ha reiniciado</h2><p>'+(mal?'<b>La partida no se ha podido guardar en este navegador.</b> Descárgala antes de seguir.':juega?'Tu partida está guardada.':'No se ha perdido nada.')+' '+
    (solo?'El mundo se vuelve a cargar y sigues donde estabas.':'Al seguir, el mundo se vuelve a cargar'+(juega?' y sigues donde estabas':'')+'.')+'</p>'+(GRF.n>2?'<p>Ha pasado varias veces seguidas. Con los gráficos ligeros es más difícil que se repita; puedes cambiarlo después en Accesibilidad.</p>':'')+'<div style="display:flex;flex-wrap:wrap;gap:10px"></div></div>';
  const B=d.querySelector('div>div:last-child');for(const[t,fn]of(mal?[['Descargar la partida',()=>offerDownload(EPOCAS[MODE][1]+'-dia'+(state.day||1)+'.json',saveData())]]:[]).concat(GRF.n>2?[['Seguir con gráficos ligeros',()=>grfSeguir(true)],['Seguir igual',()=>grfSeguir()]]:[['Seguir ahora',()=>grfSeguir()]])){
    const b=document.createElement('button');b.textContent=t;b.style.cssText='font:inherit;padding:8px 18px;border-radius:8px;border:0;background:#d9874a;color:#1a120c;cursor:pointer';b.onclick=fn;B.appendChild(b);}
  document.body.appendChild(d);B.firstChild.focus();if(solo)GRF.to=setTimeout(()=>grfSeguir(),12000);}
canvas.addEventListener('webglcontextlost',grfPerdida);
canvas.addEventListener('webglcontextrestored',()=>{if(GRF.on&&GRF.to){clearTimeout(GRF.to);GRF.to=setTimeout(()=>grfSeguir(),2500);}});   // en cuanto la gráfica responde, con tiempo de leer el aviso
tecla('grafica',200,'keydown',e=>{if(!GRF.on)return;if(e.code==='Escape')e.preventDefault();e.stopImmediatePropagation();},true);
