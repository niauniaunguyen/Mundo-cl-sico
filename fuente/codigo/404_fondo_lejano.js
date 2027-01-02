// ============================================================ IDEAS DE JUEGOS (15/12) · L3: EL FONDO LEJANO, A MENOS RITMO
// Los simuladores de vuelo y de conducción y muchos juegos de mundo abierto no vuelven a dibujar el horizonte en cada imagen: lo dibujan
// en una imagen aparte y la reaprovechan mientras la vista no cambia mucho. Sin pantalla, en el Ágora, unas 550 de las ~1.290 llamadas de
// dibujo eran piezas que quedan enteras a más de 300 m (casillas fundidas, copias, vegetación lejana, casas por tipo).
// Aquí (niveles bajo y medio, sin sombras, WebGL2): las piezas opacas y quietas que están enteras a más de FLJ.D m (280 en bajo, 350 en
// medio) se apartan del dibujo normal (lySet, bit 32) y se dibujan en una imagen aparte que se rehace sin parar, un trozo en cada imagen
// (FLJ.k trozos: 5 en bajo, 4 en medio), con una cámara del mismo sitio y un 25 % más de ángulo (para poder girar sin que falten bordes) y al 80 % de resolución. En cada imagen
// un pase la pone de fondo: para cada píxel busca la dirección en la imagen guardada (como lo lejano está lejos, mover la cámara unos
// pasos apenas lo cambia; girarla, nada) y escribe la profundidad de lo guardado, así lo cercano sigue tapando bien a lo lejano.
// Para no recorrer la escena entera, ese dibujo ve como hijos de la escena solo esas piezas y las luces (como K2).
// El campo de visión que cambia con la velocidad (174) no obliga a rehacerla: el pase usa el de cada imagen.
// Si la cámara gira más de lo que cubre el margen o se desplaza más de 8 m, todo vuelve al dibujo normal y se empieza otra; con 3 saltos
// en 2,5 s (giros rápidos) se aparta 3 s. Lo que se acerca vuelve al dibujo normal; lo que se mueve se queda en el dibujo normal para siempre.
// ?fj=0 (o ?nuevo=0) lo apaga; FLJ.off en marcha. Prefijo flj.
const FLJ={off:/[?&](fj|nuevo)=0/.test(location.search),D:280,k:4,res:0.8,wide:1.25,set:new Map(),dyn:new WeakSet(),rt:null,cam:null,q:null,mat:null,
  valid:false,rts:[],cams:[],bi:0,back:null,ns:0,np:0,col:new THREE.Color(),cp:new THREE.Vector3(),cq:new THREE.Quaternion(),fov:0,asp:0,hist:[],pause:0,n:0,nr:0,nj:0,sum:0,calls:0,ms:0,err:null,
  v:new THREE.Vector3(),cw:new THREE.Vector3(),s:new THREE.Sphere(),m4:new THREE.Matrix4(),b3:new THREE.Box3(),sz:new THREE.Vector2(),busy:false};
function fljOn(){if(FLJ.off)return false;try{if(!renderer.capabilities.isWebGL2||renderer.shadowMap.enabled)return false;}catch(e){return false;}
  let t='alto';try{t=k9Tier();}catch(e){}if(t==='alto')return false;FLJ.D=t==='bajo'?280:350;FLJ.k=t==='bajo'?5:4;
  try{if(ui==='start'||!state)return false;}catch(e){}return performance.now()>FLJ.pause;}
