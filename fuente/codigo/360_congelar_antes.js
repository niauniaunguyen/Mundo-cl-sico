// ============================================================ PLAN DE 30 FPS · FASE 2 (12/12): CONGELAR LO QUIETO ANTES
// Informe 18: recolocar los objetos de la escena (updateMatrixWorld) cuesta 6-9 ms por imagen en el mini-PC. 319 ya se salta los
// grupos que 279 da por quietos, pero 279 los revisa de 350 en 350 y los congela a la 3.ª revisión igual: con ~13.000 grupos en la
// escena, sin pantalla tardaba más de 2 minutos en congelar 1.500 (en el mini-PC, a ~10 imágenes/s, unos 15 s por sitio, y vuelta a
// empezar con lo que se acaba de cargar). Aquí, en los niveles bajo y medio, la revisión avanza hasta 2,5 ms por imagen (los que
// quepan, sin pasar de una vuelta entera) y congela a la 2.ª revisión igual. Lo demás (qué cuenta como quieto, descongelar si algo
// se mueve) sigue como en 279. ?fz=0 (o ?nuevo=0) lo deja como antes. Prefijo fz2, objeto FZ2.
const FZ2={on:0,ms:0,seen:0,busy:1,pf:0,pn:0,pc:0,done:0};   // busy: en la vuelta anterior se congelaron o aparecieron muchos (2,5 ms); si no, 0,8 ms
function fz2On(){let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto'&&!/[?&](fz|nuevo)=0/.test(location.search);}
{const f0=k11FreezeTick;k11FreezeTick=function(){if(!fz2On()){FZ2.on=0;return f0.apply(this,arguments);}FZ2.on=1;const ch=scene.children;if(!ch.length)return;const t0=performance.now(),n=ch.length,B=FZ2.busy?2.5:0.8;let k=0;
  for(;k<n;k++){if((k&31)===31&&performance.now()-t0>B)break;K11F.i=(K11F.i+1)%n;FZ2.done++;if(FZ2.done>=n){FZ2.done=0;FZ2.busy=FZ2.pf+FZ2.pn+FZ2.pc>40?1:0;FZ2.pf=0;FZ2.pn=0;FZ2.pc=0;}const o=ch[K11F.i];if(!o||k11Dyn(o))continue;let S=K11F.roots.get(o);const h=k11Hash(o);
    if(h!==h){if(S&&S.fz){k11Set(o,true);S.fz=0;K11.unfrz++;}K11F.roots.set(o,{h:NaN,n:-1e9,fz:0});continue;}
    if(!S){K11F.roots.set(o,{h,n:0,fz:0});FZ2.pn++;continue;}
    if(Math.abs(S.h-h)>1e-6){if(S.fz){k11Set(o,true);S.fz=0;K11.unfrz++;}S.h=h;S.n=0;continue;}
    S.n++;if(!S.fz)FZ2.pc++;if(!S.fz&&S.n>=2){o.updateMatrixWorld(true);k11Set(o,false);S.fz=1;K11.frz++;FZ2.pf++;}}
  FZ2.seen=k;FZ2.ms=FZ2.ms*0.9+(performance.now()-t0)*0.1;};}
function fz2Report(){let fz=0;try{for(const S of K11F.roots.values())if(S.fz)fz++;}catch(e){}return 'Congelar antes: '+(FZ2.on?'sí':'no')+' · '+fz+' grupos congelados de '+scene.children.length+' · '+FZ2.seen+' revisados en la última imagen ('+(FZ2.busy?'deprisa':'despacio')+') · '+FZ2.ms.toFixed(1)+' ms'+(typeof CB4!=='undefined'?' · '+CB4.skip+' sin recorrer':'')+' · fuera de la vista: '+(fz2FvOn()?FZ2.fvHid+' de '+FZ2.fvN+' grupos apartados al dibujar':'no')+(FZ2.fvErr?' · error: '+FZ2.fvErr:'');}
// ---- 2. decidir qué se ve: un grupo congelado entero fuera de la vista se aparta antes de dibujar
// three.js comprueba pieza a pieza si cae en la vista (y recorre cada grupo para encontrarlas): 10-18 ms por imagen en el mini-PC
// (informe 18). Un grupo congelado no se mueve: al congelarlo se le calcula una esfera que lo envuelve entero (null si lleva algo cuyo
// tamaño no se sabe por su geometría: instancias, figuras con huesos, puntos, líneas o piezas que no se descartan solas). Al dibujar
// la escena con la cámara del juego, los que quedan fuera se ocultan solo durante ese dibujo. Solo sin sombras (con ellas, lo que
// queda fuera de la vista puede dar sombra dentro). ?fv=0 (o ?nuevo=0) lo apaga.
const _fz2S=new THREE.Sphere(),_fz2B=new THREE.Box3(),_fz2V=new THREE.Vector3(),_fz2F=new THREE.Frustum(),_fz2M=new THREE.Matrix4();
function fz2Sphere(o){let bad=false;_fz2B.makeEmpty();o.updateMatrixWorld(true);
  o.traverse(c=>{if(bad)return;if(c.isInstancedMesh||c.isSkinnedMesh||c.isPoints||c.isLine||c.isLOD||(c.isMesh||c.isSprite)&&c.frustumCulled===false){bad=true;return;}
    if(c.isSprite){c.getWorldPosition(_fz2V);const r=Math.max(c.scale.x,c.scale.y)*1.5+0.5;_fz2B.expandByPoint(_fz2V.clone().addScalar(r));_fz2B.expandByPoint(_fz2V.addScalar(-r));return;}
    if(c.isMesh){const g=c.geometry;if(!g||!g.attributes||!g.attributes.position){return;}if(!g.boundingSphere)g.computeBoundingSphere();const s=_fz2S.copy(g.boundingSphere).applyMatrix4(c.matrixWorld);if(!isFinite(s.radius)){bad=true;return;}
      _fz2B.expandByPoint(_fz2V.copy(s.center).addScalar(s.radius));_fz2B.expandByPoint(_fz2V.copy(s.center).addScalar(-s.radius));}});
  if(bad||_fz2B.isEmpty())return null;return _fz2B.getBoundingSphere(new THREE.Sphere());}
{const f=k11Set;k11Set=function(o,on){const r=f.apply(this,arguments);try{const S=K11F.roots.get(o);if(S)S.bs=on?undefined:null;if(!on&&S){S.bs=fz2Sphere(o);}}catch(e){}return r;};}
function fz2FvOn(){if(FZ2.fvOff)return false;try{if(sun.castShadow&&renderer.shadowMap.enabled)return false;}catch(e){}return fz2On()&&!/[?&](fv|nuevo)=0/.test(location.search);}
FZ2.fvHid=0;FZ2.fvN=0;
{const R=renderer.render;renderer.render=function(sc,cam){if(sc!==scene||cam!==camera||UNA.on||!fz2FvOn())return R.apply(this,arguments);/* UNA: 362 */
  const H=[];try{cam.updateMatrixWorld();_fz2M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);_fz2F.setFromProjectionMatrix(_fz2M);let n=0;   // informe 23: solo los grupos congelados (antes, todos los hijos de la escena en cada imagen)
    K11F.roots.forEach((S,o)=>{if(!S||!S.fz||!S.bs||o.parent!==scene||!o.visible||o.matrixAutoUpdate)return;n++;if(!_fz2F.intersectsSphere(S.bs)){o.visible=false;H.push(o);}});   // K9: forEach no crea un arreglo por entrada
    FZ2.fvN=n;}catch(e){FZ2.fvErr=String(e&&e.message||e).slice(0,120);}
  FZ2.fvHid=H.length;try{return R.apply(this,arguments);}finally{for(const o of H)o.visible=true;}};}
