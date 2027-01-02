// ============================================================ DOS RITMOS Y LA BASE DE LA ACCIÓN (v541; propuesta 14 de diversión)
// Sirve en los tres modos (también va en el paquete de Tebas): por eso no usa nada de Atenas o Roma sin mirar antes si existe.
//  1. Dos ritmos al empezar: «Aventura» (más cosas que pasan por el camino y textos cortos, con «Leer más») y «Viaje» (como siempre).
//     Se elige en la portada y se cambia en Ajustes. El modo Clase no cambia nunca. Partida: state.rtm = 'a' | 'v'.
//  2. Persecuciones: normales, suaves o ninguna (Ajustes). Lo miran los encuentros, los animales y las carreras: acxCaza().
//  3. Piezas que usan 517 y siguientes: buscar camino por las calles a trozos de 3 ms (acxRuta), figuras que corren por él (acxAnda),
//     el panel de arriba (acxHud) y la tecla de acción (E, 1, 2, 3; en pantalla táctil, los botones del panel).
// Prefijos rtm y acx. ?acx=0 lo apaga todo (y con ello 517 y 518).
const RTM={err:null},ACX={on:!/[?&]acx=0/.test(location.search),act:null,hud:null,hk:'',B:[],Q:[],err:''};
function acxErr(w,e){const m=w+': '+String(e&&e.message||e).slice(0,160);if(!ACX.err)ACX.err=m;console.warn('accion',w,e);}
function rtmLee(k,d){try{return localStorage.getItem(k)||d;}catch(e){return d;}}
function rtmPon(k,v){try{localStorage.setItem(k,v);}catch(e){}}
const rtmClase=()=>typeof CLS!=='undefined'&&!!CLS.on;
// una partida de antes, sin ritmo elegido, sigue como estaba: «Viaje»
function rtmAv(){return ACX.on&&!!state&&!rtmClase()&&state.rtm==='a';}
function rtmSet(v){rtmPon('nostos-ritmo',v);if(state){state.rtm=v;try{save();}catch(e){}}}
function acxCaza(){const v=rtmLee('nostos-caza','');return rtmClase()?'no':v||(state&&state.rtm==='a'?'si':'suave');}   // si | suave | no

// ---------------------------------------------------------------- 1. la portada
function rtmFila(){const d=document.createElement('div');d.className='rtmFila';d.setAttribute('role','radiogroup');d.setAttribute('aria-label','Ritmo de la partida');
  const pinta=()=>{const v=rtmLee('nostos-ritmo','a');d.innerHTML='<span class="rl">Ritmo</span>'+[['a','Aventura','más acción por el camino, textos cortos'],['v','Viaje','con calma, textos completos']].map(q=>'<button type="button" role="radio" data-r="'+q[0]+'" aria-checked="'+(v===q[0])+'"><b>'+q[1]+'</b><i>'+q[2]+'</i></button>').join('');
    d.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();rtmPon('nostos-ritmo',b.dataset.r);pinta();const f=d.querySelector('[data-r="'+b.dataset.r+'"]');f&&f.focus({preventScroll:true});});};pinta();return d;}
