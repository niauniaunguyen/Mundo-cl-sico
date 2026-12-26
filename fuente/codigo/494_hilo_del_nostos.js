// ============================================================ INFORME «DE BIEN A EXCELENTE», MEDIDA 1: EL NÓSTOS COMO HILO (22/12)  ·  ?hn=0 lo apaga
// El regreso ya existía como final (053: fxNostos con el paisano; 134: «Tu viaje» en el menú), pero no daba sentido a lo que se hace
// mientras se juega. Ahora:
//  · LOS ENCARGOS DE CASA. Antes de salir, cinco personas de tu ciudad te pidieron algo: tu madre (cómo se vive), un vecino artesano
//    (de qué se trabaja), un anciano del consejo (quién manda), la sacerdotisa (a qué dioses rezan) y tu hermano pequeño (qué
//    historias cuentan). En cada estela aparece «🎒 Llevar a casa»: el jugador decide a qué encargo responde lo que acaba de leer
//    (clasificar es pensar). Dos recuerdos por encargo, diez en total.
//  · CARTAS DE CASA en tres momentos (3 lecciones, 4 recuerdos, 8 lecciones): recuerdan quién te espera y qué te pidieron.
//  · EL FINAL USA LO QUE TRAES: al volver, el epílogo cuenta qué le contaste a cada uno. Con los diez recuerdos también se puede
//    hablar del regreso con el paisano aunque falten lecciones.
//  · «Tu viaje» (Tab) muestra los encargos; el Diario no se toca.
// Las cartas son inventadas pero verosímiles: en el siglo IV a.C. las cartas privadas viajaban con conocidos, a veces en láminas de
// plomo (la de Mnesiergo, hallada en el Ática, pide a los de casa una manta y unas pieles); en el 80 d.C., con viajeros o con los
// mensajeros (tabellarii) de las familias ricas: no había correo público para particulares.
const HN={on:!/[?&]hn=0/.test(location.search),err:null};
const HN_ASK=[
 {k:'madre',ic:'🏠',who:'tu madre',q:'¿Qué comen, cómo son sus casas, cómo viven las familias?',tag:'Cómo se vive'},
 {k:'vecino',ic:'⚒',who:'tu vecino, el artesano',q:'¿De qué trabaja la gente? ¿Qué se fabrica y qué se vende?',tag:'De qué se trabaja'},
 {k:'anciano',ic:'⚖',who:'el anciano del consejo',q:'¿Quién manda allí y cómo se deciden las cosas?',tag:'Quién manda'},
 {k:'sacerdotisa',ic:'✦',who:'la sacerdotisa',q:'¿A qué dioses rezan y qué fiestas celebran?',tag:'Dioses y fiestas'},
 {k:'hermano',ic:'☆',who:'tu hermano pequeño',q:'¿Qué historias cuentan de su pasado? ¿Qué edificios hay?',tag:'Historias y monumentos'}];
const HN_N=2;
function hnz(){if(!state.hn||typeof state.hn!=='object')state.hn={};const z=state.hn;z.bag=z.bag||{};z.let=z.let||{};return z;}
function hnHome(){try{const o=origen();return o?o.n.split(',')[0]:'tu tierra';}catch(e){return 'tu tierra';}}
function hnOn(){return HN.on&&!!state&&!(typeof storyOn==='function'&&storyOn());}
function hnCount(){const z=hnz();let n=0;for(const a of HN_ASK)n+=Math.min(HN_N,(z.bag[a.k]||[]).length);return n;}
function hnWhere(id){const z=hnz();for(const a of HN_ASK)if((z.bag[a.k]||[]).includes(id))return a;return null;}
function hnName(id){try{const p=PLACES.find(q=>q.id===id);return p?p.name:id;}catch(e){return id;}}
// ---------------------------------------------------------------- el botón en las estelas
function hnButton(pl){const o=$('dOpts');if(!o||!pl||!pl.id||pl.go)return;if(o.querySelector('.hnB'))return;const w=hnWhere(pl.id);
  const b=document.createElement('button');b.className='hnB';const n=o.querySelectorAll('button').length+1;
  b.innerHTML='<span class="n">'+n+'</span><span>'+(w?'🎒 Ya lo llevas para '+w.who:'🎒 Llevar a casa')+'</span>';
  b.onclick=()=>hnPick(pl,o.innerHTML);o.appendChild(b);}