function fljInit(){if(FLJ.mat)return;
  FLJ.cam=new THREE.PerspectiveCamera(70,1,100,2000);FLJ.cam.layers.set(6);
  FLJ.mat=new THREE.ShaderMaterial({uniforms:{tC:{value:null},tD:{value:null},uCIP:{value:new THREE.Matrix4()},uCR:{value:new THREE.Matrix4()},uFP:{value:new THREE.Matrix4()},
      uFRI:{value:new THREE.Matrix4()},uFIP:{value:new THREE.Matrix4()},uFW:{value:new THREE.Matrix4()},uCVP:{value:new THREE.Matrix4()}},
    depthTest:true,depthWrite:true,toneMapped:false,fog:false,extensions:{fragDepth:true},
    vertexShader:'varying vec2 vN;void main(){vN=position.xy;gl_Position=vec4(position.xy,0.0,1.0);}',
    fragmentShader:['uniform sampler2D tC;uniform sampler2D tD;uniform mat4 uCIP;uniform mat4 uCR;uniform mat4 uFP;uniform mat4 uFRI;uniform mat4 uFIP;uniform mat4 uFW;uniform mat4 uCVP;varying vec2 vN;',
      'void main(){vec4 vc=uCIP*vec4(vN,1.0,1.0);vec3 d=(uCR*vec4(normalize(vc.xyz/vc.w),0.0)).xyz;',
      ' vec4 fc=uFP*(uFRI*vec4(d,0.0));if(fc.w<=0.0)discard;vec2 nf=fc.xy/fc.w;vec2 uv=nf*0.5+0.5;',
      ' if(uv.x<0.0||uv.y<0.0||uv.x>1.0||uv.y>1.0)discard;float z=texture2D(tD,uv).x;if(z>=0.99999)discard;',
      ' vec4 pv=uFIP*vec4(nf,z*2.0-1.0,1.0);pv/=pv.w;vec4 cc=uCVP*(uFW*vec4(pv.xyz,1.0));',
      ' gl_FragDepthEXT=clamp(cc.z/cc.w*0.5+0.5,0.0,1.0);gl_FragColor=vec4(texture2D(tC,uv).rgb,1.0);}'].join('\n')});
  FLJ.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),FLJ.mat);FLJ.q.frustumCulled=false;FLJ.q.renderOrder=-1e6;FLJ.q.matrixAutoUpdate=false;
  FLJ.q.userData.noMerge=1;FLJ.q.userData.noInst=1;FLJ.q.userData.noSeal=1;FLJ.q.userData.noCull=1;FLJ.q.userData.flj=1;}
// (25/12) la esfera de UNA copia, sacada de sus vértices. Los grupos de chunked() y las versiones sencillas de 311 llevan en la forma la esfera
// de todas las copias ya colocadas en el mundo: al volver a moverla, unas columnas a 60 m parecían a kilómetros, se mandaban al fondo y allí
// las recortaba el plano cercano (el Artemision de Éfeso, con el tejado en el aire).
const FLJ_CS=new WeakMap();
function fljCopy(g){const p=g.attributes.position;let s=FLJ_CS.get(p);if(!s){s=new THREE.Box3().setFromBufferAttribute(p).getBoundingSphere(new THREE.Sphere());FLJ_CS.set(p,s);}return s;}
// esfera de una pieza en el mundo (las copias: la que envuelve todas, guardada mientras no cambien)
function fljSphere(o){const S=FLJ.s;
  if(o.isInstancedMesh){const im=o.instanceMatrix;if(o.__fljV!==im.version||o.__fljN!==o.count){const gs=fljCopy(o.geometry),b=FLJ.b3.makeEmpty();
      for(let i=0;i<o.count;i++){o.getMatrixAt(i,FLJ.m4);FLJ.v.copy(gs.center).applyMatrix4(FLJ.m4);const r=gs.radius*FLJ.m4.getMaxScaleOnAxis();
        b.min.min(FLJ.v.clone().subScalar(r));b.max.max(FLJ.v.clone().addScalar(r));}
      o.__fljS=b.isEmpty()?null:b.getBoundingSphere(new THREE.Sphere());o.__fljV=im.version;o.__fljN=o.count;}
    if(!o.__fljS)return null;return S.copy(o.__fljS).applyMatrix4(o.matrixWorld);}
  const g=o.geometry;if(!g)return null;if(!g.boundingSphere)g.computeBoundingSphere();if(!g.boundingSphere)return null;return S.copy(g.boundingSphere).applyMatrix4(o.matrixWorld);}
function fljDist(o){const S=fljSphere(o);if(!S)return -1;return S.center.distanceTo(FLJ.cw)-S.radius;}
function fljOk(o,it){if(!o.isMesh||o.isSkinnedMesh||FLJ.dyn.has(o))return false;const u=o.userData;if(u.gpu||u.bp||u.flj||u.noFLJ||u.arms||u.legs)return false;
  try{if(typeof FDL!=='undefined'&&o===FDL.im)return false;}catch(e){}try{if(LY.get(o))return false;}catch(e){}
  const M=o.material;if(Array.isArray(M)){for(const m of M)if(m&&(m.transparent||m.visible===false))return false;}else if(!M||M.transparent)return false;return true;}