if(ACX.on){
  {const s=document.createElement('style');s.textContent='.rtmFila{display:flex;flex-wrap:wrap;gap:8px;align-items:stretch;justify-content:center;margin:12px 0}.rtmFila .rl{align-self:center;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;color:#d9b184;margin-right:4px}'+
   '.rtmFila button{display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:1px;padding:8px 16px;border-radius:12px;background:rgba(22,16,12,.72);border:1px solid rgba(217,135,74,.4);color:#f0e2cc;font:inherit;cursor:pointer;min-width:210px}.rtmFila button i{font-size:.82rem;font-style:normal;opacity:.8}.rtmFila button[aria-checked="true"]{background:rgba(217,135,74,.34);border:2px solid #f3c99a;padding:7px 15px}'+
   '#acxHud{position:fixed;left:50%;top:56px;transform:translateX(-50%);z-index:24;display:flex;flex-direction:column;align-items:center;gap:7px;pointer-events:none;color:#f6ead6;font:1rem/1.35 Alegreya,Georgia,serif;width:min(600px,94vw)}#acxHud[hidden]{display:none}#acxHud .a{display:flex;align-items:center;gap:14px;background:rgba(20,14,10,.84);border:1px solid #8a5a3a;border-radius:999px;padding:6px 18px}#acxHud .t{font-size:1.1rem}#acxHud .n{font-size:1.2rem;font-variant-numeric:tabular-nums;color:#ffd890}#acxHud .n:empty{display:none}'+
   '#acxHud .g{position:relative;width:190px;height:14px;border-radius:8px;background:rgba(255,255,255,.14);overflow:hidden}#acxHud .g[hidden]{display:none}#acxHud .g u{position:absolute;top:0;bottom:0;background:rgba(255,216,112,.55);border-radius:8px}#acxHud .g s{position:absolute;top:0;bottom:0;width:4px;margin-left:-2px;background:#fff}'+
   '#acxHud .m{background:rgba(20,14,10,.78);border-radius:12px;padding:5px 14px;text-align:center}#acxHud .m:empty{display:none}#acxHud .b{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}#acxHud .b button{pointer-events:auto;font:inherit;color:#f6ead6;background:rgba(60,38,22,.92);border:1px solid #d9874a;border-radius:10px;padding:6px 12px;cursor:pointer}#acxHud .b kbd{background:#d9874a;color:#1c120a;border-radius:5px;padding:0 6px;margin-right:4px}'+
   'body.acxOn #cuzCard{display:none!important}body.acxOn #zone{opacity:0!important}@media (max-width:700px){#acxHud{top:50px;font-size:.92rem}#acxHud .b button{min-height:44px}.rtmFila button{min-width:44%}}';document.head.appendChild(s);}
  {const m=document.querySelector('#start .startmodes');if(m&&!document.querySelector('#start .rtmFila'))m.before(rtmFila());}
  if(typeof introStep2==='function'){const f=introStep2;introStep2=function(){const r=f.apply(this,arguments);try{const B=INTRO.el.querySelector('.ibtns');if(B&&!INTRO.el.querySelector('.rtmFila'))B.before(rtmFila());}catch(e){acxErr('portada',e);}return r;};
    if(typeof introStep1==='function'){const g=introStep1;introStep1=function(){try{const q=INTRO.el.querySelector('.rtmFila');q&&q.remove();}catch(e){}return g.apply(this,arguments);};}}
  // al empezar una partida nueva se apunta el ritmo de la portada; las que ya existían siguen en «Viaje» hasta que se cambie en Ajustes
  {const f=startGame;startGame=function(){try{if(state&&!state.rtm)state.rtm=state.pos||(state.lessons&&state.lessons.length)?'v':rtmLee('nostos-ritmo','a');}catch(e){}return f.apply(this,arguments);};if($('go'))$('go').onclick=startGame;}
  if(typeof gmRight==='function'){const f=gmRight;gmRight=function(d){const r=f.apply(this,arguments);try{if(GM.page!=='ajustes'||rtmClase())return r;const g=d.querySelector('.gr'),l=g&&(g.querySelector('.list')||g);if(!l||l.querySelector('[data-rtm]'))return r;
      const add=(t,k,fn)=>{const b=document.createElement('button');b.className='wide';b.dataset.rtm='1';b.innerHTML='<span class="t">'+t+'</span><span class="k">'+k+'</span>';b.onclick=()=>{fn();try{gmRender();}catch(e){}};l.appendChild(b);};
      const c=acxCaza();add('Ritmo: '+(rtmAv()?'Aventura':'Viaje'),rtmAv()?'más encuentros por el camino y textos cortos':'con calma, textos completos',()=>rtmSet(rtmAv()?'v':'a'));
      add('Persecuciones: '+{si:'normales',suave:'suaves',no:'ninguna'}[c],'carreras, animales y ladrones; suaves: más lentas y sin perder nada',()=>rtmPon('nostos-caza',{si:'suave',suave:'no',no:'si'}[c]));}catch(e){acxErr('ajustes',e);}return r;};}
  // textos cortos en Aventura: en los diálogos largos se ve el principio; el resto, con «Leer más» (o la tecla +, como en 492)
  const corta=()=>{try{const B=$('dBody');if(!B||!rtmAv()||ui!=='dialog'||B.querySelector('.tcBtn,.rtmMas,input,button,select,textarea,canvas,img,svg'))return;const L=[...B.children];if(L.length<1||L.some(e=>e.tagName!=='P'))return;
      const t=B.textContent;if(t.length<430||/¿[^?]*\?\s*$/.test(t.trim()))return;let n=0,i=0;
      if(L[0].textContent.length>330&&L[0].innerHTML.indexOf('<')<0&&typeof tcSplit==='function'){let a=L[0].textContent,h='';while(h.length<140){const s=tcSplit(a);if(!s)break;h+=(h?' ':'')+s[0];a=s[1];}if(h&&a.length>80){const q=document.createElement('p');L[0].textContent=h;q.textContent=a;L[0].after(q);L.splice(1,0,q);}}
      while(i<L.length&&(i<1||n+L[i].textContent.length<240)){n+=L[i].textContent.length;i++;}
      const R=L.slice(i);if(R.reduce((a,e)=>a+e.textContent.length,0)<120)return;const m=document.createElement('div');m.className='rtmMas';m.style.display='none';R[0].before(m);R.forEach(e=>m.appendChild(e));
      const b=document.createElement('button');b.type='button';b.className='tcBtn';b.style.cssText='background:transparent;border:1px solid #6a4a30;border-radius:8px;color:#e8b06a;cursor:pointer;padding:3px 12px;margin:2px 0 8px;font:inherit;font-size:.92em';const lab=()=>{const c=m.style.display==='none';b.textContent=c?'Leer más ▾':'Leer menos ▴';b.setAttribute('aria-expanded',c?'false':'true');};lab();b.onclick=e=>{e.stopPropagation();m.style.display=m.style.display==='none'?'':'none';lab();};m.after(b);}catch(e){acxErr('textos',e);}};
  if($('dBody'))new MutationObserver(corta).observe($('dBody'),{childList:true});}

