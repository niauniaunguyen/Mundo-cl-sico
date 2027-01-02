// ============================================================ EL VUELO DE ENTRADA, MÁS LIGERO (29/11)
// Medido en pleno vuelo del mochuelo sobre Atenas (cámara a 84 m): 9.384 llamadas de dibujo, más del doble que andando.
//  · 2.570 eran personas (cada una son una docena de piezas): desde el aire, entre 200 m y 1,5 km, son unos pocos puntos de
//    pantalla. Las personas se apartaban según la distancia al personaje, no a la cámara.
//  · las sombras del sol se seguían calculando alrededor del personaje, que durante el vuelo no se ve (un 14 % del tiempo).
//  · la prueba que decide el nivel del equipo (274: bajo, medio, alto) medía a los 10–15 s de empezar, en pleno vuelo: en un
//    equipo normal podía apuntar «bajo» y quedarse así guardado.
// Aquí:
//  1 PERSONAS: las que quedan a más de 350 m de la cámara (menos en equipos modestos) no se dibujan; vale siempre, no solo en el
//    vuelo: a esa distancia una persona mide 3 o 4 puntos de alto.
//  2 SOMBRAS: mientras el ave vuela no se recalculan; al bajar hacia el personaje se recalculan enseguida.
//  3 DETALLE: durante el vuelo, las piezas pequeñas de los edificios (291) se apartan antes (×0,6).
//  4 NIVEL DEL EQUIPO: la prueba espera a que acabe el vuelo.
const PPL={on:true,lim:350,list:[],i:0,hid:0,t:0,set:new WeakSet()};
// solo según el equipo (no según el vuelo: desde el aire la gente del Ágora, a unos 200 m, se ve y anima la plaza)
function pplK(){try{const T=k9Tier();return T==='bajo'?0.6:T==='medio'?0.8:1;}catch(e){return 1;}}
function pplMeshes(g){const L=[];g.traverse(c=>{if(c.isMesh||c.isSkinnedMesh)L.push(c);});return L;}
function pplScan(){for(const o of scene.children){if(PPL.set.has(o))continue;const u=o.userData;if(u&&(u.arms||u.legs)){PPL.set.add(o);PPL.list.push({g:o,out:false});}}}
function pplSet(e,out){if(e.out===out)return;e.out=out;PPL.hid+=out?1:-1;for(const m of pplMeshes(e.g))lySet(m,1,out);}
function pplTick(){if(!PPL.on)return;const L=PPL.list;if(!L.length)return;const cp=camera.position,lim=PPL.lim*pplK(),l2=lim*lim;let w=0;
  for(let c=0;c<Math.min(L.length,400);c++){if(PPL.i>=L.length)PPL.i=0;const e=L[PPL.i++];
    if(!e.g.parent&&e.g!==scene){if(e.out)pplSet(e,false);continue;}
    const p=e.g.position,dx=p.x-cp.x,dy=p.y-cp.y,dz=p.z-cp.z;pplSet(e,dx*dx+dy*dy+dz*dz>l2);}
  // fuera de la lista los que ya no están en la escena
  if(PPL.t++%300===0){for(const e of L){if(e.g.parent){L[w++]=e;}else{if(e.out)pplSet(e,false);PPL.set.delete(e.g);}}L.length=w;}}
// al apartarse una persona sus piezas pueden cambiar (ropa, detalle 186): al volver se recorren otra vez todas
function pplAll(on){PPL.on=on;if(!on)for(const e of PPL.list)pplSet(e,false);}
slowTick(()=>{try{pplScan();}catch(e){}},2000,'294_vuelo_ligero:28');
// ---------- antes de dibujar con la cámara del jugador
{const R=renderer.render.bind(renderer);let fly=false;renderer.render=function(sc,cam){
  if(sc===scene&&cam===camera){try{pplTick();}catch(e){}
    const V=typeof VUELO!=='undefined'?VUELO:null,f=!!(V&&V.on&&V.ph==='fly');
    if(f!==fly){fly=f;try{if(typeof DC!=='undefined'){DC.k=dcK();}}catch(e){}if(!f)renderer.shadowMap.needsUpdate=true;}
    if(f){const sm=renderer.shadowMap,nu=sm.needsUpdate,au=sm.autoUpdate;sm.needsUpdate=false;sm.autoUpdate=false;try{return R(sc,cam);}finally{sm.autoUpdate=au;sm.needsUpdate=nu;}}}
  return R(sc,cam);};}
// el alcance de 291 se recalcula cada 2 s con dcK(): durante el vuelo se mantiene reducido
{const f=dcK;dcK=function(){const k=f.apply(this,arguments);try{if(VUELO.on&&VUELO.ph==='fly')return k*0.6;}catch(e){}return k;};}
// ---------- la prueba del nivel del equipo empieza a contar cuando acaba el vuelo
{const f=k9Bench;k9Bench=function(dt){try{if(typeof VUELO!=='undefined'&&(VUELO.on||VUELO.wait>0)&&K9.bench!=='done'){K9.tierT=0;K9.bench=null;return;}}catch(e){}return f.apply(this,arguments);};}
function pplReport(){return 'Personas lejos de la cámara sin dibujar: '+PPL.hid+' de '+PPL.list.length+' (a más de '+Math.round(PPL.lim*pplK())+' m)';}
