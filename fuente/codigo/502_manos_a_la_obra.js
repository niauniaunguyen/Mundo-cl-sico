// ============================================================ MANOS A LA OBRA (24/12): TRABAJOS QUE SE HACEN CON LAS MANOS  ·  ?mno=0 lo apaga
// Propuesta 1 («Algo que hacer en cada ciudad»), primera tanda de tres. No son paneles ni preguntas: se hacen en el propio mundo.
//  · Mutina: LA GROMA. Plantas la groma, miras por las plomadas, guías por señas al ayudante con el jalón y trazas un actus cuadrado. Al
//    final se mide el último lado: el error que sale es el que has ido acumulando.
//  · Corinto (modo Atenas): LA HORNADA. Leña seca y verde, la boca, el tiro y la mirilla. El fuego se juzga por su color, como entonces, y
//    con tiestos de prueba; las tres fases (con aire, sin aire, con aire) deciden si el engobe queda negro y la arcilla clara.
//  · Genua: LA CARGA. Llevas los bultos del muelle al barco; el barco se inclina según el peso, la banda y la altura a la que lo pones.
// Diferente de lo que había: 443 (bodega en un panel), 455 (groma en un panel), 304 (ordenar las tres fases y pulsar a tiempo).
// Cada trabajo es también una misión del motor 303 (paso «mno»), con su sitio en el tablón. mnoBot() los hace solo, para las pruebas.
// Licencias: la cocción (unas nueve horas) dura unos tres minutos; el cuadrado mide un actus; los pesos y ángulos del barco son del juego.
const MNO={on:!/[?&]mno=0/.test(location.search),act:null,S:null,g:null,spots:[],cam:null,hand:null,hud:null,P:{},site:{},k:{},err:null,bot:false,done:0};
const mnoErr=(w,e)=>{MNO.err=w+': '+String(e&&e.message||e).slice(0,110);console.warn('mno',w,e);};

// ---------------------------------------------------------------- cálculo puro (se prueba con node)
// la cocción. T temperatura · F leña dentro · ox aire (1) o falta de aire (−1) · seis vasos en sitios más o menos calientes
const KIL_D=[-56,-30,-10,8,26,44];
function kilNew(){return{t:0,T:20,F:0,green:0,vent:1,ox:1,crack:0,phase:0,maxT:20,log:[],V:KIL_D.map(d=>({d,B:0,S:0,O:0}))};}
function kilFeed(k,green){k.green=(k.green*k.F+(green?1:0))/(k.F+1);k.F+=1;}
function kilStep(k,dt){const g=k.green,Te=20+1400*(k.F/(k.F+1.1))*(k.vent?1:0.94)*(1-0.05*g),dT=(Te-k.T)/26;
  if(k.T<250&&dT>28)k.crack+=dt*(dT-28)*0.05;k.T+=dT*dt;k.F*=Math.exp(-dt*(k.vent?0.045:0.027));k.t+=dt;k.maxT=Math.max(k.maxT,k.T);
  const tx=k.vent?1-0.3*g*Math.min(1,k.F):k.F>0.35?-(0.45+0.55*g):-0.15;k.ox+=(tx-k.ox)*Math.min(1,dt/3);
  for(const v of k.V){const T=k.T+v.d*(Math.min(1,k.T/600));
    if(T>700&&k.ox<0)v.B=Math.min(1,v.B-k.ox*0.13*dt);else if(T>480&&k.ox>0)v.B=Math.max(0,v.B-k.ox*0.1*dt);
    if(T>895&&v.B>0.55)v.S+=dt*0.1*(1+(T-895)/80);if(T>1010)v.O+=dt*(T-1010)/260;}
  if(k.phase===0&&!k.vent&&k.T>700)k.phase=1;if(k.phase===1&&k.vent)k.phase=2;
  if(!k.log.length||k.t-k.log[k.log.length-1][0]>=1)k.log.push([k.t,k.T,k.ox,k.vent]);}
function kilVase(k,v){return k.crack>=1&&v.d>-10?'roto':v.O>=1?'pasado':v.S<1?'rojizo':v.B>0.3?'gris':'bueno';}   // rojizo: el engobe no llegó a vitrificar y perdió el negro
function kilOver(k){return k.phase===2&&(k.T<640||k.F<0.02)||(k.t>40&&k.F<0.02&&k.T<200)||k.t>420;}
const KIL_GLOW=[[480,'no se ve luz: el horno está oscuro','#1a0c08','menos de 500 °C'],[640,'rojo muy oscuro','#4a0f08','unos 600 °C'],[760,'rojo oscuro','#8a1c0a','unos 700 °C'],[860,'rojo cereza','#cf3312','unos 800 °C'],[925,'rojo claro, casi naranja','#f0601c','unos 900 °C'],[1000,'naranja vivo','#ff8f2e','unos 950 °C'],[1080,'amarillo','#ffc95a','más de 1000 °C'],[9999,'amarillo casi blanco','#ffe9a8','más de 1100 °C']];
function kilGlow(T){return KIL_GLOW.find(g=>T<g[0]);}

// la carga. Celdas: 0 proa, 1 centro, 2 popa; banda 1 = la del muelle, −1 = la del mar
const CRG_T={lastre:{n:'Piedras de lastre',w:160},tablon:{n:'Tablones de roble',w:130},miel:{n:'Jarra de miel',w:90,fr:1},queso:{n:'Cesta de quesos',w:60},piel:{n:'Fardo de pieles',w:45}};
const CRG_L=['lastre','lastre','lastre','tablon','tablon','miel','miel','miel','queso','queso','piel','piel'];
function crgNew(){return{c:{},left:CRG_L.slice(),broken:0};}
const crgK=(z,s)=>z+(s>0?'m':'x');
function crgPhys(e){let W=0,M=0,L=0,K=0;for(let z=0;z<3;z++)for(const s of[1,-1])(e.c[crgK(z,s)]||[]).forEach((k,i)=>{const w=CRG_T[k].w;W+=w;M+=w*s*1.1;L+=w*(z-1)*6;K+=w*i;});
  const kg=W?K/W:0,GM=0.92-0.55*Math.min(1.2,kg);return{W,kg,heel:57.3*M/((2400+W)*GM),trim:57.3*L/((2400+W)*9)};}   // escora>0: hacia el muelle · asiento>0: hundida de popa
function crgPut(e,z,s,k){const q=e.c[crgK(z,s)]||(e.c[crgK(z,s)]=[]);if(q.length>=3)return 'llena';const u=q[q.length-1];let r='ok';if(u&&CRG_T[u].fr&&CRG_T[k].w>=100){e.broken++;r='rota';}q.push(k);return r;}
function crgScore(e){const p=crgPhys(e);return{p,h:Math.abs(p.heel)<=1.2,t:p.trim>=-0.4&&p.trim<=1.4,k:p.kg<=0.43,b:e.broken===0};}

// la groma. Puntos en metros; un actus = 120 pies. O esquina, a1 rumbo tomado desde O, u desvíos laterales del ayudante
const GRO_A=35.5,GRO_FT=35.5/120;
const groF=a=>[-Math.sin(a),-Math.cos(a)],groR=a=>[Math.cos(a),-Math.sin(a)];
function groAt(p,a,d,u){const f=groF(a),r=groR(a);return[p[0]+f[0]*d+r[0]*u,p[1]+f[1]*d+r[1]*u];}
function groEnd(P0,P1,P2,P3){const d=Math.hypot(P2[0]-P3[0],P2[1]-P3[1]),A=[P0[0]-P3[0],P0[1]-P3[1]],B=[P2[0]-P3[0],P2[1]-P3[1]],an=Math.acos((A[0]*B[0]+A[1]*B[1])/(Math.hypot(A[0],A[1])*Math.hypot(B[0],B[1])))*57.29578;
  const ft=Math.abs(d-GRO_A)/GRO_FT,dg=Math.abs(an-90);return{side:d/GRO_FT,ft,dg,st:ft<=0.6&&dg<=0.4?3:ft<=1.6&&dg<=0.9?2:ft<=4&&dg<=2?1:0};}
// ---------------------------------------------------------------- fin del cálculo puro

