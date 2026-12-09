"""Datos de las secciones «Roma en el arte» (una por capítulo).

Uso: python manual-roma/arte_datos.py
Inserta o reemplaza, al final de cada capítulo, el bloque entre las marcas
<!-- arte:inicio --> y <!-- arte:fin -->. Solo incluye las obras cuya imagen
existe en img/arte/ (cada .jpg va acompañado de un .src con el nombre del
archivo en Wikimedia Commons, que sirve para el crédito).
"""
import html
import pathlib
import re
import urllib.parse

BASE = pathlib.Path(__file__).resolve().parent
ARTE = BASE / "img" / "arte"

# capítulo -> (introducción, [(imagen, título, ficha, comentario), ...])
DATOS = {
    "01": ("Desde el Renacimiento, Roma ha sido para los artistas un espejo en el que mirar el auge y la caída de las civilizaciones.", [
        ("c01-cole", "La consumación del imperio", "Thomas Cole, 1836. New-York Historical Society.",
         "Tercer lienzo de la serie *El curso del imperio*: una capital imaginaria, claramente romana, en su apogeo de mármol y triunfo. Cole la pintó como advertencia a la joven república estadounidense."),
        ("c31-romaantigua", "Roma antigua", "Giovanni Paolo Panini, 1757. Metropolitan Museum of Art, Nueva York.",
         "Una galería imaginaria repleta de «vistas» de los monumentos y estatuas más célebres de la Roma antigua: el catálogo visual de lo que un viajero del Grand Tour esperaba encontrar."),
    ]),
    "02": ("Los relatos de los orígenes —leyendas más que historia— fueron uno de los grandes repertorios de la pintura europea.", [
        ("c02-rubens", "Rómulo y Remo", "Pedro Pablo Rubens, h. 1615-1616. Pinacoteca Capitolina, Roma.",
         "La loba amamanta a los gemelos junto al Tíber, personificado como dios fluvial, mientras el pastor Fáustulo los descubre. El pájaro carpintero recuerda a Marte, padre de los niños."),
        ("c02-sabinas", "La intervención de las sabinas", "Jacques-Louis David, 1799. Museo del Louvre, París.",
         "Hersilia, esposa de Rómulo, se interpone entre su marido y su padre, el sabino Tacio. David pintó la reconciliación tras los años del Terror: una llamada a la concordia civil."),
        ("c02-horacios", "El juramento de los Horacios", "Jacques-Louis David, 1784. Museo del Louvre, París.",
         "Los tres hermanos juran ante su padre combatir contra los Curiacios de Alba Longa (Livio I, 24-26). Se convirtió en icono del neoclasicismo y de la virtud cívica prerrevolucionaria."),
    ]),
    "03": ("La República fue leída por los modernos como escuela de virtud cívica… y de sacrificio.", [
        ("c03-bruto", "Los lictores llevan a Bruto los cuerpos de sus hijos", "Jacques-Louis David, 1789. Museo del Louvre, París.",
         "Lucio Junio Bruto, fundador de la República, hizo ejecutar a sus propios hijos por conspirar a favor de los Tarquinios. Expuesto en el Salón de 1789, el cuadro se leyó en clave revolucionaria."),
        ("c03-anibal", "Tormenta de nieve: Aníbal y su ejército cruzan los Alpes", "J. M. W. Turner, 1812. Tate Britain, Londres.",
         "El ejército cartaginés, diminuto, es engullido por un torbellino de nieve. Turner convirtió la segunda guerra púnica en una meditación sobre la fragilidad humana ante la naturaleza."),
    ]),
    "04": ("Las guerras civiles y la caída de la República dieron a la pintura de historia del siglo XIX sus escenas más dramáticas.", [
        ("c04-cesar", "La muerte de César", "Jean-Léon Gérôme, 1859-1867. Walters Art Museum, Baltimore.",
         "Gérôme evita el momento del apuñalamiento: el cadáver de César yace a los pies de la estatua de Pompeyo mientras los conjurados se alejan blandiendo sus puñales."),
        ("c04-vercingetorix", "Vercingétorix arroja sus armas a los pies de César", "Lionel Royer, 1899. Musée Crozatier, Le Puy-en-Velay.",
         "La rendición de Alesia (52 a. C.) vista por la Francia de la Tercera República, que había hecho del jefe arverno un héroe nacional."),
    ]),
    "05": ("El Principado inventó una imagen del poder que aún hoy reconocemos.", [
        ("c05-augusto", "Augusto de Prima Porta", "Mármol, primera mitad del s. I d. C. (quizá copia de un original en bronce de h. 20 a. C.). Museos Vaticanos.",
         "El emperador como general idealizado: la coraza muestra la devolución de las enseñas de Craso por los partos; el Cupido sobre el delfín alude al origen divino de la familia Julia."),
        ("c05-agrippa", "Una audiencia en casa de Agripa", "Lawrence Alma-Tadema, 1876. Dick Institute, Kilmarnock.",
         "Marco Agripa, mano derecha de Augusto, desciende la escalinata de su palacio entre clientes y peticionarios: la corte imperial imaginada con precisión arqueológica victoriana."),
    ]),
    "06": ("La crisis del siglo III y sus emperadores «excéntricos» alimentaron una imagen de decadencia que la historiografía actual matiza mucho.", [
        ("c06-heliogabalo", "Las rosas de Heliogábalo", "Lawrence Alma-Tadema, 1888. Colección particular.",
         "Ilustra una anécdota de la *Historia Augusta*: el emperador habría asfixiado a sus invitados bajo una lluvia de pétalos. Fuente poco fiable, imagen inolvidable."),
        ("c06-valeriano", "La humillación del emperador Valeriano por Sapor", "Hans Holbein el Joven, h. 1521. Kunstmuseum Basilea.",
         "Según Lactancio, el rey persa usaba al emperador cautivo (260 d. C.) como escabel para montar a caballo. Holbein lo dibujó como ejemplo moral para el ayuntamiento de Basilea."),
    ]),
    "07": ("El final del Imperio de Occidente y el triunfo del cristianismo fueron leídos como tragedia o como renacimiento.", [
        ("c07-milvio", "La batalla del puente Milvio", "Giulio Romano y taller de Rafael, 1520-1524. Sala de Constantino, Museos Vaticanos.",
         "La victoria de Constantino sobre Majencio (312) pintada en el corazón del Vaticano: el triunfo del primer emperador cristiano como fundamento del poder papal."),
        ("c07-saqueo", "El saqueo de Roma por los bárbaros en 410", "Joseph-Noël Sylvestre, 1890. Musée Paul Valéry, Sète.",
         "Los godos de Alarico derriban una estatua imperial. En realidad el saqueo fue relativamente contenido, pero su impacto simbólico —recordemos *La ciudad de Dios* de Agustín— fue enorme."),
        ("c07-destruccion", "Destrucción", "Thomas Cole, 1836. New-York Historical Society.",
         "Cuarto lienzo de *El curso del imperio*: invasores saquean la capital. Cole no representa una Roma concreta, pero la referencia al saqueo de 455 por los vándalos era evidente para sus contemporáneos."),
    ]),
    "08": ("Las instituciones republicanas, sobre todo el Senado, inspiraron a los parlamentos modernos y a sus decoradores.", [
        ("c04-ciceron", "Cicerón denuncia a Catilina", "Cesare Maccari, 1882-1888. Palazzo Madama (Senado de Italia), Roma.",
         "El cónsul pronuncia la primera *Catilinaria* (63 a. C.) mientras Catilina se sienta aislado. Que el fresco decore el Senado italiano dice mucho del prestigio de la institución romana."),
    ]),
    "09": ("El derecho romano llegó a Europa sobre todo a través de la compilación de Justiniano.", [
        ("c09-justiniano", "Justiniano y su corte", "Mosaico, h. 547. Basílica de San Vitale, Rávena.",
         "El emperador que ordenó el *Corpus iuris civilis* aparece con nimbo, rodeado de clérigos, funcionarios y soldados: la imagen del legislador cristiano en la Antigüedad tardía."),
    ]),
    "10": ("Los propios romanos dejaron el mejor retrato de su ejército: los relieves de los monumentos triunfales.", [
        ("c10-trajana", "Legionarios en la Columna Trajana", "Relieve, 113 d. C. (vaciado del Museo Nacional de Historia de Rumanía, Bucarest).",
         "Los soldados de Trajano construyen fortificaciones durante las guerras dácicas. La columna muestra más a los legionarios trabajando —talando, cavando, construyendo— que combatiendo."),
        ("c04-vercingetorix", "Vercingétorix arroja sus armas a los pies de César", "Lionel Royer, 1899. Musée Crozatier, Le Puy-en-Velay.",
         "La victoria de Alesia, culminación de un asedio de manual con doble línea de circunvalación, fue también un triunfo de la ingeniería militar romana."),
    ]),
    "11": ("Hispania tuvo su propia mitología de la resistencia, fijada por la pintura de historia del siglo XIX.", [
        ("c11-numancia", "Último día de Numancia", "Alejo Vera, 1881. Museo del Prado (depositado en Soria).",
         "Los numantinos prefieren la muerte a la rendición ante Escipión Emiliano (133 a. C.). Una imagen central del nacionalismo histórico español."),
        ("c11-viriato", "La muerte de Viriato, jefe de los lusitanos", "José de Madrazo, h. 1807-1808. Museo del Prado, Madrid.",
         "Los lusitanos lloran a su caudillo, asesinado mientras dormía por compañeros comprados por Roma (139 a. C.). La composición sigue el modelo neoclásico de David."),
    ]),
    "12": ("El lujo de las élites romanas fue, para los moralistas antiguos y modernos, el síntoma de la decadencia.", [
        ("c12-decadencia", "Los romanos de la decadencia", "Thomas Couture, 1847. Musée d'Orsay, París.",
         "Una orgía en un atrio mientras las estatuas de los antepasados miran con reproche. Couture ilustra unos versos de Juvenal y critica, de paso, a la burguesía de la Francia de Luis Felipe."),
        ("c05-agrippa", "Una audiencia en casa de Agripa", "Lawrence Alma-Tadema, 1876. Dick Institute, Kilmarnock.",
         "La *salutatio*: los clientes acuden a casa del poderoso. Las relaciones de patronazgo estructuraban toda la sociedad romana."),
    ]),
    "13": ("La esclavitud aparece en el arte moderno sobre todo a través de la escena del mercado.", [
        ("c13-esclavos", "Venta de esclavos en Roma", "Jean-Léon Gérôme, 1884. Walters Art Museum, Baltimore.",
         "Una mujer es exhibida ante los compradores con el cartel (*titulus*) que detalla su origen y cualidades, como exigía el edicto de los ediles. Gérôme mezcla precisión documental y voyeurismo orientalista."),
    ]),
    "14": ("Los retratos de Pompeya nos ponen frente a frente con familias reales.", [
        ("c14-terencio", "Terencio Neón y su esposa", "Fresco de Pompeya, h. 55-79 d. C. Museo Arqueológico Nacional de Nápoles.",
         "Una pareja de Pompeya se hace retratar con los atributos de la cultura escrita: él sostiene un rollo y ella unas tablillas y un estilo. El retrato de un matrimonio que quería mostrarse culto."),
        ("c15-cornelia", "Cornelia, madre de los Gracos", "Angelica Kauffmann, h. 1785. Virginia Museum of Fine Arts, Richmond.",
         "Ante una visitante que presume de joyas, Cornelia presenta a sus hijos: «Estas son mis joyas» (Valerio Máximo IV, 4). La matrona ideal según la tradición romana."),
    ]),
    "15": ("Las mujeres romanas nos miran todavía desde los retratos funerarios y los frescos.", [
        ("c15-fayum", "Retrato de El Fayum", "Encáustica sobre tabla, Egipto romano, s. II d. C.",
         "Los retratos de momia de El Fayum son los rostros más vívidos de la Antigüedad: peinados, joyas y vestidos siguen la moda de Roma."),
        ("c24-safo", "Muchacha con tablillas («Safo»)", "Fresco de Pompeya, h. 50-79 d. C. Museo Arqueológico Nacional de Nápoles.",
         "Una joven se lleva el estilo a los labios mientras sostiene unas tablillas de cera. Más que la poetisa griega, quizá sea una dama pompeyana que quiso ser recordada como mujer instruida."),
        ("c15-cornelia", "Cornelia, madre de los Gracos", "Angelica Kauffmann, h. 1785. Virginia Museum of Fine Arts, Richmond.",
         "El modelo de la matrona, pintado por una de las pocas mujeres que triunfaron en la pintura de historia del siglo XVIII."),
    ]),
    "16": ("La medicina también dejó sus imágenes en las paredes de Pompeya.", [
        ("c16-iapix", "Iápige cura a Eneas", "Fresco de Pompeya (Casa de Sirico), s. I d. C. Museo Arqueológico Nacional de Nápoles.",
         "El médico Iápige extrae con unas pinzas una punta de flecha del muslo de Eneas (*Eneida* XII), mientras Venus trae la hierba curativa. Una rara imagen antigua de cirugía."),
    ]),
    "17": ("La muerte fue en Roma ocasión de memoria: retratos, epitafios y monumentos.", [
        ("c17-fayum", "Retrato de momia de El Fayum", "Encáustica sobre tabla, Egipto romano, s. II d. C.",
         "Pintados en vida o poco después de la muerte, se colocaban sobre el rostro de la momia. Conservan la mirada de personas corrientes del Imperio."),
        ("c32-desolacion", "Desolación", "Thomas Cole, 1836. New-York Historical Society.",
         "Último lienzo de *El curso del imperio*: también las ciudades mueren. Las ruinas de Roma alimentaron la meditación sobre la muerte en el arte europeo."),
    ]),
    "18": ("La arquitectura de Roma, sus calles y edificios, fue el gran tema de los «vedutisti» del siglo XVIII.", [
        ("c31-panteon", "Interior del Panteón", "Giovanni Paolo Panini, h. 1734. National Gallery of Art, Washington.",
         "La cúpula de hormigón más grande de la Antigüedad, con su óculo abierto al cielo, llena de visitantes del siglo XVIII. Panini exagera un poco el espacio para que quepa todo."),
        ("c27-larario", "Larario de la Casa de los Vettii", "Luigi Bazzani, acuarela, 1895.",
         "El santuario doméstico de una gran *domus* pompeyana, pintado poco después de su excavación. Las acuarelas de Bazzani documentan colores de paredes y estucos hoy desvaídos."),
    ]),
    "19": ("Las fiestas del calendario romano fueron un tema predilecto de la pintura académica.", [
        ("c19-saturnales", "Las Saturnales", "Antoine-François Callet, 1783.",
         "La fiesta de diciembre en que se invertía el orden social: banquetes, regalos, juego y esclavos servidos por sus amos. Callet la pintó como alegoría del invierno."),
        ("c19-vendimia", "La fiesta de la vendimia", "Lawrence Alma-Tadema, 1871. Hamburger Kunsthalle.",
         "Una procesión báquica con músicos, ménades y la estatua del dios: la religión romana como fiesta colectiva, reconstruida a partir de relieves y frescos."),
        ("c19-primavera", "Primavera", "Lawrence Alma-Tadema, 1894. J. Paul Getty Museum, Los Ángeles.",
         "Una procesión de niños y muchachas coronados de flores desciende por una escalinata de mármol; evoca las fiestas primaverales romanas, aunque no reproduce ninguna concreta."),
    ]),
    "20": ("Comida y banquete fueron también motivo artístico para los propios romanos.", [
        ("c20-asarotos", "El suelo sin barrer (*asárotos oîkos*)", "Mosaico romano, s. II d. C., según un modelo de Soso de Pérgamo.",
         "Espinas de pescado, conchas, cáscaras y patas de ave «caídas» de la mesa: un divertido trampantojo para el suelo de un comedor, descrito ya por Plinio el Viejo (XXXVI, 184)."),
        ("c12-decadencia", "Los romanos de la decadencia", "Thomas Couture, 1847. Musée d'Orsay, París.",
         "El banquete como emblema del exceso: la mirada moderna, heredera de Juvenal y Petronio, sobre la mesa romana."),
    ]),
    "21": ("Mosaicos y frescos son nuestra mejor fuente para saber cómo vestían los romanos.", [
        ("c21-bikini", "Las «muchachas en biquini»", "Mosaico, s. IV d. C. Villa romana del Casale, Piazza Armerina (Sicilia).",
         "Jóvenes atletas con *strophium* (banda de pecho) y *subligar* hacen ejercicio y reciben premios. Una prenda moderna que en Roma era ropa deportiva o interior."),
        ("c05-augusto", "Augusto de Prima Porta", "Mármol, s. I d. C. Museos Vaticanos.",
         "Coraza y manto militar (*paludamentum*) frente a la toga cívica: el vestido romano era también un lenguaje político."),
    ]),
    "22": ("Las termas, lugar de placer y de sociabilidad, fascinaron a los pintores victorianos.", [
        ("c22-caracalla", "Las termas de Caracalla", "Lawrence Alma-Tadema, 1899. Colección particular.",
         "Damas romanas conversan junto a una piscina bajo bóvedas de mosaico. Alma-Tadema estudió los restos de las termas y los combinó con fantasía."),
        ("c22-tepidarium", "El tepidario", "Lawrence Alma-Tadema, 1881. Lady Lever Art Gallery, Port Sunlight.",
         "Una mujer descansa con un estrígilo en la mano en la sala templada de unas termas. Imagen erótica para el público victoriano, pero con objetos documentados en Pompeya."),
    ]),
    "23": ("Gérôme fijó para siempre la imagen del gladiador; los mosaicos antiguos nos dan la versión romana.", [
        ("c23-pollice", "Pollice verso", "Jean-Léon Gérôme, 1872. Phoenix Art Museum.",
         "El público pide la muerte del vencido con el pulgar. En realidad no sabemos con certeza qué gesto significaba la muerte; la imagen procede del cuadro, no de las fuentes."),
        ("c23-avecaesar", "Ave Caesar, morituri te salutant", "Jean-Léon Gérôme, 1859. Yale University Art Gallery.",
         "La fórmula solo está atestiguada una vez, en la naumaquia de Claudio en el lago Fucino (Suetonio, *Claudio* 21); Gérôme la generalizó."),
        ("c23-zliten", "Gladiadores en el mosaico de Zliten", "Mosaico, Libia romana, s. I-III d. C. (datación discutida). Museo de Trípoli.",
         "Combates de gladiadores, músicos y ejecuciones de condenados (*damnatio ad bestias*) en el borde de un suelo: la visión que los romanos tenían de sus propios espectáculos."),
    ]),
    "24": ("Leer y escribir eran signos de prestigio que los romanos quisieron llevar a sus retratos.", [
        ("c24-safo", "Muchacha con tablillas («Safo»)", "Fresco de Pompeya, h. 50-79 d. C. Museo Arqueológico Nacional de Nápoles.",
         "Tablillas de cera y estilo: los instrumentos con que todo niño romano aprendía a escribir."),
        ("c14-terencio", "Terencio Neón y su esposa", "Fresco de Pompeya, h. 55-79 d. C. Museo Arqueológico Nacional de Nápoles.",
         "Rollo de papiro, díptico y estilo: la alfabetización como marca de estatus en una ciudad de provincias."),
        ("c29-academia", "La Academia de Platón", "Mosaico de Pompeya, s. I a. C. Museo Arqueológico Nacional de Nápoles.",
         "Siete sabios conversan bajo un árbol: la educación superior romana miraba siempre a Grecia."),
    ]),
    "25": ("El comercio dejó en Ostia, el puerto de Roma, un extraordinario catálogo en mosaico.", [
        ("c25-ostia", "Mosaico de la Plaza de las Corporaciones", "Ostia, finales del s. II d. C.",
         "Delante de cada oficina, un mosaico indicaba a qué se dedicaba la corporación: naves, faros, ánforas y medidas de grano. Muchas eran de navieros de África y otras provincias."),
    ]),
    "26": ("Las obras públicas romanas fueron, desde el siglo XVIII, objeto de admiración de viajeros y pintores.", [
        ("c26-pontgard", "El Pont du Gard", "Hubert Robert, 1786. Museo del Louvre, París.",
         "El acueducto de Nimes (s. I d. C.) dominando el paisaje. Robert, «Robert de las ruinas», pintó los monumentos romanos de Provenza para Luis XVI."),
        ("c25-ostia", "Mosaico de la Plaza de las Corporaciones", "Ostia, finales del s. II d. C.",
         "Barcos mercantes como los que unían Roma con África, Hispania y Oriente: el mar fue la gran vía del Imperio."),
    ]),
    "27": ("La religión romana se practicaba sobre todo en casa, ante el larario.", [
        ("c27-larario", "Larario de la Casa de los Vettii, Pompeya", "Luigi Bazzani, acuarela, 1895.",
         "Un pequeño templo de estuco en el que, según la pintura conservada, el genio del dueño de la casa aparece entre dos lares danzantes, con la serpiente protectora debajo. Ante él la familia hacía sus ofrendas."),
        ("c19-vendimia", "La fiesta de la vendimia", "Lawrence Alma-Tadema, 1871. Hamburger Kunsthalle.",
         "Procesión con músicos y estatua divina: los ritos públicos eran también espectáculo y fiesta."),
    ]),
    "28": ("Los cultos mistéricos y el cristianismo primitivo crearon imágenes nuevas, entre lo secreto y lo popular.", [
        ("c28-misterios", "Frescos de la Villa de los Misterios", "Pompeya, h. 60-40 a. C.",
         "Un friso de figuras casi a tamaño natural que parece representar una iniciación en los misterios de Dioniso. Su interpretación exacta sigue discutiéndose."),
        ("c28-pastor", "El Buen Pastor", "Arte paleocristiano, s. III-IV d. C.",
         "El joven con una oveja sobre los hombros, tomado de la iconografía pagana (el *criophoros*), se convirtió en una de las primeras imágenes de Cristo."),
        ("c28-martires", "La última oración de los mártires cristianos", "Jean-Léon Gérôme, 1863-1883. Walters Art Museum, Baltimore.",
         "Los cristianos rezan en la arena mientras salen las fieras. Una imagen muy influyente, aunque hoy sabemos que las persecuciones fueron intermitentes y localizadas."),
    ]),
    "29": ("Filósofos y sabios aparecen en el arte romano y en su relectura moderna.", [
        ("c29-academia", "La Academia de Platón", "Mosaico de Pompeya (villa de T. Siminio Estéfano), s. I a. C. Museo Arqueológico Nacional de Nápoles.",
         "Siete filósofos discuten junto a un reloj de sol y una esfera celeste. La identificación con la escuela de Platón es probable pero no segura."),
        ("c29-seneca", "La muerte de Séneca", "Taller de Rubens, retocado por el maestro, h. 1615. Museo del Prado, Madrid.",
         "El filósofo cordobés, obligado por Nerón a suicidarse (65 d. C.), dicta sus últimas palabras con las venas abiertas en la bañera, como cuenta Tácito (*Anales* XV, 62-64)."),
    ]),
    "30": ("Los poetas latinos inspiraron tanto el arte antiguo como el moderno.", [
        ("c30-virgilio", "Virgilio entre las musas", "Mosaico, s. III d. C. Museo del Bardo, Túnez.",
         "El único retrato antiguo conocido de Virgilio (si es él): sostiene un rollo con un verso de la *Eneida* entre Clío y Melpómene."),
        ("c30-ingres", "Virgilio lee la Eneida ante Augusto, Octavia y Livia", "J.-A.-D. Ingres, h. 1812-1819 (varias versiones).",
         "Según la *Vida* de Donato, Octavia se desmayó al oír los versos dedicados a su hijo muerto, Marcelo (*Eneida* VI, 860-886)."),
        ("c30-ovidio", "Italia antigua: Ovidio desterrado de Roma", "J. M. W. Turner, 1838. Colección particular.",
         "Una Roma dorada al atardecer, vista por el poeta que debe abandonarla (8 d. C.) para morir en el exilio de Tomis."),
    ]),
    "31": ("El arte romano fue redescubierto y celebrado como modelo desde el Renacimiento.", [
        ("c31-romaantigua", "Roma antigua", "Giovanni Paolo Panini, 1757. Metropolitan Museum of Art, Nueva York.",
         "Un salón imaginario lleno de cuadros de monumentos (Panteón, Coliseo, Columna Trajana…) y de esculturas célebres: el canon artístico del siglo XVIII."),
        ("c31-panteon", "Interior del Panteón", "Giovanni Paolo Panini, h. 1734. National Gallery of Art, Washington.",
         "La obra maestra de la arquitectura romana, intacta gracias a su conversión en iglesia en el 609."),
        ("c28-misterios", "Frescos de la Villa de los Misterios", "Pompeya, h. 60-40 a. C.",
         "El «segundo estilo» pompeyano: grandes figuras sobre el famoso fondo rojo."),
    ]),
    "32": ("Las ruinas de Roma han sido, durante siglos, una lección sobre el tiempo.", [
        ("c32-desolacion", "Desolación", "Thomas Cole, 1836. New-York Historical Society.",
         "La capital del imperio, reducida a una columna solitaria cubierta de hiedra. Ninguna obra resume mejor la fascinación romántica por la caída de Roma."),
        ("c30-ovidio", "Italia antigua: Ovidio desterrado de Roma", "J. M. W. Turner, 1838. Colección particular.",
         "La Roma idealizada de los pintores, una de las formas más duraderas del legado romano."),
    ]),
}

