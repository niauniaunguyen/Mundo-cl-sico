// ============================================================ LOS CABOS SUELTOS (03/01) · medida 1: unir lo que ya existe · los tres modos
// Cuevas, confines, esferas y personajes eran piezas sueltas. Un «cabo» las ata: alguien de la ciudad tiene una pregunta que no sabe contestar,
// y lo que hace falta para contestarla está repartido. Cada cosa encontrada dice a quién le importa y dónde está la siguiente.
//  · Se empieza por cualquier lado: hablando con la persona o encontrando antes una de las cosas (lo ya visto en la partida cuenta).
//  · Al volver, se contesta con lo visto. Dos respuestas valen, cada una con su final; la tercera la desmiente algo que llevas encima, y se dice cuál.
//  · Quien queda contento manda a ver a otra persona, que tiene su propia pregunta. Cuatro por modo: 552b (Atenas y Roma) y 552t (Tebas).
// Aquí no se guarda lo encontrado: se lee de las cuevas (state.cva.ob) y de los sueños (state.seen). Solo se guarda qué cabos hay abiertos y cómo acabaron.
// Las preguntas y las charlas son inventadas; lo que se encuentra lleva sus fuentes en cada cueva. Prefijo cab; ?cabos=0 (o ?nuevo=0) lo quita.
const CAB_OFF=/[?&](cabos|nuevo)=0/.test(location.search);
const CAB={L:{},v:null,err:null},CABO_FIN={};
function cabo(m,D){(CAB.L[m]=CAB.L[m]||[]).push(D);}   // D: id, q quién, t título, ab lo que pregunta, p pasos [{c:'cueva:objeto'|e:'esfera',d:qué dice al encontrarlo,b:qué buscar}], pr pregunta final, r [[respuesta, qué pasa, 0 si no vale]], al a quién te manda, src
const cabL=()=>CAB.L[MODE]||[];
function cabz(){let z=state.cabos;if(!z||typeof z!=='object'||Array.isArray(z))z=state.cabos={};for(const k of['op','fin'])if(!z[k]||typeof z[k]!=='object')z[k]={};return z;}
function cabPuede(){return !CAB_OFF&&!!state&&!CVA_OFF&&cabL().length>0&&!(typeof storyOn==='function'&&storyOn())&&!(typeof rtmClase==='function'&&rtmClase());}
const cabQuien=D=>NPCS.find(n=>n.id===D.q),cabDe=id=>cabL().find(D=>D.id===id);
function cabCueva(s){return s.c?CVA.L[s.c.split(':')[0]]:null;}
function cabEsfera(s){return s.e?EPISODES.find(E=>E.id===s.e&&E.mode===MODE):null;}
function cabTiene(s){if(s.c)return !!(state.cva&&state.cva.ob&&state.cva.ob[s.c]);const E=cabEsfera(s);return !!E&&epiDone(E);}
const cabFalta=D=>D.p.find(s=>!cabTiene(s)),cabN=D=>D.p.filter(cabTiene).length;
function cabNombre(s){const D=cabCueva(s);if(D)return D.O[+s.c.split(':')[1]].n;const E=cabEsfera(s);return E?E.name:'';}
function cabSitio(s){const D=cabCueva(s);if(D)return '<b>'+D.n+'</b>'+(D.donde?' ('+D.donde.replace(/ \((.*)\)$/,'; $1')+')':'');const E=cabEsfera(s);return E?'la esfera de sueño <b>«'+E.name+'»</b>'+(E.donde?' ('+E.donde+')':''):'';}
// dónde está lo siguiente, si es en la región donde estás; si no, la brújula calla y lo dice el texto
function cabLugar(D){const s=cabFalta(D);let p=null;if(!s){const o=npcObjs.find(q=>q.data.id===D.q);if(o)p={x:o.x!==undefined?o.x:o.g.position.x,z:o.z!==undefined?o.z:o.g.position.z};}
  else if(s.c){const o=CVA.puertas[s.c.split(':')[0]];if(o)p={x:o.x,z:o.z};else{const E=cabCueva(s).en,q=typeof E==='function'?E():PLACES.find(k=>k.id===E);if(q)p=Array.isArray(q)?{x:q[0],z:q[1]}:{x:q.x,z:q.z};}}
  else{const o=EPI.spheres.find(q=>q.data&&q.data.id===s.e);if(o)p={x:o.x!==undefined?o.x:o.g.position.x,z:o.z!==undefined?o.z:o.g.position.z};}
  return p&&isFinite(p.x)&&islandOf(p.x)===islandOf(player.x)&&Math.abs(p.x-player.x)<4000?p:null;}
