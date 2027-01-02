// ============================================================ EL MEDIDOR DE CONVENCIMIENTO (02/01) · modo Atenas, prueba con tres personajes
// Junto al nombre, cuánto has convencido a quien tienes delante (0-100). Sale solo cuando hay algo que discutir, no en un saludo.
// A cada cual le mueven cosas distintas: al sofista, el ingenio; al campesino, el ejemplo; a la sacerdotisa, la costumbre y la medida.
// Convencer no es tener razón: en cada conversación hay una mentira que convence mucho (t:'mentira'). Se puede retirar a tiempo; si no, al día siguiente se sabe.
// Polícares y Filocles son inventados. Datos: Alcidamante, Sobre los que escriben discursos; Teofrasto, HP VIII 9 (habas enterradas en Tesalia y Macedonia);
// IG I3 794 (Esmicita, lavandera). Prefijo cnv; ?conv=0 (o ?nuevo=0) lo quita.
const CNV_OFF=/[?&](conv|nuevo)=0/.test(location.search);
const CNV_INI=40,CNV_META=80,CNV={id:null,ok:0,err:null};
const CNV_T={ingenio:'el argumento ingenioso',ejemplo:'el ejemplo que se puede ver',costumbre:'lo que siempre se ha hecho',medida:'pedir poco y con cuidado',halago:'el halago',autoridad:'«lo dijo alguien importante»',insulto:'que le falten al respeto',prisa:'las prisas y las promesas grandes',trato:'hacer tratos con los dioses',mentira:'una mentira bien contada',razon:'una razón clara',rendirse:'que te rindas a medias'};
const CNV_NPC=[
 {id:'policares',name:'Polícares de Quíos',title:'Sofista de paso por Atenas',glyph:'Π',look:{chiton:'#efe6d2',himation:'#7a3a5a',beard:true,hair:'#4a3424'},
  cat:'Filosofía',lesson:'¿Hablar o escribir?',where:'En el Ágora, cerca de la Stoa Pintada',
  summary:'A comienzos del siglo IV a.C. se discutía en Atenas si un buen discurso debía escribirse o improvisarse. Isócrates componía despacio y por escrito; Alcidamante, discípulo de Gorgias, lo atacó en una obra sobre los que escriben discursos: lo escrito es lento, no responde a lo que pasa y deja mudo al que olvida una línea. La paradoja es que ese ataque también está escrito, y él mismo lo reconoce.',
  intro:'Salud. Polícares, de Quíos. Enseño a hablar de cualquier cosa, en cualquier momento y a favor de cualquiera. No traigo ni una tablilla: todo lo que vendo lo llevo en la boca.',
  topics:[['¿Por qué no escribes nunca?','Porque lo escrito no sabe defenderse. Si le preguntas, calla; si se equivoca de público, sigue igual. En un tribunal hace falta ayuda ahora mismo, no la semana que viene. Lo dice muy bien Alcidamante, que aprendió con Gorgias.'],
   ['¿Cuánto cobras?','Depende de lo que quieras saber y de lo que tenga tu padre. Hay quien se escandaliza de que cobremos. El zapatero también cobra, y a él nadie le pregunta si ama las sandalias.'],
   ['¿Se puede defender cualquier cosa?','Casi cualquiera. Me preguntas si eso está bien: es otra pregunta, y esa la cobro aparte. No, en serio: saber defender lo contrario sirve para encontrar el agujero de lo propio. El que no lo ha hecho nunca no sabe lo que piensa, solo lo repite.']],
  quiz:{q:'¿Qué tiene de curioso el ataque de Alcidamante contra los discursos escritos?',a:['Que él también lo escribió','Que lo pronunció en la Asamblea','Que lo firmó con el nombre de Isócrates'],ko:'No. Lo curioso es que el ataque contra lo escrito es un texto escrito, y su autor lo reconoce.'}},
 {id:'filocles',name:'Filocles de Acarnas',title:'Campesino que ha bajado al mercado',glyph:'Φ',look:{exomis:true,chiton:'#a08a62',himation:'#5c4a32',beard:true,hair:'#8d8a85',beardC:'#9a968e',staff:true},
  cat:'Vida cotidiana',lesson:'Un año sí y un año no: el barbecho',where:'En la esquina sureste del Ágora, junto a la Ceca',
  summary:'En el Ática el suelo es delgado y llueve poco, así que lo normal era sembrar un campo un año y dejarlo descansar al siguiente, arándolo para quitar la hierba y guardar la humedad. Algunos griegos hacían otra cosa: Teofrasto contará, unos setenta años después, que en Tesalia y Macedonia araban las habas en flor para enterrarlas y abonar la tierra.',
  intro:'Salud. Filocles, de Acarnas. He bajado con dos sacos de cebada y una cesta de higos, y me vuelvo antes de que caiga el sol. Si vas a hablar, habla mientras cargo.',
  topics:[['¿Qué siembras?','Cebada, sobre todo. El trigo pide más agua de la que hay. Y olivos, que son para los nietos. En la orilla, habas y lentejas para la olla.'],
   ['¿Por qué dejas medio campo vacío?','No está vacío: está descansando. Un año siembro una mitad y otro año la otra. A la que descansa le doy tres vueltas de arado, para que no le beban el agua las hierbas. Así lo hacía mi padre, y así comíamos.'],
   ['¿Cómo te fue en la guerra?','Cuando yo era niño, los espartanos entraban cada año y quemaban Acarnas mientras mirábamos desde los muros. Aprendí dos cosas: que una cepa vuelve a brotar y que nadie de los que hablaban bien tenía campo.']],
  quiz:{q:'¿Para qué se dejaba un campo en barbecho?',a:['Para que la tierra descansara y guardara humedad','Porque faltaban esclavos para segar','Porque lo ordenaba la Asamblea'],ko:'No. Con poca lluvia y suelo delgado, la mitad del campo descansaba un año: así recuperaba fuerza y humedad.'}}];
