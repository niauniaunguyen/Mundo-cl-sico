// ============================================================ INFORME «DE BIEN A EXCELENTE», MEDIDA 8: VIAJES CON DECISIONES (23/12)  ·  ?vjd=0 lo apaga
// Hasta ahora viajar era pagar y esperar 3 segundos (016); al llegar, a veces un percance suelto (J6, 332). Ahora el viaje se decide:
//  · ANTES DE SALIR (al elegir destino en el puerto o con el arriero): cuándo partir (ya, o esperar a que el tiempo mejore: medio día),
//    qué llevar (provisiones, un regalo para quien te acoja, o una carta de recomendación si ya tienes un anfitrión) y con quién ir
//    (solo, o con una nave mercante / una caravana: más lento y más seguro). Cada opción explica por qué se hacía así.
//  · POR EL CAMINO: un incidente propio del mar o de la tierra cuyo desenlace depende de lo que preparaste («como esperaste…»,
//    «gracias a la carta…»), con decisión del jugador cuando no lo resolvió la preparación.
//  · Ese viaje no tiene además el percance de J6. Todo queda en el registro del docente (viaje_plan, viaje_incidente).
//  · «Viajar sin preparar» sale siempre; en Esc → Partida → «Preparar los viajes» se activa o se quita la pregunta.
const VJD={on:!/[?&]vjd=0/.test(location.search),go:false,cur:null,quiet:0,err:null};
function vjdz(){if(!state.vjd||typeof state.vjd!=='object')state.vjd={};const z=state.vjd;z.n=z.n||0;return z;}
function vjdRo(){return MODE==='roma';}
function vjdMon(n){return n+' '+(vjdRo()?(n===1?'sestercio':'sestercios'):(n===1?'óbolo':'óbolos'));}
function vjdHost(){try{const t=state.fx&&state.fx.tes;if(!t)return null;const k=Object.keys(t)[0];return k?t[k]:null;}catch(e){return null;}}
function vjdName(k){try{return landName(k);}catch(e){return k;}}
// ---------------------------------------------------------------- el plan
function vjdPlan(from,to,land){const ro=vjdRo(),z=vjdz(),P={from,to,land,wait:false,take:null,comp:false};let fare=0,days='';try{fare=fareOf(from,to,land);days=daysOf(from,to,land);}catch(e){}
  const H=vjdHost();const step=(k)=>{const B=$('dBody'),O=$('dOpts');O.innerHTML='';let n=1;const add=(t,f,c)=>{const b=document.createElement('button');if(c)b.className=c;b.innerHTML='<span class="n">'+(n++)+'</span><span>'+t+'</span>';b.onclick=f;O.appendChild(b);};
   const head='<p class="sub">'+(land?'Por tierra':'Por mar')+' a <b>'+vjdName(to)+'</b> · '+days+' · '+vjdMon(fare)+'</p>';
   if(k===1){B.innerHTML=head+'<p><b>¿Cuándo sales?</b></p><p>'+(land?'El arriero mira el cielo: «Si llueve, los caminos de tierra se vuelven barro y los ríos crecen».':'El patrón mira el cielo: «El viento está cambiando. Puedo zarpar ya, o esperar a mañana temprano».')+'</p><p class="sub">'+(land?(ro?'Las calzadas romanas están empedradas, pero los caminos secundarios y los vados no.':'En Grecia casi todos los caminos son de tierra; con lluvia, los carros se atascan.'):(ro?'Se navega de primavera a otoño; en invierno el mar está «cerrado» y casi nadie zarpa. Aun así, en primavera hay temporales.':'Hesíodo ya aconsejaba navegar solo en buena estación (Trabajos y días 663-665), y siempre de día y cerca de la costa.'))+'</p>';
     add('Salir ya',()=>{P.wait=false;step(2);});add('Esperar a que mejore el tiempo (medio día)',()=>{P.wait=true;step(2);});
     add('<span style="opacity:.75">Viajar sin preparar</span>',()=>{VJD.go=true;try{nlog('viaje_plan',from+'→'+to+' · sin preparar');sail(from,to,land);}finally{VJD.go=false;}});}
   else if(k===2){B.innerHTML=head+'<p><b>¿Qué llevas?</b> Solo te cabe una cosa más en el hatillo.</p>';
     add('Provisiones para el camino · '+vjdMon(1),()=>{P.take='prov';step(3);});
     add('Un regalo para quien te acoja · '+vjdMon(2)+' <span class="sub">('+(ro?'entre huéspedes se intercambiaban regalos: así se sellaba el hospitium':'el regalo al huésped, el xénion, sellaba la amistad entre extranjeros')+')</span>',()=>{P.take='regalo';step(3);});
     if(H)add('Una carta de recomendación de '+H.who+' <span class="sub">(tu anfitrión; '+(ro?'Cicerón dedicó un libro entero de sus cartas a recomendar amigos (Cartas a los familiares XIII)':'los extranjeros viajaban con cartas de sus huéspedes para ser bien recibidos')+')</span>',()=>{P.take='carta';step(3);});
     else add('<span style="opacity:.6">Una carta de recomendación (necesitas un anfitrión: consíguelo con tu paisano)</span>',()=>{});
     add('Nada más',()=>{P.take=null;step(3);});}
   else{B.innerHTML=head+'<p><b>¿Con quién viajas?</b></p><p class="sub">'+(land?'Los viajeros se juntaban en caravanas de mercaderes y arrieros: más lento, pero nadie se atreve con un grupo grande.':(ro?'Desde que Pompeyo limpió el mar de piratas (67 a.C.) se navega mucho más seguro, pero los barcos pequeños siguen yendo de puerto en puerto.':'En el Egeo de este siglo sigue habiendo piratas: los mercantes grandes navegan juntos y con marineros armados.'))+'</p>';
     add(land?'Solo, a tu paso':'En un barco pequeño, el primero que sale',()=>{P.comp=false;vjdGo(P);});add(land?'Con una caravana (más lento)':'En una nave mercante grande con otras (más lento)',()=>{P.comp=true;vjdGo(P);});}};
  vmS(land?'🛤':'⛵','Preparar el viaje',land?'antes de ponerte en camino':'antes de zarpar','',[]);step(1);}
