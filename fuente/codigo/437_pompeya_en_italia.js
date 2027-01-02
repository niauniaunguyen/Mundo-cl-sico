// ============================================================ POMPEYA EN TODA ITALIA (17/12, modo Roma)
// En el 80 d.C. la erupción del Vesubio (79) es la noticia que todo el mundo comenta. Ya había un destino en Campania (Neápolis,
// Pompeya sepultada, Numerio el superviviente, 028/022) y otro con Plinio y Tito (109). Aquí, el eco por toda Italia:
//  1 VOCES. Cada personaje inventado del modo Roma que esté en la ciudad o en un destino de Italia (o de Sicilia) responde a «¿Qué
//    sabes de lo de Pompeya?» según dónde vive: en Roma, la ceniza y las medidas de Tito; en Miseno, los remeros de Plinio; en
//    Saepinum, que Pompeya era osca; en Comum, que Plinio era de allí; en Rávena, la flota hermana; en Sicilia, el Etna…
//    A los personajes históricos no se les ponen palabras que no dijeron.
//  2 LA GENTE. A los paseantes de los destinos de Italia se les añade una frase sobre la erupción, propia de su región.
//  3 CONVERSACIONES en Roma (051): en el Emporio, en la Subura y en las termas.
//  4 NOTICIAS al llegar por primera vez a cada región de Italia, y en Roma cada pocos días (el pregón de las medidas de Tito,
//    la epidemia, la colecta…). A veces, una familia de refugiados pide ayuda.
//  5 TEMBLORES en Campania de vez en cuando (la cámara tiembla un instante).
//  6 MISIÓN «La hermana de Pompeya»: Cornelia, refugiada en la Subura, busca a su hermano Aulo, salsero del taller de Umbricio
//    Escauro. Se le sigue el rastro por Cumas (los remeros de Miseno), Neápolis (el registro de los curadores de Campania) y Ostia.
//    Que los pompeyanos se repartieron por Neápolis, Puteoli, Cumas, Nuceria y Ostia lo sugieren los nombres de familias de Pompeya
//    que aparecen allí después del 79 (S. L. Tuck, 2019). Cornelia, Aulo, el remero y el escribano son inventados.
// Fuentes: Plinio el Joven, Cartas VI 16 y VI 20; Suetonio, Tito 8.3-4; Dion Casio LXVI 21-24; Séneca, Cuestiones naturales VI 1
// y 27; Tácito, Anales XV 22; Estrabón V 4.8; Plinio el Viejo XIV 70 y XXXI 94; CIL IV (las ánforas de Umbricio Escauro).
// Prefijo vsb, objeto VSB; partida en state.qj.vsb (431). ?vsb=0 lo apaga.
const VSB={off:/[?&]vsb=0/.test(location.search),cur:null,shake:0,P:{},err:''};
function vsbOn(){return !VSB.off&&MODE==='roma'&&typeof state!=='undefined'&&state;}
function vsbZ(){return qjz('vsb',{seen:{},rn:0,last:0,help:0,q:0,heard:{}});}
// región del juego → clave de voz
const VSB_REG={campania:'campania',pompeii:'pompeya',cumae:'cumas',capua:'capua',caudium:'samnio',samnium:'samnio',nemi:'lacio',tibur:'lacio',praeneste:'lacio',ostia:'ostia',
  lucania:'lucania',sila:'sur',regium:'sur',apulia:'apulia',tarentum:'apulia',picenum:'centro',umbria:'centro',clitumno:'centro',rubico:'centro',soracte:'centro',ciminia:'etruria',etruria:'etruria',
  aemilia:'norte',liguria:'norte',lunae:'norte',padus:'norte',transpadana:'comum',venetia:'adriatico',aquileia:'adriatico',ravenna:'adriatico',mediolanum:'alpes',alpes:'alpes',emona:'alpes',
  siracusa:'sicilia',aetna:'sicilia',henna:'sicilia',agrigentum:'sicilia',segesta:'sicilia',selinus:'sicilia'};