// ---------------------------------------------------------------- piezas comunes
const MNO_T={groma:{t:'La groma',mis:'mno_groma',isl:'aemilia'},horno:{t:'La hornada',mis:'mno_horno',isl:'corinto'},carga:{t:'La carga',mis:'mno_carga',isl:'liguria'}};
function mnoZ(){if(!state.mno||typeof state.mno!=='object')state.mno={};return state.mno;}
function mnoIsl(k){try{return ISLANDS.find(i=>i.id===MNO_T[k].isl)||null;}catch(e){return null;}}
function mnoGrp(x,y,z,ry){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry||0;g.userData.chunk=true;g.userData.noMerge=1;scene.add(g);return g;}   // «chunk»: el congelador de grupos quietos no lo toca
function mnoAdd(g,geo,col,x,y,z,rx,ry,rz){const m=new THREE.Mesh(geo,typeof col==='string'?lam(col):col);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);m.castShadow=true;m.receiveShadow=true;m.userData.noMerge=1;m.userData.noInst=1;m.userData.noRoof=1;m.userData.keep=1;g.add(m);return m;}
const mnoBox=(g,w,h,d,c,x,y,z,rx,ry,rz)=>mnoAdd(g,new THREE.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz);
const mnoCyl=(g,a,b,h,c,x,y,z,rx,ry,rz,n)=>mnoAdd(g,new THREE.CylinderGeometry(a,b,h,n||10),c,x,y,z,rx,ry,rz);
function mnoDrop(g){if(!g)return;if(g.parent)g.parent.remove(g);g.traverse(o=>{if(o.isMesh&&o.geometry)o.geometry.dispose();});}
// los sitios donde se pulsa E: objetos «egx» que se quitan al acabar
function mnoSpot(x,z,act,name,r,y){const o=egxObj(x,z,y,'qj:mno:'+act,name,'',r||2.2);if(o.lb)o.lb.userData.noMerge=1;MNO.spots.push(o);return o;}
function mnoUnspot(o){if(!o)return;const i=EGX_OBJS.indexOf(o);if(i>=0)EGX_OBJS.splice(i,1);if(o.lb&&o.lb.parent)o.lb.parent.remove(o.lb);const j=MNO.spots.indexOf(o);if(j>=0)MNO.spots.splice(j,1);if(focus===o)focus=null;}
function mnoName(o,n){if(o)o.data.name=n;}
function mnoClear(){for(const o of MNO.spots.slice())mnoUnspot(o);qjBeaconOff('mno');mnoCam(null);mnoHold(null);}
// lo que llevas en brazos, delante de ti
function mnoHold(kind,make){if(MNO.hand){mnoDrop(MNO.hand.g);MNO.hand=null;}if(!kind)return;const g=mnoGrp(player.x,player.feet,player.z,0);make(g);g.scale.setScalar(0.7);MNO.hand={k:kind,g};}
function mnoCam(c){const was=MNO.cam;MNO.cam=c;if(c)try{AVATAR.view3=false;}catch(e){}if(!c&&was)try{camera.fov=GF.fov||60;camera.updateProjectionMatrix();}catch(e){}}
{const f=placeCamera;placeCamera=function(){const r=f.apply(this,arguments);
  if(MNO.cam&&ui==='play'){const c=MNO.cam;camera.position.set(c.x,c.y,c.z);camera.rotation.set(c.pitch||0,c.yaw,0,'YXZ');if(Math.abs(camera.fov-c.fov)>0.01){camera.fov=c.fov;camera.updateProjectionMatrix();}}
  const h=MNO.hand;if(h){const a=player.yaw;h.g.position.set(player.x-Math.sin(a)*0.8,player.camY-0.72,player.z-Math.cos(a)*0.8);h.g.rotation.y=a;h.g.visible=ui==='play';}
  return r;};}
// el recuadro de abajo: qué pasa, qué hacer y botones (también para el dedo)
function mnoHud(html,btns){let d=MNO.hud;if(!html){if(d)d.remove();MNO.hud=null;MNO.hudK='';return;}
  if(!d){d=document.createElement('div');d.id='mnoHud';document.body.appendChild(d);MNO.hud=d;}
  const key=html+'|'+(btns||[]).map(b=>b[0]).join('|');if(key===MNO.hudK)return;MNO.hudK=key;d.innerHTML='<div class="mt">'+html+'</div>';
  const w=document.createElement('div');w.className='mb';for(const[t,fn,hold]of btns||[]){const b=document.createElement('button');b.type='button';b.innerHTML=t;
    if(hold){b.onpointerdown=e=>{e.preventDefault();MNO.k[hold]=true;};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{MNO.k[hold]=false;};}else b.onclick=e=>{e.preventDefault();b.blur();try{fn();}catch(x){mnoErr('botón',x);}};w.appendChild(b);}
  d.appendChild(w);}
function mnoSay(t){MNO.msg=t;MNO.msgT=performance.now();}
const mnoMsg=()=>MNO.msg&&performance.now()-MNO.msgT<7000?'<br><i>'+MNO.msg+'</i>':'';
function mnoStars(n){return '★★★'.slice(0,n)+'☆☆☆'.slice(0,3-n);}
function mnoStart(k){if(!MNO.on)return;const P=MNO.site[k];if(!P){toast('Este trabajo no está disponible aquí.');return;}
  if(Math.hypot(player.x-P.x,player.z-P.z)>60){toast('<span class="label">'+MNO_T[k].t+'</span><br>Vuelve con '+P.who+' para hacer el trabajo.');return;}
  if(MNO.act)mnoStop();try{if(MOUNT.riding)dismount();}catch(e){}MNO.act=k;MNO.msg='';MNO.k={};try{nlog('trabajo_empieza',k);}catch(e){}MNO_A[k].start();}
function mnoStop(quit){const k=MNO.act;if(!k)return;MNO.act=null;mnoClear();mnoHud('');try{MNO_A[k].stop(quit);}catch(e){mnoErr('parar',e);}MNO.S=null;if(quit)toast('<span class="label">'+MNO_T[k].t+'</span><br>Lo dejas para otro momento. Vuelve a hablar con '+MNO.site[k].who+' cuando quieras.');}
// el final: estrellas, lo que ha pasado y por qué; con dos o más, el trabajo está hecho y la misión avanza
function mnoEnd(k,st,html,src,after){const z=mnoZ(),q=z[k]||(z[k]={n:0,best:0});q.n++;const up=Math.max(0,st-q.best);q.best=Math.max(q.best,st);MNO.done++;save();try{nlog('trabajo_termina',k+' · '+st+' de 3');}catch(e){}
  const M=miAct&&miAct(),mine=M&&M.id===MNO_T[k].mis&&miStep()&&miStep().k==='mno';const ok=st>=1;
  const B=[];if(ok)B.push([mine?'Trabajo hecho':'Seguir',()=>{closeDialog();if(up){qAdd('lo',up,MNO_T[k].t);cyPay(up*2,MNO_T[k].t);}if(mine)setTimeout(miNext,250);}]);
  B.push([ok?'Repetirlo, para hacerlo mejor':'Volver a intentarlo',()=>{closeDialog();setTimeout(()=>mnoStart(k),120);}]);if(!ok)B.push(['Dejarlo',()=>closeDialog()]);
  vmS('✋',MNO_T[k].t,mnoStars(st),html+hjSrc(src),B);if(after)try{after();}catch(e){mnoErr('final',e);}}
if(MNO.on){
  tecla('trabajo',63,'keydown',e=>{if(!MNO.act||ui!=='play'||(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)))return;const A=MNO_A[MNO.act];
    if(e.code==='Escape'&&MNO.cam){e.preventDefault();e.stopImmediatePropagation();mnoStop(true);return;}
    const L=e.code==='KeyA'||e.code==='ArrowLeft',R_=e.code==='KeyD'||e.code==='ArrowRight';
    if(MNO.cam){if(L||R_||/^(KeyW|KeyS|ArrowUp|ArrowDown|KeyE|Space|KeyV|KeyH|KeyX)$/.test(e.code)){e.preventDefault();e.stopImmediatePropagation();if(L)MNO.k.l=true;if(R_)MNO.k.r=true;if((e.code==='KeyE'||e.code==='Space')&&!e.repeat)A.ok&&A.ok();}return;}
    const m=/^Digit([1-3])$/.exec(e.code);if(m&&A.num&&A.num(+m[1])){e.preventDefault();e.stopImmediatePropagation();}},true);
  tecla('trabajo',63,'keyup',e=>{if(e.code==='KeyA'||e.code==='ArrowLeft')MNO.k.l=false;if(e.code==='KeyD'||e.code==='ArrowRight')MNO.k.r=false;},true);
  addEventListener('blur',()=>{MNO.k={};});
  gfHook('502_manos_a_la_obra',function(dt){if(!MNO.act){MNO.ht=(MNO.ht||0)+dt;if(MNO.ht>1.5){MNO.ht=0;mnoHint();}return;}
    if(MNO.hud)MNO.hud.hidden=ui!=='play';if(ui!=='play')return;const P=MNO.site[MNO.act];if(Math.hypot(player.x-P.x,player.z-P.z)>95){mnoStop(true);return;}
    try{if(MNO.bot)MNO_A[MNO.act].bot(dt);if(MNO.act)MNO_A[MNO.act].tick(dt);}catch(e){mnoErr(MNO.act,e);mnoStop();}});
  const s=document.createElement('style');s.textContent='#mnoHud{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);z-index:24;max-width:min(620px,92vw);background:rgba(20,14,10,.86);color:#f1e6d2;border:1px solid #8a5a3a;border-radius:8px;padding:9px 14px;text-align:center;font:1rem/1.45 Alegreya,Georgia,serif}#mnoHud .mb{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}#mnoHud .mb:not(:empty){margin-top:7px}#mnoHud button{font:inherit;font-size:.95rem;padding:5px 13px;border-radius:6px;border:1px solid #b5723f;background:#3a2519;color:#f6ead6;cursor:pointer;touch-action:none;user-select:none}#mnoHud button:hover,#mnoHud button:focus-visible{background:#5a3623}#mnoHud b{color:#f0c890}#mnoHud .sw{display:inline-block;width:1.1em;height:1.1em;border-radius:50%;vertical-align:-.2em;margin:0 4px;border:1px solid rgba(255,255,255,.4)}@media (max-height:520px){#mnoHud{bottom:8px;padding:4px 10px;font-size:.8rem;line-height:1.3;max-width:min(430px,60vw)}#mnoHud button{font-size:.8rem;padding:5px 10px}#mnoHud .mb:not(:empty){margin-top:4px}}';document.head.appendChild(s);}
