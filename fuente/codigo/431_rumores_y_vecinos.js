// ============================================================ JUGABILIDAD Q (17/12), 1 y 2: RUMORES Y FUENTES · VECINOS CON HORARIO
// Piezas comunes de la tanda (431-434, prefijo qj): personas con E (egxObj, como 073/349), balizas propias (hmBeacon de 205, sin
// pisar la única de 323), pagos y partida en state.qj.
//  (1) RUMORES Y FUENTES. En el ágora o en el Foro corre un rumor. Se pregunta a dos testigos (el archivero, el del puerto, la
//      sacerdotisa…) y se lee la fuente antigua; después se decide: cierto, exagerado, dudoso o falso. Seis rumores por época, con la
//      cita que lo resuelve. Enseña a contrastar: quién lo cuenta, si lo vio, cuándo se escribió.
//  (2) VECINOS CON HORARIO. Cuatro vecinos con nombre (inventados, con oficios de la época) cambian de sitio según la hora (mañana,
//      mediodía, tarde; de noche, en casa). Recuerdan si les has ayudado, te saludan por tu nombre y te piden recados sencillos (ir a un
//      sitio y volver). El diario tiene su agenda: dónde está cada uno ahora.
const QJ={err:'',bc:{},h:{},ready:false};
function qjRO(){return MODE==='roma';}
function qjz(k,d){if(!state.qj||typeof state.qj!=='object')state.qj={};if(!state.qj[k]||typeof state.qj[k]!=='object')state.qj[k]=d||{};return state.qj[k];}
function qjAt(ids,dx,dz){for(const id of ids){let f=null;try{f=artAnchor(id,dx,dz);}catch(e){}if(f)return f;}
  try{if(!qjRO()&&typeof AG!=='undefined')return findFree(AG.x+(dx||0),AG.z+(dz||0),1);}catch(e){}return null;}
function qjPlace(id){return PLACES.find(p=>p.id===id)||null;}
function qjPerson(f,look,act,name,sub){if(!f)return null;const g=makePerson(look||{});g.position.set(f[0],floorAt(f[0],f[1]),f[1]);g.rotation.y=R()*TAU;scene.add(g);
  const o=egxObj(f[0],f[1],undefined,act,name,sub,3);return{g,o};}
function qjMove(P,f){if(!P||!f)return;const y=floorAt(f[0],f[1]);P.g.position.set(f[0],y,f[1]);P.o.x=f[0];P.o.z=f[1];P.o.y=y;if(P.o.lb)P.o.lb.position.set(f[0],y+2.8,f[1]);}
function qjCur(n){return n+(qjRO()?(n===1?' sestercio':' sestercios'):(n===1?' óbolo':' óbolos'));}
function qjPay(n){if(!n)return;state.obols=Math.max(0,(state.obols||0)+n);try{updateStats();}catch(e){}if(n>0)try{sfxCoin();}catch(e){}}
function qjBeacon(k,x,z,col){qjBeaconOff(k);try{QJ.bc[k]=hmBeacon(x,z,col);}catch(e){}}
function qjBeaconOff(k){const b=QJ.bc[k];if(!b)return;if(b.parent)b.parent.remove(b);try{const i=HM.ents.indexOf(b);if(i>=0)HM.ents.splice(i,1);}catch(e){}QJ.bc[k]=null;}
function qjNear(x,z,r){return Math.hypot(player.x-x,player.z-z)<r;}
function qjDay(){return state.day||1;}
function qjBand(){const h=clock.h;return h<6||h>=21?3:h<12?0:h<16?1:2;}   // 0 mañana · 1 mediodía · 2 tarde · 3 noche
const QJ_BAND=['por la mañana','a mediodía','por la tarde','de noche'];
function qjSay(gl,name,sub,html,btns){vmS(gl,name,sub,html,btns);}
{const f=egxAct0;egxAct0=function(o){const a=String(o.act||'');if(a.startsWith('qj:')){const k=a.slice(3).split(':')[0],h=QJ.h[k];if(h){try{return h(a.slice(4+k.length),o);}catch(e){QJ.err=String(e&&e.message||e).slice(0,140);console.warn('qj',e);}return;}}return f(o);};}
// las demás piezas de la tanda (432-434) se declaran más abajo en el mismo ámbito: al llamarse ya existen
const QJ_SETUP=[['rumores',()=>rmrSetup()],['vecinos',()=>vchSetup()],['excavacion',()=>excSetup()],['dilemas',()=>dlmSetup()],['prestamo',()=>pmtSetup()],['guia',()=>gviSetup()],['busquedas',()=>btxSetup()],['hilo',()=>hilSetup()]];
function qjSetup(){if(QJ.ready||!state)return;QJ.ready=true;for(const[k,f]of QJ_SETUP)try{f();}catch(e){QJ.err=k+': '+String(e&&e.message||e).slice(0,120);console.warn('qj '+k,e);}}
{const f=qcSetup;qcSetup=function(){const r=f.apply(this,arguments);try{qjSetup();}catch(e){console.warn('qj',e);}return r;};}

