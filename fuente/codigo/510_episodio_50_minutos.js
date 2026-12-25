// ============================================================ EPISODIO DE 50 MINUTOS (25/12, propuesta 9): EL MOTOR  ·  ?epi=0 lo apaga
// Dentro del modo Clase (partida aparte, sin el resto del juego por medio). Se entra por el selector de lecciones o con ?episodio=1 en el enlace.
// Fases: pre (4 preguntas sin corregir) → intro → busca (preguntar por la ciudad, apuntar pistas y ponerlas frente a frente) → secreto → juicio
// (dos respuestas, cada una con dos pruebas) → fin (desenlace, lo real y lo inventado, las 4 preguntas otra vez, debate, encuesta e informe).
// Siempre cabe en la clase: se elige 30, 40 o 50 minutos; al agotarse el tiempo de investigar, el juez llama y se termina con lo que se tenga.
// No hay solución: se mide si las pruebas elegidas sostienen lo que se dice. Los casos están en 509. Prefijo epx.
const EPX={on:!/[?&]epi=0/.test(location.search),auto:/[?&]episodio=1/.test(location.search),W:{},t:0,l:0,bk:'',sel:[],miss:0,saveT:0,err:null};
const epxErr=(w,e)=>{EPX.err=w+': '+String(e&&e.message||e).slice(0,110);console.warn('epi',w,e);};
const EPX_MIN={30:[4,16,10],40:[5,24,11],50:[5,32,13]};   // [preguntas y encargo, investigación, juicio y cierre]
function epxC(){return EPX_CASO[MODE==='roma'?'roma':'atenas'];}
function epxZ(){const Z=clsZ();return Z.ep&&typeof Z.ep==='object'&&Z.ep.c===MODE?Z.ep:null;}
function epxRun(){const z=CLS.on&&EPX.on&&epxZ();return !!z&&z.fase!=='fin';}
function epxLeft(z){return Math.max(0,EPX_MIN[z.T][1]*60+(z.mas||0)-z.t);}
function epxHas(k){const z=epxZ();return !k||!!(z.k[k]||z.x[k]||z.f[k]);}
function epxLearn(k){const z=epxZ();if(!k||z.k[k])return false;z.k[k]=Math.round(z.t)||1;save();try{nlog('episodio_pista',k);}catch(e){}return true;}
function epxOv(t,h,x){const o=eduOverlay('epxBox',t,h);o.setAttribute('role','dialog');o.setAttribute('aria-label',t);const X=o.querySelector('.eduX');if(x===false)X.hidden=true;else if(x)X.onclick=x;o.scrollTop=0;return o;}
function epxBtns(o,L){const d=document.createElement('div');d.className='gmGo';for(const[t,f,c]of L){const b=document.createElement('button');b.type='button';b.innerHTML=t;b.onclick=f;if(c)b.className=c;d.appendChild(b);}o.firstChild.appendChild(d);setTimeout(()=>{const b=d.querySelector('button');b&&b.focus({preventScroll:true});},40);return d;}
{const st=document.createElement('style');st.textContent='#epxHud{position:fixed;left:14px;top:calc(14px + env(safe-area-inset-top,0px));z-index:19;max-width:min(330px,46vw);background:rgba(18,13,10,.86);border:1px solid #8a5f38;border-radius:12px;padding:10px 14px;color:#f1e8d8;font:15px/1.35 Alegreya,Georgia,serif}#epxHud b{color:#f0c890}#epxHud .tm{font-size:.86rem;opacity:.85}#epxHud.poco .tm{color:#ffb27a;opacity:1}'+
 '#epxBox .epQ{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:center;padding:7px 0;border-bottom:1px solid rgba(138,95,56,.4)}#epxBox .epQ small{opacity:.75}#epxBox .epQ button,.epCard{font:inherit;padding:7px 14px;border-radius:8px;border:1px solid #8a5f38;background:rgba(40,30,22,.9);color:#f1e8d8;cursor:pointer}#epxBox .epQ button:hover,.epCard:hover{border-color:#d9874a}'+
 '.epCard{display:block;width:100%;text-align:left;margin:0 0 14px;padding:14px 16px;border-color:#d9874a;background:linear-gradient(100deg,rgba(94,52,24,.95),rgba(40,28,20,.95))}.epCard b{display:block;font-size:1.25rem;margin:2px 0}.epCard .n{font-size:.8rem;letter-spacing:.08em;color:#f0c890}#epxBox h4{color:#f0c890;margin:18px 0 4px}#epxBox p{line-height:1.5}#epxBox .gmGo button.no{background:none;color:#f1e8d8}'+
 'body.epxOn #jmEnc{display:none!important}#epxBox .gmGo{bottom:-16px;padding-bottom:18px}#epxBox .epC{background:rgba(217,135,74,.14);border-left:3px solid #d9874a;padding:8px 12px;margin:6px 0;border-radius:0 8px 8px 0}@media(min-width:900px){#epxBox .gmKn.dos{display:grid;grid-template-columns:1fr 1fr;gap:0 12px;align-items:start}}@media(max-width:700px){#epxHud{font-size:13px;padding:7px 10px}}';document.head.appendChild(st);}
