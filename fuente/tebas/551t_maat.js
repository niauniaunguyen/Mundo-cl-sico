// ============================================================ LA MAAT DEL BARRIO (v600)
// El medidor de Tebas. En Atenas se convence a una persona (550); en Roma se deben favores (551). Aquí no se mide lo que nadie piensa de ti, sino si el barrio
// se sostiene. Cada mañana hay tres cosas fuera de su sitio. Hay que mirar, preguntar y hacer lo que toca. Por la noche todo se tuerce un poco, solo: la maat no
// se gana, se vuelve a levantar cada día. Al cabo de cuatro días enteros, la gente te llama por lo que has hecho: el nombre que queda.
// De dónde sale: las faltas que el muerto niega en el capítulo 125 del Libro de los Muertos (leído en la traducción de Budge, Gutenberg 7145) y «El campesino
// elocuente» (leído en Erman, trad. de A. M. Blackman, 1927). Los vecinos y sus casos son inventados. ?maat=0 lo quita.
const MTB_OFF=/[?&]maat=0/.test(location.search),MTB_META=4,MTB_BIEN=75,MTB_N=3;
const MTB_125='Libro de los Muertos, capítulo 125, donde el muerto dice ante Osiris lo que no ha hecho: ',MTB_CAM='«El campesino elocuente», un cuento escrito más de cinco siglos antes';
// k: con qué clase de acto se arregla · est: estaciones en que pasa · ve: lo que se ve · pre: [a quién se pregunta, qué dice]
// op: [qué haces, 1 si lo pone en su sitio (o función), qué pasa, {c: lo que cuesta, sabe: lo que falta si no has preguntado}] · mej/peo: lo que se ve al día siguiente
const MTB_D={
 agua:{k:'agua',est:['peret','shemu'],at:[60,110],zo:'las huertas del río',n:'Iset',s:'viuda, con una huerta pequeña',look:{female:true,chiton:'#e6dcc4',hair:'#6a6058'},
  ve:'Una acequia llega hasta la huerta de Iset y ahí se acaba. Un tapón de barro corta el agua. Del otro lado, la tierra está blanca y abierta en grietas. Iset mira las lechugas y no dice nada.',
  pre:['Preguntar por el barro','«Lo puso anoche el de la huerta de arriba, para regar dos veces. Ayer le tocaba a él. Hoy, a mí. Yo no grito. Con lo que me queda de voz, riego».'],
  op:[['Quitar el barro y subir a decirle al vecino que hoy no es su turno',1,'El agua pasa con un ruido de garganta. El de arriba se rasca la nuca: «Creía que nadie miraba». Nadie miraba. Ahora, sí.'],
   ['Romper el borde de la acequia, para que el agua llegue a todos',0,'Llega a todos a la vez. Se lleva las lechugas de Iset, las del vecino y un pato. El agua tiene un turno por algo.'],
   ['Traerle a Iset un cántaro de agua del río',0,'Te da las gracias, y es verdad que bebe una fila. El barro sigue ahí. Mañana hará falta otro cántaro, y pasado, otro.']],
  mej:'El agua corre por la huerta de Iset. En el mercado ya se ven sus lechugas.',peo:'La acequia de Iset sigue cortada. Hoy hay un puesto menos de verdura.',src:MTB_125+'«no he parado el agua cuando debía correr»'},
 dique:{k:'agua',est:['ajet'],at:[40,190],zo:'la orilla, al sur',n:'Anjau',s:'vecino de la parte baja',look:{chiton:'#d8c8a4',skin:'#8f5e3c'},
  ve:'El río ha crecido. En el dique de tierra que protege la parte baja hay un hilo de agua, no más gordo que un dedo. Anjau lo tapa con el pie.',
  pre:['Preguntar qué pasa si se abre','«Si se abre, entra en cuatro casas. Una es la mía. Con barro y esteras se cierra, pero uno solo no puede: mientras pones una, el agua se lleva la otra».'],
  op:[['Llamar a los vecinos y cerrarlo entre todos, con barro y esteras',1,'Viene hasta el que no se habla con Anjau. Trabajan sin hablarse. El hilo se para. Se siguen sin hablar, pero ya es otra cosa.'],
   ['Abrirlo un poco más, para que el agua salga de golpe y se acabe',0,'Es el río. No se acaba. Sacáis las esteras de Anjau flotando por la puerta.'],
   ['Ponerle la tierra que sobra en la puerta de Anjau y dejar el resto',0,'La casa de Anjau queda seca. Las otras tres, no. Anjau no sabe dónde meterse.']],
  mej:'El dique aguanta. Los niños andan por encima con los brazos abiertos.',peo:'El agua ha entrado en cuatro casas de la parte baja. Hay esteras puestas a secar por todas partes.',src:MTB_125+'«no he cortado un dique»'},
 peso:{k:'medida',at:[44,-134],zo:'el mercado',n:'Ipuy',s:'vende cobre viejo',look:{chiton:'#efe3c4',hair:'#3a342e'},
  ve:'Ipuy pesa cobre en una balanza de mano. Tiene dos pesas de piedra con la misma marca. Una está mordida por debajo. Un cliente frunce el ceño y mira el plato, no a Ipuy.',
  pre:['Preguntar de dónde salió la pesa','«Era de mi padre», dice Ipuy. «Siempre ha pesado un deben. ¿Por qué?». Lo dice de verdad. No la ha mirado por debajo en su vida.'],
  op:[['Pedirle que ponga las dos pesas en la balanza, una contra otra, a la vista de todos',1,'El plato baja de un lado. Ipuy se queda blanco. Le devuelve al cliente lo que falta y tira la pesa de su padre al río. Luego se queda mirando el sitio donde cayó.'],
   ['Gritar que Ipuy es un ladrón',0,'Se junta gente, y nadie mira la pesa: todos miran a Ipuy. Él recoge y se va a casa. Se lleva la pesa.'],
   ['No decir nada y comprar en otro puesto',0,'A ti no te han engañado. La pesa sigue encima de la estera, y detrás de ti hay cola.']],
  mej:'Ipuy tiene una pesa nueva y la deja coger a quien quiera. Vende más que antes.',peo:'En el mercado se discute por cada peso. Nadie se fía de la balanza de nadie.',src:MTB_125+'«no he añadido nada a la pesa de la balanza»'},
 mojon:{k:'medida',est:['peret'],at:[64,150],zo:'las huertas del río',n:'Huy y Amenmose',s:'dos vecinos y una piedra',look:{chiton:'#e0d2b0',skin:'#8f5e3c'},
  ve:'El río se ha retirado y ha dejado el campo liso, sin una raya. Entre dos parcelas hay una piedra. Huy dice que estaba más allá. Amenmose dice que estaba más acá.',
  pre:['Preguntar quién sabe dónde iba','«El que mide con la cuerda lo tiene apuntado. Viene todos los años, porque todos los años el río borra las rayas». Lo dicen los dos a la vez, y eso los pone de peor humor.'],
  op:[['Llamar al que mide con la cuerda y poner la piedra delante de los dos',1,'La cuerda tiene nudos. Los nudos no son amigos de nadie. La piedra va a un sitio que no era ni el de uno ni el del otro.'],
   ['Poner la piedra en medio, y que cada uno pierda la mitad',0,'Parece justo. Pero uno de los dos tenía razón, y ahora ha perdido un trozo de campo por tenerla.'],
   ['Ponerla donde dice Huy, que parece buena persona',0,'Huy es buena persona. Y además se equivocaba de tres pasos. Amenmose ya no le presta el burro.']],
  mej:'Huy y Amenmose siembran cada uno lo suyo. La piedra está donde dice la cuerda.',peo:'La piedra del campo ha vuelto a moverse esta noche. Dos veces.',src:MTB_125+'«no he quitado ni añadido a la medida del campo»'},
 sacos:{k:'medida',at:[214,-236],zo:'los talleres',n:'Bak',s:'criado de un taller',look:{chiton:'#d8c8a4',hair:'#2a2420'},
  ve:'Falta un saco de grano. El escriba del taller ya ha escrito un nombre: Bak. Bak tiene las manos abiertas, como si el saco fuera a aparecer en ellas.',
  pre:['Preguntar cómo se ha contado','«He contado once y tenían que ser doce», dice el escriba. «¿Los del patio?». El escriba mira el patio. «Los del patio no los he contado».'],
  op:[['Contar otra vez todos los sacos, en voz alta, con el escriba y con Bak',1,'Doce. El escriba moja la caña y borra el nombre. Tarda en borrarlo, porque lo había escrito con muchas ganas.'],
   ['Jurar que Bak no ha sido',0,'No lo sabes. El escriba tampoco. Ahora hay dos personas diciendo cosas que no saben, y el saco sigue sin contar.'],
   ['No meterte: el taller no es tuyo',0,'El escriba se lo dice al amo. El amo se lo cree, porque está escrito.']],
  mej:'Bak sigue en el taller. El escriba cuenta ahora con el dedo, para que se vea.',peo:'A Bak lo han echado. El saco estaba en el patio.',src:MTB_125+'«no he hablado mal de un criado ante su amo»'},
 jarra:{k:'medida',at:[182,70],zo:'la calle de los de fuera',n:'Meri',s:'una niña con media jarra',look:{female:true,chiton:'#f0e6d0'},esc:0.68,
  ve:'Una niña está sentada en el suelo, al lado de una jarra partida en tres. Llora sin hacer ruido. Por la calle pasa gente y pisa alrededor de los trozos.',
  pre:['Preguntar qué ha pasado','«Se me ha caído. Es de la señora. El burro me empujó, pero yo iba mirando a los patos». Piensa un poco. «Más a los patos».'],
  op:[['Acompañarla a casa y que cuente lo que pasó, con burro y con patos',1,'La señora escucha hasta el final. «¿Cuántos patos?». Cinco. La jarra se descuenta de nada, y la niña vuelve por la calle dando saltos.'],
   ['Decirle a la señora que la has roto tú',0,'Cree que eres torpe y te pide otra. A la niña no le pregunta nada. Ella te mira: ha aprendido que con una mentira se sale antes.'],
   ['Comprarle otra igual y que no se entere nadie',0,'No hay dos jarras iguales. La señora se da cuenta por el asa. Ahora la niña tiene una jarra rota y un secreto.']],
  mej:'Meri lleva el agua con una jarra nueva. Mira al frente. De vez en cuando, a los patos.',peo:'Meri da un rodeo para no pasar por delante de la casa de la señora.',src:MTB_125+'«no he hecho llorar a nadie»'},
 pan:{k:'pan',at:[10,-128],zo:'el muelle',n:'Un recién llegado',s:'no habla la lengua',look:{chiton:'#7a4a2a',himation:'#8a6a3a',beard:true,skin:'#b98258'},
  ve:'Un hombre está sentado contra un muro, con un hatillo. Lleva ropa de lana, como la que traías tú. Dice una palabra a todo el que pasa. Nadie la entiende.',
  pre:['Escuchar la palabra','La dice despacio, para ti. No la conoces. Luego se toca el estómago. Esa sí la conoces.'],
  op:[['Darle una cesta de pan y sentarte a comer con él',1,'Os coméis la mitad sin hablar. Señala el pan y dice la palabra otra vez. La repites. Se ríe: la has dicho mal. Ya sois dos.',{c:['pan',1]}],
   ['Llevarlo con Abdi, que habla cinco lenguas',1,'Abdi prueba una, prueba otra. A la tercera, el hombre se pone de pie y no para de hablar. Abdi le da pan y traduce: «Dice que tú has sido el único que se ha parado. Y que dices fatal lo de pan».'],
   ['Señalarle dónde está el mercado',0,'Mira el mercado. Mira el hatillo vacío. Te da las gracias con la cabeza y no se mueve de ahí.']],
  mej:'El recién llegado descarga cestas en el muelle. Saluda en egipcio, y lo dice fatal.',peo:'El hombre del muro ya no está. Nadie sabe hacia dónde se fue.',src:MTB_125+'«no he dejado que nadie pase hambre» y «he dado pan al hambriento»'},
 barca:{k:'pan',at:[28,52],zo:'el paso del río',n:'Nebra',s:'un viejo con un ramo',look:{hair:'#d8d0c4',chiton:'#e8dcc0',staff:true},
  ve:'Un viejo espera en la orilla con un ramo de flores de loto. La barca va medio vacía. Ya ha salido dos veces sin él, y el ramo empieza a doblarse.',
  pre:['Preguntarle a quién espera','«A nadie. Me esperan a mí. Mi hermano está enfrente, desde hace once años. No tengo nada que darle al barquero. Pensé que igual sobraba un sitio».'],
  op:[['Decirle al barquero que sobra un sitio',1,'El barquero cuenta los bancos, como si no lo supiera. «Sobra», dice. El viejo sube el primero y se sienta donde no moleste.'],
   ['Darle tú al barquero una medida de grano por el viaje',1,'El barquero la coge. A mitad del río la mira, la deja en el regazo del viejo y dice algo de los bancos vacíos.',{c:['grano',1]}],
   ['Aconsejarle que vuelva cuando tenga con qué pagar',0,'Asiente, porque es muy educado. Deja el ramo en el agua, por si llega solo.']],
  mej:'En la otra orilla hay un ramo de loto fresco delante de una puerta pequeña.',peo:'Un ramo de loto da vueltas junto al embarcadero.',src:MTB_125+'«he dado una barca a quien no la tenía»'},
 fuego:{k:'memoria',at:[196,-214],zo:'los talleres',n:'Tjay',s:'cuida el horno de la calle',look:{chiton:'#d0b48a',hair:'#2a2420',skin:'#96643f'},esc:0.84,
  ve:'El horno donde cuece el pan media calle se está apagando. Queda una brasa del tamaño de un higo. El chico que lo cuida duerme con la boca abierta.',
  pre:['Despertarlo con cuidado y preguntar',()=>mtbSinFuego()?'«¡El fuego! No, espera. ¿Qué día es hoy? Hoy no se enciende fuego en ninguna casa. Lo dijeron esta mañana. Uf». Vuelve a cerrar un ojo.':'«¡El fuego! Anoche nació mi hermana y no ha dormido nadie. Si se apaga, hay que ir a pedir brasa al templo, y hoy no come pan la calle». Busca con qué avivarlo y no encuentra nada.'],
  op:[['Traer paja y estiércol seco, y quedarte hasta que prenda',()=>mtbSinFuego()?0:1,()=>mtbSinFuego()?'Prende muy bien. Las vecinas salen a la puerta y cuentan con los dedos qué día es. El calendario dice que hoy no se enciende fuego. Tjay sopla y sopla, ahora para apagarlo.':'Huele a lo que huele, pero aquí se guisa así: la leña es cara. La llama sube. Tjay te enseña, orgulloso, a una hermana del tamaño de un pan.'],
   ['Dejar que se apague y no encender nada hasta mañana',()=>mtbSinFuego()?1:0,()=>mtbSinFuego()?'Os quedáis mirando la brasa hasta que se pone gris. Hoy la calle come pan de ayer, y nadie se queja: tocaba.':'Se apaga. A mediodía hay doce mujeres con doce masas crudas, y todas miran al mismo chico.'],
   ['Llevarte la brasa a casa antes de que se pierda',0,'Tú tienes fuego. La calle, no.']],
  mej:'El horno de la calle huele a pan. Tjay duerme, pero sentado y con una vara en la mano.',peo:'El horno de la calle está frío. Hoy la gente come cebolla.',src:MTB_125+'«no he apagado el fuego cuando debía arder»'},
 nombre:{k:'memoria',at:[150,74],zo:'la calle de los de fuera',n:'Una puerta cerrada',s:'con un cuenco vacío',sin:1,
  ve:'Delante de una casa vacía hay una losa pequeña con un nombre, medio borrado, y un cuenco seco. Alguien ponía agua aquí. Hace tiempo.',
  pre:['Preguntar a la vecina','«Ahí vivía Neferhotep, el que arreglaba sandalias. Los hijos están en Menfis. Venían por la fiesta. Luego, un año, no. El agua se le puede echar, pero hay que decir el nombre. Si no, ¿cómo sabe que es para él?».'],
  op:[['Llenar el cuenco y decir su nombre en voz alta',1,'«Agua fresca para Neferhotep». Te sientes un poco raro hablando con una puerta. La vecina lo repite desde la suya. Y otra, más lejos.',{sabe:'Llenas el cuenco y abres la boca. No sabes qué nombre decir. Alguien en la calle lo sabrá.'}],
   ['Llevarte el cuenco, que ya no lo usa nadie',0,'Es un buen cuenco. En la losa queda un redondel más claro, del tamaño del cuenco.'],
   ['Limpiar la losa hasta que quede lisa',0,'Queda preciosa. Ya no pone nada.']],
  mej:'El cuenco de Neferhotep tiene agua, y no la has puesto tú.',peo:'En la losa de la casa vacía ya solo se lee medio nombre.',src:MTB_125+'«no he quitado los panes a los espíritus»'},
 ladrillos:{k:'memoria',at:[246,-96],zo:'el camino de las procesiones',n:'Setmose',s:'está haciendo un cuarto más',look:{chiton:'#e0d2b0',skin:'#96643f'},
  ve:'Setmose está ampliando la casa. Los ladrillos le ocupan medio camino. Por aquí pasa el dios cuando sale del templo, en una barca que llevan a hombros veinte sacerdotes.',
  pre:['Preguntar cuándo los quita','«Cuando se sequen. ¿Hoy? Hoy no pasa nadie». Mira el camino. Mira el ancho de los ladrillos. Hace un gesto con los brazos, como quien lleva una barca. «Ah».'],
  op:[['Llamar a dos vecinos y pasarlos entre todos al patio de Setmose',1,'Son ciento diez. Los pasáis de mano en mano, en fila, cantando una canción que no entiendes. El camino queda limpio, y Setmose os debe cerveza.'],
   ['Dejarlo: el dios ya dará la vuelta',0,'Los dioses no dan la vuelta. Los sacerdotes, tampoco. Alguien tendrá que explicárselo a alguien.'],
   ['Amontonarlos en la puerta de enfrente',0,'El camino queda libre. La vecina de enfrente, no.']],
  mej:'El camino del dios está barrido. Setmose ha puesto el cuarto hacia el otro lado.',peo:'El montón de ladrillos ha crecido. Ahora también hay una cabra encima.',src:MTB_125+'«no he cerrado el paso al dios cuando salía»'},
 ciego:{k:'palabra',at:[122,50],zo:'la calle de los de fuera',n:'Ahmose',s:'un arpista ciego',look:{hair:'#d8d0c4',chiton:'#f4eee0'},
  ve:'Un viejo ciego toca un arpa pequeña junto a su puerta. Para cuando oye tus pasos. «Esos pies no son de aquí. Mejor: los de aquí siempre tienen prisa».',
  pre:['Preguntarle qué necesita','«Ir a casa de mi hija. Está a tres calles. He ido mil veces, pero han levantado un muro nuevo y ahora me pierdo. Hoy no: hoy le toca lavar y se pone imposible. Mañana».'],
  op:[['Darle tu palabra: «Mañana vengo»',1,'Te busca la mano y te la aprieta una vez. «Mañana, entonces». No pregunta a qué hora. Ya estará en la puerta.',{pr:1}],
   ['Explicarle bien el camino',0,'«A la derecha del muro blanco», dices. Te escucha con mucha atención. «Blanco», repite.'],
   ['Decirle que seguro que mañana pasa alguien',0,'«Seguro», dice. Lleva diciéndolo toda la semana.']],
  mej:'',peo:'El arpista ciego sigue en su puerta. Hoy no toca.',src:'«No te rías del ciego», dice la Enseñanza de Amenemope, que conocemos por copias posteriores a esta época. El arpista es inventado; los hay pintados en las tumbas de Tebas'},
 vuelta:{k:'palabra',solo:1,at:[122,50],zo:'la puerta del arpista',n:'Ahmose',s:'te está esperando',look:{hair:'#d8d0c4',chiton:'#f4eee0'},
  ve:'Ahmose está en la puerta, de pie, con las sandalias puestas y el arpa envuelta en un paño. «Has dicho mañana», dice. «Y es mañana».',
  op:[['Darle el brazo y llevarlo a casa de su hija',1,'Son tres calles. Te cuenta quién vivía en cada puerta. Al llegar al muro nuevo pone la mano encima y se ríe: «Así que eras tú». La hija os saca higos a los dos.'],
   ['Decirle que hoy no puedes',0,'«No pasa nada», dice. Se sienta y se quita las sandalias, primero una y luego la otra.']],
  mej:'Se oye un arpa a tres calles de donde solía sonar.',peo:'Ahmose esperó en la puerta hasta mediodía, con las sandalias puestas.',src:MTB_CAM+', lo dice así: «para el perezoso no hay ayer». Quien olvida lo que prometió rompe el hilo entre un día y el siguiente'}};