// ---------------------------------------------------------------- (1) rumores y fuentes
// [id, rumor, veredicto, explicación, fuente, [testigo, lo que dice], [testigo, lo que dice]] · testigos: a archivero, p puerto, s santuario
const RMR={atenas:[
 ['paz','«El rey de los persas ha dictado la paz: las ciudades griegas de Asia vuelven a ser suyas, y las demás quedan libres».','cierto',
  'Es la Paz del Rey (o de Antálcidas), de este mismo año. La leyeron en Sardes ante los embajadores de todas las ciudades.','Jenofonte, Helénicas V 1.30-31',
  ['a','«Tengo copia del texto que trajeron los embajadores: “El rey Artajerjes considera justo que las ciudades de Asia sean suyas…”. Lo he archivado yo mismo en el Metroon».'],
  ['p','«Los barcos de Jonia ya no traen mercancía con la protección de Atenas: allí mandan otra vez los sátrapas. Eso lo veo cada día en el muelle».']],
 ['muros','«Conón levantó otra vez los Muros Largos con oro del rey de Persia».','cierto',
  'En el 393 a.C. Conón volvió con la flota y con dinero de Farnabazo, y reconstruyó los muros del Pireo y los Muros Largos que Esparta había hecho derribar en el 404.','Jenofonte, Helénicas IV 8.9-10',
  ['a','«Están las cuentas de la obra: cuadrillas pagadas por tramos. Fue hace siete años; los nombres de los contratistas siguen en las estelas».'],
  ['p','«Yo vi descargar los sacos de dáricos en el Pireo. Mi padre trabajó en el muro, a jornal».']],
 ['trigo','«Los trigueros del Pireo venden el trigo del Ponto a mitad de precio este año».','falso',
  'Ocurre lo contrario: este año se juzga a los vendedores de trigo por comprar más de lo permitido y subir el precio. Lisias escribió la acusación.','Lisias XXII (Contra los vendedores de trigo)',
  ['p','«¿A mitad de precio? Ojalá. Cada vez que llega un rumor de naufragio, lo suben en un día. Los guardianes del trigo los vigilan».'],
  ['a','«Hay una ley: nadie puede comprar más de cincuenta cestas de golpe. Ahora mismo hay un juicio por eso. Lo dice el escrito del acusador».']],
 ['socrates','«Han visto a Sócrates discutiendo junto a la Stoa del Rey».','falso',
  'Sócrates murió hace trece años, en el 399 a.C., condenado por el tribunal. Platón cuenta su último día.','Platón, Fedón 117e-118a',
  ['s','«Quien lo diga habrá visto a uno de sus discípulos: Antístenes, o el joven Platón. Discuten igual que él, descalzos y preguntando».'],
  ['a','«La sentencia está en el archivo: el año del arconte Laques. Lo condenaron a beber la cicuta. No hay más que hablar».']],
 ['templo','«Anoche ardió el templo de Atenea en la Acrópolis».','exagerado',
  'Ardió el templo viejo de Atenea, hace veinte años (406 a.C.), no anoche; el Partenón y el Erecteion siguen en pie.','Jenofonte, Helénicas I 6.1',
  ['s','«Estoy en la Acrópolis desde el amanecer: ni humo ni ceniza. Lo que ardió fue el templo viejo, el año del arconte Calias».'],
  ['p','«Desde el puerto se ve la Acrópolis entera. Anoche solo se veían las lámparas de siempre».']],
 ['platon','«A Platón lo vendieron como esclavo al volver de Sicilia, y un amigo pagó su rescate».','dudoso',
  'Lo cuentan autores muy posteriores, como Diógenes Laercio, unos seis siglos después, y cada uno da un precio distinto. Puede ser verdad, pero no tenemos un testigo de la época.','Diógenes Laercio III 19-20 (siglo III d.C.)',
  ['p','«Un marinero de Egina juraba haberlo visto en el mercado de esclavos. Pero ese marinero jura muchas cosas».'],
  ['s','«Platón ha vuelto, eso es seguro: piensa comprar un terreno junto a la Academia. De lo demás, él no habla».']]],
 roma:[
 ['capitolio','«¡Arde el Capitolio, el templo de Júpiter!».','cierto',
  'Este año, el 80 d.C., un incendio de tres días quemó el templo de Júpiter Capitolino, el Panteón, el teatro de Pompeyo y muchos edificios del Campo de Marte.','Dion Casio LXVI 24',
  ['a','«Desde las ventanas del Tabularium vimos las llamas sobre el templo. Salvamos las tablas de bronce que pudimos».'],
  ['p','«Llegan barcos con madera y teja para la obra: dicen que el emperador lo reconstruirá todo».']],
 ['tito','«El emperador Tito pagará la reconstrucción con los adornos de sus propias villas».','cierto',
  'Tito dijo que la pérdida era solo suya, y destinó a los templos los ornamentos de sus casas de campo.','Suetonio, Tito 8.4',
  ['a','«Lo dijo en el edicto: “Todo el daño es mío”. Lo he copiado para el archivo».'],
  ['s','«Han traído estatuas y columnas de las villas imperiales. Nunca había visto tanto mármol junto».']],
 ['dios','«Vespasiano, antes de morir, bromeó: “¡Ay, creo que me estoy convirtiendo en dios!”».','cierto',
  'Lo cuenta Suetonio: aun enfermo, Vespasiano se burlaba de que a los emperadores muertos se les declarase dioses.','Suetonio, Vespasiano 23.4',
  ['s','«El Senado ya lo ha declarado divino: le hacen un templo. Él, que siempre se reía de eso…»'],
  ['a','«Los que estaban a su lado lo repiten igual, palabra por palabra. Suena a él».']],
 ['neron','«¡Nerón vive! Lo han visto en Asia con una lira, reuniendo gente».','falso',
  'Nerón murió en el 68. Por estos años apareció en Asia un impostor que se le parecía y cantaba con la lira; acabó huyendo a los partos.','Dion Casio LXVI 19.3',
  ['p','«Un griego del barco de Éfeso me lo contó: un tal Terencio Máximo, que se hace pasar por él. La gente quiere creerlo».'],
  ['a','«El funeral de Nerón está en las actas: hace doce años. Lo enterraron en el sepulcro de los Domicios».']],
 ['anfiteatro','«En el anfiteatro nuevo cabe toda Roma».','exagerado',
  'Caben unas cincuenta mil personas; Roma tiene cerca de un millón. Es enorme, pero no tanto.','Suetonio, Tito 7.3; cálculo de la cávea',
  ['s','«He contado las filas de la cávea: unos cincuenta mil, si se aprietan. Mucha gente se queda fuera».'],
  ['p','«Toda Roma, no: el día de la inauguración hubo tortas para entrar, y a muchos nos tocó oírlo desde la calle».']],
 ['plinio','«Plinio el Viejo murió por acercarse al Vesubio cuando entró en erupción».','cierto',
  'Era el almirante de la flota de Miseno. Fue con sus barcos a rescatar a la gente de la costa y murió en la playa de Estabias. Su sobrino lo cuenta en una carta a Tácito.','Plinio el Joven, Cartas VI 16',
  ['p','«Un remero de la flota de Miseno lo vio: el almirante quiso mirar de cerca y ayudar. Murió en la playa, al día siguiente».'],
  ['s','«Era un hombre que no perdía una hora: leía hasta en el baño. Escribió treinta y siete libros sobre la naturaleza».']]]};
