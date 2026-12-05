// ============================================================ ASOCIACIONES DE JÓVENES Y DEVOTOS (5/12)
// Idea de partida: los «collegia iuvenum» de Roma se parecen a las hermandades universitarias. Pero no había varios colegios de
// jóvenes especializados que compitieran en la misma ciudad: solía haber uno por ciudad, y lo conocemos sobre todo por inscripciones
// de los municipios de Italia y de las provincias (M. Jaczynowska 1978; P. Ginestet 1991). La especialización sí existía en otras
// asociaciones: de culto (los cultores de un dios), de oficio, o en los círculos de amigos de un patrón culto.
// Por eso el juego no inventa «hermandades», sino tres o cuatro asociaciones de tipos reales, compatibles entre sí:
//   ROMA   · Iuvenes del Campo de Marte (deporte) · Cultores de Silvano (naturaleza) · Lectores de Plinio (mitos y avistamientos)
//   ATENAS · Los del Cinosarges (deporte) · Devotos de Pan y las Ninfas (naturaleza) · La Academia (mitos) · Los Cacodemonistas (club)
// Cada una: ingreso (a veces con cuota), tres rangos, misiones en grupo (los compañeros caminan contigo), una ventaja por rango,
// un certamen cada cuatro días y una ficha que separa lo histórico de lo simplificado.
// Avistamientos: los antiguos contaban que habían visto tritones, fénix o huesos de gigantes. El juego te lleva al sitio con tus
// compañeros, la criatura aparece como la imaginaban (como en las esferas de sueño) y después llega la explicación probable.
const ASO={act:null,comp:[],app:null,t:0,raceT0:0};
function asoz(){const z=jpz();if(!z.as||typeof z.as!=='object')z.as={m:{},done:{},sight:{},cert:{},act:null};return z.as;}
function asRo(){return jpRO();}
function asFem(){try{return state.pj&&state.pj.g==='f';}catch(e){return false;}}
function asPl(id){return (typeof PLACES!=='undefined'?PLACES:[]).find(p=>p.id===id);}
const AS_LIC='<p class="muted"><b>Licencia del juego:</b> esta asociación era solo de varones. Como tu personaje es mujer, el juego te deja entrar igualmente; en la realidad no habría podido.</p>';
// q: [pregunta, [opciones], índice correcto, explicación]
const AS_DEF={roma:[
 {id:'iuv',n:'Iuvenes del Campo de Marte',g:'🏇',kind:'deporte',at:'ro_saepta',dx:-30,dz:20,who:'Publio, magister de los iuvenes',look:{tunic:'#a83a2a'},male:1,fee:20,
  ranks:['Tiro (recluta)','Iuvenis','Magister iuvenum'],perk:['Corres un 5 % más deprisa.','Corres un 10 % más deprisa.'],
  hist:'<p>Desde Augusto, en muchas ciudades de Italia y de las provincias, los hijos de las familias acomodadas se agrupaban en asociaciones de jóvenes (<i>iuvenes</i>): hacían ejercicio, montaban a caballo, organizaban juegos propios, tenían un dios protector, un patrono rico y cargos (<i>magister</i>, <i>curator</i>). En Mactaris (Túnez) se conserva su sede.</p><p>En la ciudad de Roma lo equivalente era la juventud del orden ecuestre: el desfile anual de los caballeros, el «juego de Troya» de los chicos nobles a caballo y el título de «príncipe de la juventud», que en el año 80 tiene Domiciano, el hermano de Tito.</p><p>Estrabón cuenta que en el Campo de Marte la gente joven juega a la pelota, al aro y a la lucha, y monta a caballo (V 3.8).</p>',
  simp:'Simplificación: los colegios de iuvenes se conocen sobre todo fuera de Roma; aquí el juego los reúne en una asociación del Campo de Marte. Las cuotas se inspiran en el reglamento de un colegio de Lanuvio (100 sestercios y un ánfora de vino; CIL XIV 2112), que es del año 136.',
  src:'Estrabón V 3.8; Suetonio, Augusto 38 y 43; Virgilio, Eneida V 545-603; M. Jaczynowska, Les associations de la jeunesse romaine (1978).',
  miss:[{k:'race',t:'Carrera hasta el Tíber',intro:'«Hoy, carrera desde el Campo de Marte hasta el río. Los perezosos se bañan los últimos.» Horacio se burla de un joven que, por amor, ya no se atreve a tocar el Tíber (Odas I 8).',pts:['ro_mausoleo','pons_agripa'],out:'Llegáis sudando al río y os tiráis al agua.'},
   {k:'go',t:'El desfile de los caballeros',to:'ro_castor',intro:'Vamos a ver dónde pasa el desfile de los caballeros, con sus coronas de olivo.',q:['¿Cuándo desfilan cada año los caballeros ante el templo de Cástor?',['El 15 de julio (los idus de julio)','El 1 de enero','En las Saturnales'],0,'Dionisio de Halicarnaso (VI 13) cuenta el desfile de los idus de julio, en recuerdo de la batalla del lago Regilo, cuando los Dióscuros ayudaron a Roma.']},
   {k:'go',t:'El juego de Troya',to:'ro_circo',intro:'En el Circo, a veces, los chicos de las familias nobles hacen el «juego de Troya».',q:['¿Qué es el juego de Troya?',['Escuadrones de muchachos a caballo que hacen figuras','Una obra de teatro sobre Troya','Una carrera de carros de cuatro caballos'],0,'Augusto lo celebraba a menudo con niños de familias nobles (Suetonio, Augusto 43); Virgilio lo describe en Eneida V 545-603.']},
   {k:'race',t:'Vuelta al Circo Máximo',intro:'«Si sois tan rápidos, dad la vuelta al Circo antes de que se acabe el agua del reloj.»',pts:['ro_circo','ro_portuno','ro_hercules','ro_circo'],out:'Llegáis sin aliento. El magister apunta los tiempos en una tablilla de cera.'}],
  cq:[['¿Qué título tiene en el año 80 Domiciano, el hermano de Tito?',['Príncipe de la juventud','Censor perpetuo','Pontífice máximo'],0],['Según Estrabón, ¿a qué juegan los jóvenes en el Campo de Marte?',['A la pelota, al aro y a la lucha','Al ajedrez','Al tiro con arco'],0],['¿Qué dioses ayudaron a Roma en el lago Regilo?',['Cástor y Pólux','Marte y Venus','Jano y Saturno'],0]]},
 {id:'silv',n:'Cultores de Silvano',g:'🌳',kind:'naturaleza',at:'ro_luculo',dx:14,dz:10,who:'Hermes, liberto y jardinero, magister de los cultores',look:{tunic:'#6a7a3a'},male:1,fee:5,
  ranks:['Novicio','Cultor','Magister'],perk:['Cada observación nueva del cuaderno del naturalista te da una moneda.','Además, el magister te dice qué te falta por anotar y dónde.'],
  hist:'<p>Silvano es el dios de los bosques, de los campos, de las lindes y de los jardines. En Roma hay muchísimas inscripciones de asociaciones de sus devotos (<i>cultores Silvani</i>): muchos eran esclavos y libertos, jardineros, guardas de fincas y artesanos. Se reunían junto a un pequeño santuario, a menudo en un jardín, y comían juntos después del sacrificio.</p><p>A Silvano se le ofrecen uvas, espigas, peras y leche (Horacio, Epodos 2.21-22; Epístolas II 1.143). Horacio lo llama «guardián de las lindes».</p>',
  simp:'Simplificación: el nombre del magister es inventado. Catón dice que en un rito a Marte Silvano no podía estar ninguna mujer (Sobre la agricultura 83).',
  src:'P. F. Dorcey, The Cult of Silvanus (1992); Horacio, Epodos 2; Catón, Sobre la agricultura 83.',
  miss:[{k:'nat',t:'Las primeras anotaciones',need:3,to:'ro_luculo',intro:'«Silvano quiere gente que sepa mirar. Anota tres cosas en el cuaderno del naturalista y vuelve.»',q:['¿Qué se le suele ofrecer a Silvano?',['Uvas, espigas y leche','Sangre de gladiador','Monedas de oro'],0,'Ofrendas de campo: Horacio, Epodos 2.21-22 y Epístolas II 1.143.']},
   {k:'go',t:'La higuera de los gemelos',to:'ro_lupercal',intro:'Vamos al Lupercal, donde según la leyenda la loba encontró a los gemelos bajo un árbol.',q:['¿Qué árbol era la «Ruminal»?',['Una higuera','Un olivo','Un pino'],0,'La higuera Ruminal (Livio I 4; Plinio, Historia natural XV 77).']},
   {k:'go',t:'Las lindes',to:'granja',intro:'Una finca de la vía Apia: el dueño ha llamado a los cultores para bendecir los mojones.',q:['¿Por qué Horacio llama a Silvano «guardián»?',['Porque protege las lindes de las fincas','Porque vigila las puertas de Roma','Porque cuida los tesoros'],0,'«Silvane, tutor finium» (Horacio, Epodos 2.22).']},
   {k:'nat',t:'El cuaderno lleno',need:8,to:'ro_mecenas',intro:'«Con ocho anotaciones ya puedes enseñar a los nuevos. Te espero en los jardines de Mecenas.»',q:['¿Quiénes eran muchos de los cultores de Silvano?',['Esclavos, libertos y jardineros','Senadores','Sacerdotes egipcios'],0,'Lo muestran las inscripciones de sus asociaciones (Dorcey 1992).']}],
  cq:[['¿De qué es dios Silvano?',['De los bosques, los campos y las lindes','Del mar','De la guerra'],0],['¿Qué ofrenda NO es de Silvano?',['Un toro blanco','Uvas','Leche'],0],['¿Dónde se reunían a menudo sus devotos?',['Junto a un santuario en un jardín','En el Senado','En el anfiteatro'],0]]},
 {id:'cur',n:'Lectores de Plinio',g:'📜',kind:'mitos',at:'ro_paz',dx:16,dz:-12,who:'Gayo, lector de la Historia natural',look:{toga:true},fee:0,
  ranks:['Oyente','Amigo (amicus)','Compañero de lecturas'],perk:['Sabes hacia dónde queda la esfera de sueño más cercana sin soñar.','Cada sueño nuevo te da además una moneda.'],
  hist:'<p>Plinio el Viejo publicó la <i>Historia natural</i> en el 77 y murió el año pasado, en la erupción del Vesubio. Su sobrino cuenta que leía hasta comiendo y que un esclavo le leía en voz alta mientras él anotaba (Plinio el Joven, Cartas III 5).</p><p>Plinio recoge avistamientos de tritones y nereidas, huesos de monstruos y aves fabulosas, a veces creyéndolos y a veces no. Los romanos cultos se reunían en círculos de amigos (<i>amici</i>) alrededor de un patrón, para leer y discutir.</p><p>Os reunís en el templo de la Paz, inaugurado por Vespasiano en el 75, con biblioteca y obras de arte (Plinio lo cuenta entre los edificios más bellos del mundo, XXXVI 102).</p>',
  simp:'Simplificación: no era un colegio con estatutos, sino un círculo de amigos; Gayo es un personaje inventado.',
  src:'Plinio, Historia natural VII, IX, X y XXXVI; Plinio el Joven, Cartas III 5; A. Mayor, The First Fossil Hunters (2000).',
  miss:[{k:'sight',id:'triton',t:'El tritón de Olisipo',to:'ro_isla',em:'🧜',intro:'Un marinero jura que vio en el río un hombre con cola de pez tocando una caracola. Gayo lee en voz alta a Plinio: «Una embajada de Olisipo vino a decir a Tiberio que se había visto y oído en una cueva un tritón tocando una caracola».',
     anc:'Plinio, Historia natural IX 9-10: tritones y nereidas en la costa de Lusitania y de la Galia.',exp:'Probablemente focas monje, que entonces vivían en las cuevas de las costas del Mediterráneo y del Atlántico. Vistas de lejos, con la cabeza fuera del agua, parecen casi humanas.'},
   {k:'sight',id:'ballena',t:'El monstruo de Andrómeda',to:'ro_emporio',em:'🐋',intro:'En el Emporio descargan unos huesos enormes. Gayo recuerda que Marco Escauro trajo de Jope a Roma los huesos del monstruo al que iban a entregar a Andrómeda.',
     anc:'Plinio IX 11: huesos de cuarenta pies, costillas más altas que un elefante indio y una columna de un pie y medio de grosor, expuestos en el 58 a.C.',exp:'El esqueleto de una ballena varada. Para quien nunca ha visto una, unos huesos así solo pueden ser de un monstruo.'},
   {k:'sight',id:'hipocentauro',t:'El hipocentauro en miel',to:'ro_palatino',em:'🐎',intro:'Un viejo esclavo de palacio dice que en tiempos de Claudio guardaban aquí un centauro conservado en miel.',
     anc:'Plinio VII 35: un hipocentauro nacido en Tesalia, traído de Egipto a Claudio en miel. Plinio dice que lo vio con sus propios ojos.',exp:'No lo sabemos. Pudo ser un animal malformado, o un montaje de partes de animales: había quien fabricaba «prodigios» para venderlos a los ricos.'},
   {k:'sight',id:'fenix',t:'El fénix del comicio',to:'ro_curia',em:'🔥',intro:'Junto a la Curia, Gayo te enseña dónde expusieron un fénix en el año 47, en tiempos de Claudio.',
     anc:'Plinio X 5: un fénix traído a Roma y expuesto en el comicio, y anotado en las actas, «aunque nadie duda de que era falso». Tácito habla de otro visto en Egipto en el 34 (Anales VI 28).',exp:'Un ave exótica disfrazada, quizá un faisán dorado. El propio Plinio no se lo creía.'},
   {k:'sight',id:'gigantes',t:'Los huesos de los gigantes',to:'ro_mecenas',em:'🦴',intro:'En los jardines de Mecenas, un coleccionista enseña un fémur del tamaño de un hombre: «De un gigante, como los de Capri».',
     anc:'Suetonio, Augusto 72: en su villa de Capri, Augusto guardaba huesos enormes de animales, «que llaman huesos de gigantes». Plinio cuenta que un terremoto en Creta dejó al descubierto un cuerpo de 46 codos (VII 73).',exp:'Fósiles de animales gigantes de hace decenas de miles de años, como mamuts o elefantes enanos de las islas. Lo estudia Adrienne Mayor en The First Fossil Hunters.'}],
  cq:[['¿Cuándo murió Plinio el Viejo?',['El año pasado, en la erupción del Vesubio','Hace cincuenta años','Aún vive'],0],['Según Plinio, ¿qué opinaban todos del fénix del comicio?',['Que era falso','Que era auténtico','Que era un pavo'],0],['¿Qué eran probablemente los «huesos de gigantes»?',['Fósiles de animales antiguos','Estatuas rotas','Huesos de gladiadores'],0]]}],
 atenas:[
 {id:'cin',n:'Los del Cinosarges',g:'🏃',kind:'deporte',at:'cinosarges',dx:12,dz:-10,who:'Lisicles, que entrena en el Cinosarges',look:{short:true,chiton:'#c8b898'},male:1,fee:0,
  ranks:['Recién llegado','Habitual del gimnasio','Ejemplo de la palestra'],perk:['Corres un 5 % más deprisa.','Corres un 10 % más deprisa.'],
  hist:'<p>El Cinosarges es un gimnasio de Heracles fuera de las murallas. Allí se ejercitaban los «bastardos» (<i>nothoi</i>), hijos de padre ateniense y madre extranjera (Plutarco, Temístocles 1), y allí enseña estos años Antístenes, el discípulo de Sócrates (Diógenes Laercio VI 13). Por eso es el gimnasio donde mejor puede entrar un forastero.</p><p>En las fiestas se corren carreras de antorchas por relevos entre las tribus; un ciudadano rico, el gimnasiarca, paga el entrenamiento (Lisias 21.3).</p>',
  simp:'Simplificación: no había una «asociación» con ese nombre; eran los habituales del gimnasio. Lisicles es inventado.',
  src:'Plutarco, Temístocles 1; Diógenes Laercio VI 13; Lisias 21.3; Heródoto VIII 98 (las carreras de relevos).',
  miss:[{k:'race',t:'Carrera junto al Iliso',intro:'«Hasta el Olimpieion y vuelta por el río. ¡Venga!»',pts:['olimpieion','iliso'],out:'Os refrescáis los pies en el Iliso.'},
   {k:'go',t:'La carrera de antorchas',to:'academia',intro:'Vamos a la Academia: de allí sale la carrera de antorchas.',q:['¿Dónde empieza la carrera de antorchas?',['En un altar de la Academia','En el Pireo','En la Acrópolis'],0,'Salía de un altar de la Academia (de Eros según Plutarco, Solón 1; de Prometeo según Pausanias I 30.2, que es posterior).']},
   {k:'race',t:'El relevo de la antorcha',intro:'«Ahora con antorcha: de la Academia al Dípilon y hasta el Pompeion, sin que se apague.»',pts:['academia','dipilon','pompeion'],out:'La antorcha llega encendida: tu tribu imaginaria gana.'},
   {k:'go',t:'Aceite y estrígilo',to:'palestra',intro:'En la palestra os untáis antes de luchar.',q:['¿Con qué se untan los atletas y con qué se limpian después?',['Aceite de oliva y un estrígilo de bronce','Agua y jabón','Ceniza y una esponja'],0,'El aceite, el polvo y la raspa de bronce (estrígilo) aparecen en vasos pintados y en los textos.']}],
  cq:[['¿Quién enseña estos años en el Cinosarges?',['Antístenes','Aristóteles','Pitágoras'],0],['¿Quién paga el entrenamiento de una carrera de antorchas?',['Un ciudadano rico, el gimnasiarca','El rey de Persia','Los atletas'],0],['¿De qué héroe es el Cinosarges?',['Heracles','Teseo','Aquiles'],0]]},
 {id:'pan',n:'Devotos de Pan y las Ninfas',g:'🐐',kind:'naturaleza',at:'iliso',dx:10,dz:12,who:'Filis, devota de las Ninfas',look:{female:true,chiton:'#c8d8b8',himation:'#5a7a4a'},fee:2,
  ranks:['Devoto','Tiasota','Guía de las grutas'],perk:['Cada observación nueva del cuaderno del naturalista te da una moneda.','Además, Filis te dice qué te falta por anotar y dónde.'],
  hist:'<p>Los atenienses daban culto a Pan desde la batalla de Maratón, en una cueva bajo la Acrópolis (Heródoto VI 105), y a las Ninfas junto a fuentes, grutas y ríos, como el Iliso. Había muchos grupos de culto (<i>thiasoi</i>, <i>orgeones</i>), y algunos admitían a extranjeros y a mujeres.</p><p>Un caso real muy parecido al tuyo: Arquedemo, un forastero de Tera, decoró a finales del siglo V una cueva de las Ninfas en el Himeto, en Vari, y dejó inscripciones diciendo que las Ninfas lo habían «poseído».</p>',
  simp:'Simplificación: este grupo concreto es inventado a partir de esos grupos de culto reales; Filis es un personaje inventado.',
  src:'Heródoto VI 105; inscripciones de la cueva de Vari (IG I³ 977-980); Sófocles, Edipo en Colono 668-719.',
  miss:[{k:'nat',t:'Mirar como las Ninfas',need:3,to:'pan',intro:'«Las Ninfas quieren gente que se fije en las plantas y los animales. Anota tres en el cuaderno del naturalista y ven a la cueva de Pan.»',q:['¿Desde cuándo tiene Pan culto en esta cueva?',['Desde Maratón: se apareció al corredor Filípides','Desde Teseo','Desde hace diez años'],0,'Heródoto VI 105.']},
   {k:'go',t:'Las fuentes',to:'krene',intro:'Llevamos una guirnalda a la fuente.',q:['¿Cómo se llaman las Ninfas de las fuentes y los ríos?',['Náyades','Dríades','Nereidas'],0,'Las dríades son de los árboles y las nereidas, del mar.']},
   {k:'nat',t:'El bosque de Colono',need:8,to:'colono',intro:'«Con ocho anotaciones ya sabes mirar. Vamos al bosque de Colono, el que canta Sófocles.»',q:['¿Qué hay en el bosque de Colono según el coro de Sófocles?',['Ruiseñores, hiedra, olivos y narcisos','Leones y palmeras','Nieve y abetos'],0,'Sófocles, Edipo en Colono 668-719.']},
   {k:'go',t:'El rapto junto al Iliso',to:'iliso',intro:'Junto al Iliso, Filis cuenta una historia de viento.',q:['¿A quién raptó el viento Bóreas junto al Iliso?',['A Oritía, hija del rey Erecteo','A Europa','A Perséfone'],0,'Por eso los atenienses rezaron a Bóreas como a su «yerno» antes de la tormenta que hundió a los persas (Heródoto VII 189).']}],
  cq:[['¿Qué dios se apareció a Filípides antes de Maratón?',['Pan','Apolo','Hermes'],0],['¿Qué son las dríades?',['Ninfas de los árboles','Ninfas del mar','Musas'],0],['¿De dónde era Arquedemo, el que decoró la cueva de Vari?',['De Tera, era un forastero','De Esparta','De Atenas'],0]]},
 {id:'aca',n:'La Academia',g:'🏛',kind:'mitos',at:'academia',dx:-12,dz:14,who:'Un joven de la Academia',look:{chiton:'#e8e0cc',himation:'#4a5a7a',beard:true},fee:0,
  ranks:['Oyente','Discípulo','Compañero (hetairos)'],perk:['Sabes hacia dónde queda la esfera de sueño más cercana sin soñar.','Cada sueño nuevo te da además una moneda.'],
  hist:'<p>Platón acaba de empezar a enseñar en el gimnasio y el bosque de Academo (hacia el 387). La tradición dice que no cobraba; Isócrates, en cambio, cobraba mil dracmas.</p><p>En la Academia se discute si hay que creer los mitos al pie de la letra. Sócrates, en un diálogo que Platón escribirá más tarde, dice que podría «explicar» el rapto de Oritía como un golpe de viento, pero que no tiene tiempo para eso (Fedro 229c-e).</p><p>Los atenienses también cuentan avistamientos: la serpiente de la Acrópolis, Pan, héroes armados en Maratón, huesos de héroes gigantes.</p>',
  simp:'Simplificación: los diálogos de Platón que se citan se escribieron después del 386; el joven de la Academia es inventado.',
  src:'Diógenes Laercio III; Plutarco, Vidas de los diez oradores 837e (Isócrates); Platón, Fedro 229; Heródoto I, VI y VIII; Plutarco, Teseo 35-36.',
  miss:[{k:'sight',id:'serpiente',t:'La serpiente de la Acrópolis',to:'erecteion',em:'🐍',intro:'La sacerdotisa deja cada mes una torta de miel a la serpiente que guarda la Acrópolis. Esta noche queréis verla.',
     anc:'Heródoto VIII 41: antes de la llegada de los persas, la torta quedó sin tocar; los atenienses creyeron que la diosa había abandonado la ciudad y la evacuaron.',exp:'Pudo haber una serpiente real (las serpientes de casa eran guardianes en muchas casas griegas), o ninguna. Plutarco cree que Temístocles usó el signo para convencer a los atenienses (Temístocles 10).'},
   {k:'sight',id:'pan',t:'Pan en el monte Partenio',to:'pan',em:'🐐',intro:'En la cueva de Pan, el joven recuerda cómo empezó todo.',
     anc:'Heródoto VI 105: el corredor Filípides contó que, camino de Esparta, Pan lo llamó por su nombre y le pidió que los atenienses lo honraran.',exp:'No podemos saberlo. Filípides corrió unos 240 km en dos días: el agotamiento produce visiones. Lo que sí es real es el culto que vino después.'},
   {k:'sight',id:'orestes',t:'Los huesos de Orestes',to:'hefestion',em:'🦴',intro:'En el barrio de los herreros, uno jura que al cavar un pozo salió un hueso enorme. «Como el de Tegea», dice el joven.',
     anc:'Heródoto I 67-68: un espartano encontró en el patio de un herrero de Tegea un ataúd de siete codos y se llevó los huesos de «Orestes» a Esparta.',exp:'Seguramente huesos fósiles de grandes animales extinguidos, frecuentes en Grecia.'},
   {k:'sight',id:'teseo',t:'Los huesos de Teseo',to:'horos',em:'🗡',intro:'En el centro de la ciudad está la tumba de Teseo. El joven cuenta cómo llegaron sus huesos.',
     anc:'Plutarco, Teseo 36 y Cimón 8: hacia el 475 a.C., Cimón encontró en Esciros el ataúd de un hombre muy grande, con una lanza y una espada de bronce, y lo trajo a Atenas.',exp:'Probablemente una tumba de guerrero de la Edad del Bronce. Plutarco escribe siglos después.'},
   {k:'sight',id:'maraton',t:'El héroe de Maratón',to:'poikile',em:'🛡',intro:'En la Stoa Poikile está pintada la batalla de Maratón.',
     anc:'Heródoto VI 117: un soldado, Epicelo, se quedó ciego al ver a un hoplita gigante que pasó a su lado. Plutarco cuenta que muchos creyeron ver a Teseo luchando (Teseo 35).',exp:'El miedo y el esfuerzo de una batalla producen visiones y cegueras sin herida, algo que hoy se ha observado en otras guerras.'}],
  cq:[['¿Cuándo empezó a enseñar Platón en la Academia?',['Hacia el 387 a.C.','Hacia el 500 a.C.','Hacia el 300 a.C.'],0],['¿Por qué evacuaron los atenienses la ciudad según Heródoto?',['Porque la serpiente no se comió la torta','Porque se lo dijo Pan','Por un terremoto'],0],['¿Quién trajo a Atenas los «huesos de Teseo»?',['Cimón','Pericles','Solón'],0]]},
 {id:'kak',n:'Los Cacodemonistas',g:'🍷',kind:'club',at:'demo_kollytos',dx:8,dz:8,who:'Un amigo del poeta Cinesias',look:{chiton:'#9a5a3a',himation:'#3a2a2a',beard:true},male:1,fee:6,club:1,
  ranks:['Invitado','Cacodemonista','Anfitrión'],perk:['Un poco más de Kléos: todo el mundo habla de vosotros.','Te cuentan los chismes de la ciudad (más Kléos).'],
  hist:'<p>Lo más parecido a una hermandad estudiantil: un club de jóvenes que se llamaban a sí mismos «Cacodemonistas» («los del mal espíritu») y quedaban a cenar precisamente los días de mal agüero, para burlarse de los dioses. Entre ellos estaba el poeta Cinesias, al que los cómicos ridiculizaban por lo flaco que era.</p><p>Lo cuenta un discurso perdido de Lisias citado por Ateneo. Más tarde hubo otras bandas de jóvenes, como los «Tribalos» (Demóstenes 54, hacia el 341).</p>',
  simp:'Advertencia: entrar te quita algo de Eusébeia (piedad). Las reuniones concretas son inventadas.',
  src:'Lisias, fragmento citado por Ateneo XII 551e-552b; Aristófanes, Aves 1372-1409 y Ranas 1437; Demóstenes 54.14 y 39.',
  miss:[{k:'go',t:'Una cena de mal agüero',to:'demo_koile',intro:'Cena en una casa de Coile, el día más desafortunado del mes.',q:['¿Qué días elegían para cenar juntos?',['Los días de mal agüero, para burlarse','Los días de fiesta de Atenea','Los días de Asamblea'],0,'Lisias, citado por Ateneo XII 551e.']},
   {k:'go',t:'Cinesias en el teatro',to:'teatro',intro:'Cinesias quiere que lo veáis en el teatro.',q:['¿De qué se burlaban los cómicos al hablar de Cinesias?',['De lo flaquísimo que era','De lo rico que era','De que no sabía cantar'],0,'Aristófanes, Aves 1372-1409 y Ranas 1437.']}],
  cq:[['¿Qué significa «Cacodemonistas»?',['Los del mal espíritu','Los buenos amigos','Los corredores'],0],['¿Quién cuenta lo de este club?',['Lisias, citado por Ateneo','Homero','Heródoto'],0],['¿Qué otra banda de jóvenes cita Demóstenes?',['Los Tribalos','Los Mirmidones','Los Lapitas'],0]]}]};