function vjdGo(P){const z=vjdz(),ro=vjdRo();let cost=0;if(P.take==='prov')cost=1;if(P.take==='regalo')cost=2;
  if(cost&&(state.obols||0)<cost){toast('No tienes bastante para eso: viajas sin ello.');P.take=null;cost=0;}if(cost){state.obols-=cost;try{updateStats();}catch(e){}}
  if(P.wait)try{addHours(P.comp?8:6);}catch(e){}else if(P.comp)try{addHours(2);}catch(e){}
  z.n++;try{save();nlog('viaje_plan',P.from+'→'+P.to+' · '+(P.land?'tierra':'mar')+' · '+(P.wait?'espera':'ya')+' · '+(P.take||'nada')+' · '+(P.comp?'grupo':'solo'));}catch(e){}
  VJD.cur=P;closeDialog();VJD.go=true;try{sail(P.from,P.to,P.land);}finally{VJD.go=false;}
  const wait=()=>{if(ui==='play'){setTimeout(()=>vjdEvent(P),1200);return;}setTimeout(wait,500);};setTimeout(wait,1500);VJD.quiet=performance.now()+60000;}
// ---------------------------------------------------------------- los incidentes del camino
// cada uno: cond(P) -> si ya está resuelto por la preparación, texto; si no, opciones
const VJD_EV={
 mar:[
  {k:'temporal',t:'Temporal',g:'⛈',pre:P=>P.wait?'Como esperaste medio día, el temporal pasa antes de zarpar. Sales con el mar en calma y el patrón te mira con respeto: «Tú sabes de mar».':null,
   h:()=>'A medio camino se levanta un viento del norte y el barco empieza a cabecear. El patrón propone refugiarse en una cala.',
   o:[['Refugiarse en la cala (llegas más tarde)',()=>{addHours(6);return 'Pasáis la noche anclados en una cala. Al amanecer, el mar está en calma. Más vale llegar tarde que no llegar.';},'lo'],
      ['Seguir adelante',()=>{if(VJD.cur.take==='prov'){VJD.cur.take=null;return 'Llegáis empapados y mareados; las olas se llevan tus provisiones por la borda. Por suerte, nada más.';}const n=Math.min(2,state.obols||0);state.obols-=n;return 'Llegáis empapados; para aligerar el barco se tira carga al mar y te toca pagar tu parte: '+vjdMon(n)+'.';},'ar']]},
  {k:'nave',t:'Una nave sospechosa',g:'⛵',pre:P=>P.comp?'Una nave sin carga os sigue un rato, pero al ver que vais varios mercantes juntos, se aleja. Navegar en grupo era la mejor protección.':null,
   h:()=>vjdRo()?'Una nave ligera, sin carga, se acerca demasiado. El patrón recuerda que, aunque ya no hay grandes flotas piratas, algún ladrón de mar queda.':'Una nave ligera y rápida, sin carga, se acerca. El patrón palidece: piratas, seguramente de alguna isla.',
   o:[['Arrimarse a la costa y entrar en el puerto más cercano',()=>{addHours(4);return 'Os refugiáis bajo la protección de un puerto. La nave pasa de largo. Llegas tarde, pero con todo.';},'lo'],
      ['Ofrecerles algo para que os dejen en paz',()=>{const n=Math.min(3,state.obols||0);state.obols-=n;return 'Pagáis '+vjdMon(n)+' y la nave se va. Un precio por llegar tranquilo; muchos viajeros hacían lo mismo.';},'so']]},
  {k:'calma',t:'Calma chicha',g:'〰',pre:P=>P.take==='prov'?'El viento se para dos días enteros. Mientras los demás pasan hambre, tú compartes tus provisiones: ahora todo el barco te conoce.':null,
   h:()=>'El viento se para por completo y el barco no avanza. Se acaba la comida y el patrón vende pan a precio de oro.',
   o:[['Comprar pan caro ('+'2'+')',()=>{const n=Math.min(2,state.obols||0);state.obols-=n;return 'Pagas '+vjdMon(n)+' por un pan duro. Al tercer día vuelve el viento.';},'lo'],
      ['Ayunar y esperar',()=>{addHours(6);return 'Pasas hambre, pero llegas sin gastar. Los marineros te dan un trago de vino aguado por aguantar sin quejarte.';},'ar']]}],
 tierra:[
  {k:'rio',t:'El río ha crecido',g:'🌊',pre:P=>P.wait?'Como esperaste a que pasara la lluvia, el río ha bajado y el vado se cruza con el agua por las rodillas.':null,
   h:()=>'Ha llovido y el río baja crecido. El vado está cubierto; hay un barquero que cobra por cruzar.',
   o:[['Pagar al barquero ('+'1'+')',()=>{const n=Math.min(1,state.obols||0);state.obols-=n;return 'Cruzas en la barca por '+vjdMon(n)+'. Los barqueros de los vados hacían su agosto con cada crecida.';},'lo'],
      ['Esperar a que baje',()=>{addHours(8);return 'Esperas medio día en la orilla con otros viajeros. Al atardecer, el agua baja y cruzáis juntos.';},'so']]},
  {k:'paso',t:'Hombres en el paso',g:'⛰',pre:P=>P.comp?'En el paso del monte unos hombres miran la caravana desde las rocas, pero no se acercan: sois demasiados.':null,
   h:()=>'En un paso estrecho, unos hombres cortan el camino y piden un «peaje» que nadie ha mandado cobrar.',
   o:[['Pagar para pasar',()=>{const n=Math.min(2,state.obols||0);state.obols-=n;return 'Pagas '+vjdMon(n)+'. Lo cuentas en la siguiente posada y te dicen que pasa a menudo.';},'lo'],
      ['Dar la vuelta y tomar el camino largo',()=>{addHours(6);return 'Rodeas el monte por el camino del valle. Más largo, pero tranquilo.';},'ar']]},
  {k:'posada',t:'La posada',g:'🛏',pre:P=>P.take==='carta'?'En la posada enseñas la carta de tu anfitrión. El posadero lo conoce: te da la mejor cama y no te cobra.':null,
   h:()=>vjdRo()?'Al caer la noche llegas a una posada junto a la calzada. Tiene mala fama: chinches, vino aguado y un posadero que cobra de más.':'Al caer la noche llegas a una posada del camino. El dueño cobra caro y la cama es un jergón de paja.',
   o:[['Pagar y dormir bajo techo ('+'1'+')',()=>{const n=Math.min(1,state.obols||0);state.obols-=n;return 'Pagas '+vjdMon(n)+'. Duermes mal, pero seco.';},'lo'],
      ['Dormir al raso, envuelto en el manto',()=>{return 'Duermes bajo las estrellas, junto al fuego de unos arrieros que te cuentan historias del camino.';},'ar']]}]};
