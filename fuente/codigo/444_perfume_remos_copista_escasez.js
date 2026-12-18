// ============================================================ JUGABILIDAD R (18/12), 7-10: PERFUMERÍA · REMAR AL COMPÁS · EL COPISTA · AÑO DE ESCASEZ
//  (7) PERFUMERÍA (Potion Craft). Primero se prepara el aceite con astringentes para que «agarre» el olor (Plinio XIII 7: stymmata y
//      hedysmata) y luego se añaden las plantas; cada una mueve la mezcla en un mapa (fresco-cálido, floral-resinoso) hasta la zona que
//      pide el cliente. Atenas: en «los perfumes» del mercado (Aristófanes, Caballeros 1375; Teofrasto, Sobre los olores, unas décadas
//      después). Roma: en el barrio que vende incienso y perfumes (Horacio, Epístolas II 1.269-270), entre el Foro y el Velabro.
//  (8) REMAR AL COMPÁS (juegos de ritmo). Un barquero marca el paso y hay que remar a tiempo; si fallas, la barca se tuerce. En Atenas
//      se cuelan las ranas de Aristófanes («brekekekex koax koax», Ranas 209-268); en Roma, los gritos de los sirgadores y el celeuma de
//      otros barcos (Marcial IV 64.21-22). No hay que hacerles caso.
//  (9) EL COPISTA (Pentiment). En la tienda de un librero (Atenas: los libros se compraban en la orquestra del ágora, Platón, Apología
//      26d-e; Roma: el Argileto, Marcial I 3 y I 117) corriges una copia: palabras repetidas, saltos, letras confundidas, glosas que
//      se cuelan. Y luego decides qué decía el original cuando las copias no coinciden.
// (10) AÑO DE ESCASEZ (Frostpunk). Ayudas a los guardianes del trigo (Atenas, Aristóteles, Constitución de los atenienses 51.3; este
//      año se juzga a los trigueros: Lisias XXII) o al prefecto de la annona (Roma; Tácito, Anales XII 43; Suetonio, Claudio 18-19).
//      Seis semanas: comprar, vigilar a los acaparadores, fijar precios, repartir. Las ideas del gabinete (442) abren opciones.
// Prefijos per, rem, cop, esc.

// ---------------------------------------------------------------- (7) perfumería
// plantas: [id, nombre, dx (fresco − / cálido +), dy (floral − / resinoso +), icono]
const PER={atenas:{who:['Mirtale','perfumista del mercado'],at:['mercado','pir_agora'],look:{chiton:'#9a5a6a',female:true,himation:'#d8c0a0',hair:'#2a1a10'},
  P:[['rosa','pétalos de rosa',-0.12,-0.42,'🌹'],['iris','raíz de iris (lirio)',0.1,-0.28,'💜'],['azafran','azafrán',0.36,-0.08,'🟧'],['mirra','mirra',0.26,0.44,'🟤'],['mejorana','mejorana',-0.4,0.12,'🌿'],['mirto','mirto',-0.28,0.28,'🍃']],
  orders:[['Un anfitrión','«Para mi banquete de esta noche: algo cálido y profundo, que dure hasta el final».',0.38,0.32],['Una madre de la novia','«Para la boda de mi hija: floral y fresco».',-0.16,-0.44],['Un atleta','«Para después de la palestra: fresco, que huela a campo».',-0.46,0.08],['Un joven elegante','«Para el pelo, como lo llevan ahora: de iris».',0.1,-0.3]],
  note:'El perfume (mýron) se hacía con aceite y plantas, no con alcohol. Teofrasto, discípulo de Aristóteles, escribirá Sobre los olores: el de iris, el de rosas, el de mejorana o el de mirra eran de los más pedidos.'},
 roma:{who:['Cosmo','unguentarius (perfumista)'],at:['ro_castor','ro_basilica_julia'],look:{tunic:'#7a4a6a',hair:'#2a1a10'},
  P:[['rosa','rosas de Paestum',-0.12,-0.42,'🌹'],['nardo','espiga de nardo',0.3,-0.2,'🟪'],['canela','cinamomo',0.48,0.1,'🟫'],['mirra','mirra',0.26,0.44,'🟤'],['azafran','azafrán',0.36,-0.08,'🟧'],['mejorana','mejorana',-0.4,0.12,'🌿']],
  orders:[['Un senador','«Nardo para una cena elegante. Del bueno».',0.3,-0.18],['Una matrona','«Rosas para la fiesta de las Rosalia».',-0.16,-0.44],['Un liberto rico','«Algo intenso, de cinamomo y mirra, que se note cuando entro».',0.46,0.3],['Un bañista','«Algo fresco para después de las termas».',-0.42,0.08]],
  note:'Plinio dedica casi todo el libro XIII de la Historia natural a los perfumes: el de nardo era de los más apreciados (XIII 15-18). En Roma se vendían en el barrio del incienso, junto al Foro (Horacio, Epístolas II 1.269-270), y en Capua había una plaza entera de perfumistas, la Seplasia.'}};
