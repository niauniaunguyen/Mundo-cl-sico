// ============================================================ INFORME «DE BIEN A EXCELENTE»: EL PILOTO DEL NORTE DE ITALIA (22/12)  ·  ?pil=0 lo apaga
// Medidas 2, 3, 4 y 10 del informe, probadas en una sola región antes de llevarlas a todas:
//  (2) UN GESTO PROPIO POR CIUDAD: cinco actividades cortas que enseñan la idea clave de la ciudad haciéndola (motor de misiones, 303):
//      Genua: seguir los mojones del Polcevera · Aquilea: reconocer el ámbar · Comum: observar la fuente que crece y baja ·
//      Verona (Sirmio): ordenar los versos de Catulo, un poema de vuelta a casa · Augusta Pretoria: lavar oro como los salasos.
//  (3) PENSAR COMO HISTORIADOR: «El pleito del Polcevera»: tres testimonios (dos interesados y el bronce de la sentencia), y decidir
//      qué se puede saber y qué no.
//  (4) CONVERSACIONES CON DECISIONES (motor DEC): opciones que solo aparecen si el jugador ha leído la estela que hace falta (📜),
//      consecuencias, y personajes que recuerdan lo que les dijiste: Plauco (Genua), el mercader de ámbar (Aquilea), el reparto del
//      agua entre buscadores de oro y labradores (Augusta Pretoria).
//  (10) REGISTRO PARA EL DOCENTE: lo que pasa en la partida (estelas, «leer más», misiones, fallos en las preguntas, decisiones),
//      anónimo y solo en este navegador; se descarga desde Esc → Partida.
// Fuentes: CIL I² 584 (sentencia de los Minucios); Plinio, Historia natural II 232, XXXIII 74-77, XXXVII 30-51; Catulo 31; Estrabón IV 6, 2 y 6, 7.
const PIL={on:!/[?&]pil=0/.test(location.search),npc:0,err:null};
const PIL_I=id=>{try{return ISLANDS.find(i=>i.id===id)||null;}catch(e){return null;}};
const PIL_W=(id,lx,lz)=>()=>{const I=PIL_I(id);return I?{x:I.x+lx,z:I.z+lz}:null;};

// ---------------------------------------------------------------- (10) el registro
function nlog(k,d){try{if(!state)return;if(!Array.isArray(state.nlog))state.nlog=[];const L=state.nlog;const t=Math.round((performance.now()-(NLOG.t0||0))/600)/100;
  L.push([new Date().toISOString().slice(0,16),k,String(d||'').slice(0,120)]);if(L.length>600)L.splice(0,L.length-600);}catch(e){}}
