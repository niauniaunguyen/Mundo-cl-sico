// ============================================================ PROPUESTA 4: TREINTA PERSONAJES CON MEMORIA (24/12)  ·  ?prm=0 lo apaga
// Quince personas por época, de las que ya existen, en cinco hilos de tres. Cada una tiene un problema propio (no es una pregunta de
// examen: las respuestas son consejos) y lo que decides con una llega a oídos de las otras: cambian lo que te dicen, lo que opinan de ti
// y, a veces, su propio problema o las opciones que tienes.
//  · state.prm: d {id: opción elegida} · re {id: 1 si volviste a cambiar de consejo} · oid {'de>a': 1 si ya te lo comentó} · ex {id: 1}
//    te explicaste · fin {hilo: 1} · pr premios que esperan a que se vuelva a caminar.
//  · La opinión NO se guarda: se calcula siempre desde lo decidido (prmOp), así que cambiar de consejo la corrige entera.
//  · Quien ya te conoce no vuelve a presentarse: el saludo recuerda lo que hiciste.
// Convive con las amistades (048), la fama (131) y los rumores (170), que son generales; esto es personal.
// Las escenas son inventadas. En src va lo que sí se sabe.
const PRM={on:!/[?&]prm=0/.test(location.search),t:0,err:null,bk:null,pw:null};
const PRM_H={
atenas:{
 banco:{t:'Las monedas de Manes',ids:['manes','pasion','lisias'],
  ok:'Moneda a moneda, Manes reunirá lo que cuesta su libertad. Pasión, que hizo ese mismo camino, ha prometido cambiarle las monedas sin cobrarle. Lisias buscará los testigos para ese día.',
  no:'Manes sigue contando monedas de noche, Pasión sigue mirando de reojo a cada cliente y Lisias tiene la mesa llena de pleitos. Pero los tres se conocen un poco mejor desde que tú preguntaste.'},
 teatro:{t:'La comedia del hijo',ids:['araros','aristofanes','antifanes'],
  ok:'Araros prepara la primera comedia que será solo suya. Su padre le corrige los versos y finge que no le importa. En la última grada, un poeta joven toma nota de todo.',
  no:'La gente sigue riéndose con el Cócalo. En la calle, cada uno cuenta una historia distinta sobre quién lo escribió.'},
 escuelas:{t:'Lo que se puede prometer',ids:['isocrates','platon','teeteto'],
  ok:'Dos escuelas que no se soportan han hecho lo mismo en una semana: decir la verdad sobre lo que no pueden dar. Ninguna de las dos lo reconocerá nunca.',
  no:'Las dos escuelas siguen mirándose de lejos. Isócrates dice que en la Academia pierden el tiempo; en la Academia dicen que Isócrates lo vende.'},
 escudo:{t:'El escudo de Cleótimo',ids:['hoplita','ciudadano','ificrates'],
  ok:'Un soldado que no huyó, un zapatero que piensa en los asuntos de la ciudad mientras cose y un general que no olvida el taller de su padre. En la barbería se habla de los tres como si fueran de la familia.',
  no:'Del escudo de Cleótimo se seguirá hablando un tiempo. En Atenas, lo que se dice de alguien pesa casi tanto como lo que hizo.'},
 boda:{t:'Una boda en la calle de al lado',ids:['novia','nodriza','sacerdotisa'],
  ok:'La novia sale de casa al anochecer, entre antorchas. Va seria, pero no va sola: lleva en la cabeza todo lo que le han contado las mujeres de su casa.',
  no:'La boda se celebra, como todas. Hay antorchas, canciones y pan de sésamo. Nadie habla de lo que cada una se calló.'}},
roma:{
 casas:{t:'La casa de los seis pisos',ids:['vigil','hermeros','cliente'],
  ok:'La casa de Hermeros ya no cruje y la gente se saluda en la escalera. Los ratones han vuelto. Lucio Fabio dice que es la mejor señal.',
  no:'La casa sigue en pie. En Roma, eso ya es algo; pero los vecinos duermen con un ojo abierto.'},
 arena:{t:'Después de la espada de madera',ids:['prisco','vero','marcial'],
  ok:'Prisco y Vero pasean juntos por el Foro. La gente les pregunta quién ganó, y contestan a la vez: «Los dos».',
  no:'Los dos hombres más famosos del Anfiteatro aún no saben qué hacer con sus tardes. Aprender a ser libre también lleva tiempo.'},
 libros:{t:'Las notas robadas',ids:['quintiliano','atrecto','sulpicia'],
  ok:'En la puerta de Atrecto hay un letrero nuevo: «Aquí se pregunta de quién es cada libro». Vende un poco menos. Duerme bastante mejor.',
  no:'Los libros van y vienen por Roma con erratas, sin firma o con la firma de otro. Quien quiera leer bien tendrá que comparar.'},
 isla:{t:'El hombre de la isla',ids:['medico','mercader','debora'],
  ok:'Filón encuentra casa en el Trastévere, dos puertas más allá del taller de Débora. Firma con su nombre y añade una palabra que nunca había escrito: «liberto».',
  no:'Filón es libre, porque lo dice la ley. Encontrar trabajo, casa y gente que le hable como a un igual le llevará más tiempo.'},
 estoicos:{t:'Libros que no se enseñan',ids:['arria','musonio','epicteto'],
  ok:'Un libro a salvo, un padre que se sienta a escuchar y una lámpara que ya no le quita el sueño a nadie. Los estoicos de Roma dicen que las cosas pequeñas son las únicas que dependen de uno.',
  no:'En casa de Arria se sigue hablando en voz baja. Hay costumbres que se aprenden en los malos tiempos y tardan mucho en irse.'}}};