function hnPick(pl,prev){const z=hnz(),home=hnHome(),w=hnWhere(pl.id),B=$('dBody'),O=$('dOpts');const keep=B.innerHTML;
  B.innerHTML='<p><b>¿A quién de '+home+' le servirá esto?</b></p><p class="sub">«'+pl.name+'». Elige el encargo al que responde mejor; cada uno necesita '+HN_N+' recuerdos. Puedes cambiarlo cuando quieras.</p>';
  O.innerHTML='';let k=1;const add=(t,f,c)=>{const b=document.createElement('button');if(c)b.className=c;b.innerHTML='<span class="n">'+(k++)+'</span><span>'+t+'</span>';b.onclick=f;O.appendChild(b);};
  for(const a of HN_ASK){const L=z.bag[a.k]||[],full=L.length>=HN_N&&!L.includes(pl.id);
    add(a.ic+' '+a.who+' · <i>'+a.tag+'</i> '+(L.includes(pl.id)?'✓':'('+Math.min(L.length,HN_N)+'/'+HN_N+')')+(full?' · lleno: sustituye el primero':''),()=>{hnPut(pl.id,a.k);B.innerHTML=keep+'<p class="sub">🎒 Guardado para '+a.who+': «'+a.q+'»</p>';hnRestore(pl);},L.includes(pl.id)?'quiz':'');}
  if(w)add('Sacarlo de la bolsa',()=>{hnPut(pl.id,null);B.innerHTML=keep;hnRestore(pl);});
  add('Nada, volver',()=>{B.innerHTML=keep;hnRestore(pl);});}
function hnRestore(pl){const O=$('dOpts');O.innerHTML='';const b=document.createElement('button');b.innerHTML='<span class="n">1</span><span>Seguir</span>';b.onclick=closeDialog;O.appendChild(b);hnButton(pl);}
function hnPut(id,k){const z=hnz(),n0=hnCount();for(const a of HN_ASK){const L=z.bag[a.k]||[];const i=L.indexOf(id);if(i>=0)L.splice(i,1);z.bag[a.k]=L;}
  if(k){const L=z.bag[k];if(L.length>=HN_N)L.shift();L.push(id);try{nlog('recuerdo',k+' · '+id);}catch(e){}}
  try{save();}catch(e){}const n1=hnCount();
  if(n1>n0){const a=HN_ASK.find(x=>x.k===k);if(a&&(z.bag[k]||[]).length===HN_N)toast('<span class="label">🎒 Encargo cumplido</span><br>Ya tienes qué contarle a '+a.who+'. Llevas '+n1+' de '+HN_ASK.length*HN_N+' recuerdos.');
    if(n1===HN_ASK.length*HN_N&&!z.full){z.full=1;try{save();qAdd('kl',1,'Los encargos de casa');}catch(e){}z.pend='lleno';}}}
// ---------------------------------------------------------------- las cartas
function hnLetters(){const ro=MODE==='roma',home=hnHome(),city=ro?'Roma':'Atenas',z=hnz();
  return {
   uno:{ok:()=>(state.lessons||[]).length>=3,from:'De tu madre',
    t:'«'+((()=>{try{return pjz().g==='f';}catch(e){return false;}})()?'Querida hija':'Querido hijo')+': te escribo con '+(ro?'un mercader que va a Ostia':'un marinero que sale para el Pireo')+'. Aquí todos bien. Tu hermano pregunta cada día si ya has visto '+(ro?'el Anfiteatro nuevo del emperador':'la Acrópolis')+'. No te olvides de lo que te pedimos al salir: cada uno espera su historia.»',
    sub:'En '+(ro?'el 80 d.C. no había correo público para particulares: las cartas viajaban con conocidos o con los mensajeros de las familias ricas.':'el siglo IV a.C. las cartas viajaban con quien fuera en esa dirección. Se conserva una, en una lámina de plomo hallada en el Ática, en la que un tal Mnesiergo pide a los de casa una manta y unas pieles.')},
   dos:{ok:()=>hnCount()>=4,from:'Del anciano del consejo',
    t:'«Me dicen que ya sabes muchas cosas de '+city+'. Bien. Pero recuerda: no traigas solo maravillas. Cuéntanos también lo que hacen peor que nosotros. Un viajero que solo alaba no sirve de nada.»',
    sub:'Heródoto, el gran viajero griego, comparaba siempre: lo que hacían los otros pueblos al revés que los griegos.'},
   tres:{ok:()=>(state.lessons||[]).length>=8,from:'De tu hermano pequeño',
    t:'«¿Cuándo vuelves? Ya he aprendido a escribir mi nombre. Mamá guarda tu sitio en la mesa. Si encuentras algo bonito, tráemelo, aunque sea pequeño.»',
    sub:'Muchos viajeros no volvían nunca: los que se quedaban formaban comunidades de paisanos en las grandes ciudades.'},
   lleno:{ok:()=>false,from:'Una carta de '+home,
    t:'«Ya tienes historias para todos. Cuando quieras, vuelve: aquí te esperamos. Y si decides quedarte, escríbenos a menudo.»',
    sub:'Habla con tu paisano, '+(typeof PAISANO!=='undefined'?PAISANO.name:'tu paisano')+': ya puedes decidir el regreso.'}};}