function vsbRegAt(x){if(x<8000)return 'roma';const I=islandOf(x);return I?VSB_REG[I.id]||null:null;}
// [lo que dice, fuente]
const VSB_VOZ={
 roma:[['«La ceniza llegó hasta aquí. Durante días el aire estuvo turbio y el sol apagado, y nadie sabía qué pasaba: unos decían que el mundo se acababa, otros que el fuego subía de la tierra».','Dion Casio LXVI 23.4'],
  ['«El emperador ha sorteado entre los antiguos cónsules a los encargados de restaurar Campania, y los bienes de los que murieron sin herederos van a las ciudades dañadas. Eso es gobernar como un padre».','Suetonio, Tito 8.3-4'],
  ['«La montaña, luego el incendio de este año, y ahora la epidemia. Hay quien dice que los dioses están enfadados. Tito hace sacrificios a todos y paga de su bolsa».','Suetonio, Tito 8.3-4; Dion Casio LXVI 24'],
  ['«Estrabón ya lo había escrito: la cumbre del Vesubio era llana, de piedra como quemada, como si hubiera ardido hace mucho y se hubiera apagado. Lo leímos todos y nadie le hizo caso».','Estrabón V 4.8']],
 campania:[['«Este año vino el propio Tito a ver los daños. Estaba aquí, en Campania, cuando le llegó la noticia del incendio de Roma».','Dion Casio LXVI 24.1'],
  ['«Hace diecisiete años ya hubo un terremoto que tiró media Pompeya. Murió un rebaño de seiscientas ovejas, dicen que por un aire venenoso. Muchos seguían reconstruyendo cuando llegó lo peor».','Séneca, Cuestiones naturales VI 1 y 27; Tácito, Anales XV 22']],
 pompeya:[['«Algunos cavan túneles en la pómez para sacar lo suyo: estatuas, mármol, el dinero escondido. Otros cavan para llevarse lo ajeno. La llanura es demasiado grande para vigilarla».','Huellas de excavaciones después del 79 en Pompeya (arqueología)']],
 cumas:[['«Yo remaba en una cuadrirreme de Miseno. El almirante Plinio nos mandó cruzar la bahía. Caía ceniza caliente y piedras negras sobre la cubierta; el piloto quería volver y él dijo: “La fortuna ayuda a los valientes: ve a casa de Pomponiano”».','Plinio el Joven, Cartas VI 16.11'],
  ['«En Miseno se hizo de noche en pleno día: no una noche sin luna, sino como un cuarto cerrado con la lámpara apagada. Se oían gritos de mujeres, llantos de niños; muchos decían que ya no quedaban dioses».','Plinio el Joven, Cartas VI 20.14-15']],
 capua:[['«Desde aquí vimos la nube: subía como el tronco de un pino y luego se abría en ramas, blanca a ratos y a ratos sucia de tierra y ceniza».','Plinio el Joven, Cartas VI 16.5-6'],
  ['«Han llegado familias con lo puesto. Los decuriones les buscan sitio, pero no hay casas para tanta gente».','']],
 samnio:[['«Pompeya era osca, como nosotros: allí se habló nuestra lengua hasta que Sila puso una colonia de veteranos, hace casi ciento sesenta años. Aún se veían letreros viejos en osco en sus paredes».','Inscripciones oscas de Pompeya; colonia de Sila, 80 a.C.'],
  ['«Por la Vía Apia pasan cada día carros de gente de Campania hacia Benevento y hacia Roma».','']],
 lacio:[['«Mi patrón tenía una villa en la costa, al pie del monte, como tantos romanos ricos. Ya no hay ni costa: el mar está más lejos que antes».','Villas de Oplontis y Estabias; cambio de la línea de costa']],
 ostia:[['«Las ánforas de salsa de pescado de Umbricio Escauro, el de Pompeya, ya no llegarán más. Quien guarde alguna en el almacén puede pedir lo que quiera».','Plinio el Viejo XXXI 94; ánforas de Escauro (CIL IV)'],
  ['«Aquí han llegado familias enteras de Pompeya y de Herculano. Se apuntan a lo que sea: a cargar sacos, a los almacenes, a los molinos».','S. L. Tuck (2019): los refugiados de Pompeya y Herculano']],
 lucania:[['«Al norte se vio la columna de humo durante dos días. Aquí cayó poca ceniza, pero los pescadores sacaron piedra pómez flotando en el mar».','']],
 sur:[['«En Regio estamos acostumbrados a que tiemble la tierra: dicen que el nombre viene de cuando el mar “rompió” Sicilia de Italia. Pero lo de Pompeya no lo había visto nadie».','Estrabón VI 1.6']],
 apulia:[['«Las noticias llegan por la Vía Apia. Los comerciantes de vino dicen que los viñedos del Vesubio, de los mejores de Campania, han quedado bajo la ceniza».','Plinio el Viejo XIV 70 (el vino de Pompeya)']],
 centro:[['«Aquí la noticia llegó tarde y cada mensajero la contaba distinta: que se había hundido toda Campania, que en el humo se veían gigantes… Hasta que llegaron cartas de verdad».','Dion Casio LXVI 22-23 (los rumores de gigantes)']],
 etruria:[['«Nosotros, los harúspices, leemos los rayos y las entrañas. De una montaña que revienta no dicen nada nuestros libros, y nadie ha venido a preguntarnos».','']],
 norte:[['«Aquí arriba no cayó ceniza, pero un mercader de Mutina perdió dos barcos y toda su mercancía en el puerto de Pompeya».','']],
 comum:[['«Plinio el Viejo era de aquí, de Novum Comum, como su sobrino. Toda la ciudad lo lloró. El hombre que lo había leído todo murió por querer verlo todo de cerca… y por ir a socorrer a los de la costa».','Plinio el Joven, Cartas VI 16; Suetonio, Vida de Plinio']],
 adriatico:[['«La flota de Rávena es hermana de la de Miseno. Su almirante, Plinio, murió en la playa de Estabias; aquí lo sentimos como si fuera nuestro».','Plinio el Joven, Cartas VI 16']],
 alpes:[['«La noticia tardó días en llegar hasta aquí, y todavía hay quien no se la cree: ¿una ciudad entera, tapada en una tarde?».','']],
 sicilia:[['«Los sicilianos conocemos el fuego de la tierra: el Etna humea y echa lava a menudo. Pero el Etna avisa. El Vesubio era una montaña de viñas; nadie sabía que era como el nuestro».','Estrabón VI 2.8 (el Etna); Estrabón V 4.8']]};
