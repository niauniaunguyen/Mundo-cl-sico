// ============================================================ PLAN DE 30 FPS · INFORME 22 (11/12): LA VEGETACIÓN LEJANA, MÁS SENCILLA Y SOLO LA DEL ENCUADRE
// Informe 22: en los sitios lentos de fuera de la ciudad (Diocares, Cinosarges, Liceo, Hálade) manda la tarjeta gráfica (32-37 ms) y lo
// que más pesa es la vegetación: ~500.000 triángulos en Cinosarges. Medido sin pantalla allí: casi todo son las copas (420 triángulos)
// y los troncos (192) de ~500 árboles, juntados en una lista por tipo (369) y dibujados todos con el modelo completo, desde 12 m hasta
// 650 m, y también los que quedan a la espalda (la lista entera entra si una parte se ve).
// Aquí, justo antes de dibujar con la cámara principal (niveles bajo y medio), cada lista de vegetación repetida (copias de 40 a 1.500
// triángulos) se reparte en dos copias: los árboles cercanos con su modelo de siempre y los que están a más de VGL.D m con una versión
// sencilla del mismo (vértices juntados en cubitos, cada vez más grandes hasta quedarse con ~un tercio de los triángulos); los que caen fuera del encuadre
// (ensanchado 15° por lado) o miden menos de un píxel no van en ninguna. Solo se rehace al andar 3 m, girar más de 10° o cambiar la lista. Con sombras, las listas que dan
// sombra se dejan como estaban (la sombra de un árbol de fuera del encuadre puede caer dentro). Los árboles detallados de cerca (215,
// de miles de triángulos) no se tocan. Va antes que 369 en el orden de dibujo, así que ve ya sus listas juntadas.
// ?vl=0 (o ?nuevo=0) lo apaga; VGL.off=1 en marcha. Prefijo vgl, objeto VGL.
const VGL={D:{bajo:60,medio:90},E:new WeakMap(),dec:new Map(),sph:new Map(),cam:new Float64Array(16),moved:true,lists:0,n:0,nf:0,out:0,tiny:0,tri0:0,tri1:0,re:0,ok:0,dtri:[0,0],err:null,
  off:/[?&](vl|nuevo)=0/.test(location.search)};
function vglTier(){if(VGL.off)return null;let t='alto';try{t=k9Tier();}catch(e){}return t==='alto'?null:t;}
// la esfera de UNA copia (la de la geometría es la de toda la zona: 043 la pone así para descartar la lista entera)
const _vglB=new THREE.Box3();
function vglSph(G){const key=G.attributes.position;let S=VGL.sph.get(key);if(S)return S;_vglB.setFromBufferAttribute(key);S=_vglB.getBoundingSphere(new THREE.Sphere());VGL.sph.set(key,S);return S;}
// la versión sencilla de una pieza de vegetación (compartida por todas las listas que usan la misma forma)
function vglDec(G){const key=G.attributes.position;if(VGL.dec.has(key))return VGL.dec.get(key);let D=null;
  try{const P=G.attributes.position,A=G.attributes,names=Object.keys(A).filter(k=>!A[k].isInterleavedBufferAttribute),rad=vglSph(G).radius;
    const I=G.index?G.index.array:null,nt=I?I.length:P.count;
    // cubitos cada vez más grandes hasta quedarse con ~un tercio de los triángulos (las copas de bolas juntadas no bajan con cubitos finos)
    for(const f of [6,4.5,3.5,2.6,2]){const cs=Math.max(0.02,rad/f),map=new Int32Array(P.count),K=new Map(),rep=[];
      for(let i=0;i<P.count;i++){const k=Math.round(P.getX(i)/cs)+','+Math.round(P.getY(i)/cs)+','+Math.round(P.getZ(i)/cs);let j=K.get(k);if(j===undefined){j=rep.length;K.set(k,j);rep.push(i);}map[i]=j;}
      const idx=[],seen=new Set();
      for(let t=0;t<nt;t+=3){const a=map[I?I[t]:t],b=map[I?I[t+1]:t+1],c=map[I?I[t+2]:t+2];if(a===b||b===c||a===c)continue;
        const s=a<b?(a<c?a+','+(b<c?b+','+c:c+','+b):c+','+a+','+b):(b<c?b+','+(a<c?a+','+c:c+','+a):c+','+b+','+a);if(seen.has(s))continue;seen.add(s);idx.push(a,b,c);}
      if(idx.length<9)break;if(idx.length>nt*0.4)continue;
      D=new THREE.BufferGeometry();for(const nm of names){const S=A[nm],w=S.itemSize,arr=new S.array.constructor(rep.length*w);
        for(let j=0;j<rep.length;j++)for(let e=0;e<w;e++)arr[j*w+e]=S.array[rep[j]*w+e];D.setAttribute(nm,new THREE.BufferAttribute(arr,w,S.normalized));}
      D.setIndex(rep.length>65535?new THREE.Uint32BufferAttribute(idx,1):new THREE.Uint16BufferAttribute(idx,1));D.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e9);VGL.dtri[0]+=nt/3;VGL.dtri[1]+=idx.length/3;break;}
  }catch(e){if(!VGL.err)VGL.err=String(e&&e.message||e).slice(0,140);D=null;}
  VGL.dec.set(key,D);return D;}