const MTB_K={agua:['Quien abrió el agua','Lo dicen los de las huertas, y luego los demás.'],medida:['Quien no torció la balanza','Lo dicen en el mercado, cuando alguien discute por un peso.'],pan:['Quien no pasó de largo','Lo dicen en el muelle, sobre todo los que acaban de llegar.'],memoria:['Quien se acordó','Lo dicen en voz alta, delante de una puerta cerrada.'],palabra:['Quien volvió al día siguiente','Lo dice un arpista ciego, a todo el que pasa.']};

// ---------------------------------------------------------------- las cuentas
function mtbz(){let z=state.maat;if(!z||typeof z!=='object'||Array.isArray(z))z=state.maat={};if(typeof z.n!=='number'||!isFinite(z.n))z.n=50;for(const k of['h','pg','k'])if(!z[k]||typeof z[k]!=='object')z[k]={};for(const k of['hoy','ult','ay'])if(!Array.isArray(z[k]))z[k]=[];z.hoy=z.hoy.filter(i=>MTB_D[i]);if(typeof z.b!=='number')z.b=0;return z;}
const mtbPuede=()=>!MTB_OFF&&!!state&&!storyOn()&&!!pjz()&&(state.day||1)>1&&!(typeof rtmClase==='function'&&rtmClase());
const mtbSinFuego=()=>{const e=tdHoy();return !!e&&e.c===2&&e.d===5;};
const mtbPal=n=>n>=MTB_BIEN?'en su sitio':n>=50?'se sostiene':n>=25?'cojea':'torcido';
const mtbV=x=>typeof x==='function'?x():x,mtbFaltan=z=>z.hoy.filter(i=>z.h[i]!==1);
const mtbSube=(z,d)=>{z.n=Math.max(0,Math.min(100,Math.round(z.n+d)));};
// tres cosas para hoy, de la estación, que no salieran estos días; si diste tu palabra, lo primero es cumplirla
function mtbReparte(z){const e=calNow().season.e,L=Object.keys(MTB_D).filter(i=>!MTB_D[i].solo&&(!MTB_D[i].est||MTB_D[i].est.includes(e))&&!(i==='ciego'&&z.pr)),no=L.filter(i=>!z.ult.includes(i)),H=z.pr?['vuelta']:[],zo=new Set();
  for(const P of[no,L])for(const i of P.slice().sort(()=>Math.random()-0.5))if(H.length<MTB_N&&!H.includes(i)&&!(P===no&&zo.has(MTB_D[i].zo))){H.push(i);zo.add(MTB_D[i].zo);}
  z.hoy=H;z.h={};z.pg={};z.d=state.day;z.ult=z.ult.concat(H).slice(-6);}
