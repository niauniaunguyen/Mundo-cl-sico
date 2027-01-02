// ============================================================ ESFERAS DE SUEÑO DIVERGENTES (5/12)
// A mitad de partida (cuando ya has soñado 6 mitos de tu época) y después de soñar el mito original, aparece en el MISMO mapa,
// pero en otro sitio, una esfera ámbar con otra versión de ese mito contada por un autor posterior. Reutiliza el escenario del
// sueño original (su build) con escenas propias: cada escena {b} toma la cámara, los actores y la animación de la escena b del
// original, con otro texto, y puede retocar el escenario (fx al entrar, fu en cada fotograma; dbuild añade actores).
// Si el autor escribe después de tu época (386 a.C. / 80 d.C.), el sueño lo dice: es un «sueño del porvenir».
const DV_MID=6,DV_COL=0xffad42,DV_DONE=0xa88a68;
function dvHide(L){for(const o of L)if(o)o.visible=false;}
function dvShow(L){for(const o of L)if(o)o.visible=true;}
const DV_DEFS=[
// ------------------------------------------------------------------ Atenas
{base:'orestes',name:'Orestes según Eurípides',au:'Eurípides',wk:'Ifigenia entre los tauros',dt:'hacia el 414 a.C.',fut:false,
 teaser:'un hombre que bebe solo en un banquete, un empate de votos, unas Erinias que no se rinden y un barco hacia el mar Negro.',
 src:'Eurípides, Ifigenia entre los tauros 939-986 y 1446-1467; Esquilo, Euménides (la versión del sueño original).',
 beats:[
  {b:0,txt:'Treinta años después de Esquilo, Eurípides volvió a contar la historia. Su Orestes llega a Atenas perseguido por las Erinias, y nadie quiere sentarse a comer con un hombre manchado por la sangre de su madre: le sirven aparte, cada uno con su jarra y en silencio.'},
  {b:0,txt:'De ahí viene, dice Eurípides, una costumbre de tu Atenas: en la fiesta de las Jarras, en las Antesterias, cada uno bebe de su propia jarra y nadie habla. Un mito para explicar un rito que todos conocían.'},
  {b:3,txt:'También aquí hay juicio en el Areópago, empate de votos y voto de Atenea a favor de Orestes. Desde entonces, dice el personaje, el empate absuelve.'},
  {b:4,fx(S){dvShow(S.a.eri);dvHide(S.a.eum);},fu(t,dt,S){dvShow(S.a.eri);dvHide(S.a.eum);},
   txt:'Pero aquí la historia no acaba bien para todos. Las Erinias que no aceptan el veredicto siguen persiguiéndolo. Orestes vuelve a Delfos y se tumba ante el templo, sin comer, dispuesto a morir si Apolo no lo salva.'},
  {b:1,txt:'Apolo le da una última misión: ir a la tierra de los tauros, en la orilla norte del mar Negro, y traer al Ática la estatua de Ártemis que cayó del cielo. Allí encontrará, sin saberlo, a su hermana Ifigenia, a la que todos creían muerta en Áulide.'},
  {b:1,txt:'Al final de la obra aparece Atenea y lo ordena todo: la estatua irá a Halas, en la costa del Ática, donde en la fiesta de Ártemis se tocará con la espada el cuello de un hombre, solo hasta sacar una gota, en recuerdo de Orestes; Ifigenia servirá a la diosa en Braurón. Dos santuarios que existen en tu tiempo.'}]},
{base:'piton',name:'Pitón según Éforo',au:'Éforo de Cime',wk:'Historias (resumidas por Estrabón)',dt:'mediados del siglo IV a.C.',fut:true,
 teaser:'una fuente bajo las rocas, un hombre al que llaman Dragón, un arco y un historiador que prometió no contar fábulas.',
 src:'Estrabón, Geografía IX 3, 11-12, que resume a Éforo; Himno homérico a Apolo (la versión del sueño original).',
 dbuild(S){S.a.dvP=S.person({chiton:'#3a2a1e',himation:'#1a1a14',beard:true,hair:'#1a1410'},0,-6,0);S.a.dvP.visible=false;},
 beats:[
  {b:0,txt:'Éforo de Cime, un historiador que en tu tiempo todavía es un muchacho, escribirá que los mitos esconden hechos de verdad. Según él, Apolo recorría la tierra con Temis haciendo el bien: enseñaba a los hombres a vivir con leyes y a cultivar la tierra.'},
  {b:1,fx(S){dvHide(S.a.seg);S.a.dvP.visible=true;},fu(t,dt,S){dvHide(S.a.seg);},
   txt:'Al llegar al Parnaso, los habitantes le hablaron de un hombre cruel llamado Pitón, al que apodaban «Dragón», que asaltaba a los viajeros y tenía atemorizada la comarca.'},
  {b:2,fx(S){dvHide(S.a.seg);S.a.dvP.visible=true;},fu(t,dt,S){dvHide(S.a.seg);},
   txt:'Apolo lo venció con su arco, y los del Parnaso se unieron a él. Así, para Éforo, la serpiente gigantesca había sido un bandido con un apodo terrible.'},
  {b:5,fx(S){dvHide(S.a.seg);if(S.a.dvP)S.a.dvP.visible=false;},fu(t,dt,S){dvHide(S.a.seg);},
   txt:'Estrabón, que lo resume tres siglos después, se ríe un poco de él: Éforo había prometido no mezclar fábulas con la historia y al final las cuenta, aunque sea a su manera. Buscar al hombre detrás del monstruo será una forma muy repetida de leer los mitos.'}]},
{base:'caballo_troya',name:'El caballo de Troya según Pausanias',au:'Pausanias',wk:'Descripción de Grecia',dt:'siglo II d.C.',fut:true,
 teaser:'un caballo de madera, una muralla abierta y un viajero que no se cree lo que le cuentan.',
 src:'Pausanias I 23, 8; Plinio el Viejo, Historia natural VII 202; Aristófanes, Las aves 1128; Virgilio, Eneida II (la versión del sueño original).',
 beats:[
  {b:0,txt:'Pausanias, un viajero que recorrerá Grecia más de quinientos años después de tu época, vio en la Acrópolis un caballo de bronce enorme, con guerreros asomándose por arriba. Y escribió lo que pensaba del de Troya.'},
  {b:1,txt:'«Quien no crea que los troyanos eran unos necios —dice— sabe que aquello fue una máquina hecha por Epeo para derribar la muralla.» Un caballo con soldados dentro no se lo cree.'},
  {b:3,txt:'Plinio el Viejo pensaba algo parecido: que Epeo inventó en Troya el ariete, la viga que golpea los muros, y que al principio lo llamaban «caballo». Por la brecha que abre la máquina entran los griegos, y no por la panza de un regalo.'},
  {b:5,txt:'Ese caballo de bronce ya está en tu Acrópolis: es obra de Estrongilión, se dedicó hace unos treinta años y Aristófanes lo menciona en Las aves como medida de algo enorme. Los atenienses lo miran y piensan en Homero. Pausanias lo mirará y pensará en una máquina de guerra.'}]},
{base:'centauros',name:'Los centauros según Paléfato',au:'Paléfato',wk:'Sobre historias increíbles',dt:'fecha incierta, quizá finales del siglo IV a.C.',fut:true,
 teaser:'unos toros salvajes en el Pelión, unos jóvenes que aprenden a montar y una aldea llamada «Nube».',
 src:'Paléfato, Sobre historias increíbles 1; Píndaro, Píticas 2, 21-48 (Ixión y la nube); Ovidio, Metamorfosis XII (la versión del sueño original).',
 dbuild(S){S.a.dvT=[];for(let i=0;i<3;i++)S.a.dvT.push(S.beast('toro',20+i*6,-10+i*3,-Math.PI/2));},
 beats:[
  {b:0,cam:[0,6,30,0,1.5,-6],cam2:[6,5,26,0,1.5,-6],fx(S){const A=S.a;dvHide([...A.lap,A.novia,A.pir,A.tes,...A.tab]);},fu(t,dt,S){const A=S.a;dvHide([...A.lap,A.novia,A.pir,A.tes,...A.tab]);},
   txt:'Paléfato escribió un libro entero para explicar los mitos «increíbles» como malentendidos. Empieza por los centauros. En tiempos de Ixión, rey de Tesalia, una manada de toros salvajes bajaba del monte Pelión y arrasaba los campos. El rey ofreció una recompensa a quien acabara con ellos.'},
  {b:0,cam:[-30,5,30,0,1,-6],cam2:[-10,5,30,10,1,-6],d:14,fx(S){const A=S.a;dvHide([...A.lap,A.novia,A.pir,A.tes,...A.tab]);},
   fu(t,dt,S){const A=S.a;dvHide([...A.lap,A.novia,A.pir,A.tes,...A.tab]);A.dvT.forEach((b,i)=>{b.position.x=10+i*6+t*3;b.rotation.y=-Math.PI/2;walkLegs(b,t*9+i,0.6);});A.cen.forEach((c,i)=>{c.position.x=-30+i*5+t*3.4;c.position.z=-6;c.rotation.y=-Math.PI/2;walkLegs(c,t*11+i,0.7);});},
   txt:'Unos jóvenes de una aldea llamada Néfele, «Nube», aprendieron a montar a caballo, algo que hasta entonces nadie sabía hacer, y persiguieron a los toros pinchándolos con sus lanzas. De ahí su nombre, dice: «los que pinchan toros».'},
  {b:0,cam:[0,4,110,0,1,-6],cam2:[10,4,100,6,1,-6],d:12,fx(S){const A=S.a;dvHide([...A.lap,A.novia,A.pir,A.tes,...A.tab]);},
   fu(t,dt,S){const A=S.a;dvHide([...A.lap,A.novia,A.pir,A.tes,...A.tab]);A.cen.forEach((c,i)=>{c.position.x=i*5+t*2;c.rotation.y=-Math.PI/2;walkLegs(c,t*11+i,0.7);});},
   txt:'Vistos de lejos, solo se distinguía el cuerpo del caballo y, encima, el del hombre: parecían un único ser, mitad hombre y mitad caballo. Y como venían de Néfele, se dijo que eran hijos de una nube. Píndaro, en efecto, cuenta que nacieron de Ixión y de una nube.'},
  {b:3,fx(S){dvHide(S.a.dvT);},txt:'Después, orgullosos de sus caballos, se volvieron insolentes, y así acabaron peleando con los lápitas en una fiesta. No sabemos bien quién fue Paléfato ni cuándo escribió: quizá fue contemporáneo tuyo, o un poco posterior.'}]},
{base:'deucalion',name:'El diluvio según Luciano',au:'Luciano de Samósata',wk:'Sobre la diosa siria',dt:'siglo II d.C.',fut:true,
 teaser:'un arca bajo la lluvia, animales que suben de dos en dos y una grieta en la tierra que se bebe el mar.',
 src:'Luciano, Sobre la diosa siria 12-13; Apolodoro I 7, 2 y Ovidio, Metamorfosis I 253-415 (la versión del sueño original).',
 dbuild(S){const A=S.a;A.dvB=[];const K=['caballo','caballo','toro','vaca','lobo','lobo'];for(let i=0;i<6;i++)A.dvB.push(S.beast(K[i],-16+(i%2)*3,12+i*1.5,0));
   A.dvC=new THREE.Mesh(new THREE.CylinderGeometry(7,7,0.3,24),lam('#0a0806'));A.dvC.position.set(0,0.1,-42);S.g.add(A.dvC);A.dvC.visible=false;},
 beats:[
  {b:0,txt:'Luciano, un escritor de Samósata, en Siria, que escribirá en griego cinco siglos después de tu época, contó el diluvio tal como se lo contaban en el santuario de Hierápolis. Los primeros hombres eran soberbios e injustos, y la tierra se abrió en fuentes y llovió sin parar. Solo Deucalión se salvó, por ser piadoso.'},
  {b:0,d:14,fx(S){dvShow(S.a.dvB);},fu(t,dt,S){S.a.dvB.forEach((b,i)=>{const k=clamp(t/12,0,1);b.position.x=lerp(-16+(i%2)*3,-3+(i%2)*2,k);b.position.z=lerp(12+i*1.5,3+i*0.4,k);b.rotation.y=Math.atan2(13,-9);walkLegs(b,t*7+i,k<1?0.5:0);});},
   txt:'Metió en el arca a sus hijos y a sus mujeres, y entonces llegaron los animales: cerdos, caballos, leones, serpientes, de todas las especies, de dos en dos. Él los dejó entrar a todos, y Zeus hizo que no se hicieran daño entre ellos mientras duraba el viaje.'},
  {b:1,fx(S){dvHide(S.a.dvB);},txt:'Navegaron juntos mientras duró el agua.'},
  {b:2,fx(S){S.a.dvC.visible=true;},txt:'En Hierápolis contaban el final: allí se abrió en la tierra una grieta enorme que se tragó toda el agua. Deucalión levantó altares y, sobre la grieta, un templo a la diosa.'},
  {b:2,fx(S){S.a.dvC.visible=true;},txt:'Dos veces al año, dice Luciano, la gente de toda Siria trae agua del mar y la vierte en el templo, en recuerdo del diluvio; él asegura haberlo visto. A los lectores de hoy les recuerda el arca de Noé, y aún más antiguo es el diluvio de Utnapishtim, en la Epopeya de Gilgamesh, de Mesopotamia.'}]},
{base:'h_hidra',name:'La Hidra según Paléfato',au:'Paléfato',wk:'Sobre historias increíbles',dt:'fecha incierta, quizá finales del siglo IV a.C.',fut:true,
 teaser:'una torre junto al pantano, cincuenta arqueros, un aliado llamado Cangrejo y unas antorchas.',
 src:'Paléfato, Sobre historias increíbles 38; Apolodoro II 5, 2 (la versión del sueño original).',
 dbuild(S){const A=S.a;A.dvTw=S.box(7,11,7,'#8a7a62',0,5.5,-6);A.dvAr=[];for(let i=0;i<5;i++){const p=S.person({chiton:'#6a5a3a',hair:'#2a1e14'},-2.4+i*1.2,-3.2,0);p.position.y=11;A.dvAr.push(p);}A.dvK=S.person({chiton:'#a04a2a',himation:'#5a2a1a',beard:true,hair:'#2a1e14',spear:true},6,0,0);
   A.dvAll=[A.dvTw,...A.dvAr,A.dvK];dvHide(A.dvAll);},
 beats:[
  {b:0,fx(S){const A=S.a;A.n.forEach(dvHide);A.body.visible=false;dvShow(A.dvAll);A.dvK.visible=false;},fu(t,dt,S){const A=S.a;A.n.forEach(dvHide);A.body.visible=false;},
   txt:'Paléfato también tiene su explicación de la Hidra. Lerno era un rey que tenía junto al pantano una fortaleza pequeña, llamada Hidra, defendida por cincuenta arqueros.'},
  {b:1,fx(S){const A=S.a;A.n.forEach(dvHide);A.body.visible=false;dvShow(A.dvAll);},fu(t,dt,S){const A=S.a;A.n.forEach(dvHide);A.body.visible=false;},
   txt:'Heracles la asediaba, pero cada vez que caía un defensor, subían dos a ocupar su puesto: esas eran las cabezas que volvían a nacer. Y vino a ayudar a Lerno un aliado llamado Carcino, que en griego quiere decir «Cangrejo».'},
  {b:2,fx(S){const A=S.a;A.n.forEach(dvHide);A.body.visible=false;dvShow(A.dvAll);A.dvK.visible=false;},fu(t,dt,S){const A=S.a;A.n.forEach(dvHide);A.body.visible=false;},
   txt:'Heracles llamó a su sobrino Yolao, que llegó con gente de Tebas, y juntos prendieron fuego a la torre con antorchas. Así se tomó la Hidra.'},
  {b:3,fx(S){const A=S.a;A.n.forEach(dvHide);A.body.visible=false;dvHide(A.dvAll);},fu(t,dt,S){const A=S.a;A.n.forEach(dvHide);A.body.visible=false;},
   txt:'Para Paléfato, los poetas convirtieron una guerra pequeña en un monstruo de nueve cabezas. Su libro hace lo mismo con decenas de mitos: no le interesa si son bonitos, sino qué pudo pasar de verdad.'}]},
// ------------------------------------------------------------------ Roma
{base:'romulo_remo',name:'Rómulo y Remo según Promatión',au:'Plutarco (citando a Promatión)',wk:'Vida de Rómulo',dt:'hacia el 100 d.C.',fut:true,
 teaser:'un rey cruel de Alba, una aparición en el hogar, una esclava, dos gemelos en el río y una troyana que quema las naves.',
 src:'Plutarco, Rómulo 2 (Promatión y las otras versiones del nombre de Roma); Livio I 3-7 (la versión del sueño original).',
 beats:[
  {b:0,txt:'Plutarco, que escribirá unos veinte años después de tu tiempo, recogió las versiones más raras sobre Rómulo. Según un tal Promatión, el rey de Alba era Tarquecio, un hombre cruel, y en su casa ocurrió un prodigio: durante muchos días se vio una aparición divina en el fuego del hogar.'},
  {b:0,txt:'Un oráculo etrusco dijo que de aquella aparición nacería un niño glorioso. El rey quiso que la madre fuera su hija, pero ella no quiso y mandó en su lugar a una esclava. La esclava tuvo gemelos, y el rey, furioso, ordenó a un tal Teracio que los abandonara junto al río.'},
  {b:1,txt:'Allí los amamantó una loba, y unas aves les traían migas de comida, hasta que un vaquero los encontró y se los llevó. Ya mayores, los gemelos se enfrentaron a Tarquecio y lo vencieron.'},
  {b:8,txt:'Plutarco cuenta también que había quien decía que Roma tomó el nombre de una mujer troyana, Rome, que convenció a las demás de quemar las naves para no seguir viajando, y así se quedaron en el Palatino. Él mismo prefiere la versión de Fabio Píctor, la de Livio, «la más creíble», dice.'}]},
{base:'sabinas',name:'Tarpeya según Propercio',au:'Propercio',wk:'Elegías, libro IV',dt:'hacia el 16 a.C.',fut:false,
 teaser:'una muchacha en la ciudadela, un rey enemigo que hace ejercicios junto a una fuente, una noche de fiesta y una roca con nombre propio.',
 src:'Propercio IV 4; Livio I 11 (la versión del sueño original, con el oro).',
 beats:[
  {b:1,txt:'Livio cuenta que Tarpeya abrió la ciudadela por el oro de los sabinos. Propercio, en una elegía escrita años después, cuenta otra historia: Tarpeya era vestal, y cuando bajaba a buscar agua a la fuente veía a Tito Tacio, el rey sabino, entrenándose con sus armas en el campamento.'},
  {b:1,txt:'Se enamoró de él. Por las noches, en vez de vigilar el fuego de Vesta, pensaba en Tacio. Y le ofreció un trato: le enseñaría el camino a la ciudadela si él se casaba con ella.'},
  {b:2,txt:'Eligió la noche de las Parilias, la fiesta de los pastores y aniversario de Roma, cuando los guardias estarían celebrando. Tacio aceptó la traición, pero no la premió: la castigó, y la roca del Capitolio lleva desde entonces su nombre, la roca Tarpeya.'},
  {b:4,txt:'Para Propercio, Tarpeya no es una codiciosa sino una enamorada, y por eso la compadece un poco. Desde la roca Tarpeya se arrojaba a los traidores: en tu Roma, el nombre sigue siendo una advertencia.'}]},
{base:'sibila',name:'La Sibila según Ovidio',au:'Ovidio',wk:'Metamorfosis XIV',dt:'hacia el 8 d.C.',fut:false,
 teaser:'una profetisa que no es una diosa, un puñado de polvo, mil años y una voz dentro de una jarra.',
 src:'Ovidio, Metamorfosis XIV 101-153; Petronio, Satiricón 48; Virgilio, Eneida VI (la versión del sueño original).',
 beats:[
  {b:0,txt:'Ovidio retoma el viaje de Eneas por donde lo dejó Virgilio, pero le interesa otra cosa: la propia Sibila. Al volver del mundo de los muertos, Eneas, agradecido, le promete un templo y ofrendas de incienso.'},
  {b:1,txt:'Ella lo detiene: «No soy una diosa». Y le cuenta su historia. De joven, Apolo la amaba y le ofreció lo que quisiera. Ella cogió un puñado de polvo y pidió vivir tantos años como granos tenía en la mano.'},
  {b:2,txt:'Se le olvidó pedir también la juventud. Apolo se la ofreció a cambio de su amor, y ella lo rechazó. Así que vive, pero envejece sin parar.'},
  {b:1,txt:'«Ya he vivido setecientos años, y me quedan trescientas cosechas para igualar el número de los granos. Llegará un día en que mi cuerpo se encogerá tanto que nadie me reconocerá; solo quedará mi voz, y la voz me la dejarán los hados.»'},
  {b:0,txt:'Petronio, en el Satiricón, escrito en tiempos de Nerón, hace que un nuevo rico presuma de haber visto en Cumas a la Sibila colgada dentro de una jarra. Los niños le preguntaban: «Sibila, ¿qué quieres?». Y ella contestaba: «Quiero morir».'}]},
{base:'dido_eneas',name:'Ana Perenna, la hermana de Dido',au:'Ovidio',wk:'Fastos III',dt:'hacia el 8 d.C.',fut:false,
 teaser:'unas naves que huyen de Cartago, una mujer que naufraga en el Lacio, una visita en sueños y un río que la acoge.',
 src:'Ovidio, Fastos III 523-696 (la fiesta en 523-542; la historia de Ana en 545-656); Virgilio, Eneida IV (la versión del sueño original).',
 beats:[
  {b:4,fx(S){const A=S.a;A.dido.visible=false;A.pyre.visible=false;A.fire.visible=false;A.anna.visible=true;A.anna.position.set(4,0,40);},fu(t,dt,S){const A=S.a;A.dido.visible=false;armUp(A.anna,null,0);},
   txt:'Virgilio termina con la pira de Dido. Ovidio, en los Fastos, sigue con su hermana, Ana. Muerta la reina, el rey africano Jarbas ocupa Cartago, y Ana tiene que huir por mar.'},
  {b:0,h:17,fx(S){const A=S.a;A.dido.visible=false;A.ene.visible=true;A.anna.visible=true;A.anna.position.set(2,0,-6);A.anna.rotation.y=-Math.PI/2;dvHide(A.guests);A.asc.visible=false;},
   fu(t,dt,S){S.a.dido.visible=false;},
   txt:'Tras años de errar y un naufragio, llega a la costa del Lacio, a Laurento. Allí Eneas, ya casado con Lavinia, la reconoce, llora al recordar a Dido y la acoge en su casa como a una hermana.'},
  {b:0,h:23,fx(S){const A=S.a;A.ene.visible=false;dvHide(A.guests);A.asc.visible=false;A.dido.visible=true;A.dido.position.set(-2,0,-6);A.dido.rotation.y=Math.PI/2;A.anna.position.set(2,0,-6);},
   fu(t,dt,S){S.a.dido.position.y=0.3+Math.sin(t*1.5)*0.15;},
   txt:'Pero Lavinia sospecha de la extranjera y piensa en hacerle daño. De noche, la sombra de Dido se aparece en sueños a su hermana: «Huye. No te quedes en esta casa».'},
  {b:4,fx(S){const A=S.a;A.dido.visible=false;A.pyre.visible=false;A.fire.visible=false;dvHide(A.ships);A.anna.visible=true;},
   fu(t,dt,S){const A=S.a;A.dido.visible=false;const k=clamp(t/11,0,1);A.anna.position.set(lerp(18,2,k),0,lerp(10,80,k));A.anna.rotation.y=Math.atan2(-16,70);walkLegs(A.anna,t*8,0.5);A.anna.visible=t<12;},
   txt:'Ana sale corriendo en camisa por los campos hasta el río Numicio. Allí desaparece: el río la acoge en sus aguas y se convierte en una ninfa, Ana Perenna, la «Ana que dura siempre».'},
  {b:0,h:13,fx(S){const A=S.a;A.dido.visible=A.ene.visible=A.anna.visible=A.asc.visible=false;dvShow(A.guests);},fu(t,dt,S){S.a.dido.visible=false;},
   txt:'Su fiesta cae en los idus de marzo: el pueblo de Roma sale a la orilla del Tíber, come y bebe sobre la hierba, bajo cabañas de ramas, y pide tantos años de vida como copas bebe. Ovidio confiesa que hay otras explicaciones de quién era Ana Perenna: la suya es solo una.'}]},
{base:'r_europa',name:'Europa según Luciano',au:'Luciano de Samósata',wk:'Diálogos marinos 15',dt:'siglo II d.C.',fut:true,
 teaser:'dos vientos que cotillean, un mar en calma, delfines, nereidas y una diosa en una concha.',
 src:'Luciano, Diálogos marinos 15 (Céfiro y Noto); Ovidio, Metamorfosis II 833-875 (la versión del sueño original).',
 dbuild(S){const A=S.a;A.dvD=[];for(let i=0;i<8;i++){const g=new THREE.Group();const m=lam('#7a8a9a');const b=new THREE.Mesh(new THREE.SphereGeometry(0.5,10,8),m);b.scale.set(1,0.6,2.6);g.add(b);box(0.1,0.7,0.6,m,0,0.45,0,g);
   if(i<4){const p=S.person({female:true,chiton:'#cfe6f0',hair:'#5a3a24'},0,0,0);p.position.set(0,0.4,0);p.scale.setScalar(0.85);g.add(p);}S.g.add(g);A.dvD.push(g);g.visible=false;}
   A.dvSh=S.person({female:true,chiton:'#f8e0e8',himation:'#f0c0d0',hair:'#e0b060',glow:'#ffd0e0'},0,-62,0);A.dvSh.visible=false;},
 beats:[
  {b:0,txt:'Luciano, un escritor que vivirá unos cien años después de tu tiempo, cuenta el rapto de Europa como un cotilleo entre dos vientos. Noto, el viento del sur, se lo perdió; Céfiro, el del oeste, lo vio todo y se lo cuenta.'},
  {b:1,txt:'«Ella jugaba en la playa con sus amigas, y Zeus, convertido en toro, se puso a jugar con ellas. Era el más hermoso de los toros. Cuando ella se le sentó encima, salió corriendo al mar y se puso a nadar. Ella, asustada, se agarraba a un cuerno.»'},
  {b:2,d:16,fx(S){dvShow(S.a.dvD);S.a.dvSh.visible=true;},
   fu(t,dt,S){const A=S.a;A.dvD.forEach((g,i)=>{const a=i/8*TAU+t*0.25,x=Math.cos(a)*11,z=-60+Math.sin(a)*8;g.position.set(x,Math.max(0,Math.sin(t*2.4+i))*1.2-0.2,z);g.rotation.y=-a;});A.dvSh.position.y=0.3+Math.sin(t)*0.2;},
   txt:'«Entonces el mar se calmó del todo. Las nereidas salieron montadas en delfines, los tritones tocaban sus caracolas, y Poseidón y Anfitrite iban delante abriendo camino. Afrodita, tendida en una concha, iba echando flores sobre la novia.»'},
  {b:2,fx(S){dvShow(S.a.dvD);S.a.dvSh.visible=true;},fu(t,dt,S){const A=S.a;A.dvD.forEach((g,i)=>{const a=i/8*TAU+t*0.25;g.position.set(Math.cos(a)*11,Math.max(0,Math.sin(t*2.4+i))*1.2-0.2,-60+Math.sin(a)*8);g.rotation.y=-a;});},
   txt:'«Y al llegar a Creta, el toro había desaparecido: Zeus la llevó de la mano a la cueva del Dicte.» Luciano escribe en broma, pero su cortejo marino lo pintarán siglos después muchos artistas.'}]},
{base:'h_gerion',name:'Hércules según los historiadores',au:'Diodoro de Sicilia y Dionisio de Halicarnaso',wk:'Biblioteca histórica IV; Antigüedades romanas I',dt:'siglo I a.C.',fut:false,
 teaser:'tres hermanos con tres ejércitos, un general que recorre el mundo y un bandido en una cueva junto al Tíber.',
 src:'Diodoro Sículo IV 17-18; Dionisio de Halicarnaso I 39-44; Apolodoro II 5, 10 (la versión del sueño original).',
 beats:[
  {b:0,txt:'Los historiadores del tiempo de César y Augusto intentaron contar los trabajos de Hércules sin monstruos. Diodoro de Sicilia dice que en Iberia reinaba Crisaor, que tenía tres hijos, cada uno al mando de su propio ejército: esos eran los «tres cuerpos» de Gerión.'},
  {b:1,txt:'Hércules reunió una flota en Creta, desembarcó en Iberia, venció a los tres hermanos y se llevó sus famosos rebaños. Y en el estrecho levantó las dos columnas, para recordar hasta dónde había llegado.'},
  {b:0,txt:'Dionisio de Halicarnaso da la versión que él llama «más verdadera»: Hércules fue el mayor general de su tiempo, que recorrió con un ejército todas las tierras hasta el Océano acabando con tiranos y fundando ciudades. Y Caco, el monstruo que le robó los bueyes junto al Tíber, era en realidad un jefe de bandidos.'},
  {b:1,txt:'Dionisio cuenta las dos versiones, la fabulosa y la histórica, y deja que el lector elija. Los romanos, en todo caso, siguen honrando a Hércules en el Ara Máxima, junto al Foro Boario.'}]}];