// frases cortas para los paseantes de cada región
const VSB_BARK={campania:['Todavía barro ceniza del patio cada mañana.','Dicen que Tito ha vuelto a pasar por Neápolis.'],pompeya:['Ahí debajo estaba mi casa.','No cavéis aquí: se hunde.'],
 cumas:['Mi hijo remaba con Plinio. Volvió; otros no.','En Miseno todavía hablan de aquella noche.'],capua:['El vino de este año sabe a ceniza.','Han llegado más carros de la costa.'],
 samnio:['¿Te has enterado de lo de Pompeya?','Mi cuñado vendía lana en Pompeya.'],lacio:['Se acabaron los veranos en la bahía.','Dicen que el mar se retiró.'],
 ostia:['Otro barco de Puteoli con gente de Pompeya.','¿Garo de Pompeya? Eso ya no se encuentra.'],lucania:['Los pescadores sacan piedra pómez del mar.'],sur:['Aquí la tierra también tiembla.'],
 apulia:['El vino de Campania está por las nubes.'],centro:['¿Es verdad que salieron gigantes del humo?'],etruria:['Mal agüero, mal año.'],norte:['Mi primo perdió un barco en Pompeya.'],
 comum:['Plinio era de aquí, ¿sabes?'],adriatico:['La flota guarda luto por Plinio.'],alpes:['¿Una ciudad tapada en una tarde? No me lo creo.'],sicilia:['Lo del Vesubio no le pasaría al Etna.']};
