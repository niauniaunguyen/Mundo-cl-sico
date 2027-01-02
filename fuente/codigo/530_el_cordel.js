// ============================================================ EL CORDEL DE DOCE NUDOS (v552; análisis del 30/12, medidas 2 y 3)  ·  ?cor=0 lo apaga
// Un solo hilo para el modo libre: volver a casa. Tu paisano te da un cordel con doce nudos, tres por cada cosa que hace falta para el regreso:
//   saber     lecciones (1, 3, 6)               → una pista: dónde hay un rincón cerrado
//   gente     personas ayudadas (1, 4, 9)       → el objeto que te falta para abrirlo
//   hallazgos rincones abiertos (1, 3, 6)       → alguien que quiere que se lo cuentes (y enseña una lección)
//   hazañas   retos, caminos y pruebas (1, 3, 6)→ fama: la gente te llama antes para que la ayudes
// Es decir: cada premio es la puerta de otra cosa. Con ocho nudos sueltos ya se puede decidir el regreso (como con doce lecciones).
// Arriba se lee un único paso siguiente (corSig), y la brújula y la G apuntan ahí. «Primeros pasos» sigue en el diario, sin avisos.
// La idea del cordel es de Heródoto (IV 98); en Tebas, la cuerda de nudos de los que miden los campos (tumba de Menna). El uso es inventado.
// Partida: state.cor = {on, n:{saber,gente,hall,haz}, pis:[rincones], per, x}. Prefijo cor. Prueba: corReport(), corVer().
const COR={on:ACX.on&&!/[?&]cor=0/.test(location.search),t:0,sig:null,sT:0,q:[],err:null,act:''};
const COR_N={saber:[1,3,6],gente:[1,4,9],hall:[1,3,6],haz:[1,3,6]};
const COR_T={saber:['Saber','lecciones aprendidas','#e8c070'],gente:['Gente','personas ayudadas','#d98a5a'],hall:['Hallazgos','rincones abiertos','#8ab0a0'],haz:['Hazañas','retos, caminos y pruebas','#c86a5a']};
function corZ(){const z=state.cor&&typeof state.cor==='object'?state.cor:(state.cor={});z.n=z.n||{};z.pis=z.pis||[];return z;}
const corOn=()=>COR.on&&!!state&&!!(state.cor&&state.cor.on)&&!rtmClase()&&!(typeof storyOn==='function'&&storyOn());
const corVals=o=>Object.values(o&&typeof o==='object'?o:{});
// lo que llevas de cada cosa, contado de lo que ya guarda la partida
function corCuenta(){const s=state,m=corVals(s.rto).filter(r=>r&&r.m>0).length+corVals(s.cmr).filter(r=>r&&r.n>0).length+corVals(s.esr).filter(r=>r&&r.n>0).length+corVals(s.pel&&s.pel.k).filter(n=>n>0).length;let mi=0;try{mi=corVals(miz().done).filter(Boolean).length;}catch(e){}
  return{saber:(s.lessons||[]).length,gente:((s.enm&&s.enm.n)||0)+mi+((s.lleg&&s.lleg.el==='pan')?1:0),hall:corVals(s.abr&&s.abr.f).filter(Boolean).length,haz:m};}
const corNudos=c=>{const o={};for(const k in COR_N)o[k]=COR_N[k].filter(n=>c[k]>=n).length;return o;};
function corN(){if(!state||!state.cor)return 0;return corVals(state.cor.n).reduce((a,b)=>a+(b||0),0);}
function corDa(quiet){const z=corZ();if(z.on)return;z.on=1;const n=corNudos(corCuenta());z.n=n;if(state.lleg&&state.lleg.pista&&!z.pis.includes(state.lleg.pista))z.pis.push(state.lleg.pista);
  try{save();updateStats();}catch(e){}if(!quiet)toast('<span class="label">Un cordel con doce nudos</span><br>'+(corN()?'Con lo que ya has hecho se sueltan '+corN()+'. ':'')+(MODE==='tebas'?'Lo verás en el diario (<b>J</b>).':'Lo verás en el menú (<b>Tab</b>).'));}
