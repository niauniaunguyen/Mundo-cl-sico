// ============================================================ GAME FEEL 7 (5/12): diez mejoras más
// G1 Empujones (129) en un solo sistema: a veces, a quien empujas se le cae algo (un higo, un rollo, una cebolla…). Recógelo con E y devuélvelo:
//    te lo agradece (Eusébeia/Pietas +1 la primera vez al día). Se quitó el «¡Eh!» duplicado de 337.
// G2 Aguante que se siente (174): al quedarte sin aliento, jadeo, bordes oscuros y paso pesado; al recuperarlo, un suspiro.
// G3 Coger cosas con peso: lo que entra en la barra de objetos vuela hasta ella con su sonido; en tercera persona, la figura alarga la mano al usar E.
// G4 Imán del punto de mira: lo que tenías enfocado no se pierde por un temblor del ratón o del dedo (se mantiene 0,35 s y un poco más lejos).
// G5 Caídas: desde alto y corriendo, una voltereta (la cámara gira hacia delante) y sigues; parado, te quedas un instante agachado.
// G6 Deslizarse por laderas muy empinadas de tierra o arena: resbalas con control, con ruido de grava y polvo.
// G7 Lluvia que moja: te vas empapando (la ropa se oscurece en tercera persona, los pasos chapotean); bajo techo y al sol, te secas.
// G8 Carrera contra tu sombra: si vas corriendo de un lugar con nombre a otro (menos de 2 minutos), se guarda tu recorrido; la próxima vez
//    que salgas de ese lugar hacia el mismo sitio, una figura de luz hace tu mejor tiempo. Al llegar: cuánto le has sacado.
// G9 Acariciar: desde los gestos (tecla ,), al perro que te sigue (se tumba panza arriba) y a tu caballo (resopla y te empuja con el morro).
// G10 Paneles con peso: al abrirse rebotan un poco y suenan a cerámica en Atenas y a piedra en Roma.
// Respeta el movimiento reducido (K): sin giros de cámara.
const GF7={bumps:null,drop:null,pant:null,wet:0,wetT:0,avMats:null,slide:0,slideT:0,crouch:0,roll:0,focusKeep:null,ghost:null,run:null,rec:null,panels:new WeakMap()};
// ---------- G1 lo que se cae al empujar
const GF7_DROP={a:[['un higo seco','🟤'],['un rollo de papiro','📜'],['una cebolla','🧅'],['una tablilla de cera','🟫'],['un óbolo','🪙'],['una corona de hojas','🌿']],
  r:[['un higo','🟤'],['una tablilla','🟫'],['una cebolla','🧅'],['un rollo','📜'],['un as de bronce','🪙'],['una lucerna de barro','🪔']]};
function gf7Drop(){if(GF7.drop)return;const P=player;let best=null,bd=3.2;for(const w of walkers){const g=w.g;if(!g||!g.visible||w.home)continue;const d=Math.hypot(g.position.x-P.x,g.position.z-P.z);if(d<bd){bd=d;best=w;}}if(!best)return;
  const L=GF7_DROP[MODE==='roma'?'r':'a'],it=L[Math.floor(Math.random()*L.length)],g=best.g,x=g.position.x+(Math.random()-0.5)*1.2,z=g.position.z+(Math.random()-0.5)*1.2;
  const sp=labelSprite(it[1],'',false);sp.scale.multiplyScalar(0.55);sp.position.set(x,floorAt(x,z)+0.35,z);scene.add(sp);
  GF7.drop={w:best,it,x,z,sp,t:0};try{pfx(x,floorAt(x,z)+0.1,z,{col:'#c8b898',life:0.6,s:0.2,grow:2,a:0.5});}catch(e){}}
function gf7PickDrop(){const D=GF7.drop;if(!D)return false;if(Math.hypot(D.x-player.x,D.z-player.z)>1.8)return false;scene.remove(D.sp);GF7.drop=null;const g=D.w.g;
  if(Math.hypot(g.position.x-player.x,g.position.z-player.z)>25){toast('Recoges '+D.it[0]+', pero su dueño ya se ha perdido entre la gente.');return true;}
  try{g.rotation.y=Math.atan2(player.x-g.position.x,player.z-g.position.z);armUp(g,null,-2.2);setTimeout(()=>armUp(g,null,0),1200);if(D.w.wait!==undefined)D.w.wait=Math.max(D.w.wait,2);}catch(e){}
  const z=gf6z(),d=state.day||1,first=z.thx!==d;z.thx=d;if(first)qAdd('eu',1,'Devolver lo que se le cayó a alguien');save();
  toast('<i>«'+(MODE==='roma'?'¡Gracias! Que los dioses te lo paguen.':'¡Gracias, forastero! Que los dioses te lo paguen.')+'»</i> Le devuelves '+D.it[0]+'.');try{sfxChime();}catch(e){}gf6Buzz(12,0.2);return true;}
