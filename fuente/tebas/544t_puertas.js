// ============================================================ TEBAS: PUERTAS, UMBRAL Y DOS LEYENDAS DEL MÁS ALLÁ (01/01) · lo que necesita el motor de las cuevas (545)
// El motor de las puertas (204), el del umbral (336) y el de las leyendas (208, 210) se traen función a función (modulos.txt). Aquí va lo que allí es
// griego o romano: quién recibe, qué se dice, el escudo y las dos leyendas: la arena de Sokar (horas cuarta y quinta del Amduat) y Apofis (hora séptima).
// Nadie pelea: se recogen luces, se esquiva y se para con el escudo. Los libros del más allá cuentan el final de Apofis con cuchillos; el juego lo dice y no lo enseña.
const LEY_RA=15,LEY_HZ=-10,LEY_ROOMS=['sokar','apofis'],LEG={},LEG_ORDER=['sokar','apofis'];
const LEY_OG=new THREE.OctahedronGeometry(0.28,1),LEY_OM=new THREE.MeshBasicMaterial({color:'#ffe08a'});
const TLY_N={'Niké':'Tot','Orbes de Niké':'Luces de Ra','El círculo de Niké':'El patio de Tot'};
function leyRo(){return false;}
function leyN(g){return TLY_N[g]||g;}
function int2Setup(){INT2.ready=true;}
function int2Locked(){}
function int2Room(room){if(INT2.rooms[room])return INT2.rooms[room];return LEG[room].build();}
function legTouchBtns(){if(LEY.tb||typeof isTouch==='undefined'||!isTouch)return;const b=document.createElement('button');b.textContent='Escudo';b.style.cssText='position:fixed;z-index:31;right:18px;bottom:190px;width:86px;height:86px;border-radius:50%;border:2px solid #c9a64a;background:rgba(40,30,18,.75);color:#f3e6c8;font:600 14px var(--text,system-ui)';document.body.appendChild(b);
  b.addEventListener('touchstart',e=>{LEY_SH.btn=true;e.preventDefault();});b.addEventListener('touchend',()=>LEY_SH.btn=false);LEY.tb=[b];}
// el escudo egipcio: de madera y piel de vaca con su pelo, recto por abajo y redondo por arriba
function legShieldTick(dt){const S=LEY_SH,want=(S.key||S.mouse||S.btn)&&!S.tired&&legIn()&&LEY.on;S.up=want&&S.st>0;
  if(S.up)S.st=Math.max(0,S.st-0.22*dt);else S.st=Math.min(1,S.st+0.2*dt);if(S.tired&&S.st>0.35)S.tired=false;if(S.st<=0&&S.up){S.up=false;S.tired=true;}
  if(!S.el){const d=document.createElement('div');d.style.cssText='position:fixed;left:30%;bottom:-90px;width:230px;height:330px;margin-left:-115px;z-index:28;pointer-events:none;transition:transform .15s,opacity .15s;opacity:0;transform:translateY(140px)';
    d.innerHTML='<svg viewBox="0 0 100 144" width="100%" height="100%"><path d="M4 142V48C4 18 24 3 50 3s46 15 46 45v94z" fill="#3b2a16"/><path d="M9 138V49C9 23 27 8 50 8s41 15 41 41v89z" fill="#e6d8bc"/><path d="M14 60c12-14 26-6 24 8s-18 20-24 10zM60 26c14-4 26 8 22 20s-20 8-24-2 -4-16 2-18zM52 92c12-8 30 0 30 14s-18 20-28 12-12-20-2-26z" fill="#7a4a2a"/><circle cx="50" cy="52" r="8" fill="#b8863a" stroke="#6a4a1c"/></svg>';document.body.appendChild(d);S.el=d;}
  S.el.style.opacity=S.up?0.92:0;S.el.style.transform=S.up?'translateY(0)':'translateY(140px)';}
