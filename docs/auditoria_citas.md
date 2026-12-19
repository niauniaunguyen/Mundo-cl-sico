# Auditoría de las citas antiguas

Generada por `herramientas/auditoria_citas.py` a partir de `fuente/codigo/*.js`. Comprueba que el libro y el capítulo o verso citados **existen** (capítulos de las ediciones de referencia; versos de las ediciones canónicas) y señala los libros perdidos. No comprueba que el pasaje diga lo que el juego le atribuye: para eso, la columna de ejemplos indica dónde mirar (texto griego e inglés en Perseus, latino en The Latin Library, traducción española en la Biblioteca Clásica Gredos).

**Fecha** es la de la obra (aproximada). Las obras posteriores al 386 a.C. no pueden salir en boca de un personaje del modo Atenas, ni las posteriores al 80 d.C. en el modo Roma: ahí solo deben aparecer en la Narración, en las fuentes al pie o señaladas como posteriores (sueños del porvenir).

## Resumen

| Obra | Fecha | Citas | Posterior al 386 a.C. | Posterior al 80 d.C. | Problemas |
|---|---|---|---|---|---|
| Pausanias | 170 d.C. | 326 | sí | sí |  |
| Estrabón | 20 d.C. | 252 | sí | no |  |
| Heródoto | 430 a.C. | 246 | no | no |  |
| Homero, Odisea | 700 a.C. | 158 | no | no |  |
| Tucídides | 400 a.C. | 140 | no | no |  |
| Plinio el Viejo, Historia natural | 77 d.C. | 138 | sí | no |  |
| Apolodoro, Biblioteca | 150 d.C. | 136 | sí | sí |  |
| Virgilio, Eneida | 19 a.C. | 111 | sí | no |  |
| Diodoro Sículo | 30 a.C. | 102 | sí | no |  |
| Tito Livio | 10 d.C. | 100 | sí | no |  |
| Ovidio, Metamorfosis | 8 d.C. | 99 | sí | no |  |
| Homero, Ilíada | 700 a.C. | 95 | no | no |  |
| Hesíodo, Teogonía | 700 a.C. | 78 | no | no |  |
| Aristóteles, Constitución de los atenienses | 330 a.C. | 70 | sí | no |  |
| Jenofonte, Helénicas | 355 a.C. | 68 | sí | no |  |
| Ovidio, Fastos | 8 d.C. | 63 | sí | no |  |
| Tácito, Anales | 116 d.C. | 56 | sí | sí |  |
| Suetonio, Augusto | 121 d.C. | 56 | sí | sí |  |
| Dion Casio | 229 d.C. | 52 | sí | sí |  |
| Marcial | 95 d.C. | 44 | sí | sí |  |
| Hesíodo, Trabajos y días | 700 a.C. | 33 | no | no |  |
| Vitruvio | 20 a.C. | 32 | sí | no |  |
| Platón, República | 375 a.C. | 30 | sí | no |  |
| Suetonio, Tito | 121 d.C. | 28 | sí | sí |  |
| Aristóteles, Política | 330 a.C. | 26 | sí | no |  |
| Juvenal | 120 d.C. | 25 | sí | sí |  |
| Dionisio de Halicarnaso | 7 a.C. | 24 | sí | no |  |
| Suetonio, Claudio | 121 d.C. | 22 | sí | sí |  |
| Jenofonte, Anábasis | 370 a.C. | 15 | sí | no |  |
| Suetonio, Julio César | 121 d.C. | 15 | sí | sí |  |
| Platón, Leyes | 348 a.C. | 13 | sí | no |  |
| Suetonio, Nerón | 121 d.C. | 11 | sí | sí |  |
| Tácito, Historias | 105 d.C. | 11 | sí | sí |  |
| Suetonio, Vespasiano | 121 d.C. | 8 | sí | sí |  |
| Arriano, Anábasis | 140 d.C. | 6 | sí | sí |  |
| Suetonio, Domiciano | 121 d.C. | 5 | sí | sí |  |
| Apuleyo, Metamorfosis | 170 d.C. | 4 | sí | sí |  |
| Suetonio, Calígula | 121 d.C. | 4 | sí | sí |  |
| Suetonio, Tiberio | 121 d.C. | 4 | sí | sí |  |
| Suetonio, Vitelio | 121 d.C. | 1 | sí | sí |  |
| Suetonio, Galba | 121 d.C. | 1 | sí | sí |  |

Total: **2708** referencias comprobadas en 41 obras; **0** con problemas y 1 avisos.

## Problemas encontrados

Ninguno.

## Avisos: libros que solo se conservan en fragmentos o resúmenes

No son errores si la cita sigue la numeración de los fragmentos (Diodoro VI-X y XXI-XL, Livio XI-XX y XLVI-CXLII en las Periochae, Dionisio XII-XX, Dion Casio I-XXXV). Los libros LXI-LXXX de Dion Casio se conservan en el resumen de Xifilino y se citan así con normalidad. Conviene decir «según el resumen de…» cuando el juego se apoya en ellos.

| Cita | Aviso | Dónde |
|---|---|---|
| Diodoro VIII 23 | el libro 8 solo se conserva en fragmentos o resúmenes | `038_esferas_de_sueno.js:984` |

