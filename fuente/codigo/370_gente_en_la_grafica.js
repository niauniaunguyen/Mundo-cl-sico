// ============================================================ PLAN DE 20 FPS · 6 (9/12): LA GENTE, ANIMADA EN LA TARJETA GRÁFICA
// Informe 20, Ágora: las personas son 174 llamadas y buena parte del «resto del juego» (mezcladores de animación, huesos, figuras de piezas).
// Aquí, en los niveles bajo y medio: el paso de andar y la postura de quieto de cada figura de Blender de una malla (269; también las
// variantes de 322) se hornean una vez en una textura (24 posturas de andar y 12 de quieto: la matriz de cada hueso, ya lista para
// deformar). Al dibujar con la cámara principal, cada transeúnte con esa figura que esté entre GPU.NEAR m (10 en el nivel bajo, 14 en el
// medio) y la distancia de las figuras enteras (IMP.D), dentro del encuadre, se dibuja como una copia de UNA lista por tipo de figura
// (y por versión: la aligerada hasta la distancia de 357, después la de ~800 triángulos). Cada copia lleva su posición, su fase del paso,
// cuánto anda, su momento de la postura de quieto y los tintes de su ropa, pelo y piel; el sombreador deforma con la textura en vez de
// con el esqueleto. El resto del aspecto (terracota viva, ojos, polvo…) es el de una persona de ese tipo. Esas personas no se mueven
// por los huesos (bpTick las salta) ni se recolocan (se apartan de la escena mientras se dibuja). De cerca, como siempre.
// Necesita WebGL2 (texelFetch). ?gg=0 (o ?nuevo=0) lo apaga; GPU.off=1 en marcha. Prefijo gpu, objeto GPU.
const GPU={FD:40,l1:0,K:{},B:new Map(),NEAR:10,n:0,calls:0,baked:0,err:null,skip:new Set(),FW:24,FI:12};
function gpuOn(){if(GPU.off||/[?&](gg|nuevo)=0/.test(location.search))return false;try{if(!renderer.capabilities.isWebGL2)return false;}catch(e){return false;}
  let t='alto';try{t=k9Tier();}catch(e){}if(t==='alto')return false;GPU.NEAR=t==='bajo'?10:14;return true;}
// textura de huesos de un tipo: fila = postura; 4 texeles por hueso (las columnas de su matriz)
function gpuBake(kind){const K=GPU.K[kind];if(K)return K;GPU.K[kind]={busy:1};
  try{const tg=bp1Make(kind,{});if(!tg)throw new Error('sin figura');const B=tg.userData.bp,me=tg.userData.bp1.me,bones=me.skeleton.bones,nb=bones.length,FW=GPU.FW,FI=GPU.FI,W=nb*4,H=FW+FI;
    const data=new Float32Array(W*H*4),T=new THREE.Matrix4(),put=row=>{tg.updateMatrixWorld(true);for(let b=0;b<nb;b++){T.multiplyMatrices(bones[b].matrixWorld,me.skeleton.boneInverses[b]).multiply(me.bindMatrix);data.set(T.elements,(row*W+b*4)*4);}};
    const wd=B.walk?B.walk.getClip().duration:1,id=B.idle?B.idle.getClip().duration:1;
    for(let f=0;f<FW;f++){if(B.walk){B.walk.setEffectiveWeight(1);B.walk.time=f/FW*wd;}if(B.idle)B.idle.setEffectiveWeight(B.walk?0:1);B.mix.update(0);put(f);}
    for(let f=0;f<FI;f++){if(B.idle){B.idle.setEffectiveWeight(1);B.idle.time=f/FI*id;}if(B.walk)B.walk.setEffectiveWeight(B.idle?0:1);B.mix.update(0);put(FW+f);}
    const tex=new THREE.DataTexture(data,W,H,THREE.RGBAFormat,THREE.FloatType);tex.magFilter=tex.minFilter=THREE.NearestFilter;tex.generateMipmaps=false;tex.needsUpdate=true;
    try{B.mix.stopAllAction();}catch(e){}GPU.baked++;return GPU.K[kind]={tex,nb,id,ok:1};}catch(e){if(!GPU.err)GPU.err=String(e&&e.message||e).slice(0,140);return GPU.K[kind]={bad:1};}}
