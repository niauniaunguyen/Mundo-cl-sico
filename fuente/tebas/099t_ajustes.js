// ============================================================ LOS AJUSTES DEL EQUIPO, TAMBIÉN EN TEBAS (v578)
// Hasta la v577, ACC salía vacío de 000z_huecos.js: Tebas no leía lo elegido en Atenas y Roma (modo ligero, nivel del equipo, tamaño y fuente
// del texto, contraste) e iba siempre en nivel alto y con sombras, también en los equipos modestos. Con las sombras encendidas se paran,
// además, los ahorros del dibujo (360, 362, 390, 399). accApply, accSave y accGpuWeak se copian del 099 (línea «copiar» de modulos.txt).
// ?aj=0 (o ?nuevo=0): como antes, sin leer los ajustes.
const ACC={},AJT={on:!/[?&](aj|nuevo)=0/.test(location.search)};
if(AJT.on){
  try{Object.assign(ACC,JSON.parse(localStorage.getItem('nostos-acc')||'{}'));}catch(e){}
  // quien entra en Tebas sin haber abierto antes los otros modos en este equipo (partida importada): las mismas dos miradas que el 099
  try{if(ACC.hwSeen===undefined){ACC.hwSeen=1;if((navigator.hardwareConcurrency||4)<=2||(navigator.deviceMemory||8)<=4){ACC.lite=true;ACC.liteHw=1;}localStorage.setItem('nostos-acc',JSON.stringify(ACC));}
    if(ACC.gpuSeen===undefined){ACC.gpuSeen=1;if(accGpuWeak(accGpuName())){ACC.gpuWeak=1;if(!ACC.tierSet){ACC.lite=true;ACC.liteHw=1;ACC.tier='bajo';}}localStorage.setItem('nostos-acc',JSON.stringify(ACC));}}catch(e){}
  accApply();setTimeout(()=>accApply(),1500);   // enseguida, para que nada nazca con sombras; y otra vez, ya con las capas de 189, 258 y 309
}
// ---------------------------------------------------------------- lo lejano: se saca de la escena y vuelve (113)
// El descarte por distancia estaba a medias: 274 sacaba lo lejano una vez, al bajar de nivel, pero sin cullTick (113) nadie lo devolvía, y al
// viajar faltaban edificios enteros (el templo de Abidos, la fortaleza de Buhen). También en los equipos lentos de antes: 274 mide la
// velocidad a los 15 s y baja el nivel. cullTick se copia del 113; aquí, lo que en aquel módulo va suelto. En nivel alto no se saca nada, como siempre.
{const A=scene.add.bind(scene),R=scene.remove.bind(scene);
  scene.remove=function(...a){for(const o of a){const e=CULL.idx.get(o);if(e){if(e.out)CULL.out--;e.gone=true;CULL.idx.delete(o);}}return R(...a);};
  scene.add=function(...a){for(const o of a){const e=CULL.idx.get(o);if(e&&e.out){e.out=false;CULL.out--;}}return A(...a);};}
{const f=cullTick;cullTick=function(){if(!CULL.out&&k9Tier()==='alto')return;return f.apply(this,arguments);};}