tecla('escudo',65,'keydown',e=>{if(!legIn()||ui!=='play'||e.code!=='KeyQ')return;LEY_SH.key=true;e.stopImmediatePropagation();e.preventDefault();},true);
tecla('escudo',65,'keyup',e=>{if(e.code==='KeyQ'&&LEY_SH.key){LEY_SH.key=false;if(legIn())e.stopImmediatePropagation();}},true);
window.addEventListener('mousedown',e=>{if(e.button===2&&legIn()){LEY_SH.mouse=true;e.preventDefault();}},true);
window.addEventListener('mouseup',e=>{if(e.button===2)LEY_SH.mouse=false;},true);
window.addEventListener('contextmenu',e=>{if(legIn())e.preventDefault();},true);
function legStart(){const L=LEG[LEY.kind];leyReset();LEY.orbOk=L.orbOk||null;LEY.GOAL=20;L.reset(LEY.R);LEY.on=true;LEY.grace=2.5;LEY_SH.st=1;LEY_SH.tired=false;legZ(LEY.kind).tries++;save();legTouchBtns();leyHud();
  int2Dlg('𓅝','Tot','Una leyenda: '+L.title(),'<p class="sub">'+(L.aviso||'<b>Esto no es historia: es lo que cuentan los libros del más allá</b> pintados en las tumbas de los reyes.')+' Entras en él como en un sueño, y aquí nadie hace daño a nadie.</p><p><b>Recoge '+(LEY.kind==='ensayo'?8:LEY.GOAL)+' luces de Ra</b>. '+L.rule+'</p><p><b>Escudo:</b> mantén Q o el botón derecho. Para lo que llega de frente, pero se cansa.</p><p><b>Tres golpes</b> y la leyenda te expulsa.</p>'+L.myth);}
function legLose(){LEY.on=false;leyHud();const L=LEG[LEY.kind],z=legZ(LEY.kind);z.best=Math.max(z.best||0,LEY.n);save();
  toast('<span class="label">La leyenda te expulsa</span><br>'+L.lose+' Has reunido '+LEY.n+' luces'+(z.best>LEY.n?' (tu récord: '+z.best+')':'')+'.');INT2.busy=false;int2Leave();}
function legWin(){LEY.on=false;LEY.won=true;leyHud();const L=LEG[LEY.kind],z=legZ(LEY.kind),en=LEY.kind==='ensayo';z.best=LEY.GOAL;const first=!z.won;if(!en)z.won++;if(first&&!en)tvDa('amuleto',1);save();
  for(const s of LEY.shots)scene.remove(s.m);LEY.shots=[];for(const o of LEY.orbs)scene.remove(o.g);LEY.orbs=[];try{sfxCoin();setTimeout(sfxCoin,250);}catch(e){}if(L.end)L.end();
  int2Dlg('𓅝','Tot',en?'Ensayo terminado':L.aviso?'El cuento sigue':'El sol sigue su camino','<p>'+L.win+'</p>'+(en?'':'<p>'+(first?'Tot lo anota en su tablilla y te da un <b>ojo de Horus</b>, «el que está sano».':'Tot lo anota otra vez: van '+z.won+'.')+'</p>'));}
function leyTick(dt){if(!legIn()){if(LEY.on||LEY.shots.length||LEY.orbs.length){LEY.on=false;leyReset();}if(LEY.hud&&!LEY.hud.hidden)leyHud();LEY.started=false;if(LEY_SH.el){LEY_SH.up=false;LEY_SH.el.style.opacity=0;}if(LEY.tb)LEY.tb[0].hidden=true;return;}
  LEY.kind=INT2.in.o.room;LEY.R=INT2.in.R;if(LEY.tb)LEY.tb[0].hidden=false;legTick(dt);}
