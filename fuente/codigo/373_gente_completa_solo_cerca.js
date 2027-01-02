// ============================================================ PLAN DE 20 FPS · 9 (11/12): LA VERSIÓN COMPLETA DE LA GENTE, SOLO DE CERCA
// Sin pantalla, en el Ágora, los triángulos de la gente saltaban de ~300 mil a 600-740 mil durante varias imágenes seguidas: figuras de
// Blender con la geometría completa (14.000-16.000 triángulos) a 16-40 m y hasta a 636 m. 269 (bp1Lod) solo cambia entre completa y
// aligerada a las figuras de BP.list y BPF.list, y cada 0,35 s de juego; las figuras de una malla que se quedan fuera de esas listas
// (sustituidas, de escenas o del gentío) conservaban la completa para siempre.
// Aquí, justo antes de dibujar con la cámara principal (niveles bajo y medio): toda figura de una malla (userData.bp1) con la geometría
// completa a más de la distancia de 269 (10 m en bajo, BP1.near en los demás) +2 m pasa a la aligerada. La vuelta a la completa la sigue
// haciendo 269. Las figuras se buscan en la escena cada 1,5 s. ?gc=0 (o ?nuevo=0) lo apaga; GCC.off=1 en marcha. Prefijo gcc, objeto GCC.
const GCC={set:new Set(),t:0,fix:0,last:0,max:0};
function gccOn(){if(GCC.off||/[?&](gc|nuevo)=0/.test(location.search))return false;let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto';}
{const R=renderer.render,_v=new THREE.Vector3();renderer.render=function(sc,cam){
  if(sc===scene&&cam===camera&&typeof BP1!=='undefined'&&gccOn())try{const now=performance.now();
    if(now>GCC.t){GCC.t=now+1500;const add=o=>{const U=o.userData&&o.userData.bp1;if(U&&U.me&&U.full)GCC.set.add(o);};
      // informe 23: recorrer la escena entera (~41.000 objetos) cada 1,5 s daba un tirón; ahora, dos niveles cada 1,5 s y la escena entera cada 20 s
      if(now>(GCC.tf||0)){GCC.tf=now+20000;GCC.set.clear();scene.traverse(add);}else{for(const o of scene.children){add(o);for(const c of o.children)add(c);}}}
    let nr=BP1.near||18;try{if(k9Tier()==='bajo')nr=Math.min(nr,10);}catch(e){}const lim=(nr+2)*(nr+2),cx=cam.position.x,cz=cam.position.z;let n=0;
    for(const g of GCC.set){const U=g.userData.bp1;if(!U||U.me.geometry!==U.full||!g.parent)continue;const lowG=BP1.low[g.userData.bp&&g.userData.bp.kind];if(!lowG)continue;
      U.me.getWorldPosition(_v);if((_v.x-cx)**2+(_v.z-cz)**2<=lim)continue;U.me.geometry=lowG;U.low=true;U.me.castShadow=false;n++;}
    GCC.last=n;GCC.fix+=n;if(n>GCC.max)GCC.max=n;}catch(e){if(!GCC.err)GCC.err=String(e&&e.message||e).slice(0,140);}
  return R.apply(this,arguments);};}
function gccReport(){return 'Gente completa solo de cerca: '+(gccOn()?'sí':'no')+' · figuras vigiladas '+GCC.set.size+' · pasadas a la aligerada '+GCC.fix+' (como mucho '+GCC.max+' en una imagen)'+(GCC.err?' · ERROR '+GCC.err:'');}
