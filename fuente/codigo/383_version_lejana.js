// ============================================================ PLAN «COMO SKYRIM» · FASE 3 (13/12): VERSIÓN LEJANA DE CADA CASILLA
// Skyrim dibuja lo lejano con una versión aparte de cada celda: una sola malla, una textura compartida y sin los detalles pequeños.
// Aquí, lo mismo con las casillas lejanas de 382 (de 520 a 1.600 m): al fundirlas, en vez de una malla por material (o por imagen),
// todas las piezas opacas van a UNA malla por cara (por delante / por las dos caras) con el color en los vértices:
//   color del vértice = color propio de la pieza (si lo usa) × color del material × color medio de su imagen (si lleva).
// Además se quedan fuera las piezas que de todos modos no se verían desde ahí: las de menos de MGV.px píxeles a la distancia más
// corta a la que puede estar la casilla, y las que 291 ya aparta por distancia (dcLim × DC.k) a esa distancia.
// Lo transparente, lo recortado (hojas con alphaTest), lo que brilla (emissive) y lo que no es Lambert/Phong/Standard sigue como en
// 374: una malla por material. Sin sombra propia (a esa distancia el mapa de sombras ya no llega).
// ?vl=0 (o ?nuevo=0) lo apaga: las casillas lejanas se funden como en la v429. Prefijo mgv.
const MGV={px:0.6,url:/[?&](vl|nuevo)=0/.test(location.search),avg:new WeakMap(),mat:{},n:0,drop:0,pieces:0,meshes:0,err:''};
function mgvOn(){return !MGV.url;}
// color medio de una imagen (en el espacio de color con el que la usa el sombreador)
function mgvAvg(t){if(!t)return null;let c=MGV.avg.get(t);if(c!==undefined)return c;c=null;
  try{const im=t.image;let r=0,g=0,b=0,n=0;
    if(im&&im.data&&im.width){const D=im.data,st=Math.max(1,Math.floor(D.length/4/256)),k=D instanceof Uint8Array||D instanceof Uint8ClampedArray?1/255:1;for(let i=0;i<D.length/4;i+=st){r+=D[i*4]*k;g+=D[i*4+1]*k;b+=D[i*4+2]*k;n++;}}
    else if(im&&(im.width||im.videoWidth)){const cv=MGV.cv||(MGV.cv=document.createElement('canvas'));cv.width=cv.height=8;const x=cv.getContext('2d');x.clearRect(0,0,8,8);x.drawImage(im,0,0,8,8);
      const D=x.getImageData(0,0,8,8).data;for(let i=0;i<64;i++){if(D[i*4+3]<8)continue;r+=D[i*4]/255;g+=D[i*4+1]/255;b+=D[i*4+2]/255;n++;}}
    if(n){c=new THREE.Color(r/n,g/n,b/n);if(t.encoding===THREE.sRGBEncoding)c.convertSRGBToLinear();}}catch(e){if(!MGV.err)MGV.err=String(e&&e.message||e).slice(0,100);}
  MGV.avg.set(t,c);return c;}
function mgvMat(side){const k=side===THREE.DoubleSide?'d':'f';if(!MGV.mat[k]){const M=new THREE.MeshLambertMaterial({vertexColors:true,side:side===THREE.DoubleSide?THREE.DoubleSide:THREE.FrontSide});M.userData.mgv=1;MGV.mat[k]=M;}return MGV.mat[k];}
// ¿puede ir a la malla única?
function mgvOk(t){if(!t||!/^Mesh(Lambert|Phong|Standard|Physical)Material$/.test(t.type))return false;
  if(t.transparent||t.opacity<1||t.alphaTest>0||t.alphaMap||t.wireframe||t.emissiveMap||t.side===THREE.BackSide)return false;
  if(t.emissive&&(t.emissive.r+t.emissive.g+t.emissive.b)>0.02)return false;if(t.map&&(t.map.isVideoTexture||!mgvAvg(t.map)))return false;return true;}
