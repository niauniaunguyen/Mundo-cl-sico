// ============================================================ LA VIDA DEL ATLETA: ENTRENAR, SUBIR DE NIVEL Y COMPETIR EN LOS JUEGOS (29/11)
// Antes había cuatro pruebas sueltas en la palestra (178: disco, salto, jabalina, estadio) y la carrera del Circo (065). Ahora:
//  · diez disciplinas, como en Olimpia (Pausanias V 8-9): estadio, díaulo, dólico y carrera con armas; pentatlón; lucha, pugilato y
//    pancracio; carrera de caballos montados (kéles) y cuadriga;
//  · cada una con su nivel (1 a 10): se sube entrenando (una sesión al día por disciplina, con el entrenador, el paidotribes) y compitiendo;
//    el nivel se nota en el juego: más velocidad, más fuerza, más aguante y mejor lectura del rival;
//  · misiones de entrenamiento por disciplina, con lo que cuentan las fuentes de los grandes atletas;
//  · los Juegos, por nivel: los del gimnasio (1), las Panateneas (3), los Ístmicos (5), los Nemeos (6), los Píticos (7) y los Olímpicos (8).
//    En Roma: los del Campo de Marte (1), los Juegos Romanos en el Circo (3), los Sebasta de Nápoles (5), los Accios y los Olímpicos (8),
//    a los que también iban los romanos (Tiberio ganó la cuadriga en Olimpia; Nerón compitió en el 67 d.C.).
//    De verdad, los Olímpicos y los Píticos eran cada cuatro años y los Ístmicos y los Nemeos cada dos; en el juego, cada pocos días.
// Las pruebas son minijuegos en pantalla: carreras con ritmo y aguante, combates en los que hay que leer al rival, y carreras de caballos
// con las curvas en la meta. Quien gana los cuatro grandes es «periodoníkes», el campeón del circuito.
const AT2={};
function at2z(){if(!state.atl2||typeof state.atl2!=='object')state.atl2={xp:{},tr:{},m:{},wins:{},crowns:{},rec:{}};return state.atl2;}
const AT_D={
 estadio:{n:'Estadio',g:'στάδιον',c:'run',dist:192,v:10,drain:0,t:'Una recta de un estadio, unos 192 m en Olimpia: la carrera más antigua. El vencedor daba nombre a la Olimpiada.'},
 diaulo:{n:'Díaulo',g:'δίαυλος',c:'run',dist:384,v:9.4,drain:0.6,turn:1,t:'Dos estadios: ida, vuelta alrededor del poste y regreso (desde el 724 a.C.).'},
 dolico:{n:'Dólico',g:'δόλιχος',c:'run',dist:1400,v:7.2,drain:1.6,turn:1,t:'La carrera larga: entre siete y veinticuatro estadios. Aquí, unos 1.400 m: hay que dosificar el aliento.'},
 hoplito:{n:'Carrera con armas',g:'ὁπλιτοδρόμος',c:'run',dist:384,v:8.2,drain:1,turn:1,heavy:1,t:'Dos estadios con casco y escudo de bronce, unos 7-8 kg (desde el 520 a.C.). Era la última prueba de los Juegos.'},
 pentatlon:{n:'Pentatlón',g:'πένταθλον',c:'pent',t:'Cinco pruebas: estadio, salto con pesas, disco, jabalina y lucha. Gana quien vence en tres (el «triagmós»).'},
 lucha:{n:'Lucha',g:'πάλη',c:'comb',t:'Gana quien derriba tres veces al rival: espalda, hombros o cadera contra el suelo. No se pega.'},
 pugilato:{n:'Pugilato',g:'πυγμή',c:'comb',t:'Con tiras de cuero en las manos y sin asaltos: se pelea hasta que uno cae o levanta el índice para rendirse.'},
 pancracio:{n:'Pancracio',g:'παγκράτιον',c:'comb',t:'Todo vale menos morder y meter los dedos en los ojos: golpes, presas, luxaciones. Acaba cuando uno se rinde.'},
 keles:{n:'Caballo montado',g:'κέλης',c:'horse',laps:2,t:'Un jinete a pelo, sin estribos (aún no existían). Gana el dueño del caballo, no el jinete.'},
 cuadriga:{n:'Cuadriga',g:'τέθριππον',c:'horse',laps:6,quad:1,t:'Carro de cuatro caballos: en Olimpia, doce vueltas a los postes; aquí seis. En las curvas se volcaba con facilidad.'}};
