// ============================================================ JUGABILIDAD T (19/12), 4-7: MIRADORES · CUADERNO DE NATURALISTA · INVENTARIO DEL TESORO · PALABRA DEL DÍA
//  (4) MIRADORES (las atalayas de Zelda: Breath of the Wild). En lo alto de cuatro colinas por ciudad, la vista gira despacio y nombra
//      lo que se ve, con la distancia y una frase del letrero del lugar; lo visto queda marcado con un ojo en el plano (M).
//  (5) DIBUJOS DEL NATURAL (Pokémon Snap). Complementa el cuaderno del naturalista de 326 (que anota lo visto): aquí hay que
//      dibujar. Con el cuaderno abierto, mira de frente a un animal, a menos de 14 m, y pulsa N: se
//      dibuja si lo mantienes a la vista unos segundos; cuanto más cerca y más centrado, mejor dibujo (1-3 estrellas). Cada entrada
//      copia lo que dicen las fuentes (FAUNA_INFO). Atenas: para un pintor de vasos que quiere modelos del natural (Aristóteles aún
//      no ha nacido: nace en el 384 a.C.). Roma: para un liberto que fue secretario de Plinio el Viejo, que dictaba hasta en el baño
//      (Plinio el Joven, Cartas III 5) y cuya Historia natural, dedicada a Tito en el 77, es de hace tres años.
//  (6) INVENTARIO DEL TESORO (el museo de Animal Crossing y el «busca las diferencias»). Los tesoreros salientes entregan la lista a los
//      entrantes (la paradosis): hay que comprobar estante por estante si falta algo, si un peso no cuadra o si hay algo nuevo sin
//      apuntar. Atenas: objetos como los de las listas de los tesoreros de Atenea (fiales, coronas, hidrias, liras de marfil…).
//      Roma: obras de arte del Templo de la Paz que cita Plinio. Además, una vitrina de ofrendas que se llena con lo que donas.
//  (7) PALABRA DEL DÍA (Wordle). Sustituye a la propuesta de la aduana, que ya existía (442). Cinco letras, seis intentos; la palabra
//      viene del griego (Atenas) o del latín (Roma) y al final se explica de dónde viene. Una al día (por la fecha real) y otras de práctica.
// Prefijos mir, nat, tes, pal. Partida en state.qj.hj_*.

// ---------------------------------------------------------------- (4) miradores
const MIR={atenas:{spots:[['propileos',14,4,'La Acrópolis'],['museion',0,0,'La colina de las Musas'],['bema',0,-6,'La Pnyx'],['areopago',0,0,'El Areópago']],
  ids:['partenon','erecteion','propileos','promacos','teatro','odeion','olimpieion','hefestion','poikile','bouleuterion','areopago','bema','museion','ceramico','dipilon','academia','liceo','pireo','iliso','asklepieion','cinosarges','colono','pir_muniquia','puerta_pireo','ninfas'],
  src:'Los nombres y frases salen de los letreros de cada lugar. Pausanias (I 1-30) recorre la ciudad así, de lugar en lugar, aunque escribe unos cinco siglos después.'},
 roma:{spots:[['gansos_capitolio',4,4,'El Capitolio'],['ro_apolo',-10,-8,'El Palatino'],['ro_mecenas',0,0,'Los jardines de Mecenas'],['ro_quirino',0,0,'El Quirinal']],
  ids:['ro_jupiter','ro_palatino','ro_apolo','ro_coliseo','ro_coloso','ro_termas','ro_circo','ro_paz','ro_augusto','ro_cesar','ro_curia','ro_basilica_julia','ro_panteon','ro_pompeyo','ro_marcelo','ro_mausoleo','ro_isla','ro_emporio','ro_piramide','ro_acueducto','ro_domus_aurea','ro_saepta','castra','porta_maggiore','ro_vaticano','ro_naumaquia','ro_incendio80'],
  src:'Los nombres y frases salen de los letreros de cada lugar. Desde la torre de los jardines de Mecenas, según Suetonio (Nerón 38), Nerón contempló el incendio del 64.'}};