function asDefs(){return AS_DEF[asRo()?'roma':'atenas'];}
function asDef(id){return asDefs().find(d=>d.id===id);}
function asMem(id){return asoz().m[id];}
function asRank(id){const M=asMem(id);if(!M)return -1;return M.xp>=6?2:M.xp>=2?1:0;}
function asXp(id,n,why){const M=asMem(id);if(!M)return;const r0=asRank(id);M.xp=(M.xp||0)+n;save();const r1=asRank(id),D=asDef(id);
  if(r1>r0){toast('<span class="label">'+D.n+'</span><br>Nuevo rango: <b>'+D.ranks[r1]+'</b>. '+(D.perk[r1-1]||''));try{qAdd('kl',1,'Ascenso en '+D.n);sfxChime();}catch(e){}}}
// ---------- ficha y menú de cada asociación
function asoOpen(id){const D=asDef(id),M=asMem(id),z=asoz(),mon=jpRO()?'sestercios':'óbolos';let h='<div style="max-width:720px;margin:auto">'+D.hist+'<p class="muted">'+D.simp+'</p><p class="muted">Fuentes: '+D.src+'</p>'+(D.male&&asFem()?AS_LIC:'');
  if(M){const r=asRank(id);h='<p><b>Tu rango:</b> '+D.ranks[r]+' (experiencia '+(M.xp||0)+'; siguiente rango a las '+(r===0?2:r===1?6:'—')+')</p>'+(r>0?'<p><b>Ventaja:</b> '+D.perk[r-1]+(r>1?' '+D.perk[0]:'')+'</p>':'<p class="muted">Ventajas: '+D.perk.join(' / ')+'</p>')+'<h3>Misiones</h3><ul>'+
    D.miss.map((m,i)=>'<li>'+(z.done[id+':'+i]?'✔ ':'· ')+m.t+'</li>').join('')+'</ul>'+h;}
  else h='<p>'+D.who+' te explica qué son.'+(D.fee?' La entrada cuesta '+D.fee+' '+mon+'.':' La entrada es gratuita.')+'</p>'+h;
  const o=eduOverlay('asBox',D.g+' '+D.n,h+'</div><div id="asB" style="text-align:center"></div>'),B=o.querySelector('#asB'),close=()=>{o.remove();ui='play';};
  if(!M)B.appendChild(mgBtn('Ingresar'+(D.fee?' ('+D.fee+')':''),()=>{if(D.fee&&(state.obols||0)<D.fee)return toast('No tienes bastante dinero.');if(D.fee){state.obols-=D.fee;updateStats();}
    z.m[id]={xp:0,d:state.day||1};save();try{if(D.club){qAdd('eu',-1,'Te has unido a un club que se burla de los dioses');qAdd('kl',1,'Todo el mundo habla de los Cacodemonistas');}else qAdd('ar',1,'Te has unido a '+D.n);sfxChime();}catch(e){}close();toast('<span class="label">'+D.n+'</span><br>Ya eres '+D.ranks[0].toLowerCase()+'. Habla con '+D.who.split(',')[0]+' para tu primera misión.');}));
  else{const i=D.miss.findIndex((m,k)=>!z.done[id+':'+k]);
    if(z.act&&z.act.id===id)B.appendChild(mgBtn('Abandonar la misión en curso',()=>{asoEnd(false);close();}));
    else if(i>=0)B.appendChild(mgBtn('Misión: '+D.miss[i].t,()=>{close();asStart(id,i);}));
    else B.appendChild(mgBtn('Repetir una misión al azar',()=>{close();asStart(id,Math.floor(Math.random()*D.miss.length),true);}));
    if((state.day||1)%4===0&&z.cert[id]!==(state.day||1))B.appendChild(mgBtn('Certamen de hoy',()=>{close();asCert(id);}));
    if(D.kind==='mitos'){B.appendChild(mgBtn('Libro de avistamientos',()=>{close();asSightBook();}));if(asRank(id)>=1)B.appendChild(mgBtn('¿Dónde hay una esfera?',()=>{close();asSphereHint();}));}
    if(D.kind==='naturaleza'&&asRank(id)>=2)B.appendChild(mgBtn('¿Qué me falta por anotar?',()=>{close();asNatHint();}));
    B.appendChild(mgBtn('Dejar la asociación',()=>{delete z.m[id];if(z.act&&z.act.id===id)asoEnd(false);save();close();toast('Has dejado '+D.n+'.');}));}
  B.appendChild(mgBtn('Cerrar',close));}
