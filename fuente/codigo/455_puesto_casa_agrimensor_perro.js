// ============================================================ JUGABILIDAD U (19/12), 4-7: TU PUESTO · DISEÑAR LA CASA · AGRIMENSOR · PERRO ADOPTADO
//  (4) TU PUESTO EN EL MERCADO (Moonlighter). Alquilas un puesto un día y vendes lo que llevas en el inventario (miel, cera, telas,
//      cosechas, hallazgos…). Eliges el precio de cada venta; si es caro, el cliente regatea o se va. La fama del barrio (454) atrae
//      clientes. Atenas: como forastero pagas la tasa por vender en el ágora (xeniká, Demóstenes LVII 34) y los agoránomos vigilan
//      (Aristóteles, Constitución de los atenienses 51). Roma: alquilas una taberna junto al mercado; los ediles vigilan pesos y precios.
//  (5) DISEÑAR LA CASA. Colocas ocho estancias alrededor del patio en un plano orientado. Atenas: Jenofonte (Recuerdos de Sócrates
//      III 8.9: casa abierta al sur; Económico 9.2-5: el grano en lo seco, el vino en lo fresco, el dormitorio en lo más seguro) y las
//      casas excavadas de Olinto (pórtico al norte del patio, comedor de hombres junto a la entrada). Roma: Vitruvio VI 4.
//  (6) AGRIMENSOR. Mides a pasos la distancia entre dos hitos de la ciudad, como los bematistas de Alejandro, y la conviertes en
//      estadios (Atenas) o en pies y millas (Roma); en Roma, además, alineas la groma con dos jalones.
//  (7) PERRO ADOPTADO. Al perro callejero que te sigue un rato (062) ahora se le puede adoptar y poner nombre (nombres de Jenofonte,
//      Cinegético 7.5, y de Columela VII 12.13). Te sigue siempre, se queda quieto si se lo pides, olfatea la tierra removida del pincel
//      (451) y avisa de animales para el cuaderno de dibujos (452). Nunca ataca.
// Prefijos stl, cas, agr, prr. Se apaga con ?w12=0.

// ---------------------------------------------------------------- (4) puesto en el mercado
const STL_P={miel:5,cera:3,purpura:14,vaso:7,bronce:12,vidrio:8,tablilla:2,rollo:9,tinta:2,trigo:1,cebada:1,habas:1,uvas:2,aceitunas:2,higos:2,farro:1,sal:1,arcilla:1,madera:2,
  tq_higos:2,tq_esponja:2,tq_calamo:1,tq_cera:2,tq_lucerna:2,tq_garum:4,tq_estilo:3,tq_lecito:6};
const STL={atenas:{who:['Hegesias','agoránomo, vigilante del mercado'],at:['mercado','agora'],fee:2,feeN:'la tasa de forasteros (xeniká)',
   src:'Los metecos y forasteros pagaban una tasa por vender en el ágora (Demóstenes LVII 34); los agoránomos vigilaban que la mercancía fuera buena y sin engaño (Aristóteles, Constitución de los atenienses 51.1).',
   C:['Un esclavo que hace la compra','Una mujer del demo de al lado','Un marinero de paso','Un cocinero para un banquete','Un viejo regateador','Una sacerdotisa']},
 roma:{who:['Gayo Opio','esclavo del edil, vigila el mercado'],at:['ro_macellum','ro_subura'],fee:3,feeN:'el alquiler de la taberna por un día',
   src:'Los ediles cuidaban de los mercados, los pesos y las medidas; las tabernas a pie de calle se alquilaban (Digesto XIX 2). En el mercado de Pompeya se conservan las mesas de medidas oficiales.',
   C:['Un esclavo que hace la compra','Una liberta con su hijo','Un soldado de permiso','Un cocinero de una casa rica','Un viejo regateador','Una tabernera']}};
