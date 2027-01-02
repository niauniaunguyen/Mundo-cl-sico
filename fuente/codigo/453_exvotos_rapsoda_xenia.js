// ============================================================ JUGABILIDAD T (19/12), 8-10: ¿QUIÉN LO DEDICÓ? · EL RAPSODA · LAZOS DE HOSPITALIDAD
//  (8) ¿QUIÉN LO DEDICÓ? (deducción a lo Return of the Obra Dinn; distinto de «¿quién es quién?» de 443). Cuatro ofrendas, cuatro
//      dedicantes y cuatro motivos; las pistas son trozos de las inscripciones y lo que cuentan las fuentes. Las respuestas se confirman
//      de dos en dos. Atenas, en la Acrópolis del 386 (solo lo levantado después de los persas: lo arcaico quedó enterrado en el 480):
//      la Atenea Lemnia (Pausanias I 28.2), la Atenea Higiea (Plutarco, Pericles 13.12-13; IG I³ 506), la estatua de Epicarino
//      (IG I³ 847; Pausanias I 23.9) y el caballo de bronce de Estrongílion (IG I³ 895; Pausanias I 23.8). Roma, en la isla Tiberina y
//      su barrio: exvoto anatómico, ara de los magistrados del barrio, placa V·S·L·M y la proa de piedra de la isla (Livio, Periocha
//      11; Ovidio, Metamorfosis XV 622-744); en Roma los nombres son inventados, los tipos de ofrenda son reales.
//  (9) EL RAPSODA (juegos de ritmo como Guitar Hero; distinto de remar al compás de 444: aquí se trata de la métrica). Las sílabas
//      llegan por la pista: F para las breves, J para las largas (o los botones). Atenas: Odisea I 1 y I 3. Roma: Ovidio,
//      Metamorfosis I 1, y Virgilio, Geórgicas I 1. Se ve el pie de cada sílaba (dáctilo — ∪ ∪, espondeo — —).
//  (10) LAZOS DE HOSPITALIDAD (las amistades de Stardew Valley). Un anfitrión en cada ciudad: un regalo al día (el que le gusta vale
//      el doble) y una pregunta sobre las normas de la hospitalidad. A los 4 puntos te da su mitad de la téssera (symbolon, tessera
//      hospitalis: Plauto, El cartaginés 1047-1052); a los 8, una carta de recomendación; a los 10, huésped de por vida.
// Prefijos exv, rap, xen. Partida en state.qj.hj_*.

