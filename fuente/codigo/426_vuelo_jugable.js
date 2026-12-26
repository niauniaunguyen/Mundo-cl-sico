// ============================================================ EL VUELO DE ENTRADA, A VECES JUGABLE (15/12)
// (1) SIN TIRONES. Durante el vuelo de entrada (227) «ui» vale 'vuelo', y dos módulos lo tomaban por un rato tranquilo (menú, viaje)
//     para adelantar trabajo: 394 (más fusión por imagen: casillas de hasta 30 ms) y 420 (12 ms de sombreadores por imagen). Justo
//     mientras la cámara sobrevuela la ciudad. Ahora el vuelo no cuenta como calma. (Además, en 227: el ave avanza con un tiempo
//     suavizado y el alabeo ya no depende de los FPS.)
// (2) EL MINIJUEGO. Una vez de cada diez, cuando el ave iba a alejarse y la cámara a bajar hasta el personaje, la cámara se pone detrás
//     del ave y se maneja durante 40 s (teclas WASD o flechas; en pantalla táctil o con el ratón, arrastrando): hay que esquivar
//     criaturas aladas de los mitos y recoger lo que lleva el ave de cada ciudad. Si una criatura te roza, el ave se aturde un momento
//     y pierde una pluma; con tres, se va a descansar. Nadie sufre daño: solo se esquiva.
//     · Arpías: «las raptoras», hijas de Taumante y Electra (Hesíodo, Teogonía 265-269); en la Eneida ensucian la comida de Eneas y
//       los suyos en las islas Estrófades (Virgilio, Eneida III 209-258).
//     · Aves del Estínfalo: plaga del lago Estínfalo, en Arcadia; Heracles las espantó con unos crótalos de bronce que le dio Atenea
//       (Apolodoro, Biblioteca II 5, 6; Pausanias VIII 22, 4).
//     · Sirenas: en el arte griego, aves con cabeza de mujer que cantan para atraer a los marinos (Odisea XII 39-54 y 158-200).
//     · Atenas (mochuelo de Atenea): ramitas de olivo, el árbol que Atenea hizo brotar en la Acrópolis al disputar la ciudad a
//       Poseidón (Heródoto VIII 55; Apolodoro III 14, 1).
//     · Roma (águila de Júpiter): hojas de laurel, el árbol de las coronas del triunfo (Plinio el Viejo, Historia natural, libro XV).
// Con ?avejuego=1 sale siempre (también en #debug); con ?avejuego=0 nunca. Prefijo avj, objeto AVJ.
const AVJ={on:false,P:0.10,T:40,best:0,objs:[],el:null,mats:null,keys:{},drag:null,inp:{x:0,y:0},err:null};
try{AVJ.best=+localStorage.getItem('nostos-avejuego-'+MODE)||0;}catch(e){}
// ---------------------------------------------------------------- (1) el vuelo no es «calma»
function avjFlying(){return typeof VUELO!=='undefined'&&VUELO.on;}
if(typeof pclCalm==='function'){const f=pclCalm;pclCalm=function(){if(avjFlying())return false;return f.apply(this,arguments);};}
if(typeof pscCalm==='function'){const f=pscCalm;pscCalm=function(){if(avjFlying())return false;return f.apply(this,arguments);};}
// ---------------------------------------------------------------- (2) el minijuego
function avjMaybe(cp,cl){if(VUELO.gameTried)return false;VUELO.gameTried=true;const q=location.search+location.hash;
  if(/avejuego=0/.test(q))return false;const force=/avejuego=1/.test(q);if(!force&&(/debug/.test(location.hash)||Math.random()>=AVJ.P))return false;
  try{avjStart();return true;}catch(e){AVJ.err=String(e&&e.message||e).slice(0,140);console.warn('avj',e);try{avjEnd(true,true);}catch(e2){}return false;}}
