// ============================================================ IDEAS DE JUEGOS (14/12) · K7: ORDEN DE DIBUJO SEGÚN QUIÉN FRENA
// Casi todos los motores dibujan lo opaco de cerca a lejos: así la gráfica descarta los píxeles tapados antes de pintarlos (early-z).
// J1 (388) agrupa por sombreador, que ahorra trabajo al procesador (Ágora) pero puede pintar lejos primero y repintar encima. Aquí se
// elige: si manda la gráfica (Puerta Hálade), primero por distancia en franjas (cada franja el doble de lejos que la anterior) y, dentro
// de cada franja, por sombreador y material como J1; si manda el procesador, J1 tal cual. Quién manda: con el temporizador de la
// gráfica (403), si su tiempo pasa del del procesador; sin él, si entre imágenes pasa bastante más tiempo del que trabaja el
// procesador (y sin tope de 30, K8). Hacen falta 3 votos seguidos (uno por segundo) para cambiar.
// ?qf=0 (o ?nuevo=0) lo apaga; QFR.off en marcha. Prefijo qfr.
const QFR={off:/[?&](qf|nuevo)=0/.test(location.search),mode:'cpu',want:'cpu',votes:0,t:0,sw:0,tg:0,tc:0,err:null};
function qfrBand(z){return z<=4?0:Math.floor(Math.log2(z*0.25)*1.5);}
function qfrSort(a,b){if(a.groupOrder!==b.groupOrder)return a.groupOrder-b.groupOrder;if(a.renderOrder!==b.renderOrder)return a.renderOrder-b.renderOrder;
  const ba=qfrBand(a.z),bb=qfrBand(b.z);if(ba!==bb)return ba-bb;return psoSort(a,b);}
function qfrSet(m){QFR.mode=m;try{renderer.setOpaqueSort(m==='gpu'&&!QFR.off?qfrSort:psoSort);}catch(e){if(!QFR.err)QFR.err=String(e&&e.message||e).slice(0,120);}}
gfHook('397_orden',function(dt){QFR.t+=dt;if(QFR.t<1)return;const dtt=QFR.t;QFR.t=0;
  if(QFR.off||(typeof PSO!=='undefined'&&PSO.off)){if(QFR.mode!=='cpu')qfrSet('cpu');return;}
  let v='cpu';try{const c=FPC.work;if(typeof GTQ!=='undefined'&&GTQ.ok&&GTQ.n>10)v=GTQ.ms>c*1.15&&GTQ.ms>14?'gpu':'cpu';else if(!FPC.on)v=FPC.iv>Math.max(c*1.35,20)?'gpu':'cpu';else v=QFR.mode;}catch(e){}
  if(QFR.mode==='gpu')QFR.tg+=dtt;else QFR.tc+=dtt;
  if(v===QFR.mode){QFR.votes=0;return;}if(++QFR.votes>=3){QFR.votes=0;qfrSet(v);QFR.sw++;}});
function qfrReport(){const T=QFR.tg+QFR.tc;return 'Orden según quién frena (K7): '+(QFR.off?'no':'sí')+' · ahora '+(QFR.mode==='gpu'?'de cerca a lejos (manda la gráfica)':'por sombreador (manda el procesador)')+' · '+(T?Math.round(100*QFR.tg/T):0)+' % del tiempo de cerca a lejos · cambios '+QFR.sw+(QFR.err?' · error: '+QFR.err:'');}
