// ============================================================ DIÁLOGOS VIVOS (5/12) · diez mejoras de las conversaciones
// D1 · Voz sin palabras: mientras el texto se escribe (064 TW), quien habla «murmulla» sílabas sintetizadas. El timbre sale de la
//      letra que se escribe (a, e, i, o, u suenan distinto); el tono, de la persona (mujer, hombre, anciano) con una pizca propia.
//      En Atenas la entonación sube y baja más (el griego antiguo tenía acento musical, de tono); en Roma marca más el golpe (acento de
//      intensidad). Es una evocación, no una reconstrucción de la pronunciación.
// D2 · Plano de conversación: la cámara ya se acercaba y encuadraba a quien habla (040 talkCamera); ahora además se oscurecen los bordes.
// D3 · Retrato: la primera vez que hablas con alguien se hace una foto pequeña de su figura 3D (de cara, con la ciudad detrás) y
//      sustituye a la letra del círculo; mientras habla, el retrato se mueve un poco.
// D4 · Por partes: los textos largos se dividen en golpes cortos; clic en el texto o barra espaciadora para seguir.
// D5 · Tono: eliges cómo preguntas (con curiosidad, con respeto, con atrevimiento, con humor). El contenido no cambia; la reacción
//      sí, según el carácter de la persona, y con las personalidades que pueden ser amigas sube o baja un poco la afinidad.
// D6 · Memoria: te recuerdan de qué hablasteis la última vez y comentan el día (fiesta, lluvia, noche) o lo que has hecho
//      (tu asociación, una corona). Complementa los rumores de 170.
// D7 · A tres: a veces alguien que está cerca se mete en la conversación y cuenta algo suyo; puedes seguir hablando con esa persona.
// D8 · Texto con vida: exclamaciones que tiemblan un instante, fechas resaltadas, susurros más pequeños y el ánimo junto al nombre.
// D9 · Prisa en los momentos tensos: en juicios, regateos y certámenes, una barra de tiempo; contestar antes da un poco de Areté
//      (una vez al día). Si se acaba no pasa nada. Se puede quitar.
// D10 · Cuaderno de conversaciones: todo lo que te han contado, por persona, con buscador (y también en el Códice).
// Opciones (botón ⚙ del diálogo): voces, por partes, efectos del texto, prisa. Se guardan en este navegador.
const DLV={set:null,last:0,nodes:null,lb:0,q:null,qi:0,lastHTML:'',por:{},porBusy:false,tone:'cur',told:{},tri:{},mood:{},timer:null,quick:0,ph:0};
function dlvSet(){if(DLV.set)return DLV.set;let s={};try{s=JSON.parse(localStorage.getItem('nostos-dlg')||'{}');}catch(e){}DLV.set=Object.assign({voz:1,partes:1,efectos:1,prisa:1},s);return DLV.set;}
function dlvSave(){try{localStorage.setItem('nostos-dlg',JSON.stringify(DLV.set));}catch(e){}}
function dlvHash(s){let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0)/4294967296;}
function dlvNpc(){return typeof dlg!=='undefined'&&dlg&&dlg.n?dlg.n:null;}
// ---------- estilos y botones de la cabecera
(function(){const st=document.createElement('style');st.textContent=
 '#dialog .dlvHb{background:none;border:1px solid rgba(217,135,74,.35);color:var(--bone,#f1e8d8);border-radius:8px;padding:2px 8px;margin-left:4px;font:inherit;cursor:pointer}#dialog .dlvHb:hover{background:rgba(217,135,74,.2)}'+
 '#dlvPop{position:absolute;right:12px;top:58px;z-index:5;background:#24190f;border:1px solid #d9874a;border-radius:10px;padding:10px 14px;font-size:.95rem;box-shadow:0 6px 20px rgba(0,0,0,.5)}#dlvPop label{display:block;margin:4px 0;cursor:pointer}'+
 '#dGlyph canvas{width:100%;height:100%;border-radius:50%;display:block}#dGlyph.dlvPor{background:#1a120c;overflow:hidden;box-shadow:0 0 0 2px var(--clay,#d9874a)}#dGlyph.dlvTalk canvas{animation:dlvBob .5s ease-in-out infinite alternate}'+
 '@keyframes dlvBob{from{transform:translateY(0) rotate(0)}to{transform:translateY(-1.5px) rotate(-1.5deg)}}'+
 '#dialog .dlvMore{color:#e8a66a;font-size:.85rem;margin-top:4px;letter-spacing:.03em;cursor:pointer}#dOpts.dlvWait{opacity:.55}'+
 '#dialog .dlvTone{font-style:italic;color:#cdbfa6;font-size:.92rem;margin:0 0 6px}#dialog .dlvMem{color:#e0c9a0}#dialog .dlvTri{margin-top:10px;padding:8px 12px;border-left:3px solid #7a9ac8;background:rgba(122,154,200,.08)}'+
 '#dlvTones{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px;font-size:.85rem}#dlvTones span{padding:2px 10px;border-radius:12px;border:1px solid rgba(217,135,74,.35);cursor:pointer;color:#dccdb2}#dlvTones span.on{background:rgba(217,135,74,.35);color:#fff}'+
 '#dlvMood{font-size:.8rem;margin-left:8px;color:#cdbfa6;font-style:normal}#dlvMood i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:4px;vertical-align:middle}'+
 '.dlvShout{display:inline-block;animation:dlvShake .45s ease-in-out 1}@keyframes dlvShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-2px)}75%{transform:translateX(2px)}}.dlvDate{color:#f0c890;font-weight:600}.dlvWhisper{font-size:.88em;opacity:.8;font-style:italic}'+
 '#dlvBar{grid-column:1/-1;height:5px;border-radius:3px;background:rgba(255,255,255,.08);margin:0 0 6px;overflow:hidden}#dlvBar b{display:block;height:100%;background:linear-gradient(90deg,#e8a66a,#d9874a);width:100%}#dlvBar.off b{background:#6a5a4a}'+
 '#dlvVig{position:fixed;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 50% 42%,transparent 45%,rgba(8,5,3,.55) 100%);z-index:1}';
 document.head.appendChild(st);
 const X=$('dX');if(X){const mk=(t,ti,fn)=>{const b=document.createElement('button');b.type='button';b.className='dlvHb';b.textContent=t;b.title=ti;b.setAttribute('aria-label',ti);b.onclick=e=>{e.stopPropagation();fn();};X.parentNode.insertBefore(b,X);return b;};
   mk('📖','Cuaderno de conversaciones',()=>{closeDialog();setTimeout(dlvBook,60);});mk('⚙','Opciones de los diálogos',dlvPop);}
 const N=$('dName');if(N&&!$('dlvMood')){const m=document.createElement('span');m.id='dlvMood';N.insertAdjacentElement('afterend',m);}})();
