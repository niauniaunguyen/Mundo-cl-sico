// ============================================================ JUGABILIDAD Q (17/12), 3-5: ESTRATOS · DILEMAS · PRÉSTAMO MARÍTIMO
//  (3) EXCAVACIÓN POR ESTRATOS, sin salir de la época. Al cavar un pozo o unos cimientos aparecen capas más antiguas: en Atenas, el
//      derribo persa del 480, cerámica de figuras negras, tumbas geométricas y micénicas; en Roma, tras el incendio del 80, losas de
//      Agripa, cloacas de la República y cabañas de los primeros romanos. Se ordenan de arriba abajo (lo de arriba es lo más reciente:
//      la ley de superposición) y se lleva el hallazgo al lugar con el que tiene que ver. Ya Tucídides fechó tumbas por lo que había
//      dentro: al purificar Delos en el 426 vio que la mitad eran carias, por las armas y la forma de enterrar (Tucídides I 8.1).
//  (4) DILEMAS CÍVICOS. Cinco situaciones reales por época, sin violencia (un depósito negado, un olivo sagrado, una bolsa perdida,
//      el trigo, los honores a un rey extranjero; el agua robada del acueducto, la tésera del trigo, la usura…). Lo que decides cambia tu
//      fama (state.qj.dlm.rep), cómo te saludan los vecinos y trae consecuencias unos días después.
//  (5) PRÉSTAMO MARÍTIMO. En el puerto, un mercader pide dinero para un viaje. Eliges ruta y cantidad; el contrato fija el interés
//      (22,5 % ida y vuelta al Ponto, 30 % si se vuelve después de Arturo: Demóstenes XXXV 10). Si el barco se hunde, quien presta lo
//      pierde todo: por eso el interés es tan alto. A los pocos días llega el barco… o no. En Roma, el faenus nauticum (Digesto XXII 2).
// Prefijos exc, dlm, pmt.

