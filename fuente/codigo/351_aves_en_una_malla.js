// ============================================================ PLAN DE 30 FPS · FASE 1.3: LAS AVES EN UNA MALLA (6/12)
// Cada ave de Blender (242: paloma, gaviota, gorrión; también las bandadas, golondrinas y grajillas, que son palomas o gaviotas
// teñidas) son 7 piezas con material MeshStandard: en el Ágora, unas 50 aves = 100-200 llamadas de dibujo. En los niveles bajo y medio,
// todas las aves de un mismo tipo y color se dibujan con UNA malla instanciada de material Lambert: cada pieza lleva su color en los
// vértices, y las alas giran en el sombreador sobre su bisagra con el mismo ángulo que les pone el código de siempre (W.I y W.D).
// El código que mueve las aves no cambia: cada fotograma se copia la posición de cada ave a su copia, y las piezas originales se
// apartan de la vista (capas a 0). Lo que se pierde: el picoteo de la cabeza de las palomas (va en la pieza del cuerpo). En el nivel
// alto todo sigue como antes. Prefijo avi, objeto AVI.
const AVI={lodD:12,out:0,nfar:0,tri:[0,0],m4:new THREE.Matrix4(),fr:new THREE.Frustum(),sp:new THREE.Sphere(),v2:new THREE.Vector2(),far2:400*400,on:false,list:[],sets:new Map(),n:0,v:new THREE.Vector3(),q:new THREE.Quaternion(),e:new THREE.Euler()};
function aviTier(){let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto'&&!/[?&]avi=0/.test(location.search);}
// la geometría de un tipo de ave: todas las piezas juntas, con color por vértice y una marca de ala (-1 izquierda, +1 derecha, 0 cuerpo)
function aviGeo(kind,tint){const T=AV.tpl&&AV.tpl[kind];if(!T)return null;const g=T.clone(true);g.position.set(0,0,0);g.rotation.set(0,0,0);g.scale.setScalar(1);g.updateMatrixWorld(true);
  const I=g.getObjectByName(kind+'_aI1'),D=g.getObjectByName(kind+'_aD1');if(!I||!D)return null;
  const hinge=o=>{const P=new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);AVI.e.set(o.rotation.x,o.rotation.y,0,o.rotation.order);const k=new THREE.Vector3(0,0,1).applyEuler(AVI.e);
    if(o.parent&&o.parent!==g){AVI.q.setFromRotationMatrix(o.parent.matrixWorld);k.applyQuaternion(AVI.q);}return {P,k:k.normalize(),z0:o.rotation.z};};
  const HI=hinge(I),HD=hinge(D),side=m=>{for(let p=m;p&&p!==g;p=p.parent){if(p===I)return -1;if(p===D)return 1;}return 0;};
  const parts=[];g.traverse(m=>{if(m.isMesh&&m.geometry&&m.geometry.attributes.position)parts.push(m);});
  let nv=0,ni=0;for(const m of parts){const G=m.geometry;nv+=G.attributes.position.count;ni+=G.index?G.index.count:G.attributes.position.count;}
  const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),A=new Float32Array(nv),X=new Uint32Array(ni),v=AVI.v,nm=new THREE.Matrix3(),col=new THREE.Color();let o=0,q=0;
  for(const m of parts){const G=m.geometry,pa=G.attributes.position,na=G.attributes.normal,n=pa.count,mw=m.matrixWorld,s=side(m);nm.getNormalMatrix(mw);
    col.copy(tint?new THREE.Color(tint):(m.material&&m.material.color)||new THREE.Color('#888'));
    const vc=m.material&&m.material.vertexColors&&G.attributes.color;
    for(let i=0;i<n;i++){const k=(o+i)*3;v.fromBufferAttribute(pa,i).applyMatrix4(mw);P[k]=v.x;P[k+1]=v.y;P[k+2]=v.z;
      if(na){v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();N[k]=v.x;N[k+1]=v.y;N[k+2]=v.z;}else N[k+1]=1;if(vc){C[k]=col.r*vc.getX(i);C[k+1]=col.g*vc.getY(i);C[k+2]=col.b*vc.getZ(i);}else{C[k]=col.r;C[k+1]=col.g;C[k+2]=col.b;}A[o+i]=s;}
    const q0=q;if(G.index){const ia=G.index.array;for(let i=0;i<ia.length;i++)X[q++]=ia[i]+o;}else for(let i=0;i<n;i++)X[q++]=o+i;
    if(mw.determinant()<0)for(let t=q0;t<q;t+=3){const a=X[t+1];X[t+1]=X[t+2];X[t+2]=a;}o+=n;}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));
  G.setAttribute('color',new THREE.BufferAttribute(C,3));G.setAttribute('aw',new THREE.BufferAttribute(A,1));G.setIndex(new THREE.BufferAttribute(X,1));G.computeBoundingSphere();
  return {G,HI,HD};}