function stlD(){return STL[hjRO()?'roma':'atenas'];}
function stlZ(){return hjz('stl',{day:0,sold:0,earn:0});}
function stlSetup(){const D=stlD();hjPerson(D.at,-7,-5,w10Look(0,'#5a6a4a'),'qj:stl:x',D.who[0],D.who[1]);}
function stlStock(){const I=w10Inv();return Object.keys(I).filter(k=>I[k]>0&&W10_IT[k]&&k!=='symbolon');}
QJ.h.stl=function(){const D=stlD(),z=stlZ(),today=qjDay();const B=[];
  if(z.day===today)B.push(['Ya vendiste hoy',()=>{closeDialog();toast('El puesto se alquila una vez al día. Vuelve mañana.');}]);
  else B.push(['Alquilar un puesto ('+qjCur(D.fee)+')',()=>{if((state.obols||0)<D.fee){toast('No te llega para '+D.feeN+'.');return;}if(!stlStock().length){toast('No tienes nada que vender: consigue cosas antes (cosechas, miel, cera, telas…).');return;}qjPay(-D.fee);z.day=today;closeDialog();stlRun();},'quiz']);
  B.push(['¿Qué dicen de mí en los barrios?',()=>{closeDialog();try{fmbBox();}catch(e){}}]);B.push(vmBye);
  hjSay('⚖️',D.who[0],D.who[1],'<p>«¿Quieres vender? Paga '+D.feeN+' y te doy un sitio por hoy. Pero ojo: nada de pesas trucadas ni de mercancía mala, que te estoy mirando».</p><p class="sub">Ventas: '+z.sold+' · ganado en total: '+qjCur(z.earn)+'.</p>'+hjSrc(D.src),B);};
function stlRun(){const D=stlD(),z=stlZ();
  let lv=0;try{lv=FMB_LV.indexOf(fmbLv(fmbGet(FMBS.cur||'')));}catch(e){}
  const S={i:0,n:5+Math.min(3,lv),earn:0,sold:0};hjBox('🧺 Tu puesto','fija el precio de cada venta',520);
  const next=()=>{const st=stlStock();if(S.i>=S.n||!st.length)return end();S.i++;const who=D.C[Math.floor(Math.random()*D.C.length)];
    const k=Math.random()<0.8?st[Math.floor(Math.random()*st.length)]:null;
    if(!k){hjSet('<p class="sub">Cliente '+S.i+' de '+S.n+'</p><p><b>'+who+'</b> busca algo que no tienes y sigue su camino.</p>',[['Siguiente',next]]);return;}
    const p=STL_P[k]||2,P=[Math.max(1,Math.round(p*0.7)),p,Math.round(p*1.5)+1];
    hjSet('<p class="sub">Cliente '+S.i+' de '+S.n+(lv?' · en este barrio te conocen':'')+'</p><p><b>'+who+'</b> se fija en tu '+w10Nm(k)+'. «¿Cuánto pides?»</p><p class="sub">Precio corriente: '+qjCur(p)+'.</p>',
      [['Barato: '+qjCur(P[0]),()=>sell(k,P[0],1)],['Justo: '+qjCur(P[1]),()=>sell(k,P[1],0.85+lv*0.04)],['Caro: '+qjCur(P[2]),()=>sell(k,P[2],0.3+lv*0.08)],['No lo vendo',next]]);};
  const sell=(k,price,prob)=>{if(Math.random()<prob)return deal(k,price,'Paga sin rechistar.');
    const off=Math.max(1,Math.round(price*0.75));hjSet('<p>«¡Eso es un robo! Te doy '+qjCur(off)+', ni uno más».</p>',[['Aceptar '+qjCur(off),()=>deal(k,off,'Os dais la mano.')],['Mantener el precio',()=>{if(Math.random()<prob*0.6)deal(k,price,'Refunfuña, pero paga.');else hjSet('<p>Se va sin comprar, murmurando.</p>',[['Siguiente',next]]);}]]);};
  const deal=(k,price,t)=>{w10Add(k,-1);qjPay(price);S.earn+=price;S.sold++;hjSet('<p>'+t+' Vendes '+w10Nm(k)+' por '+qjCur(price)+'.</p>',[['Siguiente',next]]);};
  const end=()=>{z.sold+=S.sold;z.earn+=S.earn;W12.n.stl=(W12.n.stl||0)+1;if(S.sold>=3)hjQ('so',1,'un buen día de mercado');try{save();}catch(e){}
    hjSet('<p>Recoges el puesto. Hoy has vendido <b>'+S.sold+'</b> cosas y has ganado <b>'+qjCur(S.earn)+'</b> (sin contar '+D.feeN+').</p>'+hjSrc(D.src),[['Cerrar',hjClose]]);};
  next();}

