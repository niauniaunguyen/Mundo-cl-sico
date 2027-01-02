// ============================================================ PROPUESTA 7 (24/12), SEGUNDA MITAD: CADA REGIÓN, SU PAISAJE
// 222 (biomas) ya daba a cada región su color de suelo, su bruma y una mezcla de cuatro árboles; las matas, la hierba y la luz seguían siendo
// las mismas en todas partes, y casi ningún destino tenía campos. Ahora cada una de las 15 regiones (PAI_R) tiene:
//  · ÁRBOLES: sus especies (encinas y alcornoques en Hispania; hayas, robles y abedules en el norte; chopos y olmos en el Po; acacias,
//    sicomoros y tarays en Egipto…). Se cambia el modelo y el color de los que ya plantaba 222, sin moverlos de sitio.
//  · MATORRAL alrededor de quien juega: tomillo, jara, esparto, brezo, ajenjo, papiro junto al agua… (en parte de las casillas de 115)
//  · HIERBA: su color, por estación, y si hay mucha o poca.
//  · CULTIVOS: hasta cinco parcelas cerca de la ciudad, con lo que las fuentes dicen que se daba allí, según el mes (verde, dorado, rastrojo).
//  · LUZ: más blanca y dura en Egipto y en las islas; más gris y suave en el norte.
// Todo tiene su texto al mirar con atención. Los cultivos solo existen mientras se está en ese destino y no estorban el paso.
// Licencias: parcelas pequeñas y pocas; las plantas, mayores de lo real y simplificadas; el reparto por región es aproximado.
// ?pai=0 lo apaga. Prefijo pai, objeto PAI. No toca Atenas ni Roma ciudad (su campo es de 007 y 052).
const PAI={on:!/[?&]pai=0/.test(location.search),ctx:null,I:null,wait:0,g:[],reg:new Set(),mat:null,sp:new Map(),pts:[],plots:0,plan:'',ms:0,err:null,mo:-1,seen:new Set(),trees:0};
function paiErr(w,e){if(!PAI.err){PAI.err=w+': '+String(e&&e.message||e).slice(0,120);console.warn('paisajes',w,e);}}
Object.assign(BQSP,{olive:{m:'T_olive',c:'#7f8b5d',w:[0.9,1.15],h:[0.85,1.1]},cork:{m:'T_olive',c:'#5a6a42',w:[1.35,1.7],h:[1.3,1.6]},poplar:{m:'T_cypress',c:'#7f9a4a',w:[1.2,1.5],h:[1.25,1.6]},
  willow:{m:'T_plane',c:'#93a870',w:[0.75,0.95],h:[0.6,0.8]},birch:{m:'T_plane',c:'#8fae55',w:[0.6,0.78],h:[1.0,1.25]},elm:{m:'T_plane',c:'#5f7d3c',w:[0.85,1.05],h:[1.1,1.3]},syc:{m:'T_plane',c:'#6d8440',w:[1.3,1.6],h:[0.75,0.95]},
  acacia:{m:'T_pine',c:'#8a9450',w:[0.85,1.1],h:[0.5,0.65]},tamar:{m:'T_olive',c:'#9aa588',w:[0.7,0.95],h:[0.65,0.85]},carob:{m:'T_olive',c:'#466034',w:[1.15,1.45],h:[0.9,1.1]},oakn:{m:'T_plane',c:'#56733a',w:[0.95,1.15],h:[1.2,1.45]}});
Object.assign(TREE_DEF,{
 cork:['Alcornoque','Una encina de corteza gruesa y blanda, el corcho, que vuelve a crecer cuando se arranca.','Una encina de corteza gruesa. Plinio cuenta que el corcho sirve para las boyas de las redes, para tapar vasijas y para las suelas de invierno de las mujeres (Historia natural 16, 34).'],
 poplar:['Álamo negro','Crece junto a los ríos. Las hermanas de Faetón, de tanto llorarlo, se convirtieron en álamos.','El árbol del Po. Cuando Faetón cayó al río con el carro del Sol, sus hermanas se convirtieron en álamos y sus lágrimas, en ámbar (Ovidio, Metamorfosis 2, 340-366).'],
 willow:['Sauce','Con sus varas flexibles se hacen cestos y se atan las vides.','Con sus varas se hacen cestos y se atan las vides: Catón pone el sauzal en tercer lugar entre lo más útil de una finca (Sobre la agricultura 1, 7).'],
 birch:['Abedul','Un árbol de corteza blanca de los países fríos.','Un árbol de la Galia, de blancura admirable, dice Plinio; con sus varas se hacen los fasces de los magistrados (Historia natural 16, 75).'],
 elm:['Olmo','Da buena sombra y buena madera para puertas.','El marido de la vid: por él trepan las parras. De las viñas sin olmo se dice que están viudas.'],
 syc:['Sicomoro','La higuera de Egipto: los higos salen del tronco y hay que hacerles un corte para que maduren (lo contará Teofrasto, Historia de las plantas 4, 2). De su madera son los ataúdes.','La higuera de Egipto: los higos salen del tronco y hay que hacerles un corte para que maduren (Plinio, Historia natural 13, 56-57). De su madera son los ataúdes.'],
 acacia:['Acacia del Nilo','Con esta madera, dice Heródoto, hacen los egipcios sus barcas de carga, juntando tablas cortas como si fueran ladrillos (2, 96).','Árbol espinoso: de su madera, que no se pudre en el agua, se hacen las costillas de los barcos, y de su savia, la goma (Plinio, Historia natural 13, 63).'],
 tamar:['Taray','Crece donde casi nada crece: en la arena y en las orillas saladas.','Crece donde casi nada crece: en la arena y en las orillas saladas.'],
 carob:['Algarrobo','Árbol siempre verde; sus vainas son dulces, y las comen las personas y el ganado.','Árbol siempre verde; sus vainas son dulces y con ellas se engorda a los cerdos (Columela 7, 9).']});