// ---------- misiones en grupo
function asStart(id,i,rep){const z=asoz(),D=asDef(id),m=D.miss[i];if(z.act)asoEnd(false);if(m.k==='nat'){let n=0;try{n=natAll().filter(e=>e.got).length;}catch(e){}if(n<m.need)return jmSay('<p>'+m.intro+'</p><p class="muted">Llevas '+n+' de '+m.need+' anotaciones en el cuaderno del naturalista.</p>');}
  z.act={id,i,step:0,rep:!!rep,t0:Date.now()};save();ASO.raceT0=performance.now();asCompanions();
  jmDlg(D.g,'',m.t,'<p>'+m.intro+'</p>'+(m.k==='race'?'<p class="muted">Sigue las columnas de luz. Tienes '+asRaceLim(m)+' segundos.</p>':'<p class="muted">Tus compañeros vienen contigo. Sigue la columna de luz.</p>'),[['¡Vamos!',()=>{asBeacon();}]]);}
function asTarget(){const z=asoz(),a=z.act;if(!a)return null;const D=asDef(a.id);if(!D)return null;const m=D.miss[a.i];const id=m.k==='race'?m.pts[a.step]:m.to;const p=asPl(id);return p?{p,m,D}:null;}
function asBeacon(){const T=asTarget();if(T)jpBeacon(T.p.x,T.p.z,T.m.k==='sight'?'#cfe0ff':'#ffd070');}
function asRaceLim(m){let d=0,x=player.x,zz=player.z;for(const id of m.pts){const p=asPl(id);if(!p)continue;d+=Math.hypot(p.x-x,p.z-zz);x=p.x;zz=p.z;}return Math.round(d/4.2+20);}
function asoEnd(ok){const z=asoz(),a=z.act;z.act=null;save();jpBeaconOff();for(const c of ASO.comp)if(c.g.parent)c.g.parent.remove(c.g);ASO.comp=[];if(ok===false&&a)toast('Misión abandonada.');}
function asDone(){const z=asoz(),a=z.act,D=asDef(a.id),k=a.id+':'+a.i,first=!z.done[k];z.done[k]=1;asoEnd(true);asXp(a.id,first?2:1,'misión');if(first)cyPay(2,D.n);try{qAdd(D.kind==='deporte'?'ar':D.kind==='mitos'?'so':D.kind==='naturaleza'?'so':'kl',1,D.n);}catch(e){}}
function asArrive(){const z=asoz(),a=z.act,T=asTarget();if(!T)return;const m=T.m,D=T.D;
  if(m.k==='race'){a.step++;save();if(a.step<m.pts.length){asBeacon();try{sfxChime();}catch(e){}toast('<span class="label">'+m.t+'</span><br>¡Bien! Siguiente punto.');return;}
    const s=Math.round((performance.now()-ASO.raceT0)/1000),lim=a.lim||999;if(s>lim){asoEnd(true);return jmSay('<p>Llegas en '+s+' s: demasiado tarde (el límite era '+lim+' s). Inténtalo otra vez.</p>');}
    jmDlg(D.g,'',m.t,'<p>'+m.out+' Tiempo: '+s+' s.</p>',[['Seguir',()=>{}]]);return asDone();}
  if(m.k==='sight')return asSight(m,D);
  jmDlg(D.g,'',m.t,'<p>'+m.q[0]+'</p>',m.q[1].map((o,i)=>[o,()=>{const ok=i===m.q[2];jmDlg(D.g,'',ok?'¡Exacto!':'No exactamente','<p>'+m.q[3]+'</p>',[['Seguir',()=>{}]]);if(ok)asDone();else{asoEnd(true);toast('Puedes repetir la misión cuando quieras.');}}]));}
