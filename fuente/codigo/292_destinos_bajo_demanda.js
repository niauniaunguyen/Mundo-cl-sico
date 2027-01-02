// ============================================================ DESTINOS E INTERIORES: LO LEJANO NO OCUPA LA TARJETA GRÁFICA (29/11)
// Medido (Atenas, navegador de pruebas): el arranque tarda 39 s la primera vez y 17 s las siguientes (el relieve se guarda, 161).
// De esos 17 s, construir los ~100 destinos son 7,5: el relieve 1,5 (sobre todo sombrear cada malla: normales), los edificios de
// los destinos sencillos 2,4 y el resto puertos, templos de las islas y árboles. Construir los edificios de un destino al llegar
// exigiría rehacer los pasos que se hacen una sola vez para todo el mundo al final del arranque (columnas, tejados, colisiones,
// aplanado del suelo): mucho riesgo para ahorrar poco. Aquí, lo que se puede hacer sin ese riesgo:
//  1 RELIEVE: el sombreado (normales) del relieve de cada destino se calcula la primera vez que se va a ver, no al arrancar.
//    Si otro módulo lo recalcula antes (caminos, aplanados), no se repite.
//  2 MEMORIA: lo que el descarte por distancia (CULL, 113) lleva un rato fuera de la escena (destinos lejanos, interiores de casas,
//    talleres, palacios, el Hades…) y el relieve de los destinos que no se ven sueltan su copia en la tarjeta gráfica.
//    Los datos siguen en el juego: al volver, three.js los sube otra vez solo (se nota como mucho un instante, lejos todavía).
//    No se tocan materiales ni texturas, que se comparten entre muchos sitios. Si una forma resulta compartida con algo que se
//    sigue viendo (se vuelve a subir aunque su grupo siga fuera), se apunta y no se vuelve a soltar.
const LZ={list:[],n:0,ms:0};
{const f=buildIslandMesh;buildIslandMesh=function(I){const P=THREE.BufferGeometry.prototype,cv=P.computeVertexNormals,got=[];
  P.computeVertexNormals=function(){got.push(this);};
  try{return f.apply(this,arguments);}finally{P.computeVertexNormals=cv;
    for(const g of got){if(I.mesh&&I.mesh.geometry===g){g.userData.lzN=1;LZ.list.push(I);}else cv.call(g);}}};}
// si alguien lo calcula antes (aplanados, caminos, relieve), ya no hace falta
{const P=THREE.BufferGeometry.prototype,cv=P.computeVertexNormals;P.computeVertexNormals=function(){if(this.userData&&this.userData.lzN)this.userData.lzN=0;return cv.apply(this,arguments);};}
function lzCheck(){const L=LZ.list;if(!L.length)return;let w=0;
  for(let i=0;i<L.length;i++){const I=L[i],m=I.mesh;if(!m||!m.geometry.userData.lzN)continue;
    if(m.visible&&m.parent){const t=performance.now();m.geometry.userData.lzN=0;m.geometry.computeVertexNormals();if(m.geometry.attributes.normal)m.geometry.attributes.normal.needsUpdate=true;LZ.n++;LZ.ms+=performance.now()-t;continue;}
    L[w++]=I;}L.length=w;}
