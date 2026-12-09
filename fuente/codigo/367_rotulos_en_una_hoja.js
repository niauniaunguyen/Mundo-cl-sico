// ============================================================ PLAN DE 20 FPS · 3 (9/12): LOS «RÓTULOS» (SPRITES) DIBUJADOS POR LOTES
// Informe 20: 33 llamadas de «rótulos» en el Ágora. Sin pantalla: ~80 sprites a menos de 200 m, cada uno con su material, pero casi todos
// con la misma textura (motas de polvo y humo de 64×64). three.js dibuja cada sprite por separado. Aquí, al dibujar con la cámara
// principal, los sprites visibles que comparten textura y modo de mezcla (3 o más) se dibujan juntos: una malla de cuadrados que miran
// a la cámara, con la posición, el tamaño, el giro, el color y la opacidad de cada uno, ordenados de lejos a cerca; los originales se
// apartan solo mientras se dibuja. Cada sprite se apunta la primera vez que se dibuja (onBeforeRender del prototipo). Los de tamaño fijo
// en pantalla (sizeAttenuation=false), con mapa de alfa o con su propio onBeforeRender, como estaban. Niebla y color, como los sprites.
// Niveles bajo y medio; ?rh=0 (o ?nuevo=0) lo apaga; RUH.off=1 en marcha. Prefijo ruh, objeto RUH.
const RUH={S:new Set(),G:new Map(),n:0,b:0,calls:0,err:null};
function ruhOn(){if(RUH.off||/[?&](rh|nuevo)=0/.test(location.search))return false;let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto';}
{const p=THREE.Sprite.prototype,f=p.onBeforeRender;p.onBeforeRender=function(){if(!this.__ruh){this.__ruh=1;RUH.S.add(this);}return f.apply(this,arguments);};}
const RUH_VS='attribute vec3 iPos;attribute vec2 iSc;attribute vec4 iCol;attribute vec3 iRC;varying vec2 vUv;varying vec4 vCol;\n#include <fog_pars_vertex>\n'+
  'uniform mat3 uvTransform;void main(){vUv=(uvTransform*vec3(uv,1.0)).xy;vCol=iCol;vec4 mvPosition=modelViewMatrix*vec4(iPos,1.0);vec2 a=(position.xy-(iRC.yz-vec2(0.5)))*iSc;float c=cos(iRC.x),s=sin(iRC.x);'+
  'mvPosition.xy+=vec2(c*a.x-s*a.y,s*a.x+c*a.y);gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}';
const RUH_FS='uniform sampler2D map;uniform float alphaTest;varying vec2 vUv;varying vec4 vCol;\n#include <fog_pars_fragment>\n'+
  'void main(){vec4 t=mapTexelToLinear(texture2D(map,vUv));vec4 c=vec4(vCol.rgb,vCol.a)*t;if(c.a<alphaTest)discard;gl_FragColor=c;\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n#include <fog_fragment>\n}';
function ruhKey(m){if(!m||!m.isSpriteMaterial||!m.map||m.alphaMap||!m.sizeAttenuation)return null;return m.map.uuid+'|'+m.blending+'|'+(m.transparent?1:0)+(m.depthWrite?1:0)+(m.depthTest?1:0)+(m.fog?1:0)+(m.toneMapped?1:0)+'|'+m.alphaTest;}
function ruhMesh(k,m){let B=RUH.G.get(k);if(B)return B;const N=64;
  const G=new THREE.InstancedBufferGeometry();const q=new THREE.PlaneGeometry(1,1);G.setIndex(q.index);G.setAttribute('position',q.attributes.position);G.setAttribute('uv',q.attributes.uv);
  const at=(nm,w)=>{const A=new THREE.InstancedBufferAttribute(new Float32Array(N*w),w);A.setUsage(THREE.DynamicDrawUsage);G.setAttribute(nm,A);return A;};
  const mat=new THREE.ShaderMaterial({uniforms:THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{map:{value:null},alphaTest:{value:0},uvTransform:{value:new THREE.Matrix3()}}]),vertexShader:RUH_VS,fragmentShader:RUH_FS,
    transparent:m.transparent,depthWrite:m.depthWrite,depthTest:m.depthTest,blending:m.blending,fog:m.fog,toneMapped:m.toneMapped});mat.uniforms.map.value=m.map;mat.map=m.map;mat.uniforms.alphaTest.value=m.alphaTest;
  const M=new THREE.Mesh(G,mat);M.frustumCulled=false;M.matrixAutoUpdate=false;M.userData.ruh=1;M.userData.noMerge=1;M.userData.noCull=1;
  B={M,N,iPos:at('iPos',3),iSc:at('iSc',2),iCol:at('iCol',4),iRC:at('iRC',3),L:[]};RUH.G.set(k,B);return B;}
