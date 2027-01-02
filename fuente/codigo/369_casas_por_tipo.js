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
  const g=src.geometry,G=geoShare(g);G.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e9);
  const M=new THREE.InstancedMesh(G,src.material,cap);M.frustumCulled=false;M.matrixAutoUpdate=false;M.castShadow=src.castShadow;M.receiveShadow=src.receiveShadow;M.renderOrder=src.renderOrder;
  M.layers.mask=src.layers.mask;M.userData.cpt=1;M.userData.noMerge=1;M.userData.noCull=1;if(src.userData.veg)M.userData.veg=1;M.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  if(B.col){M.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3);M.instanceColor.setUsage(THREE.DynamicDrawUsage);}
  if(B.M)try{B.M.dispose&&B.M.dispose();}catch(e){}B.M=M;B.cap=cap;B.sig='';return M;}
// ---------------------------------------------------------------- informe 23 · 1: CADA COPIA, SEGÚN DÓNDE ESTÉ
// Informe 23: «casas y muros» eran 626.000 triángulos en el Partenón y 205.000-234.000 en Cinosarges, Liceo, Hálade y Melítide, justo
// donde la gráfica tardaba 33-35 ms; una lista entra entera si una parte se ve, y la casa a 400 m va con el mismo modelo que la de al lado
// (354 solo cambia listas enteras cuya copia más cercana está a más de 180 m). Ahora cada lista (juntada o sola) se reparte, como la
// vegetación (368): las copias fuera del encuadre (ensanchado 12° por lado) o de menos de un píxel no van; las que están a más de
// CPT.D m van con una versión sencilla de la pieza (vértices juntados en cubitos de 1/8 de su tamaño sin mezclar caras de distinta
// orientación, como 354, para que las esquinas sigan duras); las demás, con la de siempre. Solo se rehace al andar 4 m, girar más de 8°
// o cambiar la lista. Con sombras no se quita nada del encuadre (la sombra de una casa de fuera puede caer dentro).
// ?cl=0 lo apaga (vuelve a juntar sin repartir); CPT.noSplit=1 en marcha.
CPT.D={bajo:90,medio:130};CPT.cam=new Float64Array(16);CPT.ok=0;CPT.re=0;CPT.dec=new Map();CPT.st={near:0,far:0,out:0,tiny:0,t0:0,t1:0};CPT.used=[];
function cptSplitOn(){return !CPT.noSplit&&!/[?&](cl|nuevo)=0/.test(location.search);}
function cptDec(G){const key=G.attributes.position;if(CPT.dec.has(key))return CPT.dec.get(key);let D=null;
  try{const P=G.attributes.position,N=G.attributes.normal;if(P&&N&&P.count>=24){const cs=Math.max(0.25,vglSph(G).radius/8),A=G.attributes,names=Object.keys(A).filter(k=>!A[k].isInterleavedBufferAttribute);
    const map=new Int32Array(P.count),K=new Map(),rep=[];
    for(let i=0;i<P.count;i++){const k=Math.round(P.getX(i)/cs)+','+Math.round(P.getY(i)/cs)+','+Math.round(P.getZ(i)/cs)+'|'+Math.round(N.getX(i)*1.5)+','+Math.round(N.getY(i)*1.5)+','+Math.round(N.getZ(i)*1.5);
      let j=K.get(k);if(j===undefined){j=rep.length;K.set(k,j);rep.push(i);}map[i]=j;}
    const I=G.index?G.index.array:null,nt=I?I.length:P.count,idx=[];
    for(let t=0;t<nt;t+=3){const a=map[I?I[t]:t],b=map[I?I[t+1]:t+1],c=map[I?I[t+2]:t+2];if(a!==b&&b!==c&&a!==c)idx.push(a,b,c);}
    if(idx.length>=9&&idx.length<=nt*0.75){D=new THREE.BufferGeometry();for(const nm of names){const S=A[nm],w=S.itemSize,arr=new S.array.constructor(rep.length*w);
      for(let j=0;j<rep.length;j++)for(let e=0;e<w;e++)arr[j*w+e]=S.array[rep[j]*w+e];D.setAttribute(nm,new THREE.BufferAttribute(arr,w,S.normalized));}
      D.setIndex(rep.length>65535?new THREE.Uint32BufferAttribute(idx,1):new THREE.Uint16BufferAttribute(idx,1));D.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e9);}}}
  catch(e){if(!CPT.err)CPT.err=String(e&&e.message||e).slice(0,140);D=null;}
  CPT.dec.set(key,D);return D;}