const RMR_V={cierto:['Cierto','#9fd08a'],exagerado:['Exagerado','#e8c06a'],dudoso:['Dudoso (fuente tardía)','#c8b0e8'],falso:['Falso','#e88a6a']};
function rmrList(){return RMR[qjRO()?'roma':'atenas'];}
function rmrZ(){return qjz('rmr',{cur:null,clues:{},done:{},ok:0});}
function rmrWit(){return qjRO()?{a:['Septimio','archivero del Tabularium',{tunic:'#7a6a50',hair:'#6a6058'},['ro_tabularium','ro_saturno']],p:['Lucio el barquero','barquero del Emporio',{tunic:'#5a6a7a',hair:'#3a2a20'},['ro_emporio','ro_portuno']],s:['Junia','sacerdotisa de Vesta, ya retirada',{female:true,chiton:'#efe8dc',himation:'#e8e0d0'},['ro_vesta','ro_castor']]}
  :{a:['Hierocles','escriba del archivo del Metroon',{chiton:'#c8b898',hair:'#7a6a5a',beard:true},['stoa','agora']],p:['Dorión','barquero del Pireo, de paso',{chiton:'#8a7a60',hair:'#3a2a1a',beard:true},['ceramico','dipilon']],s:['Lisímaca','servidora del templo de Atenea Políade',{female:true,chiton:'#efe6d6',himation:'#d8c8a8'},['erecteion','propileos','partenon']]};}