slowTick(()=>{const z=typeof state!=='undefined'&&state?asoz():null;if(!z||!z.act||ui!=='play'||ASO.app)return;const T=asTarget();if(!T){asoEnd(false);return;}
  const a=z.act;if(T.m.k==='race'&&!a.lim){a.lim=asRaceLim(T.m);}
  if(!ASO.comp.length&&player.x<8000)asCompanions();if(!JPM.bc)asBeacon();
  if(Math.hypot(player.x-T.p.x,player.z-T.p.z)<(T.m.k==='race'?9:12))asArrive();},400,'334-asociaciones');
// ---------- compañeros que caminan contigo
const AS_NAMES={roma:['Lucio','Marco','Tito','Aulo'],atenas:['Licón','Nicias','Ctesipo','Menón']};
function asCompanions(){for(const c of ASO.comp)if(c.g.parent)c.g.parent.remove(c.g);ASO.comp=[];const a=asoz().act;if(!a||player.x>8000)return;const D=asDef(a.id);const ro=asRo();
  const offs=[[-1.6,-1.8],[1.6,-1.8],[0,-3.2]];const fem=D.id==='pan';
  for(let i=0;i<3;i++){const look=ro?{tunic:['#a85a3a','#5a6a8a','#7a7a4a'][i],short:true}:{chiton:['#d8c8a8','#b8a888','#c8b8a0'][i],short:true,female:fem&&i!==2};
    const g=jpPerson(player.x+offs[i][0],player.z+offs[i][1],look,player.yaw);if(!g)continue;g.userData.noInst=1;ASO.comp.push({g,o:offs[i],ph:Math.random()*6});}}
