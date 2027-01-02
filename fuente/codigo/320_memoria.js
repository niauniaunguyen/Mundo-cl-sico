// ============================================================ MEMORIA (4/12): los destinos, fundidos en pocas mallas
// Medido en el navegador de pruebas (Atenas, nivel bajo, tras arrancar): 970 MB de memoria de JavaScript. Lo que más ocupa no son los
// vértices sino los objetos: cada pieza suelta (una caja de un muro, un peldaño, una teja) lleva su malla, su forma y sus matrices,
// unos 2-3 KB aunque la forma sea de 24 vértices, y hay unas 150.000. Los destinos (las islas y ciudades lejanas) son la mayor parte.
// En el nivel bajo, cuando ya se han hecho los sellados de paredes (100) y los suelos sobre tejados (091), cada destino que está lejos
// se funde: sus piezas fijas, anónimas y sencillas (hasta 400 vértices) se juntan en una malla por material. Lo que se mueve, lo que
// tiene nombre o datos propios, las personas, los animales, las luces, los rótulos y lo transparente no se toca.
// Para que la memoria se libere de verdad se quitan también de las listas de otros sistemas (detalle por distancia 291, tapados 293,
// suelos 091) y los suelos de lo fundido pasan a la vía de mallas grandes del 091.
const MEMF={done:new Set(),n:0,inst:0,pieces:0,meshes:0,ms:0,t:0,err:0,q:null,cur:null,trash:new Set(),nt:0,lim:Infinity,whole:/[?&]mt=0/.test(location.search)};
function memDynUp(o){for(let p=o.parent;p&&p!==scene;p=p.parent){const u=p.userData||{};if(u.arms||u.legs||u.walk||u.anim||u.pose||u.wings||u.tick||u.bp||u.npb||u.pj||u.qa||u.fp||u.noMerge||u.noInst||u.ed||u.dir||u.seg||u.cfg)return true;if(p.isSkinnedMesh||p.isBone)return true;}return false;}
const MEM_UD=new Set(['_cs','cbL']);   // marcas que ponen el descarte (113) y el detalle (309): no impiden fundir
function memElig(m){if(!m.isMesh||m.isInstancedMesh||!m.visible||m.name||Array.isArray(m.material))return false;for(const k in m.userData)if(!MEM_UD.has(k))return false;
  const t=m.material;if(!t||t.transparent||t.type==='MeshBasicMaterial'||t.type==='ShaderMaterial'||(t.emissive&&t.emissive.getHex()>0)||t.alphaTest>0)return false;
  const G=m.geometry;if(!G||!G.attributes||!G.attributes.position||G.morphAttributes&&Object.keys(G.morphAttributes).length)return false;for(const k in G.attributes)if(G.attributes[k].isInterleavedBufferAttribute)return false;return true;}
function memOk(m,movers){if(!memElig(m))return false;if(m.isSkinnedMesh||m.isInstancedMesh||m.isSprite||m.isPoints||m.isLine)return false;
  const G=m.geometry;if(!G.attributes.normal||G.attributes.position.count>400||G.attributes.position.count<3)return false;if(G.attributes.uv2)return false;
  if(memDynUp(m))return false;for(let p=m;p&&p!==scene;p=p.parent)if(movers.has(p))return false;return true;}
function L0box(M){const G=M.geometry,P=G.attributes.position,b=new THREE.Box3();b.setFromBufferAttribute(P);return b;}   // la caja de la forma sin colocar (la del grupo es la de todas las copias)
// L6 (v435): la transformación de vértices, con cuentas directas. Medido: es la mayor parte del coste de cada fundido.
function memFastOk(pa,na){return pa.itemSize===3&&na.itemSize===3&&!pa.normalized&&!na.normalized&&pa.array instanceof Float32Array&&na.array instanceof Float32Array&&pa.array.length>=pa.count*3&&na.array.length>=pa.count*3;}
function memXform(pa,na,n,e,q,P,N,o){const a0=e[0],a1=e[1],a2=e[2],a4=e[4],a5=e[5],a6=e[6],a8=e[8],a9=e[9],a10=e[10],a12=e[12],a13=e[13],a14=e[14],
    b0=q[0],b1=q[1],b2=q[2],b3=q[3],b4=q[4],b5=q[5],b6=q[6],b7=q[7],b8=q[8];
  for(let i=0,j=0;i<n;i++,j+=3){const x=pa[j],y=pa[j+1],z=pa[j+2];P[o+j]=a0*x+a4*y+a8*z+a12;P[o+j+1]=a1*x+a5*y+a9*z+a13;P[o+j+2]=a2*x+a6*y+a10*z+a14;
    const u=na[j],w=na[j+1],t=na[j+2];let nx=b0*u+b3*w+b6*t,ny=b1*u+b4*w+b7*t,nz=b2*u+b5*w+b8*t;const l=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;N[o+j]=nx/l;N[o+j+1]=ny/l;N[o+j+2]=nz/l;}
  MEMF.fast=(MEMF.fast||0)+n;}
