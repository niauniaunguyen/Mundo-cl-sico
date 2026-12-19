// ============================================================ OPTIMIZACIÓN U (19/12): lo que quedaba de la revisión de la v453, medido antes de tocar
// Medido sin pantalla en el Ágora (20 s quieto tras arrancar y 20 s corriendo), contando llamadas con su origen:
//  · cajas (Box3.setFromObject): 5.153 en 20 s quieto, 4.844 de ellas desde cullRegister (113), y 3.451 corriendo. En three.js r128
//    setFromObject recorre TODOS los vértices de cada pieza (aquí hay mallas fundidas de decenas de miles).
//  · compilaciones (renderer.compile): 114 en 20 s corriendo, todas desde pscOne (420).
//  · rótulos (labelSprite): 69 en 20 s corriendo (47 de objetos que nacen ocultos); cada uno, un lienzo de 512-1024 × 128 y su textura.
//  · subidas de texturas (texImage2D): ~12 por imagen corriendo.
// Lo que se hace (cada parte con su interruptor; ?o12=0 o ?nuevo=0 lo apaga todo):
//  O1 grupos de la escena: NO se toca. Medido: de ~680 recolocaciones forzadas por imagen corriendo, casi todas son hijos de gente que
//     se movió (387 ya salta los grupos quietos); recolocarlos es trabajo necesario, quitarlo dejaría brazos y cabezas atrás.
//  O2 (?om=0) fusión de destinos lejanos (320): solo cuando estás quieto o en un menú, para que su tirón no caiga mientras andas.
//  O3 (?op=0) preparación de sombreadores (420): antes de compilar se vuelve a mirar si el material ya tiene programa (lo habrá
//     dibujado otro mientras esperaba en la cola).
//  O4 (?ob=0) cajas: para piezas de más de 3.000 vértices, la caja sale de la caja de su forma (calculada una vez) girada con la pieza.
//  O5 (?os=0) humo de las cocinas (342): las bocanadas se reutilizan (antes, un material nuevo por bocanada y tirarlo al acabar) y la
//     búsqueda de chimeneas ya no copia una matriz por cada casa.
//  O6 (?ol=0) rótulos: el lienzo y la textura se hacen la primera vez que el rótulo se va a ver; los que nunca se ven no cuestan.
//  O7 (?ok=0) esqueletos: a más de 30 m la textura de huesos se sube 1 imagen de cada 2, y a más de 60 m 1 de cada 3.
//  O8 gente que camina: NO se toca. Medido: sus copias ya se suben por tramos (mdwRange, 335) y no aparecen entre las subidas grandes;
//     las que sí salen (311 al partir casillas) se moderan con O9.
//  O9 (?of=0) corriendo o a caballo: lo que no corre prisa (partir casillas de 311, preparar sombreadores lejanos, hacer rótulos) va
//     más despacio, para que la imagen no se trabe mientras el mundo pasa deprisa.
// O10 (?ol=0, con O6) los lienzos de los rótulos se dibujan repartidos (dos por imagen como mucho, uno corriendo), en vez de todos
//     de golpe al crear el objeto. No se usa OffscreenCanvas en un hilo aparte: las fuentes del rótulo (Marcellus, Alegreya) tendrían
//     que cargarse otra vez allí, y las imágenes de los modelos ya se descodifican fuera del hilo principal (ImageBitmapLoader).
// Prefijo o12.
const O12_OFF=/[?&](o12|nuevo)=0/.test(location.search);
const O12={err:'',spd:0,lx:0,lz:0,lt:0,fast:false,calmT:0,memT:0,n:{box:0,boxF:0,psc:0,pscSkip:0,memRun:0,memWait:0,lbl:0,lblReal:0,skel:0,skelSkip:0,smoke:0,smokeNew:0,cb3Skip:0,qsSave:0,wSkip:0}};
function o12E(e){if(!O12.err)O12.err=String(e&&e.message||e).slice(0,140);try{console.warn('o12',e);}catch(_){}}
function o12On(k){return !O12_OFF&&!new RegExp('[?&]'+k+'=0').test(location.search);}
// velocidad del jugador (m/s, suavizada) y tiempo seguido quieto
gfHook('458-spd',function(){const now=performance.now();if(now-O12.lt<250)return;const dt=Math.min(1,(now-O12.lt)/1000);O12.lt=now;if(typeof player==='undefined')return;
  const d=Math.hypot(player.x-O12.lx,player.z-O12.lz);O12.lx=player.x;O12.lz=player.z;const v=d<80?d/dt:0;O12.spd=O12.spd*0.6+v*0.4;O12.fast=O12.spd>5.5;
  if(O12.spd<1.2)O12.calmT+=dt;else O12.calmT=0;});

