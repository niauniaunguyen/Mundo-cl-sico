// ============================================================ PEQUEÑOS MISTERIOS SIN VIOLENCIA (4/12)
// 6. Seis casos cortos (tres en cada época) que se encargan a pie de calle: alguien te para y te cuenta su problema. Usan el motor de
//    misiones (303): visitar sitios y tomar notas, y al final deducir. Cada uno termina con la explicación histórica y sus fuentes.
//    También aparecen en el tablón, en la categoría «Misterios».
const JPMYS=[
{id:'mys_fiala',mode:'atenas',cat:'Misterios',t:'La fíala que falta',sub:'Los tesoreros de Atenea echan en falta una copa de plata.',glyph:'Φ',who:'Un tesorero de Atenea',start:['partenon',-30,30],
 intro:'Un tesorero de la diosa (tamías) está pálido: «Al hacer el recuento, falta una fíala de plata, una copa de ofrendas. Si no aparece, la pagamos nosotros. ¿Me ayudas a buscarla?»',
 steps:[{k:'visit',txt:'Pregunta en el Partenón, en el Erecteion y en la Calcoteca.',list:[
   {at:'partenon',who:'Un esclavo público',title:'El Partenón',say:'«Las fíalas están en la sala de atrás, colgadas por pesos. Hace días se llevaron algunas a otro sitio para limpiar las estanterías.»',note:'Movieron algunas fíalas para limpiar.'},
   {at:'erecteion',who:'Una sacerdotisa',title:'El Erecteion',say:'«Aquí guardamos lo de la diosa vieja, Atenea Polias. Vino un escriba con unas tablillas a copiar la lista del año pasado.»',note:'Un escriba copió la lista del año pasado.'},
   {at:'calcoteca',who:'Un guarda',title:'La Calcoteca',say:'«¿Una fíala? Aquí hay bronces y armas… Ah, y una caja que trajeron hace poco, cerrada y sellada por los tesoreros de antes.»',note:'En la Calcoteca hay una caja sellada por la junta anterior.'}]},
  {k:'quiz',intro:'Juntas tus notas.',notes:true,q:'¿Qué ha pasado con la fíala?',opts:['La robó el esclavo público','La junta anterior la guardó en la Calcoteca y está en su lista de entrega','La sacerdotisa la fundió','Nunca existió'],ok:1,
   why:'Cada año los tesoreros entregaban los tesoros a los siguientes, pieza por pieza y con su peso, y lo grababan en piedra. La fíala está anotada en la lista de entrega: solo la cambiaron de sitio.',fail:'Repasa: ¿quién selló la caja y qué copiaba el escriba?'}],
 end:'Abrís la caja ante testigos y ahí está la fíala, con su peso anotado. Los inventarios de los tesoreros de Atenea se grababan cada año en estelas (IG II² 1370-1424 son del siglo IV a.C.): gracias a ellos sabemos qué había en el Partenón.',
 src:'Aristóteles, Constitución de los atenienses 47,1; IG I³ 292-362 e IG II² 1370-1424 (inventarios). Libro: D. Harris, The Treasures of the Parthenon and Erechtheion (1995).',rew:{q:[['so',2],['eu',1]],c:6}},
{id:'mys_teseion',mode:'atenas',cat:'Misterios',t:'El esclavo que se fue al altar',sub:'Un esclavo ha desaparecido de un taller. ¿Adónde ha ido?',glyph:'Θ',who:'Un fabricante de lámparas',start:['mercado',20,-18],
 intro:'«Mi esclavo Manes no ha venido hoy al taller. No ha robado nada, pero si se ha escapado… ¿Me ayudas a saber dónde está?»',
 steps:[{k:'visit',txt:'Pregunta en el mercado, en la fuente y en el monumento de los Epónimos.',list:[
   {at:'mercado',who:'Una vendedora de cintas',title:'El mercado',say:'«¿Manes? Pasó temprano, muy serio. Decía que no aguantaba más los golpes.»',note:'Manes se quejaba de malos tratos.'},
   {at:'fuente',who:'Un aguador',title:'La fuente',say:'«Le vi ir hacia el este del ágora, al recinto de Teseo. Los esclavos saben que allí no se les puede sacar a la fuerza.»',note:'Fue hacia el santuario de Teseo.'},
   {at:'eponimos',who:'Un anciano',title:'Los Epónimos',say:'«Si se ha sentado en el altar de Teseo, tiene derecho a pedir que lo vendan a otro amo. Es costumbre antigua.»',note:'En el altar de Teseo puede pedir que lo vendan.'}]},
  {k:'quiz',intro:'Encuentras a Manes sentado junto al altar del Teseion. Tu cliente llega detrás.',notes:true,q:'¿Qué puede pasar ahora, según la costumbre de Atenas?',opts:['El amo puede sacarlo a la fuerza','Manes queda libre','Manes puede pedir que lo vendan a otro amo','Lo juzga la Asamblea'],ok:2,
   why:'El santuario de Teseo (Teseion) era un asilo para esclavos maltratados: desde allí podían pedir ser vendidos a otro amo (prâsis). No eran libres, pero escapaban de un mal amo. Nota: el templo dórico que domina el ágora no es el Teseion, aunque así se le llamó mucho tiempo: es el Hefestion. El Teseion real no se ha encontrado.',fail:'Repasa lo que dijo el anciano.'}],
 end:'El fabricante refunfuña, pero acepta vender a Manes a un vecino que trata mejor a su gente. Atenas no prohibía la esclavitud: solo ponía algunos límites a sus abusos.',
 src:'Aristófanes, Caballeros 1311-1312; Plutarco, Teseo 36,2 (posterior). Libro: P. Hunt, Ancient Greek and Roman Slavery (2018).',rew:{q:[['lo',2],['eu',1]],c:6}},
{id:'mys_vino_a',mode:'atenas',cat:'Misterios',t:'El vino aguado del ágora',sub:'Un cliente dice que un tabernero le vende vino con agua.',glyph:'Ο',who:'Un cliente enfadado',start:['fuente',-16,12],
 intro:'«¡Me ha vendido vino «puro» de Tasos y sabe a agua de fuente! ¿Quién le pone orden a esto?»',
 steps:[{k:'visit',txt:'Investiga en el mercado, la fuente y el Metroon.',list:[
   {at:'mercado',who:'Otro vinatero',title:'El mercado',say:'«Ese vende más barato que nadie el vino de Tasos. Echa cuentas: o lo roba o lo estira.»',note:'Vende vino de Tasos más barato que nadie.'},
   {at:'fuente',who:'Una aguadora',title:'La fuente',say:'«Su esclavo viene tres veces cada mañana con un cántaro grande. Mucha agua para una taberna.»',note:'Su esclavo llena mucha agua cada mañana.'},
   {at:'metroon',who:'Un escriba',title:'El Metroon',say:'«Para el mercado están los agoranomos: diez, sorteados, cinco aquí y cinco en el Pireo. Vigilan que lo que se vende sea puro y sin trampas.»',note:'Los agoranomos vigilan que la mercancía no esté adulterada.'}]},
  {k:'quiz',intro:'Tienes pruebas.',notes:true,q:'¿A quién hay que acudir y por qué?',opts:['A los agoranomos: vender vino mezclado como puro es un fraude','A nadie: en Grecia el vino siempre se bebía con agua','Al arconte rey','A los generales'],ok:0,
   why:'El vino se bebía mezclado, pero en la crátera y al gusto de quien lo bebía; venderlo ya aguado como puro era engañar. Los agoranomos se encargaban de la calidad de las mercancías; los metronomos, de pesas y medidas.',fail:'Mira la nota del Metroon.'}],
 end:'Los agoranomos prueban el vino y multan al tabernero. Mezclar el vino era normal (beberlo puro se tenía por cosa de bárbaros), pero el que mezcla es el cliente.',
 src:'Aristóteles, Constitución de los atenienses 51,1-2; Platón, Leyes 917b-c (sobre el fraude en el mercado); Ateneo X 427a-b (posterior). ',rew:{q:[['lo',1],['so',2]],c:6}},
{id:'mys_perro',mode:'roma',cat:'Misterios',t:'El perro perdido',sub:'Una niña ha perdido a su perro. Síguele la pista por la ciudad.',glyph:'C',who:'Una niña de la Subura',start:['ro_subura',-14,-14],
 intro:'«¡Celer se ha escapado! Es un perro pequeño, de pelo rojizo. Mi madre dice que estará buscando comida… ¿Me ayudas?»',
 steps:[{k:'visit',txt:'Pregunta en el macellum, en la fuente del lago y en el foro Boario.',list:[
   {at:'ro_macellum',who:'Un carnicero',title:'El macellum',say:'«¿Un perrillo rojo? Me robó un hueso y salió corriendo hacia el agua.»',note:'Robó un hueso y se fue hacia el agua.'},
   {at:'ro_lacus',who:'Un aguador',title:'La fuente',say:'«Bebió aquí y siguió a una vaca que llevaban al mercado del ganado, junto al río.»',note:'Siguió a una vaca hacia el mercado del ganado.'},
   {at:'ro_hercules',who:'Un boyero',title:'El foro Boario',say:'«¿Ese? Está dormido entre los corderos, tan tranquilo. Se ha hecho amigo de mi perro pastor, el del collar de clavos.»',note:'Está en el foro Boario, junto a un perro pastor con collar de clavos.'}]},
  {k:'quiz',intro:'Encuentras a Celer. El boyero te enseña a su perro.',notes:true,q:'¿Para qué llevan los perros pastores un collar de cuero con clavos (millus)?',opts:['Para que se vean de lejos','Para protegerse el cuello si los ataca un lobo','Para que no se escapen'],ok:1,
   why:'Varrón lo explica: es un collar de cuero con clavos para que el lobo no les pueda morder el cuello (De la agricultura II 9,15).',fail:'Piensa en el campo y en los animales salvajes.'}],
 end:'La niña abraza a Celer. Columela aconseja nombres de dos sílabas, para que el perro los oiga bien: Celer («rápido»), Ferox, Lupa, Cerva, Tigris o, en griego, Skylax y Lakon.',
 src:'Columela, De la agricultura VII 12,13; Varrón, De la agricultura II 9; Petronio, Satiricón 29 (cave canem).',rew:{q:[['eu',1],['kl',2]],c:5}},
{id:'mys_vino_r',mode:'roma',cat:'Misterios',t:'El tabernero tramposo',sub:'Vino aguado y medidas trucadas en una taberna.',glyph:'A',who:'Un tintorero',start:['ro_macellum',-18,10],
 intro:'«En la taberna de la esquina el sextario de vino es más pequeño que en las demás, y encima sabe a agua. ¿A quién le cuento esto?»',
 steps:[{k:'visit',txt:'Investiga en la Subura, en el templo de Cástor y en la basílica Julia.',list:[
   {at:'ro_subura',who:'Un cliente',title:'La Subura',say:'«Su jarra de un sextario cabe menos que la mía de casa, lo he probado.»',note:'Su medida es más pequeña de lo normal.'},
   {at:'ro_castor',who:'Un guarda',title:'El templo de Cástor',say:'«Aquí se guardan las pesas y medidas oficiales: en muchas pesas pone «exactum ad Castoris», comprobado en el templo de Cástor.»',note:'Las medidas oficiales se comprobaban en el templo de Cástor.'},
   {at:'ro_basilica_julia',who:'Un abogado',title:'La basílica Julia',say:'«Del mercado se ocupan los ediles: pueden multar y romper las medidas falsas.»',note:'Los ediles multan y rompen las medidas falsas.'}]},
  {k:'quiz',intro:'Ya sabes lo necesario.',notes:true,q:'¿Qué harán los ediles?',opts:['Nada: es asunto privado','Comprobar su medida con la oficial, romperla si es falsa y multarlo','Cerrar todas las tabernas de Roma'],ok:1,
   why:'Los ediles vigilaban mercados, pesos y medidas. Juvenal se burla de un edil de pueblo que rompe medidas demasiado pequeñas (X 101-102, posterior). En Pompeya se conserva la mesa de medidas oficiales del foro (mensa ponderaria).',fail:'Repasa lo que dijo el abogado.'}],
 end:'El edil compara la jarra con la oficial, la rompe y pone una multa. En Pompeya alguien escribió en la pared de una taberna: «Tú vendes agua y bebes vino puro» (CIL IV 3948).',
 src:'Juvenal X 101-102 (posterior); CIL IV 3948; pesas de bronce con «exactum ad Castoris».',rew:{q:[['lo',1],['so',2]],c:6}},
{id:'mys_estatua',mode:'roma',cat:'Misterios',t:'Refugio a los pies de Augusto',sub:'Un esclavo se ha abrazado a una estatua del emperador. ¿Por qué?',glyph:'S',who:'Un liberto preocupado',start:['ro_augusto',20,24],
 intro:'«Hay un esclavo abrazado a la estatua del divino Augusto, en su foro. Nadie se atreve a tocarlo. ¿Me ayudas a entender qué pasa?»',
 steps:[{k:'visit',txt:'Pregunta en el foro de Augusto, en el templo de la Paz y en la Curia.',list:[
   {at:'ro_augusto',who:'Un vendedor de amuletos',title:'El foro de Augusto',say:'«Dice que su amo lo azota sin motivo. Si se agarra a la estatua del emperador, nadie lo puede sacar a golpes: sería una ofensa al emperador.»',note:'Se ha refugiado en la estatua del emperador para huir de un amo cruel.'},
   {at:'ro_paz',who:'Un bibliotecario',title:'El templo de la Paz',say:'«Séneca lo escribió: los esclavos pueden refugiarse en la estatua del emperador (Sobre la clemencia I 18).»',note:'Séneca habla de los esclavos que se refugian en la estatua.'},
   {at:'ro_curia',who:'Un escriba del Senado',title:'La Curia',say:'«Hay un magistrado que escucha las quejas de los esclavos contra la crueldad de sus amos; lo dice Séneca en Sobre los beneficios III 22. En la ciudad, el prefecto.»',note:'Un magistrado (el prefecto de la ciudad) escucha las quejas de los esclavos.'}]},
  {k:'quiz',intro:'Vuelves al foro.',notes:true,q:'¿Qué puede conseguir el esclavo?',opts:['La libertad inmediata','Que un magistrado escuche su queja y, si el amo es cruel, quizá que lo vendan','Nada: lo devuelven a su amo sin más'],ok:1,
   why:'Refugiarse en la estatua del emperador no daba la libertad, pero obligaba a escuchar la queja. Más tarde, Antonino Pío (siglo II) obligará a vender a los esclavos de amos crueles (Gayo, Instituciones I 53).',fail:'Mira tus notas: Séneca y el escriba.'}],
 end:'Un empleado del prefecto se lleva al esclavo y al amo para oír a los dos. En Roma la esclavitud era legal y durísima; la ley solo ponía algunos frenos, cada vez más, a los peores abusos.',
 src:'Séneca, Sobre la clemencia I 18,2 y Sobre los beneficios III 22,3; Tácito, Anales III 36; Gayo, Instituciones I 53 (posterior).',rew:{q:[['lo',2],['eu',1]],c:6}}];
for(const m of JPMYS){try{miDef(m);}catch(e){console.warn('mys',e);}}
function jpMysTalk(m){const z=miz();if(z.done[m.id]&&!z.act)return jmDlg(m.glyph,m.who,m.t,'<p>«¡Gracias otra vez por ayudarme!»</p>',[['De nada',()=>{}]]);
  if(z.act===m.id)return miRun();if(z.act){const a=miAct();return jmDlg(m.glyph,m.who,m.t,'<p>'+m.intro+'</p><p class="sub">Ahora llevas otra misión ('+(a?a.t:'')+'). Termínala o abandónala en el tablón para ayudar aquí.</p>',[['Vale',()=>{}]]);}
  miStart(m.id);}
function jpMysBuild(I){if(I)return;for(const m of JPMYS){if(m.mode!==MODE)continue;const p=jpAt(m.start[0],m.start[1],m.start[2]);if(!p)continue;
  jpPerson(p[0],p[1],jpRO()?{chiton:'#8a7a5a'}:{chiton:'#a89878',himation:'#5a4a3a',beard:true},Math.random()*TAU);jpObj(p[0],p[1],()=>jpMysTalk(m),m.who,'parece preocupado',2.8);}}
