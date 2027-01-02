// ============================================================ JUGABILIDAD 10 (5/12)
// J1 · DIARIO: el panel de Metas propone también álbumes, esferas divergentes, encargos de los dioses, acertijos y la fiesta del día;
//      y al llegar a un destino, un aviso dice qué queda por hacer allí (esferas sin soñar).
// J2 · REGATEO: los vendedores tienen carácter (orgulloso, tramposo, amable), paciencia y contraofertas; al tramposo se le puede
//      pedir que vuelva a pesar. En el alfarero de los álbumes y en el nuevo puesto de ofrendas.
// J3 · CONCURSO EN EL TEATRO: en Atenas ayudas a un corego a preparar un coro para las Dionisias (10 jueces, se sacan 5 votos);
//      en Roma, a un bailarín de pantomima en el teatro de Marcelo (decide el aplauso).
// J4 · BANQUETE CON ANFITRIÓN: cuánta agua echar al vino, de qué hablar, y conoces a tres personas de la ciudad (cuentan para Retratos).
// J5 · CUATRO JUICIOS MÁS: dos discursos de Lisias (24 y 7) en Atenas y dos pleitos de derecho romano en la basílica Julia.
// J6 · PERCANCES DEL VIAJE: al llegar a un destino, a veces pasa algo (tormenta, aduana, peregrino, vendedor de mapas…).
// J7 · DÍA DE FIESTA: guirnaldas en el lugar de la fiesta y un encargo de un día (tres ofrendas).
// J8 · COMPARADOR: tras soñar una esfera divergente, una pregunta para distinguir las dos versiones del mito.
// J9 · ENCARGOS DE LOS DIOSES: con la figurilla completa de un dios, te pide una ofrenda en uno de sus santuarios.
// J10 · ACERTIJOS DEL EXPLORADOR: un tablón con pistas; se resuelven yendo al sitio.
function j10z(){const z=jpz();if(!z.j10||typeof z.j10!=='object')z.j10={of:0,fav:0,req:null,rq:{},rid:{},rcur:null,tri:{},cmp:{},inc:0,lastI:null,fest:{},thea:0,ban:0,hg:{}};return z.j10;}
function j10At(ids,dx,dz){for(const id of ids){const a=jpAt(id,dx,dz);if(a)return a;}return null;}
function j10Pl(id){return (typeof PLACES!=='undefined'?PLACES:[]).find(p=>p.id===id);}
function j10Mon(){return jpRO()?'sestercios':'óbolos';}
function j10Pay(n){if((state.obols||0)<n){toast('No tienes bastante dinero.');return false;}state.obols-=n;updateStats();save();return true;}
function j10Rnd(s){let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return ((h>>>0)%10000)/10000;}
// ---------- J2: regateo
const HG_P={orgulloso:{ask:1.3,floor:0.88,pat:3,t:'Es orgulloso: no le gusta que le regateen mucho.'},tramposo:{ask:1.5,floor:0.7,pat:4,t:'Sonríe demasiado y su balanza se inclina antes de poner nada encima.'},amable:{ask:1.2,floor:0.75,pat:5,t:'Es amable y tiene ganas de charlar.'}};
function hgStart(o){const j=j10z(),d=state.day||1,key=o.key||o.item;if(j.hg[key]===d)return jmDlg(o.glyph||'⚖','',o.who,'<p>«Hoy ya no te vendo nada más. Vuelve mañana.»</p>',[['Vale',()=>{}]]);
  const kind=['orgulloso','tramposo','amable'][Math.floor(j10Rnd(key+d)*3)],P=HG_P[kind];
  const H={ask:Math.ceil(o.base*P.ask),floor:Math.max(1,Math.round(o.base*P.floor)),pat:P.pat,called:false,kind};
  const law=jpRO()?'En Roma los ediles vigilan los mercados y guardan los pesos y medidas oficiales.':'En Atenas hay inspectores del mercado (agoránomos) y de las medidas (metrónomos) elegidos por sorteo (Aristóteles, Constitución de los atenienses 51).';
  const step=msg=>{const hearts='●'.repeat(H.pat)+'○'.repeat(Math.max(0,P.pat-H.pat));
    const opts=[['Pagar lo que pide ('+H.ask+')',()=>buy(H.ask)]];
    const lo=Math.max(1,Math.floor(H.ask*0.6)),mi=Math.max(1,Math.floor(H.ask*0.8));if(mi<H.ask)opts.push(['Ofrecer '+mi,()=>offer(mi)]);if(lo<mi)opts.push(['Ofrecer '+lo,()=>offer(lo)]);
    if(kind==='tramposo'&&!H.called)opts.push(['Pedir que vuelva a pesar',()=>{H.called=true;H.ask=Math.max(H.floor,Math.ceil(o.base*0.95));H.floor=Math.max(1,Math.round(o.base*0.6));try{qAdd('lo',1,'Has visto la trampa');}catch(e){}
      step('<p>Le señalas la balanza. Se pone rojo, la endereza y dice que «se le había movido sola». Baja el precio.</p><p class="muted">'+law+'</p>');}]);
    opts.push(['Irte',()=>{}]);
    jmDlg(o.glyph||'⚖','',o.who,(msg||'')+'<p>'+o.item+'. Pide <b>'+H.ask+' '+j10Mon()+'</b>.</p><p class="muted">'+P.t+' Paciencia: '+hearts+'</p>',opts);};
  const buy=p=>{if(!j10Pay(p))return;j.hg[key]=d;save();try{sfxCoin();}catch(e){}if(p<o.base)toast('<span class="label">Buen regateo</span><br>Te ahorras '+(o.base-p)+' '+j10Mon()+'.');o.onBuy(p);};
  const offer=p=>{if(p>=H.floor&&j10Rnd(key+d+p+H.pat)<0.35+0.15*H.pat/P.pat+(p-H.floor)/Math.max(1,H.ask-H.floor)*0.5)return buy(p);
    H.pat--;if(H.pat<=0){j.hg[key]=d;save();return jmDlg(o.glyph||'⚖','',o.who,'<p>«¡Basta! Con esa tacañería no hay trato. Vuelve mañana.»</p>',[['Vaya…',()=>{}]]);}
    H.ask=Math.max(H.floor,Math.round((H.ask+p)/2+(kind==='orgulloso'?1:0)));step('<p>«¿'+p+'? ¡Me arruinas!» Contraoferta:</p>');};
  step('');}
