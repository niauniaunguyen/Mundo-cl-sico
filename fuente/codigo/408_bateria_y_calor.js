// ═══ L5 · Modo batería y calor (v435) ═══
// Los juegos de consola portátil y de móvil bajan el ritmo cuando el aparato va con batería o se calienta, antes de que el sistema
// lo frene a la fuerza (lo que se vio en los informes 12, 13 y 27: la CPU de referencia pasó de 52 a 90 ms).
//  · Batería: si el navegador lo dice (navigator.getBattery) y el equipo está sin enchufar con menos del 60 %, se mantiene el tope de
//    30 imágenes/s del ritmo estable (396) aunque parezca que sobra tiempo.
//  · Calor: cada 40 s de juego se hace una cuenta fija muy corta (~2 ms) y se compara con la más rápida de las primeras; si va más de
//    1,35 veces más lenta en las tres últimas, el equipo se está frenando: se pone el tope de 30 y no se quita hasta que se recupere
//    (por debajo de 1,15).
// Nunca durante la prueba de rendimiento (fpcAllowed ya lo impide). ?bc=0 lo quita.
const BYC={off:/[?&](bc|nuevo)=0/.test(location.search),bat:null,lvl:1,ch:true,base:1e9,L:[],hot:false,t:0,n:0,holds:0,hotN:0};
function bycBench(){const t0=performance.now();let s=0;for(let i=1;i<60000;i++)s+=Math.sqrt(i*0.37)%1.3;return performance.now()-t0+(s<0?1:0);}
function bycBattery(){return BYC.bat!==null&&!BYC.ch&&BYC.lvl<0.6;}
function bycWant(){return !BYC.off&&(bycBattery()||BYC.hot);}
try{if(!BYC.off&&navigator.getBattery)navigator.getBattery().then(b=>{BYC.bat=b;const up=()=>{BYC.ch=b.charging;BYC.lvl=b.level;};up();
  b.addEventListener('chargingchange',up);b.addEventListener('levelchange',up);}).catch(()=>{});}catch(e){}
slowTick(()=>{if(BYC.off||typeof ui==='undefined'||ui!=='play')return;BYC.t+=0.5;if(BYC.t<40&&BYC.n>=3)return;   // las tres primeras, seguidas: la referencia
  if(BYC.n<3&&BYC.t<2)return;BYC.t=0;try{if(typeof RND!=='undefined'&&(RND.on||RND.meas))return;}catch(e){}
  const ms=bycBench();BYC.n++;if(BYC.n<=3){BYC.base=Math.min(BYC.base,ms);return;}
  BYC.L.push(ms);if(BYC.L.length>3)BYC.L.shift();if(BYC.L.length<3)return;const r=Math.min(...BYC.L)/BYC.base;BYC.r=r;
  if(!BYC.hot&&r>1.35){BYC.hot=true;BYC.hotN++;}else if(BYC.hot&&r<1.15)BYC.hot=false;},500,'L5 calor');
// el ritmo estable decide; si hay batería baja o calor, el tope se pone y no se quita
if(typeof fpcDecide==='function'){const f=fpcDecide;fpcDecide=function(){const r=f.apply(this,arguments);try{if(bycWant()&&fpcAllowed()){if(!FPC.on){FPC.on=true;FPC.caps++;BYC.holds++;}FPC.probe=false;FPC.probeT=performance.now();}}catch(e){}return r;};}
function bycReport(){return 'L5 · batería y calor: '+(BYC.off?'quitado':(BYC.bat?(BYC.ch?'enchufado':'sin enchufar')+' '+Math.round(BYC.lvl*100)+' %':'sin datos de batería')+
  ' · cuenta de referencia '+(BYC.base<1e9?BYC.base.toFixed(1)+' ms':'—')+(BYC.r?' · ahora ×'+BYC.r.toFixed(2):'')+(BYC.hot?' · CALIENTE: tope de 30 puesto':'')+' · veces que se ha frenado por calor '+BYC.hotN+' · topes mantenidos '+BYC.holds);}