const RMR_P={};
function rmrSetup(){const ro=qjRO();const W=rmrWit();
  RMR_P.v=qjPerson(qjAt(ro?['ro_rostra','ro_curia']:['agora','stoa'],8,-6),ro?{tunic:'#8a3a2a',hair:'#4a3a2a'}:{chiton:'#a85a3a',hair:'#4a3a2a',beard:true},'qj:rmr:v',ro?'Aulo, el pregonero':'Estratón, el que trae las noticias',ro?'rumores del Foro':'rumores del ágora');
  for(const k in W){const w=W[k];RMR_P[k]=qjPerson(qjAt(w[3],-6,6),w[2],'qj:rmr:'+k,w[0],w[1]);}}
QJ.h.rmr=function(a){const z=rmrZ(),L=rmrList(),ro=qjRO();const W=rmrWit();
  if(a==='v'){const cur=z.cur&&L.find(r=>r[0]===z.cur);
    if(!cur){const next=L.find(r=>!z.done[r[0]]);
      if(!next){qjSay('📣',ro?'Aulo, el pregonero':'Estratón',ro?'rumores del Foro':'rumores del ágora','<p>«Ya no corre nada que no hayas comprobado tú. Aciertos: <b>'+z.ok+' de '+L.length+'</b>».</p><p class="sub">Contrastar es preguntarse: ¿quién lo cuenta?, ¿lo vio o lo oyó?, ¿cuándo se escribió?</p>',[vmBye]);return;}
      qjSay('📣',ro?'Aulo, el pregonero':'Estratón',ro?'rumores del Foro':'rumores del ágora','<p>«¿Has oído lo último?» Baja la voz:</p><p><b>'+next[1]+'</b></p><p class="sub">Pregunta a dos testigos y lee la fuente antes de decidir. Los testigos: '+Object.values(W).map(w=>w[0]+' ('+w[1]+')').join(', ')+'.</p>',
        [['Voy a comprobarlo',()=>{z.cur=next[0];z.clues[next[0]]=[];save();rmrBeacons();closeDialog();toast('<span class="label">Rumor</span><br>Busca a los testigos: los señala una luz.');},'quiz'],vmBye]);return;}
    const cl=z.clues[cur[0]]||[];const can=cl.length>=2;
    qjSay('📣',ro?'Aulo, el pregonero':'Estratón',ro?'rumores del Foro':'rumores del ágora','<p>El rumor: <b>'+cur[1]+'</b></p><p>Lo que sabes: '+(cl.length?cl.map(k=>'<br>· '+W[k][0]+': '+cur.slice(5).find(x=>x[0]===k)[1]).join(''):'nada todavía.')+'</p>'+(can?'<p class="sub">Fuente: <i>'+cur[4]+'</i>. ¿Qué dices?</p>':'<p class="sub">Te falta escuchar a '+(2-cl.length)+' testigo'+(2-cl.length>1?'s':'')+'.</p>'),
      can?Object.keys(RMR_V).map(v=>[RMR_V[v][0],()=>rmrJudge(cur,v),'quiz']).concat([vmBye]):[vmBye]);return;}
  const w=W[a];if(!w)return;const cur=z.cur&&L.find(r=>r[0]===z.cur),c=cur&&cur.slice(5).find(x=>x[0]===a);
  if(!c){qjSay('🗣',w[0],w[1],'<p>«'+(cur?'De eso no sé nada; pregunta a otro.':'¿Rumores? Aquí se oyen muchos. Si te cuentan alguno, ven y te digo lo que sé.')+'»</p>',[vmBye]);return;}
  const cl=z.clues[cur[0]]=z.clues[cur[0]]||[];if(!cl.includes(a)){cl.push(a);save();try{qAdd('so',1);}catch(e){}}
  qjSay('🗣',w[0],w[1],'<p>'+c[1]+'</p><p class="sub">Testigos escuchados: '+cl.length+' de 2.'+(cl.length>=2?' Ya puedes volver con el rumor y decidir.':'')+'</p>',[vmBye]);rmrBeacons();};