// el alfarero de los álbumes regatea
{const f=albPotter;albPotter=function(){const z=albz(),d=state.day||1;if(z.potD===d)return f.apply(this,arguments);
  hgStart({key:'alfarero',who:jpRO()?'El mercader de ánforas':'El alfarero',glyph:'🏺',item:'Una vasija al azar para tu álbum',base:6,onBuy:()=>{z.potD=d;save();albVesGive('Te llevas');}});};}
// puesto de ofrendas (J7 y J9)
function j10Offerings(){const ro=jpRO();hgStart({key:'ofrendas',who:ro?'El vendedor de incienso':'La vendedora de ofrendas',glyph:'🌿',
  item:ro?'Un puñado de incienso y una torta de ofrenda (libum)':'Una guirnalda y un pastel de miel para ofrecer (pélanos)',base:3,onBuy:()=>{const j=j10z();j.of=(j.of||0)+2;save();toast('<span class="label">Ofrendas</span><br>Llevas '+j.of+'. Sirven para los encargos de los dioses y para las fiestas.');}});}
// ---------- J3: concurso en el teatro
const J3_AT=[{q:'El corego (el ciudadano rico que paga el coro) te pregunta qué conviene presentar este año.',o:[['Una tragedia nueva de un poeta joven',1,'Lo normal: el concurso es de obras nuevas.'],['Una tragedia antigua de Eurípides, que el público adora',2,'Buena idea, y muy de este año: en el 386 a.C., por primera vez, los actores trágicos reponen un «drama antiguo» en las Dionisias (lo dicen las listas de vencedores grabadas en piedra, IG II² 2318).'],['Una tragedia con muchos chistes para que la gente se ría',0,'Mala idea: la risa es cosa de la comedia, que compite otro día.']]},
 {q:'¿Cómo preparáis al coro?',o:[['Meses de ensayo con un buen maestro de coro, y el corego les paga la comida',2,'Así se hace: el corego mantiene a los coreutas mientras ensayan.'],['Un buen flautista (aulós) y pocos ensayos',1,'La música ayuda, pero un coro que no baila a una se nota.'],['Unos días de ensayo bastan',0,'Se nota en la orquesta: el coro se pisa.']]},
 {q:'¿Y las máscaras y los vestidos?',o:[['Lujosos: túnicas bordadas y máscaras nuevas',2,'Los coregos presumían de lo que gastaban: un cliente de Lisias dice que pagó 3.000 dracmas por una tragedia (Lisias 21.1).'],['Los del año pasado, remendados',0,'Los jueces y el público lo ven.'],['Sencillos pero bien pintados',1,'Correcto, sin más.']]}];
const J3_RO=[{q:'El bailarín de pantomima te pregunta qué mito bailar hoy en el teatro de Marcelo.',o:[['Dido abandonada por Eneas',2,'Al público le encanta: Ovidio cuenta que hasta sus poemas se bailaban en el teatro (Tristes II 519-520).'],['Una historia nueva sin mito',0,'La pantomima baila mitos conocidos: el público quiere reconocer la historia.'],['Las bacantes y Penteo',1,'Funciona, aunque es muy triste.']]},
 {q:'¿Cómo lo acompañáis?',o:[['Un coro que canta la historia, flautas dobles (tibias) y el golpe del escabel',2,'Así es la pantomima: el bailarín no habla; cantan el coro y la música marca el ritmo con el escabel (un pedal que suena al pisarlo).'],['Solo flautas',1,'Se queda corto.'],['El bailarín habla y explica lo que pasa',0,'¡No! El pantomimo no habla: lo cuenta todo con las manos y el cuerpo.']]},
 {q:'¿Cuántas máscaras lleva?',o:[['Varias, con la boca cerrada: cambia de personaje cambiando de máscara',2,'Correcto: un solo bailarín hace todos los papeles.'],['Ninguna',0,'Al público le extraña: el pantomimo siempre lleva máscara.'],['Una sola',1,'Puede valer, pero luce menos.']]}];