// ---------------------------------------------------------------- lo que trae cada nudo
const corSitio=id=>{try{return abrSitios().find(s=>s.id===id);}catch(e){return null;}};
const corAbierto=id=>{try{return !!abrz().f[id];}catch(e){return true;}};
const corObj=S=>{try{return ABR_K[S.k];}catch(e){return null;}};
const corNomObj=k=>{try{return usoIt(k).n().replace(/\s*\(.*\)/,'').toLowerCase();}catch(e){return k;}};
// un rincón sin abrir y sin pista; mejor cerca y mejor si ya tienes con qué
function corRincon(){let L=[];try{L=abrSitios().filter(s=>!abrz().f[s.id]&&!corZ().pis.includes(s.id)&&corObj(s));}catch(e){}if(!L.length)return null;const v=s=>Math.hypot(s.x-player.x,s.z-player.z)+(usoHas(corObj(s))?0:350);return L.sort((a,b)=>v(a)-v(b))[0];}
function corPista(){const S=corRincon();if(!S)return null;corZ().pis.push(S.id);try{mtBeacon(S.x,S.z);MTR.beaconT=240;}catch(e){}return S;}
function corPremio(k){const z=corZ();
  if(k==='saber'){const S=corPista();if(!S){acxPaga(4);return 'Te dan '+corDinero(4)+' por lo que sabes.';}const o=corObj(S),t=usoHas(o);return 'Atando cabos: en <b>'+corMin(S.n)+'</b> hay algo escondido. '+(t?'Lo abre tu '+corNomObj(o)+'.':'Hace falta: '+corNomObj(o)+'. Quizá te lo regale alguien a quien ayudes.');}
  if(k==='gente'){let S=z.pis.map(corSitio).find(s=>s&&!corAbierto(s.id)&&!usoHas(corObj(s)));if(!S){try{S=abrSitios().find(s=>!abrz().f[s.id]&&corObj(s)&&!usoHas(corObj(s)));}catch(e){}}
    if(S){const o=corObj(S);if(!z.pis.includes(S.id))z.pis.push(S.id);try{hbGive(o,'Te lo ha dado alguien a quien ayudaste.');}catch(e){corErr('dar',e);}return 'Corre la voz de que ayudas, y te regalan algo: <b>'+corNomObj(o)+'</b>. Abre '+corMin(S.n)+'.';}acxPaga(4);return 'Corre la voz de que ayudas. Entre varios juntan '+corDinero(4)+' para tu viaje.';}
  if(k==='hall'){const n=corAlguien();if(n){z.per=n.data.id;return '<b>'+n.data.name+'</b> quiere que le cuentes lo que has encontrado. Escúchale tú también: sabe mucho.';}acxPaga(6);return 'Un curioso te paga '+corDinero(6)+' por contárselo.';}
  try{ENM.t=Math.min(ENM.t,8);}catch(e){}acxPaga(3);return 'Se habla de ti. Te dan '+corDinero(3)+', y ahora te pedirán ayuda más a menudo.';}