// ---------------------------------------------------------------- O4 cajas
if(o12On('ob')){const P=THREE.Box3.prototype,orig=P.setFromObject,_b=new THREE.Box3();
  const big=o=>{let n=0;o.traverse(c=>{const g=c.geometry;if(g&&g.attributes&&g.attributes.position)n+=g.attributes.position.count;});return n>3000;};
  P.setFromObject=function(o){O12.n.box++;if(!big(o))return orig.call(this,o);O12.n.boxF++;o.updateWorldMatrix(false,true);this.makeEmpty();
    o.traverse(c=>{const g=c.geometry;if(!g||!g.attributes||!g.attributes.position)return;if(!g.boundingBox)g.computeBoundingBox();if(g.boundingBox.isEmpty())return;_b.copy(g.boundingBox).applyMatrix4(c.matrixWorld);this.union(_b);});return this;};}

// ---------------------------------------------------------------- O3 sombreadores
if(o12On('op')&&typeof pscOne==='function'){const f=pscOne;pscOne=function(o){try{const M=o.material,L=Array.isArray(M)?M:[M];let need=false;
    for(const m of L){if(!m||!m.isMaterial)continue;const P=renderer.properties.get(m);if(!P.programs||P.programs.size===0){need=true;break;}}
    if(!need){O12.n.pscSkip++;return;}}catch(e){}O12.n.psc++;return f.apply(this,arguments);};}
// O9: lo lejano de la cola de sombreadores espera mientras vas deprisa
if(o12On('of')&&typeof PSC!=='undefined'){gfHook('458-pscf',function(){if(!O12.fast||!PSC.far||!PSC.far.length)return;if(!PSC.o12far)PSC.o12far=[];while(PSC.far.length)PSC.o12far.push(PSC.far.pop());});
  gfHook('458-pscf2',function(){if(O12.fast||!PSC.o12far||!PSC.o12far.length)return;while(PSC.o12far.length)PSC.far.push(PSC.o12far.pop());});}

// ---------------------------------------------------------------- O2 fusión de destinos
if(o12On('om')&&typeof memfTick==='function'){const f=memfTick;memfTick=function(dt){O12.memT+=dt||0;
  const calm=(typeof ui!=='undefined'&&ui!=='play')||O12.calmT>2.5||(O12.memT>60&&O12.spd<3);
  if(!calm){O12.n.memWait++;return;}const n0=typeof MEMF!=='undefined'?MEMF.n:0;const r=f.apply(this,arguments);if(typeof MEMF!=='undefined'&&MEMF.n>n0){O12.n.memRun++;O12.memT=0;}return r;};}

// ---------------------------------------------------------------- O9: partir casillas (311) más despacio corriendo
if(o12On('of')&&typeof cb3SplitTick==='function'){const f=cb3SplitTick;let last=0;cb3SplitTick=function(){if(O12.fast){const now=performance.now();if(now-last<1500){O12.n.cb3Skip++;return;}last=now;}return f.apply(this,arguments);};}

// ---------------------------------------------------------------- O5 humo de las cocinas
if(o12On('os')&&typeof g10SmokeTick==='function'&&typeof G10!=='undefined'){const POOL=[],M=new THREE.Matrix4(),v=new THREE.Vector3(),sv=new THREE.Vector3();
  const get=()=>{let p=null;for(const q of POOL)if(!q.on){p=q;break;}if(!p){if(POOL.length>=64)return null;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:HALO_TEX,color:'#6e6862',transparent:true,opacity:0,depthWrite:false}));s.visible=false;s.userData.noCull=1;p={s,on:false};POOL.push(p);O12.n.smokeNew++;}
    if(!p.s.parent)scene.add(p.s);p.on=true;p.s.visible=true;return p;};
  g10SmokeTick=function(dt){const L=G10.smoke;for(let i=L.length-1;i>=0;i--){const o=L[i];o.t+=dt;const k=o.t/o.life;if(k>=1){if(o.p){o.p.on=false;o.s.visible=false;}else{scene.remove(o.s);o.s.material.dispose();}L.splice(i,1);continue;}
      o.s.position.y=o.y+k*9;o.s.position.x=o.x+k*2.5;const sc=1.2+k*4;o.s.scale.set(sc,sc,1);o.s.material.opacity=0.3*Math.sin(Math.PI*Math.min(1,k*1.3));}
    G10.smT-=dt;if(G10.smT>0)return;G10.smT=0.5;if(player.x>8000)return;const meal=g10Meal();if(!meal||L.length>60)return;
    if(!G10.hs||Math.hypot(player.x-G10.hx,player.z-G10.hz)>40){G10.hx=player.x;G10.hz=player.z;const C=[];let src=0,nn=0;
      try{for(const im of scene.children){if(!im.isInstancedMesh||im.userData.veg||!im.visible)continue;const g=im.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,hh=bb.max.y-bb.min.y,w1=Math.min(bb.max.x-bb.min.x,bb.max.z-bb.min.z),w2=Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z);if(hh<1.8||hh>14||w1<2||w2<4)continue;
        const bs=im.userData.chunk&&im.geometry.boundingSphere;if(bs&&Math.hypot(bs.center.x-player.x,bs.center.z-player.z)>bs.radius+200)continue;
        for(let i=0;i<im.count;i++){src++;im.getMatrixAt(i,M);v.setFromMatrixPosition(M);const d=Math.hypot(v.x-player.x,v.z-player.z);if(d<=170)nn++;if(d>170||d<12||g10Hash(Math.round(v.x),Math.round(v.z))>0.22)continue;
          sv.setFromMatrixScale(M);C.push({x:v.x,z:v.z,y:v.y+bb.max.y*sv.y-0.3,d});}}}catch(e){}
      C.sort((a,b)=>a.d-b.d);G10.hs=C.slice(0,10);G10.dbg=src+'/'+nn+'/'+C.length+' @'+Math.round(player.x)+','+Math.round(player.z);}
    for(const c of G10.hs){if(Math.random()>0.55*meal)continue;const p=get();if(!p)break;const s=p.s;s.material.opacity=0;s.position.set(c.x,c.y,c.z);s.scale.set(1.2,1.2,1);O12.n.smoke++;
      L.push({s,p,x:c.x+(Math.random()-0.5)*0.6,y:c.y,z:c.z,t:0,life:4+Math.random()*2});}};}