const AT_ORDER=['estadio','diaulo','dolico','hoplito','pentatlon','lucha','pugilato','pancracio','keles','cuadriga'];
function atLv(k){const x=at2z().xp[k]||0;return Math.min(10,1+Math.floor(Math.sqrt(x/45)));}
function atXP(k,n,why){const z=at2z(),l0=atLv(k);z.xp[k]=(z.xp[k]||0)+n;save();const l1=atLv(k);if(l1>l0){try{gfFloat('Nivel '+l1+' · '+AT_D[k].n,'#f0c890');}catch(e){}toast('<span class="label">'+AT_D[k].n+': nivel '+l1+'</span><br>'+atLvTxt(l1));if(l1>=5)qAdd('ar',1);}}
function atLvTxt(l){return l>=8?'Ya puedes competir en los Olímpicos.':l>=7?'Ya puedes competir en los Píticos.':l>=6?'Ya puedes competir en los Nemeos.':l>=5?(MODE==='roma'?'Ya puedes competir en los Sebasta de Nápoles.':'Ya puedes competir en los Ístmicos.'):l>=3?(MODE==='roma'?'Ya puedes competir en los Juegos Romanos.':'Ya puedes competir en las Panateneas.'):'Sigue entrenando.';}
function atK(k){return 0.78+0.05*(atLv(k)-1);}   // el nivel en el juego: de 0,78 a 1,23
// ---------- los Juegos
const AT_GAMES=()=>MODE==='roma'?[
  {id:'campo',n:'Certamen del Campo de Marte',lv:1,str:0.75,where:'ro_saepta',every:0,prize:4,kl:0,cr:'una palma',dis:AT_ORDER},
  {id:'romanos',n:'Juegos Romanos (Circo Máximo)',lv:3,str:0.88,where:'ro_circo',every:6,prize:20,kl:1,cr:'una palma y dinero',dis:['keles','cuadriga','pugilato']},
  {id:'sebasta',n:'Sebasta de Nápoles',lv:5,str:0.98,where:'island:campania',every:8,prize:40,kl:2,cr:'una corona de trigo',dis:AT_ORDER},
  {id:'accios',n:'Juegos Accios',lv:7,str:1.06,where:'trip',every:12,prize:60,kl:3,cr:'una corona de pino',dis:AT_ORDER},
  {id:'olimpicos',n:'Juegos Olímpicos',lv:8,str:1.12,where:'trip',every:16,prize:100,kl:5,cr:'la corona de olivo',dis:AT_ORDER}]:[
  {id:'gimnasio',n:'Certamen del gimnasio',lv:1,str:0.75,where:'palestra',every:0,prize:3,kl:0,cr:'una cinta de lana',dis:AT_ORDER},
  {id:'panateneas',n:'Panateneas',lv:3,str:0.9,where:'palestra',every:6,prize:20,kl:1,cr:'ánforas de aceite del olivar sagrado',dis:AT_ORDER},
  {id:'istmicos',n:'Juegos Ístmicos',lv:5,str:0.98,where:'island:corinto',every:8,prize:30,kl:2,cr:'la corona de pino',dis:AT_ORDER},
  {id:'nemeos',n:'Juegos Nemeos',lv:6,str:1.02,where:'island:nemea',every:8,prize:30,kl:2,cr:'la corona de apio silvestre',dis:AT_ORDER},
  {id:'piticos',n:'Juegos Píticos',lv:7,str:1.06,where:'island:delfos',every:16,prize:40,kl:3,cr:'la corona de laurel',dis:AT_ORDER},
  {id:'olimpicos',n:'Juegos Olímpicos',lv:8,str:1.12,where:'island:olimpia',every:16,prize:100,kl:5,cr:'la corona de olivo',dis:AT_ORDER}];
// abiertos tres días de cada «every» (con desfase por juego)
function atOpen(G){if(!G.every)return true;const d=(state.day||1)+G.id.length*3;return d%G.every<3;}
function atNext(G){if(!G.every||atOpen(G))return 0;const d=(state.day||1)+G.id.length*3;return G.every-(d%G.every);}
// ---------- el entrenador
const AT_COACH={
 estadio:'Corre descalzo por la arena: si aguantas en arena, en tierra dura volarás. Coroibos de Élide ganó el primer estadio de Olimpia, en el 776, y era cocinero (Pausanias V 8,6).',
 diaulo:'Lo importante es el giro en el poste: el que lo pierde, pierde la carrera.',
 dolico:'No salgas corriendo como un loco: el dólico se gana al final. Ladas de Esparta ganó y dicen que murió al poco del esfuerzo (Pausanias III 21,1).',
 hoplito:'Con escudo no se corre igual: acorta el paso y no te dejes caer hacia delante.',
 pentatlon:'El pentatleta no es el mejor en nada, pero es bueno en todo. Aristóteles dice que son los más bellos, porque están hechos a la vez para la fuerza y la velocidad (Retórica I 1361b).',
 lucha:'Milón de Crotona, seis veces campeón, se entrenaba llevando un ternero a hombros cada día, hasta que fue un toro (Quintiliano I 9,5). Aprende a leer el peso del otro.',
 pugilato:'Mira los hombros, no los puños. Y no te avergüences de levantar el dedo si ya no puedes: más vale volver vivo a casa.',
 pancracio:'Arraquión de Figalia ganó su tercera corona muerto: rompió el tobillo al rival en el mismo momento en que este lo ahogaba, y el otro se rindió (Filóstrato, Imágenes II 6; Pausanias VIII 40,1-2).',
 keles:'El caballo de Hierón de Siracusa, Ferenico, ganó en Olimpia sin jinete: lo cantó Píndaro (Olímpica I). Tú, al menos, no te caigas.',
 cuadriga:'En Olimpia, en una curva del hipódromo, está el Taráxipo, «el que espanta a los caballos»: allí se desbocan sin saber por qué (Pausanias VI 20,15). Ciérrate al poste, pero no demasiado.'};