function j3Open(){const j=j10z(),d=state.day||1;if(j.thea===d)return jmSay('<p>Ya habéis actuado hoy. Vuelve otro día.</p>');const ro=jpRO(),Q=ro?J3_RO:J3_AT;let s=0,i=0,log='';
  const ask=()=>{if(i>=Q.length)return end();const q=Q[i];jmDlg('🎭','',ro?'Pantomima en el teatro de Marcelo':'Un coro para las Dionisias','<p>'+q.q+'</p>',q.o.map(o=>[o[0],()=>{s+=o[1];log+='<li>'+o[0]+' — <span class="muted">'+o[2]+'</span></li>';i++;ask();}]));};
  const end=()=>{j.thea=d;let win,h;
    if(!ro){const v=[];for(let k=0;k<10;k++)v.push(j10Rnd(d+'j'+k+s)<0.15+0.12*s);const idx=[...Array(10).keys()].sort((a,b)=>j10Rnd(d+'o'+a)-j10Rnd(d+'o'+b)).slice(0,5);const got=idx.filter(k=>v[k]).length;win=got>=3;
      h='<p>Cada uno de los diez jueces (uno por tribu) escribe su voto en una tablilla; el arconte saca solo cinco de la urna y esas deciden. Así lo reconstruyen los historiadores a partir de Lisias 4.3 e Isócrates 17.33-34, que hablan de los jueces y de las urnas; ningún texto antiguo lo explica entero.</p><p>Votos sacados: '+idx.map(k=>v[k]?'✔':'✘').join(' ')+' → '+got+' de 5.</p><p class="muted">Simplificado: en realidad competían tres poetas trágicos, y el premio era para el poeta y el corego.</p>';}
    else{const ap=Math.min(100,Math.round(20+s*13+j10Rnd(d+'a')*10));win=ap>=70;h='<p>El público decide con el aplauso: '+'▮'.repeat(Math.round(ap/10))+' '+ap+' %.</p><p class="muted">Los pantomimos famosos tenían seguidores que aplaudían en grupo (y a veces se peleaban con los del rival).</p>';}
    if(win){cyPay(4,ro?'¡Ovación!':'¡Vuestro coro gana!');try{qAdd('kl',2,ro?'Una ovación en el teatro':'Una victoria en las Dionisias');}catch(e){}}else{try{qAdd('so',1,'Has aprendido cómo se prepara un espectáculo');}catch(e){}}
    save();jmDlg('🎭','',win?(ro?'¡Ovación!':'¡Victoria!'):'Esta vez no',h+'<ul>'+log+'</ul>',[['Seguir',()=>{}]]);};
  ask();}
// ---------- J4: banquete con anfitrión
function j4Open(){const j=j10z(),d=state.day||1;if(j.ban===d)return jmSay('<p>El banquete de hoy ya ha terminado. Vuelve otra noche.</p>');const ro=jpRO();let s=0,log='';
  const mix=ro?[['Mitad y mitad, y que el maestro de la bebida decida',2,'En Roma se echa a suertes con los dados quién será el «rey del banquete» y decide la mezcla (Horacio, Odas I 4.18).'],['Vino caliente con agua (calda)',1,'Se bebe mucho en invierno.'],['Vino puro, sin agua',0,'El anfitrión arquea las cejas: beber sin mezclar es de bárbaros.']]
   :[['Tres partes de agua por una de vino',2,'Lo que aconseja Hesíodo (Trabajos 596): una mezcla para conversar toda la noche.'],['Dos de agua por una de vino',1,'Algo fuerte, pero aceptable.'],['Vino puro, «a la escita»',0,'¡Escándalo! Los griegos cuentan que los escitas beben el vino sin agua, y que así enloqueció el rey espartano Cleómenes (Heródoto VI 84).']];
  const top=ro?[['Pedir al poeta invitado que recite',2,'En Roma se lee y se recita en las cenas: el anfitrión está encantado.'],['Hablar de las carreras del circo',1,'Media mesa es de los Verdes y la otra de los Azules: se anima, quizá demasiado.'],['Burlarte del anfitrión',0,'Silencio helado. No volverán a invitarte pronto.']]
   :[['Proponer un acertijo (grifo) al que pierda le toca beber',2,'Los acertijos son un juego clásico del banquete.'],['Hablar de la paz con el Rey de Persia',1,'Es el tema del año (la paz del Rey, 387/386 a.C.), pero la discusión se calienta.'],['Contar chismes de un invitado ausente',0,'El anfitrión cambia de tema con frialdad.']];
  const ask=(q,L,next)=>jmDlg('🍷','',ro?'Una cena en una casa noble':'Un banquete en Melite','<p>'+q+'</p>',L.map(o=>[o[0],()=>{s+=o[1];log+='<li>'+o[0]+' — <span class="muted">'+o[2]+'</span></li>';next();}]));
  ask(ro?'Tu anfitrión te deja elegir cómo se mezcla el vino.':'Tu anfitrión te nombra simposiarca: tú decides cuánta agua lleva la crátera.',mix,()=>ask('¿De qué hablas?',top,()=>lirSong(ro,(p,o)=>{s+=p;log+='<li>'+o[0]+' — <span class="muted">'+(p===2?'bien elegido':p===1?'pasable':'mala idea')+'</span></li>';j.ban=d;
    let met=[];try{met=NPCS.filter(n=>!(state.seen||{})['m:'+n.id]).slice(0,3);for(const n of met)state.seen['m:'+n.id]=1;}catch(e){}
    if(s>=5){cyPay(2,'El anfitrión está contento');try{qAdd('ar',1,'Has sido un buen invitado');}catch(e){}}else if(s>=3){try{qAdd('lo',1,'Has conversado bien');}catch(e){}}
    save();jmDlg('🍷','','Fin del banquete','<p>'+(s>=5?'«Vuelve cuando quieras.»':s>=3?'Una noche agradable.':'Te despiden con cortesía, y poco más.')+'</p><ul>'+log+'</ul>'+(met.length?'<p>Has conocido a '+met.map(n=>n.name).join(', ')+' (cuentan para tu álbum de Retratos).</p>':'')+(ro?'':'<p class="muted">Las mujeres de la familia no asistían al banquete: solo hombres, y si había mujeres eran músicas o heteras.</p>'),[['Seguir',()=>{}]]);})));}