gfHook('334-compañeros',function(dt){if(!ASO.comp.length)return;const away=player.x>8000||(typeof INT2!=='undefined'&&INT2.in);const s=Math.sin(player.yaw),c=Math.cos(player.yaw);
  for(const C of ASO.comp){C.g.visible=!away;if(away)continue;const tx=player.x+C.o[0]*c+C.o[1]*s,tz=player.z-C.o[0]*s+C.o[1]*c,g=C.g.position;let dx=tx-g.x,dz=tz-g.z,d=Math.hypot(dx,dz);
    if(d>30){g.x=tx;g.z=tz;d=0;}if(d>0.3){const v=Math.min(d*2.2,9)*dt;g.x+=dx/d*v;g.z+=dz/d*v;C.g.rotation.y=Math.atan2(dx,dz);C.ph+=dt*Math.min(d*2.2,9)*1.8;try{personWalk(C.g,C.ph,Math.min(1,d/2));}catch(e){}}
    else{try{personWalk(C.g,C.ph,0);}catch(e){}}g.y=floorAt(g.x,g.z);}
  if(ASO.app){ASO.app.t+=dt;const A=ASO.app,k=A.t/7;A.g.position.y=A.y0+k*2.2;A.sp.material.opacity=Math.min(1,A.t*1.2)*(k>0.75?(1-k)*4:1);A.h.material.opacity=A.sp.material.opacity*0.7;A.g.rotation.y+=dt*0.4;
    if(k>=1){scene.remove(A.g);A.sp.material.dispose();A.h.material.dispose();const cb=A.cb;ASO.app=null;cb();}}});