// ---------------------------------------------------------------- (5) diseñar la casa
// celdas: 0 NO,1 N,2 NE,3 O,(4 patio),5 E,6 SO,7 S,8 SE
const CAS={atenas:{who:['Hipodamo el Joven','constructor del Pireo (personaje inventado)'],at:['pir_cuadricula','pir_agora'],
   intro:'«En el Pireo las calles se trazaron a cordel, como quería Hipódamo de Mileto, y todas las casas tienen el mismo solar. Lo que cambia es cómo repartes las habitaciones alrededor del patio. Te enseño a hacerlo como dice Sócrates, según cuenta Jenofonte».',
   R:[['entrada','🚪 Entrada'],['pastas','🏛️ Pórtico (pastás)'],['granero','🌾 Despensa del grano'],['bodega','🍷 Despensa del vino'],['andron','🛋️ Comedor de hombres (andrón)'],['talamo','🛏️ Dormitorio (tálamo)'],['telar','🧵 Cuarto del telar'],['cocina','🔥 Cocina']],
   rules:[[s=>s.pastas===1,'El pórtico, al norte del patio y abierto al sur: en invierno entra el sol bajo hasta el fondo, y en verano el sol alto pasa por encima y deja sombra (Jenofonte, Recuerdos III 8.9).'],
     [s=>[0,1,2].includes(s.granero),'El grano, en la parte norte, que recibe el sol y está seca (Económico 9.3: «las habitaciones secas, para el grano»).'],
     [s=>[6,7,8].includes(s.bodega),'El vino, en la parte sur, que da la espalda al sol y queda fresca («las frescas, para el vino»).'],
     [s=>[6,7,8].includes(s.entrada),'La entrada, desde la calle del sur, como en la mayoría de las casas de Olinto.'],
     [s=>casAdj(s.andron,s.entrada),'El comedor de hombres, junto a la entrada: los invitados no cruzan la casa (casas de Olinto).'],
     [s=>!casAdj(s.talamo,s.entrada)&&s.talamo!==s.entrada&&[0,1,2].includes(s.talamo),'El dormitorio, en la parte norte y lejos de la puerta: «en el lugar más seguro», con lo más valioso (Económico 9.3).'],
     [s=>[0,1,2,3,5].includes(s.telar),'El telar, donde haya luz: «las habitaciones claras, para los trabajos que la necesitan» (Económico 9.4).']],
   deco:'kibotos',src:'Jenofonte, Recuerdos de Sócrates III 8.8-9 y Económico 9.2-5; casas excavadas de Olinto (D. M. Robinson y J. W. Graham, Excavations at Olynthus VIII, 1938); Aristóteles, Política VII 1330b (las calles a cordel de Hipódamo).'},
 roma:{who:['Lucio Cocceyo','arquitecto (personaje inventado)'],at:['ro_mecenas','ro_salustio'],
   intro:'«Vitruvio, que fue arquitecto del divino Augusto, explica a qué parte del cielo debe mirar cada estancia. Pocos le hacen caso, y luego se quejan de que se les pudren los libros o de que cenan a oscuras. Coloca tú las estancias alrededor del peristilo y veremos».',
   R:[['fauces','🚪 Entrada (fauces)'],['biblio','📚 Biblioteca'],['cubic','🛏️ Dormitorio (cubiculum)'],['tricI','🍽️ Comedor de invierno'],['balneum','🛁 Baño'],['tricV','🌿 Comedor de verano'],['pinac','🖼️ Sala de pinturas (pinacoteca)'],['culina','🔥 Cocina']],
   rules:[[s=>[2,5,8].includes(s.biblio),'La biblioteca, al este: la luz de la mañana sirve para leer y los libros no se pudren (Vitruvio VI 4.1). Al sur y al oeste, la humedad y las polillas los estropean.'],
     [s=>[2,5,8].includes(s.cubic),'Los dormitorios, al este, para despertarse con la luz de la mañana (VI 4.1).'],
     [s=>[3,6].includes(s.tricI),'El comedor de invierno, al oeste (mirando al poniente de invierno): se cena con la última luz y el calor de la tarde (VI 4.1).'],
     [s=>[3,6].includes(s.balneum),'El baño, también al poniente de invierno, por la misma razón (VI 4.1).'],
     [s=>[0,1,2].includes(s.tricV),'El comedor de verano, al norte: fresco y sin sol directo (VI 4.2).'],
     [s=>[0,1,2].includes(s.pinac),'La pinacoteca, al norte: la luz del norte no cambia en todo el día y los colores se ven igual (VI 4.2).'],
     [s=>[6,7,8].includes(s.fauces),'La entrada, desde la calle; aquí, al sur, lo que deja el norte libre para las salas que lo necesitan.']],
   deco:'armarium',src:'Vitruvio, Sobre la arquitectura VI 4.1-2 (la orientación de cada estancia).'}};