function atCoach(){const ro=MODE==='roma',z=at2z(),d=state.day||1;const G=AT_GAMES();
  let h='<p>'+(ro?'Un entrenador del Campo de Marte, con una vara de mimbre en la mano, te mira de arriba abajo.':'El paidotribes, el entrenador de la palestra, con su vara ahorquillada, te mira de arriba abajo.')+' «Una sesión al día por disciplina. Lo que no se entrena, se pierde.»</p>';
  h+='<table style="width:100%;border-collapse:collapse;font-size:14px">'+AT_ORDER.map(k=>{const D=AT_D[k],l=atLv(k),x=z.xp[k]||0,nx=45*Math.pow(l,2),done=z.tr[k]===d;
    return '<tr style="border-top:1px solid #4a3a2a"><td><b>'+D.n+'</b> <span style="opacity:.6">'+D.g+'</span></td><td>nivel '+l+'</td><td style="width:30%"><div style="height:8px;background:#2a1f16;border-radius:4px"><div style="height:8px;border-radius:4px;background:#d9874a;width:'+Math.min(100,l>=10?100:100*x/nx)+'%"></div></div></td><td>'+(done?'✓ hoy':'')+'</td></tr>';}).join('')+'</table>';
  h+='<p style="margin-top:10px"><b>Juegos</b>: '+G.map(g=>g.n+' (nivel '+g.lv+(g.every?(atOpen(g)?', <b>abiertos</b>':', en '+atNext(g)+' días'):'')+')').join(' · ')+'</p><p class="sub">De verdad, los Olímpicos y los Píticos eran cada cuatro años, y los Ístmicos y los Nemeos cada dos; en el juego son cada pocos días.</p>';
  const o=eduOverlay('atBox',ro?'Campo de Marte · entrenamiento':'La palestra · entrenamiento',h+'<div id="atL" style="display:flex;flex-wrap:wrap;gap:4px"></div><div id="atM" style="margin-top:10px"></div>');
  const L=$('atL');for(const k of AT_ORDER){const D=AT_D[k];if(D.c==='horse'&&!atHorseOk(k))continue;L.appendChild(mgBtn('Entrenar '+D.n.toLowerCase(),()=>{o.remove();ui='play';atPlay(k,{train:1});}));}
  const here=G.filter(g=>atAt(g));for(const g of here)L.appendChild(mgBtn('★ '+g.n,()=>{o.remove();ui='play';atGamesMenu(g);}));
  $('atM').innerHTML='<p class="sub">'+atMissionsHtml()+'</p>';}
function atHorseOk(k){try{return k==='keles'?hz().own:true;}catch(e){return k!=='keles';}}
function atAt(g){const ro=MODE==='roma';if(g.where==='trip')return ro&&atNear('ro_saepta',60);if(g.where.startsWith('island:')){try{const I=islandOf(player.x);return I&&I.id===g.where.slice(7);}catch(e){return false;}}return atNear(g.where,60);}
function atNear(id,r){const p=PLACES.find(q=>q.id===id);return p&&Math.hypot(p.x-player.x,p.z-player.z)<r;}
// ---------- misiones por disciplina (cadena)
const AT_MIS=[[1,'Primera sesión de entrenamiento','train',1],[2,'Entrena cinco días distintos','train',5],[3,'Llega al nivel 3','lv',3],[4,'Gana en unos juegos','win',1],[5,'Llega al nivel 6','lv',6],[6,'Gana en unos grandes juegos (nivel 5 o más)','bigwin',1],[7,'La corona olímpica','oly',1]];
function atMisProg(k,M){const z=at2z(),w=z.wins[k]||{};switch(M[2]){case 'train':return (z.days&&z.days[k]||0)>=M[3];case 'lv':return atLv(k)>=M[3];case 'win':return (w.n||0)>=1;case 'bigwin':return (w.big||0)>=1;case 'oly':return !!w.oly;}return false;}
function atMisCheck(k){const z=at2z();z.m[k]=z.m[k]||0;let got=false;while(z.m[k]<AT_MIS.length&&atMisProg(k,AT_MIS[z.m[k]])){const M=AT_MIS[z.m[k]];z.m[k]++;got=true;atXP(k,30*M[0]);try{cyPay(2*M[0],AT_D[k].n+': «'+M[1]+'»');}catch(e){}}if(got)save();}
function atMissionsHtml(){const z=at2z();return AT_ORDER.map(k=>{const i=z.m[k]||0;return AT_D[k].n+': '+(i>=AT_MIS.length?'¡todo hecho!':AT_MIS[i][1]);}).join(' · ');}
// ---------- los minijuegos
function atPlay(k,opt){const D=AT_D[k];if(D.c==='run')return atRun(k,opt);if(D.c==='comb')return atFight(k,opt);if(D.c==='horse')return atHorse(k,opt);if(D.c==='pent')return atPent(opt);}
function atDone(k,opt,place,detail){const z=at2z(),d=state.day||1;   // place: 1 = ganas. En los Juegos, el premio y la experiencia los da atAward
  if(opt.G&&opt.after)return opt.after(place,detail);
  if(z.tr[k]!==d){z.tr[k]=d;z.days=z.days||{};z.days[k]=(z.days[k]||0)+1;atXP(k,place===1?45:28);}else atXP(k,6);
  atMisCheck(k);save();if(opt.after)return opt.after(place,detail);jmSay('<p>'+detail+'</p><p class="sub">'+D_SUB(k)+'</p>');}