// ---------------------------------------------------------------- (3) excavación por estratos
// [id, sitio, quién cava, aspecto, lugares, introducción, capas de arriba abajo: [hallazgo, época, explicación], destino, texto al llegar]
const EXC={atenas:[
 ['pozo','Un pozo nuevo junto al ágora','Un pocero',{chiton:'#8a7a60',hair:'#3a2a1a',beard:true},['agora','hefestion'],
  'Un pocero ha bajado ya cuatro brazas y saca la tierra en cestos. «Cada palmo sale una cosa distinta. ¿Me ayudas a ponerlas en orden, de arriba abajo?»',
  [['Tejas quemadas y estatuas rotas','480 a.C., el saqueo persa','Cuando los persas tomaron Atenas lo quemaron todo; al volver, los atenienses enterraron los restos en pozos y zanjas.'],
   ['Una copa de figuras negras con Heracles','siglo VI a.C.','Antes de las figuras rojas, los pintores del Cerámico dibujaban en negro sobre el barro anaranjado.'],
   ['Un ánfora con dibujos geométricos','siglo VIII a.C.','Meandros, rombos y filas de figuras de palo: el estilo geométrico. Las grandes ánforas marcaban tumbas.'],
   ['Una tumba con espadas de bronce','siglo XIII a.C., la época de los palacios','Tumbas de la época que los poetas llaman de los héroes: en la Acrópolis había entonces un palacio con muralla de piedras enormes.']],
  'ceramico','El guardián de las tumbas del Cerámico reconoce el ánfora: «Así se marcaban las tumbas de los nobles hace trescientos años. Las nuestras llevan estelas; las suyas, vasos grandes como un hombre».'],
 ['muro','Unos cimientos junto a la puerta','Un albañil',{chiton:'#9a8a6a',hair:'#5a4a3a',beard:true},['dipilon','ceramico'],
  'Al cavar para una casa junto a la muralla, un albañil ha dado con piedras labradas. «Mira: hay lápidas metidas en el muro. ¿Por qué harían eso?»',
  [['Un óbolo de plata con la lechuza','hace pocos años','Las monedas sirven para fechar: sabemos cuándo se acuñaron.'],
   ['Lápidas de tumbas metidas en la muralla','478 a.C., el muro de Temístocles','Tras los persas, Atenas levantó la muralla a toda prisa, con lo que había a mano, también estelas de tumbas. Lo cuenta Tucídides (I 93.2).'],
   ['Un ánfora panatenaica','siglo VI a.C.','El premio de las Panateneas: aceite de los olivos sagrados en un ánfora con Atenea pintada.'],
   ['Barro del arroyo Erídano con conchas','mucho antes','El arroyo se desbordaba y dejaba capas de barro. Lo más hondo es lo más viejo.']],
  'agora','En el ágora, un vendedor de ánforas mira la panatenaica: «Esto lo daban lleno de aceite en las Panateneas, a los vencedores. Todavía las dan, con la misma Atenea pintada»']],
 roma:[
 ['campo','Escombros del incendio en el Campo de Marte','Un capataz de obras',{tunic:'#8a7a60',hair:'#4a3a2a'},['ro_panteon','ro_pompeyo'],
  'Tras el incendio de este año se limpian los escombros para reconstruir. «Al quitar ceniza salen pavimentos más viejos. Ayúdame a ordenarlos».',
  [['Ceniza y bronces fundidos','80 d.C., el incendio de este año','El fuego de tres días que quemó el Panteón y el Capitolio (Dion Casio LXVI 24).'],
   ['Losas de travertino con el nombre de Agripa','hacia el 25 a.C.','Agripa urbanizó el Campo de Marte: el Panteón, sus termas, los Saepta.'],
   ['Un canal de toba de la República','siglo II a.C.','Las cloacas y canales secaron poco a poco el campo, que era húmedo y se inundaba con el Tíber.'],
   ['Limo del río y cañas','mucho antes','El Campo de Marte era una llanura pantanosa junto al Tíber, donde se reunía el ejército y se votaba.']],
  'ro_arapacis','Junto al Ara Pacis, un sacerdote mira la losa: «Agripa, el yerno de Augusto. Este altar es de la misma época: la paz después de las guerras civiles».'],
 ['cabanas','Un pozo en el Palatino','Un esclavo público',{tunic:'#7a6a50',hair:'#3a2a20'},['ro_romulo','ro_palatino'],
  'Junto a la cabaña de Rómulo, un esclavo público cava para un desagüe. «Aquí debajo hay de todo, y muy viejo».',
  [['Una lucerna con un gladiador','siglo I d.C.','Las lucernas de barro llevaban escenas: carreras, dioses, gladiadores. Se hacían por miles en moldes.'],
   ['Un muro de bloques de toba','siglo IV a.C.','La muralla que llaman de Servio se hizo con toba de Grotta Oscura después del saqueo de los galos.'],
   ['Vasitos de ofrenda en miniatura','siglo VI a.C.','Depósitos votivos de la Roma de los reyes: vasos pequeñísimos ofrecidos a los dioses.'],
   ['Agujeros de postes en la roca','siglo VIII a.C.','Las cabañas de los primeros romanos eran de madera y barro, con postes clavados en la roca. Sus huellas siguen ahí.']],
  'ro_romulo','En la cabaña de Rómulo, el guardián asiente: «Así eran las casas de los fundadores. La reparamos cada vez que se quema, con los mismos materiales».']]};
function excList(){return EXC[qjRO()?'roma':'atenas'];}
function excZ(){return qjz('exc',{done:{},go:null});}
function excSetup(){for(const E of excList())qjPerson(qjAt(E[4],10,-8),E[3],'qj:exc:'+E[0],E[2],E[1]);}
QJ.h.exc=function(id){const E=excList().find(e=>e[0]===id);if(!E)return;const z=excZ();
  if(z.done[id]){qjSay('⛏',E[2],E[1],'<p>«Ya está todo en orden, gracias a ti».</p>'+excLayersHTML(E,4),[vmBye]);return;}
  const order=E[6].map((_,i)=>i).sort((a,b)=>((a*7+id.length*3)%5)-((b*7+id.length*3)%5));excPick(E,order,0,0);};
