// ============================================================ GAME FEEL 8 (17/12): ideas de juegos famosos (1 de 3)
// 1 El viento que guía: hojas, polvo y pétalos vuelan hacia tu objetivo (gestos › «Pedir el viento», y solo si te quedas parado un rato).
//   Opción «Viento en lugar del faro»: quita la columna de luz del objetivo (226).
// 2 El plano en las manos: mantén M y el plano se despliega en tus manos sin parar el juego (soltar = guardarlo; pulsar = plano de siempre).
// 3 La mano en la pared: al pasar pegado a un muro, la figura (3.ª persona) apoya la mano y suena el roce (también en 1.ª persona).
// 4 Música por capas: bordón de noche, percusión al correr o galopar, melodía de lira cerca del objetivo y una cadencia al llegar.
// 12 Ráfagas de viento visibles: líneas finas que cruzan el aire cuando sopla fuerte, en la dirección del viento.
// 18 Gestos de espera: si te quedas quieto, la figura mira alrededor, se recoloca el manto o se estira; en 1.ª persona, respiración.
// Panel «Sensaciones» (en los gestos, tecla ,): activar o quitar cada cosa (localStorage nostos-gf8). ?gf8=0 o ?nuevo=0 apaga 439-441.
// Prefijo gf8, objeto GF8. Compartido con 440-441: gf8On, gf8Opt, gf8Arm, gf8Bubble, gf8Menu (botones extra del menú de gestos).
const GF8_OFF=/[?&](gf8|nuevo)=0/.test(location.search);
const GF8={err:'',opt:null,wind:{next:0,last:-1e9,idle:0,n:0},map:{down:0,hold:false,t:0,el:null,cv:null},wall:{side:0,t:0,rub:0,n:0},
  mus:{bus:null,dr:null,run:0,beat:0,melT:0,cad:0,lastArr:'',on:false},gust:{pool:[],t:0,n:0},idle:{t:0,k:0,step:0,last:0,n:0},arm:{g:null,until:0},menu:[],bub:[]};
function gf8On(){return !GF8_OFF&&!!state;}
const GF8_DEF={viento:1,sinFaros:0,plano:1,pared:1,musica:1,rafagas:1,espera:1,comentarios:1,saludos:1,lechuza:1,hallazgos:1,canciones:1};
function gf8Opt(k){if(!GF8.opt){GF8.opt=Object.assign({},GF8_DEF);try{Object.assign(GF8.opt,JSON.parse(localStorage.getItem('nostos-gf8')||'{}'));}catch(e){}}return !!GF8.opt[k];}
function gf8SetOpt(k,v){gf8Opt(k);GF8.opt[k]=v?1:0;try{localStorage.setItem('nostos-gf8',JSON.stringify(GF8.opt));}catch(e){}}
function gf8Ro(){return MODE==='roma';}
// ---------- utilidades compartidas
// brazos de la figura propia (o de otra): l,r = giro hacia delante (negativo = levantar); sec = cuánto dura
function gf8Arm(g,l,r,sec,zl,zr){if(!g||!g.userData||!g.userData.arms)return;const a=g.userData.arms,u=g.userData;u.armsBusy=true;
  if(l!==null&&l!==undefined)a[0].rotation.x=l;if(r!==null&&r!==undefined)a[1].rotation.x=r;a[0].rotation.z=zl||0;a[1].rotation.z=zr||0;
  if(g===AVATAR.walk){GF8.arm.g=g;GF8.arm.until=performance.now()+sec*1000;}else setTimeout(()=>{try{u.armsBusy=false;a[0].rotation.z=0;a[1].rotation.z=0;}catch(e){}},sec*1000);}