const corDinero=n=>n+' '+(MODE==='roma'?'sestercios':MODE==='tebas'?'medidas de grano':'óbolos');
const corMin=t=>'«'+t+'»';
function corAlguien(){let b=null,bd=1e9;for(const n of npcObjs){if(n.hidden||!n.data||!LESSONS[n.data.id]||(state.lessons||[]).includes(n.data.id)||n.data.id==='paisano')continue;const d=Math.hypot(n.x-player.x,n.z-player.z);if(d<bd){bd=d;b=n;}}return b;}
function corErr(w,e){if(!COR.err)console.warn('cor',w,e);COR.err=w+': '+String(e&&e.message||e).slice(0,140);}
// ---------------------------------------------------------------- el paso siguiente: uno solo
function corSig(){const z=corZ(),now=performance.now();if(COR.sig!==null&&now-COR.sT<900)return COR.sig;COR.sT=now;let r=null;
  try{const N=corN();
    if(N>=8&&!fxz().nostos){const n=llgPais();if(n)r={k:'regreso',t:'Ya puedes decidir el regreso',s:'Habla con '+n.data.name+', tu paisano',x:n.x,z:n.z,who:n.data.name};}
    if(!r&&z.per){const n=npcObjs.find(o=>o.data&&o.data.id===z.per&&!o.hidden);if(n&&!(state.lessons||[]).includes(z.per))r={k:'per',t:'Cuéntale lo que has encontrado a '+n.data.name,s:n.data.where||'Sabe mucho del asunto: aprende su lección',x:n.x,z:n.z,who:n.data.name};}
    if(!r){const L=z.pis.map(corSitio).filter(s=>s&&!corAbierto(s.id)&&usoHas(corObj(s))).sort((a,b)=>Math.hypot(a.x-player.x,a.z-player.z)-Math.hypot(b.x-player.x,b.z-player.z)),S=L[0];if(S&&(Math.abs(S.x-player.x)<2500)&&Math.abs(player.x)<1.5e4)r={k:'rin',t:'Abre '+corMin(S.n),s:'Con '+corNomObj(corObj(S))+': junto a la luz, pulsa R',x:S.x,z:S.z};}
    if(!r){const c=corCuenta(),n=corNudos(c),fal=k=>n[k]<3?COR_N[k][n[k]]-c[k]:99,o=['gente','saber','haz'].filter(k=>n[k]<3).sort((a,b)=>(fal(a)-fal(b))||(n[a]-n[b])),pend=z.pis.map(corSitio).find(s=>s&&!corAbierto(s.id));
      const k=pend&&n.gente<3?'gente':o[0];
      if(k==='gente')r={k,t:'Ayuda a alguien por el camino',s:(fal('gente')>1?'Te faltan '+fal('gente')+'. ':'')+'Pasea por las calles: siempre hay quien necesita una mano'};
      else if(k==='saber'){const t=nextTarget();r={k,t:t?'Aprende algo de '+t.data.name:'Aprende una lección',s:t&&LESSONS[t.data.id]?(LESSONS[t.data.id].where||''):'Habla con la gente',x:t&&t.x,z:t&&t.z,who:t&&t.data.name};}
      else if(k==='haz')r={k,t:'Haz una hazaña',s:'Un reto, un camino con riesgo o una carrera. Te los propone el corredor de la ciudad'+(MODE==='tebas'?'':' o el menú (Esc)')};}}catch(e){corErr('siguiente',e);}
  return COR.sig=r;}
// ---------------------------------------------------------------- dibujo y ventana
function corSvg(){const z=corZ(),ks=['saber','gente','hall','haz'];let s='',x=14;for(const k of ks){const n=z.n[k]||0,c=COR_T[k][2];for(let i=0;i<3;i++){const su=i<n;s+=su?'<path d="M'+(x-9)+' 20q9 '+(i%2?5:-5)+' 18 0" fill="none" stroke="'+c+'" stroke-width="3.4" stroke-linecap="round"/>':'<path d="M'+(x-9)+' 20h18" stroke="#b89a68" stroke-width="3.4"/><ellipse cx="'+x+'" cy="20" rx="5.500" ry="6.500" fill="#c8a870" stroke="#6a4a2a" stroke-width="1.4"/><path d="M'+(x-3)+' 16q3 4 6 8" stroke="#6a4a2a" stroke-width="1.2" fill="none"/>';x+=18;}x+=5;}
  return '<svg viewBox="0 0 '+(x-9)+' 40" style="width:100%;max-width:330px;display:block;margin:4px 0" role="img" aria-label="Cordel: '+corN()+' nudos sueltos de doce">'+s+'</svg>';}