function excLayersHTML(E,n){return '<div style="border-left:6px solid #8a6a4a;padding-left:10px;margin:8px 0">'+E[6].slice(0,n).map((L,i)=>'<p style="margin:4px 0;padding:4px 6px;background:rgba('+(120+i*8)+','+(90+i*4)+',60,.18)"><b>'+(i+1)+'. '+L[0]+'</b> · '+L[1]+'<br><span class="sub">'+L[2]+'</span></p>').join('')+'</div>';}
function excPick(E,order,n,fails){if(n>=E[6].length){excDone(E,fails);return;}
  const left=order.filter(i=>i>=n);qjSay('⛏',E[2],E[1],(n?'':'<p>'+E[5]+'</p>')+excLayersHTML(E,n)+'<p>¿Qué sale ahora, en la capa '+(n+1)+'?</p><p class="sub">Lo de arriba es lo más reciente: cada capa tapa a la anterior.</p>',
    left.map(i=>[E[6][i][0],()=>{if(i===n)excPick(E,order,n+1,fails);else{try{sfxErr&&sfxErr();}catch(e){}
      qjSay('⛏',E[2],E[1],excLayersHTML(E,n)+'<p>«Eso está más '+(i>n?'abajo':'arriba')+'». Piensa qué es más antiguo.</p>',[['Seguir',()=>excPick(E,order,n,fails+1),'quiz']]);}},'quiz']).concat([vmBye]));}
function excDone(E,fails){const z=excZ();z.done[E[0]]=1;z.go=E[0];save();const ro=qjRO();qjPay(ro?4:3);try{qAdd('so',fails?1:2);}catch(e){}
  const p=qjPlace(E[7]);if(p)qjBeacon('exc',p.x,p.z,'#d8b080');
  qjSay('⛏',E[2],E[1],'<p>«¡Eso es!»</p>'+excLayersHTML(E,4)+'<p class="sub">'+(fails?'Con '+fails+' fallo'+(fails>1?'s':'')+'. ':'Sin un fallo. ')+'Ganas '+qjCur(ro?4:3)+'. Lleva el hallazgo a '+(p?p.name:'su sitio')+': te lo señala una luz.</p>'+(ro?'':'<p class="sub">Así trabajó Tucídides en Delos: fechó las tumbas por las armas y la forma de enterrar (I 8.1).</p>'),[vmBye]);}
slowTick(()=>{if(!QJ.ready||!state||ui!=='play')return;const z=excZ();if(!z.go)return;const E=excList().find(e=>e[0]===z.go);const p=E&&qjPlace(E[7]);if(!p){z.go=null;return;}
  if(qjNear(p.x,p.z,25)){z.go=null;save();qjBeaconOff('exc');try{qAdd('so',1);}catch(e){}qjSay('🏺',p.name,'el hallazgo en su sitio','<p>'+E[8]+'</p>',[vmBye]);}},1500,'432_excavacion');

