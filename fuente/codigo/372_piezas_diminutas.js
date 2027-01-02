// ============================================================ PLAN DE 20 FPS · 8 (10/12): PIEZAS DIMINUTAS FUERA Y PIEZAS REDONDAS LEJANAS MÁS SENCILLAS
// Censo en el Ágora (sin pantalla): de ~194 mil triángulos de casas en el encuadre, unos 80 mil son piezas pequeñas muy lejos
// (556 vasijas de 0,9 m a más de 233 m, 1.786 listones de 1 m a más de 114 m, 424 piedrecitas a más de 381 m): 1 o 2 píxeles.
// Y ~42 mil son un disco claro de 2,6 m con 360 triángulos (118 copias a más de 129 m). 354 ya simplifica los grupos enteros cuya
// copia más cercana pasa de 180 m, pero un grupo es una zona de 420 m y casi siempre tiene alguna copia cerca.
// Aquí, copia por copia, al dibujar con la cámara principal (niveles bajo y medio):
//  1. la copia que mediría en pantalla menos de PDZ.px píxeles (2 en bajo, 1,5 en medio) no se dibuja;
//  2. la de una pieza de 120 triángulos o más a más de PDZ.D2 m (100 en bajo, 140 en medio) se dibuja con la versión sencilla de 354.
// Cada grupo afectado se aparta mientras se dibuja y en su lugar van una o dos copias (cercanas completas, lejanas sencillas), que solo
// se rehacen al moverse la cámara unos metros o cambiar el grupo (264, 311). Vegetación y piezas partidas de 311, como estaban.
//  3. (medido después, lo que más pesa) las casas detalladas e intermedias de 264 (30 + 80 en modo ligero) se dibujaban todas, también
//     las que quedan a la espalda (frustumCulled=false): ~250 mil triángulos. Ahora solo las del encuadre.
// ?pd=0 (o ?nuevo=0) lo apaga; PDZ.off=1 en marcha. Prefijo pd, objeto PDZ.
const PDZ={px:2,D2:100,C:new WeakMap(),EC:new WeakMap(),et0:0,et1:0,sz:new WeakMap(),whole:0,part:0,tri0:0,tri1:0,reb:0,err:null};
function pdOn(){if(PDZ.off||/[?&](pd|nuevo)=0/.test(location.search))return null;let t='alto';try{t=k9Tier();}catch(e){}return t==='alto'?null:t;}
// tamaño de la pieza (el mayor lado de su caja), por geometría compartida
function pdSize(G){const P=G.attributes.position;let s=PDZ.sz.get(P);if(s!==undefined)return s;let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];
  for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);if(x<a[0])a[0]=x;if(y<a[1])a[1]=y;if(z<a[2])a[2]=z;if(x>b[0])b[0]=x;if(y>b[1])b[1]=y;if(z>b[2])b[2]=z;}
  s=Math.max(b[0]-a[0],b[1]-a[1],b[2]-a[2],0.01);PDZ.sz.set(P,s);return s;}
function pdTri(G){return (G.index?G.index.count:G.attributes.position.count)/3;}
function pdMesh(src,geo,cap){const g=geoShare(geo);g.boundingSphere=new THREE.Sphere();
  const M=new THREE.InstancedMesh(g,src.material,cap);M.matrixAutoUpdate=false;M.castShadow=src.castShadow;M.receiveShadow=src.receiveShadow;M.renderOrder=src.renderOrder;M.layers.mask=src.layers.mask;
  M.userData.pd=1;M.userData.noMerge=1;M.instanceMatrix.setUsage(THREE.DynamicDrawUsage);if(src.instanceColor){M.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3);M.instanceColor.setUsage(THREE.DynamicDrawUsage);}
  return M;}