// la noche: todo se tuerce un poco, y lo que se dejó, más
function mtbNoche(){const z=mtbz();if(!mtbPuede())return;const t=performance.now(),fuera=islandOf(player.x)!==TEB_I||t-MTB.t<400;MTB.t=t;
  if(!z.hoy.length){mtbReparte(z);return;}
  if(z.h.ciego===1)z.pr=1;if(z.h.vuelta!==undefined)z.pr=0;
  if(!z.on||fuera){if(z.hoy.includes('vuelta')&&z.h.vuelta===undefined){z.d=state.day;return;}z.ay=[];mtbReparte(z);return;}   // de viaje no se cuenta nada: el barrio espera
  const F=mtbFaltan(z),bien=!F.length&&z.n>=MTB_BIEN;z.ay=z.hoy.map(i=>z.h[i]===1?[1,i]:[0,i]).filter(a=>MTB_D[a[1]][a[0]?'mej':'peo']);
  if(z.hoy.includes('vuelta')&&z.h.vuelta===undefined){mtbSube(z,-12);z.pr=0;}
  mtbSube(z,-10-8*F.length);z.ent=bien?1:0;if(bien){z.b++;tvDa('pan',1);if(z.b>=MTB_META&&!z.nom)z.pen=1;}
  mtbReparte(z);z.avi=0;save();}