function cptImG(B,k,G,n,src,col){const o=B[k];if(o&&o.userData.cap>=n&&!!o.instanceColor===col&&o.geometry===G)return o;let cap=64;while(cap<n)cap*=2;
  const M=new THREE.InstancedMesh(G,src.material,cap);M.frustumCulled=false;M.matrixAutoUpdate=false;M.castShadow=src.castShadow;M.receiveShadow=src.receiveShadow;M.renderOrder=src.renderOrder;
  M.layers.mask=src.layers.mask;M.userData.cpt=1;M.userData.noMerge=1;M.userData.noCull=1;M.userData.cap=cap;if(src.userData.veg)M.userData.veg=1;M.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  if(col){M.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3);M.instanceColor.setUsage(THREE.DynamicDrawUsage);}
  if(o)try{o.dispose&&o.dispose();}catch(e){}return B[k]=M;}
const _cplF=new THREE.Frustum(),_cplM=new THREE.Matrix4(),_cplP=new THREE.Matrix4();
// reparte las copias de las listas L (índices de CHUNKS) en B.near / B.far
function cptSplit(B,L,D,Kp,cp,cull){const src=CHUNKS[L[0]].im,G=src.geometry,bs=vglSph(G);let n=0,col=false;for(const i of L){const im=CHUNKS[i].im;n+=im.count;if(im.instanceColor)col=true;}
  if(!B.gN||B.gN.__src!==G){B.gN=geoShare(G);B.gN.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e9);B.gN.__src=G;}
  const dg=cptDec(G),NM=cptImG(B,'near',B.gN,n,src,col),FM=dg?cptImG(B,'far',dg,n,src,col):null;
  const NA=NM.instanceMatrix.array,FA=FM?FM.instanceMatrix.array:null,NC=col?NM.instanceColor.array:null,FC=col&&FM?FM.instanceColor.array:null,P=_cplF.planes,cx=bs.center.x,cy=bs.center.y,cz=bs.center.z;
  let nn=0,nf=0,out=0,tiny=0;
  for(const i of L){const im=CHUNKS[i].im,a=im.instanceMatrix.array,ca=im.instanceColor?im.instanceColor.array:null,c=im.count;
    for(let q=0;q<c;q++){const e=q*16;
      const x=a[e]*cx+a[e+4]*cy+a[e+8]*cz+a[e+12],y=a[e+1]*cx+a[e+5]*cy+a[e+9]*cz+a[e+13],z=a[e+2]*cx+a[e+6]*cy+a[e+10]*cz+a[e+14];
      const s=Math.sqrt(Math.max(a[e]*a[e]+a[e+1]*a[e+1]+a[e+2]*a[e+2],a[e+4]*a[e+4]+a[e+5]*a[e+5]+a[e+6]*a[e+6],a[e+8]*a[e+8]+a[e+9]*a[e+9]+a[e+10]*a[e+10])),r=bs.radius*s;
      if(r===0){continue;}
      if(cull){let inF=true;for(let k=0;k<6;k++){const p=P[k];if(p.normal.x*x+p.normal.y*y+p.normal.z*z+p.constant<-r){inF=false;break;}}if(!inF){out++;continue;}}
      const d=Math.hypot(x-cp.x,y-cp.y,z-cp.z);if(cull&&d>r&&r/d*Kp<1){tiny++;continue;}
      if(FA&&d-r>D){FA.set(a.subarray(e,e+16),nf*16);if(FC){if(ca)FC.set(ca.subarray(q*3,q*3+3),nf*3);else FC.fill(1,nf*3,nf*3+3);}nf++;}
      else{NA.set(a.subarray(e,e+16),nn*16);if(NC){if(ca)NC.set(ca.subarray(q*3,q*3+3),nn*3);else NC.fill(1,nn*3,nn*3+3);}nn++;}}}
  NM.count=nn;(typeof gx7Rng==='function'&&gx7Rng(NM.instanceMatrix,nn*16));NM.instanceMatrix.needsUpdate=true;if(NC){(typeof gx7Rng==='function'&&gx7Rng(NM.instanceColor,nn*3));NM.instanceColor.needsUpdate=true;}if(FM){FM.count=nf;(typeof gx7Rng==='function'&&gx7Rng(FM.instanceMatrix,nf*16));FM.instanceMatrix.needsUpdate=true;if(FC){(typeof gx7Rng==='function'&&gx7Rng(FM.instanceColor,nf*3));FM.instanceColor.needsUpdate=true;}}
  B.nn=nn;B.nf=nf;B.out=out;B.tiny=tiny;B.hasFar=!!FM;B.t=(G.index?G.index.count:G.attributes.position.count)/3;B.td=dg?dg.index.count/3:B.t;B.n=n;}