const VJD_ESC={temporal:'tempestad',nave:'piratas',calma:'calma',rio:'rio',paso:'bandidos',posada:'posada'};   // la escena del cartel (539)
function vjdEvent(P){if(!P||ui!=='play')return;const ro=vjdRo(),L=VJD_EV[P.land?'tierra':'mar'];let E=L[Math.floor(Math.random()*L.length)];
  // si alguna preparación resuelve un incidente, ese tiene más probabilidad de salir: que se vea que preparar sirve
  const solved=L.filter(e=>e.pre(P));if(solved.length&&Math.random()<0.6)E=solved[Math.floor(Math.random()*solved.length)];
  const pre=E.pre(P);let tail='';
  if(P.take==='regalo')tail='<p class="sub">Al llegar, entregas tu regalo a quien te acoge: '+(ro?'el hospitium queda sellado':'la xenía queda sellada')+'.</p>';
  if(pre){try{nlog('viaje_incidente',E.k+' · resuelto por la preparación');qAdd('lo',1,'Has preparado bien el viaje');}catch(e){}
    if(P.take==='regalo')try{qAdd('so',1,'Un buen huésped');}catch(e){}
    ctlCon(VJD_ESC[E.k],()=>jmDlg(E.g,'',E.t,'<p>'+pre+'</p>'+tail,[['Seguir',()=>{}]]));return;}
  ctlCon(VJD_ESC[E.k],()=>jmDlg(E.g,'',E.t,'<p>'+E.h()+'</p><p class="sub">'+vjdWhy(E,P)+'</p>',E.o.map(o=>[o[0],()=>{let r='';try{r=o[1]();if(o[2])qAdd(o[2],1,E.t);updateStats();save();nlog('viaje_incidente',E.k+' · '+o[0]);}catch(e){VJD.err=String(e).slice(0,80);}
    if(P.take==='regalo')try{qAdd('so',1,'Un buen huésped');}catch(e){}
    jmSay('<p>'+r+'</p>'+tail);}])));}
