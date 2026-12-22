// ============================================================ INFORME «DE BIEN A EXCELENTE», MEDIDA 5 (22/12): UNA INTERFAZ QUE SE DESCUBRE
// En una partida nueva, antes de dar un paso, había en pantalla cuatro paneles, once botones arriba, nueve casillas abajo y la moneda.
// Ahora, al empezar, solo se ve lo necesario: la tarjeta «Tu primer cuarto de hora» (el objetivo), la brújula, el minimapa, el menú, el
// plano, el sonido y los controles. Lo demás aparece la primera vez que hace falta, con un brillo y un aviso breve («Nuevo: …»), uno a
// la vez:
//   · Diario y biblioteca: con la primera lección o el primer lugar.     · Antorcha: al caer la noche o al pulsar F.
//   · Vista y hora: a los 4 minutos de juego.                            · Época: al acabar el primer cuarto de hora.
//   · Misiones: tras la primera conversación.                            · Moneda: la primera vez que cambia.
//   · Barra de objetos: a los 2 minutos o al pulsar una tecla del 1 al 9. · Encargos y metas: tras la primera conversación.
// Los paneles de encargos y de metas, una vez a la vista, se atenúan si llevan un rato sin cambiar y vuelven al cambiar o al pasar el ratón.
// Quien ya había jugado (cuarto de hora terminado), el Modo Clase y el modo historia lo ven todo desde el principio. En Ajustes:
// «Interfaz: se descubre / completa». ?ifd=0 lo apaga. Prefijo ifd.
const IFD={on:!/[?&]ifd=0/.test(location.search),t:0,q:[],qt:0,dimT:{},sig:{},coin0:null,css:false,err:null};
const IFD_ITEMS=[
  // [clave, selector, nombre en el aviso, condición]
  ['diario','#bJournal','Diario (J): tus lecciones, lugares y mitos',z=>z.les>0||z.pla>0],
  ['biblio','#bLib','Biblioteca: los libros que vas reuniendo',z=>z.les>0||z.pla>0],
  ['mis','#bMis','Misiones: los encargos que aceptes',z=>z.talk>0],
  ['vista','#bView','Vista (V): primera o tercera persona',z=>z.t>240],
  ['hora','#bTime','Hora: deja pasar el tiempo',z=>z.t>240],
  ['antorcha','#bTorch','Antorcha (F): para la noche',z=>z.night||z.torch],
  ['epoca','#bEra','Época: cambia entre Atenas y Roma',z=>z.fin],
  ['barra','#hbar','Barra de objetos (1-9)',z=>z.t>120||z.num],
  ['moneda','#coinHud','Tu bolsa',z=>z.coin],
  ['encargos','#jmEnc','Encargos de hoy: pequeñas tareas del día',z=>z.talk>0],
  ['metas','#metPill','Tus metas: lo que te falta para ser más conocido',z=>z.talk>0]];
function ifdZ(){if(!state)return null;if(!state.ifd||typeof state.ifd!=='object')state.ifd={seen:{},all:0};return state.ifd;}
function ifdAllOn(){try{if(!IFD.on)return true;const z=ifdZ();if(!z||z.all)return true;if(typeof CLS!=='undefined'&&CLS.on)return true;if(typeof storyOn==='function'&&storyOn())return true;
  if(typeof cuzZ==='function'&&cuzZ().fin&&!z.fresh)return true;}catch(e){}return false;}
function ifdCSS(){if(IFD.css)return;IFD.css=true;const s=document.createElement('style');s.id='ifdCSS';
  s.textContent='.ifdHide{display:none!important}.ifdNew{animation:ifdGlow 1.6s ease-out 3}@keyframes ifdGlow{0%{box-shadow:0 0 0 0 rgba(240,190,110,.95)}70%{box-shadow:0 0 0 12px rgba(240,190,110,0)}100%{box-shadow:0 0 0 0 rgba(240,190,110,0)}}'+
   '.ifdDim{opacity:.45;transition:opacity .6s}.ifdDim:hover{opacity:1}@media (prefers-reduced-motion:reduce){.ifdNew{animation:none;outline:2px solid #f0be6e}}';
  document.head.appendChild(s);}