const D_SUB=k=>AT_D[k].t+' · Nivel '+atLv(k)+' en '+AT_D[k].n.toLowerCase()+'.';
function atRivals(n,str){const L=[];for(let i=0;i<n;i++)L.push(str*(0.9+Math.random()*0.18));return L;}
// --- carreras: alternar A y D; aguante en las largas; giro en el poste (espacio) en las de ida y vuelta
function atRun(k,opt){const D=AT_D[k],K=atK(k),str=opt.G?opt.G.str:0.8,R=atRivals(5,str);const o=eduOverlay('atRun',D.n+(opt.G?' · '+opt.G.n:' · entrenamiento'),'<p class="sub">'+D.t+'</p>'+
  '<div style="position:relative;height:'+(26*6+8)+'px;background:#c8a878;border-radius:8px;margin:8px 0" id="atT"></div><div id="atS"></div><div id="atB"></div>');
  const T=$('atT'),S=$('atS'),B=$('atB'),lanes=[];for(let i=0;i<6;i++){const m=document.createElement('div');m.style.cssText='position:absolute;left:0;top:'+(4+i*26)+'px;width:22px;height:22px;border-radius:50%;background:'+(i?'#6a5a4a':'#d9874a')+';border:2px solid #1a120c;font-size:12px;text-align:center;color:#fff';m.textContent=i?'':'tú';T.appendChild(m);lanes.push(m);}
  const half=D.turn?D.dist/2:Infinity;let d=0,v=0,st=1,lastK='',t=0,turned=!D.turn,turnOk=false,on=true,last=performance.now();const rv=R.map(s=>({d:0,s}));
  const press=c=>{if(c===lastK||!on)return;lastK=c;const gain=(D.heavy?0.75:0.95)*K;v=Math.min(D.v*K*(0.55+0.45*st),v+gain);if(D.drain)st=Math.max(0,st-0.012*D.drain/K);};
  const turn=()=>{if(turned||!on)return;if(Math.abs(d-half)<12){turned=true;turnOk=true;toast('¡Buen giro en el poste!');}else if(d>half-30){turned=true;v*=0.35;toast('Giro torpe: pierdes velocidad.');}};
  const kb=e=>{if(e.code==='KeyA'||e.code==='KeyD'||e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();press(e.code==='KeyA'||e.code==='ArrowLeft'?'A':'D');}if(e.code==='Space'){e.preventDefault();turn();}};addEventListener('keydown',kb);
  B.appendChild(mgBtn('◀ A',()=>press('A')));B.appendChild(mgBtn('D ▶',()=>press('D')));if(D.turn)B.appendChild(mgBtn('Girar en el poste (espacio)',turn));
  const fin=()=>{on=false;removeEventListener('keydown',kb);const place=1+rv.filter(r=>r.t!==undefined&&r.t<t).length;o.remove();ui='play';
    const z=at2z();if(!z.rec[k]||t<z.rec[k]){z.rec[k]=Math.round(t*10)/10;save();}
    atDone(k,opt,place,(place===1?'<b>¡Llegas el primero!</b>':'Llegas en '+place+'.º lugar.')+' Tiempo: '+t.toFixed(1)+' s'+(D.drain?' · aliento al final: '+Math.round(st*100)+' %':'')+'.');};
  const step=now=>{if(!on||!$('atRun')){removeEventListener('keydown',kb);return;}const dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;v=Math.max(0,v-dt*(D.heavy?2.8:2.3));if(D.drain&&v<D.v*0.5)st=Math.min(1,st+dt*0.05);
    if(!turned&&d>=half){d=half;v=Math.min(v,1.5);if(d>=half+0.01)turned=true;}d+=v*dt;if(!turned&&d>half+12){turned=true;v*=0.3;toast('Te pasas del poste: das la vuelta tarde.');}
    for(const r of rv){if(r.t!==undefined)continue;const sp=D.v*r.s*(D.drain?(0.92+0.08*Math.sin(t*0.3+r.s*9)):1)*(D.heavy?0.9:1);r.d+=sp*dt*(r.d<6?r.d/6+0.2:1);if(r.d>=D.dist)r.t=t;}
    const W=T.clientWidth-26;lanes[0].style.left=(Math.min(1,d/D.dist)*W)+'px';rv.forEach((r,i)=>lanes[i+1].style.left=(Math.min(1,r.d/D.dist)*W)+'px');
    S.innerHTML='Alterna <b>A</b> y <b>D</b> (o las flechas)'+(D.turn?'; al llegar al poste, a mitad de carrera, pulsa <b>espacio</b>':'')+'. '+Math.round(d)+' / '+D.dist+' m'+(D.drain?' · aliento '+Math.round(st*100)+' %':'');
    if(d>=D.dist){fin();return;}if(t>400){fin();return;}requestAnimationFrame(step);};requestAnimationFrame(step);}
// dos luchadores como en un vaso de figuras negras: poses según lo que pasa
function atVase(cv,pa,pb,k){const x=cv.getContext('2d'),W=cv.width,H=cv.height;x.fillStyle='#c8743a';x.fillRect(0,0,W,H);x.fillStyle='#1a120c';x.fillRect(0,H-14,W,14);x.fillRect(0,0,W,8);
  for(let i=0;i<W;i+=28){x.beginPath();x.moveTo(i,H-14);x.lineTo(i+14,H-24);x.lineTo(i+28,H-14);x.fill();}
  const man=(cx,dir,pose)=>{x.save();x.translate(cx,H-14);x.scale(dir,1);x.strokeStyle='#120c08';x.fillStyle='#120c08';x.lineCap='round';x.lineWidth=11;
    const P={idle:{lean:0.1,arm:[-0.6,0.9],leg:[0.25,-0.2],head:0},atk:{lean:0.45,arm:[-1.4,-1.2],leg:[0.6,-0.4],head:0.05},grab:{lean:0.7,arm:[-1.55,-1.6],leg:[0.7,-0.5],head:0.1},
      guard:{lean:0.05,arm:[-2.3,-2.1],leg:[0.3,-0.3],head:-0.05},hit:{lean:-0.35,arm:[0.6,1.1],leg:[-0.1,0.3],head:-0.3},fall:{fall:1},win:{lean:-0.1,arm:[-2.9,-2.7],leg:[0.2,-0.2],head:-0.1}}[pose]||{};
    if(P.fall){x.beginPath();x.moveTo(-40,-14);x.lineTo(20,-12);x.stroke();x.beginPath();x.arc(34,-14,10,0,6.3);x.fill();x.beginPath();x.moveTo(-40,-14);x.lineTo(-60,-30);x.moveTo(-40,-14);x.lineTo(-66,-8);x.moveTo(10,-12);x.lineTo(24,-34);x.stroke();x.restore();return;}
    const hip=[0,-52],sh=[Math.sin(P.lean)*40,-52-Math.cos(P.lean)*40];
    for(const a of P.leg){x.beginPath();x.moveTo(hip[0],hip[1]);x.lineTo(hip[0]+Math.sin(a)*30,hip[1]+24);x.lineTo(hip[0]+Math.sin(a)*34,0);x.stroke();}
    x.beginPath();x.moveTo(hip[0],hip[1]);x.lineTo(sh[0],sh[1]);x.stroke();
    for(const a of P.arm){x.beginPath();x.moveTo(sh[0],sh[1]);const ex=sh[0]+Math.sin(-a)*22,ey=sh[1]-Math.cos(-a)*22;x.lineTo(ex,ey);x.lineTo(ex+Math.sin(-a*0.8)*20,ey-Math.cos(-a*0.8)*20);x.stroke();}
    x.beginPath();x.arc(sh[0]+Math.sin(P.lean+P.head)*14,sh[1]-14,11,0,6.3);x.fill();
    if(k==='pugilato'){x.fillStyle='#e8d8b8';x.globalAlpha=0.6;for(const a of P.arm){const ex=sh[0]+Math.sin(-a)*22,ey=sh[1]-Math.cos(-a)*22;x.fillRect(ex+Math.sin(-a*0.8)*18-3,ey-Math.cos(-a*0.8)*18-3,6,6);}x.globalAlpha=1;}
    x.restore();};
  const near=pa==='grab'||pb==='grab'?34:54;man(W/2-near,1,pa);man(W/2+near,-1,pb);
  x.fillStyle='#120c08';x.font='italic 13px Georgia';x.fillText('ΚΑΛΟΣ',12,26);}