// ---------- J5: cuatro juicios
const J5={atenas:[{id:'lis24',at:['bouleuterion','agora'],t:'El inválido y su pensión (Lisias 24)',
  c:'Un artesano con una pierna mala cobra del Estado una pensión de un óbolo al día. Alguien lo acusa ante el Consejo: dice que monta a caballo, que tiene un taller con clientes y que no es pobre.',
  a:[['La acusación','Si puede montar a caballo, puede trabajar. El dinero de la ciudad no es para quien no lo necesita.'],['El acusado','Monto a caballo porque no puedo andar lejos; si fuera rico iría en una silla de montar buena, no en caballos prestados. Mi oficio apenas me da para vivir.']],
  v:'No sabemos qué votó el Consejo; solo se conserva el discurso de defensa, escrito por Lisias para el acusado.',
  q:['¿Quién examinaba cada año a los inválidos que cobraban pensión?',[['El Consejo de los Quinientos',1],['El arconte rey',0],['La Asamblea a mano alzada',0]],'Lo dice Aristóteles, Constitución de los atenienses 49.4: el Consejo examina a los inválidos; para cobrar había que tener menos de tres minas.']},
 {id:'lis7',at:['areopago'],t:'El tocón del olivo sagrado (Lisias 7)',
  c:'Un propietario está acusado de haber arrancado de su finca el tocón de un olivo sagrado de Atenea (una morías), rodeado por un cercado. Es un delito contra la diosa.',
  a:[['La acusación','Un testigo dice que lo vio arrancar el tocón y cargarlo en un carro.'],['El acusado','Cuando compré la finca ya no había ni olivo ni tocón: los inspectores del Areópago la visitaban cada año y nunca dijeron nada. Mis esclavos pueden declarar, y el acusador no ha querido interrogarlos.']],
  v:'No sabemos el veredicto. El castigo podía ser el destierro y la confiscación de los bienes.',
  q:['¿Qué tribunal juzgaba los delitos contra los olivos sagrados?',[['El Areópago',1],['La Heliea',0],['Los Once',0]],'El Areópago vigilaba los olivos sagrados (Lisias 7.22-25; Aristóteles, Constitución de los atenienses 60.2).']}],
 roma:[{id:'pauper',at:['ro_basilica_julia'],t:'El buey que rompió el carro',
  c:'El buey de Cayo se escapó y destrozó el carro de Lucio. Lucio pide que Cayo pague el daño. Cayo dice que el buey se espantó solo.',
  a:[['Lucio','El animal es suyo, el daño es mío: que pague.'],['Cayo','Yo no le hice nada: fue el buey. Que se quede el buey si quiere.']],
  v:'La ley de las Doce Tablas daba al dueño dos salidas: pagar el daño o entregar el animal (la «entrega noxal»). Cayo puede elegir.',
  q:['Según las Doce Tablas, ¿qué puede hacer el dueño de un animal que causa un daño?',[['Pagar el daño o entregar el animal',1],['Nada: el animal no tiene culpa',0],['Ir a la cárcel',0]],'Es la acción por «pauperies» (daño causado por un cuadrúpedo): Digesto 9.1.1, que cita las Doce Tablas.']},
 {id:'fines',at:['ro_basilica_julia'],t:'La linde entre dos fincas',
  c:'Dos vecinos de la Sabina discuten dónde acaba cada finca. Uno ha arado la franja que hay entre los mojones.',
  a:[['El que aró','La tierra estaba sin cultivar desde hace años: la he usado tanto tiempo que ya es mía.'],['El vecino','Esa franja no es de nadie: es el camino que separa las fincas.']],
  v:'El juez nombra agrimensores para medir y fijar la linde (la «acción para regular los límites»).',
  q:['¿Cuánto mide la franja entre fincas que nadie puede hacer suya por el uso?',[['Cinco pies',1],['Cincuenta pies',0],['Un pie',0]],'Cicerón, Sobre las leyes I 55: las Doce Tablas no permiten adquirir por el uso la franja de cinco pies entre fincas.']}]};
function j5Open(c){const j=j10z();jmDlg('⚖','',c.t,'<p>'+c.c+'</p>'+c.a.map(a=>'<p><b>'+a[0]+':</b> «'+a[1]+'»</p>').join('')+'<p>¿Qué votas?</p>',[['A favor de la acusación',()=>v(0)],['A favor del acusado',()=>v(1)]]);
  const v=k=>jmDlg('⚖','',c.t,'<p>Has votado '+(k?'a favor del acusado':'a favor de la acusación')+'.</p><p>'+c.v+'</p><p><b>Pregunta:</b> '+c.q[0]+'</p>',c.q[1].map(o=>[o[0],()=>{
    const ok=o[1]===1;if(ok&&!j.tri[c.id]){j.tri[c.id]=1;cyPay(2,'Conoces la ley');try{qAdd('lo',1,'Has razonado como un juez');}catch(e){}}save();jmDlg('⚖','',ok?'¡Bien!':'No exactamente','<p>'+c.q[2]+'</p>',[['Seguir',()=>{}]]);}]));}