function ruhGrow(B,n){if(n<=B.N)return;let N=B.N;while(N<n)N*=2;const G=B.M.geometry;for(const[nm,w]of[['iPos',3],['iSc',2],['iCol',4],['iRC',3]]){const A=new THREE.InstancedBufferAttribute(new Float32Array(N*w),w);A.setUsage(THREE.DynamicDrawUsage);G.setAttribute(nm,A);B[nm]=A;}B.N=N;}
const _ruhV=new THREE.Vector3(),_ruhS=new THREE.Vector3(),_ruhQ=new THREE.Quaternion();
function ruhVis(o,cam){if(!o.visible||!o.parent||!cam.layers.test(o.layers))return false;for(let p=o.parent;p;p=p.parent){if(!p.visible)return false;if(p.isScene)return true;}return false;}
{const R=renderer.render;renderer.render=function(sc,cam){if(sc!==scene||cam!==camera||!ruhOn()||!RUH.S.size)return R.apply(this,arguments);
  const hid=[];let used=null;
  try{for(const B of RUH.G.values())B.L.length=0;const by=new Map();
    for(const o of RUH.S){if(!o.parent){RUH.S.delete(o);o.__ruh=0;continue;}if(o.onBeforeRender!==THREE.Sprite.prototype.onBeforeRender||!ruhVis(o,cam))continue;const k=ruhKey(o.material);if(!k)continue;let L=by.get(k);if(!L)by.set(k,L=[]);L.push(o);}
    const cx=cam.position.x,cy=cam.position.y,cz=cam.position.z;used=[];RUH.n=0;RUH.b=0;
    for(const[k,L]of by){if(L.length<3)continue;const B=ruhMesh(k,L[0].material);ruhGrow(B,L.length);
      for(const o of L){o.updateMatrixWorld(false);const e=o.matrixWorld.elements;o.__ruhD=(e[12]-cx)**2+(e[13]-cy)**2+(e[14]-cz)**2;}
      L.sort((a,b)=>b.__ruhD-a.__ruhD);let mx=0,my=0,mz=0;for(const o of L){const e=o.matrixWorld.elements;mx+=e[12];my+=e[13];mz+=e[14];}mx/=L.length;my/=L.length;mz/=L.length;
      {const t=L[0].material.map;if(t.matrixAutoUpdate)t.updateMatrix();B.M.material.uniforms.uvTransform.value.copy(t.matrix);}const P=B.iPos.array,S=B.iSc.array,C=B.iCol.array,Q=B.iRC.array;
      L.forEach((o,i)=>{o.matrixWorld.decompose(_ruhV,_ruhQ,_ruhS);const m=o.material;P[i*3]=_ruhV.x-mx;P[i*3+1]=_ruhV.y-my;P[i*3+2]=_ruhV.z-mz;S[i*2]=_ruhS.x;S[i*2+1]=_ruhS.y;
        C[i*4]=m.color.r;C[i*4+1]=m.color.g;C[i*4+2]=m.color.b;C[i*4+3]=m.opacity;Q[i*3]=m.rotation;Q[i*3+1]=o.center.x;Q[i*3+2]=o.center.y;o.visible=false;hid.push(o);});
      B.iPos.needsUpdate=B.iSc.needsUpdate=B.iCol.needsUpdate=B.iRC.needsUpdate=true;B.M.geometry.instanceCount=L.length;
      B.M.matrix.makeTranslation(mx,my,mz);B.M.matrixWorld.copy(B.M.matrix);B.M.position.set(mx,my,mz);B.M.renderOrder=L[0].renderOrder;scene.add(B.M);used.push(B.M);RUH.n+=L.length;RUH.b++;}
  }catch(e){if(!RUH.err)RUH.err=String(e&&e.message||e).slice(0,140);for(const o of hid)o.visible=true;hid.length=0;if(used)for(const M of used)scene.remove(M);used=null;}
  try{return R.apply(this,arguments);}finally{for(const o of hid)o.visible=true;if(used)for(const M of used)scene.remove(M);}};}
function ruhReport(){return 'Rótulos por lotes: '+(ruhOn()?'sí':'no')+' · '+RUH.n+' sprites en '+RUH.b+' llamadas (apuntados '+RUH.S.size+')'+(RUH.err?' · ERROR '+RUH.err:'');}