function perD(){return PER[hjRO()?'roma':'atenas'];}
function perZ(){return hjz('per',{done:0,best:0,day:0});}
function perSetup(){const D=perD();hjPerson(D.at,-7,-3,D.look,'qj:per:x',D.who[0],D.who[1]);}
QJ.h.per=function(){const D=perD(),z=perZ();hjSay('🌹',D.who[0],D.who[1],'<p>«Tengo más clientes que manos. ¿Me ayudas a preparar un perfume? Primero el aceite, luego las plantas. Tú hueles, yo cobro, y te doy tu parte».</p><p>'+D.note+'</p><p class="sub">Perfumes hechos: '+z.done+'.</p>',[['Preparar un perfume',perOpen,'quiz'],vmBye]);};
function perOpen(){const D=perD(),z=perZ();closeDialog();const o=D.orders[(z.done+qjDay())%D.orders.length];HJ.per={o,base:null,st:false,add:[],mac:1,done:false};hjBox('🌹 Perfumería',D.who[0]+' · '+D.who[1],560);perDraw();}
function perPt(){const S=HJ.per,D=perD();let x=S.base==='oliva'?-0.1:0,y=0;let dx=0,dy=0;for(const id of S.add){const p=D.P.find(q=>q[0]===id);dx+=p[2];dy+=p[3];}const k=[0.75,1,1.2][S.mac];return[x+dx*k,y+dy*k];}
function perDraw(){const S=HJ.per,D=perD();if(!S||!HJ.box)return;let h='<p><b>'+S.o[0]+':</b> '+S.o[1]+'</p>';let btns=[];
  if(!S.base){h+='<p>1. Elige el aceite de base.</p>';btns=[['Aceite de bálano (moringa): casi no huele y no se pone rancio',()=>{S.base='balano';perDraw();}],['Aceite de oliva verde: más barato, huele un poco a fresco',()=>{S.base='oliva';perDraw();}]];hjSet(h,btns);return;}
  if(!S.st){h+='<p>2. ¿Preparas antes el aceite con astringentes (cortezas, juncos aromáticos) para que agarre el olor?</p>'+hjSrc('Plinio XIII 7 distingue en un perfume los ingredientes que espesan y fijan el aceite (stymmata) y los que le dan el olor (hedysmata).');btns=[['Sí, prepararlo (tarda más)',()=>{S.st=1;perDraw();}],['No, directamente a las plantas',()=>{S.st=-1;perDraw();}]];hjSet(h,btns);return;}
  const pt=perPt();h+='<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-start"><canvas width="280" height="280" style="width:280px;max-width:100%;background:#2a1e14;border-radius:8px"></canvas><div style="flex:1;min-width:180px"><p>3. Añade plantas (hasta 4) y elige cuánto macerar.</p><p class="sub">Llevas: '+(S.add.length?S.add.map(id=>D.P.find(p=>p[0]===id)[1]).join(', '):'nada')+'</p><div class="perP" style="display:flex;flex-wrap:wrap;gap:4px"></div><p style="margin-top:6px">Macerar: <span class="perM"></span></p></div></div>';
  const b=hjSet(h,S.done?[['Otro cliente',perOpen],['Cerrar',hjClose]]:[['Quitar la última',()=>{S.add.pop();perDraw();}],['Entregar el perfume',perGive,'background:#7a4a20']]);
  const pp=b.querySelector('.perP');for(const p of D.P){const x=document.createElement('button');x.type='button';x.innerHTML=p[4]+' '+p[1];x.disabled=S.done||S.add.length>=4;x.onclick=()=>{S.add.push(p[0]);if(aOK())try{gfNoise(AUD.ctx.currentTime,'highpass',2500,1,0.05,0.005,0.12);}catch(e){}perDraw();};pp.appendChild(x);}
  const pm=b.querySelector('.perM');['1 día','3 días','7 días'].forEach((t,i)=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.disabled=S.done;if(S.mac===i)x.style.outline='2px solid #ffd27a';x.onclick=()=>{S.mac=i;perDraw();};pm.appendChild(x);});
  const cv=b.querySelector('canvas'),c=cv.getContext('2d'),M=v=>140+v*240;c.strokeStyle='rgba(255,230,190,.25)';c.beginPath();c.moveTo(140,10);c.lineTo(140,270);c.moveTo(10,140);c.lineTo(270,140);c.stroke();
  c.fillStyle='rgba(255,230,190,.7)';c.font='11px sans-serif';c.textAlign='center';c.fillText('floral',140,12);c.fillText('resinoso',140,276);c.textAlign='left';c.fillText('fresco',4,136);c.textAlign='right';c.fillText('cálido',276,136);
  c.fillStyle='rgba(120,200,120,.25)';c.strokeStyle='#8ad08a';c.beginPath();c.arc(M(S.o[2]),M(S.o[3]),0.14*240,0,7);c.fill();c.stroke();
  let x0=S.base==='oliva'?-0.1:0,y0=0;const k=[0.75,1,1.2][S.mac];c.strokeStyle='#e8b07a';c.lineWidth=2;c.beginPath();c.moveTo(M(x0),M(y0));for(const id of S.add){const p=D.P.find(q=>q[0]===id);x0+=p[2]*k;y0+=p[3]*k;c.lineTo(M(x0),M(y0));}c.stroke();
  c.fillStyle='#ffd27a';c.beginPath();c.arc(M(pt[0]),M(pt[1]),6,0,7);c.fill();}