function fljSig(o){const e=o.matrixWorld.elements;return e[12]+e[13]*3.1+e[14]*7.3+e[0]+e[5]*1.7+e[10]*2.9+(o.isInstancedMesh?o.instanceMatrix.version*13+o.count:0);}
function fljHide(o,on){try{lySet(o,32,on);}catch(e){}}
function fljRelease(){for(const o of FLJ.set.keys())fljHide(o,false);FLJ.set.clear();FLJ.valid=false;try{if(typeof LRE!=='undefined')LRE.valid=false;}catch(e){}}
function fljInScene(o){for(let p=o.parent;p;p=p.parent)if(p===scene)return true;return false;}
// la imagen guardada se construye por trozos en una segunda imagen (FLJ.k imágenes, un trozo de las piezas en cada una, todas con la
// misma cámara fijada al empezar) y, al acabar, se cambia por la que se enseña: así el coste se reparte igual entre todas las imágenes
// en vez de dar un tirón cada pocas. Lo nuevo se aparta del dibujo normal solo cuando ya está en la imagen que se enseña.
function fljRT(i,w,h){let R=FLJ.rts[i];
  if(!R){R=FLJ.rts[i]=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:true,stencilBuffer:false});
    R.texture.generateMipmaps=false;R.depthTexture=new THREE.DepthTexture(w,h);R.depthTexture.type=THREE.UnsignedIntType;R.depthTexture.minFilter=R.depthTexture.magFilter=THREE.NearestFilter;}
  else if(R.width!==w||R.height!==h)R.setSize(w,h);R.texture.encoding=renderer.outputEncoding;return R;}
function fljVis(o){for(let p=o;p&&p!==scene;p=p.parent)if(!p.visible)return false;return true;}
function fljStart(){const t0=performance.now();camera.updateMatrixWorld();FLJ.cw.setFromMatrixPosition(camera.matrixWorld);const Din=FLJ.D,Dout=FLJ.D-20;let ch=false;
  for(const[o,sig]of FLJ.set){let drop=!o.parent||!fljInScene(o);
    if(!drop&&Math.abs(fljSig(o)-sig)>0.01){FLJ.dyn.add(o);drop=true;}
    if(!drop&&fljDist(o)<Dout)drop=true;
    if(drop){FLJ.set.delete(o);fljHide(o,false);ch=true;}}
  if(ch)try{if(typeof LRE!=='undefined')LRE.valid=false;}catch(e){}
  const pend=[],seen=new Set();for(const it of renderer.renderLists.get(scene,0).opaque){const o=it.object;if(seen.has(o)||FLJ.set.has(o))continue;seen.add(o);if(!fljOk(o,it))continue;if(fljDist(o)>=Din)pend.push(o);}
  const list=[];for(const o of FLJ.set.keys())list.push(o);for(const o of pend)list.push(o);
  const lights=[];for(const o of scene.children)if(o.isLight)lights.push(o);try{LMP.all.forEach(l=>{if(l.parent!==scene)lights.push(l);});}catch(e){}
  const v=renderer.getDrawingBufferSize(FLJ.sz);let sc=FLJ.res;try{if(typeof ESN!=='undefined'&&ESN.act)sc*=ESN.s;}catch(e){}
  const C=camera,bi=FLJ.bi,F=FLJ.cams[bi]||(FLJ.cams[bi]=new THREE.PerspectiveCamera(70,1,100,2000));F.layers.set(6);
  const fov=Math.min(150,C.fov*FLJ.wide),kf=Math.tan(fov*Math.PI/360)/Math.tan(C.fov*Math.PI/360);
  const rt=fljRT(bi,Math.max(16,Math.round(v.x*sc*kf)),Math.max(16,Math.round(v.y*sc*kf)));
  C.matrixWorld.decompose(F.position,F.quaternion,FLJ.v);F.fov=fov;F.aspect=C.aspect;F.near=Math.max(1,Din-60);F.far=Math.max(F.near+10,C.far);F.updateProjectionMatrix();F.updateMatrixWorld(true);
  FLJ.back={rt,F,list,pend,lights,idx:0,m:FLJ.k,fov:C.fov,asp:C.aspect};FLJ.ms+=performance.now()-t0;}