// ---------------------------------------------------------------- (8) ¿quién lo dedicó?
const EXV={atenas:{who:['Teano','ayudante de la sacerdotisa de Atenea Polias (personaje inventado)'],at:['calcoteca','archaios'],
  intro:'«Mira cuántas ofrendas: estatuas, bronces, placas… Cada una dice quién la dedicó, pero las letras se borran y los visitantes lo confunden todo. Te leo los trozos que se conservan y lo que se cuenta de cada una; a ver si sabes emparejarlas».',
  O:[['Una Atenea de bronce de rostro bellísimo, obra de Fidias','Los colonos atenienses de la isla de Lemnos','Despedirse de la ciudad antes de partir a su nueva tierra'],
     ['Una Atenea de bronce con el título de «la que da salud», obra de Pirro','El pueblo de Atenas','Agradecer la curación de un obrero que cayó de los Propíleos'],
     ['La estatua de bronce de un hombre que corre, obra de Critio y Nesiotes','Epicarino, hijo de Ofelestes','Recordar su victoria en una carrera'],
     ['Un gran caballo de bronce con guerreros asomando por arriba, obra de Estrongílion','Queredemo, hijo de Evangelo, del demo de Kóile','Una ofrenda personal a la diosa, con su nombre y el de su padre en la base']],
  C:['La base del corredor conserva: «…NOS ANÉTHEKEN HO OPHELÉSTO…» («…no dedicó, el de Ofelestes»), con las firmas de dos escultores.',
     'Pausanias dice que la más bella de las obras de Fidias se llama «la Lemnia», por quienes la ofrecieron.',
     'Plutarco cuenta que, durante las obras de los Propíleos, el obrero más trabajador cayó desde lo alto; la diosa mostró en sueños a Pericles el remedio, y por eso se levantó su estatua.',
     'La base del caballo dice: «Queredemo, hijo de Evangelo, de Kóile, lo dedicó. Estrongílion lo hizo».',
     'La base de la Atenea «que da salud» no lleva nombre de persona: dice «Los atenienses a Atenea Higiea. Pirro lo hizo».',
     'Los que se iban a vivir a una isla lejana seguían siendo atenienses y querían dejar su ofrenda en la Acrópolis (es la explicación más aceptada de la Lemnia).'],
  src:'Pausanias I 23.8-9 y I 28.2; Plutarco, Pericles 13.12-13; bases conservadas IG I³ 506, 847 y 895. Las ofrendas arcaicas (las korai, el Moscóforo) no se ven en el 386: se enterraron tras el saqueo persa del 480.'},
 roma:{who:['Publio','guardián del santuario de Esculapio (personaje inventado)'],at:['ro_isla','pons_fabricio'],
  intro:'«En la isla se cumplen muchas promesas: quien se cura deja aquí su ofrenda. Pero también hay piedras del barrio y de la ciudad, y los visitantes lo mezclan todo. ¿Sabrías decir quién dejó cada cosa y por qué?»',
  O:[['Un pie de barro cocido, de tamaño natural','Sulpicia, una vecina del Trastíber','Agradecer la curación de una herida en el pie'],
     ['Un altar de mármol con los Lares de Augusto y cuatro nombres','Los cuatro magistrados del barrio, todos libertos','Celebrar el año de su cargo en el cruce de calles'],
     ['Una placa pequeña que termina en V·S·L·M','Gayo Licinio, marinero','Cumplir la promesa que hizo si volvía sano del mar'],
     ['La punta de la isla, revestida de piedra con forma de proa de barco','El Senado y el pueblo romano','Recordar la llegada de Esculapio en barco desde Epidauro, en el 291 a.C.']],
  C:['V·S·L·M quiere decir «votum solvit libens merito»: «cumplió su promesa de buen grado, como era debido».',
     'Los exvotos de barro con forma de pie, de mano, de ojo o de oreja enseñan qué parte del cuerpo se curó.',
     'Los magistrados de los barrios (vicomagistri) eran casi siempre libertos y cuidaban del altar de los Lares en el cruce.',
     'Cuenta Ovidio que la serpiente de Esculapio bajó del barco en esta isla; por eso la isla se adornó como una nave.',
     'Una obra que cambia la forma de la isla no la paga un particular: la decide la ciudad.',
     'La placa la dejó alguien que pasa la vida embarcado.'],
  src:'Livio, Periocha 11; Ovidio, Metamorfosis XV 622-744 (la llegada de Esculapio); exvotos anatómicos de terracota del santuario de la isla Tiberina; altares de los magistri vici dedicados a los Lares de Augusto (CIL VI). Los nombres de las personas son inventados.'}};
