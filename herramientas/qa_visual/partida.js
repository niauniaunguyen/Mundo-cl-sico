// PARTIDA AUTOMÁTICA CON REGISTRO, CAPTURAS Y DETECCIÓN DE ANOMALÍAS
// Un piloto juega solo (andar, leer estelas, hablar, viajar, menús, noche) y deja en playtests/<fecha>_<hora>/:
//   capturas/c_0001.jpg …  una cada 2 s de reloj y otra en cada evento importante o anomalía (800×500, JPEG 55)
//   registro.jsonl         una línea por muestra: tiempo, estado del juego, eventos nuevos, errores, fps y la captura que le toca
//   registro.txt           lo mismo, legible
//   anomalias.txt          solo lo raro, cada caso con su captura
//   semilla.json           semilla de Math.random, modo, duración y commit
//   acciones.json          las acciones ya resueltas (destino, estela, personaje), para repetir la partida
//   resumen.txt            recuento final
//   errores_silenciosos.txt los fallos que el juego atrapa y sigue (mejora 4: catch vacíos que ahora se apuntan)
// Uso (con el servidor en el puerto 8386; herramientas/pruebas/partida_auto.sh lo arranca):
//   node partida.js [--modo roma|atenas] [--minutos 6] [--semilla 1234] [--repetir playtests/X/acciones.json]
// Limitación: el Chromium sin pantalla usa un rasterizador por software (~1-3 fps). Los fps absolutos no valen;
// las caídas se miden contra la mediana de la propia partida.
const P=require('./page.js'),fs=require('fs'),path=require('path'),cp=require('child_process');
const A=process.argv.slice(2),arg=(k,d)=>{const i=A.indexOf('--'+k);return i>=0?A[i+1]:d;};
const REP=arg('repetir',null),REPD=REP?JSON.parse(fs.readFileSync(REP,'utf8')):null;
const SEED=+(arg('semilla',REPD?REPD.semilla:(Date.now()%2147483647))),MODO=arg('modo',REPD?REPD.modo:'roma'),MIN=+arg('minutos',REPD?REPD.minutos:6);
const ROOT=path.resolve(__dirname,'../..'),now=new Date(),pad=n=>String(n).padStart(2,'0');
const OUT=path.join(ROOT,'playtests',now.getFullYear()+'-'+pad(now.getMonth()+1)+'-'+pad(now.getDate())+'_'+pad(now.getHours())+pad(now.getMinutes())+pad(now.getSeconds()));
fs.mkdirSync(path.join(OUT,'capturas'),{recursive:true});
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const R=mulberry32(SEED^0x5bd1e995),pick=L=>L[Math.floor(R()*L.length)];
const W=ms=>new Promise(r=>setTimeout(r,ms));
let commit='';try{commit=cp.execSync('git -C '+ROOT+' log -1 --format=%h').toString().trim();}catch(e){}
fs.writeFileSync(path.join(OUT,'semilla.json'),JSON.stringify({semilla:SEED,modo:MODO,minutos:MIN,fecha:now.toISOString(),commit,repite:REP||null},null,1));
const LOG=fs.createWriteStream(path.join(OUT,'registro.jsonl')),TXT=fs.createWriteStream(path.join(OUT,'registro.txt')),ANO=[];
const T0=Date.now(),ts=()=>((Date.now()-T0)/1000).toFixed(1);
let nShot=0,page=null,busy=false,TPLAY=Date.now();
async function shot(why){const n=String(++nShot).padStart(4,'0'),f='c_'+n+'.jpg';try{await page.screenshot({path:path.join(OUT,'capturas',f),type:'jpeg',quality:55,timeout:60000});}catch(e){return 'sin captura ('+String(e.message).slice(0,40)+')';}return f;}
function anomaly(kind,msg,f,st){const r={t:ts(),tipo:kind,msg,captura:f,pos:st?[st.x,st.feet,st.z].map(v=>typeof v==='number'?+v.toFixed(1):v):null,ui:st&&st.ui,isla:st&&st.isl,accion:CUR&&CUR.k};ANO.push(r);
  fs.appendFileSync(path.join(OUT,'anomalias.txt'),'['+r.t+' s] '+kind.toUpperCase()+' · '+msg+' · captura '+f+' · pos '+JSON.stringify(r.pos)+' · ui '+r.ui+' · '+(r.isla||'')+' · acción '+(r.accion||'')+'\n');}