function hnLetter(k){const L=hnLetters()[k],z=hnz();if(!L||z.let[k])return false;z.let[k]=1;if(z.pend===k)z.pend=null;try{save();nlog('carta',k);}catch(e){}
  try{sfxChime&&sfxChime();}catch(e){}
  vmS('✉',L.from,'una carta de '+hnHome(),'<p><i>'+L.t+'</i></p><p class="sub">'+L.sub+'</p>'+hnListHTML(),[['Guardar la carta',()=>closeDialog(),'quiz']]);return true;}
function hnListHTML(){const z=hnz();return '<div style="margin-top:8px;font-size:.92em">'+HN_ASK.map(a=>{const L=z.bag[a.k]||[];return '<div>'+(L.length>=HN_N?'✓':'○')+' '+a.ic+' <b>'+a.who+'</b>: '+a.q+(L.length?' <span class="sub">('+L.map(hnName).join(', ')+')</span>':'')+'</div>';}).join('')+'</div>';}
function hnIntro(){const z=hnz();if(z.intro)return;z.intro=1;try{save();}catch(e){}const home=hnHome();
  vmS('🎒','Lo que te pidieron en '+home,'antes de salir de viaje','<p>Antes de embarcar, cinco personas de '+home+' te pidieron algo: que les traigas respuestas.</p>'+hnListHTML()+'<p class="sub">Cuando leas una estela, pulsa <b>🎒 Llevar a casa</b> y decide a quién le sirve. Lo verás también en «Tu viaje» (Tab).</p>',[['Entendido',()=>closeDialog(),'quiz']]);}
const HNT={t:0};
function hnTick(dt){if(!hnOn()||ui!=='play'||!$('dialog').hidden)return;const now=performance.now();if(now-HNT.t<2500)return;HNT.t=now;const z=hnz();
  if(!z.intro){if((state.places||[]).length>=2)hnIntro();return;}
  if(z.pend&&$('dialog').hidden){hnLetter(z.pend);return;}
  const L=hnLetters();for(const k of['uno','dos','tres'])if(!z.let[k]&&L[k].ok()){if(hnLetter(k))return;}}
// ---------------------------------------------------------------- el epílogo
function hnEpi(){const z=hnz(),out=[];
  const verb={madre:'A tu madre le cuentas',vecino:'Al vecino artesano le hablas de',anciano:'En el consejo, los ancianos te escuchan hablar de',sacerdotisa:'La sacerdotisa quiere saberlo todo sobre',hermano:'A tu hermano le prometiste historias, y le cuentas'};
  for(const a of HN_ASK){const L=(z.bag[a.k]||[]).map(hnName);if(L.length)out.push(verb[a.k]+' '+L.map(n=>'«'+n+'»').join(' y ')+'.');}
  const miss=HN_ASK.filter(a=>!(z.bag[a.k]||[]).length);
  return out.length?' '+out.join(' ')+(miss.length?' A '+miss.map(a=>a.who).join(' y ')+' no le'+(miss.length>1?'s':'')+' traes nada: tendrás que volver a viajar.':' Nadie se queda sin su historia.'):'';}
if(HN.on){
  {const f=readSign;readSign=function(s){const r=f.apply(this,arguments);try{if(hnOn()&&s&&s.data&&!(typeof storySignMatch==='function'&&storySignMatch(s.data.id)))hnButton(s.data);}catch(e){HN.err=String(e).slice(0,80);}return r;};}
  {const f=fxEpi;fxEpi=function(k){let t=f.apply(this,arguments);try{if(k==='volver'&&hnOn())t+=hnEpi();}catch(e){}return t;};}
  {const f=fxNostosOk;fxNostosOk=function(){return f.apply(this,arguments)||(HN.on&&!!state&&hnCount()>=HN_ASK.length*HN_N);};}
  {const f=viajeHTML;viajeHTML=function(){let h=f.apply(this,arguments);try{if(hnOn()){const z=hnz(),n=hnCount(),T=HN_ASK.length*HN_N;
    h=h.replace(/<\/div>$/,'<br>'+(n>=T?'<span class="ok">✓</span>':'<span class="now">🎒</span>')+' Lo que llevas a '+hnHome()+' · '+n+'/'+T+' recuerdos<br><span class="opt">'+HN_ASK.map(a=>((z.bag[a.k]||[]).length>=HN_N?'✓':'○')+' '+a.tag).join(' · ')+'</span></div>');}}catch(e){}return h;};}
  gfHook('494_hilo_del_nostos',function(dt){try{hnTick(dt);}catch(e){if(!HN.err){HN.err=String(e).slice(0,120);console.warn('hn',e);}}});}
function hnReport(){if(!HN.on)return 'Hilo del nóstos: apagado (?hn=0)';if(!state)return 'Hilo del nóstos: sin partida';const z=hnz();
  return 'Hilo del nóstos: '+hnCount()+'/'+HN_ASK.length*HN_N+' recuerdos · cartas '+Object.keys(z.let).join(',')+(z.intro?'':' · sin presentar')+(HN.err?' · error: '+HN.err:'');}
