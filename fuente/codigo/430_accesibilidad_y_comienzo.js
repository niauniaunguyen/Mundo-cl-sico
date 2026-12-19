// ============================================================ ACCESIBILIDAD 3 Y EL PRIMER CUARTO DE HORA (16/12)
// Sobre lo que ya había (099: leer en voz alta, tamaño, letra, contraste, modo ligero; 151: botones grandes, vibración; 180: daltonismo,
// subtítulos de sonidos, pausar la hora; 191: lectura fácil; 062: balanceo de cámara):
//  (1) LECTOR DE PANTALLA. Los diálogos, los avisos y el cuadro de objetivo se anuncian (zonas «aria-live» con su papel: dialog, status,
//      log); al entrar en un barrio o lugar nuevo se dice dónde estás; los botones de iconos sin texto reciben nombre. Con la opción
//      «Lector de pantalla» además se anuncia cada diálogo entero al abrirse (en una zona oculta, para que se lea aunque el foco esté
//      en un botón).
//  (2) TECLAS A TU GUSTO. Cada acción principal (andar, correr, saltar, hablar, plano, diario, mirar con atención) se puede pasar a otra
//      tecla. Se hace donde se leen todas las teclas: el «code» de los eventos de teclado (KeyboardEvent.prototype.code), así sirve para
//      los cientos de sitios que miran e.code sin tocarlos. Las teclas originales siguen funcionando, salvo que se hayan dado a otra acción.
//      Nunca en los campos de texto.
//  (3) CORRER SIN MANTENER PULSADO: Shift alterna andar y correr (para quien no puede mantener dos teclas a la vez).
//  (4) MENOS MOVIMIENTO: el balanceo de cámara (062) también desde Accesibilidad, junto a lo demás.
//  (5) EL PRIMER CUARTO DE HORA (modo libre, partida nueva): una tarjeta con cinco metas sencillas en orden (moverse, hablar con
//      alguien, aprender una lección, leer una estela o visitar un lugar, abrir el plano). Si en esos 15 minutos pasan 75 s sin avanzar,
//      el pedagogo (092) da la pista siguiente él solo (idea → dirección → luz), sin esperar a que se le llame; luego, como siempre.
//      Al cumplirse el cuarto de hora, un resumen de lo hecho. ?guia=0 la quita.
// Prefijo acc3 (accesibilidad) y cuz (cuarto de hora).
const ACC3={live:null,last:'',lastReg:'',act:[['w','Avanzar','KeyW'],['s','Retroceder','KeyS'],['a','Izquierda','KeyA'],['d','Derecha','KeyD'],['run','Correr','ShiftLeft'],['jump','Saltar','Space'],
  ['e','Hablar y usar','KeyE'],['m','Plano','KeyM'],['j','Diario','KeyJ'],['q','Mirar con atención','KeyQ'],['g','Pedir ayuda','KeyG']],wait:null,err:''};
// ---------------------------------------------------------------- (2) teclas a tu gusto
function acc3Map(){const M={};const K=ACC.keys||{};for(const[id,,orig]of ACC3.act){const nw=K[id];if(nw&&nw!==orig)M[nw]=orig;}return M;}
ACC3.M=acc3Map();
{const D=Object.getOwnPropertyDescriptor(KeyboardEvent.prototype,'code');
  if(D&&D.get){const G=D.get;Object.defineProperty(KeyboardEvent.prototype,'code',{configurable:true,enumerable:D.enumerable,get(){const c=G.call(this);
    if(ACC3.wait)return c;const r=ACC3.M[c];if(r===undefined)return c;const t=this.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return c;return r;}});}}