// (v512) A trozos: fundir un destino de golpe paraba el juego de 0,05 a 0,8 s, uno tras otro durante los primeros minutos. Ahora cede el
// turno cuando gasta su parte (MEMF.lim) y solo el cambio final va entero. Hasta ese cambio no se toca nada: si te acercas, se abandona.
function memMerge(I){const G=memMergeG(I),l=MEMF.lim;MEMF.lim=Infinity;let r;try{r=G.next();}finally{MEMF.lim=l;}return r.value;}
function* memMergeG(I){const t0=performance.now(),movers=instMovers(),roots=new Set(),buckets=new Map(),taken=[];
  // qué hay en el destino: recorrer toda la escena era, de un tirón, el trozo más largo
  {const R2=Math.pow(I.R*1.4,2),near=(x,z)=>{const dx=x-I.x,dz=z-I.z;return dx*dx+dz*dz<R2;},A=scene.children.slice(),B=CULL.reg.slice();
    for(let i=0;i<A.length;i++){if((i&1023)===1023&&performance.now()>MEMF.lim)yield;const o=A[i];if(o!==skyMesh&&!o.isLight&&near(o.position.x,o.position.z))roots.add(o);}
    for(let i=0;i<B.length;i++){if((i&1023)===1023&&performance.now()>MEMF.lim)yield;const e=B[i];if(!e.gone&&near(e.cx,e.cz))roots.add(e.o);}
    if(performance.now()>MEMF.lim)yield;}
  for(const r of roots){if(k11Dyn(r)&&!r.isMesh)continue;r.updateMatrixWorld(true);
    const all=[];r.traverse(m=>{if(m.isMesh)all.push(m);});if(performance.now()>MEMF.lim)yield;
    for(let ai=0;ai<all.length;ai++){const m=all[ai];if((ai&63)===63&&performance.now()>MEMF.lim)yield;if(!memOk(m,movers))continue;const G=m.geometry,mt=m.material,uv=!!G.attributes.uv,col=!!G.attributes.color,k=mt.uuid+'|'+(uv?1:0)+(col?1:0)+(m.castShadow?1:0)+(m.receiveShadow?1:0);
      let B=buckets.get(k);if(!B){B={mt,uv,col,cs:m.castShadow,rs:m.receiveShadow,L:[],nv:0,ni:0};buckets.set(k,B);}B.L.push(m);B.nv+=G.attributes.position.count;B.ni+=G.index?G.index.count:G.attributes.position.count;}}
  const made=[],nm=new THREE.Matrix3(),v=new THREE.Vector3();
  // 1. piezas que comparten forma y material: una malla instanciada (64 bytes por copia en vez de ~1,4 KB por objeto)
  const byGeo=new Map();for(const B of buckets.values())for(const m of B.L){const k=m.geometry.id+'|'+m.material.id+'|'+(m.castShadow?1:0)+(m.receiveShadow?1:0);let L=byGeo.get(k);if(!L){L=[];byGeo.set(k,L);}L.push(m);}
  const inst=new Set(),bb=new THREE.Box3(),tb=new THREE.Box3();
  for(const L of byGeo.values()){if(L.length<3)continue;if(performance.now()>MEMF.lim)yield;const G0=L[0].geometry;if(!G0.boundingBox)G0.computeBoundingBox();
    const G=new THREE.BufferGeometry();for(const k in G0.attributes)G.setAttribute(k,G0.attributes[k]);if(G0.index)G.setIndex(G0.index);for(const g of G0.groups)G.addGroup(g.start,g.count,g.materialIndex);   // mismos datos (no se duplican), su propia esfera
    const im=new THREE.InstancedMesh(G,L[0].material,L.length);bb.makeEmpty();
    for(let i=0;i<L.length;i++){im.setMatrixAt(i,L[i].matrixWorld);tb.copy(G0.boundingBox).applyMatrix4(L[i].matrixWorld);bb.union(tb);}
    G.boundingBox=bb.clone();G.boundingSphere=bb.getBoundingSphere(new THREE.Sphere());im.castShadow=L[0].castShadow;im.receiveShadow=L[0].receiveShadow;im.matrixAutoUpdate=false;im.userData.memInst=1;im.userData.noMerge=1;im.userData.noInst=1;
    made.push(im);for(const m of L){inst.add(m);taken.push(m);}}
  for(const B of buckets.values()){B.L=B.L.filter(m=>!inst.has(m));B.nv=0;B.ni=0;for(const m of B.L){const G=m.geometry;B.nv+=G.attributes.position.count;B.ni+=G.index?G.index.count:G.attributes.position.count;}
    if(B.uv&&!B.mt.map&&!B.mt.normalMap&&!B.mt.bumpMap&&!B.mt.alphaMap)B.uv=false;}   // sin texturas, las coordenadas de textura sobran
  // 2. el resto (formas únicas): fundidas en una malla por material
  for(const B of buckets.values()){if(B.L.length<4)continue;
    const P=new Float32Array(B.nv*3),N=new Float32Array(B.nv*3),U=B.uv?new Float32Array(B.nv*2):null,C=B.col?new Float32Array(B.nv*3):null,X=B.nv>65535?new Uint32Array(B.ni):new Uint16Array(B.ni);let o=0,q=0;
    for(const m of B.L){if(performance.now()>MEMF.lim)yield;const G=m.geometry,pa=G.attributes.position,na=G.attributes.normal,n=pa.count;nm.getNormalMatrix(m.matrixWorld);
      if(memFastOk(pa,na))memXform(pa.array,na.array,n,m.matrixWorld.elements,nm.elements,P,N,o*3);   // L6: cuentas directas sobre las listas (sin objetos ni llamadas por vértice)
      else for(let i=0;i<n;i++){v.fromBufferAttribute(pa,i).applyMatrix4(m.matrixWorld);P[(o+i)*3]=v.x;P[(o+i)*3+1]=v.y;P[(o+i)*3+2]=v.z;v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();N[(o+i)*3]=v.x;N[(o+i)*3+1]=v.y;N[(o+i)*3+2]=v.z;}
      if(U){const ua=G.attributes.uv;for(let i=0;i<n;i++){U[(o+i)*2]=ua.getX(i);U[(o+i)*2+1]=ua.getY(i);}}
      if(C){const ca=G.attributes.color;for(let i=0;i<n;i++){C[(o+i)*3]=ca.getX(i);C[(o+i)*3+1]=ca.getY(i);C[(o+i)*3+2]=ca.getZ(i);}}
      if(G.index){const ia=G.index.array;for(let i=0;i<ia.length;i++)X[q++]=ia[i]+o;}else for(let i=0;i<n;i++)X[q++]=o+i;
      // si la malla está reflejada (escala negativa), se dan la vuelta a sus triángulos para que no se vean del revés
      if(m.matrixWorld.determinant()<0){const s=q-(G.index?G.index.count:n);for(let t=s;t<q;t+=3){const a=X[t+1];X[t+1]=X[t+2];X[t+2]=a;}}
      o+=n;}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));if(U)G.setAttribute('uv',new THREE.BufferAttribute(U,2));if(C)G.setAttribute('color',new THREE.BufferAttribute(C,3));G.setIndex(new THREE.BufferAttribute(X,1));
    if(performance.now()>MEMF.lim)yield;G.computeBoundingBox();G.computeBoundingSphere();
    const M=new THREE.Mesh(G,B.mt);M.castShadow=B.cs;M.receiveShadow=B.rs;M.matrixAutoUpdate=false;M.updateMatrix();M.updateMatrixWorld(true);M.userData.memMerged=1;M.userData.noMerge=1;M.userData.noInst=1;
    made.push(M);for(const m of B.L)taken.push(m);}
  if(!made.length){MEMF.done.add(I.id);return 0;}
  if(performance.now()>MEMF.lim-2)yield;   // el cambio, en una imagen propia
  const tc=performance.now();
  const gone=new Set(taken);
  for(const m of taken){if(m.parent)m.parent.remove(m);try{m.geometry.dispose();}catch(e){}const e=CULL.idx.get(m);if(e){e.gone=true;CULL.idx.delete(m);if(e.out)CULL.out--;}try{K11F.roots.delete(m);}catch(x){}}
  // listas de otros sistemas
  try{if(typeof DC!=='undefined'){DC.list=DC.list.filter(e=>!gone.has(e.m));}}catch(e){}
  // los grupos que se han quedado vacíos salen del descarte por distancia; las mallas nuevas entran en la escena (y CULL las apunta)
  for(const r of roots){if(!r.isMesh&&!r.children.length){gone.add(r);const e=CULL.idx.get(r);if(e){e.gone=true;CULL.idx.delete(r);if(e.out)CULL.out--;}if(r.parent)r.parent.remove(r);try{K11F.roots.delete(r);}catch(x){}}}
  for(const o of gone)MEMF.trash.add(o);MEMF.nt=(MEMF.nt||0)+1;
  for(const M of made)scene.add(M);
  try{if(typeof cullRegister==='function')cullRegister(made.length+50);}catch(e){}
  // el sellado no debe creer que hay construcciones nuevas: en su próxima mirada vuelve a contar y se queda con ese número
  try{if(typeof SEAL2!=='undefined'&&SEAL2.done)SEAL2.nch=undefined;}catch(e){}
  MEMF.done.add(I.id);MEMF.n++;MEMF.pieces+=taken.length;MEMF.meshes+=made.length;MEMF.inst+=inst.size;{const c=performance.now()-tc;MEMF.cms=(MEMF.cms||0)+c;if(c>(MEMF.cmax||0))MEMF.cmax=c;}
  if(MEMF.cur)MEMF.cur.over=true;   // hecho: lo que queda no se puede abandonar
  // los suelos de las mallas nuevas y, cada ocho destinos, sacar lo quitado de las listas grandes. Mientras tanto no estorba: está a más de 700 m
  if(performance.now()>MEMF.lim)yield;
  for(const M of made){if(performance.now()>MEMF.lim)yield;try{if(typeof RF!=='undefined'&&RF.ok){if(M.isInstancedMesh){const G=M.geometry,m4=new THREE.Matrix4(),b=new THREE.Box3();if(!G.boundingBox)G.computeBoundingBox();const g0=L0box(M);for(let i=0;i<M.count;i++){M.getMatrixAt(i,m4);b.copy(g0).applyMatrix4(m4);if(b.max.y-b.min.y<0.05&&b.max.x-b.min.x<0.5)continue;rfAdd({o:M,i},b);}}else rfBig(M);}}catch(e){}}
  if(MEMF.nt>=8||!MEMF.q||MEMF.q.every(o=>MEMF.done.has(o.id)))yield* memSweep();
  return taken.length;}