// al llegar por primera vez cerca de un trabajo sin hacer: un aviso y una baliza hasta que te acercas
function mnoHint(){if(!state||ui!=='play')return;const z=mnoZ();for(const k in MNO.site){const P=MNO.site[k],d=Math.hypot(player.x-P.x,player.z-P.z);
  if(MNO.bk===k&&(d<9||d>420)){qjBeaconOff('mno');MNO.bk=null;}if(z[k]&&(z[k].n||z[k].h)||d>300)continue;z[k]=Object.assign({n:0,best:0},z[k],{h:1});if(d>9){qjBeacon('mno',P.x,P.z,'#ffd27a');MNO.bk=k;}
  toast('<span class="label">¡Buscan a alguien con buenas manos!</span><br>'+P.hint);save();}}

const MNO_A={};
// ---------------------------------------------------------------- 1 · LA GROMA (Mutina)
MNO_A.groma={
 start(){const P=MNO.site.groma,S=MNO.S={st:'walk0',O:P.O,t:0,g:null,pole:[],lines:[]};S.M=[P.O[0]+58,P.O[1]];S.marks=[];
  S.metaM=this.pole(S.M,'#a8392b');S.helper=MNO.P.groma;S.h0=[S.helper.g.position.x,S.helper.g.position.z];this.site(P.O,'Plantar la groma aquí');
  mnoHud('<b>1. La esquina.</b> Planta la groma sobre la piedra marcada (la luz).',[['Dejarlo',()=>mnoStop(true)]]);},
 stop(){const S=MNO.S;if(!S)return;mnoDrop(S.g);mnoDrop(S.metaM);if(!S.keep){S.marks.forEach(mnoDrop);}else MNO.groKeep=S.marks;if(S.hp)mnoDrop(S.hp);try{const h=S.helper;h.g.position.set(S.h0[0],terrainH(S.h0[0],S.h0[1]),S.h0[1]);}catch(e){}if(S.lb)try{S.helper.o.off=0;}catch(e){}},
 pole(p,c){const g=mnoGrp(p[0],terrainH(p[0],p[1]),p[1],0);mnoCyl(g,0.05,0.05,3,'#e8dcc0',0,1.5,0);mnoCyl(g,0.056,0.056,0.45,c,0,2.75,0);mnoCyl(g,0.056,0.056,0.3,c,0,1.7,0);return g;},
 site(p,name){qjBeacon('mno',p[0],p[1],'#ffd27a');MNO.S.spot=mnoSpot(p[0],p[1],'gro',name,2.4);},
 groma(p){const g=mnoGrp(p[0],terrainH(p[0],p[1]),p[1],0),c=new THREE.Group();mnoCyl(g,0.022,0.03,2.1,'#7a5a3c',0.17,1.05,0.17);mnoBox(g,0.25,0.03,0.04,'#6a6258',0.085,2.12,0.085,0,Math.PI/4);mnoCyl(g,0.12,0.12,0.06,'#cfc6b4',0,0.03,0);
  c.position.y=2.12;g.add(c);for(const r of[0,Math.PI/2])mnoBox(c,0.035,0.035,0.92,'#6a6258',0,0,0,0,r);const W=[];
  for(let k=0;k<4;k++){const a=k*Math.PI/2,h=new THREE.Group();h.position.set(Math.sin(a)*0.45,0,Math.cos(a)*0.45);c.add(h);mnoCyl(h,0.0016,0.0016,0.9,'#f4ead0',0,-0.45,0,0,0,0,5).castShadow=false;mnoAdd(h,new THREE.ConeGeometry(0.02,0.07,8),'#8a6a2e',0,-0.93,0,Math.PI);W.push(h);}
  g.userData.c=c;g.userData.W=W;return g;},
 act(){const S=MNO.S;if(S.st==='walk0'||S.st==='walk1'){mnoUnspot(S.spot);qjBeaconOff('mno');const p=S.at=S.st==='walk0'?S.O:S.P1;if(S.g)mnoDrop(S.g);S.g=this.groma(p);try{sfxKnock(0.3);}catch(e){}
   const to=S.st==='walk0'?S.M:S.O;S.true=Math.atan2(-(to[0]-p[0]),-(to[1]-p[1]));S.a=S.true+(Math.random()<0.5?-1:1)*(0.07+Math.random()*0.06);S.st=S.st==='walk0'?'ori0':'ori1';S.v=0;this.helperTo(null);}},
 helperTo(p){const S=MNO.S,h=S.helper;S.hide=!p;if(p){h.g.position.set(p[0],terrainH(p[0],p[1]),p[1]);h.o.x=p[0];h.o.z=p[1];if(!S.hp)S.hp=this.pole(p,'#2f5f7a');S.hp.position.set(p[0],terrainH(p[0],p[1]),p[1]);h.g.rotation.y=Math.atan2(S.at[0]-p[0],S.at[1]-p[1]);}},
 // mira a lo largo de los dos hilos: la cámara va detrás del más cercano
 tick(dt){const S=MNO.S;S.t+=dt;if(!/^(ori|sig)/.test(S.st))return;const W=S.wind=this.wind(S.t),c=S.g.userData.c,k=(MNO.k.r?1:0)-(MNO.k.l?1:0);
  S.v=k?Math.min(1,((S.v||0)*k>0?Math.abs(S.v):0)+dt*0.9)*k:0;
  if(S.st[0]==='o'){S.a-=S.v*S.v*Math.sign(S.v)*0.12*dt+k*0.006*dt;S.see=S.a;}
  else{S.q=S.q||[];S.q.push([S.t,k]);while(S.q.length&&S.q[0][0]<S.t-0.35)S.cmd=S.q.shift()[1];S.hv=(S.hv||0)+((S.cmd||0)*0.95-(S.hv||0))*Math.min(1,dt*3);S.u+=S.hv*dt;const p=groAt(S.at,S.see,GRO_A,S.u);this.helperTo(p);}
  c.rotation.y=S.a;S.g.userData.W.forEach((h,i)=>{h.rotation.z=W*(1+i*0.13);h.rotation.x=W*0.4;});
  const f=groF(S.see),y=S.g.position.y+1.62;mnoCam({x:S.at[0]-f[0]*1.35,y,z:S.at[1]-f[1]*1.35,yaw:S.see,pitch:-0.004,fov:20});
  player.x=S.at[0]-f[0]*1.5;player.z=S.at[1]-f[1]*1.5;player.yaw=S.see;player.pitch=0;
  const w=Math.abs(this.amp(S.t));const aire=w>0.02?'<span style="color:#e8a07a">racha de viento: los hilos bailan, espera</span>':'<span style="color:#a8c890">el aire está en calma</span>';
  const B=[['◀ (A)',null,'l'],['¡Ahí! (E)',()=>this.ok()],['(D) ▶',null,'r'],['Dejarlo',()=>mnoStop(true)]];
  mnoHud((S.st==='ori0'?'<b>2. Orienta la cruz.</b> Gírala hasta que los dos hilos, uno detrás de otro, tapen el jalón rojo del fondo.':S.st==='ori1'?'<b>4. Desde la segunda esquina,</b> vuelve a orientar la cruz: los hilos tienen que tapar el jalón de la primera.':
    '<b>'+(S.st==='sig0'?'3':'5')+'. El ángulo recto.</b> Miras por el otro brazo. Haz señas al ayudante para que se mueva hasta que los hilos tapen su jalón. Tarda un poco en verte y en pararse.')+'<br>'+aire+mnoMsg(),B);},
 amp(t){const g=Math.max(0,Math.sin(t*0.42)+Math.sin(t*0.27+1.3)*0.7-0.35);return 0.0025+0.05*g*g;},
 wind(t){return this.amp(t)*(Math.sin(t*3.9)+0.4*Math.sin(t*6.1+1))/1.4;},
 mark(p){const g=this.pole(p,'#a8392b');mnoBox(g,0.4,0.5,0.4,'#cfc6b4',0,0.2,0);MNO.S.marks.push(g);try{sfxKnock(0.35);}catch(e){}},
 ok(){const S=MNO.S;if(!S||!/^(ori|sig)/.test(S.st))return;
  if(S.st[0]==='o'){if(Math.abs(wrapA(S.a-S.true))>0.03){mnoSay('Todavía no: el jalón está fuera de los hilos.');return;}
    const first=S.st==='ori0';if(first){S.P1=groAt(S.O,S.a,GRO_A,0);}
    S.see=S.a+(first?-1:1)*Math.PI/2;S.u=(Math.random()<0.5?-1:1)*(1.6+Math.random()*1.4);S.hv=0;S.q=[];S.cmd=0;S.st=first?'sig0':'sig1';mnoSay(first?'«Bien. Ahora mira por el otro brazo: ahí tienes el ángulo recto». El ayudante ya ha medido los 120 pies.':'«Otra vez el brazo de al lado. Este es el último jalón».');return;}
  if(Math.abs(S.u)>1.4){mnoSay('El ayudante está muy lejos de los hilos: sigue guiándolo.');return;}
  const p=groAt(S.at,S.see,GRO_A,S.u);this.mark(p);
  if(S.st==='sig0'){S.P3=p;this.mark(S.O);S.st='walk1';mnoCam(null);this.helperTo(null);if(S.hp){mnoDrop(S.hp);S.hp=null;}this.back();this.site(S.P1,'Plantar la groma aquí');
    mnoHud('<b>Vas por la mitad.</b> Camina hasta la segunda esquina (la luz), a 120 pies, y planta allí la groma.',[['Dejarlo',()=>mnoStop(true)]]);}
  else{S.P2=p;this.mark(S.P1);this.finish();}},
 back(){const S=MNO.S;try{S.helper.g.position.set(S.h0[0],terrainH(S.h0[0],S.h0[1]),S.h0[1]);S.helper.o.x=S.h0[0];S.helper.o.z=S.h0[1];}catch(e){}},
 finish(){const S=MNO.S,r=groEnd(S.O,S.P1,S.P2,S.P3);S.keep=r.st>0;const Q=[S.O,S.P1,S.P2,S.P3];   // el surco que marca los cuatro lados
  for(let i=0;i<4;i++){const a=Q[i],b=Q[(i+1)%4],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=6,g=mnoGrp(0,0,0,0);for(let k=0;k<n;k++){const x=a[0]+(b[0]-a[0])*(k+0.5)/n,z=a[1]+(b[1]-a[1])*(k+0.5)/n;mnoBox(g,0.45,0.16,L/n+0.1,'#5a4530',x,terrainH(x,z)+0.03,z,0,Math.atan2(b[0]-a[0],b[1]-a[1]));}S.marks.push(g);}
  if(MNO.groKeep){MNO.groKeep.forEach(mnoDrop);MNO.groKeep=null;}this.back();mnoCam(null);
  const cv='<canvas id="mnoCv" width="420" height="250" style="width:min(320px,80%);display:block;margin:4px auto;background:#d8c9a3;border-radius:6px"></canvas>';
  const html='<p>Falta la prueba: el ayudante tiende la pértiga por el último lado, el que nadie ha medido. Tendrían que salir 120 pies y salen <b>'+r.side.toFixed(1).replace('.',',')+'</b>; las esquinas '+(r.dg<0.1?'están a escuadra':'se desvían '+r.dg.toFixed(1).replace('.',',')+' grados del ángulo recto')+'.</p>'+cv+
   '<p>'+(r.st===3?'«¡Cierra! Si midiéramos así todos los campos de la colonia, el último vecino tendría lo mismo que el primero».':r.st===2?'«Cierra casi del todo. En un actus no se nota; en un campo veinte veces más largo, la linde ya se torcería».':r.st===1?'«Se puede aceptar, pero los errores se suman: mira cuánto se ha abierto en solo cuatro esquinas».':'«Así no cierra. Alguien se quedaría con tierra del vecino. Hay que repetirlo, y con calma: espera a que pare el viento».')+
   '</p><p class="sub">Esto es un actus cuadrado: 120 por 120 pies. Dos hacen una yugada, lo que ara una yunta en un día. A cada colono de Mutina le tocaron cinco yugadas: diez cuadrados como este.</p>';
  const T=r.st;MNO.S=S;const mk=Q;MNO.act='groma';mnoStop();mnoEnd('groma',T,html,'Frontino y los tratados de los agrimensores; Varrón, Sobre el campo I 10 (actus y yugada); Livio XXXIX 55 (los lotes de Mutina). Herón de Alejandría, Dioptra 33, se queja de que el viento mueve los hilos de la groma. Se conserva una groma en Pompeya.',()=>groPlan(mk,r));},
 bot(dt){const S=MNO.S;if(/^walk/.test(S.st)){const p=S.st==='walk0'?S.O:S.P1;player.x=p[0]+1;player.z=p[1]+1;this.act();return;}
  const e=S.st[0]==='o'?wrapA(S.a-S.true):-(S.u+(S.hv||0)/3+(S.q||[]).reduce((n,q)=>n+q[1],0)*dt*0.95);const lim=S.st[0]==='o'?0.0012:0.05;MNO.k.r=e>lim;MNO.k.l=e<-lim;if(Math.abs(e)<=lim&&Math.abs(S.hv||0)<0.03){S.bt=(S.bt||0)+dt;if(S.bt>0.6){S.bt=0;MNO.k={};this.ok();}}else S.bt=0;}};