function perGive(){const S=HJ.per,D=perD(),z=perZ();if(!S.add.length){toast('Todavía no has puesto ninguna planta.');return;}S.done=true;const pt=perPt();const d=Math.hypot(pt[0]-S.o[2],pt[1]-S.o[3]);
  let q=Math.max(0,Math.round(100-d*220));if(S.st<0)q=Math.round(q*0.6);const good=q>=60;
  if(good){z.done++;z.best=Math.max(z.best,q);const day=qjDay();if(z.day!==day){z.day=day;hjP(q>=85?4:2);hjQ('kl',1,'Un perfume bien hecho');}else hjP(1);}try{save();}catch(e){}
  perDraw();HJ.box.querySelector('.hjB').insertAdjacentHTML('afterbegin','<p style="background:'+(good?'#3a5a2a':'#5a2a1a')+';padding:6px;border-radius:6px"><b>'+q+' / 100.</b> '+(q>=85?'«¡Exactamente esto!»':good?'«Se parece bastante a lo que quería».':'«Esto no es lo que te he pedido…»')+(S.st<0?' El olor se va enseguida: sin preparar el aceite, no agarra.':'')+'</p>');}

// ---------------------------------------------------------------- (8) remar al compás
const REM={atenas:{who:['Un barquero del Pireo','lleva gente de un muelle a otro'],at:['pir_zea','pireo'],decoy:'¡Brekekekex koax koax!',
  note:'En las Ranas de Aristófanes, Dioniso cruza la laguna remando en la barca de Caronte, que le marca el ritmo, y las ranas le cantan «brekekekex koax koax» para despistarlo (Ranas 197-268).'},
 roma:{who:['Un barquero del Tíber','cruza a la gente de una orilla a otra'],at:['ro_isla','ro_emporio'],decoy:'¡Ohé, tira!',
  note:'Desde la villa de Julio Marcial en el Janículo, dice el poeta, no se oía ni el celeuma de los marineros (el canto que marca el remo) ni los gritos de los sirgadores que remolcan las barcas por el Tíber (Marcial IV 64.21-22).'}};
function remD(){return REM[hjRO()?'roma':'atenas'];}
function remZ(){return hjz('rem',{done:0,best:0,day:0});}
function remSetup(){const D=remD();hjPerson(D.at,6,8,hjRO()?{tunic:'#5a4a3a',hair:'#3a2a1a',short:true}:{chiton:'#5a4a3a',hair:'#3a2a1a',beard:true,noHimation:true},'qj:rem:x',D.who[0],D.who[1]);}
QJ.h.rem=function(){const D=remD(),z=remZ();hjSay('🚣',D.who[0],D.who[1],'<p>«¿Me ayudas con el otro remo? Yo marco el paso: cuando suene, ¡rema! Si vas a destiempo, nos vamos contra el muelle. Y no hagas caso a los que gritan».</p><p>'+D.note+'</p><p class="sub">Travesías: '+z.done+(z.best?' · mejor '+z.best+' %':'')+'. Se rema con la barra espaciadora o tocando el botón.</p>',[['Remar',remOpen,'quiz'],vmBye]);};
function remBeep(f,dur,v,type,when,dest){if(!aOK())return;try{const c=AUD.ctx,t=when||c.currentTime,o=c.createOscillator();o.type=type||'triangle';o.frequency.value=f;o.connect(envGain(t,v||0.12,0.01,dur||0.2,dest));o.start(t);o.stop(t+(dur||0.2)+0.05);}catch(e){}}
function remOpen(){closeDialog();const N=32,beats=[];let t=2200;for(let i=0;i<N;i++){const bpm=66+i*1.1;beats.push({t,hit:false,miss:false});t+=60000/bpm;}
  const dec=[];for(let i=3;i<N-1;i+=3+Math.floor(Math.random()*3))dec.push({t:(beats[i].t+beats[i+1].t)/2,shown:false});
  const S={beats,dec,t0:performance.now(),ac0:aOK()?AUD.ctx.currentTime:0,hits:0,miss:0,extra:0,drift:0,end:false,raf:0,flash:0,dmsg:0};HJ.rem=S;if(aOK()){try{S.bus=AUD.ctx.createGain();S.bus.connect(AUD.master);}catch(e){}for(const B of beats){const w=S.ac0+B.t/1000;remBeep(hjRO()?392:440,0.16,0.1,'triangle',w,S.bus);remBeep(hjRO()?196:220,0.12,0.05,'sine',w,S.bus);}}hjBox('🚣 Remar al compás',remD().who[0],560);
  const b=hjSet('<canvas width="520" height="190" style="width:100%;display:block;background:#2a4a6a;border-radius:8px;touch-action:none"></canvas><p class="sub remI">Prepárate…</p>',[['🚣 ¡Remar! (barra espaciadora)',remHit,'font-size:1.1rem;padding:10px 18px;background:#7a4a20']]);
  HJ.keys=e=>{if(e.code==='Space'||e.code==='Enter'){if(!e.repeat)remHit(e.timeStamp);return true;}return false;};{const bt=b.querySelector('button');if(bt){bt.onclick=null;bt.onpointerdown=e=>{e.preventDefault();remHit(e.timeStamp);};}}HJ.onClose=()=>{S.end=true;cancelAnimationFrame(S.raf);try{if(S.bus)S.bus.disconnect();}catch(e){}};
  const cv=b.querySelector('canvas');const loop=()=>{if(HJ.rem!==S||S.end)return;remTick(cv);S.raf=requestAnimationFrame(loop);};loop();}
function remWin(){return gabFx('calm')?170:120;}
function remHit(ts){const S=HJ.rem;if(!S||S.end)return;const now=(ts&&ts>S.t0?ts:performance.now())-S.t0;let best=null,bd=1e9;for(const B of S.beats){if(B.hit||B.miss)continue;const d=Math.abs(B.t-now);if(d<bd){bd=d;best=B;}}
  if(best&&bd<=remWin()){best.hit=true;S.hits++;S.flash=1;S.drift*=0.6;if(aOK())try{gfNoise(AUD.ctx.currentTime,'lowpass',500,1,0.18,0.004,0.18);}catch(e){}}
  else{S.extra++;S.drift+=(Math.random()<0.5?-1:1)*0.5;S.flash=-1;}}