// ---------------------------------------------------------------- O6 + O10 rótulos perezosos y repartidos
const O12L={q:[],ph:0};
if(o12On('ol')&&typeof labelSprite==='function'){const f=labelSprite;
  const real=s=>{const a=s.userData.o12L;if(!a)return;s.userData.o12L=null;let r=null;try{r=f(a[0],a[1],a[2]);}catch(e){o12E(e);return;}
    const ph=s.material,kx=s.scale.x/2.6,ky=s.scale.y/0.65;s.material=r.material;if(ph.opacity>0&&ph.opacity!==1)r.material.opacity=ph.opacity;
    s.scale.set(r.scale.x*kx,r.scale.y*ky,1);try{ph.dispose();}catch(e){}O12.n.lblReal++;};
  O12L.real=real;
  labelSprite=function(name,sub,fict){O12.n.lbl++;const s=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,opacity:0,depthTest:false,fog:false}));s.scale.set(2.6,0.65,1);s.renderOrder=10;
    s.userData.o12L=[name,sub,fict];let vis=true;Object.defineProperty(s,'visible',{configurable:true,enumerable:true,get(){return vis;},set(x){vis=x;if(x&&s.userData.o12L&&!s.__o12q){s.__o12q=1;O12L.q.push(s);}}});
    s.__o12q=1;O12L.q.push(s);return s;};
  gfHook('458-lbl',function(){const Q=O12L.q;if(!Q.length)return;let n=O12.fast?1:2;
    for(let i=0;i<Q.length&&n>0;){const s=Q[i];if(!s.userData.o12L){Q.splice(i,1);continue;}if(!s.visible){s.__o12q=0;Q.splice(i,1);continue;}Q.splice(i,1);real(s);n--;}});}

// ---------------------------------------------------------------- O7 esqueletos
if(o12On('ok')){const SU=THREE.Skeleton.prototype.update;THREE.Skeleton.prototype.update=function(){const b=this.bones&&this.bones[0];
  if(b&&typeof camera!=='undefined'){const e=b.matrixWorld.elements,dx=e[12]-camera.position.x,dz=e[14]-camera.position.z,d2=dx*dx+dz*dz,f=O12.fast?0.5:1;
    const n=d2>3600*f?3:d2>900*f?2:1;if(n>1){this.__o12=(this.__o12|0)+1;if(this.__o12%n){O12.n.skelSkip++;return;}}}O12.n.skel++;return SU.apply(this,arguments);};}

function o12Report(){if(O12_OFF)return 'Optimización U: apagada';const N=O12.n,pc=(a,b)=>b?Math.round(a/b*100)+' %':'—';
  return 'Optimización U: cajas '+N.box+' ('+N.boxF+' por la caja de la forma) · sombreadores '+N.psc+' (ya hechos, saltados '+N.pscSkip+') · fusiones '+N.memRun+' (esperas '+N.memWait+') · rótulos '+N.lbl+' pedidos, '+N.lblReal+' dibujados ('+O12L.q.length+' en cola) · '+
    'esqueletos subidos '+N.skel+', saltados '+N.skelSkip+' ('+pc(N.skelSkip,N.skel+N.skelSkip)+') · humo '+N.smoke+' bocanadas con '+N.smokeNew+' materiales · casillas 311 aplazadas '+N.cb3Skip+'  · velocidad '+O12.spd.toFixed(1)+' m/s'+(O12.err?' · error: '+O12.err:'');}
