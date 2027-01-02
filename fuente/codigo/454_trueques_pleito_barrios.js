// ============================================================ JUGABILIDAD U (19/12), 1-3: CADENA DE TRUEQUES · PLEITO CON OBJECIONES · FAMA POR BARRIO
//  (1) CADENA DE TRUEQUES (la «trading sequence» de Zelda). Ocho vecinos encadenados: cada uno necesita lo que te dio el anterior y te
//      da algo para el siguiente. Las personas y la cadena son inventadas; los objetos y sus usos, reales (las fuentes van en cada paso).
//  (2) PLEITO CON OBJECIONES (Ace Attorney). Hablas con tres testigos para reunir pruebas y luego, ante el tribunal, señalas la
//      declaración que contradice una prueba. Atenas: un vecino acusa a tu amigo de haber levantado un muro que le inunda la finca;
//      los argumentos son los del discurso Contra Calicles (Demóstenes LV), con nombres cambiados. Roma: una hija desheredada reclama
//      ante los centunviros de la basílica Julia por «testamento contra el deber» (querella inofficiosi testamenti); el caso imita al
//      que contará Plinio el Joven (Cartas VI 33), unos veinte años después.
//  (3) FAMA POR BARRIO. Lo que haces en cada barrio (todo lo que sube tus cualidades) te da fama allí. Con fama, te saludan al llegar,
//      te hacen descuento en las compras y, al final, los vecinos te hacen un regalo.
// Prefijos tq, plt, fam. ?w12=0 (o ?w10=0, ?nuevo=0, ?hj=0) lo apaga. Partida en state.qj.hj_*.
const W12_OFF=(typeof W11_OFF!=='undefined'&&W11_OFF)||/[?&]w12=0/.test(location.search);
const W12={err:'',n:{tq:0,plt:0,fam:0}};
function w12E(e){if(!W12.err)W12.err=String(e&&e.message||e).slice(0,140);try{console.warn('w12',e);}catch(_){}}
function w12Deco(id,coins){try{if(typeof dcfOwn==='function'&&dcfOwn()&&dcfDef(id)){const dz=dcfZ();dz.inv[id]=(dz.inv[id]||0)+1;return 'Va a tu inventario de decoración de la casa: <b>'+dcfDef(id)[1]+'</b>.';}}catch(e){}hjP(coins||4);return 'Como no tienes casa donde ponerlo, te dan '+qjCur(coins||4)+'.';}
function w12Place(id){const p=typeof PLACES!=='undefined'?PLACES.find(q=>q.id===id):null;if(p)return p;try{const f=qjAt([id],0,0);if(f)return {id,x:f[0],z:f[1],name:id};}catch(e){}return null;}

// ---------------------------------------------------------------- (1) cadena de trueques
try{Object.assign(W10_IT,{tq_higos:['cesta de higos secos','🟤'],tq_esponja:['esponja de mar','🧽'],tq_calamo:['cálamos de caña','🪶'],tq_cera:['tablillas enceradas nuevas','📋'],
  tq_lucerna:['lucerna de barro','🪔'],tq_mascara:['máscara de lino vieja','🎭'],tq_lecito:['lécito de fondo blanco','🏺'],tq_garum:['jarrita de garum','🫙'],tq_estilo:['estilo de bronce','🖊️'],tq_tessera:['téssera de teatro','🎟️']});}catch(e){}