function remTick(cv){const S=HJ.rem,x=cv.getContext('2d'),W=520,H=190,now=performance.now()-S.t0,D=remD();
  for(const B of S.beats){if(!B.hit&&!B.miss&&now>B.t+remWin()){B.miss=true;S.miss++;S.drift+=(S.drift>=0?1:-1)*0.7+(Math.random()-0.5)*0.4;}
  }
  for(const Q of S.dec)if(!Q.shown&&now>=Q.t){Q.shown=true;S.dmsg=performance.now();if(aOK())try{gfNoise(AUD.ctx.currentTime,'bandpass',hjRO()?700:380,6,0.2,0.01,0.25);setTimeout(()=>{if(aOK())try{gfNoise(AUD.ctx.currentTime,'bandpass',hjRO()?650:330,6,0.16,0.01,0.2);}catch(e){}},180);}catch(e){}}
  S.drift=Math.max(-3,Math.min(3,S.drift*0.995));x.fillStyle='#2a4a6a';x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,255,255,.08)';for(let i=0;i<8;i++){const y=(i*30+now*0.05)%H;x.beginPath();x.moveTo(0,y);x.lineTo(W,y+8);x.stroke();}
  x.fillStyle='#8a8070';x.fillRect(0,0,26,H);x.fillRect(W-26,0,26,H);const bx=W/2+S.drift*55,by=H/2;x.save();x.translate(bx,by);x.rotate(S.drift*0.12);
  x.fillStyle='#7a5030';x.beginPath();x.ellipse(0,0,22,58,0,0,7);x.fill();const ph=S.flash>0?1:0;x.strokeStyle='#d8c0a0';x.lineWidth=4;x.beginPath();x.moveTo(-14,0);x.lineTo(-44,ph?-16:14);x.moveTo(14,0);x.lineTo(44,ph?-16:14);x.stroke();x.restore();
  S.flash*=0.9;if(Math.abs(S.flash)<0.05)S.flash=0;const hx=70;x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,H-34,W,34);x.strokeStyle='#ffd27a';x.lineWidth=2;x.beginPath();x.moveTo(hx,H-34);x.lineTo(hx,H);x.stroke();
  for(const B of S.beats){const X=hx+(B.t-now)*0.18;if(X<-10||X>W+10)continue;x.fillStyle=B.hit?'#8ad08a':B.miss?'#d06a5a':'#f1e8d8';x.beginPath();x.arc(X,H-17,B.hit||B.miss?5:8,0,7);x.fill();}
  if(performance.now()-S.dmsg<900){x.fillStyle='#c8e88a';x.font='bold 20px serif';x.textAlign='center';x.fillText(D.decoy,W/2+(hjRO()?-120:120),40);}
  if(S.flash<0){x.fillStyle='rgba(208,106,90,.3)';x.fillRect(0,0,W,H);}
  const done=S.beats.filter(B=>B.hit||B.miss).length;const I=HJ.box&&HJ.box.querySelector('.remI');if(I)I.textContent='Paladas a tiempo: '+S.hits+' · fallos: '+(S.miss+S.extra)+' · '+done+' de '+S.beats.length;
  if(done>=S.beats.length&&!S.end){S.end=true;setTimeout(remEnd,400);}}
function remEnd(){const S=HJ.rem,D=remD(),z=remZ();if(!HJ.box)return;const pct=Math.max(0,Math.round(100*(S.hits-S.extra*0.5)/S.beats.length));const good=pct>=65;
  if(good){z.done++;z.best=Math.max(z.best,pct);const d=qjDay();if(z.day!==d){z.day=d;hjP(pct>=90?3:2);hjQ('ar',1,'Remas al compás');}}try{save();}catch(e){}
  hjSet('<p><b>'+pct+' %</b> · '+(pct>=90?'«¡Como una trirreme de la Páralos!»':good?'«Llegamos derechos. Bien remado».':'«¡Nos hemos ido contra el muelle! Otra vez, y no escuches '+(hjRO()?'a los sirgadores':'a las ranas')+'».')+'</p>'+hjSrc(D.note),[['Otra travesía',remOpen],['Cerrar',hjClose]]);}

