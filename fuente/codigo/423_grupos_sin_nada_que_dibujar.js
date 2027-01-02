// ============================================================ IDEAS DE JUEGOS (15/12) · N3: LISTAS DE DIBUJO PREPARADAS (FUERA LOS GRUPOS SIN NADA QUE DIBUJAR)
// Los motores con mundos por casillas (los «draw lists» precocinados de los juegos de Insomniac, el «render proxy» de Unreal) no
// recorren cada imagen lo que ya saben que no se dibuja: guardan por casilla la lista de lo que sí. Aquí, medido sin pantalla en el
// Ágora: three.js recorre 11.085 objetos para decidir qué se ve y 4.678 están en 945 grupos de la escena que NO tienen nada que dibujar
// (todas sus piezas se han fundido en las casillas, en copias o en la versión lejana y quedan en una capa oculta, o están apagadas).
// Esos grupos se recorren enteros en cada imagen (y otra vez en el pase de sombras) para nada.
// Aquí: cada hijo de la escena se revisa por turnos (todos en unas 8 imágenes, y cada grupo ya vacío como mucho cada 8); los que no
// tienen nada que dibujar con la cámara del juego se apagan solo durante el dibujo de la escena principal (como 390). Cuando una
// pieza vuelve a su capa visible (se deshace una casilla: lySet), su grupo vuelve en esa misma imagen. ?gv=0 (o ?nuevo=0) lo apaga;
// GVV.off en marcha. Prefijo gvv.
const GVV={off:/[?&](gv|nuevo)=0/.test(location.search),D:new Set(),i:0,per:1800,hid:0,objs:0,f:0,woke:0,err:null};
// ¿hay algo que three.js dibujaría (o una luz que contaría)? n: objetos recorridos
let _gvvN=0;
function gvvLive(o,mask){_gvvN++;if(!o.visible)return false;if((o.layers.mask&mask)!==0&&(o.isMesh||o.isLight||o.isSprite||o.isPoints||o.isLine||o.isLOD||o.isImmediateRenderObject))return true;
  const ch=o.children;for(let i=0;i<ch.length;i++)if(gvvLive(ch[i],mask))return true;return false;}
function gvvTop(o){while(o&&o.parent&&o.parent!==scene)o=o.parent;return o&&o.parent===scene?o:null;}
// una pieza vuelve a verse: su grupo sale de la lista ya
if(typeof lySet==='function'){const f=lySet;lySet=function(m,bit,on){const r=f.apply(this,arguments);try{if(!on&&GVV.D.size){const t=gvvTop(m);if(t&&GVV.D.delete(t))GVV.woke++;}}catch(e){}return r;};}
function gvvScan(){const ch=scene.children,n=ch.length;if(!n)return;const mask=camera.layers.mask;_gvvN=0;
  // los ya vacíos: cada 8 imágenes todos
  if((GVV.f&7)===0)for(const c of GVV.D)if(c.parent!==scene||gvvLive(c,mask)){GVV.D.delete(c);if(c.__ux)unaVuelve(c);}
  // el resto, por turnos
  let k=0;while(k<GVV.per&&_gvvN<3000){GVV.i=(GVV.i+1)%n;k++;const c=ch[GVV.i];if(!c||!c.visible||GVV.D.has(c)||c.isLight||c.isCamera||!c.children.length)continue;
    if(!gvvLive(c,mask))GVV.D.add(c);}}
{const R=renderer.render;renderer.render=function(sc,cam){if(sc===scene&&cam===camera)UNA.on=unaOn(sc,cam);if(GVV.off||sc!==scene||cam!==camera)return R.apply(this,arguments);
  const H=[];try{GVV.f++;gvvScan();if(UNA.on)GVV.hid+=GVV.D.size;else for(const c of GVV.D)if(c.visible&&c.parent===scene){c.visible=false;H.push(c);}GVV.hid+=H.length;GVV.objs++;}catch(e){if(!GVV.err)GVV.err=String(e&&e.message||e).slice(0,120);}
  try{return R.apply(this,arguments);}finally{for(let i=0;i<H.length;i++)H[i].visible=true;}};}
function gvvReport(){const r='Grupos sin nada que dibujar (N3): '+(GVV.off?'no':'sí')+' · ahora '+GVV.D.size+' grupos fuera del recorrido'+(GVV.objs?' (de media '+Math.round(GVV.hid/GVV.objs)+' por imagen)':'')+' · devueltos al momento '+GVV.woke+(GVV.err?' · error: '+GVV.err:'');GVV.hid=GVV.objs=0;return r;}