function dlvPop(){let p=$('dlvPop');if(p){p.remove();return;}const S=dlvSet();p=document.createElement('div');p.id='dlvPop';
  const L=[['voz','Voces que murmullan al hablar'],['partes','Textos largos por partes'],['efectos','Efectos en el texto'],['prisa','Cuenta atrás en juicios, regateos y certámenes']];
  p.innerHTML='<b>Diálogos</b>'+L.map(l=>'<label><input type="checkbox" data-k="'+l[0]+'"'+(S[l[0]]?' checked':'')+'> '+l[1]+'</label>').join('');$('dialog').appendChild(p);
  p.querySelectorAll('input').forEach(i=>i.onchange=()=>{S[i.dataset.k]=i.checked?1:0;dlvSave();});p.addEventListener('keydown',e=>e.stopPropagation());}
// ---------- D1: voz sin palabras
const DLV_F={a:800,e:520,i:320,o:460,u:360,'á':800,'é':520,'í':320,'ó':460,'ú':360};
function dlvVoiceBase(){const n=dlvNpc(),L=(n&&n.look)||{},key=n?n.id:($('dName').textContent||'x');
  const old=!!(L.beardC||(L.hair&&/^#[c-f]/i.test(L.hair))),fem=!!L.female||/sacerdotisa|vestal|mujer|madre|niña|hija|esposa|nodriza|vendedora|hetera|matrona/i.test((n&&n.title)||'');
  return (fem?225:old?100:122)*(0.9+dlvHash(key)*0.2);}
function dlvBlip(ch){if(!dlvSet().voz||typeof aOK!=='function'||!aOK())return;const c=AUD.ctx,t=c.currentTime+0.005;const v=DLV_F[ch.toLowerCase()];const gr=MODE!=='roma';
  const f0=DLV.f0*(v?1:1.06)*(gr&&v?(1+0.14*Math.sin(DLV.ph+=1.7)):1)*(0.97+Math.random()*0.06);
  const o=c.createOscillator();o.type='triangle';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f0*(gr?1.04:0.94),t+0.06);
  const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=v||1500;bp.Q.value=v?4:2;const g=c.createGain();const pk=(v?0.09:0.05)*(!gr&&v&&Math.random()<0.3?1.5:1);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(pk,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+0.075);o.connect(bp);bp.connect(g);g.connect(AUD.master);o.start(t);o.stop(t+0.09);}
{const f=twTick;twTick=function(dt){const r=f.apply(this,arguments);try{if(TW.nodes!==DLV.nodes){DLV.nodes=TW.nodes;DLV.last=0;DLV.f0=dlvVoiceBase();}
  if(TW.on||DLV.last){let s=0,cur=null;for(const o of TW.nodes){s+=o.n.nodeValue.length;if(o.n.nodeValue.length&&o.n.nodeValue.length<o.full.length&&!cur)cur=o.n;}
    const now=performance.now();if(s>DLV.last&&now-DLV.lb>62&&(dlvNpc()||$('dName').textContent)){const nd=cur||(TW.nodes[Math.min(TW.i,TW.nodes.length-1)]||{}).n;const ch=nd?nd.nodeValue.slice(-1):'';if(/[a-záéíóúñü]/i.test(ch)){DLV.lb=now;dlvBlip(ch);}}
    DLV.last=TW.on?s:0;}}catch(e){}return r;};}
// ---------- D2: viñeta durante el plano de conversación · D3 retrato que se mueve · D9 barra de tiempo
let DLV_VIG=null;
gfHook('335-dialogos',function(dt){try{if(!DLV_VIG&&renderer&&renderer.domElement){DLV_VIG=document.createElement('div');DLV_VIG.id='dlvVig';renderer.domElement.insertAdjacentElement('afterend',DLV_VIG);}
  if(DLV_VIG){const k=typeof TCAM!=='undefined'?TCAM.k:0;const o=String(Math.round(k*100)/100);if(DLV_VIG.style.opacity!==o)DLV_VIG.style.opacity=o;}}catch(e){}
  const G=$('dGlyph');if(G){const t=!!(TW.on&&G.classList.contains('dlvPor'))&&!GF.reduced;if(G.classList.contains('dlvTalk')!==t)G.classList.toggle('dlvTalk',t);}
  if(DLV.timer){const T=DLV.timer,b=$('dlvBar');if(!b||$('dialog').hidden){DLV.timer=null;}else{T.left-=dt;const w=Math.max(0,T.left/T.tot);b.firstChild.style.width=(w*100).toFixed(1)+'%';if(T.left<=0){b.classList.add('off');DLV.timer=null;}}}});
// ---------- D3: retrato
function dlvPortrait(n){try{const G=$('dGlyph');if(!G||!n)return;if(DLV.por[n.id]){dlvPutPor(G,DLV.por[n.id],n);return;}
  if(DLV.porBusy)return;const o=(typeof npcObjs!=='undefined'?npcObjs:[]).find(q=>q.data===n);if(!o||!o.g||o.g.visible===false)return;DLV.porBusy=true;
  setTimeout(()=>{DLV.porBusy=false;try{if(!dlg||dlg.n!==n||$('dialog').hidden)return;const g=o.g;const fy=floorAt(g.position.x,g.position.z);let top=fy+1.6;const bb=new THREE.Box3(),cc=new THREE.Vector3();g.updateMatrixWorld(true);
    g.traverse(m=>{if(!m.isMesh||m.visible===false)return;bb.setFromObject(m);bb.getCenter(cc);if(Math.hypot(cc.x-g.position.x,cc.z-g.position.z)<0.45&&bb.max.y<fy+2.15&&bb.max.y>top)top=bb.max.y;});const by=isFinite(g.position.y)?g.position.y:fy,sc=g.scale.y||1;top=Math.min(top,by+1.72*sc);const hy=Math.max(by+1.2*sc,top-0.2*sc);let dx=player.x-g.position.x,dz=player.z-g.position.z,l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
    const cam=new THREE.PerspectiveCamera(32,1,0.3,400);cam.position.set(g.position.x+dx*1.05,hy+0.02,g.position.z+dz*1.05);cam.lookAt(g.position.x,hy-0.05,g.position.z);
    const S=112,rt=new THREE.WebGLRenderTarget(S,S);rt.texture.encoding=renderer.outputEncoding;const prev=renderer.getRenderTarget();
    renderer.setRenderTarget(rt);renderer.render(scene,cam);const buf=new Uint8Array(S*S*4);renderer.readRenderTargetPixels(rt,0,0,S,S,buf);renderer.setRenderTarget(prev);rt.dispose();
    const cv=document.createElement('canvas');cv.width=cv.height=S;const x=cv.getContext('2d'),im=x.createImageData(S,S);for(let r=0;r<S;r++)im.data.set(buf.subarray((S-1-r)*S*4,(S-r)*S*4),r*S*4);x.putImageData(im,0,0);
    DLV.por[n.id]=cv;dlvPutPor(G,cv,n);}catch(e){}},750);}catch(e){DLV.porBusy=false;}}
function dlvPutPor(G,cv,n){G.textContent='';G.appendChild(cv);G.classList.add('dlvPor');G.title=n.name;}
{const f=jmDlg;jmDlg=function(){const G=$('dGlyph');if(G)G.classList.remove('dlvPor','dlvTalk');const r=f.apply(this,arguments);try{dlvAfterJm(arguments);}catch(e){}return r;};}
// ---------- D4: textos largos por partes
function dlvChunks(B){const P=[...B.children];if(!P.length||P.some(p=>p.tagName!=='P'||p.querySelector('input,button,img,canvas,table,ul,ol,details')))return null;
  const len=B.textContent.length;if(len<380)return null;const pieces=[];
  for(const p of P){const h=p.innerHTML,cls=p.className;if(p.textContent.length>300&&!/<(?!\/?(b|i|em|strong)\b)/.test(h)){const S=h.split(/(?<=[.!?»…])\s+(?=[«¿¡A-ZÁÉÍÓÚÑ])/);let cur='';
      for(const s of S){if(cur&&(cur+' '+s).replace(/<[^>]+>/g,'').length>230){pieces.push('<p'+(cls?' class="'+cls+'"':'')+'>'+cur+'</p>');cur=s;}else cur=cur?cur+' '+s:s;}if(cur)pieces.push('<p'+(cls?' class="'+cls+'"':'')+'>'+cur+'</p>');}
    else pieces.push(p.outerHTML);}
  const out=[];let cur='',cl=0;for(const h of pieces){const t=h.replace(/<[^>]+>/g,'').length;if(cur&&cl+t>260){out.push(cur);cur=h;cl=t;}else{cur+=h;cl+=t;}}if(cur)out.push(cur);return out.length>1?out:null;}
function dlvShow(){const B=$('dBody');if(!B||!DLV.q)return;const i=DLV.qi,n=DLV.q.length;
  DLV.lastHTML=DLV.q[i]+(i<n-1?'<div class="dlvMore">▸ sigue ('+(i+1)+'/'+n+') · clic o barra espaciadora</div>':'');B.innerHTML=DLV.lastHTML;DLV.mine=B.firstChild;B.scrollTop=0;$('dOpts').classList.toggle('dlvWait',i<n-1);if(i>=n-1)DLV.q=null;}
function dlvNext(){if(!DLV.q)return false;if(TW.on){twFinish();return true;}DLV.qi++;dlvShow();return true;}
(function(){const B=$('dBody');if(!B)return;new MutationObserver(()=>{try{if(DLV.mine&&B.firstChild===DLV.mine)return;DLV.mine=null;DLV.q=null;$('dOpts').classList.remove('dlvWait');
    if(!dlvSet().partes||GF.reduced||$('dialog').hidden)return;if(TW.on){let L=0;for(const o of TW.nodes)L+=o.full.length;if(L<380)return;twFinish();}const C=dlvChunks(B);if(!C)return;DLV.q=C;DLV.qi=0;dlvShow();}catch(e){}}).observe(B,{childList:true});
  B.addEventListener('click',e=>{if(DLV.q&&!TW.on){dlvNext();e.stopPropagation();}},true);
  addEventListener('keydown',e=>{if(e.code==='Space'&&ui==='dialog'&&DLV.q&&!$('dialog').hidden){e.preventDefault();e.stopPropagation();dlvNext();}},true);
  addEventListener('keyup',e=>{if(e.code==='Space'&&ui==='dialog'&&(DLV.q||DLV.qi))e.preventDefault();},true);})();
// ---------- D5 tono · D6 memoria · D7 a tres (al elegir un tema)
const DLV_TONES=[['cur','Con curiosidad'],['res','Con respeto'],['atr','Con atrevimiento'],['gra','Con humor']];
function dlvKind(n){const t=(n.title||'')+' '+(n.name||'');if(/arcont|prítano|sacerdot|magistr|senador|cónsul|pretor|edil|emperador|vestal|pontíf|estratego|general|augur|flamen|jurado|juez|censor|tribuno|rey|reina|emperatriz/i.test(t))return 'aut';
  if(/filósof|sofist|poeta|maestr|gramát|médic|historiad|orador|retór|escultor|pintor|arquitect|astrónom|geómetr|comedi|dramat/i.test(t))return 'sab';return 'pue';}
const DLV_LIKE={aut:{res:1,atr:-1,gra:-1,cur:0},sab:{cur:1,atr:1,res:0,gra:0},pue:{gra:1,cur:1,res:0,atr:0}};
const DLV_REACT={cur:{1:'Se le iluminan los ojos: le encanta que le pregunten con ganas de saber.',0:'Asiente y se pone a explicar.',[-1]:'Suspira: hoy no tiene muchas ganas de preguntas.'},
 res:{1:'Agradece tu cortesía con una pequeña inclinación de cabeza.',0:'Te contesta con la misma formalidad.',[-1]:'Tanta ceremonia le hace sonreír un poco.'},
 atr:{1:'Se ríe: le gusta la gente que no se anda con rodeos.',0:'Levanta una ceja, pero contesta.',[-1]:'Frunce el ceño: no le ha gustado el tono.'},
 gra:{1:'Suelta una carcajada antes de contestar.',0:'Sonríe por compromiso.',[-1]:'No le ha hecho ninguna gracia.'}};
function dlvMem(){if(!state.dlvm||typeof state.dlvm!=='object')state.dlvm={};return state.dlvm;}
function dlvTopicClick(n,ti,title){const B=$('dBody'),d=state.day||1;
  try{dlvMem()[n.id]={d,t:title,h:Math.round(clock.h)};save();}catch(e){}
  try{const sc=(DLV_LIKE[dlvKind(n)]||{})[DLV.tone]||0;DLV.mood[n.id]=sc;const p=document.createElement('p');p.className='dlvTone';p.textContent='('+DLV_REACT[DLV.tone][sc]+')';B.insertBefore(p,B.firstChild);
    if(sc&&typeof FRIENDS!=='undefined'&&FRIENDS[n.id]&&DLV.told['af:'+n.id]!==d){DLV.told['af:'+n.id]=d;const a=fz(n.id);a.p=Math.max(0,Math.min(100,(a.p||0)+sc));save();}dlvMood(n);}catch(e){}
  try{if(DLV.tri[n.id]===d||Math.random()>0.28)return;const me=npcObjs.find(o=>o.data===n);if(!me||!me.g)return;
    const L=npcObjs.filter(o=>o.data&&o.data!==n&&o.data.topics&&o.data.topics.length&&o.g&&o.g.visible!==false&&Math.hypot(o.g.position.x-me.g.position.x,o.g.position.z-me.g.position.z)<16);if(!L.length)return;
    const o=L[Math.floor(Math.random()*L.length)],m=o.data,t=m.topics[Math.floor(Math.random()*m.topics.length)];const tx=String(t[1]).replace(/<[^>]+>/g,' ');const s=(tx.match(/[^.!?]+[.!?]+/g)||[tx]).slice(0,2).join(' ').slice(0,260);
    DLV.tri[n.id]=d;const div=document.createElement('div');div.className='dlvTri';div.innerHTML='<b>'+m.name+'</b> <span class="sub">('+m.title+')</span>, que estaba cerca, se mete en la conversación: «'+s.trim()+'»';B.appendChild(div);
    const O=$('dOpts'),k=O.querySelectorAll('button').length+1,b=document.createElement('button');b.innerHTML='<span class="n">'+k+'</span><span>Seguir hablando con '+m.name+'</span>';b.onclick=()=>{closeDialog();setTimeout(()=>{try{openDialog(m);}catch(e){}},80);};O.appendChild(b);}catch(e){}}
{const f=renderOpts;renderOpts=function(){const r=f.apply(this,arguments);try{const n=dlvNpc();if(n&&n.topics){const O=$('dOpts');
  const titles=n.topics.map(t=>t[0]);O.querySelectorAll('button').forEach(b=>{const sp=b.querySelectorAll('span')[1];if(!sp)return;const i=titles.indexOf(sp.textContent);if(i<0||b._dlv)return;b._dlv=1;const g=b.onclick;
    b.onclick=function(){const r2=g.apply(this,arguments);try{if(dlg&&dlg.n===n)dlvTopicClick(n,i,titles[i]);}catch(e){}return r2;};});
  let T=$('dlvTones');if(T)T.remove();T=document.createElement('div');T.id='dlvTones';T.setAttribute('aria-label','Tono de tus preguntas');
  T.innerHTML='<span style="border:none;cursor:default;padding-left:0">Preguntas…</span>'+DLV_TONES.map(t=>'<span role="radio" tabindex="0" data-t="'+t[0]+'" class="'+(DLV.tone===t[0]?'on':'')+'" aria-checked="'+(DLV.tone===t[0])+'">'+t[1].toLowerCase()+'</span>').join('');
  T.querySelectorAll('[data-t]').forEach(s=>{s.onclick=e=>{e.stopPropagation();DLV.tone=s.dataset.t;T.querySelectorAll('[data-t]').forEach(q=>{q.classList.toggle('on',q===s);q.setAttribute('aria-checked',q===s);});};});
  O.insertBefore(T,O.firstChild);}}catch(e){}return r;};}
function dlvGreet(n){const B=$('dBody'),d=state.day||1,m=dlvMem()[n.id],L=[];
  if(m&&m.t){const dd=d-m.d,t='«'+m.t.replace(/[¿?]/g,'')+'»';L.push(dd<=0?'«¿Otra vez por aquí? Hace un rato me preguntabas: '+t+'.»':dd===1?'«Ayer me preguntaste: '+t+'. ¿Lo has pensado?»':dd<7?'«Hace unos días hablamos de '+t+'.»':'«¡Cuánto tiempo! La última vez me preguntaste: '+t+'.»');}
  if(DLV.told['c:'+n.id]!==d){const C=[];
    try{const F=festOfDay(d);if(F&&F.title)C.push('«Hoy es '+F.title+'. ¿Vas a ir?»');}catch(e){}
    try{const w=wxz();if(w.k==='lluvia'||w.k==='tormenta')C.push('«¡Menudo día para andar por la calle con esta lluvia!»');}catch(e){}
    try{const h=clock.h;if(h>=21||h<5)C.push(MODE==='roma'?'«¿Por la calle a estas horas? De noche, en Roma, mira bien dónde pisas y quién te sigue.»':'«¿A estas horas por ahí? Cuidado con los ladrones de mantos, que de noche abundan.»');else if(h<7.5)C.push('«¡Qué temprano te has levantado!»');}catch(e){}
    try{const z=asoz(),ks=Object.keys(z.m||{});if(ks.length){const D=asDef(ks[0]);if(D)C.push('«Me han dicho que ahora vas con '+D.n+'.»');}}catch(e){}
    try{const c=Object.keys(jpz().crowns||{}).length;if(c)C.push('«¡Tú eres quien ganó '+(c>1?'aquellas coronas':'aquella corona')+'! Se habla de ello.»');}catch(e){}
    if(C.length){L.push(C[Math.floor(dlvHash(n.id+d)*C.length)]);DLV.told['c:'+n.id]=d;}}
  if(L.length){const p=document.createElement('p');p.className='sub dlvMem';p.innerHTML=L.join(' ');B.appendChild(p);}}
function dlvMood(n){const M=$('dlvMood');if(!M)return;if(!n){M.innerHTML='';return;}let s=DLV.mood[n.id];try{if(s===undefined&&typeof FRIENDS!=='undefined'&&FRIENDS[n.id]){const p=fz(n.id).p||0;s=p>=40?1:0;}}catch(e){}
  const W=s>0?['#9ac86a','buen humor']:s<0?['#d86a4a','algo molesto']:['#c8b88a','tranquilo'];M.innerHTML='<i style="background:'+W[0]+'"></i>'+W[1];M.title='Ánimo';}
{const f=openDialog;openDialog=function(n){const r=f.apply(this,arguments);try{const G=$('dGlyph');if(G)G.classList.remove('dlvPor','dlvTalk');if(dlg&&dlg.n===n&&n&&n.topics){dlvGreet(n);dlvMood(n);dlvPortrait(n);}DLV.timer=null;}catch(e){}return r;};}
// ---------- D8: efectos en el texto (cuando termina de escribirse)
function dlvFx(){if(!dlvSet().efectos)return;const B=$('dBody');if(!B||B.dataset.dlvfx===B.textContent.length+'')return;B.dataset.dlvfx=B.textContent.length+'';
  const W=document.createTreeWalker(B,NodeFilter.SHOW_TEXT),L=[];for(let t=W.nextNode();t;t=W.nextNode()){const p=t.parentElement;if(!p||p.closest('.dlvShout,.dlvDate,.dlvWhisper,.dlvMore,button,a'))continue;L.push(t);}
  const RE=/(¡[^!¡]{2,80}!)|(\b\d{1,4}\s?(?:a\.\s?C\.|d\.\s?C\.))|(«[^»]{0,140}(?:susurr|en voz baja|secreto)[^»]{0,140}»)/g;
  for(const t of L){const s=t.nodeValue;RE.lastIndex=0;if(!RE.test(s))continue;RE.lastIndex=0;const fr=document.createDocumentFragment();let i=0,m;
    while((m=RE.exec(s))){if(m.index>i)fr.appendChild(document.createTextNode(s.slice(i,m.index)));const sp=document.createElement('span');sp.className=m[1]?(GF.reduced?'':'dlvShout'):m[2]?'dlvDate':'dlvWhisper';sp.textContent=m[0];fr.appendChild(sp);i=m.index+m[0].length;}
    if(i<s.length)fr.appendChild(document.createTextNode(s.slice(i)));t.parentNode.replaceChild(fr,t);}}
{const f=glossScan;glossScan=function(){const r=f.apply(this,arguments);try{if(!(typeof TW!=='undefined'&&TW.on))dlvFx();}catch(e){}return r;};}
// ---------- D9: cuenta atrás en los momentos tensos
const DLV_TENSE=/juicio|pleito|lisias|regate|certamen|vendedor|vendedora|alfarero|mercader|asamblea|senado|debate|linde|buey|tocón|inválido|incienso/i;
function dlvAfterJm(A){const title=String(A[2]||''),who=String(A[1]||''),opts=A[4]||[];const G=$('dGlyph');if(G)G.classList.remove('dlvPor');dlvMood(null);DLV.timer=null;
  if(!dlvSet().prisa||opts.length<2||!DLV_TENSE.test(title+' '+who+' '+$('dTitle').textContent))return;if(opts.some(o=>/^(Seguir|Vale|Cerrar)$/.test(o[0])))return;
  const O=$('dOpts');const bar=document.createElement('div');bar.id='dlvBar';bar.title='Contesta antes de que se acabe (sin castigo si no llegas)';bar.innerHTML='<b></b>';O.insertBefore(bar,O.firstChild);
  const tot=Math.max(10,Math.min(20,8+title.length/10));DLV.timer={tot,left:tot};const tk={};DLV.tok=tk;
  O.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(DLV.tok!==tk||!DLV.timer)return;DLV.timer=null;const d=state.day||1;if(DLV.quick!==d){DLV.quick=d;try{qAdd('ar',1,'Respuesta rápida en un momento tenso');}catch(e){}}else{try{gfFloat('⚡ rápido','#f0c890');}catch(e){}}},true));}
