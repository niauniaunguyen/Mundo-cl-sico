// ============================================================ UMBRALES (5/12): la puerta que se abre y la ciudad que se apaga mientras estás dentro
// Al cruzar una puerta con aura (204) ya había un fundido de 1,1 s. Ahora, a pantalla negra, se ve la puerta de ese sitio abrirse
// (como en los survival horror antiguos): hojas de madera griegas con clavos de bronce, valvae romanas con paneles y aldaba,
// la puerta sencilla de una ínsula, bronce con grecas en los santuarios, la boca oscura de una gruta o el velo de luz de una leyenda.
// Al salir, la misma puerta vista desde dentro, con la luz de la calle (día o noche) al otro lado.
// Mientras la puerta se abre, el juego hace dos cosas que no se ven:
//  1) APAGA LA CIUDAD: los objetos de fuera (unos 8.500 grupos, casi 28.000 piezas) se sacan de la escena, así que el motor no los
//     recorre ni los comprueba en cada imagen. Medido en el navegador de pruebas: dentro de una casa, 160 ms por imagen con la ciudad
//     colgada y 47 ms sin ella (×3,4). La ciudad no se dibujaba ya (el interior está a 14 km, fuera del alcance de la cámara): lo que se
//     ahorra es el recorrido.
//  2) LIBERA LA TARJETA GRÁFICA: las formas y texturas que solo usa lo de fuera se borran de la memoria de vídeo; el navegador conserva
//     los datos y las vuelve a subir al salir, mientras se abre la puerta. No se libera la memoria de JavaScript: reconstruir la ciudad
//     desde cero tardaría bastante más que una puerta (se genera al arrancar), así que se guarda «dormida».
// Al salir se vuelve a colgar todo antes de que se vea. Si algo te saca del interior sin pasar por la puerta (un viaje, un sueño),
// una comprobación cada medio segundo la despierta igual. Clic, E, Espacio o Esc acortan la animación.
// Ajustes: con «movimiento reducido» (K) la puerta no se mueve (fundido corto). localStorage nostos-umbral=off: el fundido de antes.
const UM={hib:null,o:null,dir:'in',el:null,tex:{},busy:false,skip:null,stats:null};
function umOn(){try{return localStorage.getItem('nostos-umbral')!=='off';}catch(e){return true;}}
function umKind(o){if(!o)return MODE==='roma'?'romana':'griega';const r=String(o.room||''),id=String(o.id||'');
  if(o._agon||/^ley/.test(id)||(typeof LEY_ROOMS!=='undefined'&&LEY_ROOMS.includes(r)))return 'leyenda';
  if(o.cave||/cueva|lupercal|gruta/i.test(r))return 'cueva';if(o.locked||/semnai|mundus|santuario|templo/i.test(r))return 'santuario';
  if(/insula/i.test(r))return 'insula';if(/taller|taberna/i.test(r))return MODE==='roma'?'insula':'griega';return MODE==='roma'?'romana':'griega';}
