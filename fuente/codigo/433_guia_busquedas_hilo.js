// ============================================================ JUGABILIDAD Q (17/12), 6-8: GUÍA DE VISITANTES · BÚSQUEDAS CON EL TEXTO · HILO ENTRE ÉPOCAS
//  (6) GUÍA DE VISITANTES. A la entrada de la ciudad espera un grupo de forasteros (de Rodas en Atenas; de Gades en Roma). Te siguen
//      por cuatro paradas (una luz marca la siguiente); en cada una te preguntan algo y tú explicas. Su contento depende de lo que
//      contestes; al final te pagan y ganas fama. Repasar sin examen.
//  (7) BÚSQUEDAS CON EL TEXTO ANTIGUO COMO PISTA. Un lector te da un fragmento (Pausanias, Ovidio, Marcial, Dion Casio, Estrabón,
//      Dionisio) que describe un lugar sin nombrarlo del todo. Lo encuentras y lo fotografías (P, luego Espacio) mirándolo: la foto
//      cuenta si el lugar está a menos de 170 m y en el centro de la imagen. En Atenas se avisa de que Pausanias escribe más de cinco
//      siglos después: describe lo que ya estaba en pie en el 386.
//  (8) UN HILO ENTRE LAS DOS ÉPOCAS. En Atenas, un pintor del Cerámico te pinta un vaso con la escena que elijas y tu nombre
//      (firmado por el pintor y con «soy de …» rayado en el pie). Se guarda aparte de la partida (localStorage 'nostos-hilo'), así que en Roma, 465 años después, un anticuario de
//      los Saepta te lo enseña como antigüedad griega de coleccionista, y te cuenta cómo pudo llegar (el saqueo de Sila en el 86 a.C.,
//      barcos como el que se hundió en Mahdia). Los romanos ricos coleccionaban vasos y bronces griegos (Marcial IX 59).
// Prefijos gvi, btx, hil.

// ---------------------------------------------------------------- (6) guía de visitantes
// paradas: [lugar, pregunta, [respuesta buena, mala, mala], explicación]
const GVI={atenas:{lead:['Cleóbulo de Rodas','viajeros de Rodas',{chiton:'#6a8aa8',hair:'#3a2a1a',beard:true},['dipilon','ceramico']],look:[{chiton:'#7a9ab8'},{chiton:'#a8a08a',female:true},{chiton:'#8a7a9a'}],
  stops:[['hefestion','¿A quién está dedicado este templo tan bien conservado?',['A Hefesto y a Atenea, patronos de los artesanos','A Teseo, el héroe','A Zeus Agoraios'],'Por eso alrededor están las fraguas y los talleres de bronce. Siglos después lo llamarán, por error, «Teseion».'],
   ['areopago','¿Qué se juzga en esta colina?',['Los homicidios y los daños a los olivos sagrados','Los robos del mercado','Las deudas de los comerciantes'],'El consejo del Areópago, de antiguos arcontes, juzga los homicidios voluntarios; el mito dice que aquí se juzgó a Orestes.'],
   ['propileos','¿Quién hizo esta entrada monumental?',['El arquitecto Mnesicles, entre el 437 y el 432 a.C.','Fidias, el escultor','Los reyes micénicos'],'Se dejó sin terminar al empezar la guerra del Peloponeso: todavía se ven bloques con las asas de transporte sin quitar.'],
   ['partenon','¿De qué está hecha la estatua de Atenea que hay dentro?',['De oro y marfil, sobre un armazón de madera','De bronce macizo','De mármol pintado'],'La Atenea Pártenos de Fidias mide unos doce metros; el oro se puede desmontar y pesar.']]},
 roma:{lead:['Quinto Fabio de Gades','comerciantes de Gades',{tunic:'#6a8aa8',hair:'#3a2a1a'},['ro_appia','ro_circo']],look:[{tunic:'#7a9ab8'},{tunic:'#a8a08a',female:true},{tunic:'#8a7a9a'}],
  stops:[['ro_circo','¿Cuánta gente cabe en el Circo Máximo?',['Unas 150.000 personas','Unas 10.000','Un millón'],'Dionisio de Halicarnaso calcula 150.000 asientos (III 68); Plinio dice más todavía.'],
   ['ro_vesta','¿Qué guardan las vestales en este templo redondo?',['El fuego sagrado de Roma, que no puede apagarse','El tesoro del Estado','Las armas de Rómulo'],'Seis vestales lo vigilan día y noche. El tesoro está en el templo de Saturno.'],
   ['ro_coliseo','¿Quién ha inaugurado este anfiteatro?',['Tito, este mismo año','Nerón','Augusto'],'Lo empezó su padre, Vespasiano, sobre el estanque de la casa de Nerón; Tito lo inauguró con cien días de juegos.'],
   ['ro_panteon','¿Quién construyó el Panteón?',['Agripa, el yerno de Augusto','Julio César','Rómulo'],'Lleva su nombre en la fachada. Este año lo ha dañado el incendio.']]}};