function corLista(){const c=corCuenta(),n=corZ().n;return Object.keys(COR_N).map(k=>{const v=n[k]||0,m=COR_N[k][Math.min(2,v)];return '<div><b style="color:'+COR_T[k][2]+'">'+COR_T[k][0]+'</b> '+'●'.repeat(v)+'○'.repeat(3-v)+' <span class="sub">'+(v<3?Math.min(c[k],m)+' de '+m+' '+COR_T[k][1]:'completo')+'</span></div>';}).join('');}
function corHTML(){const r=corSig();return '<div class="via" id="corBox"><b>El cordel · '+corN()+' de 12 nudos sueltos</b>'+corSvg()+corLista()+(r?'<div style="margin-top:6px"><span class="now">➤</span> '+r.t+'<br><span class="opt">'+r.s+'</span></div>':'')+'<div class="opt">Con ocho sueltos ya puedes decidir si vuelves a casa.</div></div>';}
function corSuelta(k,i){const z=corZ();z.n[k]=i;let t='';try{t=corPremio(k);}catch(e){corErr('premio',e);}COR.sig=null;const N=corN();
  try{sfxLyre(330,[0,4,7,12,16],0.06,0.13);gfPulse();}catch(e){}try{nlog('nudo',k+' '+i+' · '+N);}catch(e){}
  toast('<span class="label">Un nudo menos · '+N+' de 12</span><br><b>'+COR_T[k][0]+'.</b> '+t+(N===8?'<br>Con ocho sueltos, tu paisano ya puede hablarte del regreso.':''));try{save();updateStats();}catch(e){}}

