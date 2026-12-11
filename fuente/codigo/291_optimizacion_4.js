// ============================================================ OPTIMIZACIÓN 4: DETALLE POR DISTANCIA Y GRUPOS INSTANCIADOS (29/11)
// Medido antes (arranque, sin tocar nada): Atenas 9.340 llamadas de dibujo y 5 millones de triángulos; Roma 8.587 y 6,5 millones.
// Lo que más pesaba no se podía quitar con el descarte de 113 (CULL), que trabaja con grupos enteros:
//  · las piezas pequeñas dentro de los grupos grandes (peldaños, molduras, ánforas, macetas, letreros de un edificio que mide 100 m)
//    se dibujaban siempre que el grupo estuviera cerca: en Atenas, 7.400 piezas de menos de 10 m;
//  · los grupos instanciados (casas, columnas, tejas, árboles de un mapa) llevaban frustumCulled=false (900, para que no
//    desaparezcan, porque three.js r128 mira solo la forma de una copia), así que se dibujaban aunque quedaran detrás de la cámara.
// Aquí:
//  1 DETALLE: cada pieza de menos de 10 m dentro de un grupo deja de dibujarse a una distancia según su tamaño (de 120 m para las de
//    medio metro a 1 km para las de 10 m), y menos aún en los equipos modestos y cuando la calidad automática (189) baja.
//  2 INSTANCIAS: a cada grupo instanciado se le calcula la esfera que abarca todas sus copias; se descarta si queda fuera de la vista
//    (con margen para sus sombras) o muy lejos. Los que cambian a cada momento (gente, hierba, peces) no se tocan.
// No se usa .visible (lo manejan muchos módulos: épocas, estaciones, misiones) sino las capas de three.js: lo apartado va a la capa 1,
// que la cámara del jugador no ve; las otras cámaras (fotos, espejos) la encienden mientras dibujan.
const DC={on:true,k:1,ri:0,si:0,list:[],tops:new WeakSet(),topL:[],ti:0,i:0,hid:0,im:[],imSet:new WeakSet(),imHid:0,scanT:0,last:0,
  fr:new THREE.Frustum(),pm:new THREE.Matrix4(),sp:new THREE.Sphere(),v:new THREE.Vector3(),ms:0};
// motivos para no dibujar una pieza (bits): 1 detalle por distancia (aquí), 2 tapada por otra cosa (293). La capa resultante:
// 0 se dibuja; 1 apartada por distancia (sin sombra); 2 solo tapada (la sombra se sigue dibujando: la cámara del sol ve la capa 2)
const LY=new WeakMap();
function lyBits(m){return LY.get(m)||0;}
function lySet(m,bit,on){const b0=LY.get(m)||0,b=on?b0|bit:b0&~bit;if(b===b0)return;if(b)LY.set(m,b);else LY.delete(m);m.layers.mask=!b?1:(b&~2)?2:4;}   // 4: figura sustituida por su copia de una malla (341), como 1
try{sun.shadow.camera.layers.enable(2);}catch(e){}
function dcLim(r){return r<0.6?120:r<1.5?220:r<3?400:r<6?700:r<10?1000:0;}
// ---------- 1. piezas pequeñas dentro de grupos quietos
function dcSkip(o){const u=o.userData;return o.isLight||o.isSkinnedMesh||o.isSprite||o.isPoints||o.isLine||u.arms||u.legs||u.noCull||u.hy||u.chunk;}
function dcCollect(top){if(DC.tops.has(top))return 0;DC.tops.add(top);top.updateMatrixWorld(true);
  const T={o:top,px:top.position.x,py:top.position.y,pz:top.position.z,ry:top.rotation.y,dyn:false,n:0};let n=0;
  const walk=o=>{if(o!==top&&dcSkip(o))return;
    if(o.isMesh&&!o.isInstancedMesh&&o!==top&&o.geometry){const G=o.geometry;if(!G.boundingSphere)try{G.computeBoundingSphere();}catch(e){}
      const bs=G.boundingSphere;if(bs&&isFinite(bs.radius)){const r=bs.radius*o.matrixWorld.getMaxScaleOnAxis(),lim=dcLim(r);
        if(lim){DC.v.copy(bs.center).applyMatrix4(o.matrixWorld);DC.list.push({m:o,T,x:DC.v.x,y:DC.v.y,z:DC.v.z,lim,out:false});n++;}}}
    for(let i=0;i<o.children.length;i++)walk(o.children[i]);};
  walk(top);T.n=n;if(n)DC.topL.push(T);return n;}