// ---------------------------------------------------------------- (9) el copista
// copia: cadena con las palabras; las erróneas van como [palabra, tipo]; tipos: dit (repetida), hap (falta algo antes), let (letra confundida), glo (glosa)
const COP_T={dit:'ditografía: el copista escribió dos veces lo mismo',hap:'salto: al copista se le fue la vista a otra palabra igual y se comió lo de en medio',let:'letras confundidas: en mayúsculas, sin espacios, muchas letras se parecen',glo:'glosa: una nota del margen se ha colado en el texto'};
const COP={atenas:{who:['Un librero','vende rollos en la orquestra del ágora'],at:['eponimos','poikile'],
  ex:[['Odisea I 1-3 (abreviado)','Háblame, Musa, del hombre de muchos recursos que anduvo errante largo tiempo y vio las ciudades de muchos hombres y conoció su manera de pensar.',
    ['Háblame,','Musa,','del','hombre','de','muchos','recursos','que','anduvo',['anduvo','dit'],'errante','largo','tiempo','y','vio','las','ciudades','de','muchos',['conoció','hap'],'su',['manera','let','mañera'],'de','pensar.']],
   ['Hesíodo, Trabajos y días 289-290','Delante de la virtud, los dioses inmortales pusieron el sudor; largo y empinado es el camino hasta ella.',
    ['Delante','de','la','virtud,','los','dioses',['(es','glo','(es decir, los olímpicos)'],'inmortales','pusieron','el','sudor;','largo','y',['empinado','let','empinaclo'],'es','el','camino',['camino','dit'],'hasta','ella.']],
   ['Píndaro, Olímpica I 1-2','Lo mejor es el agua; y el oro, como fuego ardiente en la noche, brilla por encima de toda riqueza soberbia.',
    ['Lo','mejor','es','el','agua;','y','el','oro,','como',['fuego','let','juego'],'ardiente','en','la','noche,',['por','hap'],'encima','de','toda',['toda','dit'],'riqueza','soberbia.']]],
  stem:{q:'Tres copias de Hesíodo. La copia B se hizo copiando la A. ¿Qué decía el original?',v:[['A','«largo y llano es el camino»'],['B','«largo y llano es el camino»'],['C','«largo y empinado es el camino»']],opts:['llano','empinado'],ok:'empinado',
   why:'B copia a A, así que A y B valen como un solo testigo: no se cuentan las copias, sino los testigos independientes. Y además «llano» no tiene sentido: Hesíodo dice que a la virtud se llega con esfuerzo.'}},
 roma:{who:['Atrecto','librero del Argileto'],at:['ro_basilica_emilia','ro_curia'],
  ex:[['Catulo 5.1-3','Vivamos, Lesbia mía, y amemos, y las habladurías de los viejos demasiado severos, todas, valorémoslas en un as.',
    ['Vivamos,','Lesbia','mía,','y','amemos,',['las','hap'],'habladurías','de','los','viejos','demasiado',['severos,','let','sevenos,'],'todas,','valorémoslas','en','un','as.']],
   ['Horacio, Odas III 30.1-2','He levantado un monumento más duradero que el bronce y más alto que la mole regia de las pirámides.',
    ['He','levantado','un','monumento','más','duradero','que','el','bronce','y','más','alto','que','la','mole',['mole','dit'],'regia',['(de','glo','(de los reyes de Egipto)'],'de','las',['pirámides.','let','pirámídes.']]],
   ['Ovidio, Metamorfosis I 1-2','Mi espíritu me lleva a contar las formas cambiadas en cuerpos nuevos; dioses, inspirad mi empresa.',
    ['Mi','espíritu','me','lleva','a','contar','las','formas',['cambiadas','let','cambladas'],'en','cuerpos','nuevos;',['nuevos;','dit'],'dioses,','inspirad','mi','empresa.']]],
  stem:{q:'Eneida I 2-3: «…Italiam, fato profugus, ___ venit litora». Los manuscritos no coinciden. ¿Qué escribirías?',v:[['La mayoría de los manuscritos','«Lavinaque», una forma rara del adjetivo'],['Otros manuscritos','«Laviniaque», la forma corriente']],opts:['Lavinaque','Laviniaque'],ok:'*',
   why:'Los editores todavía lo discuten. «Lavinaque» es la lectura más difícil: un copista tiende a cambiar lo raro por lo corriente, no al revés (por eso los filólogos prefieren a menudo la lectura difícil). «Laviniaque» es más normal, pero para que encaje en el verso hay que leer la i como consonante. Lo importante es saber justificar la elección.'}}};
function copD(){return COP[hjRO()?'roma':'atenas'];}
function copZ(){return hjz('cop',{n:0,ok:0,stem:0,day:0});}
function copSetup(){const D=copD();hjPerson(D.at,-5,8,hjRO()?{tunic:'#6a5a4a',hair:'#3a2a1a'}:{chiton:'#6a5a4a',hair:'#3a2a1a',beard:true},'qj:cop:x',D.who[0],D.who[1]);}
QJ.h.cop=function(){const D=copD(),z=copZ();hjSay('📜',D.who[0],D.who[1],'<p>«'+(hjRO()?'Copiamos deprisa: tengo cinco copistas y todos se equivocan. ¿Me revisas una copia antes de venderla?':'Los rollos se copian a mano y cada copista mete sus errores. ¿Me ayudas a revisar una copia?')+'»</p><p class="sub">Copias revisadas: '+z.n+' (perfectas '+z.ok+').</p>',
  [['Corregir una copia',()=>copOpen(),'quiz'],['¿Qué decía el original?',copStem,'quiz'],vmBye]);};