function acc3KeyName(c){if(!c)return '—';return c.replace(/^Key/,'').replace(/^Digit/,'').replace('ShiftLeft','Shift izq.').replace('ShiftRight','Shift der.').replace('Space','Espacio').replace('ControlLeft','Ctrl').replace('ArrowUp','↑').replace('ArrowDown','↓').replace('ArrowLeft','←').replace('ArrowRight','→');}
function acc3KeysHTML(){const K=ACC.keys||{};return ACC3.act.map(([id,n,o])=>'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:4px 0;border-bottom:1px solid #3a2a1e"><span>'+n+'</span><span><b>'+acc3KeyName(K[id]||o)+'</b> <button class="quiz" data-key="'+id+'" style="margin-left:6px">Cambiar</button></span></div>').join('');}
// ---------------------------------------------------------------- (3) correr sin mantener
window.addEventListener('keydown',e=>{if(!ACC.runTog||ACC3.wait)return;const c=e.code;if((c==='ShiftLeft'||c==='ShiftRight')&&ui==='play'){if(!e.repeat){keys.run=!keys.run;try{toast(keys.run?'Corres (Shift para andar)':'Andas');}catch(x){}}e.stopImmediatePropagation();}},true);
window.addEventListener('keyup',e=>{if(!ACC.runTog)return;const c=e.code;if(c==='ShiftLeft'||c==='ShiftRight')e.stopImmediatePropagation();},true);
// ---------------------------------------------------------------- en el panel de Accesibilidad
{const f=accMenu;accMenu=function(){f.apply(this,arguments);try{const o=$('accBox');if(!o||o.querySelector('.acc3'))return;const d=document.createElement('div');d.className='acc3';
  const it=(k,n,on)=>'<label style="display:flex;gap:10px;align-items:center;padding:8px;border:1px solid #6a4a30;border-radius:8px;margin:6px 0;cursor:pointer"><input type="checkbox" data-a3="'+k+'" '+(on?'checked':'')+'> '+n+'</label>';
  d.innerHTML=it('sr','Lector de pantalla: anunciar cada diálogo entero y dónde estás',!!ACC.sr)+it('runTog','Correr sin mantener pulsado: Shift alterna andar y correr',!!ACC.runTog)+it('calm','Menos movimiento: sin balanceo de cámara ni efectos que se mueven',!!GF.reduced)+
    '<div style="padding:8px;border:1px solid #6a4a30;border-radius:8px;margin:6px 0"><b>Teclas</b> <span class="sub" style="opacity:.8">(pulsa «Cambiar» y luego la tecla nueva; Esc cancela)</span><div id="acc3K">'+acc3KeysHTML()+'</div><button class="quiz" id="acc3R" style="margin-top:8px">Volver a las teclas de siempre</button></div>';
  (o.querySelector('div')||o).appendChild(d);
  d.querySelectorAll('input[data-a3]').forEach(i=>i.onchange=()=>{const k=i.dataset.a3;if(k==='calm'){if(GF.reduced!==i.checked)gfToggleMotion();return;}ACC[k]=i.checked;accSave();if(k==='runTog'&&!i.checked)keys.run=false;});
  const bind=()=>d.querySelectorAll('button[data-key]').forEach(b=>b.onclick=()=>{const id=b.dataset.key;b.textContent='Pulsa una tecla…';ACC3.wait=id;
    const h=e=>{e.preventDefault();e.stopImmediatePropagation();window.removeEventListener('keydown',h,true);const c=e.code;ACC3.wait=null;
      if(c!=='Escape'){ACC.keys=ACC.keys||{};for(const k in ACC.keys)if(ACC.keys[k]===c&&k!==id)delete ACC.keys[k];ACC.keys[id]=c;accSave();ACC3.M=acc3Map();}
      $('acc3K').innerHTML=acc3KeysHTML();bind();};
    window.addEventListener('keydown',h,true);});
  bind();$('acc3R').onclick=()=>{ACC.keys={};accSave();ACC3.M=acc3Map();$('acc3K').innerHTML=acc3KeysHTML();bind();};}catch(e){ACC3.err=String(e&&e.message||e).slice(0,120);}};}