// ---------------------------------------------------------------- (4) dilemas cívicos
// [id, quién, aspecto, lugares, situación, [[opción, fama, cualidades {k:n}, monedas, respuesta, consecuencia a los días]], fuente]
const DLM={atenas:[
 ['deposito','Un joven del Bósforo',{chiton:'#7a8aa8',hair:'#2a1a10'},['agora'],
  'Un joven extranjero, hijo de un hombre de confianza del rey del Bósforo, dice que el banquero le niega un depósito de dinero. «Tú estabas en la mesa cuando lo dejé. ¿Lo dirías ante el tribunal?»',
  [['Declarar como testigo',1,{lo:1,eu:1},0,'Le das tu nombre. «Gracias. Sin testigos, la palabra de un extranjero vale poco aquí».','El juicio del depósito sigue adelante; el joven ha encargado el discurso a Isócrates.'],
   ['No meterte: el banquero es poderoso',-1,{},0,'Se queda callado y se va. El banquero te saluda muy amable.','Te enteras de que el joven no encuentra testigos. Algunos en el ágora te miran raro.']],
  'Isócrates XVII (Trapezítico), sobre el banquero Pasión, hacia el 393 a.C.'],
 ['olivo','Un campesino',{chiton:'#8a8a5a',hair:'#4a3a2a',beard:true},['areopago','pnyx'],
  'Junto a un campo ves a un hombre arrancando un tocón dentro de una valla. Los olivos sagrados de Atenea (moríai) no se pueden tocar: el Areópago castiga a quien los arranca.',
  [['Denunciarlo al Areópago',0,{kl:1},0,'Los inspectores del Areópago irán a mirar.','El Areópago resuelve: el tocón llevaba años muerto, antes de que él comprara el campo. Lisias le escribió la defensa: una denuncia sin preguntar puede arruinar a un inocente.'],
   ['Preguntarle primero',1,{so:1,eu:1},0,'«¿Ese? Lleva muerto desde antes de que yo comprara el campo; aún así no lo toco, por si acaso. Lo arranca el vecino, que quiere el terreno». Le aconsejas que pida testigos.','El campesino te manda un cesto de higos: gracias a tus testigos, nadie pudo acusarlo.'],
   ['Pasar de largo',0,{},0,'Sigues tu camino.',null]],
  'Lisias VII (Sobre el olivo sagrado); Aristóteles, Constitución de los atenienses 60.2'],
 ['bolsa','Nadie: una bolsa en el suelo',{chiton:'#b8a888',hair:'#6a5a4a'},['stoa','agora'],
  'En el suelo del ágora hay una bolsa de cuero con doce óbolos. No se ve a nadie buscándola.',
  [['Llevarla a los agoránomos',1,{eu:1},0,'Los inspectores del mercado la guardan y lo anuncian. Platón lo dice en sus Leyes: lo que no has dejado tú, no lo cojas.','Un viejo vendedor de higos recupera su bolsa: eran las ganancias de una semana. Te busca para darte las gracias.'],
   ['Quedártela',-2,{eu:-1},12,'Doce óbolos más. Pesan poco, pero pesan.','Oyes a un viejo vendedor de higos contar que ha perdido las ganancias de la semana.']],
  'Platón, Leyes XI 913-914'],
 ['trigo','Un vendedor de trigo',{chiton:'#a89a6a',hair:'#3a2a1a',beard:true},['stoa','agora'],
  '«Te ofrezco un trato: compra tú cincuenta cestas a tu nombre y otras cincuenta al mío, y te doy tres óbolos. La ley no deja a uno solo comprar más».',
  [['Rechazarlo y avisar a los guardianes del trigo',1,{lo:1,eu:1},0,'Los sitophýlakes toman nota de su nombre.','Hay juicio contra varios vendedores de trigo por acaparar. Lisias escribe la acusación.'],
   ['Aceptar',-2,{},3,'Tres óbolos fáciles…','El pan sube en el ágora. Dicen que algunos acaparan trigo para venderlo caro.']],
  'Lisias XXII (Contra los vendedores de trigo), hacia el 386 a.C.'],
 ['leucon','Un heraldo de la asamblea',{chiton:'#c8b8a8',hair:'#5a4a3a',beard:true},['pnyx'],
  'En la Pnyx se vota dar honores a Leucón, rey del Bósforo, que vende trigo a Atenas sin cobrarle la tasa de salida. Proponen hacerlo ciudadano honorario y librarlo de impuestos.',
  [['Votar a favor',1,{lo:1,kl:1},0,'Sale aprobado a mano alzada. Se grabará en tres estelas: en el Pireo, en el Bósforo y en el santuario del estrecho.','Llegan barcos de trigo del Bósforo con descuento: el pan baja un poco.'],
   ['Votar en contra',0,{lo:1},0,'Sale aprobado igual: la mayoría vota a favor.',null]],
  'Demóstenes XX (Contra Léptines) 29-40']],
 roma:[
 ['agua','Un vecino',{tunic:'#7a6a50',hair:'#3a2a20'},['ro_subura','ro_acueducto'],
  'Tu vecino ha pinchado la tubería del acueducto para tener agua en casa sin pagar la concesión. «Todos lo hacen. ¿Vas a decir algo?»',
  [['Avisar al curator aquarum',0,{eu:1,kl:1},0,'Los aquarii, los operarios del agua, irán a revisar la tubería.','Le ponen una multa; la fuente del barrio vuelve a tener presión.'],
   ['Hablar con él y convencerlo',1,{lo:1,eu:1},0,'Le explicas que la fuente del barrio pierde agua por eso. A regañadientes, pide la concesión legal.','El vecino tiene su concesión, con su nombre grabado en la tubería de plomo.'],
   ['Callarte',-1,{},0,'Él sonríe.','La fuente del barrio apenas tiene agua por la tarde.']],
  'Frontino, Sobre los acueductos II 75-76 y 94-115'],
 ['bolsa','Nadie: una bolsa en el suelo',{tunic:'#a89a80',hair:'#5a4a3a'},['ro_basilica_julia','ro_rostra'],
  'Bajo un banco de la basílica hay una bolsa con doce sestercios.',
  [['Entregarla al pretor y anunciarlo',1,{eu:1},0,'Queda anunciada en una tablilla. Coger lo ajeno para quedárselo es hurto, aunque se encuentre.','Un liberto panadero recupera su bolsa: era para pagar el alquiler.'],
   ['Quedártela',-2,{eu:-1},12,'Doce sestercios.','Un liberto panadero busca por todo el Foro el dinero del alquiler.']],
  'Digesto XLVII 2.43'],
 ['tesera','Un ciudadano',{tunic:'#c8b8a0',hair:'#6a5a4a'},['ro_paz','ro_circo'],
  '«Tengo derecho al trigo gratis cada mes: mira mi tésera. Te la vendo; con ella recogerás el trigo en mi lugar».',
  [['No comprarla',1,{eu:1},0,'«Pues otro la comprará». Se va.','Las téseras del trigo se venden y se heredan: Roma reparte grano gratis a unos 200.000 ciudadanos.'],
   ['Comprarla',-1,{},-4,'Cuatro sestercios por un mes de trigo gratis.','Recoges tu trigo en el pórtico de Minucio. Nadie pregunta.']],
  'Digesto XXXI 87; Persio V 73-74; Augusto, Res Gestae 15'],
 ['usura','Un liberto',{tunic:'#8a7a5a',hair:'#3a2a20'},['ro_basilica_emilia','ro_subura'],
  '«Necesito cien sestercios para abrir mi tienda. ¿Me los prestas? Te los devuelvo con intereses».',
  [['Prestarle al 1 % al mes',1,{eu:1,kl:1},-10,'El máximo legal es el uno por ciento al mes, la centésima. Le das diez sestercios de adelanto.','La tienda ya está abierta; te devuelve los diez sestercios y uno más.'],
   ['Prestarle al 4 % al mes',-2,{},-10,'Acepta: no tiene otra. Cobrar más de la centésima es usura.','Su tienda no da para tanto interés. Lo ves pidiendo prestado a otro para pagarte.'],
   ['No prestarle',0,{},0,'Lo entiende.',null]],
  'Cicerón, Cartas a Ático V 21.13; Digesto XXII 1'],
 ['salutatio','Tu amigo',{tunic:'#5a7a5a',hair:'#4a3a2a'},['ro_subura'],
  '«Mañana me mudo de ínsula. ¿Me ayudas temprano?» Pero tu patrono espera a sus clientes al amanecer, en la salutatio, y te daría la espórtula.',
  [['Ayudar a tu amigo',1,{eu:1},0,'Os pasáis la mañana subiendo cosas a un cuarto piso.','Tu patrono pregunta por ti. Tu amigo te invita a cenar en su casa nueva.'],
   ['Ir a la salutatio',0,{kl:1},2,'Esperas en el atrio con otros cincuenta clientes; cobras dos sestercios.','Tu amigo se mudó solo. Marcial se queja de lo mismo: el cliente no tiene tiempo para nada.']],
  'Marcial III 36 y X 70; Juvenal I 95-126']]};