const MTB={t:-1e9,o:{},a:0};
{const f=newDay;newDay=function(){f.apply(this,arguments);try{if(state)mtbNoche();}catch(e){console.warn('maat',e);}};}

// ---------------------------------------------------------------- la balanza: el corazón del barrio contra la pluma
function mtbSVG(n,w){const a=-Math.max(0,(MTB_BIEN-n)/MTB_BIEN)*15,r=a*Math.PI/180,X=s=>70+s*44*Math.cos(r),Y=s=>24+s*44*Math.sin(r),pl=(s,c)=>'<path d="M'+X(s)+' '+Y(s)+'l-13 26h26z" fill="none" stroke="#c9a24a" stroke-width="1.2"/><path d="M'+(X(s)-15)+' '+(Y(s)+26)+'h30q-4 8 -15 8t-15 -8z" fill="#c9a24a"/><g transform="translate('+X(s)+' '+(Y(s)+26)+')">'+c+'</g>';
  return '<svg viewBox="0 0 140 84" width="'+(w||150)+'" role="img" aria-label="Una balanza: el corazón del barrio contra la pluma de Maat. '+(n>=MTB_BIEN?'Está nivelada':'El corazón pesa más')+'" style="display:block;margin:4px auto"><path d="M70 14v62M52 78h36" stroke="#d8a838" stroke-width="3.5" stroke-linecap="round"/><path d="M'+X(-1)+' '+Y(-1)+'L'+X(1)+' '+Y(1)+'" stroke="#d8a838" stroke-width="3" stroke-linecap="round"/><circle cx="70" cy="14" r="4" fill="#d8a838"/>'+
   pl(-1,'<path d="M-4 -13h8v3h-8zM-6 -10q-6 1 -5 6q2 5 11 5t11 -5q1 -5 -5 -6z" fill="#b5523a"/>')+pl(1,'<path d="M0 0V-22M0 -22q-7 1 -6 9q1 7 6 11M0 -22q6 0 6 7q-1 8 -6 13" stroke="#f6ecd8" stroke-width="1.6" fill="rgba(246,236,216,.45)"/>')+'</svg>';}