// ---------- avistamientos
function asSight(m,D){const z=asoz(),p=asTarget().p;jpBeaconOff();const x=p.x+Math.sin(player.yaw)*-7,zz=p.z+Math.cos(player.yaw)*-7,y=floorAt(x,zz)+1.2;
  const g=new THREE.Group();g.position.set(x,y,zz);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:(typeof g9Tex==='function'?g9Tex(m.em):null),transparent:true,opacity:0,depthWrite:false,fog:false}));sp.scale.set(3.4,3.4,1);g.add(sp);
  const h=new THREE.Sprite(new THREE.SpriteMaterial({map:EPI_TEX,color:D.kind==='mitos'?0xcfe0ff:0xffffff,blending:THREE.AdditiveBlending,transparent:true,opacity:0,depthWrite:false,fog:false}));h.scale.set(7,7,1);g.add(h);scene.add(g);
  toast('<span class="label">'+AS_NAMES[asRo()?'roma':'atenas'][0]+'</span><br>¡Mirad! ¡Allí!');try{sfxChime();}catch(e){}
  ASO.app={g,sp,h,t:0,y0:y,cb:()=>{z.sight[m.id]=1;save();jmDlg(m.em,'',m.t,'<p><b>Lo que contaban:</b> '+m.anc+'</p><p><b>La explicación más probable:</b> '+m.exp+'</p><p class="muted">Lo has anotado en el libro de avistamientos.</p>',[['Seguir',()=>{}]]);asDone();}};}