// ---------------------------------------------------------------- empezar: cuánto tiempo hay y qué sabéis ya
function epxMenu(){const C=epxC(),z=epxZ();clsPickClose();
  const o=epxOv('Episodio · '+C.t,'<p style="font-size:1.15rem">'+C.lema+'</p><p>Una partida completa: un encargo, una investigación por la ciudad, un juicio y un final. Las respuestas las decidís vosotros.</p>'+
    (z&&z.fase!=='fin'?'<p class="epC">Hay un episodio empezado: '+Object.keys(z.k).length+' pistas y '+Math.ceil(epxLeft(z)/60)+' minutos para investigar.</p>':'')+'<h4>'+(z&&z.fase!=='fin'?'O empezar de nuevo: ':'')+'¿Cuánto tiempo tenéis?</h4><p>El juego se encarga de terminar a tiempo, aunque quede algo por descubrir.</p>',()=>{$('epxBox').remove();ui='play';setTimeout(clsPick,60);});
  epxBtns(o,[...(z&&z.fase!=='fin'?[['Continuar',()=>{o.remove();epxResume();}]]:[]),...[50,40,30].map(T=>[T+' minutos',()=>epxPre(T),z&&z.fase!=='fin'?'no':'']),['Guion para el docente',()=>epxGuion(),'no']]);}
function epxPre(T){const C=epxC();clsZ().ep={T,t:0,k:{},x:{},s:{},f:{},bad:0,fase:'pre',c:MODE};save();try{nlog('episodio_empieza',T);}catch(e){}
  const o=epxOv('Antes de empezar: ¿qué sabéis ya?','<p style="opacity:.85">Cuatro preguntas. No cuentan para nada: volverán al final, para ver qué ha cambiado.</p><div class="epP"></div>',false);let i=0,ok=0;
  const next=()=>{if(i>=C.pre.length){const z=epxZ();z.pre=ok;z.fase='intro';save();o.remove();epxIntro();return;}cdcAsk(o.querySelector('.epP'),C.pre[i],'Pregunta '+(i+1)+' de '+C.pre.length,false,v=>{if(v)ok++;i++;next();});};next();}
function epxIntro(){const C=epxC(),A=qjPlace(C.at);ui='clase';clsFade(true,()=>{try{epxPeople();clock.h=C.h;updateSky();epxPut(EPX.W[C.juez]);}catch(e){epxErr('intro',e);}
  setTimeout(()=>{clsFade(false);clsCine({epi:1,cat:'Episodio',t:C.t,cine:C.cine,cs:1.1},{x:A.x,z:A.z});},1100);});}
{const f=clsScene;clsScene=function(l){if(!l||!l.epi)return f.apply(this,arguments);const C=epxC(),J=C.P[C.juez],w=EPX.W[C.juez];if(w)focus={kind:'clase',x:w.x,z:w.z};
  vmS(J.g,J.n,J.s,C.intro,[['Empezar a preguntar',()=>{const z=epxZ();z.fase='busca';z.t=0;save();closeDialog();toast('<span class="label">El episodio</span><br>Sigue la luz verde o abre el cuaderno (tecla <b>L</b>): dice dónde está cada persona y te puede llevar.');}]]);};}
function epxResume(){const z=epxZ(),C=epxC();epxPeople();if(z.fase==='pre'){epxPre(z.T);return;}if(z.fase==='intro'){epxIntro();return;}ui='play';if(z.fase!=='busca')z.fase='busca';clock.h=C.h;epxPut(EPX.W[C.juez]);}
// ---------------------------------------------------------------- las personas del caso
function epxWhere(id){const S=epxC().P[id].S;let r=S[0];for(const s of S)if(!s[0]||epxHas(s[0]))r=s;return r;}
function epxPeople(){const C=epxC();for(const id in C.P){const P=C.P[id];try{if(!EPX.W[id]){const w=qjPerson([player.x,player.z],P.look,'qj:epx:'+id,P.n,P.s);w.id=id;w.at='';EPX.W[id]=w;}epxMoveTo(id);}catch(e){epxErr('persona '+id,e);}}}
function epxMoveTo(id){const w=EPX.W[id],s=epxWhere(id),k=s.join('|');if(!w||w.at===k)return;const hid=s[1]==='no',f=hid?[player.x,player.z+9000]:artAnchor(s[1],s[2],s[3]);if(!f){EPX.err='sin sitio: '+s[1];return;}
  w.at=k;w.pl=s[1];w.off=hid;qjMove(w,f);w.x=f[0];w.z=f[1];w.g.visible=!hid;}
// el jugador, a un paso de esa persona y mirándola
function epxPut(w){if(!w)return;let f=null;for(const r of[3.2,4.5,6])for(let k=0;k<8&&!f;k++){const a=k*Math.PI/4,x=w.x+Math.sin(a)*r,z=w.z+Math.cos(a)*r;if(isFree(x,z,0.5)&&Math.abs(floorAt(x,z)-floorAt(w.x,w.z))<1)f=[x,z];}
  f=f||findFree(w.x,w.z+4,0.5);player.x=f[0];player.z=f[1];player.feet=floorAt(f[0],f[1]);player.camY=player.feet+player.eye;player.vy=0;player.yaw=Math.atan2(player.x-w.x,player.z-w.z);player.pitch=0;try{if(MOUNT.riding)dismount();}catch(e){}FLY.on=false;w.g.rotation.y=Math.atan2(player.x-w.x,player.z-w.z);}