INI, FIN = "<!-- arte:inicio -->", "<!-- arte:fin -->"


def md_inline(t):
    return re.sub(r"\*([^*]+)\*", r"<em>\1</em>", html.escape(t, quote=False))


def bloque(intro, obras):
    figs = []
    for img, titulo, ficha, texto in obras:
        jpg, src = ARTE / f"{img}.jpg", ARTE / f"{img}.src"
        if not jpg.exists():
            continue
        nombre = src.read_text(encoding="utf-8").strip()
        enlace = "https://commons.wikimedia.org/wiki/File:" + urllib.parse.quote(nombre.replace(" ", "_"))
        figs.append(
            f'<figure><img src="../img/arte/{img}.jpg" alt="{html.escape(titulo)}" loading="lazy">'
            f"<figcaption><strong>{md_inline(titulo)}</strong>"
            f'<span class="ficha">{md_inline(ficha)}</span>{md_inline(texto)}'
            f'<span class="credito">Imagen: <a href="{enlace}">Wikimedia Commons</a></span></figcaption></figure>'
        )
    if not figs:
        return None
    return f"{INI}\n## Roma en el arte\n\n{intro}\n\n<div class=\"galeria\">\n" + "\n".join(figs) + f"\n</div>\n{FIN}\n"


for num, (intro, obras) in DATOS.items():
    path = next((BASE / "capitulos").glob(f"{num}-*.md"))
    txt = path.read_text(encoding="utf-8")
    txt = re.sub(re.escape(INI) + r".*?" + re.escape(FIN) + r"\n?", "", txt, flags=re.S).rstrip() + "\n"
    b = bloque(intro, obras)
    if b:
        txt += "\n" + b
    path.write_text(txt, encoding="utf-8")
    print(num, "obras:", 0 if not b else b.count("<figure>"))