// L10 (v435): en la imagen del fondo lejano, las piezas con material «físico» (Standard/Physical) se dibujan con uno Lambert equivalente
// (mismo color, imagen y color por vértice; sin brillos ni relieve, que a más de 280 m no se distinguen): mucho menos trabajo por píxel.
// Solo materiales sin cambios propios en el sombreador. ?l10=0 lo quita.
const L10={px:new WeakMap(),n:0,sw:0};FLJ.sw=[];
function l10On(){return !/[?&]l10=0/.test(location.search);}
function l10Px(m){let p=L10.px.get(m);if(p!==undefined)return p;p=null;
  if((m.type==='MeshStandardMaterial'||m.type==='MeshPhysicalMaterial')&&m.onBeforeCompile===THREE.Material.prototype.onBeforeCompile&&!m.defines&&!m.transparent&&!(m.alphaTest>0)&&!m.wireframe&&!m.envMap){
    p=new THREE.MeshLambertMaterial({color:m.color,map:m.map,vertexColors:m.vertexColors,side:m.side,emissive:m.emissive,emissiveMap:m.emissiveMap,emissiveIntensity:m.emissiveIntensity,aoMap:m.aoMap,aoMapIntensity:m.aoMapIntensity,fog:m.fog});
    if(m.color)p.color=m.color;if(m.emissive)p.emissive=m.emissive;p.userData.l10=1;L10.n++;}   // el mismo color (si cambia, cambia en los dos)
  L10.px.set(m,p);return p;}
function l10Swap(L,sw){for(const o of L){if(!o.isMesh||Array.isArray(o.material))continue;const p=l10Px(o.material);if(p){sw.push(o,o.material);o.material=p;L10.sw++;}}}
function l10Back(sw){for(let i=0;i<sw.length;i+=2)sw[i].material=sw[i+1];sw.length=0;}
function fljSlice(){const B=FLJ.back,t0=performance.now();const n=B.list.length,c=Math.ceil(n/B.m)||0,a=B.idx*c,e=Math.min(n,a+c);
  const tog=[],kids2=[];
  for(let i=a;i<e;i++){const o=B.list[i];const b=LY.get(o)||0;if((b!==32&&b!==0)||!o.parent||!fljVis(o))continue;tog.push(o,o.layers.mask);o.layers.mask=64;kids2.push(o);}
  const lts=[];for(const l of B.lights){if(!(l.layers.mask&64)){l.layers.mask|=64;lts.push(l);}if(fljVis(l))kids2.push(l);}
  const base=RLT.L[0].fn,I=renderer.info,ar=I.autoReset,ac=renderer.autoClear,rt0=renderer.getRenderTarget(),cc=renderer.getClearColor(FLJ.col),ca=renderer.getClearAlpha(),
    au=scene.autoUpdate,ob=scene.onBeforeRender,bg=scene.background,c0=I.render.calls,kids=scene.children;
  FLJ.busy=true;
  try{I.autoReset=false;renderer.autoClear=false;scene.autoUpdate=false;scene.onBeforeRender=function(){};scene.background=null;
    try{if(typeof LRE!=='undefined'){LRE.main=false;LRE.reuse=false;}}catch(x){}
    renderer.setRenderTarget(B.rt);
    if(B.idx===0){let fc=0x9fb6c8;try{if(scene.fog)fc=scene.fog.color.getHex();}catch(x){}renderer.setClearColor(fc,1);renderer.clear(true,true,false);}
    scene.children=kids2;if(l10On())l10Swap(kids2,FLJ.sw);base.call(renderer,scene,B.F);}
  finally{l10Back(FLJ.sw);scene.children=kids;renderer.setRenderTarget(rt0);renderer.setClearColor(cc,ca);I.autoReset=ar;renderer.autoClear=ac;scene.autoUpdate=au;scene.onBeforeRender=ob;scene.background=bg;
    for(let i=0;i<tog.length;i+=2)if(tog[i].layers.mask===64)tog[i].layers.mask=tog[i+1];for(const l of lts)l.layers.mask&=~64;FLJ.busy=false;
    try{if(typeof LRE!=='undefined')LRE.valid=false;}catch(x){}}
  FLJ.calls+=I.render.calls-c0;FLJ.ns++;B.idx++;
  if(B.idx>=B.m){// cambio: la nueva se enseña y lo nuevo ya puede apartarse del dibujo normal
    for(const o of B.pend){if(!o.parent||FLJ.set.has(o)||FLJ.dyn.has(o)||(LY.get(o)||0)!==0)continue;FLJ.set.set(o,fljSig(o));fljHide(o,true);}
    const U=FLJ.mat.uniforms,F=B.F;U.tC.value=B.rt.texture;U.tD.value=B.rt.depthTexture;U.uFP.value.copy(F.projectionMatrix);U.uFRI.value.makeRotationFromQuaternion(F.quaternion).invert();
    U.uFIP.value.copy(F.projectionMatrixInverse);U.uFW.value.copy(F.matrixWorld);FLJ.cp.copy(F.position);FLJ.cq.copy(F.quaternion);FLJ.fov=B.fov;FLJ.asp=B.asp;
    FLJ.valid=FLJ.set.size>0;FLJ.bi=1-FLJ.bi;FLJ.back=null;FLJ.nr++;try{if(typeof LRE!=='undefined')LRE.valid=false;}catch(x){}}
  FLJ.ms+=performance.now()-t0;}