function epxGo(w,then){const b=$('epxBox');if(b)b.remove();ui='clase';clsFade(true,()=>{try{epxPut(w);}catch(e){epxErr('ir',e);}setTimeout(()=>{clsFade(false);ui='play';if(then)then();},700);});}
function epxFree(id){const z=epxZ();return (epxC().P[id].T||[]).map((q,i)=>[q,i]).filter(([q,i])=>!z.s[id+i]&&(!q[3]||epxHas(q[3])));}
function epxOpen(){const C=epxC();return Object.keys(C.P).filter(id=>id!==C.juez&&EPX.W[id]&&!EPX.W[id].off&&epxFree(id).length);}
function epxLio(){const L=epxC().lio,z=epxZ();return L&&z.f.ido&&!z.f.lio?qjPlace(L.at):null;}
// ---------------------------------------------------------------- hablar
QJ.h.epx=function(id){if(!epxRun())return;const C=epxC(),z=epxZ();if(id===C.juez)return epxJuez();epxTalk(id);};
function epxTalk(id,html){const C=epxC(),P=C.P[id],z=epxZ(),first=!z.s[id];z.s[id]=1;const B=[];
  P.T.forEach((q,i)=>{if(q[3]&&!epxHas(q[3]))return;const d=z.s[id+i];if(d)return;B.push([q[0],()=>{z.s[id+i]=1;const n=epxLearn(q[2]);if(n)try{sfxChime();}catch(e){}save();
    epxTalk(id,'<p>'+q[1]+'</p>'+(n?'<p class="sub">✎ Apuntado en el cuaderno: '+C.K[q[2]][1]+'</p>':''));},'quiz']);});
  const done=P.T.filter((q,i)=>z.s[id+i]);
  if(done.length)B.push(['Repasar lo que te ha dicho',()=>epxTalk(id,done.map(q=>'<p><b>'+q[0]+'</b><br>'+q[1]+'</p>').join(''))]);
  B.push(vmBye);vmS(P.g,P.n,P.s,html||(first||!done.length?P.hi:'<p>'+(B.length>2?'«¿Algo más?»':'«No sé más que lo que te he dicho».')+'</p>'),B);}
function epxJuez(){const C=epxC(),P=C.P[C.juez],n=Object.keys(epxZ().k).length,k=epxOpen().length;
  vmS(P.g,P.n,P.s,n<4?'<p>«Todavía no me traes casi nada. Pregunta por la ciudad y vuelve».</p>':'<p>«¿Ya tienes las dos respuestas?»</p>'+(k?'<p class="sub">Aún te queda gente por escuchar: '+k+(k===1?' persona':' personas')+'. Tienes '+n+' pistas.</p>':''),
   [...(n>=4?[['Sí. Que empiece el juicio',()=>{closeDialog();epxSecreto();},'quiz']]:[]),['Repasar el encargo',()=>vmS(P.g,P.n,P.s,C.intro,[vmBye])],['Todavía no',()=>closeDialog()]]);}
function epxEvento(){const C=epxC(),L=C.lio,z=epxZ();z.f.lio=1;epxLearn(L.k);save();try{sfxChime();}catch(e){}
  vmS('§',L.t,'lo que ves',L.h+'<p class="sub">✎ Apuntado en el cuaderno: '+C.K[L.k][1]+'</p>',[['Seguir',()=>{closeDialog();epxPeople();}]]);}
// ---------------------------------------------------------------- el cuaderno: adónde ir, las pistas y ponerlas frente a frente
function epxItem(k){const C=epxC();if(C.K[k])return{t:C.K[k][0],d:C.K[k][1],w:[C.K[k][2],C.K[k][3]]};const X=C.X.find(x=>x[2]===k);return{t:X[2],d:X[4],w:[X[5],X[6]],x:1};}
function epxBook(msg){const C=epxC(),z=epxZ(),op=epxOpen(),L=epxLio(),K=Object.keys(z.k).reverse(),S=EPX.sel=EPX.sel.filter(k=>z.k[k]);
  const dist=w=>Math.round(Math.hypot(w.x-player.x,w.z-player.z)/10)*10,row=(id,n,s,p,w)=>'<div class="epQ"><span><b>'+n+'</b> · '+s+'<br><small>'+p+' · a unos '+dist(w)+' m</small></span><button type="button" data-go="'+id+'">Ir allí</button></div>';
  const J=EPX.W[C.juez],o=epxOv('Cuaderno · '+C.t,'<p><b>1.</b> '+C.q[0].t+' &nbsp; <b>2.</b> '+C.q[1].t+'</p><p class="sub" style="opacity:.85">Quedan unos '+Math.ceil(epxLeft(z)/60)+' minutos para investigar.</p>'+(msg?'<div class="gmMsg" role="status">'+msg+'</div>':'')+
   '<h4>Poner dos pistas frente a frente</h4><p>'+(K.length>1?'Elige dos pistas que no encajen, o que juntas digan algo nuevo.':'Cuando tengas al menos dos pistas, podrás compararlas aquí.')+'</p><div class="gmKn dos">'+K.map(k=>'<button type="button" data-k="'+k+'" aria-pressed="'+S.includes(k)+'" class="'+(S.includes(k)?'on':'')+'"><b>'+C.K[k][0]+'.</b> '+C.K[k][1]+'</button>').join('')+'</div>'+
   (Object.keys(z.x).length?'<h4>Lo que has deducido</h4>'+Object.keys(z.x).map(k=>'<div class="epC"><b>'+k+'.</b> '+epxItem(k).d+'</div>').join(''):'')+
   '<h4>Adónde ir</h4>'+(L?row('_lio',C.lio.t,'algo está pasando','ahora mismo',L):'')+op.map(id=>row(id,C.P[id].n,C.P[id].s,qjPlace(EPX.W[id].pl).name,EPX.W[id])).join('')+(op.length||L?'':'<p>Ya has escuchado a todos.</p>')+row(C.juez,C.P[C.juez].n,'cuando tengas las dos respuestas',C.plaza,J));
  const g=epxBtns(o,[['Poner frente a frente',()=>epxFace(S[0],S[1])],['Cerrar',()=>o.querySelector('.eduX').click(),'no']]),b=g.querySelector('button');b.disabled=S.length!==2;
  o.querySelectorAll('[data-k]').forEach(e=>e.onclick=()=>{const k=e.dataset.k,i=S.indexOf(k);if(i>=0)S.splice(i,1);else{S.push(k);if(S.length>2)S.shift();}o.querySelectorAll('[data-k]').forEach(q=>{const on=S.includes(q.dataset.k);q.classList.toggle('on',on);q.setAttribute('aria-pressed',on);});b.disabled=S.length!==2;});
  o.querySelectorAll('[data-go]').forEach(e=>e.onclick=()=>{const id=e.dataset.go;if(id==='_lio'){const p=epxLio();epxGo({x:p.x+7,z:p.z+8,g:{rotation:{}}});}else epxGo(EPX.W[id]);});}