// opción: [clave, lo que dices, respuesta, lo que dirá otro día, opinión, {a quién llega: [cuánto, lo que te dirá]}, requisito]
// requisito: 'm:id' haber hablado · 'l:id' haber aprendido su lección · 'd:id.clave' haber decidido eso con esa persona
const PRM_P={
// ------------------------------------------------------------------------------------------------ ATENAS
manes:{q:'Dónde guardar lo ahorrado para comprar su libertad',
 t:'«Por las tardes hago encargos por mi cuenta. Una parte es para mi amo y el resto lo guardo. Llevo sesenta dracmas en una olla enterrada. Por alguien como yo piden doscientas, o más. ¿Dónde lo guardo hasta entonces?»',
 o:[['olla','Déjalo enterrado: nadie lo sabe.','«Nadie… salvo yo, que no duermo». Mira hacia el patio.','«La otra noche llovió tanto que salí a desenterrar la olla con las manos. Sigue ahí. Yo, regular».',0],
  ['amo','Díselo a tu amo y acordad un precio.','«Es arriesgado: por ley, lo mío es suyo. Pero mejor saberlo ya».','«Mi amo dijo doscientas dracmas y me dio su palabra. Su palabra… Ojalá hubiera habido alguien delante».',1,{lisias:[1,'«Un esclavo vino a preguntarme cuánto vale la palabra de un amo sin testigos. Le dije la verdad: poco. Pero hizo bien en preguntar, y tú en animarle».']}],
  ['banco','Pasión fue esclavo y hoy tiene un banco. Llévaselo a él, con testigos.','«¿Pasión? ¿El de la mesa grande? No sabía que había sido como yo». Se queda un rato callado. «Entonces se puede».','«Fui con las sesenta dracmas envueltas en un trapo. Pasión las contó despacio y me dijo: “Yo empecé con menos”. Ya son setenta».',2,{pasion:[1,'«Vino un frigio con sesenta dracmas en un trapo, de tu parte. Yo empecé con menos. Le abrí cuenta ese mismo día».']},'m:pasion']],
 src:'Los esclavos que trabajaban por su cuenta entregaban una parte a su amo (apophorá) y algunos llegaron a pagar su libertad. Pasión había sido esclavo de dos banqueros (Demóstenes 36).'},
pasion:{q:'Un cliente reclama un depósito que no está en los libros',
 t:'«Un hombre del Ponto dice que me dejó trescientas dracmas hace dos años. En mis libros no está su nombre. Testigos no hay: en los bancos se trabaja así, con la confianza. Si le pago, mañana vendrán otros diez. Si no, dirá por ahí que me quedo con lo ajeno».',
 si:[['manes.banco','«Y ahora guardo también las monedas de Manes. Si la gente deja de fiarse, vendrán todos a la vez».']],
 o:[['pagar','Págale. Tu nombre vale más de trescientas dracmas.','«Caro me sale el nombre». Cuenta las monedas una a una.','«Le pagué. Ayer vinieron otros dos con la misma historia, casi con las mismas palabras».',0,{lisias:[0,'«Pasión ha pagado sin pruebas y ahora media ciudad quiere probar suerte. La mitad me pide a mí el discurso».']}],
  ['negar','Dile que no, y que vaya a juicio si quiere.','«Tendrá un buen abogado, ya lo verás. Los que reclaman siempre lo tienen».','«Me ha llevado a juicio. Quinientos jueces hablando de mi mesa. No era lo que quería».',-1,{manes:[-1,'«Dicen que en el banco le niegan a uno su depósito. He pasado la noche pensando en mi dinero. ¿Se lo aconsejaste tú?»']}],
  ['libros','Abre los libros delante de él y buscad juntos el día, no el nombre.','Pasa las tablillas con el dedo. «Aquí. El mismo día, la misma suma… a nombre de su socio. No faltaba dinero: faltaba un nombre».','«El del Ponto ha vuelto, con otras cien. Ahora apunto siempre dos nombres: el de quien deja y el de quien puede recoger».',2,{lisias:[1,'«Pasión ha arreglado un pleito antes de que empezara, solo mirando bien sus cuentas. Me quitas trabajo, pero te felicito».'],manes:[1,'«Pasión enseña los libros a quien se lo pide. Yo le pedí ver mi nombre. Ahí estaba».']},'l:pasion']],
 src:'Isócrates escribió hacia el 393 a.C. un discurso contra Pasión por un depósito negado (17, Trapecítico): dice que los tratos con los banqueros se hacen sin testigos. Esta escena es inventada.'},
lisias:{q:'Dos encargos y tiempo para uno',
 t:'«Tengo dos encargos y tiempo para uno. El primero es de un rico: cien dracmas por un pleito de lindes. El segundo es de un hombre con muletas. Alguien quiere que la ciudad le quite su óbolo diario, porque lo han visto montar a caballo. Casi no puede pagarme».',
 o:[['rico','El rico. Vives de esto.','«Vivo de esto, sí». Aparta la otra tablilla sin mirarla.','«Gané el pleito de las lindes. Del hombre de las muletas no he vuelto a saber».',0,{manes:[-1,'«Lisias escogió al que pagaba. Me han dicho que se lo aconsejaste tú. Será normal; yo solo lo digo».']}],
  ['muletas','El de las muletas. El rico encontrará a otro.','«Haré que los jueces se rían con él, no de él. Si tuviera dinero, iría en su propia mula. Va en caballos prestados porque no puede andar».','«¡Los jueces se rieron! Y cuando un jurado se ríe contigo, no te quita un óbolo».',2,{manes:[1,'«El hombre de las muletas compra aquí las aceitunas. Dice que Lisias le escribió el discurso casi gratis, porque alguien se lo pidió».']}],
  ['ambos','Cobra bien al rico y escribe con eso para el otro.','«¿El rico pagando al pobre sin saberlo? Eso no lo ponen en ningún manual». Sonríe. «Dame dos noches».','«Los dos ganaron. El rico dice que soy caro. No sabe hasta qué punto tiene razón».',2,{pasion:[1,'«Lisias cobra a uno para defender a otro. Eso es saber llevar una caja».'],manes:[1,'«El hombre de las muletas conserva su óbolo. Lo celebró aquí, con aceitunas».']},'l:lisias']],
 src:'Lisias escribió el discurso Sobre el inválido (24): su cliente defiende la ayuda de un óbolo al día y explica por qué monta caballos prestados. El encargo del rico es inventado.'},
araros:{q:'La comedia que presentó es de su padre',
 t:'«El Cócalo lo escribió mi padre y lo presenté yo, para que el público me conociera. En la fuente ya dicen que no puse ni una línea. ¿Qué contesto si me preguntan?»',
 o:[['tuya','Que es tuya: tu nombre está en el registro.','«En el registro, sí». No parece muy convencido.','«Dije que era mía. Me preguntaron cómo se me ocurrió el final… y no supe qué decir».',-1,{aristofanes:[-1,'«Conque mi hijo dice que la comedia es suya. Con lo bien que le quedó el final, ¿eh? Me han dicho de quién fue la idea».']}],
  ['callar','Nada. Que hablen de la obra.','«Callar se me da bien. Es lo que hago en casa».','«No contesté a nadie. Ahora dicen que el silencio también lo escribió mi padre».',0],
  ['verdad','La verdad: que es de tu padre y que tú la has puesto en escena.','«Ponerla en escena es medio trabajo, eso también es verdad. ¿Y si se ríen?» Lo piensa. «Bueno. Es una comedia».','«Lo conté todo. Un viejo me dijo: “Entonces, la próxima es tuya”. Ya tengo dos escenas».',2,{aristofanes:[1,'«Mi hijo va diciendo que la comedia es mía. Me ha dejado sin sorpresa y con un orgullo que no me cabe en el manto».'],antifanes:[0,'«Araros dice de quién es lo que presenta. ¿Eso se puede hacer? Yo tenía un plan distinto…»']}]],
 src:'Un resumen antiguo de la comedia Pluto cuenta que Aristófanes quiso presentar a su hijo al público con sus dos últimas obras, Cócalo y Eolosicón.'},
aristofanes:{q:'Lo que hizo con Sócrates en el teatro',
 t:'«Hace treinta y siete años colgué a Sócrates de una cesta y le hice decir tonterías sobre las nubes. Media Atenas se rio. Luego, en el juicio, hubo quien se acordaba de la cesta y no del hombre. Platón me saluda, pero lo noto. ¿Qué hago con eso?»',
 o:[['broma','Nada. Era una comedia.','«Eso digo yo siempre». Tose. «Lo digo muchas veces, ¿verdad?»','«Era una comedia. Sí. Y yo era joven».',0,{platon:[-1,'«Me cuentan que para ti aquello de la cesta fue solo una broma. Sócrates la recordó delante de sus jueces».']}],
  ['escribir','Escribe algo que lo ponga en su sitio.','«A mi edad ya no se arreglan cosas con versos. Pero quizá una frase, en boca de otro…»','«He escrito la frase. No tiene gracia. Creo que por eso es buena».',1],
  ['hablar','Ve a ver a Platón. Escucha mejor de lo que parece.','«¿Ir a la Academia? ¿A que me hagan preguntas?» Se levanta despacio. «Dame el bastón».','«Hablamos hasta que se apagó la lámpara. No me perdonó, porque no había nada que perdonar, dijo. Me hizo contarle otra vez cómo era la cesta».',2,{platon:[1,'«Aristófanes vino a verme. Hablamos de Sócrates hasta que se apagó la lámpara. Un día los sentaré juntos en un banquete, en un libro».'],araros:[1,'«Mi padre volvió tarde de la Academia y durmió de un tirón. Hacía años que no lo hacía. Gracias».']},'m:platon']],
 src:'Las Nubes es del 423 a.C. En la Apología de Platón (18-19), Sócrates cita esa comedia como una de las causas de su mala fama. En el Banquete, Platón los sienta a la misma mesa.'},
antifanes:{q:'Un chiste que no es suyo',
 t:'«Preparo mi primera comedia y tengo un chiste buenísimo. Lo malo es que es de Aristófanes, de hace treinta años. No se acordará nadie… creo».',
 si:[['araros.verdad','«Y Araros anda por ahí diciendo de quién es cada verso. No ayuda».']],
 o:[['copiar','Úsalo. En el teatro todos se copian.','«Eso mismo pienso yo». Lo apunta deprisa, como si quemara.','«Se acordaban. Todos. Lo dijeron a coro antes que el actor».',-1,{aristofanes:[-1,'«Un chico ha estrenado con un chiste mío. El público lo recitó entero. ¿Y dices que se lo aconsejaste tú?»']}],
  ['citar','Úsalo, pero que un personaje diga de quién es.','«Un personaje que roba chistes y lo confiesa… ¡Eso ya es un chiste nuevo!»','«Se rieron dos veces: con el chiste viejo y con el ladrón. El ladrón es mío».',2,{aristofanes:[1,'«¿Un chico que me cita en vez de robarme? Dile que venga a cenar. Que traiga vino».']}],
  ['araros','Habla con Araros: sabe lo que pesa una frase ajena.','«¿El hijo? Pensaba que lo tenía fácil». Mira hacia la escena. «Voy a preguntarle».','«Araros me contó lo suyo. He tirado el chiste. Escribimos juntos por las tardes; él, sus escenas, y yo, las mías».',2,{araros:[1,'«Vino Antífanes a hablar de frases ajenas. Es la primera persona que me pregunta por lo mío y no por lo de mi padre».']},'m:araros']],
 src:'Antífanes empezó a estrenar hacia el 385 a.C. y llegó a escribir más de doscientas comedias. Los cómicos se acusaban de robarse las ideas: Aristófanes lo hace en las Nubes (553-559).'},
isocrates:{q:'Mil dracmas por una promesa',
 t:'«Un padre me ofrece mil dracmas si le prometo que su hijo será el mejor orador de Atenas. El muchacho es callado y tiene poca voz. Yo tampoco la tuve nunca».',
 o:[['prometer','Promételo. Ya se verá.','«Eso dicen los que anuncian sus clases a gritos». Pero guarda la bolsa.','«El muchacho no habla. El padre, sí: viene cada día a preguntar cuándo empieza a ser el mejor».',-1,{platon:[-1,'«Has aconsejado a Isócrates vender un orador por mil dracmas. ¿Vendes también la lluvia?»']}],
  ['verdad','Promete solo lo que depende de ti: enseñarle bien.','«Hacen falta talento, práctica y un buen maestro. Yo solo puedo poner lo tercero. Lo tengo escrito, y casi se me olvida».','«Se lo dije así al padre. Pagó igual. El chico no habla mejor, pero escribe… escribe muy bien. Como yo».',2,{platon:[1,'«Isócrates ha dicho a un padre lo que no puede enseñar. No sé quién lo ha hablado con él, pero ha sido una buena conversación».']}],
  ['academia','Quizá ese chico esté mejor en la Academia.','Isócrates te mira como si le hubieras pisado el manto. «¿Con los que miden triángulos?» Suspira. «Que vaya a verlos. Un mes».','«No ha vuelto. Le pregunté a su padre: dice que por primera vez llega tarde a cenar, de tanto hablar. Hum».',1,{teeteto:[1,'«Ha venido un chico callado, de parte de Isócrates. Nos entendemos muy bien. Ninguno de los dos habla mucho».'],platon:[1,'«Un alumno de Isócrates en mi jardín. Eso no se había visto. ¿Qué le dijiste?»']},'m:platon']],
 src:'En Contra los sofistas (hacia el 390 a.C.), Isócrates critica a quienes lo prometen todo y dice que hacen falta naturaleza, práctica y maestro. Él mismo cuenta que le faltaba voz para hablar en público.'},
platon:{q:'Si decir que no estuvo en la cárcel con Sócrates',
 t:'«Estoy escribiendo el último día de Sócrates. Nombro a todos los que estaban con él en la cárcel. Yo no estaba. ¿Lo digo?»',
 si:[['aristofanes.hablar','«Aristófanes vino a verme y habló de su parte. Ahora me toca a mí con la mía».'],['aristofanes.broma','«Otros dicen que lo suyo fue una broma. Yo no puedo decir eso».']],
 o:[['fingir','Escribe que estabas. Nadie lo negará.','«Antístenes estaba. Él lo negaría. Y yo también». Cierra la tablilla.','«No escribí que estaba. A veces un mal consejo ayuda a ver el bueno».',-1,{teeteto:[-1,'«Platón nos contó que alguien le aconsejó mentir en el libro. Miró hacia la puerta. ¿No serías tú?»']}],
  ['callar','No te nombres. El libro es sobre él.','«Entonces todo el mundo preguntará: ¿y Platón?» Moja la pluma. «No. Hay que decirlo, aunque sea en una línea».','«Al final lo dije, en una línea. Tenías razón en lo otro: el libro es sobre él».',0],
  ['decir','Dilo. Aunque duela.','Escribe una línea y te la enseña: «Platón, creo, estaba enfermo». Deja la pluma. «Ese “creo” me ha costado toda la tarde».','«La línea sigue ahí. La he tachado y vuelto a escribir cuatro veces. Se queda».',2,{teeteto:[1,'«Platón nos leyó una página en la que dice que no estuvo. Nadie habló durante un rato. Fue la mejor clase del año».'],aristofanes:[1,'«Me han leído una línea de Platón: que no estuvo. Hace falta más valor para eso que para mis cestas».']}]],
 src:'En el Fedón (59b), Fedón enumera a los presentes en la muerte de Sócrates y añade: «Platón, creo, estaba enfermo». Es una de las pocas veces que Platón se nombra en sus obras.'},
teeteto:{q:'Una demostración a la que le falta un caso',
 t:'«Hay cuadrados cuyo lado no se puede medir con la misma regla que los demás. Creo que sé cuáles son todos, no solo unos cuantos. Me falta un caso. Espeusipo quiere que lo cuente ya. Si me equivoco, se reirán».',
 o:[['esperar','Espera a tenerlo perfecto.','«Sí. Seguramente». Borra la arena con el pie, y con ella el dibujo.','«Sigo esperando. Cada día encuentro una razón para esperar otro más».',0],
  ['contar','Cuéntalo tal como está, y di lo que falta.','«¿Decir lo que falta? ¿En voz alta?» Vuelve a dibujar el cuadrado. «Es lo único de lo que estoy del todo seguro».','«Lo conté. Nadie se rio. Espeusipo se quedó callado, que ya es raro. Entre tres encontramos el caso que faltaba».',2,{platon:[1,'«Teeteto ha contado una demostración empezando por lo que no sabe. Así tendría que empezar todo».'],isocrates:[0,'«Dicen que en la Academia un chico enseñó una prueba sin terminar y le aplaudieron. En mi escuela se entrega acabado».']}],
  ['teodoro','Pregunta a Teodoro, tu maestro, hasta dónde llegó él.','«Fue caso por caso y se paró en el diecisiete. Nunca dijo por qué». Abre mucho los ojos. «A lo mejor porque a él también le faltaba algo».','«Teodoro me ha contestado: “Me paré porque no veía la regla. Tú sí”. Llevo la carta encima».',2,{platon:[1,'«Teeteto ha recibido una carta de Teodoro y anda por el jardín hablando solo. Es buena señal. Me dicen que fue idea tuya».']},'m:teodoro_cirene']],
 src:'En el Teeteto (147d-148b), Platón cuenta que Teodoro demostró estos casos uno por uno hasta el diecisiete, y que Teeteto, todavía muy joven, buscó una regla para todos.'},
hoplita:{q:'Dicen que tiró el escudo para huir',
 t:'«En Coronea solté el escudo para cargar con un compañero herido. Un vecino va diciendo que lo tiré para huir. Decir eso de un ciudadano está prohibido: quinientas dracmas de multa. Pero si voy a juicio, tendré que contar lo que pasó».',
 o:[['callar','Déjalo. Ya se olvidará.','«Eso dije hace ocho años».','«No se ha olvidado. Hoy me han guardado sitio en la barbería… al fondo».',-1],
  ['juicio','Llévalo a juicio. La ley está de tu parte.','«Quinientas dracmas y toda Atenas escuchando. Bien. Que escuche».','«Gané. Pero la mitad del jurado solo oyó la palabra “escudo”».',1,{ciudadano:[0,'«Me tocó de jurado en lo del escudo de Cleótimo. Tres óbolos y una historia. Hiciste bien en animarle, aunque a él no le vi contento».']}],
  ['companero','Busca al compañero al que salvaste. Que hable él.','«¿Polemón? Vive en Mélite. Nunca le he pedido nada». Se rasca la barba. «Igual ya toca».','«Polemón entró en la barbería cojeando y dijo: “Yo soy el escudo que soltó”. No hizo falta más».',2,{ciudadano:[1,'«En mi taller se habló de Cleótimo. Entró aquel al que llevó a cuestas y se acabó la discusión. Buena idea la tuya».'],ificrates:[1,'«He oído lo del veterano y su compañero. Un escudo se compra. Un hombre, no. A ese lo quiero en mi barco».']}]],
 vo:['paz',{si:[1,'«Votaste por la paz. Los que hemos estado en una batalla solemos votar lo mismo».'],no:[-1,'«Votaste por seguir la guerra. Supongo que no estuviste en Coronea».']}],
 src:'Batalla de Coronea, 394 a.C. Lisias (10) explica que acusar en falso a alguien de haber tirado el escudo se castigaba con quinientas dracmas. Cleótimo y su compañero son inventados.'},
ciudadano:{q:'La Asamblea o las sandalias',
 t:'«Mañana hay Asamblea. Pagan tres óbolos, pero solo a los que llegan primero. Y tengo que entregar unas sandalias al amanecer. Si no voy, decidirán otros por mí. Si voy, pierdo un cliente».',
 o:[['coser','Quédate y cose. La Asamblea no te da de comer.','«Tres óbolos sí que dan de comer. Un poco». Coge la aguja.','«Entregué las sandalias. De lo que se votó me enteré por el cliente. Lo contaba como si lo hubiera decidido él».',0,{ificrates:[-1,'«Los oficios se quedan en casa y luego votan los de siempre. Así me nombran los barcos: tarde y mal».']}],
  ['ir','Ve. Si faltan los zapateros, mandan los ricos.','«Eso mismo decía mi padre». Deja la aguja clavada en el cuero.','«Llegué de los primeros, y hablé. ¡Yo! Dije que la suela de un remero dura tres meses. Lo apuntaron».',1,{ificrates:[1,'«Un zapatero habló en la Asamblea de las suelas de mis remeros. Tenía más razón que cinco oradores».']}],
  ['cleotimo','Que las lleve Cleótimo: te debe una y vive junto a la puerta.','«¡Cleótimo! Claro. Desde lo de la barbería no sabe cómo darme las gracias».','«Cleótimo entregó las sandalias en posición de firmes. El cliente quiere que se las lleve siempre él».',2,{hoplita:[1,'«He repartido sandalias para Eutidemo. Una misión sencilla y sin heridos. Lo recomiendo».'],ificrates:[1,'«Un zapatero habló en la Asamblea de las suelas de mis remeros. Tenía más razón que cinco oradores».']},'d:hoplita.companero']],
 src:'La paga por ir a la Asamblea llegó a tres óbolos hacia el 392 a.C. (Aristóteles, Constitución de los atenienses 41). En las Asambleístas de Aristófanes, los hombres corren porque los últimos no cobran.'},
ificrates:{q:'Se ríen de él porque su padre era zapatero',
 t:'«Un hombre de buena familia me ha gritado en el muelle: “¿Qué tal el taller, hijo del zapatero?”. Mi padre lo era. ¿Qué le contesto la próxima vez?»',
 si:[['ciudadano.ir','«Conozco a zapateros con más cabeza que él. Hay uno que habla en la Asamblea».'],['ciudadano.cleotimo','«Conozco a zapateros con más cabeza que él. Hay uno que habla en la Asamblea».']],
 o:[['negar','Que no es verdad.','«Sí es verdad». Lo dice despacio. «Y olía a cuero, y a bueno».','«No lo negué. Me acordé de las manos de mi padre».',-1,{ciudadano:[-2,'«¿Así que ser hijo de zapatero hay que esconderlo? Eso le dijiste al general. Aquí todo se oye: se cose en silencio».']}],
  ['nada','Nada. Que mire tus victorias.','«Las victorias también se discuten. Pero callan a los que tienen prisa».','«Pasé a su lado sin decir nada. Fue él quien bajó la vista».',1],
  ['linaje','Que su familia ilustre acaba en él, y la tuya empieza en ti.','Se ríe tan fuerte que los remeros se vuelven. «Esa me la guardo para cuando haya público».','«La dije delante de todo el puerto. Ya la repiten hasta los que no saben de quién hablan».',2,{ciudadano:[1,'«“La tuya empieza en ti”. ¡Eso le dijiste al hijo del zapatero! Aquí lo hemos repetido hasta gastarlo. Siéntate, que te arreglo esa correa».']}]],
 vo:['estrategos',{b:[1,'«Me votaste para estratego. Lo sé porque los que votan a hijos de zapatero se cuentan pronto».'],a:[-1,'«Votaste a Cabrias. Buen general. Mejor familia, dicen».'],c:[1,'«Nos votaste a los dos, a Cabrias y a mí. Alguien que sabe contar hasta diez».']}],
 src:'La respuesta la cuenta Plutarco (Moralia 187B); Aristóteles recuerda también que Ifícrates presumía de sus comienzos humildes (Retórica I 7). El consejo es un juego: la frase es suya.'},
novia:{q:'Su hija se casa y ha dejado de comer',
 t:'«Esta tarde se casa mi hija Filé. Tiene quince años y al novio lo ha visto dos veces. No dice nada, pero lleva tres días sin comer. Mi marido dice que es normal».',
 o:[['normal','Será eso. Se le pasará.','«A mí no se me pasó». Lo dice tan bajo que casi no la oyes.','«Comió un poco de pan. No me miró».',-1,{nodriza:[-1,'«La niña no come y me dicen que en esta casa ya se ha preguntado bastante. ¿Fuiste tú quien dijo que se le pasaría?»']}],
  ['contar','Cuéntale cómo fue tu boda, con lo bueno y con lo malo.','«¿Con lo malo?» Se sienta. «A mí nadie me contó nada. Me pusieron el velo y ya está».','«Se lo conté todo. Lloramos las dos y luego nos comimos un pan entero».',2,{nodriza:[1,'«Madre e hija se encerraron a hablar. Se oían risas desde la cocina. Gracias a quien haya sido».']}],
  ['nodriza','Pregunta a Glicera. La ha criado ella.','«Glicera… Claro. A ella se lo cuenta todo». Parece dolerle y aliviarla a la vez.','«No le daba miedo el novio. Le daba miedo no volver a ver a su hermana, que sirve en la Acrópolis. Glicera lo sabía desde el principio».',2,{nodriza:[2,'«La señora vino a la cocina a preguntarme a mí. Se sentó en mi banco. Eso no lo había visto nunca».'],sacerdotisa:[1,'«Una madre ha subido a preguntar por su hija pequeña, que está con nosotras. Venía de tu parte, creo».']},'m:nodriza']],
 src:'Las atenienses se casaban muy jóvenes: la esposa de Iscómaco no había cumplido quince años (Jenofonte, Económico 7). En la Medea de Eurípides se habla de llegar como extraña a una casa ajena.'},
nodriza:{q:'Nadie le ha preguntado adónde quiere ir',
 t:'«La niña se va a casa de su marido. La he criado desde que nació. No soy libre: iré adonde me manden. La señora no sabe si mandarme con ella o dejarme aquí, con el pequeño».',
 si:[['novia.nodriza','«Desde que vino a la cocina, la señora me mira de otra manera. Pero de esto aún no ha dicho nada».']],
 o:[['orden','Entonces irás adonde te manden.','«Sí». Sigue doblando la ropa. «Es lo que he dicho».','«Aquí sigo, donde me mandan». No levanta los ojos de la ropa.',-2],
  ['quedarte','Mejor quédate: aquí ya te conocen.','«Me conocen, sí. La niña también me conoce». Dobla la misma tela dos veces.','«Me quedo con el pequeño. Es bueno. Llora menos que ella».',0],
  ['quieres','¿Y tú qué quieres?','Deja la ropa. Tarda mucho en contestar. «Ir con ella. En treinta años no me lo había preguntado nadie».','«Me voy con la niña. Lo pedí yo. La señora dijo que sí antes de que acabara la frase».',2,{novia:[1,'«Glicera me ha pedido una cosa. Es la primera vez en treinta años. Le he dicho que sí, claro. No sé cómo no se me ocurrió preguntar».'],sacerdotisa:[0,'«Una nodriza tracia ha traído una torta para la niña pequeña. Dice que ahora puede pedir permiso para salir».']}]],
 src:'Muchas nodrizas eran esclavas, a menudo tracias. En una lápida ateniense del siglo IV a.C., una joven llamada Hipóstrata recuerda a su nodriza: «y ahora te echa de menos». Que nadie les preguntara era lo normal.'},
sacerdotisa:{q:'Una niña de la Acrópolis quiere ver la boda de su hermana',
 t:'«Una de las niñas que sirven a la diosa llora por las noches. Su hermana se casa esta tarde y quiere verla. Estas niñas viven aquí un tiempo, hasta que acaba su servicio, y no es costumbre que salgan».',
 si:[['novia.nodriza','«Ya lo sé: es la hija pequeña de Nicareta. Su madre estuvo aquí».']],
 o:[['no','La costumbre es la costumbre.','«Eso le he dicho yo». Mira hacia la casa de las niñas. «Con otras palabras».','«Ya no llora. Tampoco habla. No sé qué es peor».',0,{novia:[-1,'«Mi pequeña no vendrá a la boda. Me han dicho que te preguntaron y dijiste que la costumbre es la costumbre».']}],
  ['escapar','Déjala salir esa noche y no digas nada.','«¿Que la sacerdotisa de Atenea mienta a Atenea?» Pero no se enfada del todo.','«No salió a escondidas. Una niña que sirve a la diosa no tiene por qué esconderse».',-1],
  ['muro','El cortejo pasa por debajo. Que lo vea desde el muro, con una antorcha.','«Desde el muro norte se ve toda la calle». Se le ilumina la cara. «No hace falta romper ninguna costumbre. Basta con asomarse».','«La niña gritó el nombre de su hermana y el carro se paró. Las dos levantaron una antorcha. La diosa no puso ninguna objeción».',2,{novia:[1,'«¡Mi pequeña, arriba, en el muro, con una antorcha! Paramos el carro. Me dijo Teano que la idea fue tuya».'],nodriza:[1,'«Vi a mis dos niñas saludarse, una desde el carro y la otra desde el muro. No se me olvidará».']},'l:sacerdotisa']],
 src:'Pausanias (I 27) cuenta que unas niñas, las arréforas, vivían un tiempo en la Acrópolis al servicio de Atenea. La novia iba al anochecer a su nueva casa en un carro, entre antorchas. La niña del muro es inventada.'},
// ------------------------------------------------------------------------------------------------ ROMA
vigil:{q:'Braseros en el último piso y ni un cubo de agua',
 t:'«Desde el último incendio reviso casa por casa. En la de Hermeros, en el último piso, cocinan con braseros y no hay ni un cubo de agua. Si lo denuncio, echarán a tres familias. Si callo y arde…»',
 o:[['callar','No digas nada esta vez.','«Esta vez». Apunta algo y lo tacha.','«Anoche hubo humo en esa casa. Era una sopa. Subí los seis pisos corriendo por una sopa».',-1,{hermeros:[0,'«El vigil pasó y no dijo nada. ¡Estupendo! ¿Verdad que es estupendo?» No parece muy seguro.']}],
  ['denunciar','Denúncialo. Es tu trabajo.','«Lo es». Cierra la tablilla de golpe.','«Las tres familias se fueron con los colchones a la espalda. Cumplí. No me felicitó nadie, y casi mejor».',0,{hermeros:[-1,'«Multa y tres pisos vacíos. ¡Tres! Me han dicho que animaste al vigil».'],cliente:[-2,'«A mis vecinos del último piso les dieron tres días. La niña se despidió de mí en la escalera. Dicen que el consejo fue tuyo».']}],
  ['cubos','Dales tres días para subir agua y mantas mojadas, y vuelve a mirar.','«Avisar antes que castigar. El prefecto también lo prefiere: menos papeles». Sonríe un poco.','«Volví a los tres días. Un cubo lleno en cada puerta, y una niña vigilándolos. Le dije que ya era de los nuestros».',2,{cliente:[1,'«Hay cubos en toda la escalera. La niña de arriba riñe a quien los mueve. Se duerme mejor».'],hermeros:[1,'«¡Cubos! ¡Solo me ha costado unos cubos! Tú y yo tenemos que hablar más».']},'l:vigil']],
 vo:['incendio',{a:[1,'«En la Curia dijiste que pagaría el príncipe. Y pagó. Los que vimos el fuego de cerca te lo agradecemos».']}],
 src:'Roma ardió tres días y tres noches en tiempos de Tito (Suetonio, Tito 8). Un jurista posterior, Paulo, dirá que el prefecto de los vigiles debe recordar a los inquilinos que tengan agua en los pisos altos.'},
hermeros:{q:'Una grieta de arriba abajo',
 t:'«En mi casa de pisos se ha abierto una grieta de arriba abajo. El arreglo cuesta cuatro mil sestercios. Los vecinos aún no lo saben. ¡Se han ido hasta los ratones!»',
 si:[['vigil.cubos','«Y no me digas que ponga cubos. Eso ya está».']],
 o:[['pintar','Píntala. No se notará.','«¡Eso pensaba yo!» Se ríe, y luego deja de reírse.','«Quedó preciosa. Un verde muy bonito. No subo a verla».',-2,{cliente:[-2,'«Tengo la pared recién pintada de verde. Detrás sigue la grieta: me cabe la mano. ¿Sabías algo?»'],vigil:[-1,'«Hay una casa pintada de verde que no me gusta nada. Me han dicho que le diste ideas al dueño».']}],
  ['pagar','Paga el arreglo. Ahí duerme gente.','«Yo he dormido en sitios peores. Cuando era de otro». Se queda mirando sus anillos. «Venga. Cuatro mil».','«Cuatro mil sestercios me costó. ¡Y la gente me saluda por la escalera! ¿Cuánto vale eso, eh? Dime tú cuánto».',2,{cliente:[2,'«Hermeros ha arreglado la casa. ¡Hermeros! Subió él mismo a tocar la pared. No sé qué le dijiste».'],vigil:[1,'«Esa casa ya no cruje. Una menos en mi lista».']}],
  ['rabirio','Que la mire antes Rabirio, el arquitecto del Palatino.','«¿El del emperador? ¿En mi casa?» Se estira la túnica. «Que venga, que venga».','«Rabirio dijo que con dos vigas y un pilar bastaba. ¡Mil doscientos! Y ahora digo a todos que me construye el arquitecto del príncipe».',2,{cliente:[1,'«Vino Rabirio, el del Palatino, a ver nuestra escalera. La vecina le ofreció garbanzos. Ya no hay grieta».'],vigil:[1,'«Rabirio en persona revisó esa casa. Ojalá mandaras arquitectos a todas».']},'m:rabirio']],
 src:'Cicerón, que también alquilaba casas, bromeaba en una carta con que de unas ruinosas se habían ido los inquilinos «y hasta los ratones» (A Ático XIV 9). Marcial y Juvenal hablarán mucho de las casas que se caen.'},
cliente:{q:'Su patrono le pide que aplauda a quien no tiene razón',
 t:'«Cada mañana, antes de que salga el sol, voy a saludar a mi patrono. Hoy me pide que aplauda en el tribunal a un amigo suyo. El amigo no tiene razón. Si no aplaudo, me quedo sin la cestita de comida».',
 o:[['aplaudir','Aplaude. Aplaudir no hace daño a nadie.','«A nadie… salvo al otro». Se mira las manos.','«Aplaudí. Ganó el amigo. El que perdió vive en mi calle, y no me saluda».',0],
  ['manos','Ve, pero que te pille con las manos ocupadas.','«¿Con un cesto en cada mano?» Se ríe por primera vez. «Podría funcionar una vez».','«Fui con dos cestos. El patrono me miró raro. Hoy me ha dado media ración. Ha valido la pena».',1],
  ['trabajo','Hermeros necesita a alguien de confianza para su casa. Habla con él.','«¿Trabajar para un liberto? ¿Yo, un ciudadano?» Se calla. «Vivo en su casa y sabe cómo me llamo. Mi patrono necesita que se lo recuerden».','«Le cobro los alquileres a Hermeros y apunto las goteras. Me levanto cuando ya hay sol. ¡No sabía que el Foro tenía esa luz!»',2,{hermeros:[1,'«Lucio Fabio cobra mejor que yo y sin gritar. ¡Un ciudadano de siempre trabajando para mí! Mi antiguo amo no se lo creería».']},'m:hermeros']],
 src:'Los clientes iban al amanecer a saludar a su patrono y recibían comida o unas monedas (sportula). De los que cobran por aplaudir en los tribunales se quejará Plinio el Joven (Cartas II 14).'},
prisco:{q:'Le ofrecen dinero por volver a la arena',
 t:'«Tito me dio la espada de madera: se acabó, soy libre. Ahora un empresario me ofrece más dinero del que he visto junto en mi vida por volver una sola tarde».',
 o:[['volver','Una tarde y te retiras del todo.','«Eso dicen todos antes de la primera tarde». Se frota el hombro.','«Dije que sí. Después fui a ver el sitio, vacío, y dije que no. Tuve que devolver el anticipo».',-1,{vero:[-1,'«Le dijiste a Prisco que volviera. ¿Sabes quién estaría delante de él? Yo no. Pero alguien».']}],
  ['no','No. Ya te ganaste la salida.','«Me la gané, sí. Me gusta oírlo decir». Guarda la espada de madera bajo el manto.','«El empresario se fue. Yo me quedé sentado al sol. No pasó nada. Fue magnífico».',1,{vero:[1,'«Prisco le ha dicho que no al empresario. Yo no sabía que se podía decir que no».']}],
  ['ensenar','No vuelvas: enseña. A guardarse, a caer, a no hacerse daño.','«¿A quién?» Lo piensa. «Hay chicos en el Campo de Marte que caen como sacos. Podría empezar por eso».','«Tengo siete alumnos. Tres son hijos de senador y ninguno sabe caerse. Es lo primero que enseño: a caer».',2,{vero:[1,'«Prisco da clases en el Campo de Marte. Le he visto reírse. En ocho años no le había visto reírse».'],marcial:[1,'«¿Prisco, maestro de caídas? Ahí hay un epigrama. Me lo has servido en bandeja».']}]],
 src:'Suetonio cuenta que Tiberio pagó cien mil sestercios a unos gladiadores ya retirados para que volvieran (Tiberio 7). La espada de madera (rudis) era la señal de la licencia.'},
vero:{q:'No sabe vivir sin que le manden',
 t:'«Por la noche me despierto y no oigo a nadie. Nadie me dice a qué hora levantarme. Algún día abriré una taberna. Hasta que junte el dinero, no sé qué hacer con las mañanas».',
 o:[['acostumbrate','Ya te acostumbrarás.','«Sí. A todo se acostumbra uno». Es lo que ha oído toda su vida.','«Me he acostumbrado a levantarme y a esperar. No sé a qué».',-1],
  ['portero','En las casas de pisos buscan porteros de confianza.','«¿Abrir y cerrar una puerta?» Lo prueba en el aire, con la mano. «Yo decidiría quién entra».','«Soy portero en la casa de Hermeros. La niña del último piso me ha enseñado a jugar a las nueces. Pierdo siempre».',1,{hermeros:[1,'«Tengo un portero que fue gladiador. Nadie se retrasa con el alquiler. ¡Y no le he pedido que diga nada!»'],cliente:[1,'«El nuevo portero es Vero. ¡Vero! Me sube el agua hasta el tercero».']}],
  ['prisco','Prisco se despierta igual que tú. Vete a verlo.','«Prisco era el de enfrente». Se queda callado. «Es quien mejor me conoce, si lo piensas».','«Desayunamos juntos. Al principio no hablábamos. Ahora discutimos sobre el pan. Es una buena manera de empezar el día».',2,{prisco:[1,'«Vero viene a desayunar todos los días. Come como si aún estuviera en la escuela. Me alegro de que viniera».']},'m:prisco']],
 src:'Prisco y Vero existieron: los nombra Marcial. De su vida después de aquel día no se sabe nada; esta parte es inventada.'},
marcial:{q:'Quién ganó, Prisco o Vero',
 t:'«He recitado unos versos sobre Prisco y Vero. Ahora hay que fijarlos para el libro, y mi patrono quiere un vencedor. ¿A quién pongo?»',
 si:[['prisco.ensenar','«Y no me digas que pregunte a Prisco: ya solo habla de cómo caerse».']],
 o:[['prisco','A Prisco. Es más famoso.','«Más famoso y más fácil de rimar». Escribe, y tuerce la boca.','«Puse a Prisco. Lo leí en una cena y Vero estaba en la puerta. No leí la segunda parte».',-1,{vero:[-1,'«En una cena han leído que ganó Prisco. Yo estaba allí. En las dos partes: en la cena y en la arena».'],prisco:[-1,'«Hay un poema que dice que gané. No gané. Díselo a quien se lo haya contado al poeta».']}],
  ['nada','A nadie. Ya se ha hablado bastante de eso.','«¿Y de qué ceno?» Aparta la tablilla de mala gana.','«Lo quité del libro. Lo ha escrito otro, y mal. Mi patrono lo recita».',0],
  ['ambos','A los dos. Es lo que pasó.','«Lucharon iguales, se rindieron iguales…» Cuenta sílabas con los dedos. «Dos que pelean y dos que vencen. Eso no lo había visto nadie».','«Tito lo ha hecho copiar. Dos vencedores: es la única vez que he quedado bien con todo el mundo».',2,{prisco:[1,'«Marcial ha escrito que ganamos los dos. Lo llevo en la bolsa. No sé leer, pero me han enseñado dónde está mi nombre».'],vero:[1,'«Hay un poema en el que salgo yo. Dice “los dos”. Me lo sé de memoria».']}]],
 src:'Marcial, Libro de los espectáculos (29 o 31, según la edición): Prisco y Vero lucharon igualados y Tito dio a los dos la palma y la espada de madera.'},
quintiliano:{q:'Venden sus clases sin permiso',
 t:'«Unos alumnos tomaban notas en clase y las han puesto a la venta con mi nombre. Lo han hecho con cariño, sí, y con errores en cada línea».',
 o:[['prohibir','Prohíbe que se vendan.','«¿Con qué ley? Un libro copiado ya no es de nadie». Se quita la tinta de los dedos.','«Las prohibí. Desde entonces se venden el doble».',0,{atrecto:[-1,'«Quintiliano mandó a alguien a pedirme que quitara un libro. ¡A un librero! Dicen que se lo aconsejaste tú».']}],
  ['dejar','Déjalo correr. Que te lean mal es mejor que nada.','«Para un maestro, no». Corrige una coma mientras lo dice.','«Un alumno nuevo me ha citado una regla mía que es falsa. La había aprendido de mis notas».',-1],
  ['escribir','Escribe tú el libro bueno.','«¿Todo? ¿Desde que el niño aprende a hablar?» Mira la pila de tablillas. «Serían años». No lo dice como una queja.','«Llevo tres páginas. Las tres son sobre las nodrizas y cómo le hablan al niño. Empiezo muy al principio, ya lo ves».',2,{atrecto:[1,'«Quintiliano está escribiendo el libro bueno. He dejado un hueco en el estante. Uno grande».'],sulpicia:[1,'«Si Quintiliano se decide a firmar lo suyo, a lo mejor yo también. Has empezado algo, me parece».']}]],
 src:'Lo cuenta él mismo en el prólogo de la Institución oratoria, que publicará unos quince años después: sus alumnos hicieron circular dos cursos suyos con demasiado entusiasmo.'},
atrecto:{q:'Unos versos que quizá no sean de Marcial',
 t:'«Me traen un rollo de versos y dicen que son de Marcial. Si lo son, vendo cincuenta copias. Si no lo son, me quedo sin clientes y sin Marcial».',
 si:[['quintiliano.escribir','«Con lo de Quintiliano ya aprendí una cosa: el nombre de fuera no siempre es el de dentro».']],
 o:[['vender','Véndelos con su nombre. Son buenos.','«Buenos son. Más limpios que los suyos, incluso. Eso debería preocuparme».','«Vino Marcial. Leyó dos versos en voz alta, delante de todos, y dijo: “Este señor escribe mejor que yo: es más aburrido”».',-1,{marcial:[-1,'«Atrecto vendió versos ajenos con mi nombre. Y malos. Que me roben lo entiendo; que me regalen, no».']}],
  ['sinnombre','Véndelos sin nombre.','«Un libro sin nombre es un hijo sin padre». Los pone abajo del todo.','«He vendido dos. Los compró la misma persona. Creo que era el autor».',0],
  ['preguntar','Pregunta a Marcial. Vive a cuatro calles.','«¿Preguntarle al autor?» Se ríe. «En este oficio no se hace nunca. Voy ahora mismo».','«Tres eran suyos y nueve no. Marcial me los señaló con el dedo, uno por uno. Desde entonces me trae él los rollos».',2,{marcial:[1,'«Atrecto vino a preguntarme qué versos eran míos. ¡Un librero que pregunta! Pienso poner su tienda en un poema, con la dirección».'],sulpicia:[1,'«Atrecto lleva los versos al autor antes de copiarlos. Eso cambia las cosas. ¿Es verdad que se lo dijiste tú?»']},'m:marcial']],
 src:'Marcial dará en un poema la dirección de la tienda de Atrecto, en el Argileto (I 117), y se quejará de quienes leen como suyos los versos de otro (I 29 y 52).'},
sulpicia:{q:'Firmar o no sus versos',
 t:'«Mis versos corren de mano en mano, entre gente de confianza. Atrecto me propone venderlos en su tienda, con mi nombre en la puerta. Hay quien dice que una mujer decente no hace eso, y menos con versos de amor».',
 si:[['atrecto.preguntar','«Atrecto enseña la copia al autor antes de venderla. Eso me tranquiliza».']],
 o:[['caja','Que sigan solo entre la gente de confianza.','«Entre nosotros, sí». Acaricia el rollo. «Y dentro de cien años, nadie».','«Siguen entre nosotros. Ayer releí uno y le cambié una palabra. ¿Para quién la cambio?»',0],
  ['anonimos','Publícalos sin nombre.','«Entonces dirán que son de un hombre. De uno muy sensible». Levanta una ceja.','«Han salido sin nombre. En una cena los elogiaron mucho. Se los atribuyeron a tres hombres distintos».',-1,{atrecto:[0,'«Los versos sin nombre de tu recomendada se venden. Todos preguntan de quién son. Yo miro al techo».']}],
  ['firmar','Fírmalos.','Escribe su nombre arriba, despacio, como quien prueba una pluma nueva. «Sulpicia. No queda mal».','«Los leen casadas y recién casadas. Una me paró en la calle: “¿Eres tú?”. Le dije que sí. Qué frase tan corta».',2,{atrecto:[1,'«Sulpicia. Lo puse en la puerta, con letras rojas. Marcial ha preguntado quién es. Ya no le queda a él sitio en el cartel».'],quintiliano:[1,'«Una de mis lectoras más exigentes ha firmado sus versos. En Roma se habla de eso más que de mis pleitos. Bien».']}]],
 src:'Marcial elogiará a Sulpicia y los versos que escribe para Caleno (X 35 y 38). De toda su obra solo se conservan dos versos. Es una de las poquísimas poetas romanas de las que se sabe algo.'},
medico:{q:'Reclaman a un hombre al que abandonaron',
 t:'«Hace un mes dejaron a un esclavo enfermo en las escaleras del templo, para no pagar su cura. Se llama Filón. Ya está bien. Hoy su amo ha mandado a buscarlo».',
 o:[['devolver','Es suyo. Tienes que devolverlo.','«Lo dejó aquí en la escalera, de noche». Cierra la caja de los instrumentos. «No».','«Filón sigue aquí. No sé si volverás a decirme que lo devuelva. Él te oyó».',-2,{debora:[-1,'«Filón duerme en mi taller. Me ha contado lo que dijiste en la isla. Se lo contó a todos, sin enfadarse. Eso es lo peor».']}],
  ['ocultar','Di que se ha marchado.','«Un médico que miente una vez ya no puede decir “te curarás”». Niega con la cabeza.','«No mentí. Les dije que estaba dentro y que no salía. Fueron a por refuerzos y no volvieron».',0],
  ['ley','El emperador Claudio lo dejó escrito: quien es abandonado en la isla y se cura es libre.','«¡Claudio! Lo sabía mi maestro. Se me había olvidado que la ley también cura». Va a buscar a Filón él mismo.','«Se lo leí al enviado en la puerta. Filón escuchaba detrás. Me pidió que lo leyera otra vez, más despacio».',2,{mercader:[-1,'«Me has costado un contable. La ley de Claudio… Sí, ya sé que es verdad. Eso es lo que me molesta».'],debora:[1,'«El médico me ha mandado a Filón para que duerma en el taller. Dice que tú le recordaste la ley».']},'l:medico']],
 src:'Suetonio, Claudio 25: algunos amos abandonaban a sus esclavos enfermos en la isla de Esculapio, y Claudio ordenó que quedaran libres y no volvieran con ellos si se curaban. Filón y su amo son inventados.'},
mercader:{q:'Abandonó a Filón y quiere que vuelva',
 t:'«Fui yo quien dejó a Filón en la isla. Tosía, y yo tenía un barco por descargar. Yo, que también fui esclavo. No estuvo bien. Llevaba mis cuentas y nadie las lleva como él. ¿Qué hago?»',
 si:[['medico.ley','«El médico me ha leído la ley. Filón es libre. Lo que me pesa es que haya tenido que leérmela».']],
 o:[['obligar','Reclámalo ante el pretor.','«Podría intentarlo». Mira el suelo. «Y tendría que explicar lo de la escalera».','«Fui al pretor. Me preguntó dónde lo había dejado. Salí de allí sin decir nada más».',-2,{medico:[-1,'«El amo de Filón ha ido al pretor. Dicen que se lo aconsejaste tú. No lo esperaba».'],debora:[-1,'«Filón ha pasado dos noches sin dormir, por lo del pretor. Me han dicho de dónde salió la idea».']}],
  ['dinero','Mándale dinero y olvídalo.','«Eso es fácil». Lo dice como si fuera un defecto.','«Mandé el dinero. Me lo devolvió, contado y con recibo. Es su letra».',0,{debora:[0,'«Llegó una bolsa para Filón. La contó, escribió un recibo y la devolvió. Nunca había visto a nadie tan orgulloso y tan sin manto».']}],
  ['contratar','Pídele perdón y ofrécele un sueldo, como a cualquier hombre libre.','«¿Perdón? ¿Yo a él?» Da dos vueltas por el muelle. «Nunca lo he hecho. ¿Cómo se empieza?»','«Me hizo esperar. Luego puso él las condiciones: sueldo, tardes libres y que le llame por su nombre. Todas justas».',2,{medico:[1,'«El amo de Filón vino a la isla y le pidió perdón. En las mismas escaleras. En treinta años no había visto nada parecido».'],debora:[1,'«Filón trabaja otra vez en el Emporio, pero vuelve cantando. Le pagan. ¡Le pagan!»']}]],
 src:'Claudio 25. Un antiguo esclavo podía seguir trabajando para la misma casa, ya como liberto y a sueldo. La historia de Filón es inventada.'},
debora:{q:'Una vecina no puede pagar el impuesto',
 t:'«Ha llegado el cobrador. Desde la guerra, los judíos de todo el Imperio pagamos dos dracmas al año para Júpiter Capitolino. Es lo que antes mandábamos a nuestro Templo. Mi vecina no las tiene este año».',
 si:[['mercader.contratar','«Filón, que ya cobra un sueldo, ha puesto la primera moneda. Falta el resto».']],
 o:[['negar','Que diga que no es judía.','«¿Y el sábado que viene qué dirá?» No levanta la voz. «Eso cuesta más que dos dracmas».','«Mi vecina pagó. Tarde, y con la cabeza alta».',-2],
  ['juntos','Pagadlo entre todos los del taller.','«Entre todos sale a muy poco. Lo difícil será que ella lo acepte». Ya está contando.','«Le dijimos que era un adelanto por una tela. Está tejiendo la tela más bonita que he visto».',2,{medico:[1,'«En el Trastévere han reunido entre todos el impuesto de una vecina. Yo puse un as. Me dijeron que preguntara por ti».']}],
  ['plazo','Que Filón escriba una carta pidiendo un plazo. Sabe de cuentas y de leyes.','«Filón sabe cómo hablan los que cobran. Trabajó para uno». Lo llama desde la puerta.','«¡Han dado tres meses! El cobrador dijo que nunca había recibido una petición con las sumas bien hechas».',2,{mercader:[1,'«Filón escribe cartas para medio Trastévere. Me ha pedido una tarde libre más para eso. ¿Cómo le digo que no?»'],medico:[1,'«Filón ha conseguido un plazo para una vecina. El hombre de la escalera, escribiendo a los del tesoro. Me has alegrado el mes».']},'d:medico.ley']],
 src:'Josefo (Guerra de los judíos VII 6) cuenta que Vespasiano impuso a todos los judíos dos dracmas al año para el Capitolio, lo mismo que antes pagaban al Templo de Jerusalén.'},
arria:{q:'Le piden prestado un libro peligroso',
 t:'«Mi marido, Trásea, murió por no callar ante Nerón. Dejó escrita una vida de Catón. Un joven senador me la pide para copiarla. Con Tito se respira mejor, pero los emperadores cambian».',
 o:[['quemar','Deshazte de él. Es peligroso.','Te mira mucho rato. «Eso es exactamente lo que querían ellos».','«El libro sigue en su sitio. No hablemos de fuego en esta casa».',-2,{musonio:[-1,'«Arria me ha contado un consejo que le dieron sobre el libro de Trásea. No me dijo de quién era. Me miró, y lo supe».']}],
  ['guardar','Guárdalo. Ya habrá tiempos mejores.','«Eso decíamos con Nerón. Y con Vespasiano». Vuelve a poner el rollo en su sitio.','«Está guardado. Solo hay uno. Cuando llueve, me levanto a mirar el techo».',0],
  ['copiar','Que lo copie. Dos libros son más difíciles de perder que uno.','«Uno en mi casa y otro en la suya…» Desata la cinta con cuidado. «Trásea se habría reído: Catón, por duplicado».','«El joven lo copió aquí, en esta mesa, en once tardes. Al acabar no dijo nada. Se puso de pie».',2,{musonio:[1,'«Hay una copia más de la vida de Catón. Yo he vivido dos destierros y sé lo que vale una copia. Bien hecho».'],epicteto:[1,'«He leído unas líneas de un libro que hasta hace poco no leía nadie. No preguntaré cómo ha llegado aquí. Gracias».']}]],
 src:'Trásea Peto fue condenado con Nerón en el 66 (Tácito, Anales XVI). Plutarco usará su vida de Catón. Plinio el Joven contará el valor de las mujeres de esta familia y sus destierros (Cartas III 11 y 16, VII 19).'},
musonio:{q:'Un padre no quiere que su hija aprenda filosofía',
 t:'«Un padre está furioso: su hija viene a escucharme. Dice que la filosofía vuelve a las mujeres respondonas y que el telar no espera».',
 o:[['fuera','Dile a ella que no venga. Es su padre.','«Entonces tendría que echar también a los hijos». No le ha gustado.','«Ella no viene. Su hermano sí, y se duerme».',-1,{arria:[-2,'«En la escuela de Musonio falta una muchacha. Dicen que le aconsejaste echarla. En mi casa las mujeres leemos; te lo digo por si vuelves».']}],
  ['padre','Que venga también el padre, y que escuche.','«¿Sentarlo ahí, al lado de ella?» Se frota las manos. «Hoy tocaba hablar de la paciencia. Perfecto».','«El padre vino a protestar y se quedó hasta el final. Ha vuelto tres veces. La que pregunta es ella; el que toma notas es él».',2,{arria:[1,'«Musonio tiene a un padre y a una hija en el mismo banco. Me han dicho que fue idea tuya. Trásea lo habría aprobado».'],epicteto:[1,'«Hay un padre nuevo en clase. Resopla mucho. Ayer resopló menos».']}],
  ['arria','Háblale de Arria. Que vea lo que vale una mujer con esas ideas.','«Con ese nombre se calla cualquiera en Roma». Asiente despacio. «Iremos los tres a verla».','«Arria habló con el padre un cuarto de hora. Él salió sin decir palabra. Al día siguiente trajo a sus dos hijas».',2,{arria:[1,'«Me trajiste a un padre enfadado. Se fue pensando. Es lo mejor que se le puede hacer a un padre».']},'m:arria']],
 src:'De Musonio se conservan resúmenes de sus clases. En dos de ellos (3 y 4) defiende que las mujeres estudien filosofía y que hijas e hijos reciban la misma educación.'},
epicteto:{q:'Le han robado la lámpara',
 t:'«Me han robado la lámpara. Era de hierro. Oí un ruido, bajé y ya no estaba». No parece muy enfadado, pero mira el hueco.',
 o:[['buscar','Vamos a buscar al ladrón.','«¿Y si lo encontramos? Él tendrá una lámpara y yo habré perdido también la tarde».','«No lo busqué. He pensado en él, eso sí. Por una lámpara se ha hecho ladrón. Le ha salido cara».',0],
  ['vigilar','Quédate despierto esta noche, por si vuelve.','«El ladrón ya me ganó en eso: él estaba despierto y yo no».','«Vigilé una noche. Al alba tenía sueño y seguía sin lámpara».',-1],
  ['barro','Compra una de barro. Esa no la querrá nadie.','Se echa a reír. «Eso. Solo se puede perder lo que se tiene. Mañana, una de barro».','«Esta es la de barro. Alumbra lo mismo. Duermo mucho mejor».',2,{musonio:[1,'«Epicteto ha cambiado el hierro por barro y duerme mejor. Lo cuento en clase desde hace días. ¿Fue idea tuya o suya?»'],arria:[0,'«Un esclavo que se ríe cuando le roban. Dile a Epicteto que venga cuando quiera. Le daré aceite para su lámpara».']}]],
 src:'Epicteto contará esta historia ya mayor, con la lámpara de hierro y la de barro (Disertaciones I 18). Aquí le ocurre de joven, en Roma: es una licencia.'}};