function rmrBeacons(){const z=rmrZ(),L=rmrList(),cur=z.cur&&L.find(r=>r[0]===z.cur);qjBeaconOff('rmrA');qjBeaconOff('rmrB');qjBeaconOff('rmrV');if(!cur)return;
  const cl=z.clues[cur[0]]||[],need=cur.slice(5).map(x=>x[0]).filter(k=>!cl.includes(k));
  need.forEach((k,i)=>{const P=RMR_P[k];if(P)qjBeacon(i?'rmrB':'rmrA',P.o.x,P.o.z,'#e8d0a0');});if(!need.length&&RMR_P.v)qjBeacon('rmrV',RMR_P.v.o.x,RMR_P.v.o.z,'#ffd070');}
function rmrJudge(r,v){const z=rmrZ(),ok=v===r[2];z.done[r[0]]=v;z.cur=null;if(ok){z.ok++;qjPay(qjRO()?3:2);try{qAdd('lo',1);qAdd('so',1);}catch(e){}}save();rmrBeacons();
  qjSay('📣',qjRO()?'Aulo, el pregonero':'Estratón','veredicto','<p>'+(ok?'<b style="color:#9fd08a">Bien visto.</b>':'<b style="color:#e8a06a">No exactamente.</b>')+' Es <b style="color:'+RMR_V[r[2]][1]+'">'+RMR_V[r[2]][0].toLowerCase()+'</b>.</p><p>'+r[3]+'</p><p class="sub">Fuente: '+r[4]+'.'+(ok?' Ganas '+qjCur(qjRO()?3:2)+'.':'')+'</p>',[['Otro rumor',()=>QJ.h.rmr('v'),'quiz'],vmBye]);}