const TQ={atenas:[
  {id:'mercado',dx:7,dz:4,n:'Filina',s:'vendedora de higos',f:1,give:'tq_higos',want:null,
   say:'«Me sobran higos secos del Ática, los mejores del mundo según los que vienen de fuera. Te regalo una cesta si me haces un favor: llévasela a quien la necesite, que se estropean».',
   src:'Los higos secos del Ática tenían fama: Ateneo dedica páginas a ellos (Banquete de los sabios III 74-80).'},
  {id:'pireo',dx:-8,dz:6,n:'Nausícrates',s:'piloto de un mercante',give:'tq_esponja',want:'tq_higos',
   say:'«¿Higos? ¡Justo lo que necesito para la travesía: no se estropean y quitan el hambre! Toma a cambio esta esponja que pesqué en Egina».',
   src:'Aristóteles describe cómo se pescan y crecen las esponjas (Historia de los animales V 16, 548a-549a).'},
  {id:'eponimos',dx:6,dz:-5,n:'Carisio',s:'escribiente del Consejo',give:'tq_calamo',want:'tq_esponja',
   say:'«Una esponja: con ella borro la tinta de los avisos viejos del tablón y no tengo que raspar. Te doy estos cálamos de caña bien cortados».',
   src:'La tinta de hollín y goma se quita con una esponja húmeda; los cálamos se cortan de caña (Plinio XVI 157 elogia las de Cnido).'},
  {id:'escuela',dx:6,dz:5,n:'Lisanias',s:'maestro de letras',give:'tq_cera',want:'tq_calamo',
   say:'«Mis alumnos escriben en tablillas, pero para copiar los poemas en papiro necesito cálamos. A cambio, unas tablillas enceradas nuevas».',
   src:'En la escuela se escribía con punzón en tablillas de cera y con cálamo en papiro, como en la copa de Duris (Berlín F 2285).'},
  {id:'hefesto',dx:-7,dz:6,n:'Mnesíloco',s:'fundidor de bronce',give:'tq_lucerna',want:'tq_cera',
   say:'«Tablillas: para apuntar el peso del metal de cada encargo. Toma esta lucerna; aquí trabajamos hasta que se va la luz».',
   src:'Los talleres de bronce rodeaban el templo de Hefesto, sobre el ágora: allí se han excavado fosas de fundición.'},
  {id:'odeion',dx:6,dz:6,n:'Polo',s:'actor trágico',give:'tq_mascara',want:'tq_lucerna',
   say:'«Ensayamos de noche y la lucerna es justo lo que me faltaba. Toma esta máscara vieja de lino: ya tengo otra nueva para las Dionisias».',
   src:'Las máscaras se hacían de lino endurecido y estuco; no se ha conservado ninguna, pero se ven en vasos y relieves.'},
  {id:'ceramico',dx:-6,dz:7,n:'Teodora',s:'pintora de vasos',give:'tq_lecito',want:'tq_mascara',
   say:'«¡Una máscara de verdad! Quiero pintar un coro y me hacía falta un modelo. Toma este lécito de fondo blanco que pinté ayer».',
   src:'Los lécitos de fondo blanco se ofrecían en las tumbas del Cerámico; los pintores usaban máscaras y actores como modelos (crátera de Prónomos, Nápoles 81673).'},
  {id:'academia',dx:6,dz:-6,n:'Erasto',s:'alumno de la Academia',want:'tq_lecito',end:'krater',
   say:'«Un lécito blanco… para la tumba de mi abuelo, que me enseñó a leer. No sabes lo que te agradezco. Mi familia tiene una crátera que nadie usa: es tuya».',
   src:'Un alumno de Platón llamado Erasto aparece en la Carta VI de Platón; aquí es solo un personaje.'}],
 roma:[
  {id:'ro_macellum',dx:7,dz:4,n:'Vibia',s:'frutera del mercado',f:1,give:'tq_higos',want:null,
   say:'«Me sobran higos secos de Caria. Te regalo una cesta si se la llevas a alguien que la aproveche: no me gusta tirar nada».',
   src:'Plinio cita los higos secos de Caria entre los más apreciados (Historia natural XV 68-83).'},
  {id:'ro_emporio',dx:-8,dz:6,n:'Eutiques',s:'barquero del Tíber',give:'tq_garum',want:'tq_higos',
   say:'«¡Higos para el viaje río arriba! Te doy esta jarrita de garum que me sobró de la carga de Hispania».',
   src:'El garum llegaba en ánforas de Hispania y de otras costas; Plinio dice que el de Cartago Nova era el más caro (XXXI 94).'},
  {id:'ro_tabularium',dx:6,dz:-5,n:'Hermes',s:'esclavo público del archivo',give:'tq_esponja',want:'tq_garum',
   say:'«Garum para mi comida, ¡qué lujo! Toma esta esponja: con ella borramos la tinta de los papiros que se pueden reaprovechar».',
   src:'Marcial regala una esponja para borrar sus versos malos (IV 10).'},
  {id:'ro_grammaticus',dx:6,dz:5,n:'Remio',s:'gramático',give:'tq_estilo',want:'tq_esponja',
   say:'«Una esponja para la pizarra de mis alumnos, perfecto. Te doy un estilo de bronce: con una punta se escribe en la cera y con la otra se borra».',
   src:'El estilo tenía una punta para escribir y otra plana para alisar la cera; «vertere stilum» es «corregir».'},
  {id:'ro_basilica_julia',dx:-7,dz:6,n:'Albucio',s:'abogado joven',give:'tq_lucerna',want:'tq_estilo',
   say:'«¡Un estilo! Siempre los pierdo cuando tomo notas en los juicios. Te doy esta lucerna: preparo los discursos de noche».',
   src:'En la basílica Julia se reunía el tribunal de los centunviros, que juzgaba herencias.'},
  {id:'ro_marcelo',dx:6,dz:6,n:'Glicón',s:'actor de pantomima',give:'tq_mascara',want:'tq_lucerna',
   say:'«Para ensayar de noche, ¡gracias! Toma esta máscara vieja: el pantomimo cambia de máscara para cada personaje y tengo muchas».',
   src:'El pantomimo bailaba todos los papeles con máscaras de boca cerrada, mientras un coro cantaba la historia.'},
  {id:'ro_portuno',dx:-6,dz:7,n:'Sexto',s:'vendedor de entradas del teatro',give:'tq_tessera',want:'tq_mascara',
   say:'«¡Una máscara de verdad! La colgaré en mi puesto para atraer clientes. Toma una téssera para el teatro: entra gratis».',
   src:'Se conservan fichas de hueso con números de asiento que podrían ser entradas de teatro.'},
  {id:'ro_panteon',dx:6,dz:-6,n:'Cecilia',s:'viuda que vive cerca del Panteón',f:1,want:'tq_tessera',end:'estatuilla',
   say:'«¡Una entrada para el teatro! Hace años que no voy. Mi marido coleccionaba bronces: llévate esta estatuilla, que conmigo solo coge polvo».',
   src:'El Panteón que ves es el de Agripa; Adriano lo reconstruirá con su gran cúpula.'}]};