// ---------------------------------------------------------------- estado y opinión
function prmZ(){if(!state.prm||typeof state.prm!=='object')state.prm={};const z=state.prm;for(const k of['d','re','oid','ex','fin'])if(!z[k]||typeof z[k]!=='object')z[k]={};return z;}
function prmOn(){return PRM.on&&!!state&&!!PRM_H[MODE];}
function prmHilo(id){const H=PRM_H[MODE];for(const k in H)if(H[k].ids.includes(id))return k;return null;}
function prmIs(id){return prmOn()&&!!PRM_P[id]&&!!prmHilo(id);}
function prmIds(){const r=[];for(const k in PRM_H[MODE])r.push(...PRM_H[MODE][k].ids);return r;}
function prmOf(id){const k=prmZ().d[id];return k?PRM_P[id].o.find(o=>o[0]===k)||null:null;}
function prmN(id){const n=NPCS.find(q=>q.id===id);return n?n.name:id;}
// lo que ha llegado a oídos de esta persona: [clave, cuánto, frase]
function prmNews(id){const L=[],z=prmZ();
  for(const a of prmIds()){const o=prmOf(a);if(o&&o[5]&&o[5][id])L.push([a+'.'+o[0]+'>'+id,o[5][id][0],o[5][id][1]]);}
  const V=PRM_P[id].vo;if(V){let v=null;try{v=(cqz().votes||{})[V[0]];}catch(e){}if(v&&V[1][v])L.push(['voto.'+V[0]+'.'+v+'>'+id,V[1][v][0],V[1][v][1]]);}
  if(id==='atrecto'||id==='quintiliano')try{if(state.gmi&&state.gmi.st===5)L.push(['gmi>'+id,1,id==='atrecto'?'«¿Tú eres quien descubrió las tablas falsas? Entonces sabes lo que cuesta un texto con el nombre cambiado».':'«Has demostrado una falsificación leyendo despacio. Eso es lo que intento enseñar desde hace diez años».']);}catch(e){}
  return L;}
