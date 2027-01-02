// ============================================================ ARRANQUE DE TEBAS
// Textos de la portada y de la interfaz, candado, construcción del mundo por etapas y bucle.
const PROF={t0:performance.now(),m:{},marks:[]};
const TEB_FONDO='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs>'+
 '<linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2a52"/><stop offset=".45" stop-color="#a4563c"/><stop offset=".62" stop-color="#f0a850"/></linearGradient>'+
 '<linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e09a4a"/><stop offset=".25" stop-color="#7a5a58"/><stop offset="1" stop-color="#1e2a40"/></linearGradient></defs>'+
 '<rect width="1600" height="560" fill="url(#c)"/><circle cx="1010" cy="470" r="62" fill="#ffd98a"/>'+
 '<path d="M0,560 V430 L120,400 L230,420 L330,350 L420,372 L520,300 L590,345 L700,330 L800,392 L930,410 L1060,465 L1210,480 L1380,512 L1600,520 V560 Z" fill="#5a3242"/>'+
 '<path d="M0,560 V500 L240,470 L420,492 L640,480 L860,512 L1100,530 L1600,540 V560 Z" fill="#3e2536"/><rect y="556" width="1600" height="344" fill="url(#a)"/>'+
 '<path d="M930,575 h160 M900,600 h220 M950,630 h120 M880,668 h250 M930,715 h150" stroke="#ffd08a" stroke-width="5" opacity=".55" stroke-linecap="round"/>'+
 '<g fill="#1c1420"><path d="M1290,900 L1312,610 H1412 L1424,700 H1456 L1468,610 H1568 L1590,900 Z"/><path d="M1330,610 V505 h6 V610 M1540,610 V505 h6 V610"/><path d="M1336,508 l34,9 -34,10 M1546,508 l34,9 -34,10"/></g>'+
 '<g fill="#1c1420"><path d="M95,900 Q112,760 96,640 h14 Q124,770 118,900 Z"/><path d="M102,642 Q40,610 10,664 Q60,632 102,650 Q30,650 18,716 Q62,664 104,654 Q100,600 150,590 Q116,612 106,648 Q160,606 200,650 Q148,636 108,654 Q170,660 176,716 Q148,668 104,656 Z"/></g>'+
 '<g transform="translate(560,560)" fill="#1c1420"><path d="M0,40 Q14,64 40,66 L170,66 Q204,62 214,30 Q216,74 180,80 L40,80 Q8,74 0,40 Z"/><rect x="118" y="46" width="40" height="22"/><path d="M78,66 V-30 h4 V66 Z M24,-24 H136 Q132,8 112,34 H24 Q34,4 24,-24 Z"/></g></svg>');
function tebTextos(){
  document.title='Nóstos · Tebas, año 30 de Ramsés II';
  $('hudTitle').textContent='Tebas · año 30 de Ramsés II';
  $('stH1').innerHTML='Tebas<span>AÑO 30 DE RAMSÉS II</span>';
  $('stIntro').innerHTML='<p>Ramsés, el segundo de su nombre, lleva treinta años en el trono y prepara su jubileo, la fiesta que renueva las fuerzas del rey. Hace nueve años firmó la paz con el rey de Hatti, su enemigo en Qadesh, y por los caminos y el mar vuelven a llegar mercaderes, artesanos y gente que busca una vida nueva.</p>'+
   '<p>La corte está lejos, en Pi-Ramsés, en el delta. Pero esta es la ciudad de Amón, el rey de los dioses: en la orilla del este, donde nace el sol, están Karnak, Luxor y las casas de los vivos; en la del oeste, donde se pone, los templos de los reyes antiguos y, escondidas en la montaña, sus tumbas. Los egipcios la llaman Uaset, o solo «la Ciudad».</p>'+
   '<p>Has remontado el Nilo durante semanas con el viento del norte en la vela. No hablas bien la lengua, no conoces a nadie y nadie te conoce. Un barquero señala el muelle: «Baja. Aquí empieza Tebas».</p>';
  const im=$('stImg');if(im)im.hidden=true;
  // los botones, a la vista también en pantallas bajas: de la introducción queda la llegada; el resto, plegado
  {const I=$('stIntro'),P=[...I.querySelectorAll('p')],D=document.createElement('details');D.innerHTML='<summary style="cursor:pointer;color:#e8c98a">La ciudad y su rey</summary>';D.append(P[0],P[1]);I.appendChild(D);}
  // la cenefa de los marcos: bloques de color, como los que separan las escenas en los muros de los templos (la greca es griega)
  document.documentElement.style.setProperty('--meander','url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="48" height="12"><path fill="#17100c" d="M0 0h48v12H0z"/><path fill="#c8502f" d="M1 2h7v8H1z"/><path fill="#e8dcc0" d="M9 2h2v8H9zM21 2h2v8h-2zM33 2h2v8h-2zM45 2h2v8h-2z"/><path fill="#3d77b0" d="M13 2h7v8h-7z"/><path fill="#d8a838" d="M25 2h7v8h-7z"/><path fill="#4a8a5c" d="M37 2h7v8h-7z"/></svg>')+'")');
  // los jeroglíficos, en todas las letras: sin esto el círculo del retrato y los rótulos salían vacíos en un equipo sin ellos
  for(const k of['--f-display','--f-body']){const r=document.documentElement;r.style.setProperty(k,getComputedStyle(r).getPropertyValue(k).trim().replace(/,\s*serif$/,'')+',"Noto Sans Egyptian Hieroglyphs",serif');}
  {const q=$('libQ');if(q)q.placeholder='Buscar: Amón, trigo, Karnak…';}}