// la clave de cada lista se guarda (antes se rehacía como texto en cada imagen para cada lista visible: basura para el recolector)
function cptKey(im){let K=CPT.kc&&CPT.kc.get(im);const g=im.geometry,m=im.material;
  if(!K||K.g!==g||K.m!==m||K.cs!==im.castShadow||K.rs!==im.receiveShadow||K.ro!==im.renderOrder||K.ly!==im.layers.mask){
    if(!CPT.kc)CPT.kc=new WeakMap();K={g,m,cs:im.castShadow,rs:im.receiveShadow,ro:im.renderOrder,ly:im.layers.mask,k:cptId(g.attributes.position)+'|'+(g.index?cptId(g.index):0)+'|'+m.uuid+'|'+(im.castShadow?1:0)+(im.receiveShadow?1:0)+'|'+im.renderOrder+'|'+im.layers.mask};CPT.kc.set(im,K);}
  return K.k;}
// (v587) lo que entra en la escena solo durante el dibujo (aquí y en 372): se añade al final y se corta al acabar. scene.remove buscaba cada
// malla entre los 11.000-17.000 hijos de la escena, hasta 133 veces por imagen. Si alguien ha metido algo detrás, como siempre.
function escMete(M){if(M.parent){scene.add(M);return;}M.parent=scene;scene.children.push(M);}
function escSaca(L){const ch=scene.children,n=ch.length-L.length;let ok=n>=0;for(let i=0;ok&&i<L.length;i++)if(ch[n+i]!==L[i])ok=false;
  if(ok){for(const M of L)M.parent=null;ch.length=n;}else for(const M of L)scene.remove(M);}
{const R=renderer.render;renderer.render=function(sc,cam){if(sc!==scene||cam!==camera||!cptOn()||typeof CHUNKS==='undefined')return R.apply(this,arguments);
  const hid=[],used=CPT.used;used.length=0;
  try{cam.updateMatrixWorld();_cptM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse.copy(cam.matrixWorld).invert());_cptF.setFromProjectionMatrix(_cptM);
    const D=typeof nbD==='function'?nbD():0,lim=D*1.05,cp=cam.position,by=CPT.by||(CPT.by=new Map());for(const L of by.values())L.length=0;let n0=0;
    for(let i=0;i<CHUNKS.length;i++){const im=CHUNKS[i].im;if(!im.visible||!im.parent||im.count<1||Array.isArray(im.material)||!cam.layers.test(im.layers))continue;
      const bs=im.geometry.boundingSphere;if(!bs||!_cptF.intersectsSphere(bs))continue;if(D&&Math.hypot(bs.center.x-cp.x,bs.center.y-cp.y,bs.center.z-cp.z)-bs.radius>lim)continue;
      const e=im.matrixWorld.elements;if(e[12]!==0||e[13]!==0||e[14]!==0||e[0]!==1||e[5]!==1||e[10]!==1)continue;n0++;
      const k=cptKey(im);let L=by.get(k);if(!L)by.set(k,L=[]);L.push(i);}
    CPT.calls0=n0;let calls=0,copies=0;
    const split=cptSplitOn();let mv=false,Dd=0,Kp=0,cull=false;
    if(split){const me=cam.matrixWorld.elements,C=CPT.cam;mv=!CPT.ok||Math.hypot(me[12]-C[12],me[13]-C[13],me[14]-C[14])>4||me[8]*C[8]+me[9]*C[9]+me[10]*C[10]<0.990;
      let t='medio';try{t=k9Tier();}catch(e){}Dd=CPT.D[t]||CPT.D.medio;Kp=renderer.domElement.height/2/Math.tan((cam.fov||60)*Math.PI/360);cull=!(renderer.shadowMap.enabled&&sun.castShadow);
      if(mv){CPT.ok=1;CPT.re++;for(let k=0;k<16;k++)C[k]=me[k];const nr=cam.near||0.1,fr=cam.far||2000,tv=Math.tan(Math.min(80,(cam.fov||60)/2+12)*Math.PI/180),
        th=Math.tan(Math.min(80,Math.atan(Math.tan((cam.fov||60)*Math.PI/360)*(cam.aspect||1))*180/Math.PI+12)*Math.PI/180);
        _cplP.makePerspective(-nr*th,nr*th,nr*tv,-nr*tv,nr,fr);_cplM.multiplyMatrices(_cplP,_cplM.copy(cam.matrixWorld).invert());_cplF.setFromProjectionMatrix(_cplM);}}
    const st=CPT.st;st.near=st.far=st.out=st.tiny=st.t0=st.t1=0;
    for(const[k,L]of by){if(!L.length)continue;
      const src=CHUNKS[L[0]].im,sp=split&&!src.userData.veg;   // la vegetación la reparte 368
      if(!sp&&L.length<2){calls++;continue;}
      let B=CPT.G.get(k);if(!B)CPT.G.set(k,B={M:null,cap:0,sig:'',col:false,s:-1});
      // firma numérica (antes, texto)
      let sig=L.length*7919;for(const i of L){const im=CHUNKS[i].im;sig=(sig*31+i*131+im.count*17+im.instanceMatrix.version*7+(im.instanceColor?im.instanceColor.version:0))%2147483647;}
      if(sp){if(mv||sig!==B.s||!B.near){cptSplit(B,L,Dd,Kp,cp,cull);B.s=sig;CPT.rebuilt++;}
        if(B.near.material!==src.material)B.near.material=src.material;if(B.far&&B.far.material!==src.material)B.far.material=src.material;
        for(const i of L){const im=CHUNKS[i].im;im.visible=false;hid.push(im);}
        if(B.nn){escMete(B.near);used.push(B.near);calls++;}if(B.hasFar&&B.nf){escMete(B.far);used.push(B.far);calls++;}
        copies+=B.n;st.near+=B.nn;st.far+=B.nf;st.out+=B.out;st.tiny+=B.tiny;st.t0+=B.t*B.n;st.t1+=B.t*B.nn+B.td*B.nf;continue;}
      let n=0,col=false;for(const i of L){const im=CHUNKS[i].im;n+=im.count;if(im.instanceColor)col=true;}
      B.col=col;const M=cptIm(B,n,src);
      if(sig!==B.s||B.sig!=='ok'){let o=0;const MA=M.instanceMatrix.array,CA=M.instanceColor?M.instanceColor.array:null;
        for(const i of L){const im=CHUNKS[i].im,c=im.count;MA.set(im.instanceMatrix.array.subarray(0,c*16),o*16);
          if(CA){if(im.instanceColor)CA.set(im.instanceColor.array.subarray(0,c*3),o*3);else CA.fill(1,o*3,(o+c)*3);}o+=c;}
        M.count=n;(typeof gx7Rng==='function'&&gx7Rng(M.instanceMatrix,n*16));M.instanceMatrix.needsUpdate=true;if(CA){(typeof gx7Rng==='function'&&gx7Rng(M.instanceColor,n*3));M.instanceColor.needsUpdate=true;}B.s=sig;B.sig='ok';CPT.rebuilt++;}
      if(M.material!==src.material)M.material=src.material;
      for(const i of L){const im=CHUNKS[i].im;im.visible=false;hid.push(im);}escMete(M);used.push(M);calls++;copies+=n;}
    CPT.calls=calls;CPT.copies=copies;CPT.sp=split;
  }catch(e){if(!CPT.err)CPT.err=String(e&&e.message||e).slice(0,140);for(const o of hid)o.visible=true;hid.length=0;for(const M of used)scene.remove(M);used.length=0;}
  try{return R.apply(this,arguments);}finally{for(const o of hid)o.visible=true;escSaca(used);}};}
function cptReport(){const S=CPT.st;return 'Casas por tipo: '+(cptOn()?'sí':'no')+' · '+CPT.calls0+' listas visibles → '+CPT.calls+' llamadas ('+CPT.copies+' copias juntadas; rehechas '+CPT.rebuilt+')'+
  (CPT.sp?' · repartidas por copia: '+S.near+' completas, '+S.far+' sencillas (a más de '+(CPT.D[(()=>{try{return k9Tier();}catch(e){return 'medio';}})()]||CPT.D.medio)+' m), '+S.out+' fuera del encuadre, '+S.tiny+' de menos de un píxel · '+Math.round(S.t0/1000)+'k → '+Math.round(S.t1/1000)+'k triángulos · rehecho '+CPT.re+' veces':' · sin repartir por copia')+(CPT.err?' · ERROR '+CPT.err:'');}