function dlmList(){return DLM[qjRO()?'roma':'atenas'];}
function dlmZ(){return qjz('dlm',{done:{},rep:0,fu:[]});}
function dlmSetup(){for(const D of dlmList())qjPerson(qjAt(D[3],-10,-10),D[2],'qj:dlm:'+D[0],D[1],'tiene un asunto');}
QJ.h.dlm=function(id){const D=dlmList().find(d=>d[0]===id);if(!D)return;const z=dlmZ();
  if(z.done[id]!==undefined){const o=D[5][z.done[id]];qjSay('⚖',D[1],'un asunto','<p>Ya lo decidiste: <b>'+o[0]+'</b>.</p><p class="sub">'+D[6]+'</p>',[vmBye]);return;}
  qjSay('⚖',D[1],'un asunto','<p>'+D[4]+'</p>',D[5].map((o,i)=>[o[0],()=>dlmPick(D,i),'quiz']).concat([vmBye]));};
function dlmPick(D,i){const z=dlmZ(),o=D[5][i];if(o[3]<0&&(state.obols||0)<-o[3]){qjSay('⚖',D[1],'un asunto','<p>No te llega el dinero.</p>',[vmBye]);return;}
  z.done[D[0]]=i;z.rep+=o[1];qjPay(o[3]);try{for(const k in o[2])qAdd(k,o[2][k]);}catch(e){}if(o[5])z.fu.push({d:qjDay()+2,t:o[5],id:D[0]});save();
  qjSay('⚖',D[1],'un asunto','<p>'+o[4]+'</p><p class="sub">Fuente: '+D[6]+'.</p><p class="sub">Tu fama en el barrio: '+dlmRep()+'.</p>',[vmBye]);}