// o: [lo que dices, cuánto, tipo, por qué]
const CNV_D={
 policares:{pide:'que escribir un discurso sirve de algo',boton:'Discutir con él: ¿sirve de algo escribir los discursos?',
  mira:'Lleva el manto impecable y no para quieto. Cuando alguien dice una frase redonda, sonríe aunque sea contra él. Cuando alguien cita a un maestro, mira a otra parte.',
  abre:'«¿Escribir un discurso? Es como embalsamar un pájaro para oírlo cantar. Anda, convénceme de lo contrario. Nadie lo ha hecho».',
  r:[
   {q:'«Empieza. ¿De qué sirve una tablilla que no sabe contestar?»',o:[
    ['«Alcidamante dice lo mismo que tú. Lo dejó por escrito».',18,'ingenio','Se queda con la boca abierta y luego se ríe. «¡Y eso que lo pagué!».'],
    ['«Isócrates escribe, y es el maestro más famoso de Atenas».',-10,'autoridad','«Famoso no es un argumento. También es famosa la peste».'],
    ['«Con un escrito puedes corregir antes de que te oigan».',8,'razon','«Eso es verdad. Un poco aburrido, pero verdad».'],
    ['«Nadie habla tan bien como tú, Polícares».',0,'halago','«Lo sé. Pero no me has dicho nada de las tablillas».']]},
   {q:'«Bien. Pero en un juicio cambian las cosas de golpe. El que lleva su papel aprendido se queda mudo».',o:[
    ['«Como el que se aprende una danza: cuando la música cambia, tiene pies. Sin la danza, solo tiene susto».',18,'ingenio','«Pies. Me gusta. Te lo voy a robar esta tarde».'],
    ['«Entonces que lo escriba y además practique sin él».',9,'razon','«Las dos cosas. Mmm. Eso no lo suelo decir yo, porque alarga las clases».'],
    ['«Eso pasa porque enseñas mal».',-14,'insulto','Aprieta la boca. Has dejado de hablar de la escritura para hablar de él.'],
    ['«Un vecino mío llevó su papel y ganó».',0,'ejemplo','«Y el mío perdió. Con vecinos se demuestra todo».']]},
   {q:'«Supón que me callo. ¿Qué haría una tablilla que no haga yo mejor?»',o:[
    ['«Hablar cuando tú no estés. Que eso, tarde o temprano, te va a pasar».',18,'ingenio','Tarda en contestar. «Qué manera tan fina de llamarme mortal».'],
    ['«Yo he oído a Gorgias decir que se arrepiente de no haber escrito más».',22,'mentira','Abre mucho los ojos. «¿Gorgias? ¿Eso ha dicho Gorgias?». Lo has inventado, y se lo ha creído entero.'],
    ['«Las leyes están escritas para que valgan igual para el rico y para el pobre».',10,'razon','«Buena. Una ley improvisada me daría miedo hasta a mí».'],
    ['«Mi abuelo siempre decía que había que escribirlo todo».',-6,'costumbre','«Tu abuelo no es una premisa».']]},
   {q:'«Última oportunidad. Dilo en una frase, que se me va el público».',o:[
    ['«Habla como si no hubieras escrito, y escribe como si fueras a callarte».',18,'ingenio','Repite la frase en voz baja, contando las sílabas con los dedos.'],
    ['«Hablar sirve para hoy; escribir, para mañana».',12,'ingenio','«Corta y con dos patas. Se sostiene».'],
    ['«Bueno, no sé, cada uno que haga lo que quiera».',-10,'rendirse','«Ibas ganando y te has bajado del caballo».'],
    ['«Piénsalo con calma: primero la memoria; segundo, el orden; tercero…»',0,'razon','Se le van los ojos detrás de un vendedor de anguilas.']]}],
  gana:'«Está bien. Le diré a mi alumno que apunte lo de hoy. Pero lo dicto yo, y de pie».',
  pierde:'«No. Pero has peleado bien. Vuelve mañana, que hoy ya he ganado bastante».',
  luego:'«¿Te acuerdas de lo que escribió mi alumno? Lo leí anoche. Digo cosas muy buenas. Y dos tonterías: esas no las había oído nunca, hablando».',
  cae:'«He hablado con uno que viene de Tesalia. Gorgias no ha dicho nada de eso. Me engañaste con una frase bien hecha… que es exactamente lo que enseño. Qué desagradable es verlo desde este lado».',
  src:'Alcidamante, Sobre los que escriben discursos (también llamado Sobre los sofistas), de comienzos del siglo IV a.C. Que la ley escrita iguala al rico y al pobre lo dice Eurípides en Suplicantes. Polícares y la conversación son inventados.'},
 filocles:{pide:'que entierre unas habas verdes en el campo que descansa',boton:'Hablarle de enterrar habas para abonar el campo',
  mira:'Tiene tierra en las uñas y mira el sol cada poco. Ha palpado una hoz del puesto de al lado, la ha doblado con el dedo y la ha dejado. Se fía de lo que toca.',
  abre:'«¿Enterrar habas? ¿Comida, debajo de la tierra, sin comérsela nadie? En Tesalia harán lo que quieran. Yo tengo cuatro hijos. A ver, di».',
  r:[
   {q:'«¿Y quién ha visto eso?»',o:[
    ['«El carretero tesalio del puesto de sogas. Lo hace en su campo, y está ahí mismo: pregúntale tú».',18,'ejemplo','Deja el saco en el suelo. «¿Ese de ahí? Ese tiene manos de arar».'],
    ['«La tierra, según los sabios, es una mezcla de elementos en equilibrio».',-10,'ingenio','«La mía es una mezcla de piedras».'],
    ['«Lo hacen en Tesalia y en Macedonia, aran las habas en flor».',8,'razon','«En Tesalia llueve. Pero sigue».'],
    ['«Un campesino tan listo como tú ya lo sabrá».',-4,'halago','«El que empieza con miel viene a vender algo».']]},
   {q:'«Si sale mal, este invierno comemos hierba».',o:[
    ['«No lo hagas en todo el campo. Un rincón, diez pasos por diez, del que descansa».',18,'medida','Mide diez pasos con los ojos sobre las losas del Ágora. «Diez pasos no matan a nadie».'],
    ['«No saldrá mal. Confía en mí».',-10,'prisa','«No te conozco».'],
    ['«Ese campo está descansando: este año no ibas a sembrar nada en él».',12,'razon','«Eso también es verdad. Vacío está».'],
    ['«El que no arriesga no gana, decía un héroe».',-8,'autoridad','«Los héroes no tienen cabras».']]},
   {q:'«Y las habas que entierro, ¿quién me las devuelve?»',o:[
    ['«Lo he visto con mis ojos: la cosecha sale el doble, el primer año, siempre».',24,'mentira','Silba. «¿El doble?». Ya está haciendo cuentas con los dedos. No lo has visto nunca.'],
    ['«Puede que la tierra, en cebada. Siembra igual el rincón y el resto, y el año que viene los comparas».',18,'ejemplo','«Comparar. Eso sé hacerlo: lo hago con los hijos».'],
    ['«Piensa en la gloria de haber sido el primero».',-10,'halago','«La gloria no se muele».'],
    ['«Son pocas habas. Lo que cabe en un sombrero».',10,'medida','Se quita el sombrero, mira dentro y se lo vuelve a poner.']]},
   {q:'«Mi padre no lo hizo nunca».',o:[
    ['«Tu padre araba tres veces lo que no sembraba. Eso también era trabajar hoy para el año que viene».',18,'ejemplo','Se queda mirando sus manos. «Tres veces. Sí que lo hacía».'],
    ['«Tu padre no sabía tanto como nosotros».',-16,'insulto','Coge el saco. Por poco se va.'],
    ['«Tampoco tenía ese arado nuevo que llevas ahí, y lo has comprado».',12,'ejemplo','Tapa la reja con el manto, colorado. «Eso no se lo cuentes a mi mujer».'],
    ['«Date prisa en decidirte, que se acaba la temporada».',-8,'prisa','«La temporada la sé yo».']]}],
  gana:'«Un rincón. Uno. Y si sale, lo cuento yo, no tú».',
  pierde:'«No. Pero no has hablado mal. Si vuelves otro día, tráeme algo que se pueda tocar».',
  luego:'«He enterrado las habas en el rincón, junto al muro. De momento huele raro y los vecinos se ríen. Ya veremos con la cebada: la tierra no contesta hasta el año que viene».',
  cae:'«He hablado con el tesalio. ¿El doble, el primer año? Se ha reído hasta toser. Dice que ayuda, que es otra cosa. Si me lo hubieras dicho así, te habría creído igual. Ahora ya no sé qué creerte».',
  src:'Teofrasto cuenta que en Tesalia y Macedonia araban las habas en flor como abono (Investigación sobre las plantas VIII 9). Escribe unos setenta años después del 386: que la costumbre ya existiera entonces, y que alguien la contara en Atenas, es una suposición del juego. Filocles es inventado.'},
 sacerdotisa:{pide:'que acepte para la diosa el huso de una lavandera',boton:'Pedirle que acepte la ofrenda de una lavandera',
  mira:'Cuando pasa junto al altar, baja la voz sin darse cuenta. Ha rechazado con un gesto a un hombre que traía mucha plata y mucha prisa. A una niña que preguntaba por la serpiente le ha contestado despacio.',
  abre:'«Una lavandera quiere dejar aquí su huso, dices. De madera, y usado. En la puerta se han reído de ella. Yo no me he reído. Pero tampoco he dicho que sí: dime por qué debería».',
  r:[
   {q:'«Aquí hay copas de plata y coronas de oro. ¿Qué lugar tiene un huso?»',o:[
    ['«Atenea es la que enseñó a hilar. Es la herramienta de su oficio, gastada en su oficio».',18,'costumbre','Mira hacia el templo. «Ergane, la obrera. También se llama así».'],
    ['«Si se lo aceptas, la gente hablará bien de ti».',-12,'halago','«No estoy aquí para que hablen de mí».'],
    ['«Ocupa menos que un dedo».',6,'medida','Casi sonríe. «Eso es cierto».'],
    ['«Los dioses, si existen, no miran el precio».',-16,'ingenio','El «si existen» ha caído como una piedra en un pozo.']]},
   {q:'«¿Se ha hecho antes? No me gusta ser la primera en nada».',o:[
    ['«Dicen que antes de los persas una lavandera dejó aquí una pila, con su nombre y su oficio».',18,'costumbre','«Una lavandera». Lo piensa. «Mi abuela hablaba de piedras con nombres de gente humilde».'],
    ['«Siempre hay una primera vez para todo».',-10,'ingenio','«Así empiezan casi todas las cosas que luego lamentamos».'],
    ['«La gente pobre también sube a las fiestas y también reza».',9,'razon','«Y a veces reza mejor».'],
    ['«La diosa se me apareció en sueños y me lo pidió».',24,'mentira','Se pone pálida y se cubre la cabeza con el velo. Te ha creído. No has soñado nada.']]},
   {q:'«¿Y qué pide ella a cambio?»',o:[
    ['«Nada. Da las gracias: su hija se curó».',18,'medida','«Nada», repite. Es la primera vez hoy que alguien dice esa palabra delante del altar.'],
    ['«Si la diosa acepta, traerá otro mejor el año que viene».',-10,'trato','«La diosa no está en el mercado».'],
    ['«Que lo apunten, como lo de los demás».',10,'costumbre','«Los tesoreros apuntan hasta los clavos. Un huso cabe en una línea».'],
    ['«Que sea rápido, tiene ropa por lavar».',-8,'prisa','«Las prisas se dejan abajo, en la cuesta».']]},
   {q:'«Las cosas de la diosa no las decido yo sola».',o:[
    ['«Entonces no decidas hoy. Guárdalo, y que lo vean los tesoreros cuando toque».',18,'medida','Asiente despacio. «Eso es hablar con cuidado».'],
    ['«¿Para qué sirve una sacerdotisa que no decide?»',-16,'insulto','No contesta. En la puerta, alguien deja de barrer.'],
    ['«Una vez hubo una sacerdotisa que no quiso maldecir, aunque se lo mandaban. Dijo que su oficio era rezar».',14,'costumbre','«Se llamaba como yo», dice. Y se queda un momento callada.'],
    ['«Puedo pagar yo lo que cueste».',-10,'trato','«No cuesta nada. Eso es lo que no acabas de entender».']]}],
  gana:'«Que suba mañana, sin prisa y con el pelo cubierto. Yo misma lo dejaré junto a la imagen».',
  pierde:'«Hoy no. No he dicho nunca. Vuelve otro día, y dime lo mismo con menos ruido».',
  luego:'El huso está en un estante, entre dos copas de plata. «Los tesoreros han escrito: huso, de madera, uno. Han preguntado de quién. Les he dicho su nombre».',
  cae:'«He preguntado al intérprete de sueños por el tuyo. Me hizo tres preguntas y no supe responder ninguna. No lo soñaste. El huso se queda, porque ella no tiene culpa. Pero a ti te costará que vuelva a escucharte».',
  src:'IG I³ 794: «Esmicita, lavandera, dedicó el diezmo», en la base de una pila de la Acrópolis, de comienzos del siglo V a.C. Plutarco cuenta que la sacerdotisa Teano, hija de Menón, no quiso maldecir a Alcibíades porque su oficio era rezar (Alcibíades 22); los historiadores dudan de la anécdota. El huso y esta conversación son inventados, y también que en el 386 se recordara aquella pila.'}};