function prmOp(id){const o=prmOf(id),z=prmZ();let n=o?o[4]:0;for(const q of prmNews(id))n+=q[1];if(z.ex[id])n+=1;if(z.re[id])n+=1;return Math.max(-3,Math.min(3,n));}
function prmMood(n){return n<=-2?'Desconfía de ti':n===-1?'Tiene dudas sobre ti':n===0?'Te conoce':n===1?'Te aprecia':'Confía en ti';}
function prmReq(r){if(!r)return true;const k=r.slice(2);return r[0]==='m'?!!state.seen['m:'+k]:r[0]==='l'?(state.lessons||[]).includes(k):r[0]==='d'?prmZ().d[k.split('.')[0]]===k.split('.')[1]:true;}
function prmReqTx(r){const k=r.slice(2).split('.')[0];return r[0]==='m'?'habla antes con '+prmN(k):r[0]==='l'?'aprende antes lo que enseña '+prmN(k):'mira antes si puedes ayudar a '+prmN(k);}
function prmPrize(k,n){const z=prmZ();z.pr=z.pr||{};z.pr[k]=(z.pr[k]||0)+n;}
// ---------------------------------------------------------------- la conversación
function prmHello(id,first){const z=prmZ(),news=prmNews(id).filter(q=>!z.oid[q[0]]);
  if(news.length){const q=news[news.length-1];z.oid[q[0]]=1;save();return q[2];}
  if(first)return null;const o=prmOf(id);return o?(z.re[id]?'«Volviste para decirme que lo habías pensado mejor. Eso no lo hace casi nadie». ':'')+o[3]:null;}