// rehace las copias de un grupo para la posición de cámara cp
function pdBuild(im,E,cp,K,dec){const a=im.instanceMatrix.array,ca=im.instanceColor?im.instanceColor.array:null,n=im.count,s=E.s,px=PDZ.px,D2=PDZ.D2;
  if(!E.N||E.cap<n){E.cap=n;E.N=pdMesh(im,E.Gd,n);E.F=dec?pdMesh(im,dec,n):null;}
  const N=E.N,F=E.F,NA=N.instanceMatrix.array,FA=F?F.instanceMatrix.array:null,NC=N.instanceColor?N.instanceColor.array:null,FC=F&&F.instanceColor?F.instanceColor.array:null;
  let nn=0,nf=0;const bn=[1e9,1e9,1e9,-1e9,-1e9,-1e9],bf=[1e9,1e9,1e9,-1e9,-1e9,-1e9];let sm=0;
  for(let i=0;i<n;i++){const e=i*16;const sc=Math.max(Math.hypot(a[e],a[e+1],a[e+2]),Math.hypot(a[e+4],a[e+5],a[e+6]),Math.hypot(a[e+8],a[e+9],a[e+10]));if(sc===0)continue;
    const x=a[e+12],y=a[e+13],z=a[e+14],d=Math.hypot(x-cp.x,y-cp.y,z-cp.z);if(s*sc*K<px*d)continue;if(sc>sm)sm=sc;
    const far=F&&d>D2,T=far?FA:NA,C=far?FC:NC,j=far?nf++:nn++,B=far?bf:bn;for(let q=0;q<16;q++)T[j*16+q]=a[e+q];if(C&&ca){C[j*3]=ca[i*3];C[j*3+1]=ca[i*3+1];C[j*3+2]=ca[i*3+2];}
    if(x<B[0])B[0]=x;if(y<B[1])B[1]=y;if(z<B[2])B[2]=z;if(x>B[3])B[3]=x;if(y>B[4])B[4]=y;if(z>B[5])B[5]=z;}
  const r0=s*Math.max(sm,1);
  for(const[M,c,B]of[[N,nn,bn],[F,nf,bf]]){if(!M)continue;M.count=c;if(!c)continue;const S=M.geometry.boundingSphere;S.center.set((B[0]+B[3])/2,(B[1]+B[4])/2,(B[2]+B[5])/2);S.radius=Math.hypot(B[3]-B[0],B[4]-B[1],B[5]-B[2])/2+r0;
    M.instanceMatrix.needsUpdate=true;if(M.instanceColor)M.instanceColor.needsUpdate=true;}
  E.x=cp.x;E.y=cp.y;E.z=cp.z;E.v=im.instanceMatrix.version;E.cv=im.instanceColor?im.instanceColor.version:0;E.n=n;E.K=K;E.px=px;E.D2=D2;E.mat=im.material;PDZ.reb++;
  return nn*E.t0+nf*(dec?pdTri(dec):0);}
{const R=renderer.render;const _f=new THREE.Frustum(),_m=new THREE.Matrix4(),_v=new THREE.Vector2();
renderer.render=function(sc,cam){const tier=(sc===scene&&cam===camera&&typeof CHUNKS!=='undefined')?pdOn():null;if(!tier)return R.apply(this,arguments);
  const hid=[],used=[];
  try{PDZ.px=tier==='bajo'?2:1.5;PDZ.D2=tier==='bajo'?100:140;cam.updateMatrixWorld();_m.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse.copy(cam.matrixWorld).invert());_f.setFromProjectionMatrix(_m);
    this.getDrawingBufferSize(_v);const K=(_v.y/2)/Math.tan((cam.fov||60)*Math.PI/360),cp=cam.position,t0=performance.now();let whole=0,part=0,tri0=0,tri1=0;
    for(let i=0;i<CHUNKS.length;i++){const im=CHUNKS[i].im;if(!im||!im.isInstancedMesh||!im.visible||!im.parent||im.count<1||Array.isArray(im.material))continue;
      const u=im.userData;if(u.veg||u.cb3s||u.cpt||!cam.layers.test(im.layers))continue;const bs=im.geometry.boundingSphere;if(!bs||!_f.intersectsSphere(bs))continue;
      const w=im.matrixWorld.elements;if(w[12]!==0||w[13]!==0||w[14]!==0||w[0]!==1||w[5]!==1||w[10]!==1)continue;
      const G0=u.hlG||im.geometry,s=pdSize(G0),dc=cp.distanceTo(bs.center),dmin=Math.max(0.5,dc-bs.radius),dmax=dc+bs.radius;
      const dec=(!u.hlG&&pdTri(G0)>=120&&typeof hlDec==='function')?hlDec(G0):null,t=pdTri(im.geometry);
      // escala mayor de las copias del grupo (se guarda; casi siempre 1)
      let E=PDZ.C.get(im);if(!E){E={G0,Gd:im.geometry,t0:t,s,sm:1,v:-1};let a=im.instanceMatrix.array,m=0;for(let q=0;q<im.count;q++){const e=q*16,v=Math.hypot(a[e],a[e+1],a[e+2]);if(v>m)m=v;}E.sm=Math.max(m,0.01);PDZ.C.set(im,E);}
      if(E.G0!==G0||E.Gd!==im.geometry){E.G0=G0;E.Gd=im.geometry;E.t0=t;E.s=s;E.N=null;E.F=null;E.v=-1;}
      const dth=s*E.sm*K/PDZ.px;
      if(dmin>dth){im.visible=false;hid.push(im);whole++;tri0+=t*im.count;continue;}      // todo el grupo, diminuto
      if(dmax<dth&&(!dec||dmax<PDZ.D2))continue;                                              // todo cerca: como estaba
      const mv=Math.hypot(cp.x-E.x,cp.y-E.y,cp.z-E.z),step=Math.max(3,Math.min(dth,PDZ.D2)*0.06);
      const stale=E.v!==im.instanceMatrix.version||E.n!==im.count||(im.instanceColor&&E.cv!==im.instanceColor.version)||E.mat!==im.material||E.px!==PDZ.px||E.D2!==PDZ.D2||Math.abs(E.K-K)>K*0.05;
      if(!E.N||stale||(mv>step&&performance.now()-t0<4))E.tr=pdBuild(im,E,cp,K,dec);
      if(E.N.material!==im.material){E.N.material=im.material;if(E.F)E.F.material=im.material;}
      im.visible=false;hid.push(im);part++;tri0+=t*im.count;tri1+=E.tr||0;
      for(const M of[E.N,E.F])if(M&&M.count>0){escMete(M);used.push(M);}}
    PDZ.whole=whole;PDZ.part=part;PDZ.tri0=tri0;PDZ.tri1=tri1;
    // 3. las casas detalladas e intermedias de 264 (una malla instanciada por pieza, sin descarte por la vista): solo las que caen
    //    en el encuadre (con sombras, también las de menos de 40 m, cuya sombra puede entrar en la vista) y no diminutas.
    let et0=0,et1=0;if(typeof EDD!=='undefined'&&EDD.meshes.size){const sh=this.shadowMap&&this.shadowMap.enabled,_s=PDZ._s||(PDZ._s=new THREE.Sphere());
      // (v587) antes se repartían y se volvían a subir todas en cada imagen, también con la cámara quieta. Ahora el reparto vale mientras la
      // cámara no ande 3 m ni gire 7°: se hace con un encuadre 11° más ancho y cada pieza 3 m más gorda. El grupo que cambia, al momento.
      const W=PDZ.W||(PDZ.W={m:new Float64Array(16),P:new THREE.Matrix4(),V:new THREE.Matrix4(),F:new THREE.Frustum(),k:0,K:0,px:0,sh:null,as:0}),me=cam.matrixWorld.elements,Cm=W.m;
      if(!W.k||Math.hypot(me[12]-Cm[12],me[13]-Cm[13],me[14]-Cm[14])>3||me[8]*Cm[8]+me[9]*Cm[9]+me[10]*Cm[10]<0.9925||me[4]*Cm[4]+me[5]*Cm[5]+me[6]*Cm[6]<0.9925||Math.abs(W.K-K)>K*0.01||W.as!==cam.aspect||W.fr!==cam.far||W.px!==PDZ.px||W.sh!==sh){
        W.k++;W.K=K;W.px=PDZ.px;W.sh=sh;W.as=cam.aspect;W.fr=cam.far;for(let q=0;q<16;q++)Cm[q]=me[q];const g=Math.PI/180,tv0=Math.tan((cam.fov||60)*Math.PI/360),nr=cam.near||0.1,an=a=>Math.tan(Math.min(82*g,Math.atan(a)+11*g)),tv=an(tv0),th=an(tv0*(cam.aspect||1));
        W.P.makePerspective(-nr*th,nr*th,nr*tv,-nr*tv,nr,cam.far||2000);W.V.multiplyMatrices(W.P,W.V.copy(cam.matrixWorld).invert());W.F.setFromProjectionMatrix(W.V);}
      for(const L of EDD.meshes.values())for(const e of L){const im=e.im;if(!im||!im.visible||!im.parent||im.count<1)continue;const G=im.geometry;if(!G.boundingSphere)G.computeBoundingSphere();
        const gr=G.boundingSphere.radius+G.boundingSphere.center.length(),t=pdTri(G),n=im.count,a=im.instanceMatrix.array;
        let E=PDZ.EC.get(im);if(!E||E.cap<n){E={cap:Math.max(16,n),M:pdMesh(im,G,Math.max(16,n))};E.M.frustumCulled=false;PDZ.EC.set(im,E);}
        const M=E.M,MA=M.instanceMatrix.array,ca=im.instanceColor?im.instanceColor.array:null,MC=M.instanceColor?M.instanceColor.array:null;let k=0;const vi=im.instanceMatrix.version,vc=im.instanceColor?im.instanceColor.version:0;
        if(E.wk===W.k&&E.vi===vi&&E.vc===vc&&E.n===n&&E.cs===im.castShadow&&E.G===G&&M.count===E.k){et0+=t*n;et1+=t*E.k;im.visible=false;hid.push(im);if(E.k){if(M.material!==im.material)M.material=im.material;escMete(M);used.push(M);}continue;}
        for(let i=0;i<n;i++){const o=i*16,sc=Math.hypot(a[o],a[o+1],a[o+2]);if(sc===0)continue;_s.center.set(a[o+12],a[o+13],a[o+14]);_s.radius=gr*Math.max(sc,Math.hypot(a[o+4],a[o+5],a[o+6]),Math.hypot(a[o+8],a[o+9],a[o+10]));
          const d=cp.distanceTo(_s.center);if(!(sh&&im.castShadow&&d<43)){const r=_s.radius;_s.radius=r+3.2;if(!W.F.intersectsSphere(_s))continue;if(r*2*K<PDZ.px*(d-3.2))continue;}
          for(let q=0;q<16;q++)MA[k*16+q]=a[o+q];if(MC&&ca){MC[k*3]=ca[i*3];MC[k*3+1]=ca[i*3+1];MC[k*3+2]=ca[i*3+2];}k++;}
        et0+=t*n;et1+=t*k;im.visible=false;hid.push(im);E.wk=W.k;E.vi=vi;E.vc=vc;E.n=n;E.cs=im.castShadow;E.G=G;E.k=k;M.count=k;PDZ.sub=(PDZ.sub||0)+1;if(!k)continue;
        M.instanceMatrix.needsUpdate=true;if(M.instanceColor)M.instanceColor.needsUpdate=true;if(M.material!==im.material)M.material=im.material;M.castShadow=im.castShadow;escMete(M);used.push(M);}}
    PDZ.et0=et0;PDZ.et1=et1;
  }catch(e){if(!PDZ.err){PDZ.err=String(e&&e.message||e).slice(0,140);console.warn('pd',e);}for(const o of hid)o.visible=true;hid.length=0;for(const M of used)scene.remove(M);used.length=0;}
  try{return R.apply(this,arguments);}finally{for(const o of hid)o.visible=true;escSaca(used);}};}
function pdReport(){return 'Piezas diminutas: '+(pdOn()?'sí':'no')+' · '+PDZ.whole+' grupos enteros sin dibujar, '+PDZ.part+' grupos recortados · '+Math.round(PDZ.tri0/1000)+'k → '+Math.round(PDZ.tri1/1000)+'k triángulos en esos grupos · rehechos '+PDZ.reb+(PDZ.err?' · ERROR '+PDZ.err:'');}