// noticias al llegar por primera vez a cada región
const VSB_NEWS={campania:'En el puerto se reparte pan a los refugiados de Pompeya y Herculano. La ceniza todavía tiñe de gris los tejados.',pompeya:'Desde la llanura gris asoman tejados y columnas. Unos hombres salen de un túnel con una estatua de bronce a cuestas.',
 cumas:'En Miseno, las naves de la flota están amarradas con las velas negras de ceniza. Los marineros hablan del almirante Plinio.',capua:'En la plaza, los decuriones apuntan nombres de familias llegadas de la costa.',
 ostia:'Un barco de Puteoli desembarca familias de Campania con hatillos y ánforas vacías.',samnio:'Por la Vía Apia baja una fila de carros cargados de enseres: gente de Campania que se va a vivir con parientes.',
 comum:'En el foro de Comum hay una lápida nueva en honor de Plinio el Viejo, hijo de la ciudad. (Lápida imaginada para el juego).',adriatico:'En Rávena, los marineros de la flota llevan luto por el almirante de Miseno.',
 sicilia:'Unos mercaderes comparan el humo del Etna con el del Vesubio: «el nuestro avisa», dicen.',lucania:'En la playa de Paestum, los niños juegan con piedras pómez que trae el mar.'};
// noticias de Roma, una cada pocos días
const VSB_ROMA=[['El pregón','En los Rostra se lee un edicto: dos antiguos cónsules, elegidos a suerte, serán los «encargados de restaurar Campania». Los bienes de los muertos sin herederos irán a las ciudades afectadas.','Suetonio, Tito 8.4'],
 ['La epidemia','Una epidemia se extiende por la ciudad. Tito no regatea remedios: manda hacer sacrificios a todos los dioses y pagar médicos y medicinas.','Suetonio, Tito 8.3'],
 ['El sobrino del almirante','En el foro se ve a Plinio el Joven, el sobrino de Plinio el Viejo, que estudia retórica con Quintiliano. Hacia el 106 contará aquellos días en dos cartas al historiador Tácito.','Plinio el Joven, Cartas VI 16 y 20'],
 ['La colecta','En el templo de Saturno, unos libertos ricos de origen campano recogen dinero para los refugiados.',''],
 ['El vino','En las tabernas suben los precios del vino de Campania. «Ahora beberemos más vino de Hispania», dice un tabernero.','Plinio el Viejo XIV 70']];
// conversaciones que se oyen en Roma (051)
try{if(typeof CONVS_ROMA!=='undefined'&&!VSB.off){CONVS_ROMA.push(
 {tema:'Actualidad',at:'place:ro_emporio',cast:[['Gneo',CV.rp],['Feliciano',CV.rp2]],lines:[[0,'¿Cuánto pides por esas ánforas de garo?'],[1,'Son de Umbricio Escauro, de Pompeya. Las últimas que quedan en Roma.'],[0,'¿Y por eso valen el doble?'],[1,'Valen lo que alguien quiera pagar por algo que ya no se fabricará nunca.'],[0,'Pobre gente. Y pobre de quien quiera una buena salsa.']]},
 {tema:'Refugiados',at:'place:ro_subura',cast:[['Vibia',CV.rf2],['Petronia',CV.rf]],lines:[[0,'La familia del segundo piso viene de Herculano. No traían nada: ni ropa ni nada.'],[1,'Dicen que allí no cayó piedra, sino una nube ardiendo que bajó del monte.'],[0,'El niño no habla. Se pasa el día mirando hacia el sur.'],[1,'Les subiré algo de puls esta noche.']]},
 {tema:'Ciencia',at:'place:ro_termas',cast:[['Marco',CV.rt],['Ticio',CV.rv]],lines:[[0,'Plinio el Viejo escribió que la tierra respira por sus cavernas, y que el viento encerrado dentro la hace temblar.'],[1,'Pues bien caro lo pagó por ir a mirarla de cerca.'],[0,'Fue a rescatar a la gente de la costa. Y a ver. Las dos cosas.'],[1,'Su sobrino dice que lo encontraron como dormido, entero, en la playa.']]});}}catch(e){VSB.err='convs: '+(e&&e.message);}