function epxFace(a,b){const C=epxC(),z=epxZ(),is=(x,p,q)=>x[0]===p&&x[1]===q||x[0]===q&&x[1]===p,X=C.X.find(x=>is(x,a,b));
  if(X&&z.x[X[2]]){EPX.sel=[];epxBook('Eso ya lo has deducido: «'+X[2]+'».');return;}
  if(X&&X[7]&&!z.k[X[7]]){epxBook('Aquí hay algo, pero te falta un dato para entenderlo. Sigue preguntando.');return;}
  if(!X){const part=C.X.find(x=>!z.x[x[2]]&&x[7]&&[x[0],x[1],x[7]].includes(a)&&[x[0],x[1],x[7]].includes(b));z.bad++;EPX.miss++;save();
    if(part){epxBook('Vas por buen camino. Una de las dos sirve, pero mejor con otra que también habla de fechas.');return;}
    const H=EPX.miss>=3&&C.X.find(x=>!z.x[x[2]]&&z.k[x[0]]&&z.k[x[1]]&&(!x[7]||z.k[x[7]]));if(H){EPX.miss=0;epxBook('Esas dos pueden ser verdad a la vez. Una ayuda: mira bien lo de <b>'+C.K[H[0]][0]+'</b>, «'+C.K[H[0]][1]+'» ¿Quién dice algo que no encaja?');}
    else epxBook('Esas dos pueden ser verdad a la vez, o no aclaran nada juntas. Prueba con otras.');return;}
  epxPiensa(X);}
function epxPiensa(X,msg){const C=epxC(),z=epxZ(),c=k=>'<div class="epC"><b>'+C.K[k][0]+'.</b> '+C.K[k][1]+'</div>';
  const o=epxOv('¿Qué se deduce de esto?',c(X[0])+c(X[1])+(X[7]?c(X[7]):'')+(msg?'<div class="gmMsg" role="status">'+msg+'</div>':'')+'<div class="gmKn">'+X[3].map((t,i)=>[t,i]).sort((p,q)=>p[0].length*7%11-q[0].length*7%11).map(q=>'<button type="button" data-i="'+q[1]+'">'+q[0]+'</button>').join('')+'</div>',()=>epxBook());
  o.querySelectorAll('[data-i]').forEach(e=>e.onclick=()=>{if(e.dataset.i!=='0'){z.bad++;save();epxPiensa(X,'Eso no se sigue de lo que tienes. Vuelve a leer las pistas.');return;}
    z.x[X[2]]=1;EPX.sel=[];EPX.miss=0;save();try{sfxChime();nlog('episodio_deduce',X[2]);}catch(e){}epxBook('<b>'+X[2]+'.</b> '+X[4]);});}
// ---------------------------------------------------------------- el secreto y el juicio
function epxSecreto(){const C=epxC(),z=epxZ(),S=C.secreto,P=C.P[S.quien];z.f.fin=1;save();if(z.sec!==undefined){epxGo(EPX.W[C.juez],epxJuicio);return;}
  epxPeople();epxGo(EPX.W[S.quien],()=>{const pick=v=>{z.sec=v;if(v)epxLearn(S.k);save();try{nlog('episodio_secreto',v?'contado':'callado');}catch(e){}closeDialog();epxGo(EPX.W[C.juez],epxJuicio);};
    vmS(P.g,P.n,S.t,S.h,[[S.a[0],()=>pick(1),'quiz'],[S.a[1],()=>pick(0),'quiz']]);});}
function epxJuicio(){const z=epxZ();z.fase='juicio';z.v=z.v||{};save();epxVeredicto(0);}
function epxVeredicto(q,msg){const C=epxC(),z=epxZ(),Q=C.q[q];if(q===1&&MODE!=='roma'&&z.v[0].r==='si'){z.v[1]={r:'no',f:1,e:[],auto:1};epxFin();return;}
  const o=epxOv('El juicio · pregunta '+(q+1)+' de 2','<p>'+(q?'«Bien. Ahora, lo otro».':C.contra)+'</p><p style="font-size:1.3rem"><b>«'+Q.t+'»</b></p>'+(msg?'<div class="gmMsg">'+msg+'</div>':'')+'<p style="opacity:.85">Primero, tu respuesta. Después tendrás que apoyarla con dos pruebas.</p>',false);
  epxBtns(o,[[Q.si,()=>epxPruebas(q,'si')],[Q.no,()=>epxPruebas(q,'no')]]);}