function tqD(){return TQ[hjRO()?'roma':'atenas'];}
function tqZ(){return hjz('tq',{st:0,done:0});}
const TQP={made:{}};
function tqEnsure(){if(W12_OFF||HJ_OFF||!state||!QJ.ready||typeof PLACES==='undefined')return;const D=tqD(),k=mirKey();
  D.forEach((s,i)=>{const key=k+i;if(TQP.made[key])return;const p=w12Place(s.id);if(!p||Math.hypot(p.x-player.x,p.z-player.z)>260)return;
    if(hjPerson([s.id],s.dx,s.dz,w10Look(!!s.f,['#6a4a3a','#3a5a6a','#5a5a3a','#4a3a5a'][i%4]),'qj:tq:'+i,s.n,s.s))TQP.made[key]=1;});}
slowTick(()=>{try{tqEnsure();}catch(e){w12E(e);}},2100,'454-tq');
QJ.h.tq=function(a){const i=+a,D=tqD(),s=D[i];if(!s)return;const z=tqZ();
  if(z.st>i){hjSay('🤝',s.n,s.s,'<p>«¡Gracias otra vez por lo de antes!»</p>'+hjSrc(s.src),[vmBye]);return;}
  if(z.st<i){const prev=D[i-1];hjSay('🤝',s.n,s.s,'<p>«Ahora no necesito nada… aunque si algún día pasa por aquí '+(prev&&prev.give?w10Nm(prev.give):'algo útil')+', me vendría muy bien».</p>',[vmBye]);return;}
  if(s.want&&!w10Has(s.want)){hjSay('🤝',s.n,s.s,'<p>«Si me trajeras '+w10Nm(s.want)+', te lo cambiaría con gusto».</p>',[vmBye]);return;}
  hjSay('🤝',s.n,s.s,'<p>'+s.say+'</p>'+hjSrc(s.src),[[s.want?'Hacer el cambio':'Aceptar la cesta',()=>{closeDialog();tqDo(i);},'quiz'],vmBye]);};