// ---------- construir los episodios divergentes a partir de los originales
function dvBase(id){return EPISODES.find(e=>e.id===id);}
function dvRegionName(x){const I=x>8000?islandOf(x):null;return I?I.name:(MODE==='roma'?'Roma':'Atenas');}
function dvAt(B,salt){const p0=B.at&&B.at();if(!p0)return null;const I0=p0[0]>8000?islandOf(p0[0]):null,far=I0?600:900;
  const C=PLACES.filter(p=>p&&p.name&&p.id&&!/sueno|domus_|_int|casa|prog/.test(p.id)&&(p.x>8000?islandOf(p.x):null)===I0&&Math.hypot(p.x-p0[0],p.z-p0[1])>70&&Math.hypot(p.x-p0[0],p.z-p0[1])<far).sort((a,b)=>a.id<b.id?-1:1);
  let h=0;for(const c of salt)h=(h*31+c.charCodeAt(0))>>>0;
  if(C.length){const p=C[h%C.length];return[p.x+8,p.z+8];}const a=(h%360)*Math.PI/180;return[p0[0]+Math.cos(a)*90,p0[1]+Math.sin(a)*90];}
function dvSync(S,B,i){const from=(S.dvb!==undefined&&i>S.dvb)?S.dvb+1:0;for(let j=from;j<=i;j++){const Bj=B.beats[j];if(!Bj)continue;try{if(Bj.enter)Bj.enter(S);if(j<i&&Bj.upd)Bj.upd(Bj.d||10,0.016,S);}catch(e){}}S.dvb=i;}
function dvMake(D){const B=dvBase(D.base);if(!B||!B.build)return null;const id='dv_'+D.base;let prev=-2;
  const beats=D.beats.map((nb,k)=>{const O=B.beats[nb.b]||B.beats[0];const cut=k===0||nb.b!==prev||!!nb.cam;prev=nb.b;
    const last=k===D.beats.length-1;const tx=nb.txt+(last?'<p class="sub">Fuentes: '+D.src+(D.fut?' Ojo: '+D.au+' escribe después de tu época; este es un sueño del porvenir.':'')+'</p>':'');
    return{h:nb.h!==undefined?nb.h:O.h,cut,cam:nb.cam||O.cam,cam2:nb.cam?(nb.cam2||nb.cam):O.cam2,camf:nb.cam?undefined:O.camf,d:nb.d||O.d||12,storm:O.storm,txt:tx,
      enter(S){dvSync(S,B,nb.b);try{if(nb.fx)nb.fx(S);}catch(e){console.warn('dv fx',e);}},
      upd(t,dt,S){try{if(O.upd)O.upd(t,dt,S);}catch(e){}try{if(nb.fu)nb.fu(t,dt,S);}catch(e){}}};});
  return{id,mode:B.mode,name:D.name,dv:D,col:DV_COL,h:B.h,teaser:D.teaser,
    at:()=>state&&state.seen&&state.seen['dvu:'+id]?dvAt(B,id):null,
    build(S){B.build(S);S.dvb=undefined;try{if(D.dbuild)D.dbuild(S);}catch(e){console.warn('dv build',e);}},
    onStart:B.onStart,onEnd:B.onEnd,upd:B.upd,vt:'Tocas la esfera ámbar…',vf:'Otra versión del mismo mito: la de '+D.au+'.',beats,
    reward(){if(state.seen['dvr:'+id])return;state.seen['dvr:'+id]=1;state.obols=(state.obols||0)+3;try{qAdd('so',2,'Has soñado otra versión de un mito');qAdd('eu',1);}catch(e){}save();try{updateStats();sfxCoin();}catch(e){}
      const L=DV_EPS.filter(e=>e.mode===MODE),d=L.filter(e=>state.seen['dvr:'+e.id]).length;toast('<span class="label">Versión divergente soñada</span><br>'+D.name+' · +3 · '+d+' / '+L.length);}};}
