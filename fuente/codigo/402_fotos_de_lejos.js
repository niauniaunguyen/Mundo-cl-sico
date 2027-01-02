// ============================================================ IDEAS DE JUEGOS (14/12) · K3 + K4: LO LEJANO EN «FOTOS DESDE 8 LADOS», EN UNA SOLA LLAMADA
// Fortnite dibuja los árboles lejanos como impostores (fotos del modelo hechas desde varios ángulos); el cielo 3D del motor Source y los
// fondos de los juegos de conducción sustituyen lo lejano por algo mucho más barato. Medido sin pantalla: en el Ágora, más allá de 520 m
// solo hay ~42 llamadas pero 185.000 triángulos, casi todos en 24 piezas grandes (templos, k11t); en la Puerta Hálade, 2 llamadas.
// Así que K3 (fondo lejano) y K4 (monumentos lejanos) van juntos:
//  · K4: piezas de 2.500 triángulos o más a más de 300 m;  · K3: el resto de piezas (desde 150 triángulos) a más de 520 m.
// Cada pieza elegida se fotografía (sin pantalla, en una hoja de 2048 px: 8 vistas de 128 px alrededor, un poco desde arriba) con la luz
// del sol y del cielo del momento, y se dibuja como una lámina vuelta hacia la cámara que enseña la vista más cercana. Todas las láminas
// van en una sola malla de copias: una llamada para todo. La pieza de verdad pasa a la capa que la cámara no ve (lySet, bit 16).
// La escena de las fotos tiene la misma niebla (sin efecto) y el mismo número de luces de cada tipo que la de verdad (las que sobran,
// apagadas): así se reutilizan los sombreadores ya compilados. Se vuelve a fotografiar todo cuando el sol se mueve más de 10°.
// Una pieza vuelve a ser de verdad si se acerca (30 m de margen), se mueve o se esconde. Solo en los niveles bajo y medio, sin sombras.
// ?im=0 apaga K4, ?fo=0 apaga K3 (o ?nuevo=0 los dos); FDL.off en marcha. Prefijo fdl.
const FDL={off:false,off4:/[?&](im|nuevo)=0/.test(location.search),off3:/[?&](fo|nuevo)=0/.test(location.search),A:2048,T:128,cap:32,
  ent:new Map(),free:[],q:[],im:null,mat:null,rt:null,bs:null,dl:null,hl:null,pls:[],t:0,tv:0,sd:new THREE.Vector3(),
  bk:0,in4:0,in3:0,outN:0,tri:0,err:null,v:new THREE.Vector3(),v2:new THREE.Vector3(),b:new THREE.Box3(),m:new THREE.Matrix4(),cam:new THREE.OrthographicCamera(-1,1,1,-1,0.1,10)};