const GPU_VH='uniform sampler2D uGT;uniform float uGW;uniform float uGI;attribute vec4 skinIndex;attribute vec4 skinWeight;attribute vec4 aG0;attribute vec4 aG1;attribute vec4 aG2;attribute vec4 aG3;\n'+
  'varying vec3 vgA;varying vec3 vgB;varying vec3 vgH;varying vec3 vgS;\n'+
  'mat4 gpuB(float b,int y){int x=int(b+0.5)*4;return mat4(texelFetch(uGT,ivec2(x,y),0),texelFetch(uGT,ivec2(x+1,y),0),texelFetch(uGT,ivec2(x+2,y),0),texelFetch(uGT,ivec2(x+3,y),0));}\n'+
  'mat4 gpuS(int y){return gpuB(skinIndex.x,y)*skinWeight.x+gpuB(skinIndex.y,y)*skinWeight.y+gpuB(skinIndex.z,y)*skinWeight.z+gpuB(skinIndex.w,y)*skinWeight.w;}\n';
const GPU_VB='vgA=aG1.xyz;vgB=vec3(aG1.w,aG2.xy);vgH=vec3(aG2.zw,aG3.x);vgS=aG3.yzw;\n'+
  'int gw=int(floor(fract(aG0.x)*uGW));int gi=int(uGW)+int(floor(fract(aG0.z)*uGI));mat4 gM;if(aG0.y>0.99)gM=gpuS(gw);else if(aG0.y<0.01)gM=gpuS(gi);else gM=gpuS(gw)*aG0.y+gpuS(gi)*(1.0-aG0.y);\n';
// (19/12, informe 29) antes se rehacía si la primera persona del tipo traía otro material (cada persona lleva el suyo): al correr, el
// material se clonaba, el programa se soltaba y se volvía a compilar, y gpuList rehacía los búferes, varias veces por segundo. Los
// tintes van por copia (aG*) y la textura se pone cada imagen (mat.map): basta un material por tipo. ?gpm=0 vuelve a lo de antes.
function gpuMat(kind,rm,K){const key=kind;let E=GPU.mats&&GPU.mats.get(key);if(!GPU.mats)GPU.mats=new Map();if(E&&(E.rm===rm||(E.K===K&&!/[?&]gpm=0/.test(location.search)))){GPU.matKeep=(GPU.matKeep||0)+(E.rm===rm?0:1);return E.m;}GPU.matNew=(GPU.matNew||0)+1;
  const m=rm.clone();m.userData={};for(const k in rm.userData){const v=rm.userData[k];m.userData[k]=(v&&typeof v==='object'&&'value'in v)?{value:(v.value&&v.value.clone)?v.value.clone():v.value}:v;}
  m.skinning=false;const ob=rm.onBeforeCompile,ck=rm.customProgramCacheKey;
  m.onBeforeCompile=function(sh,r){if(ob)ob.call(this,sh,r);sh.uniforms.uGT={value:K.tex};sh.uniforms.uGW={value:GPU.FW};sh.uniforms.uGI={value:GPU.FI};
    let v=sh.vertexShader;const rep=(a,b)=>{if(v.indexOf(a)<0)throw new Error('falta '+a);v=v.replace(a,b);};
    rep('#include <skinbase_vertex>',GPU_VB);rep('#include <skinnormal_vertex>','objectNormal=normalize(mat3(gM)*objectNormal);');rep('#include <skinning_vertex>','transformed=(gM*vec4(transformed,1.0)).xyz;');
    sh.vertexShader=GPU_VH+v;sh.vertexShader=sh.vertexShader.replace('uniform float uV;','\n#define uV aG0.w\n');let f=sh.fragmentShader;const U='uniform vec3 uA;uniform vec3 uB;uniform vec3 uH;uniform vec3 uS;';
    if(f.indexOf(U)>=0)f=f.replace(U,'varying vec3 vgA;varying vec3 vgB;varying vec3 vgH;varying vec3 vgS;\n#define uA vgA\n#define uB vgB\n#define uH vgH\n#define uS vgS\n');sh.fragmentShader=f;};
  m.customProgramCacheKey=()=>'gpu'+(ck?ck.call(rm):'');if(GPU.mats.get(key))try{GPU.mats.get(key).m.dispose();}catch(e){}GPU.mats.set(key,{rm,m,K});return m;}
