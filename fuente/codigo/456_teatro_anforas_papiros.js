// ============================================================ JUGABILIDAD U (19/12), 8-10: ESCRIBIR UNA OBRA · SELLOS DE ÁNFORA · PAPIROS ROTOS
//  (8) ESCRIBIR UNA OBRA. Atenas: ordenas las partes de una tragedia (prólogo, párodos, episodios, estásimos, éxodo: Aristóteles,
//      Poética 12, 1452b) y eliges cómo dar la vuelta a la historia (peripecia y reconocimiento, Poética 11). Roma: un viejo autor te
//      corrige una comedia con las reglas del Arte poética de Horacio (cinco actos, nada de dioses de tramoya sin necesidad, no más de
//      tres actores hablando, lo terrible contado y no mostrado, empezar en mitad de la historia). El público del ensayo reacciona.
//  (9) SELLOS DE ÁNFORA. En el puerto, un aduanero te enseña a saber de dónde viene cada ánfora por su forma y su sello. Atenas: Tasos,
//      Quíos, Mende y Corinto (V. Grace, Amphoras and the Ancient Wine Trade). Roma: Dressel 20 (aceite de la Bética, la del monte
//      Testaccio), Dressel 2-4 (vino), Dressel 7-11 (salazones de la Bética) y Gauloise 4 (vino de la Galia).
// (10) PAPIROS ROTOS. Un bibliotecario recupera rollos dañados: encajas los trozos de un verso por el corte y por el sentido y luego
//      dices de qué obra es (como los papirólogos con los rollos de Oxirrinco). Atenas, en griego: Ilíada, Hesíodo, Safo, Píndaro.
//      Roma, en latín: Ennio, Lucrecio, Catulo, Virgilio, Horacio.
// Prefijos obr, anf, pap. Se apaga con ?w12=0.

// ---------------------------------------------------------------- (8) escribir una obra
const OBR={atenas:{who:['Astidamante','poeta trágico joven'],at:['odeion','teatro'],
   intro:'«Quiero presentar una tragedia en las próximas Dionisias, pero el arconte solo da coro a tres poetas al año. Ayúdame a ordenar la obra como mandan los buenos: luego la ensayamos con unos amigos y vemos qué cara ponen».',
   parts:[['prologo','Prólogo','un personaje explica la situación antes de que entre el coro'],['parodos','Párodos','el coro entra cantando y bailando'],['ep1','Episodio 1','diálogo entre los actores'],
     ['st1','Estásimo 1','el coro canta quieto en la orquesta'],['ep2','Episodio 2','más diálogo: el conflicto crece'],['st2','Estásimo 2','el coro canta otra vez'],['exodo','Éxodo','la salida: el final y la salida del coro']],
   turn:[['Un mensajero llega con una noticia buena… que resulta ser la peor (peripecia), y en ese momento el héroe descubre quién es en realidad (reconocimiento)',3,'Lo mejor según Aristóteles: que el reconocimiento llegue a la vez que la peripecia, como en Edipo rey (Poética 11, 1452a).'],
     ['El héroe descubre quién es su hermana gracias a una señal (un mechón, una cicatriz), sin que cambie su suerte',1,'Reconocer por señales es «lo menos artístico» (Poética 16, 1454b).'],
     ['Un dios baja en la grúa y lo arregla todo',0,'Aristóteles critica que el desenlace venga de la máquina y no de la historia (Poética 15, 1454a-b).']],
   deco:'lira',src:'Aristóteles, Poética 11-12 y 15-16. Astidamante el Joven fue un trágico real que ganó en las Dionisias del 372 a.C.; aquí es solo un personaje.'},
 roma:{who:['Paconio','viejo autor de comedias (personaje inventado)'],at:['ro_marcelo','ro_grammaticus'],
   intro:'«Me han traído una comedia nueva para los juegos y está llena de errores. Horacio escribió unas reglas en su carta a los Pisones; ¿me ayudas a corregirla? Luego la leemos ante unos amigos».',
   Q:[['¿En cuántos actos la dividimos?',['En cinco: ni más ni menos','En tres, para que sea rápida','En siete, para que dure toda la tarde'],'«Que la obra no tenga menos ni más de cinco actos» (Horacio, Arte poética 189-190).'],
     ['Al final, el joven no sabe cómo casarse con la chica. ¿Qué hacemos?',['Que se resuelva por la propia historia: aparece su verdadero padre, que la reconoce','Que baje un dios en la grúa del teatro y lo arregle','Que se acabe sin más'],'«Que no intervenga un dios si el nudo no es digno de él» (Arte poética 191-192).'],
     ['En una escena hablan cinco personajes a la vez. ¿Lo dejamos?',['No: que no hablen más de tres','Sí, cuantos más mejor','Que hablen todos a la vez y el coro encima'],'«Que no se esfuerce en hablar un cuarto personaje» (Arte poética 192).'],
     ['En la tragedia que se representa dentro de la comedia, Medea mata a sus hijos. ¿Cómo lo hacemos?',['Que lo cuente un mensajero: no se muestra en escena','Que se vea con todo detalle','Que lo haga delante del público para que impresione'],'«Que Medea no despedace a sus hijos delante del pueblo»: lo terrible se cuenta, no se enseña (Arte poética 185).'],
     ['¿Por dónde empezamos la historia?',['En mitad de la acción, y luego se explica lo que pasó antes','Desde el nacimiento del protagonista','Desde el huevo de Leda, para que se entienda todo'],'Homero «arrastra al oyente al centro de la acción» y no empieza «por el huevo» (Arte poética 147-149).']],
   deco:'candelabro',src:'Horacio, Arte poética (Carta a los Pisones) 147-149, 185-192. En Roma las comedias se representaban en los juegos públicos.'}};