function copOpen(i){const D=copD(),z=copZ();closeDialog();const k=i!==undefined?i:z.n%D.ex.length,E=D.ex[k];HJ.cop={k,E,mark:new Set(),done:false};hjBox('📜 El copista',D.who[0]+' · '+E[0],600);copDraw();}
function copDraw(){const S=HJ.cop;if(!S||!HJ.box)return;const E=S.E;
  const words=E[2].map((w,i)=>{const txt=Array.isArray(w)?(w[2]||w[0]):w;const bad=Array.isArray(w);const m=S.mark.has(i);let st='cursor:pointer;padding:1px 3px;border-radius:3px;display:inline-block;margin:1px';
    if(S.done)st+=bad&&m?';background:#3a6a2a':bad?';background:#8a5a1a':m?';background:#7a2a1a':'';else if(m)st+=';background:#7a4a20;outline:1px solid #ffd27a';return '<span data-i="'+i+'" style="'+st+'">'+txt+'</span>';}).join(' ');
  const b=hjSet('<p><b>El original</b> (el rollo del que se copia):</p><p style="background:#e8d8b0;color:#2a1a10;padding:8px;border-radius:6px;font-family:serif">'+E[1]+'</p><p><b>La copia</b>: toca las palabras con error. Si falta algo, toca la palabra que va justo después del hueco.</p><p style="background:#f2e8cc;color:#2a1a10;padding:8px;border-radius:6px;font-family:serif;line-height:1.8">'+words+'</p><div class="copR"></div>',
    S.done?[['Otra copia',()=>copOpen((S.k+1)%copD().ex.length)],['Cerrar',hjClose]]:[['Entregar la revisión',copCheck,'background:#7a4a20']]);
  if(!S.done)b.querySelectorAll('span[data-i]').forEach(s=>s.onclick=()=>{const i=+s.dataset.i;if(S.mark.has(i))S.mark.delete(i);else S.mark.add(i);copDraw();});}
function copCheck(){const S=HJ.cop,z=copZ();S.done=true;const E=S.E;let hit=0,tot=0,fp=0;const found=[];E[2].forEach((w,i)=>{if(Array.isArray(w)){tot++;if(S.mark.has(i)){hit++;}found.push('<li>'+(S.mark.has(i)?'✔':'✘')+' «'+(w[2]||w[0])+'»: '+COP_T[w[1]]+'.</li>');}else if(S.mark.has(i))fp++;});
  const perfect=hit===tot&&!fp;z.n++;if(perfect)z.ok++;const d=qjDay();if(hit>=tot-1&&z.day!==d){z.day=d;hjP(perfect?3:2);hjQ('so',1,'Revisas una copia');}try{save();}catch(e){}
  copDraw();HJ.box.querySelector('.copR').innerHTML='<p><b>'+hit+' de '+tot+' errores encontrados</b>'+(fp?' · '+fp+' palabra(s) buena(s) marcada(s) por error':'')+'. '+(perfect?'«¡Perfecta! Esta la vendo cara».':'')+'</p><ul style="margin:0 0 0 18px;padding:0;font-size:.9rem">'+found.join('')+'</ul><p class="sub">Así cambian los textos con los siglos: cada copia hereda los errores de la anterior y añade los suyos. Por eso los filólogos comparan muchas copias.</p>';}
function copStem(){const D=copD(),z=copZ(),T=D.stem;closeDialog();hjBox('📜 ¿Qué decía el original?',D.who[0],560);
  hjSet('<p>'+T.q+'</p><ul style="margin:0 0 0 18px;padding:0">'+T.v.map(v=>'<li><b>'+v[0]+':</b> '+v[1]+'</li>').join('')+'</ul>',T.opts.map(o=>[o,()=>{const ok=T.ok==='*'||o===T.ok;if(ok&&!z.stem){z.stem=1;hjQ('so',1,'Eliges bien entre dos lecturas');hjP(2);try{save();}catch(e){}}
    hjSet('<p>'+(T.ok==='*'?'Eliges «'+o+'».':ok?'✔ Eso es: «'+o+'».':'✘ No: el original decía «'+T.ok+'».')+'</p><p>'+T.why+'</p>',[['Cerrar',hjClose]]);}]));}

// ---------------------------------------------------------------- (10) año de escasez
const HAMB={atenas:{who:['Un guardián del trigo','sitophýlax del Pireo'],at:['pir_agora','mercado'],cur:'talentos',
  intro:'«Este invierno los corsarios de Egina no dejan llegar los barcos al Pireo, y en el mercado ya se habla de hambre. Somos los guardianes del trigo: vigilamos que se venda a precio justo. Ayúdame estas seis semanas».',
  ctx:'En el 388-387 a.C. los barcos de Egina y la flota espartana de Teleutias atacaban a los mercantes que iban al Pireo (Jenofonte, Helénicas V 1.19-24). Atenas vivía del trigo que llegaba por mar.',
  acts:[['buy','Encargar un cargamento del Ponto (4 talentos; llega la semana que viene, si no lo detienen)'],['cap','Fijar un precio máximo (la gente se calma, pero algún mercader se irá a otro puerto)'],['hoard','Vigilar a los acaparadores: nadie puede comprar más de 50 cestas de golpe (Lisias XXII 5-6)'],['dole','Vender barato a los pobres con dinero de la ciudad (3 talentos)'],['ask','Pedir a los ricos una contribución voluntaria (epídosis)'],['wait','No hacer nada más: que el mercado se ajuste solo']],
  end:'Este mismo año se juzga a los trigueros que compraron más de lo permitido y subieron el precio: Lisias escribió la acusación (Lisias XXII). Los guardianes del trigo, que eran cinco en la ciudad y cinco en el Pireo y más tarde muchos más, vigilaban el precio del grano, de la harina y el peso del pan (Aristóteles, Constitución de los atenienses 51.3).'},
 roma:{who:['Un ayudante del prefecto de la annona','lleva las cuentas del trigo'],at:['ro_horrea','ro_emporio'],cur:'millones de sestercios',
  intro:'«Con el incendio de este año y el desastre de Campania del año pasado, el trigo de Egipto llega tarde y la plebe se inquieta. El prefecto de la annona me ha encargado estas seis semanas. ¿Me ayudas?»',
  ctx:'Una vez, en tiempos de Claudio, se descubrió que en Roma quedaba trigo para quince días (Tácito, Anales XII 43). Claudio prometió cubrir las pérdidas a los navieros que trajeran trigo en invierno (Suetonio, Claudio 18-19).',
  acts:[['buy','Fletar un barco de Alejandría (4 millones; llega la semana que viene, si el mar lo permite)'],['cap','Fijar un precio máximo (la plebe se calma, pero algún mercader se irá a otro puerto)'],['hoard','Que los ediles vigilen a los que acaparan y a los panaderos'],['dole','Repartir trigo a la plebe del reparto (3 millones)'],['ask','Pedir a un senador rico que pague un reparto (evergetismo)'],['wait','No hacer nada más: que el mercado se ajuste solo']],
  end:'La annona era una de las grandes tareas del emperador: el trigo de Egipto y de África llegaba a Puteoli y a Ostia y se guardaba en almacenes como los de Galba. Tito, este año, ayudó con su propio dinero a las víctimas del Vesubio y del incendio (Suetonio, Tito 8.3-4).'}};