const cnvz=()=>state.conv||(state.conv={});
const cnvHoy=()=>state.day||1;
function cnvPuede(){return !CNV_OFF&&MODE!=='roma'&&!(typeof storyOn==='function'&&storyOn())&&!(typeof rtmClase==='function'&&rtmClase());}
function cnvPal(m){return m>=CNV_META?'convence':m>=50?'se lo piensa':m>=25?'duda':'no quiere oírte';}
// el medidor: número, palabra y barra; la marca señala dónde se convence
function cnvMide(id,m,d){let e=$('cnvM');const T=$('dTitle');if(!T)return;if(!e){e=document.createElement('div');e.id='cnvM';T.parentNode.appendChild(e);}
  e.hidden=false;const c=m>=CNV_META?'#7fb069':m>=50?'#d9b24a':m>=25?'#d08a4a':'#c0604a',sg=d?(d>0?' (+'+d+')':' (−'+(-d)+')'):'';
  e.innerHTML='<div class="cnvT"><span>Convencimiento</span> <b>'+m+' %</b><i>'+sg+'</i> · '+cnvPal(m)+'</div><div class="cnvB" role="meter" aria-label="Convencimiento" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+m+'" aria-valuetext="'+m+' por ciento, '+cnvPal(m)+'"><div style="width:'+Math.max(0,m-(d||0))+'%;background:'+c+'"></div><s style="left:'+CNV_META+'%"></s></div>';
  const b=e.querySelector('.cnvB div');setTimeout(()=>{b.style.width=m+'%';},40);}