function* memSweep(){const gone=MEMF.trash;MEMF.trash=new Set();MEMF.nt=0;if(!gone.size)return;let n=0;const due=()=>performance.now()>MEMF.lim;
  try{if(typeof RF!=='undefined'&&RF.ok)for(const[k,a]of RF.grid){if((++n&63)===0&&due())yield;let hit=false;for(const e of a)if(gone.has(e.o)){hit=true;break;}if(!hit)continue;const b=a.filter(e=>!gone.has(e.o));if(b.length)RF.grid.set(k,b);else RF.grid.delete(k);}}catch(e){}
  if(due())yield;
  try{if(typeof DC!=='undefined'){DC.topL=DC.topL.filter(T=>!gone.has(T.o));if(DC.tops&&DC.tops.delete)for(const o of gone)DC.tops.delete(o);}}catch(e){}
  if(due())yield;
  try{if(typeof OQ!=='undefined'){OQ.topL=OQ.topL.filter(o=>!gone.has(o));if(OQ.tops&&OQ.tops.delete)for(const o of gone)OQ.tops.delete(o);
    for(const C of OQ.cl.slice()){if(due())yield;let ch=false;for(const it of C.items)if(it.meshes&&it.meshes.some(x=>gone.has(x))){it.meshes=it.meshes.filter(x=>!gone.has(x));ch=true;}
      if(ch||C.items.some(it=>gone.has(it.top)||gone.has(it.o)))C.items=C.items.filter(it=>(!it.meshes||it.meshes.length)&&!gone.has(it.top)&&!gone.has(it.o));}}}catch(e){}
  MEMF.sweeps=(MEMF.sweeps||0)+1;}