// --- combates: el rival anuncia lo que va a hacer (cuanto más nivel, mejor lo lees); tú respondes a tiempo
function atFight(k,opt){const D=AT_D[k],K=atK(k),str=opt.G?opt.G.str:0.8,ro=MODE==='roma';const lu=k==='lucha',pu=k==='pugilato';
  const o=eduOverlay('atFig',D.n+(opt.G?' · '+opt.G.n:' · entrenamiento'),'<p class="sub">'+D.t+'</p><canvas id="atC" width="560" height="190" style="width:100%;max-width:560px;display:block;margin:6px auto;border-radius:8px"></canvas><div id="atH"></div><p id="atI" style="font-size:1.3em;min-height:2em"></p><div id="atB"></div><p id="atR" class="sub"></p>');
  const H=$('atH'),I=$('atI'),B=$('atB'),Rr=$('atR'),C=$('atC');const pose=(a,b,ms)=>{atVase(C,a,b,k);if(ms)setTimeout(()=>{if($('atFig'))atVase(C,'idle','idle',k);},ms);};let me=100,ri=100,fallsMe=0,fallsRi=0,intent='',shown='',on=true,deadline=0,round=0,timer=0;
  const acts=lu?[['Agarrar','presa'],['Empujar','golpe'],['Afirmarse','guardia']]:pu?[['Golpear','golpe'],['Cubrirse','guardia'],['Esquivar','esq']]:[['Golpear','golpe'],['Agarrar','presa'],['Cubrirse','guardia']];
  const bar=(v,c)=>'<div style="height:10px;background:#2a1f16;border-radius:5px;margin:3px 0"><div style="height:10px;border-radius:5px;background:'+c+';width:'+Math.max(0,v)+'%"></div></div>';
  const draw=()=>{H.innerHTML='Tú'+(lu?' · derribos sufridos: '+fallsMe:'')+bar(me,'#d9874a')+'Rival'+(lu?' · derribos: '+fallsRi:'')+bar(ri,'#8a6a5a');};
  const IN={golpe:pu?'Echa el hombro atrás para soltar el puño':'Echa el peso adelante',presa:'Baja las manos, busca tu cintura',guardia:'Se cubre y espera'};
  const next=()=>{if(!on)return;round++;const ops=lu?['presa','golpe','guardia']:pu?['golpe','golpe','guardia']:['golpe','presa','guardia'];intent=ops[Math.floor(Math.random()*ops.length)];
    const read=Math.random()<0.45+0.06*atLv(k);shown=read?intent:ops[Math.floor(Math.random()*ops.length)];I.textContent=IN[shown]+'…';pose('idle',shown==='presa'?'grab':shown==='golpe'?'atk':'guard');deadline=performance.now()+Math.max(900,2100-200*str*str-40*round);clearTimeout(timer);timer=setTimeout(()=>resolve(null),deadline-performance.now());};
  const hitMe=n=>{me-=n*str*(1.15-0.03*atLv(k));},hitRi=n=>{ri-=n*K;};
  const resolve=a=>{if(!on)return;clearTimeout(timer);let msg='';
    if(a===null){hitMe(14);msg='Tardas en reaccionar.';if(lu&&intent!=='guardia'){fallsMe++;msg+=' Te derriba.';}}
    else if(lu){if(a==='presa'&&intent==='guardia'){fallsRi++;hitRi(10);msg='¡Lo levantas y lo tiras al suelo!';}else if(a==='golpe'&&intent==='presa'){hitRi(8);msg='Le rompes la presa empujando.';}else if(a==='guardia'&&intent==='golpe'){hitRi(5);msg='Aguantas el empuje.';}
      else if(intent==='presa'&&a==='guardia'){fallsMe++;hitMe(10);msg='Te agarra de la cintura y caes.';}else if(intent==='golpe'&&a==='presa'){hitMe(8);msg='Te empuja fuera de equilibrio.';}else msg='Forcejeáis sin ventaja.';}
    else{const A=a;if(A==='golpe'&&intent==='presa'){hitRi(14);msg='Lo alcanzas cuando entraba.';}else if(A==='golpe'&&intent==='golpe'){hitRi(9);hitMe(9);msg='Intercambio de golpes.';}else if(A==='golpe'&&intent==='guardia'){hitRi(3);msg='Golpeas su guardia.';}
      else if(A==='guardia'&&intent==='golpe'){hitRi(4);msg='Paras el golpe y contestas.';}else if(A==='guardia'&&intent==='presa'){hitMe(13);msg=k==='pancracio'?'Te atrapa el cuello: duele.':'Te agarra.';}
      else if(A==='presa'&&intent==='guardia'){hitRi(15);msg='¡Lo derribas y lo sujetas!';}else if(A==='presa'&&intent==='golpe'){hitMe(12);msg='Entras a agarrar y te come un golpe.';}
      else if(A==='esq'&&intent==='golpe'){hitRi(7);msg='Lo esquivas: se cansa y contestas.';}else if(A==='esq'){msg='Te mueves; él espera.';}else msg='Os medís.';}
    {const m=msg;pose(/Te derriba|caes|Te agarra|Te atrapa/.test(m)?'fall':/golpe|Tardas|Te empuja/.test(m)&&!/Golpeas|Lo alcanzas|Paras/.test(m)?'hit':/levantas|derribas/.test(m)?'grab':/Lo alcanzas|Golpeas|contestas|Le rompes/.test(m)?'atk':'guard',/levantas|derribas|tirarlo|¡Lo/.test(m)?'fall':/Lo alcanzas|Paras|contestas|Le rompes/.test(m)?'hit':/Te derriba|caes|Te agarra|Te atrapa/.test(m)?'grab':/Tardas|Te empuja|te come/.test(m)?'atk':'guard',900);}
    draw();Rr.textContent=msg;const end=lu?(fallsRi>=3||fallsMe>=3||ri<=0||me<=0):(ri<=0||me<=0||(pu&&ri<22&&Math.random()<0.35));
    if(end){on=false;const win=lu?fallsRi>=3||ri<=0:ri<=0||(me>0);atVase(C,win?'win':'fall',win?'fall':'win',k);setTimeout(()=>{o.remove();ui='play';opt.fight=(opt.fight||0)+1;
      const txt=win?(pu&&ri>0?'<b>¡El rival levanta el índice y se rinde!</b>':lu?'<b>¡Tres derribos: ganas!</b>':'<b>¡Ganas el combate!</b>'):(lu?'Te ha derribado tres veces.':pu?'Levantas el índice: te rindes.':'Golpeas el suelo con la mano: te rindes.');
      atDone(k,opt,win?1:2,txt);},1800);return;}
    setTimeout(next,650);};
  for(const[l,a]of acts)B.appendChild(mgBtn(l,()=>resolve(a)));const kb=e=>{const i=['Digit1','Digit2','Digit3'].indexOf(e.code);if(i>=0){e.preventDefault();resolve(acts[i][1]);}};addEventListener('keydown',kb);
  const obs=setInterval(()=>{if(!$('atFig')){removeEventListener('keydown',kb);clearInterval(obs);clearTimeout(timer);on=false;}},300);
  draw();atVase(C,'idle','idle',k);I.textContent='Os saludáis… (teclas 1, 2, 3)';setTimeout(next,1200);}