function groPlan(Q,r){const c=$('mnoCv');if(!c)return;const x=c.getContext('2d'),k=170/GRO_A,ox=125,oy=35,ex=r.st>=2?6:3,T=[[0,0],[GRO_A,0],[GRO_A,GRO_A],[0,GRO_A]];   // el error, exagerado para que se vea
  const P=Q.map((p,i)=>[(T[i][0]+(p[0]-Q[0][0]-T[i][0])*ex)*k+ox,(T[i][1]+(p[1]-Q[0][1]-T[i][1])*ex)*k+oy]);x.setLineDash([5,5]);x.strokeStyle='#7a6a50';x.lineWidth=1.5;x.strokeRect(ox,oy,170,170);x.setLineDash([]);
  x.strokeStyle='#a8392b';x.lineWidth=3;x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.stroke();x.fillStyle='#16100c';for(const p of P){x.beginPath();x.arc(p[0],p[1],4.5,0,TAU);x.fill();}
  x.font='15px Alegreya,Georgia,serif';x.fillText('tu cuadrado (error × '+ex+')',ox+4,oy+200);x.fillStyle='#6a5a40';x.fillText('- - perfecto',8,oy+90);}

// ---------------------------------------------------------------- 2 · LA HORNADA (Corinto, modo Atenas)
const KIL_P={boca:[0,3.1],seca:[-3.6,3.6],verde:[3.6,3.6],tiro:[2.75,-0.4],mira:[-2.6,-0.4]};
function kilBuild(P){const y=terrainH(P.x,P.z),g=mnoGrp(P.x,y,P.z,0),cl='#a5633f';P.g=g;mnoCyl(g,1.75,1.9,0.9,cl,0,0.35,0,0,0,0,18);mnoAdd(g,new THREE.SphereGeometry(1.75,18,9,0,TAU,0,Math.PI/2),cl,0,0.78,0);
  mnoBox(g,0.95,0.95,1.5,cl,0,0.4,2.1);P.fire=mnoAdd(g,new THREE.PlaneGeometry(0.56,0.56),new THREE.MeshBasicMaterial({color:'#1a0c08'}),0,0.42,2.86);P.eye=mnoAdd(g,new THREE.CircleGeometry(0.11,12),new THREE.MeshBasicMaterial({color:'#1a0c08'}),-1.74,1.12,0,0,-Math.PI/2);
  mnoCyl(g,0.42,0.5,0.5,cl,0,2.55,0,0,0,0,12);P.lid=mnoCyl(g,0.5,0.5,0.09,'#6a4a36',0.8,2.68,0,0,0,0.5,12);
  for(const s of[-0.28,0.28])mnoCyl(g,0.035,0.035,2.9,'#6a4a30',2.05,1.3,-0.4+s,0,0,0.5);for(let k=0;k<6;k++)mnoCyl(g,0.028,0.028,0.56,'#6a4a30',2.05+0.62-k*0.24,0.24+k*0.44,-0.4,Math.PI/2);
  for(const[k,c]of[['seca','#a08458'],['verde','#5f7a44']])for(let r=0;r<3;r++)for(let i=0;i<5-r;i++)mnoCyl(g,0.1,0.1,1.3,c,KIL_P[k][0]-0.45+i*0.22+r*0.11,0.1+r*0.19,KIL_P[k][1]+0.7,Math.PI/2);
  mnoBox(g,3.4,0.09,0.55,'#7a5a3c',-0.1,0.72,-3.3);for(const s of[-1.4,1.2])mnoBox(g,0.12,0.7,0.5,'#6a4a30',s,0.35,-3.3);
  const mt=new THREE.MeshLambertMaterial({color:'#e8e4dc',transparent:true,opacity:0,depthWrite:false});P.smM=mt;P.sm=[];for(let i=0;i<9;i++){const m=mnoAdd(g,new THREE.SphereGeometry(0.42,8,6),mt,0,3,0);m.castShadow=false;m.receiveShadow=false;m.visible=false;P.sm.push(m);}
  addCirc(P.x,P.z,2);addBox(P.x,P.z+2.1,1,1.5,0);addBox(P.x-0.1,P.z-3.3,3.4,0.55,0);addCirc(P.x-3.6,P.z+4.3,0.6);addCirc(P.x+3.6,P.z+4.3,0.6);}
