// ============================================================ EL TECLADO (v516): un solo oyente y una lista de acciones por niveles
// Antes había unos 80 oyentes de teclado repartidos por el código, y quién se quedaba una tecla dependía del orden de carga de los archivos.
// tecla(id, nivel, 'keydown'|'keyup', función(e) [, true]) apunta una acción; teclaFuera('keydown', función) la quita.
//   · Van de mayor a menor nivel. La que llama a e.stopPropagation() (o stopImmediatePropagation) se queda la tecla: no llega a ninguna otra.
//   · Con «true» se mira antes que los campos de texto y los botones; sin él, después.
//   · Mientras se escribe en un campo de texto solo la reciben los niveles 80 o más (ventanas) y 'juego', que mira él mismo dónde está el foco.
// Niveles: 200 observar · 110 vuelo jugable · 100 elegir tecla (Accesibilidad) · 95 tarjetas · 90 pantallas completas · 80 ventanas
//          75-70 cuadros con números, minijuegos y siringa · 65-60 leyendas y modos en curso (foto, mirador, decorar, trabajo) · 45-40 lo que tienes al lado
//          30 menú (Tab, Esc) · 25-20 atajos sueltos · 10 el juego (042) · 5 listas
// Los campos de texto siguen poniendo su propio oyente en el campo. comprobar.js falla si otro archivo escucha el teclado de toda la página.
const TEC={L:{},err:0};
function tecEscribe(e){const t=e.target;return !!(t&&(t.isContentEditable||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||(t.tagName==='INPUT'&&!/^(checkbox|radio|button|range)$/.test(t.type))));}
function tecla(id,nivel,tipo,fn,o){const antes=o===true,k=tipo+(antes?'1':'0'),L=(TEC.L[k]||[]).slice();if(L.some(a=>a.fn===fn))return fn;let i=L.length;while(i>0&&L[i-1].nivel<nivel)i--;L.splice(i,0,{id,nivel,fn,una:!!(o&&o.once)});TEC.L[k]=L;return fn;}   // la lista se copia: se puede apuntar o quitar mientras se reparte
function teclaFuera(tipo,fn){for(const a of['1','0']){const k=tipo+a;if(TEC.L[k])TEC.L[k]=TEC.L[k].filter(q=>q.fn!==fn);}}
function tecReparte(e,k){const L=TEC.L[k];if(!L||!L.length)return;const esc=e.type==='keydown'&&tecEscribe(e);
  for(const a of L){if(esc&&a.nivel<80&&a.id!=='juego')continue;if(!TEC.L[k].includes(a))continue;if(a.una)teclaFuera(e.type,a.fn);
    try{a.fn(e);}catch(x){TEC.err++;setTimeout(()=>{throw x;});}
    if(e.cancelBubble)return;}}
for(const t of['keydown','keyup']){window.addEventListener(t,e=>tecReparte(e,t+'1'),true);window.addEventListener(t,e=>tecReparte(e,t+'0'));}
// Esc cierra la ventana de encima, sea la que sea (antes cada ventana lo repetía por su cuenta y muchas no lo tenían). Si su botón de cerrar está oculto, no se puede cerrar
tecla('cerrar-ventana',81,'keydown',e=>{if(e.code!=='Escape'||e.repeat||ui==='dialog')return;const X=[...document.querySelectorAll('.eduX,.cdcX')].filter(b=>b.isConnected&&(b.hidden||b.offsetParent!==null));if(!X.length)return;
  e.preventDefault();e.stopPropagation();const x=X[X.length-1];if(!x.hidden)x.click();},true);
