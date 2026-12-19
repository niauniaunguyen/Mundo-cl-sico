// ============================================================ INFORME 23 · 4: LOS MATERIALES IGUALES, COMPARTIDOS
// Informe 23: «enviar cada llamada a la gráfica» cuesta ~25 µs por llamada (13,6 ms con 544 llamadas en el Ágora), y medido sin pantalla
// hay 1.526 materiales distintos en la escena. three.js vuelve a subir los valores del material (color, texturas, luces, niebla) cada vez
// que la llamada siguiente usa otro material, y ordena lo opaco por material: muchas copias idénticas, creadas por separado (un material
// por pieza), cuentan como distintas. Aquí, poco a poco (hasta ~1 ms por imagen), las piezas quietas (las listas de casas y muros de 005,
// lo fundido por casillas de 341 y lo apuntado en las casillas de 362) cambian su material por uno común con los mismos valores. Solo
// Lambert, Phong y Standard opacos, sin brillo propio, sin sombreador propio ni datos propios, y texturas que no sean dibujos en vivo.
// Si después alguien cambia un material (el original o el común: una animación de color, por ejemplo), la pieza vuelve al suyo y ese
// material ya no se comparte (se revisan ~60 piezas por imagen). ?mc=0 (o ?nuevo=0) lo apaga; MSH.off=1 en marcha (devuelve los originales).
const MSH={map:new Map(),list:[],done:new WeakSet(),tops:new WeakSet(),bad:new WeakSet(),q:[],qi:0,qt:0,ci:0,n:0,back:0,mats0:0,err:null};
function mshOn(){return !MSH.off&&!/[?&](mc|nuevo)=0/.test(location.search);}
const MSH_T=['map','normalMap','bumpMap','alphaMap','aoMap','lightMap','emissiveMap','specularMap','roughnessMap','metalnessMap','displacementMap'];
function mshKey(t){if(!t)return null;let k=t.type+'|'+t.name+'|'+t.side+'|'+(t.vertexColors?1:0)+(t.flatShading?1:0)+(t.fog?1:0)+(t.wireframe?1:0)+(t.depthWrite?1:0)+(t.depthTest?1:0)+(t.colorWrite?1:0)+(t.toneMapped?1:0)+(t.dithering?1:0)+(t.polygonOffset?1:0)+(t.skinning?1:0)+(t.morphTargets?1:0)+
  '|'+t.polygonOffsetFactor+','+t.polygonOffsetUnits+'|'+t.alphaTest+'|'+t.opacity+'|'+t.blending+'|'+(t.color?t.color.getHex():'')+'|'+(t.emissive?t.emissive.getHex():'')+'|'+t.emissiveIntensity;
  if(t.specular)k+='|'+t.specular.getHex()+','+t.shininess;if(t.roughness!==undefined)k+='|'+t.roughness+','+t.metalness+','+t.envMapIntensity;if(t.reflectivity!==undefined)k+='|'+t.reflectivity+','+t.combine;
  if(t.normalScale)k+='|'+t.normalScale.x+','+t.normalScale.y;if(t.bumpScale!==undefined)k+='|'+t.bumpScale;if(t.aoMapIntensity!==undefined)k+='|'+t.aoMapIntensity+','+t.lightMapIntensity;
  for(const p of MSH_T){const x=t[p];k+='|'+(x?x.uuid:'');}k+='|'+(t.envMap?t.envMap.uuid:'')+'|'+(t.clippingPlanes?'c':'');return k;}
function mshOk(t){if(!t||MSH.bad.has(t))return false;const ty=t.type;if(ty!=='MeshLambertMaterial'&&ty!=='MeshPhongMaterial'&&ty!=='MeshStandardMaterial')return false;
  if(t.transparent||t.opacity<1||t.alphaTest>0||t.wireframe||t.skinning||t.morphTargets||t.clippingPlanes)return false;
  if(t.emissive&&t.emissive.getHex()!==0)return false;if(t.onBeforeCompile!==THREE.Material.prototype.onBeforeCompile)return false;if(t.customProgramCacheKey!==THREE.Material.prototype.customProgramCacheKey)return false;
  for(const k in t.userData)return false;
  for(const p of MSH_T){const x=t[p];if(x&&(x.isCanvasTexture||x.isVideoTexture||x.isDataTexture&&x.image&&x.image.data&&x.image.data.length>4096*4))return false;}return true;}