// ---------------------------------------------------------------- (2) vecinos con horario
// [id, nombre, oficio, aspecto, [lugares mañana], [mediodía], [tarde], [casa], recados: [[lugar, qué, explicación]]]
const VCH={atenas:[
 ['nicarete','Nicarete','vende cintas y coronas',{female:true,chiton:'#c8a0a0',himation:'#8a5a5a'},['agora'],['stoa','agora'],['teatro','erecteion'],['ceramico'],
  [['erecteion','llevar una corona de olivo a la servidora del templo','Las coronas de olivo se ofrecían en los altares; el olivo de Atenea crecía junto al Erecteion.'],['ceramico','pedir hilo de lana teñida al tintorero','Las cintas se teñían con rubia, una raíz que da rojo, o con azafrán; la púrpura de múrice era demasiado cara.']]],
 ['filino','Filino','alfarero',{chiton:'#9a7a5a',hair:'#3a2a1a',beard:true},['ceramico'],['ceramico','dipilon'],['agora'],['ceramico'],
  [['agora','llevar una lécito de muestra a un comprador del ágora','Las lécitos, frascos de aceite perfumado, se dejaban en las tumbas; las de fondo blanco casi ya no se hacen.'],['dipilon','recoger arcilla del Erídano','El Cerámico, el barrio de los alfareros, está junto al arroyo Erídano: de ahí salía la arcilla.']]],
 ['mnesiloco','Mnesíloco','anciano, antiguo remero',{chiton:'#b8b0a0',hair:'#d0c8c0',beard:true},['pnyx','agora'],['stoa'],['areopago','agora'],['agora'],
  [['pnyx','guardarle sitio en la asamblea','La asamblea se reunía unas cuarenta veces al año en la Pnyx. Desde hace unos años se paga por asistir: primero un óbolo, ahora tres (Aristóteles, Constitución de los atenienses 41.3).'],['stoa','preguntar en la stoa si hay juicio mañana','Los juicios se anunciaban con tablillas; los jurados se sorteaban cada mañana.']]],
 ['timarete','Timarete','tejedora, viuda',{female:true,chiton:'#d8c8b0',himation:'#7a6a8a'},['ceramico'],['agora'],['propileos','partenon'],['ceramico'],
  [['agora','vender dos mantos en el ágora','Una viuda podía vivir de su telar. Los mantos (himátia) se vendían en el ágora, en la zona de la ropa.'],['partenon','mirar el peplo de la diosa para copiar el dibujo','Cada cuatro años, en las Grandes Panateneas, las tejedoras ofrecían a Atenea un peplo nuevo bordado.']]]],
 roma:[
 ['felix','Gayo Julio Félix','panadero, liberto',{tunic:'#c8b898',hair:'#3a2a20'},['ro_subura'],['ro_basilica_julia','ro_rostra'],['ro_termas'],['ro_subura'],
  [['ro_emporio','encargar trigo de Egipto en el Emporio','El trigo de Roma llegaba de Egipto y de África; se descargaba en Puteoli y Ostia y subía por el Tíber.'],['ro_vesta','llevar mola salsa a las vestales','Las vestales preparaban la mola salsa, harina con sal, para los sacrificios.']]],
 ['primigenia','Primigenia','vende flores en el Foro',{female:true,chiton:'#c8a8b8',himation:'#7a5a6a'},['ro_castor','ro_rostra'],['ro_julio'],['ro_circo'],['ro_subura'],
  [['ro_julio','dejar flores en el templo del Divino Julio','Ante su templo ardió en el 44 a.C. la pira de César; la gente siguió dejando flores.'],['ro_circo','vender coronas de rosas en el Circo','Las coronas de rosas, a veces de Paestum, se llevaban en banquetes y fiestas.']]],
 ['vetio','Lucio Vetio','barquero del Tíber',{tunic:'#5a6a7a',hair:'#4a3a2a'},['ro_emporio'],['ro_portuno','ro_isla'],['ro_hercules'],['ro_emporio'],
  [['ro_isla','llevar a un enfermo al templo de Esculapio','En la Isla Tiberina estaba el santuario del dios médico, traído de Epidauro en el 291 a.C.'],['ro_portuno','ofrecer a Portuno','Portuno era el dios de los puertos; su templo está junto al muelle viejo.']]],
 ['sabina','Sabina','tejedora',{female:true,chiton:'#d8c8b0',himation:'#6a7a5a'},['ro_subura'],['ro_paz'],['ro_termas'],['ro_subura'],
  [['ro_paz','ver los tapices del templo de la Paz','Vespasiano llenó su templo de la Paz de obras de arte, también el botín de Jerusalén.'],['ro_termas','llevar toallas a las termas de Tito','Las termas de Tito se inauguraron este año, junto al anfiteatro.']]]]};
function vchList(){return VCH[qjRO()?'roma':'atenas'];}
function vchZ(){return qjz('vch',{f:{},met:{},q:{}});}
const VCHP={};
function vchSpot(N,b){const L=b===3?N[7]:N[4+b];const id=L[(qjDay()+N[0].length)%L.length];const k=N[0].length%4;return qjAt([id].concat(L),[-7,7,9,-9][k],[7,-7,4,-4][k]);}
function vchSetup(){for(const N of vchList()){const b=qjBand();VCHP[N[0]]=Object.assign(qjPerson(vchSpot(N,b),N[3],'qj:vch:'+N[0],N[1],N[2])||{},{b});}}
function vchTick(){if(!QJ.ready||!state||ui!=='play')return;const b=qjBand();
  for(const N of vchList()){const P=VCHP[N[0]];if(!P||!P.g||P.b===b)continue;if(qjNear(P.o.x,P.o.z,70))continue;P.b=b;qjMove(P,vchSpot(N,b));}
  const z=vchZ();for(const id in z.q){const q=z.q[id];if(q&&q.st===1&&q.to){const p=qjPlace(q.to);if(p&&qjNear(p.x,p.z,22)){q.st=2;save();qjBeaconOff('vch');const N=vchList().find(n=>n[0]===id);
    toast('<span class="label">Recado de '+(N?N[1]:'')+'</span><br>Hecho. Vuelve a contárselo.');try{sfxChime();}catch(e){}const P=VCHP[id];if(P)qjBeacon('vch',P.o.x,P.o.z,'#9fe0ff');}}}}