if(COR.on){
  // el paisano lo da: en la llegada (529) o al preguntarle (partidas de antes o llegada saltada)
  {const f=renderOpts;renderOpts=function(extra){const r=f.apply(this,arguments);try{const n=dlg&&dlg.n,p=llgPais();if(n&&p&&n===p.data&&state&&!corZ().on&&!rtmClase()&&!(typeof storyOn==='function'&&storyOn())){const o=$('dOpts'),b=document.createElement('button');b.className='quiz';b.innerHTML='<span class="n">✦</span><span>«¿Qué necesito para volver a casa?»</span>';
      b.onclick=()=>{corDa(true);$('dBody').innerHTML='<p>«Aprender, ayudar, encontrar y atreverte. Toma este cordel: tiene doce nudos. Desata uno cada vez que des un paso. Con ocho sueltos, hablamos del barco».</p>'+corSvg()+'<div>'+corLista()+'</div><p class="sub">'+(MODE==='tebas'?'Los que miden los campos del faraón usan una cuerda de nudos: está pintada en la tumba de Menna.':'Darío dejó a los griegos que guardaban su puente una correa con sesenta nudos: uno por cada día que debían esperar (Heródoto IV 98).')+' Este cordel es inventado.</p>';renderOpts();};o.insertBefore(b,o.lastChild);}}catch(e){corErr('opción',e);}return r;};}
  gfHook('530_el_cordel',function(dt){if(!state)return;if(!(state.cor&&state.cor.on)){if(state.lleg&&state.lleg.cor&&ui==='play'&&!LLG.E)corDa(true);return;}{const c=corOn();if(COR.cl!==c){COR.cl=c;document.body.classList.toggle('corSi',c);}if(!c)return;}COR.t+=dt;if(COR.t<0.8)return;COR.t=0;
    const z=corZ(),n=corNudos(corCuenta());
    if(z.per&&(state.lessons||[]).includes(z.per)){z.per=null;COR.sig=null;acxPaga(3);toast('Le cuentas lo que encontraste, con todo detalle. Te da '+corDinero(3)+' para el viaje.');}
    if(ui!=='play'||ACX.act)return;if(COR.esp>0){COR.esp-=0.8;return;}
    for(const k in COR_N)if((z.n[k]||0)<n[k]){corSuelta(k,(z.n[k]||0)+1);COR.esp=7;return;}
    const s=corSig(),t=s?s.t+s.s:'';if(t!==COR.act){COR.act=t;try{updateStats();}catch(e){}}});
  // arriba, un único paso siguiente; la brújula y la G van a lo mismo
  const ocup=()=>{try{const q=hz().q;if(q==='on'||q==='caught')return true;}catch(e){}try{if(x4Tracked())return true;}catch(e){}return false;};
  {const f=updateStats;updateStats=function(){const r=f.apply(this,arguments);try{if(corOn()&&!ocup()){const s=corSig();if(s)$('objective').innerHTML='<b>'+s.t+'</b><br><span class="sub">'+s.s+' · Nudos '+corN()+'/12</span>';}}catch(e){corErr('arriba',e);}return r;};}
  {const f=guideTarget;guideTarget=function(){try{if(corOn()&&!ocup()&&!(typeof HM!=='undefined'&&HM.run)&&!(typeof TVJ!=='undefined'&&TVJ.ruta)&&!(typeof VJ!=='undefined'&&VJ.on)){const mi=typeof miz==='function'&&miz().act;if(!mi){const s=corSig();if(s)return isFinite(s.x)&&s.x!==null&&s.x!==undefined?{x:s.x,z:s.z}:null;}}}catch(e){}return f.apply(this,arguments);};}
  if(typeof mtGoal==='function'){const f=mtGoal;mtGoal=function(){try{if(corOn()){const s=corSig();if(s)return{key:'cor_'+s.k+(s.who||''),title:s.t,short:s.s,cat:'',txt:'',x:isFinite(s.x)&&s.x!==undefined?s.x:null,z:isFinite(s.z)&&s.z!==undefined?s.z:null,who:s.who||null};}}catch(e){}return f.apply(this,arguments);};}
  // menos voces: «Primeros pasos» y lo que solo adorna van al caduceo; lo nuevo de la pantalla ya brilla, no hace falta anunciarlo
  if(typeof uvKind==='function'){const f=uvKind;uvKind=function(h){try{if(corOn()){const l=uvLabel(h);if(/^(Primeros pasos ·|Nuevo en la pantalla)/.test(l)||(cuzZ().t<900&&/^(Escucha ·|Cuaderno de viaje|Nuevo: el tablón|Un pregonero|El pregonero|El heraldo|Un vendedor|Unos niños|Un funeral|Golondrinas|Caras|Modo ligero)/.test(l)))return 'amb';}}catch(e){}return f.apply(this,arguments);};}
  // el cordel ya dice qué falta: la pastilla de metas (276) queda en el diario
  {const s=document.createElement('style');s.textContent='body.corSi #metPill{display:none!important}';document.head.appendChild(s);}
  // en el menú
  {const f=gmRender;gmRender=function(){const r=f.apply(this,arguments);try{if(corOn()&&!$('corBox')){const gl=$('gmenu')&&$('gmenu').querySelector('.gl');if(gl){const v=gl.querySelector('.via');if(v)v.insertAdjacentHTML('beforebegin',corHTML());else gl.insertAdjacentHTML('beforeend',corHTML());}}}catch(e){corErr('menú',e);}return r;};}
  // el regreso
  if(typeof fxNostosOk==='function'){const f=fxNostosOk;fxNostosOk=function(){return f.apply(this,arguments)||(!!state&&corN()>=8);};}
  if(typeof fxEpi==='function'){const f=fxEpi;fxEpi=function(k){let t=f.apply(this,arguments);try{if(state.cor&&state.cor.on){const q=12-corN();t+=k==='volver'?(q?' En el bolsillo llevas un cordel con '+q+(q>1?' nudos':' nudo')+'. Lo cuelgas junto a la puerta.':' En el bolsillo llevas un cordel sin un solo nudo. Lo cuelgas junto a la puerta.'):' El cordel se queda atado a tu ventana, por si algún día.';}}catch(e){}return t;};}}
function corVer(){return corN()+' · '+JSON.stringify(corCuenta())+' · '+JSON.stringify(corSig());}
function corReport(){return 'El cordel: '+(!COR.on?'apagado (?cor=0)':!state?'sin partida':!(state.cor&&state.cor.on)?'aún no lo tienes':corN()+'/12 nudos '+JSON.stringify(state.cor.n)+' · pistas '+state.cor.pis.join(',')+(COR.err?' · error: '+COR.err:''));}