function cabSigue(D){const s=cabFalta(D),n=cabQuien(D);return s?'Sigue por '+cabSitio(s)+'. '+s.b:'Ya lo tienes todo. Vuelve con <b>'+n.name+'</b>'+(n.where?': '+n.where.charAt(0).toLowerCase()+n.where.slice(1):'')+'.';}
// el cordel: un nudo por cada cosa, y la persona a los dos extremos
function cabSVG(D){const z=cabz(),f=z.fin[D.id]!==undefined,P=[1].concat(D.p.map(cabTiene),[f]),n=P.length,X=i=>16+i*(228/(n-1)),Y=i=>i%2?25:13;let h='';
  for(let i=1;i<n;i++)h+='<path d="M'+X(i-1)+' '+Y(i-1)+'Q'+(X(i-1)+X(i))/2+' '+(i%2?33:5)+' '+X(i)+' '+Y(i)+'" fill="none" stroke="'+(P[i]?'#d9a04a':'#8a7458')+'" stroke-width="'+(P[i]?3:1.6)+'"'+(P[i]?'':' stroke-dasharray="3 4"')+'/>';
  P.forEach((v,i)=>{const e=!i||i===n-1,s=e?null:D.p[i-1],c=v?(s&&s.e?'#a070e0':'#f0c060'):'#3a2e22';h+=e?'<rect x="'+(X(i)-6)+'" y="'+(Y(i)-6)+'" width="12" height="12" rx="3" fill="'+c+'" stroke="#d9a04a" stroke-width="1.5"/>':'<circle cx="'+X(i)+'" cy="'+Y(i)+'" r="6.5" fill="'+c+'" stroke="#d9a04a" stroke-width="1.5"/>';});
  return '<svg viewBox="0 0 260 38" width="260" style="display:block;max-width:100%;margin:4px 0" role="img" aria-label="Encontrado: '+cabN(D)+' de '+D.p.length+(f?'. Cabo atado':'')+'">'+h+'</svg>';}
const cabLista=D=>D.p.filter(cabTiene).map(s=>'<p><b>'+cabNombre(s)+'.</b> '+s.d+'</p>').join('');
// el cabo que se sigue: la flecha y el letrero de arriba lo llevan (en Atenas y Roma, con las misiones abiertas; en Tebas, aquí)
function cabToma(id){const z=cabz();z.sg=id;if(MODE!=='tebas'&&typeof x4z==='function')try{x4z().track='cab_'+id;X4.mcT=0;}catch(e){cabErr(e);}}
function cabSg(){if(MODE!=='tebas'||!cabPuede())return null;const z=cabz(),D=z.sg&&cabDe(z.sg);return D&&z.op[D.id]&&z.fin[D.id]===undefined?D:null;}
// ---------- hablar (data-lbr: la lectura breve (148) no pliega la pregunta ni la respuesta, que es lo que hay que leer): preguntar, seguir, contestar
function cabHabla(id){const D=cabDe(id),z=cabz(),n=cabQuien(D),G=n.glyph,SI=[['Seguir',closeDialog]];
  if(z.fin[id]!==undefined){const r=D.r[z.fin[id]],a=D.al&&cabDe(D.al);return jmDlg(G,n.name,D.t+' · atado','<p>'+D.ya+'</p><p class="sub">Le dijiste: «'+r[0]+'».</p>'+cabSVG(D)+(a&&z.fin[a.id]===undefined?'<p class="sub">Te dio un nombre: '+cabQuien(a).name+'. '+cabQuien(a).where+'.</p>':''),SI);}
  const nu=!z.op[id]||z.op[id]===2;if(nu){z.op[id]=1;cabToma(id);save();try{updateStats();}catch(e){}}
  const pv=cabL().find(q=>q.al===id&&z.fin[q.id]!==undefined);
  if(nu||cabFalta(D))return jmDlg(G,n.name,D.t,(nu?(pv?'<p class="sub">Le dices que vienes de parte de '+cabQuien(pv).name+'.</p>':'')+'<p data-lbr="1">'+D.ab+'</p>':'<p>'+D.esp+'</p>')+cabSVG(D)+cabLista(D)+'<p>'+cabSigue(D)+'</p>',cabFalta(D)?SI:[['Contarle lo que has visto',()=>cabContesta(id)],['Ahora no',closeDialog]]);
  cabContesta(id);}