const KIL_C={bueno:['#d9c79c','#191512'],rojizo:['#d9c79c','#8a4a30'],gris:['#8d877c','#1d1916'],pasado:['#7c7a66','#4a4a3c'],roto:['#cbb890','#3a2a20']};
function kilVaseMesh(g,x,k,i){const[c0,c1]=KIL_C[k],h=new THREE.Group();h.position.set(x,0.77,-3.3);g.add(h);if(k==='roto'){for(let j=0;j<4;j++)mnoBox(h,0.12,0.03,0.1,j%2?c0:c1,-0.12+j*0.08,0.02,(j%3)*0.06-0.06,0,j,0);return h;}
  const L=(p)=>p.map(q=>new THREE.Vector2(q[0],q[1])),lathe=(p,c)=>mnoAdd(h,new THREE.LatheGeometry(L(p),14),lam(c,{side:THREE.DoubleSide}),0,0,0);
  if(i%2){lathe([[0,0],[0.09,0],[0.07,0.05],[0.16,0.13]],c0);lathe([[0.16,0.13],[0.2,0.24]],c1);lathe([[0.2,0.24],[0.205,0.28]],c0);lathe([[0.205,0.28],[0.22,0.33]],c1);}
  else{lathe([[0,0],[0.07,0],[0.11,0.08]],c1);lathe([[0.11,0.08],[0.15,0.17],[0.15,0.25]],c0);lathe([[0.15,0.25],[0.09,0.34],[0.055,0.38],[0.055,0.46],[0.085,0.49]],c1);}return h;}
MNO_A.horno={
 start(){const P=MNO.site.horno,S=MNO.S={k:kilNew(),sm:0,carry:null,shards:4,read:'',end:0,P};if(P.vs){P.vs.forEach(mnoDrop);P.vs=null;}
  const at=k=>[P.x+KIL_P[k][0],P.z+KIL_P[k][1]];S.sp={};for(const[k,n]of[['seca','Coger leña seca'],['verde','Coger leña verde'],['boca','Echar la leña en la boca'],['tiro','Tapar el tiro'],['mira','Mirar por la mirilla']])S.sp[k]=mnoSpot(...at(k),k,n,1.9);
  mnoSay('«Primero, poca leña: los vasos aún tienen agua dentro y, si los calientas de golpe, revientan».');},
 stop(){const S=MNO.S,P=MNO.site.horno;if(!P||!P.g)return;P.fire.material.color.set('#1a0c08');P.eye.material.color.set('#1a0c08');P.sm.forEach(m=>m.visible=false);P.lid.position.set(0.8,2.68,0);P.lid.rotation.z=0.5;},
 act(a){const S=MNO.S,k=S.k;
  if(a==='seca'||a==='verde'){if(S.carry){mnoSay('Ya llevas un haz en brazos: échalo en la boca.');return;}S.carry=a;const c=a==='seca'?'#a08458':'#5f7a44';mnoHold(a,g=>{for(let i=0;i<5;i++)mnoCyl(g,0.05,0.05,0.75,c,0,(i%2)*0.09,-0.1+i*0.06,0,0,Math.PI/2);if(a==='verde')for(let i=0;i<4;i++)mnoAdd(g,new THREE.SphereGeometry(0.07,6,4),'#6f9a4a',-0.3+i*0.2,0.14,0.05);});try{sfxKnock(0.12);}catch(e){}return;}
  if(a==='boca'){if(!S.carry){mnoSay('Necesitas leña: hay un montón seco a un lado y otro verde al otro.');return;}kilFeed(k,S.carry==='verde');S.fed=(S.fed||0)+1;S.carry=null;mnoHold(null);try{sfxRustle();}catch(e){}return;}
  if(a==='tiro'){k.vent=k.vent?0:1;mnoName(S.sp.tiro,k.vent?'Tapar el tiro':'Destapar el tiro');try{sfxKnock(0.3);}catch(e){}
    mnoSay(k.vent?'Destapas el tiro. El aire vuelve a entrar y la arcilla recupera su color.':k.T<700?'Tapas el tiro, pero el horno está todavía demasiado frío para que esto sirva de algo.':'Tapas el tiro: ya no entra aire. Con leña verde, el humo se queda dentro y todo se vuelve negro.');return;}
  if(a==='mira'){const g=kilGlow(k.T);let t='Por la mirilla se ve <span class="sw" style="background:'+g[2]+'"></span><b>'+g[1]+'</b> ('+g[3]+').';
    if(S.shards>0&&k.T>450){S.shards--;const v=k.V[2],c=v.B>0.6?(v.S>=1?'gris oscuro, con el engobe negro y brillante':'gris oscuro, con el engobe negro pero mate'):v.B>0.25?'a medio cambiar: entre gris y crema':v.S>=1?'clara, con el engobe negro y brillante':k.phase===2?'clara, y el engobe ha perdido el negro':'clara, con el engobe aún rojizo';t+=' Con un gancho sacas un tiesto de prueba: la arcilla está '+c+'. (Quedan '+S.shards+')';}
    S.read=t;S.readT=k.t;return;}},
 tick(dt){const S=MNO.S,k=S.k,P=S.P,sp=k.phase===2?1.7:1;for(let r=dt*sp;r>1e-6;){const d=Math.min(0.1,r);kilStep(k,d);r-=d;}
  const gl=kilGlow(k.T)[2],fl=0.85+0.15*Math.sin(k.t*13)+0.08*Math.sin(k.t*29);P.fire.material.color.set(k.F>0.05?(k.T<480?'#c04a14':gl):gl).multiplyScalar(fl);P.eye.material.color.set(gl);
  const tl=k.vent?[0.8,2.68,0.5]:[0,2.86,0];P.lid.position.x+=(tl[0]-P.lid.position.x)*Math.min(1,dt*6);P.lid.position.y+=(tl[1]-P.lid.position.y)*Math.min(1,dt*6);P.lid.rotation.z+=(tl[2]-P.lid.rotation.z)*Math.min(1,dt*6);
  const steam=k.T<250&&k.F>0.1,dark=k.ox<0;P.smM.color.set(steam?'#f0eee8':dark?'#2c2723':'#a8a29a');P.smM.opacity=steam?0.4:dark?0.55:0.2*Math.min(1,k.F);P.sm.forEach((m,i)=>{const u=(k.t*0.22+i/9)%1;m.visible=true;m.position.set((dark&&!k.vent?Math.sin(i*2.4)*1.1:0)+u*u*1.8,(dark&&!k.vent?1.9:2.9)+u*3.6,Math.cos(i*2.4)*(dark&&!k.vent?0.9:0.1)+u*0.6);m.scale.setScalar(0.4+u*1.5);});
  if(k.crack>=1&&!S.cr){S.cr=1;try{sfxKnock(0.5);}catch(e){}mnoSay('¡Crac! Algún vaso se ha roto: lo has calentado demasiado deprisa.');}
  if(k.phase!==S.ph){S.ph=k.phase;if(k.phase===1)mnoSay('«Ahora, leña verde. Sube el fuego hasta que se vea naranja vivo, y que no llegue al amarillo».');if(k.phase===2)mnoSay('«¡Aire! Ya no eches más leña. Deja que se apague solo y no tengas prisa».');}
  if(k.phase===0&&k.T>=250&&!S.d1){S.d1=1;mnoSay('«Ya no sale vapor blanco: están secos. Ahora sí, aviva el fuego».');}
  if(k.phase===0&&k.T>=800&&!S.d2){S.d2=1;mnoSay('El maestro mira el humo. «Asómate a la mirilla: en cuanto lo veas rojo cereza, tapa el tiro».');}
  const h=Math.floor(k.t*3/60),F=k.F<0.3?'casi apagado':k.F<1.3?'flojo':k.F<2.8?'vivo':k.F<4.2?'muy fuerte':'enorme';
  const fase=k.phase===0?(k.T<250?'<b>Primero, templar.</b> Poca leña seca, hasta que deje de salir vapor blanco.':'<b>Fase 1: con aire.</b> Leña seca y el tiro abierto, hasta el rojo cereza. Entonces, tapa el tiro.'):k.phase===1?'<b>Fase 2: sin aire.</b> Leña verde y el tiro tapado. Cuando el engobe del tiesto salga negro y brillante, destapa.':'<b>Fase 3: otra vez con aire.</b> No eches más leña y espera a que se enfríe.';
  mnoHud(fase+'<br><span style="opacity:.85">hora '+(h+1)+' de la cocción · fuego '+F+' · tiro '+(k.vent?'abierto':'tapado')+'</span>'+(S.read&&k.t-S.readT<14?'<br>'+S.read:'')+mnoMsg(),[['Dejarlo',()=>mnoStop(true)]]);
  if(kilOver(k))this.finish();},
 finish(){const S=MNO.S,k=S.k,P=S.P,R=k.V.map(v=>kilVase(k,v)),n=R.filter(r=>r==='bueno').length,st=n>=6?3:n>=4?2:n>=2?1:0;mnoStop();P.vs=R.map((r,i)=>kilVaseMesh(P.g,-1.5+i*0.56,r,i));
  const N={bueno:'negro brillante sobre arcilla clara',rojizo:'el engobe ha quedado rojizo: le faltó calor cuando no había aire',gris:'la arcilla se ha quedado gris: le faltó aire al final',pasado:'demasiado fuego: arcilla verdosa y engobe apagado',roto:'roto al principio, por calentar deprisa'},C={};for(const r of R)C[r]=(C[r]||0)+1;
  const html='<p>Abrís el horno. De seis vasos, <b>'+(n?n+' '+(n===1?'está perfecto':'están perfectos'):'ninguno está perfecto')+'</b>. Están en el banco, detrás del horno.</p><ul style="margin:4px 0 6px 18px">'+Object.keys(C).map(r=>'<li>'+C[r]+' · '+N[r]+'</li>').join('')+'</ul><canvas id="mnoCv" width="900" height="300" style="width:100%;border-radius:6px;background:#efe4cc" role="img" aria-label="Temperatura del horno a lo largo de la cocción"></canvas>'+
   '<p class="sub">El negro no es pintura: es la misma arcilla, muy fina. Sin aire, el hierro del barro se vuelve negro; si además hace bastante calor, el engobe se cierra como un vidrio y ya no cambia. Al volver el aire, la arcilla porosa se aclara y el engobe sigue negro. La de Corinto sale de color crema; la de Atenas, con más hierro, rojiza.</p>';
  mnoEnd('horno',st,html,'J. V. Noble, The Techniques of Painted Attic Pottery (1988); E. Hasaki, Potters at Work in Ancient Corinth (2021). En las tablillas de barro de Penteskufia (Corinto, siglo VI a.C.) se ven estos hornos, con su escalera y su boca. Las temperaturas son aproximadas y el personaje, inventado: lleva el nombre de un pintor corintio dos siglos anterior.',()=>kilPlot(k));},
 bot(dt){const S=MNO.S,k=S.k,P=S.P;S.bt=(S.bt||0)+dt;if(S.bt<0.5)return;S.bt=0;const go=a=>{player.x=P.x+KIL_P[a][0];player.z=P.z+KIL_P[a][1];this.act(a);};const w=k.phase===0?(k.T<250?0.8:2.4):k.phase===1?3.2:-1;
  if(S.carry){go('boca');return;}if(k.phase===0&&k.T>805){go('tiro');return;}if(k.phase===1&&k.V[0].S>=1.05){go('tiro');return;}if(k.F<w&&k.t-(S.lt||-9)>6){S.lt=k.t;go(k.phase===1?'verde':'seca');}}};