gfHook('544t_puertas',function(dt){if(!state)return;int2Tick(dt);if(INT2.in||LEY.on||LEY.started||LEY.shots.length)leyTick(Math.min(0.1,dt||0));if(LEY.halos&&INT2.in){const t=performance.now()/1000;for(const s of LEY.halos)s.material.opacity=0.38+0.22*Math.sin(t*2.2);}});
{const f=checkZone;checkZone=function(){if(INT2.in){const k='int_'+INT2.in.o.room;if(curZone!==k){curZone=k;const T=INT2_ZN[INT2.in.o.room];if(T)showZone(T[0],T[1],T[2]);}return;}return f.apply(this,arguments);};}
{const f=wxTick;wxTick=function(){const r=f.apply(this,arguments);if(INT2.in&&WXS){if(WXS.rainM)WXS.rainM.visible=false;if(WXS.snowM)WXS.snowM.visible=false;}return r;};}
// la luz de la Duat: sin sol, la noche que alumbra la barca
{const f=updateSky;updateSky=function(){const r=f.apply(this,arguments);if(legIn()){sun.intensity=0.35;sun.color.set('#ffcf90');hemi.intensity=0.95;hemi.color.set('#8a90c0');hemi.groundColor.set('#6a5030');scene.fog.color.set('#141226');skyMesh.visible=false;STARS.visible=true;if(STARS.material)STARS.material.opacity=0.9;if(scene.background&&scene.background.isColor)scene.background.set('#141226');TLY_L=1;}else if(TLY_L){TLY_L=0;if(!INT2.in)skyMesh.visible=true;}return r;};}
let TLY_L=0;
function tlyCielo(R){const m=new THREE.Mesh(new THREE.SphereGeometry(62,20,12,0,TAU,0,Math.PI/2),new THREE.MeshBasicMaterial({color:'#15132c',side:THREE.BackSide,fog:false}));m.position.y=-0.5;R.g.add(m);const P=[];const r=mulberry32(5);for(let i=0;i<260;i++){const a=r()*TAU,h=0.12+r()*1.35;P.push(Math.cos(a)*Math.cos(h)*60,Math.sin(h)*60,Math.sin(a)*Math.cos(h)*60);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));R.g.add(new THREE.Points(g,new THREE.PointsMaterial({color:'#ffe29a',size:0.7,fog:false})));}
function tlyBarca(R,x,z,a){const b=TME.barca(7,'#d8a838');b.position.set(x,0.1,z);b.rotation.y=a;const na=new THREE.Group();na.position.set(0,0.75,0);b.add(na);box(1,1.5,1.2,lam('#e8c860'),0,0.75,0,na);const s=new THREE.Mesh(new THREE.SphereGeometry(0.42,16,12),new THREE.MeshBasicMaterial({color:'#ffb040'}));s.position.y=2.1;na.add(s);const l=new THREE.PointLight('#ffc070',1.6,40,1);l.position.y=3;b.add(l);R.g.add(b);return b;}