function gf8ArmFree(){const g=GF8.arm.g;if(!g)return;const u=g.userData;u.armsBusy=false;try{u.arms[0].rotation.z=0;u.arms[1].rotation.z=0;}catch(e){}GF8.arm.g=null;}
// bocadillo de texto sobre alguien (Object3D o {x,y,z}); se quita solo
function gf8BubbleTex(txt){const c=document.createElement('canvas'),x=c.getContext('2d'),F='30px Alegreya, Georgia, serif';x.font=F;
  const words=String(txt).split(' '),lines=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(x.measureText(t).width>560&&cur){lines.push(cur);cur=w;}else cur=t;}if(cur)lines.push(cur);
  const W=Math.min(640,Math.ceil(Math.max(...lines.map(l=>x.measureText(l).width))+56)),H=lines.length*38+40;c.width=W;c.height=H+18;x.font=F;
  x.fillStyle='rgba(245,236,218,.94)';x.strokeStyle='rgba(90,60,30,.7)';x.lineWidth=3;const r=16;x.beginPath();x.moveTo(r,2);x.lineTo(W-r,2);x.quadraticCurveTo(W-2,2,W-2,r);x.lineTo(W-2,H-r);x.quadraticCurveTo(W-2,H,W-r,H);
  x.lineTo(W/2+14,H);x.lineTo(W/2,H+16);x.lineTo(W/2-14,H);x.lineTo(r,H);x.quadraticCurveTo(2,H,2,H-r);x.lineTo(2,r);x.quadraticCurveTo(2,2,r,2);x.closePath();x.fill();x.stroke();
  x.fillStyle='#2a1c10';x.textAlign='center';x.textBaseline='middle';lines.forEach((l,i)=>x.fillText(l,W/2,24+i*38+6));const t=new THREE.CanvasTexture(c);return{t,W,H:H+18};}
function gf8Bubble(o,txt,sec,h){try{const B=gf8BubbleTex(txt),m=new THREE.SpriteMaterial({map:B.t,transparent:true,depthTest:false,depthWrite:false}),s=new THREE.Sprite(m);
  const k=0.0062;s.scale.set(B.W*k,B.H*k,1);s.renderOrder=9;scene.add(s);GF8.bub.push({s,o,t:sec||4,h:h||2.35});
  while(GF8.bub.length>4){const b=GF8.bub.shift();scene.remove(b.s);b.s.material.map.dispose();b.s.material.dispose();}return s;}catch(e){GF8.err='bubble '+e.message;}}
function gf8BubTick(dt){for(let i=GF8.bub.length-1;i>=0;i--){const b=GF8.bub[i];b.t-=dt;const p=b.o&&b.o.position?b.o.position:b.o;if(p)b.s.position.set(p.x,(p.y||0)+b.h,p.z);
  b.s.material.opacity=Math.min(1,b.t*2);if(b.t<=0){scene.remove(b.s);b.s.material.map.dispose();b.s.material.dispose();GF8.bub.splice(i,1);}}}
function gf8Near(x,z,r){return Math.hypot(player.x-x,player.z-z)<r;}
function gf8Speed(){return Math.hypot(GF.vx||0,GF.vz||0);}
// ---------- menú de gestos: botones extra de 439-441 (cada uno: [icono, texto, función o null, condición])
function gf8MenuAdd(ic,txt,fn,cond){GF8.menu.push({ic,txt,fn,cond});}
{const f=gf6Menu;gf6Menu=function(){const r=f.apply(this,arguments);try{const m=$('gf6Menu');if(m&&gf8On()){const sm=m.querySelector('small');
  for(const it of GF8.menu){let ok=true;try{ok=it.cond?it.cond():true;}catch(e){ok=false;}if(ok===null)continue;const b=document.createElement('button');b.type='button';const n=m.querySelectorAll('button').length+1;
    b.innerHTML='<span class="n">'+(n<=9?n:'·')+'</span>'+it.ic+' '+(typeof it.txt==='function'?it.txt():it.txt);if(!ok)b.disabled=true;b.onclick=e=>{e.stopPropagation();m.remove();GF6.menu=null;try{it.fn();}catch(x){GF8.err='menú '+x.message;}};m.insertBefore(b,sm);}}}catch(e){GF8.err='menu '+e.message;}return r;};}