function mirD(){return MIR[hjRO()?'roma':'atenas'];}
function mirZ(){return hjz('mir',{seen:{},spots:{}});}
const MIRS={on:false,raf:0,lab:null};
function mirSetup(){const D=mirD();D.spots.forEach((s,i)=>{let f=null;try{f=qjAt([s[0]],s[1],s[2]);}catch(e){}if(!f)return;egxObj(f[0],f[1],undefined,'qj:mir:'+i,'👁 Mirador',s[3]+' · contempla la vista (E)',2.6);});}
function mirTxt(p){const t=String(p.text||'').replace(/<[^>]+>/g,'');const m=t.match(/^.{20,170}?[.!?](\s|$)/);return m?m[0].trim():t.slice(0,150);}
QJ.h.mir=function(a){if(MIRS.on)return;const D=mirD(),sp=D.spots[+a];if(!sp)return;try{closeDialog();}catch(e){}
  const L=D.ids.map(id=>PLACES.find(p=>p.id===id)).filter(p=>p&&isFinite(p.x)&&Math.hypot(p.x-player.x,p.z-player.z)>30&&Math.hypot(p.x-player.x,p.z-player.z)<2600);
  if(!L.length){toast('Desde aquí no se distingue nada con nombre.');return;}
  MIRS.on=true;const z=mirZ(),y0=player.yaw,p0=player.pitch,T=16000,t0=performance.now(),got=new Set();let lab=document.getElementById('mirLab');
  if(!lab){lab=document.createElement('div');lab.id='mirLab';lab.style.cssText='position:fixed;left:50%;top:16%;transform:translateX(-50%);z-index:60;max-width:min(560px,92vw);text-align:center;background:rgba(20,14,10,.72);color:#f1e8d8;padding:8px 14px;border-radius:8px;font:15px Alegreya,Georgia,serif;pointer-events:none;transition:opacity .3s';document.body.appendChild(lab);}
  lab.style.opacity=1;lab.innerHTML='<b>'+sp[3]+'</b><br><span style="opacity:.8">Mira despacio…</span>';
  const stop=()=>{MIRS.on=false;cancelAnimationFrame(MIRS.raf);lab.style.opacity=0;try{player.pitch=p0;}catch(e){}z.spots[mirKey()+':'+a]=1;try{save();}catch(e){}
    const items=[...got].map(id=>PLACES.find(p=>p.id===id)).filter(Boolean);hjBox('👁 '+sp[3],'Lo que has visto desde aquí',520);
    hjSet('<ul style="padding-left:18px;margin:4px 0">'+items.map(p=>'<li><b>'+p.name+'</b> · '+Math.round(Math.hypot(p.x-player.x,p.z-player.z))+' m. <span style="opacity:.8">'+mirTxt(p)+'</span></li>').join('')+'</ul><p class="sub">Quedan marcados con un ojo en el plano (M). Lugares vistos en total: '+Object.keys(z.seen).filter(k=>k.indexOf(mirKey()+':')===0).length+'.</p>'+hjSrc(D.src),[['Cerrar',hjClose]]);};
  const step=()=>{if(!MIRS.on)return;const k=(performance.now()-t0)/T;if(k>=1){stop();return;}const e=k<0.08?k/0.08*0.04:0.04+(k-0.08)/0.92*0.96;
    player.yaw=y0-e*Math.PI*2;try{player.pitch=-0.06;}catch(_){}const head=-player.yaw*180/Math.PI;let best=null,bd=7;
    for(const p of L){const b=Math.atan2(p.x-player.x,-(p.z-player.z))*180/Math.PI,d=Math.abs(((b-head+540)%360)-180);if(d<bd){bd=d;best=p;}}
    if(best){const nk=mirKey()+':'+best.id;if(!got.has(best.id)){got.add(best.id);if(!z.seen[nk]){z.seen[nk]=1;W11.n.mir=(W11.n.mir||0)+1;}try{sfxTap();}catch(_){}}
      lab.innerHTML='<b>'+best.name+'</b> · '+Math.round(Math.hypot(best.x-player.x,best.z-player.z))+' m<br><span style="opacity:.85;font-size:13px">'+mirTxt(best)+'</span>';}
    MIRS.raf=requestAnimationFrame(step);};
  tecla('mirador',62,'keydown',function k(ev){if(ev.code==='Escape'&&MIRS.on){ev.preventDefault();ev.stopPropagation();teclaFuera('keydown',k,true);stop();}},true);MIRS.raf=requestAnimationFrame(step);
  if(Object.keys(z.spots).length===0)hjQ('so',1,'contemplar la ciudad');};