// distancia más corta a la que se puede ver la casilla lejana antes de deshacerse (382: se deshace a menos de MG6.R−100 de su centro)
function mgvDmin(){return Math.max(150,MG6.R-100-MGL.S*0.71);}
function mgvTiny(m,dmin){const G=m.geometry;if(!G.boundingSphere)G.computeBoundingSphere();const bs=G.boundingSphere;if(!bs)return false;const r=bs.radius*m.matrixWorld.getMaxScaleOnAxis();
  let fov=60;try{fov=camera.fov||60;}catch(e){}const H=Math.max(720,innerHeight*(renderer.getPixelRatio?renderer.getPixelRatio():1));
  if(r/dmin*(H/2)/Math.tan(fov*Math.PI/360)<MGV.px)return true;
  try{const lim=dcLim(r);if(lim&&lim*DC.k<dmin)return true;}catch(e){}return false;}
function mgvBuild(key,groups){const B=new Map(),src=[],drop=new Set(),dmin=mgvDmin();
  for(const top of groups){top.updateMatrixWorld(true);let n=0;
    top.traverse(m=>{if((m===top&&!top.isMesh)||!m.isMesh||!mg6Ok(m,top))return;n++;if(mgvTiny(m,dmin)){drop.add(m);return;}
      const G=m.geometry,arr=Array.isArray(m.material),parts=arr?G.groups.map(g=>[m.material[g.materialIndex],g.start,g.count]):[[m.material,0,Infinity]];
      for(const[mt,st,ct]of parts){let k,b;
        if(mgvOk(mt)){k='F'+(mt.side===THREE.DoubleSide?'d':'f');b=B.get(k);if(!b)B.set(k,b={mt:mgvMat(mt.side),uv:false,col:true,far:1,cs:false,rs:false,L:[],arr:false});}
        else{const uv=!!G.attributes.uv&&!!(mt.map||mt.normalMap||mt.bumpMap||mt.alphaMap),col=!!G.attributes.color,pl=typeof mtuPlain==='function'&&mtuPlain(mt),tx=!pl&&typeof mtuTexOk==='function'&&mtuTexOk(mt);
          const tm=tx?mtuTexMat(mt):null;k=(pl?'LISO':tx?'TEX'+tm.uuid:mt.uuid)+'|'+(uv&&!pl?1:0)+(col||pl||tx?1:0)+(m.castShadow?1:0)+(m.receiveShadow?1:0);b=B.get(k);
          if(!b)B.set(k,b={mt:pl?mtuMat(mt):tx?tm:mt,uv:uv&&!pl,col:col||pl||tx,pl,tx,cs:m.castShadow,rs:m.receiveShadow,L:[],arr:false});}
        b.L.push({m,mt,st,ct});if(arr)b.arr=true;}});
    if(n){const e=top.matrixWorld.elements;src.push({g:top,x:top.position.x,z:top.position.z,ry:top.rotation.y,nest:top.parent!==scene,wx:e[12],wz:e[14],wy:e[13]});}}
  for(const s of src)MG6.claim.set(s.g,key);
  const made=[],pieces=new Set(),v=new THREE.Vector3(),nm=new THREE.Matrix3();
  for(const b of B.values()){if(b.L.length<(MG6.minP||4)&&!b.arr&&!b.far)continue;
    const R=b.L.map(x=>{const G=x.m.geometry,pc=G.attributes.position.count;if(G.index){const a=x.st,z=Math.min(G.index.count,x.st+x.ct);return [0,pc,a,z];}const a=Math.min(pc,x.st),z=Math.min(pc,x.st+x.ct);return [a,z,-1,-1];});
    let nv=0,ni=0;for(const r of R){nv+=r[1]-r[0];ni+=r[2]>=0?r[3]-r[2]:r[1]-r[0];}if(!nv||!ni)continue;
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=b.uv?new Float32Array(nv*2):null,C=b.col?new Float32Array(nv*3):null,X=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let o=0,q=0;
    for(let j=0;j<b.L.length;j++){const x=b.L[j],m=x.m,G=m.geometry,[v0,v1,i0,i1]=R[j],pa=G.attributes.position,na=G.attributes.normal,n=v1-v0,mm=m.matrixWorld;nm.getNormalMatrix(mm);
      for(let i=0;i<n;i++){const k=(o+i)*3;v.fromBufferAttribute(pa,v0+i).applyMatrix4(mm);P[k]=v.x;P[k+1]=v.y;P[k+2]=v.z;v.fromBufferAttribute(na,v0+i).applyMatrix3(nm).normalize();N[k]=v.x;N[k+1]=v.y;N[k+2]=v.z;}
      if(U){const ua=G.attributes.uv;for(let i=0;i<n;i++){U[(o+i)*2]=ua.getX(v0+i);U[(o+i)*2+1]=ua.getY(v0+i);}}
      if(C){let cr=1,cg=1,cb=1,ca=null;
        if(b.far){const c=x.mt.color;if(c){cr=c.r;cg=c.g;cb=c.b;}const a=x.mt.map?mgvAvg(x.mt.map):null;if(a){cr*=a.r;cg*=a.g;cb*=a.b;}if(x.mt.vertexColors)ca=G.attributes.color||null;}
        else{const cc=(b.pl||b.tx)?x.mt.color:null;if(cc){cr=cc.r;cg=cc.g;cb=cc.b;}ca=(!(b.pl||b.tx)||x.mt.vertexColors)?G.attributes.color:null;}
        for(let i=0;i<n;i++){const r=ca?ca.getX(v0+i):1,g2=ca?ca.getY(v0+i):1,bl=ca?ca.getZ(v0+i):1;C[(o+i)*3]=r*cr;C[(o+i)*3+1]=g2*cg;C[(o+i)*3+2]=bl*cb;}}
      const q0=q;if(i0>=0){const ia=G.index.array;for(let i=i0;i<i1;i++)X[q++]=ia[i]+o;}else for(let i=0;i<n;i++)X[q++]=o+i;
      if(mm.determinant()<0)for(let t=q0;t+2<q;t+=3){const a=X[t+1];X[t+1]=X[t+2];X[t+2]=a;}
      o+=n;}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));if(U)G.setAttribute('uv',new THREE.BufferAttribute(U,2));if(C)G.setAttribute('color',new THREE.BufferAttribute(C,3));
    G.setIndex(new THREE.BufferAttribute(X.subarray(0,q),1));G.computeBoundingBox();G.computeBoundingSphere();
    const M=new THREE.Mesh(G,b.mt);M.castShadow=b.cs;M.receiveShadow=b.rs;M.matrixAutoUpdate=false;M.userData.mg6=b.L.length;M.userData.noMerge=1;M.userData.noInst=1;M.userData.noSeal=1;M.userData.noRoof=1;M.userData.noCull=1;if(b.far)M.userData.mgv=1;
    made.push(M);for(const x of b.L)pieces.add(x.m);}
  if(!made.length){for(const s of src)if(MG6.claim.get(s.g)===key)MG6.claim.delete(s.g);return null;}
  for(const m of drop)pieces.add(m);
  const pc=[...pieces];for(const M of made){scene.add(M);M.updateMatrixWorld(true);}for(const m of pc)lySet(m,4,true);
  const Cc={key,M:made,pieces:pc,src,mgv:1,drop:drop.size};MG6.cells.set(key,Cc);OP6.grp++;OP6.pieces+=pc.length;OP6.meshes+=made.length;MGV.n++;MGV.drop+=drop.size;return Cc;}
{const f=mg6Build;mg6Build=function(key,groups){if(typeof key==='string'&&key[0]==='L'&&mgvOn())try{return mgvBuild(key,groups);}catch(e){if(!MGV.err)MGV.err=String(e&&e.message||e).slice(0,100);}return f.apply(this,arguments);};}
function mgvReport(){let n=0,m=0,mf=0,p=0,d=0,tri=0;try{for(const C of MG6.cells.values()){if(!C.mgv)continue;n++;m+=C.M.length;p+=C.pieces.length;d+=C.drop||0;for(const M of C.M){if(M.userData.mgv)mf++;const I=M.geometry.index;tri+=I?I.count/3:0;}}}catch(e){}
  return 'Versión lejana: '+(mgvOn()?'sí':'no')+' · '+n+' casillas lejanas en '+m+' mallas ('+mf+' de una sola malla de color) · '+p+' piezas, '+d+' sin dibujar por pequeñas · '+Math.round(tri/1000)+'k triángulos'+(MGV.err?' · ERROR '+MGV.err:'');}
