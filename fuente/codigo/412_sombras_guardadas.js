// ═══ M9 · Sombras guardadas (v436) ═══
// Como la caché de sombras de Unreal (Virtual Shadow Maps) o Far Cry: lo que no se mueve se pinta en el mapa de sombras una vez y se
// guarda; en cada actualización solo se pintan encima las cosas que se mueven (gente, animales, carros, barcos). Solo cuando hay sombras
// (nivel alto, o medio con sombras) y WebGL2.
//  · El centro de la sombra (que sigue al jugador, 043) se ajusta a una rejilla de SGD.G m: mientras no salte de casilla y el sol no gire
//    más de ~0,1°, el mapa guardado sirve. Se rehace también cada SGD.T s por si aparece algo nuevo y quieto.
//  · Qué se mueve: lo que 387 ve cambiar (sus cuentas de imágenes quietas, __qs) bajando por los grupos hasta la pieza que se movió.
//  · Cada actualización: lo que se mueve se pinta en un mapa aparte y se junta con el guardado quedándose, en cada texel, con lo más
//    cercano al sol: la sombra es la misma que si se pintara todo junto.
// Si algo no cuadra (otra luz con sombra, falta WebGL2), se pinta como siempre. ?sg=0 lo quita. Prefijo sgd (MSG ya es el mensajero de 200).
const SGD={par:[],off:/[?&](sg|nuevo)=0/.test(location.search),G:8,T:1.0,Q:45,cache:null,dyn:null,key:'',sd:new THREE.Vector3(),t:0,busy:false,
  nS:0,nD:0,nF:0,dynN:0,box:new THREE.Object3D(),q:null,qs:null,qc:null,err:''};
function sgdOn(){if(SGD.off)return false;try{return renderer.capabilities.isWebGL2&&renderer.shadowMap.enabled&&renderer.shadowMap.type!==THREE.VSMShadowMap;}catch(e){return false;}}
function sgdRT(w,h){const R=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,format:THREE.RGBAFormat});R.texture.generateMipmaps=false;return R;}
// lo que se mueve: se baja por las ramas que 387 ve cambiar
// (v579) 387 deja la cuenta a medias en muchas piezas sueltas (se quedan en 1 o 2): contaban como móviles y se repintaban todas en cada
// imagen (cerca de mil, al salir de un interior). Antes de dar algo por móvil se compara su sitio, su forma y sus copias con la última vez.
function sgdSe(o){let s=0,n=0;const w=q=>{if(n++>40)return;const e=q.matrixWorld.elements;s+=e[12]*1.31+e[13]*2.17+e[14]*3.7+e[0]*11+e[2]*17+e[5]*23+e[10]*29+(q.visible?n:0);
    if(q.instanceMatrix)s+=q.instanceMatrix.version*7+q.count*13;const g=q.geometry;if(g&&g.attributes&&g.attributes.position)s+=(g.attributes.position.version||0)*5;for(const c of q.children)w(c);};w(o);return n>40?NaN:s;}
function sgdMueve(o){if(o.isSkinnedMesh||o.morphTargetInfluences)return true;const s=sgdSe(o),t=performance.now(),k=o.__sg;if(!k){o.__sg=[s,t];return true;}if(!(Math.abs(s-k[0])<1e-4)){k[0]=s;k[1]=t;return true;}return t-k[1]<1500;}
function sgdDyn(out){const Q=SGD.Q;const walk=(o,d)=>{if(!o.visible)return;if(o.userData.legs!==undefined||o.userData.bp!==undefined||o.userData.bpf!==undefined){out.push(o);return;}const q=o.__qs;
    if(q!==undefined&&q>=Q)return;                         // quieto
    if(d<6&&o.children.length&&o.children.some(c=>c.__qs!==undefined)){for(const c of o.children)walk(c,d+1);return;}
    if(q===undefined&&d>0)return;                           // 387 no lo sigue: cuenta como quieto (su padre lo cubre)
    if(sgdMueve(o))out.push(o);else if(o.__sgp===SGD.nS)SGD.par.push(o);};   // (v588) se ha parado, pero el mapa guardado se pintó sin él: sigue con lo que se mueve hasta que se repinte, o su sombra faltaría hasta un segundo
  for(const c of scene.children){if(!c.visible||c.isLight)continue;const S=(typeof K11F!=='undefined')?K11F.roots.get(c):null;if(S&&S.fz&&!c.matrixWorldNeedsUpdate)continue;walk(c,0);}
  return out;}