tecla('gestos-6',70,'keydown',e=>{const m=$('gf6Menu');if(!m||!/^Digit[6-9]$/.test(e.code))return;const B=m.querySelectorAll('button')[+e.code.slice(5)-1];if(B&&!B.disabled){e.preventDefault();e.stopPropagation();B.click();}},true);
// ---------- panel «Sensaciones»
const GF8_OPTS=[['viento','El viento que guía'],['sinFaros','Viento en lugar del faro del objetivo'],['plano','Plano en las manos (mantener M)'],['pared','Mano en la pared'],['musica','Música por capas'],['rafagas','Ráfagas de viento visibles'],['espera','Gestos de espera'],['comentarios','La gente comenta cómo vas'],['saludos','Te saludan por tu nombre'],['lechuza',()=>gf8Ro()?'El gorrión que guía':'El mochuelo que guía'],['hallazgos','Destellos de hallazgos'],['canciones','Canciones de trabajo']];
function gf8Panel(){let d=$('gf8Panel');if(d){d.remove();return;}d=document.createElement('div');d.id='gf8Panel';d.className='gf6Card';d.style.textAlign='left';
  d.innerHTML='<b>Sensaciones</b><div style="margin:8px 0;display:flex;flex-direction:column;gap:4px">'+GF8_OPTS.map(o=>'<label style="cursor:pointer"><input type="checkbox" data-k="'+o[0]+'"'+(gf8Opt(o[0])?' checked':'')+'> '+(typeof o[1]==='function'?o[1]():o[1])+'</label>').join('')+'</div><button type="button" style="margin-top:6px">Cerrar</button>';
  d.querySelectorAll('input').forEach(i=>i.onchange=()=>{gf8SetOpt(i.dataset.k,i.checked);if(i.dataset.k==='musica'&&!i.checked)gf8MusSilence();});d.querySelector('button').onclick=()=>d.remove();document.body.appendChild(d);}
gf8MenuAdd('⚙️','Sensaciones (qué se activa)',()=>gf8Panel());

// ---------------------------------------------------------------- 1 el viento que guía
function gf8Target(){let t=null;try{t=guideTarget();}catch(e){}if(t&&isFinite(t.x)&&isFinite(t.z))return t;
  try{for(const k in QJ.bc){const b=QJ.bc[k];if(b&&b.parent&&b.position)return{x:b.position.x,z:b.position.z};}}catch(e){}return null;}
function gf8WindGo(manual){const t=gf8Target(),P=player;if(!t){if(manual)toast('Ahora mismo no tienes adónde ir: el viento sopla donde quiere.');return false;}
  const dx=t.x-P.x,dz=t.z-P.z,d=Math.hypot(dx,dz);if(d<12){if(manual)toast('Ya estás donde tenías que ir.');return false;}
  const ux=dx/d,uz=dz/d,sid=(()=>{try{return calNow().season.id;}catch(e){return 'pri';}})(),cols=sid==='pri'?['#f3d6e0','#b7c98a','#fff4e0']:sid==='oto'?['#d08a3a','#b5652a','#e0b060']:sid==='inv'?['#e8e8e0','#c9c2b0']:['#c8b48a','#9fb070','#e8dcc0'];
  GF8.wind.last=performance.now();GF8.wind.n++;let i=0;const go=()=>{if(i>=34||ui!=='play')return;for(let k=0;k<2;k++){const a=Math.random()*TAU,r=1.5+Math.random()*7,x=P.x+Math.cos(a)*r-ux*3,z=P.z+Math.sin(a)*r-uz*3,sp=3.2+Math.random()*2.4;
      try{pfx(x,floorAt(x,z)+0.25+Math.random()*1.6,z,{col:cols[(Math.random()*cols.length)|0],life:1.6+Math.random()*0.9,s:0.07+Math.random()*0.06,grow:0.3,a:0.95,vx:ux*sp+(Math.random()-0.5)*0.6,vz:uz*sp+(Math.random()-0.5)*0.6,vy:0.25+Math.random()*0.5});}catch(e){}}i++;setTimeout(go,90);};go();
  if(aOK()){const t0=AUD.ctx.currentTime;gfNoise(t0,'bandpass',500,0.7,0.06,0.7,1.6);gfNoise(t0+0.3,'bandpass',900,1.2,0.025,0.5,1.4);}
  try{if(typeof WIND!=='undefined')WIND.s.value=Math.max(WIND.s.value,1.6);}catch(e){}
  if(manual&&!state.gf8w){state.gf8w=1;save();toast('<span class="label">El viento</span><br>Sigue las hojas: el viento sopla hacia donde tienes que ir. Los griegos le daban nombre a cada viento; el que viene del oeste en primavera es el Céfiro.');}return true;}
