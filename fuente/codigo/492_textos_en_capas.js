// ============================================================ INFORME «DE BIEN A EXCELENTE», MEDIDA 9 (22/12): TEXTOS EN CAPAS
// Muchas estelas tienen cuatro o cinco frases: bien escritas, pero largas para leerlas de pie en mitad de una calle. Ahora, al leer una
// estela larga, primero se ve la frase de entrada (lo esencial); debajo, «Leer más» abre el resto del texto, igual que antes, y al
// final la fuente (la misma que ya salía en la biblioteca). La voz (🔊 y la lectura automática) lee lo que está a la vista: primero la
// frase de entrada, y todo si se ha abierto. Las estelas cortas, o con formato dentro, se quedan como estaban.
// Se cuenta cuántas veces se abre «Leer más» (state.tc), para saber si funciona. Ajustes → «Estelas: primero lo esencial / texto
// completo». ?tc=0 lo apaga. Prefijo tc.
const TC={on:!/[?&]tc=0/.test(location.search),min:220,err:null};
function tcFull(){try{return localStorage.getItem('nostos-tc')==='completo';}catch(e){return false;}}
const TC_ABBR=/(?:^|[\s(])(?:[a-zA-ZÁÉÍÓÚÑ]|a\.C|d\.C|s|ss|St|Sta|cf|p|pp|vol|núm|n\.º|etc|Sr|Sra|aprox)$/;
// la primera frase: corta en un punto (o ! ?) seguido de espacio y mayúscula, salvo abreviaturas e iniciales;
// tras «a.C.» o «d.C.» solo corta si ya hay una frase de cierta longitud
function tcSplit(t){const re=/([.!?…»])(\s+)(?=[A-ZÁÉÍÓÚÑ¿¡«])/g;let m;
  while((m=re.exec(t))){const end=m.index+1,head=t.slice(0,end),pre=t.slice(0,m.index);
    if(m[1]==='.'){if(/\b[ad]\.C$/.test(pre)){if(head.length<60)continue;}else if(TC_ABBR.test(pre))continue;}
    if(head.length<25)continue;return [head,t.slice(end+m[2].length)];}
  return null;}
function tcZ(){if(!state.tc||typeof state.tc!=='object')state.tc={shown:0,more:0};return state.tc;}
function tcLayer(pl){const B=$('dBody');if(!B||!pl||!pl.text)return;const p=B.querySelector('p');if(!p||p.innerHTML!==pl.text)return;
  const t=pl.text;if(t.length<TC.min||t.indexOf('<')>=0)return;const sp=tcSplit(t);if(!sp||sp[1].length<60)return;
  let src='';try{const sr=typeof PSRC!=='undefined'?PSRC[pl.id]:null;src=sr?[].concat(sr.a||[],sr.m||[]).join(' · '):'';}catch(e){}
  const full=tcFull(),z=tcZ();z.shown++;
  const lead=document.createElement('p');lead.className='tcLead';lead.style.cssText='font-size:1.06em';lead.textContent=sp[0];
  const more=document.createElement('div');more.className='tcMore';more.style.display=full?'':'none';
  const rest=document.createElement('p');rest.textContent=sp[1];more.appendChild(rest);
  if(src){const s=document.createElement('p');s.className='sub';s.textContent='Fuente: '+src;more.appendChild(s);}
  const btn=document.createElement('button');btn.type='button';btn.className='tcBtn';
  btn.style.cssText='background:transparent;border:1px solid #6a4a30;border-radius:8px;color:#e8b06a;cursor:pointer;padding:3px 12px;margin:2px 0 8px;font:inherit;font-size:.92em';
  const lab=()=>{btn.textContent=more.style.display==='none'?'Leer más ▾':'Leer menos ▴';btn.setAttribute('aria-expanded',more.style.display==='none'?'false':'true');};lab();
  btn.onclick=e=>{e.stopPropagation();const open=more.style.display==='none';more.style.display=open?'':'none';lab();if(open){z.more++;try{save();}catch(x){}try{if(typeof ACC!=='undefined'&&ACC.auto)accSpeak(rest.textContent);}catch(x){}}};
  p.replaceWith(lead);lead.after(more);more.after(btn);}
if(TC.on){const f=readSign;readSign=function(s){const r=f.apply(this,arguments);try{tcLayer(s&&s.data);}catch(e){TC.err=String(e&&e.message||e).slice(0,100);}return r;};
  // «+» abre o cierra el resto con el teclado
  window.addEventListener('keydown',e=>{if(e.key!=='+'||ui!=='dialog')return;const b=document.querySelector('#dBody .tcBtn');if(b){e.preventDefault();b.click();}});
  {const f=gmDo;gmDo=function(k){if(k==='tc'){try{localStorage.setItem('nostos-tc',tcFull()?'esencial':'completo');}catch(e){}try{gmRender();}catch(e){}return;}return f.apply(this,arguments);};}}
function tcLabel(){return 'Estelas: '+(!TC.on?'texto completo (?tc=0)':tcFull()?'texto completo':'primero lo esencial');}
function tcReport(){if(!TC.on)return 'Textos en capas: apagado (?tc=0)';const z=state&&state.tc;
  return 'Textos en capas: '+(z?z.shown+' estelas en capas, «leer más» '+z.more+' veces':'sin estelas leídas')+(TC.err?' · error: '+TC.err:'');}