function dlmRep(){const r=dlmZ().rep;return r>=3?'muy buena':r>=1?'buena':r<=-3?'mala':r<0?'algo dudosa':'normal';}
slowTick(()=>{if(!QJ.ready||!state)return;const z=dlmZ(),d=qjDay();const due=z.fu.filter(f=>f.d<=d);if(!due.length)return;z.fu=z.fu.filter(f=>f.d>d);save();
  for(const f of due)try{toast('<span class="label">Lo que pasó después</span><br>'+f.t);}catch(e){}},5000,'432_dilemas');
// los vecinos (431) notan tu fama
{const f=QJ.h.vch;QJ.h.vch=function(id){f(id);try{const r=dlmZ().rep,b=$('dBody');if(!b||Math.abs(r)<2)return;const p=document.createElement('p');p.className='sub';
  p.textContent=r>0?'«Dicen en el barrio que eres de fiar».':'«Oye, se cuentan cosas de ti… Ten cuidado con lo que haces».';b.appendChild(p);}catch(e){}};}

// ---------------------------------------------------------------- (5) préstamo marítimo
// rutas: [id, nombre, mercancía, días, interés %, riesgo de perder el barco (0-1), explicación]
const PMT={atenas:{who:['Lampis','naúkleros (patrón de barco)',{chiton:'#6a7a8a',hair:'#3a2a1a',beard:true},['pireo','ceramico','agora']],unit:'óbolos',sums:[20,60],
  routes:[['ponto','Al Ponto Euxino y vuelta','trigo del Bósforo',4,22.5,0.12,'La ruta del trigo de Atenas. Contrato de Demóstenes XXXV: 22,5 % por el viaje de ida y vuelta.'],
   ['ponto_tarde','Al Ponto, volviendo después de Arturo','trigo del Bósforo',5,30,0.25,'Si el barco sale del Ponto tras la salida de Arturo (mediados de septiembre), el mar es peor y el interés sube al 30 %, como en el mismo contrato.'],
   ['egipto','A Náucratis, en Egipto','trigo y papiro',4,25,0.15,'Náucratis, la ciudad de los comerciantes griegos en el delta del Nilo.']]},
 roma:{who:['Gayo Sulpicio Fausto','negotiator del Emporio',{tunic:'#6a7a8a',hair:'#4a3a2a'},['ro_emporio','ro_portuno']],unit:'sestercios',sums:[30,90],
  routes:[['alejandria','A Alejandría y vuelta','trigo de Egipto',4,24,0.12,'La gran ruta del trigo de Roma: los barcos de Alejandría llegan a Puteoli y a Ostia.'],
   ['gades','A Gades','garo y salazones',3,20,0.10,'Gades y la costa de la Bética: salazones y garo; Plinio alaba sobre todo el de caballa de Cartagena (Historia natural XXXI 94).'],
   ['invierno','A Cartago en invierno','aceite y trigo de África',3,36,0.3,'Navegar con el mar cerrado (de noviembre a marzo) era muy arriesgado: pocos se atrevían.']]}};
