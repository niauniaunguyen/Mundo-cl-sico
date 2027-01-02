// ============================================================ CRÉDITOS Y LICENCIAS (27/12)
// Los datos están en fuente/creditos.json (construir.py los pone en el marcador y escribe también CREDITOS.md). Al añadir algo hecho por
// otra persona (un modelo, una textura, un sonido), se apunta allí. En el juego: biblioteca › Sobre el juego, y botón en la portada.
const CREDITOS='@@CREDITOS@@';
function crdCuerpo(){const D=CREDITOS,h=[];for(const[t,x]of D.licencia)h.push('<b>'+t+'.</b> '+x);
  for(const s of D.secciones){h.push('<b style="color:#e8a66a;font-size:1.1em">'+s.t+'</b>');for(const p of s.p)h.push(p);}return h;}
{const e={id:'creditos',cat:'Juego',title:'Créditos y licencias',body:crdCuerpo(),src:null};ESSAYS.push(e);if(typeof ROMA_ESSAYS!=='undefined')ROMA_ESSAYS.push(e);}
{const l=$('libStart');if(l){const b=document.createElement('button');b.id='credStart';b.className='ghost';b.textContent='Créditos';b.onclick=()=>openLibrary('e:creditos');l.after(b);}}