// ---- texturas de las hojas (lienzo, una vez por tipo)
function umTex(k){if(UM.tex[k])return UM.tex[k];const c=document.createElement('canvas');c.width=256;c.height=512;const x=c.getContext('2d');
  const wood=(base,dark)=>{x.fillStyle=base;x.fillRect(0,0,256,512);for(let i=0;i<70;i++){x.strokeStyle='rgba(0,0,0,'+(0.05+Math.random()*0.1)+')';x.lineWidth=1+Math.random()*2;x.beginPath();const X=Math.random()*256;x.moveTo(X,0);x.bezierCurveTo(X+Math.random()*12-6,170,X+Math.random()*12-6,340,X+Math.random()*10-5,512);x.stroke();}
    for(let i=1;i<4;i++){x.fillStyle=dark;x.fillRect(i*64-2,0,4,512);}};
  const studs=(col,rows,cols)=>{for(let r=0;r<rows;r++)for(let q=0;q<cols;q++){const X=30+q*(196/(cols-1)),Y=40+r*(432/(rows-1));const g=x.createRadialGradient(X-2,Y-2,1,X,Y,7);g.addColorStop(0,'#f4dc9a');g.addColorStop(1,col);x.fillStyle=g;x.beginPath();x.arc(X,Y,6,0,7);x.fill();}};
  if(k==='griega'){wood('#6b4426','rgba(30,15,5,.45)');x.fillStyle='rgba(40,22,8,.55)';x.fillRect(0,150,256,14);x.fillRect(0,350,256,14);studs('#8a6a2a',6,4);}
  else if(k==='romana'){wood('#5a2e1c','rgba(20,8,4,.5)');x.strokeStyle='rgba(20,8,4,.7)';x.lineWidth=8;x.strokeRect(24,30,208,200);x.strokeRect(24,270,208,210);x.lineWidth=2;x.strokeStyle='rgba(255,220,160,.15)';x.strokeRect(34,40,188,180);x.strokeRect(34,280,188,190);
    x.strokeStyle='#b08a3a';x.lineWidth=7;x.beginPath();x.arc(40,250,22,0,7);x.stroke();x.fillStyle='#c9a24a';x.beginPath();x.arc(40,228,9,0,7);x.fill();}
  else if(k==='insula'){wood('#7a5a3a','rgba(30,20,10,.35)');x.fillStyle='#3a3a3a';x.fillRect(0,70,256,16);x.fillRect(0,420,256,16);for(const Y of [78,428])for(const X of [30,226]){x.fillStyle='#666';x.beginPath();x.arc(X,Y,5,0,7);x.fill();}}
  else if(k==='santuario'){const g=x.createLinearGradient(0,0,256,512);g.addColorStop(0,'#6a4a1c');g.addColorStop(0.5,'#a8803a');g.addColorStop(1,'#4a3212');x.fillStyle=g;x.fillRect(0,0,256,512);
    x.strokeStyle='#e8c878';x.lineWidth=5;for(const Y of [40,472]){x.beginPath();x.moveTo(10,Y);for(let X=10;X<246;X+=24){x.lineTo(X,Y-14);x.lineTo(X+12,Y-14);x.lineTo(X+12,Y);x.lineTo(X+24,Y);}x.stroke();}
    studs('#7a5a1a',5,3);x.fillStyle='rgba(255,230,160,.25)';x.beginPath();x.arc(128,256,40,0,7);x.fill();}
  const u=c.toDataURL('image/jpeg',0.8);UM.tex[k]=u;return u;}
// ---- la escena de la puerta (HTML y CSS 3D: no gasta otro contexto de WebGL)
(function(){const st=document.createElement('style');st.textContent=
 '#umbral{position:fixed;inset:0;z-index:60;background:#000;opacity:0;transition:opacity .28s;pointer-events:auto;display:flex;align-items:center;justify-content:center;perspective:900px;overflow:hidden}#umbral.show{opacity:1}#umbral.out{transition:opacity .55s;opacity:0}'+
 '#umbral .um-scn{position:relative;width:min(46vh,62vw);height:min(80vh,108vw);transform-style:preserve-3d;transform:translateZ(0)}#umbral.go .um-scn{transition:transform 1.05s cubic-bezier(.55,0,.75,.2);transform:translateZ(820px)}'+
 '#umbral .um-glow{position:absolute;inset:0;background:var(--um-light);opacity:.0;transition:opacity .9s;transform:translateZ(-320px) scale(1.36)}#umbral.open .um-glow{opacity:1}'+
 '#umbral .um-frame{position:absolute;inset:-7% -14% -2% -14%;border:solid var(--um-stone);border-width:6vh 4vw 0 4vw;box-shadow:inset 0 0 40px rgba(0,0,0,.8),0 0 0 2000px #000;pointer-events:none}'+
 '#umbral .um-leaf{position:absolute;top:0;height:100%;width:50%;background-size:cover;box-shadow:inset 0 0 30px rgba(0,0,0,.6);transition:transform 1.15s cubic-bezier(.4,.05,.3,1),filter 1.15s}'+
 '#umbral .um-l{left:0;transform-origin:left center}#umbral .um-r{right:0;transform-origin:right center;background-position:right center}'+
 '#umbral.open .um-l{transform:rotateY(78deg);filter:brightness(.55)}#umbral.open .um-r{transform:rotateY(-78deg);filter:brightness(.55)}#umbral.one .um-l{width:100%}#umbral.one .um-r{display:none}'+
 '#umbral.cave .um-leaf,#umbral.portal .um-leaf{display:none}#umbral.cave .um-frame{border:none;inset:-20%;background:radial-gradient(ellipse 34% 44% at 50% 58%,transparent 60%,#1c1610 64%,#2a2218 80%,#000 100%)}'+
 '#umbral.cave .um-glow{background:radial-gradient(ellipse at 50% 70%,rgba(255,150,60,.35),#000 60%)}#umbral.portal .um-frame{border:none}#umbral.portal .um-glow{background:radial-gradient(circle,#fff6d8 0,#c9a0ff 30%,#2a1050 60%,#000 75%);animation:umSpin 2.4s linear infinite}'+
 '@keyframes umSpin{to{transform:rotate(360deg) scale(1.1)}}#umbral .um-t{position:absolute;bottom:8vh;left:0;right:0;text-align:center;color:#e8dcc4;font:italic 1.1rem Georgia,serif;letter-spacing:.06em;text-shadow:0 2px 8px #000;opacity:0;transition:opacity .5s}#umbral.open .um-t,#umbral.show .um-t{opacity:.9}'+
 '#umbral .um-k{position:absolute;right:16px;bottom:12px;color:#8a7a62;font-size:.75rem}';document.head.appendChild(st);})();