// ---------- D10: cuaderno de conversaciones
function dlvHeard(){const L=[],npcs=typeof NPCS!=='undefined'?NPCS:[];for(const n of npcs){if(!n||!n.topics)continue;const s=state.seen[n.id];const xs=state.seen['x:'+n.id]||[];const more=(typeof MORE!=='undefined'&&MORE[n.id])||[];
    const T=[];if(Array.isArray(s))for(const i of s)if(n.topics[i])T.push(n.topics[i]);for(const i of xs)if(more[i])T.push(more[i]);if(T.length)L.push({n,T});}return L;}
function dlvBook(){const L=dlvHeard();const strip=h=>String(h).replace(/<[^>]+>/g,' ');
  const o=eduOverlay('dlvBook','Cuaderno de conversaciones','<p style="opacity:.8">Lo que te han contado, persona por persona. '+L.length+' personas, '+L.reduce((a,e)=>a+e.T.length,0)+' temas. Cada persona dice si es histórica o inventada; las fuentes de cada lección están en la Biblioteca (B).</p><input id="dlvQ" placeholder="Buscar una palabra (ostracismo, toga, Pericles…)" style="width:100%;box-sizing:border-box;font:inherit;padding:8px;border-radius:8px;border:1px solid #6a4a30;background:#1a120c;color:#f1e8d8"><div id="dlvL"></div>');
  const draw=q=>{q=(q||'').toLowerCase();$('dlvL').innerHTML=L.map(e=>{const T=e.T.filter(t=>!q||(e.n.name+' '+t[0]+' '+strip(t[1])).toLowerCase().includes(q));if(!T.length)return '';const hist=typeof HIST!=='undefined'&&HIST.has(e.n.id);
    return '<h4 style="color:#f0c890;margin:14px 0 4px">'+(e.n.glyph||'')+' '+e.n.name+' <span style="font-weight:normal;opacity:.75">· '+e.n.title+' · '+(hist?'personaje histórico':'personaje inventado')+'</span></h4>'+
      T.map(t=>'<details style="margin:2px 0"><summary>'+t[0]+'</summary><p style="margin:4px 0 8px 14px">'+t[1]+'</p></details>').join('')+(LESSONS[e.n.id]&&LESSONS[e.n.id].src?'<p class="muted" style="margin-left:14px">Fuentes: '+LESSONS[e.n.id].src+'</p>':'');}).join('')||'<p>Nada con esa palabra.</p>';};
  draw('');const q=$('dlvQ');q.addEventListener('input',()=>draw(q.value));q.addEventListener('keydown',e=>e.stopPropagation());return o;}
{const f=eduEntries;eduEntries=function(){const E=f.apply(this,arguments);try{for(const e of dlvHeard())for(const t of e.T)E.push({c:'Conversaciones',n:e.n.name+': '+t[0],t:String(t[1]).replace(/<[^>]+>/g,' ')});}catch(e){}return E;};}
(function(){const T=document.querySelector('#journal .tabs');if(!T)return;const b=document.createElement('button');b.type='button';b.textContent='Conversaciones';b.title='Cuaderno de conversaciones';b.onclick=e=>{e.stopPropagation();try{closeModals();}catch(x){}setTimeout(dlvBook,30);};T.appendChild(b);})();
// al cerrar: limpiar
{const f=closeDialog;closeDialog=function(){DLV.q=null;DLV.timer=null;const p=$('dlvPop');if(p)p.remove();try{$('dOpts').classList.remove('dlvWait');}catch(e){}return f.apply(this,arguments);};}
function dlvReport(){const S=dlvSet();return 'Diálogos vivos: voz '+S.voz+' partes '+S.partes+' efectos '+S.efectos+' prisa '+S.prisa+' · retratos '+Object.keys(DLV.por).length+' · tono '+DLV.tone+' · memoria '+Object.keys(dlvMem()).length+' · cuaderno '+dlvHeard().length;}