tecla('recoger',40,'keydown',e=>{if(e.code==='KeyE'&&ui==='play'&&GF7.drop&&!e.repeat){if(gf7PickDrop()){e.preventDefault();e.stopPropagation();}}},true);
// ---------- G4 imán del punto de mira
{const f=findFocus;findFocus=function(){const b=f.apply(this,arguments),now=performance.now(),K=GF7.focusKeep;
  if(b){GF7.focusKeep={o:b,t:now};return b;}
  if(K&&now-K.t<350&&K.o){const o=K.o,x=o.x!==undefined?o.x:(o.g&&o.g.position.x),z=o.z!==undefined?o.z:(o.g&&o.g.position.z);if(isFinite(x)&&Math.hypot(x-player.x,z-player.z)<4.6&&!o.hidden)return o;}
  GF7.focusKeep=null;return b;};}
// ---------- G3 lo que entra en la barra vuela hasta ella
{const f=hbAddCnt;hbAddCnt=function(k,n){const r=f.apply(this,arguments);try{if(n>0&&ui!=='start')gf7Fly(k);}catch(e){}return r;};}
function gf7Fly(k){const it=typeof HB_ITEMS!=='undefined'&&HB_ITEMS.find(i=>i.k===k),ic=(it&&(it.ic||it.g))||'✦',bar=$('hbar');const e=document.createElement('div');e.textContent=ic;
  e.style.cssText='position:fixed;left:50%;top:55%;z-index:70;font-size:30px;pointer-events:none;transition:transform .7s cubic-bezier(.5,-0.3,.6,1),opacity .7s;filter:drop-shadow(0 2px 4px #000)';document.body.appendChild(e);
  const r=bar&&bar.getBoundingClientRect(),tx=r?r.left+r.width/2-innerWidth/2:0,ty=r?r.top+r.height/2-innerHeight*0.55:innerHeight*0.4;
  requestAnimationFrame(()=>{e.style.transform='translate('+tx+'px,'+ty+'px) scale(.45)';e.style.opacity='0.2';});setTimeout(()=>{e.remove();if(bar){bar.animate([{transform:'scale(1)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],{duration:220});}try{sfxTok();}catch(x){}},700);}
{const f=interact;interact=function(){try{const w=AVATAR.walk;if(w&&AVATAR.view3&&focus){armUp(w,null,-1.25);setTimeout(()=>{try{armUp(w,null,0);}catch(e){}},450);}}catch(e){}return f.apply(this,arguments);};}
// ---------- G5 caídas: voltereta o agachado
{const f=gfLand;gfLand=function(v){const r=f.apply(this,arguments);try{if(v>10&&!MOUNT.riding&&!FLY.on){const sp=Math.hypot(GF.vx,GF.vz);if(sp>6&&!GF.reduced){GF7.roll=0.55;gf6Dust(6,gf6SurfCol(),0.8);try{sfxRustle();}catch(e){}}else{GF7.crouch=0.45;GF.vx*=0.2;GF.vz*=0.2;}}}catch(e){}return r;};}
{const f=placeCamera;placeCamera=function(){const r=f.apply(this,arguments);try{if(GF7.roll>0&&!AVATAR.view3){const k=1-GF7.roll/0.55;camera.rotateX(-k*Math.PI*2);}
  if(GF7.crouch>0){camera.position.y-=Math.sin(Math.min(1,GF7.crouch/0.45)*Math.PI)*0.45;}}catch(e){}return r;};}
// ---------- G2, G6, G7, G8, G1 (tick)
gfHook('338-feel7',function(dt){if(!state||!dt)return;const P=player,now=performance.now();if(GF7.roll>0)GF7.roll=Math.max(0,GF7.roll-dt);if(GF7.crouch>0)GF7.crouch=Math.max(0,GF7.crouch-dt);
  // G1: 129 cuenta los empujones en state.bumps
  const b=state.bumps||0;if(GF7.bumps===null)GF7.bumps=b;else if(b>GF7.bumps){GF7.bumps=b;if(Math.random()<0.45)gf7Drop();}
  if(GF7.drop){GF7.drop.t+=dt;GF7.drop.sp.position.y=floorAt(GF7.drop.x,GF7.drop.z)+0.35+Math.sin(now/300)*0.04;if(GF7.drop.t>90){scene.remove(GF7.drop.sp);GF7.drop=null;}}
  // G2 aguante
  try{const ex=typeof AGL!=='undefined'&&AGL.ex;if(ex&&!GF7.pant){GF7.pant={t:0};}if(GF7.pant){const T=GF7.pant;T.t+=dt;if(aOK()&&(T.n=(T.n||0)-dt)<=0){T.n=0.62;gfNoise(AUD.ctx.currentTime,'bandpass',1100,0.9,0.05,0.12,0.3);}
      gf7Vig(ex?0.55:Math.max(0,0.55-(T.t2=(T.t2||0)+dt)));if(!ex){if(!T.sigh){T.sigh=1;if(aOK())gfNoise(AUD.ctx.currentTime,'bandpass',700,0.7,0.06,0.25,0.7);}if(T.t2>0.6){GF7.pant=null;gf7Vig(0);}}}}catch(e){}
  // G6 deslizarse
  const foot=gf6Foot();if(foot&&P.grounded){const e=0.6,gx=(terrainH(P.x+e,P.z)-terrainH(P.x-e,P.z))/(2*e),gz=(terrainH(P.x,P.z+e)-terrainH(P.x,P.z-e))/(2*e),sl=Math.hypot(gx,gz),onT=floorAt(P.x,P.z)<=terrainH(P.x,P.z)+0.05,s=gfSurface();
    const want=onT&&sl>0.75&&(s==='earth'||s==='sand')&&(GF.vx*gx+GF.vz*gz)<0;GF7.slide+=((want?1:0)-GF7.slide)*Math.min(1,dt*4);
    if(GF7.slide>0.1){const k=GF7.slide*dt*6/(sl||1);GF.vx-=gx*k;GF.vz-=gz*k;if((GF7.slideT-=dt)<=0){GF7.slideT=0.09;gf6Dust(1,gf6SurfCol(),0.5,0.2);if(aOK())gfNoise(AUD.ctx.currentTime,'bandpass',2200+Math.random()*900,1.5,0.03*GF7.slide,0.004,0.06);}}}else GF7.slide=0;
  // G7 lluvia que moja
  const rain=(typeof WXS!=='undefined'&&WXS.rain)||0,roof=!!(typeof INT2!=='undefined'&&INT2.in);
  GF7.wet=Math.max(0,Math.min(1,GF7.wet+(rain>0.15&&!roof?dt*rain/40:-dt/(clock.h>8&&clock.h<18&&!(rain>0)?70:160))));if((GF7.wetT-=dt)<=0){GF7.wetT=0.5;gf7WetLook();}
  // G8 carrera contra tu sombra
  gf7Race(dt,now);});
function gf7Vig(k){let v=$('gf7Vig');if(!v){v=document.createElement('div');v.id='gf7Vig';v.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:2;background:radial-gradient(ellipse at 50% 50%,transparent 50%,rgba(40,8,4,.75) 100%);opacity:0;transition:opacity .4s';document.body.appendChild(v);}v.style.opacity=String(Math.max(0,k));}
{const f=v2Spd;v2Spd=function(){let k=f.apply(this,arguments);try{if(GF7.pant&&typeof AGL!=='undefined'&&AGL.ex)k*=0.88;if(GF7.crouch>0)k*=0.3;}catch(e){}return k;};}
{const f=sfxStep;sfxStep=function(stone){const r=f.apply(this,arguments);try{if(GF7.wet>0.3&&((typeof WXS!=='undefined'&&WXS.rain>0.15)||GF7.wet>0.7)&&aOK())gfNoise(AUD.ctx.currentTime,'lowpass',1300,1,0.04*GF7.wet,0.006,0.12);}catch(e){}return r;};}
function gf7WetLook(){const w=AVATAR.walk;if(!w)return;if(!GF7.avMats){GF7.avMats=[];w.traverse(m=>{if(m.isMesh&&m.material&&m.material.color&&!Array.isArray(m.material)){m.material=m.material.clone();GF7.avMats.push({m:m.material,c:m.material.color.clone()});}});}
  const k=1-0.38*GF7.wet;for(const o of GF7.avMats)o.m.color.copy(o.c).multiplyScalar(k);}
// G8
function gf7Place(r){const P=player;let best=null,bd=r;for(const p of PLACES){if(!isFinite(p.x)||!p.name)continue;const d=Math.hypot(p.x-P.x,p.z-P.z);if(d<bd){bd=d;best=p;}}return best;}
function gf7Race(dt,now){const P=player,run=gf6Foot()&&keys.run&&Math.hypot(GF.vx,GF.vz)>7,R=GF7.run;
  if(!R){if(!run)return;const p=gf7Place(14);if(!p)return;GF7.run={from:p,t:0,pts:[],acc:0};gf7GhostStart(p);return;}
  R.t+=dt;R.acc+=dt;if(R.acc>0.2){R.acc=0;R.pts.push([P.x,P.z,P.feet]);}
  if(R.t>120){GF7.run=null;gf7GhostEnd();return;}
  if(!run&&Math.hypot(GF.vx,GF.vz)<1&&!gf7Place(10)){if((R.idle=(R.idle||0)+dt)>4){GF7.run=null;gf7GhostEnd();}return;}R.idle=0;
  const p=gf7Place(10);if(p&&p!==R.from&&R.t>8){const z=gf6z();z.rc=z.rc||{};const key=R.from.name+'→'+p.name,old=z.rc[key];GF7.run=null;const G=GF7.ghost;gf7GhostEnd();
    let msg='';if(!old){msg='Primera carrera de '+R.from.name+' a '+p.name+': '+R.t.toFixed(1)+' s. La próxima vez correrá contigo tu sombra.';}
    else{const df=old.t-R.t;msg=df>0?'¡Le sacas '+df.toFixed(1)+' s a tu sombra! Nuevo récord: '+R.t.toFixed(1)+' s.':'Tu sombra llega '+(-df).toFixed(1)+' s antes ('+old.t.toFixed(1)+' s).';if(df>0){try{sfxLyre(392,[0,4,7,12],0.06,0.14);}catch(e){}gf6DayAdd('carrera');}}
    if(!old||R.t<old.t){z.rc[key]={t:R.t,p:R.pts.filter((q,i)=>i%2===0).map(q=>[Math.round(q[0]*10)/10,Math.round(q[1]*10)/10]),to:[p.x,p.z]};const ks=Object.keys(z.rc);if(ks.length>24)delete z.rc[ks[0]];save();}
    toast('<span class="label">'+key+'</span><br>'+msg);}}
function gf7GhostStart(p){const z=gf6z(),rc=z.rc||{};const P=player,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);let best=null,bs=0.55;
  for(const k in rc){if(!k.startsWith(p.name+'→'))continue;const r=rc[k],dx=r.to[0]-P.x,dz=r.to[1]-P.z,dl=Math.hypot(dx,dz)||1,s=(dx*fx+dz*fz)/dl;if(s>bs){bs=s;best=r;}}if(!best||!best.p||best.p.length<3)return;
  const m=new THREE.SpriteMaterial({map:dustTex(),color:'#bfe0ff',transparent:true,opacity:0.75,depthWrite:false,blending:THREE.AdditiveBlending});const s=new THREE.Sprite(m);s.scale.set(0.9,1.9,1);scene.add(s);
  GF7.ghost={s,r:best,t:0};gfHook('338-ghost',gf7GhostTick);}
function gf7GhostTick(dt){const G=GF7.ghost;if(!G)return;G.t+=dt;const p=G.r.p,dtp=0.4,i=Math.min(p.length-1,Math.floor(G.t/dtp)),j=Math.min(p.length-1,i+1),k=Math.min(1,(G.t-i*dtp)/dtp),x=p[i][0]+(p[j][0]-p[i][0])*k,z=p[i][1]+(p[j][1]-p[i][1])*k;
  G.s.position.set(x,floorAt(x,z)+0.95,z);G.s.material.opacity=0.5+0.25*Math.sin(G.t*8);if(Math.random()<dt*10)try{pfx(x,floorAt(x,z)+0.4,z,{col:'#bfe0ff',life:0.6,s:0.15,grow:1,a:0.5,add:true});}catch(e){}if(G.t>p.length*dtp+3)gf7GhostEnd();}
function gf7GhostEnd(){const G=GF7.ghost;if(!G)return;scene.remove(G.s);G.s.material.dispose();GF7.ghost=null;}
// ---------- G9 acariciar (desde el menú de gestos de 337)
function gf7PetTargets(){const P=player,L=[];try{for(const F of FAUNA){if(!F.stray||!F.friend||!F.A||!F.A.g)continue;if(Math.hypot(F.A.g.position.x-P.x,F.A.g.position.z-P.z)<4)L.push(['dog',F]);}}catch(e){}
  try{if(MOUNT.g&&MOUNT.g.visible&&!MOUNT.riding&&Math.hypot(MOUNT.g.position.x-P.x,MOUNT.g.position.z-P.z)<4.5)L.push(['horse',MOUNT]);}catch(e){}return L;}
function gf7Pet(){const T=gf7PetTargets()[0];if(!T){toast('No hay ningún animal tuyo cerca para acariciar.');return;}
  if(T[0]==='dog'){const F=T[1],A=F.A;F.ct=Math.max(F.ct||0,120);try{if(A.body){A.body.rotation.z=1.5;setTimeout(()=>{try{A.body.rotation.z=0;}catch(e){}},2600);}sfxWhine();}catch(e){}
    for(let i=0;i<5;i++)setTimeout(()=>{try{pfx(A.g.position.x,A.g.position.y+0.7,A.g.position.z,{col:'#ff9aa8',life:1.1,s:0.18,grow:0.6,a:0.9,vy:0.8});}catch(e){}},i*220);toast('Le rascas la barriga. Se tumba panza arriba y mueve la cola como loco.');}
  else{const M=T[1];try{sfxSnort();const g=M.g,y0=g.rotation.y;g.rotation.y=Math.atan2(player.x-g.position.x,player.z-g.position.z);}catch(e){}toast('Le acaricias el cuello. Resopla y te empuja con el morro, pidiendo más.');}
  gf6Buzz([10,30,10],0.2);try{const z=gf6z(),d=state.day||1;if(z.pet!==d){z.pet=d;gf6DayAdd('caricia');save();}}catch(e){}}
{const f=gf6Menu;gf6Menu=function(){const r=f.apply(this,arguments);try{const m=$('gf6Menu');if(m&&gf7PetTargets().length){const b=document.createElement('button');b.type='button';const n=m.querySelectorAll('button').length+1;
  b.innerHTML='<span class="n">'+n+'</span>🐾 Acariciar';b.onclick=e=>{e.stopPropagation();m.remove();GF6.menu=null;gf7Pet();};m.insertBefore(b,m.querySelector('small'));}}catch(e){}return r;};}
tecla('gestos-5',70,'keydown',e=>{if(e.code==='Digit5'&&$('gf6Menu')){const B=$('gf6Menu').querySelectorAll('button')[4];if(B){e.preventDefault();e.stopPropagation();B.click();}}},true);
// ---------- G10 paneles con peso
(function(){const st=document.createElement('style');st.textContent='.gf7Pop{animation:gf7Pop .26s cubic-bezier(.3,1.5,.6,1)}@keyframes gf7Pop{from{transform:scale(.94);opacity:.4}to{transform:scale(1);opacity:1}}';document.head.appendChild(st);
  const seen=new WeakSet();
  const pop=el=>{if(GF.reduced)return;el.classList.remove('gf7Pop');void el.offsetWidth;el.classList.add('gf7Pop');gf7PanelSfx();};
  const mo=new MutationObserver(R=>{for(const r of R){const el=r.target;if(r.type==='attributes'&&r.attributeName==='hidden'&&!el.hidden&&el.classList&&el.classList.contains('panel'))pop(el);}});
  const scan=()=>{document.querySelectorAll('.panel').forEach(p=>{if(seen.has(p))return;seen.add(p);mo.observe(p,{attributes:true,attributeFilter:['hidden']});});};scan();setInterval(scan,4000);})();
let GF7_PT=0;function gf7PanelSfx(){const now=performance.now();if(now-GF7_PT<250||!aOK())return;GF7_PT=now;const t=AUD.ctx.currentTime;if(MODE==='roma'){gfNoise(t,'bandpass',420,3,0.07,0.002,0.07);gfNoise(t+0.04,'lowpass',200,0.8,0.05,0.003,0.1);}
  else{const c=AUD.ctx,o=c.createOscillator();o.type='triangle';o.frequency.setValueAtTime(1650,t);o.frequency.exponentialRampToValueAtTime(1200,t+0.07);o.connect(envGain(t,0.03,0.002,0.1));o.start(t);o.stop(t+0.14);gfNoise(t,'bandpass',2600,4,0.03,0.001,0.04);}}
function gf7Report(){const z=state?gf6z():{};return 'Game feel 7: empujones '+(state&&state.bumps||0)+' · caído '+(GF7.drop?GF7.drop.it[0]:'-')+' · mojado '+GF7.wet.toFixed(2)+' · deslizar '+GF7.slide.toFixed(2)+' · carreras '+Object.keys(z.rc||{}).length+' · sombra '+(GF7.ghost?'sí':'no');}