function epxPruebas(q,r,msg,last){const C=epxC(),z=epxZ(),sg=r==='si'?1:-1,S=[],K=[...Object.keys(z.x),...Object.keys(z.k).reverse()];
  const o=epxOv('Dos pruebas','<p>Tu respuesta: <b>'+C.q[q][r]+'</b>.</p><p>«¿En qué te apoyas?». Elige las dos pruebas más fuertes.</p>'+(msg?'<div class="gmMsg" role="status">'+msg+'</div>':'')+'<div class="gmKn dos">'+K.map(k=>{const I=epxItem(k);return '<button type="button" data-k="'+k+'" aria-pressed="false"><b>'+(I.x?'★ ':'')+I.t+'.</b> '+I.d+'</button>';}).join('')+'</div>',false);
  const g=epxBtns(o,[['Presentar las pruebas',()=>{const w=S.map(k=>epxItem(k).w[q]*sg),sc=w[0]+w[1];if(sc>=3||last)return epxContra(q,r,S.slice(),sc>=3);
     const i=w.findIndex(x=>x<=0),t=i>=0?'«'+epxItem(S[i]).d+'» '+(w[i]<0?'va en contra de lo que dices.':'no demuestra lo que dices.'):'Las dos ayudan, pero son poca cosa.';z.bad++;save();epxPruebas(q,r,'«No me basta». '+t+' Puedes elegir otras dos, o cambiar de respuesta.',1);}],['Cambiar de respuesta',()=>epxVeredicto(q),'no']]),b=g.querySelector('button');b.disabled=true;
  o.querySelectorAll('[data-k]').forEach(e=>e.onclick=()=>{const k=e.dataset.k,i=S.indexOf(k);if(i>=0)S.splice(i,1);else{S.push(k);if(S.length>2)S.shift();}o.querySelectorAll('[data-k]').forEach(x=>{const on=S.includes(x.dataset.k);x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});b.disabled=S.length!==2;});}
// lo más fuerte que hay en contra: ¿se mantiene la respuesta?
function epxContra(q,r,S,ok){const C=epxC(),z=epxZ(),sg=r==='si'?1:-1,K=[...Object.keys(z.x),...Object.keys(z.k)].filter(k=>!S.includes(k)&&epxItem(k).w[q]*sg<0).sort((a,b)=>epxItem(a).w[q]*sg-epxItem(b).w[q]*sg);
  const go=()=>{z.v[q]={r,f:ok?1:0,e:S,camb:(z.camb||0)};save();try{nlog('episodio_respuesta',(q+1)+': '+r+(ok?' (firme)':' (floja)')+' · '+S.join(' + '));}catch(e){}if(q===0)epxVeredicto(1);else epxFin();};
  if(!K.length||(z.ctr=z.ctr||{})[q]){go();return;}z.ctr[q]=1;const I=epxItem(K[0]);
  const o=epxOv('«¿Y esto?»','<p>'+(ok?'«Bien apoyado».':'«Lo apunto, aunque no me convence del todo».')+' Pero también tienes esto en el cuaderno:</p><div class="epC"><b>'+I.t+'.</b> '+I.d+'</div><p>«¿Mantienes lo que has dicho?»</p>',false);
  epxBtns(o,[['Lo mantengo',go],['Cambio de respuesta',()=>{z.camb=(z.camb||0)+1;epxVeredicto(q);},'no']]);}
// ---------------------------------------------------------------- el final
function epxFin(){const z=epxZ(),C=epxC();z.fase='fin';z.fin=Math.round(z.t);z.hecho=cdcToday();save();qjBeaconOff("epx");try{sfxChime();nlog('episodio_fin',Math.round(z.t/60)+' min · fallos '+z.bad);}catch(e){}
  const F=C.fin,sin=z.v[1].auto,fl=[z.v[0],z.v[1]].filter(v=>!v.auto),fi=fl.filter(v=>v.f).length;
  const o=epxOv(C.t+' · el final',F.a[z.v[0].r]+(sin?'<p>Nicomedes también se marcha: a un ciudadano no se le puede reclamar como esclavo.</p>':F.b[z.v[1].r])+F.c[z.sec?'si':'no']+
   '<div class="gmMsg">'+(fi===fl.length?'<b>Tus pruebas sostenían lo que dijiste.</b> No significa que acertaras: nadie lo sabe. Significa que razonaste bien.':fi?'<b>Una de tus respuestas estaba bien apoyada; la otra, no tanto.</b>':'<b>Diste tus respuestas con pruebas flojas.</b> En la vida real pasa muchas veces, y por eso importa.')+' Encontraste '+Object.keys(z.k).length+' pistas y dedujiste '+Object.keys(z.x).length+' de '+C.X.length+' cosas.</div>',false);
  epxBtns(o,[['Lo que pasó de verdad',()=>epxReal()]]);}
function epxReal(){const C=epxC(),o=epxOv('Lo que pasó de verdad',C.real+'<p class="sub" style="opacity:.75">Fuentes: '+C.src+'</p>',false);epxBtns(o,[['Las cuatro preguntas, otra vez',epxPost]]);}
function epxPost(){const C=epxC(),z=epxZ(),o=epxOv('Las mismas preguntas que al empezar','<div class="epP"></div>',false);let i=0,ok=0;
  const next=()=>{if(i>=C.pre.length){z.post=ok;save();epxCierre();return;}cdcAsk(o.querySelector('.epP'),C.pre[i],'Pregunta '+(i+1)+' de '+C.pre.length,true,v=>{if(v)ok++;i++;next();});};next();}