// ---------- J6: percances del viaje
const J6=[{t:'Tormenta',e:'tempestad',g:'⛈',h:(ro)=>'A medio camino se levanta un viento del norte. El patrón '+(ro?'promete a Neptuno':'promete a Poseidón')+' una ofrenda si llegáis a puerto. Hesíodo ya aconsejaba navegar solo en los cincuenta días después del solsticio de verano (Trabajos 663-665).',o:[['Rezar con la tripulación',(j)=>{try{qAdd('eu',1,'Has hecho un voto en el mar');}catch(e){}return 'Llegáis empapados pero enteros.';}],['Ayudar a achicar agua',(j)=>{try{qAdd('ar',1,'Has ayudado en la tormenta');}catch(e){}return 'Te duelen los brazos, pero el patrón te da las gracias.';}]]},
 {t:'La aduana',e:'aduana',g:'🛃',h:(ro)=>ro?'En el puerto, el recaudador del portorium (el impuesto de aduanas; en muchas provincias, el 2,5 %) revisa tu equipaje.':'En el puerto, los recaudadores de la pentecosté (el 2 % de las mercancías que entran y salen) revisan tu equipaje (Andócides 1.133).',o:[['Declarar lo que llevas',(j)=>{if((state.obols||0)>0){state.obols--;updateStats();}return 'Pagas 1 '+(jpRO()?'sestercio':'óbolo')+' y sigues.';}],['Decir que todo es para uso propio',(j)=>{try{qAdd('lo',1,'Conoces las aduanas');}catch(e){}return 'Es verdad: el equipaje personal no paga. Te dejan pasar.';}]]},
 {t:'Un peregrino',e:'pan',g:'🧳',h:(ro)=>'Un peregrino va a cumplir una promesa a un santuario y te pide algo de comer.',o:[['Compartir tu pan',(j)=>{try{qAdd('eu',1,'Has sido hospitalario');}catch(e){}return 'Te bendice en nombre de '+(jpRO()?'Júpiter Hospitalario':'Zeus Xenios')+', protector de los viajeros.';}],['Seguir tu camino',(j)=>'Se queda mirándote.']]},
 {t:'El vendedor de mapas',e:'mapa',g:'🗺',h:(ro)=>'Un hombre te ofrece «el mapa del tesoro de un rey antiguo» por 5 monedas.',o:[['Comprarlo',(j)=>{if((state.obols||0)>=5){state.obols-=5;updateStats();}return 'Es un trozo de papiro con garabatos. Te han timado.';}],['Reírte y no comprar',(j)=>{try{qAdd('lo',1,'No te dejas timar');}catch(e){}return 'Se va a buscar a otro.';}]]},
 {t:'Rumor de piratas',e:'puerto',g:'⛵',h:(ro)=>ro?'En el muelle se cuenta que hay piratas en la costa de Cilicia. Pero desde Pompeyo (67 a.C.) el mar está mucho más tranquilo.':'En el muelle se dice que hay barcos piratas cerca de Egina. En estos años de guerra, Egina ataca a los barcos atenienses (Jenofonte, Helénicas V 1).',o:[['Esperar al convoy de mañana',(j)=>{try{qAdd('so',1,'Has sido prudente');}catch(e){}return 'Mejor ir con más barcos.';}],['Fiarte del patrón',(j)=>'El patrón conoce la costa. No pasa nada.']]},
 {t:'La mula coja',e:'mula',g:'🐴',h:(ro)=>'Tu mula de carga cojea: se le ha clavado una piedra en el casco.',o:[['Quitársela con cuidado',(j)=>{try{qAdd('ar',1,'Has cuidado a tu animal');}catch(e){}return 'La mula sigue tan contenta.';}],['Alquilar otra (2 monedas)',(j)=>{if((state.obols||0)>=2){state.obols-=2;updateStats();}return 'Sigues con una mula nueva.';}]]},
 {t:'La posada',e:'posada',g:'🏚',h:(ro)=>'Pasas la noche en una posada del camino. Horacio se queja de una así: agua mala, mosquitos, ranas y un posadero que casi quema la casa al asar unos tordos (Sátiras I 5).',o:[['Dormir igualmente',(j)=>'Duermes poco, pero duermes.'],['Charlar con los otros viajeros',(j)=>{try{qAdd('lo',1,'Has escuchado historias del camino');}catch(e){}return 'Te cuentan noticias de medio mundo.';}]]}];
function j6Fire(I){const j=j10z(),d=state.day||1;if(j.inc===d||j10Rnd(d+(I&&I.id||'')+'inc')>0.4)return;j.inc=d;save();const ro=jpRO();
  const E=J6[Math.floor(j10Rnd(d+'e'+(I&&I.id||''))*J6.length)];setTimeout(()=>{if(ui!=='play')return;ctlCon(E.e,()=>jmDlg(E.g,'',E.t,'<p>'+E.h(ro)+'</p>',E.o.map(o=>[o[0],()=>{const r=o[1](j);save();jmSay('<p>'+r+'</p>');}])));},2500);}