function dcReg(max){let n=0,seen=0;   // sigue por donde lo dejó, sin recorrer toda la lista en cada imagen: primero los hijos de la escena
  const one=o=>{if(DC.tops.has(o))return;if((o.isMesh&&!o.children.length)||dcSkip(o)||o===skyMesh){DC.tops.add(o);return;}if(dcCollect(o))n++;};   // (también los grandes, que CULL no apunta)
  const C=scene.children;if(DC.si>=C.length)DC.si=0;for(;DC.si<C.length&&n<max&&seen<1500;DC.si++,seen++)one(C[DC.si]);
  const R=CULL.reg;if(DC.ri>=R.length)DC.ri=0;for(;DC.ri<R.length&&n<max&&seen<3000;DC.ri++,seen++){const e=R[DC.ri];if(!e.gone)one(e.o);}   // y los que CULL tiene fuera
  return n;}
// un grupo que se mueve o gira (barcos, carros) deja de tratarse: se le devuelven sus piezas
function dcTopMoved(T){const o=T.o;return Math.abs(o.position.x-T.px)>0.01||Math.abs(o.position.y-T.py)>0.01||Math.abs(o.position.z-T.pz)>0.01||Math.abs(o.rotation.y-T.ry)>1e-4;}
function dcShow(e){if(e.out){lySet(e.m,1,false);e.out=false;DC.hid--;}}
function dcSweep(n){const L=DC.list,X=camera.position.x,Y=camera.position.y,Z=camera.position.z,k=DC.k;if(!L.length)return;
  for(let c=0;c<n;c++){if(DC.i>=L.length)DC.i=0;const e=L[DC.i];
    if(e.T.dyn||!e.m.parent){dcShow(e);L[DC.i]=L[L.length-1];L.pop();continue;}
    DC.i++;const dx=e.x-X,dy=e.y-Y,dz=e.z-Z,lim=e.lim*k,want=dx*dx+dy*dy+dz*dz<lim*lim;
    if(want&&e.out)dcShow(e);else if(!want&&!e.out&&(e.m.layers.mask&7)){lySet(e.m,1,true);e.out=true;DC.hid++;}}}
function dcTopsCheck(){const T=DC.topL;if(!T.length)return;for(let c=0;c<40;c++){if(DC.ti>=T.length)DC.ti=0;const t=T[DC.ti];
    if(!t.dyn&&dcTopMoved(t))t.dyn=true;if(t.dyn){T[DC.ti]=T[T.length-1];T.pop();}else DC.ti++;}}
// ---------- 2. grupos instanciados sin descarte por la vista
function dcImSphere(E){const im=E.im,a=im.instanceMatrix.array,n=im.count,G=im.geometry;if(!G.boundingSphere)G.computeBoundingSphere();
  /* plan 30 fps, fuga (6/12): las del 320 llevan en la forma la esfera de todas las copias ya colocadas (centro a kilómetros del origen); aquí hace falta la de una sola copia */
  const BS=E.ls||(E.ls=im.userData.memInst?new THREE.Box3().setFromBufferAttribute(G.attributes.position).getBoundingSphere(new THREE.Sphere()):G.boundingSphere);
  im.updateMatrixWorld(true);const W=im.matrixWorld;let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity,s=0;
  for(let i=0;i<n;i++){const o=i*16,sx=a[o]*a[o]+a[o+1]*a[o+1]+a[o+2]*a[o+2];if(sx===0)continue;const x=a[o+12],y=a[o+13],z=a[o+14];
    if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z;const sy=a[o+4]*a[o+4]+a[o+5]*a[o+5]+a[o+6]*a[o+6],sz=a[o+8]*a[o+8]+a[o+9]*a[o+9]+a[o+10]*a[o+10],m=Math.max(sx,sy,sz);if(m>s)s=m;}
  if(x0===Infinity){E.empty=true;return;}E.empty=false;
  const gr=BS.radius*Math.sqrt(s)*W.getMaxScaleOnAxis();DC.v.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2).applyMatrix4(W);
  E.c=E.c||new THREE.Vector3();E.c.copy(DC.v);E.r=Math.hypot(x1-x0,y1-y0,z1-z0)/2*W.getMaxScaleOnAxis()+gr+BS.center.length();
  E.lim=gr<3?1100:gr<12?2200:0;E.ver=im.instanceMatrix.version;E.cnt=im.count;E.wx=W.elements[12];E.wy=W.elements[13];E.wz=W.elements[14];}