function cnvQuita(){const e=$('cnvM');if(e)e.hidden=true;}
function cnvQuien(id){return NPCS.find(n=>n.id===id);}
function cnvSabe(id){const z=cnvz()[id],g=z&&z.g||{},b=[],w=[];for(const k in g)(g[k]>0?b:g[k]<0?w:[]).push(CNV_T[k]);return(b.length?'Le mueve: '+b.join(', ')+'. ':'')+(w.length?'Le aleja: '+w.join(', ')+'.':'');}
function cnvPon(id,html,ops,d){const n=cnvQuien(id),z=cnvz()[id];dlg={n:null,cv:id};CNV.id=id;ui='dialog';releasePointer();$('dGlyph').textContent=n.glyph;setName(n.name,!HIST.has(id));$('dTitle').textContent='Quieres convencerle de '+CNV_D[id].pide;if(id==='sacerdotisa')$('dTitle').textContent='Quieres convencerla de '+CNV_D[id].pide;
  cnvMide(id,z.m,d);$('dBody').innerHTML='<div aria-live="polite">'+html+'</div>';$('dBody').scrollTop=0;const o=$('dOpts');o.innerHTML='';
  ops.forEach((p,i)=>{const b=document.createElement('button');b.innerHTML='<span class="n">'+(i+1)+'</span><span>'+p[0]+'</span>';b.onclick=p[1];o.appendChild(b);});$('dialog').hidden=false;
  setTimeout(()=>{const b=o.querySelector('button');b&&b.focus({preventScroll:true});},30);}