function ifdFacts(){const s=state,f={les:(s.lessons||[]).length,pla:(s.places||[]).length,talk:0,t:0,fin:false,night:false,torch:!!IFD.torch,num:!!IFD.num,coin:!!IFD.coinCh};
  try{const c=cuzZ();f.talk=c.talk||0;f.t=c.t||0;f.fin=!!c.fin;}catch(e){}
  try{const h=clock.h;f.night=h<6.2||h>19.3;}catch(e){}
  try{const c=$('coinHud');if(c){const k=c.textContent;if(IFD.coin0===null)IFD.coin0=k;else if(k!==IFD.coin0)IFD.coinCh=f.coin=true;}}catch(e){}return f;}
function ifdApply(){const all=ifdAllOn(),z=ifdZ();if(!z)return;let f=null;
  for(const[k,sel,name,cond]of IFD_ITEMS){const el=document.querySelector(sel);if(!el)continue;
    if(all||z.seen[k]){if(el.classList.contains('ifdHide'))el.classList.remove('ifdHide');continue;}
    if(!f)f=ifdFacts();let ok=false;try{ok=!!cond(f);}catch(e){}
    if(ok){z.seen[k]=1;el.classList.remove('ifdHide');el.classList.add('ifdNew');setTimeout(()=>{try{el.classList.remove('ifdNew');}catch(e){}},5200);IFD.q.push(name);try{save();}catch(e){}}
    else el.classList.add('ifdHide');}}
// paneles que se atenúan si no cambian
function ifdDim(dt){for(const id of['jmEnc','metPill']){const el=$(id);if(!el||el.hidden||el.classList.contains('ifdHide'))continue;const k=el.innerHTML.length+':'+el.textContent;
  if(IFD.sig[id]!==k){IFD.sig[id]=k;IFD.dimT[id]=0;el.classList.remove('ifdDim');continue;}IFD.dimT[id]=(IFD.dimT[id]||0)+dt;if(IFD.dimT[id]>45)el.classList.add('ifdDim');}}
function ifdToast(dt){IFD.qt-=dt;if(IFD.qt>0||!IFD.q.length)return;const n=IFD.q.shift();IFD.qt=5;try{toast('<span class="label">Nuevo en la pantalla</span><br>'+n);}catch(e){}}
if(IFD.on){
  gfHook('491_interfaz_que_se_descubre',function(dt){try{if(!state||ui==='start')return;IFD.t+=dt;if(IFD.t<0.5)return;const d=IFD.t;IFD.t=0;ifdCSS();ifdApply();if(!ifdAllOn())ifdToast(d);ifdDim(d);}catch(e){IFD.err=String(e&&e.message||e).slice(0,100);}});
  // una partida nueva lo apunta, para no confundirla con una ya jugada
  {const f=startGame;startGame=function(){const r=f.apply(this,arguments);try{const z=ifdZ(),c=typeof cuzZ==='function'?cuzZ():null;if(z&&c&&!c.fin&&!Object.keys(z.seen).length)z.fresh=1;}catch(e){}return r;};}
  {const f=toggleTorch;toggleTorch=function(){IFD.torch=true;return f.apply(this,arguments);};}
  window.addEventListener('keydown',e=>{if(e.key>='1'&&e.key<='9')IFD.num=true;});}
{const f=gmDo;gmDo=function(k){if(k==='ifd'){ifdToggle();try{gmRender();}catch(e){}return;}return f.apply(this,arguments);};}
function ifdLabel(){const z=state&&ifdZ();return 'Interfaz: '+(!IFD.on?'completa (?ifd=0)':z&&z.all?'completa':'se descubre al jugar');}
function ifdToggle(){const z=ifdZ();if(!z)return;z.all=z.all?0:1;try{save();}catch(e){}ifdApply();}
function ifdReport(){if(!IFD.on)return 'Interfaz que se descubre: apagada (?ifd=0)';const z=state&&ifdZ();
  return 'Interfaz que se descubre: '+(ifdAllOn()?'todo a la vista':'descubiertos '+Object.keys((z&&z.seen)||{}).length+'/'+IFD_ITEMS.length)+(IFD.err?' · error: '+IFD.err:'');}
