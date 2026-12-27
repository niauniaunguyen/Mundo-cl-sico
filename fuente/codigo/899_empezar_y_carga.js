// ============================================================ EMPEZAR A JUGAR, BOTONES DE LA INTERFAZ Y PANTALLA DE CARGA
// Separado de 900 para que lo use también el paquete de Tebas (fuente/tebas), que tiene su propio arranque.
function startGame(){
  initAudio();
  if(state.pos&&!startGame.done){const p=state.pos;if(Math.abs(p.x)<1e6&&floorAt(p.x,p.z)>-1){player.x=p.x;player.z=p.z;player.yaw=p.yaw||0;player.feet=floorAt(p.x,p.z);player.camY=player.feet+player.eye;clock.h=p.h||10;updateSky();setTimeout(()=>toast('<span class="label">Partida recuperada</span><br>Vuelves adonde lo dejaste: día '+(state.day||1)+', '+hourLabel()+'.'),2500);}}
  // partida nueva: empezar mirando hacia el primer objetivo, no hacia una pared
  if(!state.pos&&!startGame.done){try{const s=curStep(),a=s&&s.at&&s.at();if(a&&isFinite(a.x))player.yaw=Math.atan2(player.x-a.x,player.z-a.z);}catch(e){}}
  startGame.done=true;
  for(const s of STEPS())if(s.ok())state.steps['ok:'+s.id]=1;   // lo ya hecho en partidas anteriores cuenta sin recompensa
  $('start').hidden=true;$('hud').hidden=false;if(isTouch)$('touch').hidden=false;ui='play';updateStats();requestPointer();
  if(!pjInit.done){pjInit.done=1;pjInit();}
  if(!pjz())setTimeout(()=>pjDlg(()=>{if(!state.tut)setTimeout(tutStart,800);}),500);
  else if(!state.tut)setTimeout(tutStart,1200);
  else if(!storyOn()&&!state.places.length&&!state.lessons.length)setTimeout(()=>toast('Empieza por los <b>primeros pasos</b>: tu objetivo está arriba a la izquierda y el rombo ◆ de la brújula te indica hacia dónde ir. En el diario (<b>J</b>) tienes la lista completa.'),4500);
}
$('go').onclick=startGame;
$('tutSkip').onclick=()=>tutEnd(true);$('dX').onclick=()=>{if(ui==='dialog'||!$('dialog').hidden)closeDialog();};
$('sProg').onclick=()=>{if(ui==='play')openJournal('ficha');};
$('goStory').onclick=startStory;
$('goNet').onclick=()=>{$('netPanel').hidden=false;let n='';try{n=localStorage.getItem('mc-net-name')||'';}catch(e){}$('netName').value=n;$('netCode').value='';$('netMsg').textContent='';setTimeout(()=>$('netName').focus(),30);};
$('netCancel').onclick=()=>{$('netPanel').hidden=true;};
$('netGo').onclick=async()=>{$('netGo').disabled=true;const ok=await netJoin($('netName').value,$('netCode').value);$('netGo').disabled=false;if(ok){$('netPanel').hidden=true;startGame();}};
$('netIn').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();const t=netClean($('netIn').value,200);$('netIn').hidden=true;$('netIn').value='';
  if(t&&NET.room)NET.room.emit('chat',{t}).catch(er=>netSay('',er&&er.code==='not_permitted'?'No tienes permiso para escribir en el chat: pide al dueño de la página acceso de participante.':'No se ha podido enviar el mensaje.'));requestPointer();}
  else if(e.key==='Escape'){$('netIn').hidden=true;requestPointer();}};