function cabContesta(id,mal){const D=cabDe(id),n=cabQuien(D),O=D.r.map((r,i)=>[r[0],()=>cabCierra(id,i)]);if(D.id.length%2)O.reverse();O.push(['Pensarlo un poco más',closeDialog]);
  jmDlg(n.glyph,n.name,D.t,(mal?'<p data-lbr="1">'+mal+'</p><p class="sub">Eso no casa con lo que has visto. Míralo otra vez.</p>':'<p>Le cuentas lo que has encontrado. Escucha hasta el final.</p>')+'<p><b>'+D.pr+'</b></p>'+cabLista(D),O);}
function cabCierra(id,i){const D=cabDe(id),z=cabz(),n=cabQuien(D),r=D.r[i];if(r[2]===0)return cabContesta(id,r[1]);
  z.fin[id]=i;if(z.sg===id)z.sg=null;const a=D.al&&cabDe(D.al),todos=cabL().every(q=>z.fin[q.id]!==undefined);qAdd('so',2,'Has atado un cabo: '+D.t+'.');qAdd('kl',1);
  let pr='';if(typeof tvDa==='function'){tvDa('cobre',1);pr='Te da un trozo de cobre.';}else{state.obols=(state.obols||0)+6;updateStats();pr='Te da seis '+(MODE==='roma'?'sestercios':'óbolos')+'.';}
  if(D.hace)try{pr+=' '+(D.hace()||'');}catch(e){cabErr(e);}
  if(a&&z.fin[a.id]===undefined&&!z.op[a.id])z.op[a.id]=2;
  save();try{sfxChime();}catch(e){}
  jmDlg(n.glyph,n.name,D.t+' · atado','<p data-lbr="1">'+r[1]+'</p>'+cabSVG(D)+(a&&z.fin[a.id]===undefined?'<p>'+D.man+'</p><p class="sub"><b>'+cabQuien(a).name+'</b>. '+cabQuien(a).where+'.</p>':'')+'<p class="sub">'+pr+' '+D.src+'</p>',[['Seguir',()=>{if(todos&&!z.todo&&CABO_FIN[MODE]){z.todo=1;save();const F=CABO_FIN[MODE];jmDlg(F[0],'Cuatro cabos atados',F[1],F[2]+cabL().map(q=>'<p><b>'+q.t+'</b><br><span class="sub">Dijiste: «'+q.r[z.fin[q.id]][0]+'».</span></p>').join(''),[['Seguir',closeDialog]]);}else closeDialog();}]]);}
function cabErr(e){if(!CAB.err){CAB.err=String(e&&e.stack||e).slice(0,300);console.warn('cabos',e);}}
function cabDiario(){if(!cabPuede())return'';const z=cabz(),L=cabL().filter(D=>z.op[D.id]||z.fin[D.id]!==undefined),r=cabL().length-L.length,n=cabL().filter(D=>z.fin[D.id]!==undefined).length;
  return '<div class="entry"><span class="label">Cabos sueltos · atados: '+n+' de '+cabL().length+'</span><h3>Una pregunta, y el mundo para contestarla</h3>'+(L.length?'':'<p>Hay gente con preguntas que no sabe contestar. Prueba a decirles: «¿Hay algo que no sepas?». O entra en una cueva y mira bien.</p>')+
   L.map(D=>{const q=cabQuien(D);return '<p><b>'+D.t+'</b> · '+q.name+'</p>'+cabSVG(D)+(z.fin[D.id]!==undefined?'<p class="sub">Dijiste: «'+D.r[z.fin[D.id]][0]+'».</p>':z.op[D.id]===2&&!cabN(D)?'<p class="sub">Aún no has hablado con '+q.name+'. '+(q.where||'')+'.</p>':'<p class="sub">'+(cabN(D)?'Tienes: '+D.p.filter(cabTiene).map(cabNombre).join(', ')+'. ':'')+cabSigue(D)+'</p>');}).join('')+
   (L.length&&r?'<p class="sub">'+(r>1?'Quedan '+r+' personas':'Queda una persona')+' con una pregunta. ¿Quién será?</p>':'')+'</div>';}