function cnvEmpieza(id){const D=CNV_D[id],Z=cnvz();let z=Z[id];
  if(!z||z.fin)z=Z[id]={m:z&&z.pillado?25:z?CNV_INI+5:CNV_INI,i:0,g:z&&z.g||{},n:(z&&z.n||0)+1,d:cnvHoy()};save();
  if(z.i>0){cnvRonda(id);return;}
  const S=cnvSabe(id);cnvPon(id,'<p>'+D.abre+'</p>'+(S?'<p class="sub">'+S+'</p>':'<p class="sub">El medidor dice cuánto le has convencido. La raya marca dónde cede. A cada persona le mueven cosas distintas.</p>'),
   [['Empezar a hablar',()=>cnvRonda(id)],['Fijarte antes en '+(id==='sacerdotisa'?'ella':'él'),()=>cnvPon(id,'<p>'+D.mira+'</p>',[['Empezar a hablar',()=>cnvRonda(id)]])],['Dejarlo para otro momento',()=>closeDialog()]]);}
function cnvRonda(id,pre,d){const D=CNV_D[id],z=cnvz()[id],R=D.r[z.i];if(!R){cnvFin(id);return;}
  cnvPon(id,(pre||'')+'<p class="sub">Turno '+(z.i+1)+' de '+D.r.length+'</p><p>'+R.q+'</p>',R.o.slice().sort(()=>Math.random()-0.5).map(o=>[o[0],()=>cnvDice(id,o)]),d);}