function umLight(dir){const h=clock.h,day=h>6.5&&h<19;if(dir==='in')return 'radial-gradient(ellipse at 50% 60%,#e0a860 0,#6a3a18 45%,#120804 85%)';
  return day?'radial-gradient(ellipse at 50% 55%,#fffbea 0,#f4dcaa 35%,#a88a5a 75%,#3a2a18 100%)':'radial-gradient(ellipse at 50% 50%,#9ab0d8 0,#36466a 45%,#0a0e1a 100%)';}
function umShow(kind,dir,txt){let d=$('umbral');if(d)d.remove();d=document.createElement('div');d.id='umbral';d.setAttribute('role','presentation');
  const stone=kind==='romana'?'#b8a088':kind==='insula'?'#8a5a3a':kind==='santuario'?'#c8bca8':'#d8ccb4';
  d.style.setProperty('--um-stone',stone);d.style.setProperty('--um-light',umLight(dir));
  d.className=kind==='cueva'?'cave':kind==='leyenda'?'portal':kind==='insula'?'one':'';
  const tx=kind==='cueva'||kind==='leyenda'?'':umTex(kind);
  d.innerHTML='<div class="um-scn"><div class="um-glow"></div><div class="um-leaf um-l" style="background-image:url('+tx+')"></div><div class="um-leaf um-r" style="background-image:url('+tx+')"></div><div class="um-frame"></div></div><div class="um-t"></div><div class="um-k">clic para seguir</div>';
  d.querySelector('.um-t').textContent=txt||'';document.body.appendChild(d);UM.el=d;requestAnimationFrame(()=>d.classList.add('show'));return d;}
// ---- sonido: pasos, cerrojo y la puerta que gira (sintetizado)
function sfxUmbral(kind,dir){if(!aOK())return;const c=AUD.ctx,t=c.currentTime;try{
  for(let i=0;i<3;i++)gfNoise(t+i*0.28,'lowpass',kind==='cueva'?380:520,1,0.12,0.004,0.12);
  if(kind==='cueva'){gfNoise(t+0.9,'bandpass',300,0.7,0.05,0.4,1.6);return;}
  if(kind==='leyenda'){[523,659,784,1047].forEach((f,i)=>{const o=c.createOscillator();o.type='sine';o.frequency.value=f;o.connect(envGain(t+0.6+i*0.12,0.04,0.02,1.2));o.start(t+0.6+i*0.12);o.stop(t+2.2);});return;}
  gfNoise(t+0.75,'bandpass',kind==='santuario'?2400:1500,4,0.12,0.002,0.06);   // el cerrojo
  const o=c.createOscillator();o.type='sawtooth';const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=kind==='santuario'?260:420;f.Q.value=7;
  o.frequency.setValueAtTime(kind==='santuario'?70:110,t+0.95);o.frequency.linearRampToValueAtTime(kind==='santuario'?55:150,t+1.6);o.frequency.linearRampToValueAtTime(kind==='santuario'?62:95,t+2.0);
  o.connect(f);f.connect(envGain(t+0.95,kind==='santuario'?0.05:0.035,0.15,1.0));o.start(t+0.95);o.stop(t+2.2);
  if(kind==='santuario')gfNoise(t+2.0,'lowpass',160,0.8,0.25,0.005,0.5);}catch(e){}}
// ---- dormir y despertar la ciudad
function umKeepSet(R){const keep=new Set();const add=o=>{if(o)keep.add(o);};add(R&&R.g);add(typeof skyMesh!=='undefined'?skyMesh:null);add(typeof STARS!=='undefined'?STARS:null);add(camera);
  try{add(sun);add(sun.target);add(hemi);}catch(e){}try{for(const p of INT2.ppl)add(p);}catch(e){}try{if(AVATAR.walk)add(AVATAR.walk);if(AVATAR.rider)add(AVATAR.rider);}catch(e){}return keep;}