const DV_EPS=[];for(const D of DV_DEFS){const E=dvMake(D);if(E){DV_EPS.push(E);EPISODES.push(E);}}
// ---------- desbloqueo a mitad de partida
function dvMidCount(){return EPISODES.filter(e=>e.mode===MODE&&!e.dv&&!e.hist&&epiDone(e)).length;}
function dvUnlockTick(){if(typeof state==='undefined'||!state||!state.seen||typeof EPI==='undefined')return;const mid=dvMidCount();
  for(const E of DV_EPS){if(E.mode!==MODE)continue;const B=dvBase(E.dv.base),k='dvu:'+E.id;
    if(!state.seen[k]){if(mid<DV_MID||!B||!epiDone(B)||ui!=='play')continue;state.seen[k]=1;save();try{epiSpawn(E);}catch(e){console.warn('dv spawn',e);}
      const p=E.at(),where=p?dvRegionName(p[0]):'';
      setTimeout(()=>{try{jmDlg('◯',E.name,'una esfera divergente','<p><b>Has soñado tantos mitos que empiezan a aparecer sus otras versiones.</b></p><p>En algún lugar de <b>'+where+'</b> brilla ahora una esfera de color ámbar: «'+E.name+'». Dentro se adivinan '+E.teaser+'</p><p class="sub">Los mitos no tenían una versión oficial: cada poeta, historiador o santuario los contaba a su manera, y los autores posteriores los cambiaban, los corregían o intentaban explicarlos.</p>',[['Buscarla',()=>{}]]);}catch(e){}},500);
      return;}
    if(!EPI.spheres.some(s=>s.data===E)){try{epiSpawn(E);}catch(e){}}}
  for(const s of EPI.spheres){if(!s.data||!s.data.dv)continue;const c=epiDone(s.data)&&state.seen['dvr:'+s.data.id]?DV_DONE:DV_COL;if(s.core.material.color.getHex()!==c)s.core.material.color.setHex(c);
    if(Math.hypot(s.x-player.x,s.z-player.z)<300){const gy=floorAt(s.x,s.z);if(isFinite(gy)&&Math.abs(gy-s.gy)>0.3)s.gy=gy;}
    if(!s.amb){s.amb=1;try{s.ring.material=s.ring.material.clone();s.ring.material.color.setHex(0xffd28a);s.inner.material=s.inner.material.clone();s.inner.material.color.setHex(0xfff0d0);s.halo.material=s.halo.material.clone();s.halo.material.color.setHex(0xffa040);
      const lb=labelSprite(s.data.name,'Esfera de sueño divergente');lb.position.copy(s.lb.position);lb.visible=s.lb.visible;s.g.remove(s.lb);s.g.add(lb);s.lb=lb;}catch(e){}}}}