TREE_DEF.oakn=TREE_DEF.oak;   // el roble del norte, más alto que ancho
// ---------------------------------------------------------------- matorral: [nombre, subtítulo, Atenas, Roma]
const PAI_B={
 tomillo:['Tomillo','mata aromática','Mata baja de flor morada. La miel del Ática debe su fama a este tomillo.','Mata baja de flor morada. La miel de tomillo del Ática es la más famosa del mundo (Plinio, Historia natural 11, 32).'],
 lentisco:['Lentisco','arbusto de resina','Arbusto siempre verde. En Quíos se le hacen cortes y llora una resina, la almáciga, que se masca.','Arbusto siempre verde. El de Quíos da la mejor almáciga, una resina que se masca y aromatiza el vino (Plinio, Historia natural 12, 72).'],
 jara:['Jara','flores como de papel','Arbusto pegajoso de flores grandes y arrugadas. Heródoto cuenta que en Arabia la resina de una mata así, el ládano, se recoge de las barbas de los machos cabríos (3, 112).','Arbusto pegajoso de flores grandes y arrugadas. Su resina, el ládano, se peina de las barbas de las cabras que pastan en él (Plinio, Historia natural 12, 73-74).'],
 retama:['Retama','flor amarilla','Mata de ramas verdes y flor amarilla.','Mata de ramas verdes y flor amarilla. Con sus ramas se hacen ataduras, y las abejas la buscan mucho (Plinio, Historia natural 24, 65).'],
 adelfa:['Adelfa','flor rosa, planta venenosa','Crece en los arroyos que se secan en verano. Es bonita y venenosa.','Crece en los arroyos que se secan en verano. Plinio avisa de que es veneno para las bestias de carga, las cabras y las ovejas (Historia natural 16, 79).'],
 palmito:['Palmito','palmera enana','Palmera que apenas levanta del suelo. Se come su cogollo y con sus hojas se hacen escobas y esteras.','Palmera que apenas levanta del suelo. Los marineros de la flota de Verres, hambrientos, arrancaban sus raíces en Sicilia para comer (Cicerón, Verrinas 2, 5, 87).'],
 esparto:['Esparto','hierba para cuerdas','Hierba dura con la que se trenzan cuerdas.','Hierba dura, sin sembrar. Cerca de Cartago Nova cubre montes enteros: de ella salen las cuerdas de los barcos, las esteras, el calzado y la ropa de los pastores (Plinio, Historia natural 19, 26-30).'],
 lavanda:['Cantueso','espiga morada','Mata olorosa de espiga morada.','Mata olorosa de espiga morada. Los griegos la llaman estécade, porque crece en las islas Estécades, frente a esta costa (Dioscórides 3, 26).'],
 brezo:['Brezo','mata de flor rosada','Mata de flor menuda que cubre los suelos pobres.','Mata de flor menuda que cubre los suelos pobres. Florece en otoño, y su miel es la menos apreciada (Plinio, Historia natural 11, 41).'],
 helecho:['Helecho','planta de sombra','Crece en la umbría y no da flor ni semilla que se vea.','Crece en la umbría y no da flor ni semilla. Su raíz se usa contra las lombrices (Plinio, Historia natural 27, 78-80).'],
 estipa:['Hierba de la estepa','un mar de hierba','Heródoto describe la tierra de los escitas como una llanura cubierta de hierba y bien regada (4, 47). Los árboles son tan escasos que a veces cuecen la carne con los huesos del propio animal (4, 61).','La hierba de las llanuras del norte del mar Negro.'],
 ajenjo:['Ajenjo del Ponto','planta amarga','Mata gris y muy amarga. Teofrasto contará que las ovejas del Ponto que la comen no tienen hiel (Historia de las plantas 9, 17).','Mata gris y muy amarga que se usa como medicina.'],
 silfio:['Silfio','el tesoro de Cirene','La planta que ha hecho rica a Cirene: condimento, verdura y remedio para todo. Está en sus monedas. No se deja cultivar: solo crece silvestre (Heródoto 4, 169; Teofrasto, Historia de las plantas 6, 3).','La planta que hizo rica a Cirene. Ya no queda: la última mata que se encontró se la enviaron a Nerón como curiosidad (Plinio, Historia natural 19, 39).'],
 papiro:['Papiro','caña del Nilo','Con la médula de su tallo se hacen las hojas de los libros; con lo demás, velas, cuerdas y barcas. La parte de abajo se come asada (Heródoto 2, 92).','Con la médula de su tallo, en tiras cruzadas, se hacen las hojas de los libros (Plinio, Historia natural 13, 71-77).'],
 junco:['Juncos','planta de orilla','Crecen donde el suelo está encharcado; con ellos se hacen esteras.','Crecen donde el suelo está encharcado; con ellos se hacen esteras y mechas de lámpara.']};
// ---------------------------------------------------------------- cultivos: [nombre, subtítulo, Atenas, Roma]
const PAI_C={
 trigo:['Campo de trigo','cereal','Se siembra en otoño, con las primeras lluvias, y se siega a comienzos del verano.','Se siembra en otoño y se siega a comienzos del verano. Una parte de la cosecha se guarda para sembrar.'],
 trigo_e:['Campo de trigo','regado por la crecida','La crecida del Nilo riega y abona el campo. Dice Heródoto que a los del delta les basta con esperar a que el río se retire, sembrar y soltar a los cerdos para que hundan la semilla (2, 14).','La crecida del Nilo riega y abona el campo. De este trigo come Roma buena parte del año: llega cada verano con la flota de Alejandría.'],
 trigo_a:['Campo de trigo','el granero de Roma','Trigo de tierra africana.','Plinio habla de campos de Bizacena, en África, que dan ciento cincuenta por uno (Historia natural 18, 94). De aquí sale mucho del trigo que se reparte en Roma.'],
 trigo_p:['Campo de trigo','para Atenas','De estas llanuras sale gran parte del trigo que come Atenas. Los barcos lo cargan en Panticapeo.','Trigo del mar Negro.'],
 cebada:['Campo de cebada','cereal','Aguanta mejor que el trigo la tierra seca y pobre. De ella sale la maza, el pan de cada día.','Aguanta mejor que el trigo la tierra seca. Es pienso para el ganado, y también se castiga con ella: al soldado que falla se le da cebada en vez de trigo.'],
 escanda:['Campo de farro','escanda, el trigo antiguo','Un trigo vestido, con cáscara dura.','El trigo más antiguo de Italia: con él se hacen las gachas y las tortas de los sacrificios. Plinio dice que el pueblo romano vivió trescientos años solo de farro (Historia natural 18, 62).'],
 espelta:['Campo de espelta','trigo de tierra fría','Un trigo de tierra fría.','Un trigo con cáscara que aguanta el frío y la lluvia. Aquí también se hace con cereal una bebida que los romanos miran con desprecio: la cerveza.'],
 mijo:['Campo de mijo','cereal de verano','Un cereal que se siembra en primavera.','Se siembra en primavera y nunca falta el agua. Estrabón dice que el mijo del valle del Po es el mejor remedio contra el hambre, porque resiste cualquier tiempo (5, 1, 12).'],
 lino:['Campo de lino','flor azul','De su tallo sale el hilo de la ropa fresca, y de su semilla, aceite. Los sacerdotes egipcios solo visten lino (Heródoto 2, 37).','De su tallo, puesto a remojo y golpeado, sale el hilo. Plinio se admira de que de una semilla tan pequeña salga la vela que lleva un barco de Italia a Egipto en pocos días (Historia natural 19, 3-4).'],
 vina:['Viña','vides bajas','Las vides crecen bajas y sin apoyo. Se vendimia al final del verano, y el vino se bebe mezclado con agua.','Vides bajas, sin apoyo, como en Hispania, Grecia o África. Se vendimia al final del verano.'],
 vina_a:['Viña en árboles','arbustum','Vides que trepan por los árboles.','Las vides trepan por álamos y olmos y pasan de uno a otro como guirnaldas. Plinio dice que en Campania «se casan con los álamos», y que suben tan alto que el vendimiador pide en su contrato que le paguen la hoguera y la tumba (Historia natural 14, 10).'],
 olivar:['Olivar','olivos en marco','Se plantan bien separados y tardan muchos años en dar fruto: quien planta un olivo piensa en sus hijos.','Se plantan bien separados. La aceituna se recoge en invierno y se lleva al molino.'],
 olivar_b:['Olivar','aceite para Roma','Olivos en hileras.','El aceite de la Bética baja por el río y llega a Roma en ánforas redondas. Con las que se rompen allí junto al Tíber está creciendo un monte.'],
 higuera:['Higueral','higueras','Los higos se comen frescos y secos todo el año. Los del Ática son tan famosos que se contará que a Jerjes se los sirvieron y no quiso probarlos hasta ser dueño de la tierra que los daba (Plutarco, Máximas de reyes 173c).','Los higos se comen frescos y secos, y en invierno hacen de pan y de postre (Plinio, Historia natural 15, 82).'],
 almendro:['Almendros','flor de final del invierno','El primer árbol en florecer. Las almendras de Naxos tienen fama en todas las islas.','El primer árbol en florecer, cuando aún es invierno (Plinio, Historia natural 16, 103).'],
 granado:['Granados','la manzana púnica','El fruto de Perséfone: por comer sus granos tuvo que volver cada año al Hades.','Los romanos la llaman «manzana púnica», porque la conocieron por Cartago (Plinio, Historia natural 13, 112).'],
 palmeral:['Palmeral','palmeras de dátiles','Dan dátiles, sombra, madera, cuerdas y cestos.','Dan dátiles, sombra, madera y cuerdas. Los mejores dátiles son los de Judea, sobre todo los de Jericó (Plinio, Historia natural 13, 26-49).'],
 huerta:['Huerta','coles, cebollas, ajos y lechugas','Coles, cebollas, ajos y puerros. Es la comida de cada día: la carne es para los días de sacrificio.','Coles, puerros y lechugas. Catón tiene la col por la mejor de las verduras y por medicina para casi todo (Sobre la agricultura 156-157).'],
 huerta_e:['Huerta','cebollas, ajos y rábanos','A Heródoto le contaron que en la gran pirámide estaba escrito cuánto se gastó en rábanos, cebollas y ajos para los obreros (2, 125).','Lentejas, cebollas, ajos y melones, regados con el agua del Nilo.'],
 nabos:['Campo de nabos','cosecha de otoño','Se siembran en verano y se comen en invierno.','Al norte del Po, los nabos son la tercera cosecha en importancia, después del vino y del trigo; se comen y se dan al ganado (Plinio, Historia natural 18, 127).'],
 prado:['Prado de siega','hierba para el ganado','Hierba para caballos y bueyes.','Se siega en verano y se guarda como heno. Preguntaron a Catón qué daba más en una finca: «Pasto, si es bueno». ¿Y después? «Pasto, si es regular» (Cicerón, Sobre los deberes 2, 89).'],
 rosas:['Campo de rosas','rosas de Paestum','Rosas.','Las rosas de Paestum florecen dos veces al año: ya las cantó Virgilio (Geórgicas 4, 119). Se hacen con ellas coronas y perfumes.'],
 azafran:['Campo de azafrán','flor morada de otoño','De sus hebras rojas salen un tinte y un perfume.','De sus hebras rojas salen un tinte y un perfume. Plinio alaba el de Cilicia y nombra también el de Centuripa, al pie del Etna (Historia natural 21, 31).']};