gf8MenuAdd('🍃','Pedir el viento (hacia tu objetivo)',()=>gf8WindGo(true),()=>!!gf8Target()&&gf8Opt('viento')?true:(gf8Opt('viento')?false:null));
{const f=moBeacon;moBeacon=function(){if(gf8On()&&gf8Opt('sinFaros')&&gf8Opt('viento')){if(MO.beacon)MO.beacon.visible=false;return;}return f.apply(this,arguments);};}
function gf8WindTick(dt){if(!gf8Opt('viento')||ui!=='play')return;const W=GF8.wind;if(gf8Speed()<0.4&&!MOUNT.riding)W.idle+=dt;else W.idle=0;
  const every=gf8Opt('sinFaros')?25:60;if(W.idle>9&&performance.now()-W.last>every*1000){W.idle=0;gf8WindGo(false);}}

// ---------------------------------------------------------------- 2 el plano en las manos (mantener M)
function gf8MapCSS(){if($('gf8MapCSS'))return;const s=document.createElement('style');s.id='gf8MapCSS';s.textContent=
 '#gf8Map{position:fixed;left:50%;bottom:-8px;transform:translate(-50%,30%) rotateX(18deg);transform-origin:50% 100%;z-index:24;pointer-events:none;transition:transform .32s cubic-bezier(.3,1.3,.6,1),opacity .25s;opacity:0;perspective:900px}'+
 '#gf8Map.on{transform:translate(-50%,0) rotateX(10deg);opacity:1}#gf8Map .pap{position:relative;padding:14px 26px;background:linear-gradient(90deg,#b99a66,#e9d6a8 8%,#efe0b8 50%,#e9d6a8 92%,#b99a66);border-radius:6px;box-shadow:0 -6px 30px rgba(0,0,0,.45)}'+
 '#gf8Map .pap::before,#gf8Map .pap::after{content:"";position:absolute;top:-6px;bottom:-6px;width:18px;border-radius:9px;background:linear-gradient(90deg,#6b4a26,#a57a46,#6b4a26)}#gf8Map .pap::before{left:-8px}#gf8Map .pap::after{right:-8px}'+
 '#gf8Map canvas{display:block;width:min(64vw,560px);height:auto;border-radius:4px;mix-blend-mode:multiply;filter:sepia(.55) contrast(1.05)}#gf8Map .h{position:absolute;left:0;right:0;top:-2px;text-align:center;font:600 13px Alegreya,Georgia,serif;color:#5a3a1a}';document.head.appendChild(s);}
function gf8MapShow(on){const M=GF8.map;gf8MapCSS();if(!M.el){M.el=document.createElement('div');M.el.id='gf8Map';M.el.innerHTML='<div class="pap"><div class="h"></div><canvas width="560" height="380"></canvas></div>';document.body.appendChild(M.el);M.cv=M.el.querySelector('canvas');}
  M.hold=on;M.el.classList.toggle('on',on);try{sfxRustle();}catch(e){}if(on){M.t=0;gf8MapDraw();const w=AVATAR.walk;if(AVATAR.view3&&w)gf8Arm(w,-1.15,-1.15,99,0.25,-0.25);}else gf8ArmFree();}