function aviMat(H){const m=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  m.onBeforeCompile=sh=>{sh.uniforms.uPI={value:H.HI.P};sh.uniforms.uAI={value:H.HI.k};sh.uniforms.uPD={value:H.HD.P};sh.uniforms.uAD={value:H.HD.k};
    sh.vertexShader='attribute float aw;attribute vec3 aFlap;uniform vec3 uPI,uAI,uPD,uAD;\nvec3 avRot(vec3 v,vec3 k,float a){float c=cos(a),s=sin(a);return v*c+cross(k,v)*s+k*dot(k,v)*(1.0-c);}\n'+sh.vertexShader
      .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nfloat avA=0.0;vec3 avK=vec3(0.0,0.0,1.0),avP=vec3(0.0);if(aw<-0.5){avA=aFlap.x;avK=uAI;avP=uPI;}else if(aw>0.5){avA=aFlap.y;avK=uAD;avP=uPD;}\nobjectNormal=avRot(objectNormal,avK,avA);')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nif(aw<-0.5||aw>0.5){transformed=aFlap.z<0.5?avP:avP+avRot(transformed-avP,avK,avA);}');};
  m.customProgramCacheKey=()=>'avi1';return m;}
// un juego de copias por tipo y color; crece si hacen falta más
function aviSet(kind,tint){const key=kind+'|'+(tint||'');let S=AVI.sets.get(key);if(S&&S.bad)return null;
  if(!S){const H=aviGeo(kind,tint);if(!H){AVI.sets.set(key,{bad:true});return null;}S={key,H,mat:aviMat(H),cap:0,mesh:null,fl:null};AVI.sets.set(key,S);}
  return S;}
function aviGrow(S,need,far){const k=far?'F':'';if(S['mesh'+k]&&S['cap'+k]>=need)return;const cap=Math.max(16,Math.ceil(need*1.5));if(S['mesh'+k]){scene.remove(S['mesh'+k]);S['mesh'+k].dispose&&S['mesh'+k].dispose();}
  const G=(far?aviDec(S.H.G):S.H.G).clone();const fl=new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3);fl.setUsage(THREE.DynamicDrawUsage);G.setAttribute('aFlap',fl);
  const M=new THREE.InstancedMesh(G,S.mat,cap);M.instanceMatrix.setUsage(THREE.DynamicDrawUsage);M.frustumCulled=false;M.castShadow=false;M.receiveShadow=false;M.count=0;M.name='aves';
  M.userData.avn=1;M.userData.noSeal=1;M.userData.noMerge=1;M.userData.noInst=1;M.userData.noCull=1;scene.add(M);S['mesh'+k]=M;S['cap'+k]=cap;S['fl'+k]=fl;}
// (10/12, informe 21) versión sencilla de un ave para de lejos: vértices juntados en cubitos de ~1/4 del radio, sin mezclar cuerpo y alas
function aviDec(G){if(G.userData.aviDec)return G.userData.aviDec;const P=G.attributes.position,AW=G.attributes.aw,A=G.attributes,I=G.index.array;
  if(!G.boundingSphere)G.computeBoundingSphere();const cs=G.boundingSphere.radius/4,K=new Map(),map=new Int32Array(P.count),rep=[];
  for(let i=0;i<P.count;i++){const k=Math.round(P.getX(i)/cs)+','+Math.round(P.getY(i)/cs)+','+Math.round(P.getZ(i)/cs)+'|'+AW.getX(i);let j=K.get(k);if(j===undefined){j=rep.length;K.set(k,j);rep.push(i);}map[i]=j;}
  const idx=[];for(let t=0;t<I.length;t+=3){const a=map[I[t]],b=map[I[t+1]],c=map[I[t+2]];if(a!==b&&b!==c&&a!==c)idx.push(a,b,c);}
  const D=new THREE.BufferGeometry();for(const nm of ['position','normal','color','aw']){const S=A[nm];if(!S)continue;const w=S.itemSize,arr=new Float32Array(rep.length*w);for(let j=0;j<rep.length;j++)for(let e=0;e<w;e++)arr[j*w+e]=S.array[rep[j]*w+e];D.setAttribute(nm,new THREE.BufferAttribute(arr,w));}
  D.setIndex(idx);D.boundingSphere=G.boundingSphere.clone();AVI.tri=[I.length/3,idx.length/3];G.userData.aviDec=D;return D;}
// cada ave nueva de 242 se apunta (con su tipo y su color)
{const f=avnModel;avnModel=function(kind,tint){const M=f.apply(this,arguments);try{if(M&&M.W&&M.W.I&&M.W.D){const parts=[];M.g.traverse(o=>{if(o.isMesh)parts.push(o);});
    AVI.list.push({M,kind,tint:tint||null,parts,zI:M.W.I.rotation.z,zD:M.W.D.rotation.z,hid:false});}}catch(e){}return M;};}