function hamD(){return HAMB[hjRO()?'roma':'atenas'];}
function hamZ(){return hjz('esc',{done:0,best:0});}
function hamSetup(){const D=hamD();hjPerson(D.at,8,4,hjRO()?{tunic:'#7a6a4a',hair:'#3a2a1a'}:{chiton:'#7a6a4a',hair:'#8a8a8a',beard:true},'qj:esc:x',D.who[0],D.who[1]);}
QJ.h.esc=function(){const D=hamD(),z=hamZ();hjSay('🌾',D.who[0],D.who[1],'<p>'+D.intro+'</p><p>'+D.ctx+'</p><p class="sub">Años de escasez superados: '+z.done+(z.best?' · mejor nota '+z.best:'')+'.</p>',[['Empezar las seis semanas',hamOpen,'quiz'],vmBye]);};
function hamOpen(){closeDialog();HJ.esc={wk:1,stock:5,fund:10,price:115,unrest:30,hoard:1,ship:0,shipLate:0,capped:0,short:0,pick:[],log:[],end:false};hjBox('🌾 Año de escasez',hamD().who[0],600);hamDraw();}
function hamBar(v,max,col){return '<div style="height:8px;background:#3a2a1a;border-radius:4px;width:140px;display:inline-block;vertical-align:middle"><div style="height:8px;width:'+Math.max(0,Math.min(100,v/max*100))+'%;background:'+col+';border-radius:4px"></div></div>';}
function hamActs(){const D=hamD(),L=D.acts.slice();if(gabHas('saben'))L.splice(5,0,['expert','💭 Que un experto fije el precio justo (idea: que gobiernen los que saben)']);if(gabHas('todos'))L.splice(5,0,['vote','💭 '+(hjRO()?'Que la plebe decida el reparto en asamblea':'Llevar el reparto a la Asamblea')+' (idea: la justicia es de todos)']);return L;}
function hamDraw(){const S=HJ.esc,D=hamD();if(!S||!HJ.box)return;if(S.end)return hamEnd();
  const st='<div style="display:grid;grid-template-columns:auto 1fr;gap:3px 10px;font-size:.9rem;align-items:center">'+
    '<span>🌾 Trigo en los almacenes</span><span>'+hamBar(S.stock,14,'#d8c078')+' '+S.stock+' semanas</span><span>💰 Caja</span><span>'+hamBar(S.fund,16,'#c8a848')+' '+S.fund+' '+D.cur+'</span>'+
    '<span>⚖ Precio del pan</span><span>'+hamBar(S.price,220,'#d0884a')+' '+S.price+' %</span><span>😠 Descontento</span><span>'+hamBar(S.unrest,100,'#c05a4a')+' '+S.unrest+'</span>'+
    '<span>🕳 Acaparamiento</span><span>'+'●'.repeat(S.hoard)+'○'.repeat(Math.max(0,3-S.hoard))+'</span></div>';
  const acts=hamActs().map(a=>'<label style="display:block;margin:3px 0;cursor:pointer"><input type="checkbox" data-a="'+a[0]+'"'+(S.pick.includes(a[0])?' checked':'')+'> '+a[1]+'</label>').join('');
  const b=hjSet('<p><b>Semana '+S.wk+' de 6</b>'+(S.ship?' · Un cargamento viene de camino.':'')+'</p>'+st+'<p style="margin-top:8px">Elige <b>dos</b> medidas para esta semana:</p>'+acts+(S.log.length?'<div style="margin-top:6px;font-size:.88rem;border-left:3px solid #6a4a30;padding-left:8px">'+S.log.slice(-3).join('<br>')+'</div>':''),[['Pasar la semana',hamTurn,'background:#7a4a20']]);
  b.querySelectorAll('input[data-a]').forEach(i=>i.onchange=()=>{const a=i.dataset.a;if(i.checked){if(S.pick.length>=2){i.checked=false;toast('Solo dos medidas por semana.');return;}S.pick.push(a);}else S.pick=S.pick.filter(x=>x!==a);});}