for(let i=FDL.cap-1;i>=0;i--)FDL.free.push(i);
function fdlOn(){if(FDL.off||(FDL.off3&&FDL.off4))return false;try{if(renderer.shadowMap.enabled)return false;if(k9Tier()==='alto')return false;}catch(e){return false;}return typeof ui!=='undefined'&&ui!=='start';}
function fdlTri(g){return (g.index?g.index.count:g.attributes.position.count)/3;}
function fdlInit(){if(FDL.im)return;const A=FDL.A,T=FDL.T,cols=A/T;
  FDL.rt=new THREE.WebGLRenderTarget(A,A,{minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:true,stencilBuffer:false});FDL.rt.texture.generateMipmaps=true;
  const G=new THREE.PlaneGeometry(1,1);const aT=new THREE.InstancedBufferAttribute(new Float32Array(FDL.cap*2),2);aT.setUsage(THREE.DynamicDrawUsage);G.setAttribute('aT',aT);
  FDL.mat=new THREE.MeshBasicMaterial({map:FDL.rt.texture,alphaTest:0.5,toneMapped:false,fog:true,side:THREE.DoubleSide});
  const s=(T-4)/A,pad=2/A;FDL.mat.onBeforeCompile=sh=>{sh.vertexShader='attribute vec2 aT;\n'+sh.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvUv=aT+vec2('+pad.toFixed(6)+')+uv*'+s.toFixed(6)+';');};
  FDL.mat.customProgramCacheKey=()=>'fdl1';
  FDL.im=new THREE.InstancedMesh(G,FDL.mat,FDL.cap);FDL.im.count=0;FDL.im.frustumCulled=false;FDL.im.userData.noMerge=1;FDL.im.userData.noInst=1;FDL.im.userData.noSeal=1;FDL.im.userData.noCull=1;FDL.im.name='fdl_laminas';
  FDL.im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(FDL.im);
  FDL.bs=new THREE.Scene();FDL.bs.fog=new THREE.Fog(0xffffff,1e7,2e7);FDL.dl=new THREE.DirectionalLight();FDL.hl=new THREE.HemisphereLight();FDL.bs.add(FDL.dl,FDL.dl.target,FDL.hl);}
// la escena de las fotos con las mismas luces que la de verdad (las de más, apagadas)
function fdlVis(o){for(let p=o;p;p=p.parent){if(!p.visible)return false;if(p===scene)return true;}return false;}
function fdlLights(){let nP=0,nH=0,nD=0,nA=0;const seen=new Set();
  for(const o of scene.children){if(!o.isLight||!o.visible)continue;seen.add(o);if(o.isPointLight)nP++;else if(o.isHemisphereLight)nH++;else if(o.isDirectionalLight)nD++;else if(o.isAmbientLight)nA++;}
  try{LMP.all.forEach(l=>{if(!seen.has(l)&&fdlVis(l))nP++;});}catch(e){}
  const want={P:nP,H:nH,D:nD,A:nA};const have={P:0,H:0,D:0,A:0};for(const l of FDL.pls)have[l.__k]++;if(FDL.dl)have.D++;if(FDL.hl)have.H++;
  const mk={P:()=>new THREE.PointLight(0,0,1),H:()=>new THREE.HemisphereLight(0,0,0),D:()=>new THREE.DirectionalLight(0,0),A:()=>new THREE.AmbientLight(0,0)};
  for(const k in want){while(have[k]<want[k]){const l=mk[k]();l.__k=k;l.position.set(0,-1e6,0);FDL.bs.add(l);FDL.pls.push(l);have[k]++;}
    while(have[k]>want[k]){const i=FDL.pls.findIndex(l=>l.__k===k);if(i<0)break;FDL.bs.remove(FDL.pls[i]);FDL.pls.splice(i,1);have[k]--;}}
  try{FDL.dl.color.copy(sun.color);FDL.dl.intensity=sun.intensity;FDL.dl.position.copy(sun.position).sub(sun.target.position).normalize();FDL.dl.target.position.set(0,0,0);}catch(e){}
  try{let H=null;for(const o of scene.children)if(o.isHemisphereLight){H=o;break;}if(H){FDL.hl.color.copy(H.color);FDL.hl.groundColor.copy(H.groundColor);FDL.hl.intensity=H.intensity;}}catch(e){}
  try{for(const o of scene.children)if(o.isAmbientLight&&o.visible){const l=FDL.pls.find(x=>x.__k==='A');if(l){l.color.copy(o.color);l.intensity=o.intensity;}break;}}catch(e){}}
// foto de una pieza: 8 vistas alrededor
function fdlBake(E){const o=E.o,g=o.geometry,T=FDL.T,cols=FDL.A/T;if(!g.boundingBox)g.computeBoundingBox();
  const b=FDL.b.copy(g.boundingBox).applyMatrix4(o.matrixWorld),c=b.getCenter(FDL.v),hx=(b.max.x-b.min.x)/2,hy=(b.max.y-b.min.y)/2,hz=(b.max.z-b.min.z)/2,Rh=Math.hypot(hx,hz),el=0.14;
  E.cx=c.x;E.cy=c.y;E.cz=c.z;E.w=Rh*2;E.h=(hy+Rh*el)*2;
  const P=new THREE.Mesh(g,o.material);P.matrixAutoUpdate=false;P.matrix.copy(o.matrixWorld);P.matrix.elements[12]-=c.x;P.matrix.elements[13]-=c.y;P.matrix.elements[14]-=c.z;P.matrixWorld.copy(P.matrix);P.frustumCulled=false;
  FDL.bs.add(P);const cam=FDL.cam,R=Math.hypot(Rh,hy)+1;cam.left=-Rh;cam.right=Rh;cam.top=E.h/2;cam.bottom=-E.h/2;cam.near=0.1;cam.far=R*4;cam.updateProjectionMatrix();
  const prev=renderer.getRenderTarget(),cc=renderer.getClearColor(new THREE.Color()),ca=renderer.getClearAlpha(),rt=FDL.rt;
  try{renderer.setClearColor(0x000000,0);rt.texture.encoding=renderer.outputEncoding;rt.scissorTest=true;
    for(let k=0;k<8;k++){const a=k*Math.PI/4,t=E.slot*8+k,x=(t%cols)*T,y=Math.floor(t/cols)*T;
      cam.position.set(Math.sin(a)*R*2,Math.sin(el)*R*2,Math.cos(a)*R*2);cam.lookAt(0,0,0);cam.updateMatrixWorld();
      rt.viewport.set(x,y,T,T);rt.scissor.set(x,y,T,T);renderer.setRenderTarget(rt);renderer.clear(true,true,false);renderer.render(FDL.bs,cam);}}
  finally{rt.scissorTest=false;rt.viewport.set(0,0,FDL.A,FDL.A);rt.scissor.set(0,0,FDL.A,FDL.A);renderer.setRenderTarget(prev);renderer.setClearColor(cc,ca);FDL.bs.remove(P);}
  E.baked=true;E.sx=o.matrixWorld.elements[12];E.sz=o.matrixWorld.elements[14];FDL.bk++;}
function fdlHidden(o){for(let p=o;p;p=p.parent){if(!p.visible)return true;if(p===scene)return false;}return true;}
function fdlDrop(o,E){if(E.baked)lySet(o,16,false);FDL.free.push(E.slot);FDL.ent.delete(o);FDL.outN++;}
function fdlDropAll(){for(const[o,E]of[...FDL.ent])fdlDrop(o,E);FDL.q.length=0;if(FDL.im)FDL.im.count=0;}
// elegir piezas: de la lista de lo que se acaba de dibujar
function fdlScan(){const L=renderer.renderLists.get(scene,0),cp=camera.position,C=[];
  for(const it of L.opaque){const o=it.object;if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||it.group||Array.isArray(o.material)||FDL.ent.has(o))continue;
    const m=o.material;if(!m||m.transparent||m.isShaderMaterial||m.isRawShaderMaterial||m.isMeshDepthMaterial)continue;const g=o.geometry;if(!g||!g.attributes.position)continue;
    const tri=fdlTri(g);if(tri<150)continue;if(!g.boundingSphere)g.computeBoundingSphere();const r=g.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis();if(r<2||r>70)continue;
    FDL.v.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld);const d=FDL.v.distanceTo(cp)-r;const k4=!FDL.off4&&tri>=2500&&d>300,k3=!FDL.off3&&d>520;if(!k4&&!k3)continue;
    // quieta: la misma posición en dos repasos seguidos
    const e=o.matrixWorld.elements;if(o.__fdlX!==e[12]||o.__fdlZ!==e[14]){o.__fdlX=e[12];o.__fdlZ=e[14];continue;}
    C.push([tri*(k4?4:1),o,k4]);}
  C.sort((a,b)=>b[0]-a[0]);for(const[,o,k4]of C){if(!FDL.free.length)break;const E={o,slot:FDL.free.pop(),k4,baked:false};FDL.ent.set(o,E);FDL.q.push(E);if(k4)FDL.in4++;else FDL.in3++;}}