// --- carreras de caballos: arrear con ritmo sin agotar al caballo; en cada poste, girar a tiempo
function atHorse(k,opt){const D=AT_D[k],K=atK(k),str=opt.G?opt.G.str:0.8,ro=MODE==='roma',laps=ro&&k==='cuadriga'?7:D.laps;const R=atRivals(D.quad?3:4,str);
  const o=eduOverlay('atHor',D.n+(opt.G?' · '+opt.G.n:' · entrenamiento'),'<p class="sub">'+D.t+(ro&&k==='cuadriga'?' En el Circo Máximo, siete vueltas alrededor de la espina, con sus metas en cada extremo.':'')+'</p><div id="atS"></div><div id="atB"></div><div id="atV"></div>');
  const S=$('atS'),B=$('atB'),V=$('atV');const segs=laps*2;let seg=0,pos=0,v=0,en=1,on=true,t=0,last=performance.now(),lastK='',turnW=false;const rv=R.map(s=>({s,p:0,t:undefined}));const L=100;
  const press=c=>{if(c===lastK||!on)return;lastK=c;v=Math.min(16*K,v+1.1*K);en=Math.max(0,en-0.01*(1.25-0.02*atLv(k)));};
  const turn=()=>{if(!on)return;if(pos>L-14&&pos<=L){turnW=true;toast('¡Ceñido al poste!');}else if(pos>L-30){v*=0.6;toast('Curva demasiado abierta.');}};
  const kb=e=>{if(e.code==='KeyA'||e.code==='KeyD'){e.preventDefault();press(e.code);}if(e.code==='Space'){e.preventDefault();turn();}};addEventListener('keydown',kb);
  B.appendChild(mgBtn('Arrear (A / D)',()=>press(lastK==='A'?'D':'A')));B.appendChild(mgBtn('Ceñirse al poste (espacio)',turn));
  const fin=(crash)=>{on=false;removeEventListener('keydown',kb);o.remove();ui='play';const place=crash?5:1+rv.filter(r=>r.t!==undefined&&r.t<t).length;
    atDone(k,opt,place,crash?'<b>¡Vuelcas en la curva!</b> El carro se hace astillas; sales arrastrándote. En la Electra de Sófocles, Orestes muere así, en una carrera de carros (698-756).':(place===1?'<b>¡Ganas la carrera!</b>':'Llegas en '+place+'.º lugar.')+' Caballos al final: '+Math.round(en*100)+' % de fuerza.');};
  const step=now=>{if(!on||!$('atHor')){removeEventListener('keydown',kb);return;}const dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;v=Math.max(2,v-dt*(3-en*1.4));en=Math.min(1,en+dt*0.03);pos+=v*dt;
    if(pos>=L){pos-=L;seg++;if(!turnW){if(D.quad&&v>11*K&&Math.random()<0.25){fin(true);return;}v*=0.7;}turnW=false;if(seg>=segs){fin(false);return;}}
    for(const r of rv){if(r.t!==undefined)continue;r.p+=dt*(10.5*r.s+Math.sin(t*0.7+r.s*13)*1.2);if(r.p>=segs*L)r.t=t;}
    const me=(seg*L+pos)/(segs*L),ahead=rv.filter(r=>r.p/(segs*L)>me).length;
    S.innerHTML='Vuelta '+(Math.floor(seg/2)+1)+' de '+laps+' · '+(pos>L-14?'<b style="color:#f0c890">¡POSTE: espacio!</b>':'recta')+' · vas '+(ahead+1)+'.º';
    V.innerHTML='Velocidad'+'<div style="height:10px;background:#2a1f16;border-radius:5px"><div style="height:10px;border-radius:5px;background:#d9874a;width:'+Math.min(100,v/16*100)+'%"></div></div>Fuerza de los caballos<div style="height:10px;background:#2a1f16;border-radius:5px"><div style="height:10px;border-radius:5px;background:#8ab060;width:'+en*100+'%"></div></div>';
    requestAnimationFrame(step);};requestAnimationFrame(step);}