function gf8MapDraw(){const M=GF8.map,c=M.cv;if(!c)return;const x=c.getContext('2d'),W=c.width,H=c.height;x.fillStyle='#efe0b8';x.fillRect(0,0,W,H);
  try{const key=regionOf(player.x),B=regionBounds(key);if(!MAPC[key]||mapStale(MAPC[key])){const old=MB;MB=B;MAPC[key]=buildMapBase(900,760);MB=old;}
    const base=MAPC[key],kx=base.width/(B.x1-B.x0),kz=base.height/(B.z1-B.z0),R0=key==='atenas'?520:380,RZ=R0*H/W;
    x.drawImage(base,(player.x-R0-B.x0)*kx,(player.z-RZ-B.z0)*kz,2*R0*kx,2*RZ*kz,0,0,W,H);
    const P=(wx,wz)=>[(wx-player.x)/R0*W/2+W/2,(wz-player.z)/RZ*H/2+H/2];x.font='12px Alegreya, Georgia, serif';x.textAlign='center';
    for(const s of signObjs){const p=P(s.x,s.z);if(p[0]<0||p[1]<0||p[0]>W||p[1]>H)continue;const ok=state.places.includes(s.data.id);x.fillStyle=ok?'#7a3a1a':'rgba(40,25,10,.45)';x.beginPath();x.arc(p[0],p[1],3,0,TAU);x.fill();
      if(ok&&s.data.name&&s.data.name.length<26){x.fillStyle='rgba(60,35,15,.85)';x.fillText(s.data.name,p[0],p[1]-6);}}
    const t=gf8Target();if(t){const p=P(t.x,t.z);x.fillStyle='#b8401a';x.save();x.translate(Math.max(8,Math.min(W-8,p[0])),Math.max(8,Math.min(H-8,p[1])));x.rotate(Math.PI/4);x.fillRect(-5,-5,10,10);x.restore();}
    x.save();x.translate(W/2,H/2);x.rotate(-player.yaw);x.fillStyle='#a8392b';x.beginPath();x.moveTo(0,-10);x.lineTo(6,7);x.lineTo(0,3);x.lineTo(-6,7);x.closePath();x.fill();x.restore();
    M.el.querySelector('.h').textContent=key==='atenas'?(gf8Ro()?'Roma':'Atenas'):(islandOf(player.x)||{}).name||'';}catch(e){GF8.err='plano '+e.message;}}
tecla('plano',40,'keydown',e=>{if(e.code!=='KeyM'||e.repeat||!gf8On()||ui!=='play'||!gf8Opt('plano'))return;if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  e.preventDefault();e.stopPropagation();const M=GF8.map;M.down=performance.now();M.timer=setTimeout(()=>{if(M.down)gf8MapShow(true);},230);},true);
tecla('plano',40,'keyup',e=>{if(e.code!=='KeyM'||!gf8On())return;const M=GF8.map;if(!M.down)return;const held=performance.now()-M.down;M.down=0;clearTimeout(M.timer);
  if(M.hold){gf8MapShow(false);return;}if(held<260&&ui==='play'){try{openMap();}catch(x){}}},true);
addEventListener('blur',()=>{if(GF8.map.hold)gf8MapShow(false);GF8.map.down=0;});
{const f=v2Spd;v2Spd=function(){let k=f.apply(this,arguments);try{if(GF8.map.hold)k*=0.6;}catch(e){}return k;};}