function avjMat(){if(AVJ.mats)return AVJ.mats;const L=c=>new THREE.MeshLambertMaterial({color:c}),B=c=>new THREE.MeshBasicMaterial({color:c});
  AVJ.mats={dark:L(0x3a2c26),skin:L(0xc89a78),hair:L(0x1e1410),bronze:new THREE.MeshPhongMaterial({color:0xb07a3a,specular:0xffd9a0,shininess:60}),
    pale:L(0xe8dcc8),wing:new THREE.MeshLambertMaterial({color:0x5a4636,side:THREE.DoubleSide}),bwing:new THREE.MeshPhongMaterial({color:0x9a6a30,specular:0xffe0b0,shininess:70,side:THREE.DoubleSide}),
    swing:new THREE.MeshLambertMaterial({color:0xd8c8b0,side:THREE.DoubleSide}),leaf:L(0x4f6b2e),leafG:B(0x8fbf4a),olive:L(0x3a3a20),wood:L(0x6a4a2a),glow:new THREE.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:0.35,depthWrite:false})};return AVJ.mats;}
// alas de dos piezas que baten
function avjWings(g,mat,span,y){const W=[];for(const s of[-1,1]){const sh=new THREE.Group();sh.position.set(s*0.18,y,0);const m=new THREE.Mesh(new THREE.PlaneGeometry(span,span*0.45),mat);m.rotation.x=-Math.PI/2;m.position.x=s*span/2;sh.add(m);g.add(sh);W.push({sh,s});}return W;}
function avjCreature(kind){const M=avjMat(),g=new THREE.Group();let W;
  if(kind==='arpia'){const b=new THREE.Mesh(new THREE.SphereGeometry(0.32,10,8),M.dark);b.scale.set(0.8,0.8,1.5);g.add(b);
    const h=new THREE.Mesh(new THREE.SphereGeometry(0.17,10,8),M.skin);h.position.set(0,0.28,0.42);g.add(h);const hr=new THREE.Mesh(new THREE.SphereGeometry(0.19,10,8,0,6.3,0,1.7),M.hair);hr.position.copy(h.position);hr.position.y+=0.03;hr.position.z-=0.03;g.add(hr);
    const t=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.5,6),M.dark);t.rotation.x=-Math.PI/2;t.position.z=-0.6;g.add(t);
    for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.25,5),M.hair);c.position.set(s*0.12,-0.3,0.1);c.rotation.x=Math.PI;g.add(c);}
    W=avjWings(g,M.wing,1.4,0.1);}
  else if(kind==='estinfalo'){const b=new THREE.Mesh(new THREE.SphereGeometry(0.22,10,8),M.bronze);b.scale.set(0.8,0.75,1.6);g.add(b);
    const h=new THREE.Mesh(new THREE.SphereGeometry(0.12,8,6),M.bronze);h.position.set(0,0.12,0.36);g.add(h);const k=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.3,5),M.bronze);k.rotation.x=Math.PI/2;k.position.set(0,0.1,0.58);g.add(k);
    W=avjWings(g,M.bwing,0.95,0.05);}
  else{/* sirena */const b=new THREE.Mesh(new THREE.SphereGeometry(0.3,10,8),M.pale);b.scale.set(0.85,0.9,1.3);g.add(b);
    const h=new THREE.Mesh(new THREE.SphereGeometry(0.16,10,8),M.skin);h.position.set(0,0.36,0.3);g.add(h);const hr=new THREE.Mesh(new THREE.SphereGeometry(0.175,10,8,0,6.3,0,1.6),M.hair);hr.position.copy(h.position);hr.position.z-=0.03;hr.position.y+=0.02;g.add(hr);
    const ly=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.015,4,10,Math.PI),M.wood);ly.position.set(0.18,0.05,0.35);g.add(ly);   // la lira (o la flauta doble) con que acompañan su canto
    W=avjWings(g,M.swing,1.2,0.12);}
  g.userData.W=W;return g;}
function avjItem(){const M=avjMat(),g=new THREE.Group(),ro=MODE==='roma';
  const st=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.025,0.8,5),M.wood);st.rotation.z=Math.PI/2;g.add(st);
  for(let i=0;i<7;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(0.1,6,4),ro?M.leaf:M.leafG);l.scale.set(ro?1:0.55,0.18,ro?2:2.6);const s=i%2?1:-1;l.position.set(-0.32+i*0.1,0.02,s*0.12);l.rotation.y=s*0.6;g.add(l);}
  if(!ro)for(let i=0;i<3;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(0.045,6,4),M.olive);o.position.set(-0.15+i*0.15,-0.06,0.02);g.add(o);}
  const gl=new THREE.Mesh(new THREE.SphereGeometry(0.6,10,8),M.glow);g.add(gl);g.scale.setScalar(1.3);return g;}