function fdlCheck(){const cp=camera.position;for(const[o,E]of[...FDL.ent]){if(!E.baked)continue;const e=o.matrixWorld.elements;
    const d=Math.hypot(E.cx-cp.x,E.cz-cp.z)-E.w/2,lim=E.k4?300:520;
    if(!o.parent||fdlHidden(o)||Math.abs(e[12]-E.sx)>0.01||Math.abs(e[14]-E.sz)>0.01||d<lim-30||(E.k4?FDL.off4:FDL.off3))fdlDrop(o,E);}}
function fdlDraw(){const im=FDL.im,cp=camera.position,cols=FDL.A/FDL.T,aT=im.geometry.attributes.aT,M=FDL.m;let n=0;
  for(const E of FDL.ent.values()){if(!E.baked)continue;const dx=cp.x-E.cx,dz=cp.z-E.cz,yaw=Math.atan2(dx,dz);let k=Math.round(yaw/(Math.PI/4))%8;if(k<0)k+=8;
    const t=E.slot*8+k;aT.array[n*2]=(t%cols)/cols;aT.array[n*2+1]=Math.floor(t/cols)/cols;
    M.makeRotationY(yaw);M.scale(FDL.v2.set(E.w,E.h,1));M.setPosition(E.cx,E.cy,E.cz);im.setMatrixAt(n,M);n++;}
  im.count=n;im.instanceMatrix.needsUpdate=true;im.__qs=0;im.__lpS=undefined;   // que 390 no la tome por un grupo quieto (su esfera cambia)
 aT.needsUpdate=true;let tri=0;for(const E of FDL.ent.values())if(E.baked)tri+=fdlTri(E.o.geometry);FDL.tri=tri;}