function cnvDice(id,o){const D=CNV_D[id],z=cnvz()[id],a=z.m;z.m=Math.max(0,Math.min(100,a+o[1]));z.i++;if(o[1])z.g[o[2]]=o[1];if(o[2]==='mentira')z.mal=1;save();
  const d=z.m-a,pq=o[1]>0?'Le ha convencido ':o[1]<0?'Le ha molestado ':'No le ha movido ';
  try{d>0?sfxChime():sfxTok();}catch(e){}
  cnvPon(id,'<p>'+o[3]+'</p><p class="sub"><b>'+(d>0?'+'+d:d<0?'−'+(-d):'Igual')+'.</b> '+pq+CNV_T[o[2]]+'.</p>',[[z.i<D.r.length?'Seguir':'Esperar su respuesta',()=>cnvRonda(id)]],d);}
function cnvFin(id){const D=CNV_D[id],z=cnvz()[id],si=z.m>=CNV_META;
  if(si&&z.mal&&!z.dicho){z.dicho=1;save();cnvPon(id,'<p>Te ha creído. Pero parte de lo que le has dicho es mentira, y solo lo sabes tú.</p><p class="sub">Convencer no es lo mismo que tener razón. Todavía estás a tiempo.</p>',
    [['Decirle la verdad',()=>{const a=z.m;z.m=Math.max(0,a-18);z.mal=0;z.honra=1;save();cnvPon(id,'<p>Lo reconoces. Hay un silencio largo. «Eso ha costado más que todo lo de antes», dice al final.</p><p class="sub"><b>−'+(a-z.m)+'.</b> Pierdes lo que ganaste con la mentira. Lo demás sigue en pie.</p>',[['Esperar su respuesta',()=>cnvFin(id)]],z.m-a);}],['Callarte',()=>cnvFin(id)]]);return;}
  z.fin=si?1:2;z.d=cnvHoy();const pri=si&&!z.mal&&!cnvz()['ok_'+id];if(pri){cnvz()['ok_'+id]=cnvHoy();qAdd('lo',2,'Has sabido a quién tenías delante.');}save();
  const S=cnvSabe(id);cnvPon(id,'<p>'+(si?D.gana:D.pierde)+'</p>'+(S?'<p class="sub">'+S+'</p>':'')+'<p class="sub"><b>Las fuentes.</b> '+D.src+'</p>',[[si?'Despedirte':'Volver otro día',()=>closeDialog()]]);}