function kilPlot(k){const c=$('mnoCv');if(!c)return;const x=c.getContext('2d'),W=900,H=300,L=k.log,tm=Math.max(60,L[L.length-1][0]),X=t=>60+t/tm*(W-80),Y=T=>H-34-T/1150*(H-54);let i0=0;
  for(let i=1;i<=L.length;i++)if(i===L.length||L[i][3]!==L[i0][3]){const a=X(L[i0][0]),b=X(L[Math.min(i,L.length-1)][0]);x.fillStyle=L[i0][3]?'rgba(222,170,90,.28)':'rgba(40,34,30,.3)';x.fillRect(a,14,b-a,H-48);x.fillStyle='#3a2a1c';x.font='17px Alegreya,Georgia,serif';if(b-a>70)x.fillText(L[i0][3]?'con aire':'sin aire',a+6,32);i0=i;}
  x.strokeStyle='rgba(60,45,30,.35)';x.fillStyle='#4a3a28';x.font='16px Alegreya,Georgia,serif';for(const T of[300,600,900]){x.beginPath();x.moveTo(60,Y(T));x.lineTo(W-20,Y(T));x.stroke();x.fillText(T+' °C',6,Y(T)+5);}
  x.strokeStyle='#b03a1e';x.lineWidth=4;x.beginPath();L.forEach((p,i)=>i?x.lineTo(X(p[0]),Y(p[1])):x.moveTo(X(p[0]),Y(p[1])));x.stroke();x.fillText('horas de cocción: unas '+Math.max(1,Math.round(tm*3/60))+' · máximo '+Math.round(k.maxT/10)*10+' °C',60,H-10);}

// ---------------------------------------------------------------- 3 · LA CARGA (Genua)
const CRG_X=[5.6,-0.9,-6.4],CRG_N=['la proa','el centro','la popa'];   // a lo largo del casco (la proa, hacia +z local)
function crgMesh(g,k,x,y,z){const h=new THREE.Group();h.position.set(x,y,z);g.add(h);
  if(k==='lastre'){for(const[a,b,c,s]of[[-0.2,0.2,0,0.27],[0.22,0.18,0.1,0.25],[0,0.2,-0.24,0.24],[0.03,0.42,0,0.2]])mnoAdd(h,new THREE.DodecahedronGeometry(s),'#8b8880',a,b,c,a*7,b*5,0);}
  else if(k==='tablon')for(let i=0;i<4;i++)mnoBox(h,0.34,0.1,1.9,i%2?'#8a6844':'#7a5a38',-0.18+(i%2)*0.36,0.07+Math.floor(i/2)*0.12,0);
  else if(k==='miel'){mnoCyl(h,0.24,0.17,0.5,'#b8643a',0,0.27,0);mnoCyl(h,0.12,0.2,0.12,'#b8643a',0,0.57,0);mnoCyl(h,0.14,0.14,0.06,'#e8dcc0',0,0.65,0);}
  else if(k==='queso'){mnoCyl(h,0.33,0.26,0.34,'#a8864f',0,0.18,0);for(let i=0;i<3;i++)mnoCyl(h,0.14,0.14,0.09,'#efe2b8',-0.13+i*0.13,0.38,(i%2)*0.12-0.05);}
  else{mnoBox(h,0.72,0.34,0.5,'#8a6a4a',0,0.18,0);for(const s of[-0.2,0.2])mnoBox(h,0.05,0.36,0.52,'#5a4230',s,0.18,0);}
  return h;}
const CRG_H={lastre:0.58,tablon:0.32,miel:0.66,queso:0.44,piel:0.38};
function crgBuild(P){const g=makeShip(P.sx,P.sz,Math.PI/2);P.g=g;const i=SHIPS.findIndex(s=>s.g===g);if(i>=0)SHIPS.splice(i,1);g.userData.chunk=true;g.userData.noMerge=1;g.rotation.order='YXZ';g.position.y=P.y0;
  for(const c of g.children.slice()){if(c.geometry===PGEO.jar)g.remove(c);else if(c.material&&c.material.map===SAIL_TEX)g.remove(c);}   // vela recogida y cubierta vacía
  const f=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,11,8),lam('#e4d8bc'));f.rotation.z=Math.PI/2;f.position.set(0,14,1.75);g.add(f);g.traverse(o=>{if(o.isMesh){o.userData.noMerge=1;o.userData.noInst=1;o.userData.keep=1;}});}
