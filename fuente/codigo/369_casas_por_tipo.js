// ============================================================ PLAN DE 20 FPS · 5 (9/12): CASAS Y MUROS, UNA LISTA POR TIPO DE PIEZA
// 005 (chunked) hace una lista de copias (InstancedMesh) por pieza de cada modelo y por zona de 420 m; desde un sitio se ven varias zonas,
// y cada una cuesta su llamada (informe 20: 194 en el Ágora). Aquí, al dibujar con la cámara principal: las listas visibles (las que 043
// deja encendidas por distancia, en el encuadre, en la capa de la cámara y, con la niebla ajustada de 364, antes de la niebla) que
// comparten pieza, material y sombra se juntan en una sola lista; sus copias se copian tal cual (matrices y tinte), y solo cuando
// cambia qué listas entran o alguna se modifica (264, 311). Las originales se apartan mientras se dibuja. Niveles bajo y medio;
// ?ct=0 (o ?nuevo=0) lo apaga; CPT.off=1 en marcha. Prefijo cpt, objeto CPT.
const CPT={G:new Map(),ids:new WeakMap(),nid:1,calls0:0,calls:0,copies:0,rebuilt:0,err:null};
function cptOn(){if(CPT.off||/[?&](ct|nuevo)=0/.test(location.search))return false;let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto';}
function cptId(o){let i=CPT.ids.get(o);if(!i){i=CPT.nid++;CPT.ids.set(o,i);}return i;}
const _cptF=new THREE.Frustum(),_cptM=new THREE.Matrix4(),_cptV=new THREE.Vector3();
function cptIm(B,n,src){if(B.M&&B.cap>=n&&!!B.M.instanceColor===!!B.col)return B.M;let cap=64;while(cap<n)cap*=2;
  const g=src.geometry,G=new THREE.BufferGeometry();for(const k in g.attributes)G.setAttribute(k,g.attributes[k]);if(g.index)G.setIndex(g.index);G.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e9);
  const M=new THREE.InstancedMesh(G,src.material,cap);M.frustumCulled=false;M.matrixAutoUpdate=false;M.castShadow=src.castShadow;M.receiveShadow=src.receiveShadow;M.renderOrder=src.renderOrder;
  M.layers.mask=src.layers.mask;M.userData.cpt=1;M.userData.noMerge=1;M.userData.noCull=1;if(src.userData.veg)M.userData.veg=1;M.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  if(B.col){M.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3);M.instanceColor.setUsage(THREE.DynamicDrawUsage);}
  if(B.M)try{B.M.dispose&&B.M.dispose();}catch(e){}B.M=M;B.cap=cap;B.sig='';return M;}
{const R=renderer.render;renderer.render=function(sc,cam){if(sc!==scene||cam!==camera||!cptOn()||typeof CHUNKS==='undefined')return R.apply(this,arguments);
  const hid=[],used=[];
  try{cam.updateMatrixWorld();_cptM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse.copy(cam.matrixWorld).invert());_cptF.setFromProjectionMatrix(_cptM);
    const D=typeof nbD==='function'?nbD():0,lim=D*1.05,cp=cam.position,by=new Map();let n0=0;
    for(let i=0;i<CHUNKS.length;i++){const im=CHUNKS[i].im;if(!im.visible||!im.parent||im.count<1||Array.isArray(im.material)||!cam.layers.test(im.layers))continue;
      const bs=im.geometry.boundingSphere;if(!bs||!_cptF.intersectsSphere(bs))continue;if(D&&Math.hypot(bs.center.x-cp.x,bs.center.y-cp.y,bs.center.z-cp.z)-bs.radius>lim)continue;
      const e=im.matrixWorld.elements;if(e[12]!==0||e[13]!==0||e[14]!==0||e[0]!==1||e[5]!==1||e[10]!==1)continue;n0++;
      const k=cptId(im.geometry.attributes.position)+'|'+(im.geometry.index?cptId(im.geometry.index):0)+'|'+im.material.uuid+'|'+(im.castShadow?1:0)+(im.receiveShadow?1:0)+'|'+im.renderOrder+'|'+im.layers.mask;
      let L=by.get(k);if(!L)by.set(k,L=[]);L.push(i);}
    CPT.calls0=n0;let calls=0,copies=0;
    for(const[k,L]of by){if(L.length<2){calls++;continue;}let B=CPT.G.get(k);if(!B)CPT.G.set(k,B={M:null,cap:0,sig:'',col:false});
      let n=0,col=false,sig='';for(const i of L){const im=CHUNKS[i].im;n+=im.count;if(im.instanceColor)col=true;sig+=i+':'+im.count+':'+im.instanceMatrix.version+':'+(im.instanceColor?im.instanceColor.version:0)+',';}
      B.col=col;const src=CHUNKS[L[0]].im,M=cptIm(B,n,src);
      if(sig!==B.sig){let o=0;const MA=M.instanceMatrix.array,CA=M.instanceColor?M.instanceColor.array:null;
        for(const i of L){const im=CHUNKS[i].im,c=im.count;MA.set(im.instanceMatrix.array.subarray(0,c*16),o*16);
          if(CA){if(im.instanceColor)CA.set(im.instanceColor.array.subarray(0,c*3),o*3);else CA.fill(1,o*3,(o+c)*3);}o+=c;}
        M.count=n;M.instanceMatrix.needsUpdate=true;if(CA)M.instanceColor.needsUpdate=true;B.sig=sig;CPT.rebuilt++;}
      if(M.material!==src.material)M.material=src.material;
      for(const i of L){const im=CHUNKS[i].im;im.visible=false;hid.push(im);}scene.add(M);used.push(M);calls++;copies+=n;}
    CPT.calls=calls;CPT.copies=copies;
  }catch(e){if(!CPT.err)CPT.err=String(e&&e.message||e).slice(0,140);for(const o of hid)o.visible=true;hid.length=0;for(const M of used)scene.remove(M);used.length=0;}
  try{return R.apply(this,arguments);}finally{for(const o of hid)o.visible=true;for(const M of used)scene.remove(M);}};}
function cptReport(){return 'Casas por tipo: '+(cptOn()?'sí':'no')+' · '+CPT.calls0+' listas visibles → '+CPT.calls+' llamadas ('+CPT.copies+' copias juntadas; rehechas '+CPT.rebuilt+')'+(CPT.err?' · ERROR '+CPT.err:'');}