const mtbLinea=z=>'El barrio: <b>'+mtbPal(z.n)+'</b> <span class="sub">('+z.n+' de 100; en su sitio, desde '+MTB_BIEN+')</span>';
const MTB_QUE='<p><b>Maat</b> es el orden justo de las cosas: que el agua corra, que la pesa pese lo que dice, que nadie pase hambre y que a los muertos se les nombre. No se queda hecha. Cada noche se tuerce un poco, y por la mañana alguien tiene que volver a ponerla en pie. También el rey. También tú.</p><p class="sub">No mide lo que la gente piensa de ti. Mide si el barrio se sostiene. Cada día hay '+MTB_N+' cosas fuera de su sitio, con una pluma torcida encima: mira, pregunta y haz lo que toque.</p>';

// ---------------------------------------------------------------- una cosa fuera de su sitio
function mtbAbre(i,ex){const z=mtbz(),D=MTB_D[i],G='𓆄',h=z.h[i];if(!D||!z.hoy.includes(i))return;
  if(h!==undefined)return tvDlg(G,D.n,D.s,'<p>'+(h===1?'Aquí ya está todo en su sitio.':'Lo hecho, hecho está. Mañana se verá.')+'</p>'+mtbSVG(z.n)+'<p>'+mtbLinea(z)+'</p>',[['Seguir',closeDialog,'quiz']]);
  if(!z.on)return tvDlg(G,'Maat','cómo se mantiene el mundo en pie',MTB_QUE,[['Mirar qué pasa aquí',()=>{z.on=1;save();updateStats();mtbAbre(i);},'quiz'],['Ahora no',closeDialog]]);
  const O=D.op.map((o,j)=>[o,(j*7+i.length*3+(state.day||1)*5)%11+j/10]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]);
  tvDlg(G,D.n,D.s,'<p>'+D.ve+'</p>'+(z.pg[i]?'<p>'+mtbV(D.pre[1])+'</p>':'')+(ex||''),[
   D.pre&&!z.pg[i]?[D.pre[0],()=>{z.pg[i]=1;save();mtbAbre(i);},'quiz']:null,
   ...O.map(o=>{const x=o[3]||{},c=x.c;return[o[0]+(c?' ('+tvN(c[0],c[1])+')':''),()=>mtbHaz(i,o)];}),['Ahora no',closeDialog]]);}
function mtbHaz(i,o){const z=mtbz(),D=MTB_D[i],x=o[3]||{},ok=!!mtbV(o[1]);
  if(x.sabe&&!z.pg[i])return mtbAbre(i,'<p><b>'+x.sabe+'</b></p>');
  if(x.c&&tvHay(x.c[0])<x.c[1])return mtbAbre(i,'<p><b>No llevas '+(x.c[0]==='pan'?'pan':'grano')+'.</b></p>');
  if(x.c)tvDa(x.c[0],-x.c[1]);const n0=z.n;z.h[i]=ok?1:0;mtbSube(z,ok?12:-6);if(ok)z.k[D.k]=(z.k[D.k]||0)+1;
  save();updateStats();try{ok?sfxChime():sfxTok();}catch(e){}mtbPinta();const q=mtbFaltan(z).filter(j=>z.h[j]===undefined);
  tvDlg('𓆄',D.n,D.s,'<p>'+mtbV(o[2])+'</p>'+mtbSVG(z.n)+'<p>'+mtbLinea(z)+'</p><div class="verdict">'+(ok?'En su sitio. +':'Sigue fuera de su sitio. −')+Math.abs(z.n-n0)+'</div><p class="sub">'+D.src+'.</p><p class="sub">'+(x.pr?'Has dado tu palabra: mañana, lo primero, vuelve a esta puerta. ':'')+(q.length?'Queda algo en: '+mtbSitios(q)+'.':'Por hoy no queda nada más. Cuando duermas, se hará la cuenta.')+'</p>',[['Seguir',closeDialog,'quiz']]);}
const mtbSitios=L=>[...new Set(L.map(i=>MTB_D[i].zo))].join(', ').replace(/, ([^,]*)$/,' y $1');

