// ============================================================ IDEAS DE JUEGOS (14/12) · K8: RITMO ESTABLE PARA QUE EL EQUIPO NO SE CALIENTE
// Switch y las consolas fijan 30 imágenes por segundo bien repartidas cuando no llegan a 60 de forma estable: se ve más suave que un
// ritmo que salta entre 35 y 50, y el procesador descansa en vez de ir siempre al máximo. En el informe 27 el mini PC se fue frenando
// al calentarse (CPU de referencia 52 → 90 ms): trabajar al tope todo el rato acaba costando más de lo que gana.
// Aquí: cada 3 s de juego se mira el ritmo. Si va por debajo de ~48 imágenes/s con muchas imágenes lentas, se fija 30 (se dibuja en una
// vuelta de pantalla de cada dos). Si ya con 30 sobra tiempo (la gráfica, 403, y el procesador por debajo de 11 ms), se quita; si no
// hay forma de medir la gráfica, a los 8 s se prueba 3 s sin tope y se queda sin tope si así va a más de ~48;
// si no, se vuelve a probar a los 15, 30 y 60 s (v579: un equipo potente pasó el 81 % de una partida con el tope por unos tirones de la carga).
// Hacen falta dos medidas malas seguidas para ponerlo.
// El ajuste automático de calidad (189) cuenta vueltas de pantalla, no imágenes del juego: con el tope, se le pasa el ritmo de verdad
// y no sube la calidad por error. Nunca durante la prueba de rendimiento ni con el modo ligero manual (259 ya pone 30 ahí).
// ?rc=0 (o ?nuevo=0) lo apaga; FPC.off en marcha. Prefijo fpc.
const FPC={off:/[?&](rc|nuevo)=0/.test(location.search),on:false,last:0,prev:0,vs:16.7,vsMin:1e9,vsN:0,iv:16.7,work:8,
  wN:0,wT:0,wSlow:0,wWork:0,t0:0,probe:false,probeT:0,sw:0,caps:0,uncaps:0,skips:0,runs:0,tCap:0,tAll:0,malas:0,bien:0,esp:8000,err:null};
function fpcAllowed(){if(FPC.off)return false;try{if(K9.mid)return false;}catch(e){}   // mientras se mide el nivel del equipo (274), sin tope
  try{if(typeof RND!=='undefined'&&(RND.on||RND.meas))return false;}catch(e){}
  try{if(typeof K8!=='undefined'&&k8On())return false;}catch(e){}return typeof ui!=='undefined'&&ui!=='start';}
{const f=frame;frame=function(now){if(typeof now!=='number')return f.apply(this,arguments);
  // duración de una vuelta de pantalla: la más corta de cada 60
  const d=now-(FPC.prev||now);FPC.prev=now;if(d>4&&d<FPC.vsMin)FPC.vsMin=d;if(++FPC.vsN>=60){if(FPC.vsMin<40)FPC.vs=FPC.vsMin;FPC.vsMin=1e9;FPC.vsN=0;}
  const capped=FPC.on&&!FPC.probe&&fpcAllowed();
  if(capped&&now-FPC.last<1000/30-FPC.vs*0.5){FPC.skips++;requestAnimationFrame(frame);return;}
  const iv=now-(FPC.last||now);FPC.last=now;const t0=performance.now();
  try{return f.apply(this,arguments);}finally{try{const w=performance.now()-t0;FPC.runs++;FPC.work=FPC.work*0.9+w*0.1;
    if(iv>0&&iv<250){FPC.iv=FPC.iv*0.9+iv*0.1;if(typeof ui!=='undefined'&&ui==='play'){FPC.wN++;FPC.wT+=iv;FPC.wWork+=w;if(iv>22)FPC.wSlow++;FPC.tAll+=iv;if(capped)FPC.tCap+=iv;}}
    if(FPC.wT>=3000)fpcDecide();}catch(e){if(!FPC.err)FPC.err=String(e&&e.message||e).slice(0,120);}}};}
function fpcDecide(){const A=FPC.wT/FPC.wN,slow=FPC.wSlow/FPC.wN,work=FPC.wWork/FPC.wN;FPC.wN=FPC.wT=FPC.wSlow=FPC.wWork=0;
  if(!fpcAllowed()){FPC.on=false;FPC.probe=false;return;}
  const now=performance.now();
  if(FPC.probe){FPC.probe=false;if(A<=21){FPC.on=false;FPC.uncaps++;FPC.malas=0;}else FPC.esp=Math.min(60000,FPC.esp*2);return;}   // la prueba sin tope ha ido bien: se queda sin tope
  if(!FPC.on){if(!(A>21&&slow>0.3)){FPC.malas=0;if(++FPC.bien>20)FPC.esp=8000;}else if(++FPC.malas>=2){FPC.malas=FPC.bien=0;FPC.on=true;FPC.caps++;FPC.sw++;FPC.probeT=now;}return;}
  // con tope: ¿sobra tiempo?
  const g=(typeof GTQ!=='undefined'&&GTQ.ok&&GTQ.n>10)?GTQ.ms:null;
  if(g!==null){if(g<11&&work<11){FPC.on=false;FPC.uncaps++;FPC.sw++;}return;}
  if(now-FPC.probeT>FPC.esp){FPC.probeT=now;FPC.probe=true;}}
// 189 cuenta vueltas de pantalla: con el tope, el ritmo real
try{const f=aqStep;aqStep=function(fps){if(FPC.on&&fpcAllowed()){const real=1000/Math.max(1,FPC.iv);return f.call(this,real>=27?40:real);}if(FPC.probe)return f.call(this,40);return f.apply(this,arguments);};}catch(e){}
function fpcReport(){const pc=FPC.tAll?Math.round(100*FPC.tCap/FPC.tAll):0;
  return 'Ritmo estable (K8): '+(FPC.off?'no':FPC.on?'tope de 30 puesto':'sin tope')+' · '+pc+' % del tiempo de juego con tope · puesto '+FPC.caps+' veces, quitado '+FPC.uncaps+' · vuelta de pantalla '+FPC.vs.toFixed(1)+' ms · procesador por imagen '+FPC.work.toFixed(1)+' ms · entre imágenes '+FPC.iv.toFixed(1)+' ms'+(FPC.err?' · error: '+FPC.err:'');}
