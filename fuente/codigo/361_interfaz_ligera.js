// ============================================================ PLAN DE 30 FPS · FASE 2: INTERFAZ LIGERA
// Informe 19 (mini-PC, Ágora): con la interfaz oculta, 6,9 → 9,9 imágenes/s, casi todo fuera del bucle (el navegador componiendo la
// interfaz encima del lienzo 3D). Lo que más trabajo da al navegador en cada imagen: los iconos con sombra (filter: drop-shadow, que
// se vuelve a calcular cada vez que algo se repinta), el minimapa con sombra (se redibuja 10 veces por segundo), el botón del
// mensajero latiendo sin parar con cinco sombras y la brújula (se rehace 20 veces por segundo). En los niveles bajo y medio: sin
// sombras ni desenfoques en la interfaz, sin latidos infinitos, brújula 10 veces por segundo y minimapa 5. ?hl=0 (o ?nuevo=0) lo
// deja como antes. Prefijo il, objeto ILG (hl y HL ya existen). ILG.noMini / ILG.noComp sirven a la prueba de rendimiento para medir cada pieza.
const ILG={on:0,n:29,noMini:0,noComp:0,ct:0,mt:0};
function ilOn(){if(ILG.force)return true;if(ILG.off)return false;let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto'&&!/[?&](hl|nuevo)=0/.test(location.search);}
try{const st=document.createElement('style');st.textContent=
  'body.hlite *,body.hlite *::before,body.hlite *::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important}'+
  'body.hlite svg,body.hlite canvas:not(#c),body.hlite .ic{filter:none!important}'+
  'body.hlite #msgBtn svg{filter:drop-shadow(0 0 2px #ffd23a)!important}'+   // el mensajero se sigue viendo, con un solo contorno
  'body.hlite #msgBtn.new svg,body.hlite #msgBtn.new .dot{animation:none!important}';
  document.head.appendChild(st);}catch(e){}
function ilApply(){const on=ilOn()?1:0;if(on!==ILG.on){ILG.on=on;try{document.body.classList.toggle('hlite',!!on);}catch(e){}}}
// la brújula y el minimapa a menos ritmo (el bucle los llama cada 0,05 y 0,1 s; aquí se deja pasar una de cada dos)
{const f0=drawCompass;drawCompass=function(){if(ILG.noComp)return;if(ILG.on&&(ILG.ct^=1))return;return f0.apply(this,arguments);};}
{const f0=drawMini;drawMini=function(){if(ILG.noMini)return;if(ILG.on&&(ILG.mt^=1))return;return f0.apply(this,arguments);};}
gfHook('361_interfaz_ligera',()=>{if(++ILG.n>=30){ILG.n=0;ilApply();}});
function ilReport(){return 'Interfaz ligera: '+(ILG.on?'sí (sin sombras ni latidos; brújula y minimapa a la mitad de ritmo)':'no');}
