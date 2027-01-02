// ============================================================ CHROMEBOOKS, SEGUNDA RONDA (29/11)
// Medido antes (calidad baja, 1366×768, navegador de pruebas sin tarjeta gráfica): ágora 4.390 llamadas de dibujo y 3,1 millones de
// triángulos; Acrópolis 2.689 y 2,2 M; 950 MB de memoria JavaScript; 1.000-1.400 texturas. Lo que ya existía (274, 279, 258, 259):
// niveles de equipo, rótulos que se dibujan al aparecer, sombras de 1024 en el nivel medio y cada 2-3 imágenes, tope de 30 imágenes/s en
// los equipos modestos con el modo ligero, datos que se traen solo al necesitarlos. Aquí:
//  1 PERFIL CHROMEBOOK: si el navegador es de ChromeOS, la primera vez se pone el nivel bajo y el modo ligero (con su tope de 30 i/s)
//    y la resolución al 75 %. Se puede cambiar en el menú, como siempre.
//  2 DESCARTE MÁS PRONTO en el nivel bajo y también de las piezas sueltas pequeñas que cuelgan directamente de la escena (antes solo las
//    que iban dentro de un grupo).
//  3 EDIFICIOS LEJANOS EN UNA PIEZA (apagado: la prueba A/B en el mismo sitio dio solo un 1-2 % menos, porque lo lejano ya no se dibujaba): a más de 150 m, las piezas de cada edificio quieto se dibujan juntas, una malla por material
//    (el Partenón: de 217 llamadas a 23). Al acercarse (110 m) vuelven las piezas de verdad, para que funcione todo lo que las toca
//    (interiores, épocas, puertas). Las originales siguen proyectando la sombra.
//  4 PERSONAS LEJANAS: en el nivel bajo, las figuras sencillas lejanas dejan de dibujarse antes.
//  5 RÓTULOS: los que no se ven hace más de 90 s devuelven su textura (vuelven a dibujarse si reaparecen).
//  7 SISTEMAS DE FONDO más lentos en el nivel bajo: menos escenas de barrio a la vez y más cerca, misiones cada segundo.
//  9 DATOS GUARDADOS: los archivos de datos (modelos, texturas) se guardan en la caché del navegador y la segunda vez no se descargan.
// (6, la carga por modo, y 10, las sombras del nivel medio, ya estaban hechos: se comprobó que los datos se piden al necesitarlos y que
// el nivel medio usa sombras de 1024 actualizadas cada 2-3 imágenes.)
const CB={isCros:/\bCrOS\b/.test(navigator.userAgent||''),lote:{list:[],made:0,act:0,i:0,t:0,near:110,far:150,max:180,err:null},labFree:0};
// ---------- 1. perfil Chromebook
try{if(CB.isCros&&!ACC.cbSeen){ACC.cbSeen=1;if(!ACC.tierSet){ACC.lite=true;ACC.liteHw=1;ACC.tier='bajo';ACC.cb=1;}localStorage.setItem('nostos-acc',JSON.stringify(ACC));}if(CB.isCros)K8.weak=true;}catch(e){}
function cbOn(){try{return CB.isCros&&ACC.cb&&k8On();}catch(e){return false;}}
{const f=accApply;accApply=function(){const r=f.apply(this,arguments);try{if(cbOn())renderer.setPixelRatio(0.75);}catch(e){}return r;};}
setTimeout(()=>{try{if(cbOn())renderer.setPixelRatio(0.75);}catch(e){}},3000);
// ---------- 2. descarte más pronto en el nivel bajo, y piezas sueltas de la escena
{const f=dcK;dcK=function(){let k=f.apply(this,arguments);try{if(k9Tier()==='bajo')k*=0.8;}catch(e){}return k;};}
function cbLoose(){const C=scene.children;let n=0;for(let i=0;i<C.length&&n<400;i++){const o=C[i];if(!o.isMesh||o.children.length||o.isInstancedMesh)continue;if(dcSkip(o)||o===skyMesh||o.userData.cbL)continue;
  o.userData.cbL=1;const G=o.geometry;if(!G)continue;if(!G.boundingSphere)try{G.computeBoundingSphere();}catch(e){continue;}const bs=G.boundingSphere;if(!bs||!isFinite(bs.radius))continue;
  o.updateMatrixWorld(true);const r=bs.radius*o.matrixWorld.getMaxScaleOnAxis(),lim=dcLim(r);if(!lim)continue;DC.v.copy(bs.center).applyMatrix4(o.matrixWorld);
  const T={o,px:o.position.x,py:o.position.y,pz:o.position.z,ry:o.rotation.y,dyn:false,n:1};DC.topL.push(T);DC.list.push({m:o,T,x:DC.v.x,y:DC.v.y,z:DC.v.z,lim,out:false});n++;}CB.loose=(CB.loose||0)+n;}