function obrD(){return OBR[hjRO()?'roma':'atenas'];}
function obrZ(){return hjz('obr',{best:0,done:0,n:0});}
function obrSetup(){const D=obrD();hjPerson(D.at,-6,-6,w10Look(0,'#6a3a3a'),'qj:obr:x',D.who[0],D.who[1]);}
QJ.h.obr=function(){const D=obrD(),z=obrZ();hjSay('🎭',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">Ensayos: '+z.n+' · mejor acogida: '+z.best+' de 10.</p>',[['Ponerse a escribir',()=>{closeDialog();hjRO()?obrRoma():obrAtenas();},'quiz'],vmBye]);};
function obrReact(sc,txt){const D=obrD(),z=obrZ();z.n++;W12.n.obr=(W12.n.obr||0)+1;if(sc>z.best)z.best=sc;let prize='';if(sc>=8&&!z.done){z.done=1;prize='<p>'+w12Deco(D.deco,8)+'</p>';hjQ('ar',2,'escribir una buena obra');}else if(sc>=6)hjQ('ar',1,'un buen ensayo');
  const face=sc>=9?'El público se pone en pie y aplaude. Alguien llora en la última fila.':sc>=6?'Aplauden con ganas, aunque algunos bostezan en la mitad.':sc>=3?'Murmullos: no acaban de entender la obra.':'Silbidos y alguna aceituna voladora. Mejor reescribirla.';
  try{save();}catch(e){}hjSet(txt+'<p><b>Ensayo:</b> '+face+' ('+sc+' de 10)</p>'+prize+hjSrc(D.src),[['Reescribir',()=>hjRO()?obrRoma():obrAtenas()],['Cerrar',hjClose]]);}
function obrAtenas(){const D=obrD(),S={seq:[],sh:hjShuffle(D.parts.map(p=>p[0]))};hjBox('🎭 Escribir una tragedia','ordena las partes de la obra',540);
  const draw=()=>{const done=S.seq.map(k=>D.parts.find(p=>p[0]===k)[1]).join(' → ')||'—';const left=S.sh.filter(k=>!S.seq.includes(k));
    if(!left.length)return turn();
    hjSet('<p><b>Tu obra:</b> '+done+'</p><p class="sub">Toca las partes en el orden en que se representan.</p>',left.map(k=>{const p=D.parts.find(q=>q[0]===k);return[p[1]+' <span style="opacity:.7;font-size:.8rem">('+p[2]+')</span>',()=>{S.seq.push(k);draw();}];}).concat([['Borrar',()=>{S.seq=[];draw();}]]));};
  const turn=()=>{hjSet('<p>Ahora, el momento clave: ¿cómo cambia la suerte del héroe?</p>',hjShuffle([0,1,2]).map(i=>[D.turn[i][0],()=>{const good=D.parts.map(p=>p[0]);let ok=0;S.seq.forEach((k,j)=>{if(k===good[j])ok++;});
    const sc=Math.round(ok/good.length*7)+D.turn[i][1];
    obrReact(sc,'<p>Orden correcto: '+ok+' de '+good.length+' partes. El orden canónico es '+D.parts.map(p=>p[1]).join(' → ')+' (Poética 12).</p><p>'+D.turn[i][2]+'</p>');}]));};
  draw();}
function obrRoma(){const D=obrD(),S={i:0,ok:0,L:[]};hjBox('🎭 Corregir una comedia','con las reglas de Horacio',540);
  const q=()=>{if(S.i>=D.Q.length){return obrReact(S.ok*2,'<ul style="padding-left:18px">'+S.L.join('')+'</ul>');}const Q=D.Q[S.i];
    hjSet('<p class="sub">Corrección '+(S.i+1)+' de '+D.Q.length+'</p><p>'+Q[0]+'</p>',hjShuffle([0,1,2]).map(j=>[Q[1][j],()=>{if(j===0)S.ok++;S.L.push('<li>'+(j===0?'✅ ':'❌ ')+Q[2]+'</li>');S.i++;q();}]));};
  q();}

// ---------------------------------------------------------------- (9) sellos de ánfora
const ANF={atenas:{who:['Demócares','recaudador del dos por ciento en el puerto'],at:['pir_zea','pireo'],
   intro:'«Cobro el impuesto del dos por ciento sobre todo lo que entra y sale del Pireo, así que tengo que saber qué trae cada barco. Por la forma del ánfora y su sello sé de dónde viene sin abrirla. Te enseño».',
   T:[{k:'tas',n:'Tasos',sh:[0.30,0.22,0.17,0.30,0.36,0.30,0.12,0.06],stamp:'ΘΑΣΙΩΝ',c:'#c98a5a',why:'Vino de Tasos. Sus ánforas llevan en el asa un sello con «ΘΑΣΙΩΝ» («de los tasios»), el nombre del magistrado del año y un emblema: la ciudad controlaba así el tamaño y la calidad.'},
      {k:'qui',n:'Quíos',sh:[0.26,0.24,0.20,0.32,0.37,0.31,0.14,0.08],stamp:'',paint:1,c:'#d9b88a',why:'Vino de Quíos, el más caro del Egeo. Sin sello, pero se reconoce por su cuello largo y recto y las bandas pintadas; en sus monedas sale una esfinge junto a un ánfora.'},
      {k:'men',n:'Mende',sh:[0.24,0.18,0.15,0.33,0.34,0.24,0.10,0.04],stamp:'',c:'#b8875a',why:'Vino de Mende, en la Calcídica, muy alabado por los poetas cómicos. Cuerpo esbelto que se estrecha mucho hacia un pie fino.'},
      {k:'cor',n:'Corinto',sh:[0.36,0.26,0.20,0.38,0.40,0.34,0.20,0.10],stamp:'',c:'#d8c59a',why:'Ánfora corintia de barro claro, de boca ancha y cuerpo panzudo: se usaba para aceite, vino y salazones.'}],
   src:'V. Grace, Amphoras and the Ancient Wine Trade (1961, revisado 1979); el impuesto del 2 % en el Pireo, Andócides I 133. Los sellos de Rodas y de Cnido son posteriores.'},
 roma:{who:['Tiberio Claudio Afrodisio','liberto, inspector de las ánforas del puerto'],at:['ro_horrea','ro_emporio'],
   intro:'«Aquí, junto al Emporio, se vacían miles de ánforas cada día. Las de aceite de la Bética no sirven para otra cosa y se rompen y se amontonan detrás de los almacenes: ya forman un monte entero. Te enseño a distinguirlas».',
   T:[{k:'d20',n:'Dressel 20 · aceite de la Bética',sh:[0.20,0.16,0.14,0.44,0.46,0.40,0.22,0.06],stamp:'Q·F·R',c:'#b98a62',why:'Ánfora casi redonda, de aceite del valle del Guadalquivir. Llevan el sello del fabricante en el asa y, pintados, el peso y los controles. Con sus trozos se ha formado el monte Testaccio.'},
      {k:'d24',n:'Dressel 2-4 · vino',sh:[0.22,0.20,0.16,0.26,0.30,0.24,0.10,0.04],stamp:'',dbl:1,c:'#c4825a',why:'Ánfora de vino con asas dobles (como dos palos pegados) y un pie macizo: de Campania, de la Tarraconense o del Egeo.'},
      {k:'d7',n:'Dressel 7-11 · salazones de la Bética',sh:[0.28,0.24,0.14,0.28,0.34,0.30,0.12,0.06],stamp:'',c:'#d6b48a',why:'Boca ancha y acampanada para meter el pescado: salazones y garum de la costa de Cádiz y de Hispania.'},
      {k:'g4',n:'Gauloise 4 · vino de la Galia',sh:[0.20,0.16,0.13,0.30,0.34,0.30,0.22,0.20],stamp:'',flat:1,c:'#d2a070',why:'Ligera y de fondo plano, para viajar por los ríos de la Galia en barcazas: vino de la Narbonense.'}],
   src:'H. Dressel clasificó las ánforas en CIL XV (1899) a partir de las del monte Testaccio; J. M. Blázquez y J. Remesal, Estudios sobre el monte Testaccio. El sello del dibujo es un ejemplo, no una marca concreta.'}};
function anfD(){return ANF[hjRO()?'roma':'atenas'];}
function anfZ(){return hjz('anf',{best:0,n:0});}
function anfSetup(){const D=anfD();hjPerson(D.at,7,-6,w10Look(0,'#4a5a5a'),'qj:anf:x',D.who[0],D.who[1]);}
function anfDraw(cv,T){const c=cv.getContext('2d'),W=cv.width,H=cv.height;c.clearRect(0,0,W,H);const s=T.sh,cx=W/2;
  // perfil: boca, cuello, hombro, panza, base
  const P=[[s[0],0.06],[s[1],0.10],[s[2],0.18],[s[2],0.30],[s[3],0.38],[s[4],0.55],[s[5],0.72],[s[6],0.88],[s[7],0.96]];
  c.beginPath();P.forEach(([w,y],i)=>{const x=cx-w*W*0.5;i?c.lineTo(x,y*H):c.moveTo(x,y*H);});for(let i=P.length-1;i>=0;i--)c.lineTo(cx+P[i][0]*W*0.5,P[i][1]*H);c.closePath();
  const g=c.createLinearGradient(cx-W*0.25,0,cx+W*0.25,0);g.addColorStop(0,'#00000033');g.addColorStop(0.45,T.c);g.addColorStop(1,'#00000055');c.fillStyle=T.c;c.fill();c.fillStyle=g;c.fill();
  c.strokeStyle='#3a2414';c.lineWidth=T.dbl?7:5;for(const sgn of[-1,1]){c.beginPath();c.moveTo(cx+sgn*s[2]*W*0.5,0.13*H);c.quadraticCurveTo(cx+sgn*(s[3]*W*0.5+16),0.16*H,cx+sgn*s[3]*W*0.5,0.33*H);c.stroke();}
  if(T.paint){c.fillStyle='#5a2a1a';c.fillRect(cx-s[2]*W*0.5,0.22*H,s[2]*W,5);c.fillRect(cx-s[4]*W*0.5,0.5*H,s[4]*W,5);}
  if(T.stamp){c.save();c.translate(cx+s[3]*W*0.5+4,0.22*H);c.fillStyle='#f0e0c0';c.fillRect(-2,-10,62,18);c.strokeStyle='#3a2414';c.lineWidth=1;c.strokeRect(-2,-10,62,18);c.fillStyle='#3a2414';c.font='bold 11px serif';c.fillText(T.stamp,2,3);c.restore();}}
QJ.h.anf=function(){const D=anfD(),z=anfZ();hjSay('🏺',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">Partidas: '+z.n+' · mejor resultado: '+z.best+' de 6.</p>',[['Clasificar ánforas',()=>{closeDialog();anfPlay();},'quiz'],['Ver los cuatro tipos',()=>{closeDialog();anfLearn();}],vmBye]);};
function anfLearn(){const D=anfD();hjBox('🏺 Los cuatro tipos','fíjate en la forma, el pie, las asas y el sello',560);
  hjSet('<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px">'+D.T.map((T,i)=>'<div><canvas data-a="'+i+'" width="160" height="200" style="width:100%;background:#efe4cc;border-radius:6px"></canvas><b>'+T.n+'</b><div class="sub" style="font-size:.8rem">'+T.why+'</div></div>').join('')+'</div>'+hjSrc(D.src),[['A clasificar',()=>anfPlay(),'quiz'],['Cerrar',hjClose]]);
  HJ.box.querySelectorAll('[data-a]').forEach(cv=>anfDraw(cv,D.T[+cv.dataset.a]));}
function anfPlay(){const D=anfD(),S={i:0,ok:0};hjBox('🏺 ¿De dónde viene?','seis ánforas recién desembarcadas',480);
  const q=()=>{if(S.i>=6){const z=anfZ();z.n++;if(S.ok>z.best)z.best=S.ok;W12.n.anf=(W12.n.anf||0)+1;if(S.ok>=5){hjP(4);hjQ('kl',1,'conocer las ánforas');}try{save();}catch(e){}
      hjSet('<p>Has acertado <b>'+S.ok+' de 6</b>. '+(S.ok>=5?'«Podrías trabajar conmigo». Te paga por la ayuda.':'«Fíjate más en el pie y en las asas».')+'</p>'+hjSrc(D.src),[['Otra partida',()=>anfPlay()],['Cerrar',hjClose]]);return;}
    const T=D.T[Math.floor(Math.random()*D.T.length)];
    hjSet('<p class="sub">Ánfora '+(S.i+1)+' de 6 · aciertos '+S.ok+'</p><canvas id="anfC" width="200" height="250" style="display:block;margin:0 auto;width:200px;background:#efe4cc;border-radius:6px"></canvas>',
      hjShuffle(D.T.map((x,i)=>i)).map(i=>[D.T[i].n,()=>{const ok=D.T[i]===T;if(ok)S.ok++;S.i++;hjSet('<p>'+(ok?'<b>Bien.</b> ':'<b>No:</b> era '+T.n+'. ')+T.why+'</p>',[['Siguiente',q]]);}]));
    const cv=HJ.box.querySelector('#anfC');if(cv)anfDraw(cv,T);};
  q();}

// ---------------------------------------------------------------- (10) papiros rotos
const PAP={atenas:{who:['Eutidemo','restaurador de libros (personaje inventado)'],at:['academia','escuela'],
   intro:'«Un comerciante me trajo rollos que se mojaron en un naufragio: se han roto en trozos. Hay que encajarlos por el corte y por el sentido, letra a letra. Luego, adivina qué obra es: así sabremos a quién vendérsela».',
   L:[['ΜΗΝΙΝ ΑΕΙΔΕ ΘΕΑ ΠΗΛΗΙΑΔΕΩ ΑΧΙΛΗΟΣ','La Ilíada (I 1)','«Canta, diosa, la cólera de Aquiles, el hijo de Peleo».',['Los Trabajos y días','La Odisea']],
     ['ΜΟΥΣΑΙ ΠΙΕΡΙΗΘΕΝ ΑΟΙΔΗΙΣΙ ΚΛΕΙΟΥΣΑΙ','Hesíodo, Trabajos y días (1)','«Musas de Pieria, que dais gloria con vuestros cantos».',['La Ilíada','Safo']],
     ['ΠΟΙΚΙΛΟΘΡΟΝ ΑΘΑΝΑΤ ΑΦΡΟΔΙΤΑ','Safo, poema 1 (verso 1)','«Inmortal Afrodita, la del trono de colores».',['Píndaro','Hesíodo']],
     ['ΑΡΙΣΤΟΝ ΜΕΝ ΥΔΩΡ','Píndaro, Olímpica I (1)','«Lo mejor es el agua»: así empieza la oda a Hierón de Siracusa.',['Safo','La Odisea']]],
   src:'Los papirólogos reconstruyen así los rollos hallados en Oxirrinco (Egipto) desde 1896: de allí salieron versos de Safo y de Píndaro que se creían perdidos (por ejemplo P. Oxy. 1231). Los griegos escribían en mayúsculas y sin separar las palabras; aquí se dejan los espacios para ayudar.'},
 roma:{who:['Epafrodito','librero del Argileto'],at:['ro_paz','ro_argentina'],
   intro:'«Me llegó una caja de rollos viejos medio comidos por la humedad. Si consigues encajar los trozos de cada verso y me dices de qué obra son, te pago bien: un Ennio entero vale una fortuna».',
   L:[['MUSAE QUAE PEDIBUS MAGNUM PULSATIS OLYMPUM','Ennio, Anales (verso 1)','«Musas, que con vuestros pies golpeáis el gran Olimpo».',['Virgilio','Catulo']],
     ['AENEADUM GENETRIX HOMINUM DIVOMQUE VOLUPTAS','Lucrecio, Sobre la naturaleza (I 1)','«Madre de los Enéadas, placer de los hombres y de los dioses» (a Venus).',['Ennio','Horacio']],
     ['VIVAMUS MEA LESBIA ATQUE AMEMUS','Catulo, poema 5 (verso 1)','«Vivamos, Lesbia mía, y amémonos».',['Lucrecio','Virgilio']],
     ['ARMA VIRUMQUE CANO TROIAE QUI PRIMUS AB ORIS','Virgilio, Eneida (I 1)','«Canto las armas y al hombre que, el primero, desde las costas de Troya…».',['Ennio','Horacio']],
     ['CARPE DIEM QUAM MINIMUM CREDULA POSTERO','Horacio, Odas (I 11, 8)','«Aprovecha el día y fíate lo menos posible del mañana».',['Catulo','Lucrecio']]],
   src:'En las ruinas de Herculano y en Oxirrinco aparecieron rollos latinos y griegos rotos; los papirólogos los encajan por el corte, por las fibras y por el sentido. Los romanos solían separar las palabras con un punto.'}};
function papD(){return PAP[hjRO()?'roma':'atenas'];}
function papZ(){return hjz('pap',{done:{},n:0});}
function papSetup(){const D=papD();hjPerson(D.at,-7,6,w10Look(0,'#5a4a3a'),'qj:pap:x',D.who[0],D.who[1]);}
QJ.h.pap=function(){const D=papD(),z=papZ(),n=Object.keys(z.done).filter(k=>k[0]===mirKey()).length;
  hjSay('📜',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">Versos recuperados: '+n+' de '+D.L.length+'.</p>',[['Encajar un rollo',()=>{closeDialog();papPlay();},'quiz'],vmBye]);};
function papCut(s,n){const w=s.split(' '),out=[];let cur='';const tgt=Math.ceil(s.length/n);for(const x of w){if(cur&&(cur+' '+x).length>tgt&&out.length<n-1){out.push(cur);cur=x;}else cur=cur?cur+' '+x:x;}if(cur)out.push(cur);
  // si quedan pocos trozos, partir la palabra más larga
  while(out.length<n){let li=0;out.forEach((t,i)=>{if(t.length>out[li].length)li=i;});const t=out[li],m=Math.floor(t.length/2);out.splice(li,1,t.slice(0,m),t.slice(m));}return out;}
function papPlay(){const D=papD(),z=papZ();const left=D.L.map((l,i)=>i).filter(i=>!z.done[mirKey()+i]);const li=(left.length?left:D.L.map((l,i)=>i))[Math.floor(Math.random()*(left.length||D.L.length))];
  const L=D.L[li],F=papCut(L[0],4),S={seq:[],sh:hjShuffle(F.map((f,i)=>i)),err:0};hjBox('📜 Encajar los trozos','del primero al último',560);
  const clip=i=>{const a=['8% 0,100% 6%,92% 50%,100% 94%,6% 100%,0 52%','0 4%,94% 0,100% 48%,90% 100%,4% 94%,8% 46%','6% 0,100% 0,94% 56%,100% 100%,0 96%,6% 40%','0 0,96% 8%,100% 60%,92% 100%,8% 100%,0 44%'];return 'clip-path:polygon('+a[i%4]+')';};
  const frag=(i,click)=>'<span '+(click?'data-f="'+i+'" ':'')+'style="display:inline-block;padding:10px 14px;margin:3px;background:#e4d2a4;color:#2a1a08;font-family:serif;letter-spacing:1px;cursor:pointer;'+clip(i)+'">'+F[i]+'</span>';
  const draw=()=>{if(S.seq.length===F.length)return ask();
    const b=hjSet('<div style="min-height:44px;background:#00000022;border-radius:6px;padding:4px">'+(S.seq.map(i=>frag(i,false)).join('')||'<span class="sub">Aquí va el verso…</span>')+'</div><p class="sub">Toca el trozo que va '+(S.seq.length?'a continuación':'primero')+'. Errores: '+S.err+'.</p><div>'+S.sh.filter(i=>!S.seq.includes(i)).map(i=>frag(i,true)).join('')+'</div>',[['Empezar de nuevo',()=>{S.seq=[];draw();}]]);
    if(b)b.querySelectorAll('[data-f]').forEach(x=>x.onclick=()=>{const i=+x.dataset.f;if(i===S.seq.length){S.seq.push(i);draw();}else{S.err++;x.style.outline='2px solid #c33';toast('No encaja: el corte no coincide.');setTimeout(draw,500);}});};
  const ask=()=>{hjSet('<div style="background:#e4d2a4;color:#2a1a08;font-family:serif;padding:10px;border-radius:6px;letter-spacing:1px">'+L[0]+'</div><p>¿De qué obra es este verso?</p>',
    hjShuffle([L[1]].concat(L[3])).map(o=>[o,()=>{const ok=o===L[1];z.n++;W12.n.pap=(W12.n.pap||0)+1;if(ok){const k=mirKey()+li,first=!z.done[k];z.done[k]=1;hjP(first?3:1);if(first)hjQ('kl',1,'reconocer un verso');
      if(Object.keys(z.done).filter(q=>q[0]===mirKey()).length===D.L.length&&first){w10Add('rollo',1);toast('Has recuperado todos los versos: te regalan '+w10Nm('rollo')+'.');}}try{save();}catch(e){}
      hjSet('<p>'+(ok?'<b>Exacto:</b> ':'<b>No:</b> es ')+L[1]+'. '+L[2]+'</p>'+hjSrc(D.src),[['Otro rollo',()=>papPlay()],['Cerrar',hjClose]]);}]));};
  draw();}

QJ_SETUP.push(['w12c',()=>{if(W12_OFF||HJ_OFF)return;for(const f of[obrSetup,anfSetup,papSetup])try{f();}catch(e){w12E(e);}}]);
function w12Report3(){if(W12_OFF||HJ_OFF)return 'Jugabilidad U (8-10): apagada';const o=obrZ(),a=anfZ(),p=papZ();
  return 'Jugabilidad U (8-10): ensayos '+o.n+' (mejor '+o.best+'/10) · ánforas mejor '+a.best+'/6 ('+a.n+' partidas) · versos recuperados '+Object.keys(p.done).length+' ('+p.n+' intentos)';}