// ---------------------------------------------------------------- 3a. buscar camino (A* sobre casillas de 1,5 m, a trozos)
// Se mira también el punto medio entre casillas (cada 0,75 m): si no, el camino atravesaba los muros finos. V va en medias casillas.
const ACX_C=1.5;
function acxPasa(J,i,k){const id=i*65536+k;let v=J.V.get(id);if(v!==undefined)return v;/* la pizca de más: en el centro justo de un muro, resolve() no empuja */const x=i*ACX_C/2,z=k*ACX_C/2,q={x:x+0.013,z:z+0.007};resolve(q,0.42);
  if(Math.hypot(q.x-x,q.z-z)>0.09)v=null;else{v=floorAt(x,z);const w=riverWater(x,z);if(!isFinite(v)||v<-1.05||(w!==null&&w-v>0.5)||(typeof SEA_Y!=='undefined'&&v<SEA_Y))v=null;}J.V.set(id,v);return v;}
// cb(camino|null): camino = [[x,z],…] ya alisado. o.cerca: vale con llegar a esa distancia; o.max: casillas que se miran
function acxRuta(x0,z0,x1,z1,cb,o){const J={a:[Math.round(x0/ACX_C),Math.round(z0/ACX_C)],b:[Math.round(x1/ACX_C),Math.round(z1/ACX_C)],cb,o:o||{},V:new Map(),G:new Map(),H:[],n:0,mj:null};J.V.set(J.a[0]*2*65536+J.a[1]*2,floorAt(x0,z0));acxMete(J,J.a[0],J.a[1],0,-1);ACX.Q.push(J);return J;}
function acxMete(J,i,k,g,p){const id=i*65536+k,e=J.G.get(id);if(e&&(e.c||e.g<=g))return;const dx=Math.abs(i-J.b[0]),dz=Math.abs(k-J.b[1]),h=Math.max(dx,dz)+0.414*Math.min(dx,dz);J.G.set(id,{g,p,c:0,h});const H=J.H;let n=H.length;H.push([g+h*1.15,id,i,k]);while(n>0){const u=(n-1)>>1;if(H[u][0]<=H[n][0])break;const t=H[u];H[u]=H[n];H[n]=t;n=u;}}
function acxSaca(H){const r=H[0],l=H.pop();if(H.length){H[0]=l;let n=0;for(;;){let m=n,a=2*n+1,b=a+1;if(a<H.length&&H[a][0]<H[m][0])m=a;if(b<H.length&&H[b][0]<H[m][0])m=b;if(m===n)break;const t=H[m];H[m]=H[n];H[n]=t;n=m;}}return r;}
function acxPaso(J){const e=acxSaca(J.H),q=J.G.get(e[1]);if(q.c)return false;q.c=1;J.n++;if(!J.mj||q.h<J.mj.h)J.mj={h:q.h,id:e[1]};if(q.h*ACX_C<=(J.o.cerca||2)){J.mj={h:q.h,id:e[1],ok:1};return true;}
  const y=acxPasa(J,e[2]*2,e[3]*2);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const i=e[2]+a,k=e[3]+b,v=acxPasa(J,i*2,k*2);if(v===null)continue;const w=acxPasa(J,e[2]*2+a,e[3]*2+b);if(w===null||Math.abs(w-y)>0.62||Math.abs(v-w)>0.62||Math.abs(v-y)>(a&&b?1.9:1.35))continue;if(a&&b&&(acxPasa(J,e[2]*2+a,e[3]*2)===null||acxPasa(J,e[2]*2,e[3]*2+b)===null||acxToca((e[2]+a*0.25)*ACX_C,(e[3]+b*0.25)*ACX_C)||acxToca((e[2]+a*0.75)*ACX_C,(e[3]+b*0.75)*ACX_C)))continue;acxMete(J,i,k,q.g+(a&&b?1.414:1)*(1+Math.abs(v-y)*0.8),e[1]);}return J.n>(J.o.max||6000);}