// lbr: el nivel de lectura breve (148) no recorta estos textos; sin la segunda mitad no se entiende el problema
function prmBody(h){$('dBody').innerHTML=h;$('dBody').querySelectorAll('p').forEach(p=>p.dataset.lbr='1');$('dBody').scrollTop=0;}
function prmBtns(L){const o=$('dOpts');o.innerHTML='';L.forEach(([t,fn,dis],i)=>{const b=document.createElement('button');b.className='quiz';b.innerHTML='<span class="n">'+(i+1)+'</span><span>'+t+'</span>';b.onclick=fn;o.appendChild(b);});setTimeout(()=>{const b=o.querySelector('button');b&&b.focus({preventScroll:true});},30);}
function prmBack(){prmBody('<p>'+(dlg.n.id&&prmOp(dlg.n.id)>=2?'«Pregunta lo que quieras. Para ti tengo tiempo».':'Pregunta lo que quieras.')+'</p>');renderOpts();}
function prmTalk(n,re){const id=n.id,P=PRM_P[id],z=prmZ();
  if(!re&&prmOp(id)<=-2){prmBody('<p>'+n.name+' se cruza de brazos. «He oído lo que vas aconsejando por ahí. A ti prefiero no contarte lo mío».</p>');
    prmBtns([['Me equivoqué. Quería ayudar y no lo pensé bastante.',()=>{z.ex[id]=1;save();nlog('memoria_explica',id);prmBody('<p>Tarda en contestar. «Bueno. Equivocarse lo hace cualquiera. Decirlo, no». Te hace sitio a su lado.</p>');prmBtns([['¿Qué te preocupa?',()=>prmAsk(n,re)],['Seguir hablando',prmBack]]);}],['Como quieras.',prmBack]]);return;}
  prmAsk(n,re);}