function epxCierre(){const C=epxC(),z=epxZ(),o=epxOv('Para hablarlo en clase',(z.post!==undefined?'<p>Antes de jugar: <b>'+(z.pre||0)+' de 4</b>. Ahora: <b>'+z.post+' de 4</b>.</p>':'')+'<ol style="font-size:1.1rem;line-height:1.5">'+C.deb.map(t=>'<li style="margin:8px 0">'+t+'</li>').join('')+'</ol><p style="opacity:.85">La encuesta son cuatro preguntas cortas. Al terminar se descarga un informe para el docente; no se envía nada a ningún sitio.</p>',()=>{o.remove();ui='play';epxHud();});
  epxBtns(o,[['Encuesta e informe',()=>{o.remove();ptSurvey(()=>{ui='play';epxHud();});}],['Volver a leer el final',()=>epxFin2(),'no'],['Seguir por la ciudad',()=>{o.remove();ui='play';epxHud();},'no']]);}
function epxFin2(){const z=epxZ(),t=z.fin,h=z.hecho;epxFin();z.fin=t;z.hecho=h;save();}
// ---------------------------------------------------------------- en pantalla: el tiempo, lo siguiente y la luz
function epxHud(){let d=$('epxHud');const on=epxRun()&&epxZ().fase==='busca'&&ui==='play';if(!on){if(d)d.hidden=true;return;}if(!d){d=document.createElement('div');d.id='epxHud';d.setAttribute('aria-live','off');document.body.appendChild(d);}
  const C=epxC(),z=epxZ(),op=epxOpen(),L=epxLio(),s=epxLeft(z);d.hidden=false;d.classList.toggle('poco',s<300);let w,t;
  if(L){w=L;t='Oyes gritos cerca: <b>'+qjPlace(C.lio.at).name+'</b>';if(MODE==='roma')t='Alguien discute: <b>'+qjPlace(C.lio.at).name+'</b>';}
  else{const id=!z.s.ariston&&C.P.ariston?'ariston':op.sort((a,b)=>Math.hypot(EPX.W[a].x-player.x,EPX.W[a].z-player.z)-Math.hypot(EPX.W[b].x-player.x,EPX.W[b].z-player.z))[0];
    if(id){w=EPX.W[id];t='Habla con <b>'+C.P[id].n+'</b>, '+C.P[id].s;}else{w=EPX.W[C.juez];t='Ya has oído a todos. Compara las pistas y vuelve con <b>'+(MODE==='roma'?'el juez Nerato':'el polemarco')+'</b>';}}
  const h='<div class="tm">'+(s>0?'Quedan '+Math.ceil(s/60)+(Math.ceil(s/60)===1?' minuto':' minutos')+' para investigar':'El tiempo se ha acabado')+' · '+Object.keys(z.k).length+' pistas</div>'+t;if(d._h!==h){d._h=h;d.innerHTML=h;}
  const id=w?Math.round(w.x)+','+Math.round(w.z):'';if(id!==EPX.bk){EPX.bk=id;qjBeaconOff("epx");if(w)qjBeacon("epx",w.x,w.z,'#c8e0a0');}}
function epxTick(){document.body.classList.toggle('epxOn',epxRun());const n=performance.now(),d=EPX.l?Math.min(3,(n-EPX.l)/1000):0;EPX.l=n;const b=$('clsBtn');if(b){const t=epxRun()?'📓 Cuaderno (L)':'📜 Lecciones (L)';if(b.textContent!==t)b.textContent=t;}
  if(!epxRun()){epxHud();return;}try{wxz().seen.rayo=1;}catch(e){}   // la explicación del primer rayo (090) abría sola un diálogo en mitad de la investigación
  const z=epxZ();if(z.fase!=='busca'){epxHud();return;}if(!document.hidden)z.t+=d;if(n-EPX.saveT>20000){EPX.saveT=n;save();}
  if(!EPX.W[epxC().juez]){if(ui==='play')epxHud();return;}
  if(ui==='play'){const C=epxC(),L=C.lio;for(const id in EPX.W){const w=EPX.W[id];if(Math.hypot(w.x-player.x,w.z-player.z)>24||w.off)epxMoveTo(id);}
    if(L&&!z.f.ido&&L.need.every(k=>z.k[k])&&Object.values(EPX.W).every(w=>w.off||(w.id!==C.secreto.quien&&!C.P[w.id].S.some(s=>s[0]==='ido'))||Math.hypot(w.x-player.x,w.z-player.z)>24)){z.f.ido=1;save();epxPeople();toast('<span class="label">El episodio</span><br>'+(MODE==='roma'?'Alguien pasa corriendo: «¡Calavia y la chica están discutiendo en la fuente!».':'Se oyen gritos en el Ágora, cerca del recinto grande.'));}
    const P=epxLio();if(P&&$('dialog').hidden&&Math.hypot(P.x-player.x,P.z-player.z)<22){epxEvento();return;}
    const s=epxLeft(z);if(s<300&&!z.av){z.av=1;save();toast('<span class="label">El episodio</span><br>Quedan cinco minutos para investigar. Después empezará el juicio.');}
    if(s<=0&&$('dialog').hidden){const J=C.P[C.juez];vmS(J.g,J.n,J.s,'<p>Un mensajero te toca el hombro: «Te esperan. El juicio empieza ya».</p><p class="sub">Tienes '+Object.keys(z.k).length+' pistas. Con ellas tendrás que contestar.</p>',[['Ir al juicio',()=>{closeDialog();epxSecreto();},'quiz'],...(z.mas?[]:[['Pedir dos minutos más',()=>{z.mas=120+Math.max(0,z.t-EPX_MIN[z.T][1]*60);save();closeDialog();}]])]);return;}}
  epxHud();}
