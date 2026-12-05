// ============================================================ OPTIMIZACIÓN 5 (5/12)
// O3 · ESCENARIOS DE SUEÑO EN UNA SOLA PIEZA: al entrar en una esfera, el escenario se monta con decenas o cientos de cajas, colinas
//      y árboles sueltos (los 96 surcos del arado de Rómulo, las murallas de Troya…). Justo después de montarlo, mientras la pantalla
//      de transición aún tapa la vista, las piezas que no se mueven (las que ninguna escena guarda en S.a) se juntan en una malla por
//      material (mgGroup, 113). Se hace en dos tandas, en dos fotogramas distintos, para no dar un tirón.
// O4 · MEMORIA AL DESPERTAR: al salir del sueño se liberan en la tarjeta gráfica las geometrías, materiales y texturas del escenario
//      que ya no usa nadie (antes solo se quitaba de la escena; en un Chromebook, tras veinte sueños, la memoria crecía).
// O5 · MATERIALES COMPARTIDOS EN LOS SUEÑOS: las piezas fijas con un material Lambert sencillo pasan al de la caché común lam(color),
//      así hay menos materiales distintos, menos cambios de estado y las piezas se pueden juntar mejor (O3).
// O8 · MUCHAS COPIAS IGUALES → UNA MALLA INSTANCIADA: en la ciudad, las mallas sueltas idénticas (misma forma y mismo material:
//      piedras, ánforas, bolardos, macetas…) que aparecen 12 veces o más dentro de un mismo grupo pasan a dibujarse de una vez.
// O9 · CALIDAD AUTOMÁTICA QUE AVISA Y LLEGA MÁS LEJOS: cuando la calidad automática (189) cambia, un aviso discreto lo dice; y si
//      ya está al mínimo y aun así va a menos de 24 imágenes por segundo, se acorta la distancia de dibujado (y vuelve al mejorar).
const OPT5={st:0,merged:0,mats:0,freed:0,inst:0,instSaved:0,far0:null,farK:1,err:null};
function opt5Dyn(S){const D=new Set();const add=o=>{if(!o||typeof o!=='object'||D.has(o))return;
    if(o.isObject3D){D.add(o);o.traverse(c=>D.add(c));let p=o.parent;while(p&&p!==S.g){D.add(p);p=p.parent;}return;}
    if(Array.isArray(o)){for(const x of o)add(x);return;}if(o.constructor===Object){D.add(o);for(const k in o)add(o[k]);}};
  for(const k in S.a)add(S.a[k]);return D;}
