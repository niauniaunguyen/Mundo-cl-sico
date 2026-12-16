// ============================================================ PLAN DE 30 FPS · FASE 1 (7/12): LAS ZONAS DE CASAS CERCANAS, FUNDIDAS
// Las casas, muros y piezas repetidas de Blender (005, chunked) son una InstancedMesh por pieza de cada modelo (muro, tejado, zócalo,
// madera…) y por celda de 420 m: en el Ágora se dibujan ~140, aunque solo hay ~17 materiales distintos. En los niveles bajo y medio, lo
// cercano se funde en UNA malla por material (y sombra) por zona de 1.260 m (3×3 celdas; con zonas de 420 m apenas bajaba: ya era una
// llamada por material y celda). Las copias se escriben ya colocadas, con su color (el tinte de cada casa) en los vértices. La textura
// triplanar (036) usa la posición en el mundo, así que se ve igual; la mancha de humedad (217) mide la altura desde la base de cada casa:
// esa base va en un atributo (aBase). Se construye poco a poco (unos 4 ms por imagen) y se cambia de una vez; las originales se apartan
// con lySet (bit 4, como 341). Los relojes van en tiempo real (el dt del juego va recortado cuando hay pocas imágenes por segundo).
// Si las casas detalladas (264) apartan o devuelven una copia, se reescribe solo esa; si 043 apaga una malla por distancia, sus copias se
// pliegan en un punto (y vuelven al encenderse). Se deshace si cambia el número de copias, si sale de la escena o si te alejas. Fuera: la
// vegetación (el viento la mueve en el sombreador), las versiones lejanas de 043 y las piezas pesadas que 311 parte. ?zf=0 lo apaga;
// ?zfs=420 prueba otro tamaño de zona. Prefijo zf, objeto ZF.
const ZF={S:+((location.search.match(/[?&]zfs=(\d+)/)||[])[1]||1260),NEAR:350,FAR:520,cells:new Map(),job:null,t:0,chk:0,n:0,verts:0,ms:0,patched:0,undone:0,mats:new Map(),err:null};
// Informe 12 del mini-PC (con la fusión) frente al 11 (sin ella): peor casi en todas partes (Ágora 9,9 → 8,8 fps, Academia 26,6 → 15,6,
// Liceo 18,3 → 10): allí pesan más los triángulos que las llamadas. Queda apagado; ?zf=1 lo enciende para probar.
function zfOn(){let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto'&&/[?&]zf=1/.test(location.search);}
// las piezas pesadas que 311 reparte entre cerca y lejos (cambia sus copias cada medio segundo) se quedan como están
function zfHeavy(im){if(im.userData.cb3s)return true;let lo=false;try{lo=cb3Low();}catch(e){}if(!lo)return false;const G=im.geometry;return (G.index?G.index.count:G.attributes.position.count)/3>=2500;}
function zfOk(im){if(!im.isInstancedMesh||im.userData.veg||zfHeavy(im)||!im.parent||im.parent!==scene||!im.visible||im.count<1)return false;const m=im.material;
  if(!m||Array.isArray(m)||m.transparent||m.alphaTest>0||m.type!=='MeshLambertMaterial'||m.vertexColors||m.morphTargets)return false;const G=im.geometry;return !!(G&&G.attributes.position&&G.attributes.normal);}
// el material de lo fundido: el mismo, con el color por vértice y la base de cada casa para la humedad
function zfMat(m){let z=ZF.mats.get(m);if(z)return z;z=m.clone();z.vertexColors=true;z.userData=Object.assign({},m.userData);const ob=m.onBeforeCompile,ck=m.customProgramCacheKey;
  z.onBeforeCompile=function(sh,r){if(ob)ob.call(this,sh,r);sh.vertexShader='attribute float aBase;\n'+sh.vertexShader.replace('vTpBase=(modelMatrix*tpo).y;','vTpBase=aBase;');};
  z.customProgramCacheKey=()=>(ck?ck.call(m):'')+'zf';ZF.mats.set(m,z);return z;}
function zfKey(c){return Math.floor(c.x/ZF.S)+','+Math.floor(c.z/ZF.S);}
// reparte las mallas de una celda por material (y sombra)
function zfBuckets(L){const B=new Map();for(const im of L){const k=im.material.uuid+'|'+(im.castShadow?1:0)+(im.receiveShadow?1:0);let b=B.get(k);if(!b)B.set(k,b={mat:im.material,cs:im.castShadow,rs:im.receiveShadow,L:[],nv:0,ni:0});
  b.L.push(im);const G=im.geometry;b.nv+=im.count*G.attributes.position.count;b.ni+=im.count*(G.index?G.index.count:G.attributes.position.count);}return [...B.values()].filter(b=>b.L.length>=2||b.L[0].count>=4);}
// escribe una copia ya colocada en la malla fundida (también al cambiar una sola casa)
const _zfM=new THREE.Matrix4(),_zfW=new THREE.Matrix4(),_zfN=new THREE.Matrix3(),_zfV=new THREE.Vector3(),_zfC=new THREE.Color();
function zfBake(im,i,P,N,C,A,o,g){const G=g||im.geometry,pa=G.attributes.position,na=G.attributes.normal,n=pa.count,ic=im.instanceColor,v=_zfV;
  im.getMatrixAt(i,_zfM);_zfW.multiplyMatrices(im.matrixWorld,_zfM);_zfN.getNormalMatrix(_zfW);const base=_zfW.elements[13];
  if(ic)_zfC.setRGB(ic.getX(i),ic.getY(i),ic.getZ(i));else _zfC.setRGB(1,1,1);
  for(let j=0;j<n;j++){const k=(o+j)*3;v.fromBufferAttribute(pa,j).applyMatrix4(_zfW);P[k]=v.x;P[k+1]=v.y;P[k+2]=v.z;v.fromBufferAttribute(na,j).applyMatrix3(_zfN);const l=v.length()||1;N[k]=v.x/l;N[k+1]=v.y/l;N[k+2]=v.z/l;
    C[k]=_zfC.r;C[k+1]=_zfC.g;C[k+2]=_zfC.b;A[o+j]=base;}
  return _zfW.determinant()<0;}
function zfFlip(X,q0,q1){for(let t=q0;t<q1;t+=3){const a=X[t+1];X[t+1]=X[t+2];X[t+2]=a;}}
// el trabajo, por pasos: cada paso escribe las copias de una malla (o un trozo de ellas)
function* zfBuild(key,L){const out=[];
  for(const b of zfBuckets(L)){if(b.nv>900000)continue;const P=new Float32Array(b.nv*3),N=new Float32Array(b.nv*3),C=new Float32Array(b.nv*3),A=new Float32Array(b.nv),X=b.nv>65535?new Uint32Array(b.ni):new Uint16Array(b.ni);let o=0,q=0;const ref=[];
    for(const im of b.L){im.updateMatrixWorld();const G=im.geometry,n=G.attributes.position.count,ix=G.index?G.index.array:null,ni=ix?ix.length:n,R={im,g:G,o:[],q:[],fl:[],n,ni,vis:im.visible};ref.push(R);
      for(let i=0;i<im.count;i++){const fl=zfBake(im,i,P,N,C,A,o,G);const q0=q;if(ix){for(let t=0;t<ix.length;t++)X[q++]=ix[t]+o;}else for(let t=0;t<n;t++)X[q++]=o+t;
        if(fl)zfFlip(X,q0,q);R.o.push(o);R.q.push(q0);R.fl.push(fl);o+=n;if((i&15)===15)yield 0;}
      yield 0;}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('color',new THREE.BufferAttribute(C,3));
    G.setAttribute('aBase',new THREE.BufferAttribute(A,1));G.setIndex(new THREE.BufferAttribute(X,1));G.computeBoundingBox();G.boundingSphere=G.boundingBox.getBoundingSphere(new THREE.Sphere());
    for(const R of ref)if(!R.vis)zfCollapse(P,R);
    const Me=new THREE.Mesh(G,zfMat(b.mat));Me.castShadow=b.cs;Me.receiveShadow=b.rs;Me.matrixAutoUpdate=false;Me.updateMatrix();
    Object.assign(Me.userData,{merged:1,zf:1,noMerge:1,noInst:1,noSeal:1,noRoof:1,noCull:1,noCol:1});out.push({M:Me,src:b.L,ref});yield 0;}
  return out;}
// lo que se guarda de cada malla original para saber qué copias cambian
function zfSnap(im){return {g:im.geometry,c:im.count,v:im.instanceMatrix.version,cv:im.instanceColor?im.instanceColor.version:0,vis:im.visible,m:im.instanceMatrix.array.slice(0,im.count*16),col:im.instanceColor?im.instanceColor.array.slice(0,im.count*3):null};}
function zfValid(C){for(let i=0;i<C.src.length;i++){const im=C.src[i],s=C.snap[i];const w=im.parent!==scene?'fuera':im.count!==s.c?'copias '+s.c+'→'+im.count:im.geometry!==s.g?'otra forma (354)':'';if(w){ZF.why=w+' '+(im.name||'');return false;}}return true;}
// una malla apagada (043 enciende y apaga por distancia; las épocas también) se queda en la fundida con sus copias plegadas en un punto
function zfCollapse(P,R){for(const o of R.o){const x=P[o*3],y=P[o*3+1],z=P[o*3+2];for(let j=1;j<R.n;j++){const k=(o+j)*3;P[k]=x;P[k+1]=y;P[k+2]=z;}}}
// (16/12, P3: las cuñas negras del Areópago) LA CAUSA: las casas lejanas (354) cambian la forma de la malla original por otra más
// sencilla (y al revés al acercarte), con otro número de vértices por copia. La zona ya fundida seguía reescribiendo copias con la forma
// nueva en los huecos de la vieja: cada copia se salía de su sitio y pisaba a la vecina; las apartadas (matriz a cero, en el origen)
// dejaban triángulos medio en el origen: las cuñas y manchas negras. Ahora la zona recuerda su forma (R.g), hornea siempre con ella y,
// si la original cambia de forma, la zona se deshace (zfValid) y se vuelve a fundir luego. Además, varias mallas originales caen en la MISMA malla fundida (mismo material): al reescribir dos
// en el mismo paso, o dos veces antes de que se dibuje, cada tramo pisaba el anterior y a la tarjeta solo subía el último. Las copias
// que 264 aparta van con la matriz a cero (todos sus vértices en el origen, negros): medio subidas, dibujaban cuñas negras hasta el
// origen. Ahora el tramo pendiente (count>0: three.js lo vuelve a −1 al subirlo) se une con el nuevo.
function zfRange(a,o,c){const u=a.updateRange;if(u.count>0){const e=Math.max(u.offset+u.count,o+c);u.offset=Math.min(u.offset,o);u.count=e-u.offset;}else{u.offset=o;u.count=c;}a.needsUpdate=true;}
// las casas detalladas (264) apartan y devuelven copias sueltas: se reescriben solo esas, sin rehacer la zona
function zfPatch(C){let k=0;for(const r of C.rs){if(r.R.im.count>r.R.o.length){ZF.why='más copias que al fundir';return;}if(r.R.im.geometry!==r.R.g){ZF.why='otra forma';return;}}for(let i=0;i<C.src.length;i++){const im=C.src[i],s=C.snap[i],cv=im.instanceColor?im.instanceColor.version:0,vc=im.visible!==s.vis;
    if(!vc&&im.instanceMatrix.version===s.v&&cv===s.cv)continue;
    const a=im.instanceMatrix.array,ca=im.instanceColor?im.instanceColor.array:null;im.updateMatrixWorld();
    for(const r of C.rs){if(r.R.im!==im)continue;const R=r.R,G=r.M.geometry,at=G.attributes,X=G.index.array,P=at.position.array;let lo=1e12,hi=-1,ilo=1e12,ihi=-1;
      if(!im.visible){if(R.vis){R.vis=false;zfCollapse(P,R);lo=R.o[0];hi=R.o[R.o.length-1]+R.n;}}
      else{const all=!R.vis;R.vis=true;
        for(let j=0;j<im.count;j++){let ch=all;if(!ch)for(let e=0;e<16;e++)if(a[j*16+e]!==s.m[j*16+e]){ch=true;break;}
          if(!ch&&ca)for(let e=0;e<3;e++)if(ca[j*3+e]!==s.col[j*3+e]){ch=true;break;}
          if(!ch)continue;const o=R.o[j],fl=zfBake(im,j,P,at.normal.array,at.color.array,at.aBase.array,o,R.g);lo=Math.min(lo,o);hi=Math.max(hi,o+R.n);k++;
          if(fl!==R.fl[j]&&_zfW.determinant()!==0){zfFlip(X,R.q[j],R.q[j]+R.ni);R.fl[j]=fl;ilo=Math.min(ilo,R.q[j]);ihi=Math.max(ihi,R.q[j]+R.ni);}}}
      if(hi>=0){for(const[nm,w]of [['position',3],['normal',3],['color',3],['aBase',1]])zfRange(at[nm],lo*w,(hi-lo)*w);
        // la caja solo crece (para que el descarte por la vista no corte nada)
        const bb=G.boundingBox;for(let v=lo;v<hi;v++)bb.expandByPoint(_zfV.fromArray(P,v*3));bb.getBoundingSphere(G.boundingSphere);}
      if(ihi>=0)zfRange(G.index,ilo,ihi-ilo);}
    C.snap[i]=zfSnap(im);}
  if(k)ZF.patched+=k;}
function zfUndo(key){const C=ZF.cells.get(key);if(!C)return;ZF.cells.delete(key);ZF.undone++;for(const M of C.M){scene.remove(M);try{M.geometry.dispose();}catch(e){}ZF.verts-=M.geometry.attributes.position.count;}for(const im of C.src)lySet(im,4,false);}
// 8/12 (fotos del informe 17, con ?zf=1): cuñas negras que convergen en un punto. En las gráficas Intel (D3D11) un índice que apunta
// más allá de los vértices se dibuja como un vértice en (0,0,0), el origen del mundo para estas mallas. Si una malla original cambia
// de número de copias mientras se construye la zona, puede pasar: se comprueba y, si ocurre, la zona no se usa.
function zfIdxOk(G){const X=G.index.array,n=G.attributes.position.count;for(let i=0;i<X.length;i++)if(X[i]>=n)return false;const P=G.attributes.position.array;for(let i=0;i<P.length;i++)if(!isFinite(P[i]))return false;return true;}
function zfDone(key,out){for(const r of out)if(!zfIdxOk(r.M.geometry)){ZF.bad=(ZF.bad||0)+1;ZF.why='índices fuera de rango';for(const x of out)try{x.M.geometry.dispose();}catch(e){}return;}
  const src=[],M=[],rs=[];for(const r of out){for(const im of r.src){if(!src.includes(im))src.push(im);}M.push(r.M);for(const R of r.ref)rs.push({R,M:r.M});}
  const C={key,M,src,rs,snap:[]};C.snap=C.src.map(zfSnap);
  // lo que cambió mientras se hacía: se mira con las versiones del principio, guardadas por zfBuild
  for(const m of M){scene.add(m);m.updateMatrixWorld(true);ZF.verts+=m.geometry.attributes.position.count;}for(const im of src)lySet(im,4,true);ZF.cells.set(key,C);ZF.n++;
  if(out.snap){C.snap=out.snap;if(!zfValid(C)){zfUndo(key);return;}zfPatch(C);}}
function zfTick(dt){const t0=performance.now();
  if(!zfOn()){if(ZF.cells.size)for(const k of [...ZF.cells.keys()])zfUndo(k);ZF.job=null;return;}
  const px=player.x,pz=player.z;
  for(const C of ZF.cells.values()){let d=false;for(let i=0;i<C.src.length;i++){const im=C.src[i],s=C.snap[i];if(im.visible!==s.vis||im.instanceMatrix.version!==s.v||(im.instanceColor?im.instanceColor.version:0)!==s.cv){d=true;break;}}if(d&&zfValid(C))zfPatch(C);}
  if(t0>=ZF.chk){ZF.chk=t0+1000;for(const[k,C]of [...ZF.cells]){const[i,j]=k.split(',').map(Number),cx=(i+0.5)*ZF.S,cz=(j+0.5)*ZF.S;if(Math.hypot(cx-px,cz-pz)>ZF.FAR+ZF.S*0.5||!zfValid(C))zfUndo(k);}}
  // el trabajo en curso
  if(ZF.job){try{while(performance.now()-t0<4){const r=ZF.job.g.next();if(r.done){const out=r.value,S=ZF.job.snap;out.snap=null;{const ims=[];for(const x of out)for(const im of x.src)if(!ims.includes(im))ims.push(im);out.snap=ims.map(im=>S.get(im));}zfDone(ZF.job.key,out);ZF.job=null;break;}}}catch(e){ZF.err=String(e&&e.message||e).slice(0,140);ZF.job=null;}ZF.ms=ZF.ms*0.9+(performance.now()-t0)*0.1;return;}
  if(t0<ZF.t)return;ZF.t=t0+1500;
  // la celda cercana más próxima que falta
  const by=new Map();for(const c of CHUNKS){if(Math.hypot(c.x-px,c.z-pz)>ZF.NEAR+ZF.S*0.5)continue;const k=zfKey(c);if(ZF.cells.has(k))continue;if(c.near>0||!zfOk(c.im))continue;   // sin las versiones lejanas (043 las cambia por las cercanas al acercarte)
   let L=by.get(k);if(!L)by.set(k,L=[]);L.push(c.im);}
  let best=null,bd=1e18;for(const[k,L]of by){if(L.length<3)continue;const[i,j]=k.split(',').map(Number),d=((i+0.5)*ZF.S-px)**2+((j+0.5)*ZF.S-pz)**2;if(d<bd){bd=d;best=k;}}
  if(best){const L=by.get(best);ZF.job={key:best,g:zfBuild(best,L),snap:new Map(L.map(im=>[im,zfSnap(im)]))};}}
gfHook('353_zonas_fundidas',function(dt){try{if(typeof state!=='undefined'&&state&&ui!=='start'&&ui!=='episode'&&typeof CHUNKS!=='undefined')zfTick(dt);}catch(e){if(!ZF.err)ZF.err=String(e&&e.message||e).slice(0,140);}});
function zfReport(){let m=0,s=0;for(const C of ZF.cells.values()){m+=C.M.length;s+=C.src.length;}return 'Zonas fundidas: '+ZF.cells.size+' celdas · '+s+' mallas → '+m+' · '+Math.round(ZF.verts/1000)+'k vértices · '+ZF.ms.toFixed(1)+' ms · '+ZF.patched+' copias al día · '+ZF.undone+' deshechas'+(ZF.why?' ('+ZF.why+')':'')+(ZF.err?' · error: '+ZF.err:'');}
ZF.ok=zfOk;ZF.heavy=zfHeavy;