function aviShown(g){for(let p=g;p;p=p.parent){if(!p.visible)return false;if(p===scene)return true;}return false;}
function aviHide(B,on){if(B.hid===on)return;B.hid=on;for(const m of B.parts)m.layers.mask=on?0:1;}
function aviTick(){const on=aviTier()&&!!AV.tpl;
  if(!on){if(AVI.on){AVI.on=false;for(const B of AVI.list)aviHide(B,false);for(const S of AVI.sets.values()){if(S.mesh)S.mesh.count=0;if(S.meshF)S.meshF.count=0;}}return;}
  AVI.on=true;const by=new Map();let keep=0;
  for(let i=0;i<AVI.list.length;i++){const B=AVI.list[i];let r=B.M.g;while(r.parent)r=r.parent;if(r!==scene&&!B.M.g.parent){continue;}AVI.list[keep++]=B;   // las que ya no existen se olvidan
    if(r!==scene||!aviShown(B.M.g)){aviHide(B,false);continue;}const S=aviSet(B.kind,B.tint);if(!S){aviHide(B,false);continue;}let L=by.get(S);if(!L)by.set(S,L=[]);L.push(B);}
  AVI.list.length=keep;AVI.n=0;
  // solo las del encuadre, ninguna de menos de 1,5 píxeles, y la versión sencilla desde AVI.lodD m (10/12)
  const cam=camera;AVI.m4.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);AVI.fr.setFromProjectionMatrix(AVI.m4);
  let H=600;try{renderer.getDrawingBufferSize(AVI.v2);H=AVI.v2.y;}catch(e){}const Kp=(H/2)/Math.tan((cam.fov||60)*Math.PI/360),cut=!AVI.allLod,cp=cam.position;let nOut=0,nFar=0;
  for(const S of AVI.sets.values()){if(S.bad)continue;const L=by.get(S)||[];if(!L.length){if(S.mesh)S.mesh.count=0;if(S.meshF)S.meshF.count=0;continue;}aviGrow(S,L.length);if(cut)aviGrow(S,L.length,true);
    const M=S.mesh,F=S.fl.array,MF=S.meshF,FF2=S.flF?S.flF.array:null,r0=S.H.G.boundingSphere.radius;
    let c=0,cf=0;const cx=cp.x,cz=cp.z;for(let j=0;j<L.length;j++){const B=L[j],W=B.M.W;aviHide(B,true);for(const m of B.parts)if(m.layers.mask)m.layers.mask=0;
      B.M.g.updateWorldMatrix(true,false);const e=B.M.g.matrixWorld.elements;if((e[12]-cx)**2+(e[14]-cz)**2>AVI.far2)continue;   // las de más de 400 m no se ven
      let far=false;if(cut){const sc=Math.hypot(e[0],e[1],e[2]);AVI.sp.center.set(e[12],e[13],e[14]);AVI.sp.radius=r0*sc*1.5;
        if(!AVI.fr.intersectsSphere(AVI.sp)){nOut++;continue;}const d=Math.hypot(e[12]-cp.x,e[13]-cp.y,e[14]-cp.z);if(2*r0*sc*Kp<1.5*d){nOut++;continue;}far=d>AVI.lodD;}
      const T=far?MF:M,FA=far?FF2:F,q=far?cf++:c++;T.setMatrixAt(q,B.M.g.matrixWorld);FA[q*3]=W.I.rotation.z-B.zI;FA[q*3+1]=W.D.rotation.z-B.zD;FA[q*3+2]=W.I.visible?1:0;if(far)nFar++;}
    M.count=c;M.instanceMatrix.needsUpdate=true;S.fl.needsUpdate=true;if(MF){MF.count=cf;MF.instanceMatrix.needsUpdate=true;S.flF.needsUpdate=true;}AVI.n+=L.length;}
  AVI.out=nOut;AVI.nfar=nFar;}
gfHook('351_aves_en_una_malla',function(){try{if(typeof state!=='undefined'&&state&&ui!=='start')aviTick();}catch(e){if(!AVI.err){AVI.err=1;console.warn('aves en una malla',e);}}});
function aviReport(){let k=0;for(const S of AVI.sets.values())if(S.mesh&&S.mesh.count)k++;return 'Aves en una malla: '+(AVI.on?AVI.n+' aves en '+k+' mallas':'apagado')+' · apuntadas '+AVI.list.length+' · sin dibujar (fuera de la vista o de menos de 1,5 píxeles) '+AVI.out+' · sencillas (a más de '+AVI.lodD+' m) '+AVI.nfar+(AVI.tri[0]?' ('+AVI.tri[0]+' → '+AVI.tri[1]+' triángulos)':'')+(AVI.allLod?' · recorte apagado':'');}