// ---------- J7: día de fiesta
function j7Today(){try{const f=festOfDay(state.day||1);if(!f||typeof f.at!=='string'||f.at.indexOf('place:')!==0)return null;const p=j10Pl(f.at.slice(6));return p?{f,p}:null;}catch(e){return null;}}
const J7={g:null,day:0};
function j7Build(){const T=j7Today(),d=state.day||1;if(J7.day===d&&J7.g)return;if(J7.g){scene.remove(J7.g);J7.g=null;}J7.day=d;if(!T)return;
  const g=new THREE.Group(),cols=['#3f7a2e','#c9a227','#b8452a','#e8e0c8'];const R=7;for(let i=0;i<10;i++){const a=i/10*Math.PI*2,x=T.p.x+Math.cos(a)*R,z=T.p.z+Math.sin(a)*R;
    const post=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,2.6,5),lam('#8a6a44'));post.position.set(x,floorAt(x,z)+1.3,z);g.add(post);
    const gar=new THREE.Mesh(new THREE.TorusGeometry(0.35,0.08,5,10),lam(cols[i%4]));gar.position.set(x,floorAt(x,z)+2.45,z);gar.rotation.y=a;g.add(gar);}
  g.userData.noInst=1;scene.add(g);J7.g=g;}
function j7Open(){const T=j7Today();if(!T)return;const j=j10z(),d=state.day||1;if(j.fest[d])return jmSay('<p>Ya has llevado tus ofrendas a '+T.f.title+'. ¡Buena fiesta!</p>');
  if((j.of||0)<3)return jmSay('<p>Hoy es <b>'+T.f.title+'</b>. Los fieles llevan ofrendas: te faltan '+(3-(j.of||0))+'. Las venden en el puesto de ofrendas del '+(jpRO()?'mercado (macellum)':'Ágora')+'.</p>');
  j.of-=3;j.fest[d]=1;save();try{qAdd('eu',2,'Has celebrado '+T.f.title);}catch(e){}cyPay(1,'Ofrendas en '+T.f.title);}
// ---------- J8: comparador de versiones
const J8={orestes:['En la versión de Eurípides, ¿qué hace Orestes después del juicio?',[['Va a la tierra de los tauros a por una estatua de Ártemis',1],['Se queda a vivir en Atenas, en paz',0]]],
 piton:['¿Quién es «Pitón» para Éforo?',[['Un hombre cruel al que llamaban Dragón',1],['Una serpiente gigante',0]]],
 caballo_troya:['¿Qué piensa Pausanias del caballo de madera?',[['Que era una máquina para romper la muralla',1],['Que era un regalo de los dioses',0]]],
 centauros:['Según Paléfato, ¿qué eran los centauros?',[['Jóvenes que aprendieron a montar a caballo',1],['Hijos de una nube',0]]],
 deucalion:['En la versión de Luciano, ¿cómo se llama el que se salva del diluvio?',[['Deucalión, que sube animales al arca de dos en dos',1],['Noé, como en la Biblia',0]]],
 h_hidra:['Según Paléfato, ¿qué era la Hidra?',[['Una fortaleza defendida por cincuenta arqueros',1],['Un monstruo de muchas cabezas',0]]],
 romulo_remo:['En la versión de Promatión, ¿quién engendra a los gemelos?',[['Una aparición en el hogar del rey, unida a una esclava',1],['Marte, unido a Rea Silvia',0]]],
 sabinas:['Para Propercio, ¿por qué traiciona Tarpeya a Roma?',[['Por amor al rey enemigo, Tito Tacio',1],['Por los brazaletes de oro de los sabinos',0]]],
 sibila:['En Ovidio, ¿qué pidió la Sibila a Apolo?',[['Tantos años de vida como granos de polvo',1],['Ser una diosa',0]]],
 dido_eneas:['¿Qué le pasa a Ana, la hermana de Dido, en los Fastos?',[['Naufraga en el Lacio y se convierte en ninfa de un río',1],['Muere en Cartago con Dido',0]]],
 r_europa:['¿Quién cuenta el rapto de Europa en Luciano?',[['Dos vientos que charlan',1],['Europa misma, ya en Creta',0]]],
 h_gerion:['Para los historiadores, ¿qué era Gerión?',[['Tres hermanos con tres ejércitos',1],['Un gigante de tres cuerpos',0]]]};
function j8Ask(D){const j=j10z(),b=D.dv&&D.dv.base,Q=J8[b];if(!Q||j.cmp[D.id])return;const L=Q[1].slice().sort((a,c)=>j10Rnd(D.id+a[0])-j10Rnd(D.id+c[0]));
  jmDlg('📜','','Dos versiones de un mito','<p>Acabas de soñar «'+D.name+'». '+Q[0]+'</p>',L.map(o=>[o[0],()=>{j.cmp[D.id]=o[1]?1:-1;if(o[1]){cyPay(1,'Distingues las versiones');try{qAdd('so',1,'Comparas autores');}catch(e){}}save();
    jmSay('<p>'+(o[1]?'¡Exacto! ':'No: esa es la versión de antes. ')+'Un mismo mito cambia según quién lo cuenta y para qué. Comparar versiones es lo que hacen los historiadores (Heródoto ya lo hacía, II 112-120, con Helena en Egipto).</p>');}]));}
{const f=epiEnd;epiEnd=function(c){const D=EPI.cur;const r=f.apply(this,arguments);try{if(D&&D.dv&&c!==false)setTimeout(()=>{if(ui==='play')j8Ask(D);else setTimeout(()=>{if(ui==='play')j8Ask(D);},4000);},3500);}catch(e){}return r;};}
// ---------- J9: encargos de los dioses
function j9Gods(){try{return fgGods().filter(G=>fgHas(G.k));}catch(e){return [];}}
function j9Place(G){let L=PLACES.filter(p=>p.x<8000&&p.name&&G.re.test(p.name+' '+(p.sub||'')));if(!L.length)return null;const T=L.filter(p=>/templo|santuario|altar|\bara\b|aedes|capilla|recinto sagrado|fuente sagrada/i.test(p.name+' '+(p.sub||'')));if(T.length)L=T;return L[Math.floor(j10Rnd((state.day||1)+G.k)*L.length)];}
function j9Need(){const j=j10z(),d=state.day||1;if(j.req&&j.req.d===d)return j.req;const G=j9Gods().filter(G=>!j.rq[G.k+':'+d]);if(!G.length)return null;const O=G.slice().sort((a,b)=>j10Rnd(d+'g'+a.k)-j10Rnd(d+'g'+b.k));let g=null,p=null;for(const x of O){p=j9Place(x);if(p){g=x;break;}}if(!p)return null;
  j.req={k:g.k,n:g.n,pid:p.id,pn:p.name,d,done:0};save();return j.req;}