// ---------- 2. soltar de la tarjeta gráfica lo que lleva un rato lejos
const FREE={on:true,t:0,since:new WeakMap(),freedAt:new WeakMap(),mine:new WeakMap(),shared:new WeakSet(),n:0,tex:0,bytes:0,groups:0,pieces:0,di:0,back:0,isl:0,sh:0,ms:0};
FREE.wait=45;FREE.idle=new WeakMap();FREE.back0=!/[?&]frb=0/.test(location.search);   // segundos fuera antes de soltar
function frUp(g){const L=g._listeners&&g._listeners.dispose;return !!(L&&L.length);}   // three.js escucha «dispose» mientras la forma está subida
function frBytes(g){let b=0;for(const k in g.attributes)b+=g.attributes[k].array.byteLength;if(g.index)b+=g.index.array.byteLength;return b;}
const FR_MAPS=['map','normalMap','bumpMap','emissiveMap','alphaMap','specularMap','roughnessMap','metalnessMap','aoMap','lightMap','displacementMap'];
// solo texturas que three.js puede volver a subir solas: con imagen, lienzo o datos. Las de un render a textura (espejos, retratos)
// no: soltarlas deja el rectángulo negro (visto en una calle del Esquilino el 29/11)
function frTexOk(t){if(t.isVideoTexture||t.isCubeTexture||t.isCompressedTexture)return false;const im=t.image;if(!im)return false;
  if(typeof HTMLImageElement!=='undefined'&&im instanceof HTMLImageElement)return true;if(typeof HTMLCanvasElement!=='undefined'&&im instanceof HTMLCanvasElement)return true;
  if(typeof ImageBitmap!=='undefined'&&im instanceof ImageBitmap)return true;return !!(t.isDataTexture&&im.data);}
function frOne(x,root,now,isTex){if(FREE.shared.has(x)||!frUp(x)||(isTex&&!frTexOk(x)))return 0;
  const prev=FREE.mine.get(x);if(prev!==undefined&&prev===FREE.freedAt.get(root)){FREE.shared.add(x);FREE.sh++;return 0;}   // se volvió a subir sin que su grupo volviera: la usa algo que se ve
  x.dispose();FREE.mine.set(x,now);if(isTex){FREE.tex++;const im=x.image;FREE.bytes+=im&&im.width?im.width*im.height*4:0;}else{FREE.n++;FREE.bytes+=frBytes(x);}return 1;}
function frRelease(root,now){let n=0;const seen=new Set();
  root.traverse(m=>{if(!(m.isMesh||m.isPoints||m.isLine||m.isSprite)||m.isSkinnedMesh)return;
    const g=m.geometry;if(g&&!m.isSprite&&!seen.has(g)){seen.add(g);n+=frOne(g,root,now,false);}   // las figuras planas (sprites) comparten una sola forma
    const ms=Array.isArray(m.material)?m.material:[m.material];for(const mt of ms){if(!mt)continue;for(const k of FR_MAPS){const t=mt[k];if(t&&t.isTexture&&!seen.has(t)){seen.add(t);n+=frOne(t,root,now,true);}}}});
  FREE.freedAt.set(root,now);return n;}
// (31/12) a trozos de 2 ms, cada 100 ms, hasta acabar la vuelta: de una vez eran 15 ms aquí cada 3 s, un tirón en un equipo modesto
function frPaso(){if(!FREE.g){if(performance.now()-(FREE.gt||0)<3000)return;FREE.gt=performance.now();frIslBack();FREE.g=frTick();}
  FREE.lim=performance.now()+2;let r;do r=FREE.g.next();while(!r.done&&performance.now()<FREE.lim);if(r.done)FREE.g=null;}
