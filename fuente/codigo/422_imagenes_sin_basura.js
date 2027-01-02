// ============================================================ IDEAS DE JUEGOS (15/12) · N9: IMÁGENES SIN BASURA
// En los juegos hechos en lenguajes con recolector de basura (Unity/C#, los juegos de navegador) la regla es «cero asignaciones por
// imagen»: cada objeto nuevo (un vector, un arreglo, una función) acaba recogido de golpe, y esa recogida es un tirón que no tiene que
// ver con lo que se dibuja. Aquí:
//  · se mide: cuánta memoria se pide por segundo mientras se juega y cuántas recogidas hay (performance.memory, en Chrome), y cuánto
//    duraron las imágenes en las que hubo una recogida, para ver si coinciden con los tirones;
//  · y se buscó quién pedía más (muestreo de memoria sin pantalla, Ágora, 10 s: 177 MB): fuera de la fusión del arranque (320, una vez
//    por destino), lo que más basura hacía en cada imagen era three.js volviendo a preparar ~25 materiales por imagen (la clave del
//    programa como texto, sus parámetros, onBeforeCompile): arreglado en 424 (mismas luces en el fondo lejano: 22,8 → 1,5 por imagen).
//    Lo siguiente ya es pequeño (< 0,2 MB/s cada uno: techo para el sonido 151, vegetación lejana 368, pasos de la gente…).
// Solo mide (el arreglo está en 424, con su propio ?lv=0). Prefijo nsb.
const NSB={off:/[?&](sb|nuevo)=0/.test(location.search),last:0,alloc:0,gc:0,gcMs:0,gcMax:0,t0:0,tf:0,ok:false,err:null};
try{NSB.ok=!!(performance.memory&&performance.memory.usedJSHeapSize);}catch(e){}
gfHook('422_imagenes_sin_basura',function(){if(!NSB.ok)return;try{const now=performance.now(),u=performance.memory.usedJSHeapSize,dt=NSB.tf?now-NSB.tf:0;NSB.tf=now;
  if(typeof ui!=='undefined'&&ui!=='play'){NSB.last=u;return;}
  if(!NSB.t0)NSB.t0=now;
  if(NSB.last){const d=u-NSB.last;if(d>0)NSB.alloc+=d;else if(d<-262144){NSB.gc++;NSB.gcMs+=dt;if(dt>NSB.gcMax)NSB.gcMax=dt;}}
  NSB.last=u;}catch(e){if(!NSB.err)NSB.err=String(e&&e.message||e).slice(0,120);}});
function nsbReport(){if(!NSB.ok)return 'Imágenes sin basura (N9): este navegador no da la medida de memoria';const s=(performance.now()-NSB.t0)/1000;
  const r='Imágenes sin basura (N9)'+(s>1&&!NSB.alloc&&!NSB.gc?' · el navegador redondea la memoria y no deja medirla (Chrome solo la da con detalle con --enable-precise-memory-info)':s>1?' · se piden '+(NSB.alloc/1e6/s).toFixed(2)+' MB/s jugando · '+NSB.gc+' recogidas en '+Math.round(s)+' s'+(NSB.gc?' (imagen con recogida: '+Math.round(NSB.gcMs/NSB.gc)+' ms de media, la peor '+Math.round(NSB.gcMax)+')':''):'')+(NSB.err?' · error: '+NSB.err:'');
  NSB.alloc=0;NSB.gc=0;NSB.gcMs=0;NSB.gcMax=0;NSB.t0=performance.now();return r;}