function mirKey(){return hjRO()?'R':'A';}
{const f=drawMap;drawMap=function(){const r=f.apply(this,arguments);try{if(!W11_OFF&&state&&state.qj&&state.qj.hj_mir&&typeof mapV==='function')mirDraw();}catch(e){}return r;};}
function mirDraw(){const z=mirZ(),k=mirKey()+':',c=$('mapc');if(!c)return;const x=c.getContext('2d'),W=c.width,H=c.height;x.save();x.font='13px sans-serif';x.textAlign='center';x.textBaseline='middle';
  for(const id in z.seen){if(id.indexOf(k)!==0)continue;const p=PLACES.find(q=>q.id===id.slice(2));if(!p)continue;const q=mapV(p.x,p.z,W,H);if(q[0]<0||q[1]<0||q[0]>W||q[1]>H)continue;
    x.fillStyle='rgba(241,232,216,.85)';x.beginPath();x.arc(q[0]+9,q[1]-9,7,0,7);x.fill();x.fillStyle='#3a2a1a';x.fillText('👁',q[0]+9,q[1]-9);}x.restore();}

// ---------------------------------------------------------------- (5) dibujos del natural
const DBN={atenas:{who:['Filino','pintor de vasos (personaje inventado)'],at:['ceramico','demo_kerameis'],
  intro:'«Pinto caballos, perros, gallos, lechuzas… pero de memoria salen todos iguales. Necesito dibujos del natural. Toma este cuaderno: cuando veas un animal, acércate sin espantarlo, míralo de frente y pulsa N para dibujarlo. Te pago cada animal nuevo».',
  src:'Los textos de cada animal citan sus fuentes. Aristóteles, el gran naturalista griego, aún no ha nacido: nace en el 384 a.C.'},
 roma:{who:['Gayo','liberto, antiguo secretario de Plinio el Viejo (personaje inventado)'],at:['ro_paz','ro_augusto'],
  intro:'«Yo escribía lo que dictaba Plinio: hasta en el baño y en la litera tenía que llevar las tablillas. Murió en el Vesubio hace un año, y quiero seguir su obra con lo que se ve por Roma. Si encuentras un animal, míralo de frente, a pocos pasos, y pulsa N para dibujarlo. Te pago cada uno nuevo».',
  src:'Plinio el Joven, Cartas III 5 (cómo trabajaba su tío: «un secretario a su lado con el libro y las tablillas») y VI 16 (su muerte en el 79). La Historia natural se dedicó a Tito en el 77.'}};
function dbnD(){return DBN[hjRO()?'roma':'atenas'];}
function dbnZ(){return hjz('dbn',{on:false,got:{}});}
const DBNS={cur:null,sk:null,pr:null,last:0};
function dbnSetup(){const D=dbnD();hjPerson(D.at,-9,-5,w10Look(0,'#4a6a5a'),'qj:dbn:x',D.who[0],D.who[1]);}
function dbnSpecies(){const K=hjRO()?'R':'A';return Object.keys(FAUNA_INFO).filter(k=>FAUNA_INFO[k][K]);}
QJ.h.dbn=function(){const D=dbnD(),z=dbnZ(),sp=dbnSpecies(),n=sp.filter(k=>z.got[mirKey()+':'+k]).length;
  hjSay('✎',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">Animales en el cuaderno: '+n+' de '+sp.length+' posibles en esta época · cuaderno '+(z.on?'abierto':'cerrado')+'.</p>',
    [[z.on?'Guardar el cuaderno':'Abrir el cuaderno',()=>{z.on=!z.on;closeDialog();toast(z.on?'Cuaderno abierto: mira de frente a un animal cercano y pulsa N.':'Cuaderno guardado.');}],['Ver el cuaderno',dbnBook],vmBye]);};
function dbnBook(){closeDialog();const z=dbnZ(),K=mirKey();hjBox('✎ Dibujos del natural',dbnD().who[0],560);const L=dbnSpecies().map(k=>{const I=faunaInfo(k),g=z.got[K+':'+k];return '<div style="margin:4px 0;opacity:'+(g?1:0.5)+'"><b>'+(g?I[0]+' '+'★'.repeat(g):'¿…?')+'</b>'+(g?'<br><span style="font-size:.9rem">'+I[1]+'</span>'+(I[2]?'<br><span class="sub" style="font-size:.8rem">'+I[2]+'</span>':''):'')+'</div>';});
  hjSet('<div style="max-height:60vh;overflow:auto">'+L.join('')+'</div>'+hjSrc(dbnD().src),[['Cerrar',hjClose]]);}
function dbnFind(){if(typeof FAUNA==='undefined')return null;const head=-player.yaw*180/Math.PI;let best=null,bs=1e9;
  for(const F of FAUNA){const g=F.A&&F.A.g;if(!g||!g.visible||!g.parent)continue;const dx=g.position.x-player.x,dz=g.position.z-player.z,d=Math.hypot(dx,dz);if(d>14||d<0.8)continue;
    const b=Math.atan2(dx,-dz)*180/Math.PI,a=Math.abs(((b-head+540)%360)-180);if(a>16)continue;const s=d+a*0.3;if(s<bs){bs=s;best={F,d,a};}}return best;}
