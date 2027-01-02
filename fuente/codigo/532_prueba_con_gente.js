// ============================================================ PRUEBA CON GENTE (v554; análisis del 30/12, medida 4)  ·  solo con ?prueba=1
// Para sentar a alguien delante del juego 20 minutos y saber qué pasó sin preguntarle: abre el juego con ?prueba=1 y juega.
// Apunta en qué minuto llega a cada cosa, dónde se queda parado o atascado, a cuántos fotogramas va y qué ventanas cierra sin leer.
// A los 20 minutos (o con el botón) sale el informe: se copia o se descarga. No guarda nombres ni manda nada a ninguna parte.
// Guía: docs/prueba_con_gente.md. Prefijo prb. Prueba: prbInforme().
const PRB={on:/[?&]prueba=1/.test(location.search),L:[],h:{},fps:[],n:0,t:0,s:0,j:0,q:0,at:0,dl:0,fin:false,MAX:20*60};
const prbM=()=>{const s=Math.floor(PRB.j);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');};
const prbDon=()=>'('+Math.round(player.x)+', '+Math.round(player.z)+')';
function prbPon(t){PRB.L.push(prbM()+'  '+t);if(PRB.L.length>400)PRB.L.splice(200,1);}
function prbHito(k,t){if(PRB.h[k]!==undefined)return;PRB.h[k]=PRB.j;prbPon('✔ '+t);}
function prbMira(dt){const s=state;PRB.j+=dt;PRB.n++;PRB.t+=dt;
  if(PRB.t>=10){PRB.fps.push(PRB.n/PRB.t);PRB.n=0;PRB.t=0;}
  if(s.lleg&&s.lleg.done)prbHito('lle','Termina la llegada: '+({pan:'comparte el pan',guia:'pide que le enseñen la ciudad',fuera:'lo echa'}[s.lleg.el]||'la salta'));
  if((s.lessons||[]).length)prbHito('lec','Primera lección');if((s.places||[]).length)prbHito('lug','Primer lugar visitado');
  if(s.enm&&s.enm.n)prbHito('ayu','Primera ayuda a alguien');if(s.abr&&Object.keys(s.abr.f||{}).length)prbHito('rin','Primer rincón abierto');
  if(ACX.act)prbHito('a_'+ACX.act.id,'Empieza una actividad: '+ACX.act.id);if(ui==='map')prbHito('map','Abre el plano');if(ui==='gmenu')prbHito('men','Abre el menú');
  if(typeof corN==='function')for(let i=1;i<=corN();i++)prbHito('n'+i,'Nudo '+i+' suelto');
  // parado y atascado
  const p=[player.x,player.z],an=PRB.p||p;PRB.p=p;const mv=Math.hypot(p[0]-an[0],p[1]-an[1]),te=ui==='play'&&['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown'].some(k=>keys[k]);
  if(ui==='play'&&mv<0.002&&!te&&!document.hidden){PRB.q+=dt;if(PRB.q>25&&!PRB.qa){PRB.qa=1;prbPon('… Se queda parado más de 25 s en '+prbDon());}}else{PRB.q=0;PRB.qa=0;}
  if(te&&mv<0.004){PRB.at+=dt;if(PRB.at>4&&!PRB.aa){PRB.aa=1;prbPon('! Anda sin avanzar 4 s en '+prbDon());}}else if(mv>0.01){PRB.at=0;PRB.aa=0;}
  // ventanas cerradas antes de poder leerlas
  const d=$('dialog');if(d&&!d.hidden){PRB.dl+=dt;PRB.dt=PRB.dt||($('dName')||{}).textContent||'';PRB.dc=Math.max(PRB.dc||0,(($('dBody')||{}).textContent||'').length);}else if(PRB.dl){if(PRB.dl<PRB.dc/45&&PRB.dc>140)prbPon('  Cierra «'+PRB.dt+'» en '+PRB.dl.toFixed(1)+' s ('+PRB.dc+' letras)');PRB.dl=0;PRB.dc=0;PRB.dt='';}
  if(PRB.j>PRB.MAX&&!PRB.fin&&ui==='play'&&!ACX.act){PRB.fin=true;prbVer();}}
function prbInforme(){const F=PRB.fps.slice().sort((a,b)=>a-b),q=k=>F.length?F[Math.min(F.length-1,Math.floor(F.length*k))].toFixed(0):'—',c=k=>PRB.L.filter(l=>l.includes(k)).length;let g='';try{const x=renderer.getContext(),e=x.getExtension('WEBGL_debug_renderer_info');g=e?x.getParameter(e.UNMASKED_RENDERER_WEBGL):'';}catch(e){}
  return['NÓSTOS · prueba de '+prbM()+' minutos · modo '+MODE,'Pantalla '+innerWidth+' × '+innerHeight+' · '+(ACC.lite?'modo ligero':'modo normal')+' · '+g,
    'Fotogramas por segundo: normal '+q(0.5)+' · en los peores ratos '+q(0.1),'Lecciones '+(state.lessons||[]).length+' · lugares '+(state.places||[]).length+' · ayudas '+((state.enm&&state.enm.n)||0)+(typeof corN==='function'?' · nudos '+corN():''),
    'Parado '+c('Se queda parado')+' veces · atascado '+c('Anda sin avanzar')+' · ventanas sin leer '+c('  Cierra «'),'',...PRB.L].join('\n');}
function prbVer(){const t=prbInforme();const o=document.createElement('div');o.id='prbV';o.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(14,10,7,.93);color:#f1e8d8;padding:24px;overflow:auto;font:15px/1.5 Alegreya,Georgia,serif';releasePointer();
  o.innerHTML='<h2 style="font-weight:400;margin:0 0 6px">Gracias por jugar</h2><p>Este es el registro de la prueba. No lleva tu nombre ni se envía a ningún sitio.</p><p><button id="prbC">Copiar</button> <button id="prbD">Descargar</button> <button id="prbS">Seguir jugando</button></p><pre style="white-space:pre-wrap;user-select:text"></pre>';o.querySelector('pre').textContent=t;document.body.appendChild(o);
  $('prbC').onclick=()=>{try{navigator.clipboard.writeText(t).then(()=>{$('prbC').textContent='Copiado';},()=>{$('prbC').textContent='Selecciona el texto y cópialo';});}catch(e){$('prbC').textContent='Selecciona el texto y cópialo';}};
  $('prbD').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.download='prueba_nostos_'+MODE+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);};$('prbS').onclick=()=>o.remove();}
if(PRB.on){gfHook('532_prueba_con_gente',function(dt){if(!state||ui==='start')return;try{prbMira(Math.min(dt,0.5));}catch(e){if(!PRB.err){PRB.err=1;console.warn('prueba',e);}}});
  const b=document.createElement('button');b.textContent='Terminar la prueba';b.style.cssText='position:fixed;left:10px;bottom:8px;z-index:60;font-size:11px;padding:3px 9px;opacity:.55';b.onclick=()=>{b.blur();if(state)prbVer();};document.body.appendChild(b);}