// ---------------------------------------------------------------- 3 la mano en la pared
function gf8WallTick(dt){const W=GF8.wall;if(!gf8Opt('pared')||!gf6Foot()||gf8Speed()<0.7){if(W.side&&AVATAR.walk&&GF8.arm.g===AVATAR.walk&&!GF8.map.hold&&performance.now()>GF8.arm.until-60000)gf8ArmFree();W.side=0;return;}
  W.t-=dt;if(W.t>0)return;W.t=0.15;const P=player,rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw),R=0.72;
  const hitR=!isFree(P.x+rx*R,P.z+rz*R,0.15)&&floorAt(P.x+rx*R,P.z+rz*R)<P.feet+1.0,hitL=!isFree(P.x-rx*R,P.z-rz*R,0.15)&&floorAt(P.x-rx*R,P.z-rz*R)<P.feet+1.0,s=hitR?1:hitL?-1:0;
  if(s&&!GF8.map.hold){if(W.side!==s){W.side=s;W.n++;}const w=AVATAR.walk;if(AVATAR.view3&&w&&w.visible){const swing=Math.sin(performance.now()/180)*0.12;if(s>0)gf8Arm(w,null,-0.85+swing,0.4,0,-0.55);else gf8Arm(w,-0.85+swing,null,0.4,0.55,0);}
    if((W.rub-=0.15)<=0&&aOK()){W.rub=0.45+Math.random()*0.25;const wx=P.x+rx*R*s,wz=P.z+rz*R*s;gfAt(wx,wz,()=>gfNoise(AUD.ctx.currentTime,'bandpass',2600+Math.random()*1200,1.1,0.014,0.03,0.22));}}
  else W.side=0;}

// ---------------------------------------------------------------- 4 música por capas
function gf8MusBus(){const M=GF8.mus;if(M.bus||!aOK())return M.bus;const c=AUD.ctx;M.bus=c.createGain();M.bus.gain.value=0.9;M.bus.connect(AUD.master);
  const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=520;M.drG=c.createGain();M.drG.gain.value=0;lp.connect(M.drG).connect(M.bus);
  const base=gf8Ro()?98:110;M.dr=[[base,'sawtooth',0.5],[base*1.5,'sawtooth',0.32],[base*1.004,'triangle',0.4]].map(([f,ty,v])=>{const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.value=f;g.gain.value=v;o.connect(g).connect(lp);o.start();return o;});return M.bus;}
function gf8MusSilence(){const M=GF8.mus;if(M.drG&&AUD.ctx)M.drG.gain.setTargetAtTime(0,AUD.ctx.currentTime,0.8);}
function gf8Drum(t,acc){const c=AUD.ctx,o=c.createOscillator();o.type='sine';o.frequency.setValueAtTime(acc?120:96,t);o.frequency.exponentialRampToValueAtTime(52,t+0.18);o.connect(envGain(t,acc?0.09:0.055,0.004,0.22,GF8.mus.bus));o.start(t);o.stop(t+0.3);
  gfNoise(t,'bandpass',acc?1800:1200,1.4,acc?0.03:0.018,0.002,0.08,GF8.mus.bus);}
function gf8MusTick(dt){const M=GF8.mus;if(!gf8Opt('musica')||(typeof ACC!=='undefined'&&ACC.noAmb)||!aOK()||ui==='start'){if(M.drG)gf8MusSilence();return;}if(!gf8MusBus())return;
  const c=AUD.ctx,now=c.currentTime,P=player,inside=typeof INT2!=='undefined'&&INT2.in,night=clock.h>=20.5||clock.h<5.5,sp=gf8Speed(),riding=MOUNT.riding;
  const running=(riding&&sp>9)||(!riding&&keys.run&&sp>5.5);M.run=running?Math.min(4,M.run+dt):Math.max(0,M.run-dt*1.5);
  const t=gf8Target(),dT=t?Math.hypot(t.x-P.x,t.z-P.z):1e9,near=dT<45&&dT>7;
  let dr=0;if(!inside){if(night)dr=0.010;if(M.run>2)dr=0.013;if(near)dr=Math.max(dr,0.009);}
  M.drG.gain.setTargetAtTime(dr,now,1.6);
  if(!inside&&M.run>2){const bpm=riding?132:104,beat=60/bpm;M.beat-=dt;if(M.beat<=0){M.beat+=beat;M.bi=(M.bi||0)+1;gf8Drum(now+0.03,M.bi%4===1);if(riding&&M.bi%2===0)gf8Drum(now+0.03+beat/2,false);}}else M.beat=0;
  if(near&&!inside){M.melT-=dt;if(M.melT<=0){M.melT=1.05+Math.random()*0.4;M.mi=(M.mi||0);const L=LYRE,seq=[4,3,2,3,4,4,5,4,3,2,1,2];const st=seq[M.mi%seq.length];M.mi++;try{pluck(L[st]*(gf8Ro()?0.94:1),now+0.05,0.045);if(M.mi%4===0)pluck(L[st]/2,now+0.05,0.03);}catch(e){}}}
  if(t){const key=Math.round(t.x)+','+Math.round(t.z);if(dT<7&&M.lastArr!==key){M.lastArr=key;M.cad++;try{[0,4,7,12].forEach((s,i)=>pluck(LYRE[4]*Math.pow(2,s/12),now+0.08+i*0.14,0.05));}catch(e){}}}}