function prmAsk(n,re){const id=n.id,P=PRM_P[id],z=prmZ(),old=z.d[id],B=[],no=[];
  for(const o of P.o){if(re&&o[0]===old)continue;if(!prmReq(o[6])){no.push(prmReqTx(o[6]));continue;}B.push([(o[6]?'📜 ':'')+o[1],()=>prmPick(n,o,re)]);}
  const ex=(P.si||[]).filter(s=>{const[a,k]=s[0].split('.');return z.d[a]===k;}).map(s=>'<p>'+s[1]+'</p>').join('');
  B.push(['Déjame pensarlo.',prmBack]);
  prmBody((re?'<p>«¿Lo has pensado mejor? Te escucho».</p>':'')+'<p>'+P.t+'</p>'+ex+(no.length?'<p class="sub" style="opacity:.75">📜 Se te ocurriría algo más si supieras más: '+no.join('; ')+'.</p>':''));prmBtns(B);}
function prmPick(n,o,re){const id=n.id,z=prmZ(),h=prmHilo(id);z.d[id]=o[0];if(re)z.re[id]=1;
  if(!re){if(o[4]>0)prmPrize('kl',1);if(o[6])prmPrize('so',1);}
  try{nlog('memoria',id+' · '+o[0]+(re?' (cambia de consejo)':''));}catch(e){}save();try{sfxChime();}catch(e){}
  const to=Object.keys(o[5]||{}).filter(k=>o[5][k][1]).map(prmN);
  prmBody('<p>'+o[2]+'</p>'+(to.length?'<p class="sub">Esto llegará a oídos de '+to.join(' y de ')+'.</p>':'')+'<p class="sub" style="opacity:.72;font-size:.84rem;margin-top:6px">'+PRM_P[id].src+'</p>');
  prmBtns([['Seguir hablando',prmBack],['Despedirse',()=>closeDialog()]]);
  if(!z.fin[h]&&PRM_H[MODE][h].ids.every(k=>z.d[k]))z.end=h;}