function vglShare(G){const S=new THREE.BufferGeometry();for(const k in G.attributes)S.setAttribute(k,G.attributes[k]);if(G.index)S.setIndex(G.index);S.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e9);return S;}
function vglIm(old,G,src,cap){if(old&&old.userData.cap>=cap&&!!old.instanceColor===!!src.instanceColor){old.material=src.material;return old;}let c=64;while(c<cap)c*=2;
  const M=new THREE.InstancedMesh(G,src.material,c);M.frustumCulled=false;M.matrixAutoUpdate=false;M.castShadow=src.castShadow;M.receiveShadow=src.receiveShadow;M.renderOrder=src.renderOrder;M.layers.mask=src.layers.mask;
  M.userData.veg=1;M.userData.vgl=1;M.userData.noMerge=1;M.userData.noCull=1;M.userData.cap=c;M.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  if(src.instanceColor){M.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(c*3),3);M.instanceColor.setUsage(THREE.DynamicDrawUsage);}
  if(old)try{old.dispose&&old.dispose();}catch(e){}return M;}
const _vglF=new THREE.Frustum(),_vglM=new THREE.Matrix4(),_vglP=new THREE.Matrix4();
function vglSplit(o,E,D,Kp,cp){const G=o.geometry,bs=vglSph(G),a=o.instanceMatrix.array,n=o.count,ca=o.instanceColor?o.instanceColor.array:null;
  if(!E.near||E.near.userData.cap<n||!!E.near.instanceColor!==!!ca){E.near=vglIm(E.near,E.gN||(E.gN=vglShare(G)),o,n);}else E.near.material=o.material;
  const dg=vglDec(G);if(dg){if(!E.far||E.far.userData.cap<n||!!E.far.instanceColor!==!!ca)E.far=vglIm(E.far,dg,o,n);else E.far.material=o.material;}
  const NA=E.near.instanceMatrix.array,FA=dg?E.far.instanceMatrix.array:null,NC=ca?E.near.instanceColor.array:null,FC=ca&&dg?E.far.instanceColor.array:null,P=_vglF.planes;
  let nn=0,nf=0,out=0,tiny=0;
  for(let i=0;i<n;i++){const e=i*16;if(a[e]===0&&a[e+1]===0&&a[e+2]===0&&a[e+5]===0)continue;
    const x=a[e]*bs.center.x+a[e+4]*bs.center.y+a[e+8]*bs.center.z+a[e+12],y=a[e+1]*bs.center.x+a[e+5]*bs.center.y+a[e+9]*bs.center.z+a[e+13],z=a[e+2]*bs.center.x+a[e+6]*bs.center.y+a[e+10]*bs.center.z+a[e+14];
    const s=Math.sqrt(Math.max(a[e]*a[e]+a[e+1]*a[e+1]+a[e+2]*a[e+2],a[e+4]*a[e+4]+a[e+5]*a[e+5]+a[e+6]*a[e+6],a[e+8]*a[e+8]+a[e+9]*a[e+9]+a[e+10]*a[e+10])),r=bs.radius*s;
    let inF=true;for(let k=0;k<6;k++){const p=P[k];if(p.normal.x*x+p.normal.y*y+p.normal.z*z+p.constant<-r){inF=false;break;}}if(!inF){out++;continue;}
    const d=Math.hypot(x-cp.x,y-cp.y,z-cp.z);if(d>r&&r/d*Kp<0.8){tiny++;continue;}
    if(FA&&d-r>D){FA.set(a.subarray(e,e+16),nf*16);if(FC)FC.set(ca.subarray(i*3,i*3+3),nf*3);nf++;}else{NA.set(a.subarray(e,e+16),nn*16);if(NC)NC.set(ca.subarray(i*3,i*3+3),nn*3);nn++;}}
  E.near.count=nn;E.near.instanceMatrix.needsUpdate=true;if(NC)E.near.instanceColor.needsUpdate=true;
  if(dg){E.far.count=nf;E.far.instanceMatrix.needsUpdate=true;if(FC)E.far.instanceColor.needsUpdate=true;}
  E.nn=nn;E.nf=nf;E.out=out;E.tiny=tiny;E.t=(G.index?G.index.count:G.attributes.position.count)/3;E.td=dg?(dg.index.count/3):E.t;}