slowTick(()=>{try{if(typeof state!=='undefined'&&state&&ui!=='start')cbLoose();}catch(e){}},5000,'309_chromebook_2:31');
// ---------- 3. edificios lejanos en una pieza
function cbLoteParts(top){const P=[];let ok=true;top.traverse(o=>{if(!ok)return;if(o.isSkinnedMesh||o.isSprite||o.isPoints||o.isLight){if(o.isSkinnedMesh||o.isLight)ok=false;return;}
    if(!o.isMesh||o.isInstancedMesh)return;const u=o.userData;if(u.legs||u.arms||u.bp||u.npb||u.noCull||u.lote||u.hy)return;if(Array.isArray(o.material)||!o.material||o.material.transparent&&o.material.opacity<1)return;
    for(let q=o;q&&q!==top;q=q.parent)if(!q.visible)return;if(lyBits(o)&4)return;   /* también las que el detalle por distancia ya apartó: de lejos van en la pieza única */const g=o.geometry;if(!g||!g.attributes.position||!g.attributes.normal)return;
    if(!g.boundingSphere)try{g.computeBoundingSphere();}catch(e){return;}const r=g.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis();if(!(r>=2.5))return;P.push(o);});
  return ok?P:[];}
function cbLoteBuild(T){const top=T.o;top.updateMatrixWorld(true);const P=cbLoteParts(top);if(P.length<4)return null;const by=new Map();
  for(const o of P){const g=o.geometry,k=o.material.uuid+'|'+(g.attributes.uv?1:0)+(g.attributes.color?1:0);let L=by.get(k);if(!L)by.set(k,L=[]);L.push(o);}
  if(by.size>P.length*0.6)return null;const inv=new THREE.Matrix4().copy(top.matrixWorld).invert(),M=new THREE.Matrix4(),N=new THREE.Matrix3(),out=[];
  for(const[k,L]of by){if(L.length<2){continue;}let nv=0;const hasUv=k.endsWith('10')||k.endsWith('11'),hasC=k.endsWith('01')||k.endsWith('11');
    const geos=L.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry;nv+=g.attributes.position.count;return[o,g];});if(nv>200000)continue;
    const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),uv=hasUv?new Float32Array(nv*2):null,col=hasC?new Float32Array(nv*3):null;let off=0;const v=new THREE.Vector3();
    for(const[o,g]of geos){M.multiplyMatrices(inv,o.matrixWorld);N.getNormalMatrix(M);const p=g.attributes.position,n=g.attributes.normal,c=p.count;
      for(let i=0;i<c;i++){v.fromBufferAttribute(p,i).applyMatrix4(M);pos[(off+i)*3]=v.x;pos[(off+i)*3+1]=v.y;pos[(off+i)*3+2]=v.z;v.fromBufferAttribute(n,i).applyMatrix3(N).normalize();nor[(off+i)*3]=v.x;nor[(off+i)*3+1]=v.y;nor[(off+i)*3+2]=v.z;}
      if(uv){const a=g.attributes.uv;for(let i=0;i<c;i++){uv[(off+i)*2]=a.getX(i);uv[(off+i)*2+1]=a.getY(i);}}
      if(col){const a=g.attributes.color;for(let i=0;i<c;i++){col[(off+i)*3]=a.getX(i);col[(off+i)*3+1]=a.getY(i);col[(off+i)*3+2]=a.getZ(i);}}
      if(g!==o.geometry)g.dispose();off+=c;}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));if(uv)G.setAttribute('uv',new THREE.BufferAttribute(uv,2));if(col)G.setAttribute('color',new THREE.BufferAttribute(col,3));
    G.computeBoundingSphere();const m=new THREE.Mesh(G,L[0].material);m.castShadow=false;m.receiveShadow=true;m.visible=false;m.userData.lote=1;m.userData.noCull=1;m.matrixAutoUpdate=true;top.add(m);out.push({m,L});}
  if(!out.length)return null;const ctr=new THREE.Vector3();let n=0;for(const o of P){const w=new THREE.Vector3();o.getWorldPosition(w);ctr.add(w);n++;}ctr.multiplyScalar(1/n);
  CB.lote.made++;return {T,out,x:ctr.x,z:ctr.z,on:false,calls0:P.length,calls1:out.length};}