MNO_A.carga={
 start(){const P=MNO.site.carga,S=MNO.S={e:crgNew(),P,carry:null,heel:0,trim:0,vh:0,vt:0,at:-1,ms:{},pile:null,t:0};if(P.cargo)P.cargo.forEach(o=>P.g.remove(o));P.cargo=[];S.pile=mnoGrp(P.px,P.qy,P.pz,0);S.heap=[];
  ['lastre','tablon','miel','queso','piel'].forEach((k,i)=>{const n=CRG_L.filter(q=>q===k).length;for(let j=0;j<n;j++)S.heap.push({k,m:crgMesh(S.pile,k,-4.4+i*2.2,j*CRG_H[k],0),i});});
  S.sp=['lastre','tablon','miel','queso','piel'].map((k,i)=>mnoSpot(P.px-4.4+i*2.2,P.pz+0.9,'cog:'+k,'Coger: '+CRG_T[k].n+' ('+CRG_T[k].w+' libras)',1.7));
  S.st=CRG_X.map((x,i)=>mnoSpot(P.sx+x,P.edge-0.8,'pon:'+i,'Asomarse a '+CRG_N[i],2));mnoSay('«Doce bultos. Quiero el barco derecho, la proa un poco más alta que la popa y lo pesado abajo. Y cuidado con la miel».');},
 stop(){const S=MNO.S;if(!S)return;mnoDrop(S.pile);const P=S.P;if(!S.keep&&P.cargo){P.cargo.forEach(o=>P.g.remove(o));P.cargo=[];}P.g.rotation.set(0,Math.PI/2,0,'YXZ');P.g.position.y=P.y0;},
 act(a){const S=MNO.S,[c,v]=a.split(':');if(c==='cog'){if(S.carry){mnoSay('Ya llevas algo en brazos.');return;}const i=S.e.left.indexOf(v);if(i<0){mnoSay('De esto ya no queda en el muelle.');return;}S.e.left.splice(i,1);
    let h=-1;S.heap.forEach((q,j)=>{if(q.k===v)h=j;});if(h>=0){S.pile.remove(S.heap[h].m);S.heap.splice(h,1);}this.take(v);}
  else{S.at=+v;if(S.carry)this.put(S.at,0);}},
 take(k){MNO.S.carry=k;mnoHold(k,g=>crgMesh(g,k,0,0,0));try{sfxKnock(0.15);}catch(e){}},
 near(){const S=MNO.S,P=S.P;let b=-1,bd=2.6;CRG_X.forEach((x,i)=>{const d=Math.hypot(player.x-P.sx-x,player.z-(P.edge-0.8));if(d<bd){bd=d;b=i;}});return b;},
 put(z,s){const S=MNO.S;if(!S.carry||z<0)return;if(!s){mnoSay('¿A qué banda? Pulsa 1 para la del muelle o 2 para la del mar.');return;}const k=S.carry,r=crgPut(S.e,z,s,k);if(r==='llena'){mnoSay('Ahí ya no caben más: busca otro sitio.');return;}
   const q=S.e.c[crgK(z,s)];let y=2.88;for(let i=0;i<q.length-1;i++)y+=CRG_H[q[i]];const m=crgMesh(S.P.g,k,s*1.15,y,CRG_X[z]);m.userData.cell=crgK(z,s);S.P.cargo.push(m);S.carry=null;mnoHold(null);S.vh+=s*CRG_T[k].w*0.02;try{sfxKnock(0.35);}catch(e){}
   if(r==='rota'){try{sfxSkid();}catch(e){}mnoSay('Se oye un crujido: has puesto '+CRG_T[k].n.toLowerCase()+' encima de la miel, y la jarra se ha rajado.');}},
 out(z,s){const S=MNO.S;if(S.carry||z<0)return;const q=S.e.c[crgK(z,s)];if(!q||!q.length){mnoSay('En esa banda no hay nada que sacar.');return;}const k=q.pop(),K=crgK(z,s);for(let i=S.P.cargo.length-1;i>=0;i--)if(S.P.cargo[i].userData.cell===K){S.P.g.remove(S.P.cargo[i]);S.P.cargo.splice(i,1);break;}this.take(k);},
 num(n){const z=this.near();if(z<0||n>2)return false;const s=n===1?1:-1;if(MNO.S.carry)this.put(z,s);else this.out(z,s);return true;},
 tick(dt){const S=MNO.S,P=S.P,p=crgPhys(S.e);S.t+=dt;S.vh+=((p.heel-S.heel)*3.2-S.vh*1.1)*dt;S.heel+=S.vh*dt;S.vt+=((p.trim-S.trim)*3-S.vt*1.8)*dt;S.trim+=S.vt*dt;
  // la banda del muelle es +x local: al escorar hacia ella baja ese costado
  P.g.rotation.set((-S.trim*1.5+Math.sin(S.t*0.7)*0.25)*Math.PI/180,Math.PI/2,-(S.heel*1.25+Math.sin(S.t*0.9)*0.5)*Math.PI/180,'YXZ');P.g.position.y=P.y0-p.W/1220*0.28+Math.sin(S.t*0.8)*0.05;
  if(Math.abs(S.heel)>11.5&&!S.spill){S.spill=1;try{sfxSplash(true);}catch(e){}const s=S.heel>0?1:-1;let last=null;for(let z=0;z<3;z++)if((S.e.c[crgK(z,s)]||[]).length)last=z;if(last!==null){const k=S.e.c[crgK(last,s)].slice(-1)[0];const c=S.carry;S.carry=null;this.out(last,s);S.carry=c;if(c)mnoHold(c,g=>crgMesh(g,c,0,0,0));else mnoHold(null);S.e.left.push(k);const i=['lastre','tablon','miel','queso','piel'].indexOf(k),n=S.heap.filter(q=>q.k===k).length;S.heap.push({k,m:crgMesh(S.pile,k,-4.4+i*2.2,n*CRG_H[k],0),i});}
    mnoSay('¡El agua entra por la borda! Sacáis a toda prisa un bulto y lo devolvéis al muelle.');}
  if(Math.abs(S.heel)<8)S.spill=0;
  const z=this.near(),a=Math.abs(S.heel),L=S.e.left.length+(S.carry?1:0);
  const es=a<=1.2?'<span style="color:#a8c890">derecho</span>':(a<4?'algo ':a<8?'muy ':'<b style="color:#e8a07a">peligrosamente </b>')+'inclinado hacia '+(S.heel>0?'el muelle':'el mar'),as=S.trim>1.4?'demasiado hundido de popa':S.trim<-0.4?'hundido de proa':'<span style="color:#a8c890">bien de proa a popa</span>',kg=p.W>300?(p.kg>0.43?' · <span style="color:#e8a07a">lo pesado va muy arriba</span>':''):'';
  const B=[];if(z>=0){if(S.carry)B.push(['1 · Banda del muelle',()=>this.put(z,1)],['2 · Banda del mar',()=>this.put(z,-1)]);else B.push(['1 · Sacar de la banda del muelle',()=>this.out(z,1)],['2 · Sacar de la del mar',()=>this.out(z,-1)]);}
  if(!L)B.push(['¡Largad amarras!',()=>this.finish()]);B.push(['Dejarlo',()=>mnoStop(true)]);
  mnoHud((S.carry?'Llevas <b>'+CRG_T[S.carry].n.toLowerCase()+'</b> ('+CRG_T[S.carry].w+' libras). '+(z>=0?'Estás en '+CRG_N[z]+': elige banda.':'Acércate al borde del muelle: proa, centro o popa.'):L?'<b>Quedan '+L+' bultos</b> en el muelle.':'<b>Todo a bordo.</b> Si el barco está a tu gusto, suelta amarras.')+'<br>El barco va '+es+' y '+as+kg+'.'+mnoMsg(),B);},
 finish(){const S=MNO.S,r=crgScore(S.e),p=r.p,ok=[r.h,r.t,r.k,r.b].filter(Boolean).length,st=ok===4?3:ok===3&&Math.abs(p.heel)<3?2:Math.abs(p.heel)<4?1:0;S.keep=true;mnoStop();
  const li=(b,t,f)=>'<li>'+(b?'✔ '+t:'✘ '+f)+'</li>';const html='<p>'+(st===3?'El barco sale derecho y sube bien la primera ola. El patrón, que lo mira todo desde el timón, no dice nada: solo levanta la mano.':st===2?'El barco sale del puerto. Cabecea un poco más de la cuenta, pero llegará.':st===1?'El barco sale despacio, con los remeros mirando la borda de reojo. Navegará, pero con mala mar habrá que tirar carga.':'En cuanto sueltan la primera amarra, el barco se tumba, y el patrón grita que lo aten otra vez. Hay que rehacer la carga.')+'</p><ul style="list-style:none;margin:4px 0;padding:0">'+
   li(r.h,'Derecho: pesa casi lo mismo a cada banda.','Se inclina hacia '+(p.heel>0?'el muelle':'el mar')+': una banda pesa más que la otra.')+li(r.t,'La proa va un poco más alta: corta bien las olas.',p.trim<0?'La proa va hundida: embarcará agua.':'La popa va demasiado hundida: costará gobernarlo.')+li(r.k,'Lo pesado, abajo: si se inclina, vuelve solo.','Hay mucho peso arriba: si se inclina, tarda en volver.')+li(r.b,'La miel ha llegado entera.','Se ha roto '+(S.e.broken>1?'más de una jarra':'una jarra')+' de miel.')+'</ul>'+
   '<p class="sub">Los ligures bajan aquí ganado, pieles y miel, y se llevan aceite y vino de Italia. El lastre de piedra se pone en el fondo cuando la carga pesa poco. En los barcos hundidos que se han encontrado, las ánforas están colocadas en filas, las de arriba encajadas entre las de abajo, para que no se muevan.</p>';
  mnoEnd('carga',st,html,'Estrabón IV 6, 2 (lo que se trae a Genua); Jenofonte, Económico VIII 11-16 (el orden en un barco fenicio); A. Tchernia y otros, L’épave romaine de la Madrague de Giens (1978). Los pesos y las inclinaciones son del juego.');},
 bot(dt){const S=MNO.S,P=S.P;S.bt=(S.bt||0)+dt;if(S.bt<0.35)return;S.bt=0;S.bp=S.bp||[[0,1,'lastre'],[2,-1,'lastre'],[2,1,'lastre'],[0,-1,'tablon'],[1,-1,'tablon'],[1,1,'miel'],[2,1,'miel'],[1,-1,'miel'],[1,1,'queso'],[2,-1,'queso'],[0,1,'piel'],[0,-1,'piel']];
  if(!S.bp.length){this.finish();return;}const[z,s,k]=S.bp[0];if(!S.carry){player.x=P.px;player.z=P.pz+1.4;this.act('cog:'+k);}else{player.x=P.sx+CRG_X[z];player.z=P.edge-0.8;this.num(s>0?1:2);S.bp.shift();}}};