function fljDrop(){fljRelease();FLJ.back=null;}
{const R=renderer.render,_q=new THREE.Quaternion();renderer.render=function(sc,cam){
  if(sc!==scene||cam!==camera||FLJ.busy||renderer.getRenderTarget()!==null)return R.apply(this,arguments);
  if(!fljOn()){if(FLJ.set.size||FLJ.back)fljDrop();return R.apply(this,arguments);}
  let use=false;
  try{fljInit();const C=camera;C.updateMatrixWorld();
    if(FLJ.valid){const moved=FLJ.v.setFromMatrixPosition(C.matrixWorld).distanceTo(FLJ.cp),turned=_q.setFromRotationMatrix(C.matrixWorld).angleTo(FLJ.cq)*180/Math.PI,
        marg=(C.fov*FLJ.wide-C.fov)/2,fz=Math.max(0,(C.fov-FLJ.fov)/2);
      // salto: la imagen enseñada ya no cubre la vista; todo vuelve al dibujo normal y se empieza otra
      if(moved>8||turned+fz>marg*0.92||Math.abs(C.aspect-FLJ.asp)>0.01){fljDrop();FLJ.nj++;const now=performance.now(),H=FLJ.hist;H.push(now);while(H.length&&H[0]<now-2500)H.shift();
        if(H.length>=3){FLJ.pause=now+3000;FLJ.np++;H.length=0;}}
      else{const U=FLJ.mat.uniforms;U.uCIP.value.copy(C.projectionMatrixInverse);U.uCR.value.extractRotation(C.matrixWorld);U.uCVP.value.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse);
        scene.add(FLJ.q);use=true;FLJ.n++;FLJ.sum+=FLJ.set.size;}}}
  catch(e){if(!FLJ.err)FLJ.err=String(e&&e.message||e).slice(0,140);FLJ.off=true;fljDrop();}
  let r;try{r=R.apply(this,arguments);}finally{if(use)scene.remove(FLJ.q);}
  if(!FLJ.off&&fljOn())try{if(!FLJ.back)fljStart();fljSlice();}
    catch(e){if(!FLJ.err)FLJ.err=String(e&&e.message||e).slice(0,140);FLJ.off=true;fljDrop();}
  return r;};}
addEventListener('pagehide',()=>{try{fljDrop();}catch(e){}});
function fljReport(){const N=FLJ.n||1;return 'Fondo lejano a menos ritmo (L3): '+(fljOn()?'sí':'no')+' · de media '+Math.round(FLJ.sum/N)+' piezas lejanas fuera del dibujo normal en '+FLJ.n+' imágenes · imagen guardada rehecha '+FLJ.nr+
  ' veces, por trozos: '+(FLJ.ns?(FLJ.calls/FLJ.ns).toFixed(0):0)+' llamadas y '+(FLJ.ns?(FLJ.ms/FLJ.ns).toFixed(1):0)+' ms por imagen · saltos '+FLJ.nj+' · apartado por giros '+FLJ.np+(FLJ.err?' · error: '+FLJ.err:'');}
function l10Report(){return 'L10 · sombreado barato en el fondo lejano: '+(l10On()?'sí':'no (?l10=0)')+' · '+L10.n+' materiales equivalentes · '+L10.sw+' piezas dibujadas con ellos';}
