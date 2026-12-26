// ============================================================ JUGABILIDAD R (18/12), 1-3: GABINETE DE IDEAS · DUELO DE ADIVINANZAS · ADUANA
// Diez mecánicas inspiradas en juegos famosos (442-444, prefijo común hj). Todas usan las personas con E y la partida de la tanda Q (431).
//  (1) GABINETE DE IDEAS (Disco Elysium). Hay personas que dicen una frase que se recuerda: «nada en exceso», «el hombre es la medida»,
//      «lo que depende de ti»… Si la guardas, madura mientras juegas (unos minutos, tres huecos a la vez) y al final la haces tuya:
//      da una pequeña ventaja y abre respuestas nuevas en otras actividades. Dos ideas chocan a propósito: «que gobiernen los que saben»
//      (Platón, Carta VII 326a-b) y «la justicia es de todos» (el mito de Protágoras, Platón, Protágoras 322c-d); en Roma, las dos voces
//      del diálogo de Cicerón, Sobre la república (I 39 y I 51).
//  (2) DUELO DE ADIVINANZAS (Monkey Island). Tres aficionados te retan; si no sabes una respuesta, te la dicen y la aprendes. Con lo
//      aprendido les ganas, y luego a la maestra (Atenas) o al gramático (Roma). Adivinanzas antiguas con su fuente: la Esfinge, Cleobulina
//      (Aristóteles, Retórica III 2), la carta de Safo (Antífanes, en Ateneo X 450e-451b), los piojos (Heráclito), la caracola (Teognis
//      1229-1230); en Roma, la de Término (Aulo Gelio XII 6) y la de Virgilio que nadie ha resuelto (Bucólicas III 104-105).
//  (3) ADUANA (Papers, Please). En el Pireo cobras la pentecosté, el 2 % de lo que entra y sale (Andócides I 133-134); en el Emporio, el
//      portorium (2,5 % en muchas provincias; Julio César lo puso a las mercancías extranjeras en Italia: Suetonio, César 43). Comparas
//      la declaración con la carga, aplicas las reglas del día y decides. Precios orientativos, no históricos.
// Se apaga con ?hj=0 (o ?nuevo=0). Partida en state.qj.hj_*.
const HJ_OFF=/[?&](hj|nuevo)=0/.test(location.search);
const HJ={err:'',box:null,onClose:null,keys:null,n:{gab:0,adv:0,adu:0}};
function hjz(k,d){return qjz('hj_'+k,d);}
function hjRO(){return qjRO();}
function hjBox(title,sub,w){hjClose();const d=document.createElement('div');d.className='gf6Card';d.id='hjBox';
  d.style.cssText+=';top:48%;width:min('+(w||540)+'px,94vw);max-height:90vh;overflow:auto;padding:14px 16px;text-align:left';
  d.innerHTML='<div style="text-align:center"><b style="font-size:1.12rem">'+title+'</b>'+(sub?'<div style="opacity:.75;font-size:.86rem">'+sub+'</div>':'')+'</div><div class="hjB" style="margin-top:8px"></div>'+
    '<div style="text-align:right;margin-top:8px"><button type="button" class="hjX">Cerrar (Esc)</button></div>';
  document.body.appendChild(d);d.querySelector('.hjX').onclick=hjClose;HJ.box=d;try{closeDialog();}catch(e){}try{releasePointer();}catch(e){}return d;}
function hjClose(){const d=HJ.box;HJ.box=null;HJ.keys=null;if(HJ.onClose){const f=HJ.onClose;HJ.onClose=null;try{f();}catch(e){}}if(d)d.remove();}
function hjSet(html,btns){const d=HJ.box;if(!d)return null;const b=d.querySelector('.hjB');b.innerHTML=html;
  if(btns&&btns.length){const w=document.createElement('div');w.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin-top:10px';
    for(const[t,f,st]of btns){const x=document.createElement('button');x.type='button';x.innerHTML=t;if(st)x.style.cssText=st;x.onclick=()=>{try{f();}catch(e){HJ.err=String(e&&e.message||e).slice(0,140);console.warn('hj',e);}};w.appendChild(x);}b.appendChild(w);}return b;}
const HJ_MOVE=/^(Key[WASDQE]|Arrow|Space|ShiftLeft|ShiftRight|Key[RFCVTGB]|Tab)/;
tecla('cuadro',82,'keydown',e=>{if(!HJ.box)return;if(HJ.keys&&HJ.keys(e)===true){e.preventDefault();e.stopPropagation();return;}
  if(e.code==='Escape'){e.preventDefault();e.stopPropagation();hjClose();return;}
  const t=e.target&&e.target.tagName;if(t==='INPUT'||t==='SELECT'||t==='TEXTAREA')return;if(HJ_MOVE.test(e.code)){e.stopPropagation();}},true);