function pmtD(){return PMT[qjRO()?'roma':'atenas'];}
function pmtZ(){return qjz('pmt',{loans:[],won:0,lost:0});}
function pmtSetup(){const W=pmtD().who;qjPerson(qjAt(W[3],6,10),W[2],'qj:pmt:m',W[0],W[1]);}
QJ.h.pmt=function(){const D=pmtD(),z=pmtZ(),ro=qjRO(),open=z.loans.filter(l=>!l.end);
  const st=open.length?'<p class="sub">En el mar: '+open.map(l=>{const r=D.routes.find(x=>x[0]===l.r);return l.s+' '+D.unit+' en el viaje '+(r?r[1].toLowerCase():'')+' (vuelve hacia el día '+l.back+')';}).join('; ')+'.</p>':'';
  qjSay('⚓',D.who[0],D.who[1],'<p>«'+(ro?'Busco socios para un viaje. Si me prestas, te devuelvo con intereses al volver… si vuelvo. Si el barco se hunde, no te debo nada: así es el faenus nauticum.':'Necesito dinero para cargar. Te lo devuelvo con intereses cuando vuelva el barco; si se hunde, no te debo nada. Es la ley del préstamo marítimo.')+'»</p>'+st+
    '<p class="sub">Préstamos cobrados: '+z.won+' · perdidos en el mar: '+z.lost+'.</p>',[['Prestar para un viaje',pmtRoutes,'quiz'],['¿Por qué es tan alto el interés?',()=>qjSay('⚓',D.who[0],D.who[1],ro?'<p>«Porque el riesgo es tuyo: si el barco se pierde, pierdes lo prestado. Por eso el faenus nauticum puede pasar de la centésima, el 12 % al año que es el máximo para los demás préstamos».</p><p class="sub">Digesto XXII 2; Plutarco, Catón el Viejo 21.6.</p>':'<p>«Porque el riesgo es del que presta. Se firma un contrato (syngraphé) ante testigos y se deja en casa de un banquero. Dice el barco, la carga, la ruta y el interés; y que la carga responde del préstamo».</p><p class="sub">Demóstenes XXXV (Contra Lácrito) 10-13.</p>',[['Volver',QJ.h.pmt,'quiz'],vmBye]),'quiz'],vmBye]);};