const NLOG={t0:performance.now()};
function nlogCSV(){const L=(state&&state.nlog)||[];const q=s=>'"'+String(s).replace(/"/g,'""')+'"';
  return 'fecha,tipo,detalle\n'+L.map(r=>r.map(q).join(',')).join('\n');}
function nlogSummary(){const L=(state&&state.nlog)||[],c={};for(const r of L)c[r[1]]=(c[r[1]]||0)+1;return c;}
async function nlogDownload(){const fn='registro_nostos_'+MODE+'.csv',data=nlogCSV();
  try{const dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null;if(dl){await dl.save({filename:fn,data});return;}}catch(e){}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/csv'}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);}catch(e){toast('No se pudo descargar el registro.');}}
if(PIL.on){
  {const f=readSign;readSign=function(s){const r=f.apply(this,arguments);try{nlog('estela',s&&s.data&&s.data.id);}catch(e){}return r;};}
  {const f=miStart;miStart=function(id){nlog('mision_empieza',id);return f.apply(this,arguments);};}
  {const f=miFinish;miFinish=function(m){nlog('mision_termina',m&&m.id);return f.apply(this,arguments);};}
  {const f=miBad;miBad=function(o,h){try{const a=miAct();nlog('fallo',(a?a.id+' · ':'')+String(h||'').replace(/<[^>]+>/g,'').slice(0,80));}catch(e){}return f.apply(this,arguments);};}
  document.addEventListener('click',e=>{try{const b=e.target&&e.target.closest&&e.target.closest('.tcBtn');if(b&&/menos/.test(b.textContent))nlog('leer_mas',(document.getElementById('dName')||{}).textContent||'');}catch(x){}},true);
  {const f=gmDo;gmDo=function(k){if(k==='nlog'){nlogDownload();return;}return f.apply(this,arguments);};}}

// ---------------------------------------------------------------- (2) los gestos y (3) la misión de historiador, como misiones
const PIL_MIS=[
{id:'pil_mojones',mode:'roma',cat:'Norte de Italia: gestos',t:'Los mojones del Polcevera',sub:'Sigue el límite que fijó la sentencia del 117 a.C., de mojón en mojón.',glyph:'⊥',who:'Veturia, del valle',
 intro:'En el valle del Polcevera todo el mundo sabe dónde acaba su campo, pero ¿lo sabrías tú? La sentencia de bronce describe el límite paso a paso. Recórrelo.',
 steps:[{k:'go',at:PIL_W('liguria',-285,-120),r:10,txt:'Ve al primer mojón, junto al río, al oeste del puerto.',say:'Una piedra clavada, con una marca. La sentencia empieza el límite donde se juntan dos ríos, el Edo y el Porcobera (nuestro Polcevera).'},
  {k:'go',at:PIL_W('liguria',-270,-200),r:10,txt:'Sube por el valle hasta el segundo mojón.',say:'Otro mojón, más arriba. El texto dice que el límite sube por el arroyo hasta el monte. Moverlo sería un sacrilegio: los mojones están consagrados a Término.'},
  {k:'go',at:PIL_W('liguria',-262,-300),r:10,txt:'Sigue hasta el tercero, ya en la cresta.',say:'Desde aquí se ve todo el valle. El límite sigue por la cresta y vuelve a bajar al río: así queda cerrado el campo.'},
  {k:'order',q:'Pon en orden el recorrido del límite, como lo escribieron los jueces:',items:['Desde donde se juntan el arroyo Edo y el Porcobera','Arriba por el arroyo Edo, hasta el monte','Por la cresta del monte, de mojón en mojón','Y bajando otra vez hasta el Porcobera'],
   why:'Así describían los romanos un límite: con ríos, montes y piedras que cualquiera podía ver. La sentencia sigue una veintena de puntos; aquí van resumidos.'}],
 end:'Has recorrido el límite como lo hacían los agrimensores. Con esta descripción, cualquiera podía comprobar sobre el terreno dónde acababa un campo, sin mapas.',src:'Sentencia de los Minucios, 117 a.C. (CIL I² 584 = V 7749); el recorrido está simplificado.',rew:{q:[['so',1],['lo',1]],c:6}},
{id:'pil_ambar',mode:'roma',cat:'Norte de Italia: gestos',t:'¿Ámbar o cristal?',sub:'Reconoce el ámbar verdadero en el taller de Aquilea.',glyph:'◍',who:'Un tallista de ámbar',
 intro:'Al taller llegan piezas en bruto desde el norte, y también imitaciones de cristal teñido. Ayuda al tallista a separarlas.',
 steps:[{k:'go',at:'ambar',r:14,txt:'Ve al taller de ámbar de Aquilea.',say:'Sobre la mesa hay piezas doradas, rojizas, algunas casi blancas. El tallista te da una lupa de cristal lleno de agua y una lámpara.'},
  {k:'pick',q:'Elige las tres pruebas que, según Plinio, sirven para reconocer el ámbar:',n:3,min:5,opts:[['Frotarla: atrae pajitas y hojas secas',2,'Frotado, el ámbar atrae la paja, como el imán atrae el hierro.'],['Mirarla a contraluz: a veces tiene insectos dentro',2,'Plinio cuenta que dentro se ven hormigas y mosquitos: prueba de que fue líquido, una resina.'],['Quemar un trocito: arde y huele a resina de pino',2,'Arde como una tea y huele a pino: es resina de árbol.'],['Morderla: si es dura, es buena',-1,'El cristal también es duro.'],['Sopesarla: el ámbar pesa mucho',-2,'Al revés: el ámbar es ligero; el cristal que lo imita pesa más.'],['Preguntar si viene del Po',-1,'Eso no prueba nada.']]},
  {k:'quiz',qs:[{q:'¿De dónde viene de verdad el ámbar?',opts:['De las lágrimas de las hermanas de Faetón, junto al Po','De las costas del mar del Norte, a través de los pueblos germanos y de Carnunto','De las minas de Sicilia'],ok:1,
   why:'Plinio se burla de los poetas griegos que lo creían lágrimas de las Helíades junto al Po: viene de las costas del norte de Germania, y llega a Aquilea por un camino que pasa por Carnunto.'}]}],
 end:'Aquilea es el gran mercado del ámbar en Italia: aquí se talla en anillos, amuletos y figuritas que luego se venden en todo el Imperio.',src:'Plinio, Historia natural XXXVII 30-51.',rew:{q:[['so',1],['lo',1]],c:6}},
{id:'pil_fuente',mode:'roma',cat:'Norte de Italia: gestos',t:'La fuente que crece y baja',sub:'Observa la fuente de Comum que describe Plinio.',glyph:'≈',who:'Una pastora de Comum',
 intro:'Junto al lago hay una fuente rara: el agua sube y baja sola. Plinio el Viejo, que es de aquí, la cita en su Historia natural. Ve a mirarla con calma.',
 steps:[{k:'go',at:'cmm_fuente',r:14,txt:'Ve a la fuente, en la orilla del lago.',say:'Te sientas a mirar. Al rato, el agua empieza a subir por la piedra, despacio; luego se queda quieta y vuelve a bajar.'},
  {k:'num',q:'Plinio dice que la fuente crece y vuelve a bajar cada hora. Si la observas desde la hora tercia hasta la hora sexta, ¿cuántas veces la verás crecer?',ok:3,tol:0,unit:'veces',hint:'Una vez por hora: cuenta de la tercia a la sexta.',
   why:'Tres: una por hora. Los romanos dividían el día, de sol a sol, en doce horas; por eso una hora es más larga en verano que en invierno.'},
  {k:'quiz',qs:[{q:'La has visto subir y bajar. Antes de explicarla, ¿qué haría un buen observador?',opts:['Decir que es una diosa que respira','Medir varias veces cuánto tarda, anotarlo y compararlo con lo que dicen otros','Creer lo primero que cuenten en la posada'],ok:1,
   why:'Primero observar y anotar; después, buscar la explicación. Plinio el Joven, el sobrino, escribirá años después una carta entera con varias hipótesis sobre esta fuente.'}]}],
 end:'Has hecho lo que hacían los naturalistas como Plinio: mirar, contar y anotar antes de explicar.',src:'Plinio el Viejo, Historia natural II 232; Plinio el Joven, Cartas IV 30 (posterior).',rew:{q:[['so',2]],c:5}},
{id:'pil_sirmio',mode:'roma',cat:'Norte de Italia: gestos',t:'Los versos de Sirmio',sub:'Ordena el poema de Catulo al volver a casa.',glyph:'♪',who:'Un esclavo de la villa',
 intro:'Catulo, el poeta de Verona, tenía casa en la península de Sirmio, en el lago Benaco. Al volver de un largo viaje a Bitinia escribió aquí un poema de vuelta a casa: un nóstos. Se han mezclado las tablillas.',
 steps:[{k:'go',at:'ven_sirmio',r:20,txt:'Ve a Sirmio, en la orilla del lago Benaco.',say:'Desde la punta de la península se ve el lago entero, brillante. En la villa guardan unas tablillas con versos copiados.'},
  {k:'order',q:'Pon en orden los versos (traducción libre):',items:['Sirmio, joya de todas las penínsulas y las islas de los lagos y del mar,','¡con qué gusto te veo! Apenas me creo haber dejado atrás Bitinia y verte a salvo.','¿Qué hay más dulce que, libres de preocupaciones y cansados del viaje, llegar a casa y descansar en la cama que tanto echábamos de menos?','Solo esto vale tantos trabajos.','Salve, hermosa Sirmio, alégrate con tu dueño; y vosotras, olas del lago, reíd.'],
   why:'Es el poema 31 de Catulo. Lo que siente es lo mismo que Odiseo al ver Ítaca: la alegría de volver a casa.'}],
 end:'Catulo murió joven, hacia el 54 a.C., pero sus versos se siguen leyendo en las escuelas. Este, sobre volver a casa, es de los más queridos.',src:'Catulo 31 (traducción libre).',rew:{q:[['so',1],['ar',1]],c:5}},
{id:'pil_oro',mode:'roma',cat:'Norte de Italia: gestos',t:'Lavar oro',sub:'Aprende cómo se saca el oro de la tierra con agua.',glyph:'✶',who:'Un buscador de oro',
 intro:'Los salasos sacaban oro de la tierra de estos valles, y por el agua de los ríos tuvieron muchas peleas con sus vecinos. Hoy las explotaciones son del Estado. Mira cómo se hace.',
 steps:[{k:'go',at:'apr_oro',r:14,txt:'Ve a los canales de lavado de oro, junto al torrente.',say:'Hombres con las piernas en el agua remueven tierra rojiza en un canal de madera. En el fondo hay ramas de aulaga.'},
  {k:'order',q:'Ordena cómo se saca el oro:',items:['Traer el agua del monte por canales largos','Echar la tierra con oro en la corriente','El agua se lleva la tierra; el oro, más pesado, se queda en las ramas de aulaga del fondo','Secar y quemar las ramas, y lavar la ceniza para recoger el oro'],
   why:'Plinio lo describe para las minas de Hispania, que se trabajaban igual. Hace falta tanta agua que los ríos se quedaban secos para los campos de abajo.'}],
 end:'Estrabón cuenta que, por desviar el agua para el oro, los salasos dejaban sin riego a los labradores de la llanura, y que eso causaba guerras. Pregunta por ahí: la pelea por el agua no ha terminado.',src:'Estrabón IV 6, 7; Plinio, Historia natural XXXIII 74-77.',rew:{q:[['so',1],['lo',1]],c:5}},
// (3) pensar como historiador
{id:'pil_pleito',mode:'roma',cat:'Pensar como historiador',t:'El pleito del Polcevera',sub:'Dos versiones de una disputa y un documento: ¿qué se puede saber de verdad?',glyph:'⚖',who:'Un escriba del foro de Genua',
 intro:'Hace casi doscientos años, los de Genua y los langenses del valle se pelearon por unas tierras y Roma mandó jueces. Hoy cada uno lo cuenta a su manera. Reúne los testimonios y decide qué es fiable.',
 steps:[{k:'visit',txt:'Escucha a un vecino del valle, a un genuate del puerto y lee el bronce del foro.',list:[
   {at:'ligures',r:18,who:'Un anciano langense',title:'Lo que cuentan en el valle',say:'«Mi abuelo decía que esas tierras siempre fueron nuestras, y que los de Genua nos las quitaron con engaños y metieron en la cárcel a los nuestros.»',note:'Valle: «las tierras eran nuestras; nos encarcelaron» (parte interesada, recuerdo de familia).'},
   {at:'genua',r:16,who:'Un genuate del puerto',title:'Lo que cuentan en el puerto',say:'«Los campos del valle son del pueblo de Genua. Los del monte los cultivaban sin pagar, y Roma nos dio la razón.»',note:'Puerto: «los campos son de Genua; Roma nos dio la razón» (parte interesada).'},
   {at:'tabla_polcevera',r:12,who:'La copia del bronce',title:'Lo que dice la sentencia',say:'Los jueces escribieron: el campo público es del pueblo de Genua, pero los langenses pueden poseerlo y cultivarlo pagando cada año 400 victoriatos a Genua; y los langenses condenados por los genuates por esta disputa deben ser puestos en libertad.',note:'Bronce: campo público de Genua, cultivado por los langenses pagando 400 victoriatos al año; los presos, libres (documento de la época).'}]},
  {k:'quiz',notes:true,qs:[
   {q:'¿Qué decidió de verdad la sentencia?',opts:['Que las tierras eran de los langenses','Un acuerdo: la tierra pública es de Genua, pero la cultivan los langenses pagando, y los presos quedan libres','Que todo era de Genua y los langenses debían irse'],ok:1,why:'Un acuerdo: ninguno de los dos testimonios de hoy lo cuenta entero. Cada parte recuerda la mitad que le conviene.'},
   {q:'¿Cuál de las tres fuentes es más fiable para saber qué se decidió?',opts:['El anciano del valle, porque es el más viejo','El genuate, porque Genua ganó','El bronce: lo escribieron los propios jueces en el momento, para que nadie lo cambiara'],ok:2,why:'El documento es de la época y lo hicieron los jueces. Los otros dos son interesados y repiten recuerdos de hace casi doscientos años.'},
   {q:'¿Qué NO nos dice el bronce?',opts:['Cuánto había que pagar','Si a los langenses les pareció justo y si pagaron de verdad','Quién era dueño de la tierra pública'],ok:1,why:'Una buena fuente también tiene límites: el bronce dice lo que se decidió, no lo que pasó después ni lo que sintió cada uno. Para eso harían falta otras fuentes.'}]}],
 end:'Has hecho el trabajo de un historiador: comparar testimonios, preguntar quién habla y por qué, y saber hasta dónde llega cada fuente.',src:'Sentencia de los Minucios, 117 a.C. (CIL I² 584 = V 7749). Los testimonios de hoy son inventados.',rew:{q:[['so',2],['lo',2]],c:12}}];

// ---------------------------------------------------------------- (4) el motor de conversaciones con decisiones
// D: {ic,name,sub,src, start, after(res)->texto, nodes:{id:{t, o:[{l, to|end, need:'idEstela', res, att}]}}}
function decZ(){if(!state.dec||typeof state.dec!=='object')state.dec={};return state.dec;}
function decKnows(id){try{return (state.places||[]).includes(id);}catch(e){return false;}}
function decPlace(id){try{const p=PLACES.find(q=>q.id===id);return p?p.name:id;}catch(e){return id;}}
function decRun(key){const D=PIL_DEC[key];if(!D)return;const Z=decZ(),z=Z[key]||(Z[key]={att:0,res:null,n:0});z.n++;
  if(z.res&&D.after){hjSay(D.ic,D.name,D.sub,'<p>'+D.after(z.res,z)+'</p>',[vmBye]);return;}
  const show=id=>{const N=D.nodes[id];if(!N)return;const B=[];let hidden=0;
    for(const o of N.o){if(o.need&&!decKnows(o.need)){hidden++;continue;}
      B.push([(o.need?'📜 ':'')+o.l,()=>{z.att+=o.att||0;nlog('decision',key+' · '+(o.res||o.to||'')+(o.need?' (usa '+o.need+')':''));
        if(o.end){z.res=o.res||'fin';try{save();}catch(e){}const E=D.nodes[o.end];hjSay(D.ic,D.name,D.sub,'<p>'+E.t+'</p>'+(D.src?hjSrc(D.src):''),[vmBye]);if(E.pay){try{cyPay(E.pay,D.name);}catch(e){}}if(E.q){try{qAdd(E.q[0],E.q[1],D.name);}catch(e){}}}
        else show(o.to);}]);}
    const tip=hidden?'<p class="sub" style="opacity:.7">📜 Hay algo más que podrías decir si supieras más: '+N.o.filter(o=>o.need&&!decKnows(o.need)).map(o=>'lee «'+decPlace(o.need)+'»').join(', ')+'.</p>':'';
    hjSay(D.ic,D.name,D.sub,'<p>'+N.t+'</p>'+tip,B.concat([vmBye]));};
  show(D.start||'a');}
const PIL_DEC={
 plauco:{ic:'🫙',name:'Plauco, del valle',sub:'baja del monte con su mula cargada',src:'Estrabón IV 6, 2 (lo que los ligures cambian en Genua). Plauco es un nombre de la sentencia del Polcevera; el personaje es inventado.',
  start:'a',nodes:{
   a:{t:'«Traigo pieles, miel y un poco de queso. La comerciante del muelle me ofrece un ánfora pequeña de aceite por todo. ¿Tú qué harías?»',o:[
     {l:'Acepta: un ánfora es mejor que nada.',end:'e_acepta',res:'acepto'},
     {l:'Pide más, sin más razones.',to:'b',att:-1},
     {l:'Las pieles y la miel son justo lo que buscan aquí los de fuera: que no las regale.',need:'lig_genua',to:'c',att:1},
     {l:'La miel del monte se vende bien en la ciudad, para el vino con miel: sepárala y véndela aparte.',need:'lgu_miel',to:'c',att:1}]},
   b:{t:'«¿Más? Si pido más sin saber por qué, se ríe de mí y se va con el siguiente.»',o:[{l:'Entonces acepta.',end:'e_acepta',res:'acepto'},{l:'Vuelve a decirle que sus pieles valen, aunque no sepas explicarlo.',end:'e_mal',res:'mal',att:-1}]},
   c:{t:'«Tienes razón: ella sabe que en Ostia se las pagan bien. Iré a hablar con ella.» Vuelve al rato, sonriendo.',o:[{l:'¿Cómo ha ido?',end:'e_bien',res:'bien',att:2}]},
   e_acepta:{t:'«Bueno, un ánfora... En casa la estirarán todo el invierno.» Se va con la cabeza baja. A veces se gana poco por no saber lo que vale lo tuyo.'},
   e_mal:{t:'La comerciante se encoge de hombros y atiende a otro. Plauco se queda sin trato hasta mañana.'},
   e_bien:{t:'«¡Dos ánforas y un saco de grano! Sabía que las pieles valían, pero no sabía decirlo. Toma, un poco de miel: es tuya.»',pay:2,q:['so',1]}},
  after:(r)=>r==='bien'?'«¡Eh, amigo del muelle! Desde que me ayudaste, vendo las pieles aparte. Este invierno no nos falta aceite.»':r==='acepto'?'«Hola. Este año he vuelto a cambiar todo por un ánfora... algún día aprenderé a regatear.»':'«Ah, tú. Aquel día me quedé sin trato. Hoy lo intento yo solo.»'},
 ambar:{ic:'◍',name:'Un mercader de ámbar',sub:'pide un precio altísimo',src:'Plinio, Historia natural XXXVII 31-45: se burla de la leyenda de Faetón y explica que el ámbar viene del norte de Germania. Personaje inventado.',
  start:'a',nodes:{
   a:{t:'«Esta pieza es una lágrima de las hermanas de Faetón, que lloraron junto al Po cuando él cayó del cielo. Por eso cuesta lo que cuesta.»',o:[
     {l:'Si es una lágrima de diosa, la pago.',end:'e_paga',res:'paga'},
     {l:'No me lo creo, pero no sé por qué.',to:'b'},
     {l:'Plinio dice que eso es un cuento de los poetas: el ámbar viene del norte, por Carnunto.',need:'ambar',to:'c',att:1}]},
   b:{t:'«¿No te lo crees? Todo el mundo sabe que el Po está lleno de lágrimas de ámbar.» Se cruza de brazos.',o:[{l:'Pues me voy sin comprar.',end:'e_nada',res:'nada'}]},
   c:{t:'El mercader se ríe. «Vaya, has leído. Es verdad: me llega de los germanos, como a todos. Pero la historia de Faetón vende.»',o:[{l:'Entonces, el precio de verdad.',end:'e_bien',res:'bien',att:1}]},
   e_paga:{t:'Pagas de más por una historia. El mercader cuenta las monedas muy contento.'},
   e_nada:{t:'Te vas sin la pieza. Al menos no has pagado una leyenda.'},
   e_bien:{t:'«Por un comprador que sabe, la mitad. Y te regalo un consejo: frótala y verás cómo atrae las pajitas.»',q:['so',1]}},
  after:(r)=>r==='bien'?'«¡El lector de Plinio! A ti no te cuento lo de Faetón.»':r==='paga'?'«¡Bienvenido! Hoy tengo otra lágrima de diosa, aún más cara...»':'«¿Vienes a comprar, o a no creerte nada otra vez?»'},
 agua:{ic:'💧',name:'Un labrador del valle',sub:'discute con los buscadores de oro',src:'Estrabón IV 6, 7: los salasos desviaban el Duria para lavar oro y dejaban sin riego a los de abajo. La escena del año 80 es inventada.',
  start:'a',nodes:{
   a:{t:'«Los del oro se llevan toda el agua del torrente por sus canales, y mis campos se secan. Ellos dicen que el agua es de quien la coge primero. ¿Tú qué propones?»',o:[
     {l:'El oro vale más que el trigo: que se la queden ellos.',end:'e_oro',res:'oro',att:-1},
     {l:'Que no laven más oro: el agua es para comer.',end:'e_trigo',res:'trigo'},
     {l:'Repartir el agua por turnos: unas horas para los canales y otras para el riego.',to:'b',att:1},
     {l:'Ya pasó en tiempos de los salasos: por el agua hubo guerras. Mejor un acuerdo antes de que vuelva a pasar.',need:'apr_oro',to:'b',att:2}]},
   b:{t:'El labrador lo piensa. «Por turnos... Nosotros de día, que es cuando regamos, y ellos de noche. Que lo apunte el magistrado, para que nadie diga luego que no se acordó.»',o:[{l:'Id juntos a la ciudad a ponerlo por escrito.',end:'e_turnos',res:'turnos',att:1}]},
   e_oro:{t:'El labrador se va furioso. «Ya veremos qué come el oro cuando no haya pan.»'},
   e_trigo:{t:'Los buscadores de oro se ríen: la mina es del Estado y no van a parar por un labrador. Nada cambia.'},
   e_turnos:{t:'Al día siguiente se cuelga en el foro una tablilla con los turnos del agua. Repartir el agua por horas es una costumbre muy antigua en el campo: así se evitan las peleas.',q:['lo',1]}},
  after:(r)=>r==='turnos'?'«¡Los turnos funcionan! De día riego yo y de noche lavan ellos. Desde entonces, ni una pelea.»':r==='oro'?'«Tú eres el que dijo que el oro valía más que mi trigo. Mis campos siguen secos.»':'«Los del oro no pararon, como era de esperar. Seguimos igual.»'}};
// ---------------------------------------------------------------- los personajes que lo empiezan todo
const PIL_NPC={
 mojones:{at:['lgu_mojones'],dx:3,dz:2,ic:'⊥',name:'Veturia, del valle',sub:'conoce cada piedra del límite',look:{female:true,chiton:'#c9b48b',himation:'#5a4a3a',hair:'#2a1a12',veil:true},mis:'pil_mojones',hi:'«¿Sabrías encontrar los mojones de la sentencia? Mis abuelos los recorrían cada año.»'},
 escriba:{at:['tabla_polcevera'],dx:-3,dz:2,ic:'⚖',name:'Un escriba del foro',sub:'copia la sentencia de bronce',look:{chiton:'#d8cdb4',himation:'#7a6a50',hair:'#3a2a1a'},mis:'pil_pleito',hi:'«Cada uno cuenta el pleito del Polcevera a su manera. ¿Quieres saber qué pasó de verdad?»'},
 plauco:{at:['lig_genua'],dx:5,dz:-4,dec:'plauco',look:{short:true,noHimation:true,chiton:'#6a5a44',hair:'#3a2a1a',beard:true},name:'Plauco, del valle',sub:'baja del monte con su mula'},
 tallista:{at:['ambar'],dx:3,dz:3,ic:'◍',name:'Un tallista de ámbar',sub:'separa el ámbar del cristal',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#5a4a3a'},mis:'pil_ambar',hi:'«Me han colado cristal entre el ámbar. ¿Me ayudas a separarlo?»'},
 mercader:{at:['ambar'],dx:-4,dz:3,dec:'ambar',look:{chiton:'#b8a070',himation:'#6a3a2a',hair:'#2a1a12',beard:true},name:'Un mercader de ámbar',sub:'pide un precio altísimo'},
 pastora:{at:['cmm_fuente'],dx:3,dz:3,ic:'≈',name:'Una pastora de Comum',sub:'mira la fuente',look:{female:true,chiton:'#a89a7a',himation:'#5a5a3a',hair:'#6a4a2a',veil:true},mis:'pil_fuente',hi:'«¿Has visto cómo sube y baja el agua? Siéntate un rato a mirarla.»'},
 esclavo:{at:['ven_sirmio'],dx:3,dz:3,ic:'♪',name:'Un esclavo de la villa',sub:'cuida las tablillas de la biblioteca',look:{short:true,noHimation:true,chiton:'#9a8a6a',hair:'#2a1a12'},mis:'pil_sirmio',hi:'«Se me han mezclado las tablillas del poema del amo Catulo. ¿Me ayudas a ordenarlas?»'},
 buscador:{at:['apr_oro'],dx:3,dz:3,ic:'✶',name:'Un buscador de oro',sub:'remueve la tierra en el canal',look:{short:true,noHimation:true,chiton:'#7a6a4a',hair:'#3a2a1a',beard:true},mis:'pil_oro',hi:'«¿Quieres ver cómo sale el oro de la tierra? Mójate los pies.»'},
 labrador:{at:['apr_oro'],dx:-5,dz:4,dec:'agua',look:{short:true,noHimation:true,chiton:'#6a5a3a',hair:'#4a3a2a',beard:true},name:'Un labrador del valle',sub:'discute por el agua'}};
const PIL_P={};
if(PIL.on){for(const m of PIL_MIS)try{miDef(m);}catch(e){PIL.err='misión '+m.id+': '+String(e.message||e).slice(0,60);}
  QJ.h.pil=function(k){const D=PIL_NPC[k];if(!D)return;if(D.dec){decRun(D.dec);return;}const z=miz(),m=miGet(D.mis),a=miAct();
    if(z.done[D.mis]){hjSay(D.ic,D.name,D.sub,'<p>«Gracias otra vez por tu ayuda. Ya sabes tanto como yo.»</p>',[['Repetirlo',()=>{closeDialog();miStart(D.mis);}],vmBye]);return;}
    if(a&&a.id===D.mis){hjSay(D.ic,D.name,D.sub,'<p>«Sigue: '+(miStep()&&miStep().txt||'ya casi está')+'»</p>',[vmBye]);return;}
    hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p><p class="sub">'+m.sub+'</p>',[['Te ayudo',()=>{closeDialog();miStart(D.mis);}],vmBye]);};
  QJ_SETUP.push(['pil_norte',()=>{if(!qjRO()||HJ_OFF)return;for(const k in PIL_NPC){if(PIL_P[k])continue;const D=PIL_NPC[k];if(!D.at.some(id=>PLACES.some(p=>p.id===id)))continue;
    PIL_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:pil:'+k,D.name,D.sub);if(PIL_P[k])PIL.npc++;}}]);}
function pilReport(){if(!PIL.on)return 'Piloto del norte: apagado (?pil=0)';const z=state&&state.mi,d=state&&state.dec,n=PIL_MIS.filter(m=>z&&z.done&&z.done[m.id]).length;
  return 'Piloto del norte: '+PIL.npc+'/'+Object.keys(PIL_NPC).length+' personajes · '+n+'/'+PIL_MIS.length+' misiones hechas · '+(d?Object.keys(d).length:0)+' conversaciones · registro '+((state&&state.nlog)||[]).length+(PIL.err?' · error: '+PIL.err:'');}