// ---------------------------------------------------------------- 12 ráfagas de viento visibles
function gf8GustLine(){const N=14,pos=new Float32Array(N*3),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const m=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false,fog:true});const l=new THREE.Line(g,m);l.frustumCulled=false;l.visible=false;scene.add(l);return{l,pos,N,t:0,life:0,x:0,y:0,z:0,ph:0,len:0,curl:0};}
function gf8GustTick(dt){const G=GF8.gust,on=gf8Opt('rafagas')&&ui==='play'&&!(typeof INT2!=='undefined'&&INT2.in)&&!(typeof ACC!=='undefined'&&ACC.lite&&ACC.lvl==='bajo');
  const ws=(typeof WIND!=='undefined'&&WIND.s)?WIND.s.value:1,want=on?Math.max(0,Math.min(8,Math.round((ws-0.95)*14))):0;
  if(want>0&&G.pool.length<8)G.pool.push(gf8GustLine());G.t-=dt;
  for(const L of G.pool){if(!L.l.visible){if(want>0&&G.t<=0&&G.pool.filter(q=>q.l.visible).length<want){G.t=0.25+Math.random()*0.5;const a=Math.random()*TAU,r=5+Math.random()*20,cx=camera.position.x+Math.cos(a)*r,cz=camera.position.z+Math.sin(a)*r;
        L.x=cx-8;L.z=cz;L.y=Math.max(floorAt(cx,cz)+0.6,camera.position.y-1.2+Math.random()*3.5);L.t=0;L.life=1.1+Math.random()*0.7;L.len=3+Math.random()*4;L.curl=Math.random()<0.35?1:0;L.ph=Math.random()*TAU;L.l.visible=true;G.n++;}continue;}
    L.t+=dt;const k=L.t/L.life;if(k>=1){L.l.visible=false;L.l.material.opacity=0;continue;}const sp=9*ws;L.x+=sp*dt;
    for(let i=0;i<L.N;i++){const u=i/(L.N-1),ax=L.x-u*L.len,ph=L.ph+u*3+L.t*4,cr=L.curl&&u<0.35?(0.35-u)*2.2:0;L.pos[i*3]=ax+Math.cos(ph*2)*cr*0.4;L.pos[i*3+1]=L.y+Math.sin(ph)*0.12+Math.sin(u*TAU*1.5+L.t*6)*cr*0.35;L.pos[i*3+2]=L.z+Math.sin(ph*0.7)*0.25;}
    L.l.geometry.attributes.position.needsUpdate=true;L.l.material.opacity=0.55*Math.sin(Math.PI*k);}}