// --- pentatlón: estadio, salto, disco, jabalina y lucha; tres victorias ganan
function atThrow(name,ideal,max,K,cb){const o=eduOverlay('atThr',name,'<p class="sub">Primero la fuerza (pulsa en lo alto de la barra) y luego el momento justo (en la franja). Barra espaciadora o el botón.</p>'+mgBar('atw')+'<div id="atO"></div>');
  const Kb=$('atwK'),Z=$('atwZ');Z.style.left='78%';Z.style.width='18%';let x=0,dir=1,ph=0,pow=0,on=true,last=performance.now();
  const act=()=>{if(!on)return;if(ph===0){pow=x;ph=1;Z.style.left=(ideal*100-8)+'%';Z.style.width='16%';x=0;dir=1;}else{on=false;const acc=Math.max(0,1-Math.abs(x-ideal)*3.2);o.remove();ui='play';removeEventListener('keydown',kb);cb(Math.round(max*K*(0.35+0.65*pow)*(0.45+0.55*acc)*10)/10);}};
  $('atO').appendChild(mgBtn('¡Ahora!',act));const kb=e=>{if(e.code==='Space'){e.preventDefault();act();}};addEventListener('keydown',kb);
  const step=now=>{if(!on||!$('atThr'))return;const dt=Math.min(0.05,(now-last)/1000);last=now;x+=dir*dt*(ph?0.8:1.3);if(x>1){x=1;dir=-1;}if(x<0){x=0;dir=1;}Kb.style.left=(x*100)+'%';requestAnimationFrame(step);};requestAnimationFrame(step);}
function atPent(opt){const K=atK('pentatlon'),str=opt.G?opt.G.str:0.8,res=[];let wins=0;
  const evs=[['estadio','Estadio'],['salto','Salto con pesas',0.48,7.5],['disco','Disco',0.38,32],['jabalina','Jabalina',0.38,65],['lucha','Lucha']];let i=0;
  const go=()=>{if(i>=evs.length||wins>=3||(i-wins)>=3)return finish();const[e,n,ideal,max]=evs[i];toast('<span class="label">Pentatlón · '+n+'</span><br>Prueba '+(i+1)+' de 5. Llevas '+wins+' victoria'+(wins===1?'':'s')+'.');
    const after=(place)=>{const w=place===1;if(w)wins++;res.push(n+': '+(w?'ganas':'pierdes'));i++;setTimeout(go,400);};
    if(e==='estadio')return atRun('estadio',{G:opt.G,after:p=>after(p),pent:1});if(e==='lucha')return atFight('lucha',{G:opt.G,after:p=>after(p),pent:1});
    atThrow('Pentatlón · '+n,ideal,max,K,val=>{const rival=max*str*(0.62+Math.random()*0.12);after(val>=rival?1:2);toast(n+': '+val+' m · el mejor rival: '+rival.toFixed(1)+' m');});};
  const finish=()=>{const win=wins>=3;atDone('pentatlon',opt,win?1:2,(win?'<b>¡Ganas el pentatlón!</b> ':'No ganas el pentatlón. ')+res.join(' · '));};go();}
// en el pentatlón, las pruebas sueltas no cuentan para sus propias disciplinas
{const f=atDone;atDone=function(k,opt,place,detail){if(opt&&opt.pent&&opt.after){return opt.after(place,detail);}return f.apply(this,arguments);};}
// ---------- los Juegos: inscribirse y competir
function atGamesMenu(G){const ro=MODE==='roma';if(!atOpen(G)){jmSay('<p>Los '+G.n+' no se celebran ahora: faltan '+atNext(G)+' días.</p>');return;}
  const ok=G.dis.filter(k=>atLv(k)>=G.lv&&(AT_D[k].c!=='horse'||atHorseOk(k)));
  const intro='<p>'+(G.id==='olimpicos'?(ro?'Un barco te lleva de Brundisio a Grecia; luego, por tierra, a Olimpia. ':'')+'Antes de competir, los atletas juran ante la estatua de Zeus del Juramento que han entrenado diez meses y que no harán trampa (Pausanias V 24,9).':G.id==='istmicos'?'En el santuario de Poseidón, en el Istmo de Corinto: el premio es una corona de pino.':G.id==='nemeos'?'En el valle de Nemea, junto al templo de Zeus: corona de apio silvestre.':G.id==='piticos'?'En Delfos, en el estadio sobre el santuario: corona de laurel de Tempe.':G.id==='panateneas'?'Las grandes fiestas de Atena: el premio son ánforas pintadas llenas de aceite del olivar sagrado.':G.id==='sebasta'?'Los Juegos Augustales de Nápoles, a la griega, fundados en el 2 a.C. en honor de Augusto: los únicos de este tipo en Italia en tu época.':G.id==='accios'?'Los juegos que fundó Augusto en Nicópolis tras la victoria de Accio, cada cuatro años, iguales en honor a los Olímpicos.':G.id==='romanos'?'Los Juegos Romanos de septiembre: carreras en el Circo Máximo, entre las cuatro facciones.':'Un certamen para jóvenes.')+'</p>'+
    '<p>Puedes competir en: '+(ok.length?ok.map(k=>AT_D[k].n).join(', '):'nada todavía (necesitas nivel '+G.lv+')')+'.</p>';
  jmDlg('🏛',G.n,'competir',intro,ok.map(k=>[AT_D[k].n+' (nivel '+atLv(k)+')',()=>atCompete(G,k)]).concat([['Ahora no',()=>{}]]));}