if(EPX.on){slowTick(epxTick,500,'episodio');
 // en el modo Clase no hay metas de la partida libre: su bienvenida saltaba en mitad de la lección. Los encargos del día, fuera durante el episodio
 {const f=metPromise;metPromise=function(){if(CLS.on)return;return f.apply(this,arguments);};}
 {const f=clsPick;clsPick=function(){if(epxRun()&&ui==='play'&&epxZ().fase==='busca'&&EPX.W[epxC().juez]){epxBook();return;}const r=f.apply(this,arguments);try{const d=$('clsPick'),C=epxC(),z=epxZ();if(d&&!d.querySelector('.epCard')){const b=document.createElement('button');b.className='epCard';
    b.innerHTML='<span class="n">EPISODIO COMPLETO · 30, 40 O 50 MINUTOS'+(z?(z.fase==='fin'?' · ✓ TERMINADO':' · EMPEZADO'):'')+'</span><b>'+C.t+'</b><span>'+C.lema+'</span>';b.onclick=epxMenu;(d.querySelector('.cdcBar')||d.querySelector('.sub')).after(b);setTimeout(()=>b.focus({preventScroll:true}),60);}
    if(EPX.auto){EPX.auto=false;epxMenu();}}catch(e){epxErr('selector',e);}return r;};}
 addEventListener('keydown',e=>{const o=e.code==='Escape'&&$('epxBox');if(!o)return;e.preventDefault();e.stopImmediatePropagation();const x=o.querySelector('.eduX');if(!x.hidden)x.click();},true);
 {const f=pdData;pdData=function(){const d=f();try{const z=epxZ();if(z&&z.v&&z.v[1]){const C=epxC();d.episodio={t:C.t,T:z.T,min:Math.round((z.fin||z.t)/60),pistas:Object.keys(z.k).length,de:Object.keys(C.K).length,ded:Object.keys(z.x).length,dede:C.X.length,v:[0,1].map(q=>[C.q[q].t,z.v[q].r==='si'?C.q[q].si:C.q[q].no,z.v[q].f,z.v[q].e]),sec:z.sec?1:0,camb:z.camb||0,pre:z.pre,post:z.post};}}catch(e){}return d;};}
 {const f=dzReport;dzReport=function(){const r=f();try{const D=pdData().episodio;if(!D)return r;const L=['','— Episodio: '+D.t+' —','Investigación: '+D.min+' min (sesión de '+D.T+') · pistas '+D.pistas+' de '+D.de+' · deducciones '+D.ded+' de '+D.dede,...D.v.map(v=>v[0]+' '+v[1]+' ('+(v[2]?'bien apoyado':'poco apoyado')+(v[3].length?': '+v[3].map(k=>epxItem(k).d).join(' / '):'')+')'),'El secreto: '+(D.sec?'lo contó':'lo calló')+' · cambió de respuesta '+D.camb+' veces','Preguntas: antes '+(D.pre===undefined?'—':D.pre)+'/4, después '+(D.post===undefined?'—':D.post)+'/4'];
    const i=r.indexOf(PANEL_MARK);return i>=0?r.slice(0,i)+L.join('\n')+'\n\n'+r.slice(i):r+'\n'+L.join('\n');}catch(e){return r;}};}
 {const f=pdRender;pdRender=function(){f.apply(this,arguments);try{const O=$('pdOut'),R=PD.rows.filter(r=>r.episodio);if(!O||!R.length)return;const T=[...new Set(R.map(r=>r.episodio.t))],e=cdcEsc,s=document.createElement('div');
    s.innerHTML='<h3>Episodio de 50 minutos</h3>'+T.map(t=>{const G=R.filter(r=>r.episodio.t===t),A=G.map(r=>r.episodio),md=k=>{const v=A.filter(x=>x[k]!==undefined);return v.length?(v.reduce((a,x)=>a+x[k],0)/v.length).toFixed(1).replace('.',','):'—';};
      return '<h4>'+e(t)+' ('+G.length+')</h4><p>Preguntas: antes <b>'+md('pre')+'</b> de 4, después <b>'+md('post')+'</b> de 4 · pistas '+md('pistas')+' · investigación '+md('min')+' min · contaron el secreto '+A.filter(x=>x.sec).length+' de '+A.length+'</p>'+[0,1].map(q=>{const c={};for(const x of A)c[x.v[q][1]]=(c[x.v[q][1]]||0)+1;return '<p><b>'+e(A[0].v[q][0])+'</b> '+Object.entries(c).map(([k,n])=>e(k)+': <b>'+n+'</b>').join(' · ')+'</p>';}).join('')+
      '<div style="overflow:auto"><table style="border-collapse:collapse;width:100%;font-size:.92em"><tr>'+['Alumno','1.ª respuesta','2.ª respuesta','Bien apoyadas','Secreto','Antes','Después'].map(h=>'<th style="text-align:left;border-bottom:1px solid #6a4a30;padding:4px">'+h+'</th>').join('')+'</tr>'+G.map(r=>{const x=r.episodio;return '<tr>'+[e(r.nombre),e(x.v[0][1]),e(x.v[1][1]),x.v.filter(v=>v[2]).length+'/2',x.sec?'lo contó':'lo calló',x.pre===undefined?'—':x.pre+'/4',x.post===undefined?'—':x.post+'/4'].map(c=>'<td style="border-bottom:1px solid #3a2a1e;padding:4px;vertical-align:top">'+c+'</td>').join('')+'</tr>';}).join('')+'</table></div>';}).join('');O.appendChild(s);}catch(e){epxErr('panel',e);}};}
}
// ---------------------------------------------------------------- el guion de la sesión
function epxGuionHTML(){const C=epxC(),m=T=>EPX_MIN[T],r=(a,b,c)=>'<tr><td style="padding:5px 10px 5px 0;white-space:nowrap;vertical-align:top">'+a+'</td><td style="padding:5px 0">'+b+'</td></tr>';
  const fila=T=>T+' min: '+m(T)[0]+' de preguntas y encargo, '+m(T)[1]+' de investigación, '+m(T)[2]+' de juicio, final y debate';
  return '<div class="cdcF"><h2>'+C.t+'</h2><p><b>'+C.cat+'.</b> '+C.lema+' Una persona o una pareja por ordenador.</p><h4>Antes de clase</h4><p>Abrid el juego una vez en cada ordenador: la primera carga es la más lenta. Con <b>?episodio=1</b> al final de la dirección, el modo Clase entra directamente en el episodio.</p>'+
   '<h4>Una sesión de 50 minutos</h4><table>'+r('0-5','Cuatro preguntas sin corregir y el encargo.')+r('5-37','Investigación. Cada pareja va por donde quiere; el cuaderno (tecla L) dice dónde está cada persona y las lleva. Conviene recordarles que comparen pistas.')+r('37-43','El juicio: dos respuestas, cada una con dos pruebas. El juego lo empieza solo cuando se acaba el tiempo.')+r('43-50','El final, lo que pasó de verdad, las mismas preguntas y el debate.')+'</table><p>'+[50,40,30].map(fila).join('.<br>')+'. Son tiempos previstos: no los ha probado todavía ningún grupo.</p>'+
   '<h4>Qué se aprende</h4><ul><li>'+C.pre.map(q=>q.ask+' <i>'+q.a[0]+'.</i>').join('</li><li>')+'</li></ul>'+
   '<h4>Las deducciones posibles</h4><ul>'+C.X.map(x=>'<li><b>'+x[2]+':</b> '+C.K[x[0]][1]+' / '+C.K[x[1]][1]+' → '+x[3][0]+'.</li>').join('')+'</ul><p><b>No hay solución.</b> Se valora si las pruebas sostienen la respuesta, no cuál es la respuesta.'+(MODE==='roma'?'':' Con lo que se sabe, «es ciudadano» no se puede apoyar bien: quien lo elija tendrá que decir por qué.')+'</p>'+
   '<h4>Para el debate</h4><ul>'+C.deb.map(t=>'<li>'+t+'</li>').join('')+'</ul><h4>Lo real y lo inventado</h4>'+C.real+'<p><b>Fuentes:</b> '+C.src+'</p><h4>Con cuidado</h4><p>El episodio trata de la esclavitud: personas que se compraban, se reclamaban y se liberaban. No muestra violencia, pero conviene avisar.</p>'+
   '<h4>Al terminar</h4><p>La encuesta descarga un informe por alumno. En el menú, «Panel de clase» los reúne: qué respondió cada uno, con qué pruebas, y las preguntas de antes y después.</p></div>';}