// ---------------------------------------------------------------- 1 voces: «¿Qué sabes de lo de Pompeya?»
function vsbVoice(n){if(!n||!n.id)return null;if(typeof HIST!=='undefined'&&HIST.has(n.id))return null;if(/^(numerio|plinio|plinio_joven)$/.test(n.id))return null;
  const o=(typeof npcObjs!=='undefined'?npcObjs:[]).find(q=>q.data===n);const x=o?o.x:player.x,reg=vsbRegAt(x);if(!reg||!VSB_VOZ[reg])return null;
  const L=VSB_VOZ[reg];let h=0;for(const c of n.id)h=(h*31+c.charCodeAt(0))>>>0;return L[h%L.length];}
{const f=renderOpts;renderOpts=function(){const r=f.apply(this,arguments);try{if(vsbOn()&&typeof dlg!=='undefined'&&dlg&&dlg.n){const v=vsbVoice(dlg.n);if(v){const o=$('dOpts'),z=vsbZ(),k=o.children.length+1,b=document.createElement('button');
    b.className=z.heard[dlg.n.id]?'seen':'';b.innerHTML='<span class="n">'+k+'</span><span>¿Qué sabes de lo de Pompeya?</span>';
    b.onclick=()=>{const first=!z.heard[dlg.n.id];z.heard[dlg.n.id]=1;if(first){try{qAdd('so',1);}catch(e){}}save();$('dBody').innerHTML='<p>'+v[0]+'</p>'+(v[1]?'<p class="sub">Fuente: '+v[1]+'</p>':'')+(first?'<p class="sub">Voces sobre el Vesubio escuchadas: '+Object.keys(z.heard).length+'.</p>':'');renderOpts();};
    const last=o.lastElementChild;if(last&&/Despedirse|Adiós|Salir/i.test(last.textContent))o.insertBefore(b,last);else o.appendChild(b);}}}catch(e){VSB.err='voz: '+(e&&e.message);}return r;};}

// ---------------------------------------------------------------- 2 la gente de cada región
function vsbBarks(){let n=0;for(const w of walkers){if(!w.barks||!Array.isArray(w.barks)||w.x===undefined||w.x<8000)continue;const reg=vsbRegAt(w.x),B=reg&&VSB_BARK[reg];if(!B)continue;
  for(const s of B)if(!w.barks.includes(s)){w.barks.push(s);n++;}}return n;}

// ---------------------------------------------------------------- 4 noticias, ayuda a los refugiados · 5 temblores
function vsbNews(){const z=vsbZ(),reg=vsbRegAt(player.x);if(reg===VSB.cur)return;VSB.cur=reg;if(!reg)return;
  if(reg!=='roma'&&VSB_NEWS[reg]&&!z.seen[reg]){z.seen[reg]=1;save();setTimeout(()=>toast('<span class="label">Noticias del Vesubio</span><br>'+VSB_NEWS[reg]),2500);}}
function vsbRomaNews(){const z=vsbZ();if(player.x>8000||qjDay()-(z.last||0)<3||ui!=='play')return;z.last=qjDay();
  if(z.rn<VSB_ROMA.length){const N=VSB_ROMA[z.rn++];save();toast('<span class="label">Roma · '+N[0]+'</span><br>'+N[1]+(N[2]?'<br><span class="sub">'+N[2]+'</span>':''));return;}
  if(z.help<4)vsbAsk();}
function vsbAsk(){const z=vsbZ(),c=5;qjSay('🕯','Una familia de Campania','refugiados del Vesubio','<p>Una mujer con dos niños te para: «Venimos de Estabias. Lo perdimos todo, y la ayuda del emperador todavía no ha llegado. ¿Nos puedes dar algo para pan?»</p>',
  [['Darles '+qjCur(c),()=>{if((state.obols||0)<c){qjSay('🕯','Una familia de Campania','','<p>No llevas bastante. Les indicas dónde reparten pan.</p>',[vmBye]);return;}qjPay(-c);z.help++;save();try{qAdd('eu',1);qAdd('kl',1);}catch(e){}
    qjSay('🕯','Una familia de Campania','','<p>«Que los dioses te lo paguen». El niño mayor te mira y dice: «Mi padre se quedó para buscar al perro».</p>',[vmBye]);},'quiz'],['Ahora no puedo',()=>closeDialog()]]);}