function atCompete(G,k){const D=AT_D[k],z=at2z();const key=G.id+':'+k+':'+(state.day||1);if(z.last===key){jmSay('<p>Hoy ya has competido en '+D.n.toLowerCase()+'.</p>');return;}z.last=key;save();
  let fights=D.c==='comb'?3:1,wonAll=true;const after=(place,detail)=>{if(D.c==='comb'&&place===1&&fights>1){fights--;jmDlg('⚔',G.n,'siguiente combate','<p>'+detail+'</p><p>Ganas este combate. Se sortean los rivales echando fichas en una urna: te toca el siguiente.</p>',[['Seguir',()=>atPlay(k,{G,after})]]);return;}
    if(place!==1)wonAll=false;atAward(G,k,place,detail);};
  atPlay(k,{G,after});}
function atAward(G,k,place,detail){const z=at2z(),D=AT_D[k];atXP(k,place===1?140:50);
  if(place===1){const w=z.wins[k]=z.wins[k]||{};w.n=(w.n||0)+1;if(G.lv>=5)w.big=(w.big||0)+1;if(G.id==='olimpicos')w.oly=1;z.crowns[G.id]=(z.crowns[G.id]||0)+1;qAdd('kl',G.kl||1,'Has ganado en los '+G.n+'.');qAdd('ar',1);try{cyPay(G.prize,'Premio de tu ciudad');}catch(e){}
    const four=MODE==='roma'?false:['olimpicos','piticos','istmicos','nemeos'].every(x=>z.crowns[x]);if(four&&!z.periodo){z.periodo=1;qAdd('kl',5,'¡Periodoníkes!');}}
  atMisCheck(k);save();
  jmSay('<p>'+detail+'</p>'+(place===1?'<p><b>Vences en '+D.n.toLowerCase()+' en los '+G.n+'.</b> Recibes '+G.cr+'. '+(G.id==='olimpicos'?(MODE==='roma'?'Tu nombre se graba en la lista de vencedores de Olimpia.':'Atenas te dará comida gratis en el pritaneo para toda la vida, el honor que Sócrates reclama en la Apología (36d), y quizá una estatua en Olimpia.'):'')+(z.periodo===1&&!z.periodoSaid?(z.periodoSaid=1,' Con las cuatro coronas eres periodoníkes, campeón del circuito: muy pocos lo consiguieron.'):'')+'</p>':'<p>No ganas esta vez. Solo cuenta la victoria: en los Juegos no había premio para el segundo, y Píndaro dice que los vencidos vuelven a casa por las callejuelas, para que no los vean (Pítica VIII 81-87).</p>'));}
// ---------- dónde: el entrenador (palestra / Campo de Marte) y la inscripción en cada santuario
function atSpots(){const ro=MODE==='roma',L=[];const add=(x,z,n,sub)=>{const o=egxObj(x,z,undefined,'at2:coach',n,sub,2.6);L.push(o);};
  const p=PLACES.find(q=>q.id===(ro?'ro_saepta':'palestra'));if(p)add(p.x+9,p.z+4,ro?'Entrenador del Campo de Marte':'El paidotribes','entrenar y apuntarse a los juegos');
  const c=ro?PLACES.find(q=>q.id==='ro_circo'):null;if(c)add(c.x+14,c.z+6,'Las facciones del Circo','Juegos Romanos');
  for(const g of AT_GAMES()){if(!g.where.startsWith('island:'))continue;const I=ISLANDS.find(q=>q.id===g.where.slice(7));if(!I)continue;const a=I.site||I.town||I.arrive||{x:I.x,z:I.z};const f=findFree(a.x+18,a.z+10,1.2);add(f[0],f[1],g.n,'los jueces (hellanodíkai) inscriben a los atletas');}
  AT2.spots=L;}
{const f=egxAct0;egxAct0=function(o){if(o.act==='at2:coach'){const G=AT_GAMES().find(g=>atAt(g)&&g.where!=='palestra'&&g.where!=='ro_saepta');if(G&&(G.where.startsWith('island:')||G.where==='ro_circo'))return atGamesMenu(G);return atCoach();}return f(o);};}
setTimeout(function atWait(){if(typeof state!=='undefined'&&state&&typeof ui!=='undefined'&&ui==='play'&&PLACES.length){try{atSpots();}catch(e){console.warn('atletas',e);}}else setTimeout(atWait,2000);},3000);
function atReport(){const z=at2z();return AT_ORDER.map(k=>AT_D[k].n+' '+atLv(k)).join(' · ')+' · coronas '+JSON.stringify(z.crowns);}