$('libStart').onclick=()=>openLibrary();$('loadStart').onclick=importSave;$('jSave').onclick=exportSave;$('jLoad').onclick=importSave;
setInterval(()=>{if(state&&ui==='play')save();},20000);addEventListener('beforeunload',()=>{if(state&&ui==='play')save();});
$('bLib').onclick=()=>{if(ui==='play')openLibrary();};
$('bJournal').onclick=()=>{if(ui==='play')openJournal();};
$('bMap').onclick=()=>{if(ui==='play')openMap();};
$('bTime').onclick=()=>{if(ui==='play')advanceTime();};
$('bSound').onclick=()=>{initAudio();toggleSound();};
$('bSound').setAttribute('aria-pressed',AUD_ON?'true':'false');
$('libQ').addEventListener('input',()=>renderLibNav($('libQ').value));
$('tLib').onclick=()=>{if(ui==='play')openLibrary();};
$('tTime').onclick=()=>{if(ui==='play')advanceTime();};
$('bHorse').onclick=()=>{if(ui==='play')callHorse();};
$('tHorse').onclick=()=>{if(ui==='play')callHorse();};
$('bView').onclick=()=>{if(ui==='play')toggleView();};$('bTorch').onclick=()=>toggleTorch();$('tTorch').onclick=()=>toggleTorch();$('tView').onclick=()=>{if(ui==='play')toggleView();};
$('bEra').onclick=()=>{location.href=location.pathname+langQuery()+(location.hash==='#debug'?'#debug':'');};
$('bBack').onclick=()=>{location.href=location.pathname+langQuery()+(location.hash==='#debug'?'#debug':'');};
// ---------- Pantalla de carga: un barco (trirreme ateniense / corbita romana) que navega hacia el puerto mientras se levanta la ciudad ----------
// La construcción va por etapas (bwSteps + setups); entre tandas de ~90 ms se cede el control para que la pantalla se dibuje.
// El peso de cada etapa sale de lo que tardó la última carga en este navegador (localStorage); la primera vez, de una tabla aproximada.
const LD={p:0,el:null,dur:{}};
const LD_W={buildIslands:50,buildTerrain:10,applyFlats:5,buildTrees:5,sello:5,buildHouses:2.5,amb2Setup:2,ambSetup:1.5,buildGeoGR:1.4,rcSetup:1.3,rdSetup:1.3,romaForum:8,romaCapitol:6,romaPalatine:6,romaColosseum:5,romaCircus:4,romaFora:5,romaCampus:5,romaRiver:3,romaTravel:15,buildRomaDests:12,romaCity:3};
function ldSvgShip(){
  if(MODE==='tebas')return '<svg viewBox="0 0 120 60" class="ldBoat" aria-hidden="true">'+
   '<path d="M6,24 Q12,38 26,40 L92,40 Q110,38 116,20 Q118,42 98,47 L26,47 Q8,44 6,24 Z" fill="#9a6a3a" stroke="#4a3220" stroke-width="1"/>'+
   '<rect x="66" y="29" width="22" height="11" fill="#e8d8b0" stroke="#8a6a3a" stroke-width=".8"/><path d="M66,33 H88 M66,36.5 H88" stroke="#b4583b" stroke-width="1"/>'+
   '<path d="M104,38 L117,54" stroke="#4a3220" stroke-width="2.2" stroke-linecap="round"/>'+
   '<line x1="46" y1="40" x2="46" y2="3" stroke="#4a3220" stroke-width="2"/><line x1="16" y1="6" x2="76" y2="6" stroke="#4a3220" stroke-width="1.5"/><line x1="16" y1="31" x2="64" y2="31" stroke="#4a3220" stroke-width="1.5"/>'+
   '<path class="ldSail" d="M18,7 L74,7 Q72,19 62,30 L18,30 Q22,19 18,7 Z" fill="#efe6d2" stroke="#b8a888" stroke-width=".8"/></svg>';
  if(MODE==='roma')return '<svg viewBox="0 0 120 60" class="ldBoat" aria-hidden="true">'+
   '<line x1="20" y1="34" x2="13" y2="52" stroke="#4a3220" stroke-width="2.2" stroke-linecap="round"/>'+
   '<path d="M12,32 L100,32 Q108,31 112,25 L115,23 L113,30 Q108,45 92,46 L28,46 Q14,44 12,32 Z" fill="#7a5434" stroke="#4a3220" stroke-width="1"/>'+
   '<rect x="16" y="35" width="90" height="2.4" fill="#c9a36a"/>'+
   '<path d="M16,32 Q5,24 9,13 Q12,6 19,9 Q16,12 13,13" fill="none" stroke="#4a3220" stroke-width="3" stroke-linecap="round"/>'+
   '<line x1="56" y1="32" x2="56" y2="2" stroke="#4a3220" stroke-width="2"/><line x1="34" y1="5" x2="78" y2="5" stroke="#4a3220" stroke-width="1.6"/>'+
   '<path class="ldSail" d="M36,6 L76,6 Q78,18 75,29 L37,29 Q34,18 36,6 Z" fill="#efe6d2" stroke="#b8a888" stroke-width=".8"/>'+
   '<path d="M37,15 L76,15 M37,22 L76,22" stroke="#c8b898" stroke-width=".6"/>'+
   '<line x1="104" y1="30" x2="117" y2="12" stroke="#4a3220" stroke-width="1.6"/><path class="ldSail" d="M106,14 L117,10 L118,22 L109,25 Z" fill="#efe6d2" stroke="#b8a888" stroke-width=".7"/></svg>';
  let oars='';for(let i=0;i<9;i++)oars+='<line x1="'+(30+i*8.5)+'" y1="40" x2="'+(26+i*8.5)+'" y2="54"/>';
  return '<svg viewBox="0 0 120 60" class="ldBoat" aria-hidden="true">'+
   '<g class="ldOars" stroke="#5a4532" stroke-width="1.3" stroke-linecap="round">'+oars+'</g>'+
   '<path d="M14,34 L104,34 L110,40 L119,45 L110,47.5 L104,46 L24,46 Q14,44 10,36 Q6,26 10,15 Q13,24 14,34 Z" fill="#2b2622" stroke="#151210" stroke-width=".8"/>'+
   '<rect x="22" y="36.5" width="80" height="3.2" fill="#8a3b2a"/>'+
   '<circle cx="101" cy="39" r="2.4" fill="#f4efe4"/><circle cx="101.6" cy="39" r="1.2" fill="#151210"/>'+
   '<line x1="58" y1="34" x2="58" y2="6" stroke="#3a2c22" stroke-width="1.8"/><line x1="40" y1="8" x2="76" y2="8" stroke="#3a2c22" stroke-width="1.4"/>'+
   '<path class="ldSail" d="M42,9 L74,9 Q76,19 73,29 L43,29 Q40,19 42,9 Z" fill="#efe6d2" stroke="#b8a888" stroke-width=".8"/></svg>';
}
function ldShipShow(){
  if(LD.el)return;const lm=$('loadmsg');if(!lm)return;
  if(!$('ldCSS')){const st=document.createElement('style');st.id='ldCSS';st.textContent=
   '#ldBox{box-sizing:border-box;position:fixed;right:16px;bottom:calc(14px + env(safe-area-inset-bottom,0px));width:min(330px,calc(100vw - 32px));z-index:60;pointer-events:none;background:rgba(24,19,15,.9);border:1px solid #c98a4e;border-radius:10px;padding:8px 12px 8px;box-shadow:0 6px 24px rgba(0,0,0,.45);transition:opacity .8s,transform .8s;text-align:center}'+
   '#ldBox.gone{opacity:0;transform:translate(0,20px);pointer-events:none}'+'@media (max-width:820px){#ldBox{right:auto;left:50%;transform:translateX(-50%);bottom:auto;top:calc(8px + env(safe-area-inset-top,0px));opacity:.94}#ldBox.gone{transform:translate(-50%,-20px)}#ldBox #ldShip{height:70px}}'+
   '#ldPct{font-size:.9rem;color:#efe6d2;margin-top:2px}'+
   '#ldShip{position:relative;width:100%;height:96px;overflow:hidden}'+
   '#ldShip .ldTrack{position:absolute;left:0;right:86px;top:27px;height:60px}'+
   '#ldShip .ldMove{position:absolute;inset:0;transition:transform .7s linear;will-change:transform}'+
   '#ldShip .ldBob{position:absolute;left:0;top:0;width:112px;height:56px;animation:ldBob 2.4s ease-in-out infinite}'+
   '#ldShip .ldBoat{width:112px;height:56px;display:block}'+
   '#ldShip .ldOars{transform-origin:50% 40px;animation:ldRow 1.1s ease-in-out infinite}'+
   '#ldShip .ldSea{position:absolute;left:0;bottom:4px;width:200%;height:30px;animation:ldWave 6s linear infinite}'+
   '#ldShip .ldSea2{bottom:0;opacity:.6;animation-duration:9s;animation-direction:reverse}'+
   '#ldShip .ldPort{position:absolute;right:2px;top:2px;font-size:.72rem;color:#cbbfa8;text-align:center;width:70px}'+
   '#ldShip .ldPort svg{display:block;margin:2px auto 0;width:54px;height:40px}'+
   '#ldShip.done .ldOars{animation:none}#ldShip.done .ldBob{animation-duration:4s}'+
   '#ldNote{font-size:.74rem;color:#cbbfa8;font-style:italic;margin:2px auto 0}'+
   '@keyframes ldBob{0%,100%{transform:translateY(0) rotate(-1.2deg)}50%{transform:translateY(3px) rotate(1.2deg)}}'+
   '@keyframes ldRow{0%,100%{transform:skewX(18deg)}50%{transform:skewX(-14deg)}}'+
   '@keyframes ldWave{from{transform:translateX(0)}to{transform:translateX(-50%)}}'+
   '@media (prefers-reduced-motion:reduce){#ldShip *{animation:none!important;transition:none!important}}';
   document.head.appendChild(st);}
  const R=MODE==='roma',T=MODE==='tebas';let w='';for(let x=0;x<=880;x+=20)w+=(x?' ':'M')+x+','+(x%40?10:16)+(x?'':'');
  const wave=c=>'<svg class="ldSea'+(c?' ldSea2':'')+'" viewBox="0 0 880 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0,14 '+Array.from({length:44},(_,i)=>'q10,'+(i%2?6:-6)+' 20,0').join(' ')+' V30 H0 Z" fill="'+(c?'#2f6a82':'#3a7891')+'"/></svg>';
  const port=T?'<svg viewBox="0 0 54 40" aria-hidden="true"><path d="M0,24 L14,12 L24,19 L36,9 L54,24 Z" fill="#b98a5a"/><path d="M8,38 L12,14 H22 L24,24 H30 L32,14 H42 L46,38 H32 V28 H22 V38 Z" fill="#d8c4a0" stroke="#8a6a4a" stroke-width=".8"/><path d="M10,38 V6 M44,38 V6" stroke="#6a4a30"/><path d="M10,6 l6,2 -6,2 M44,6 l6,2 -6,2" fill="#a8392b"/></svg>':R?'<svg viewBox="0 0 54 40" aria-hidden="true"><rect x="2" y="22" width="50" height="16" fill="#c9a36a"/><rect x="8" y="12" width="14" height="10" fill="#d8ccb0"/><path d="M6,12 L15,6 L24,12 Z" fill="#b4583b"/><rect x="30" y="16" width="16" height="6" fill="#d8ccb0"/><rect x="36" y="4" width="5" height="12" fill="#e8dfcc"/><circle cx="38.5" cy="3" r="2.2" fill="#ffb040"/></svg>':
   '<svg viewBox="0 0 54 40" aria-hidden="true"><path d="M2,38 L10,24 L22,20 L40,22 L52,38 Z" fill="#b9a27a"/><rect x="18" y="13" width="18" height="7" fill="#efe6d2"/><path d="M16,13 L27,8 L38,13 Z" fill="#d8ccb0"/><path d="M19,13 V20 M23,13 V20 M27,13 V20 M31,13 V20 M35,13 V20" stroke="#b8a888" stroke-width=".8"/></svg>';
  const d=document.createElement('div');d.id='ldShip';d.setAttribute('role','progressbar');d.setAttribute('aria-valuemin','0');d.setAttribute('aria-valuemax','100');d.setAttribute('aria-label','Carga del mundo');
  d.innerHTML=wave(0)+wave(1)+'<div class="ldPort">'+(T?'Uaset':R?'Ostia':'El Pireo')+port+'</div><div class="ldTrack"><div class="ldMove"><div class="ldBob">'+ldSvgShip()+'</div></div></div>';
  const box=document.createElement('div');box.id='ldBox';box.appendChild(d);const pc=document.createElement('div');pc.id='ldPct';box.appendChild(pc);document.body.appendChild(box);
  const n=document.createElement('div');n.id='ldNote';n.textContent=T?'Un barco del Nilo: con el viento del norte y la vela subía el río; con los remos y la corriente lo bajaba.':R?'Una corbita, el barco mercante romano de vela: llevaba grano, vino y aceite por todo el Mediterráneo hasta los puertos de Roma.'
   :'Una trirreme ateniense: unos 170 remeros en tres filas movían el barco; los ojos pintados en la proa «miraban» el camino.';
  box.appendChild(n);LD.el=d;LD.box=box;
}
function ldShipSet(p){
  LD.p=Math.max(LD.p,Math.min(1,p));if(!LD.el)return;
  LD.el.querySelector('.ldMove').style.transform='translateX('+(LD.p*100).toFixed(1)+'%)';LD.el.setAttribute('aria-valuenow',Math.round(LD.p*100));
  const t=LD.p<1?(MODE==='tebas'?'Levantando Tebas… ':MODE==='roma'?'Levantando Roma… ':'Levantando la ciudad… ')+Math.round(LD.p*100)+' %':(MODE==='tebas'?'Tebas está lista. ¡Bienvenido al muelle!':MODE==='roma'?'Roma está lista. ¡Bienvenido a puerto!':'La ciudad está lista. ¡Bienvenido a puerto!');
  $('ldPct').textContent=t;if(LD.p<1)$('loadmsg').textContent=t;
}
function ldShipDone(){if(!LD.el)return;LD.el.classList.add('done');const bx=LD.box,hide=()=>bx.classList.add('gone');document.addEventListener('pointerdown',hide,{once:true});tecla('carga',5,'keydown',hide,{once:true});setTimeout(hide,2600);setTimeout(()=>bx.remove(),3600);}
function ldShipFail(){if(LD.el){LD.el.classList.add('done');$('ldPct').textContent='Algo falló al construir la ciudad.';}}
function ldRun(steps,onErr,onDone){
  const key='nostos-carga-'+MODE;let prev={};try{prev=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){}
  const ids=steps.map((s,i)=>s[0]+'#'+i),w=ids.map((id,i)=>Math.max(0.1,prev[id]!=null?prev[id]/100:(LD_W[steps[i][0]]||0.3)));
  const tot=w.reduce((a,b)=>a+b,0);let i=0,acc=0;
  const go=()=>{const t0=performance.now();
    try{while(i<steps.length){const s=performance.now();steps[i][1]();LD.dur[ids[i]]=Math.round(performance.now()-s);acc+=w[i];i++;if(performance.now()-t0>90)break;}}
    catch(e){onErr(e);return;}
    ldShipSet(0.05+0.93*acc/tot);
    if(i<steps.length){setTimeout(go,0);return;}
    try{localStorage.setItem(key,JSON.stringify(LD.dur));}catch(e){}
    onDone();};
  setTimeout(go,0);
}