// ---------------------------------------------------------------- dentro de la página
const INIT=(seed)=>{function m(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  Math.random=m(seed);window.__pt={frames:0,ev:[]};const raf=window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame=function(cb){return raf(function(t){window.__pt.frames++;cb(t);});};};
const EV=async s=>{try{return await page.evaluate(x=>__d.QA().dbgR().ev(x),s);}catch(e){return {__err:String(e.message||e).slice(0,200)};}};
const HOOKS=`(()=>{if(window.__ptHook)return 'ya';window.__ptHook=1;const E=window.__pt.ev,push=(k,d)=>{E.push([k,String(d||'').replace(/<[^>]+>/g,' ').replace(/\\s+/g,' ').trim().slice(0,160)]);};
 {const f=toast;toast=function(h){push('aviso',h);return f.apply(this,arguments);};}
 {const f=sail;sail=function(a,b){push('viaje',a+' → '+b);return f.apply(this,arguments);};}
 {const f=readSign;readSign=function(s){push('estela',s&&s.data&&s.data.id);return f.apply(this,arguments);};}
 {const f=openDialog;openDialog=function(n){push('dialogo',n&&(n.name||n.id));return f.apply(this,arguments);};}
 if(typeof miStart==='function'){const f=miStart;miStart=function(id){push('mision',id);return f.apply(this,arguments);};}
 return 'ok';})()`;
const SNAP=`(()=>{const I=islandOf(player.x);let g=null,fl=null;try{g=terrainH(player.x,player.z);}catch(e){}try{fl=floorAt(player.x,player.z);}catch(e){}
 const d=$('dialog');const ev=window.__pt.ev.splice(0);
 return {ui,x:player.x,z:player.z,feet:player.feet,yaw:player.yaw,vy:player.vy,grounded:player.grounded,g,fl,isl:I?I.id:'(principal)',islR:I?I.R:0,islD:I?Math.hypot(player.x-I.x,player.z-I.z):0,
  h:clock.h,day:state.day,obols:state.obols,places:(state.places||[]).length,signs:signObjs.length,lessons:(state.lessons||[]).length,
  dlg:d&&!d.hidden?(($('dName')||{}).textContent||(d.querySelector('.casaName,h3,b')||{}).textContent||'(sin nombre)'):null,lvup:!!($('lvup')&&!$('lvup').hidden),overlay:[...document.querySelectorAll('body>div[id]')].filter(o=>o.style&&o.style.position==='fixed'&&o.offsetParent!==null&&/edu|miBox|msbBox|codex/.test(o.id)).map(o=>o.id).join(','),
  mis:typeof miAct==='function'&&miAct()?miAct().id:null,frames:window.__pt.frames,ev,cam:[camera.position.x,camera.position.y,camera.position.z]};})()`;
// ---------------------------------------------------------------- las acciones
let CUR=null;const DONE=[];
function plan(){if(REPD)return null;const r=R(),o3=()=>1+Math.floor(R()*3);
  if(r<0.22)return {k:'andar',yaw:+(R()*6.283-3.14).toFixed(2),s:3+Math.floor(R()*6),correr:R()<0.3};
  if(r<0.36)return {k:'estela',casa:R()<0.6?1+Math.floor(R()*5):0};if(r<0.44)return {k:'hablar',opc:[o3(),o3()]};
  if(r<0.52)return {k:'viaje',norte:R()<0.6,plan:[o3()%2+1,1+Math.floor(R()*4),1+Math.floor(R()*2)]};
  if(r<0.62)return {k:'piloto',opc:[o3(),o3(),o3()]};if(r<0.71)return {k:'companero',opc:[1,o3()]};
  if(r<0.74)return {k:'menu'};if(r<0.77)return {k:'menu_e'};if(r<0.80)return {k:'saltar'};if(r<0.84)return {k:'noche'};if(r<0.90)return {k:'mapa_saber'};return {k:'registro'};}
async function resolve(a){if(a.k==='estela'&&!a.id){a.id=await EV(`(()=>{let b=null,bd=1e9;for(const s of signObjs){if(!s.data||s.data.go)continue;const d=Math.hypot(s.x-player.x,s.z-player.z);if(d<bd&&d<400){bd=d;b=s;}}return b?b.data.id:null})()`);}
  if(a.k==='hablar'&&!a.id){a.id=await EV(`(()=>{let b=null,bd=1e9;for(const o of npcObjs){if(!o.g||!o.g.visible&&o.g.parent==null)continue;const x=o.g.position.x,z=o.g.position.z,d=Math.hypot(x-player.x,z-player.z);if(d<bd&&d<400){bd=d;b=o;}}return b?npcObjs.indexOf(b):null})()`);}
  if(a.k==='piloto'&&!a.npc){a.npc=await EV(`(()=>{if(typeof PIL_P==='undefined')return null;let b=null,bd=1e9;for(const k in PIL_P){const P=PIL_P[k];if(!P||!P.o)continue;const d=Math.hypot(P.o.x-player.x,P.o.z-player.z);if(d<bd&&d<600){bd=d;b=k;}}return b})()`);}
  if(a.k==='viaje'&&!a.to&&a.norte){const L=await EV(`(()=>{if(typeof PIL_NPC==='undefined')return [];const S=new Set();for(const k in PIL_NPC){const p=PLACES.find(q=>q.id===PIL_NPC[k].at[0]);const I=p&&islandOf(p.x);if(I)S.add(I.id);}return [...S]})()`);a.from=await EV(`(islandOf(player.x)||{id:'atenas'}).id`);if(Array.isArray(L)&&L.length)a.to=pick(L.filter(x=>x!==a.from).concat(L).slice(0,6));}
  if(a.k==='viaje'&&!a.to){const L=await EV(`ISLANDS.filter(I=>I.x>8000&&!I.hidden).map(I=>I.id)`);a.from=await EV(`(islandOf(player.x)||{id:'atenas'}).id`);a.to=Array.isArray(L)&&L.length?pick(L):null;}
  return a;}
async function waitFocus(want,ms){const t0=Date.now();let f=null;while(Date.now()-t0<ms){f=await EV(`focus?focus.kind+':'+(focus.data&&(focus.data.id||focus.data.name)):null`);if(f&&(!want||f.indexOf(want)>=0))return f;await W(700);}return f;}
async function key(k,ms){await page.keyboard.down(k);await W(ms);await page.keyboard.up(k);}
async function clearUI(tag){for(let i=0;i<4;i++){const s=await EV(SNAP);if(s.lvup){DONE.push({k:'ventana',t:ts(),cual:'tarjeta de nivel',en:tag});await shot('ventana');await key('Enter',150);await W(900);continue;}
    if(s.ui==='dialog'&&s.dlg){DONE.push({k:'ventana',t:ts(),cual:s.dlg,en:tag});await shot('ventana');await key('Escape',150);await W(1200);continue;}
    if(s.ui!=='play'&&s.ui!=='voyage'){await EV(`(()=>{try{gmClose()}catch(e){};try{closeDialog()}catch(e){};document.querySelectorAll('#msbBox,#miBox,#codex').forEach(o=>o.remove());ui='play'})()`);await W(500);}break;}}
async function run(a){CUR=a;const st=()=>EV(SNAP);if(a.k!=='viaje')await clearUI(a.k);
  if(a.k==='andar'){await EV(`(()=>{if(ui!=='play'){try{closeDialog()}catch(e){}ui='play';}player.yaw=${a.yaw};})()`);const s0=await st();if(a.correr)await page.keyboard.down('Shift');await key('w',a.s*1000);if(a.correr)await page.keyboard.up('Shift');const s1=await st();
    const mv=Math.hypot(s1.x-s0.x,s1.z-s0.z);a.movido=+mv.toFixed(1);
    if(s1.ui==='play'&&s0.ui==='play'&&mv<1){await key('s',2500);const s2=await st();const back=Math.hypot(s2.x-s1.x,s2.z-s1.z);a.atras=+back.toFixed(1);
      if(back<0.5){const f=await shot('atasco');anomaly('atascado','no avanza ('+mv.toFixed(2)+' m en '+a.s+' s con W) ni retrocede ('+back.toFixed(2)+' m en 2,5 s con S)',f,s2);}
      else a.pared=true;}}
  else if(a.k==='estela'){if(!a.id){a.nada=1;return;}const r=await EV(`(()=>{const s=signObjs.find(q=>q.data.id==='${a.id}');if(!s)return 'no';const ang=Math.random()*6.28;player.x=s.x+Math.sin(ang)*3;player.z=s.z+Math.cos(ang)*3;player.yaw=Math.atan2(player.x-s.x,player.z-s.z);try{player.feet=Math.max(terrainH(player.x,player.z),floorAt(player.x,player.z)||-1e9);}catch(e){}return 'ok'})()`);
    const f0=await waitFocus(':'+a.id,15000);a.foco=f0;await key('e',150);await W(2500);const s=await st();
    if(!s.dlg&&s.ui==='play'){const f=await shot('estela');anomaly('no_interactua','delante de la estela «'+a.id+'» (a 3 m, mirándola) E no abre nada; foco='+f0+' (esperé 15 s a que el juego la detectara)',f,s);}
    else{await shot('estela');if(a.casa){const hb=await EV(`(()=>{const b=$('dOpts').querySelector('.hnB');if(!b)return 0;b.click();return 1})()`);a.boton_casa=hb;
        if(hb){await W(800);await key(String(a.casa),150);await W(900);const r=await EV(`(typeof hnReport==='function'?hnReport():'')`);a.casa_estado=r;if(!/recuerdos/.test(r)){const f=await shot('casa');anomaly('llevar_a_casa','tras elegir el encargo '+a.casa+' el estado es «'+r+'»',f,await st());}}
        else{const f=await shot('casa');anomaly('llevar_a_casa','la estela «'+a.id+'» no muestra el botón 🎒 Llevar a casa',f,await st());}}
      await key('1',150);await W(800);}}
  else if(a.k==='hablar'){if(a.id==null){a.nada=1;return;}await EV(`(()=>{const o=npcObjs[${a.id}];const x=o.g.position.x,z=o.g.position.z;player.x=x+2.2;player.z=z+0.4;player.yaw=Math.atan2(player.x-x,player.z-z);try{player.feet=Math.max(terrainH(player.x,player.z),floorAt(player.x,player.z)||-1e9);}catch(e){}})()`);
    a.foco=await waitFocus('npc:',15000);await key('e',150);await W(2500);let s=await st();a.nombre=s.dlg;
    if(!s.dlg&&s.ui==='play'){const f=await shot('hablar');anomaly('no_interactua','junto al personaje n.º '+a.id+' (a 2 m, mirándolo) E no abre nada; foco='+a.foco+' (esperé 15 s)',f,s);return;}
    await shot('hablar');for(const n of a.opc){await key(String(n),150);await W(1500);}await key('Escape',150);await W(800);}
  else if(a.k==='viaje'){if(!a.to){a.nada=1;return;}await clearUI('viaje');await EV(`(()=>{try{closeDialog()}catch(e){};ui='dialog';sail('${a.from}','${a.to}',!!((destOf('${a.to}')||{}).lfare||(destOf('${a.from}')||{}).lfare));})()`);await W(900);
    let s0=await st();a.preparar=s0.dlg;if(s0.dlg&&/Preparar/.test(s0.dlg)){await shot('preparar');for(const n of(a.plan||[1,4,1])){await key(String(n),150);await W(900);}}
    await shot('viaje');
    let s,t=0;a.ventanas=[];do{await W(3000);t+=3;s=await st();if(s.lvup){a.ventanas.push('tarjeta de nivel');await shot('ventana');await key('Enter',150);await W(1200);s=await st();}if(s.ui==='dialog'&&s.dlg){a.ventanas.push(s.dlg+': '+String(await EV(`$('dBody').innerText.slice(0,90)`)).replace(/\s+/g,' '));await shot('ventana');await key('1',150);await W(1200);s=await st();}}while(s.ui!=='play'&&t<120);
    a.llega=s.isl;a.seg=t;if(s.ui!=='play'){const f=await shot('viaje');anomaly('ventana_atascada','el viaje a «'+a.to+'» no devuelve el control en '+t+' s (ui='+s.ui+')',f,s);await key('Escape',150);await EV(`(()=>{try{closeDialog()}catch(e){};ui='play'})()`);}
    else if(s.isl!==a.to){const f=await shot('viaje');anomaly('destino_equivocado','viajé a «'+a.to+'» y estoy en «'+s.isl+'»',f,s);}
    else await shot('llegada');}
  else if(a.k==='menu'){await key('Escape',150);await W(1500);await shot('menu');await key('Escape',150);await W(1000);const s=await st();if(s.ui!=='play'){const f=await shot('menu');anomaly('ventana_atascada','tras abrir y cerrar el menú con Esc, ui='+s.ui,f,s);await EV(`(()=>{try{gmClose();closeDialog()}catch(e){};ui='play'})()`);}}
  else if(a.k==='menu_e'){await key('Escape',150);await W(1500);const s0=await st();if(s0.ui!=='gmenu'){a.nada=1;await EV(`(()=>{try{gmClose();closeDialog()}catch(e){};ui='play'})()`);return;}await key('e',150);await W(2000);const s1=await st();
    if(s1.dlg){const f=await shot('menu_e');anomaly('e_con_menu','con el menú de Esc abierto (ui=gmenu), E abre el diálogo «'+s1.dlg+'» (ui pasa a '+s1.ui+')',f,s1);}
    await EV(`(()=>{try{gmClose();closeDialog()}catch(e){};ui='play'})()`);await W(800);}
  else if(a.k==='piloto'){if(!a.npc){a.nada=1;return;}await EV(`(()=>{const P=PIL_P['${a.npc}'];const x=P.o.x,z=P.o.z;player.x=x+2;player.z=z+0.5;player.yaw=Math.atan2(player.x-x,player.z-z);try{player.feet=Math.max(terrainH(player.x,player.z),floorAt(player.x,player.z)||-1e9);}catch(e){}})()`);
    a.foco=await waitFocus(null,15000);await key('e',150);await W(2500);let s=await st();a.dialogo=s.dlg;
    if(!s.dlg){const f=await shot('piloto');anomaly('no_interactua','junto al personaje del piloto «'+a.npc+'» E no abre nada; foco='+a.foco,f,s);return;}
    await shot('piloto');for(const n of a.opc){await key(String(n),150);await W(1600);s=await st();if(s.ui==='edu'||s.overlay){a.mision=s.mis||s.overlay;await shot('mision');break;}if(!s.dlg)break;}
    a.estado=await EV(`(typeof pilReport==='function'?pilReport():'')`);await key('Escape',150);await W(600);}
  else if(a.k==='companero'){let s=await st();const who=await EV(`(typeof cpnz==='function'&&state.cpn)?state.cpn.who:null`);a.quien=who;
    if(!who){await EV(`(()=>{try{cpnOffer(true)}catch(e){}})()`);await W(1200);await shot('companero');await key(String(1+Math.floor(R()*2)),150);await W(1200);await key('1',150);await W(800);a.elegido=await EV(`state.cpn&&state.cpn.who`);
      if(!a.elegido){const f=await shot('companero');anomaly('companero','tras la oferta no hay compañero elegido',f,await st());}return;}
    const ok=await EV(`(()=>{const g=CPN.g;if(!g)return 'sin cuerpo';CPN.stay=false;const ay=aimYaw();g.position.set(player.x-Math.sin(ay)*1.8,floorAt(player.x,player.z),player.z-Math.cos(ay)*1.8);CPN.stay=true;return 'ok'})()`);
    if(ok!=='ok'){const f=await shot('companero');anomaly('companero','compañero «'+who+'» elegido pero '+ok,f,await st());return;}
    for(let i=0;i<20;i++){a.foco=await EV('focus&&focus.cpn?1:0');if(a.foco)break;await W(700);}await key('e',150);await W(2000);s=await st();a.dialogo=s.dlg;
    if(!s.dlg){const f=await shot('companero');anomaly('no_interactua','delante del compañero E no abre nada; foco='+a.foco,f,s);await EV('CPN.stay=false');return;}
    await shot('companero');const opts=await EV(`[...$('dOpts').querySelectorAll('button')].map(b=>b.textContent).join(' | ')`);a.opciones=String(opts).slice(0,200);
    if(/pregunta/.test(opts)){await key('1',150);await W(1500);await shot('repaso');await key(String(a.opc[1]),150);await W(1500);a.repaso=await EV(`$('dBody').innerText.slice(0,80)`);}
    else{await key('1',150);await W(1500);}
    await key('Escape',150);await W(600);await EV('CPN.stay=false');}
  else if(a.k==='registro'){a.csv=await EV(`(()=>{const c=nlogCSV().split('\\n');return c.length+' líneas; tipos: '+[...new Set(c.slice(1).map(l=>l.split(',')[1]))].join(' ')})()`);}
  else if(a.k==='saltar'){await key(' ',200);await W(1500);}
  else if(a.k==='noche'){await EV(`clock.h=21.5`);await W(3000);await shot('noche');}
  else if(a.k==='mapa_saber'){await EV(`(()=>{try{msbOpen('dio')}catch(e){}})()`);await W(2000);await shot('mapa');a.comparar=await EV(`(()=>{const t=$('msbN');if(!t)return 'sin cuadro';t.value='Prueba del piloto: en cada ciudad rezan a dioses parecidos.';t.dispatchEvent(new Event('input'));return 'escrito'})()`);await W(1200);await EV(`(()=>{const o=document.getElementById('msbBox');if(o)o.remove();ui='play'})()`);}}
// ---------------------------------------------------------------- la muestra cada 2 s y los detectores
const FPS=[];let last=null,uiSince={ui:'play',t:Date.now()};
async function sample(why){const s=await EV(SNAP);if(s.__err){const f=await shot('error');anomaly('sin_estado','no se pudo leer el estado: '+s.__err,f,null);return;}
  const t=Date.now(),fps=last?(s.frames-last.frames)/((t-last.t)/1000):null;last={frames:s.frames,t};
  const errs=page.errs.splice(0);const bad=[];
  for(const k of['x','z','feet','yaw','h','obols'])if(typeof s[k]!=='number'||!isFinite(s[k]))bad.push(k+'='+s[k]);
  if(s.cam.some(v=>!isFinite(v)))bad.push('cámara='+s.cam);
  if(typeof s.obols==='number'&&s.obols<0)bad.push('monedas negativas ('+s.obols+')');if(s.h<0||s.h>=24.5)bad.push('hora '+s.h);
  if(s.places>s.signs+50)bad.push('estelas leídas '+s.places+' > existentes '+s.signs);
  if(s.day!=null&&(s.day<1||!isFinite(s.day)))bad.push('día '+s.day);
  let f=null;const important=errs.length||bad.length||s.ev.some(e=>/viaje|mision|dialogo/.test(e[0]));
  f=await shot(why||'periodica');
  if(bad.length)anomaly('valor_imposible',bad.join('; '),f,s);
  for(const e of errs)anomaly('error',e.slice(0,300),f,s);
  const ground=Math.max(s.g==null?-1e9:s.g,s.fl==null?-1e9:s.fl);
  if(s.ui==='play'&&isFinite(s.feet)&&ground>-1e8&&s.feet<ground-1.5&&s.grounded!==false)anomaly('bajo_el_suelo','pies a '+s.feet.toFixed(1)+' y suelo a '+ground.toFixed(1),f,s);
  if(s.ui==='play'&&isFinite(s.feet)&&s.feet<-60)anomaly('fuera_del_mapa','cayendo: pies a '+s.feet.toFixed(1)+' m',f,s);
  if(s.ui==='play'&&s.islR&&s.islD>s.islR*1.6)anomaly('fuera_del_mapa','a '+s.islD.toFixed(0)+' m del centro de «'+s.isl+'» (radio '+s.islR+')',f,s);
  if(fps!=null){const med=FPS.length>=5?FPS.slice().sort((a,b)=>a-b)[FPS.length>>1]:null;if(med&&fps<med*0.4&&s.ui==='play')anomaly('caida_fps',fps.toFixed(2)+' fps frente a una mediana de '+med.toFixed(2)+' (relativo: sin pantalla)',f,s);FPS.push(fps);}
  if(s.ui!==uiSince.ui)uiSince={ui:s.ui,t};else if(s.ui!=='play'&&s.ui!=='voyage'&&t-uiSince.t>45000&&!uiSince.warned){uiSince.warned=1;anomaly('ventana_atascada','ui='+s.ui+' durante '+((t-uiSince.t)/1000).toFixed(0)+' s (diálogo: '+(s.dlg||'—')+')',f,s);}
  const row={t:ts(),captura:f,motivo:why||'periodica',accion:CUR&&CUR.k,ui:s.ui,isla:s.isl,pos:[s.x,s.feet,s.z].map(v=>+(+v).toFixed(2)),suelo:ground>-1e8?+ground.toFixed(2):null,yaw:+(+s.yaw).toFixed(2),hora:+(+s.h).toFixed(2),dia:s.day,monedas:s.obols,estelas:s.places,lecciones:s.lessons,dialogo:s.dlg,ventana:s.overlay||null,mision:s.mis,fps:fps==null?null:+fps.toFixed(2),eventos:s.ev,errores:errs};
  LOG.write(JSON.stringify(row)+'\n');
  TXT.write('['+row.t.padStart(6)+' s] '+f+' · '+(row.accion||'-').padEnd(10)+' · '+row.ui.padEnd(7)+' · '+row.isla+' ('+row.pos.map(v=>v.toFixed(0)).join(',')+') · h'+row.hora+' · '+row.monedas+' mon · '+row.estelas+' est · fps '+(row.fps==null?'-':row.fps)+(row.dialogo?' · diálogo «'+row.dialogo+'»':'')+(row.ventana?' · ventana '+row.ventana:'')+(s.lvup?' · tarjeta de nivel':'')+(row.mision?' · misión '+row.mision:'')+
    (s.ev.length?'\n           eventos: '+s.ev.map(e=>e[0]+' «'+e[1]+'»').join(' | '):'')+(errs.length?'\n           ERRORES: '+errs.join(' | '):'')+'\n');}
// ---------------------------------------------------------------- la partida
(async()=>{page=await P.open('?modo='+MODO+'#debug',{viewport:{width:800,height:500},init:[INIT,SEED]});
  page.on('pageerror',e=>{});await P.ready(page);
  await page.evaluate(()=>{const s=__d.state;s.pj={name:'Piloto',g:'f',o:''};s.tut=1;});await page.evaluate(()=>__d.startGame());await W(8000);
  TPLAY=Date.now();  console.log('hooks',await EV(HOOKS));await sample('inicio');
  let tick=null;const loop=async()=>{if(busy)return;busy=true;try{await sample();}catch(e){}busy=false;};tick=setInterval(loop,2000);
  const L=REPD?REPD.acciones:[];let i=0;
  while(Date.now()-TPLAY<MIN*60000){let a=REPD?L[i++]:plan();if(!a)break;a=JSON.parse(JSON.stringify(a));try{await resolve(a);a.t=ts();await run(a);}catch(e){anomaly('fallo_piloto',String(e.message).slice(0,200),await shot('fallo'),null);}DONE.push(a);
    fs.writeFileSync(path.join(OUT,'acciones.json'),JSON.stringify({semilla:SEED,modo:MODO,minutos:MIN,acciones:DONE},null,1));CUR=null;}
  clearInterval(tick);while(busy)await W(200);await sample('fin');
  const by={};for(const a of ANO)by[a.tipo]=(by[a.tipo]||0)+1;const ac={};for(const a of DONE)ac[a.k]=(ac[a.k]||0)+1;
  const med=FPS.length?FPS.slice().sort((a,b)=>a-b)[FPS.length>>1]:0;
  try{fs.writeFileSync(path.join(OUT,'errores_silenciosos.txt'),String(await EV(`(typeof nErrReport==='function'?nErrReport():'sin nErrReport')`)));}catch(e){}   // mejora 4: lo que antes tragaban los catch vacíos
  fs.writeFileSync(path.join(OUT,'resumen.txt'),'Partida automática · modo '+MODO+' · semilla '+SEED+' · commit '+commit+'\nDuración '+ts()+' s · '+nShot+' capturas · '+DONE.length+' acciones '+JSON.stringify(ac)+'\nFPS (sin pantalla, solo relativo): mediana '+med.toFixed(2)+'\nAnomalías: '+ANO.length+' '+JSON.stringify(by)+'\nRepetir: node herramientas/qa_visual/partida.js --repetir '+path.relative(ROOT,path.join(OUT,'acciones.json'))+'\n');
  LOG.end();TXT.end();console.log('FIN '+OUT);await page.browser_.close();})().catch(e=>{console.log('FALLO',e);process.exit(1);});