// la presentación (147, que aquí no va) en versión propia: fondo dibujado, título y botones
function tebPortada(){if(MODE!=='tebas'||$('tebPort'))return;const st=document.createElement('style');st.textContent='#start.teb{align-items:flex-start;overflow:auto;background:#120d12 url("'+TEB_FONDO+'") center/cover fixed}#start.teb .inner{background:rgba(20,14,16,.72);padding:26px 30px;border-radius:14px}#zone .zg{font-family:var(--f-display),"Noto Sans Egyptian Hieroglyphs"}#tebPort{display:inline-block;margin:0 0 10px;padding:6px 12px;border:1px solid #c9a24a;border-radius:8px;color:#e8c98a}';
  document.head.appendChild(st);$('start').classList.add('teb');
  if(TEBAS.obra){const d=document.createElement('p');d.id='tebPort';d.textContent='En construcción: se puede jugar entero, y las traducciones al catalán y al inglés están a medias.';$('stIntro').before(d);}
  const n=$('goNet');if(n)n.hidden=true;}
function tebArranca(){
  if(!tebPuede()){location.replace(location.pathname+langQuery()+(location.hash==='#debug'?'#debug':''));return;}
  $('modes').hidden=true;$('start').hidden=false;tebTextos();tebPortada();
  const lm=$('loadmsg');if(lm)lm.textContent='Cargando modelos y relieve…';
  const frames=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,60))));
  Promise.all(['glb','glb2','glbed','demdata_tebas'].map(datoGet).concat(typeof mtLoad==='function'?[mtLoad()]:[])).then(frames).then(tebMundo);}
function tebMundo(){ldShipShow();ldShipSet(0.02);setTimeout(()=>loadModels(()=>{ldShipSet(0.05);
  ldRun(bwSteps().concat([
    ['sello',()=>{scene.traverse(o=>{if(o.isInstancedMesh&&!o.userData.chunk)o.frustumCulled=false;});SEALED=sealFootprints();}],
    ['buildAvatar',()=>{buildAvatar();}],['buildHandTorch',()=>{buildHandTorch();}],['buildBirds',()=>{buildBirds();}],['waterSetup',()=>{waterSetup();}],['swSetup',()=>{swSetup();}],['sw2Setup',()=>{sw2Setup();}],['bpSetup',()=>{bpSetup();}]]),
   err=>{console.error(err);ldShipFail();$('loadmsg').textContent='Algo falló al construir la ciudad: '+err.message;},()=>{
    setTimeout(()=>{try{rfSetup();}catch(e){console.warn('rfSetup',e);}},1500);
    signObjs.forEach(s=>{if(state.places.includes(s.data.id))s.mk.visible=false;});
    {const p={x:player.x,z:player.z};resolve(p,0.35);player.x=p.x;player.z=p.z;}
    player.feet=floorAt(player.x,player.z);player.camY=player.feet+player.eye;updateSky();PROF.marks.push(['listo',performance.now()]);
    $('go').disabled=false;$('goStory').disabled=false;$('loadmsg').textContent='La ciudad está lista.';
    segEntra();ldShipSet(1);ldShipDone();requestAnimationFrame(frame);});}),30);}
if(location.hash==='#debug')window.__d={PROF,TB,TEB_I,scene,camera,renderer,clock,player,keys,terrainH,floorAt,updateSky,NERR,CARVE,state:()=>state,ui:()=>ui,ev:s=>eval(s)};
initGloss();resize();
tebArranca();
})();//FIN