function vsbQuake(){if(vsbRegAt(player.x)!=='campania'&&vsbRegAt(player.x)!=='pompeya')return;if(Math.random()>0.06||ui!=='play')return;VSB.shake=1.6;toast('<span class="label">Temblor</span><br>La tierra se mueve un momento. Los vecinos ni levantan la vista: desde la erupción tiembla a menudo.');}
gfHook('437_temblor',function(dt){if(VSB.shake<=0)return;VSB.shake-=dt;const k=Math.min(1,VSB.shake)*0.06;camera.position.x+=(Math.random()-0.5)*k;camera.position.y+=(Math.random()-0.5)*k;camera.position.z+=(Math.random()-0.5)*k;});

// ---------------------------------------------------------------- 6 misión «La hermana de Pompeya»
// pasos: 0 sin empezar · 1 buscar en Cumas · 2 buscar en Neápolis · 3 buscar en Ostia · 4 volver a Cornelia · 5 terminada
const VSBQ=[null,['bayas','sibila_cumas'],['neapolis','pompeya'],['ostia_horrea','ostia_puerto'],['ro_subura','ro_termas']];
function vsbqBeacon(){const z=vsbZ(),L=VSBQ[z.q];qjBeaconOff('vsb');if(!L)return;for(const id of L){const p=qjPlace(id);if(p){qjBeacon('vsb',p.x,p.z,'#e8b070');return;}}}
function vsbSetup(){if(!vsbOn())return;const lk={female:true,chiton:'#cfc2a6',himation:'#6a5a4a',veil:true,hair:'#3b2a1e'};
  VSB.P.c=qjPerson(qjAt(['ro_subura','ro_termas'],6,-5),lk,'qj:vsb:c','Cornelia','refugiada de Pompeya');
  VSB.P.r=qjPerson(qjAt(['bayas','sibila_cumas'],7,5),{short:true,noHimation:true,chiton:'#7a6a50',hair:'#2a1a12',beard:true},'qj:vsb:r','Marco el remero','de la flota de Miseno');
  VSB.P.e=qjPerson(qjAt(['neapolis','pompeya'],-6,8),{chiton:'#e6dcc6',himation:'#7a6a5a',hair:'#5b4532'},'qj:vsb:e','Sexto el escribano','registro de los curadores de Campania');
  VSB.P.a=qjPerson(qjAt(['ostia_horrea','ostia_puerto'],5,6),{short:true,noHimation:true,chiton:'#a08a62',hair:'#3b2a1e'},'qj:vsb:a','Aulo Cornelio','salsero de Pompeya');
  try{VSB.nb=vsbBarks();}catch(e){VSB.err='barks: '+(e&&e.message);}vsbqBeacon();}