function exvD(){return EXV[hjRO()?'roma':'atenas'];}
function exvZ(){return hjz('exv',{done:0,best:0});}
function exvSetup(){const D=exvD();hjPerson(D.at,7,-9,w10Look(1,'#6a5a8a'),'qj:exv:x',D.who[0],D.who[1]);}
QJ.h.exv=function(){const D=exvD(),z=exvZ();hjSay('🏺',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">Resuelto '+z.done+' veces'+(z.best?' (mejor: '+z.best+' intentos)':'')+'.</p>',[['Emparejar las ofrendas',exvOpen,'quiz'],vmBye]);};
function exvOpen(){closeDialog();const D=exvD();hjBox('🏺 ¿Quién lo dedicó?',D.who[0],660);HJ.exv={A:{},lock:{},tries:0,dn:hjShuffle([0,1,2,3]),mo:hjShuffle([0,1,2,3]),msg:''};exvDraw();}
function exvDraw(){const S=HJ.exv,D=exvD();if(!S||!HJ.box)return;const sel=(i,k,L,list)=>'<select data-i="'+i+'" data-k="'+k+'" '+(S.lock[i]?'disabled':'')+' style="max-width:100%;font:inherit;font-size:.86rem"><option value="">— elige —</option>'+list.map(j=>'<option value="'+j+'"'+((S.A[i]||{})[k]===j?' selected':'')+'>'+L[j]+'</option>').join('')+'</select>';
  hjSet('<div style="font-size:.9rem;max-height:150px;overflow:auto;background:rgba(255,240,210,.06);padding:6px;border-radius:5px"><b>Pistas</b><ul style="margin:4px 0;padding-left:18px">'+D.C.map(c=>'<li>'+c+'</li>').join('')+'</ul></div>'+
    D.O.map((o,i)=>'<div style="margin:8px 0;padding:6px;border-radius:5px;background:'+(S.lock[i]?'rgba(90,150,70,.25)':'rgba(0,0,0,.12)')+'"><b>'+(i+1)+'. '+o[0]+'</b>'+(S.lock[i]?' ✔':'')+'<br>Quién: '+sel(i,'d',D.O.map(x=>x[1]),S.dn)+'<br>Por qué: '+sel(i,'m',D.O.map(x=>x[2]),S.mo)+'</div>').join('')+
    '<p class="sub">'+(S.msg||'Las respuestas se confirman de dos en dos: cuando tengas dos ofrendas bien (quién y por qué), quedan fijadas.')+'</p>',[['Comprobar',exvCheck],['Cerrar',hjClose]]);
  HJ.box.querySelectorAll('select').forEach(s=>s.onchange=()=>{const i=+s.dataset.i;S.A[i]=S.A[i]||{};S.A[i][s.dataset.k]=s.value===''?undefined:+s.value;});}
function exvCheck(){const S=HJ.exv,D=exvD();S.tries++;const good=[];for(let i=0;i<4;i++){if(S.lock[i])continue;const a=S.A[i]||{};if(a.d===i&&a.m===i)good.push(i);}
  const n=good.length-(good.length%2);for(let k=0;k<n;k++)S.lock[good[k]]=1;const L=Object.keys(S.lock).length;
  if(L>=4){const z=exvZ();z.done++;z.best=z.best?Math.min(z.best,S.tries):S.tries;W11.n.exv=(W11.n.exv||0)+1;hjP(S.tries<=3?4:2);hjQ('so',1,'leer las ofrendas');try{save();}catch(e){}
    hjSet('<p><b>¡Todas emparejadas en '+S.tries+' intentos!</b></p>'+D.O.map(o=>'<p>• <b>'+o[0]+'</b>: '+o[1]+'. '+o[2]+'.</p>').join('')+hjSrc(D.src),[['Cerrar',hjClose]]);return;}
  S.msg=n?'Bien: '+n+' más fijadas.':good.length?'Tienes una bien, pero se confirman de dos en dos.':'Ninguna nueva confirmada. Relee las pistas.';exvDraw();}

// ---------------------------------------------------------------- (9) el rapsoda
const RAP={atenas:{who:['Ion','rapsoda (se hace llamar como el del diálogo de Platón)'],at:['odeion','teatro'],
  intro:'«Recitar a Homero no es leer: el verso tiene su paso, como una danza. Larga, breve, breve; larga, larga… Seis pies por verso. Las sílabas te irán llegando: pulsa F en las breves y J en las largas, justo cuando lleguen a la raya».',
  V:[{t:'Ἄνδρα μοι ἔννεπε, Μοῦσα, πολύτροπον, ὃς μάλα πολλὰ',tr:'«Háblame, Musa, del hombre de muchos caminos, que muchísimo…» (Odisea I 1)',s:'Án|dra|moi|én|ne|pe|Mû|sa|po|lý|tro|pon|hos|má|la|pol|lá',q:'LSSLSSLSSLSSLSSLL'},
     {t:'πολλῶν δ᾽ ἀνθρώπων ἴδεν ἄστεα καὶ νόον ἔγνω',tr:'«…de muchos hombres vio las ciudades y conoció su manera de pensar» (Odisea I 3)',s:'pol|lôn|dan|thró|pon|í|den|ás|te|a|kai|nó|on|ég|no',q:'LLLLLSSLSSLSSLL'}],
  src:'Hexámetro dactílico: seis pies, dáctilos (— ∪ ∪) o espondeos (— —); el quinto suele ser dáctilo y el último tiene dos sílabas. En las Panateneas había concurso de rapsodas que recitaban a Homero por turnos (Platón, Ion 530a-b; [Platón], Hiparco 228b).'},
 roma:{who:['Lucio','lector y maestro de recitación (personaje inventado)'],at:['ro_marcelo','ro_grammaticus'],
  intro:'«Los versos latinos se miden como los griegos: sílabas largas y breves. Ovidio y Virgilio escriben en hexámetros, seis pies. Te los voy marcando: F para las breves, J para las largas, cuando lleguen a la raya».',
  V:[{t:'In nova fert animus mutatas dicere formas',tr:'«Mi ánimo me lleva a contar las formas cambiadas en cuerpos nuevos» (Ovidio, Metamorfosis I 1)',s:'In|no|va|fert|a|ni|mus|mu|ta|tas|di|ce|re|for|mas',q:'LSSLSSLLLLLSSLL'},
     {t:'Quid faciat laetas segetes, quo sidere terram',tr:'«Qué hace alegres las mieses, bajo qué estrella conviene voltear la tierra» (Virgilio, Geórgicas I 1)',s:'Quid|fa|ci|at|lae|tas|se|ge|tes|quo|si|de|re|ter|ram',q:'LSSLLLSSLLLSSLL'}],
  src:'Hexámetro dactílico latino: seis pies de dáctilos (— ∪ ∪) o espondeos (— —). Una sílaba es larga por naturaleza (vocal larga o diptongo) o por posición (vocal seguida de dos consonantes), como «fert» o «In nova».'}};
function rapD(){return RAP[hjRO()?'roma':'atenas'];}
function rapZ(){return hjz('rap',{best:{},n:0});}
function rapSetup(){const D=rapD();hjPerson(D.at,-8,-8,w10Look(0,'#7a3a3a'),'qj:rap:x',D.who[0],D.who[1]);}
QJ.h.rap=function(){const D=rapD(),z=rapZ();hjSay('🎵',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">'+D.V.map((v,i)=>'Verso '+(i+1)+': '+(z.best[i]!==undefined?z.best[i]+' %':'sin recitar')).join(' · ')+'.</p>',D.V.map((v,i)=>['Recitar el verso '+(i+1),()=>rapOpen(i),'quiz']).concat([vmBye]));};
function rapFeet(q){const f=[];let i=0,n=0;while(i<q.length){n++;if(n===6){f.push([i,q.length-i]);break;}if(q[i+1]==='S'){f.push([i,3]);i+=3;}else{f.push([i,2]);i+=2;}}return f;}
function rapOpen(vi){closeDialog();const D=rapD(),V=D.V[vi],syl=V.s.split('|'),q=V.q;hjBox('🎵 '+D.who[0],V.tr,620);const U=0.42;let t=1.6;const N=syl.map((s,i)=>{const o={s,q:q[i],t,hit:0};t+=q[i]==='L'?2*U:U;return o;});
  const feet=rapFeet(q),foot={};feet.forEach((f,k)=>{for(let j=0;j<f[1];j++)foot[f[0]+j]=[k,j===0];});
  HJ.rap={vi,V,N,feet,foot,t0:performance.now(),end:t+1,ok:0,bad:0,raf:0,done:false};
  hjSet('<p style="text-align:center;font:18px Georgia,serif">'+V.t+'</p><canvas id="rapC" width="580" height="150" style="width:100%;border-radius:6px;background:#1e1813"></canvas><div style="display:flex;justify-content:center;gap:12px;margin-top:6px"><button type="button" id="rapF" style="font-size:1.1rem;min-width:120px">F · breve ∪</button><button type="button" id="rapJ" style="font-size:1.1rem;min-width:120px">J · larga —</button></div>');
  HJ.box.querySelector('#rapF').onclick=()=>rapHit('S');HJ.box.querySelector('#rapJ').onclick=()=>rapHit('L');
  HJ.keys=e=>{if(e.code==='KeyF'){if(!e.repeat)rapHit('S');return true;}if(e.code==='KeyJ'){if(!e.repeat)rapHit('L');return true;}return false;};
  HJ.onClose=()=>{const S=HJ.rap;if(S)cancelAnimationFrame(S.raf);};const loop=()=>{const S=HJ.rap;if(!S||S.done||!HJ.box)return;rapPaint();if((performance.now()-S.t0)/1000>S.end){rapEnd();return;}S.raf=requestAnimationFrame(loop);};HJ.rap.raf=requestAnimationFrame(loop);}
function rapHit(k){const S=HJ.rap;if(!S||S.done)return;const now=(performance.now()-S.t0)/1000;let best=null,bd=0.22;for(const n of S.N){if(n.hit)continue;const d=Math.abs(n.t-now);if(d<bd){bd=d;best=n;}}
  if(!best){S.bad++;return;}best.hit=best.q===k?1:-1;if(best.hit>0){S.ok++;try{sfxTap();}catch(e){}}else S.bad++;}
function rapPaint(){const S=HJ.rap,cv=w11Cv('rapC');if(!cv)return;const c=cv.getContext('2d'),now=(performance.now()-S.t0)/1000,X=90,PX=150;c.fillStyle='#1e1813';c.fillRect(0,0,580,150);
  c.strokeStyle='#ffd070';c.lineWidth=2;c.beginPath();c.moveTo(X,10);c.lineTo(X,140);c.stroke();c.font='16px Georgia,serif';c.textAlign='center';
  for(const n of S.N){if(!n.hit&&now-n.t>0.22)n.hit=-2;const x=X+(n.t-now)*PX;if(x<-60||x>640)continue;const w=n.q==='L'?60:26,f=S.foot[S.N.indexOf(n)]||[0,false];
    c.fillStyle=n.hit===1?'#4a8a3a':n.hit<0?'#7a3a2a':(f[0]%2?'#5a4a6a':'#4a5a6a');c.fillRect(x-w/2,n.q==='L'?52:62,w,n.q==='L'?36:16);if(f[1]){c.fillStyle='#ffd070';c.fillRect(x-w/2,46,3,48);}
    c.fillStyle='#f1e8d8';c.fillText(n.s,x,118);c.fillStyle='rgba(241,232,216,.6)';c.fillText(n.q==='L'?'—':'∪',x,38);}
  c.textAlign='left';c.fillStyle='#d8c8a8';c.fillText('Aciertos: '+S.ok+' / '+S.N.length,10,20);}
function rapEnd(){const S=HJ.rap,D=rapD(),z=rapZ();S.done=true;const pc=Math.max(0,Math.round((S.ok-S.bad*0.25)/S.N.length*100));z.best[S.vi]=Math.max(z.best[S.vi]||0,pc);z.n++;W11.n.rap=(W11.n.rap||0)+1;if(pc>=80){hjP(2);hjQ('ar',1,'recitar con medida');}try{save();}catch(e){}
  const sc=S.feet.map(f=>S.V.q.substr(f[0],f[1]).split('').map(x=>x==='L'?'—':'∪').join(' ')).join(' | ');
  hjSet('<p><b>'+pc+' %</b> · '+S.ok+' sílabas a tiempo de '+S.N.length+'.</p><p>El esquema del verso: <b>'+sc+'</b></p><p class="sub">'+S.V.s.split('|').join('·')+'</p>'+hjSrc(D.src),[['Otra vez',()=>rapOpen(S.vi)],['Cerrar',hjClose]]);}

// ---------------------------------------------------------------- (10) lazos de hospitalidad
const XEN={atenas:{H:[['pireo',8,8,'Lampón','naviero del Pireo','miel'],['egina_puerto',6,-6,'Teógenes','comerciante de Egina','vaso'],['atenienses_delos',8,6,'Aristeo','guardián de los barcos sagrados en Delos','cera'],
       ['cadmea',8,-6,'Asopodoro','tebano, amigo de los atenienses','tinta'],['cnosos_ciudad',6,6,'Etearco','cretense de Cnosos','bronce']],tok:'symbolon',
  Q:[['Llegas cansado del viaje a casa de tu anfitrión. ¿Qué es lo correcto?',['Aceptar el baño y la comida antes de contar quién eres y a qué vienes','Explicarle enseguida tu nombre, tu familia y tu negocio','Pedirle dinero para el viaje de vuelta'],'En Homero, el anfitrión da de comer al forastero y solo después le pregunta quién es (Odisea I 123-124; III 69-70).'],
     ['Un desconocido llama a la puerta pidiendo techo. ¿Qué dice la costumbre?',['Recibirlo: los forasteros y los mendigos vienen de Zeus','Despedirlo: no se mete en casa a quien no se conoce','Mandarlo a la posada del puerto'],'«De Zeus vienen todos los forasteros y mendigos» (Odisea VI 207-208; XIV 57-58).'],
     ['¿Cuánto tiempo hay que retener a un huésped que quiere marcharse?',['Nada: hay que querer al huésped mientras está y ayudarle a irse cuando quiere','Al menos un mes, por educación','Hasta que pague lo que ha comido'],'«Hay que querer al huésped presente y despedir al que quiere irse» (Odisea XV 74).'],
     ['Al despediros, ¿qué se hace?',['Intercambiar regalos: el lazo pasa luego a los hijos','Nada, para no deberse nada','Firmar un contrato ante testigos'],'Glauco y Diomedes descubren que sus abuelos fueron huéspedes y renuevan el lazo con un regalo (Ilíada VI 215-231).'],
     ['¿Para qué sirve el symbolon, la tablilla partida?',['Cada uno guarda una mitad; si algún día alguien trae la otra, se reconoce el lazo','Es la llave de la casa de invitados','Es un recibo de lo que has pagado'],'Medea habla de «symbola» para que la reciban los huéspedes de Jasón (Eurípides, Medea 613); Platón compara a los enamorados con mitades de un symbolon (Banquete 191d).'],
     ['En una casa griega rica, ¿dónde duerme el huésped?',['En unas habitaciones aparte, con su propia entrada','En la habitación de las mujeres','En el patio, junto al pozo'],'Vitruvio (VI 7.4) describe las habitaciones de huéspedes de las casas griegas, a quienes el primer día se invita a cenar y luego se les mandan provisiones, los «xenia».']]},
 roma:{H:[['ro_emporio',8,8,'Quinto Aburio','mercader del Emporio','miel'],['neapolis',6,-6,'Dionisio','griego de Neápolis','vaso'],['brundisium',8,6,'Marco Petronio','armador de Brundisium','cera'],
       ['genua',6,6,'Lucio Valerio','comerciante de Genua','vidrio'],['comum',8,-6,'Cecilia','señora de Comum, vecina de la familia de Plinio','tinta']],tok:'symbolon',
  Q:[['¿Qué es una tessera hospitalis?',['Una pieza partida en dos: cada uno guarda su mitad como prueba del lazo','Una moneda para pagar la posada','Un sello del ejército'],'En El cartaginés de Plauto (1047-1052), un viajero encuentra a su huésped juntando las dos mitades de la téssera.'],
     ['¿Qué dios protege a los huéspedes?',['Júpiter Hospitalis','Mercurio, dios de los ladrones','Vulcano'],'Júpiter Hospitalis, el Zeus Xenios de los griegos, vela por quien recibe y por quien es recibido.'],
     ['Tu huésped llega de viaje. ¿Qué haces primero?',['Ofrecerle el baño y la cena','Preguntarle cuánto tiempo piensa quedarse','Enseñarle las cuentas de la casa'],'El baño y la cena eran lo primero que se ofrecía al viajero, como en la cena de Trimalción tras las termas (Petronio, Satiricón 26-27) y en Homero.'],
     ['¿Qué son los «xenia» que se mandan a los huéspedes?',['Regalos de comida y vino para su habitación','Las facturas del alojamiento','Las cartas de recomendación'],'Vitruvio VI 7.4; Marcial tituló «Xenia» su libro XIII, con poemitas para acompañar esos regalos.'],
     ['¿El lazo de hospitalidad termina cuando el huésped se va?',['No: dura toda la vida y lo heredan los hijos','Sí, en cuanto sale por la puerta','Dura un año exacto'],'Las téseras se guardaban y pasaban a los herederos: el lazo unía familias, no solo personas.'],
     ['¿Qué se espera del huésped?',['Que corresponda: un día te recibirá él en su casa','Que no vuelva nunca','Que pague por adelantado'],'La hospitalidad era recíproca: quien era recibido debía recibir a su vez.']]}};
function xenD(){return XEN[hjRO()?'roma':'atenas'];}
function xenZ(){return hjz('xen',{h:{},day:{}});}
const XENP={made:{}};
function xenEnsure(){if(W11_OFF||HJ_OFF||!state||!QJ.ready||typeof PLACES==='undefined')return;const D=xenD(),k=mirKey();
  D.H.forEach((h,i)=>{const key=k+i;if(XENP.made[key])return;const p=PLACES.find(q=>q.id===h[0]);if(!p||Math.hypot(p.x-player.x,p.z-player.z)>260)return;
    const P=hjPerson([h[0]],h[1],h[2],w10Look(h[3]==='Cecilia','#4a3a5a'),'qj:xen:'+i,h[3],h[4]);if(P)XENP.made[key]=1;});}
slowTick(()=>{try{xenEnsure();}catch(e){w11E(e);}},2000,'453-xen');
QJ.h.xen=function(a){const i=+a,D=xenD(),h=D.H[i];if(!h)return;const z=xenZ(),k=mirKey()+i,pts=z.h[k]||0,today=qjDay(),visited=z.day[k]===today;
  const hearts='♥'.repeat(Math.floor(pts/2))+(pts%2?'♡':'')+'·'.repeat(Math.max(0,5-Math.ceil(pts/2)));
  hjSay('🏠',h[3],h[4],'<p>'+(pts?'«¡Bienvenido de nuevo a mi casa!»':'«¿Un viajero? Pasa, pasa: en esta casa nadie se queda en la puerta».')+'</p><p class="sub">Lazo: '+hearts+' ('+pts+'/10)'+(pts>=4?' · tenéis cada uno media téssera':'')+(pts>=8?' · te escribió una carta de recomendación':'')+'.</p>',
    visited?[['Ya le visitaste hoy',()=>{closeDialog();toast('Vuelve otro día: no hay que abusar de la hospitalidad.');}],vmBye]:[['Hacerle una visita',()=>xenVisit(i),'quiz'],vmBye]);};
function xenVisit(i){closeDialog();const D=xenD(),h=D.H[i];hjBox('🏠 En casa de '+h[3],h[4],520);const Q=D.Q[Math.floor(Math.random()*D.Q.length)],o=hjShuffle([0,1,2]);
  hjSet('<p>'+Q[0]+'</p>',o.map(j=>[Q[1][j],()=>xenGift(i,j===0,Q)]));}
function xenGift(i,ok,Q){const D=xenD(),h=D.H[i],inv=w10Inv(),own=Object.keys(inv).filter(k=>inv[k]>0&&W10_IT[k]&&k!=='symbolon');
  const B=own.slice(0,8).map(k=>[w10Nm(k),()=>xenEnd(i,ok,Q,k)]);B.push(['Un ánfora de vino ('+qjCur(3)+')',()=>{if((state.obols||0)<3){toast('No te llega el dinero.');return;}qjPay(-3);xenEnd(i,ok,Q,'vino');}]);B.push(['Nada',()=>xenEnd(i,ok,Q,null)]);
  hjSet('<p>'+(ok?'<b>Bien hecho.</b> ':'<b>No era eso.</b> ')+Q[2]+'</p><p>¿Le llevas un regalo? Se nota más si es algo que le gusta.</p>',B);}
function xenEnd(i,ok,Q,gift){const D=xenD(),h=D.H[i],z=xenZ(),k=mirKey()+i,old=z.h[k]||0;let add=(ok?1:0)+(gift?(gift===h[5]?2:1):0);if(gift&&gift!=='vino')w10Add(gift,-1);
  const pts=Math.min(10,old+add);z.h[k]=pts;z.day[k]=qjDay();W11.n.xen=(W11.n.xen||0)+1;const L=[];
  if(gift===h[5])L.push('«¡'+w10Nm(gift).replace(/^\S+\s/,'')+'! ¿Cómo sabías que me encanta?»');else if(gift)L.push('«Muy amable, gracias».');
  if(old<4&&pts>=4){w10Add('symbolon',1);L.push('Parte en dos una tablilla de hueso y te da una mitad: <b>'+w10Nm('symbolon')+'</b>. «Si algún día alguien de mi familia te enseña la otra mitad, recíbelo como a mí».');hjQ('eu',1,'un lazo de hospitalidad');}
  if(old<8&&pts>=8){hjP(6);L.push('Te escribe una carta de recomendación para sus amigos de otras ciudades (y te da algo para el viaje).');hjQ('kl',1,'buen huésped');}
  if(old<10&&pts>=10){hjQ('kl',2,'huésped de por vida');L.push('<b>Ya sois huéspedes de por vida:</b> el lazo pasará a vuestros hijos.');}
  try{save();}catch(e){}hjSet('<p>'+(L.join(' ')||'Pasáis la tarde charlando.')+'</p><p class="sub">Lazo con '+h[3]+': '+pts+'/10'+(add?' (+'+add+')':'')+'.</p>',[['Cerrar',hjClose]]);}

QJ_SETUP.push(['w11c',()=>{if(W11_OFF||HJ_OFF)return;for(const f of[exvSetup,rapSetup])try{f();}catch(e){w11E(e);}XENP.made={};}]);
function w11Report3(){if(W11_OFF||HJ_OFF)return 'Jugabilidad T (8-10): apagada';const e=exvZ(),r=rapZ(),x=xenZ();const L=Object.values(x.h);
  return 'Jugabilidad T (8-10): ofrendas resueltas '+e.done+' · versos recitados '+r.n+' · anfitriones '+L.length+' (lazo máximo '+(L.length?Math.max(...L):0)+'/10) · personas de anfitrión creadas '+Object.keys(XENP.made).length;}
