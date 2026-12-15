// ============================================================ IDEAS DE JUEGOS (15/12) · M10: MENOS VARIANTES DE SOMBREADOR Y COMPILAR SIN ESPERAR
// Los juegos grandes reducen las «permutaciones» de sombreador y compilan sin congelar la imagen. Medido aquí (Ágora, nivel bajo):
// 97 programas de Lambert, porque la misma pieza se compilaba con 10, 4, 3 y 14 luces de punto. La causa era un fallo de 380/003:
// la luz no elegida devolvía «visible = undefined», y three.js solo la descarta con «=== false»; así contaban TODAS las lámparas
// (y cada vez que cambiaba su número se recompilaba todo). Arreglado en 003: ahora cuentan siempre LMP.N (3, 4 o 6) y no cambian.
// Además, three.js (r128) pregunta a la tarjeta por el resultado de cada sombreador nada más crearlo (getProgramInfoLog): eso
// obliga a esperar a que termine de compilar, uno detrás de otro (3,9 s de 50 en el perfil de una carga). Fuera del modo #debug ya no
// se pregunta: el navegador compila en paralelo y solo se espera al usarlo. En #debug sigue igual (para ver los errores); ?se=1 lo
// fuerza siempre y ?se=0 lo quita también en #debug. Prefijo csw.
const CSW={on:false,err:null};
try{const q=location.search;CSW.on=/[?&]se=0/.test(q)||(!/[?&]se=1/.test(q)&&location.hash!=='#debug');
  if(CSW.on&&renderer.debug)renderer.debug.checkShaderErrors=false;}catch(e){CSW.err=String(e&&e.message||e).slice(0,140);}
function cswReport(){let n=0,pl=new Map();try{for(const p of renderer.info.programs){n++;const t=p.cacheKey.split(',');if(p.name==='MeshLambertMaterial')pl.set(t[52],(pl.get(t[52])||0)+1);}}catch(e){}
  return 'M10 sombreadores: '+(CSW.on?'compilan sin esperar':'se comprueban al compilar')+' · '+n+' programas · Lambert por luces de punto: '+[...pl].map(e=>e[0]+'→'+e[1]).join(', ')+' · M2 caché: '+(typeof ICACHE!=='undefined'?(ICACHE.hits+' relieves de la caché, '+(ICACHE.nHit||0)+' con normales guardadas'):'—')+(CSW.err?' · ERROR '+CSW.err:'');}