function dbnPrompt(t){let p=DBNS.pr;if(!p){p=document.createElement('div');p.id='dbnP';p.style.cssText='position:fixed;left:50%;bottom:21%;transform:translateX(-50%);z-index:55;background:rgba(20,14,10,.72);color:#f1e8d8;padding:6px 12px;border-radius:8px;font:15px Alegreya,Georgia,serif;pointer-events:none';document.body.appendChild(p);DBNS.pr=p;}
  p.style.display=t?'':'none';if(t)p.innerHTML=t;}
slowTick(()=>{try{if(W11_OFF||HJ_OFF||!state||!state.qj||!state.qj.hj_dbn||!dbnZ().on||ui!=='play'||HJ.box){if(DBNS.pr)dbnPrompt('');return;}
  if(DBNS.sk)return;const f=dbnFind();DBNS.cur=f;if(!f){dbnPrompt('');return;}const I=faunaInfo(f.F.info)||faunaInfo(f.F.sp);if(!I){dbnPrompt('');return;}
  const has=dbnZ().got[mirKey()+':'+(FAUNA_INFO[f.F.info]?f.F.info:f.F.sp)];dbnPrompt('✎ Pulsa <b>N</b> para dibujar: '+I[0]+(has?' <span style="opacity:.7">('+'★'.repeat(has)+')</span>':' <span style="color:#ffd070">· nuevo</span>'));}catch(e){w11E(e);}},250,'452-dbn');
tecla('dibujar',45,'keydown',e=>{if(e.code!=='KeyN'||W11_OFF||HJ.box||!state||!state.qj||!state.qj.hj_dbn)return;const t=e.target&&e.target.tagName;if(t==='INPUT'||t==='TEXTAREA')return;
  if(!dbnZ().on||DBNS.sk||ui!=='play')return;const cur=dbnFind();if(!cur)return;e.preventDefault();e.stopImmediatePropagation();const F=cur.F;   /* N también silencia el sonido (042): aquí solo si hay un animal para dibujar */DBNS.sk={F,t:0,t0:performance.now(),k:FAUNA_INFO[F.info]?F.info:F.sp,best:9e9};dbnPrompt('✎ Dibujando… <span id="dbnB">0 %</span> (mantenlo a la vista)');},true);
gfHook('452-dbn',function(dt){const S=DBNS.sk;if(!S)return;try{const f=dbnFind();if(!f||f.F!==S.F){DBNS.sk=null;dbnPrompt('✎ Se te ha ido de la vista: vuelve a intentarlo.');setTimeout(()=>{if(!DBNS.sk)dbnPrompt('');},1600);return;}
  S.t=(performance.now()-S.t0)/1000;S.best=Math.min(S.best,f.d+f.a*0.25);const b=document.getElementById('dbnB');if(b)b.textContent=Math.round(Math.min(1,S.t/2.6)*100)+' %';
  if(S.t>=2.6){DBNS.sk=null;const st=S.best<4.5?3:S.best<8?2:1,z=dbnZ(),key=mirKey()+':'+S.k,old=z.got[key]||0,I=faunaInfo(S.k);z.got[key]=Math.max(old,st);
    try{const sv=state.seen||(state.seen={});sv['wa:'+S.k]=1;}catch(_){}   // cuenta también para el cuaderno del naturalista (326)
    if(!old){hjP(2);hjQ('so',1,'observar la naturaleza');W11.n.dbn=(W11.n.dbn||0)+1;}else if(st>old)hjP(1);try{save();}catch(e){}dbnPrompt('');
    toast('<span class="label">✎ '+(I?I[0]:S.k)+' '+'★'.repeat(st)+'</span><br>'+(old?(st>old?'Un dibujo mejor que el anterior.':'Ya lo tenías dibujado.'):'¡Nuevo en el cuaderno! '+(I?I[1].slice(0,140)+'…':'')));}}catch(e){DBNS.sk=null;w11E(e);}});