// ---------------------------------------------------------------- (1) lector de pantalla
function acc3Say(t){if(!ACC3.live){const z=document.createElement('div');z.id='acc3Live';z.setAttribute('aria-live','polite');z.setAttribute('role','status');
    z.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap';document.body.appendChild(z);ACC3.live=z;}
  t=String(t||'').replace(/\s+/g,' ').trim();if(!t||t===ACC3.last)return;ACC3.last=t;ACC3.live.textContent='';setTimeout(()=>{ACC3.live.textContent=t.slice(0,1500);},60);}
function acc3Aria(){const set=(id,a)=>{const e=$(id);if(!e)return;for(const k in a)if(e.getAttribute(k)!==a[k])e.setAttribute(k,a[k]);};
  set('dialog',{role:'dialog','aria-labelledby':'dTitle'});set('dBody',{'aria-live':'polite'});set('toast',{role:'log','aria-live':'polite'});set('objective',{role:'status','aria-live':'polite'});
  for(const b of document.querySelectorAll('button:not([aria-label])')){if(b.textContent.trim().length>2||b.dataset.acc3)continue;b.dataset.acc3='1';const t=b.title||b.getAttribute('data-tip');if(t)b.setAttribute('aria-label',t);}}
function acc3Tick(){try{acc3Aria();if(!ACC.sr||!state)return;const d=$('dialog');
    if(d&&!d.hidden){const n=($('dName')||{}).textContent||'',t=($('dBody')||{}).innerText||'',o=[...document.querySelectorAll('#dOpts button')].map((b,i)=>(i+1)+': '+b.innerText.replace(/^\d+\s*/,'')).join('. ');acc3Say((n?n+'. ':'')+t+(o?' Opciones. '+o:''));}
    else if(ui==='play'){let r='';try{r=regionName();}catch(e){}if(r&&r!==ACC3.lastReg){ACC3.lastReg=r;acc3Say('Estás en '+r+'.');}}}catch(e){ACC3.err=String(e&&e.message||e).slice(0,120);}}
slowTick(acc3Tick,700,'430_accesibilidad:lector');
// ---------------------------------------------------------------- (5) el primer cuarto de hora
const CUZ={on:!/[?&]guia=0/.test(location.search),idle:0,sig:'',nud:0,el:null,t:0};
function cuzZ(){if(!state.cuz||typeof state.cuz!=='object'){const s=state;state.cuz={t:0,done:0,fin:((s.lessons||[]).length>=3||(s.day||1)>1||(s.places||[]).length>=6)?1:0,map:0,talk:0};}return state.cuz;}
function cuzGoals(){const s=state,z=cuzZ(),ro=MODE==='roma';return [
  ['Muévete y mira alrededor',!!s.tut],
  ['Habla con alguien (E o la mano)',z.talk>0],
  ['Aprende tu primera lección',(s.lessons||[]).length>0],
  [ro?'Visita un lugar del Foro o lee una inscripción':'Visita un lugar o lee una estela',(s.places||[]).length>0||Object.keys(s.seen||{}).some(k=>/^(st|ins|ep):/.test(k))],
  ['Abre el plano (M) y mira adónde ir',z.map>0]];}
function cuzActive(){try{if(!CUZ.on||!state||ui==='start')return false;if(typeof storyOn==='function'&&storyOn())return false;if(typeof CLS!=='undefined'&&CLS.on)return false;const z=cuzZ();return !z.fin&&z.t<900;}catch(e){return false;}}
function cuzCard(){const z=cuzZ(),G=cuzGoals(),n=G.filter(g=>g[1]).length;let d=CUZ.el;
  if(!d){d=document.createElement('div');d.id='cuzCard';d.setAttribute('role','status');d.style.cssText='position:fixed;left:12px;'+(isTouch?'top:42%;':'bottom:calc(96px + env(safe-area-inset-bottom,0px));')+'z-index:19;max-width:280px;background:rgba(22,16,12,.86);border:1px solid #6a5030;border-radius:10px;padding:8px 12px;color:#f1e8d8;font:14px Alegreya,Georgia,serif;cursor:pointer';
    d.onclick=()=>{z.min=!z.min;save();cuzCard();};document.body.appendChild(d);CUZ.el=d;}
  const nx=G.find(g=>!g[1]);d.innerHTML='<b style="color:#e8b06a">Tu primer cuarto de hora · '+n+'/'+G.length+'</b>'+(z.min?(nx?'<br>'+nx[0]:''):'<br>'+G.map(g=>(g[1]?'<span style="color:#9fd08a">✓</span> <s style="opacity:.6">':'○ ')+g[0]+(g[1]?'</s>':'')).join('<br>')+'<br><span style="opacity:.6;font-size:.85em">(toca para plegar · G: pedir ayuda)</span>');
  d.hidden=ui!=='play';}
function cuzEnd(){const z=cuzZ();if(z.fin)return;z.fin=1;save();if(CUZ.el){CUZ.el.remove();CUZ.el=null;}const s=state;
  try{toast('<span class="label">Tu primer cuarto de hora</span><br>'+(s.lessons||[]).length+' lecciones, '+(s.places||[]).length+' lugares y '+z.talk+' conversaciones. A partir de ahora, el pedagogo solo habla si lo llamas (G).');}catch(e){}}
{const f=openDialog;openDialog=function(){try{if(state)cuzZ().talk++;}catch(e){}return f.apply(this,arguments);};}
{const f=openMap;openMap=function(){try{if(state)cuzZ().map++;}catch(e){}return f.apply(this,arguments);};}
gfHook('430_cuarto_de_hora',function(dt){try{if(!cuzActive()){if(CUZ.el&&state&&cuzZ().t>=900)cuzEnd();else if(CUZ.el)CUZ.el.hidden=true;return;}
  if(ui!=='play'){if(CUZ.el)CUZ.el.hidden=true;return;}
  const z=cuzZ();z.t+=dt;CUZ.t+=dt;if(z.t>=900){cuzEnd();return;}
  if(CUZ.t>1){CUZ.t=0;cuzCard();const G=cuzGoals(),sig=G.map(g=>g[1]?1:0).join('')+'|'+(state.places||[]).length+'|'+(state.lessons||[]).length+'|'+z.talk;
    if(sig!==CUZ.sig){CUZ.sig=sig;CUZ.idle=0;}else CUZ.idle++;
    if(G.every(g=>g[1])){cuzEnd();return;}
    if(CUZ.idle>=75&&state.tut&&typeof mtAsk==='function'&&!(typeof TUT!=='undefined'&&TUT.on)){CUZ.idle=0;CUZ.nud++;mtAsk();}}}catch(e){ACC3.err=String(e&&e.message||e).slice(0,120);}});
function acc3Report(){let k=0;try{k=Object.keys(ACC.keys||{}).length;}catch(e){}return 'Accesibilidad 3: lector '+(ACC.sr?'sí':'no')+' · teclas cambiadas '+k+' · correr sin mantener '+(ACC.runTog?'sí':'no')+' · primer cuarto de hora '+(CUZ.on?'sí':'no')+(CUZ.nud?' ('+CUZ.nud+' pistas solas)':'')+(ACC3.err?' · ERROR '+ACC3.err:'');}