// el «raíl»: el ave avanza sola en línea recta (u, metros) y el jugador la mueve de lado (x) y en altura (y)
function avjStart(){const b=VUELO.bird,fw=b.userData.fw||new THREE.Vector3(0,0,1),F=new THREE.Vector3(fw.x,0,fw.z).normalize();
  const k=VUELO.owl?1:2.6;Object.assign(AVJ,{on:true,F,S:new THREE.Vector3(F.z,0,-F.x),O:b.position.clone(),u:0,x:0,y:0,vx:0,vy:0,baseY:b.position.y,railY:b.position.y,
    t:0,sp:VUELO.owl?17:20,score:0,plumas:3,stun:0,next:2.5,seen:{},k,R:0.55+0.25*k,X:8,Y0:-4,Y1:7,inp:{x:0,y:0},drag:null,endT:0,cam:null,tilt:0});
  VUELO.game=true;AVJ.el=avjUI();try{vueloWhoosh(0.03);}catch(e){}}
function avjUI(){const host=VUELO.el||document.body,d=document.createElement('div');d.id='avj';const ro=MODE==='roma';
  if(!$('avjCSS')){const s=document.createElement('style');s.id='avjCSS';s.textContent=
    '#avj{position:absolute;inset:0;pointer-events:auto;touch-action:none;font-family:var(--f-body)}'+
    '#avj .hud{position:absolute;top:calc(9vh + 12px);left:50%;transform:translateX(-50%);display:flex;gap:18px;padding:6px 16px;border-radius:999px;background:rgba(16,12,9,.6);color:#fbe6c8;font:600 1rem var(--f-display);text-shadow:0 1px 2px #000}'+
    '#avj .msg{position:absolute;left:50%;top:34%;transform:translateX(-50%);width:min(560px,88vw);text-align:center;color:#fff3df;background:rgba(16,12,9,.72);border:1px solid rgba(240,200,144,.5);border-radius:14px;padding:14px 18px;transition:opacity .6s;text-shadow:0 1px 2px #000;line-height:1.4}'+
    '#avj .msg b{font:400 1.6rem var(--f-display);display:block;margin-bottom:6px;color:#f0c890}#avj .msg.off{opacity:0;pointer-events:none}'+
    '#avj .fact{position:absolute;left:50%;bottom:calc(9vh + 60px);transform:translateX(-50%);width:min(560px,88vw);text-align:center;color:#f1e2c8;font-size:.9rem;opacity:0;transition:opacity .5s;text-shadow:0 1px 3px #000}#avj .fact.on{opacity:.95}'+
    '#avj .flash{position:absolute;inset:0;background:rgba(255,240,220,.0);transition:background .35s;pointer-events:none}#avj .flash.on{background:rgba(255,240,220,.28)}'+
    '@media (max-width:640px){#avj .hud{top:calc(6vh + 8px);font-size:.85rem;gap:10px}}';document.head.appendChild(s);}
  d.innerHTML='<div class="flash"></div><div class="hud"><span class="sc"></span><span class="pl"></span><span class="tm"></span></div>'+
    '<div class="msg"><b>¡Vuela tú!</b>'+(ro?'El águila de Júpiter':'El mochuelo de Atenea')+' cruza el cielo. Esquiva las criaturas aladas de los mitos y recoge '+(ro?'hojas de laurel':'ramitas de olivo')+'.<br><small>'+
    (isTouch?'Arrastra el dedo por la pantalla para dirigirlo.':'Teclas W A S D o flechas (también arrastrando con el ratón). Esc: saltar.')+'</small></div><div class="fact"></div>';
  d.addEventListener('pointerdown',e=>{if(e.target.closest('button,label'))return;AVJ.drag={x:e.clientX,y:e.clientY,id:e.pointerId};try{d.setPointerCapture(e.pointerId);}catch(er){}});
  d.addEventListener('pointermove',e=>{const D=AVJ.drag;if(!D||D.id!==e.pointerId)return;const s=Math.min(innerWidth,innerHeight)*0.12;AVJ.inp.x=Math.max(-1,Math.min(1,(e.clientX-D.x)/s));AVJ.inp.y=Math.max(-1,Math.min(1,-(e.clientY-D.y)/s));});
  const up=e=>{if(AVJ.drag&&AVJ.drag.id===e.pointerId){AVJ.drag=null;AVJ.inp.x=AVJ.inp.y=0;}};d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up);
  // el botón de saltar de 227 queda por encima
  const sk=host.querySelector&&host.querySelector('.sk');if(sk)host.insertBefore(d,sk);else host.appendChild(d);
  setTimeout(()=>{const m=d.querySelector('.msg');if(m)m.classList.add('off');},3800);return d;}