// ---------------------------------------------------------------- lo que se ve en la calle: cada caso, antes y después
const MTB_P={
 agua:(b,c,ok)=>{b(5,0.06,0.9,'#6a4c30',0,0.02,1.4);for(const k of[-1,1])b(5,0.2,0.2,'#8a6844',0,0.08,1.4+k*0.42);b(ok?4.9:2.2,0.05,0.62,'#4f8fa0',ok?0:-1.35,0.08,1.4);if(!ok)c(0.26,0.42,0.34,'#4a3220',0,0.17,1.4);for(let i=0;i<4;i++)c(0.2,0.05,ok?0.26:0.12,ok?'#6fa04a':'#a89a5a',0.5+i*0.55,0.12,2.2);},
 dique:(b,c,ok)=>{const t=c(0.62,0.62,5,'#8a6844',0,-0.12,1.7);t.rotation.z=Math.PI/2;t.scale.z=1.3;if(ok)for(const s of[-0.6,0.5])b(0.9,0.06,0.9,'#c8a868',s,0.5,1.7).rotation.y=s*0.3;else{b(0.16,0.1,0.9,'#4f8fa0',0.2,0.46,1.75);b(0.5,0.03,0.7,'#4f8fa0',0.3,0.03,0.72);}},
 peso:(b,c,ok)=>{b(1.6,0.05,1.1,'#c8a868',0,0.02,1.3);b(0.06,0.9,0.06,'#6a4428',0,0.45,1.3);const t=ok?0:0.12;for(const s of[-1,1]){b(0.44,0.04,0.04,'#6a4428',s*0.21,0.92-s*t/2,1.3).rotation.z=-t*2.4;for(const q of[-1,1])b(0.012,0.36,0.012,'#3a2a1c',s*0.4+q*0.1,0.74-s*t,1.3);c(0.15,0.15,0.03,'#c87a3a',s*0.4,0.55-s*t,1.3);c(0.05,0.06,0.09,'#8a8478',s*0.4,0.6-s*t,1.3);}},
 mojon:(b,c,ok)=>{c(0.22,0.28,0.8,'#d8cfb8',ok?0:1.1,0.38,1.6);if(ok){b(4,0.03,0.04,'#e8dcc0',0,0.3,1.6);for(const s of[-2,2])b(0.06,0.5,0.06,'#6a4428',s,0.25,1.6);}else c(0.34,0.34,0.03,'#5a3e28',0,0.02,1.6);},
 sacos:(b,c,ok)=>{for(let i=0;i<(ok?6:5);i++)c(0.26,0.32,0.6,'#d8c090',-0.9+(i%3)*0.7,0.3+(i>2?0.56:0),1.5+(i>2?0.05:0));if(!ok)c(0.3,0.3,0.02,'#8a7350',1.15,0.02,1.5);},
 jarra:(b,c,ok,mk)=>{if(ok){c(0.2,0.11,0.42,'#b5653c',0.7,0.21,0.5);c(0.11,0.17,0.12,'#a8552f',0.7,0.47,0.5);}else{const tr=(r,h,a,col,x,z,g)=>{const m=mk(new THREE.CylinderGeometry(r,r*0.7,h,8,1,false,0,a),col,x,0.02,z);m.rotation.set(Math.PI/2,0,g,'ZXY');};tr(0.19,0.42,2.6,'#b5653c',0.55,0.72,0.5);tr(0.17,0.3,2,'#a8552f',0.98,0.5,-0.8);tr(0.13,0.2,1.8,'#c4835a',0.62,0.28,1.9);c(0.6,0.6,0.015,'#6a5a4a',0.7,0.012,0.5);}},
 pan:(b,c,ok)=>{b(0.5,0.3,0.34,'#8a6a3a',0.75,0.15,0.1);if(ok){c(0.3,0.22,0.16,'#c8a868',0,0.1,0.85);for(let i=0;i<3;i++)c(0.1,0.1,0.07,'#c88a4a',Math.cos(i*2.1)*0.13,0.2,0.85+Math.sin(i*2.1)*0.13);}},
 barca:(b,c,ok)=>{if(ok)return;for(let i=0;i<5;i++){const k=(i-2)*0.16;b(0.025,0.5,0.025,'#5a7a3a',0.55+k*0.25,0.25,0.3).rotation.z=-k;c(0.07,0.02,0.1,i%2?'#e8dff0':'#8aa8d8',0.55+k*0.52,0.5,0.3).rotation.z=-k;}},
 fuego:(b,c,ok)=>{c(0.42,0.62,1,'#a8714a',0,0.5,1.5);c(0.3,0.3,0.04,'#2a1a12',0,1.01,1.5);b(0.34,0.3,0.1,'#2a1a12',0,0.2,0.92);const m=b(0.22,ok?0.2:0.05,0.06,ok&&!mtbSinFuego()?'#ffb040':'#8a2f1a',0,ok?0.18:0.1,0.88);if(ok&&!mtbSinFuego())m.material=new THREE.MeshBasicMaterial({color:'#ffb040'});},
 nombre:(b,c,ok)=>{b(0.9,0.9,0.16,'#e8dcc0',0,0.45,0);b(0.96,0.1,0.22,'#c8502f',0,0.94,0);for(let i=0;i<(ok?3:2);i++)b(0.5-i*0.08,0.035,0.02,ok?'#8a2f22':'#c0a890',0,0.68-i*0.14,0.09);c(0.17,0.1,0.1,'#b5653c',0,0.06,0.45);if(ok)c(0.14,0.14,0.02,'#4f8fa0',0,0.11,0.45);},
 ladrillos:(b,c,ok)=>{for(let y=0;y<(ok?1:3);y++)for(let x=0;x<4;x++)for(let d=0;d<2;d++)b(0.42,0.18,0.26,'#9a7650',-0.75+x*0.48+(ok?-1.6:0),0.1+y*0.2,1.5+d*0.3);},
 ciego:(b)=>{b(0.1,1,0.1,'#7a4a2a',0.55,0.5,0.15);b(0.5,0.1,0.14,'#7a4a2a',0.72,0.08,0.15);},vuelta:(b)=>{b(0.24,0.9,0.18,'#efe6d0',0.55,0.45,0.15);}};