function vjdWhy(E,P){const m={temporal:'Si hubieras esperado medio día antes de zarpar, te lo habrías ahorrado.',nave:'Navegar con otras naves mercantes te habría protegido.',calma:'Con provisiones no dependerías del pan del patrón.',
  rio:'Esperar a que pasara la lluvia antes de salir te lo habría ahorrado.',paso:'Con una caravana nadie se habría atrevido.',posada:'Una carta de tu anfitrión abre muchas puertas.'};return m[E.k]||'';}
if(VJD.on){
  {const f=sail;sail=function(from,to,land){
    if(VJD.go||vjdz().off||ui!=='dialog'||(typeof storyOn==='function'&&storyOn())||(typeof CLASE!=='undefined'&&CLASE&&CLASE.on))return f.apply(this,arguments);
    try{vjdPlan(from,to,land);}catch(e){VJD.err=String(e).slice(0,80);return f.apply(this,arguments);}};}
  if(typeof j6Fire==='function'){const f=j6Fire;j6Fire=function(){if(performance.now()<VJD.quiet)return;return f.apply(this,arguments);};}
  {const f=gmDo;gmDo=function(k){if(k==='vjd'){const z=vjdz();z.off=!z.off;try{save();}catch(e){}toast('<span class="label">Preparar los viajes</span><br>'+(z.off?'Desactivado: viajarás sin preparar.':'Activado: antes de cada viaje decidirás cuándo salir, qué llevar y con quién ir.'));try{gmRender();}catch(e){}return;}return f.apply(this,arguments);};}}
function vjdLabel(){return 'Preparar los viajes: '+(state&&vjdz().off?'no':'sí');}
function vjdReport(){if(!VJD.on)return 'Viajes con decisiones: apagado (?vjd=0)';if(!state)return 'Viajes con decisiones: sin partida';const z=vjdz();return 'Viajes con decisiones: '+z.n+' viajes preparados'+(z.off?' (desactivado por el jugador)':'')+(VJD.err?' · error: '+VJD.err:'');}