// ============ LA ARENA DE SOKAR (horas cuarta y quinta): olas de arena con un solo paso
LEG.sokar={title:()=>'La arena de Sokar',rule:'De un lado a otro cruzan <b>lomas de arena</b> con un solo paso abierto, marcado por dos llamas: busca el hueco o salta la loma en el último momento. Cada 4 luces vienen más seguidas. A veces sale del montículo <b>un soplo de arena</b>: ese lo para el escudo.',
  lose:'La arena de Sokar te ha cubierto tres veces.',win:'«Veinte luces, y la arena se abre. La barca, que aquí es una serpiente, pasa sobre la caverna de Sokar y el sol no se ha apagado.»',
  myth:'<p class="sub">En el Amduat, «lo que hay en la Duat», la cuarta hora de la noche es Rosetau: un camino de arena en zigzag, sin agua y a oscuras. La barca del sol no puede navegar, se vuelve serpiente y la arrastran con cuerdas; el dios se guía por la voz. En la quinta hora pasa por encima de la caverna de Sokar, un huevo de arena guardado por esfinges. Las lomas que se mueven son una invención del juego.</p>',
  build(){const R=legArena('sokar','#c8a468','#a8854e'),g=R.g;tlyCielo(R);INT2_ZN.sokar=['La arena de Sokar','RA-SECHAU','Amduat · horas cuarta y quinta'];
    for(let i=0;i<26;i++){const a=i/26*TAU,r=LEY_RA+5+(i%4)*5,m=new THREE.Mesh(new THREE.SphereGeometry(1,14,8,0,TAU,0,Math.PI/2),lam(i%2?'#b8935a':'#a07c48'));m.scale.set(6+i%3*2,1.6+i%4*0.8,5);m.position.set(Math.cos(a)*r,-0.1,Math.sin(a)*r);g.add(m);}
    const h=new THREE.Mesh(new THREE.SphereGeometry(1,22,12,0,TAU,0,Math.PI/2),lam('#8a6a3c'));h.scale.set(3.6,3.2,2.6);h.position.set(0,0,-LEY_RA-3);g.add(h);const S=tmDios('horus',{chiton:'#4f8a5c'});S.scale.setScalar(1.7);S.position.set(0,3,-LEY_RA-3);g.add(S);
    for(const s of[-1,1]){const e=new THREE.Group();e.position.set(s*5,0,-LEY_RA-2.5);g.add(e);box(1.1,1,3,lam('#c8a060'),0,0.5,0,e);box(0.8,1.1,0.8,lam('#c8a060'),0,1.5,1.2,e);box(0.5,0.6,0.5,lam('#d8a878'),0,2.3,1.3,e);}
    this.b=tlyBarca(R,-LEY_RA-5,2,0.1);return R;},
  reset(R){const A=this;for(const o of A.olas||[])R.g.remove(o.g);A.olas=[];A.t=1.5;A.n=0;A.s=6;LEY.extra='<span>Lomas: de la '+'izquierda</span>';},
  ola(R){const A=this,k=A.n++%4,v=[[1,0],[0,1],[-1,0],[0,-1]][k],p=(Math.random()-0.5)*18,g=new THREE.Group(),L=[];for(let u=-LEY_RA-1;u<=LEY_RA+1;u+=1.5){if(Math.abs(u-p)<2.7)continue;const m=new THREE.Mesh(A.geo||(A.geo=new THREE.SphereGeometry(1,8,5,0,TAU,0,Math.PI/2)),A.mt||(A.mt=lam('#d8b070')));m.scale.set(v[0]?1.1:1.5,0.9+0.2*Math.sin(u*3),v[0]?1.5:1.1);m.position.set(v[0]?0:u,0,v[0]?u:0);g.add(m);L.push(u);}
    for(const s of[-2.4,2.4]){const f=new THREE.Sprite(new THREE.SpriteMaterial({map:TORCH_TEX,color:'#ffb050',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));f.scale.set(1,1.7,1);f.position.set(v[0]?0:p+s,1.3,v[0]?p+s:0);g.add(f);}
    R.g.add(g);A.olas.push({g,v,p,d:-LEY_RA-2});LEY.extra='<span>Loma desde el '+['oeste','norte','este','sur'][k]+'</span>';legSfx('fire');},
  tick(dt,t,act){const A=this,R=LEY.R,P=player;if(!A.olas)return;if(A.b)A.b.position.y=0.1+Math.sin(t)*0.06;const v=3.4+Math.min(2,LEY.n*0.1);
    for(let i=A.olas.length-1;i>=0;i--){const o=A.olas[i];o.d+=v*dt;o.g.position.set(o.v[0]*o.d,0,o.v[1]*o.d);if(o.d>LEY_RA+2){R.g.remove(o.g);A.olas.splice(i,1);}}
    if(!act)return;A.t-=dt;if(A.t<=0){A.ola(R);A.t=Math.max(3,6.4-Math.floor(LEY.n/4)*0.7);}
    if(LEY.n>=4&&(A.s-=dt)<=0){A.s=4.6-Math.min(2,LEY.n*0.1);const f=new THREE.Vector3(R.X,R.Y+3,R.Z-LEY_RA-1),to=new THREE.Vector3(P.x+LEY.pv.x*0.8,P.feet+1,P.z+LEY.pv.z*0.8),T=f.distanceTo(to)/9;legSfx('spit');legShot(new THREE.Mesh(A.sg||(A.sg=new THREE.SphereGeometry(0.42,9,7)),A.sm||(A.sm=new THREE.MeshBasicMaterial({color:'#f0cc80'}))),f,to.sub(f).divideScalar(T).add(new THREE.Vector3(0,0.75*T,0)),{g:1.5,r:0.6});}},
  hitTest(P){const R=LEY.R,x=P.x-R.X,z=P.z-R.Z;if(P.feet-R.Y>0.65)return false;return(this.olas||[]).some(o=>{const a=o.v[0]?x*o.v[0]:z*o.v[1],b=o.v[0]?z:x;return Math.abs(a-o.d)<0.95&&Math.abs(b-o.p)>2.5;});},
  end(){for(const o of this.olas||[])LEY.R.g.remove(o.g);this.olas=[];}};
// ============ APOFIS (hora séptima): la serpiente que se bebe el río
LEG.apofis={title:()=>'Apofis, la serpiente de la noche',rule:'Apofis rodea la arena. Cuando <b>levanta la cabeza y se encienden sus ojos</b>, una franja roja marca por dónde va a cruzar: sal de ella. Entre una vez y otra escupe <b>bocados de noche</b>, que para el escudo. Cada 4 luces se da más prisa.',
  lose:'Apofis te ha apagado la luz tres veces.',win:'«Veinte luces. Isis ha dicho las palabras, Seth ha echado las cuerdas, y la serpiente se queda quieta en el banco de arena. Mañana por la noche volverá: por eso mañana volveremos.»',
  myth:'<p class="sub">En la séptima hora del Amduat, Apofis se ha bebido el agua y la barca del sol está varada. «Su voz guía a los dioses hacia él», dice el texto. Isis y «el mago mayor» lo detienen con palabras; otros lo atan. Los libros lo pintan atravesado por cuchillos, porque escribir una cosa era hacerla; no muere nunca: el combate se repite cada noche. En los templos se leía contra él un libro entero, que se conservará en un papiro del siglo IV a.C.</p>',
  build(){const R=legArena('apofis','#9a8258','#3a4a5a'),g=R.g;tlyCielo(R);INT2_ZN.apofis=['El banco de arena de Apofis','AAPEP','Amduat · hora séptima'];
    const ag=new THREE.Mesh(new THREE.RingGeometry(LEY_RA+2,55,40),new THREE.MeshPhongMaterial({color:'#1c3048',shininess:80}));ag.rotation.x=-Math.PI/2;ag.position.y=0.03;g.add(ag);
    tlyBarca(R,0,-LEY_RA-5,Math.PI/2);for(const[x,d]of[[-2.4,'isis'],[2.4,'seth']]){const p=tmDios(d);p.position.set(x,0.6,-LEY_RA-5);g.add(p);}
    return R;},
  mk(R){const A=this,g=R.g;
    const n=46,M=A.M=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshPhongMaterial({color:'#ffffff',shininess:40}),n);M.frustumCulled=false;const c=new THREE.Color();for(let i=0;i<n;i++)M.setColorAt(i,c.set(i%5===4?'#c87a3a':i%5===3?'#b89a50':'#5a3040'));g.add(M);
    const h=A.H=new THREE.Group();const E=(r,c2,x,y,z,s)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,12,9),c2.isMaterial?c2:lam(c2));m.position.set(x,y,z);if(s)m.scale.set(s[0],s[1],s[2]);h.add(m);return m;};E(1.15,'#6a3446',0,0,0,[1,0.7,1.35]);E(0.75,'#8a4a50',0,-0.15,1.2,[1,0.55,1.1]);A.oj=new THREE.MeshBasicMaterial({color:'#806020'});for(const s of[-1,1])E(0.2,A.oj,s*0.55,0.45,0.9);g.add(h);},
  reset(R){const A=this;if(!A.H||A.RH!==R){A.mk(R);A.RH=R;}A.fin=0;if(A.fr)R.g.remove(A.fr);A.fr=null;A.st='ronda';A.t=4;A.s=3;A.a=-1.2;A.hx=0;A.hz=-LEY_RA-2;A.q=[];LEY.extra='<span>Apofis: ronda</span>';},
  cuerpo(x,y,z){const A=this,Q=A.q;if(!Q.length||Math.hypot(x-Q[0][0],z-Q[0][2])>0.3)Q.unshift([x,y,z]);if(Q.length>240)Q.length=240;const m=A.m4||(A.m4=new THREE.Matrix4()),n=A.M.count;for(let i=0;i<n;i++){const q=Q[Math.min(Q.length-1,i*4+2)]||[x,y,z],s=0.95*(1-i/n*0.8);m.makeScale(s,s*0.85,s);m.setPosition(q[0],Math.max(s*0.6,q[1]-0.2),q[2]);A.M.setMatrixAt(i,m);}A.M.instanceMatrix.needsUpdate=true;},
  tick(dt,t,act){const A=this,R=LEY.R,P=player;if(!A.H||!A.q)return;const px=P.x-R.X,pz=P.z-R.Z,r=LEY_RA+2.2,h=A.H;
    if(A.fin){A.cuerpo(A.hx,0.5,A.hz);h.position.set(A.hx,0.6,A.hz);return;}
    if(A.st==='ronda'){A.a+=dt*(0.42+LEY.n*0.01);A.hx=Math.cos(A.a)*r;A.hz=Math.sin(A.a)*r;const y=0.9+Math.sin(t*2)*0.25;h.position.set(A.hx,y,A.hz);h.rotation.set(0,Math.atan2(-Math.sin(A.a),Math.cos(A.a)),0);A.cuerpo(A.hx,y,A.hz);
      if(act){A.t-=dt;if((A.s-=dt)<=0&&A.t>0.8){A.s=Math.max(1.5,3-LEY.n*0.07);const f=new THREE.Vector3(R.X+A.hx,R.Y+y+0.4,R.Z+A.hz),to=new THREE.Vector3(P.x+LEY.pv.x*0.7,P.feet+1,P.z+LEY.pv.z*0.7),T=f.distanceTo(to)/9.5;legSfx('spit');legShot(new THREE.Mesh(A.sg||(A.sg=new THREE.SphereGeometry(0.34,9,7)),A.sm||(A.sm=new THREE.MeshBasicMaterial({color:'#7a4ac8'}))),f,to.sub(f).divideScalar(T).add(new THREE.Vector3(0,0.75*T,0)),{g:1.5,r:0.55});}
        if(A.t<=0){A.st='avisa';A.t=Math.max(0.85,1.5-LEY.n*0.03);const d=Math.atan2(px-A.hx,pz-A.hz);A.v=[Math.sin(d),Math.cos(d)];A.ya=d;const f=new THREE.Mesh(new THREE.PlaneGeometry(2.8,r*2.2),new THREE.MeshBasicMaterial({color:'#d0402a',transparent:true,opacity:0.4,depthWrite:false}));f.rotation.set(-Math.PI/2,0,d);f.position.set(A.hx+A.v[0]*r*1.05,0.06,A.hz+A.v[1]*r*1.05);R.g.add(f);A.fr=f;A.oj.color.set('#ff3020');legSfx('screech');LEY.extra='<span style="color:#ff9a80">Apofis: va a cruzar</span>';}}}
    else if(A.st==='avisa'){A.t-=dt;h.position.y=Math.min(3,h.position.y+dt*2);h.rotation.y=A.ya;if(A.t<=0){A.st='cruza';A.d=0;legSfx('fire');}}
    else if(A.st==='cruza'){const v=14*dt;A.d+=v;A.hx+=A.v[0]*v;A.hz+=A.v[1]*v;const y=0.75;h.position.set(A.hx,y,A.hz);A.cuerpo(A.hx,y,A.hz);if(Math.hypot(A.hx,A.hz)>r&&A.d>3){A.st='ronda';A.a=Math.atan2(A.hz,A.hx);A.t=Math.max(2.4,5-LEY.n*0.12);R.g.remove(A.fr);A.fr=null;A.oj.color.set('#806020');LEY.extra='<span>Apofis: ronda</span>';}}},
  hitTest(P){const A=this,R=LEY.R;if(A.st!=='cruza'||P.feet-R.Y>1.7)return false;const x=P.x-R.X,z=P.z-R.Z;for(let i=0;i<Math.min(A.q.length,26);i+=2)if(Math.hypot(A.q[i][0]-x,A.q[i][2]-z)<1.25)return true;return false;},
  end(){this.fin=1;if(this.fr)LEY.R.g.remove(this.fr);this.fr=null;}};