// al día siguiente la mentira se sabe; y lo que convenciste se nota
function cnvSaluda(n){const z=cnvz()[n.id],D=CNV_D[n.id];if(!z||!z.fin)return'';
  if(z.fin===1&&z.mal&&cnvHoy()>z.d){const a=z.m;z.m=Math.max(0,a-45);z.mal=0;z.pillado=1;z.fin=2;z.d=0;save();return'<p>'+D.cae+'</p><p class="sub"><b>Convencimiento −'+(a-z.m)+'.</b> Ha descubierto la mentira. Puedes volver a intentarlo.</p>';}
  return z.fin===1&&cnvHoy()>z.d?'<p>'+D.luego+'</p>':'';}
function cnvBoton(n){const D=CNV_D[n.id],z=cnvz()[n.id];if(z&&z.fin===1)return null;if(z&&z.fin===2&&z.d>=cnvHoy())return['Volver a intentarlo mañana: hoy ya ha oído bastante',null];return[z&&!z.fin&&z.i?'Seguir con la discusión (turno '+(z.i+1)+')':D.boton,()=>cnvEmpieza(n.id)];}
function cnvDiario(){if(MODE==='roma'||!cnvPuede())return'';const Z=cnvz();let h='<div class="fxCv"><h3 class="label" style="margin:16px 0 6px">A quién convences</h3><p class="sub">Tres personas de Atenas con las que hay algo que discutir. A cada una le mueve otra cosa.</p>';
  for(const id in CNV_D){const n=cnvQuien(id),z=Z[id];h+='<p><b>'+n.name+'</b> · '+(z?z.m+' %, '+(z.fin===1?(id==='sacerdotisa'?'convencida':'convencido'):z.fin===2?'sin convencer':'a medias'):'sin empezar')+'. '+n.where+'.'+(z?' <span class="sub">'+cnvSabe(id)+'</span>':'')+'</p>';}return h+'</div>';}