function cbLoteSet(E,on){if(E.on===on)return;E.on=on;for(const q of E.out){q.m.visible=on;for(const o of q.L)lySet(o,4,on);}CB.lote.act+=on?1:-1;}
function cbLoteTick(){const Lt=CB.lote;if(!ACC.lote||ACC.noLote||typeof DC==='undefined')return;   // a prueba: medido en el mismo sitio y momento, ahorraba solo un 1-2 % (lo lejano ya lo apartaba el detalle por distancia); se deja apagado (ACC.lote para probarlo)const now=performance.now();if(now-Lt.t<500)return;Lt.t=now;const X=camera.position.x,Z=camera.position.z;
  // candidatos: grupos quietos que ya trata el detalle por distancia (DC.topL)
  let built=0;const T=DC.topL;for(let c=0;c<300&&T.length;c++){if(Lt.i>=T.length)Lt.i=0;const t=T[Lt.i++];if(t.lote!==undefined||t.dyn||t.o.parent!==scene||!t.o.isGroup&&!t.o.children.length)continue;
    if(Lt.made>=Lt.max){t.lote=null;continue;}const d=Math.hypot(t.px-X,t.pz-Z);if(d<Lt.far+40)continue;if(built>=3)break;let E=null;try{E=cbLoteBuild(t);}catch(e){Lt.err=String(e).slice(0,140);}t.lote=E;if(E){Lt.list.push(E);built++;}}
  for(const E of Lt.list){if(E.T.dyn||!E.T.o.parent){cbLoteSet(E,false);continue;}const d=Math.hypot(E.x-X,E.z-Z);if(!E.on&&d>Lt.far)cbLoteSet(E,true);else if(E.on&&d<Lt.near)cbLoteSet(E,false);}}
gfHook('309_chromebook_2:59',function(dt){try{cbLoteTick();}catch(e){if(!CB.lote.err){CB.lote.err=String(e).slice(0,140);console.warn('lote',e);}}});
// las otras cámaras (fotos, espejos) deben seguir viendo las piezas originales y no la pieza única: ya ven la capa 2 (lySet) y la pieza
// única solo se enciende de lejos para la cámara del jugador; en el vuelo de entrada y las fotos lejanas se ve la pieza única, igual que
// el jugador.
// ---------- 4. personas lejanas
{const f=pplK;pplK=function(){let k=f.apply(this,arguments);try{if(k9Tier()==='bajo')k*=0.6;}catch(e){}return k;};}
// ---------- 5. rótulos que no se ven devuelven su textura
const CB_LAB=new Set();
{const f=labelSprite;labelSprite=function(){const s=f.apply(this,arguments);try{const ob=s.onBeforeRender;s.onBeforeRender=function(){s.userData.cbT=performance.now();CB_LAB.add(s);return ob.apply(this,arguments);};}catch(e){}return s;};}
slowTick(()=>{try{const now=performance.now();for(const s of CB_LAB){if(!s.userData.k11){CB_LAB.delete(s);continue;}if(now-(s.userData.cbT||0)<90000)continue;const m=s.material;if(m&&m.map&&m.map!==K11_PH){m.map.dispose();m.map=K11_PH;m.needsUpdate=true;}s.userData.k11=0;CB_LAB.delete(s);CB.labFree++;}}catch(e){}},10000,'309_chromebook_2:68');
// ---------- 7. sistemas de fondo en el nivel bajo
try{if(k9Tier()==='bajo'){VB.R=55;VB.max=5;}}catch(e){}
{const f=miTick;let t=0;miTick=function(){try{if(k9Tier()==='bajo'){const n=performance.now();if(n-t<1000)return;t=n;}}catch(e){}return f.apply(this,arguments);};}
// ---------- 9. los datos, guardados en la caché del navegador
try{if(window.caches&&window.isSecureContext){const f0=window.fetch.bind(window);window.fetch=function(u,o){try{const s=typeof u==='string'?u:'';if(/^datos\/[^?]+\.txt\?v=/.test(s)&&!(o&&o.method&&o.method!=='GET'))
      return caches.open('nostos-datos').then(C=>C.match(s).then(hit=>{if(hit){CB.cacheHit=(CB.cacheHit||0)+1;return hit;}return f0(u,o).then(r=>{if(r&&r.ok){try{C.put(s,r.clone());}catch(e){}}CB.cacheMiss=(CB.cacheMiss||0)+1;return r;});})).catch(()=>f0(u,o));}catch(e){}return f0(u,o);};
  // limpieza: las versiones viejas de cada archivo (otro ?v=) se borran
  setTimeout(()=>{caches.open('nostos-datos').then(C=>C.keys().then(K=>{const now=new Set([...document.querySelectorAll('[data-src]')].map(e=>e.dataset.src));for(const k of K){const u=new URL(k.url);const s=u.pathname.replace(/^.*?(datos\/)/,'$1')+u.search;if(!now.has(s))C.delete(k);}})).catch(()=>{});},30000);}}catch(e){}
