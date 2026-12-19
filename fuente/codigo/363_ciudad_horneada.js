// ============================================================ PLAN DE 30 FPS · FASE 2: LA CIUDAD HORNEADA
// Pedido (9/12): «hornear la ciudad», juntar lo quieto en menos piezas. Medido sin pantalla en el Ágora: de las ~300-350 llamadas de
// casas y muros instanciados, ~150 son de 005 (CHUNKS) y se pueden fundir (Lambert opaco, sin vegetación); van en ~30 materiales y
// ~90-115 pares casilla de 420 m × material. Lo demás son las casas detalladas de 264 (cambian al acercarte), vegetación (el viento),
// transparentes y las piezas pesadas que 311 reparte: no se tocan. 353 ya sabía fundir, pero en zonas de 1.260 m: al juntar 3×3
// casillas se perdía el descarte por la vista de cada casilla y subían los triángulos (informes 12 y 17), y producía cuñas negras en
// las Intel (índices fuera de rango, arreglado en v407 con zfIdxOk). Aquí, en los niveles bajo y medio: 353 encendido por defecto con
// zonas del mismo tamaño que las casillas de 005 (420 m: se descarta igual que antes y los triángulos no cambian; solo baja el número
// de llamadas) y hasta 650 m del jugador; tope de 2,5 millones de vértices fundidos. Y 358 deja de mandar a dibujar lo que mide menos
// de 2 píxeles de radio a más de 25 m (antes 0,75, apagado). ?zf=0 / ?ps=0 (o ?nuevo=0) lo apagan; ?zf=1 sigue forzándolo.
// Prefijo hc, objeto HC.
const HC={vmax:2500000};
if(!/[?&]zfs=/.test(location.search))ZF.S=420;
ZF.NEAR=650;ZF.FAR=900;
zfOn=function(){if(HC.off)return false;if(/[?&]zf=1/.test(location.search))return true;let t='alto';try{t=k9Tier();}catch(e){}if(t==='alto'||/[?&](zf|nuevo)=0/.test(location.search))return false;
  return ZF.verts<HC.vmax||ZF.cells.size>0;};
// el tope: no se empiezan zonas nuevas si ya hay muchos vértices fundidos
{const f=zfTick;zfTick=function(dt){if(ZF.verts>=HC.vmax&&!ZF.job)ZF.t=performance.now()+1500;return f.apply(this,arguments);};}
gfHook('363_ciudad_horneada',function(){try{let t='alto';try{t=k9Tier();}catch(e){}const want=(t!=='alto'&&!/[?&](ps|nuevo)=0/.test(location.search))?2:0;if(PSL.px!==want){PSL.px=want;pslInstall();}}catch(e){}});
function hcReport(){return 'Ciudad horneada: '+(zfOn()?'sí':'no')+' (zonas de '+ZF.S+' m hasta '+ZF.NEAR+' m) · '+zfReport()+' · piezas de menos de '+PSL.px+' píxeles sin dibujar: '+PSL.last;}
