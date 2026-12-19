// ============================================================ PLAN «COMO SKYRIM» · FASE 5 (13/12): CAPAS DEL DIBUJO SOLO CUANDO HACEN FALTA
// En el informe 24 (Ágora, nivel bajo), además de three.js, las capas propias que más costaban por imagen eran: 293 tapado (3,5-7 ms;
// ahora 384), 291 detalle por distancia (~2,9 ms, siempre igual), 362 casillas (~1,6), 372 diminutas (~1,1-1,7) y 228 pies (~1-1,7).
// Lo que hacen 291 y 228 depende de dónde está la cámara: si la cámara no se mueve, el resultado de la imagen anterior sigue valiendo.
//  · 291 (dcPre: qué piezas pequeñas se apartan por distancia, qué grupos instanciados caen fuera de la vista): con la cámara quieta,
//    una imagen de cada CPT.k (4). Al moverse, en cada imagen, como antes.
//  · 228 (pies en el suelo, 40 personas por imagen): en el nivel bajo, una imagen de cada dos (con el tiempo de las dos), igual que
//    hacen muchos juegos con la animación de lo que no está en primer plano.
// ?ct=0 (o ?nuevo=0) lo apaga; CPT.off=true en marcha también (prueba alterna). Prefijo cpt2 (cpt ya es de 369).
const CPT2={url:/[?&](ct|nuevo)=0/.test(location.search),off:false,k:4,n:0,skipDc:0,runDc:0,skipPies:0,runPies:0,pdt:0};
function cpt2On(){return !CPT2.url&&!CPT2.off;}
{const f=dcPre;dcPre=function(){if(!cpt2On())return f.apply(this,arguments);
  let still=false;try{still=typeof camQuieta==='function'&&camQuieta();}catch(e){}
  if(still&&(++CPT2.n%CPT2.k)!==0){CPT2.skipDc++;return;}CPT2.runDc++;return f.apply(this,arguments);};}
{const f=piesTick;let odd=false;piesTick=function(dt){if(!cpt2On())return f.apply(this,arguments);let t='alto';try{t=k9Tier();}catch(e){}
  if(t!=='bajo'){CPT2.pdt=0;return f.apply(this,arguments);}
  odd=!odd;CPT2.pdt+=dt||0;if(odd){CPT2.skipPies++;return;}const d=Math.min(0.1,CPT2.pdt);CPT2.pdt=0;CPT2.runPies++;return f.call(this,d);};}
function cpt2Report(){const a=CPT2.skipDc+CPT2.runDc,b=CPT2.skipPies+CPT2.runPies;
  return 'Capas por turnos: '+(CPT2.url?'no':CPT2.off?'apagadas':'sí')+' · detalle por distancia (291) saltado '+CPT2.skipDc+' de '+a+' veces con la cámara quieta · pies en el suelo (228) '+CPT2.skipPies+' de '+b;}