QJ_SETUP.push(['pompeya',()=>vsbSetup()]);
const VSB_C='🏺';
QJ.h.vsb=function(w){if(!vsbOn())return;const z=vsbZ();
  if(w==='c'){if(z.q===0)return qjSay(VSB_C,'Cornelia','refugiada de Pompeya','<p>«Vivíamos junto a la puerta del Mar, en Pompeya. Mi hermano Aulo trabajaba en el taller de salsas de Umbricio Escauro. Cuando empezó a caer piedra, yo huí hacia Nuceria con los niños; él se quedó para cerrar el taller. Desde entonces no sé nada».</p><p>«Dicen que las naves de Miseno sacaron gente de la playa. ¿Me ayudarías a buscarlo? Yo no puedo dejar a los niños».</p>',
      [['Buscar a Aulo (empezando por Cumas y Miseno)',()=>{z.q=1;save();vsbqBeacon();closeDialog();toast('<span class="label">La hermana de Pompeya</span><br>Viaja a Cumas y Bayas y pregunta a los marineros de la flota de Miseno.');},'quiz'],vmBye]);
    if(z.q===4){z.q=5;save();qjBeaconOff('vsb');qjPay(40);try{qAdd('eu',2);qAdd('kl',2);}catch(e){}
      return qjSay(VSB_C,'Cornelia','refugiada de Pompeya','<p>Le das la tablilla de Aulo. Cornelia la lee dos veces, en voz baja, y se echa a reír y a llorar a la vez.</p><p>«Está vivo. Está en Ostia. ¡Está a medio día de aquí!» Te pone en la mano una bolsita: «No es mucho. Era lo que guardaba para pagar a quien me trajera noticias, buenas o malas».</p><p class="sub">Muchos refugiados de Pompeya y Herculano rehicieron su vida en Neápolis, Puteoli, Cumas, Nuceria u Ostia. Te pagan '+qjCur(40)+'.</p>',[vmBye]);}
    return qjSay(VSB_C,'Cornelia','refugiada de Pompeya',z.q===5?'<p>«Aulo vendrá en las fiestas. Los niños no paran de preguntar por él».</p>':'<p>«¿Sabes algo? Cada barco que llega de Campania lo miro entero, por si acaso».</p>',[vmBye]);}
  if(w==='r'){if(z.q===1){z.q=2;save();vsbqBeacon();return qjSay('⚓','Marco el remero','flota de Miseno','<p>«¿Un salsero de Pompeya? Al día siguiente, cuando por fin aclaró, sacamos gente de la playa de Estabias: iban con almohadas atadas a la cabeza, para que no les rompieran el cráneo las piedras. Uno decía que era del taller de Escauro y que su hermana había ido hacia Nuceria. Lo dejamos en Neápolis con los demás».</p><p class="sub">Las almohadas atadas con trapos: Plinio el Joven, Cartas VI 16.16. Ahora, a Neápolis.</p>',[vmBye]);}
    return qjSay('⚓','Marco el remero','flota de Miseno','<p>«'+(z.q>1?'¿Lo encontraste? Ojalá.':'Remé con el almirante Plinio aquella tarde. No le gusta a nadie volver a hablar de eso.')+'»</p>',[vmBye]);}
  if(w==='e'){if(z.q===2){z.q=3;save();vsbqBeacon();return qjSay('📜','Sexto el escribano','curadores de Campania','<p>Sexto desenrolla una lista larguísima. «Los curadores quieren saber quién vive y quién no, para repartir los bienes de los que murieron sin herederos. A ver… <b>Aulo Cornelio, de Pompeya, salsero</b>. Contratado hace tres meses por un mercader de Ostia, para sus almacenes».</p><p class="sub">Los «curadores para restaurar Campania»: Suetonio, Tito 8.4. Ahora, a Ostia.</p>',[vmBye]);}
    return qjSay('📜','Sexto el escribano','curadores de Campania','<p>«Cada día llegan más nombres. Los vivos, a una lista; los muertos, a otra. La segunda es más larga».</p>',[vmBye]);}
  if(w==='a'){if(z.q===3){z.q=4;save();vsbqBeacon();try{qAdd('so',1);}catch(e){}return qjSay(VSB_C,'Aulo Cornelio','salsero de Pompeya','<p>«¿Cornelia? ¿Está viva? ¿Y los niños?» Aulo se sienta en un saco. «Cuando cayó la piedra cerré el taller y corrí hacia el mar, pero no había barcos: la playa estaba cegada de piedras. Fui por la costa hasta Estabias. Allí esperamos la noche entera. Por la mañana llegaron las naves».</p><p>Escribe deprisa en una tablilla y te la da: «Llévasela. Dile que en cuanto cobre, iré a buscarlos».</p><p class="sub">Vuelve a Roma, a la Subura.</p>',[vmBye]);}
    return qjSay(VSB_C,'Aulo Cornelio','salsero de Pompeya','<p>«'+(z.q>3?'Gracias otra vez. Aquí la salsa no es como la de Escauro, pero es trabajo.':'Salsas, ánforas, sacos… Aquí se trabaja de sol a sol.')+'»</p>',[vmBye]);}};

slowTick(()=>{if(!vsbOn()||!QJ.ready||ui!=='play')return;try{vsbNews();vsbRomaNews();vsbQuake();}catch(e){VSB.err=String(e&&e.message||e).slice(0,140);}},2500,'437_pompeya');
function vsbReport(){const z=state&&state.qj&&state.qj.vsb;return 'Pompeya en Italia: voces escuchadas '+(z?Object.keys(z.heard||{}).length:0)+' · frases añadidas '+(VSB.nb||0)+' · misión paso '+(z?z.q:0)+(VSB.err?' · error: '+VSB.err:'');}