Dion Casio LXI-LXXX (resumen de Xifilino): 34 citas, sobre todo del libro LXVI (Vespasiano y Tito, el incendio del 80 y la inauguración del Anfiteatro).

## Contenido revisado a mano

Las citas más repetidas, leídas una a una el 16/12: el pasaje trata de lo que el juego dice. ✓ en todas.

| Cita | De qué trata el pasaje |
|---|---|
| Aristóteles, Constitución de los atenienses 51 | los magistrados del mercado: agoránomos, metrónomos, sitofílaces y vigilantes del puerto ✓ |
| Aristóteles, Política II 10 | la constitución de Creta comparada con la de Esparta ✓ |
| Heródoto VIII 55 | el templo de Erecteo en la Acrópolis, con el olivo y el «mar» de Atenea y Poseidón; el olivo rebrota tras el incendio persa ✓ |
| Aristóteles, Constitución de los atenienses 60 | los atlotetas de las Panateneas y el aceite de los olivos sagrados para los premios ✓ |
| Heródoto VI 105 | Filípides corre a Esparta y se encuentra con Pan en el monte Partenio ✓ |
| Suetonio, Tito 7 y 8 | la fama de Tito y Berenice; sus obras, la inauguración del Anfiteatro, la erupción del Vesubio, el incendio y la peste ✓ |
| Platón, República X | el mito de Er ✓ |
| Estrabón XVII 1.6-1.10 | Alejandría: el Faro, los puertos, los palacios y el Museo ✓ |
| Dion Casio LXVI 21-25 | el Vesubio (79), el incendio de Roma (80) y los juegos de inauguración del Anfiteatro ✓ |
| Tucídides I 4 | la talasocracia de Minos ✓ |
| Tácito, Anales XI 24 y XI 15 | el discurso de Claudio sobre los galos en el Senado; el colegio de los harúspices ✓ |
| Suetonio, Augusto 49, 71 y 101 | el ejército y la guardia; Augusto y los dados; su testamento, guardado por las vestales ✓ |
| Ovidio, Metamorfosis VIII 183-235 | Dédalo e Ícaro ✓ |
| Homero, Ilíada IX 529-599 | Fénix cuenta la historia de Meleagro ✓ |
| Suetonio, Claudio 20 | las obras públicas de Claudio: acueductos y el puerto de Ostia ✓ |
| Jenofonte, Helénicas V 1, 31 | el texto de la Paz del Rey (386 a.C.), el año del juego ✓ |
| Hesíodo, Teogonía 477-484 | Rea da a luz a Zeus en Creta, junto a Licto ✓ |
| Estrabón XVII 1.46 y III 4, 8 | Tebas de Egipto y el coloso de Memnón; Emporion ✓ |
| Heródoto VII 43 | Jerjes en Ilión: sube a la Pérgamo de Príamo y sacrifica mil bueyes a Atenea Ilíade ✓ |
| Tucídides III 104 | la purificación de Delos y su fiesta, con el himno homérico ✓ |
| Heródoto I 23-24 | Arión y el delfín ✓ |
| Ovidio, Metamorfosis XII 210-535 | lápitas y centauros en la boda de Pirítoo; Ceneo ✓ |
| Heródoto VI 117 | los muertos de Maratón: 6.400 persas y 192 atenienses; Epicelo ✓ |
| Homero, Odisea XII 39-54 | Circe advierte a Ulises de las Sirenas ✓ |

## Citas más repetidas (las primeras que conviene leer)

| Cita | Veces |
|---|---|
| Constitución de los atenienses 51 | 11 |
| Aristóteles, Política II 10 | 11 |
| Heródoto VIII 55 | 10 |
| Constitución de los atenienses 60 | 9 |
| Heródoto VI 105 | 9 |
| Suetonio, Tito 7 | 9 |
| República X | 9 |
| Suetonio, Tito 8 | 8 |
| Estrabón XVII 1.10 | 8 |
| Estrabón XVII 1.9 | 8 |
| Dion Casio LXVI 24 | 7 |
| Estrabón XVII 1.6 | 7 |
| Tucídides I 4 | 6 |
| Leyes I | 6 |
| Aristóteles, Política II | 6 |
| Eneida VI | 6 |
| Anales XI 24 | 6 |
| Suetonio, Augusto 71 | 6 |
| Metamorfosis VIII 183-235 | 5 |
| Constitución de los atenienses 41 | 5 |
| Ilíada IX 529-599 | 5 |
| Dion Casio LXVI 25 | 5 |
| Suetonio, Claudio 20 | 5 |
| Suetonio, Augusto 49 | 5 |
| Anales XI 15 | 5 |
| Suetonio, Augusto 101 | 5 |
| Eneida II | 5 |
| Helénicas V 1, 31 | 5 |
| Hesíodo, Teogonía 477-484 | 5 |
| Estrabón XVII 1.46 | 5 |
| Estrabón III 4, 8 | 5 |
| Constitución de los atenienses 56 | 4 |
| Heródoto VII 43 | 4 |
| República II | 4 |
| Tucídides III 104 | 4 |
| Heródoto I 23-24 | 4 |
| Metamorfosis XII 210-535 | 4 |
| Heródoto VI 117 | 4 |
| Odisea XII 39-54 | 4 |
| Dion Casio LXVI 21-24 | 4 |