function gpuList(key,src,mat){let B=GPU.B.get(key);if(B&&B.src===src){if(B.M.material!==mat)B.M.material=mat;return B;}GPU.listNew=(GPU.listNew||0)+1;const cap=B?B.cap:32;return gpuMake(key,src,mat,cap);}
function gpuMake(key,src,mat,cap){const old=GPU.B.get(key);const G=new THREE.BufferGeometry();for(const k in src.attributes)G.setAttribute(k,src.attributes[k]);if(src.index)G.setIndex(src.index);
  G.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e9);const A={};for(const k of['aG0','aG1','aG2','aG3']){A[k]=new THREE.InstancedBufferAttribute(new Float32Array(cap*4),4);A[k].setUsage(THREE.DynamicDrawUsage);G.setAttribute(k,A[k]);}
  const M=new THREE.InstancedMesh(G,mat,cap);M.frustumCulled=false;M.matrixAutoUpdate=false;M.instanceMatrix.setUsage(THREE.DynamicDrawUsage);M.userData.gpu=1;M.userData.noMerge=1;M.userData.noCull=1;M.userData.bp=1;
  const B={M,A,cap,src,n:0};GPU.B.set(key,B);if(old)try{old.M.geometry.dispose();}catch(e){}return B;}
function gpuL1(){return !/[?&](g1|nuevo)=0/.test(location.search);}
function gpuVisUp(g){for(let p=g.parent;p&&p!==scene;p=p.parent)if(!p.visible)return false;return true;}
const _gpuW=new THREE.Vector3();
const _gpuF=new THREE.Frustum(),_gpuPM=new THREE.Matrix4(),_gpuS=new THREE.Sphere(new THREE.Vector3(),1.3),_gpuMx=new THREE.Matrix4();
function gpuCol(u,k,d){const v=u&&u[k]&&u[k].value;if(!v)return d;return v.isColor?[v.r,v.g,v.b]:[v.x,v.y,v.z];}
// bpTick salta a quien se dibuja aquí
{const f=bpTick;bpTick=function(dt){const L=GPU.cur;if(!L||!L.length)return f.apply(this,arguments);for(const g of L)g.visible=false;try{return f.apply(this,arguments);}finally{for(const g of L)g.visible=true;}};}
{const R=renderer.render;renderer.render=function(sc,cam){if(sc!==scene||cam!==camera||typeof BP==='undefined'||!gpuOn())return R.apply(this,arguments);
  const hid=[],used=[];let baked=0;
  try{const D=typeof IMP!=='undefined'?IMP.D:60,N=GPU.NEAR,cx=cam.position.x,cz=cam.position.z,pd=typeof pmOn==='function'&&pmOn()?pmDist():1e9,by=new Map(),now=performance.now()/1000;
    cam.updateMatrixWorld();_gpuPM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse.copy(cam.matrixWorld).invert());_gpuF.setFromProjectionMatrix(_gpuPM);
    // L1 (15/12): también las figuras dentro de un grupo (posición del mundo) y las de las escenas (268, BPF) a más de GPU.FD m, quietas
    GPU.l1=0;const seen=new Set();const cand=BP.list;let cf=null;try{if(gpuL1()&&typeof BPF!=='undefined'&&BPF.list&&BPF.list.length)cf=BPF.list;}catch(e){}
    for(let li=0,LL=cand;li<2;li++,LL=cf){if(!LL)continue;const isF=li===1;for(const g of LL){const U=g.userData.bp1,Bp=g.userData.bp;if(!U||!Bp||!g.visible||g.userData.statue||g.userData.noBlender)continue;
      const nest=g.parent!==scene;if(nest&&(!g.parent||!gpuL1()||!gpuVisUp(g)))continue;if(seen.has(g))continue;seen.add(g);
      const wp=nest?_gpuW.setFromMatrixPosition(g.matrixWorld):g.position;
      const dx=wp.x-cx,dz=wp.z-cz,d2=dx*dx+dz*dz;if(d2<N*N||d2>D*D)continue;if(isF&&d2<GPU.FD*GPU.FD)continue;
      _gpuS.center.set(wp.x,wp.y+0.9,wp.z);if(!_gpuF.intersectsSphere(_gpuS))continue;
      const kind=Bp.kind;let K=GPU.K[kind];if(!K){if(baked>=1)continue;K=gpuBake(kind);baked++;}if(!K.ok)continue;
      const low=BP1.low[kind]||U.full;if(!low)continue;let geo=low,band='a';const fs=typeof fsnOn==='function'&&fsnOn()&&U.me.material.userData.fs&&fsnGeo(kind,d2>pd*pd);if(fs){geo=fs;band=d2>pd*pd?'fm':'fa';}   /* 536 */
      else if(d2>pd*pd&&typeof pmDec==='function'){const m=pmDec(low);if(m){geo=m;band='m';}}
      const key=kind+'|'+band;let L=by.get(key);if(!L)by.set(key,L={geo,kind,fs,K,rm:U.me.material,g:[]});L.g.push(g);if(nest||isF)GPU.l1++;}}
    let n=0,calls=0;GPU.cur=[];
    for(const[key,L]of by){const mat=gpuMat(L.kind+(L.fs?'|fs':''),L.rm,L.K);if(mat.map!==L.rm.map)mat.map=L.rm.map;let B=gpuList(key,L.geo,mat);if(L.g.length>B.cap){let c=B.cap;while(c<L.g.length)c*=2;B=gpuMake(key,L.geo,mat,c);}
      const a0=B.A.aG0.array,a1=B.A.aG1.array,a2=B.A.aG2.array,a3=B.A.aG3.array;
      L.g.forEach((g,i)=>{if(g.parent===scene)_gpuMx.compose(g.position,g.quaternion,g.scale);else _gpuMx.copy(g.matrixWorld);_gpuMx.toArray(B.M.instanceMatrix.array,i*16);const Bp=g.userData.bp,u=g.userData.bp1.me.material.userData;
        const ph=((Bp.ph/TAU)%1+1)%1,amp=g.userData.bpf?0:Math.min(1,Math.max(0,Bp.amp||0)),it=((now+(Bp.t||0))/L.K.id)%1;a0[i*4]=ph;a0[i*4+1]=amp;a0[i*4+2]=it;a0[i*4+3]=L.fs?u.uV.value:0;
        const A=gpuCol(u,'uA',[1,1,1]),Bc=gpuCol(u,'uB',[1,1,1]),H=gpuCol(u,'uH',[0.2,0.15,0.1]),S=gpuCol(u,'uS',[1,1,1]);
        a1[i*4]=A[0];a1[i*4+1]=A[1];a1[i*4+2]=A[2];a1[i*4+3]=Bc[0];a2[i*4]=Bc[1];a2[i*4+1]=Bc[2];a2[i*4+2]=H[0];a2[i*4+3]=H[1];a3[i*4]=H[2];a3[i*4+1]=S[0];a3[i*4+2]=S[1];a3[i*4+3]=S[2];
        g.visible=false;hid.push(g);GPU.cur.push(g);});
      B.M.count=L.g.length;(typeof gx7Rng==='function'&&gx7Rng(B.M.instanceMatrix,L.g.length*16));B.M.instanceMatrix.needsUpdate=true;for(const k in B.A){(typeof gx7Rng==='function'&&gx7Rng(B.A[k],L.g.length*4));B.A[k].needsUpdate=true;}scene.add(B.M);used.push(B.M);n+=L.g.length;calls++;}
    GPU.n=n;GPU.calls=calls;
  }catch(e){if(!GPU.err)GPU.err=String(e&&e.message||e).slice(0,140);for(const g of hid)g.visible=true;hid.length=0;for(const M of used)scene.remove(M);used.length=0;GPU.cur=[];}
  try{return R.apply(this,arguments);}
  catch(e){if(!used.length)throw e;GPU.err=String(e&&e.message||e).slice(0,160);GPU.off=1;for(const g of hid)g.visible=true;for(const M of used)scene.remove(M);hid.length=0;used.length=0;GPU.cur=[];return R.apply(this,arguments);}   // si falla, se apaga y se dibuja como antes
  finally{for(const g of hid)g.visible=true;for(const M of used)scene.remove(M);}};}
function gpuReport(){return 'Gente en la gráfica: '+(gpuOn()?'sí':'no')+' · '+GPU.n+' personas en '+GPU.calls+' llamadas · dentro de grupos o de escenas (L1) '+GPU.l1+' · tipos horneados '+GPU.baked+' · materiales hechos '+(GPU.matNew||0)+' (reutilizados en vez de rehacer '+(GPU.matKeep||0)+') · listas hechas '+(GPU.listNew||0)+(GPU.err?' · ERROR '+GPU.err:'');}