const _acxR={x:0,z:0};
function acxToca(x,z){_acxR.x=x+0.013;_acxR.z=z+0.007;resolve(_acxR,0.42);return Math.hypot(_acxR.x-x,_acxR.z-z)>0.09;}
// de p a q en línea recta, sin tocar nada (se mira cada 0,45 m en el sitio exacto, no en la casilla)
function acxRecta(J,p,q){const d=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.ceil(d/0.45);let y=null;for(let i=0;i<=n;i++){const x=p[0]+(q[0]-p[0])*i/n,z=p[1]+(q[1]-p[1])*i/n;if(i&&i<n&&acxToca(x,z))return false;const v=floorAt(x,z),w=riverWater(x,z);if(v<-1.05||(w!==null&&w-v>0.5)||(y!==null&&Math.abs(v-y)>0.5))return false;y=v;}return true;}
function acxHecho(J){let P=null;if(J.mj&&(J.mj.ok||J.o.medio)){P=[];let id=J.mj.id;while(id!==-1&&P.length<4000){const i=Math.floor((id+32768)/65536),k=id-i*65536;P.push([i*ACX_C,k*ACX_C]);id=J.G.get(id).p;}P.reverse();
    const S=[P[0]];let i=0;while(i<P.length-1){let j=Math.min(P.length-1,i+14);while(j>i+1&&!acxRecta(J,P[i],P[j]))j--;S.push(P[j]);i=j;}P=S;}
  try{J.cb(P,J);}catch(e){acxErr('ruta',e);}}
function acxRutas(ms){const t0=performance.now();while(ACX.Q.length&&performance.now()-t0<ms){const J=ACX.Q[0];let fin=false;for(let i=0;i<12&&!fin;i++)fin=!J.H.length||acxPaso(J);if(fin){ACX.Q.shift();acxHecho(J);}}}
const acxLargo=P=>{let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return L;};
// el punto a s metros del principio: [x, z, ángulo]
function acxEn(P,s){for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(s<=l||i===P.length-1){const t=l?clamp(s/l,0,1):1;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,Math.atan2(b[0]-a[0],b[1]-a[1])];}s-=l;}return[P[0][0],P[0][1],0];}