// ---------------------------------------------------------------- (6) inventario del tesoro
const TES={atenas:{who:['Cefisodoro','tesorero de Atenea (personaje inventado)'],at:['tesoro_atenea','partenon'],unit:'dracmas',room:'estante',
  intro:'«Cada año, los tesoreros que salen entregan el tesoro de la diosa a los que entran, objeto por objeto, y todo se graba en piedra. Si falta algo o un peso no cuadra, el que sale responde con su dinero. ¿Me ayudas a repasar?»',
  I:[['fiale de oro','oro',100],['fiale de plata','plata',100],['corona de oro de la Victoria','oro',60],['hidria de plata','plata',1000],['cuerno de beber de plata','plata',200],['lira de marfil chapada de oro','marfil y oro',0],
     ['incensario de plata','plata',300],['cesto ritual (kanún) de plata','plata',500],['copa (kylix) de plata','plata',150],['máscara de Gorgona dorada','bronce dorado',0],['taburete plegable de marfil','marfil',0],['lámpara de oro','oro',40]],
  don:[['bronce','una estatuilla de bronce'],['vaso','un vaso de figuras rojas'],['vidrio','un vaso de vidrio'],['purpura','lana teñida de púrpura'],['miel','miel para los dioses'],['cera','cera para las lámparas']],
  src:'Las listas de los tesoreros de Atenea (IG I³ 292-362; IG II² 1370-1424a) enumeran objetos así, con su peso en dracmas y quién los entrega. Los pesos del juego son inventados pero de la misma escala (las fiales solían pesar unas 100 dracmas).'},
 roma:{who:['Marco Aufidio','guardián (aedituus) del Templo de la Paz (personaje inventado)'],at:['ro_paz','ro_augusto'],unit:'',room:'sala',
  intro:'«Vespasiano reunió aquí las mejores obras de arte, muchas sacadas de la Casa Dorada de Nerón, y yo respondo de cada una. Al cambiar de guardián se repasa la lista: qué hay, en qué sala y en qué estado. ¿Me ayudas?»',
  I:[['el Yaliso, pintura de Protógenes','pintura',0],['la Escila, pintura de Nicómaco','pintura',0],['el Nilo con dieciséis niños, en piedra oscura','escultura',0],['un héroe, pintura de Timantes','pintura',0],['una Venus de mármol de autor desconocido','escultura',0],
     ['bronces griegos de la Casa Dorada','bronce',0],['un candelabro de oro','oro',0],['mapas y libros de la biblioteca','rollos',0],['un trípode de bronce','bronce',0],['una crátera de mármol con relieves','escultura',0]],
  don:[['bronce','una estatuilla de bronce'],['vidrio','un vaso de vidrio soplado'],['purpura','lana teñida de púrpura'],['vaso','un vaso pintado griego'],['miel','miel para los dioses'],['cera','cera para las lámparas']],
  src:'Plinio XXXIV 84 (Vespasiano llevó al Templo de la Paz obras que Nerón había reunido), XXXV 74 (el héroe de Timantes), 102 (el Yaliso de Protógenes), 109 (la Escila de Nicómaco), XXXVI 27 (la Venus) y 58 (el Nilo con dieciséis niños). El templo se inauguró en el 75 d.C.'}};
