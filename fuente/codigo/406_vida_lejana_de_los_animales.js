// ═══ L8 · Lógica de los animales y de los repasos periódicos según la distancia (v435) ═══
// Como en los juegos de mundo abierto («significance manager»): lo que está lejos se piensa menos a menudo, pero con el tiempo
// acumulado, así que no va más despacio. Tres partes:
//  1. faunaTick (052): cada animal se mueve cada 1/2/4/8 fotogramas según esté a menos de 30/70/130 m o más (antes: lejos de 90 m,
//     uno de cada tres, perdiendo tiempo).
//  2. Arbustos de detalle (203): el repaso de cada 0,6 s rehacía la copia aunque el jugador no se hubiera movido; ahora solo si se ha
//     movido más de 1,5 m o han pasado 5 repasos.
//  3. Rocas escaneadas (218): el recorrido de toda la escena cada 4 s se espacia (hasta ~30 s) mientras no encuentra nada nuevo, y
//     vuelve a 4 s en cuanto el jugador se aleja 150 m o cambia de modo.
// ?l8=0 lo quita todo.
const L8={fs:0,fd:0,ax:1e9,az:1e9,abN:0,abS:0,rx:1e9,rz:1e9,rm:null,rkSkip:0,rkLvl:0,rkS:0};
function l8On(){return !(typeof location!=='undefined'&&/[?&]l8=0/.test(location.search));}
if(typeof abTBTick==='function'){const f=abTBTick;abTBTick=function(){if(l8On()){const d=Math.hypot(player.x-L8.ax,player.z-L8.az);
  if(d<1.5&&L8.abN<5){L8.abN++;L8.abS++;return;}L8.ax=player.x;L8.az=player.z;L8.abN=0;}return f.apply(this,arguments);};}
if(typeof c21Rocks==='function'){const f=c21Rocks;c21Rocks=function(){if(!l8On())return f.apply(this,arguments);const mv=Math.hypot(player.x-L8.rx,player.z-L8.rz)>150||MODE!==L8.rm;
  if(!mv&&L8.rkSkip>0){L8.rkSkip--;L8.rkS++;return;}
  const n0=C21RK.n||0;f.apply(this,arguments);if((C21RK.n||0)===n0&&!mv){L8.rkLvl=Math.min(7,L8.rkLvl+1);}else L8.rkLvl=0;L8.rkSkip=L8.rkLvl;L8.rx=player.x;L8.rz=player.z;L8.rm=MODE;};}
function l8Report(){return 'L8 · animales pensados '+L8.fd+' · saltados '+L8.fs+' · arbustos sin rehacer '+L8.abS+' · repasos de rocas ahorrados '+L8.rkS+(l8On()?'':' · (quitado con ?l8=0)');}
// ═══ L9 · Menos basura en el bucle (v435) ═══
// Los juegos evitan crear objetos en cada fotograma (el recolector de basura del navegador para el juego unos milisegundos al limpiar).
//  · La rejilla de choques (002) usaba claves de texto («12,-7»): cada consulta de choque creaba cadenas nuevas. Ahora son números.
//  · Las figuras de Blender sueltas (268) creaban un vector nuevo por figura y fotograma; ahora comparten uno.
//  · Las piezas que se funden (320, L6) se transforman con cuentas directas, sin objetos intermedios por vértice.
function l9Report(){let k='';try{k=typeof ck(1,2);}catch(e){}return 'L9 · menos basura: claves de la rejilla de choques '+(k==='number'?'numéricas':'de texto')+' · un vector compartido para las figuras de Blender sueltas'+(typeof MEMF!=='undefined'&&MEMF.fast?' · '+MEMF.fast+' vértices fundidos con cuentas directas (L6) en '+Math.round(MEMF.ms)+' ms':'');}