tecla('vuelo-jugable',110,'keydown',e=>{if(!AVJ.on)return;AVJ.keys[e.code]=true;},true);
tecla('vuelo-jugable',110,'keyup',e=>{if(!AVJ.on)return;AVJ.keys[e.code]=false;},true);
function avjFact(kind){if(AVJ.seen[kind])return;AVJ.seen[kind]=1;const F={arpia:'Arpías, «las raptoras»: hijas de Taumante y Electra (Hesíodo, Teogonía 265-269). En la Eneida ensucian la comida de Eneas en las islas Estrófades.',
    estinfalo:'Aves del Estínfalo, en Arcadia: Heracles las espantó con unos crótalos de bronce que le dio Atenea (Apolodoro II 5, 6; Pausanias VIII 22, 4).',
    sirena:'Sirenas: en el arte griego, aves con cabeza de mujer que cantan para atraer a los marinos (Odisea XII).',
    item:MODE==='roma'?'Laurel: con sus hojas se trenzaba la corona del general en el triunfo (Plinio el Viejo, Historia natural XV).':'Olivo: el árbol que Atenea hizo brotar en la Acrópolis para ganar la ciudad frente a Poseidón (Heródoto VIII 55).'};
  const f=AVJ.el&&AVJ.el.querySelector('.fact');if(!f)return;f.textContent=F[kind];f.classList.add('on');clearTimeout(AVJ.fT);AVJ.fT=setTimeout(()=>f.classList.remove('on'),4200);}
// posición en el mundo de un punto del raíl
const _avV=new THREE.Vector3();
function avjW(u,x,y,out){return (out||_avV).copy(AVJ.O).addScaledVector(AVJ.F,u).addScaledVector(AVJ.S,x).setY(y);}
function avjGround(u){let h=-1e9;for(const du of[0,25,50])for(const dx of[-AVJ.X,0,AVJ.X]){const p=avjW(u+du,dx,0);h=Math.max(h,floorAt(p.x,p.z));}return h;}
function avjSpawn(){const u=AVJ.u+95,r=Math.random(),X=AVJ.X;
  const add=(kind,x,y,extra)=>{const g=kind==='item'?avjItem():avjCreature(kind);const s=kind==='item'?1:(VUELO.owl?1:1.6);g.scale.multiplyScalar(s);scene.add(g);AVJ.objs.push(Object.assign({g,kind,u,x,y,x0:x,y0:y,ph:Math.random()*6,s,done:false},extra||{}));};
  const rx=()=>(Math.random()*2-1)*X*0.85,ry=()=>AVJ.Y0+1+Math.random()*(AVJ.Y1-AVJ.Y0-2);
  if(AVJ.t<5||r<0.55){const x=rx(),y=ry();for(let i=0;i<(Math.random()<0.4?3:1);i++)add('item',x,y,{u:u+i*4});return;}
  if(r<0.72){add('arpia',rx(),ry(),{amp:3+Math.random()*3});return;}
  if(r<0.87){const x=rx(),y=ry(),dx=Math.random()<0.5?1.6:0;for(let i=-1;i<=1;i++)add('estinfalo',x+i*1.6,y+(dx?0:i*1.3),{vu:-7});return;}
  add('sirena',rx(),ry(),{amp:1.5});}
