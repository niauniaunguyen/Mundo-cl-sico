// ============================================================ TEBAS, LA TERCERA ÉPOCA: SU TARJETA Y SU CANDADO
// Tebas (año 30 de Ramsés II, hacia el 1250 a.C.) tiene su propio paquete de código (fuente/tebas): se entra recargando con ?modo=tebas.
// Se abre al completar Atenas o Roma: los diez capítulos de la Historia, o la decisión del regreso (volver o quedarse) en el modo Libre.
// Cuentan las partidas de antes. En clase, el docente puede abrirla en su ordenador desde el modo profesor (nostos-tebas).
//   obra: mientras se construye, la tarjeta se ve pero no se entra; ?obra=1 (o #debug) deja mirar cómo va.
const TEB={obra:true};
function tebHecho(raw){const s=savLee(raw);return !!s&&((s.story&&+s.story.done>=10)||!!(s.fx&&s.fx.nostos));}
function tebAbierta(){if(savGet('nostos-tebas')==='1')return true;
  for(const m of['atenas','roma'])for(const k of['','-historia'])if(tebHecho(savGet(EPOCAS[m][0]+k)))return true;return false;}
const tebMirar=()=>location.hash==='#debug'||/[?&]obra=1/.test(location.search);
const tebPuede=()=>tebMirar()||(!TEB.obra&&tebAbierta());
function tebTarjeta(){const b=document.querySelector('.mcard.tebas');if(!b)return;const p=tebPuede(),s=b.querySelector('.mlock');b.classList.toggle('cerrada',!p);b.setAttribute('aria-disabled',p?'false':'true');
  if(s){s.hidden=p;s.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><span>'+
    (TEB.obra?(tebAbierta()?'En construcción. Ya la has ganado: podrás entrar en cuanto esté terminada.':'En construcción. Se abrirá al completar Atenas o Roma.'):'Se abre al completar Atenas o Roma: los diez capítulos de la Historia, o la decisión del regreso en el modo Libre.')+'</span>';}}
function tebEntra(){if(!tebPuede()){const s=document.querySelector('.mcard.tebas .mlock');if(s){s.classList.remove('avisa');void s.offsetWidth;s.classList.add('avisa');}return;}
  const u=new URLSearchParams(location.search);u.set('modo','tebas');location.href=location.pathname+'?'+u+location.hash;}
if(MODE!=='tebas'){tebTarjeta();
  if(typeof profeOpen==='function'){const f=profeOpen;profeOpen=function(){f.apply(this,arguments);if(TEB.obra)return;try{const A=$('profeA');if(!A||!PROFE.ok)return;const x=document.createElement('button'),t=()=>{x.textContent=savGet('nostos-tebas')==='1'?'Tebas está abierta: cerrarla':'Abrir Tebas en este ordenador';};t();
    x.onclick=()=>{try{if(savGet('nostos-tebas')==='1')localStorage.removeItem('nostos-tebas');else localStorage.setItem('nostos-tebas','1');}catch(e){}t();tebTarjeta();};A.appendChild(x);}catch(e){}};}}