function tqDo(i){const D=tqD(),s=D[i],z=tqZ();if(s.want)w10Add(s.want,-1);z.st=i+1;W12.n.tq++;
  if(s.give){w10Add(s.give,1);const nx=D[i+1];const np=nx?w12Place(nx.id):null;toast('Tienes '+w10Nm(s.give)+'. Quizá le sirva a '+(nx?nx.s+(np&&np.name&&np.name!==nx.id?' ('+np.name+')':''):'alguien')+'.');}
  else{z.done++;z.st=0;const msg=w12Deco(s.end,8);hjQ('eu',2,'una cadena de favores');hjQ('so',1,'saber qué necesita cada uno');
    hjBox('🤝 Cadena de trueques completa','de unos higos secos a un regalo',500);hjSet('<p>De una cesta de higos has llegado, cambio a cambio, a esto. '+msg+'</p><p class="sub">Puedes volver a empezar: los vecinos siempre necesitan algo.</p>',[['Cerrar',hjClose]]);}
  try{save();}catch(e){}}

// ---------------------------------------------------------------- (2) pleito con objeciones
const PLT={atenas:{who:['Arquipo','vecino del demo de Eleusis, amigo tuyo (personaje inventado)'],at:['eponimos','agora'],court:'el tribunal popular',judges:'los quinientos y un jueces',
  intro:'«Calias, el de la finca de al lado, me ha denunciado: dice que el muro que rodea mi campo le desvía el agua de la lluvia y le inunda la tierra, y me pide mil dracmas. ¡Mil! Aquí no hay abogados: cada uno habla por sí mismo, pero puedo dejar que hable un amigo. Habla tú por mí. Antes, pregunta a los testigos: están por el ágora».',
  W:[{id:'hefesto',dx:-5,dz:-6,n:'Esquines el Viejo',s:'vecino de los dos',ev:'muro',
      say:'«¿El muro? Lo levantó el padre de Arquipo hace más de quince años, cuando el chico era un crío. Y en todo ese tiempo nadie se quejó, tampoco el padre de Calias».'},
     {id:'poikile',dx:6,dz:5,n:'Mírtale',s:'jornalera que trabaja en las dos fincas',f:1,ev:'arboles',
      say:'«¿Un cauce, dice Calias? En esa franja de tierra hay vides e higueras viejas, y hasta tumbas de la familia de Arquipo. Nadie planta higueras ni entierra a sus muertos en un torrente».'},
     {id:'mercado',dx:-6,dz:5,n:'Sosias',s:'molinero',ev:'cebada',
      say:'«La madre de Calias me contó lo que pasó: se le mojó un poco de cebada que tenía en el patio y la tuvo que secar al sol. Eso fue todo el desastre».'}],
  E:{muro:['🧱','El muro es viejo','Lo levantó el padre de Arquipo hace más de quince años y nadie protestó.'],arboles:['🌳','Árboles y tumbas','En la supuesta franja del cauce hay vides, higueras viejas y tumbas.'],cebada:['🌾','El daño real','Solo se mojó un poco de cebada, que se secó al sol.']},
  S:[['Calias','«Arquipo levantó ese muro hace poco, para hacerme daño».','muro'],
     ['Calias','«Mi finca está más baja que la suya y que el camino».',null],
     ['Calias','«Por esa franja de tierra ha pasado siempre un torrente, y él lo tapó».','arboles'],
     ['Calias','«El agua me arrasó la finca: el daño vale mil dracmas».','cebada'],
     ['Calias','«El agua de lluvia baja por el camino cuando llueve fuerte».',null]],
  win:'Los jueces votan con sus fichas de bronce: Arquipo queda absuelto. Te da las gracias con un abrazo… y con un regalo.',deco:'klismos',
  src:'Demóstenes LV (Contra Calicles): el muro levantado por el padre del acusado, las vides, higueras y tumbas que prueban que allí no había torrente, y la cebada mojada. Los nombres del juego son otros. En Atenas cada uno hablaba por sí mismo, aunque podía ceder parte del tiempo a un amigo (synégoros).'},
 roma:{who:['Cornelia','hija desheredada (personaje inventado)'],at:['ro_basilica_julia','ro_castor'],court:'el tribunal de los centunviros',judges:'los ciento ochenta jueces, repartidos en cuatro salas',
  intro:'«Mi padre, a los ochenta años, se casó con una mujer joven y a los once días hizo testamento y me desheredó. ¡A mí, que le cuidé toda la vida! He reclamado ante los centunviros porque es un testamento «contra el deber». El abogado de mi madrastra es muy bueno. Ayúdame: habla con los testigos y, en el juicio, pilla sus mentiras».',
  W:[{id:'ro_curia',dx:6,dz:-6,n:'Tito Livio Prisco',s:'amigo del difunto',ev:'fecha',
      say:'«Yo fui testigo de la boda. Y once días después me llamaron para sellar el testamento. ¡Once días! El viejo no estaba para pensar mucho: la nueva esposa le llevaba de la mano».'},
     {id:'ro_basilica_emilia',dx:-6,dz:5,n:'Euno',s:'liberto, antiguo secretario del difunto',ev:'cartas',
      say:'«Cornelia escribía a su padre cada semana y venía a verle siempre que él estaba enfermo. Guardo las cartas: él me las hacía leer en voz alta».'},
     {id:'ro_tabularium',dx:5,dz:6,n:'Gayo Aufidio',s:'jurisconsulto',ev:'ley',
      say:'«La querella por testamento contra el deber existe justamente para eso: cuando un padre deja sin nada a un hijo sin motivo, se presume que no estaba en sus cabales al testar. Los centunviros pueden anularlo».'}],
  E:{fecha:['📅','Once días','El testamento se hizo once días después de la boda.'],cartas:['✉️','Las cartas','Cornelia escribía a su padre cada semana y le cuidaba cuando enfermaba.'],ley:['⚖️','La querella','Si se deshereda sin motivo a un hijo, el testamento puede anularse.']},
  S:[['El abogado','«El testador lo pensó con calma durante mucho tiempo».','fecha'],
     ['El abogado','«Las tablillas llevan los siete sellos de los testigos, como manda la costumbre».',null],
     ['El abogado','«La hija había abandonado a su padre: hacía años que no se veían».','cartas'],
     ['El abogado','«Un tribunal no puede corregir la última voluntad de un padre romano».','ley'],
     ['El abogado','«La viuda se casó con él según la ley».',null]],
  win:'Las cuatro salas votan. Ganas en tres de ellas: la parte de Cornelia queda a salvo. Ella te da las gracias… y un regalo de la casa de su padre.',deco:'busto',
  src:'Plinio el Joven, Cartas VI 33: Attia Viriola, desheredada por su padre de ochenta años once días después de casarse de nuevo; el caso se vio en la basílica Julia ante 180 jueces en cuatro salas (Plinio ganó en dos y perdió en dos). El testamento romano llevaba siete sellos. Aquí el caso es inventado y anterior.'}};