function hjQ(k,n,why){try{qAdd(k,n,why);}catch(e){}}
function hjP(n){if(n>0&&gabFx('coin'))n+=1;qjPay(n);}
function hjSrc(s){return '<p class="sub" style="opacity:.72;font-size:.84rem;margin-top:6px">'+s+'</p>';}
function hjSay(ic,name,sub,html,btns){qjSay(ic,name,sub,html,btns);}
function hjPerson(ids,dx,dz,look,act,name,sub){if(HJ_OFF)return null;try{return qjPerson(qjAt(ids,dx,dz),look,act,name,sub);}catch(e){HJ.err=String(e.message||e).slice(0,100);return null;}}
function hjShuffle(a,seed){const b=a.slice();let s=seed||Math.floor(Math.random()*1e9);for(let i=b.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}

// ---------------------------------------------------------------- (1) gabinete de ideas
// [id, frase, quién la dice, sub, lugares, contexto, fuente, efecto (texto), efecto (clave), minutos, idea opuesta]
// claves: spd (más rápido a pie) · q:xx (una cualidad sube algo más) · coin (+1 moneda en las actividades de 442-444) · calm (más margen
// en el compás de los remos y en el equilibrio de la carga) · eye (en la aduana ves lo que no cuadra) · hint (una pista en las adivinanzas)
const GAB={atenas:[
 ['medida','«Nada en exceso».','Un peregrino que vuelve de Delfos','trae las sentencias del templo',['doce','mercado'],
  'Está escrita en el templo de Apolo en Delfos, con «conócete a ti mismo». Se atribuía a los Siete Sabios.','Inscrita en Delfos; Platón, Protágoras 343b','Más margen en el compás de los remos y en el equilibrio de lo que cargas.','calm',4,''],
 ['conocete','«Conócete a ti mismo».','Un peregrino que vuelve de Delfos','trae las sentencias del templo',['doce','mercado'],
  'La otra gran sentencia de Delfos. Sócrates la convirtió en su programa: saber lo que uno no sabe.','Inscrita en Delfos; Platón, Protágoras 343b y Apología 21b-23b','La Sophía sube algo más de vez en cuando.','q:so',5,''],
 ['nadie_mal','«Nadie hace el mal a sabiendas».','Un discípulo de Sócrates','habla bajo un pórtico',['poikile','basileios'],
  'Si alguien obra mal es porque se equivoca sobre lo que le conviene: por eso, para Sócrates, la virtud se aprende.','Platón, Protágoras 345d-e y 358c-d','En la aduana ves enseguida lo que no cuadra.','eye',4,''],
 ['medida_hombre','«El hombre es la medida de todas las cosas».','Un maestro de retórica','cobra por enseñar a hablar',['pir_agora','mercado'],
  'Es la frase más famosa de Protágoras: cada cosa es como le parece a quien la percibe. Platón la discute en el Teeteto.','Protágoras, fragmento 1; Platón, Teeteto 152a','El Lógos sube algo más de vez en cuando.','q:lo',5,''],
 ['saben','«Los males no acabarán hasta que gobiernen los que saben».','Un joven de la Academia','acaba de llegar con Platón',['academia'],
  'Platón cuenta que, antes de viajar a Sicilia, llegó a esta conclusión: o gobiernan los filósofos o los gobernantes se hacen filósofos. Muchos atenienses lo veían como un ataque a la democracia.','Platón, Carta VII 326a-b','En el año de escasez puedes dejar el precio en manos de un experto.','q:so',6,'todos'],
 ['todos','«La justicia y el respeto son de todos».','Un ciudadano que sale de la Pnyx','acaba de votar',['bema','eponimos'],
  'En el mito que Platón pone en boca de Protágoras, Zeus manda a Hermes repartir la justicia y el respeto entre todos, no solo a unos pocos como los oficios: por eso en la Asamblea habla cualquiera.','Platón, Protágoras 322c-d','En el año de escasez puedes llevar el reparto a la Asamblea. El Kléos sube algo más de vez en cuando.','q:kl',6,'saben'],
 ['trabajo','«El trabajo no es deshonra; la holgazanería, sí».','Un campesino del Ática','vende higos en el mercado',['granja','mercado'],
  'Hesíodo se lo dice a su hermano Perses, que había perdido su parte de la herencia.','Hesíodo, Trabajos y días 311','Una moneda más en estas actividades nuevas (aduana, bodega, perfumería…).','coin',4,'']],
roma:[
 ['depende','«Unas cosas dependen de nosotros y otras no».','Un joven estoico','escucha a los filósofos griegos',['ro_paz','ro_balbo'],
  'Lo enseñará Epicteto, que ahora es un joven esclavo en Roma y escucha al estoico Musonio Rufo: lo que depende de ti es lo que piensas y quieres; lo demás, no te turbe.','Epicteto, Manual 1 (recogido después por Arriano)','Más margen en el compás de los remos y en el equilibrio de lo que cargas.','calm',4,''],
 ['docendo','«Mientras enseñamos, aprendemos».','Un gramático','sale de su escuela',['ro_grammaticus','ro_ludus'],
  'Séneca se lo escribe a Lucilio: hay que apartarse de la multitud y tratar con quienes nos hacen mejores.','Séneca, Cartas a Lucilio 7.8','La Sapientia sube algo más de vez en cuando.','q:so',5,''],
 ['carpe','«Aprovecha el día».','Un poeta','recita en la calle',['ro_subura','ro_balbo'],
  'Horacio aconseja a Leucónoe no preguntar por el futuro y vivir el presente.','Horacio, Odas I 11.8','Andas un poco más deprisa.','spd',4,''],
 ['homo','«Soy hombre: nada humano me es ajeno».','Un actor','repasa su papel',['ro_marcelo','ro_pompeyo'],
  'Lo dice Cremes, un vecino entrometido, para justificar que se interesa por los demás. Hoy es una de las frases latinas más citadas.','Terencio, El atormentador de sí mismo 77','La Fama sube algo más de vez en cuando.','q:kl',5,''],
 ['saben','«Que gobiernen los mejores».','Un senador','camina hacia la Curia',['ro_curia','ro_basilica_emilia'],
  'En el diálogo de Cicerón, uno de los personajes defiende el gobierno de los mejores: si un pueblo libre elige bien, se confiará a los mejores.','Cicerón, Sobre la república I 51','En el año de escasez puedes dejar el precio en manos de un experto.','q:so',6,'todos'],
 ['todos','«La cosa pública es cosa del pueblo».','Un tendero de la plebe','escucha en los Rostra',['ro_rostra','ro_saturno'],
  'Es la definición de Cicerón: res publica, res populi. Y el pueblo no es cualquier multitud, sino la que se une por un derecho común.','Cicerón, Sobre la república I 39','En el año de escasez puedes llevar el reparto a la plebe. La Fama sube algo más de vez en cuando.','q:kl',6,'saben'],
 ['labor','«El trabajo tenaz lo vence todo».','Un liberto','descarga en el Emporio',['ro_emporio','ro_horrea'],
  'Virgilio lo dice de la edad de hierro: desde que Júpiter acabó con la vida fácil, los hombres lo consiguen todo trabajando.','Virgilio, Geórgicas I 145-146','Una moneda más en estas actividades nuevas (aduana, bodega, perfumería…).','coin',4,'']]};
function gabD(){return GAB[hjRO()?'roma':'atenas'];}
function gabZ(){return hjz('gab',{heard:[],slots:[],own:[],forgot:[],both:0});}
function gabI(id){return gabD().find(x=>x[0]===id)||null;}
function gabHas(id){if(HJ_OFF||!state)return false;return gabZ().own.includes(id);}
function gabFx(k){if(HJ_OFF||!state)return false;try{const z=gabZ();for(const id of z.own){const I=gabI(id);if(I&&I[8]===k)return true;}}catch(e){}return false;}
const GAB_N=3;
function gabSetup(){const seen={};for(const I of gabD()){const who=I[2];if(seen[who])continue;seen[who]=1;const k=Object.keys(seen).length;
  const look=hjRO()?{tunic:['#7a5a3a','#c8b89a','#5a6a7a','#8a3a2a','#6a7a4a','#a89878'][k%6],hair:'#3a2a1a'}:{chiton:['#8a7a5a','#c8b89a','#5a6a7a','#7a4a3a','#6a7a4a','#b0a080'][k%6],hair:'#3a2a1a',beard:k%2===0};
  hjPerson(I[4],-5+k%3*3,7,look,'qj:gab:'+I[0],I[2],I[3]);}}
QJ.h.gab=function(id){const I=gabI(id);if(!I)return;const z=gabZ();const same=gabD().filter(x=>x[2]===I[2]);
  const html=same.map(x=>'<p style="font-size:1.08rem"><b>'+x[1]+'</b></p><p>'+x[5]+'</p>'+hjSrc(x[6])).join('')+gabState(same);
  const btns=[];for(const x of same){if(!z.heard.includes(x[0])){z.heard.push(x[0]);}
    const st=gabSt(x[0]);if(st==='nada'||st==='olvidada')btns.push(['Guardar «'+x[1].replace(/[«».]/g,'')+'» en el gabinete',()=>{gabKeep(x[0]);QJ.h.gab(id);},'quiz']);}
  btns.push(['Ver el gabinete de ideas',()=>{closeDialog();gabPanel();}],vmBye);hjSay('💭',I[2],I[3],html,btns);try{save();}catch(e){}};
function gabSt(id){const z=gabZ();if(z.own.includes(id))return 'tuya';if(z.slots.some(s=>s.id===id))return 'madurando';if(z.forgot.includes(id))return 'olvidada';return 'nada';}
function gabState(arr){return '<p class="sub">'+arr.map(x=>{const s=gabSt(x[0]);return s==='tuya'?'Ya la has hecho tuya.':s==='madurando'?'Está madurando en tu gabinete.':'';}).filter(Boolean).join(' ')+'</p>';}
function gabKeep(id){const z=gabZ();if(z.slots.length>=GAB_N){toast('<span class="label">Gabinete de ideas</span><br>Tienes los '+GAB_N+' huecos ocupados. Espera a que madure alguna o quita una desde el gabinete.');return;}
  z.forgot=z.forgot.filter(x=>x!==id);z.slots.push({id,t:0});HJ.n.gab++;try{save();}catch(e){}toast('<span class="label">Gabinete de ideas</span><br>Guardas la idea. Madurará mientras juegas.');}
function gabPanel(){const z=gabZ(),D=gabD();const d=hjBox('💭 Gabinete de ideas','Las frases que oyes maduran mientras juegas y luego son tuyas ('+GAB_N+' huecos)');
  const row=(I,extra)=>'<div style="border:1px solid #6a4a30;border-radius:8px;padding:6px 8px;margin:5px 0"><b>'+I[1]+'</b> <span style="opacity:.7;font-size:.84rem">· '+I[6]+'</span>'+extra+'</div>';
  let h='<p><b>Madurando</b></p>';h+=z.slots.length?z.slots.map(s=>{const I=gabI(s.id);if(!I)return '';const p=Math.min(1,s.t/(I[9]*60));
    return row(I,'<div style="height:7px;background:#3a2a1a;border-radius:4px;margin-top:4px"><div style="height:7px;width:'+Math.round(p*100)+'%;background:#d9874a;border-radius:4px"></div></div><button type="button" data-q="'+I[0]+'" style="margin-top:4px;font-size:.8rem">Sacarla del gabinete</button>');}).join(''):'<p class="sub">Nada. Habla con la gente: algunas personas dicen frases que vale la pena guardar.</p>';
  h+='<p style="margin-top:8px"><b>Hechas tuyas</b></p>';h+=z.own.length?z.own.map(id=>{const I=gabI(id);return I?row(I,'<div style="font-size:.88rem;margin-top:3px">✦ '+I[7]+'</div><button type="button" data-f="'+I[0]+'" style="margin-top:4px;font-size:.8rem">Olvidarla</button>'):'';}).join(''):'<p class="sub">Todavía ninguna.</p>';
  const left=D.filter(I=>!z.heard.includes(I[0]));h+='<p class="sub" style="margin-top:8px">Ideas que aún no has oído: '+left.length+' de '+D.length+'.'+(left.length?' Pistas: '+[...new Set(left.map(I=>I[2].toLowerCase()))].join(', ')+'.':'')+'</p>';
  if(z.own.includes('saben')&&z.own.includes('todos'))h+='<p style="border-left:3px solid #d9874a;padding-left:8px">Sostienes dos ideas que chocan: que manden los que saben y que la justicia es de todos. Eso también es pensar. Protágoras decía que de cada cosa hay dos razonamientos opuestos (Diógenes Laercio IX 51).</p>';
  const b=hjSet(h);b.querySelectorAll('button[data-q]').forEach(x=>x.onclick=()=>{z.slots=z.slots.filter(s=>s.id!==x.dataset.q);z.forgot.push(x.dataset.q);try{save();}catch(e){}gabPanel();});
  b.querySelectorAll('button[data-f]').forEach(x=>x.onclick=()=>{z.own=z.own.filter(s=>s!==x.dataset.f);z.forgot.push(x.dataset.f);try{save();}catch(e){}toast('<span class="label">Gabinete de ideas</span><br>La olvidas. Puedes volver a guardarla si vuelves a oírla.');gabPanel();});}
slowTick(()=>{const now=performance.now(),dt=Math.min(30,(now-(HJ.gT||now))/1000);HJ.gT=now;if(HJ_OFF||!QJ.ready||!state||typeof ui==='undefined'||ui!=='play')return;const z=gabZ();let ch=false;
  for(const s of z.slots){s.t+=dt;const I=gabI(s.id);if(!I)continue;if(s.t>=I[9]*60){s.done=1;ch=true;z.own.push(s.id);
    toast('<span class="label">💭 Idea hecha tuya</span><br><b>'+I[1]+'</b><br>'+I[7]);try{gfFloat('💭 '+I[1],'#f0c890');}catch(e){}hjQ('so',1,'Has hecho tuya una idea');
    if(I[10]&&z.own.includes(I[10])&&!z.both){z.both=1;hjQ('so',2,'Sostienes dos ideas opuestas');setTimeout(()=>toast('<span class="label">Dos ideas que chocan</span><br>Ahora sostienes las dos: que gobiernen los que saben y que la justicia es de todos. Mira tu gabinete.'),2500);}}}
  if(ch){z.slots=z.slots.filter(s=>!s.done);try{save();}catch(e){}}},5000,'442_gabinete');
{const f=qAdd;qAdd=function(k,n,why){if(n>0&&!HJ_OFF&&state){try{const z=gabZ(),now=Date.now();
    if(z.own.some(id=>{const I=gabI(id);return I&&I[8]==='q:'+k;})&&now-(z.qT||0)>8*60000){z.qT=now;return f.call(this,k,n+1,why);}}catch(e){}}return f.apply(this,arguments);};}
{const f=v2Spd;v2Spd=function(){const v=f.apply(this,arguments);try{if(gabFx('spd'))return v*1.05;}catch(e){}return v;};}
gf8MenuAdd('💭','Gabinete de ideas',()=>gabPanel(),()=>HJ_OFF?null:true);

// ---------------------------------------------------------------- (2) duelo de adivinanzas
// [id, pregunta, respuesta, [falsas], explicación, fuente]
const ADV_ALL={
 esfinge:['«¿Qué ser tiene una sola voz y anda a cuatro patas, luego a dos y al final a tres?»','El ser humano',['La tortuga','El caballo de carreras','La sombra al mediodía'],'Gatea de niño, anda erguido de adulto y con bastón de viejo. Edipo lo acertó y libró a Tebas de la Esfinge.','El enigma de la Esfinge (Ateneo X 456b; Sófocles, Edipo rey)'],
 ventosa:['«Vi a un hombre que, con fuego, pegaba bronce a otro hombre».','La ventosa del médico',['Un herrero que suelda','Un escultor con su estatua','Un orfebre con un anillo'],'La ventosa de bronce se calentaba y se aplicaba sobre la piel: al enfriarse, se quedaba pegada. Aristóteles cita esta adivinanza como ejemplo de buena metáfora.','Cleobulina, citada por Aristóteles, Retórica III 2 (1405a) y Poética 22'],
 ano:['«Un padre tiene doce hijos; cada uno, treinta hijas de dos caras: unas blancas y otras negras. Son inmortales, y sin embargo todas mueren».','El año',['Un rey y su corte','Una colmena','El tablero de petteia'],'El padre es el año, los hijos son los meses, y las hijas, los días (blancos) y las noches (negras).','Atribuida a Cleobulo de Lindos (Diógenes Laercio I 91)'],
 carta:['«Hay un ser femenino que guarda a sus hijos en el seno; aunque son mudos, hablan a quien quieren, lejos, por mar y tierra, y los demás, aunque estén al lado, no los oyen».','La carta',['El eco','La lira','El viento'],'La carta (en griego, femenino) guarda las letras: mudas, pero las «oye» solo quien la lee.','Antífanes, Safo (comedia de estos años), en Ateneo X 450e-451b'],
 piojos:['«Lo que cogimos, lo dejamos; lo que no cogimos, lo llevamos».','Los piojos',['Los peces','Las aceitunas','Las monedas'],'Unos niños pescadores se lo dijeron a Homero: los piojos que atraparon los tiraron; los que no, los llevaban encima. La leyenda dice que Homero no lo supo.','Heráclito, fragmento 56; Vida de Homero (atribuida a Heródoto) 35'],
 caracola:['«Ya me llama a casa un muerto del mar que, sin estar vivo, habla con boca viva».','La caracola',['Una sirena','Un náufrago','El remo'],'La caracola marina, ya vacía, suena como una trompeta cuando se sopla: llama a casa.','Teognis 1229-1230'],
 termino:['«¿Una vez menos, o dos veces menos? No lo sé bien… o las dos cosas: el que no quiso ceder su sitio ni al mismo Júpiter, rey».','El dios Término',['La Loba','El río Tíber','Jano'],'Ter-minus, «tres menos»: es un juego de palabras. Cuando se construyó el templo de Júpiter en el Capitolio, el mojón del dios Término no se dejó mover y se quedó dentro del templo.','Aulo Gelio XII 6 (adivinanza antigua); Livio I 55.3'],
 virgilio:['«Dime en qué tierras (y serás para mí el gran Apolo) el cielo no mide más de tres codos».','Nadie lo sabe',['En el fondo de un pozo','En la casa de un pastor','En la isla de Delos'],'Es una adivinanza de Virgilio, y ni los antiguos se pusieron de acuerdo: un pozo, el escudo de Aquiles, la tumba de un tal Celio… Saberlo es saber que no se sabe.','Virgilio, Bucólicas III 104-105; Servio, comentario']};
const ADV={atenas:{set:['esfinge','ventosa','ano','carta','piojos','caracola'],
  riv:[['Un pescador del Pireo','siempre con una adivinanza',['pireo','pir_zea'],['piojos','caracola','esfinge']],['Un poeta de banquetes','juega a los grifos en los simposios',['poikile','mercado'],['carta','ano','esfinge']],['Una flautista de banquetes','dice que conoce los enigmas de Cleobulina',['demo_kerameis','ceramico'],['ventosa','ano','caracola']]],
  master:['Cleo de Lindos','maestra de enigmas',['academia','demo_melite'],{chiton:'#6a3a5a',female:true,himation:'#c8a878',hair:'#2a1a10'}]},
 roma:{set:['esfinge','termino','ano','carta','piojos','virgilio'],
  riv:[['Un barquero del Tíber','pregunta adivinanzas a los clientes',['ro_emporio','ro_portuno'],['piojos','esfinge','termino']],['Un esclavo griego de banquetes','entretiene en las cenas',['ro_subura','ro_insulae'],['carta','ano','esfinge']],['Una tendera del mercado','vende higos y adivinanzas',['ro_macellum','ro_subura'],['termino','ano','piojos']]],
  master:['Diodoto','gramático griego, maestro de enigmas',['ro_grammaticus','ro_ludus'],{tunic:'#3a4a6a',hair:'#8a8a8a'}]}};
function advD(){return ADV[hjRO()?'roma':'atenas'];}
function advZ(){return hjz('adv',{learn:[],beat:[],master:0});}
function advSetup(){const D=advD();D.riv.forEach((r,i)=>hjPerson(r[2],4,-6+i,hjRO()?{tunic:['#6a5a3a','#8a7a5a','#7a4a3a'][i],hair:'#3a2a1a',female:i===2}:{chiton:['#6a5a3a','#8a7a5a','#7a3a4a'][i],hair:'#3a2a1a',female:i===2},'qj:adv:'+i,r[0],r[1]));
  hjPerson(D.master[2],-4,5,D.master[3],'qj:adv:m',D.master[0],D.master[1]);}
QJ.h.adv=function(w){const D=advD(),z=advZ(),m=w==='m';const who=m?D.master:D.riv[+w];if(!who)return;
  if(m&&z.beat.length<D.riv.length){hjSay('❓',who[0],who[1],'<p>«Primero gana a los aficionados: '+D.riv.filter((r,i)=>!z.beat.includes(i)).map(r=>r[0].toLowerCase()).join(', ')+'. Cuando sepas lo que saben ellos, ven».</p>',[vmBye]);return;}
  const intro=m?(z.master?'«¿Otra vez? Me gusta perder… a veces».':'«Has ganado a todos. Ahora, yo: te haré tres adivinanzas seguidas. No vale fallar ninguna».'):(z.beat.includes(+w)?'«¡Revancha!»':'«¿Un duelo de adivinanzas? Tres rondas: pregunto yo, preguntas tú, pregunto yo. Quien gane dos, gana».');
  hjSay('❓',who[0],who[1],'<p>'+intro+'</p><p class="sub">Adivinanzas aprendidas: '+z.learn.length+' de '+D.set.length+'. Si fallas, te dicen la respuesta y la aprendes.</p>',[['Empezar el duelo',()=>advStart(w),'quiz'],vmBye]);};
function advStart(w){const D=advD(),m=w==='m',who=m?D.master:D.riv[+w];HJ.n.adv++;
  const S={w,m,who,round:0,me:0,them:0,asked:[],seed:Date.now()%100000};HJ.adv=S;hjBox('❓ Duelo de adivinanzas',who[0]+' · '+who[1]);advRound();}
function advRound(){const S=HJ.adv;if(!S||!HJ.box)return;const D=advD(),z=advZ();
  if(S.m){if(S.them>0)return advEnd(false);if(S.me>=3)return advEnd(true);}else{if(S.me>=2)return advEnd(true);if(S.them>=2)return advEnd(false);}
  const mine=!S.m&&S.round===1;S.round++;
  if(mine){const can=z.learn.filter(id=>D.set.includes(id));
    if(!can.length){hjSet('<p><b>Te toca preguntar a ti…</b> pero todavía no sabes ninguna adivinanza. Pierdes la ronda.</p>',[['Seguir',()=>{S.them++;advRound();}]]);return;}
    hjSet('<p><b>Te toca preguntar.</b> Elige una adivinanza que sepas. Si no la conoce, ganas la ronda.</p>',can.map(id=>[ADV_ALL[id][2]+' <span style="opacity:.6">(«'+ADV_ALL[id][0].slice(1,38)+'…»)</span>',()=>{const knows=S.who[3]&&S.who[3].includes(id);
      if(knows){S.them++;hjSet('<p>«¡'+ADV_ALL[id][2]+'! Esa me la sé». Ronda para '+S.who[0].toLowerCase()+'.</p>',[['Seguir',advRound]]);}else{S.me++;hjSet('<p>Se rasca la cabeza… «No lo sé. ¿Qué es?» Ronda para ti.</p><p>'+ADV_ALL[id][3]+'</p>',[['Seguir',advRound]]);}}]));return;}
  const pool=(S.m?D.set:(S.who[3]||D.set)).filter(id=>!S.asked.includes(id));const unk=pool.filter(id=>!z.learn.includes(id));
  const src=unk.length&&Math.random()<0.6?unk:pool;const id=src[Math.floor(Math.random()*src.length)]||pool[0]||D.set[0];S.asked.push(id);const A=ADV_ALL[id],known=z.learn.includes(id);
  let opts=known?[A[1]].concat(hjShuffle(A[2]).slice(0,2)):hjShuffle(A[2]).slice(0,3);opts=hjShuffle(opts);if(!known)opts.push('No lo sé…');
  const hint=gabFx('hint')&&!known?'<p class="sub">Pista: piensa en algo de todos los días.</p>':'';
  hjSet('<p><b>Ronda '+S.round+'.</b> '+S.who[0]+' pregunta:</p><p style="font-size:1.08rem;font-style:italic">'+A[0]+'</p>'+hint+'<p class="sub">Tú '+S.me+' · '+S.who[0].toLowerCase()+' '+S.them+'</p>',
    opts.map(o=>[o,()=>{const ok=o===A[1];if(ok)S.me++;else S.them++;if(!z.learn.includes(id)){z.learn.push(id);try{save();}catch(e){}}
      hjSet('<p>'+(ok?'✔ ¡Exacto! <b>'+A[1]+'</b>.':'✘ '+(o==='No lo sé…'?'No lo sabías.':'No es eso.')+' Era <b>'+A[1]+'</b>. Ya la has aprendido.')+'</p><p>'+A[3]+'</p>'+hjSrc(A[4]),[['Seguir',advRound]]);}]));}
function advEnd(win){const S=HJ.adv,z=advZ(),D=advD();HJ.adv=null;let h;
  if(win){if(S.m){h='<p>«Ninguna fallada. Eres maestra o maestro de enigmas».</p>';if(!z.master){z.master=1;hjQ('kl',2,'Has ganado a '+S.who[0]);hjQ('so',1);hjP(6);}}
    else{h='<p>«Me has ganado. ¡Vuelve cuando quieras la revancha!»</p>';if(!z.beat.includes(+S.w)){z.beat.push(+S.w);hjQ('lo',1,'Ganas un duelo de adivinanzas');hjP(2);}
      if(z.beat.length===D.riv.length)h+='<p class="sub">Has ganado a los tres. '+D.master[0]+' ('+D.master[1]+') te espera.</p>';}}
  else h='<p>«¡Gano yo! Pero ahora sabes alguna más…»</p><p class="sub">Las respuestas que has oído ya son tuyas. Vuelve a intentarlo.</p>';
  try{save();}catch(e){}hjSet(h,[['Otra vez',()=>advStart(S.w)],['Cerrar',hjClose]]);}

// ---------------------------------------------------------------- (3) aduana
// mercancías: [id, nombre, valor por unidad (dracmas o sestercios), icono]
const ADU={atenas:{who:['Eucles','socio de los arrendatarios de la pentecosté'],at:['pireo','pir_zea'],rate:0.02,unit:'dracmas',
  goods:[['vino','ánforas de vino de Quíos',8,'🏺'],['aceite','ánforas de aceite',6,'🏺'],['trigo','medimnos de trigo',5,'🌾'],['lana','fardos de lana de Mileto',20,'🧶'],['madera','troncos de Macedonia',12,'🪵'],['vasos','cajas de vasos pintados',15,'🏺'],['papiro','rollos de papiro de Egipto',4,'📜']],
  personal:'su manta, su comida para el viaje y su ropa',
  rules:[['pers','El equipaje personal no paga.','Se cobra sobre lo que se vende, no sobre lo que uno lleva para sí.'],
   ['trigo','Ningún ateniense puede llevar trigo a otro puerto que no sea Atenas.','Era una ley de la ciudad: el trigo que compraba un ateniense tenía que venir a Atenas (Demóstenes XXXIV 37).']],
  note:'La pentecosté era el 2 % (un cincuentavo) de todo lo que entraba y salía por el Pireo. La ciudad no la cobraba ella misma: la subastaba cada año a un grupo de arrendatarios. Andócides cuenta que Agirrio la arrendó por 30 talentos y que él pujó 36 (Andócides I 133-134).'},
 roma:{who:['Hermes','portitor (aduanero), esclavo de la compañía de publicanos'],at:['ro_emporio','ro_portuno'],rate:0.025,unit:'sestercios',
  goods:[['vino','ánforas de vino de la Bética',30,'🏺'],['aceite','ánforas de aceite de la Bética',40,'🏺'],['garo','ánforas de garo de Gades',60,'🏺'],['vidrio','cajas de vidrio de Alejandría',80,'🫙'],['marmol','bloques de mármol de Numidia',200,'🪨'],['papiro','rollos de papiro de Egipto',8,'📜'],['seda','piezas de seda (de muy lejos)',400,'🧵']],
  personal:'su ropa, su comida y lo que usa en el viaje',
  rules:[['pers','Lo que el viajero lleva para su propio uso no paga.','La ley de aduanas de Asia (el Monumentum Ephesenum) excluye lo que uno lleva para su uso durante el viaje.'],
   ['estado','Lo que viaja por cuenta del Estado no paga.','Las cargas del pueblo romano, como el trigo público, no pagaban aduana.']],
  note:'El portorium lo cobraban compañías de publicanos con sus esclavos y libertos (portitores). En muchas provincias era el 2,5 % (la quadragesima); en Italia, Julio César lo volvió a poner a las mercancías extranjeras (Suetonio, César 43).'}};
function aduD(){return ADU[hjRO()?'roma':'atenas'];}
function aduZ(){return hjz('adu',{shifts:0,ok:0,bad:0,day:0});}
function aduSetup(){const D=aduD();hjPerson(D.at,-6,4,hjRO()?{tunic:'#5a4a3a',hair:'#2a1a10'}:{chiton:'#5a4a3a',hair:'#2a1a10',beard:true},'qj:adu:x',D.who[0],D.who[1]);}
QJ.h.adu=function(){const D=aduD(),z=aduZ();
  hjSay('⚖',D.who[0],D.who[1],'<p>«'+(hjRO()?'Me falta un ayudante para la tarde. Se cobra la quadragesima: dos y medio de cada cien. Te pago por cada cuenta bien hecha.':'Me falta un ayudante. Se cobra la pentecosté: dos de cada cien. Te pago por cada cuenta bien hecha; si cobras de menos, pierdo yo; si cobras de más, me denuncian.')+'»</p><p>'+D.note+'</p><p class="sub">Turnos hechos: '+z.shifts+' · aciertos '+z.ok+' · errores '+z.bad+'.</p>',
    [['Hacer un turno (5 mercaderes)',aduShift,'quiz'],vmBye]);};
function aduMk(i,D,day){const ro=hjRO(),G=D.goods,r=Math.random;const n=1+Math.floor(r()*3),items=[];const used=new Set();
  for(let k=0;k<n;k++){let g;do{g=G[Math.floor(r()*G.length)];}while(used.has(g[0]));used.add(g[0]);items.push({g,q:2+Math.floor(r()*(g[2]>100?4:20))});}
  const m={items,decl:items.map(x=>({g:x.g,q:x.q})),pers:r()<0.45,kind:'ok',dir:r()<0.7?'entra':'sale'};const t=r();
  if(t<0.3){const x=m.decl[Math.floor(r()*m.decl.length)];x.q=Math.max(1,x.q-1-Math.floor(r()*Math.max(1,x.q*0.5)));m.kind='menos';}
  else if(t<0.42&&day>=2){m.kind='pers';m.items=[];m.decl=[];m.pers=true;}
  else if(t<0.55&&day>=2){if(!ro){m.kind='trigo';m.dir='sale';m.items=[{g:G.find(x=>x[0]==='trigo'),q:30+Math.floor(r()*60)}];m.decl=m.items.map(x=>({g:x.g,q:x.q}));m.to=['Corinto','Rodas','Siracusa'][Math.floor(r()*3)];}
    else{m.kind='estado';m.dir='entra';m.items=[{g:['trigo','modios de trigo público',3,'🌾'],q:400+Math.floor(r()*400)}];m.decl=m.items.map(x=>({g:x.g,q:x.q}));}}
  return m;}
function aduVal(list){return list.reduce((s,x)=>s+x.q*x.g[2],0);}
const ADU_NM={atenas:['Dión de Rodas','Nicóstrato','Timesileo de Mileto','Lampis','Hegestrato','Zenotemis','Formión','Apolodoro de Bizancio','Teodoro'],roma:['Lucio Septimio','Gayo Novio Eunoo','Sexto Fadio','Publio Celer','Aulo Umbricio','Marco Cecilio','Tiberio Julio Alejandro','Numerio Popidio','Décimo Lelio']};
function aduShift(){const D=aduD(),z=aduZ();closeDialog();z.day=Math.min(9,(z.day||0)+1);HJ.n.adu++;
  const S={i:0,ok:0,bad:0,list:Array.from({length:5},(_,i)=>aduMk(i,D,z.day)),names:hjShuffle(ADU_NM[hjRO()?'roma':'atenas'])};HJ.adu=S;
  hjBox('⚖ '+(hjRO()?'La aduana del Emporio':'La aduana del Pireo'),'Turno '+(z.shifts+1)+' · '+D.who[0]);aduNext();}
function aduNext(){const S=HJ.adu,D=aduD(),z=aduZ(),ro=hjRO();if(!S||!HJ.box)return;
  if(S.i>=S.list.length){z.shifts++;z.ok+=S.ok;z.bad+=S.bad;const pay=S.ok*(ro?2:2);hjP(pay);if(S.ok>=4)hjQ('lo',1,'Buen turno en la aduana');if(S.ok===5)hjQ('kl',1);try{save();}catch(e){}
    hjSet('<p><b>Fin del turno.</b> Aciertos: '+S.ok+' de 5. '+D.who[0]+' te paga '+qjCur(pay)+'.</p><p class="sub">'+(S.bad?'Los errores le cuestan dinero al arrendatario o enfadan a los mercaderes.':'¡Ni un error!')+'</p>',[['Otro turno',aduShift],['Cerrar',hjClose]]);return;}
  const m=S.list[S.i],nm=S.names[S.i%S.names.length],rules=D.rules.filter((r,k)=>k===0||z.day>=2);
  const eye=gabFx('eye');const real=aduVal(m.items),decl=aduVal(m.decl),fair=Math.round(real*D.rate*10)/10,dd=Math.round(decl*D.rate*10)/10;
  const decHtml='<div style="flex:1;min-width:200px;background:#e8d8b0;color:#2a1a10;border-radius:6px;padding:8px;font-family:serif"><b>Declaración</b> ('+(m.dir==='entra'?'entra':'sale'+(m.to?' hacia '+m.to:''))+')<br>«'+nm+' declara:<br>'+(m.decl.length?m.decl.map(x=>x.q+' '+x.g[1]+' (valor '+x.g[2]+' cada una)').join('<br>'):'nada para vender')+(m.pers?'<br>y '+D.personal+'»':'»')+(m.kind==='estado'?'<br><i>Con el sello del prefecto de la annona.</i>':'')+'</div>';
  const carHtml='<div style="flex:1;min-width:200px;border:1px solid #6a4a30;border-radius:6px;padding:8px"><b>La carga</b> (lo que ves al abrir)<br>'+(m.items.length?m.items.map(x=>{const dq=(m.decl.find(y=>y.g[0]===x.g[0])||{q:0}).q;const bad=eye&&dq!==x.q;return '<span'+(bad?' style="background:#7a2a1a;padding:0 3px;border-radius:3px"':'')+'>'+x.g[3]+' '+x.q+' '+x.g[1]+'</span>';}).join('<br>'):'')+(m.pers?(m.items.length?'<br>':'')+'🎒 '+D.personal:'')+'</div>';
  const opts=[];if(m.kind!=='pers'&&m.kind!=='estado'&&m.kind!=='trigo'){opts.push(['Cobrar lo declarado: '+dd+' '+D.unit,()=>aduJudge(m.kind==='ok'?'ok':'bad','Cobrar lo declarado')]);
    if(fair!==dd)opts.push(['Contar de nuevo y cobrar lo que lleva: '+fair+' '+D.unit,()=>aduJudge(m.kind==='menos'?'ok':'bad','Cobrar lo que lleva')]);
    opts.push(['Cobrar también lo personal: '+Math.round((real+(ro?120:20))*D.rate*10)/10+' '+D.unit,()=>aduJudge('bad','Cobrar lo personal')]);}
  else{opts.push(['Cobrar el '+(D.rate*100).toString().replace('.',',')+' % de lo que lleva'+(fair?': '+fair+' '+D.unit:''),()=>aduJudge('bad','Cobrar')]);}
  opts.push(['No cobrar nada: está exento',()=>aduJudge(m.kind==='pers'||m.kind==='estado'?'ok':'bad','Exento')]);
  if(!ro)opts.push(['No puede salir: lo prohíbe la ley',()=>aduJudge(m.kind==='trigo'?'ok':'bad','Retener')]);
  hjSet('<p class="sub">Mercader '+(S.i+1)+' de 5 · Reglas de hoy: '+rules.map(r=>'<b>'+r[1]+'</b>').join(' · ')+' · Se cobra el '+(D.rate*100).toString().replace('.',',')+' % del valor.</p><div style="display:flex;gap:8px;flex-wrap:wrap">'+decHtml+carHtml+'</div>',opts.map(o=>[o[0],o[1]]));}
function aduJudge(res,what){const S=HJ.adu,D=aduD(),m=S.list[S.i];const ok=res==='ok';if(ok)S.ok++;else S.bad++;S.i++;
  const why={ok:'Todo cuadraba con la declaración.',menos:'La declaración tenía menos de lo que llevaba: hay que cobrar lo que hay de verdad.',pers:'Solo llevaba cosas para su propio uso: no paga.',estado:D.rules[1]?D.rules[1][2]:'',trigo:D.rules[1]?D.rules[1][2]:''}[m.kind];
  hjSet('<p>'+(ok?'✔ Bien hecho.':'✘ No era eso.')+' '+why+'</p>'+(m.kind==='pers'||m.kind==='ok'?hjSrc(D.rules[0][2]):''),[['Siguiente',aduNext]]);}

QJ_SETUP.push(['hj1',()=>{if(HJ_OFF)return;gabSetup();advSetup();aduSetup();}]);
function hjReport1(){if(HJ_OFF)return 'Jugabilidad R (1-3): apagada';const g=gabZ(),a=advZ(),d=aduZ();
  return 'Jugabilidad R (1-3): ideas oídas '+g.heard.length+' · madurando '+g.slots.length+' · tuyas '+g.own.length+' · adivinanzas sabidas '+a.learn.length+' (duelos '+HJ.n.adv+', ganados '+a.beat.length+(a.master?', maestra':'')+') · aduana turnos '+d.shifts+' ('+d.ok+' bien, '+d.bad+' mal)'+(HJ.err?' · error: '+HJ.err:'');}