function memStep(){const C=MEMF.cur,I=C.I;const near=Math.hypot(player.x-I.x,player.z-I.z)<I.R+700;if(near&&!C.over){MEMF.cur=null;MEMF.drop=(MEMF.drop||0)+1;return;}
  const t=performance.now();MEMF.lim=near?Infinity:t+(ui==='play'?5:30);try{if(C.g.next().done)MEMF.cur=null;}catch(e){MEMF.cur=null;MEMF.done.add(I.id);if(!MEMF.err){MEMF.err=String(e).slice(0,140);console.warn('mem',e);}}
  const d=performance.now()-t;MEMF.steps=(MEMF.steps||0)+1;MEMF.ms+=d;if(d>(MEMF.smax||0))MEMF.smax=d;}
function memfTick(dt){if(!cb3Low()||typeof ISLANDS==='undefined')return;if(MEMF.cur){memStep();return;}MEMF.t+=dt;if(MEMF.t<2)return;MEMF.t=0;
  if(typeof SEAL2==='undefined'||!SEAL2.done||typeof RF==='undefined'||!RF.ok)return;
  if(!MEMF.q)MEMF.q=ISLANDS.filter(I=>I&&I.id&&isFinite(I.x)&&I.R&&(Math.abs(I.x)>6000||Math.abs(I.z)>6000)).slice();
  for(let k=0;k<MEMF.q.length;k++){const I=MEMF.q[k];if(MEMF.done.has(I.id))continue;if(Math.hypot(player.x-I.x,player.z-I.z)<I.R+700)continue;
    if(MEMF.whole){try{memMerge(I);}catch(e){MEMF.done.add(I.id);if(!MEMF.err)MEMF.err=String(e).slice(0,140);}}else{MEMF.cur={I,g:memMergeG(I)};memStep();}return;}}