function tesD(){return TES[hjRO()?'roma':'atenas'];}
function tesZ(){return hjz('tes',{rounds:0,best:0,vit:[]});}
function tesSetup(){const D=tesD();hjPerson(D.at,8,10,w10Look(0,'#5a5a7a'),'qj:tes:x',D.who[0],D.who[1]);}
QJ.h.tes=function(){const D=tesD(),z=tesZ();hjSay('📜',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">Repasos hechos: '+z.rounds+(z.best?' (mejor '+z.best+' %)':'')+' · vitrina de ofrendas: '+z.vit.length+' de 6.</p>',[['Repasar el inventario',tesOpen,'quiz'],['Donar a la vitrina',tesDon],vmBye]);};
function tesOpen(){closeDialog();const D=tesD(),R=hjShuffle(D.I).slice(0,7).map((it,i)=>({n:it[0],m:it[1],w:it[2],room:1+Math.floor(i/3)}));
  const T=hjShuffle([0,1,2,3,4,5,6]),probs={},kind=D.unit?'peso':'sala',pool=T.slice(1).filter(i=>!D.unit||R[i].w>0);probs[T[0]]='falta';if(pool[0]!==undefined)probs[pool[0]]=kind;if(Math.random()<0.6&&pool[1]!==undefined)probs[pool[1]]=kind;
  const shelf=R.filter((r,i)=>probs[i]!=='falta').map(r=>{const i=R.indexOf(r),p=probs[i],o={n:r.n,m:r.m,w:r.w,room:r.room};if(p==='peso')o.w=Math.round(r.w*(Math.random()<0.5?0.9:0.8));if(p==='sala')o.room=r.room===1?3:r.room-1;return o;});
  const extra=hjShuffle(D.I.filter(it=>!R.some(r=>r.n===it[0])))[0];if(extra)shelf.push({n:extra[0],m:extra[1],w:extra[2],room:1+Math.floor(Math.random()*3),extra:true});
  hjBox('📜 Repaso del inventario',D.who[0]+' · '+D.who[1],660);HJ.tes={R,probs,shelf:hjShuffle(shelf),mark:{},xm:{}};tesDraw();}
function tesDraw(){const S=HJ.tes,D=tesD();if(!S||!HJ.box)return;const u=D.unit,f=o=>o.n+(o.w?' · '+o.w+' '+u:'')+' · '+D.room+' '+o.room;
  const opts=[['ok','✔ está'],['falta','falta'],[D.unit?'peso':'sala',D.unit?'peso distinto':'en otra sala']];
  hjSet('<div style="display:flex;gap:12px;flex-wrap:wrap"><div style="flex:1;min-width:270px"><b>Lista de los que salen</b>'+S.R.map((r,i)=>'<div style="margin:4px 0;font-size:.92rem">'+f(r)+'<br>'+opts.map(o=>'<button type="button" data-m="'+i+':'+o[0]+'" style="font-size:.8rem;'+(S.mark[i]===o[0]?'background:#ffd070;color:#222':'')+'">'+o[1]+'</button>').join(' ')+'</div>').join('')+'</div>'+
    '<div style="flex:1;min-width:250px"><b>Lo que hay de verdad</b>'+S.shelf.map((o,i)=>'<div style="margin:4px 0;font-size:.92rem;background:rgba(255,240,210,.06);padding:3px 5px;border-radius:4px">'+f(o)+' <button type="button" data-x="'+i+'" style="font-size:.8rem;'+(S.xm[i]?'background:#ffd070;color:#222':'')+'">no está en la lista</button></div>').join('')+'</div></div>',[['Firmar el repaso',tesEnd],['Cerrar',hjClose]]);
  HJ.box.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const[i,v]=b.dataset.m.split(':');S.mark[+i]=v;tesDraw();});HJ.box.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{const i=+b.dataset.x;S.xm[i]=!S.xm[i];tesDraw();});}
function tesEnd(){const S=HJ.tes,D=tesD(),z=tesZ();let ok=0,tot=S.R.length+S.shelf.length;const L=[];
  S.R.forEach((r,i)=>{const want=S.probs[i]||'ok',got=S.mark[i]||'ok';if(want===got)ok++;else L.push('«'+r.n+'»: '+(want==='ok'?'estaba bien':want==='falta'?'faltaba':want==='peso'?'el peso no cuadraba':'estaba en otra sala')+'.');});
  S.shelf.forEach((o,i)=>{if(!!o.extra===!!S.xm[i])ok++;else L.push(o.extra?'«'+o.n+'» es nuevo y había que apuntarlo.':'«'+o.n+'» sí estaba en la lista.');});
  const pc=Math.round(ok/tot*100);z.rounds++;z.best=Math.max(z.best,pc);W11.n.tes=(W11.n.tes||0)+1;hjP(Math.round(pc/20));if(pc===100)hjQ('eu',1,'un inventario sin errores');try{save();}catch(e){}
  hjSet('<p><b>'+pc+' %</b> bien. '+(L.length?L.join(' '):'Perfecto: los tesoreros salientes quedan libres de responsabilidad.')+'</p>'+hjSrc(D.src),[['Otro repaso',tesOpen],['Cerrar',hjClose]]);}
function tesDon(){closeDialog();const D=tesD(),z=tesZ();hjBox('🏛️ Vitrina de ofrendas',D.who[0],520);
  const draw=()=>{hjSet('<p>Cada ofrenda distinta ocupa un hueco de la vitrina y se apunta con tu nombre.</p>'+D.don.map(d=>{const has=w10Has(d[0]),put=z.vit.includes(d[0]);return '<div style="margin:4px 0">'+(put?'✔ ':'· ')+w10Nm(d[0])+' — '+d[1]+(put?' <i>(ya en la vitrina)</i>':has?' <button type="button" data-d="'+d[0]+'">Donar</button>':' <span style="opacity:.6">(no tienes)</span>')+'</div>';}).join('')+'<p class="sub">'+z.vit.length+' de '+D.don.length+' huecos llenos.</p>',[['Cerrar',hjClose]]);
    HJ.box.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const k=b.dataset.d;if(!w10Has(k)||z.vit.includes(k))return;w10Add(k,-1);z.vit.push(k);hjQ('kl',1,'una ofrenda a la diosa');if(z.vit.length===D.don.length){hjQ('kl',2,'la vitrina completa');toast('¡La vitrina está completa! Tu nombre queda en la lista de donantes.');}try{save();}catch(e){}draw();});};draw();}