function prmGood(h){return PRM_H[MODE][h].ids.reduce((s,k)=>s+(prmOf(k)?prmOf(k)[4]:0),0)>=4;}
function prmEnd(h){const z=prmZ(),H=PRM_H[MODE][h],ok=prmGood(h);z.end=null;z.fin[h]=1;prmPrize('kl',ok?2:1);if(ok)prmPrize('lo',1);save();nlog('memoria_hilo',h+(ok?' · bien':' · a medias'));
  vmS('❧',H.t,'lo que fue de ellos','<p>'+(ok?H.ok:H.no)+'</p><p class="sub">'+(ok?'Las tres personas de esta historia se acordarán de ti.':'Si vuelves a hablar con ellas, puedes decirles que lo has pensado mejor.')+' La tienes en Esc → «Gente que te recuerda».</p>',[['Ver a todos',()=>{closeDialog();setTimeout(prmBook,80);}],vmBye]);}
// ---------------------------------------------------------------- la lista: Esc → Gente que te recuerda
function prmBook(){const z=prmZ(),H=PRM_H[MODE],N=prmIds().length,D=prmIds().filter(k=>z.d[k]).length;
  let h='<p>'+(MODE==='roma'?'En Roma':'En Atenas')+' hay quince personas con un problema propio, repartidas en cinco historias. Lo que aconsejas a una llega a las otras. Has ayudado, bien o mal, a <b>'+D+' de '+N+'</b>.</p>';
  for(const k in H){const T=H[k],nd=T.ids.filter(i=>z.d[i]).length;
    h+='<section style="margin:18px 0;padding:12px 14px;border:1px solid rgba(217,135,74,.35);border-radius:10px"><h3 style="margin:0 0 8px">'+(nd?T.t:'Una historia sin empezar')+' <span style="opacity:.65;font-weight:400">'+nd+' de 3</span></h3>';
    for(const id of T.ids){const n=NPCS.find(q=>q.id===id);if(!n)continue;const met=!!state.seen['m:'+id],o=prmOf(id),has=npcObjs.some(q=>q.data===n);
      h+='<div style="padding:8px 0;border-top:1px solid rgba(255,255,255,.1)"><b>'+n.name+'</b> <span style="opacity:.75">· '+(met||prmNews(id).length?prmMood(prmOp(id)):'Sin conocer')+'</span>'+(has&&!o?' <button data-prm="'+id+'" style="float:right;font:inherit;font-size:.92em;padding:4px 12px;border-radius:8px;border:1px solid #d9874a;background:transparent;color:#f0c890;cursor:pointer">Señalar</button>':'')+
        '<div style="opacity:.85;margin-top:3px">'+(o?'<i>'+PRM_P[id].q+'.</i> Le dijiste: «'+o[1]+'»':met?'Algo le preocupa. Pregúntale.':n.where+'.')+'</div></div>';}
    if(z.fin[k])h+='<p style="margin:10px 0 0;padding:8px 12px;border-left:3px solid #d9874a">'+(prmGood(k)?T.ok:T.no)+'</p>';h+='</section>';}
  const o=eduOverlay('prmBox','Gente que te recuerda',h);o.setAttribute('role','dialog');o.setAttribute('aria-label','Gente que te recuerda');
  o.querySelectorAll('[data-prm]').forEach(b=>b.onclick=()=>{const id=b.dataset.prm,q=npcObjs.find(q=>q.data.id===id);if(!q)return;PRM.bk={id,x:q.x,z:q.z};qjBeacon('prm',q.x,q.z,0x6fae5a);o.querySelector('.eduX').click();const m=Math.round(Math.hypot(q.x-player.x,q.z-player.z));toast('<span class="label">'+prmN(id)+'</span><br>'+NPCS.find(n=>n.id===id).where+'. Una luz verde te indica dónde, a unos '+m+' pasos.');});}