function sgdMerge(){if(SGD.q)return;const m=new THREE.ShaderMaterial({uniforms:{tA:{value:null},tB:{value:null}},depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.0,1.0);}',
    fragmentShader:'#include <packing>\nuniform sampler2D tA;uniform sampler2D tB;varying vec2 vU;void main(){vec4 a=texture2D(tA,vU),b=texture2D(tB,vU);float da=unpackRGBAToDepth(a),db=unpackRGBAToDepth(b);'+
      'gl_FragColor=db<da?b:a;}'});
  SGD.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);SGD.q.frustumCulled=false;SGD.qs=new THREE.Scene();SGD.qs.add(SGD.q);SGD.qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);}
{const SM=renderer.shadowMap,f=SM.render.bind(SM);
  SM.render=function(lights,sc,cam){
    if(SGD.busy||sc!==scene||!sgdOn())return f(lights,sc,cam);
    let L=null,n=0;for(const l of lights)if(l.castShadow){n++;L=l;}
    if(n!==1||L!==sun||!sun.shadow.map||sun.shadow.camera.isOrthographicCamera!==true){SGD.nF++;return f(lights,sc,cam);}   // la primera vez (sin mapa) y casos raros: como siempre
    SGD.busy=true;const sh=sun.shadow,map=sh.map,w=map.width,h=map.height,au=SM.autoUpdate;
    try{
      // el centro, a una rejilla: la sombra guardada sirve mientras no se salte de casilla
      const G=SGD.G,tp=sun.target.position,dx=Math.round(tp.x/G)*G-tp.x,dz=Math.round(tp.z/G)*G-tp.z;tp.x+=dx;tp.z+=dz;sun.position.x+=dx;sun.position.z+=dz;sun.target.updateMatrixWorld();sun.updateMatrixWorld();
      const sd=SGD.sd,dir=sun.position.clone().sub(tp).normalize(),now=performance.now()/1000,key=tp.x+'|'+tp.z+'|'+w;
      if(!SGD.cache||SGD.cache.width!==w||SGD.cache.height!==h){if(SGD.cache){SGD.cache.dispose();SGD.dyn.dispose();}SGD.cache=sgdRT(w,h);SGD.dyn=sgdRT(w,h);SGD.key='';}
      const stale=key!==SGD.key||dir.angleTo(sd)>0.0018||now-SGD.t>SGD.T;
      SGD.par=[];const dyn=sgdDyn([]);if(!stale)for(const o of SGD.par)dyn.push(o);SGD.dynN=dyn.length;
      if(stale){   // lo quieto, en el mapa guardado (lo que se mueve, escondido un momento)
        for(const o of dyn)o.visible=false;sh.map=SGD.cache;SM.autoUpdate=true;try{f(lights,sc,cam);}finally{sh.map=map;for(const o of dyn)o.visible=true;}
        SGD.key=key;sd.copy(dir);SGD.t=now;SGD.nS++;for(const o of dyn)o.__sgp=SGD.nS;}
      // lo que se mueve, en su mapa
      const bx=SGD.box;bx.children=dyn;sh.map=SGD.dyn;SM.autoUpdate=true;try{f(lights,bx,cam);}finally{sh.map=map;bx.children=[];}
      // juntar: en cada texel, lo más cercano al sol
      sgdMerge();SGD.q.material.uniforms.tA.value=SGD.cache.texture;SGD.q.material.uniforms.tB.value=SGD.dyn.texture;
      const base=(typeof RLT!=='undefined'&&RLT.L&&RLT.L[0])?RLT.L[0].fn:null,rt0=renderer.getRenderTarget(),ac=renderer.autoClear,se=SM.enabled;
      renderer.setRenderTarget(map);renderer.autoClear=false;SM.enabled=false;renderer.clear(true,true,false);
      try{(base||renderer.render).call(renderer,SGD.qs,SGD.qc);}finally{SM.enabled=se;renderer.autoClear=ac;renderer.setRenderTarget(rt0);}
      SGD.nD++;}
    catch(e){if(!SGD.err)SGD.err=String(e&&e.message||e).slice(0,140);SGD.off=true;SGD.busy=false;SM.autoUpdate=au;return f(lights,sc,cam);}
    SM.autoUpdate=au;SM.needsUpdate=false;SGD.busy=false;};}
function sgdReport(){return 'M9 · sombras guardadas: '+(SGD.off?'no':!sgdOn()?'sin sombras en este nivel':'sí')+' · lo quieto pintado '+SGD.nS+' veces · solo lo que se mueve '+SGD.nD+' veces (de media '+SGD.dynN+' piezas) · como siempre '+SGD.nF+(SGD.err?' · error: '+SGD.err:'');}