function dcImAdd(o){if(!o.isInstancedMesh||DC.imSet.has(o))return;DC.imSet.add(o);
  if(o.frustumCulled!==false||o.userData.noCull||o.userData.chunk||o.isSkinnedMesh)return;
  let p=o.parent;while(p&&p!==scene){if(p.userData&&(p.userData.arms||p.userData.noCull))return;p=p.parent;}
  const E={im:o,ch:0,dyn:false,out:false};dcImSphere(E);DC.im.push(E);}
// una sola vuelta completa al terminar el arranque (también por los grupos que CULL tiene fuera de la escena);
// los que se crean después se apuntan al nacer (antes: recorrer la escena entera cada pocos segundos, 35 ms de tirón)
function dcImScan(){scene.traverse(dcImAdd);try{for(const e of CULL.reg)if(e.out&&!e.gone)e.o.traverse(dcImAdd);}catch(e){}}
DC.newIm=[];{const B=THREE.InstancedMesh;class DcIM extends B{constructor(a,b,c){super(a,b,c);DC.newIm.push([this,performance.now()]);}}try{THREE.InstancedMesh=DcIM;}catch(e){}}
function dcImPending(t){const L=DC.newIm;let w=0;for(let i=0;i<L.length;i++){const it=L[i];if(t-it[1]<2500&&L.length<5000){L[w++]=it;continue;}if(it[0].parent)dcImAdd(it[0]);}L.length=w;}
function dcFogFar(){let f=camera.far||5000;try{if(scene.fog&&scene.fog.far)f=Math.min(f,scene.fog.far);}catch(e){}return f;}   /* plan 30 fps, fuga (6/12): más allá no se ve nada */
function dcImEval(){const F=DC.fr,S=DC.sp,cp=camera.position;let w=0;
  for(const E of DC.im){const im=E.im;if(!im.parent){if(E.out){lySet(im,1,false);DC.imHid--;}continue;}DC.im[w++]=E;
    const W=im.matrixWorld.elements,chg=im.instanceMatrix.version!==E.ver||im.count!==E.cnt||W[12]!==E.wx||W[13]!==E.wy||W[14]!==E.wz;
    if(E.dyn){const tn=performance.now();if(chg&&tn-(E.t||0)>1000){E.t=tn;dcImSphere(E);}}   /* plan 30 fps, fuga (6/12): las que cambian a menudo ya no se dibujan siempre: lejos de verdad (pasada la niebla) se apartan */
    else if(chg){if(++E.ch>4){E.dyn=true;if(E.out){lySet(im,1,false);E.out=false;DC.imHid--;}continue;}dcImSphere(E);}
    let want=true;if(E.dyn){if(!E.empty&&E.r<1500)want=cp.distanceTo(E.c)-E.r<dcFogFar()+60;}
    else if(!E.empty&&E.r<1500){S.center.copy(E.c);S.radius=E.r+(im.castShadow?40:5);want=F.intersectsSphere(S)&&(!E.lim||cp.distanceTo(E.c)-E.r<E.lim*DC.k)&&cp.distanceTo(E.c)-E.r<dcFogFar()+60;}
    if(im.count===0)want=false;   /* plan 30 fps, fuga (6/12): sin copias, three.js r128 gasta igual una llamada */
    if(want&&E.out){lySet(im,1,false);E.out=false;DC.imHid--;}else if(!want&&!E.out&&(im.layers.mask&7)){lySet(im,1,true);E.out=true;DC.imHid++;}}
  DC.im.length=w;}