function mtbQuita(i){const o=MTB.o[i];if(!o)return;const k=EGX_OBJS.indexOf(o);if(k>=0)EGX_OBJS.splice(k,1);scene.remove(o.g);o.g.traverse(m=>{if(m.isMesh&&m.userData.mtb&&m.geometry)m.geometry.dispose();if(m.isSprite&&m.userData.mtb)m.material.dispose();});if(o.lb)scene.remove(o.lb);delete MTB.o[i];}
// la pluma torcida que flota donde algo falla
let MTB_T=null;function mtbPluma(){if(MTB_T)return MTB_T;const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');x.lineJoin='round';x.beginPath();x.moveTo(30,122);x.lineTo(30,92);x.bezierCurveTo(2,76,6,20,30,8);x.bezierCurveTo(50,4,60,16,50,24);x.bezierCurveTo(60,44,54,80,34,92);x.lineTo(34,122);x.closePath();x.fillStyle='#fff4d4';x.fill();x.lineWidth=5;x.strokeStyle='#8a4a1a';x.stroke();x.beginPath();x.moveTo(32,92);x.quadraticCurveTo(26,50,34,20);x.lineWidth=3;x.stroke();return MTB_T=new THREE.CanvasTexture(c);}
const MTB_S={};
function mtbSitio(i){if(MTB_S[i])return MTB_S[i];const D=MTB_D[i];return MTB_S[i]=mtbHueco(TEB_I.x+D.at[0],TEB_I.z+D.at[1]);}
// un claro de la calle: «isFree» da por libre el interior de las casas (solo mira las paredes), así que se descartan una a una
function mtbHueco(x,z){const casa=(a,b,m)=>footprints.some(h=>h.house&&Math.abs(a-h.x)<h.w/2+m&&Math.abs(b-h.z)<h.d/2+m);
  for(const[r,m]of[[1.7,1],[1.1,0.6]])for(let i=0;i<1400;i++){const a=i*2.4,d=1.1*Math.sqrt(i),px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;if(isFree(px,pz,r)&&isFree(px,pz+2.4,1)&&!casa(px,pz,m)&&!casa(px,pz+2.6,0.3)&&riverWater(px,pz)===null&&Math.abs(terrainH(px+1.5,pz)-terrainH(px-1.5,pz))<0.5&&!signObjs.some(o=>Math.hypot(o.x-px,o.z-pz)<4)&&!EGX_OBJS.some(o=>Math.hypot(o.x-px,o.z-pz)<4))return[px,pz];}
  return oiHueco(x,z,1.7);}
function mtbPon(i,e){const D=MTB_D[i],p=mtbSitio(i==='vuelta'?'ciego':i),y=floorAt(p[0],p[1]),g=grp(p[0],y,p[1],0),ok=e===1;
  const mk=(geo,col,x,yy,z)=>{const m=new THREE.Mesh(geo,lam(col));m.position.set(x,yy,z);m.userData.mtb=m.userData.noMerge=m.userData.noInst=m.userData.noCol=1;g.add(m);return m;};
  MTB_P[i]((w,h,d,col,x,yy,z)=>mk(new THREE.BoxGeometry(w,h,d),col,x,yy,z),(a,b,h,col,x,yy,z)=>mk(new THREE.CylinderGeometry(a,b,h,10),col,x,yy,z),ok,mk);
  if(!D.sin){const q=makePerson(tebMira(Object.assign({noVary:true},D.look)));if(D.esc)q.scale.setScalar(D.esc);q.position.set(0,0,0);q.rotation.y=0;g.add(q);
   if(i==='mojon'){const w=makePerson(tebMira({noVary:true,chiton:'#d8c8a4',skin:'#a8714a',hair:'#2a2420'}));w.position.set(1.5,0,0.3);w.rotation.y=-0.9;g.add(w);q.rotation.y=0.7;}}
  if(e===undefined){const h=new THREE.Sprite(new THREE.SpriteMaterial({map:HALO_TEX,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:0.55,fog:false,color:'#ffd070'}));h.userData.mtb=1;h.scale.set(1.3,1.3,1);const yy=D.sin?1.75:2.15*(D.esc||1)+0.35;h.position.set(0,yy,0);g.add(h);
   const w=new THREE.Sprite(new THREE.SpriteMaterial({map:mtbPluma(),transparent:true,depthWrite:false,fog:false,rotation:-0.35}));w.userData.mtb=1;w.scale.set(0.34,0.68,1);w.position.set(0,yy,0.02);g.add(w);}
  scene.add(g);g.updateMatrixWorld(true);const o=egxObj(p[0],p[1],y,()=>mtbAbre(i),D.n,e===undefined?'algo no está en su sitio':e===1?'en su sitio':D.s,2.8);o.g=g;o.k=String(e);MTB.o[i]=o;}
function mtbPinta(){const on=mtbPuede()&&!!TEB_I,z=on?mtbz():null;if(on&&!z.hoy.length){mtbReparte(z);save();}
  for(const i in MTB.o)if(!on||!z.hoy.includes(i)||MTB.o[i].k!==String(z.h[i]))mtbQuita(i);if(on)for(const i of z.hoy)if(!MTB.o[i])mtbPon(i,z.h[i]);}

// ---------------------------------------------------------------- la mañana, la cama, el nombre
function mtbAviso(z){const a=z.ay.find(q=>!q[0])||z.ay[0];
  if(!z.on)return z.inv?null:(z.inv=1,'<span class="label">Algo no está en su sitio</span><br>Lo notas al pasar por '+mtbSitios([z.hoy[0]])+'. Encima flota una pluma torcida. Acércate y mira qué es.');
  return '<span class="label">El barrio, esta mañana: '+mtbPal(z.n)+'</span><br>'+(z.ent?'Alguien ha dejado una cesta de pan en tu puerta. No dice quién. ':a?MTB_D[a[1]][a[0]?'mej':'peo']+' ':'')+(z.hoy.includes('vuelta')?'<b>Ahmose, el arpista, te espera: se lo prometiste.</b> ':'')+'Hoy hay algo fuera de su sitio en: '+mtbSitios(z.hoy)+'.';}
function mtbNombre(){const z=mtbz(),k=Object.keys(z.k).sort((a,b)=>z.k[b]-z.k[a])[0]||'memoria';z.pen=0;z.nom=k;save();updateStats();const N=MTB_K[k];try{sfxChime();}catch(e){}
  tvDlg('𓂋𓈖','El nombre que queda','cuatro días enteros en su sitio','<p>Doblas la esquina y oyes que hablan de ti. No dicen el nombre que trajiste, que nadie pronuncia bien. Dicen: <b>«'+N[0]+'»</b>.</p><p>'+N[1]+'</p><p>Aquí creen que una persona vive mientras alguien diga su nombre. Por eso los reyes lo graban en piedra, bien hondo. A ti te lo han puesto sin piedra.</p>'+mtbSVG(z.n)+'<p class="sub">En '+MTB_CAM+', se dice de quien obra bien: «su nombre no se borra de la tierra: se le recuerda por su bondad». Lo cuenta un campesino al que han robado. La costumbre de llamar a alguien por lo que hizo es del juego.</p><p class="sub">Mañana el barrio volverá a torcerse un poco. Puedes seguir, si quieres.</p>',[['Seguir',closeDialog,'quiz']]);}
{const f=stepsTick;let t=0,d0=0,q=0;stepsTick=function(dt){f.apply(this,arguments);t-=dt;if(t>0||!state||ui==='start')return;t=0.8;try{mtbPinta();if(ui!=='play'||!mtbPuede()||islandOf(player.x)!==TEB_I)return;const z=mtbz(),n=performance.now();
    if(d0!==state.day){d0=state.day;q=n+9000;}if(n<q||clock.h<5.5||TVJ.ruta)return;if(z.pen)return mtbNombre();if(z.avi!==state.day&&clock.h<21){z.avi=state.day;const s=mtbAviso(z);save();if(s){try{MSG.lastIn=n;}catch(e){}toast(s);}}   // se enseña en el momento: si no, el mensajero (200) lo guarda con los demás
 }catch(e){console.warn('maat',e);t=9;}};}
{const f=tvDuerme;tvDuerme=function(){const r=f.apply(this,arguments);if(mtbPuede()&&mtbz().on){const z=mtbz(),F=mtbFaltan(z),B=z.hoy.filter(i=>z.h[i]===1);$('dBody').insertAdjacentHTML('beforeend',mtbSVG(z.n,130)+'<p>Repasas el día. '+(B.length?'En su sitio: '+B.length+' de '+z.hoy.length+'. ':'Hoy no has puesto nada en su sitio. ')+(F.length?'Se queda sin arreglar: '+mtbSitios(F)+'. ':'No queda nada. ')+mtbLinea(z)+'. Por la noche se torcerá un poco'+(F.length?', y lo que dejas, más':'')+'.</p>');}return r;};}
{const f=updateStats;updateStats=function(){f.apply(this,arguments);if(!state)return;let e=$('mtbH');const on=mtbPuede()&&mtbz().on;if(!on){if(e)e.hidden=true;return;}if(!e){e=document.createElement('button');e.id='mtbH';e.type='button';e.onclick=()=>openJournal('fx');$('sObols').after(e);}
  const z=mtbz(),s='Barrio: '+mtbPal(z.n)+' · '+z.hoy.filter(i=>z.h[i]===1).length+'/'+z.hoy.length;e.hidden=false;if(e.textContent!==s){e.textContent=s;e.title='La maat del barrio: '+z.n+' de 100. Pulsa para verla en el diario.';}};}
{const s=document.createElement('style');s.textContent='#mtbH{font:inherit;color:inherit;background:none;border:0;border-left:3px solid #d8a838;padding:0 0 0 7px;cursor:pointer}#mtbH[hidden]{display:none}';document.head.appendChild(s);}
{const f=fxJournal;fxJournal=function(){const h=f.apply(this,arguments);if(!mtbPuede())return h;const z=mtbz();
  return h.replace(/<\/div>$/,'')+'<div class="entry"><span class="label">La maat del barrio · días enteros: '+z.b+(z.nom?'':' de '+MTB_META)+'</span><h3>'+(z.nom?'«'+MTB_K[z.nom][0]+'»':'¿Cómo se mantiene el mundo en pie?')+'</h3>'+(z.on?mtbSVG(z.n)+'<p>'+mtbLinea(z)+'</p><p>'+z.hoy.map(i=>(z.h[i]===1?'✔ ':z.h[i]===0?'✘ ':'· ')+MTB_D[i].zo+(z.h[i]!==undefined?': '+MTB_D[i].n:'')).join('<br>')+'</p>'+(z.ay.length?'<p class="sub">Esta mañana: '+z.ay.map(a=>MTB_D[a[1]][a[0]?'mej':'peo']).join(' ')+'</p>':'')+'<p class="sub">Cada noche baja 10, y 8 más por cada cosa sin arreglar. Un día es entero si lo arreglas todo y el barrio acaba en su sitio.'+(z.nom?'':' Con '+MTB_META+' días enteros, el barrio te dará un nombre.')+'</p>':'<p>Hoy algo no está en su sitio en '+mtbSitios(z.hoy)+'. Busca una pluma torcida y acércate.</p>')+'</div></div>';};}
{const f=fxOpts;fxOpts=function(n,add){f.apply(this,arguments);if(n.id==='abdi'&&mtbPuede())add('«¿Qué es eso de la maat?»','quiz',()=>{const z=mtbz();tvDlg('𓆄','Abdi','Intérprete del muelle','<p>«Doce años y cinco lenguas, y no sé traducirla. No es “justicia”, aunque también. Cuando el río sube a su hora, eso es maat. Cuando el del cobre no te engaña, también. Como si fueran la misma cosa. Para ellos lo son».</p>'+MTB_QUE+'<p>Hoy: '+mtbSitios(z.hoy)+'.</p>',[['Seguir',closeDialog,'quiz']]);});};}
// con el barrio torcido, en los puestos se nota
{const f=tvPuesto;tvPuesto=function(P){const z=mtbPuede()?mtbz():null;return f(z&&z.on&&z.n<25&&!tdDice(P.who)?Object.assign({},P,{s:'Hoy lo pesamos dos veces, ¿eh? No es por ti. Es que esta semana nadie se fía de nadie.'}):P);};}
{const f=tvArraigo;tvArraigo=function(){if(MTB_OFF||!state.maat)return f();const z=mtbz();return f()+Math.min(6,z.b)+(z.nom?6:0);};}
{const f=trEpi;trEpi=function(k){const h=f.apply(this,arguments);if(MTB_OFF||!state.maat||!mtbz().nom)return h;const N=MTB_K[mtbz().nom][0].replace(/^Q/,'q');return h+'<p>'+(k==='volver'?'En el barrio, cuando algo se tuerce, todavía dicen: «Esto lo habría arreglado '+N+'». De tu nombre, el de verdad, ya no se acuerda nadie. Del otro, sí.':'En la puerta de tu casa, un niño ha escrito con carbón cómo te llaman: «'+MTB_K[mtbz().nom][0]+'». Con una falta. No la corriges.')+'</p>';};}