function asSightBook(){const L=[];for(const d of [...AS_DEF.roma,...AS_DEF.atenas])if(d.kind==='mitos')for(const m of d.miss)if(m.k==='sight')L.push(m);const z=asoz();
  eduOverlay('asBox','Libro de avistamientos','<div style="max-width:720px;margin:auto"><p>Lo que los antiguos dijeron haber visto, y lo que probablemente era. '+L.filter(m=>z.sight[m.id]).length+' / '+L.length+' (los de Roma y los de Atenas).</p>'+
    L.map(m=>z.sight[m.id]?'<h3>'+m.em+' '+m.t+'</h3><p>'+m.anc+'</p><p><b>La explicación más probable:</b> '+m.exp+'</p>':'<h3>❔ '+m.t+'</h3><p class="muted">Aún no lo has visto.</p>').join('')+'</div>').appendChild(mgBtn('Cerrar',()=>{const o=$('asBox');if(o)o.remove();ui='play';}));}
// ---------- certamen cada cuatro días
function asCert(id){const D=asDef(id),z=asoz(),Q=D.cq.slice().concat(D.miss.filter(m=>m.q).map(m=>[m.q[0],m.q[1],m.q[2]])).sort(()=>Math.random()-0.5).slice(0,3);let ok=0,i=0;z.cert[id]=state.day||1;save();
  const riv=asRo()?'los iuvenes de Tíbur':'los del Liceo';const ask=()=>{if(i>=Q.length)return end();const q=Q[i];const O=q[1].map((o,k)=>[o,k]).sort(()=>Math.random()-0.5);
    jmDlg('🏆','','Certamen contra '+riv+' · '+(i+1)+' de 3','<p>'+q[0]+'</p>',O.map(o=>[o[0],()=>{if(o[1]===q[2])ok++;i++;ask();}]));};
  const end=()=>{const win=ok>=2;if(win){asXp(id,1,'certamen');cyPay(3,'Certamen de '+D.n);try{qAdd('kl',1,'Certamen ganado');}catch(e){}}
    jmDlg('🏆','',win?'¡Ganáis el certamen!':'Esta vez ganan otros','<p>'+ok+' de 3 respuestas buenas. '+(win?'Vuestra asociación se lleva la corona frente a '+riv+'.':'La corona es para '+riv+'. Habrá otro certamen dentro de cuatro días.')+'</p><p class="muted">Los certámenes entre asociaciones son una invención del juego; sí había competiciones entre tribus (Atenas) y juegos de los iuvenes (Roma).</p>',[['Seguir',()=>{}]]);};
  ask();}