function gviD(){return GVI[qjRO()?'roma':'atenas'];}
function gviZ(){return qjz('gvi',{on:0,i:0,ok:0,runs:0,ask:0});}
const GV={lead:null,comp:[]};
function gviSetup(){const L=gviD().lead;GV.lead=qjPerson(qjAt(L[3],8,8),L[2],'qj:gvi:l',L[0],L[1]);if(gviZ().on)gviFollow(true);}
QJ.h.gvi=function(){const z=gviZ(),D=gviD(),L=D.lead,ro=qjRO();
  if(z.on){qjSay('🧭',L[0],L[1],'<p>«Seguimos contigo. Vamos por la parada '+(z.i+1)+' de '+D.stops.length+'».</p>',[['Dejar la visita para otro día',()=>{gviEnd(false);closeDialog();}],vmBye]);return;}
  qjSay('🧭',L[0],L[1],'<p>«Acabamos de llegar'+(ro?' de Gades, con un cargamento de garo':' de Rodas, en un barco de aceite')+', y no conocemos a nadie. ¿Nos enseñarías la ciudad? Pagamos bien a un buen guía».</p>'+(z.runs?'<p class="sub">Ya has guiado a '+z.runs+' grupo'+(z.runs>1?'s':'')+'.</p>':''),
    [['Enseñarles la ciudad (cuatro paradas)',()=>{z.on=1;z.i=0;z.ok=0;z.ask=0;save();gviFollow(true);gviNext();closeDialog();toast('<span class="label">Guía</span><br>Te siguen. Llévalos a la luz: es la primera parada.');},'quiz'],vmBye]);};
function gviFollow(on){for(const c of GV.comp)if(c.g.parent)c.g.parent.remove(c.g);GV.comp=[];if(!on||player.x>8000)return;const offs=[[-1.8,-2],[1.8,-2],[0,-3.6]];
  gviD().look.forEach((lk,i)=>{const g=jpPerson(player.x+offs[i][0],player.z+offs[i][1],lk,player.yaw);if(g){g.userData.noInst=1;GV.comp.push({g,o:offs[i],ph:i*2});}});}
function gviNext(){const z=gviZ(),S=gviD().stops[z.i];qjBeaconOff('gvi');if(!S)return;const p=qjPlace(S[0]);if(p)qjBeacon('gvi',p.x,p.z,'#a0e0b0');}
function gviEnd(done){const z=gviZ();qjBeaconOff('gvi');gviFollow(false);if(done){z.runs++;const pay=(qjRO()?3:2)+z.ok*(qjRO()?2:1);qjPay(pay);try{qAdd('kl',1+Math.floor(z.ok/2));qAdd('lo',1);}catch(e){}
    const L=gviD().lead;qjSay('🧭',L[0],L[1],'<p>«'+(z.ok>=4?'¡Ha sido el mejor día del viaje!':z.ok>=2?'Muy interesante, gracias.':'Bueno… algo hemos visto.')+'»</p><p class="sub">Respuestas acertadas: '+z.ok+' de 4. Te pagan '+qjCur(pay)+'.</p>',[vmBye]);}
  z.on=0;save();}