function* frTick(){if(!FREE.on||typeof CULL==='undefined')return;const now=performance.now()/1000;let t0=performance.now(),done=0,k=0;
  // grupos que CULL tiene fuera de la escena
  for(let i=0;i<CULL.reg.length;i++){if((++k&255)===0){yield;t0=performance.now();}const e=CULL.reg[i];if(!e||e.gone)continue;const o=e.o;
    if(!e.out){if(FREE.since.has(o)){FREE.since.delete(o);FREE.idle.delete(o);if(FREE.freedAt.has(o)){FREE.back++;FREE.freedAt.delete(o);}}continue;}
    let s=FREE.since.get(o);if(s===undefined){FREE.since.set(o,now);continue;}
    if(now-s<FREE.wait)continue;
    const fa=FREE.freedAt.get(o);if(fa!==undefined&&now-fa<FREE.wait*(FREE.idle.get(o)||1))continue;   // ya soltado hace poco: se revisa de vez en cuando (formas compartidas)
    const nr=frRelease(o,now);if(nr&&fa===undefined)FREE.groups++;else if(fa===undefined)FREE.freedAt.set(o,now);
    if(FREE.back0)FREE.idle.set(o,nr?1:Math.min(8,(FREE.idle.get(o)||1)*2));   // v453: si al repasarlo no había nada que soltar, se espera el doble (hasta 6 min); antes se recorría entero cada 45 s
    if(++done>=120)break;if(performance.now()-t0>2){yield;t0=performance.now();}}
  // piezas y grupos instanciados que el detalle por distancia (291) tiene apartados, y lo que está oculto en la escena
  const one=(o,out)=>{if(!out){if(FREE.since.has(o)){FREE.since.delete(o);if(FREE.freedAt.has(o)){FREE.back++;FREE.freedAt.delete(o);}}return;}
    const s=FREE.since.get(o);if(s===undefined){FREE.since.set(o,now);return;}if(now-s<FREE.wait)return;const fa=FREE.freedAt.get(o);if(fa!==undefined&&now-fa<FREE.wait*4)return;
    if(frRelease(o,now)&&fa===undefined)FREE.pieces++;};
  try{const L=DC.list,n=Math.min(L.length,6000);for(let c=0;c<n;c++){if((++k&255)===0)yield;if(FREE.di>=DC.list.length)FREE.di=0;const e=DC.list[FREE.di++];if(e)one(e.m,e.out);}
    for(const E of DC.im)one(E.im,E.out);}catch(e){}
  for(const o of scene.children.slice()){if((++k&255)===0)yield;if(o.isObject3D&&o!==skyMesh&&!o.isLight&&!o.isCamera&&o.parent===scene)one(o,!o.visible);}
  // relieve de los destinos que no se ven (043 lo oculta a más de 2,2 km)
  try{for(const I of ISLANDS){const m=I.mesh;if(!m)continue;if(m.visible){FREE.since.delete(m);continue;}
    const s=FREE.since.get(m);if(s===undefined){FREE.since.set(m,now);continue;}if(now-s<FREE.wait||FREE.freedAt.has(m))continue;
    if(frRelease(m,now))FREE.isl++;}}catch(e){}
  FREE.ms=FREE.ms*0.8+(performance.now()-t0)*0.2;}
// el relieve que vuelve a verse se olvida de cuándo se soltó (si se vuelve a alejar, se suelta otra vez)
function frIslBack(){try{for(const I of ISLANDS){const m=I.mesh;if(m&&m.visible&&FREE.freedAt.has(m)){FREE.freedAt.delete(m);FREE.back++;}}}catch(e){}}
slowTick(()=>{if(typeof state==='undefined'||!state||typeof ui==='undefined'||ui==='start')return;try{frPaso();}catch(e){FREE.g=null;if(!FREE.err){FREE.err=1;console.warn('free',e);}}},100,'292_destinos_bajo_demand:67');
{const R=renderer.render.bind(renderer);renderer.render=function(sc,cam){if(sc===scene&&LZ.list.length){try{lzCheck();}catch(e){}}return R(sc,cam);};}
function frReport(){const m=renderer.info.memory;return 'Soltado de la tarjeta: '+FREE.n+' formas y '+FREE.tex+' texturas ('+(FREE.bytes/1e6).toFixed(1)+' MB) de '+FREE.groups+' grupos, '+FREE.pieces+' piezas apartadas y '+FREE.isl+' relieves · vueltas a subir: '+FREE.back+' · compartidas: '+FREE.sh+
  ' · relieves sombreados al verlos: '+LZ.n+' ('+LZ.ms.toFixed(0)+' ms), pendientes '+LZ.list.length+' · ahora en la tarjeta: '+m.geometries+' formas, '+m.textures+' texturas';}