function avjTick(dt){if(!AVJ.on)return;const b=VUELO.bird;if(!b){avjEnd(true);return;}AVJ.t+=dt;
  // entrada: teclas o arrastre
  const K=AVJ.keys;let ix=AVJ.inp.x,iy=AVJ.inp.y;if(K.KeyA||K.ArrowLeft)ix-=1;if(K.KeyD||K.ArrowRight)ix+=1;if(K.KeyW||K.ArrowUp)iy+=1;if(K.KeyS||K.ArrowDown)iy-=1;
  ix=Math.max(-1,Math.min(1,ix));iy=Math.max(-1,Math.min(1,iy));if(AVJ.stun>0){AVJ.stun-=dt;ix*=0.2;iy=-0.4;}
  const a=1-Math.exp(-dt*5);AVJ.vx+=(ix*10-AVJ.vx)*a;AVJ.vy+=(iy*7-AVJ.vy)*a;
  AVJ.x=Math.max(-AVJ.X,Math.min(AVJ.X,AVJ.x+AVJ.vx*dt));AVJ.y=Math.max(AVJ.Y0,Math.min(AVJ.Y1,AVJ.y+AVJ.vy*dt));AVJ.u+=AVJ.sp*dt;
  // el raíl sube con el terreno (nunca a menos de 22 m del suelo más alto que viene)
  const want=Math.max(AVJ.baseY,avjGround(AVJ.u)+22-AVJ.Y0);AVJ.railY+=(want-AVJ.railY)*(1-Math.exp(-dt*(want>AVJ.railY?2.5:0.6)));
  const P=avjW(AVJ.u,AVJ.x,AVJ.railY+AVJ.y,new THREE.Vector3());b.position.copy(P);
  const tilt=-AVJ.vx/10*0.7,pitch=AVJ.vy/7*0.35;AVJ.tilt+=(tilt-AVJ.tilt)*a;b.lookAt(P.clone().add(AVJ.F).setY(P.y+pitch));b.rotateZ(AVJ.stun>0?Math.sin(AVJ.t*18)*0.5:AVJ.tilt);
  b.userData.fw=AVJ.F.clone();vueloFlap(b,AVJ.t,dt,iy<-0.3&&AVJ.stun<=0);
  // criaturas y ramitas
  if((AVJ.next-=dt)<=0&&AVJ.t<AVJ.T-3){avjSpawn();AVJ.next=Math.max(0.55,1.25-AVJ.t*0.012)*(0.7+Math.random()*0.6);}
  const R=AVJ.R;for(const o of AVJ.objs){if(o.done)continue;o.ph+=dt;if(o.vu)o.u+=o.vu*dt;
    if(o.kind==='arpia')o.x=Math.max(-AVJ.X,Math.min(AVJ.X,o.x0+Math.sin(o.ph*1.4)*o.amp));else if(o.kind==='sirena')o.y=o.y0+Math.sin(o.ph*2)*o.amp;
    const wp=avjW(o.u,o.x,AVJ.railY+o.y,o.g.position);o.g.lookAt(wp.x-AVJ.F.x,wp.y,wp.z-AVJ.F.z);
    if(o.kind==='item'){o.g.rotation.y+=o.ph;}else for(const w of o.g.userData.W)w.sh.rotation.z=Math.sin(o.ph*(o.kind==='estinfalo'?14:8))*0.6*w.s;
    const du=o.u-AVJ.u;if(du<-8){o.done=true;scene.remove(o.g);continue;}if(o.hit)continue;
    if(Math.abs(du)<1.2*o.s+0.4){const dx=o.x-AVJ.x,dy=o.y-AVJ.y,rr=(o.kind==='item'?R+0.9:R+0.55*o.s);
      if(dx*dx+dy*dy<rr*rr){if(o.kind==='item'){o.done=true;scene.remove(o.g);AVJ.score++;avjPing();avjFact('item');}
        else if(AVJ.stun<=0){AVJ.stun=1.1;AVJ.plumas--;o.hit=true;avjFact(o.kind);try{vueloWhoosh(0.05);}catch(e){}const fl=AVJ.el&&AVJ.el.querySelector('.flash');if(fl){fl.classList.add('on');setTimeout(()=>fl.classList.remove('on'),300);}}}}
    else if(du<40&&o.kind!=='item'&&!AVJ.seen[o.kind]&&du>0)avjFact(o.kind);}
  if(AVJ.objs.length>30)AVJ.objs=AVJ.objs.filter(o=>!o.done);
  // cámara: detrás y un poco por encima, mirando adelante
  const k=AVJ.k,back=VUELO.owl?2.4:5.5,up=VUELO.owl?0.75:1.8;const cp=P.clone().addScaledVector(AVJ.F,-back).setY(P.y+up),lk=P.clone().addScaledVector(AVJ.F,12).setY(P.y+0.2);
  if(!AVJ.cam)AVJ.cam={p:camera.position.clone(),l:lk.clone(),e:0};const C=AVJ.cam;C.e=Math.min(1,C.e+dt/1.4);const ca=C.e<1?1-Math.exp(-dt*(1.5+C.e*6)):1-Math.exp(-dt*9);
  C.p.lerp(cp,ca);C.l.lerp(lk,ca);const fl=floorAt(C.p.x,C.p.z)+1.5;if(C.p.y<fl)C.p.y=fl;camera.position.copy(C.p);camera.quaternion.copy(vueloLook(C.p,C.l));
  // marcador
  const el=AVJ.el;if(el){const left=Math.max(0,Math.ceil(AVJ.T-AVJ.t));el.querySelector('.sc').textContent=(MODE==='roma'?'Laurel ':'Olivo ')+AVJ.score;el.querySelector('.pl').textContent='Plumas '+Math.max(0,AVJ.plumas);el.querySelector('.tm').textContent=left+' s';}
  if(AVJ.t>=AVJ.T||AVJ.plumas<=0)avjEnd(false);}