function hamTurn(){const S=HJ.esc,D=hamD(),ro=hjRO();if(S.pick.length<1){toast('Elige al menos una medida.');return;}const L=[];const r=Math.random;
  for(const a of S.pick){
    if(a==='buy'){if(S.fund>=4){S.fund-=4;S.ship+=5;L.push('Encargas un cargamento.');}else L.push('No hay dinero para el cargamento.');}
    if(a==='cap'){S.capped=2;S.unrest-=10;S.price=Math.min(S.price,130);L.push('Fijas un precio máximo: la gente respira.');}
    if(a==='hoard'){S.hoard=Math.max(0,S.hoard-1);S.unrest-=4;L.push(ro?'Los ediles vigilan los almacenes privados.':'Los guardianes vigilan a los trigueros.');}
    if(a==='dole'){if(S.fund>=3&&S.stock>=1){S.fund-=3;S.stock-=1;S.unrest-=15;L.push('Repartes trigo barato a los que más lo necesitan.');}else L.push('No hay con qué hacer el reparto.');}
    if(a==='ask'){const g=3+Math.floor(r()*3);S.fund+=g;S.unrest+=2;L.push((ro?'Un senador':'Un rico')+' aporta '+g+' '+D.cur+(r()<0.5?', y quiere que se sepa.':'.'));}
    if(a==='expert'){S.price=Math.round(S.price*0.85);S.unrest-=6;L.push('Un experto calcula el precio justo: el precio baja sin espantar a los mercaderes. Pero hay quien pregunta quién lo ha elegido a él.');}
    if(a==='vote'){if(S.fund<1){L.push('No hay caja ni para convocar el reparto.');continue;}S.unrest-=14;S.fund-=1;L.push(ro?'La plebe acepta mejor un reparto que ha votado ella.':'La Asamblea vota el reparto: tarda, pero nadie dice que es injusto.');}
    if(a==='wait'){L.push('No haces nada más.');}}
  const ev=r();if(ev<0.22){S.price+=15;S.hoard=Math.min(3,S.hoard+1);L.push('⚠ Corre el rumor de que se ha hundido un barco de trigo: los vendedores suben el precio en un día (Lisias XXII 14).');}
  else if(ev<0.36&&S.ship){S.shipLate=1;L.push(ro?'⚠ Una tormenta retiene en Puteoli el barco que esperabas.':'⚠ Los barcos de Egina retienen el cargamento: llegará una semana tarde.');}
  else if(ev<0.5){S.stock+=2;L.push('Llega un mercante que nadie esperaba: +2 semanas de trigo.');}
  if(S.ship&&!S.shipLate&&r()<0.12){S.ship=0;L.push(ro?'✘ El barco de Alejandría se ha perdido en una tormenta: la carga no llegará.':'✘ El cargamento se ha perdido: los corsarios de Egina se lo han llevado. La tripulación está a salvo, el trigo no.');}
  if(S.ship&&!S.shipLate){S.stock+=S.ship;L.push('Llega el cargamento: +'+S.ship+' semanas de trigo.');S.ship=0;}else S.shipLate=0;
  S.stock+=S.capped?0:1;if(S.capped)S.capped--;S.stock-=2+S.hoard*0.5;S.unrest+=4;S.stock=Math.round(S.stock*10)/10;
  if(S.stock<=0){S.stock=0;S.short++;S.unrest+=20;L.push('✘ Se acaba el trigo en los almacenes: colas y gritos en el mercado.');}
  S.price=Math.max(80,Math.min(220,Math.round(S.price+(5-S.stock)*7+S.hoard*5-(S.pick.includes('cap')?20:0))));S.unrest+=Math.max(0,Math.round((S.price-120)/8));S.unrest=Math.max(0,Math.min(100,Math.round(S.unrest)));
  S.log.push('<b>Semana '+S.wk+':</b> '+L.join(' '));S.pick=[];S.wk++;if(S.wk>6||S.unrest>=100)S.end=true;hamDraw();}
function hamEnd(){const S=HJ.esc,D=hamD(),z=hamZ();const sc=Math.max(0,Math.min(100,Math.round(100-S.unrest*0.7-S.short*12+Math.min(10,S.fund)+Math.min(10,S.stock*1.5))));const good=sc>=60&&S.unrest<100;
  if(good){z.done++;z.best=Math.max(z.best,sc);if(z.done===1){hjQ('kl',2,'Superas un año de escasez');hjQ('lo',1);hjP(5);}else hjP(2);}try{save();}catch(e){}
  hjSet('<p><b>'+(S.unrest>=100?'La ciudad se ha alborotado: el descontento llegó al máximo.':'Han pasado las seis semanas.')+'</b> Nota: <b>'+sc+'</b> / 100.</p><p>Semanas sin trigo: '+S.short+' · descontento final: '+S.unrest+' · caja: '+S.fund+' '+D.cur+'.</p><p>'+D.end+'</p>'+
    (gabHas('saben')||gabHas('todos')?'<p class="sub">Las ideas de tu gabinete te han abierto otras salidas. ¿Es mejor que decida un experto o que decidan todos? Es la misma pregunta que se hacían Platón y los demócratas.</p>':'<p class="sub">Si haces tuyas algunas ideas del gabinete, aquí aparecerán otras salidas.</p>'),[['Volver a empezar',hamOpen],['Cerrar',hjClose]]);}

QJ_SETUP.push(['hj3',()=>{if(HJ_OFF)return;perSetup();remSetup();copSetup();hamSetup();}]);
function hjReport3(){if(HJ_OFF)return 'Jugabilidad R (7-10): apagada';const p=perZ(),r=remZ(),c=copZ(),e=hamZ();return 'Jugabilidad R (7-10): perfumes '+p.done+' (mejor '+p.best+') · travesías '+r.done+' (mejor '+r.best+' %) · copias '+c.n+' (perfectas '+c.ok+') · escasez '+e.done+' (mejor '+e.best+')';}