// ---------------------------------------------------------------- 18 gestos de espera
let GF8_INPUT=performance.now();['keydown','mousedown','pointerdown','wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>{GF8_INPUT=performance.now();},true));
addEventListener('mousemove',e=>{if(Math.abs(e.movementX||0)+Math.abs(e.movementY||0)>2)GF8_INPUT=performance.now();},true);
function gf8IdleTick(dt){const I=GF8.idle;if(!gf8Opt('espera')||ui!=='play'||!gf6Foot()||gf8Speed()>0.2||(GF6&&GF6.sit)){I.t=0;I.k=0;return;}
  const quiet=(performance.now()-GF8_INPUT)/1000;I.t=quiet;if(quiet<11)return;const w=AVATAR.walk,v3=AVATAR.view3&&w&&w.visible;
  if(quiet-I.last<6.5&&I.k)return;I.last=quiet;I.k++;I.n++;const night=clock.h>=21||clock.h<6;const dusty=typeof GF9!=='undefined'&&GF9.dust>0.35;
  const L=[['mirar'],['manto'],dusty?['polvo']:['estirar'],['mirar'],night?['bostezo']:['manos']],a=L[I.k%L.length][0];
  if(!v3){if(a==='bostezo'&&aOK())gf8Yawn();return;}
  if(a==='mirar'){I.look=2.4;}
  else if(a==='manto'){gf8Arm(w,-1.5,null,1.6,0,0);setTimeout(()=>{try{gf8Arm(w,-1.2,-0.6,0.8,0,0);}catch(e){}},700);try{sfxRustle();}catch(e){}}
  else if(a==='estirar'||a==='bostezo'){gf8Arm(w,-2.9,-2.9,1.8,0.25,-0.25);if(a==='bostezo')gf8Yawn();}
  else if(a==='polvo'){let i=0;const iv=setInterval(()=>{try{gf8Arm(w,i%2?-0.5:-0.2,i%2?-0.2:-0.5,0.3,0,0);gf6Dust(2,'#c8b08a',0.6);}catch(e){}if(++i>5)clearInterval(iv);},220);try{if(typeof GF9!=='undefined')GF9.dust=Math.max(0,GF9.dust-0.15);}catch(e){}}
  else if(a==='manos'){gf8Arm(w,-0.55,-0.55,2.2,0.35,-0.35);}}
function gf8Yawn(){if(!aOK())return;const c=AUD.ctx,t=c.currentTime+0.05,o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(260,t);o.frequency.linearRampToValueAtTime(190,t+0.9);
  const f=c.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(420,t+0.9);f.Q.value=3;o.connect(f).connect(envGain(t,0.03,0.25,0.9));o.start(t);o.stop(t+1.3);}
{const f=placeCamera;placeCamera=function(){const r=f.apply(this,arguments);try{if(gf8On()&&ui==='play'){const I=GF8.idle;
    if(!AVATAR.view3&&gf8Opt('espera')&&I.t>14&&!GF.reduced)camera.position.y+=Math.sin(performance.now()/1000*1.6)*0.012;}}catch(e){}return r;};}
// la figura gira un poco la cabeza (todo el cuerpo, con suavidad) al «mirar»
function gf8LookTick(dt){const I=GF8.idle;if(!(I.look>0))return;I.look=Math.max(0,I.look-dt);const w=AVATAR.walk;if(w&&w.visible){w.rotation.y+=Math.sin((1-I.look/2.4)*Math.PI*2)*0.5;}}

// ---------------------------------------------------------------- bucle
gfHook('439_game_feel_8',function(dt){if(!gf8On()||!dt)return;try{
  if(GF8.arm.g&&performance.now()>GF8.arm.until)gf8ArmFree();
  gf8BubTick(dt);gf8WindTick(dt);gf8WallTick(dt);gf8MusTick(dt);gf8GustTick(dt);gf8IdleTick(dt);gf8LookTick(dt);
  if(GF8.map.hold){GF8.map.t+=dt;if(ui!=='play')gf8MapShow(false);else if((GF8.map.dt=(GF8.map.dt||0)-dt)<=0){GF8.map.dt=0.15;gf8MapDraw();}}
}catch(e){GF8.err=String(e&&e.message||e).slice(0,140);}});
function gf8Report(){if(GF8_OFF)return 'Game feel 8: apagado';const M=GF8.mus;return 'Game feel 8: vientos '+GF8.wind.n+' · paredes '+GF8.wall.n+' · música '+(M.bus?'sí':'no')+' (cadencias '+M.cad+') · ráfagas '+GF8.gust.n+' · gestos de espera '+GF8.idle.n+(GF8.err?' · error: '+GF8.err:'');}