function umSleep(){if(UM.hib||!INT2.in)return;const t0=performance.now(),R=INT2.in.R,keep=umKeepSet(R),kept=[],out=[];
  for(const c of scene.children){if(keep.has(c)||c.isLight||c.isCamera||c.isSprite||c.isPoints||c.userData.umKeep){kept.push(c);continue;}
    const p=c.position;if(Math.abs(p.x-R.X)<160&&Math.abs(p.z-R.Z)<160&&Math.abs(p.y-R.Y)<400){kept.push(c);continue;}out.push(c);}
  for(const c of out)c.parent=null;scene.children.length=0;for(const c of kept)scene.children.push(c);
  // tarjeta gráfica: lo que solo usa lo de fuera
  const used=new Set(),usedT=new Set(),TK=['map','normalMap','roughnessMap','metalnessMap','aoMap','emissiveMap','alphaMap','bumpMap','lightMap','specularMap','envMap'];
  const mark=(o,G,T)=>o.traverse(m=>{if(m.geometry)G.add(m.geometry);const ms=Array.isArray(m.material)?m.material:m.material?[m.material]:[];for(const mt of ms)for(const k of TK){const tx=mt[k];if(tx&&tx.isTexture)T.add(tx);}});
  for(const c of kept)mark(c,used,usedT);const G=new Set(),T=new Set();for(const c of out)mark(c,G,T);let ng=0,nt=0;
  const okImg=im=>im&&((typeof HTMLImageElement!=='undefined'&&im instanceof HTMLImageElement)||(typeof HTMLCanvasElement!=='undefined'&&im instanceof HTMLCanvasElement)||(im.data&&im.width));
  for(const g of G)if(!used.has(g)&&g.isBufferGeometry){g.dispose();ng++;}
  for(const tx of T)if(!usedT.has(tx)&&!tx.isRenderTargetTexture&&!tx.isCompressedTexture&&!tx.isVideoTexture&&okImg(tx.image)){tx.dispose();tx.needsUpdate=true;nt++;}
  UM.hib={out,R,t:performance.now()};UM.stats={fuera:out.length,dentro:kept.length,formas:ng,texturas:nt,ms:Math.round(performance.now()-t0)};}
function umWake(){const H=UM.hib;if(!H)return;UM.hib=null;const t0=performance.now();let n=0;for(const c of H.out){if(c.parent||c.userData.retirado)continue;/* (v588) la multitud que se retiró mientras tanto */c.parent=scene;scene.children.push(c);n++;}
  try{if(typeof CULL!=='undefined'&&CULL)CULL.jump=true;}catch(e){}UM.stats=Object.assign(UM.stats||{},{vueltos:n,msWake:Math.round(performance.now()-t0)});}
slowTick(()=>{if(!UM.hib||UM.pausa)return;/* (545) de una cueva a su leyenda y vuelta, la ciudad sigue dormida */const R=UM.hib.R;if(!INT2.in||INT2.in.R!==R||Math.hypot(player.x-R.X,player.z-R.Z)>600)umWake();},500,'umbral-guarda');
// ---- el nuevo fundido de 204: misma firma, mismas tareas al final
{const old=int2Fade;int2Fade=function(txt,fn){if(!umOn())return old.apply(this,arguments);
  ui='voyage';try{if(MOUNT.riding)dismount();if(MOUNT.g){MOUNT.g.visible=false;MOUNT.st='away';}FLY.on=false;}catch(e){}
  const dir=UM.dir,kind=umKind(UM.o),red=!!GF.reduced,d=umShow(kind,dir,txt);sfxUmbral(red?'cueva':kind,dir);
  let done=false,opened=false;const finish=()=>{if(done)return;done=true;d.classList.add('out');setTimeout(()=>{d.remove();ui='play';INT2.busy=false;UM.skip=null;},560);};
  const doSwap=()=>{try{if(dir==='out'&&!UM.pausa)umWake();fn();player.feet=floorAt(player.x,player.z);player.camY=player.feet+player.eye;player.vy=0;player.pitch=0;curZone=null;hudKey='';if(dir==='in')umSleep();}catch(e){console.warn('umbral',e);}};
  UM.skip=()=>{if(!opened)return;finish();};d.addEventListener('click',()=>UM.skip&&UM.skip());
  setTimeout(()=>{doSwap();opened=true;if(red){setTimeout(finish,250);return;}d.classList.add('open');setTimeout(()=>{d.classList.add('go');setTimeout(finish,850);},1050);},320);};}
{const f=int2Enter;int2Enter=function(o){if(!(INT2.busy||INT2.in)){UM.o=o;UM.dir='in';}return f.apply(this,arguments);};}
{const f=int2Leave;int2Leave=function(){if(!INT2.busy&&INT2.in){UM.o=INT2.in.o;UM.dir='out';}return f.apply(this,arguments);};}
tecla('umbral',95,'keydown',e=>{if(UM.skip&&$('umbral')&&/^(KeyE|Space|Escape|Enter)$/.test(e.code)){e.preventDefault();e.stopPropagation();UM.skip();}},true);
function umReport(){return 'Umbrales: '+(UM.hib?'ciudad dormida':'ciudad despierta')+' · '+JSON.stringify(UM.stats||{});}