gfHook('320_memoria:76',function(dt){try{if(state&&ui!=='start')memfTick(dt);}catch(e){}});
function memReport(){return 'Memoria: '+MEMF.n+' destinos fundidos, '+MEMF.pieces+' piezas ('+MEMF.inst+' como copias instanciadas) en '+MEMF.meshes+' mallas ('+MEMF.ms.toFixed(0)+' ms)'+(MEMF.steps?' · a trozos: '+MEMF.steps+' ('+(MEMF.ms/MEMF.steps).toFixed(1)+' ms de media, el peor '+(MEMF.smax||0).toFixed(0)+'; el cambio final, hasta '+(MEMF.cmax||0).toFixed(0)+' ms)'+(MEMF.drop?' · abandonados al acercarte '+MEMF.drop:''):' · de golpe')+(MEMF.err?' · ERROR '+MEMF.err:'');}
// ============================================================ PERSONAS: directamente con la figura de una malla (nivel bajo)
// Medido: las figuras de Blender de una malla (269) se cargaban unos 90 s después de arrancar, cuando ya estaban hechas las de 21 mallas
// (148 transeúntes: ~3.000 mallas con esqueleto y ~10.000 objetos), y se iban cambiando de 6 en 6. En el nivel bajo: la de una malla se
// pide desde el principio; mientras llega, la gente sigue con su figura sencilla; cuando llega, se hacen de una vez con la de una malla.
const PPL1={held:0,swapped:false,early:false};
function ppl1All(){try{const L=BP_MODE[MODE]||[];return L.length>0&&L.every(k=>BP1.tpl[k]);}catch(e){return true;}}
for(const n of['bpSwap','bpPatrol']){try{const f=eval(n);if(typeof f!=='function')continue;const w=function(){if(cb3Low()&&!ppl1All()){PPL1.held++;PPL1['p_'+n]=1;return;}return f.apply(this,arguments);};eval(n+'=w');}catch(e){}}
{const f=bpConv;bpConv=function(){if(cb3Low()&&!ppl1All()){PPL1.held++;return null;}return f.apply(this,arguments);};}
gfHook('320_memoria:86',function(dt){try{if(!state||ui==='start'||!cb3Low())return;
  if(!PPL1.early&&typeof bp1Load==='function'&&typeof bpBytes==='function'){PPL1.early=true;bp1Load();}
  if(!PPL1.swapped&&ppl1All()&&typeof BP!=='undefined'&&BP.ready){PPL1.swapped=true;try{if(PPL1.p_bpSwap)bpSwap();if(PPL1.p_bpPatrol)bpPatrol();}catch(e){console.warn('ppl1',e);}}
  if(PPL1.swapped&&typeof bp1Convert==='function')bp1Convert(4);   // las que ya fueran de varias mallas, más deprisa
  }catch(e){}});