// ---------------------------------------------------------------- (7) palabra del día
const PAL={atenas:{who:['Lisias','maestro de letras (personaje inventado)'],at:['escuela','escuela_musica'],from:'griego',
  W:[['ATOMO','átomos, «que no se puede cortar»: así llamaban Leucipo y Demócrito a las partículas más pequeñas.'],['MUSEO','mouseîon, «lugar de las Musas».'],['DRAMA','drâma, «acción»: lo que se representa.'],['TRONO','thrónos, «asiento elevado».'],
     ['POEMA','poíēma, «lo que se hace, la creación».'],['CLIMA','klíma, «inclinación»: la del sol según la latitud.'],['FOBIA','phóbos, «miedo».'],['METRO','métron, «medida».'],['DIETA','díaita, «modo de vida».'],['IDOLO','eídōlon, «imagen».'],
     ['ETICA','ēthikós, de êthos, «costumbre, carácter».'],['MAGIA','mageía, el arte de los magos persas.'],['HEROE','hḗrōs, el semidiós de los mitos.'],['FRASE','phrásis, «manera de expresarse».'],['ASILO','ásylon, «lugar donde no se puede apresar a nadie».'],
     ['ANGEL','ángelos, «mensajero».'],['PLAZA','plateîa (hodós), «calle ancha».'],['GRAMO','grámma, «letra», y también un peso muy pequeño.'],['LIRIO','leírion, «azucena».'],['TIGRE','tígris, un animal de Asia.'],['SALMO','psalmós, «canto con la cítara».']]},
 roma:{who:['Sexto','gramático (personaje inventado)'],at:['ro_grammaticus','ro_ludus'],from:'latín',
  W:[['LIBRO','liber, «corteza»: en ella se escribía antes del papiro.'],['CAMPO','campus, «llanura», como el Campo de Marte.'],['VERBO','verbum, «palabra».'],['NORMA','norma, «escuadra» del carpintero.'],['MUNDO','mundus, «adorno, orden del universo».'],
     ['FUEGO','focus, «hogar de la casa».'],['CIELO','caelum.'],['SIGNO','signum, «señal».'],['TEXTO','textus, «tejido».'],['LETRA','littera.'],['PUNTO','punctum, «pinchazo».'],['ORDEN','ordo, «fila, hilera».'],['SALUD','salus, «estar a salvo».'],
     ['PADRE','pater.'],['FORMA','forma, «figura, molde».'],['FERIA','feriae, «días de fiesta».'],['CENSO','census, el recuento de los ciudadanos y sus bienes.'],['CALLE','callis, «sendero de ganado».'],['VIRUS','virus, «veneno».'],['PLEBE','plebs, el pueblo llano.'],['CIRCO','circus, «círculo».']]}};