if(!CNV_OFF){
 for(const n of CNV_NPC){NPCS.push(n);LESSONS[n.id]={title:n.lesson,cat:n.cat,summary:n.summary,where:n.where,who:n.name,fict:true};}
 {const st=document.createElement('style');st.textContent='#cnvM{margin-top:5px;max-width:340px}#cnvM .cnvT{font-size:13px}#cnvM .cnvT i{font-style:normal;font-weight:700}#cnvM .cnvB{position:relative;height:10px;border-radius:5px;background:#2a1f16;border:1px solid rgba(201,162,74,.5);margin-top:3px;overflow:hidden}#cnvM .cnvB div{height:100%;transition:width .5s}#cnvM .cnvB s{position:absolute;top:0;bottom:0;width:2px;background:#fff;opacity:.85}@media (prefers-reduced-motion:reduce){#cnvM .cnvB div{transition:none}}';document.head.appendChild(st);}
 {const f=placeNPCs;placeNPCs=function(){if(MODE!=='roma')try{const a=PLACES.find(p=>p.id==='poikile'),b=PLACES.find(p=>p.id==='ceca')||PLACES.find(p=>p.id==='fuente');
   for(const[id,p,dx,dz]of[['policares',a,-7,15],['filocles',b,-12,-12]]){if(!p)continue;const q=findFree(p.x+dx,p.z+dz,0.8);NPC_POS[id]=[q[0],q[1],0];}CNV.ok=1;}catch(e){CNV.err=String(e);console.warn('conv',e);}return f.apply(this,arguments);};}
 {const f=openDialog;openDialog=function(n){cnvQuita();const r=f.apply(this,arguments);try{if(n&&CNV_D[n.id]&&cnvPuede()&&dlg&&dlg.n===n){const t=cnvSaluda(n),z=cnvz()[n.id];if(t){$('dBody').innerHTML=t+$('dBody').innerHTML;renderOpts();}if(z)cnvMide(n.id,z.m);}}catch(e){console.warn('conv',e);}return r;};}
 {const f=renderOpts;renderOpts=function(){const r=f.apply(this,arguments);try{const n=dlg&&dlg.n;if(n&&CNV_D[n.id]&&n.topics&&cnvPuede()){const B=cnvBoton(n);if(B){const o=$('dOpts'),b=document.createElement('button');b.className='quiz cnvBt';b.innerHTML='<span class="n">1</span><span>'+B[0]+'</span>';if(B[1])b.onclick=B[1];else b.disabled=true;
   o.insertBefore(b,o.querySelector('button'));[...o.querySelectorAll('button .n')].filter(e=>/^\d+$/.test(e.textContent)).forEach((e,i)=>{e.textContent=i+1;});}}}catch(e){console.warn('conv',e);}return r;};}
 {const f=closeDialog;closeDialog=function(){cnvQuita();return f.apply(this,arguments);};}
 {const f=jmDlg;jmDlg=function(){cnvQuita();return f.apply(this,arguments);};}
 {const f=fxJournal;fxJournal=function(){const h=f.apply(this,arguments);if(typeof storyOn==='function'&&storyOn())return h;const m=cnvDiario();return m?h.replace(/<\/div>$/,'')+m+'</div>':h;};}
}