// ---------- ventajas
function asBest(kind){let r=-1;for(const d of asDefs())if(d.kind===kind&&asMem(d.id))r=Math.max(r,asRank(d.id));return r;}
{const f=v2Spd;v2Spd=function(){const v=f.apply(this,arguments);try{if(state){const r=asBest('deporte');if(r>=1)return v*(r>=2?1.1:1.05);}}catch(e){}return v;};}
{const f=natNote;natNote=function(id,name){const r=f.apply(this,arguments);try{if(r!==false&&asBest('naturaleza')>=1)cyPay(1,'Los devotos te premian la observación');}catch(e){}return r;};}
{const f=epiEnd;epiEnd=function(c){const E=EPI.cur,was=E?epiDone(E):true;const r=f.apply(this,arguments);try{if(E&&!was&&epiDone(E)&&asBest('mitos')>=2)cyPay(1,'Tus compañeros de lecturas');}catch(e){}return r;};}
function asNatHint(){let L=[];try{L=natAll().filter(e=>!e.got).slice(0,5);}catch(e){}jmSay(L.length?'<p>Te falta por anotar:</p><ul>'+L.map(e=>'<li>'+e.ic+' '+e.n+' — '+(e.where?natWhere(e.where):e.cat)+'</li>').join('')+'</ul>':'<p>¡Lo tienes todo anotado!</p>');}
function asSphereHint(){const S=(EPI.spheres||[]).filter(s=>s.data&&!epiDone(s.data)&&s.x<8000&&(!s.data.dv||state.seen['dvu:'+s.data.id]));if(!S.length)return jmSay('<p>No queda ninguna esfera por soñar en esta ciudad.</p>');
  S.sort((a,b)=>Math.hypot(a.x-player.x,a.z-player.z)-Math.hypot(b.x-player.x,b.z-player.z));const n=asBest('mitos')>=2?3:1;
  const dir=s=>{const a=Math.atan2(s.x-player.x,-(s.z-player.z))*180/Math.PI;return ['norte','noreste','este','sureste','sur','suroeste','oeste','noroeste'][Math.round(((a+360)%360)/45)%8];};
  jmSay('<p>'+S.slice(0,n).map(s=>'Hay una esfera a unos '+Math.round(Math.hypot(s.x-player.x,s.z-player.z)/10)*10+' m hacia el '+dir(s)+'.').join('<br>')+'</p>');}
// ---------- metas y sedes en el mapa
{const f=metActions;metActions=function(){const A=(()=>{try{return f.apply(this,arguments);}catch(e){return [];}})();try{const z=asoz();if(z.act){const T=asTarget();if(T)A.unshift({v:9,t:T.m.t,s:T.D.n+' · ve a '+T.p.name,hon:'+2'});}
  else if(!Object.keys(z.m).length)A.push({v:1.5,t:'Únete a una asociación',s:asRo()?'en el Campo de Marte, los jardines de Lúculo o el templo de la Paz':'en el Cinosarges, junto al Iliso o en la Academia',hon:'misiones y ventajas'});}catch(e){}
  return A.sort((a,b)=>b.v-a.v).slice(0,3);};}
function asBuild(I){if(I)return;for(const D of asDefs()){const a=jpAt(D.at,D.dx,D.dz);if(!a)continue;jpPerson(a[0],a[1],D.look,0);jpObj(a[0],a[1],()=>asoOpen(D.id),D.n,D.who.split(',')[0],3);}
  if(asoz().act)setTimeout(()=>{asCompanions();asBeacon();},500);}
{const f=jpBuild2;jpBuild2=function(I){const r=f.apply(this,arguments);try{asBuild(I);}catch(e){console.warn('as',e);}return r;};}
function asReport(){const z=asoz();return 'Asociaciones: '+asDefs().map(d=>d.id+(z.m[d.id]?'('+asRank(d.id)+',xp'+z.m[d.id].xp+')':'')).join(' ')+' · misión '+(z.act?z.act.id+':'+z.act.i+' paso '+z.act.step:'-')+' · avistamientos '+Object.keys(z.sight).length+' · compañeros '+ASO.comp.length;}
