// ============================================================ MENOS LLAMADAS DE DIBUJO (quinta prueba del mini-PC, 6/12)
// En el mini-PC (Intel N100, Edge) cada llamada de dibujo cuesta en el procesador y en la gráfica, y las dos no se solapan: el
// Ágora iba a 7,7 imágenes/s con ~1.150 llamadas. Medido aquí en el Ágora: 129 mallas con varios materiales hacían 518
// llamadas (una por grupo de caras): bloques de mármol con 6 caras y 2 materiales, edificios con muro y tejado, etc. Y las
// palomas posadas, ~100 llamadas (cuerpo, cabeza y cola por paloma).
//  1. Una malla con varios materiales se rehace (copia de su geometría, guardada por geometría + materiales) con las caras del
//     mismo material juntas: un grupo por material. Además, los materiales de color liso (sin textura, opacos, sin cambios en
//     el sombreador, que no cambian con la estación ni brillan) se juntan en uno solo, blanco, con el color de cada cara en los
//     vértices: un bloque de mármol con 6 caras de dos blancos pasa de 6 llamadas a 1. Se ve igual.
//  2. Modo ligero: las palomas y los gorriones posados a más de 22 m no se dibujan (los que vuelan, hasta 60 m).
// Se revisa lo nuevo cada 2 s con un tope de 3 ms. Prefijo p11, objeto PJ11; p11Report().
const PJ11={seen:new WeakSet(),done:new WeakSet(),cache:new Map(),mats:new Map(),n:0,before:0,after:0,skip:0,t:0,q:[],birds:0,err:0};
function p11Mut(){const S=new Set();const add=m=>{if(m&&m.isMaterial)S.add(m);};
  try{for(const k in ROLE_MAT)add(ROLE_MAT[k]);for(const k in WHITE_ROLE)add(WHITE_ROLE[k]);}catch(e){}try{TERR_MATS.forEach(add);}catch(e){}try{for(const k in CROP.mats)add(CROP.mats[k]);}catch(e){}
  try{if(GR&&GR.mesh){const M=GR.mesh.material;(Array.isArray(M)?M:[M]).forEach(add);}}catch(e){}return S;}
const P11_MAPS=['map','alphaMap','emissiveMap','normalMap','bumpMap','specularMap','lightMap','aoMap','envMap','displacementMap','roughnessMap','metalnessMap','gradientMap'];
function p11Plain(m,MUT){if(!m||!(m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial))return false;
  for(const k of P11_MAPS)if(m[k])return false;if(m.transparent||m.opacity<1||m.vertexColors||m.alphaTest>0||m.wireframe)return false;
  if(Object.prototype.hasOwnProperty.call(m,'onBeforeCompile')||Object.prototype.hasOwnProperty.call(m,'customProgramCacheKey'))return false;
  if(m.emissive&&(m.emissive.r+m.emissive.g+m.emissive.b)>0.001)return false;if(MUT.has(m)||m.userData.noMerge||m.userData.p11no)return false;return true;}
function p11Key(m){let k=m.type+'|'+m.side+'|'+m.flatShading+'|'+m.fog+'|'+m.depthTest+'|'+m.depthWrite+'|'+m.colorWrite+'|'+m.polygonOffset+'|'+m.polygonOffsetFactor+'|'+m.polygonOffsetUnits+'|'+m.toneMapped+'|'+m.visible;
  if(m.isMeshPhongMaterial)k+='|'+m.shininess+'|'+m.specular.getHex();if(m.isMeshStandardMaterial)k+='|'+m.roughness+'|'+m.metalness;return k;}
function p11Fix(o,MUT){const G=o.geometry,M=o.material;if(!G||!G.groups||G.groups.length<2||G.morphAttributes&&Object.keys(G.morphAttributes).length)return;
  const hasCol=!!G.attributes.color;const ck=G.uuid+'|'+M.map(m=>m?m.uuid:'-').join(',');let R=PJ11.cache.get(ck);
  if(R===undefined){R=null;
    // cubos: misma clave = mismas caras juntas
    const B=new Map(),order=[];for(const gr of G.groups){const m=M[gr.materialIndex];if(!m)continue;const pl=!hasCol&&p11Plain(m,MUT);const key=pl?'P|'+p11Key(m):'U|'+m.uuid;let b=B.get(key);if(!b){b={key,pl,m,gs:[],n:0};B.set(key,b);order.push(b);}b.gs.push(gr);b.n+=gr.count;}
    const ng=G.groups.length;if(order.length<ng){
      const src=G.index?G.toNonIndexed():G,N=order.reduce((s,b)=>s+b.n,0);const ng2=new THREE.BufferGeometry();const at={};
      for(const name in src.attributes){const a=src.attributes[name];if(a.isInterleavedBufferAttribute){R=null;break;}at[name]=new a.array.constructor(N*a.itemSize);}
      if(Object.keys(at).length===Object.keys(src.attributes).length){const col=order.some(b=>b.pl)?new Float32Array(N*3):null;let off=0;const mats=[];
        order.forEach((b,bi)=>{const st=off;for(const gr of b.gs){for(const name in at){const a=src.attributes[name],s=a.itemSize;at[name].set(a.array.subarray(gr.start*s,(gr.start+gr.count)*s),off*s);}
            if(col){const c=b.pl?b.m.color:null;for(let i=0;i<gr.count;i++){const j=(off+i)*3;col[j]=c?c.r:1;col[j+1]=c?c.g:1;col[j+2]=c?c.b:1;}}off+=gr.count;}
          ng2.addGroup(st,off-st,bi);mats.push(b.pl?p11Mat(b.m):b.m);});
        for(const name in at){const a=src.attributes[name];ng2.setAttribute(name,new THREE.BufferAttribute(at[name],a.itemSize,a.normalized));}if(col)ng2.setAttribute('color',new THREE.BufferAttribute(col,3));
        ng2.computeBoundingSphere();ng2.computeBoundingBox();ng2.userData=Object.assign({},G.userData,{p11:1});R={g:ng2,m:mats.length===1?mats[0]:mats,before:ng,after:mats.length};}
      if(src!==G)src.dispose();}
    PJ11.cache.set(ck,R);}
  if(!R){PJ11.skip++;return;}o.geometry=R.g;o.material=R.m;if(R.after===1)R.g.clearGroups();PJ11.n++;PJ11.before+=R.before;PJ11.after+=R.after;}
