// ============================================================ PLAN DE 30 FPS · FASE 2 (10/12): LAS PERSONAS A MEDIA DISTANCIA, MÁS SENCILLAS
// Informe 13: las personas son ~390.000 triángulos en el Ágora. Sin pantalla, entre 30 y 70 m pesan sobre todo dos cosas:
//  · las figuras de Blender en su versión aligerada (~3.200 triángulos cada una; 269 y 279 la ponen a partir de 10 m en el nivel bajo);
//  · las figuras hechas de piezas, ya fundidas en una malla por 341 (5.000-7.000 triángulos), que solo pasaban a la copia
//    simplificada a más de 70 m.
// Aquí: (1) a más de PM.D m (30 en el nivel bajo, 40 en el medio), la figura de Blender aligerada pasa a una tercera versión de ~800
// triángulos (vértices juntados en cubitos; conserva huesos, pesos y coordenadas de textura del vértice que queda, así que anda y
// se viste igual); vuelve la aligerada a menos de PM.D-5 m. Solo se cambia si lleva la aligerada: el cambio de 269/279 entre completa
// y aligerada sigue igual. (2) La copia simplificada de 341 se usa desde PM.D+4 m en vez de 70 (FF.farD).
// Niveles bajo y medio; ?pm=0 (o ?nuevo=0) lo apaga. Prefijo pm, objeto PMD.
const PMD={D:{bajo:30,medio:40},mid:new Map(),t:0,on:0,tri:[0,0],err:null,low:new Set()};
function pmOn(){let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto'&&!/[?&](pm|nuevo)=0/.test(location.search);}
function pmDist(){let t='alto';try{t=k9Tier();}catch(e){}return PMD.D[t]||40;}
// la versión de ~800 triángulos de una geometría aligerada (se rehace si 345/346 cambian sus atributos: dobladillos, atlas de ropa)
function pmSig(G){let s='';for(const k in G.attributes)s+=k+G.attributes[k].version+';';return s;}
function pmDec(G){const sig=pmSig(G);let E=PMD.mid.get(G);if(E&&E.sig===sig)return E.D;
  if(G.groups&&G.groups.length>1){PMD.mid.set(G,{sig,D:null});return null;}   // varias partes con material propio: no se toca
  const P=G.attributes.position,A=G.attributes,names=Object.keys(A).filter(k=>!A[k].isInterleavedBufferAttribute),I=G.index?G.index.array:null,nt=I?I.length:P.count;
  if(!G.boundingSphere)G.computeBoundingSphere();const r=G.boundingSphere.radius||1;let cs=r/14,idx=null,rep=null;
  for(let tr=0;tr<6;tr++){const K=new Map(),map=new Int32Array(P.count);rep=[];
    for(let i=0;i<P.count;i++){const k=Math.round(P.getX(i)/cs)+','+Math.round(P.getY(i)/cs)+','+Math.round(P.getZ(i)/cs);let j=K.get(k);if(j===undefined){j=rep.length;K.set(k,j);rep.push(i);}map[i]=j;}
    idx=[];for(let t=0;t<nt;t+=3){const a=map[I?I[t]:t],b=map[I?I[t+1]:t+1],c=map[I?I[t+2]:t+2];if(a!==b&&b!==c&&a!==c)idx.push(a,b,c);}
    if(idx.length/3<=1000)break;cs*=1.3;}
  let D=null;if(idx.length<nt*0.6){D=new THREE.BufferGeometry();
    for(const nm of names){const S=A[nm],w=S.itemSize,C=S.array.constructor,arr=new C(rep.length*w);for(let j=0;j<rep.length;j++)for(let e=0;e<w;e++)arr[j*w+e]=S.array[rep[j]*w+e];D.setAttribute(nm,new THREE.BufferAttribute(arr,w,S.normalized));}
    D.setIndex(rep.length>65535?new THREE.Uint32BufferAttribute(idx,1):new THREE.Uint16BufferAttribute(idx,1));
    D.boundingSphere=G.boundingSphere.clone();if(G.boundingBox)D.boundingBox=G.boundingBox.clone();D.userData.pmMid=1;PMD.tri=[nt/3,idx.length/3];}
  // la anterior se libera (three.js la guarda hasta dispose): las figuras que la llevaban pasan a la nueva en la vuelta siguiente
  if(E&&E.D&&E.D!==D){const O=E.D;setTimeout(()=>{try{O.dispose();}catch(e){}},1000);}PMD.rebuilt=(PMD.rebuilt||0)+1;
  PMD.mid.set(G,{sig,D});return D;}
// las mallas con esqueleto de las figuras de Blender (paseantes, escenas y gentío)
function pmMeshes(){const L=[];const add=me=>{if(me&&me.isSkinnedMesh)L.push(me);};
  try{for(const g of BP.list){const U=g.userData.bp1;if(U)add(U.me);}}catch(e){}
  try{if(typeof BPF!=='undefined')for(const g of BPF.list){const U=g.userData.bp1;if(U)add(U.me);}}catch(e){}
  try{for(const e of NPB.list){if(e.f)add(e.f.me);}}catch(e){}
  return L;}
function pmTick(){const on=pmOn(),now=performance.now();
  try{FF.farD=on?pmDist()+4:70;}catch(e){}
  PMD.low.clear();for(const k in BP1.low)if(BP1.low[k])PMD.low.add(BP1.low[k]);
  if(!on){if(PMD.on)for(const me of pmMeshes()){const u=me.userData;if(u.pmFrom&&me.geometry===u.pmTo)me.geometry=u.pmFrom;u.pmFrom=u.pmTo=null;}PMD.on=0;return;}
  if(now<PMD.t)return;PMD.t=now+250;const D=pmDist(),cx=camera.position.x,cz=camera.position.z;let n=0;
  for(const me of pmMeshes()){const u=me.userData,e=me.matrixWorld.elements,d=Math.hypot(e[12]-cx,e[14]-cz);
    if(u.pmTo&&me.geometry===u.pmTo){if(d<D-5||!PMD.low.has(u.pmFrom)){me.geometry=u.pmFrom;u.pmFrom=u.pmTo=null;}else{const M=pmDec(u.pmFrom);if(M&&M!==u.pmTo){me.geometry=M;u.pmTo=M;}n++;}continue;}
    u.pmFrom=u.pmTo=null;
    if(d>D&&PMD.low.has(me.geometry)){const M=pmDec(me.geometry);if(M){u.pmFrom=me.geometry;u.pmTo=M;me.geometry=M;n++;}}}
  PMD.on=n;}
gfHook('357_personas_a_media_distancia',function(){try{if(typeof state!=='undefined'&&state&&typeof BP1!=='undefined')pmTick();}catch(e){if(!PMD.err){PMD.err=String(e&&e.message||e).slice(0,140);console.warn('pm',e);}}});
function pmReport(){return 'Personas a media distancia: '+PMD.on+' figuras de Blender con la versión de ~'+Math.round(PMD.tri[1])+' triángulos (aligerada '+Math.round(PMD.tri[0])+') a más de '+pmDist()+' m · copia simplificada de las de piezas desde '+(typeof FF!=='undefined'?FF.farD:'?')+' m'+(PMD.err?' · error: '+PMD.err:'');}
