// ============================================================ INFORME 28: DIBUJOS INTERNOS DIRECTOS A THREE.JS
// La prueba 28 (mini-PC, resolución 0,9) daba «decidir qué se ve» y casi todas las envolturas del dibujo DOS veces por imagen.
// Causa: con la resolución por debajo de 0,95, el escalado nítido (400, K6) pinta la lámina final con una segunda llamada que
// atravesaba las ~25 capas pensadas para la escena principal (oclusión, casillas, piezas diminutas, gente…), y varias trabajan
// sobre la escena aunque se dibuje otra cosa. 400 ya llama a three.js directamente. Aquí, la capa más externa: cualquier dibujo de
// OTRA escena hacia una imagen intermedia (fotos de figuras de 339, fotos de lo lejano de 402, retratos…) va directo a three.js,
// sin las capas. Lo que se dibuja en pantalla, o la escena principal (también en espejos o imágenes), sigue el camino de siempre.
// ?di=0 lo apaga. Prefijo dsd.
const DSD={off:/[?&](di|nuevo)=0/.test(location.search),n:0,esn:0};
{const R=renderer.render;renderer.render=function(sc,cam){
  if(!DSD.off&&sc!==scene&&renderer.getRenderTarget()!==null&&RLT.L[0]){DSD.n++;return RLT.L[0].fn.apply(this,arguments);}
  return R.apply(this,arguments);};}
function dsdReport(){return 'Dibujos internos directos: '+(DSD.off?'no (?di=0)':'sí')+' · '+DSD.n+' dibujos de otras escenas sin pasar por las capas · lámina del escalado nítido directa';}