function avjPing(){try{if(!aOK())return;const c=AUD.ctx,o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type='triangle';o.frequency.setValueAtTime(880,t);o.frequency.exponentialRampToValueAtTime(1320,t+0.12);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.07,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+0.35);o.connect(g).connect(AUD.master||c.destination);o.start(t);o.stop(t+0.4);}catch(e){}}
// final: sin «cleanupOnly», la cámara baja hasta el personaje como siempre (más despacio si el ave ha ido lejos) y sale el resultado
function avjEnd(skip,cleanupOnly){if(!AVJ.on&&!VUELO.game)return;AVJ.on=false;VUELO.game=false;AVJ.keys={};
  for(const o of AVJ.objs)if(o.g.parent)scene.remove(o.g);AVJ.objs.length=0;
  const el=AVJ.el;AVJ.el=null;if(el){el.style.transition='opacity .6s';el.style.opacity='0';setTimeout(()=>el.remove(),700);}
  if(cleanupOnly)return;
  const score=AVJ.score,best=AVJ.best,tired=AVJ.plumas<=0;if(score>best){AVJ.best=score;try{localStorage.setItem('nostos-avejuego-'+MODE,String(score));}catch(e){}}
  try{VUELO.free=AVJ.F.clone().setY(0.18).normalize();}catch(e){}
  VUELO.ph='land';VUELO.t2=0;VUELO.fromP=camera.position.clone();VUELO.fromQ=camera.quaternion.clone();
  const d=Math.hypot(camera.position.x-player.x,camera.position.z-player.z);VUELO.T1=Math.min(7,3.4+d/250);
  const ro=MODE==='roma',what=ro?'hojas de laurel':'ramitas de olivo';
  VUELO.after.push(()=>{try{toast('<span class="label">'+(ro?'El vuelo del águila':'El vuelo del mochuelo')+'</span><br>'+(tired?'El ave se ha cansado y se va a descansar. ':'')+
    'Has recogido '+score+' '+what+(score>best?' · ¡tu mejor vuelo!':best?' (tu mejor: '+best+')':'')+'.');}catch(e){}});}
function avjReport(){return 'Vuelo jugable: '+(AVJ.on?'en marcha':'no')+' · mejor '+AVJ.best+(AVJ.err?' · error: '+AVJ.err:'');}
