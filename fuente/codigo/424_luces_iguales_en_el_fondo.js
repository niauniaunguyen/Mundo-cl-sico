// ============================================================ TANDA N (15/12) · LAS MISMAS LUCES EN EL FONDO LEJANO QUE EN LA IMAGEN
// Encontrado con el muestreo de memoria de N9 (sin pantalla, Ágora, nivel bajo): three.js volvía a preparar ~25 materiales por imagen
// (getParameters, la clave del programa como texto, onBeforeCompile…: ~1 MB de basura por imagen y trabajo de procesador en «dibujar»).
// La causa: three.js guarda, por escena, un «estado de luces» con su número de versión; si dos dibujos seguidos de la misma escena tienen
// distinto número de luces, la versión cambia y TODOS los materiales iluminados se rehacen en el dibujo siguiente. El fondo lejano (404)
// dibuja la escena principal por trozos con sus propias luces: contaba también las lámparas de otras escenas (interiores, sueños: su
// «visible» dice que sí, 003) y le faltaban las lámparas elegidas después de empezar. Así alternaban 4 y 8 luces de punto (y de paso
// existían 18 programas de Lambert con 8 luces que no hacían falta).
// Ahora el fondo cuenta exactamente las mismas: las de la escena principal (su lista se renueva en cada trozo) y ninguna de otra escena.
// Además se mide, en la prueba, cuántas veces por imagen three.js vuelve a preparar un material. ?lv=0 (o ?nuevo=0) lo deja como antes.
// Prefijo lsv.
const LSV={off:/[?&](lv|nuevo)=0/.test(location.search),pt:0,f0:0,n0:0,err:null};
function lsvRoot(o){while(o.parent)o=o.parent;return o;}
if(typeof fljVis==='function'){const f=fljVis;fljVis=function(o){if(!LSV.off&&o&&o.isLight&&lsvRoot(o)!==scene)return false;return f.apply(this,arguments);};}
if(typeof fljSlice==='function'){const f=fljSlice;fljSlice=function(){try{const B=FLJ.back;if(!LSV.off&&B&&B.lights){const L=B.lights;L.length=0;
    /* (v569) la lista de luces de la escena se rehace una de cada 20 imágenes o si cambia mucho el número de hijos: recorrer los ~10.000 en cada una dejaba 115 KB de basura */const ch=scene.children;if(!LSV.lc||--LSV.lf<=0||Math.abs(ch.length-LSV.ln)>8){LSV.lf=20;LSV.ln=ch.length;LSV.lc=[];for(let i=0,n=ch.length;i<n;i++)if(ch[i].isLight)LSV.lc.push(ch[i]);}for(const o of LSV.lc)if(o.parent===scene)L.push(o);try{LMP.all.forEach(l=>{if(l.parent&&l.parent!==scene)L.push(l);});}catch(e){}}}catch(e){if(!LSV.err)LSV.err=String(e&&e.message||e).slice(0,120);}
  return f.apply(this,arguments);};}
// cuántas veces se prepara un material (three.js pide su clave de programa cada vez)
{const f=THREE.Material.prototype.customProgramCacheKey;THREE.Material.prototype.customProgramCacheKey=function(){LSV.pt++;return f.call(this);};}
function lsvReport(){let fr=0;try{fr=renderer.info.render.frame;}catch(e){}const n=LSV.pt-LSV.n0,df=fr-LSV.f0;LSV.n0=LSV.pt;LSV.f0=fr;
  return 'Luces iguales en el fondo lejano: '+(LSV.off?'no':'sí')+(df>0?' · three.js volvió a preparar '+(n/df).toFixed(1)+' materiales por imagen':'')+(LSV.err?' · error: '+LSV.err:'');}