function p11Mat(m){const k=p11Key(m);let n=PJ11.mats.get(k);if(!n){n=m.clone();n.color=new THREE.Color(1,1,1);n.vertexColors=true;n.name='p11';n.needsUpdate=true;PJ11.mats.set(k,n);}return n;}
// recorrido por partes: los grupos nuevos del escenario entran en la cola y se procesan con un tope de tiempo
function p11Pass(){const t0=performance.now();if(!PJ11.q.length){for(const c of scene.children)if(!PJ11.seen.has(c)){PJ11.seen.add(c);PJ11.q.push(c);}
    try{if(typeof CULL!=='undefined')for(const e of CULL.reg)if(!PJ11.seen.has(e.o)){PJ11.seen.add(e.o);PJ11.q.push(e.o);}}catch(e){}}
  if(!PJ11.q.length)return;const MUT=p11Mut();
  while(PJ11.q.length&&performance.now()-t0<3){const c=PJ11.q.pop();try{c.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||!Array.isArray(o.material)||PJ11.done.has(o))return;PJ11.done.add(o);
      const u=o.userData;if(u.atGlow||u.p8||u.p9)return;p11Fix(o,MUT);});}catch(e){if(!PJ11.err++)console.warn('p11',e);}}}
// palomas y gorriones lejanos (modo ligero)
function p11Birds(){if(typeof ACC==='undefined'||!ACC.lite)return;const cx=camera.position.x,cz=camera.position.z;let n=0;
  const vis=(g,fly)=>{const d=Math.hypot(g.position.x-cx,g.position.z-cz),v=d<(fly?60:22);return v;};
  try{for(const B of X3.pig){const M=B.g.userData.avn;if(!M)continue;const v=vis(B.g,B.st===1);if(M.g.visible!==v)M.g.visible=v;if(!v)n++;}}catch(e){}
  try{for(const s of G5.sp){if(!s.avn||!s.m)continue;const v=vis(s.m,s.fly>0);if(s.avn.g.visible!==v)s.avn.g.visible=v;if(!v)n++;}}catch(e){}PJ11.birds=n;}
gfHook('347_menos_llamadas',function(dt){try{if(!state||ui==='start')return;PJ11.t+=dt;if(PJ11.t>(PJ11.q.length?0.1:2)){PJ11.t=0;p11Pass();}PJ11.bt=(PJ11.bt||0)+dt;if(PJ11.bt>0.5){PJ11.bt=0;p11Birds();}}catch(e){if(!PJ11.err++)console.warn('p11',e);}});
function p11Report(){return 'Menos llamadas: '+PJ11.n+' mallas rehechas · grupos '+PJ11.before+' → '+PJ11.after+' · sin cambio '+PJ11.skip+' · materiales de color en vértices '+PJ11.mats.size+' · aves lejanas ocultas '+PJ11.birds+' · en cola '+PJ11.q.length+' · '+p11Report2();}
// 3. (sexto informe, 6/12) Huesos de las personas a distancia. Cada figura animada tiene su esqueleto, y three sube a la gráfica
//    la textura de sus huesos (16×16, en coma flotante) en cada imagen: en el Ágora, ~180 subidas por imagen. Medido allí: el Ágora
//    gasta ~8 ms más de dibujo que el Partenón con 175 llamadas más pero 148 mallas animadas más. En modo ligero, el esqueleto de
//    una persona a más de 15 m se recalcula una imagen sí y otra no, y a más de 35 m una de cada tres (repartidas, no todas a la
//    vez). A esa distancia un paso de media imagen no se nota; de cerca, todas las imágenes.
const SKT={on:false,skip:0,upd:0};
{const U=THREE.Skeleton.prototype.update;THREE.Skeleton.prototype.update=function(){
  if(SKT.on&&this.__u){const b=this.bones[0];if(b){const e=b.matrixWorld.elements,p=camera.position,d2=(e[12]-p.x)**2+(e[14]-p.z)**2,t=d2<225?1:d2<1225?2:3;
      if(t>1&&((this.__k=(this.__k===undefined?(Math.random()*6|0):this.__k+1))%t)){SKT.skip++;return;}}}
  this.__u=1;SKT.upd++;return U.call(this);};}
slowTick(()=>{try{SKT.on=typeof ACC!=='undefined'&&!!ACC.lite;}catch(e){}},2000,'347_menos_llamadas:huesos');
function p11Report2(){return 'Huesos a distancia: '+(SKT.on?'activo':'no')+' · actualizados '+SKT.upd+' · saltados '+SKT.skip;}