function casAdj(a,b){if(a===undefined||b===undefined)return false;const ax=a%3,ay=Math.floor(a/3),bx=b%3,by=Math.floor(b/3);return Math.abs(ax-bx)+Math.abs(ay-by)===1;}
function casD(){return CAS[hjRO()?'roma':'atenas'];}
function casZ(){return hjz('cas',{best:0,done:0});}
function casSetup(){const D=casD();hjPerson(D.at,6,-7,w10Look(0,'#4a5a6a'),'qj:cas:x',D.who[0],D.who[1]);}
QJ.h.cas=function(){const D=casD(),z=casZ();hjSay('📐',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">Tu mejor plano: '+z.best+' de '+D.rules.length+' reglas.</p>',[['Dibujar el plano',()=>{closeDialog();casPlan();},'quiz'],vmBye]);};
function casPlan(){const D=casD(),S={sel:null,pos:{}};hjBox('📐 El plano de la casa','elige una estancia y luego su sitio · el norte está arriba',540);
  const draw=()=>{const cell=i=>{if(i===4)return '<div style="background:#c8b88a;color:#3a2a10;display:flex;align-items:center;justify-content:center;border-radius:4px">'+(hjRO()?'peristilo':'patio')+'</div>';
      const k=Object.keys(S.pos).find(r=>S.pos[r]===i),r=D.R.find(x=>x[0]===k);
      return '<button type="button" data-c="'+i+'" style="min-height:58px;font-size:.82rem;'+(r?'background:#3a4a3a':'')+'">'+(r?r[1]:['NO','N','NE','O','','E','SO','S','SE'][i])+'</button>';};
    const list=D.R.map(r=>'<button type="button" data-r="'+r[0]+'" style="font-size:.82rem;'+(S.sel===r[0]?'outline:2px solid #e0c070;':'')+(S.pos[r[0]]!==undefined?'opacity:.5':'')+'">'+r[1]+'</button>').join(' ');
    const b=hjSet('<div style="text-align:center;opacity:.8">▲ Norte</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:6px 0">'+[0,1,2,3,4,5,6,7,8].map(cell).join('')+'</div><div style="text-align:center;opacity:.8">▼ Sur (la calle)</div><div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:8px">'+list+'</div>',
      Object.keys(S.pos).length===8?[['Enseñárselo al arquitecto',score,'quiz'],['Borrar todo',()=>{S.pos={};draw();}]]:[['Borrar todo',()=>{S.pos={};draw();}]]);
    if(!b)return;b.querySelectorAll('[data-r]').forEach(x=>x.onclick=()=>{S.sel=x.dataset.r;draw();});
    b.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{const c=+x.dataset.c;const was=Object.keys(S.pos).find(r=>S.pos[r]===c);
      if(!S.sel){if(was){delete S.pos[was];draw();}return;}if(was)delete S.pos[was];S.pos[S.sel]=c;S.sel=D.R.map(r=>r[0]).find(r=>S.pos[r]===undefined)||null;draw();});};
  const score=()=>{const z=casZ();let ok=0;const L=D.rules.map(([f,t])=>{const g=!!f(S.pos);if(g)ok++;return '<li style="margin:3px 0">'+(g?'✅ ':'❌ ')+t+'</li>';}).join('');
    const first=ok>=5&&!z.done;if(ok>z.best)z.best=ok;let prize='';if(first){z.done=1;prize='<p>'+w12Deco(D.deco,8)+'</p>';hjQ('kl',2,'una casa bien pensada');}else if(ok>=5)hjQ('kl',1,'un buen plano');
    W12.n.cas=(W12.n.cas||0)+1;try{save();}catch(e){}
    hjSet('<p><b>'+ok+' de '+D.rules.length+'</b> reglas cumplidas.'+(ok>=5?' «Esta casa será agradable en invierno y en verano».':' «Hmm… vuelve a pensarlo».')+'</p><ul style="padding-left:18px">'+L+'</ul>'+prize+hjSrc(D.src),[['Volver a intentarlo',()=>{S.pos={};draw();}],['Cerrar',hjClose]]);};
  draw();}

// ---------------------------------------------------------------- (6) agrimensor
const AGR={atenas:{who:['Bitón','bematista, medidor a pasos (personaje inventado)'],at:['eponimos','agora'],to:['dipilon','pompeion','ceramico'],unit:'estadio',uM:185,
   intro:'«Los bematistas de Alejandro midieron a pasos el camino hasta la India, y sus cifras siguen en los libros de geografía. El secreto es andar siempre igual y en línea recta. Prueba: ve andando desde aquí hasta la puerta del Dípilon. Yo cuento tus pasos».',
   q:d=>['¿Cuántos estadios has recorrido? (un estadio ático son 600 pies, unos 185 m)',d/185],
   src:'Plinio VI 61-62 cita las medidas de Diogneto y Betón, «medidores de los caminos de Alejandro»; el estadio ático medía 600 pies (unos 185 m). Eratóstenes calculó el tamaño de la Tierra en estadios.'},
 roma:{who:['Marco Junio Nipso','agrimensor (el nombre es el de un autor de tratados de agrimensura)'],at:['ro_curia','ro_tabularium'],to:['ro_panteon','ro_saepta','ro_argentina'],unit:'pie',uM:0.296,
   intro:'«Un agrimensor mide la tierra para repartirla: con la groma traza ángulos rectos y luego mide a pasos o con la cadena. Un paso doble (passus) son cinco pies, y mil pasos, una milla. Ve andando hasta el Panteón de Agripa y yo cuento. Antes, alinea la groma».',
   q:d=>['¿Cuántos pies has recorrido? (un pie romano mide unos 29,6 cm; un paso doble, 5 pies)',d/0.296],
   src:'Los tratados de los agrimensores (Frontino, Higino, Junio Nipso) explican la groma y la centuriación; la milla tenía mil pasos dobles de cinco pies (unos 1.480 m). Se conserva una groma en Pompeya.'}};
const AGRS={on:false,d:0,lx:0,lz:0,t0:0,tx:0,tz:0,sx:0,sz:0,to:''};
function agrD(){return AGR[hjRO()?'roma':'atenas'];}
function agrZ(){return hjz('agr',{n:0,best:0,groma:0});}
function agrSetup(){const D=agrD();hjPerson(D.at,7,6,w10Look(0,'#6a5a4a'),'qj:agr:x',D.who[0],D.who[1]);AGRS.on=false;}
function agrTarget(){const D=agrD();for(const id of D.to){const p=w12Place(id);if(p)return p;}return null;}
QJ.h.agr=function(){const D=agrD(),z=agrZ(),T=agrTarget();if(!T){hjSay('📏',D.who[0],D.who[1],'<p>«Hoy no hay buen camino para medir».</p>',[vmBye]);return;}
  const B=[];if(AGRS.on)B.push(['Dejar la medición',()=>{AGRS.on=false;closeDialog();toast('Has dejado la medición.');}]);
  else B.push(['Empezar a andar',()=>{closeDialog();if(hjRO()&&!z.groma)agrGroma(()=>agrStart(T));else agrStart(T);},'quiz']);B.push(vmBye);
  hjSay('📏',D.who[0],D.who[1],'<p>'+D.intro.replace('la puerta del Dípilon',T.name||'la puerta del Dípilon').replace('el Panteón de Agripa',T.name||'el Panteón de Agripa')+'</p><p class="sub">Mediciones: '+z.n+(z.best?' · tu mejor línea recta: '+z.best+' %':'')+'.</p>'+hjSrc(D.src),B);};
function agrStart(T){Object.assign(AGRS,{on:true,d:0,lx:player.x,lz:player.z,sx:player.x,sz:player.z,t0:performance.now(),tx:T.x,tz:T.z,to:T.name||T.id});
  toast('📏 Anda hasta '+(T.name||T.id)+' sin montar ni correr de un lado a otro. Ve contando: el medidor te sigue.');}
gfHook('455-agr',function(){if(!AGRS.on||typeof player==='undefined')return;const dx=player.x-AGRS.lx,dz=player.z-AGRS.lz,s=Math.hypot(dx,dz);AGRS.lx=player.x;AGRS.lz=player.z;
  if(s<25)AGRS.d+=s;else{AGRS.on=false;toast('📏 Medición interrumpida: has viajado de golpe.');return;}
  if(typeof MOUNT!=='undefined'&&MOUNT.riding){AGRS.on=false;toast('📏 A caballo no se mide a pasos: medición interrumpida.');return;}
  if(Math.hypot(player.x-AGRS.tx,player.z-AGRS.tz)<14)agrEnd();});
function agrEnd(){AGRS.on=false;const D=agrD(),z=agrZ(),walk=AGRS.d,line=Math.hypot(AGRS.tx-AGRS.sx,AGRS.tz-AGRS.sz),steps=Math.round(walk/1.48),eff=Math.max(1,Math.min(100,Math.round(line/Math.max(walk,1)*100)));
  const[q,ans]=D.q(walk);const a=Math.round(ans*(hjRO()?1:10))/(hjRO()?1:10);const opts=hjShuffle([a,Math.round(a*0.5*10)/10,Math.round(a*2*10)/10]);const fmt=v=>hjRO()?Math.round(v).toLocaleString('es'):v.toLocaleString('es');
  hjBox('📏 Has llegado a '+AGRS.to,D.who[0]+' ha contado tus pasos',520);
  hjSet('<p>Has dado <b>'+steps.toLocaleString('es')+'</b> pasos dobles (de unos 1,48 m): unos '+Math.round(walk)+' m andados. En línea recta hay '+Math.round(line)+' m: tu camino ha sido recto en un '+eff+' %.</p><p>'+q+'</p>',
    opts.map(v=>[fmt(v),()=>{const ok=v===a;z.n++;if(eff>z.best)z.best=eff;W12.n.agr=(W12.n.agr||0)+1;if(ok){hjP(eff>80?4:2);hjQ('kl',1,'medir bien');}try{save();}catch(e){}
      hjSet('<p>'+(ok?'<b>Exacto.</b> ':'<b>No.</b> ')+'Son unos '+fmt(a)+' '+D.unit+'s. '+(eff>85?'Y has andado casi en línea recta: un buen bematista.':'Para medir mejor, hay que ir lo más recto que dejen las calles.')+'</p>'+hjSrc(D.src),[['Cerrar',hjClose]]);},'quiz']));}
function agrGroma(done){hjBox('➕ Alinear la groma','gira la cruz hasta que los hilos tapen los dos jalones',460);const S={a:Math.random()*80+5,t:0};
  hjSet('<canvas id="agrG" width="360" height="220" style="width:100%;background:#d8c9a0;border-radius:6px"></canvas><p class="sub">Desde arriba: los jalones rojos marcan la línea que hay que seguir.</p>',
    [['⟲ Girar',()=>{S.a-=7;draw();}],['⟳ Girar',()=>{S.a+=7;draw();}],['⟲ poco',()=>{S.a-=1.5;draw();}],['⟳ poco',()=>{S.a+=1.5;draw();}],['Fijar',()=>{const e=Math.abs(((S.a%90)+90)%90);const ok=e<3||e>87;
      if(ok){agrZ().groma=1;hjSet('<p>Los hilos con sus plomadas tapan los dos jalones: ya tienes el ángulo recto. Así se trazan las calles y los campos en cuadrícula (centurias de 20 por 20 actos, unos 710 m de lado).</p>',[['A medir',()=>{hjClose();done();}]]);}else toast('Todavía no tapan los jalones: '+Math.round(Math.min(e,90-e))+'° de error.');}]]);
  const draw=()=>{const cv=HJ.box&&HJ.box.querySelector('#agrG');if(!cv)return;const c=cv.getContext('2d'),W=cv.width,H=cv.height;c.clearRect(0,0,W,H);
    c.fillStyle='#b23a2a';for(const[x,y]of[[W/2+90,H/2],[W/2-90,H/2]]){c.beginPath();c.arc(x,y,6,0,7);c.fill();}
    c.save();c.translate(W/2,H/2);c.rotate(S.a*Math.PI/180);c.strokeStyle='#3a2a1a';c.lineWidth=4;c.beginPath();c.moveTo(-100,0);c.lineTo(100,0);c.moveTo(0,-100);c.lineTo(0,100);c.stroke();
    c.fillStyle='#222';for(const[x,y]of[[-100,0],[100,0],[0,-100],[0,100]]){c.beginPath();c.arc(x,y,4,0,7);c.fill();}c.restore();};
  draw();}

// ---------------------------------------------------------------- (7) perro adoptado
const PRR={A:['Psique','Tímos','Pórpax','Fílax','Lonque','Fonax','Alce','Horme','Gnome','Caraugé','Espudé','Etér'],R:['Ferox','Celer','Lupa','Cerva','Tigris','Escílax','Alce','Espudé'],
  srcA:'Jenofonte, Cinegético 7.5, recomienda nombres cortos para los perros y da una lista: Psique («alma»), Tímos («brío»), Pórpax, Fílax («guardián»), Lonque («lanza»), Alce («fuerza»), Horme («impulso»), Gnome («juicio»)…',
  srcR:'Columela VII 12.13 aconseja nombres de dos sílabas para que el perro los oiga bien, griegos como Escílax, Espudé, Alce, o latinos como Ferox, Celer, Lupa, Cerva, Tigris.'};
const PRRS={F:null,warn:{},t:0};
function prrZ(){return hjz('prr',{on:0,name:'',coat:'#5a4a3a',model:'dog',stay:0,n:0});}
function prrMake(){const z=prrZ();if(!z.on||typeof faunaAdd!=='function'||typeof player==='undefined')return;if(PRRS.F&&FAUNA.includes(PRRS.F))return;
  const a=player.yaw||0,x=player.x+Math.sin(a)*2.5,zz=player.z+Math.cos(a)*2.5;
  const F=faunaAdd('dog',x,zz,{model:z.model,info:z.model==='moloss'?'moloso':'dog',c:{coat:z.coat},F:{stray:true,perm:true,friend:true,cur:'come',ct:1e9,cd:0}});
  if(F){PRRS.F=F;F.obj.data.name=z.name||'Tu perro';}}
gfHook('455-prr',()=>{const t0=performance.now();if(t0-(PRRS.tk||0)<600)return;PRRS.tk=t0;try{if(W12_OFF||HJ_OFF||!state||!state.qj||!state.qj.hj_prr||!prrZ().on||ui!=='play')return;prrMake();const F=PRRS.F,z=prrZ();if(!F)return;
  const g=F.A.g,d=Math.hypot(g.position.x-player.x,g.position.z-player.z);
  if(z.stay){F.cur=null;F.friend=true;F.cd=1e9;if(d>400){z.stay=0;toast('🐕 '+z.name+' se ha cansado de esperar y te ha buscado.');}else return;}
  F.friend=true;F.cd=0;
  if(!F.cur||d>45){const ride=typeof MOUNT!=='undefined'&&MOUNT.riding,boat=typeof BOAT!=='undefined'&&BOAT.on,fly=typeof FLY!=='undefined'&&FLY.on;
    if(!ride&&!boat&&!fly){if(d>45){const a=(player.yaw||0)+Math.PI,x=player.x+Math.sin(a)*4,zz=player.z+Math.cos(a)*4;g.position.set(x,floorAt(x,zz),zz);F.obj.x=x;F.obj.z=zz;}F.cur='come';F.ct=1e9;}}
  // olfato: tierra removida del pincel y animales para el cuaderno
  const now=performance.now();if(now-PRRS.t<9000)return;
  try{for(const m of (typeof ARQ_SP!=='undefined'?ARQ_SP:[])){const k='arq'+Math.round(m.position.x)+','+Math.round(m.position.z);const dd=Math.hypot(m.position.x-player.x,m.position.z-player.z);
    if(dd<30&&dd>4&&!PRRS.warn[k]){PRRS.warn[k]=1;PRRS.t=now;try{sfxBark(2);}catch(e){}toast('🐕 '+z.name+' escarba y gimotea: por aquí cerca hay tierra removida.');return;}}}catch(e){}
  try{for(const Q of FAUNA){if(Q===F||Q.sp==='dog'||Q.sp==='hen'||Q.sp==='rooster'||!Q.A||!Q.A.g||!Q.A.g.visible)continue;const dd=Math.hypot(Q.A.g.position.x-player.x,Q.A.g.position.z-player.z);
    const k='fa'+(Q.info||Q.sp)+Math.round(Q.cx||0);if(dd<28&&!PRRS.warn[k]){PRRS.warn[k]=1;PRRS.t=now;try{sfxBark(1);}catch(e){}const I=faunaInfo(Q.info)||[Q.sp];toast('🐕 '+z.name+' se queda quieto mirando: '+I[0]+(state.qj.hj_dbn?' (para tu cuaderno de dibujos, tecla N)':'')+'.');return;}}}catch(e){}}catch(e){w12E(e);}});
if(typeof dogTalk==='function'&&!W12_OFF){const f=dogTalk;dogTalk=function(F){if(F&&F.perm)return prrTalk(F);const r=f.apply(this,arguments);
  try{if(F&&F.friend&&!HJ_OFF&&!prrZ().on){const opt=$('dOpts'),b=document.createElement('button');b.className='quiz';b.innerHTML='<span class="n">'+(opt.children.length+1)+'</span><span>Adoptarlo y ponerle nombre</span>';
    b.onclick=()=>{closeDialog();prrAdopt(F);};opt.insertBefore(b,opt.firstChild);}}catch(e){w12E(e);}return r;};}
if(typeof faunaTalk==='function'&&!W12_OFF){const f=faunaTalk;faunaTalk=function(F){if(F&&F.perm)return prrTalk(F);return f.apply(this,arguments);};}
function prrAdopt(F){const N=PRR[hjRO()?'R':'A'];hjBox('🐕 ¿Cómo lo llamas?','un nombre corto, que lo oiga bien',460);
  hjSet('<p>El perro te mira con la cabeza ladeada, como si supiera que va a pasar algo importante.</p>'+hjSrc(hjRO()?PRR.srcR:PRR.srcA),N.map(n=>[n,()=>{const z=prrZ();z.on=1;z.name=n;z.n++;
    try{z.coat=F.A.g.userData.coat||z.coat;}catch(e){}z.model=F.info==='moloso'?'moloss':'dog';try{dogEnd(F,9999);scene.remove(F.A.g);const i=FAUNA.indexOf(F);if(i>=0)FAUNA.splice(i,1);}catch(e){}hjQ('eu',1,'adoptar un perro');try{save();}catch(e){}
    PRRS.F=null;prrMake();hjSet('<p><b>'+n+'</b> ya es tu perro. Te seguirá a todas partes (menos cuando montes o navegues: entonces te espera y te alcanza después). Háblale para pedirle que se quede quieto o que busque.</p>',[['Cerrar',hjClose]]);}]));}
function prrTalk(F){const z=prrZ(),one=casaOpen('🐕',z.name||'Tu perro',hjRO()?'Tu perro':'Tu perro'),B=$('dBody');
  B.innerHTML='<p>'+z.name+' mueve la cola tan fuerte que se le mueve todo el cuerpo.</p>';
  one('Rascarle detrás de las orejas',()=>{try{sfxWhine();}catch(e){}B.innerHTML='<p>Cierra los ojos de gusto y se apoya en tu pierna.</p>';$('dOpts').innerHTML='';one('Seguir',closeDialog);});
  one(z.stay?'Vamos, ven conmigo':'Quédate aquí',()=>{z.stay=z.stay?0:1;closeDialog();toast(z.stay?'🐕 '+z.name+' se sienta y se queda esperando.':'🐕 '+z.name+' da un salto y te sigue.');if(!z.stay){F.cur='come';F.ct=1e9;}try{save();}catch(e){}},'quiz');
  one('¡Busca!',()=>{PRRS.warn={};PRRS.t=0;closeDialog();toast('🐕 '+z.name+' se pone a olfatear el suelo…');});
  one('¿Qué perro es?',()=>{const I=faunaInfo(F.info)||['Perro',''];B.innerHTML='<p>'+I[1]+'</p>'+(I[2]?'<p class="sub">Fuentes: '+I[2]+'.</p>':'');$('dOpts').innerHTML='';one('Volver',()=>prrTalk(F));});
  one('Seguir paseando',closeDialog);}

QJ_SETUP.push(['w12b',()=>{if(W12_OFF||HJ_OFF)return;for(const f of[stlSetup,casSetup,agrSetup])try{f();}catch(e){w12E(e);}PRRS.F=null;PRRS.warn={};}]);
function w12Report2(){if(W12_OFF||HJ_OFF)return 'Jugabilidad U (4-7): apagada';const s=stlZ(),c=casZ(),a=agrZ(),p=prrZ();
  return 'Jugabilidad U (4-7): puesto ventas '+s.sold+' ('+qjCur(s.earn)+') · plano mejor '+c.best+'/7 · mediciones '+a.n+' (recta '+a.best+' %)'+(AGRS.on?' [midiendo '+Math.round(AGRS.d)+' m]':'')+' · perro '+(p.on?p.name+(PRRS.F?' presente':' ausente')+(p.stay?', quieto':''):'sin adoptar');}