function pltD(){return PLT[hjRO()?'roma':'atenas'];}
function pltZ(){return hjz('plt',{ev:{},done:0,tries:0});}
function pltSetup(){const D=pltD();hjPerson(D.at,-6,6,w10Look(hjRO(),'#5a4a6a'),'qj:plt:x',D.who[0],D.who[1]);
  D.W.forEach((w,i)=>hjPerson([w.id],w.dx,w.dz,w10Look(!!w.f,'#6a5a3a'),'qj:pltw:'+i,w.n,w.s));}
QJ.h.plt=function(){const D=pltD(),z=pltZ(),n=Object.keys(z.ev).length;
  if(z.done){hjSay('⚖️',D.who[0],D.who[1],'<p>«Nunca olvidaré lo que hiciste por mí en el juicio».</p>'+hjSrc(D.src),[vmBye]);return;}
  const B=[];if(n>=3)B.push(['Ir al juicio',()=>{closeDialog();pltTrial();},'quiz']);else B.push(['¿A quién pregunto?',()=>toast('Testigos: '+D.W.map(w=>{const p=w12Place(w.id);return w.n+(p&&p.name&&p.name!==w.id?' ('+p.name+')':'');}).join(' · '))]);B.push(vmBye);
  hjSay('⚖️',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">Pruebas reunidas: '+n+' de 3.</p>',B);};
QJ.h.pltw=function(a){const D=pltD(),w=D.W[+a];if(!w)return;const z=pltZ(),E=D.E[w.ev];
  hjSay('🗣️',w.n,w.s,'<p>'+w.say+'</p>',[[z.ev[w.ev]?'Ya lo tienes apuntado':'Apuntarlo',()=>{z.ev[w.ev]=1;closeDialog();toast('Prueba nueva: '+E[0]+' '+E[1]+'.');try{save();}catch(e){}}],vmBye]);};
function pltTrial(){const D=pltD(),z=pltZ();z.tries++;const T={i:0,miss:0,hit:0};hjBox('⚖️ Juicio ante '+D.court,D.judges+' escuchan',580);
  const ev=Object.keys(D.E);
  const show=()=>{if(T.i>=D.S.length){return end();}
    const s=D.S[T.i];hjSet('<p class="sub">Declaración '+(T.i+1)+' de '+D.S.length+' · errores '+T.miss+'/3</p><p><b>'+s[0]+':</b> '+s[1]+'</p><p>Si contradice una prueba, elige cuál. Si no, déjale seguir.</p>',
      ev.map(k=>[D.E[k][0]+' '+D.E[k][1],()=>pick(k),'quiz']).concat([['Que siga',()=>pick(null)]]));};
  const pick=k=>{const s=D.S[T.i];if(k===s[2]){if(k){T.hit++;try{sfxCoin();}catch(e){}flash('<b>¡Objeción!</b> '+D.E[k][2]+' Los jueces murmuran.');}else{T.i++;show();}return;}
    T.miss++;if(T.miss>=3){hjSet('<p>Los jueces fruncen el ceño: has interrumpido sin motivo o has dejado pasar una mentira demasiadas veces. Habla con '+D.who[0]+' y prueba otra vez.</p>',[['Cerrar',hjClose]]);return;}
    flash(k?'Esa prueba no contradice lo que ha dicho. Los jueces se impacientan.':'Has dejado pasar una mentira. Piensa: ¿qué prueba la contradice?',true);};
  const flash=(t,stay)=>{hjSet('<p>'+t+'</p>',[['Seguir',()=>{if(!stay)T.i++;show();}]]);};
  const end=()=>{z.done=1;W12.n.plt++;const msg=w12Deco(D.deco,10);hjQ('lo',3,'un buen alegato');hjQ('eu',1,'defender a un amigo');
    hjSet('<p>'+D.win+' '+msg+'</p>'+hjSrc(D.src),[['Cerrar',hjClose]]);try{save();}catch(e){}};
  show();}

// ---------------------------------------------------------------- (3) fama por barrio
const FMB={atenas:[['Ágora',['agora','eponimos','mercado','hefesto','poikile']],['Cerámico',['ceramico','dipilon','pompeion','demo_kerameis']],['Pireo',['pireo','pir_agora','pir_zea','pir_cuadricula']],
   ['Melite y la Pnyx',['areopago','bema']],['Iliso y el Liceo',['iliso','liceo','puerta_diomea']],['Academia',['academia']]],
 roma:[['Foro',['ro_curia','ro_basilica_julia','ro_basilica_emilia','ro_castor','ro_tabularium']],['Subura',['ro_subura','ro_insulae','ro_macellum']],['Campo de Marte',['ro_panteon','ro_saepta','ro_argentina','ro_marcelo']],
   ['Foro Boario y el puerto',['ro_portuno','ro_hercules','ro_emporio','ro_horrea']],['Esquilino',['ro_mecenas','ro_acueducto']],['La isla',['ro_isla','pons_fabricio']]]};
const FMB_LV=[[0,'no te conocen',0],[3,'te saludan',0],[8,'te conocen',0.05],[15,'te aprecian',0.10],[25,'eres de los suyos',0.15]];
const FMBS={cur:null,last:null,pts:null,t:0};
function fmbZ(){return hjz('fam',{p:{},gift:{}});}
function fmbPts(){if(FMBS.pts)return FMBS.pts;const out=[];for(const[b,ids]of FMB[hjRO()?'roma':'atenas'])for(const id of ids){const p=w12Place(id);if(p)out.push([b,p.x,p.z]);}if(out.length)FMBS.pts=out;return out;}
function fmbWhere(){if(typeof player==='undefined')return null;let best=null,bd=230;for(const[b,x,z]of fmbPts()){const d=Math.hypot(x-player.x,z-player.z);if(d<bd){bd=d;best=b;}}return best;}
function fmbLv(v){let L=FMB_LV[0];for(const l of FMB_LV)if(v>=l[0])L=l;return L;}
function fmbKey(b){return mirKey()+':'+b;}
function fmbGet(b){return fmbZ().p[fmbKey(b)]||0;}
function fmbDisc(){const b=FMBS.cur;return b?fmbLv(fmbGet(b))[2]:0;}
function fmbAdd(n){const b=FMBS.cur;if(!b||!(n>0))return;const z=fmbZ(),k=fmbKey(b),o=z.p[k]||0,v=o+Math.min(n,3);z.p[k]=v;W12.n.fam++;const L0=fmbLv(o),L1=fmbLv(v);
  if(L1!==L0)setTimeout(()=>{toast('🏘️ '+b+': ahora '+L1[1]+(L1[2]?' (−'+Math.round(L1[2]*100)+' % en las compras)':'')+'.');},900);
  if(v>=25&&!z.gift[k]){z.gift[k]=1;setTimeout(()=>{hjP(10);toast('🎁 Los vecinos de '+b+' te hacen un regalo: dicen que ya eres uno de ellos.');},2400);}}
slowTick(()=>{try{if(W12_OFF||HJ_OFF||!state||ui!=='play')return;const b=fmbWhere();if(b===FMBS.cur)return;FMBS.cur=b;
  if(b&&b!==FMBS.last){FMBS.last=b;const v=fmbGet(b),L=fmbLv(v);if(v>=3)toast('🏘️ '+b+': '+L[1]+'.');}}catch(e){w12E(e);}},2000,'454-fmb');
if(!W12_OFF){const f=qAdd;qAdd=function(k,n,why){const r=f.apply(this,arguments);try{if(!HJ_OFF&&n>0)fmbAdd(n);}catch(e){}return r;};
  const g=w10Buy;w10Buy=function(k,p){const d=fmbDisc();if(d&&p>1){const q=Math.max(1,Math.round(p*(1-d)));if(q<p){toast('Descuento de vecino: '+qjCur(q)+' en vez de '+qjCur(p)+'.');p=q;}}return g.call(this,k,p);};}
function fmbBox(){hjBox('🏘️ Lo que dicen de ti en los barrios','sube haciendo cosas buenas en cada uno',480);const L=FMB[hjRO()?'roma':'atenas'].map(([b])=>{const v=fmbGet(b),l=fmbLv(v);
  return '<div style="display:flex;justify-content:space-between;gap:8px"><span>'+(b===FMBS.cur?'📍 ':'')+b+'</span><span>'+'★'.repeat(FMB_LV.indexOf(l))+'☆'.repeat(4-FMB_LV.indexOf(l))+' · '+l[1]+'</span></div>';}).join('');
  hjSet(L+'<p class="sub">Cada vez que subes una cualidad estando en un barrio, ganas fama allí. Con fama, descuentos en las compras y, al final, un regalo de los vecinos.</p>',[['Cerrar',hjClose]]);}

QJ_SETUP.push(['w12a',()=>{if(W12_OFF||HJ_OFF)return;TQP.made={};FMBS.pts=null;FMBS.cur=null;try{pltSetup();}catch(e){w12E(e);}}]);
function w12Report1(){if(W12_OFF||HJ_OFF)return 'Jugabilidad U (1-3): apagada';const t=tqZ(),p=pltZ(),f=fmbZ();
  return 'Jugabilidad U (1-3): trueques paso '+t.st+' (cadenas completas '+t.done+') · pleito '+(p.done?'ganado':'pruebas '+Object.keys(p.ev).length+'/3')+' · barrios con fama '+Object.keys(f.p).length+' (barrio actual '+(FMBS.cur||'—')+')'+(W12.err?' · error: '+W12.err:'');}
