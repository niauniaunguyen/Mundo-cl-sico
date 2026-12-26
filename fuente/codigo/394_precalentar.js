// ============================================================ IDEAS DE JUEGOS (13/12) · PCL: PRECALENTAR AL LLEGAR Y EN LOS MENÚS
// Los juegos de mundo abierto aprovechan las pantallas de carga, los menús y los diálogos (donde un tirón no se nota) para adelantar
// trabajo: preparar lo que hay alrededor y compilar los sombreadores antes de que haga falta. Aquí:
//  · mientras no se está andando por la ciudad (diálogo, mapa, viaje, mar, escena…) o durante 12 s después de un salto grande
//    (llegar a un destino, teletransporte), el trabajo troceado (393) y la fusión por casillas (341/382) tienen más tiempo por imagen,
//    las casillas pueden ser más grandes y las figuras de piezas se repasan de 60 en 60 en vez de 15;
//  · cuando la cola de casillas se vacía tras un salto, se compilan de una vez los sombreadores de lo que hay (renderer.compile), para
//    que no se compilen después, uno a uno, al ir apareciendo cosas.
// ?pc=0 (o ?nuevo=0) lo apaga. Prefijo pcl.
const PCL={off:/[?&](pc|nuevo)=0/.test(location.search),on:false,B:4,cellMs:30,mg:6,jump:0,px:null,pz:null,comp:0,compMs:0,nComp:0,frames:0,jumps:0,err:null};
function pclCalm(){return typeof ui!=='undefined'&&ui!=='play'&&ui!=='start'&&typeof state!=='undefined'&&!!state;}
gfHook('394_precalentar',function(){if(PCL.off)return;try{const now=performance.now();
  if(PCL.px!==null&&Math.hypot(player.x-PCL.px,player.z-PCL.pz)>200){PCL.jump=now+12000;PCL.comp=1;PCL.jumps++;}PCL.px=player.x;PCL.pz=player.z;
  PCL.on=pclCalm()||now<PCL.jump;if(!PCL.on)return;PCL.frames++;
  if(typeof FF!=='undefined')FF.per=60;
  if(typeof MG6!=='undefined'&&MG6.q.length&&typeof mg6Zona==='function'&&mg6Zona())mglWork(PCL.mg);
  else if(PCL.comp&&(typeof MG6==='undefined'||!MG6.q.length)){PCL.comp=0;const t0=performance.now();renderer.compile(scene,camera);PCL.compMs=Math.round(performance.now()-t0);PCL.nComp++;}
}catch(e){if(!PCL.err)PCL.err=String(e&&e.message||e).slice(0,120);}});
function pclReport(){return 'Precalentar: '+(PCL.off?'no':'sí')+' · saltos '+PCL.jumps+' · imágenes con más tiempo '+PCL.frames+' · sombreadores compilados de una vez '+PCL.nComp+' ('+PCL.compMs+' ms la última)'+(PCL.err?' · error: '+PCL.err:'');}
function wlodReport(){try{return 'Paseantes (J7-J8): media distancia a medio ritmo '+(WLOD.j7?'sí (desde '+Math.round(Math.sqrt(WLOD.mid2))+' m)':'no')+' · paso fijo a '+WLOD.hz+' por segundo con interpolación '+(WLOD.j8?'sí':'no');}catch(e){return '';}}