gfHook('402_fotos_de_lejos',function(dt){try{
  if(!fdlOn()){if(FDL.ent.size)fdlDropAll();return;}fdlInit();
  // el sol se ha movido: fotos nuevas
  FDL.tv+=dt;if(FDL.tv>2){FDL.tv=0;try{const s=FDL.v.copy(sun.position).sub(sun.target.position).normalize();if(FDL.sd.lengthSq()===0||s.angleTo(FDL.sd)>0.17){FDL.sd.copy(s);for(const E of FDL.ent.values())if(E.baked&&FDL.q.indexOf(E)<0)FDL.q.push(E);}}catch(e){}}
  // una pieza por imagen
  if(FDL.q.length){const E=FDL.q.shift();if(FDL.ent.get(E.o)===E&&E.o.parent){fdlLights();if(!svePieza(FDL.bs,FDL.cam,E.o))FDL.q.push(E);else{const was=E.baked;fdlBake(E);if(!was)lySet(E.o,16,true);}}}
  FDL.t+=dt;if(FDL.t>0.5){FDL.t=0;fdlCheck();fdlScan();}
  fdlDraw();
}catch(e){if(!FDL.err)FDL.err=String(e&&e.message||e).slice(0,120);FDL.off=true;try{fdlDropAll();}catch(x){}}});
function fdlReport(){let n4=0,n3=0;for(const E of FDL.ent.values())if(E.baked){if(E.k4)n4++;else n3++;}
  return 'Fotos de lo lejano (K3 fondo '+(FDL.off3?'no':'sí')+', K4 monumentos '+(FDL.off4?'no':'sí')+'): ahora '+n4+' monumentos y '+n3+' piezas de fondo en 1 llamada · '+Math.round(FDL.tri/1000)+' mil triángulos menos · fotos hechas '+FDL.bk+' · devueltas a de verdad '+FDL.outN+(FDL.err?' · error: '+FDL.err:'');}
