// ============================================================ IDEAS DE JUEGOS (13/12) · J5: LA VISIBILIDAD, PRECALCULADA Y GUARDADA
// Half-Life 2 y el motor Source (vvis) calculan al construir el mapa qué zonas pueden verse desde cada zona (PVS); Fallout 4 y Horizon
// hacen algo parecido. 384 lo aprendía jugando: cada «sitio de vista» (casilla de 16 m de la cámara × 8 rumbos) recuerda qué celdas de
// 293 quedaron tapadas, pero solo durante la partida y solo después de pasar por allí. En el informe 27 fue el cambio que más ayudó
// (+10 ms en el Ágora, +24 en la puerta Hálade). Aquí:
//  (1) una tabla precalculada al construir el juego (VSEED, generada sin pantalla recorriendo los sitios de la prueba de rendimiento
//      en los 8 rumbos: herramientas/pruebas/visibilidad_semilla.js) para los destinos principales de cada modo;
//  (2) lo que se aprende jugando se guarda en el navegador (como mucho VSV.max sitios por modo) y se carga en la siguiente partida.
// Las celdas de 293 se nombran por su casilla del mundo (no cambian de una partida a otra); las que no existan se ignoran. Como en 384,
// nada se oculta sin que la gráfica lo confirme en esa imagen: si la tabla se equivoca, solo se pregunta antes.
// ?vg=0 (o ?nuevo=0) lo apaga. Prefijo vsv.
const VSEED={};
const VSV={off:/[?&](vg|nuevo)=0/.test(location.search),keys:new Map(),max:1500,load:0,seed:0,used:0,near:0,saved:0,t:0,err:null,ls:null};
function vsvOn(){return !VSV.off&&typeof VRC!=='undefined'&&visOn();}
function vsvLS(){return 'nostos_vis_'+(typeof MODE!=='undefined'?MODE:'atenas');}
function vsvLoad(){if(VSV.ls===vsvLS())return;VSV.ls=vsvLS();VSV.keys.clear();VSV.seed=0;VSV.load=0;
  try{const S=VSEED[typeof MODE!=='undefined'?MODE:'atenas'];if(S)for(const k in S){VSV.keys.set(k,S[k]);VSV.seed++;}}catch(e){}
  try{const t=localStorage.getItem(VSV.ls);if(t){const o=JSON.parse(t);for(const k in o){const a=VSV.keys.get(k),b=o[k];VSV.keys.set(k,a?[...new Set(a.concat(b))]:b);VSV.load++;}}}catch(e){}}
function vsvSave(){if(!vsvOn())return;try{vsvLoad();
  for(const[k,L]of VRC.mem){const ks=[];for(const C of L)if(C&&C.k&&C.k[0]!=='z')ks.push(C.k);if(ks.length)VSV.keys.set(k,ks);}
  // lo aprendido en esta partida va al final (lo más nuevo se queda si hay que recortar)
  let E=[...VSV.keys];if(E.length>VSV.max)E=E.slice(E.length-VSV.max);const o={};for(const[k,v]of E)o[k]=v;
  localStorage.setItem(VSV.ls,JSON.stringify(o));VSV.saved++;}catch(e){if(!VSV.err)VSV.err=String(e&&e.message||e).slice(0,120);}}
// la tabla solo tiene las casillas por donde pasó el generador: si falta la exacta, sirve la vecina (mismo rumbo y altura; hasta ±2 casillas
// de 16 m). Es solo una pista: nada se oculta sin que la gráfica lo confirme.
function vsvFind(k){let ks=VSV.keys.get(k);if(ks)return ks;const a=k.split(','),x=+a[0],z=+a[1];let best=null,bd=99;
  for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){const d=dx*dx+dz*dz;if(!d||d>bd)continue;const L=VSV.keys.get((x+dx)+','+(z+dz)+','+a[2]+','+a[3]);if(L&&(d<bd||L.length>best.length)){best=L;bd=d;}}
  if(best)VSV.near++;return best;}
// al llegar a un sitio de vista que esta partida no conoce, se le da lo que dice la tabla
{const f=visSwitch;visSwitch=function(k){try{if(vsvOn()&&!VRC.mem.has(k)){vsvLoad();const ks=vsvFind(k);if(ks){const L=[];for(const c of ks){const C=OQ.cells.get(c);if(C)L.push(C);}if(L.length){VRC.mem.set(k,L);VSV.used++;}}}}catch(e){if(!VSV.err)VSV.err=String(e&&e.message||e).slice(0,120);}
  return f.apply(this,arguments);};}
gfHook('391_visibilidad_guardada',function(dt){if(!vsvOn())return;VSV.t+=dt;if(VSV.t>60){VSV.t=0;vsvSave();}});
try{addEventListener('pagehide',()=>{try{vsvSave();}catch(e){}});}catch(e){}
function vsvReport(){return 'Visibilidad guardada: '+(vsvOn()?'sí':'no')+' · tabla de partida '+VSV.seed+' sitios, guardados de otras partidas '+VSV.load+' · usados al llegar '+VSV.used+' ('+VSV.near+' de una casilla vecina)'+' · guardada '+VSV.saved+' veces'+(VSV.err?' · error: '+VSV.err:'');}
// para generar la tabla de partida (herramientas/pruebas/visibilidad_semilla.js)
function vsvDump(){const o={};for(const[k,L]of VRC.mem){const ks=[];for(const C of L)if(C&&C.k&&C.k[0]!=='z')ks.push(C.k);if(ks.length)o[k]=ks;}return JSON.stringify(o);}
