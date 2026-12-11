// ============================================================ PLAN DE 30 FPS · FASE 3 ADELANTADA (8/12; en el plan, «casas con un modelo más simple»): LAS CASAS Y MUROS LEJANOS, MÁS SENCILLOS
// Informe 12: en el mini-PC pesan más los triángulos que las llamadas. Las casas y muros de Blender (005, chunked) son ~0,8 millones
// de triángulos en el Ágora, y unos dos tercios están en grupos (una InstancedMesh por pieza y celda de 420 m) cuya copia más cercana
// queda a más de 180 m. A esos grupos enteros se les cambia la geometría por una versión simplificada de la misma pieza (vértices
// juntados en cubitos de ~1/10 de su tamaño, sin mezclar caras de orientación distinta, para que las esquinas sigan duras): ni una
// llamada más. Al acercarte (a menos de HL.D-25 m) vuelve la completa. Sin vegetación (el viento) ni las piezas que 311 ya parte.
// Niveles bajo y medio; ?hl=0 lo apaga. Prefijo hl, objeto HL.
const HL={D:180,dec:new Map(),i:0,t:0,on:0,tri:[0,0],err:null,xs:new WeakMap()};
function hlOn(){let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto'&&!/[?&]hl=0/.test(location.search);}
// la versión sencilla de una pieza (compartida por todos los grupos que usan la misma geometría)
function hlDec(G){const key=G.attributes.position;let D=HL.dec.get(key);if(D!==undefined)return D;
  const P=G.attributes.position,N=G.attributes.normal;if(!P||!N||P.count<24){HL.dec.set(key,null);return null;}
  if(!G.boundingSphere)G.computeBoundingSphere();const cs=Math.max(0.3,G.boundingSphere.radius/10),A=G.attributes,names=Object.keys(A).filter(k=>!A[k].isInterleavedBufferAttribute);
  const map=new Int32Array(P.count),K=new Map(),rep=[];
  for(let i=0;i<P.count;i++){const k=Math.round(P.getX(i)/cs)+','+Math.round(P.getY(i)/cs)+','+Math.round(P.getZ(i)/cs)+'|'+Math.round(N.getX(i)*1.5)+','+Math.round(N.getY(i)*1.5)+','+Math.round(N.getZ(i)*1.5);
    let j=K.get(k);if(j===undefined){j=rep.length;K.set(k,j);rep.push(i);}map[i]=j;}
  const I=G.index?G.index.array:null,nt=I?I.length:P.count,idx=[];
  for(let t=0;t<nt;t+=3){const a=map[I?I[t]:t],b=map[I?I[t+1]:t+1],c=map[I?I[t+2]:t+2];if(a!==b&&b!==c&&a!==c)idx.push(a,b,c);}
  if(idx.length>nt*0.7){HL.dec.set(key,null);return null;}   // no merece la pena
  D=new THREE.BufferGeometry();for(const nm of names){const S=A[nm],w=S.itemSize,arr=new Float32Array(rep.length*w);
    for(let j=0;j<rep.length;j++)for(let e=0;e<w;e++)arr[j*w+e]=S.array[rep[j]*w+e];D.setAttribute(nm,new THREE.BufferAttribute(arr,w,S.normalized));}
  D.setIndex(rep.length>65535?new THREE.Uint32BufferAttribute(idx,1):new THREE.Uint16BufferAttribute(idx,1));
  HL.tri[0]+=nt/3;HL.tri[1]+=idx.length/3;HL.dec.set(key,D);return D;}
// dónde están las copias de un grupo (se rehace si cambian sus matrices; las apartadas por 264 cuentan igual, por si vuelven)
function hlXs(im){let X=HL.xs.get(im);if(X&&X.v===im.instanceMatrix.version&&X.n===im.count)return X;const a=im.instanceMatrix.array,n=im.count,xs=new Float32Array(n*2);let k=0;
  for(let i=0;i<n;i++){const e=i*16;if(a[e]===0&&a[e+1]===0&&a[e+2]===0&&a[e+5]===0)continue;xs[k++]=a[e+12];xs[k++]=a[e+14];}
  X={v:im.instanceMatrix.version,n,xs,k};HL.xs.set(im,X);return X;}
function hlNear(im,px,pz){const X=hlXs(im);let m=1e18;for(let i=0;i<X.k;i+=2){const dx=X.xs[i]-px,dz=X.xs[i+1]-pz,d=dx*dx+dz*dz;if(d<m)m=d;}return Math.sqrt(m);}
function hlSet(im,far){const u=im.userData;if(far){if(u.hlG)return;const D=hlDec(im.geometry);if(!D)return;
    // la geometría sencilla de este grupo: los atributos de la compartida, con la esfera del grupo (para el descarte por la vista)
    const g=new THREE.BufferGeometry();for(const k in D.attributes)g.setAttribute(k,D.attributes[k]);g.setIndex(D.index);g.boundingSphere=im.geometry.boundingSphere;if(im.geometry.boundingBox)g.boundingBox=im.geometry.boundingBox;
    u.hlG=im.geometry;u.hlF=g;im.geometry=g;HL.on++;}
  else if(u.hlG){im.geometry=u.hlG;u.hlG=null;HL.on--;}}
function hlTick(){const now=performance.now();if(!hlOn()){if(HL.on)for(const c of CHUNKS)if(c.im&&c.im.userData.hlG)hlSet(c.im,false);return;}
  if(now<HL.t)return;HL.t=now+400;const px=camera.position.x,pz=camera.position.z,t0=now;
  // por tandas: cada vuelta mira hasta 3 ms de grupos
  const L=CHUNKS,n=L.length;let k=0;while(k<n&&performance.now()-t0<3){const c=L[HL.i%n];HL.i++;k++;const im=c.im;
    if(!im||!im.isInstancedMesh)continue;if(im.userData.veg||im.userData.cb3s||im.count<1){if(im.userData.hlG)hlSet(im,false);continue;}
    const bs=(im.userData.hlG||im.geometry).boundingSphere;let d;
    if(bs){const dc=Math.hypot(bs.center.x-px,bs.center.z-pz);if(dc-bs.radius>HL.D+40){hlSet(im,true);continue;}}
    d=hlNear(im,px,pz);if(d>HL.D)hlSet(im,true);else if(d<HL.D-25)hlSet(im,false);}}
gfHook('354_casas_lejanas',function(){try{if(typeof state!=='undefined'&&state&&typeof CHUNKS!=='undefined')hlTick();}catch(e){if(!HL.err){HL.err=String(e&&e.message||e).slice(0,140);console.warn('hl',e);}}});
function hlReport(){return 'Casas lejanas sencillas: '+HL.on+' grupos · piezas '+Math.round(HL.tri[0]/1000*10)/10+'k → '+Math.round(HL.tri[1]/1000*10)/10+'k triángulos'+(HL.err?' · error: '+HL.err:'');}