// three.js r128 no cambia de sombreador si el mismo material lo usan copias con color por copia y copias sin él (fallaba al dibujar):
// por eso la clave lleva también si la malla es de copias y si tienen color propio
function mshSfx(m){return '|I'+(m.isInstancedMesh?1:0)+(m.instanceColor?1:0);}
function mshShared(t,sfx){const k=mshKey(t)+sfx;let S=MSH.map.get(k);if(!S){MSH.map.set(k,S={m:t,k,n:0});}S.n++;return S;}
// cambia los materiales de una malla (devuelve true si cambió alguno)
function mshDo(m){if(MSH.done.has(m))return false;MSH.done.add(m);if(!m.isMesh||m.isSkinnedMesh||!m.material)return false;
  const arr=Array.isArray(m.material),src=arr?m.material:[m.material];let ch=false;const out=src.slice(),ss=[];
  const sfx=mshSfx(m);for(let i=0;i<src.length;i++){const t=src[i];if(!mshOk(t)){ss.push(null);continue;}const S=mshShared(t,sfx);ss.push(S);if(S.m!==t){out[i]=S.m;ch=true;}}
  if(!ch)return false;const nw=arr?out:out[0];MSH.list.push({m,o:m.material,ss,s:nw,sfx});m.material=nw;MSH.n++;return true;}
// para la prueba: devolver los originales y volver a poner los comunes al instante, sin rehacer nada
function mshAB(orig){MSH.pause=orig?1:0;for(const e of MSH.list)e.m.material=orig?e.o:e.s;}
function mshUndo(e){if(e.m.material!==e.o)e.m.material=e.o;MSH.back++;}
// las piezas candidatas: se apuntan cada 4 s (las nuevas)
function mshQueue(){const q=MSH.q;q.length=0;MSH.qi=0;
  try{for(const c of CHUNKS)if(c.im&&!MSH.done.has(c.im))q.push(c.im);}catch(e){}
  try{for(const C of MG6.cells.values())for(const M of C.M)if(!MSH.done.has(M))q.push(M);}catch(e){}
  try{for(const C of ECZ.cells.values())for(const o of C.m){if(MSH.tops.has(o))continue;MSH.tops.add(o);o.traverse(c=>{if(c.isMesh&&!MSH.done.has(c))q.push(c);});}}catch(e){}}
function mshTick(){if(!mshOn()){if(MSH.list.length){for(const e of MSH.list)mshUndo(e);MSH.list.length=0;MSH.done=new WeakSet();MSH.tops=new WeakSet();MSH.map.clear();MSH.n=0;}return;}
  if(MSH.pause)return;const now=performance.now();if(now>MSH.qt&&MSH.qi>=MSH.q.length){MSH.qt=now+4000;mshQueue();}
  const t0=performance.now();while(MSH.qi<MSH.q.length){const m=MSH.q[MSH.qi++];if(m&&m.parent)mshDo(m);else if(m)MSH.done.delete(m);if((MSH.qi&15)===0&&performance.now()-t0>1)break;}
  // revisión: si el original o el común han cambiado, la pieza vuelve al suyo y el material deja de compartirse
  const L=MSH.list;for(let r=0;r<60&&L.length;r++){MSH.ci=(MSH.ci+1)%L.length;const e=L[MSH.ci];const os=Array.isArray(e.o)?e.o:[e.o];let bad=false;
    for(let i=0;i<os.length&&!bad;i++){const S=e.ss[i];if(!S)continue;const k0=mshKey(os[i])+e.sfx,k1=S.m===os[i]?k0:mshKey(S.m)+e.sfx;if(e.sfx!==mshSfx(e.m)){bad=true;break;}if(k0!==S.k||k1!==S.k){bad=true;MSH.bad.add(os[i]);MSH.bad.add(S.m);MSH.map.delete(S.k);}}
    if(bad){mshUndo(e);L[MSH.ci]=L[L.length-1];L.pop();}}}
gfHook('377_materiales_compartidos',function(){try{if(typeof state!=='undefined'&&state&&ui==='play')mshTick();}catch(e){if(!MSH.err)MSH.err=String(e&&e.message||e).slice(0,140);}});
function mshReport(){let shared=0;for(const S of MSH.map.values())if(S.n>1)shared++;return 'Materiales compartidos: '+(mshOn()?'sí':'no')+' · '+MSH.n+' piezas con material común · '+MSH.map.size+' materiales distintos entre las candidatas ('+shared+' usados por varias) · devueltas al suyo '+MSH.back+(MSH.err?' · ERROR '+MSH.err:'');}