// los cambios de copias se olvidan poco a poco: un grupo que cambia de vez en cuando (casas de una misión) no se marca como móvil
slowTick(()=>{for(const E of DC.im)if(!E.dyn&&E.ch>0)E.ch--;},6000,'291_optimizacion_4:75');
// ---------- cada imagen, justo antes de dibujar con la cámara del jugador
function dcPre(){if(!DC.on||typeof ui==='undefined'||!state)return;const t0=performance.now();
  if(window.__dcBoot===1){window.__dcBoot=2;dcImScan();}else if(window.__dcBoot&&DC.newIm.length&&t0-DC.scanT>500){DC.scanT=t0;dcImPending(t0);}
  const ta=performance.now();if(DC.list.length<400000)dcReg(40);const tb=performance.now();
  camera.updateMatrixWorld();DC.pm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);DC.fr.setFromProjectionMatrix(DC.pm);
  const tc=performance.now();dcTopsCheck();dcSweep(4000);const td=performance.now();dcImEval();const te=performance.now();DC.tm=DC.tm||{scan:0,reg:0,fr:0,sw:0,im:0};const a=0.05,T=DC.tm;T.scan=T.scan*(1-a)+(ta-t0)*a;T.reg=T.reg*(1-a)+(tb-ta)*a;T.fr=T.fr*(1-a)+(tc-tb)*a;T.sw=T.sw*(1-a)+(td-tc)*a;T.im=T.im*(1-a)+(te-td)*a;DC.ms=DC.ms*0.95+(performance.now()-t0)*0.05;}
{const R=renderer.render.bind(renderer);renderer.render=function(sc,cam){
  if(sc===scene&&cam===camera){const t=performance.now();if(t-DC.last>4){DC.last=t;try{dcPre();}catch(e){if(!DC.err){DC.err=1;console.warn('dcull',e);}}}return R(sc,cam);}
  if(sc===scene&&cam&&cam.layers&&DC.on){const m=cam.layers.mask;cam.layers.enable(1);cam.layers.enable(2);try{return R(sc,cam);}finally{cam.layers.mask=m;}}
  return R(sc,cam);};}
// los grupos instanciados se apuntan cuando el mundo ya está sellado (900 pone frustumCulled=false al final del arranque)
setTimeout(function dcWait(){if(typeof state!=='undefined'&&state&&typeof ui!=='undefined'&&ui==='play'){window.__dcBoot=1;}else setTimeout(dcWait,1500);},4000);
function dcAll(on){DC.on=on;if(!on){for(const e of DC.list)dcShow(e);for(const E of DC.im)if(E.out){lySet(E.im,1,false);E.out=false;}DC.imHid=0;}}
// ---------- el alcance sigue al nivel del equipo (274) y a la calidad automática (189)
function dcK(){let k=1;try{const T=k9Tier();k=T==='bajo'?0.6:T==='medio'?0.8:1;}catch(e){}try{if(AQ&&AQ.lvl<2)k*=AQ.lvl===1?0.85:0.7;}catch(e){}return k;}
slowTick(()=>{DC.k=dcK();},2000,'291_optimizacion_4:91');
// ---------- 20. ahorro de verdad en el nivel bajo: menos casas de relleno al construir los destinos (decorado, no se entra en ellas)
{const f=destHouses;destHouses=function(I,cx,cz,n){try{if(k9Tier()==='bajo'&&typeof n==='number'&&n>8){const a=[].slice.call(arguments);a[3]=Math.round(n*0.65);return f.apply(this,a);}}catch(e){}return f.apply(this,arguments);};}
// ---------- 16. etiquetas de Egipto (060): se revisaban todas en cada imagen; ahora 10 veces por segundo
{const f=egxTick;let t=0;egxTick=function(){const n=performance.now();if(n-t<100)return;t=n;return f.apply(this,arguments);};}
function dcReport(){const I=renderer.info.render;return 'Detalle lejano apartado: '+DC.hid+' de '+DC.list.length+' piezas · grupos instanciados fuera: '+DC.imHid+' de '+DC.im.length+' · '+DC.ms.toFixed(2)+' ms/imagen · alcance ×'+DC.k.toFixed(2)+' · '+I.calls+' llamadas, '+(I.triangles/1e6).toFixed(2)+' M triángulos';}
