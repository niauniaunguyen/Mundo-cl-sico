// ============================================================ PLAN DE 20 FPS · 7 (10/12): BRÚJULA QUIETA Y GENTE LIGERA ANTES
// Informes 20 y 21 (mini-PC Intel, sin enchufar): quitar solo la brújula sube de 7,9 a 9,6 y de 6,2 a 7,6 imágenes/s. La brújula se
// rehace entera (innerHTML) en cada llamada, aunque no haya cambiado nada, y cada cambio de la interfaz encima del lienzo obliga al
// navegador a recomponer toda la pantalla. Aquí: solo se rehace cuando cambia lo que enseña (rumbo al grado, objetivo, distancia
// escrita, faro de la misión, tema), así que andando recto o parado no cuesta nada. En nivel bajo, además, la gente pasa a su versión
// ligera desde 20 m en vez de 30 (la gráfica no depende de la resolución en ese equipo: lo que pesa son los triángulos).
// ?bq=0 (o ?nuevo=0) lo apaga; BQ.off=1 en marcha. Prefijo bq, objeto BQ.
const BQ={k:'',skip:0,drawn:0};
function bqOn(){if(BQ.off||/[?&](bq|nuevo)=0/.test(location.search))return false;let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto';}
function bqKey(){const head=Math.round(-player.yaw*180/Math.PI);let k=head+'|'+(typeof HZ!=='undefined'&&HZ.on?1:0)+'|'+(typeof MODE!=='undefined'?MODE:'');
  try{const t=guideTarget();if(t){const b=Math.round(Math.atan2(t.x-player.x,-(t.z-player.z))*180/Math.PI),d=Math.hypot(t.x-player.x,t.z-player.z);
    k+='|'+b+'|'+(d>12&&typeof moDist==='function'?moDist(d):'c');}}catch(e){k+='|?';}
  try{if(typeof MTR!=='undefined'&&MTR.beacon){const p=MTR.beacon.position;k+='|m'+Math.round(Math.atan2(p.x-player.x,-(p.z-player.z))*180/Math.PI);}}catch(e){}
  try{const n=performance.now();if(BQ.wt===undefined||n-BQ.wt>2000||BQ.wd){BQ.wt=n;BQ.wd=0;BQ.w=$('compass').clientWidth;}k+='|'+BQ.w;}catch(e){}return k;}   // v453: el ancho se mide cada 2 s o al cambiar la ventana, no en cada fotograma (leerlo tras tocar la página obliga a recalcularla)
try{addEventListener('resize',()=>{BQ.wd=1;});}catch(e){}
{const f0=drawCompass;drawCompass=function(){if(!bqOn())return f0.apply(this,arguments);const k=bqKey();if(k===BQ.k){BQ.skip++;return;}
  BQ.k=k;BQ.drawn++;try{if(typeof ILG!=='undefined')ILG.ct=1;}catch(e){}return f0.apply(this,arguments);};}
// la versión ligera de la gente antes en nivel bajo
try{if(!/[?&](bq|nuevo)=0/.test(location.search))PMD.D.bajo=20;}catch(e){}
function bqReport(){return 'Brújula quieta: '+(bqOn()?'sí':'no')+' · rehecha '+BQ.drawn+' veces, saltada '+BQ.skip+' · gente ligera desde '+(typeof PMD!=='undefined'?PMD.D.bajo:'?')+' m en nivel bajo';}