slowTick(vchTick,1500,'431_vecinos');
function vchName(){try{return (state.name||state.pjName||(state.pj&&state.pj.name)||'').trim();}catch(e){return '';}}
QJ.h.vch=function(id){const N=vchList().find(n=>n[0]===id);if(!N)return;const z=vchZ(),f=z.f[id]||0,d=qjDay(),nm=vchName(),q=z.q[id];
  const first=!z.met[id];z.met[id]=d;save();
  const greet=first?'«Hola. Soy '+N[1]+', '+N[2]+'. ¿Tú eres nuevo por aquí?»':f>=3?'«¡'+(nm||'Amigo')+'! Siempre me alegra verte».':f>=1?'«Ah, '+(nm||'tú')+'. Gracias otra vez por lo del otro día».':'«Buenos días otra vez».';
  const agenda='<p class="sub">'+N[1]+' suele estar '+[0,1,2].map(b=>QJ_BAND[b]+' en '+vchWhere(N,b)).join('; ')+'; de noche, en casa.</p>';
  const btn=[];
  if(q&&q.st===2)btn.push(['Ya está hecho: '+q.what,()=>{z.f[id]=f+1;delete z.q[id];save();qjPay(qjRO()?2:1);try{qAdd('eu',1);qAdd('kl',1);}catch(e){}
    qjSay('🏠',N[1],N[2],'<p>«¡Gracias! Te debo una».</p><p class="sub">'+q.why+'</p><p class="sub">'+N[1]+' te recordará. Ganas '+qjCur(qjRO()?2:1)+'.</p>',[vmBye]);},'quiz']);
  else if(q&&q.st===1)btn.push(['Sobre el recado ('+q.what+')',()=>qjSay('🏠',N[1],N[2],'<p>«Sigue en pie. Te lo agradeceré».</p>',[vmBye]),'quiz']);
  else if(!q&&(z.last||{})[id]!==d){const R=N[8][(f+d)%N[8].length];btn.push(['¿Necesitas algo?',()=>{z.q[id]={st:1,to:R[0],what:R[1],why:R[2],d};z.last=z.last||{};z.last[id]=d;save();const p=qjPlace(R[0]);if(p)qjBeacon('vch',p.x,p.z,'#9fe0ff');
    qjSay('🏠',N[1],N[2],'<p>«Pues sí: ¿podrías '+R[1]+'? Está '+(p?'en '+p.name:'cerca')+'».</p><p class="sub">Una luz azul te lo señala.</p>',[vmBye]);},'quiz']);}
  btn.push(['¿Dónde te encuentro otros días?',()=>qjSay('🏠',N[1],N[2],'<p>«Ya me conoces: no me muevo mucho».</p>'+agenda,[vmBye]),'quiz']);btn.push(vmBye);
  qjSay('🏠',N[1],N[2],'<p>'+greet+'</p>'+(f?'<p class="sub">Recados hechos: '+f+'.</p>':''),btn);};
function vchWhere(N,b){const L=b===3?N[7]:N[4+b];return L.map(id=>{const p=qjPlace(id);return p?p.name:id;}).join(' o ');}
function vchAgendaHTML(){const z=vchZ(),b=qjBand();return '<div class="entries">'+vchList().map(N=>{const met=z.met[N[0]],P=VCHP[N[0]];
  return '<div class="entry"><span class="label">'+N[2]+'</span><h3>'+N[1]+'</h3><p>'+(met?'Ahora ('+QJ_BAND[b]+'): '+(b===3?'en casa, por '+vchWhere(N,3):vchWhere(N,b)):'Aún no os conocéis. Suele estar '+QJ_BAND[0]+' en '+vchWhere(N,0)+'.')+'</p>'+(met?'<p class="sub">Recados hechos: '+(z.f[N[0]]||0)+(z.q[N[0]]?' · pendiente: '+z.q[N[0]].what:'')+'</p>':'')+'</div>';}).join('')+'</div>';}