function palD(){return PAL[hjRO()?'roma':'atenas'];}
function palZ(){return hjz('pal',{day:'',won:0,streak:0,played:0});}
function palToday(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function palSetup(){const D=palD();hjPerson(D.at,-7,9,w10Look(0,'#6a4a5a'),'qj:pal:x',D.who[0],D.who[1]);}
QJ.h.pal=function(){const D=palD(),z=palZ(),done=z.day===palToday()+mirKey();hjSay('🔤',D.who[0],D.who[1],'<p>«Te propongo un juego: pienso una palabra castellana de cinco letras que viene del '+D.from+'. Tienes seis intentos; te digo qué letras están en su sitio, cuáles están pero en otro sitio y cuáles no están».</p><p class="sub">Partidas: '+z.played+' · acertadas: '+z.won+' · racha: '+z.streak+'.</p>',
  [[done?'La de hoy ya la jugaste':'La palabra de hoy',()=>{if(!done)palOpen(true);else toast('Vuelve mañana: hay una palabra nueva cada día.');},done?'':'quiz'],['Una de práctica',()=>palOpen(false)],vmBye]);};
function palOpen(daily){closeDialog();const D=palD(),days=Math.floor(Date.now()/864e5);const idx=daily?(days*7+(hjRO()?3:0))%D.W.length:Math.floor(Math.random()*D.W.length);
  hjBox('🔤 Palabra '+(daily?'del día':'de práctica'),'Viene del '+D.from,440);HJ.pal={w:D.W[idx],daily,rows:[],cur:'',end:false};HJ.keys=e=>{const S=HJ.pal;if(!S||S.end)return false;
    if(e.key==='Enter'){palTry();return true;}if(e.key==='Backspace'){S.cur=S.cur.slice(0,-1);palDraw();return true;}const k=e.key.toUpperCase();if(/^[A-ZÑ]$/.test(k)&&S.cur.length<5){S.cur+=k;palDraw();return true;}return false;};palDraw();}
function palScore(g,w){const r=Array(5).fill(0),left={};for(let i=0;i<5;i++){if(g[i]===w[i])r[i]=2;else left[w[i]]=(left[w[i]]||0)+1;}for(let i=0;i<5;i++)if(!r[i]&&left[g[i]]){r[i]=1;left[g[i]]--;}return r;}
function palDraw(){const S=HJ.pal;if(!S||!HJ.box)return;const col=['#4a3e34','#b8902a','#4a8a3a'],rows=S.rows.slice();
  let h='<div style="display:grid;grid-template-columns:repeat(5,44px);gap:5px;justify-content:center;margin:6px 0">';
  for(let r=0;r<6;r++){const R=rows[r],g=R?R[0]:(r===rows.length?S.cur:'');for(let i=0;i<5;i++){const c=R?col[R[1][i]]:'transparent';h+='<div style="height:44px;border:2px solid #6a5a48;border-radius:5px;background:'+c+';display:flex;align-items:center;justify-content:center;font:bold 22px Georgia,serif;color:#f1e8d8">'+(g[i]||'')+'</div>';}}
  h+='</div>';const st={};for(const R of rows)for(let i=0;i<5;i++)st[R[0][i]]=Math.max(st[R[0][i]]===undefined?-1:st[R[0][i]],R[1][i]);
  h+='<div style="text-align:center">'+['QWERTYUIOP','ASDFGHJKLÑ','<ZXCVBNM>'].map(row=>[...row].map(k=>{const lab=k==='<'?'⌫':k==='>'?'⏎':k,bg=st[k]===undefined?'#3a2e24':st[k]===2?col[2]:st[k]===1?col[1]:'#1e1813';return '<button type="button" data-k="'+k+'" style="min-width:28px;margin:2px;padding:6px 4px;background:'+bg+';color:#f1e8d8;border:1px solid #6a5a48;border-radius:4px">'+lab+'</button>';}).join('')).join('<br>')+'</div><p class="sub" id="palM"></p>';
  hjSet(h);HJ.box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(S.end)return;if(k==='<')S.cur=S.cur.slice(0,-1);else if(k==='>'){palTry();return;}else if(S.cur.length<5)S.cur+=k;palDraw();});}
function palTry(){const S=HJ.pal;if(S.cur.length<5){const m=HJ.box.querySelector('#palM');if(m)m.textContent='Faltan letras.';return;}const r=palScore(S.cur,S.w[0]);S.rows.push([S.cur,r]);S.cur='';const win=r.every(x=>x===2);
  if(win||S.rows.length>=6){S.end=true;const z=palZ();z.played++;if(win){z.won++;z.streak++;}else z.streak=0;if(S.daily){z.day=palToday()+mirKey();if(win){hjP(2);hjQ('lo',1,'la palabra del día');}}W11.n.pal=(W11.n.pal||0)+1;try{save();}catch(e){}
    palDraw();hjSet(HJ.box.querySelector('.hjB').innerHTML+'<p>'+(win?'<b>¡Acertaste'+(S.rows.length===1?' a la primera!':' en '+S.rows.length+' intentos!')+'</b>':'Era <b>'+S.w[0]+'</b>.')+' Viene del '+palD().from+' '+S.w[1]+'</p>',[['Otra de práctica',()=>palOpen(false)],['Cerrar',hjClose]]);return;}
  palDraw();}

QJ_SETUP.push(['w11b',()=>{if(W11_OFF||HJ_OFF)return;for(const f of[mirSetup,dbnSetup,tesSetup,palSetup])try{f();}catch(e){w11E(e);}}]);
function w11Report2(){if(W11_OFF||HJ_OFF)return 'Jugabilidad T (4-7): apagada';const m=mirZ(),n=dbnZ(),t=tesZ(),p=palZ();
  return 'Jugabilidad T (4-7): lugares vistos desde miradores '+Object.keys(m.seen).length+' · animales dibujados '+Object.keys(n.got).length+' · repasos del tesoro '+t.rounds+' (vitrina '+t.vit.length+') · palabras '+p.played+' (acertadas '+p.won+')';}