slowTick(()=>{try{dvUnlockTick();}catch(e){console.warn('dv',e);}},2500,'330_esferas_divergentes:182');
// ---------- el diálogo de la esfera
{const f=openSphere;openSphere=function(s){const r=f.apply(this,arguments);try{const E=s.data;
  if(E.dv){const D=E.dv,B=dvBase(D.base),done=!!state.seen['dvr:'+E.id];$('dTitle').textContent='Esfera de sueño divergente · otra versión'+(done?' · ya la has soñado':'');
    $('dBody').innerHTML='<p>Una esfera de luz ámbar, más cálida que las otras. Dentro se mueven sombras: '+E.teaser+'</p><p class="sub">Es otra versión del mito «'+(B?B.name:'')+'», la que cuenta '+D.au+' ('+D.wk+', '+D.dt+'). '+(D.fut?'Ese autor escribe después de tu época: es un sueño del porvenir.':'')+'</p>';}
  else if(epiDone(E)){const V=DV_EPS.find(v=>v.dv.base===E.id);if(V){const p=document.createElement('p');p.className='sub';
    p.innerHTML=state.seen['dvu:'+V.id]?'Hay otra versión de este sueño, de color ámbar, en algún lugar de '+dvRegionName((V.at()||[0])[0])+'.':'Quizá, cuando hayas soñado más, aparezca otra versión de esta historia.';$('dBody').appendChild(p);}}}catch(e){}return r;};}
function dvReport(){return 'Divergentes ('+MODE+'): '+DV_EPS.filter(e=>e.mode===MODE).map(e=>e.id+(state.seen['dvu:'+e.id]?(state.seen['dvr:'+e.id]?'★':'○'):'·')).join(' ')+' · mitos soñados '+dvMidCount();}