function j9Tick(){if(ui!=='play'||player.x>8000)return;const j=j10z(),R=j.req;if(!R||R.done||R.d!==(state.day||1))return;const p=j10Pl(R.pid);if(!p||Math.hypot(player.x-p.x,player.z-p.z)>10)return;
  if((j.of||0)<1){if(!R.warn){R.warn=1;toast('<span class="label">Encargo de '+R.n+'</span><br>Estás en el sitio, pero no llevas ofrendas. Cómpralas en el puesto de ofrendas.');}return;}
  j.of--;R.done=1;j.rq[R.k+':'+R.d]=1;j.fav=R.d;save();try{qAdd('eu',1,'Has cumplido el encargo de '+R.n);sfxCoin();}catch(e){}
  toast('<span class="label">Encargo de '+R.n+'</span><br>Dejas la ofrenda en '+R.pn+'. Hoy cada pago que recibas lleva una moneda más.');}
{const f=cyPay;cyPay=function(n,why){try{const j=j10z();if(n>0&&j.fav===(state.day||1))n=n+1;}catch(e){}return f.call(this,n,why);};}
// ---------- J10: acertijos del explorador
const J10={atenas:[['fuente','Donde las muchachas llenan los cántaros con agua que mana de bocas de león.'],['erecteion','Donde un tridente dejó su marca en la roca y crece el olivo de la diosa.'],['kleroterion','Una piedra con ranuras donde cada ciudadano mete su ficha para que la suerte elija a los jueces.'],
  ['simon','El taller de un zapatero donde Sócrates venía a charlar.'],['ceca','Donde se acuñan las lechuzas de plata.'],['areopago','Una colina de roca donde se juzgaban los crímenes de sangre.'],['pan','Una cueva de un dios con patas de cabra, bajo la Acrópolis.'],
  ['poikile','Un pórtico con cuadros de la batalla de Maratón.'],['hefestion','El templo del dios cojo que trabaja en la fragua, encima del Ágora.']],
 roma:[['ro_curtius','Un hoyo en el Foro donde, según la leyenda, un jinete se lanzó para salvar a Roma.'],['ro_lapis','Una piedra negra en el suelo del Foro que marca un lugar muy antiguo y sagrado.'],['ro_lupercal','La cueva donde la loba amamantó a los gemelos.'],
  ['ro_saturno','El templo que guarda el tesoro del Estado (el erario).'],['ro_rostrales','La tribuna adornada con espolones de barcos.'],['ro_piramide','Una tumba en forma de pirámide junto a la muralla.'],['ro_obelisco','Una aguja de piedra traída de Egipto.'],['ro_isla','Una isla con forma de barco en medio del Tíber.']]};
function j10List(){return (J10[jpRO()?'roma':'atenas']).filter(r=>j10Pl(r[0]));}
function j10Board(){const j=j10z(),L=j10List(),open=L.filter(r=>!j.rid[r[0]]);let h='<p>Un tablón con pistas. Elige una y ve al sitio: cuando estés cerca, se resuelve sola. Recompensa: 2 '+j10Mon()+'.</p><p>Resueltos: '+(L.length-open.length)+' / '+L.length+'</p>';
  if(j.rcur&&!j.rid[j.rcur])h+='<p><b>Ahora buscas:</b> '+(L.find(r=>r[0]===j.rcur)||['',''])[1]+'</p>';
  if(!open.length)return jmSay(h+'<p>¡Los has resuelto todos!</p>');
  jmDlg('🧭','','Acertijos del explorador',h,open.slice(0,3).map(r=>[r[1].slice(0,60)+(r[1].length>60?'…':''),()=>{j.rcur=r[0];save();toast('<span class="label">Acertijo</span><br>'+r[1]);}]).concat([['Cerrar',()=>{}]]));}
function j10Tick(){if(ui!=='play'||player.x>8000)return;const j=j10z();if(!j.rcur||j.rid[j.rcur])return;const p=j10Pl(j.rcur);if(!p||Math.hypot(player.x-p.x,player.z-p.z)>20)return;
  j.rid[j.rcur]=1;const r=j10List().find(q=>q[0]===j.rcur);j.rcur=null;save();cyPay(2,'Acertijo resuelto: '+p.name);try{qAdd('so',1,'Has resuelto un acertijo');}catch(e){}}