function opt5Stage(S){if(!S||!S.g||S._opt)return;S._opt=1;const t0=performance.now();
  try{const D=opt5Dyn(S),st=new THREE.Group();st.userData.noCull=1;
    for(const c of [...S.g.children]){if(D.has(c)||c.isLight||c.isSprite||c.isPoints||!c.visible)continue;st.add(c);}
    st.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||Array.isArray(m.material))return;const t=m.material;
      if(t&&t.type==='MeshLambertMaterial'&&!t.map&&!t.transparent&&!t.vertexColors&&t.side===THREE.FrontSide&&(!t.emissive||t.emissive.getHex()===0)){const c=lam('#'+t.color.getHexString());if(c!==t){m.material=c;OPT5.mats++;}}});
    S.g.add(st);S._st=st;
    setTimeout(()=>{try{OPT5.merged+=mgGroup(st);}catch(e){OPT5.err=String(e).slice(0,100);}OPT5.st++;},60);}catch(e){OPT5.err=String(e).slice(0,100);}
  OPT5.ms=performance.now()-t0;}
{const f=epiBeat;epiBeat=function(i){const r=f.apply(this,arguments);try{if(i===0&&EPI.S&&!EPI.S._opt){const S=EPI.S;setTimeout(()=>opt5Stage(S),0);}}catch(e){}return r;};}
function opt5Free(S){if(!S||!S.g)return;const used=new Set();scene.traverse(o=>{if(o.geometry)used.add(o.geometry);const M=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];for(const m of M){used.add(m);if(m&&m.map)used.add(m.map);}});
  const cache=new Set(Object.values(typeof matCache!=='undefined'?matCache:{}));let n=0;
  S.g.traverse(o=>{try{if(o.geometry&&!used.has(o.geometry)){o.geometry.dispose();n++;}const M=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];
    for(const m of M){if(!m||used.has(m)||cache.has(m))continue;if(m.map&&!used.has(m.map)&&m.map!==EPI_TEX&&(typeof TORCH_TEX==='undefined'||m.map!==TORCH_TEX)&&m.map.isCanvasTexture&&o.isSprite&&o.userData&&o.userData.lbl)m.map.dispose();m.dispose();n++;}}catch(e){}});
  OPT5.freed+=n;}
{const f=epiEnd;epiEnd=function(c){const S=EPI.S;const r=f.apply(this,arguments);if(S)setTimeout(()=>{try{opt5Free(S);}catch(e){OPT5.err=String(e).slice(0,100);}},1500);return r;};}
// ---------- O8: copias iguales sueltas → InstancedMesh (una pasada por grupo de la escena, de pocos en pocos)
const OPT5I={done:new WeakSet(),q:null};
function opt5InstGroup(g){if(OPT5I.done.has(g))return 0;OPT5I.done.add(g);if(g.userData.chunk||g.userData.noInst)return 0;
  const B=new Map();g.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||m.isSkinnedMesh||!m.visible||Array.isArray(m.material)||m.parent!==g)return;if(m.children.length||m.name||Object.keys(m.userData).length)return;
    const t=m.material;if(!t||t.transparent)return;const k=m.geometry.uuid+'|'+t.uuid+'|'+(m.castShadow?1:0)+(m.receiveShadow?1:0);let b=B.get(k);if(!b)B.set(k,b=[]);b.push(m);});
  let saved=0;for(const L of B.values()){if(L.length<12)continue;const m0=L[0],IM=new THREE.InstancedMesh(m0.geometry,m0.material,L.length);
    L.forEach((m,i)=>{m.updateMatrix();IM.setMatrixAt(i,m.matrix);g.remove(m);});IM.instanceMatrix.needsUpdate=true;IM.castShadow=m0.castShadow;IM.receiveShadow=m0.receiveShadow;
    IM.geometry.computeBoundingSphere();IM.frustumCulled=false;IM.userData.opt5=L.length;g.add(IM);saved+=L.length-1;OPT5.inst++;}
  OPT5.instSaved+=saved;return saved;}
slowTick(()=>{if(typeof state==='undefined'||!state||ui==='start'||ui==='episode')return;if(!OPT5I.q||!OPT5I.q.length)OPT5I.q=scene.children.filter(o=>o.isGroup&&!OPT5I.done.has(o));
  let k=0;while(OPT5I.q.length&&k<6){const g=OPT5I.q.pop();try{opt5InstGroup(g);}catch(e){OPT5.err=String(e).slice(0,100);}k++;}},1500,'opt5-instancias');
// ---------- O9: avisar de los cambios de calidad y acortar la distancia de dibujado si hace falta
{const f=aqStep;aqStep=function(fps){const L0=AQ.lvl,p0=AQ.pr;const r=f.apply(this,arguments);try{
  if(AQ.lvl!==L0)toast('<span class="label">Calidad automática</span><br>'+(AQ.lvl<L0?'Bajo un poco el detalle para que el juego vaya más fluido.':'El juego va holgado: subo el detalle.'));
  if(OPT5.far0===null)OPT5.far0=camera.far;
  if(AQ.lvl===0&&AQ.pr<=0.61&&fps<24&&OPT5.farK>0.5){OPT5.farK=Math.max(0.5,OPT5.farK-0.1);opt5Far();toast('<span class="label">Calidad automática</span><br>Acorto la distancia de dibujado.');}
  else if(fps>45&&OPT5.farK<1){OPT5.farK=Math.min(1,OPT5.farK+0.1);opt5Far();}}catch(e){}return r;};}
function opt5Far(){camera.far=OPT5.far0*OPT5.farK;camera.updateProjectionMatrix();try{if(scene.fog&&scene.fog.far){if(!OPT5.fog0)OPT5.fog0=scene.fog.far;scene.fog.far=Math.min(OPT5.fog0,camera.far*0.95);}}catch(e){}}
function opt5Report(){return 'Optimización 5: escenarios unidos '+OPT5.st+' (piezas ahorradas '+OPT5.merged+', materiales compartidos '+OPT5.mats+') · liberados al despertar '+OPT5.freed+' · copias instanciadas: '+OPT5.inst+' grupos, '+OPT5.instSaved+' mallas menos · distancia '+Math.round(OPT5.farK*100)+' %'+(OPT5.err?' · ERROR '+OPT5.err:'');}