// ---------------------------------------------------------------- los sitios, la gente y las misiones
const mnoAt=k=>MNO.site[k]?[MNO.site[k].x,MNO.site[k].z]:null;
const MNO_MIS=[
 {id:'mno_groma',mode:'roma',cat:'Con tus manos',t:'Un cuadrado de tierra',sub:'Mutina: traza un actus con la groma y comprueba si cierra.',glyph:'✛',who:'Festo, ayudante del agrimensor',
  intro:'«Mi patrón, Lucio Nonio, me ha dejado marcar solo un campo, pero para esto hacen falta dos: uno mira por la groma y el otro sostiene el jalón. ¿Miras tú? Si al final los cuatro lados no cierran, me toca repetirlo».',steps:[{k:'go',at:()=>mnoAt('groma'),r:16,txt:'Ve con Festo, al campo que hay al este de Mutina.'},{k:'mno',act:'groma',txt:'Traza el cuadrado con la groma. Si lo has dejado a medias, habla con Festo.'}],
  end:'Con una cruz, cuatro hilos y paciencia has trazado un ángulo recto en el campo. Así se dividieron miles de campos, y muchos se siguen viendo desde el aire.',src:'Tratados de los agrimensores (Frontino); Livio XXXIX 55.',rew:{q:[['so',1],['lo',1]],c:6}},
 {id:'mno_horno',mode:'atenas',cat:'Con tus manos',t:'Una hornada de vasos',sub:'Corinto: cuece seis vasos y que no se pase ninguno.',glyph:'🔥',who:'Timónidas, alfarero',
  intro:'«Tengo seis vasos dentro y al aprendiz enfermo. La leña está ahí: seca a un lado y verde al otro. El tiro se tapa desde la escalera. No hay manera de medir el calor: hay que mirarlo. ¿Te atreves?»',steps:[{k:'go',at:()=>mnoAt('horno'),r:16,txt:'Ve al horno de Timónidas, en las afueras de Corinto.'},{k:'mno',act:'horno',txt:'Cuece la hornada. Si la has dejado a medias, habla con Timónidas.'}],
  end:'Un alfarero podía perder el trabajo de un mes en una tarde. En un vaso ateniense que se conserva en Múnich se ve un horno con una máscara de sátiro colgada: para espantar la mala suerte.',src:'J. V. Noble (1988); E. Hasaki (2021); hidria de Múnich, Antikensammlungen 1717 (hacia el 510 a.C.).',rew:{q:[['so',1],['ar',1]],c:4}},
 {id:'mno_carga',mode:'roma',cat:'Con tus manos',t:'Que no se tumbe',sub:'Genua: carga un barco para que navegue derecho.',glyph:'⚓',who:'Crescente, patrón de barco',
  intro:'«Zarpo para Ostia con lo que baja del monte: tablones, miel, quesos y pieles, y unas piedras de lastre. Si lo cargo mal, el barco se tumba en la primera ola. Tú trae los bultos y dime dónde los ponemos».',steps:[{k:'go',at:()=>mnoAt('carga'),r:18,txt:'Ve con Crescente, en el muelle de Genua.'},{k:'mno',act:'carga',txt:'Carga el barco. Si lo has dejado a medias, habla con Crescente.'}],
  end:'Cargar un barco es repartir peso: a cada banda lo mismo, la popa un poco más hundida y lo pesado abajo. Una carga que se mueve ha hundido más barcos que muchas tormentas.',src:'Estrabón IV 6, 2; Jenofonte, Económico VIII 11-16.',rew:{q:[['lo',1],['ar',1]],c:6}}];
const MNO_NPC={
 groma:{ic:'✛',name:'Festo',sub:'ayudante del agrimensor',look:{short:true,noHimation:true,chiton:'#a8895a',hair:'#2a1a12'},ya:'«Desde que cerramos aquel campo, mi patrón me deja llevar la groma. ¿Trazamos otro?»'},
 horno:{ic:'🔥',name:'Timónidas',sub:'alfarero de Corinto',look:{chiton:'#8a5a3a',himation:'#6a4a34',hair:'#4a3626',beard:true,short:true,noHimation:true},ya:'«El horno está cargado otra vez. ¿Te encargas del fuego?»'},
 carga:{ic:'⚓',name:'Crescente',sub:'patrón de barco',look:{short:true,noHimation:true,chiton:'#4a6a7a',hair:'#3a2a1a',beard:true},ya:'«Hay otra carga esperando. ¿Me ayudas?»'}};
function mnoSites(){const ro=MODE==='roma';
  if(ro){const I=mnoIsl('groma');if(I&&typeof MUT80!=='undefined'&&MUT80.on){const x=I.x+156,z=I.z+82;MNO.site.groma={x,z,O:[x,z],who:'Festo',np:[x-4,z+8],hint:'En los campos al este de Mutina, el ayudante del agrimensor necesita a alguien que mire por la groma. Busca la luz.'};}
    const J=mnoIsl('carga');if(J&&typeof LGU80!=='undefined'&&LGU80.on){const e=J.z+LGU_C.quay+5,sx=J.x-34;MNO.site.carga={x:sx,z:e-3,sx,sz:e+3.9,edge:e,qy:1.6,y0:-1.75,px:sx+0.5,pz:e-5.2,who:'Crescente',np:[sx-9,e-2.5],hint:'En el muelle de Genua, un patrón tiene el barco vacío y doce bultos en tierra. Busca la luz.'};}}
  else{const I=mnoIsl('horno');if(I&&I.town){let b=null;for(let d=95;d<=240&&!b;d+=12)for(let k=0;k<24&&!b;k++){const a=Math.PI+(k%2?1:-1)*Math.ceil(k/2)*0.18,x=I.town.x+Math.cos(a)*d,z=I.town.z+Math.sin(a)*d,h=terrainH(x,z);if(h<1.5||regionOf(x)!=='corinto')continue;let ok=true;for(let i=-1;i<=1&&ok;i++)for(let j=-1;j<=1&&ok;j++)if(Math.abs(terrainH(x+i*5,z+j*5)-h)>0.55||!isFree(x+i*5,z+j*5,1.5))ok=false;if(ok)b=[x,z];}
      if(b)MNO.site.horno={x:b[0],z:b[1],who:'Timónidas',np:[b[0]-5.5,b[1]+0.5],hint:'En las afueras de Corinto, un alfarero busca a alguien que le vigile el fuego del horno. Busca la luz.'};}}}
if(MNO.on){for(const m of MNO_MIS)try{miDef(m);}catch(e){mnoErr('misión',e);}
  MI_OV.mno=s=>mnoStart(s.act);
  QJ.h.mno=function(a){if(MNO.act&&!a.startsWith('hab:')){MNO_A[MNO.act].act(a);return;}const k=a.slice(4),D=MNO_NPC[k],m=miGet(MNO_T[k].mis),A=miAct(),z=miz();if(!D)return;
    if(MNO.act){hjSay(D.ic,D.name,D.sub,'<p>«Sigue, sigue: te estoy mirando».</p>',[vmBye]);return;}
    const go=()=>{closeDialog();if(A&&A.id===m.id){if(miStep()&&miStep().k==='mno')setTimeout(()=>mnoStart(k),120);else miNext();}else if(A||z.done[m.id])setTimeout(()=>mnoStart(k),120);else miStart(m.id);};   // con otra misión en curso se hace igual, sin tocarla
    hjSay(D.ic,D.name,D.sub,'<p>'+(z.done[m.id]?D.ya:m.intro)+'</p>'+(mnoZ()[k]&&mnoZ()[k].best?'<p class="sub">Tu mejor trabajo: '+mnoStars(mnoZ()[k].best)+'</p>':''),[['Manos a la obra',go],vmBye]);};
  QJ_SETUP.push(['mno',()=>{mnoSites();for(const k in MNO.site)try{const P=MNO.site[k];if(k==='horno')kilBuild(P);if(k==='carga')crgBuild(P);const D=MNO_NPC[k];MNO.P[k]=qjPerson(P.np,D.look,'qj:mno:hab:'+k,D.name,D.sub);}catch(e){mnoErr('sitio '+k,e);}}]);}
function mnoBot(k){MNO.bot=true;mnoStart(k);}
function mnoReport(){if(!MNO.on)return 'Manos a la obra: apagado (?mno=0)';const z=(state&&state.mno)||{};return 'Manos a la obra: '+Object.keys(MNO.site).map(k=>k+' '+((z[k]&&z[k].best)||0)+'/3').join(' · ')+' · '+MNO.done+' hechos ahora'+(MNO.err?' · error: '+MNO.err:'');}