gfHook('433_guia',function(dt){if(!GV.comp.length)return;const away=player.x>8000||(typeof INT2!=='undefined'&&INT2.in);const s=Math.sin(player.yaw),c=Math.cos(player.yaw);
  for(const C of GV.comp){C.g.visible=!away;if(away)continue;const tx=player.x+C.o[0]*c+C.o[1]*s,tz=player.z-C.o[0]*s+C.o[1]*c,g=C.g.position;let dx=tx-g.x,dz=tz-g.z,d=Math.hypot(dx,dz);
    if(d>30){g.x=tx;g.z=tz;d=0;}if(d>0.3){const v=Math.min(d*2.2,9)*dt;g.x+=dx/d*v;g.z+=dz/d*v;C.g.rotation.y=Math.atan2(dx,dz);C.ph+=dt*Math.min(d*2.2,9)*1.8;try{personWalk(C.g,C.ph,Math.min(1,d/2));}catch(e){}}
    else{try{personWalk(C.g,C.ph,0);}catch(e){}}g.y=floorAt(g.x,g.z);}});
slowTick(()=>{if(!QJ.ready||!state||ui!=='play')return;const z=gviZ();if(!z.on)return;if(!GV.comp.length&&player.x<8000)gviFollow(true);const D=gviD(),S=D.stops[z.i];if(!S){gviEnd(true);return;}
  const p=qjPlace(S[0]);if(!p||!qjNear(p.x,p.z,24)||z.ask===z.i+1)return;z.ask=z.i+1;const L=D.lead,ord=[0,1,2].sort((a,b)=>((a*5+z.i*3+z.runs)%3)-((b*5+z.i*3+z.runs)%3));
  qjSay('🧭',L[0],L[1],'<p>Delante de <b>'+p.name+'</b>, una de las viajeras pregunta:</p><p>«'+S[1]+'»</p>',ord.map(k=>[S[2][k],()=>{if(k===0)z.ok++;z.i++;save();
    qjSay('🧭',L[0],L[1],'<p>'+(k===0?'Asienten, contentos.':'Se miran con cara de duda. La respuesta buena: <b>'+S[2][0]+'</b>.')+'</p><p class="sub">'+S[3]+'</p>',[[z.i<D.stops.length?'Seguir a la parada siguiente':'Terminar la visita',()=>{if(z.i<D.stops.length){gviNext();closeDialog();}else gviEnd(true);},'quiz']]);},'quiz']));},900,'433_guia');