function epxGuion(){const o=epxOv('Guion para el docente','<p class="gmMsg">Cuenta el caso entero, con sus deducciones.</p>'+epxGuionHTML(),()=>{o.remove();epxMenu();});epxBtns(o,[['Imprimir o guardar en PDF',()=>{const w=window.open('','_blank');if(!w){toast('El navegador ha bloqueado la ventana de impresión.');return;}w.document.write('<!doctype html><meta charset="utf-8"><title>Guion del episodio · Nóstos</title><style>body{font:14px Georgia,serif;max-width:760px;margin:24px auto;color:#222}h4{margin:14px 0 4px}</style>'+epxGuionHTML());w.document.close();setTimeout(()=>{try{w.focus();w.print();}catch(e){}},300);}],['Volver',()=>o.querySelector('.eduX').click(),'no']]);}
function epxReport(){if(!EPX.on)return 'Episodio de 50 minutos: apagado (?epi=0)';let z=null;try{z=state&&state.clase&&state.clase.ep;}catch(e){}return 'Episodio de 50 minutos: '+(z?z.fase+' · '+Object.keys(z.k).length+' pistas · '+Object.keys(z.x).length+' deducciones · '+Math.round(z.t/60)+' min':'sin empezar')+(EPX.err?' · error: '+EPX.err:'');}
{const A=ESSAYS.find(e=>e.id==='licencias'),R=(typeof ROMA_ESSAYS!=='undefined')&&ROMA_ESSAYS.find(e=>e.id==='licencias'),t=k=>'<b>El episodio «'+EPX_CASO[k].t+'» del modo Clase.</b> '+EPX_CASO[k].real.replace(/<\/?p>/g,' ').trim();if(A&&EPX.on)A.body.push(t('atenas'));if(R&&EPX.on)R.body.push(t('roma'));}