// ---------------------------------------------------------------- las regiones (mismas claves que BIO.D). t árboles · m matorral · c cultivos · h hierba [primavera, verano] · hd cuánta · mt matas · l luz [color del sol, sol, cielo]
const PAI_R={
 atica:{t:{olive:3,pine:4,holm:2,cypress:1,wolive:1},m:['tomillo','lentisco','tomillo'],c:['cebada','olivar','vina','higuera','cebada'],h:['#9a9d58','#d0ba80'],hd:0.8,mt:['#8b8c62','#7d7f52','#97946a'],l:['#fff3dc',1.04,0.98]},
 pelop:{t:{olive:2,oak:2,cypress:2,plane:1,pine:1,holm:1},m:['jara','adelfa','retama'],c:['trigo','vina','olivar','cebada','higuera'],h:['#7f9a45','#c2ae6c'],hd:1,mt:['#6f7d48','#7f8450','#62733f'],l:['#fff2da',1.02,1]},
 norte_gr:{t:{oak:4,plane:2,elm:1,pine:1,fir:0.6},m:['helecho','jara','retama'],c:['trigo','prado','vina','cebada','trigo'],h:['#6f9640','#a9a75a'],hd:1.2,mt:['#5f7a3c','#6a7d42','#547036'],l:['#fff2e0',1,1.02]},
 egeo:{t:{wolive:2,carob:1,tamar:1,cypress:0.4},m:['tomillo','lentisco','tomillo'],c:['cebada','vina','higuera','cebada'],h:['#b0a468','#d8c690'],hd:0.45,mt:['#99946e','#8a8662','#a69c78'],l:['#fffaf0',1.1,1.05]},
 jonicas:{t:{cypress:4,olive:3,holm:1,carob:0.5},m:['retama','lentisco','jara'],c:['olivar','vina','trigo','olivar'],h:['#6f9a42','#b0ac60'],hd:1.15,mt:['#5a7538','#667c40','#4f6a34'],l:['#fff4e0',1.02,1.02]},
 jonia:{t:{oak:2,plane:2,pine:2,carob:1,olive:1},m:['adelfa','lentisco','tomillo'],c:['trigo','higuera','vina','olivar'],h:['#8a9c4c','#cbb272'],hd:0.95,mt:['#788048','#868a54','#6a7842'],l:['#fff0d4',1.03,1]},
 egipto:{t:{acacia:2,syc:2,tamar:2},m:['papiro','junco'],c:['trigo_e','lino','palmeral','huerta_e','trigo_e'],h:['#8fa048','#a8a45a'],hd:0.3,mt:['#9a9258','#a89a62','#86884c'],l:['#fff6dc',1.12,1.04]},
 estepa:{t:{willow:2,wpoplar:1,poplar:1},m:['estipa','ajenjo','estipa'],c:['trigo_p','prado','mijo','trigo_p'],h:['#b2b264','#d2c07a'],hd:1.6,mt:['#a3a068','#b0a870','#959862'],l:['#fdf2e0',0.98,1.04]},
 creta:{t:{cypress:3,holm:2,carob:2,wolive:2,plane:0.6},m:['jara','tomillo','lentisco'],c:['cebada','olivar','vina','olivar'],h:['#94984f','#ceb679'],hd:0.8,mt:['#7f8252','#8d8a5e','#717a48'],l:['#fff4dc',1.06,1]},
 italia:{t:{pine:3,holm:2,oak:2,cypress:2,elm:1,chestnut:0.7},m:['retama','helecho','jara'],c:['escanda','vina_a','olivar','huerta','escanda'],h:['#6f9c3e','#a8a854'],hd:1.15,mt:['#5f7838','#6b7f42','#54702f'],l:['#fff1d8',1,1]},
 sur:{t:{carob:2,wolive:2,olive:2,pine:1.5,holm:1},m:['palmito','retama','lentisco'],c:['trigo','olivar','vina','almendro'],h:['#a09f50','#d6bd78'],hd:0.8,mt:['#83834c','#928c58','#727a42'],l:['#fff2d4',1.06,1]},
 padana:{t:{poplar:4,elm:2,willow:2,oak:1},m:['helecho','junco'],c:['mijo','vina_a','nabos','prado','escanda'],h:['#5f9a38','#7fa246'],hd:1.45,mt:['#4f7a30','#5a8238','#46702c'],l:['#f8f0e4',0.93,1.08]},
 hispania:{t:{holm:4,cork:2,wolive:2,pine:1},m:['jara','esparto','palmito'],c:['olivar_b','trigo','vina','olivar_b'],h:['#a4a052','#dabb74'],hd:0.8,mt:['#85834e','#968c58','#74783f'],l:['#fff0d2',1.06,0.99]},
 norte:{t:{oakn:4,beech:3,birch:2,elm:1},m:['brezo','helecho','helecho'],c:['espelta','prado','cebada','prado'],h:['#5a8440','#6f9048'],hd:1.6,mt:['#4a7030','#557a38','#406628'],l:['#eef0f0',0.84,1.14]},
 africa:{t:{carob:2,wolive:2,acacia:1,tamar:1,cypress:0.4},m:['palmito','esparto'],c:['trigo_a','olivar','granado','palmeral','trigo_a'],h:['#aea25a','#dcc07c'],hd:0.55,mt:['#99905a','#a69a64','#88844c'],l:['#fff4d8',1.1,1.02]},
 oriente:{t:{carob:2,oak:1,cypress:1,syc:0.7,olive:2},m:['adelfa','lentisco','tomillo'],c:['trigo','vina','higuera','olivar'],h:['#a09e56','#d8be80'],hd:0.7,mt:['#87865a','#948f64','#777c4c'],l:['#fff3d8',1.08,1]}};
// lo propio de un destino concreto (cambia solo lo que se dice)
const PAI_X={atenas:{cirene:{m:['silfio','lentisco'],c:['trigo','olivar','cebada'],t:{cypress:2,carob:2,wolive:1}},naxos:{c:['almendro','vina','cebada','higuera']},quios:{m:['lentisco','lentisco','tomillo'],c:['vina','vina','higuera']},tasos:{c:['vina','olivar','vina'],t:{pine:3,plane:1,oak:1}},
  larisa:{c:['trigo','prado','trigo','prado']},samotracia:{t:{oak:3,plane:1,holm:1}},corcira:{t:{cypress:4,olive:4}}},
 roma:{cartnova:{m:['esparto','esparto','palmito'],c:['trigo','olivar']},corduba:{c:['olivar_b','olivar_b','trigo','vina']},barcino:{c:['vina','vina','trigo']},emporiae:{c:['lino','vina','trigo']},tarraco:{c:['vina','lino','olivar','trigo']},
  massilia:{t:{pine:3,holm:2,wolive:1,cypress:1},m:['lavanda','tomillo','lavanda'],c:['vina','olivar','vina'],h:['#98a052','#cdb672'],hd:0.8,mt:['#7f8450','#8d8c5c','#707a46'],l:['#fff3dc',1.03,1]},
  nemausus:{t:{pine:2,holm:3,cypress:1,olive:1},m:['lavanda','jara','tomillo'],c:['vina','trigo','olivar'],h:['#98a052','#cdb672'],hd:0.8,mt:['#7f8450','#8d8c5c','#707a46'],l:['#fff3dc',1.03,1]},
  salona:{t:{pine:3,holm:1,cypress:2,olive:1},m:['lavanda','lentisco'],c:['vina','olivar','higuera'],h:['#98a052','#cdb672'],hd:0.7,l:['#fff4e0',1.04,1]},
  caledonia:{t:{bpine:3,birch:4},m:['brezo','brezo','helecho'],c:[]},londinium:{t:{oakn:3,elm:2,birch:2,willow:1}},alpes:{t:{fir:4,bpine:3,beech:1},c:['prado','espelta','prado'],m:['helecho','brezo']},
  liguria:{t:{chestnut:2,pine:2,holm:2,olive:1},m:['retama','jara','helecho'],c:['vina','olivar']},campania:{c:['vina_a','escanda','vina_a','huerta']},lucania:{c:['rosas','trigo','olivar','rosas']},aetna:{c:['vina','azafran','vina','almendro'],m:['retama','retama','palmito']},
  cartago:{c:['trigo_a','granado','olivar','trigo_a']},galilaea:{c:['trigo','palmeral','higuera','vina']},hierosolyma:{c:['olivar','palmeral','vina']},cyrene:{m:['lentisco','esparto'],c:['trigo','olivar','cebada'],t:{cypress:2,carob:2,wolive:1}},
  delos:{c:['cebada']},menfis:{},alejandria:{c:['vina','lino','huerta_e','trigo_e']}}};