// ---------------------------------------------------------------- (7) búsquedas con el texto antiguo como pista
const BTX={atenas:{who:['Aristocles el lector','lee en voz alta en el ágora',{chiton:'#c8b898',hair:'#7a6a5a',beard:true},['stoa','agora']],note:'Pausanias escribe hacia el 170 d.C., más de cinco siglos después del 386; pero lo que describe aquí ya estaba en pie.',
  hunts:[['hefestion','«Por encima del Cerámico y de la stoa llamada del Rey hay un templo de Hefesto. No me sorprendió que a su lado hubiera una estatua de Atenea, conociendo la historia de Erictonio».','Pausanias I 14.6'],
   ['propileos','«La Acrópolis tiene una sola entrada; no admite otra, porque toda ella es escarpada y tiene un muro fuerte. Esta entrada tiene un techo de mármol blanco, y aún hoy no hay nada igual por la belleza y el tamaño de las piedras».','Pausanias I 22.4'],
   ['erecteion','«Hay también un edificio que llaman Erecteion. Dentro hay agua de mar en un pozo, y en la roca la señal de un tridente: dicen que son las pruebas de Poseidón en su disputa por la tierra».','Pausanias I 26.5'],
   ['partenon','«En el templo que llaman Partenón, todo lo que hay en el frontón de la entrada se refiere al nacimiento de Atenea; en el de atrás, la disputa de Poseidón con Atenea por la tierra».','Pausanias I 24.5'],
   ['areopago','«Hay también un Areópago, llamado así porque Ares fue el primero en ser juzgado aquí».','Pausanias I 28.5'],
   ['teatro','«El santuario más antiguo de Dioniso está junto al teatro».','Pausanias I 20.3']]},
 roma:{who:['Tiberio Claudio Antíoco','gramático, lee a sus alumnos al aire libre',{tunic:'#c8b898',hair:'#8a7a6a'},['ro_basilica_emilia','ro_rostra']],note:'',
  hunts:[['ro_vesta','«Aquí está el templo de Vesta, que guarda el Paladio y el fuego; aquí estuvo el pequeño palacio del viejo Numa».','Ovidio, Tristes III 1.29-30'],
   ['ro_coliseo','«Donde se levanta la mole venerable del anfiteatro, a la vista de todos, estaba el estanque de Nerón».','Marcial, Libro de los espectáculos 2.5-6'],
   ['ro_panteon','«Terminó también el llamado Panteón. Quizá tiene este nombre por las muchas estatuas de dioses; yo creo que, por ser abovedado, se parece al cielo».','Dion Casio LIII 27.2'],
   ['ro_circo','«El Circo Máximo, una de las obras más bellas y admirables de Roma: tres estadios y medio de largo, cuatro pletros de ancho».','Dionisio de Halicarnaso III 68'],
   ['ro_mausoleo','«Lo más notable es el llamado Mausoleo: un gran túmulo junto al río, sobre una base alta de mármol blanco, cubierto de árboles siempre verdes hasta la cima. Arriba, una estatua de bronce de César Augusto».','Estrabón V 3.8'],
   ['ro_cesar','«“Este es el Foro de César”, me dijo; “esta es la que se llama Vía Sacra”».','Ovidio, Tristes III 1.27-28']]}};
function btxD(){return BTX[qjRO()?'roma':'atenas'];}
function btxZ(){return qjz('btx',{cur:null,done:{}});}
function btxSetup(){const W=btxD().who;qjPerson(qjAt(W[3],-8,10),W[2],'qj:btx:l',W[0],W[1]);}
QJ.h.btx=function(){const D=btxD(),z=btxZ(),W=D.who,cur=z.cur&&D.hunts.find(h=>h[0]===z.cur);
  if(cur){qjSay('📜',W[0],W[1],'<p>«¿Lo has encontrado? Recuerda el texto:»</p><p><i>'+cur[1]+'</i></p><p class="sub">'+cur[2]+'. Haz una foto mirándolo (P y luego Espacio) o, si aún no tienes el modo foto, ponte delante y pulsa «Estoy delante».</p>',[['Estoy delante: comprobarlo',()=>{closeDialog();setTimeout(btxCheck,300);},'quiz'],['Dame otro texto',()=>{z.cur=null;save();QJ.h.btx();},''],vmBye]);return;}
  const nx=D.hunts.filter(h=>!z.done[h[0]]);if(!nx.length){qjSay('📜',W[0],W[1],'<p>«Ya los has encontrado todos. Lees las piedras mejor que yo».</p>',[vmBye]);return;}
  const h=nx[(qjDay()+nx.length)%nx.length];
  qjSay('📜',W[0],W[1],'<p>«Te leo un pasaje. Busca el lugar que describe y tráeme una imagen suya».</p><p><i>'+h[1]+'</i></p><p class="sub">'+h[2]+'.'+(D.note?' '+D.note:'')+' Encontrados: '+Object.keys(z.done).length+' de '+D.hunts.length+'.</p>',
    [['Buscarlo',()=>{z.cur=h[0];save();closeDialog();toast('<span class="label">Búsqueda</span><br>Encuéntralo y hazle una foto (P, Espacio).');},'quiz'],vmBye]);};