// ---------------------------------------------------------------- 3b. figuras
const ACX_GENTE={atenas:{short:true,noHimation:true,chiton:'#b98a54',hair:'#3a2618'},roma:{short:true,noHimation:true,chiton:'#c2a37a',hair:'#2e2018'},tebas:{short:true,noHimation:true,chiton:'#f4eee0',border:null,skin:'#b07a50',hair:'#1c1612',beard:false}};
function acxGente(x,z,look){const g=makePerson(Object.assign({noVary:true},ACX_GENTE[MODE]||ACX_GENTE.atenas,look||{}));g.position.set(x,floorAt(x,z),z);g.userData.noMerge=1;scene.add(g);return g;}
function acxAnda(g,x,z,a,v,dt){const u=g.userData;u.acxP=(u.acxP||0)+v*dt*1.55;g.position.set(x,floorAt(x,z)+(v>5?Math.abs(Math.sin(u.acxP))*0.07:0),z);g.rotation.y+=wrapA(a-g.rotation.y)*Math.min(1,dt*10);try{personWalk(g,u.acxP,v>5?1.5:v>0.2?0.9:0);}catch(e){}}
function acxMira(g){g.rotation.y=Math.atan2(player.x-g.position.x,player.z-g.position.z);}
function acxQuita(o){if(!o)return;if(o.parent)o.parent.remove(o);}
function acxPaga(n,k,q,why){if(n&&state){state.obols=(state.obols||0)+n;try{sfxCoin();}catch(e){}}if(k)qAdd(k,q||1,why);try{updateStats();save();}catch(e){}}
// ¿se puede empezar algo ahora? (a pie, sin ventanas, sin otra prueba en marcha)
function acxLibre(){if(!ACX.on||!state||ui!=='play'||rtmClase()||ACX.act)return false;try{if(MOUNT.riding||FLY.on||BOAT.on)return false;}catch(e){}const H=f=>{try{return !!f();}catch(e){return false;}};
  return!(H(()=>INT2.in||INT2.busy)||H(()=>LKB.S)||H(()=>THF.on)||H(()=>TUT.on)||H(()=>DYN.run||DYN.errand||DYN.race||DYN.fire)||H(()=>VT.on)||H(()=>GF6.sit)||player.x>1e6);}

// ---------------------------------------------------------------- 3c. el panel y las teclas
// h: {t, n, m, g:[desde, hasta, aguja] (0..1), b:[[tecla, texto, función]…]}; null lo quita. La tecla 'E' solo manda si el panel la pide
function acxHud(h){let d=ACX.hud;document.body.classList.toggle('acxOn',!!h);if(!h){if(d)d.remove();ACX.hud=null;ACX.hk='';ACX.B=[];return;}
  if(!d){d=ACX.hud=document.createElement('div');d.id='acxHud';d.innerHTML='<div class="a"><span class="t"></span><span class="n"></span><span class="g" hidden><u></u><s></s></span></div><div class="m" aria-live="polite"></div><div class="b"></div>';document.body.appendChild(d);}
  d.hidden=ui!=='play';const q=s=>d.querySelector(s),T=(e,v)=>{if(e.textContent!==v)e.textContent=v;};T(q('.t'),h.t||'');T(q('.n'),h.n||'');T(q('.m'),h.m||'');const g=q('.g');g.hidden=!h.g;if(h.g){const u=g.firstChild,s=g.lastChild;u.style.left=h.g[0]*100+'%';u.style.width=(h.g[1]-h.g[0])*100+'%';s.style.left=h.g[2]*100+'%';}
  ACX.B=h.b||[];const k=ACX.B.map(b=>b[0]+b[1]).join('|');if(k!==ACX.hk){ACX.hk=k;const w=q('.b');w.innerHTML='';ACX.B.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=(isTouch?'':'<kbd>'+x[0]+'</kbd>')+x[1];b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();const y=ACX.B[i];if(y)try{y[2]();}catch(er){acxErr('botón',er);}};w.appendChild(b);});}}
if(ACX.on){tecla('accion',64,'keydown',e=>{if(!ACX.B.length||ui!=='play')return;const k=e.code==='KeyE'?'E':/^Digit[1-9]$/.test(e.code)?e.code[5]:'';const b=k&&ACX.B.find(q=>q[0]===k);if(!b)return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)try{b[2]();}catch(er){acxErr('tecla',er);}},true);
  // cada actividad (517, 518…) es ACX.act = {tick(dt), fin()}: solo hay una a la vez
  gfHook('516_accion',function(dt){if(!state)return;if(ACX.Q.length)acxRutas(ui==='play'?3:6);const A=ACX.act;if(!A)return;if(ui!=='play'){if(ACX.hud)ACX.hud.hidden=true;return;}try{A.tick(Math.min(dt,0.1));}catch(e){acxErr(A.id||'actividad',e);acxPara();}});
  if(typeof jmEvTick==='function'){const f=jmEvTick;jmEvTick=function(){if(ACX.act)return;return f.apply(this,arguments);};}}
function acxPara(){const A=ACX.act;ACX.act=null;acxHud(null);if(A&&A.fin)try{A.fin();}catch(e){acxErr('fin',e);}}
function rtmReport(){return 'Ritmo: '+(rtmAv()?'aventura':'viaje')+' · persecuciones '+acxCaza()+' · en marcha: '+(ACX.act?ACX.act.id:'nada')+(ACX.err?' · error: '+ACX.err:'');}