const PAI_RC=new Map();
function paiOf(I){if(!I||!PAI.on)return null;const k=MODE+I.id;if(PAI_RC.has(k))return PAI_RC.get(k);let b=null;const L=BIO.M[MODE]||{};for(const r in L)if((' '+L[r]+' ').includes(' '+I.id+' ')){b=r;break;}const X=(PAI_X[MODE]||{})[I.id],G={rubico:'padana',tebas_eg:'egipto',emporion386:'hispania',caere386:'italia',cirene:'africa',cyrene:'africa'}[I.id],r=PAI_R[G||b]?Object.assign({k:G||b},PAI_R[G||b],X||{}):null;PAI_RC.set(k,r);return r;}
function paiPick(W,u){let s=0;for(const k in W)s+=W[k];let p=u*s;for(const k in W){p-=W[k];if(p<0)return k;}return Object.keys(W)[0];}
// ================================================================ 1. ÁRBOLES: mientras destTrees planta, cada árbol recibe la especie de la región
{const f=destTrees;destTrees=function(I){const o=PAI.ctx;try{PAI.ctx=(typeof FORESTS!=='undefined'&&FORESTS[I.id])?null:paiOf(I);}catch(e){PAI.ctx=null;}try{return f.apply(this,arguments);}finally{PAI.ctx=o;}};}
{const f=placeModules;placeModules=function(p,items,opt){const B=PAI.ctx;if(!B||!/^T_(olive|cypress|pine|plane)$/.test(p)||!items.length)return f.apply(this,arguments);
  const by={};for(const it of items){const sp=paiPick(B.t,hash(it.x*0.83+3.1,it.z*0.47-1.7)),S=BQSP[sp],a=hash(it.x,it.z*1.3),b=hash(it.z,it.x*1.7),w=S.w[0]+a*(S.w[1]-S.w[0]),h=S.h[0]+b*(S.h[1]-S.h[0]);
    (by[S.m]=by[S.m]||[]).push(Object.assign({},it,{sx:w,sy:h,sz:w*(0.93+a*0.14),cf:new THREE.Color(S.c).offsetHSL((a-0.5)*0.04,(b-0.5)*0.1,(a-0.5)*0.09)}));PAI.trees++;
    const T=TRG.get(Math.floor(it.x/30)+','+Math.floor(it.z/30));if(T)for(const q of T)if(Math.abs(q[0]-it.x)<0.01&&Math.abs(q[1]-it.z)<0.01)q[2]=sp;}
  for(const m in by){if(m==='FIR'||m==='CEDAR')forProc(m,by[m]);else f.call(this,m,by[m],{far:m==='T_pine'?1900:1600});}};}
// ================================================================ 2. GEOMETRÍAS: piezas sencillas con su color en los vértices, en una sola malla por planta
function paiGeo(parts){const pos=[],nor=[],col=[],c=new THREE.Color();for(const[g0,cl,M]of parts){const g=g0.index?g0.toNonIndexed():g0.clone();if(M)g.applyMatrix4(M);const P=g.attributes.position,N=g.attributes.normal;c.set(cl);let y0=1e9,y1=-1e9;for(let i=0;i<P.count;i++){const y=P.getY(i);if(y<y0)y0=y;if(y>y1)y1=y;}
    for(let i=0;i<P.count;i++){const k=0.72+0.28*(P.getY(i)-y0)/Math.max(0.01,y1-y0);pos.push(P.getX(i),P.getY(i),P.getZ(i));nor.push(N.getX(i),N.getY(i),N.getZ(i));col.push(c.r*k,c.g*k,c.b*k);}}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));G.setAttribute('color',new THREE.Float32BufferAttribute(col,3));G.computeBoundingSphere();return G;}
function paiM(x,y,z,rx,ry,rz,sx,sy,sz){return new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0,'YXZ')),new THREE.Vector3(sx===undefined?1:sx,sy===undefined?(sx===undefined?1:sx):sy,sz===undefined?(sx===undefined?1:sx):sz));}
function paiBlob(x,y,z,sx,sy,c,d){const g=new THREE.IcosahedronGeometry(0.5,d||0),P=g.attributes.position,N=g.attributes.normal;   // (v579) luz redondeada: con una normal por cara, la mata parecía un bloque tallado
  for(let i=0;i<P.count;i++){const a=P.getX(i),b=P.getY(i),e=P.getZ(i),k=0.8+0.38*hash(Math.round(a*50+x*9),Math.round(b*50+e*31));P.setXYZ(i,a*k,b*k,e*k);N.setXYZ(i,a*2,b*2,e*2);}return[g,c,paiM(x,y,z,0.3,x*7+z*3,0.2,sx,sy,sx)];}
