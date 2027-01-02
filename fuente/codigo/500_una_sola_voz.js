// ============================================================ UNA SOLA VOZ EN PANTALLA (23/12)  ·  ?uv=0 lo apaga  ·  prefijo uv
// Hasta ahora había muchos canales que no se conocían entre sí: avisos (toast), ceremonias (226 momento), sellos (128 gfSeal), rótulos de
// lugar (zone, cityB), el guía Gaya (157), la tarjeta del primer cuarto de hora (430), encargos, metas, «Buen día», el nombre del objeto en
// la mano… Hablaban a la vez, se tapaban y tapaban los diálogos. Este módulo no cambia lo que dicen: decide cuándo y dónde.
//  (1) Con una ventana o un viaje en pantalla, todo lo demás calla. Lo que responde a una acción sale arriba, sin tapar el diálogo.
//  (2) Jugando, una cosa cada vez: el rótulo de la ciudad, el guía, la ceremonia y los avisos se esperan unos a otros (UV.q y uvBusy).
//      La tarjeta de nivel también espera a que se cierre el diálogo.
//  (3) Lo ambiental (curiosidades, noticias, amanecer, tiempo…) va siempre al caduceo y no enciende su número rojo. Lo urgente sale solo.
//  (4) Un logro se anunciaba tres veces (aviso, sello y ceremonia): ahora una. Los mensajes repetidos no se repiten. «Mañana: Floralia» ya
//      no sale como «Nueva misión».
//  (5) Una sola guía al empezar: con Gaya no sale la tarjeta; encargos y metas esperan a que termine el primer cuarto de hora, que acaba
//      también al llegar el día 3. Después, metas y «Buen día» solo se enseñan unos segundos cuando cambian (o al abrir los encargos).
//  (6) En pantallas estrechas el glosario no tapa el diálogo: la palabra subrayada se explica al señalarla o tocarla.
// Esc → Partida → «Pantalla: una sola voz / todo a la vez». Nada se pierde: lo que no llega a verse queda en el caduceo.
const UV={on:!/[?&]uv=0/.test(location.search),q:[],ui:'',t:0,last:0,moT:0,zT:0,seen:new Map(),sig:{},show:{},n:{caduceo:0,cola:0,repetidos:0,ceremonias:0,mostrados:0},err:null};
function uvz(){if(!state.uv||typeof state.uv!=='object')state.uv={};return state.uv;}
function uvLive(){return UV.on&&!!state&&ui!=='start'&&!uvz().off;}
const UV_FREE={play:1,sea:1,start:1,vuelo:1,clase:1};
const uvPlain=h=>String(h||'').replace(/<br\s*\/?>/g,' ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const uvLabel=h=>{const m=/class="label">([^<]*)</.exec(String(h||''));return m?m[1].trim():'';};
const UV_AMB=/^(Curiosidad|Noticias|El tiempo|Amanece|Encargos de hoy|Lo que cuentan|Diario ·|Te saludan|Rumor|Llega (el (verano|invierno|otoño)|la primavera)|Fíjate)/;
const UV_VER=/^(¡|Nuevo en la pantalla|Nuevo objeto|Se apaga|Llegas |Primeros pasos|Tu primer cuarto|Partida)/;
function uvFest(p){const h=MSG.list.slice(0,12).find(m=>/^Amanece/.test(uvLabel(m.html)));if(!h)return false;const lab=uvLabel(p);return !!lab&&uvPlain(h.html).indexOf('Hoy: '+lab)>=0;}
function uvKind(html){const l=uvLabel(html),p=uvPlain(html);
  try{const P=typeof cpnWho==='function'&&cpnWho();if(P&&l.replace(/^💬\s*/,'')===P.n)return 'voz';}catch(e){}
  if(UV_AMB.test(l)||/^\+\d+ de (dignitas|honra|timé|τιμή)/i.test(p)||uvFest(html))return 'amb';
  return UV_VER.test(l)?'ver':'';}
// el sello y el logro ya tienen su ceremonia (226): el aviso queda escrito en el caduceo
function uvCeremony(l){return /Logro ·|^Lección aprendida|^Mito reconocido|^Encargo cumplido|^Primeros pasos completados/.test(l);}
const uvCard=()=>{const d=$('lvup');return !!d&&!d.hidden;};   // la tarjeta de nivel (076)
function uvToastUp(){const c=$('toast');return c&&c.lastElementChild||null;}
// ¿está hablando alguien? (para la ceremonia: cualquiera; para un aviso en cola: ceremonia, ciudad o guía)
function uvBusy(k){if(!UV_FREE[ui]||uvCard())return true;if(document.body.classList.contains('cityOn'))return true;
  const s=OB.sub;if(s&&!s.hidden)return true;if(k!=='zona'){const z=$('zone');if(z&&z.classList.contains('show'))return true;}
  if(k!=='mo'&&MO.busy)return true;const d=uvToastUp();return k!=='zona'&&!!d&&performance.now()-(d._uvT||0)<(k==='mo'?1600:5200);}
function uvStore(html,read){UV.n.caduceo++;msgPush(html);if(read&&MSG.list[0]){MSG.list[0].read=true;uvCount();}}
function uvCount(){MSG.unread=MSG.list.filter(m=>!m.read&&!m.amb).length;msgRefresh();}

if(UV.on){
  // ---------------------------------------------------------------- el caduceo: lo ambiental se guarda sin número rojo
  {const f=msgPush;msgPush=function(html){f(html);const m=MSG.list[0];if(!m||!uvLive())return;if(uvKind(html)==='amb')m.amb=true;let k=0;for(const x of MSG.list)if(x.amb&&!x.read&&++k>8)x.read=true;uvCount();};}

  // ---------------------------------------------------------------- los avisos
  const f0=toast;
  const uvPut=(html,force)=>{const c=$('toast'),old=c?[...c.children]:[],n0=MO.n||0,li=MSG.lastIn;if(force)MSG.lastIn=performance.now();
    try{f0(html);}finally{if(force)MSG.lastIn=li;}
    const d=c&&c.lastElementChild;if(!d||old.includes(d))return;   // el heraldo (200) se lo ha guardado
    d._uvT=performance.now();d._uvH=String(html);UV.last=d._uvT;UV.n.mostrados++;
    for(const o of old){if(o._uvH&&d._uvT-(o._uvT||0)<1200)uvStore(o._uvH,true);o.remove();}
    // si el mismo aviso ha traído su ceremonia, basta con ella
    if((MO.n||0)>n0||uvCeremony(uvLabel(html))){d.remove();uvStore(String(html),true);}};
  toast=function(html){if(!uvLive())return f0.apply(this,arguments);
    const p=uvPlain(html),now=performance.now(),imm=now-MSG.lastIn<1500;
    const d=uvToastUp();if(d&&d._uvH&&uvPlain(d._uvH)===p){UV.n.repetidos++;d._uvT=now;d.style.animation='none';void d.offsetWidth;d.style.animation='';return;}
    const s=UV.seen.get(p);UV.seen.set(p,now);if(UV.seen.size>80)UV.seen.delete(UV.seen.keys().next().value);
    if(!imm&&s&&now-s<120000){UV.n.repetidos++;return;}
    if(UV.q.some(q=>uvPlain(q.html)===p)){UV.n.repetidos++;return;}
    const k=uvKind(html);
    if(k==='amb'){if(!uvFest(html))uvStore(String(html));return;}
    if(MSG.old&&!UV_FREE[ui])return f0.apply(this,arguments);
    if(imm&&k!=='voz')return uvPut(html);
    if(k||MSG.old){UV.q.push({html:String(html),t:now,k});UV.n.cola++;return;}
    uvPut(html);};

  // ---------------------------------------------------------------- la ceremonia (226) y el sello (128)
  {const f=momento;let L=[];momento=function(kind,title,sub){MO.n=(MO.n||0);if(!uvLive()){return f.apply(this,arguments);}
     if(!title)return;const now=performance.now(),t=String(title),k=kind+'|'+t,s=String(sub||'');
     if(kind==='start'&&/^(Mañana|Hoy|Ayer)\b/.test(t))return;
     L=L.filter(x=>now-x.t<20000);if(L.some(x=>x.k===k&&(now-x.t<1500||x.s===s))){UV.n.repetidos++;MO.n++;return;}
     L.push({k,s,t:now});MO.n++;UV.n.ceremonias++;
     // si ya hay cola, lo pequeño no hace esperar a lo grande
     if(MO.q.length>=2&&MO_K[kind]&&!MO_K[kind][3]){uvStore('<span class="label">'+MO_K[kind][2]+'</span><br>'+t+(s?' · '+s:''));return;}
     return f.apply(this,arguments);};}
  {const f=moNext;moNext=function(){if(uvLive()&&!MO.busy&&MO.q.length&&uvBusy('mo')){if(!UV.moT)UV.moT=setTimeout(()=>{UV.moT=0;moNext();},400);return;}return f.apply(this,arguments);};}
  {const f=gfSeal;gfSeal=function(title,sub){if(!uvLive())return f.apply(this,arguments);const t=String(title||'');
     if(/^(Logro ·|Capítulo )/.test(t))return;   // 226 los ve cambiar en la partida y hace la ceremonia
     try{gfFanfare(true);}catch(e){}momento('done',t,sub||'');};}
  // la tarjeta de nivel salía encima del diálogo (y de la ceremonia): espera a que se vuelva a jugar
  {const f=lvlUpNext;let n=0;lvlUpNext=function(){if(uvLive()&&LVQ.length&&(ui!=='play'||(MO.busy&&n<20))){n=ui==='play'?n+1:0;setTimeout(lvlUpNext,400);return;}n=0;return f.apply(this,arguments);};}
  // el rótulo de lugar espera a que acabe la ceremonia; si para entonces ya hay otro, solo el último
  {const f=showZone;showZone=function(){const a=arguments;if(!uvLive())return f.apply(this,a);clearTimeout(UV.zT);let n=0;
     const go=()=>{if(UV_FREE[ui]&&!MO.busy&&!uvCard())return f.apply(null,a);if(++n<20)UV.zT=setTimeout(go,500);};go();};}

  // ---------------------------------------------------------------- las guías del principio: una, no tres
  try{for(const it of IFD_ITEMS)if(it[0]==='encargos'||it[0]==='metas'){const c=it[3];it[3]=z=>(z.fin||!cuzActive())&&c(z);}}catch(e){UV.err='ifd: '+String(e.message||e).slice(0,60);}

  // ---------------------------------------------------------------- el glosario en pantallas estrechas
  {const nar=()=>innerWidth<=980;let tm=0;
   const on=e=>{if(!uvLive()||!nar())return;const g=e.target.closest&&e.target.closest('#dBody .gt');if(!g)return;try{glTip(g,true);clearTimeout(tm);if(e.type==='click'){e.stopPropagation();tm=setTimeout(()=>glTip(null,false),5000);}}catch(x){}};
   document.addEventListener('mouseover',on);document.addEventListener('click',on,true);
   document.addEventListener('mouseout',e=>{if(e.target.closest&&e.target.closest('#dBody .gt')&&nar())glTip(null,false);});}

  {const s=document.createElement('style');s.id='uvCSS';s.textContent=
    'body.uvTalk #cuzCard,body.uvTalk #jmEnc,body.uvTalk #metPill,body.uvTalk #gf6Day,body.uvTalk #msgBtn,body.uvTalk #moBan,body.uvTalk #gfSeal,body.uvTalk #zone,body.uvTalk #cityB,body.uvTalk #prompt{visibility:hidden!important}'+
    'body.uvTalk:not(.uvMap) #obSub{visibility:hidden!important}body.uvDlg #hbar,body.uvDlg #hbName{visibility:hidden!important}'+
    'body.uvTalk #toast{right:auto;bottom:auto;left:max(16px,env(safe-area-inset-left,0px));top:calc(62px + env(safe-area-inset-top,0px));align-items:flex-start}body.uvTalk #toast div{max-width:min(520px,56vw)}'+
    'body.uv:not(.uvTalk):not(.tm) #toast{right:calc(max(16px,env(safe-area-inset-right,0px)) + 76px)}'+   // al lado del caduceo, no debajo
    'body.uv .uvOff{display:none!important}body.uv #jmEnc{top:80px!important}body.uv #metPill,body.uv #gf6Day{top:118px}'+
    'body.uv #msgBtn.new svg{animation-iteration-count:3}body.uv #msgBtn.new .dot{animation:none}'+
    '@media (max-width:980px){body.uv #gloss{display:none!important}body.uv #dialog.withgloss{left:50%}body.uvTalk #stats,body.uvDlg #bar,body.uvDlg #mini{visibility:hidden!important}}'+
    // barra de arriba en ventanas estrechas: la hora encima de los botones y menos botones (siguen en el menú), para no pisar la brújula
    '@media (max-width:1100px){body.uv:not(.tm) #bLib,body.uv:not(.tm) #bView,body.uv:not(.tm) #bTime,body.uv:not(.tm) #bEra,body.uv:not(.tm) #bHorse{display:none!important}body.uv:not(.tm) #bar{max-width:26vw}body.uv:not(.tm) #compass{width:min(340px,38vw)}}';
   document.head.appendChild(s);}

  const uvOff=(el,off)=>{if(el&&el.classList.contains('uvOff')!==off)el.classList.toggle('uvOff',off);};
  gfHook('500_una_sola_voz',function(dt){try{if(!state)return;const B=document.body,live=uvLive(),card=uvCard(),talk=live&&(!UV_FREE[ui]||card),k=ui+live+card;
    if(UV.ui!==k){UV.ui=k;B.classList.toggle('uv',live);B.classList.toggle('uvTalk',talk);B.classList.toggle('uvDlg',live&&/^(dialog|voyage)$/.test(ui));B.classList.toggle('uvMap',ui==='map');}
    if(!live){for(const id of['cuzCard','metPill','gf6Day','jmEnc'])uvOff($(id),false);return;}
    if(talk&&ui!=='map'&&OB.sub&&!OB.sub.hidden)OB.subT+=dt;   // lo que decía el guía sigue ahí al cerrar la ventana
    UV.t+=dt;if(UV.t<0.25)return;UV.t=0;const now=performance.now();
    // la tarjeta: ni a la vez que Gaya ni pasado el día 2
    const gaya=!!OB.g&&!OB.leave&&obActive(),z=cuzZ();if(cuzActive()&&(state.day||1)>=3)cuzEnd();if(z.min===undefined&&innerWidth<1000)z.min=1;
    uvOff($('cuzCard'),gaya);const start=cuzActive();
    // encargos siempre a mano; metas y «Buen día», solo cuando cambian (de una en una) o con los encargos abiertos
    const J=$('jmEnc');uvOff(J,start);
    for(const id of['metPill','gf6Day']){const e=$(id);if(!e)continue;const k=e.textContent;if(k&&UV.sig[id]!==k){if(UV.sig[id]!==undefined||e.classList.contains('ifdNew')){UV.show={id,t:now+8000};}UV.sig[id]=k;}
      const open=JM.open&&J&&!J.hidden,vis=!start&&((UV.show.id===id&&now<UV.show.t)||(open&&id==='metPill'));uvOff(e,!vis);
      if(id==='metPill'){const top=open?(J.offsetTop+J.offsetHeight+8)+'px':'118px';if(e.style.top!==top)e.style.top=top;}}
    // la cola de avisos
    if(UV.q.length){const q=UV.q[0];if(now-q.t>30000){UV.q.shift();uvStore(q.html);}
      else if(ui==='play'&&now-UV.last>(q.k==='voz'?9000:5600)&&!uvBusy('aviso')&&!(MO.q.length)){UV.q.shift();uvPut(q.html,true);}}
    }catch(e){UV.err=String(e&&e.message||e).slice(0,100);}});
  {const f=gmDo;gmDo=function(k){if(k==='uv'){const z=uvz();z.off=z.off?0:1;try{save();}catch(e){}try{gmRender();}catch(e){}return;}return f.apply(this,arguments);};}
}
function uvMenuLabel(){return 'Pantalla: '+(state&&uvz().off?'todo a la vez':'una sola voz');}
function uvReport(){if(!UV.on)return 'Una sola voz: apagada (?uv=0)';const n=UV.n;return 'Una sola voz: '+(state&&uvz().off?'desactivada por el jugador · ':'')+n.mostrados+' avisos en pantalla · '+n.caduceo+' al caduceo · '+n.cola+' esperaron turno · '+n.repetidos+' repetidos quitados · '+n.ceremonias+' ceremonias'+(UV.err?' · error: '+UV.err:'');}
