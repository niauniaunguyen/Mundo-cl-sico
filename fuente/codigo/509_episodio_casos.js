// ============================================================ EPISODIO DE 50 MINUTOS (25/12, propuesta 9): LOS DOS CASOS  ·  el motor está en 510
// Una partida cerrada para una clase o una demostración: encargo, investigación, juicio y desenlace, siempre dentro del tiempo elegido.
// Los dos casos hacen la misma pregunta (¿cómo se demuestra que alguien es libre si no hay papeles?) y NINGUNO tiene una respuesta segura: se
// aprende a distinguir lo que parece de lo que está probado.
//  · ATENAS, «¿Quién es Pancleón?»: el discurso 23 de Lisias (Contra Pancleón), leído entero. Reales: el batán, la barbería junto a los Hermes, el
//    mercado del queso fresco, Eutícrito, Hiparmodoro, Nicomedes, Aristódico, la mujer, el forcejeo, Tebas. El demandante es anónimo en el discurso;
//    aquí se llama Aristón. Inventado: los demás nombres, la edad de Pancleón, sus recuerdos, los años de trabajo en el batán y su confesión.
//  · ROMA, «La hija de Vital»: caso inventado sobre el de Petronia Justa (tablillas de Herculano, años 74-76), en el que se discutía si había nacido
//    antes o después de que liberaran a su madre. Reales: ese pleito, los dos terremotos (Séneca, Cuestiones naturales VI 1; Tácito, Anales XV 22 y 34;
//    Suetonio, Nerón 20) y el impuesto del 5 % por cada liberación. Inventado: Veneria, las demás personas y sus pruebas.
// Persona: P[id]={n,s,g (letra),look,S:[[condición,lugar,dx,dz],…] (vale el último que se cumple; '' = desde el principio), hi, T:[[pregunta,respuesta,pista?,requisito?],…]}
// Pista: K[id]=[quién,texto,peso en la 1.ª cuestión,peso en la 2.ª] (positivo = apoya el «sí»). Careo: X=[pista,pista,id,[bien,mal,mal],explicación,peso1,peso2]
const EPX_CASO={
atenas:{t:'¿Quién es Pancleón?',cat:'Atenas, 386 a.C.',at:'estrategeion',h:9,juez:'polem',plaza:'el tribunal del polemarco',
 lema:'Un hombre dice que es ciudadano. Otro dice que es su esclavo. No hay papeles.',
 cine:['Atenas, 386 a.C. Unos son ciudadanos, otros extranjeros residentes, otros esclavos. Por la calle, muchas veces, no se distinguen.','Nadie lleva un documento que diga quién es. Lo dicen los vecinos, los parientes, los compañeros de demo.','¿Y si ningún vecino te conoce?'],
 intro:'<p>El polemarco se ocupa de los pleitos en los que hay extranjeros. Está sentado entre rollos de papiro y parece cansado.</p><p>«Aristón ha demandado a un batanero, un tal <b>Pancleón</b>. Yo solo puedo juzgarlo si es extranjero. Él dice que es de Platea, y los plateenses que se refugiaron aquí recibieron la ciudadanía. Si es verdad, este no es su tribunal».</p><p>«Tú no tienes parte en esto. Pregunta por la ciudad y vuelve con dos respuestas: <b>¿es ciudadano?</b> Y otra cosa que he oído esta mañana: <b>¿es un esclavo que huyó de su amo?</b>»</p>',
 pre:[
  {ask:'En la Atenas del 386 a.C., ¿quién era ciudadano?',a:['El hijo de padre y madre atenienses, y los grupos a los que la ciudad dio la ciudadanía','Cualquiera que hubiera nacido en Atenas','Cualquiera que pagara impuestos en Atenas'],ok:'Desde la ley de Pericles hacían falta padre y madre atenienses. A los plateenses refugiados se les dio la ciudadanía por decreto.'},
  {ask:'¿Quién se ocupaba en Atenas de los pleitos de los extranjeros residentes (metecos)?',a:['El polemarco','El estratego','La sacerdotisa de Atenea'],ok:'El polemarco había mandado el ejército siglos atrás. En el siglo IV, entre otras cosas, llevaba los pleitos de los metecos.'},
  {ask:'¿Por qué vivían tantos plateenses en Atenas?',a:['Porque su ciudad, aliada de Atenas, fue destruida en el 427 a.C.','Porque Platea era un barrio de Atenas','Porque los atenienses los habían hecho prisioneros'],ok:'Esparta y Tebas tomaron Platea en el 427. Los supervivientes se refugiaron en Atenas, y en el 386, el año del juego, empiezan a volver.'},
  {ask:'Si en un juicio algo «no está probado», ¿qué quiere decir?',a:['Que no se sabe, y no se puede dar por seguro','Que es mentira','Que es verdad, pero nadie quiere decirlo'],ok:'«No está probado» no significa «es falso». Es la diferencia más importante de este episodio.'}],
 q:[{t:'¿Es ciudadano?',si:'Sí. Es plateense y, por tanto, ciudadano',no:'No está probado que sea ciudadano'},{t:'¿Es el esclavo que huyó de Nicomedes?',si:'Sí. Es el esclavo de Nicomedes',no:'No está probado que sea su esclavo'}],
 P:{
  polem:{n:'El polemarco',s:'magistrado de los pleitos con extranjeros',g:'Π',look:{chiton:'#efe8da',himation:'#8a3a2a',beard:true,hair:'#8d8a85',beardC:'#a8a49c'},S:[['','estrategeion',10,6]],juez:1},
  ariston:{n:'Aristón',s:'el demandante',g:'Α',look:{chiton:'#e9dfc8',himation:'#3a4a6a',beard:true,hair:'#2a1a12'},S:[['','estrategeion',18,14]],hi:'<p>«Por fin alguien me escucha. Ese hombre lleva tiempo perjudicándome y siempre se escapa por el mismo agujero».</p>',T:[
   ['¿Cómo empezó todo?','«Fui al batán donde trabaja y lo cité ante el polemarco, porque pensaba que era extranjero. Me dijo que era plateense. Un hombre que pasaba me aconsejó preguntarle de qué demo era, y contestó que de <b>Decelea</b>».','dice'],
   ['¿Y tú qué hiciste?','«Fui a buscar a los de Decelea. Se juntan en la barbería que hay junto a los Hermes. Ve tú también: no quiero que te fíes solo de mí». Se encoge de hombros. «Yo soy parte del pleito».'],
   ['¿Ha tenido otros pleitos?','«Unos cuantos. Habla con <b>Aristódico</b>, que le ganó uno. Suele estar junto al Metroon, donde se guardan los documentos de la ciudad».']]},
  panc:{n:'Pancleón',s:'batanero',g:'Π',look:{short:true,chiton:'#b8a888',hair:'#3a2a1e',beard:true},S:[['','krene',10,8],['ido','peribolos',4,8],['lio','krene',10,8],['fin','estrategeion',2,16]],hi:'<p>Tiene los brazos blancos de tierra de batán y te mira como quien ya ha contestado muchas veces a lo mismo.</p>',T:[
   ['¿Quién eres?','«Pancleón. Mi familia es de Platea y estoy inscrito en Decelea. Mi padre se llamaba <b>Hiparmodoro</b>. Pregunta lo que quieras».','dice'],
   ['¿Recuerdas Platea?','«Claro. De niño jugaba al pie de sus murallas. Había una puerta con un león». Lo dice muy deprisa.','recuerda'],
   ['¿Cuántos años tienes?','«Treinta y cinco. Eso me decía mi madre».','edad'],
   ['¿Es verdad que viviste en Tebas?','Tarda en contestar. «Unos meses. Debía dinero de un pleito. Cuando uno huye, no elige: va a donde sale el primer carro».','tebas0','tebas']]},
  sosias:{n:'Sosias',s:'dueño del batán, meteco',g:'Σ',look:{short:true,chiton:'#a89070',hair:'#8d8a85',beard:true,beardC:'#a8a49c'},S:[['','krene',14,2]],hi:'<p>Pisa la lana en una tina sin dejar de hablar. «Sí, apesta. Al tercer día no lo notas».</p>',T:[
   ['¿Desde cuándo trabaja aquí Pancleón?','«Desde el año de la muralla nueva, cuando volvió Conón. No, antes: cuando murió mi mujer. <b>Hace diez años</b>, y no ha faltado más que aquellos meses de Tebas».','diez'],
   ['¿Es ciudadano?','«Eso no lo sé. Cobra lo mismo que los demás, y al lado de esa tina han trabajado ciudadanos, metecos y esclavos. La lana no pregunta».'],
   ['¿Lo ha buscado alguien?','«Hace poco vino un tal Nicomedes y lo estuvo mirando desde la puerta. No dijo nada. A mí me dio mala espina».']]},
  barbero:{n:'Esporgilo',s:'barbero junto a los Hermes',g:'Ε',look:{chiton:'#e8dcc2',hair:'#4a3a2c',beard:true},S:[['','hermas',7,6]],hi:'<p>«¿Pelo o noticias? Las noticias salen gratis».</p>',T:[
   ['¿Vienen por aquí los de Decelea?','«Todos los días. Cada uno tiene su sitio: los de Decelea se juntan en mi barbería, los plateenses en el <b>mercado del queso fresco</b> el último día del mes. Hoy, por cierto». Señala el Ágora con la navaja.','ultimo'],
   ['¿Conoces a un Pancleón?','«Aquí lo oye uno todo, y ese nombre no lo había oído hasta que vino Aristón a preguntar».']]},
  decel:{n:'Quérilo',s:'del demo de Decelea',g:'Χ',look:{chiton:'#f3eee2',himation:'#4f6a7d',beard:true,hair:'#d8d0c2',beardC:'#e0d8cc',staff:true},S:[['','hermas',11,9]],hi:'<p>Está sentado en un banco, con media barba recortada.</p>',T:[
   ['¿Hay en vuestro demo un Pancleón?','«Le he preguntado a todo el que ha pasado por aquí. <b>Nadie lo conoce</b>. Y en un demo nos conocemos: votamos juntos, comemos juntos en las fiestas y nos inscribimos unos delante de otros».','demo'],
   ['¿Podría ser que no lo recordarais?','Se queda callado un momento. «Podría. Los espartanos ocuparon Decelea <b>nueve años</b>. Nos desperdigamos por todas partes, y hay familias a las que no he vuelto a ver. Yo mismo he olvidado caras».','guerra']]},
  euti:{n:'Eutícrito',s:'el más anciano de los plateenses',g:'Ε',look:{chiton:'#e4dac6',himation:'#6b5a3a',beard:true,hair:'#e0dcd2',beardC:'#e8e2d6',staff:true},S:[['','doce',8,7]],hi:'<p>«Me siento aquí porque aquí empezó todo. En este altar se sentaron mis antepasados a pedir ayuda a Atenas. Desde entonces hemos sido amigos, y nos ha costado la ciudad».</p>',T:[
   ['¿Conoces a Pancleón, hijo de Hiparmodoro?','«A Hiparmodoro sí lo conocí. Pero <b>no tenía ningún hijo</b>, ni Pancleón ni ningún otro».','euti'],
   ['¿Estás seguro?','«Lo vi por última vez cuando embarcó para Sicilia, hace casi treinta años. Hasta ese día, no tenía hijos. Lo que hiciera después… no volvió, y no puedo jurar por lo que no vi».','euti2'],
   ['¿Cuándo cayó vuestra ciudad?','«Hace <b>cuarenta y un años</b>. Los espartanos preguntaron a cada prisionero qué había hecho por Esparta en la guerra. Mataron a los que quedaban, y después no dejaron una casa en pie. Los que habíamos salido de noche, cruzando la muralla con escalas, somos los que ves».','caida'],
   ['¿Qué pensáis de Tebas?','Aprieta el bastón. «Fueron los tebanos quienes pidieron que nos destruyeran. Un plateense no busca refugio en Tebas».','odio']]},
  arim:{n:'Arimnesto',s:'plateense, en el mercado del queso',g:'Α',look:{chiton:'#e8dcc2',himation:'#8a6a3a',hair:'#3b2a1e',beard:true},S:[['','mercado',8,6]],hi:'<p>Huele a queso fresco y a tomillo. Es el último día del mes y los plateenses se saludan por el nombre del abuelo.</p>',T:[
   ['¿Alguno conoce a Pancleón, de Platea?','«Lo hemos preguntado en voz alta, puesto por puesto. <b>Ninguno de los nuestros lo conoce</b>. Bueno, hay uno que sí conoce el nombre, pero no como tú crees: habla con Nicomedes».','queso'],
   ['¿Volvéis a Platea?','«Este año. Con la paz, Esparta nos deja reconstruirla. Mi hijo no la ha visto nunca. Le he contado tantas veces la puerta de las murallas que ya cree que la recuerda».','cuentos']]},
  nico:{n:'Nicomedes',s:'dice ser su amo',g:'Ν',look:{chiton:'#f0e6d2',himation:'#5a3a5a',beard:true,hair:'#2a1e16'},S:[['','mercado',13,2],['ido','peribolos',8,10],['lio','mercado',13,2],['fin','estrategeion',7,17]],hi:'<p>«No conozco a ningún ciudadano que se llame así», dice en voz baja.</p>',T:[
   ['Entonces, ¿de qué te suena el nombre?','«Yo tenía un <b>esclavo</b> llamado Pancleón. Batanero. Se me escapó. La edad es la misma y el oficio también».','nico'],
   ['¿Cuándo huyó?','«Hace <b>seis años</b>, en la fiesta de las Antesterias, con las puertas abiertas y todos bebiendo».','seis','nico'],
   ['¿Tenía alguna marca?','«No soy de los que marcan a la gente». Aparta la mirada. «No. No tengo cómo demostrarlo».','sinmarca','nico']]},
  mujer:{n:'Una mujer',s:'nadie sabe su nombre',g:'?',look:{female:true,chiton:'#d8c8a8',himation:'#6a4a3a',veil:'#6a4a3a',hair:'#3a281c'},S:[['','no'],['lio','peribolos',12,6]],hi:'<p>«Se lo han llevado, ya lo has visto».</p>',T:[
   ['¿Tú también lo conoces?','«Es <b>mi esclavo</b>, no el de Nicomedes. Se lo he dicho delante de todos: no dejaré que se lo lleve».','mujer'],
   ['¿No iba a defenderlo nadie?','«Ayer Nicomedes ya lo había agarrado, y alguien dijo que tenía un hermano que lo defendería ante la ley. Dieron fiadores, prometieron traerlo hoy a la plaza… y <b>no ha venido ningún hermano</b>».','hermano']]},
  aristo:{n:'Aristódico',s:'le ganó un pleito',g:'Α',look:{chiton:'#e9dfc8',himation:'#7a6a3a',beard:true,hair:'#5b4532'},S:[['','metroon',9,7]],hi:'<p>«¿Pancleón? Me costó un año cobrar».</p>',T:[
   ['¿Cómo fue tu pleito?','«Lo demandé ante el polemarco, como a un extranjero. Él protestó: que era plateense. Un testigo mío juró que no lo era. Pancleón lo denunció por falso testimonio… y después <b>dejó caer la denuncia</b> y perdió».','pleito'],
   ['¿Pagó?','«Antes de pagar se marchó. ¿Sabes adónde? <b>A Tebas</b>. Vivió allí una temporada. Imagínate, un plateense».','tebas']]}},
 lio:{need:['nico','seis'],at:'peribolos',t:'Un alboroto en el Ágora',h:'<p>Nicomedes tiene agarrado del brazo a Pancleón. «¡Es mío!». Una mujer se mete en medio: «¡No, es mío!». Se junta gente.</p><p>«Que venga alguien a defenderlo como manda la ley», propone uno. Nicomedes suelta. La mujer también: aceptan esperar.</p><p>Pero los amigos de Pancleón no esperan. Lo rodean, apartan a todos a empujones y <b>se lo llevan a la fuerza</b>. En un momento no queda más que el polvo y una sandalia.</p>',k:'fuerza'},
 K:{
  dice:['Pancleón','Dice que es de Platea, del demo de Decelea e hijo de Hiparmodoro.',0,0],
  recuerda:['Pancleón','Recuerda que de niño jugaba al pie de las murallas de Platea.',0,0],
  edad:['Pancleón','Tiene treinta y cinco años.',0,0],
  tebas0:['Pancleón','Dice que huyó a Tebas porque salía el primer carro, no porque la eligiera.',1,0],
  diez:['Sosias','Pancleón trabaja en su batán desde hace diez años.',0,0],
  ultimo:['Esporgilo','Los plateenses se juntan el último día del mes en el mercado del queso fresco.',0,0],
  demo:['Quérilo','Nadie de Decelea conoce a Pancleón.',-2,0],
  guerra:['Quérilo','Los espartanos ocuparon Decelea nueve años: los vecinos se dispersaron y no todos se reconocen.',1,0],
  euti:['Eutícrito','Hiparmodoro no tenía ningún hijo.',-2,0],
  euti2:['Eutícrito','Dejó de ver a Hiparmodoro hace casi treinta años: después, no sabe.',1,0],
  caida:['Eutícrito','Platea fue destruida hace cuarenta y un años.',0,0],
  odio:['Eutícrito','Un plateense no busca refugio en Tebas, la enemiga de su ciudad.',0,0],
  queso:['Arimnesto','Ningún plateense del mercado conoce a Pancleón.',-2,0],
  cuentos:['Arimnesto','Su hijo cree que recuerda Platea, de tanto oírlo contar.',1,0],
  nico:['Nicomedes','Tenía un esclavo batanero llamado Pancleón, de la misma edad, que huyó.',-1,2],
  seis:['Nicomedes','Su esclavo huyó hace seis años.',0,0],
  sinmarca:['Nicomedes','No tiene cómo demostrar que ese hombre es su esclavo.',0,-1],
  fuerza:['En el Ágora','Los amigos de Pancleón se lo llevaron a la fuerza en vez de defenderlo ante la ley.',-1,1],
  mujer:['Una mujer','Dice que Pancleón es esclavo suyo, no de Nicomedes.',-1,0],
  hermano:['Una mujer','Prometieron traer a un hermano que lo defendiera, y no vino nadie.',-1,1],
  pleito:['Aristódico','Pancleón denunció al testigo que negaba que fuera plateense, y luego dejó caer la denuncia.',-2,0],
  tebas:['Aristódico','Para no pagar, Pancleón huyó a Tebas y vivió allí.',-1,0],
  secreto:['Pancleón','No sabe quién fue su padre. El nombre de Hiparmodoro se lo dijo su madre.',-2,0]},
 X:[
  ['seis','diez','Las fechas no encajan',['Si llevaba ya cuatro años en el batán, no puede ser el esclavo que huyó hace seis','Sosias y Nicomedes se han puesto de acuerdo','Pancleón ha tenido dos oficios'],'Diez años en el batán y seis desde la huida: uno de los dos se equivoca o miente. Si Sosias dice la verdad, Nicomedes busca a otro hombre.',0,-2],
  ['recuerda','caida','Un recuerdo imposible',['No pudo jugar allí: la ciudad cayó antes de que él naciera','Platea tenía dos murallas','Eutícrito ha perdido la memoria'],'Treinta y cinco años él, cuarenta y uno la ruina. No vio esas murallas. Puede ser una mentira… o un relato de familia que acabó pareciéndole un recuerdo.',-2,0,'edad'],
  ['tebas','odio','Un refugio extraño',['Es raro que un plateense se esconda en la ciudad que destruyó la suya','Tebas y Platea son la misma ciudad','Demuestra que Pancleón es tebano'],'El discurso de Lisias usa este mismo argumento. Es fuerte, pero es una sospecha, no una prueba.',-2,0],
  ['nico','mujer','Dos amos para un hombre',['No pueden tener razón los dos, y ninguno trae una prueba','Lo compraron a medias','Queda claro que es esclavo de alguien'],'Dos personas reclaman al mismo hombre. Al menos una se equivoca. Que lo digan dos no lo hace más cierto.',0,-2]],
 secreto:{k:'secreto',quien:'panc',t:'Un momento antes del juicio',h:'<p>Pancleón te espera detrás de una columna.</p><p>«No sé quién fue mi padre», te dice. «Mi madre me dio ese nombre y me hizo jurar que no preguntaría más. No sé si soy plateense. No sé si soy <b>nada</b>. Pero esclavo de Nicomedes no soy. Lo sabría».</p><p>«Por favor, no se lo cuentes».</p>',a:['No prometerle nada: tendrás que decirlo','Guardar el secreto']},
 contra:'El polemarco levanta la vista del papiro.',
 fin:{
  a:{si:'<p>El polemarco cierra el rollo. «Si es ciudadano, no es asunto mío». El pleito pasa a los jueces de su tribu. Los plateenses protestan en el mercado: dicen que se ha regalado el nombre de su ciudad a un desconocido.</p>',no:'<p>«Entonces el pleito se queda aquí», dice el polemarco, y Aristón respira. Pancleón tendrá que defenderse como extranjero. Pierde el demo, el voto y el nombre de su padre delante de todos.</p>'},
  b:{si:'<p>Nicomedes se lo lleva esa misma tarde. La mujer sigue diciendo que era suyo, y pone otra demanda. En el batán, Sosias deja su sitio vacío junto a la tina durante muchos días. Él está seguro de sus diez años.</p>',no:'<p>Nadie se lo lleva. Nicomedes se marcha sin despedirse. Al día siguiente, Pancleón está otra vez en la tina, con los brazos blancos hasta el codo.</p>'},
  c:{si:'<p>Contaste su secreto. Pancleón no te lo reprocha. «Al menos ahora no tengo que acordarme de lo que he dicho», murmura.</p>',no:'<p>Callaste lo que te confió. El polemarco te pregunta si hay algo más y tú dices que no. Pancleón baja la cabeza. No sabes si está aliviado o avergonzado.</p>'}},
 real:'<p><b>Lo que sabemos.</b> El caso es real. Lo cuenta un discurso de <b>Lisias</b>, el <i>Contra Pancleón</i>. Quien habla en él hizo este mismo recorrido: el batán, la barbería junto a los Hermes, Eutícrito y el mercado del queso fresco. También son reales Nicomedes, la mujer, el forcejeo y la huida a Tebas.</p><p><b>Lo que no sabemos.</b> Qué decidieron los jueces y quién era de verdad Pancleón. Solo se conserva el discurso de quien lo acusaba: <b>nunca oiremos la otra parte</b>.</p><p><b>Lo que hemos inventado.</b> El nombre de Aristón (en el discurso no dice cómo se llama), los de Sosias, Quérilo y Arimnesto, la edad de Pancleón, los diez años en el batán, los seis desde la huida, las dudas de Quérilo y de Eutícrito y el secreto. Los pusimos para que Pancleón pudiera defenderse. El discurso no lleva fecha: lo hemos traído al 386.</p>',
 src:'Lisias XXIII; Aristófanes, Aves 300 (Esporgilo, el barbero); Aristóteles, Constitución de los atenienses 42 y 58; Tucídides III 52-68; Heródoto VI 108; [Demóstenes] LIX 104.',
 deb:['¿Qué os convenció más: lo que visteis o lo que os contaron? ¿Qué testigos tenían algo que ganar?','Solo se conserva el discurso de la acusación. ¿Cómo cambia eso lo que podemos creer?','¿Contasteis el secreto de Pancleón? ¿Hay que decir siempre toda la verdad en un juicio?','En Atenas se podía perder la libertad si nadie te conocía. ¿Quién puede quedarse hoy sin papeles, y qué pierde?']},
roma:{t:'La hija de Vital',cat:'Roma, año 80 d.C.',at:'ro_augusto',h:9,juez:'juez',plaza:'el tribunal del Foro de Augusto',
 lema:'Una joven dice que nació libre. Los papeles que lo decían están bajo la ceniza del Vesubio.',
 cine:['Roma, año 80. El Vesubio enterró Herculano el año pasado. Los que se salvaron han llegado a Roma con lo puesto.','Se perdieron las casas, y también los cofres con las tablillas: compras, herencias, liberaciones de esclavos.','¿Quién eres, si el papel que lo decía se ha quemado?'],
 intro:'<p>El juez Nerato trabaja a la sombra de una estatua de Eneas. El pretor le ha pasado un caso que nadie quiere.</p><p>«Se llama <b>Veneria</b>. Su madre, <b>Vital</b>, fue esclava de una casa de Herculano, y la liberaron. La antigua dueña, <b>Calavia Temis</b>, dice que la niña nació antes, cuando la madre todavía era esclava. Si es así, nació esclava. Veneria dice que nació después, y entonces nació <b>libre</b>».</p><p>«Yo tengo cuarenta casos como este. Pregunta tú y vuelve con dos respuestas: <b>¿nació libre?</b> Y si no fue así como lo cuenta Calavia, <b>¿se equivoca, o miente a sabiendas?</b>»</p>',
 pre:[
  {ask:'En Roma, ¿qué era un liberto?',a:['Una persona que había sido esclava y a la que habían liberado','Un ciudadano nacido libre','Un soldado licenciado'],ok:'El hijo de una liberta que nacía después de la liberación era ya libre de nacimiento.'},
  {ask:'Una mujer esclava tiene una hija y un año después la liberan. ¿Qué es la niña?',a:['Esclava, porque lo era su madre cuando nació','Libre, porque su madre ya lo es','Libre, porque todos los niños nacen libres'],ok:'Para la ley contaba la situación de la madre en el momento del parto. Por eso importa tanto una fecha.'},
  {ask:'¿Qué hizo el emperador Tito después de la erupción del Vesubio?',a:['Nombró a unos encargados de reconstruir la Campania','Prohibió volver a vivir cerca del mar','Trasladó la capital a Nápoles'],ok:'Suetonio contará que eligió por sorteo a excónsules para ello, y que destinó a la obra los bienes de los muertos sin herederos.'},
  {ask:'Si en un juicio algo «no está probado», ¿qué quiere decir?',a:['Que no se sabe, y no se puede dar por seguro','Que es mentira','Que es verdad, pero nadie quiere decirlo'],ok:'«No está probado» no significa «es falso». Es la diferencia más importante de este episodio.'}],
 q:[{t:'¿Nació libre?',si:'Sí. Nació cuando su madre ya era libre',no:'No está probado que naciera libre'},{t:'¿Miente Calavia a sabiendas?',si:'Sí. Sabe que lo que dice es falso',no:'No está probado que mienta: puede que se equivoque'}],
 P:{
  juez:{n:'Lucio Nerato',s:'juez nombrado por el pretor',g:'N',look:{chiton:'#f4efe4',himation:'#f6f0e2',hair:'#8d8a85'},S:[['','ro_augusto',10,8]],juez:1},
  calavia:{n:'Calavia Temis',s:'antigua dueña de Vital',g:'C',look:{female:true,chiton:'#f4efe4',himation:'#8a5a3a',veil:'#8a5a3a',hair:'#8d8a85'},S:[['','ro_augusto',18,16],['ido','ro_lacus',9,8],['lio','ro_augusto',18,16],['fin','ro_augusto',5,17]],hi:'<p>También ella lo perdió todo. Lleva la misma túnica que el día en que salió de Herculano, remendada con mucho cuidado.</p>',T:[
   ['¿Cuándo nació Veneria?','«<b>El año del terremoto</b>. Lo sé porque su madre dio a luz y yo no podía ni sentarme en mi casa, de tantas grietas. Y ese año Vital era todavía mi esclava».','terre'],
   ['¿Estabas allí cuando nació?','Duda. «No. Estaba en Bayas, por mi salud. Me lo escribieron».','bayas'],
   ['¿Cómo la trataste?','«Como a una hija. Le puse maestro. Le enseñé a tejer yo misma. Cuando su madre quiso llevársela, lloré un mes entero».','hija'],
   ['¿Qué ganas tú con esto?','«Si fue mi esclava y yo la liberé, soy su patrona. Si muere sin hijos, lo suyo es mío. Y me debe ayuda, ahora que no tengo nada». Te mira de frente. «No te lo escondo».','gana'],
   ['¿Tú la liberaste?','«Cuando murió su madre, delante de testigos. Pregunta a <b>Sabino</b>. Suele estar junto al templo de Cástor».','libera']]},
  veneria:{n:'Veneria',s:'dice que nació libre',g:'V',look:{female:true,chiton:'#d8b888',himation:'#4a6a6a',hair:'#2a1a12'},S:[['','ro_subura',10,8],['ido','ro_lacus',12,6],['lio','ro_subura',10,8],['fin','ro_augusto',1,18]],hi:'<p>Vive con otras tres familias de refugiados en un cuarto piso. Baja a hablar a la calle porque arriba no hay sitio.</p>',T:[
   ['¿Cuántos años tienes?','«Dieciséis. O diecisiete. Mi madre decía que nací <b>el día en que tembló el teatro</b>, pero a mí nadie me lo apuntó».','teatro0'],
   ['¿Qué te contó tu madre?','«Que me llevó en brazos siendo ya libre, y que pagó por recuperarme. Calavia me tenía en su casa, y mi madre le devolvió <b>lo que había gastado en darme de comer</b>».','comida'],
   ['¿Tenías algún documento?','«En casa había un cofre con tablillas. Está bajo la ceniza, como todo». Se mira las manos. «Hay hombres que cavan túneles. No encuentran más que estatuas».'],
   ['¿Quién puede saber la verdad?','«<b>Nice</b>, la que me crio: vive junto a las ínsulas. Y <b>Telesforo</b>, el liberto de Calavia. Pero ese primero dijo una cosa y luego la contraria».']]},
  nice:{n:'Nice',s:'la que la amamantó',g:'N',look:{female:true,chiton:'#c9b48b',himation:'#7a5a4a',veil:'#7a5a4a',hair:'#b8b0a4'},S:[['','ro_insulae',9,7]],hi:'<p>Es muy vieja y ve poco, pero reconoce a la gente por la voz.</p>',T:[
   ['¿Cuándo nació la niña?','«El año del terremoto, eso lo sabe todo el mundo. <b>El día en que tembló el teatro de Neápolis con el emperador cantando</b>. ¡Y no dejó de cantar! La comadrona se reía mientras la lavaba».','teatro'],
   ['¿Vital era ya libre?','«Llevaba el gorro de la libertad en un arca, me lo enseñó. Pero no me preguntes si fue antes o después. A mis años, todo pasó antes».','gorro']]},
  musico:{n:'Mirtilo',s:'flautista',g:'M',look:{chiton:'#e8dcc2',himation:'#7a2a4a',hair:'#8d8a85'},S:[['','ro_basilica_julia',6,12]],hi:'<p>Afina una flauta doble. «¿Nerón? Yo toqué con él. O mejor dicho, detrás de él».</p>',T:[
   ['¿Cuándo tembló el teatro de Neápolis?','«La primera vez que Nerón cantó en público. <b>Hace dieciséis años, en primavera</b>. Tembló todo y él siguió hasta acabar la pieza. ¡Cualquiera se iba!»','nero'],
   ['¿Fue ese el gran terremoto?','«No, hombre. El grande fue <b>el año anterior</b>, en invierno: el que tiró media Pompeya. Este fue más pequeño, pero lo recordamos más, por el concierto».','dos']]},
  gavio:{n:'Gavio',s:'cantero de Herculano',g:'G',look:{short:true,chiton:'#a89070',hair:'#3a2a1e'},S:[['','templo_vespasiano',8,8]],hi:'<p>«Trabajo es lo que sobra: allí se cayó todo y aquí todo está por hacer».</p>',T:[
   ['¿Recuerdas el gran terremoto?','«Era aprendiz. <b>Fue en febrero, hace diecisiete años</b>. En Herculano se vino abajo el templo de la Madre de los dioses. Vespasiano lo volvió a levantar, y ahora está otra vez enterrado».','grande'],
   ['¿Conocías la casa de Calavia?','«Le reparé dos paredes aquel mismo año. Ella no estaba, estaba en los baños. Me abrió Vital, que ya andaba contando que <b>la liberarían en diciembre, en las Saturnales</b>».','prometida']]},
  hilaro:{n:'Hílaro',s:'esclavo público, lleva las cuentas del cinco por ciento',g:'H',look:{short:true,chiton:'#c9b48b',hair:'#5b4532'},S:[['','ro_saturno',9,6]],hi:'<p>«Por cada esclavo que se libera, el cinco por ciento de lo que vale. Aquí se perdona todo, menos eso».</p>',T:[
   ['¿Consta la liberación de Vital?','Pasa el dedo por una lista larguísima. «Vital, de la casa de Herculano. Pagado en <b>diciembre, hace diecisiete años</b>. Aquí las fechas no se discuten: son dinero».','impuesto'],
   ['¿Y la de Veneria?','«De una Veneria no consta que se pagara nada». Levanta una ceja. «Puede que no lo pagaran. O puede que no hubiera nadie a quien liberar».','nopago']]},
  sabino:{n:'Sabino',s:'amigo de la casa de Calavia',g:'S',look:{chiton:'#f4efe4',himation:'#f4efe4',hair:'#3a2a1e'},S:[['','ro_castor',9,8]],hi:'<p>«Digo lo que vi, ni más ni menos».</p>',T:[
   ['¿Qué viste?','«Vi a Calavia <b>liberar a la muchacha</b>, en su casa y delante de amigos. Fue hace seis años, recién muerta la madre. La chica no dijo nada. Lloraba».','sabino'],
   ['¿Alguien protestó?','«Telesforo dijo entre dientes: “¿Cómo vas a liberar a quien ya es libre?”. Calavia <b>lo mandó callar</b>».','callar']]},
  teles:{n:'Telesforo',s:'liberto de Calavia',g:'T',look:{chiton:'#e4dac6',himation:'#5a5a4a',hair:'#b8b0a4'},S:[['','ro_paz',9,8]],hi:'<p>Está sentado con un hatillo al lado. «Dormía en casa de Calavia. Desde la semana pasada, ya no».</p>',T:[
   ['¿Por qué has cambiado de versión?','«La primera vez <b>firmé lo que me dio Calavia</b>, sin leerlo. Es mi patrona: le debo respeto. Luego me mandaron jurarlo, y ante los dioses no pude».','cambio'],
   ['¿Y qué juras ahora?','«Que la niña nació cuando Vital ya era libre. El viejo amo lo decía siempre: “<b>Aquí no hay más que una mujer que liberar, y es Vital</b>”».','sola'],
   ['¿Qué has perdido por decirlo?','Señala el hatillo. «El techo, la comida y cuarenta años de costumbre».','techo'],
   ['¿Lo sabía Calavia?','«<b>Se lo dije yo</b>, el día en que liberó a la muchacha. Me contestó que una vieja sabe mejor lo que pasa en su casa».','aviso','callar']]}},
 lio:{need:['sabino','comida'],at:'ro_lacus',t:'Junto a la fuente',h:'<p>Veneria ha bajado a por agua. Calavia la estaba esperando.</p><p>«Vuelve a casa», le dice. «Bueno, a la que encontremos. No te faltará de nada. Solo tienes que <b>retirar la demanda</b>».</p><p>«¿Y qué sería yo en esa casa?».</p><p>«Lo que has sido siempre».</p><p>Veneria se carga el cántaro a la cadera. «Eso es lo que quiero saber», contesta, y se va sin derramar una gota.</p>',k:'oferta'},
 K:{
  oferta:['Junto a la fuente','Calavia ofreció a Veneria volver con ella si retiraba la demanda.',0,1],
  terre:['Calavia','Veneria nació «el año del terremoto», y su madre era todavía esclava.',-2,0],
  bayas:['Calavia','No estaba en Herculano cuando nació la niña: se lo escribieron.',0,-1],
  hija:['Calavia','La trató como a una hija y le puso maestro.',0,-1],
  gana:['Calavia','Si es su patrona, puede heredar de Veneria y pedirle ayuda.',0,1],
  libera:['Calavia','Liberó a Veneria cuando murió su madre.',-1,0],
  teatro0:['Veneria','Tiene dieciséis o diecisiete años. Nació, dice, el día en que tembló el teatro.',0,0],
  comida:['Veneria','Su madre pagó a Calavia lo gastado en darle de comer, no un precio de venta.',1,0],
  teatro:['Nice','Nació el día en que tembló el teatro de Neápolis, con el emperador cantando.',0,0],
  gorro:['Nice','Vital guardaba su gorro de libertad, pero Nice no sabe si fue antes o después del parto.',0,0],
  nero:['Mirtilo','El teatro tembló hace dieciséis años, en primavera.',0,0],
  dos:['Mirtilo','El gran terremoto fue el año anterior, en invierno.',0,0],
  grande:['Gavio','El gran terremoto fue en febrero, hace diecisiete años.',0,0],
  prometida:['Gavio','El año del gran terremoto, Vital esperaba que la liberaran en diciembre.',0,0],
  impuesto:['Hílaro','El impuesto por liberar a Vital se pagó en diciembre, hace diecisiete años.',0,0],
  nopago:['Hílaro','No consta ningún impuesto por liberar a Veneria.',1,0],
  sabino:['Sabino','Vio a Calavia liberar a Veneria hace seis años.',-1,0],
  callar:['Sabino','Telesforo dijo que no se puede liberar a quien ya es libre, y Calavia lo mandó callar.',1,1],
  cambio:['Telesforo','Primero firmó lo que le dio Calavia, y luego juró lo contrario.',-1,0],
  sola:['Telesforo','El amo decía: «Aquí no hay más que una mujer que liberar, y es Vital».',1,0],
  techo:['Telesforo','Por declarar contra Calavia ha perdido su casa.',0,0],
  aviso:['Telesforo','Le dijo a Calavia que Veneria había nacido libre, antes de que la liberara.',1,2],
  secreto:['Una tablilla','Vital anotó un pago de mil sestercios a Calavia «por la niña». Puede ser un precio.',-2,0]},
 X:[
  ['terre','dos','Dos terremotos',['Hubo dos: Calavia puede estar hablando de uno y Nice del otro','Uno de los terremotos es inventado','Calavia tiene dieciséis años menos de lo que dice'],'«El año del terremoto» no es una fecha: hubo uno en febrero y otro, más pequeño, en la primavera siguiente. A quien se lo cuentan por carta le es fácil confundirlos.',1,-2],
  ['nero','impuesto','Unos meses que lo cambian todo',['Si nació el día del teatro, su madre llevaba meses siendo libre','El impuesto se pagó dos veces','La niña nació en diciembre'],'Vital, libre en diciembre. El teatro tembló en primavera. Si Nice recuerda bien, Veneria nació libre.',2,0,'teatro'],
  ['cambio','techo','Un testigo que pierde',['Es más creíble: declara contra lo que le conviene','Miente porque está enfadado','No vale, porque un liberto no puede declarar'],'Cambiar de versión resta confianza. Pero la segunda le ha costado la casa, y nadie paga tanto por una mentira que no le da nada.',2,0],
  ['libera','sola','Una liberación que sobra',['Si el amo decía que solo había una esclava, no había nadie más a quien liberar','Calavia liberó a Vital dos veces','El amo no sabía contar'],'Si Veneria hubiera nacido esclava, el amo habría hablado de dos. Liberar a la muchacha años después parece más bien una forma de convertirse en su patrona.',2,1]],
 secreto:{k:'secreto',quien:'veneria',t:'Un momento antes del juicio',h:'<p>Veneria saca algo envuelto en un trapo. Es media tablilla, con la cera derretida por un lado.</p><p>«La llevaba mi madre encima. Es lo único que salió de allí». Se lee: «…A CALAVIA, MIL SESTERCIOS POR LA NIÑA…».</p><p>«Sé que fue por la comida, me lo dijo ella. Pero <b>parece el precio de una esclava</b>. Si la enseñas, estoy perdida. Por favor».</p>',a:['Decirle que hay que enseñarla','No decir nada de la tablilla']},
 contra:'El juez Nerato deja el punzón sobre la mesa.',
 fin:{
  a:{si:'<p>El juez pronuncia la frase despacio: «Me parece que nació libre». Veneria no dice nada. Pide que se lo escriban en una tablilla. Luego pide otra copia, y otra. «Por si acaso», explica.</p>',no:'<p>«No puedo dar por cierto lo que no está probado», dice el juez. Ante la ley, Veneria sigue siendo una liberta de Calavia. Es libre, pero le debe respeto y ayuda, y nunca podrá decir que nació así.</p>'},
  b:{si:'<p>Y añade que Calavia ha callado cosas que sabía. A ella se le va el color de la cara. Desde ese día, nadie vuelve a pedirle que sea testigo de nada, y Sabino cruza la calle para no saludarla.</p>',no:'<p>De Calavia dice que pudo equivocarse. Ella se acerca a Veneria y le arregla el manto, como cuando era niña. Veneria no se aparta, pero tampoco sonríe.</p>'},
  c:{si:'<p>Enseñaste la tablilla. «Podías haberla escondido», dice Nerato, «y no me habría enterado». La guarda con las demás pruebas, con la cera derretida hacia arriba.</p>',no:'<p>No hablaste de la tablilla. Veneria la tira al Tíber esa misma noche. A veces te preguntas qué habría decidido el juez si la hubiera visto.</p>'}},
 real:'<p><b>Lo que sabemos.</b> Hubo un caso muy parecido. En Herculano se encontró un cofre con tablillas de cera sobre el pleito de <b>Petronia Justa</b>, de los años 74 a 76. Era hija de una liberta, Petronia Vital, y la antigua dueña, Calatoria Temis, decía que había nacido esclava. Un liberto llamado Telesforo declaró a favor de la joven.</p><p>También son ciertos los dos terremotos. Suetonio contará que Nerón siguió cantando mientras temblaba el teatro de Neápolis.</p><p><b>Lo que no sabemos.</b> Cómo acabó aquel juicio. Tres o cuatro años después, el volcán lo enterró todo. <b>Nadie ha encontrado la sentencia.</b></p><p><b>Lo que hemos inventado.</b> Veneria, Calavia, el juez y los demás testigos, y todo lo que ocurre en Roma en el año 80. No sabemos si Petronia Justa sobrevivió. La fecha del gran terremoto se discute: el 62, según Tácito, o el 63, según Séneca, que es la que usamos.</p>',
 src:'Tablillas de Herculano (el pleito de Petronia Justa); Suetonio, Nerón 20 y Tito 8; Tácito, Anales XV 22 y 34; Séneca, Cuestiones naturales VI 1; Gayo, Instituciones I 82-89 (la condición de los hijos).',
 deb:['Nadie recordaba un año, sino «el del terremoto». ¿Con qué fechamos nosotros los recuerdos?','Telesforo cambió de versión. ¿Os hizo creerle menos o más? ¿Por qué?','¿Enseñasteis la tablilla? ¿Hay que presentar una prueba que perjudica a quien creemos que tiene razón?','Calavia quiso a la niña y a la vez quiso ser su dueña. ¿Se pueden las dos cosas?']}};