function pmtRoutes(){const D=pmtD();qjSay('⚓',D.who[0],D.who[1],'<p>«¿Adónde quieres que vaya tu dinero?»</p>'+D.routes.map(r=>'<p><b>'+r[1]+'</b> · '+r[2]+' · '+r[4]+' % · unos '+r[3]+' días<br><span class="sub">'+r[6]+'</span></p>').join(''),
  D.routes.map(r=>[r[1],()=>pmtSum(r),'quiz']).concat([['Volver',QJ.h.pmt],vmBye]));}
function pmtSum(r){const D=pmtD();qjSay('⚓',D.who[0],D.who[1],'<p>«¿Cuánto?»</p><p class="sub">Tienes '+(state.obols||0)+' '+D.unit+'.</p>',D.sums.map(s=>[s+' '+D.unit+' (te devuelvo '+Math.round(s*(1+r[4]/100))+')',()=>pmtSign(r,s),'quiz']).concat([['Volver',pmtRoutes],vmBye]));}
function pmtSign(r,s){const D=pmtD(),z=pmtZ(),ro=qjRO();if((state.obols||0)<s){qjSay('⚓',D.who[0],D.who[1],'<p>No te llega.</p>',[['Volver',pmtRoutes],vmBye]);return;}
  qjPay(-s);const l={r:r[0],s,i:r[4],p:r[5],back:qjDay()+r[3]};z.loans.push(l);save();try{qAdd('lo',1);}catch(e){}
  qjSay('⚓',D.who[0],D.who[1],'<p style="font-style:italic;border:1px solid #6a4a30;padding:8px;border-radius:6px">'+(ro?'«'+D.who[0]+' declara haber recibido '+s+' sestercios en préstamo marítimo para el viaje '+r[1].toLowerCase()+' con '+r[2]+'. Los devolverá con el '+r[4]+' % cuando la nave vuelva a Ostia. Si la nave se pierde, no se deberá nada». Escrito en tablillas de cera y sellado por testigos.'
    :'«Prestó '+s+' óbolos a '+D.who[0]+' para el viaje '+r[1].toLowerCase()+'. Que se compre '+r[2]+' y que la carga responda del préstamo. Que devuelva con el '+r[4]+' %. Si el barco se pierde, el prestador no reclamará nada». Testigos: tres. Se deja en casa del banquero.')+'</p><p class="sub">El barco vuelve hacia el día '+l.back+' (hoy es el '+qjDay()+').</p>',[vmBye]);}
slowTick(()=>{if(!QJ.ready||!state)return;const z=pmtZ(),D=pmtD(),d=qjDay();let ch=false;
  for(const l of z.loans){if(l.end||l.back>d)continue;l.end=1;ch=true;const r=D.routes.find(x=>x[0]===l.r)||['','','',0,0,0];const h=((l.s*31+l.back*17+r[0].length*7)%100)/100;
    if(h<l.p){z.lost++;toast('<span class="label">Préstamo marítimo</span><br>Malas noticias: el barco del viaje '+(r[1]||'').toLowerCase()+' se ha perdido en una tormenta. La tripulación se salvó, pero la carga no. Pierdes '+l.s+' '+D.unit+': el riesgo era tuyo.');}
    else{const back=Math.round(l.s*(1+l.i/100));qjPay(back);z.won++;try{qAdd('kl',1);}catch(e){}toast('<span class="label">Préstamo marítimo</span><br>¡Ha vuelto el barco del viaje '+(r[1]||'').toLowerCase()+'! Cobras '+back+' '+D.unit+' ('+l.s+' + '+l.i+' %).');}}
  if(ch){z.loans=z.loans.filter(l=>!l.end||l.back>d-30);save();}},4000,'432_prestamo');