if(!CAB_OFF){
 {const f=fxOpts;fxOpts=function(n,add){f.apply(this,arguments);try{if(!n||!cabPuede())return;const D=cabL().find(q=>q.q===n.id);if(!D)return;const z=cabz(),k=cabN(D);
   add(z.fin[D.id]!==undefined?'Volver a hablar de aquella pregunta':z.op[D.id]!==1?'«¿Hay algo que no sepas?»':k===D.p.length?'Contarle lo que has visto':'Sobre su pregunta · '+k+' de '+D.p.length,'quiz',()=>cabHabla(D.id));}catch(e){cabErr(e);}};}
 // al encontrar algo que le importa a alguien, se dice ahí mismo
 {const f=cvaMira;cvaMira=function(C,o,k){const nu=!cvaz().ob[k],r=f.apply(this,arguments);try{if(nu&&cabPuede()){const D=cabL().find(q=>q.p.some(s=>s.c===k));if(D&&cabz().fin[D.id]===undefined&&ui==='dialog'){const z=cabz(),s=D.p.find(q=>q.c===k),q=cabQuien(D),ya=z.op[D.id]===1;if(!z.op[D.id]){z.op[D.id]=2;save();}
   $('dBody').insertAdjacentHTML('beforeend','<div class="curio"><span class="label">Un cabo · '+D.t+'</span><p>'+(ya?'Esto es para '+q.name+'. '+s.d+'</p><p>'+cabSigue(D):s.d+' Hay alguien que se pregunta justo por esto: <b>'+q.name+'</b>. '+(q.where||'')+'.')+'</p>'+cabSVG(D)+'</div>');}}}catch(e){cabErr(e);}return r;};}
 // las misiones de Prepirrón acaban donde empiezan las cuevas
 if(typeof PPR_L!=='undefined'){const f=miFinish;miFinish=function(m){const r=f.apply(this,arguments);try{if(m&&m.mode==='prepirron'&&cabPuede()&&!cabz().op.cuevas&&cabz().fin.cuevas===undefined&&ui==='dialog')$('dBody').insertAdjacentHTML('beforeend','<p>«Ah, y otra cosa. Tengo una pregunta que no sé contestar, y es de cuevas. Cuando quieras, pregúntame qué no sé».</p>');}catch(e){cabErr(e);}return r;};}
 // los sueños: al despertar
 slowTick(function(){if(!state||ui!=='play'||!cabPuede()||EPI.cur)return;const z=cabz(),H={};for(const D of cabL())for(const s of D.p)if(s.e)H[D.id+s.e]=cabTiene(s);const v=CAB.v;CAB.v=H;CAB.st=CAB.st||state;if(!v||CAB.st!==state){CAB.st=state;return;}
   for(const D of cabL())for(const s of D.p)if(s.e&&H[D.id+s.e]&&v[D.id+s.e]===false&&z.fin[D.id]===undefined){const ya=z.op[D.id]===1;if(!z.op[D.id]){z.op[D.id]=2;save();}try{MSG.lastIn=performance.now();}catch(e){}toast('<span class="label">Un cabo · '+D.t+'</span><br>'+s.d+' '+(ya?cabSigue(D):'Alguien se pregunta justo por esto: '+cabQuien(D).name+'.'));}},2000,'552-cabos');
 {const f=guideTarget;guideTarget=function(){try{const D=cabSg();if(D&&!TVJ.ruta&&!VJ.on&&!miStep()){const p=cabLugar(D);if(p)return p;}}catch(e){cabErr(e);}return f.apply(this,arguments);};}
 {const f=updateStats;updateStats=function(){const r=f.apply(this,arguments);try{const D=state&&cabSg();if(D&&!TVJ.ruta&&!VJ.on&&!miStep()){const k=cabN(D);$('objective').innerHTML='<b>'+D.t+'</b> · '+k+' de '+D.p.length+'<br><span class="sub">'+cabSigue(D).split('</b>')[0]+'</b></span>';}}catch(e){cabErr(e);}return r;};}
 if(typeof X4!=='undefined'&&X4.extra)X4.extra.push(()=>{if(!cabPuede())return null;const z=cabz();return cabL().filter(D=>z.op[D.id]&&z.fin[D.id]===undefined).map(D=>({id:'cab_'+D.id,k:'Cabo suelto · '+(z.op[D.id]===2?0:cabN(D))+'/'+D.p.length,t:D.t,s:(z.op[D.id]===2?'Habla con '+cabQuien(D).name+'. '+(cabQuien(D).where||''):cabSigue(D)).replace(/<[^>]+>/g,'').slice(0,150),at:()=>z.op[D.id]===2?(o=>o?{x:o.x!==undefined?o.x:o.g.position.x,z:o.z!==undefined?o.z:o.g.position.z}:null)(npcObjs.find(q=>q.data.id===D.q)):cabLugar(D)}));});
 {const f=fxJournal;fxJournal=function(){const h=f.apply(this,arguments);let m='';try{m=cabDiario();}catch(e){cabErr(e);}return m?h.replace(/<\/div>$/,'')+m+'</div>':h;};}
}