// hojas en cinta: n tiras que salen del centro, se abren «ab» y se curvan hacia fuera
function paiBlades(n,h,ab,w,c,seed,droop){const pos=[],idx=[];for(let i=0;i<n;i++){const a=i/n*TAU+hash(i,seed)*0.8,hh=h*(0.7+hash(i,seed+3)*0.5),o=ab*(0.45+hash(i,seed+5)*0.75),fx=-Math.sin(a)*w,fz=Math.cos(a)*w,b=pos.length/3;
    for(let s=0;s<=2;s++){const t=s/2,r=o*(droop?Math.pow(t,1.2):t*t),y=hh*(droop?Math.sin(t*2.1)/Math.sin(1.57):t),q=s===2?0.15:1;pos.push(Math.cos(a)*r-fx*q,y,Math.sin(a)*r-fz*q,Math.cos(a)*r+fx*q,y,Math.sin(a)*r+fz*q);}
    for(let s=0;s<2;s++){const k=b+s*2;idx.push(k,k+1,k+3,k,k+3,k+2,k,k+3,k+1,k,k+2,k+3);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);const N=[];for(let i=0;i<pos.length/3;i++)N.push(0,1,0);g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return[g,c,null];}
// hojas de palmera: arcos que suben y caen, anchos en el medio y con las dos mitades en V
function paiFronds(n,up,len,c,seed){const pos=[],nor=[],idx=[];for(let i=0;i<n;i++){const a=i/n*TAU+hash(i,seed)*0.35,l=len*(0.88+hash(i,seed+1)*0.24),u=up*(0.8+hash(i,seed+2)*0.4),ca=Math.cos(a),sa=Math.sin(a),b=pos.length/3;
    for(let s=0;s<=5;s++){const t=s/5,r=l*(t-0.12*t*t),y=7+u*Math.sin(t*2.2)-1.5*t*t,w=0.03+0.3*Math.pow(Math.sin(Math.PI*Math.min(1,t*0.93+0.05)),0.7);for(const k of[-1,0,1]){pos.push(ca*r-sa*w*k,y-(k?w*0.55:0),sa*r+ca*w*k);const e=0.5*k;nor.push(ca*t*0.5-sa*e,0.8,sa*t*0.5+ca*e);}}
    for(let s=0;s<5;s++)for(let k=0;k<2;k++){const o=b+s*3+k;idx.push(o,o+1,o+4,o,o+4,o+3,o,o+4,o+1,o,o+3,o+4);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setIndex(idx);return[g,c,null];}
function paiDots(n,r,y0,y1,s,c,seed){const L=[];for(let i=0;i<n;i++){const a=hash(i,seed)*TAU,q=r*Math.sqrt(hash(i,seed+2)),t=1-q/Math.max(0.01,r*1.25);L.push([new THREE.OctahedronGeometry(s,0),c,paiM(Math.cos(a)*q,y0+(y1-y0)*Math.sqrt(Math.max(0,t)),Math.sin(a)*q,0,a,0)]);}return L;}
function paiStick(x,z,h,r,c,tx,tz){return[new THREE.CylinderGeometry(r*0.7,r,h,4,1,true),c,paiM(x+(tz||0)*h/2,h/2,z-(tx||0)*h/2,-(tx||0),0,-(tz||0))];}
const PAI_G={
 tomillo:()=>paiGeo([paiBlob(0,0.1,0,0.6,0.3,'#66743f',1),paiBlades(34,0.34,0.42,0.02,'#74834a',2),...paiDots(30,0.42,0.2,0.4,0.035,'#a87fc8',1)]),
 lentisco:()=>paiGeo([paiBlob(0,0.42,0,1.25,1.0,'#46602f',1),paiBlob(0.5,0.3,0.25,0.85,0.7,'#52703a',0),paiBlob(-0.4,0.28,-0.35,0.8,0.65,'#3f582c',0),...paiDots(6,0.5,0.6,0.95,0.045,'#a8402c',4)]),
 jara:()=>paiGeo([paiBlob(0,0.4,0,0.95,1.0,'#5f7446',1),paiBlob(0.35,0.3,-0.2,0.6,0.6,'#6b7f50',0),...paiDots(13,0.46,0.5,0.98,0.08,'#f6f0ee',7)]),
 retama:()=>paiGeo([paiBlades(22,1.25,0.6,0.02,'#5d8038',11),...paiDots(26,0.55,0.75,1.3,0.06,'#f0c92a',12)]),
 adelfa:()=>paiGeo([paiBlades(16,1.5,0.75,0.05,'#4d7040',21),paiBlob(0,0.75,0,1.0,1.1,'#557a48',0),...paiDots(16,0.6,0.95,1.55,0.085,'#e27a9c',22)]),
 palmito:()=>{const L=[];for(let i=0;i<9;i++){const a=i/9*TAU,t=0.55+hash(i,31)*0.5;for(let k=-2;k<=2;k++){const g=new THREE.ConeGeometry(0.045,0.62,3,1);g.translate(0,0.31,0);L.push([g,i%2?'#6f8f4a':'#7f9c56',paiM(Math.cos(a)*0.42,0.3+t*0.25,Math.sin(a)*0.42,0,-a+Math.PI/2,0).multiply(paiM(0,0,0,t,0,k*0.36))]);}L.push([new THREE.CylinderGeometry(0.014,0.02,0.62,3),'#7a8a4a',paiM(Math.cos(a)*0.22,0.2+t*0.12,Math.sin(a)*0.22,0,-a+Math.PI/2,0).multiply(paiM(0,0,0,0.9,0,0))]);}return paiGeo(L);},
 esparto:()=>paiGeo([paiBlades(34,0.95,0.7,0.014,'#a3a35c',41),paiBlades(16,1.25,0.45,0.01,'#c9b878',42)]),
 lavanda:()=>paiGeo([paiBlades(20,0.5,0.4,0.014,'#8a9a78',51),...[...Array(13)].map((_,i)=>[new THREE.ConeGeometry(0.035,0.17,4),'#7a4fb0',paiM(Math.cos(i*2.4)*0.36*Math.sqrt(i/13),0.52+hash(i,5)*0.12,Math.sin(i*2.4)*0.36*Math.sqrt(i/13))])]),
 brezo:()=>paiGeo([paiBlob(0,0.17,0,0.9,0.5,'#5d5a40',1),paiBlob(0.45,0.12,0.25,0.6,0.36,'#665f48',0),...paiDots(34,0.46,0.24,0.46,0.05,'#b8709e',61)]),
 helecho:()=>paiGeo([paiBlades(11,0.62,0.85,0.1,'#5f8f3a',71,1),paiBlades(6,0.75,0.45,0.08,'#74a348',72,1)]),
 estipa:()=>paiGeo([paiBlades(22,0.7,0.35,0.012,'#a8a860',81),paiBlades(18,0.95,0.42,0.013,'#e6dcb4',82,0)]),
 ajenjo:()=>paiGeo([paiBlob(0,0.14,0,0.5,0.4,'#8a9678',1),paiBlades(32,0.6,0.42,0.022,'#a9b594',91),...paiDots(8,0.3,0.4,0.68,0.035,'#d6c860',92)]),
 silfio:()=>paiGeo([paiBlades(9,0.42,0.75,0.12,'#6f9440',101,1),[new THREE.CylinderGeometry(0.045,0.075,1.15,7),'#8fae4e',paiM(0,0.57,0)],...[...Array(7)].map((_,i)=>[new THREE.SphereGeometry(0.105,6,4),'#e2c53a',paiM(i?Math.cos(i)*0.21:0,1.2+(i?0:0.08),i?Math.sin(i)*0.21:0,0,0,0,1,0.7,1)])]),
 papiro:()=>{const L=[];for(let i=0;i<7;i++){const a=i*2.4,r=0.12+0.09*i,x=Math.cos(a)*r,z=Math.sin(a)*r,h=1.9+hash(i,111)*0.9;L.push([new THREE.CylinderGeometry(0.014,0.028,h,4,1,true),'#6f9446',paiM(x,h/2,z)]);const[g]=paiBlades(12,0.34,0.36,0.01,'#a9ba5e',112+i,1);L.push([g,'#a9ba5e',paiM(x,h-0.03,z)]);}return paiGeo(L);},
 junco:()=>paiGeo([paiBlades(26,1.35,0.3,0.014,'#6b8a48',121),...[...Array(5)].map((_,i)=>[new THREE.CylinderGeometry(0.03,0.03,0.16,5),'#6a4a30',paiM(Math.cos(i*2.1)*0.13,1.18+0.05*i,Math.sin(i*2.1)*0.13)])]),
 // cultivos
 vina:mo=>{const inv=mo>=11||mo<=1,L=[[new THREE.CylinderGeometry(0.05,0.075,0.5,5),'#5a4330',paiM(0,0.25,0,0.12,0,0.1)]];if(inv)for(let i=0;i<4;i++)L.push(paiStick(0,0,0.5,0.018,'#6a4e38',Math.cos(i*1.6)*0.7,Math.sin(i*1.6)*0.7));
  else{const c=mo>=9?'#b0702f':'#5f8a36',d=mo>=9?'#c48a3a':'#6f9a42';L.push(paiBlob(0,0.72,0,0.95,0.62,c,1),paiBlob(0.34,0.6,0.2,0.6,0.5,d,0),paiBlob(-0.3,0.62,-0.24,0.6,0.5,d,0));if(mo>=7&&mo<=9)for(let i=0;i<4;i++)L.push([new THREE.ConeGeometry(0.075,0.2,5),'#4a2850',paiM(Math.cos(i*1.6)*0.42,0.42,Math.sin(i*1.6)*0.42,Math.PI,0,0)]);}return paiGeo(L);},
 vina_a:mo=>{const inv=mo>=11||mo<=1,oto=mo>=9&&!inv,L=[[new THREE.CylinderGeometry(0.1,0.16,3.4,6),'#6a5540',paiM(0,1.7,0)],[new THREE.CylinderGeometry(0.04,0.05,2.2,4),'#503a28',paiM(0.17,1.1,0.05,0,0,-0.03)]];
  if(!inv)L.push(paiBlob(0,3.9,0,1.7,2.3,oto?'#a89a40':'#6d8f45',1),paiBlob(0.5,3.2,0.2,1.1,1.2,oto?'#b08a3a':'#5f8238',0));const n=6,W=5;for(let i=0;i<n;i++){const t=(i+0.5)/n,y=2.15-Math.sin(t*Math.PI)*0.75,sl=-Math.cos(t*Math.PI)*0.45;L.push([new THREE.CylinderGeometry(0.025,0.025,W/n*1.08,4),'#5a4030',paiM(t*W,y,0,0,0,Math.PI/2+sl)]);
   if(!inv){L.push(paiBlob(t*W,y-0.05,0,0.75,0.55,oto?'#b5652c':'#5c8a34',0));if(mo>=7&&mo<=9&&i%2)L.push([new THREE.ConeGeometry(0.08,0.24,5),'#4a2850',paiM(t*W,y-0.38,0.08,Math.PI,0,0)]);}}return paiGeo(L);},
 palma:()=>{const L=[];for(let i=0;i<5;i++)L.push([new THREE.CylinderGeometry(0.2-i*0.012,0.25-i*0.014,1.45,7),i%2?'#7a6248':'#6d563e',paiM(0,0.72+i*1.42,0)]);for(const[n,up,len,c,s]of[[12,0.55,2.7,'#4a6b2e',171],[10,1.5,2.2,'#58793a',172]])L.push(paiFronds(n,up,len,c,s));
  for(let i=0;i<5;i++)L.push([new THREE.IcosahedronGeometry(0.24,0),'#b5722e',paiM(Math.cos(i*1.26)*0.42,6.7,Math.sin(i*1.26)*0.42,0,0,0,0.8,1.5,0.8)]);return paiGeo(L);},
 col:()=>paiGeo([paiBlades(9,0.3,0.42,0.12,'#6f9a62',131,1),paiBlob(0,0.17,0,0.36,0.32,'#8fb37a',0)]),
 cebolla:()=>paiGeo([paiBlades(8,0.5,0.2,0.016,'#6f9a4a',132)]),
 nabo:()=>paiGeo([paiBlades(9,0.42,0.3,0.07,'#5f9038',133,1),[new THREE.SphereGeometry(0.09,6,4),'#d8c0d0',paiM(0,0.03,0)]]),
 rosa:mo=>paiGeo([paiBlob(0,0.35,0,0.6,0.7,'#4d7236',1),...((mo>=3&&mo<=5)||mo===8||mo===9?paiDots(11,0.3,0.4,0.74,0.075,'#d8506a',134):[])]),
 azafran:mo=>paiGeo([paiBlades(8,0.24,0.14,0.012,'#6a9048',135),...(mo>=9&&mo<=10?paiDots(4,0.1,0.14,0.2,0.055,'#9a6ad0',136):[])]),
 linof:()=>paiGeo(paiDots(9,0.75,0.5,0.62,0.05,'#6f8fe0',137)),
 heno:()=>paiGeo([[new THREE.LatheGeometry([[1.15,0],[1.3,0.45],[1.22,1],[0.95,1.6],[0.5,2.15],[0,2.45]].map(q=>new THREE.Vector2(q[0],q[1])),9),'#b8a45c',null],paiBlades(26,0.5,1.75,0.03,'#c2b06a',151),[new THREE.CylinderGeometry(0.035,0.035,0.7,4),'#6a5540',paiM(0,2.6,0)]])};
const PAI_GC=new Map();
function paiG(k,mo){const kk=k+(mo===undefined?'':'|'+mo);let g=PAI_GC.get(kk);if(!g){g=PAI_G[k](mo);PAI_GC.set(kk,g);}return g;}
function paiMat(){if(!PAI.mat){PAI.mat=new THREE.MeshLambertMaterial({vertexColors:true});n2Sway(PAI.mat,0.05,'pai');}return PAI.mat;}
function paiInst(geo,mat,items,nc){const m=new THREE.InstancedMesh(geo,mat,Math.max(1,items.length||nc||1));m.count=items.length;Object.assign(m.userData,{noSeal:1,noCull:1,noMerge:1,noInst:1,noCol:1,chunk:true,pai:1});m.castShadow=false;m.receiveShadow=true;m.frustumCulled=false;
  for(let i=0;i<items.length;i++)m.setMatrixAt(i,items[i].m);if(items.length&&items[0].c)for(let i=0;i<items.length;i++)m.setColorAt(i,items[i].c);scene.add(m);return m;}
// ================================================================ 3. HIERBA y MATAS: mismo reparto, color de la región
{const f=grPal;grPal=function(green){const r=f.apply(this,arguments);try{const B=PAI.I&&paiOf(PAI.I);if(!B||!B.h)return r;let mo=3;try{mo=calNow().mo;}catch(e){}const sum=mo>=5&&mo<=8,c=new THREE.Color(B.h[sum?1:0]);
  if(!sum&&(mo>=9&&mo<=10))c.lerp(new THREE.Color(B.h[1]),0.5);return[0,0.035,-0.035].map(d=>'#'+c.clone().offsetHSL(d*0.4,0,d).getHexString());}catch(e){return r;}};}
{const f=grCell;grCell=function(i,j){const r=f(i,j);if(!r||r.pai)return r;r.pai=1;try{const x=(i+0.5)*GR.C;if(x>8000){const B=paiOf(islandOf(x));if(B&&B.hd)r.d=clamp(r.d*B.hd,0,1.35);}}catch(e){}return r;};}
{const f=grgBuild;grgBuild=function(){const r=f.apply(this,arguments);try{const B=PAI.I&&paiOf(PAI.I);if(B&&B.h&&GRG.c){const p=grPal(false),t=new THREE.Color(p[0]).multiplyScalar(0.72),A=GRG.c.array;for(let i=0;i<A.length;i+=3){A[i]=t.r;A[i+1]=t.g;A[i+2]=t.b;}GRG.c.needsUpdate=true;}}catch(e){}return r;};}
{const C=new Map();const f=gdCell;gdCell=function(i,j){const r=f(i,j);if(!r||r.pai!==undefined||r.k!==2)return r;r.pai=0;try{if(r.x>8000){const I=islandOf(r.x),B=paiOf(I);if(B){const u=hash(i*13+1,j*17+5);if(B.mt){let L=C.get(B);if(!L){L=B.mt.map(c=>new THREE.Color(c));C.set(B,L);}r.c=L[Math.floor(hash(i+9,j+4)*L.length)];}
    const wet=(r.t<2.6&&B.m[0]==='papiro')||riverWater(r.x+7,r.z)!==null||riverWater(r.x-7,r.z)!==null||riverWater(r.x,r.z+7)!==null||riverWater(r.x,r.z-7)!==null,M=B.m.filter(k=>k!=='papiro'&&k!=='junco');
    if(wet){const w=B.m.find(k=>k==='papiro')||'junco';if(u<0.7){r.sp=w;r.k=3;}}else if(M.length&&u<0.62){r.sp=M[Math.floor(hash(i*3+2,j*5+9)*M.length)];r.k=3;}}}}catch(e){}return r;};}
// el matorral de la región: se rehace a la vez que las matas de 115
{const f=gdTick;gdTick=function(){const cx=GD.cx,cz=GD.cz,r=f.apply(this,arguments);if(PAI.on&&GD.rk&&(GD.cx!==cx||GD.cz!==cz))try{paiShrubs();}catch(e){paiErr('matorral',e);}return r;};}
function paiShrubs(){const P=player,B=P.x>8000&&paiOf(islandOf(P.x)),by={};PAI.pts.length=0;if(B){let low=false;try{low=k9Tier()==='bajo';}catch(e){}const C=GD.C,R=GD.R*(low?0.75:1);
    for(let i=Math.floor((P.x-R)/C),i1=Math.floor((P.x+R)/C);i<=i1;i++)for(let j=Math.floor((P.z-R)/C),j1=Math.floor((P.z+R)/C);j<=j1;j++){const c=gdCell(i,j);if(!c||c.k!==3)continue;const d=Math.hypot(c.x-P.x,c.z-P.z);if(d>R)continue;if(paiInPlot(c.x,c.z))continue;
      const n=low?1:1+Math.floor(hash(i+6,j*3)*3),L=by[c.sp]=by[c.sp]||[];for(let k=0;k<n&&L.length<420;k++){const x=c.x+(k?(hash(i,k+j)-0.5)*3:0),z=c.z+(k?(hash(j,k+i*3)-0.5)*3:0),s=(0.75+hash(x,z)*0.55)*Math.min(1,(R-d)/8+0.15);L.push({m:paiM(x,(k?terrainH(x,z):c.t)-0.04,z,0,hash(z,x)*TAU,0,s,s*(0.85+hash(x*3,z)*0.3),s)});if(!k)PAI.pts.push([x,c.t,z,c.sp]);}}}
  for(const[k,m]of PAI.sp)if(!by[k])m.count=0;
  for(const k in by){let m=PAI.sp.get(k);if(!m){m=paiInst(paiG(k),paiMat(),[],420);PAI.sp.set(k,m);}const L=by[k];for(let i=0;i<L.length;i++)m.setMatrixAt(i,L[i].m);m.count=L.length;m.instanceMatrix.needsUpdate=true;}}
// ================================================================ 4. CULTIVOS
const PAI_PL=[];   // parcelas del destino actual: {x,z,a,w,d,k}
function paiInPlot(x,z){for(const p of PAI_PL){const dx=x-p.x,dz=z-p.z,c=Math.cos(p.a),s=Math.sin(p.a);if(Math.abs(dx*c-dz*s)<p.w/2+1.5&&Math.abs(dx*s+dz*c)<p.d/2+1.5)return true;}return false;}
function paiSites(I,B,n){const T=I.town||I,RL=forRng((I.seed||1)*3.77+11),out=[],t0=performance.now(),job=/^(aemilia|corinto|liguria)$/.test(I.id);
  const near=PLACES.filter(p=>Math.abs(p.x-I.x)<I.R*2&&Math.abs(p.z-I.z)<I.R*2),np=(typeof npcObjs!=='undefined'?npcObjs:[]).filter(o=>Math.abs(o.x-I.x)<I.R*2&&Math.abs(o.z-I.z)<I.R*2),st=(I.dir?[I.x+I.dir[0]*I.R,I.z+I.dir[1]*I.R]:[I.x,I.z]);
  for(let t=0;t<1300&&out.length<n&&performance.now()-t0<140;t++){const wide=t>420,mini=t>800&&out.length<3,w=mini?22:wide?30:44,d=mini?15:wide?22:32,a0=RL()*TAU,r=70+Math.pow(RL(),0.8)*(I.R*1.05-70),q=t%3===0?st:[T.x,T.z],x=q[0]+Math.cos(a0)*r,z=q[1]+Math.sin(a0)*r,a=Math.round(RL()*4)*0.35+hash(I.seed||1,2),h=terrainH(x,z);
    if(h<2||h>vegTop(I)||h>95+(T.h||terrainH(T.x,T.z)||0)||Math.hypot(x-I.x,z-I.z)>I.R*1.3)continue;if(out.some(p=>Math.hypot(x-p.x,z-p.z)<(p.w+w)/2+8))continue;
    if(near.some(p=>Math.hypot(x-p.x,z-p.z)<w/2+9))continue;if(np.some(o=>Math.hypot(x-o.x,z-o.z)<(job?75:w/2+7)))continue;if((I.pads||[]).some(p=>p.r<60&&Math.hypot(x-p.x,z-p.z)<p.r+w/2+2))continue;
    if(footprints.some(f=>Math.abs(f.x-x)<w&&Math.abs(f.z-z)<w&&!f.noFlat&&Math.hypot(f.x-x,f.z-z)<(f.r||Math.max(f.w||0,f.d||0)/2)+w/2))continue;
    let ok=true,lo=1e9,hi=-1e9;for(let i=-4;i<=4&&ok;i++)for(let j=-3;j<=3&&ok;j++){const p=toW(i*w/8,j*d/6,x,z,a),y=terrainH(p[0],p[1]);lo=Math.min(lo,y);hi=Math.max(hi,y);if(hi-lo>(wide?11:7)||y<1.6||riverWater(p[0],p[1])!==null||!isFree(p[0],p[1],1.2))ok=false;}
    if(!ok)continue;out.push({x,z,a,w,d,sl:hi-lo});}
  return out;}
function paiMonth(k,r){let mo=3;try{mo=calNow().mo;}catch(e){}if(/_e$/.test(k))mo+=2;else if(r==='norte')mo-=1;return(mo+12)%12;}
// cereales: verde en invierno y primavera, dorado antes de la siega y después, rastrojo; el mijo, al revés (es de verano)
function paiCereal(k,mo){if(k==='mijo')return mo>=4&&mo<=6?['#7fa04a',0.8,0]:mo>=7&&mo<=8?['#c9a850',1.05,1]:['#b49a68',0.2,0];
  const H={cebada:0.85,espelta:1.15,escanda:1.1}[k]||1;return mo>=10||mo<=1?['#7f9f4c',0.3,0]:mo<=3?['#86a84c',0.75*H,0]:mo===4?['#b5ae58',H,1]:mo===5?['#dcb85e',H,1]:['#c9b07a',0.2,0];}
function paiPlot(p,I,B,low){const k=p.k,mo=paiMonth(k,B.k),L=[],add=(geo,mat,items,far)=>{if(!items.length)return;const m=paiInst(geo,mat,items);PAI.g.push({m,x:p.x,z:p.z,far:far||380,own:mat!==PAI.mat});return m;};
  const grid=(sx,sz,fn,jt)=>{for(let u=-p.w/2+sx/2;u<p.w/2;u+=sx)for(let v=-p.d/2+sz/2;v<p.d/2;v+=sz){const j=jt===undefined?0.12:jt,q=toW(u+(hash(u+p.x,v)-0.5)*sx*j*2,v+(hash(v+p.z,u)-0.5)*sz*j*2,p.x,p.z,p.a);fn(q[0],q[1],hash(q[0],q[1]),hash(q[1],q[0]),u,v);}};
  const Y=(x,z)=>terrainH(x,z)-0.03;
  if(/^(trigo|cebada|espelta|escanda|mijo|lino|prado)/.test(k)){const li=k==='lino',pr=k==='prado',C=li?(mo<=5||mo>=11?['#7d9c5a',0.62,0]:['#b7a672',0.2,0]):pr?(mo>=6&&mo<=8?['#a5a458',0.22,0]:[B.h[0],0.6,0]):paiCereal(k,mo),st=low?2.4:1.8;
    grid(st,st,(x,z,a,b)=>L.push({m:paiM(x,Y(x,z),z,0,a*TAU,0,0.9+b*0.25,0.88+a*0.26,0.9+b*0.25)}),0.25);
    add(clumpGeo(C[1],12,!!C[2],st*1.35),cropMat(C[0],!!C[2],C[2]?1:2),L,k==='prado'?300:420);
    if(li&&mo>=2&&mo<=5){const F=[];grid(2.4,2.4,(x,z,a)=>F.push({m:paiM(x,Y(x,z),z,0,a*TAU,0)}),0.3);add(paiG('linof'),paiMat(),F,170);}
    if(pr&&mo>=5&&mo<=9){const F=[];for(let i=0;i<4;i++){const q=toW((hash(i,p.x)-0.5)*p.w*0.7,(hash(p.z,i)-0.5)*p.d*0.7,p.x,p.z,p.a);F.push({m:paiM(q[0],Y(q[0],q[1]),q[1],0,i,0)});}add(paiG('heno'),paiMat(),F,520);}}
  else if(k==='vina'){grid(2.1,low?2.6:1.9,(x,z,a,b)=>L.push({m:paiM(x,Y(x,z),z,0,a*TAU,0,0.85+b*0.3)}),0.06);add(paiG('vina',mo),paiMat(),L,340);}
  else if(k==='vina_a'){grid(5,5.4,(x,z,a,b,u)=>{if(u>p.w/2-5)return;const q=toW(1,0,0,0,p.a),h0=terrainH(x,z),h1=terrainH(x+q[0]*5,z+q[1]*5);L.push({m:paiM(x,h0-0.05,z,0,p.a,0).multiply(new THREE.Matrix4().set(1,0,0,0,(h1-h0)/5,1,0,0,0,0,1,0,0,0,0,1))});},0);add(paiG('vina_a',mo),paiMat(),L,460);}
  else if(k==='huerta'||k==='huerta_e'||k==='nabos'||k==='rosas'||k==='azafran'){const S={nabos:[['nabo'],0.9],rosas:[['rosa'],1.5],azafran:[['azafran'],0.7],huerta:[['col','cebolla','col'],0.95],huerta_e:[['cebolla','col','cebolla'],0.8]}[k],W=S[0].map(()=>[]),e=low?S[1]*1.35:S[1];
    grid(e*1.35,e,(x,z,a,b,u)=>{const t=Math.floor((u+p.w/2)/p.w*W.length*2)%W.length;if(W[t].length<900)W[t].push({m:paiM(x,Y(x,z),z,0,a*TAU,0,0.85+b*0.35)});},0.05);S[0].forEach((g,i)=>add(paiG(g,g==='rosa'||g==='azafran'?mo:undefined),paiMat(),W[i],g==='rosa'?300:190));}
  else if(k==='palmeral'){grid(8.5,8,(x,z,a,b)=>L.push({m:paiM(x,Y(x,z),z,(a-0.5)*0.12,a*TAU,(b-0.5)*0.12,0.85+b*0.35)}),0.12);const m=add(paiG('palma'),paiMat(),L,900);if(m)m.castShadow=!low;}
  else{const S=/^olivar/.test(k)?{c:'#7f8b5d',s:1,e:8.5}:k==='higuera'?{c:mo>=11||mo<=1?'#8a7a60':'#6f9440',s:0.72,e:8}:k==='almendro'?{c:mo<=1?'#f0d8de':mo===2?'#dfe0b8':'#8aa056',s:0.68,e:7.5}:{c:mo>=11||mo<=1?'#8a7a50':'#5f8a3a',s:0.55,e:6.5};   // árboles frutales: el olivo de Blender, con su tamaño y su color
    grid(S.e,S.e,(x,z,a,b)=>{const s=S.s*(0.88+b*0.24);L.push({m:paiM(x,terrainH(x,z)-0.02,z,0,a*TAU,0,s*1.05,s,s*1.05),c:new THREE.Color(S.c).offsetHSL((a-0.5)*0.03,0,(b-0.5)*0.07)});},0.05);
    for(const nm in GLB.parts){if(nm!=='T_olive'&&nm.indexOf('T_olive_')!==0)continue;for(const m of GLB.parts[nm].meshes){const key=TINT[m.role];let mat=key?whiteRole(m.role):roleMat(m.role);if(m.role==='foliage'){mat=windMat(mat);try{vegPrep(m.geo);}catch(e){}}const im=paiInst(m.geo,mat,key?L:L.map(o=>({m:o.m})));im.castShadow=!low;PAI.g.push({m:im,x:p.x,z:p.z,far:900});}}
    if(k==='granado'&&mo>=7&&mo<=10){add(paiGeo(paiDots(9,1.1,1.6,2.6,0.1,'#b83a28',140)),paiMat(),L.map(o=>({m:o.m})),120);}}
  const key='pai_'+k+(I.id||'');if(!PAI.reg.has(key+p.x)){PAI.reg.add(key+p.x);for(const u of[-0.3,0.3])for(const v of[-0.28,0.28]){const q=toW(u*p.w,v*p.d,p.x,p.z,p.a);atReg(q[0],q[1],terrainH(q[0],q[1])+0.7,'pai_'+k,p.w*0.2);}}}
for(const k in PAI_C)ATX_DEF['pai_'+k]=[PAI_C[k][0],PAI_C[k][1],PAI_C[k][2],PAI_C[k][3],0.8,75];
function paiClear(){for(const o of PAI.g){scene.remove(o.m);if(o.m.isInstancedMesh){try{o.m.dispose();}catch(e){}if(o.own&&o.m.material&&o.m.material.map&&o.m.material.alphaTest>0&&!o.m.material.userData.wind){o.m.material.map.dispose();o.m.material.dispose();o.m.geometry.dispose();}}}PAI.g.length=0;PAI_PL.length=0;PAI.plots=0;PAI.plan='';}
function paiBuild(I){paiClear();const B=paiOf(I);if(!B||!B.c.length||!GLB.ok)return;const t0=performance.now();let low=false;try{low=k9Tier()==='bajo';}catch(e){}
  const S=I._pai=I._pai||paiSites(I,B,5),n=Math.min(S.length,low?3:5);for(let i=0;i<n;i++){const p=Object.assign({},S[i],{k:B.c[i%B.c.length]});PAI_PL.push(p);try{paiPlot(p,I,B,low);}catch(e){paiErr('parcela '+p.k,e);}}
  PAI.plots=n;PAI.plan=PAI_PL.map(p=>p.k).join(', ');PAI.ms=performance.now()-t0;GD.cx=1e9;}
let _paiT=0;
function paiTick(dt){_paiT-=dt;if(_paiT>0)return;_paiT=0.4;const P=player,I=P.x>8000&&P.feet<500?islandOf(P.x):null;let mo=-1;try{mo=calNow().mo;}catch(e){}
  if(I!==PAI.I){if(PAI.g.length)paiClear();PAI.I=I;PAI.wait=2;GR.cx=1e9;GD.cx=1e9;return;}
  if(!I||(typeof INT2!=='undefined'&&INT2.in))return;
  if(PAI.wait>0){if(!I.mesh)return;PAI.wait--;if(PAI.wait===0){PAI.mo=mo;paiBuild(I);}return;}
  if(mo!==PAI.mo){PAI.mo=mo;paiBuild(I);}
  let low=false;try{low=k9Tier()==='bajo';}catch(e){}const k=low?0.65:1;for(const o of PAI.g)o.m.visible=Math.hypot(o.x-P.x,o.z-P.z)<o.far*k;}
if(PAI.on)gfHook('504_paisajes_propios',function(dt){if(ui==='start')return;try{paiTick(dt);}catch(e){paiErr('ciclo',e);}});
// mirar con atención: el matorral de cerca
{const f=atCands;atCands=function(){const C=f.apply(this,arguments);try{const P=player,M=MODE==='roma'?3:2;for(const q of PAI.pts){if(Math.abs(q[0]-P.x)>24||Math.abs(q[2]-P.z)>24)continue;const D=PAI_B[q[3]];C.push({x:q[0],y:q[1]+0.45,z:q[2],r:0.8,far:24,bias:0.3,name:D[0],sub:D[1],def:atShort(D[M]),txt:()=>D[M]});}}catch(e){}return C;};}
// y el suelo de una parcela dice qué se cultiva allí
{const f=atGround;atGround=function(){const g=f.apply(this,arguments);try{if(g&&PAI_PL.length)for(const p of PAI_PL)if(paiInPlot(g.x,g.z)&&Math.hypot(g.x-p.x,g.z-p.z)<(p.w+p.d)/2){const D=PAI_C[p.k],M=MODE==='roma'?3:2;return{x:g.x,y:g.y,z:g.z,name:D[0],sub:D[1],def:atShort(D[M]),txt:()=>D[M]};}}catch(e){}return g;};}
// ================================================================ 5. LUZ de la región, solo de día y al aire libre
{const c=new THREE.Color(),f=updateSky;updateSky=function(){const r=f.apply(this,arguments);if(!PAI.on||!PAI.I)return r;try{const B=paiOf(PAI.I);if(B&&B.l&&DAYF>0.05&&nocFuera()){const k=DAYF;sun.color.lerp(c.set(B.l[0]),0.45*k*clamp((SUNDIR.y-0.15)/0.35,0,1));sun.intensity*=1+(B.l[1]-1)*k;hemi.intensity*=1+(B.l[2]-1)*k;}}catch(e){paiErr('luz',e);}return r;};}
function paiReport(){if(!PAI.on)return 'Paisajes propios: apagado (?pai=0)';const B=PAI.I&&paiOf(PAI.I);let n=0,t=0;for(const o of PAI.g)if(o.m.isInstancedMesh){n+=o.m.count;if(o.m.visible)t+=o.m.count*(o.m.geometry.index?o.m.geometry.index.count:o.m.geometry.attributes.position.count)/3;}
  return 'Paisajes propios: '+(B?B.k+' · '+PAI.plots+' parcelas ('+PAI.plan+'), '+n+' plantas, '+Math.round(t/1000)+' mil triángulos, '+PAI.ms.toFixed(0)+' ms · matorral '+[...PAI.sp].filter(q=>q[1].count).map(q=>q[0]+' '+q[1].count).join(', '):'fuera de los destinos')+' · árboles con especie '+PAI.trees+(PAI.err?' · error: '+PAI.err:'');}