function ppl1Report(){return 'Personas: '+(PPL1.swapped?'figuras de una malla desde el principio':'esperando la figura de una malla')+' · conversiones aplazadas '+PPL1.held;}
// ============================================================ RELIEVES DE LOS DESTINOS: lo que sobra, fuera (nivel bajo)
// Los relieves (~100 destinos, unos 8 millones de vértices) eran la mayor parte de los datos de vértices: 56 bytes por vértice.
//  · las coordenadas de textura (uv) no las usa el material del terreno (la textura va por la posición, 036 triplanar): fuera.
//  · las normales de un relieve que lleva más de 90 s sin verse se sueltan; el paso perezoso del 292 (LZ) las vuelve a calcular
//    justo antes de que se vea otra vez (como la primera vez).
//  · el orden de los triángulos es igual en todas las cuadrículas del mismo tamaño: uno compartido.
const TRM={uv:0,uvB:0,nrm:0,nrmB:0,idx:0,idxB:0,since:new Map(),canon:new Map(),t:0};
function trmTerrain(m){if(!m||!m.geometry||!m.geometry.attributes||Array.isArray(m.material))return false;const mt=m.material;try{if(typeof TERR_MATS!=='undefined'&&TERR_MATS.includes(mt))return true;return !!(mt.customProgramCacheKey&&/^terr/.test(mt.customProgramCacheKey()));}catch(e){return false;}}   // su textura va por la posición (vTpPos), no por las uv
function trmSlim(g){
    if(g.attributes.uv){TRM.uvB+=g.attributes.uv.array.byteLength;g.deleteAttribute('uv');TRM.uv++;}
    if(g.index&&!g.userData.trmIdx){g.userData.trmIdx=1;const A=g.index.array,k=A.constructor.name+A.length+'|'+A[1]+'|'+A[A.length-1];const c=TRM.canon.get(k);
      if(!c)TRM.canon.set(k,g.index);else if(c!==g.index){let same=true;const B=c.array;for(let i=0;i<A.length;i+=97)if(A[i]!==B[i]){same=false;break;}if(same){TRM.idxB+=A.byteLength;g.setIndex(c);TRM.idx++;}}}}
function trmTick(dt){if(!cb3Low()||typeof ISLANDS==='undefined')return;TRM.t+=dt;if(TRM.t<3)return;TRM.t=0;const now=performance.now()/1000;
  for(const I of ISLANDS){const m=I&&I.mesh;if(!trmTerrain(m))continue;const g=m.geometry;trmSlim(g);
    if(m.visible&&m.parent){TRM.since.delete(I);continue;}
    if(!g.attributes.normal||g.userData.lzN)continue;
    const s=TRM.since.get(I);if(s===undefined){TRM.since.set(I,now);continue;}if(now-s<90)continue;
    if(typeof LZ==='undefined')continue;TRM.nrmB+=g.attributes.normal.array.byteLength;g.deleteAttribute('normal');g.userData.lzN=1;if(!LZ.list.includes(I))LZ.list.push(I);TRM.nrm++;TRM.since.delete(I);}}
gfHook('320_memoria:109',function(dt){try{if(state&&ui!=='start')trmTick(dt);}catch(e){if(!TRM.err){TRM.err=String(e).slice(0,120);console.warn('trm',e);}}});
function trmReport(){return 'Relieves: sin uv '+TRM.uv+' ('+(TRM.uvB/1e6).toFixed(0)+' MB), normales soltadas '+TRM.nrm+' ('+(TRM.nrmB/1e6).toFixed(0)+' MB), índices compartidos '+TRM.idx+' ('+(TRM.idxB/1e6).toFixed(0)+' MB)'+(TRM.err?' · ERROR '+TRM.err:'');}