function btxCheck(){const z=btxZ();if(!z.cur)return;const p=qjPlace(z.cur);if(!p)return;const D=btxD(),h=D.hunts.find(x=>x[0]===z.cur);
  const v=new THREE.Vector3();camera.getWorldDirection(v);const dx=p.x-camera.position.x,dz=p.z-camera.position.z,d=Math.hypot(dx,dz);
  const ang=Math.acos(Math.max(-1,Math.min(1,(v.x*dx+v.z*dz)/(Math.hypot(v.x,v.z)*d||1))));
  if(d<170&&(ang<0.6||d<25)){z.done[z.cur]=1;z.cur=null;save();qjPay(qjRO()?3:2);try{qAdd('so',1);}catch(e){}
    setTimeout(()=>toast('<span class="label">¡Encontrado!</span><br>'+p.name+' · '+h[2]+'. Ganas '+qjCur(qjRO()?3:2)+'.'),500);}
  else setTimeout(()=>toast('<span class="label">Búsqueda</span><br>'+(d>=170?'Ese lugar no está aquí: lee otra vez el texto.':'Está cerca, pero no en la foto: míralo de frente.')),500);}
{const f=phShot;phShot=function(){const r=f.apply(this,arguments);try{if(state&&state.qj)btxCheck();}catch(e){}return r;};}

// ---------------------------------------------------------------- (8) un hilo entre las dos épocas
const HIL_K='nostos-hilo';
function hilGet(){try{return JSON.parse(localStorage.getItem(HIL_K)||'{}')||{};}catch(e){return {};}}
function hilSet(o){try{localStorage.setItem(HIL_K,JSON.stringify(o));}catch(e){}}
const HIL_ESC=[['atenea','Atenea con casco y lanza','como la de los premios de las Panateneas'],['dioniso','Dioniso con sátiros y ménades','para beber en los banquetes'],['heracles','Heracles y el león de Nemea','el héroe favorito de los pintores'],['carro','Una carrera de carros','como en los juegos'],['tejedora','Una mujer tejiendo en su telar','una escena de casa']];
const HIL_FORM=[['crátera','para mezclar vino y agua'],['ánfora','para el aceite o el vino'],['cílix','una copa ancha para beber']];
function hilSetup(){const ro=qjRO();if(ro)qjPerson(qjAt(['ro_panteon','ro_pompeyo','ro_arapacis'],14,-12),{tunic:'#7a5a8a',hair:'#4a3a2a'},'qj:hil:a','Eros el anticuario','vende antigüedades en los Saepta');
  else qjPerson(qjAt(['ceramico','dipilon'],-12,6),{chiton:'#8a5a3a',hair:'#2a1a10',beard:true},'qj:hil:p','Teodoto el pintor','pinta vasos de figuras rojas');}