// informe 23 · 2: antes se recorrían en cada imagen todos los hijos de la escena (~11.000) buscando listas de vegetación; ahora se
// apuntan cada 90 imágenes (o si cambia el número de hijos) y se les suman las que 369 acaba de juntar
VGL.cache=[];VGL.cf=0;VGL.cn=-1;VGL.cl=[];
function vglCands(sc){const ch=sc.children;if(VGL.cf--<=0||Math.abs(ch.length-VGL.cn)>8){VGL.cf=90;VGL.cn=ch.length;VGL.cache.length=0;for(const o of ch)if(o.isInstancedMesh&&o.userData.veg&&!o.userData.vgl&&!o.userData.cpt)VGL.cache.push(o);}
  const L=VGL.cl;L.length=0;for(const o of VGL.cache)if(o.parent===sc)L.push(o);try{for(const o of CPT.used)if(o.userData.veg&&o.parent===sc)L.push(o);}catch(e){}return L;}
{const R=renderer.render;renderer.render=function(sc,cam){const tier=(sc===scene&&cam===camera)?vglTier():null;if(!tier)return R.apply(this,arguments);
  const hid=[],add=[];
  try{cam.updateMatrixWorld();const me=cam.matrixWorld.elements,C=VGL.cam;
    // informe 23: rehacerlo en cada giro (la prueba gira sin parar) costaba más de lo que ahorraba; ahora el encuadre se toma 15° más
    // ancho por cada lado y solo se rehace al andar 3 m o girar más de 10°
    const mv=!VGL.ok||Math.hypot(me[12]-C[12],me[13]-C[13],me[14]-C[14])>3||me[8]*C[8]+me[9]*C[9]+me[10]*C[10]<0.985;
    if(mv){VGL.ok=1;VGL.re++;for(let k=0;k<16;k++)C[k]=me[k];const nr=cam.near||0.1,fr=cam.far||2000,tv=Math.tan(Math.min(80,(cam.fov||60)/2+15)*Math.PI/180),
      th=Math.tan(Math.min(80,Math.atan(Math.tan((cam.fov||60)*Math.PI/360)*(cam.aspect||1))*180/Math.PI+15)*Math.PI/180);
      _vglP.makePerspective(-nr*th,nr*th,nr*tv,-nr*tv,nr,fr);_vglM.multiplyMatrices(_vglP,_vglM.copy(cam.matrixWorld).invert());_vglF.setFromProjectionMatrix(_vglM);}
    const sh=renderer.shadowMap.enabled,D=VGL.D[tier]||60,Kp=renderer.domElement.height/2/Math.tan((cam.fov||60)*Math.PI/360),cp=cam.position;
    let lists=0,nn=0,nf=0,out=0,tiny=0,t0=0,t1=0;
    for(const o of vglCands(sc)){if(!o.isInstancedMesh||!o.visible||!o.userData.veg||o.userData.vgl||o.count<8||Array.isArray(o.material)||!cam.layers.test(o.layers))continue;
      if(sh&&o.castShadow)continue;const G=o.geometry,tri=(G.index?G.index.count:G.attributes.position.count)/3;if(tri<40||tri>1500)continue;
      const w=o.matrixWorld.elements;if(w[12]!==0||w[13]!==0||w[14]!==0||w[0]!==1||w[5]!==1||w[10]!==1)continue;
      let E=VGL.E.get(o);if(!E){E={sig:''};VGL.E.set(o,E);}
      const sig=o.count+':'+o.instanceMatrix.version+':'+(o.instanceColor?o.instanceColor.version:0)+':'+G.attributes.position.version;
      if(mv||sig!==E.sig||!E.near){vglSplit(o,E,D,Kp,cp);E.sig=sig;}
      o.visible=false;hid.push(o);if(E.nn){sc.add(E.near);add.push(E.near);}if(E.far&&E.nf){sc.add(E.far);add.push(E.far);}
      lists++;nn+=E.nn;nf+=E.nf;out+=E.out;tiny+=E.tiny;t0+=E.t*o.count;t1+=E.t*E.nn+E.td*E.nf;}
    VGL.lists=lists;VGL.n=nn;VGL.nf=nf;VGL.out=out;VGL.tiny=tiny;VGL.tri0=t0;VGL.tri1=t1;
  }catch(e){if(!VGL.err)VGL.err=String(e&&e.message||e).slice(0,140);for(const o of hid)o.visible=true;hid.length=0;for(const M of add)sc.remove(M);add.length=0;}
  try{return R.apply(this,arguments);}finally{for(const o of hid)o.visible=true;for(const M of add)sc.remove(M);}};}
function vglReport(){return 'Vegetación lejana: '+(vglTier()?'sí':'no')+' · '+VGL.lists+' listas · árboles y matas: '+VGL.n+' completos, '+VGL.nf+' sencillos (a más de '+(VGL.D[vglTier()]||'?')+' m), '+VGL.out+' fuera del encuadre, '+VGL.tiny+' de menos de un píxel · rehecho '+VGL.re+' veces · '+
  Math.round(VGL.tri0/1000)+'k → '+Math.round(VGL.tri1/1000)+'k triángulos · piezas simplificadas '+Math.round(VGL.dtri[0])+' → '+Math.round(VGL.dtri[1])+' triángulos'+(VGL.err?' · ERROR '+VGL.err:'');}