// ---------- J1: diario (Metas) y aviso al llegar
{const f=metActions;metActions=function(){const A0=(()=>{try{return f.apply(this,arguments);}catch(e){return [];}})(),A=A0.slice();const ro=jpRO(),j=j10z(),d=state.day||1;
  try{const R=j9Need();if(R&&!R.done)A.push({v:2.7,t:'Encargo de '+R.n,s:'lleva una ofrenda a '+R.pn,hon:'+1 y su favor'});}catch(e){}
  try{const T=j7Today();if(T&&!j.fest[d])A.push({v:2.9,t:'Hoy es '+T.f.title,s:'lleva tres ofrendas a '+T.p.name,hon:'Eusébeia'});}catch(e){}
  try{const L=(EPI.spheres||[]).filter(s=>s.data&&s.data.dv&&s.mesh!==undefined&&!epiDone(s.data));const U=(typeof DV_EPS!=='undefined'?DV_EPS:[]).filter(e=>e.mode===MODE&&state.seen['dvu:'+e.id]&&!state.seen['dvr:'+e.id]);if(U.length)A.push({v:2.4,t:'Sueña otra versión de un mito',s:U.length+' esferas ámbar esperan',hon:'+3'});}catch(e){}
  try{const L=j10List().filter(r=>!j.rid[r[0]]);if(L.length)A.push({v:1.6,t:'Resuelve un acertijo del explorador',s:ro?'el tablón está junto al Miliario de Oro':'el tablón está junto a los Héroes Epónimos',hon:'+2'});}catch(e){}
  try{const z=albz();const n=Object.keys(z.done||{}).length;if(n<10)A.push({v:1.4,t:'Completa un álbum del coleccionista',s:n+' completados',hon:'recompensas'});}catch(e){}
  return A.sort((a,b)=>b.v-a.v).slice(0,3);};}
function j1Arrive(I){try{const S=(EPI.spheres||[]).filter(s=>s.data&&islandOf(s.x)===I&&!epiDone(s.data));const n=S.length;
  if(n)toast('<span class="label">Diario · '+(I.name||'')+'</span><br>Aquí quedan '+n+' esfera'+(n>1?'s':'')+' de sueño por vivir'+(S.some(s=>s.data.dv)?' (alguna ámbar)':'')+'.');}catch(e){}}
slowTick(()=>{if(typeof state==='undefined'||!state||ui==='start'||ui==='episode')return;const j=j10z();let I=null;try{I=islandOf(player.x);}catch(e){}const k=I?I.id||I.name:null;
  if(k!==j.lastI){const prev=j.lastI;j.lastI=k;save();if(I&&prev!==undefined){j1Arrive(I);j6Fire(I);}}
  try{j7Build();}catch(e){}j9Tick();j10Tick();},1000,'332-jugabilidad');
// ---------- objetos en los mapas
function j10Build(I){if(I)return;const ro=jpRO();
  let a=ro?j10At(['ro_macellum','ro_foro'],8,-6):j10At(['mercado','agora'],8,-6);if(a){jpPerson(a[0],a[1],ro?{tunic:'#8a6a44'}:{chiton:'#b89a6a',himation:'#5a6a3a',female:true},0);jpObj(a[0],a[1],j10Offerings,ro?'Incienso y ofrendas':'Ofrendas','regatea el precio',3);}
  a=ro?j10At(['ro_marcelo','ro_pompeyo'],10,10):j10At(['teatro'],0,24);if(a){jpPerson(a[0],a[1],ro?{tunic:'#6a2a5a'}:{chiton:'#d8c8a8',himation:'#6a3a5a',beard:true},0);jpObj(a[0],a[1],j3Open,ro?'El bailarín de pantomima':'El corego','prepara un espectáculo',3);}
  a=ro?j10At(['ro_carinas','ro_esquilino','ro_palatino'],12,8):j10At(['melite','areopago'],10,12);if(a){jpPerson(a[0],a[1],ro?{toga:true}:{chiton:'#e0d4b8',himation:'#7a2a2a',beard:true},0);jpObj(a[0],a[1],j4Open,'Un anfitrión','te invita a cenar',3);}
  for(const c of J5[ro?'roma':'atenas']){const b=j10At(c.at,c.id==='fines'?-8:6,c.id==='fines'?6:-8);if(b){jpPerson(b[0],b[1],ro?{toga:true}:{chiton:'#d8c8a8',himation:'#4a4a6a',beard:true},0);jpObj(b[0],b[1],()=>j5Open(c),c.t.split(' (')[0],'un juicio',3);}}
  a=ro?j10At(['ro_miliario','ro_rostrales'],-6,-6):j10At(['eponimos','agora'],8,10);if(a)jpObj(a[0],a[1],j10Board,'Tablón de acertijos','acertijos del explorador',2.6);
  try{const T=j7Today();if(T){const b=jpFree(T.p.x+5,T.p.z+5,1.2);jpObj(b[0],b[1],j7Open,'Ofrendas de la fiesta',T.f.title,3);}}catch(e){}}
{const f=jpBuild2;jpBuild2=function(I){const r=f.apply(this,arguments);try{j10Build(I);}catch(e){console.warn('j10',e);}return r;};}
function j10Report(){const j=j10z();return 'Jugabilidad 10: ofrendas '+(j.of||0)+' · encargo '+(j.req?j.req.n+'→'+j.req.pn+(j.req.done?' ✔':''):'-')+' · acertijos '+Object.keys(j.rid).length+'/'+j10List().length+' · juicios '+Object.keys(j.tri).length+' · comparador '+Object.keys(j.cmp).length+' · fiesta '+(((j7Today()||{}).f||{}).title||'-');}