function hilName(){try{return ((state.pj&&state.pj.name)||'').trim()||'Nóstos';}catch(e){return 'Nóstos';}}
QJ.h.hil=function(a){const H=hilGet();if(a==='p')return hilPainter(H);if(a==='a')return hilDealer(H);};
function hilPainter(H){const c=qjRO()?0:8;
  if(H.vaso){qjSay('🏺','Teodoto el pintor','Cerámico','<p>«Tu '+H.vaso.f+' ya está cocida: '+H.vaso.e+'. Lleva mi firma, <b>ΘΕΟΔΟΤΟΣ ΕΓΡΑΦΣΕΝ</b> («Teodoto lo pintó»), y bajo el pie: <b>soy de '+H.vaso.n+'</b>».</p><p class="sub">Los vasos atenienses viajan por todo el Mediterráneo: a Etruria, al Ponto, a Sicilia. ¿Dónde estará dentro de cinco siglos?</p>',[vmBye]);return;}
  qjSay('🏺','Teodoto el pintor','Cerámico','<p>«Elige la forma y la escena, y te pinto un vaso de figuras rojas: el fondo en negro brillante y las figuras del color del barro. Lo firmo yo, y bajo el pie rayo tu nombre, para que se sepa de quién es». Cuesta '+qjCur(c)+'.</p>',
    HIL_FORM.map(F=>['Una '+F[0]+' ('+F[1]+')',()=>qjSay('🏺','Teodoto el pintor','Cerámico','<p>«¿Y qué pinto?»</p>',HIL_ESC.map(E=>[E[1]+' · '+E[2],()=>{if((state.obols||0)<c){qjSay('🏺','Teodoto el pintor','Cerámico','<p>«Vuelve cuando tengas '+qjCur(c)+'».</p>',[vmBye]);return;}
      qjPay(-c);const o=hilGet();o.vaso={f:F[0],e:E[1].toLowerCase(),id:E[0],n:hilName(),d:Date.now()};hilSet(o);try{qAdd('kl',1);}catch(e){}
      qjSay('🏺','Teodoto el pintor','Cerámico','<p>Dibuja primero con una punta, luego rellena el fondo con barniz negro y deja las figuras sin pintar. El horno hará el resto: primero con aire, luego sin aire, luego otra vez con aire.</p><p>«Lista para dentro de tres días. Llevará mi firma y, rayado bajo el pie, <b>soy de '+o.vaso.n+'</b>».</p><p class="sub">Tu vaso queda guardado fuera de esta partida. Si juegas la época de Roma, alguien te lo enseñará.</p>',[vmBye]);},'quiz']).concat([vmBye])),'quiz']).concat([vmBye]));}
function hilDealer(H){const v=H.vaso,ro=true,price=400;
  if(!v){qjSay('🏺','Eros el anticuario','los Saepta','<p>«Vasos griegos auténticos, bronces de Corinto, copas de plata: aquí los ricos pagan fortunas por lo antiguo. Marcial se burla de un tal Mamurra que lo revuelve todo y al final compra dos copas por un as».</p><p class="sub">Si juegas la época de Atenas y encargas un vaso al pintor del Cerámico, aparecerá aquí, 465 años después.</p>',[vmBye]);return;}
  const own=(H.compra===1);
  qjSay('🏺','Eros el anticuario','los Saepta','<p>«Mira esta pieza: una '+v.f+' ática de figuras rojas, de hace más de cuatro siglos y medio. '+v.e.charAt(0).toUpperCase()+v.e.slice(1)+'. Firma del pintor: <b>ΘΕΟΔΟΤΟΣ ΕΓΡΑΦΣΕΝ</b>, «Teodoto lo pintó». Y rayado bajo el pie, el primer dueño: <b>soy de '+v.n+'</b>».</p>'+
    '<p>«¿Cómo llegó? Quién sabe: quizá la sacaron de Atenas los soldados de Sila en el 86 a.C., o viajó en un barco de obras de arte como el que se hundió frente a Mahdia, en África. Ahora es de quien la pague».</p>'+(own?'<p class="sub">Ya es tuya: la tienes en casa.</p>':'<p class="sub">Precio: '+price+' sestercios. Una ganga, según él.</p>'),
    (own?[]:[[(state.obols||0)>=price?'Comprarla ('+price+' sestercios)':'No me llega (cuesta '+price+')',()=>{if((state.obols||0)<price){closeDialog();return;}qjPay(-price);const o=hilGet();o.compra=1;hilSet(o);try{qAdd('kl',2);}catch(e){}
      qjSay('🏺','Eros el anticuario','los Saepta','<p>«Buena compra. Pocos tienen una pieza que diga de quién fue hace cuatro siglos y medio… y ese nombre se parece mucho al tuyo.»</p><p class="sub">El hilo entre tus dos épocas se cierra.</p>',[vmBye]);},'quiz']]).concat([vmBye]));}