function prmHas(){if(!prmOn())return false;const z=prmZ();return Object.keys(z.d).length>0||prmIds().some(k=>state.seen['m:'+k]);}
if(PRM.on){
 addEventListener('keydown',e=>{const o=e.code==='Escape'&&$('prmBox');if(!o)return;e.preventDefault();e.stopImmediatePropagation();o.querySelector('.eduX').click();},true);
 {const f=gmDo;gmDo=function(k){if(k==='gente15'){try{gmClose();}catch(e){}setTimeout(prmBook,80);return;}return f.apply(this,arguments);};}
 // al abrir: quien te conoce te lo recuerda en vez de presentarse otra vez
 {const f=openDialog;openDialog=function(n){const first=!!(state&&n&&n.id&&!state.seen['m:'+n.id]),r=f.apply(this,arguments);
   try{if(n&&prmIs(n.id)&&dlg&&dlg.n===n&&ui==='dialog'){const t=prmHello(n.id,first),b=$('dBody'),p=b&&b.querySelector('p');
     if(t){if(!first&&p)p.innerHTML=t;else b.insertAdjacentHTML('beforeend','<p>'+t+'</p>');}
     else if(!prmZ().d[n.id])b.insertAdjacentHTML('beforeend','<p class="sub">Parece que algo le preocupa.</p>');
     if(PRM.bk&&PRM.bk.id===n.id){PRM.bk=null;qjBeaconOff('prm');}}}catch(e){PRM.err=String(e&&e.message||e).slice(0,120);}
   return r;};}
 // la opción, la primera de la lista
 {const f=renderOpts;renderOpts=function(){const r=f.apply(this,arguments);
   try{const n=dlg&&dlg.n;if(n&&prmIs(n.id)){const z=prmZ(),o=prmOf(n.id),can=!o||(o[4]<=0&&!z.re[n.id]);
     if(can){const L=$('dOpts'),b=document.createElement('button');b.className='quiz';b.innerHTML='<span class="n">1</span><span>'+(o?'He pensado mejor lo que te dije':'¿Te preocupa algo?')+'</span>';b.onclick=()=>prmTalk(n,!!o);L.insertBefore(b,L.firstChild);
       [...L.querySelectorAll('button')].forEach((c,i)=>{const s=c.querySelector('.n');if(s&&/^\d+$/.test(s.textContent))s.textContent=i<9?i+1:'·';});}}}catch(e){PRM.err=String(e&&e.message||e).slice(0,120);}
   return r;};}
 gfHook('507_treinta_con_memoria',()=>{const n=performance.now();if(n-PRM.t<1200)return;PRM.t=n;if(ui!=='play'||!prmOn())return;const z=state.prm;
   if(PRM.bk&&Math.hypot(PRM.bk.x-player.x,PRM.bk.z-player.z)<4){PRM.bk=null;qjBeaconOff('prm');}
   if(!z)return;if(z.end&&$('dialog').hidden&&!($('lvup')&&!$('lvup').hidden)){prmEnd(z.end);return;}
   if(z.pr){if(PRM.pw!==z.pr){PRM.pw=z.pr;return;}const L=z.pr;z.pr=null;PRM.pw=null;for(const k in L)try{qAdd(k,L[k],'La gente se acuerda de ti.');}catch(e){}save();}});}
function prmReport(){if(!PRM.on)return 'Gente con memoria: apagado (?prm=0)';if(!prmOn())return 'Gente con memoria: sin partida';const z=prmZ();return 'Gente con memoria: '+Object.keys(z.d).length+'/'+prmIds().length+' decisiones · '+Object.keys(z.fin).length+'/5 hilos · '+prmIds().filter(id=>npcObjs.some(q=>q.data.id===id)).length+' presentes'+(PRM.err?' · error: '+PRM.err:'');}