function cbReport(){const L=CB.lote;let c0=0,c1=0;for(const E of L.list)if(E.on){c0+=E.calls0;c1+=E.calls1;}return 'Chromebook '+(CB.isCros?'sí':'no')+(cbOn()?' (perfil activo)':'')+' · nivel '+k9Tier()+' · edificios en una pieza '+L.made+' (activos '+L.act+': '+c0+' → '+c1+' llamadas) · piezas sueltas con descarte '+(CB.loose||0)+' · rótulos liberados '+CB.labFree+' · caché '+(CB.cacheHit||0)+'/'+(CB.cacheMiss||0)+(L.err?' · ERROR '+L.err:'');}
// ---------- 3 bis. lo que de verdad pesaba (medido llamada a llamada en el ágora, nivel bajo: 3.163 llamadas): 28 personas con la figura de
// Blender POR PIEZAS (16-24 llamadas cada una: 553) y 15 estatuas (21 cada una: 294). Las personas quietas, sentadas y de las multitudes
// se vestían con bpMake fuera de bpSwap, así que no usaban la figura de una malla (269): ahora sí. Las estatuas con figura de Blender,
// en el nivel bajo, solo de cerca.
for(const n of['npcDress','bpConv']){try{const f=eval(n);if(typeof f!=='function')continue;const w=function(){BP1.on++;try{return f.apply(this,arguments);}finally{BP1.on--;}};eval(n+'=w');}catch(e){}}
try{if(k9Tier()==='bajo')STB.R=Math.min(STB.R,35);}catch(e){}
// las que se vistieron por piezas antes de que cargara la figura de una malla se vuelven a vestir (unas pocas cada vez)
setInterval(()=>{try{if(!Object.keys(BP1.tpl).length)return;let n=0;for(const e of NPB.list){if(n>=4)break;const f=e.f;if(!f||!f.root||f.cbOne||!f.root.parent)continue;let sk=0;f.root.traverse(o=>{if(o.isSkinnedMesh)sk++;});if(sk<=2){f.cbOne=1;continue;}
  const k=e.g.userData.npbKind;if(!k||!BP1.tpl[k])continue;e.g.remove(f.root);f.hold.visible=true;e.f=null;NPB.nb--;n++;CB.redress=(CB.redress||0)+1;}}catch(e){}},1500);
// ---------- 2 bis. casas, muros y piezas instanciadas por zonas (CHUNKS): en el nivel bajo, hasta 900 m en vez de 1.700 (la vegetación
// ya la acortaba 274). Medido en el ágora: 96 zonas con 2,8 millones de triángulos.
slowTick(()=>{try{if(k9Tier()!=='bajo')return;for(const c of CHUNKS){if(!c.im||c.im.userData.veg||c.cbF)continue;c.cbF=1;c.far=Math.min(c.far,900);}}catch(e){}},3000,'309_chromebook_2:89');
