// ============================================================ JUGABILIDAD R (18/12), 4-6: ESTIBAR LA BODEGA · ¿QUIÉN ES QUIÉN? · FUNDAR UNA COLONIA
//  (4) ESTIBAR LA BODEGA (Tetris, Unpacking). En el Pireo o en el Emporio un patrón te pide cargar su barco: eliges la pieza y la dejas
//      caer en una columna de la bodega. Lo pesado, abajo; el peso, repartido a babor y estribor; nada pesado encima de lo frágil. Al
//      zarpar, el barco se inclina según cómo lo hayas cargado. Como en los pecios: el de Kirenia (s. IV a.C., unas 400 ánforas, almendras
//      y 29 muelas de molino) y los romanos con lingotes de plomo de Hispania y ánforas de aceite de la Bética.
//  (5) ¿QUIÉN ES QUIÉN? (Return of the Obra Dinn). Una escena quieta con seis personas: hay que deducir el nombre y el papel de cada
//      una con las pistas. Cuando aciertas tres, quedan fijadas. Atenas: la procesión de las Panateneas (canéfora, metecos con bandejas
//      y sombrillas, ancianos con ramas de olivo: Jenofonte, Banquete 4.17; Eliano, Historias curiosas VI 1). Roma: la salutatio de la
//      mañana en casa de un patrono (Marcial III 36 y IV 8; Juvenal I 95-96), donde los nombres delatan quién es esclavo y quién liberto.
//  (6) FUNDAR UNA COLONIA (Cities: Skylines). En un terreno con costa, río, colina, marisma y manantial colocas el ágora o el foro, el
//      templo, el puerto, las casas, la necrópolis… y se valora con los criterios antiguos: Hipódamo y Aristóteles (Política II 8 y VII
//      11) en Atenas; Vitruvio (I 4-7), los agrimensores y las Doce Tablas (enterrar fuera de la ciudad) en Roma.
// Prefijos est, qeq, col. Partida en state.qj.hj_*.

// ---------------------------------------------------------------- (4) estibar la bodega
// piezas: [id, nombre, peso (1-5), frágil, icono, color]
const EST={atenas:{who:['Eudemo','patrón de un mercante de Rodas'],at:['pireo','pir_zea'],
  items:[['muela','muela de molino',5,0,'⚙','#8a8580'],['vino','ánfora de vino de Rodas',2,0,'🏺','#b06a3a'],['almendra','saco de almendras',1,0,'🌰','#c8a878'],['aceite','ánfora de aceite',2,0,'🏺','#9a8a3a'],['lana','fardo de lana',1,0,'🧶','#d8d0c0'],['vasos','caja de vasos pintados',1,1,'🏺','#2a2a2a']],
  order:{muela:3,vino:8,almendra:4,aceite:4,lana:2,vasos:2},
  note:'El barco de Kirenia, que se hundió a finales de este siglo frente a Chipre, llevaba unas 400 ánforas (casi todas de Rodas), almendras y 29 muelas de molino. Las muelas, muy pesadas, iban abajo y hacían de lastre.'},
 roma:{who:['Gayo Sentio Félix','patrón de una oneraria'],at:['ro_emporio','ro_portuno'],
  items:[['plomo','lingote de plomo de Hispania',4,0,'▬','#7a7a8a'],['oliva','ánfora de aceite de la Bética',3,0,'🏺','#9a8a3a'],['garo','ánfora de garo',2,0,'🏺','#b06a3a'],['trigo','saco de trigo',1,0,'🌾','#d8c078'],['tejas','pila de tejas',3,0,'▤','#b05a3a'],['vidrio','caja de vidrio',1,1,'🫙','#6ab0b0']],
  order:{plomo:3,oliva:7,garo:5,trigo:4,tejas:2,vidrio:2},
  note:'En muchos pecios romanos los lingotes de plomo de Hispania van en el fondo y encima las ánforas de aceite de la Bética (las Dressel 20, redondas y pesadas). En pecios como el de la Madrague de Giens las ánforas se colocaban en capas, calzadas con ramas y paja.'}};
const EST_C=7,EST_R=4;
function estOk(c,r){return r>0||(c>0&&c<EST_C-1);}   // fila 0 (el fondo) más estrecha: el casco
function estD(){return EST[hjRO()?'roma':'atenas'];}
function estZ(){return hjz('est',{done:0,best:0,day:0});}
function estSetup(){const D=estD();hjPerson(D.at,7,-5,hjRO()?{tunic:'#4a5a6a',hair:'#3a2a1a'}:{chiton:'#4a5a6a',hair:'#3a2a1a',beard:true},'qj:est:x',D.who[0],D.who[1]);}
QJ.h.est=function(){const D=estD(),z=estZ();hjSay('⚓',D.who[0],D.who[1],'<p>«Zarpamos con la próxima brisa y mis hombres están en la taberna. ¿Me ayudas a cargar la bodega? Lo pesado abajo, el peso bien repartido y lo frágil sin nada pesado encima. Si el barco va torcido, la primera ola nos tumba».</p><p>'+D.note+'</p><p class="sub">Cargas hechas: '+z.done+(z.best?' · mejor nota '+z.best:'')+'.</p>',[['Cargar la bodega',estOpen,'quiz'],vmBye]);};
function estOpen(){const D=estD();closeDialog();const S={g:Array.from({length:EST_C},()=>[]),left:Object.assign({},D.order),sel:Object.keys(D.order)[0],hist:[],done:false};HJ.est=S;
  hjBox('⚓ Estibar la bodega',D.who[0]+' · '+D.who[1],560);estDraw();}
function estIt(id){return estD().items.find(x=>x[0]===id);}
function estDraw(){const S=HJ.est,D=estD();if(!S||!HJ.box)return;const rem=Object.values(S.left).reduce((a,b)=>a+b,0);
  const pal=D.items.map(I=>'<button type="button" data-s="'+I[0]+'" style="'+(S.sel===I[0]?'outline:2px solid #ffd27a;':'')+(S.left[I[0]]?'':'opacity:.35;')+'">'+I[4]+' '+I[1]+' ×'+(S.left[I[0]]||0)+' <span style="opacity:.6">('+(I[3]?'frágil':'peso '+I[2])+')</span></button>').join(' ');
  const b=hjSet('<p class="sub">Elige una pieza y toca la columna donde quieres dejarla caer. Quedan '+rem+'.</p><div style="display:flex;flex-wrap:wrap;gap:4px;font-size:.84rem">'+pal+'</div><canvas width="520" height="250" style="width:100%;max-width:520px;display:block;margin:8px auto;cursor:pointer;touch-action:none"></canvas><div class="estInfo" style="font-size:.9rem"></div>',
    [['Deshacer',()=>{const h=S.hist.pop();if(!h)return;const col=S.g[h.c];col.pop();if(col.length===1&&col[0]===null)col.pop();S.left[h.id]=(S.left[h.id]||0)+1;S.sel=h.id;estDraw();}],['Empezar de nuevo',estOpen]].concat(rem?[]:[['¡Listo! Zarpar',estSail,'background:#7a4a20']]));
  b.querySelectorAll('button[data-s]').forEach(x=>x.onclick=()=>{S.sel=x.dataset.s;estDraw();});
  const cv=b.querySelector('canvas');estPaint(cv,0);cv.onclick=e=>{const r=cv.getBoundingClientRect();estDrop(Math.max(0,Math.min(EST_C-1,Math.floor(((e.clientX-r.left)/r.width*520-20)/((520-40)/EST_C)))));};
  b.querySelector('.estInfo').innerHTML=estScoreHtml(false);}
function estDrop(c){const S=HJ.est;if(!S||S.done||!S.left[S.sel])return;const col=S.g[c];let r=col.length;if(r===0&&!estOk(c,0))r=1;
  if(r>=EST_R){toast('Esa columna está llena.');return;}if(r===1&&col.length===0){col.push(null);}col.push(S.sel);S.left[S.sel]--;S.hist.push({c,id:S.sel});
  if(!S.left[S.sel]){const n=Object.keys(S.left).find(k=>S.left[k]);if(n)S.sel=n;}if(aOK())try{gfNoise(AUD.ctx.currentTime,'lowpass',300,1,0.12,0.005,0.15);}catch(e){}estDraw();}
function estCells(){const S=HJ.est,out=[];S.g.forEach((col,c)=>col.forEach((id,r)=>{if(id)out.push({c,r,id,I:estIt(id)});}));return out;}
function estScore(){const cs=estCells();let W=0,M=0,T=0,broken=0;for(const x of cs){const w=x.I[2];W+=w;M+=w*x.r;T+=w*(x.c-(EST_C-1)/2);
    if(x.I[3]){const col=HJ.est.g[x.c];for(let r=x.r+1;r<col.length;r++){const J=col[r]&&estIt(col[r]);if(J&&J[2]>=2){broken++;break;}}}}
  const cg=W?M/W:0,tilt=W?T/W:0;const s=Math.max(0,Math.round(100-Math.max(0,cg-0.9)*45-Math.abs(tilt)*55-broken*20));return{cg,tilt,broken,s};}
function estScoreHtml(fin){const k=estScore();return 'Altura del peso: <b>'+(k.cg<1.1?'baja':k.cg<1.6?'media':'alta')+'</b> · Reparto: <b>'+(Math.abs(k.tilt)<0.25?'equilibrado':k.tilt>0?'cargado a estribor':'cargado a babor')+'</b>'+(k.broken?' · <b style="color:#ff9a7a">'+k.broken+' caja(s) frágil(es) aplastada(s)</b>':'')+(fin?' · Nota: <b>'+k.s+'</b>':'');}
function estPaint(cv,tilt){const x=cv.getContext('2d'),W=520,H=250,S=HJ.est,cw=(W-40)/EST_C,ch=46;x.clearRect(0,0,W,H);x.save();x.translate(W/2,H-20);x.rotate(tilt);x.translate(-W/2,-(H-20));
  x.fillStyle='#2a4a6a';x.fillRect(0,H-30,W,30);x.fillStyle='#6a4a2a';x.beginPath();x.moveTo(10,H-30-EST_R*ch-6);x.lineTo(W-10,H-30-EST_R*ch-6);x.lineTo(W-20-cw*0.6,H-24);x.lineTo(20+cw*0.6,H-24);x.closePath();x.fill();
  for(let c=0;c<EST_C;c++)for(let r=0;r<EST_R;r++){const X=20+c*cw,Y=H-30-(r+1)*ch;if(!estOk(c,r))continue;x.strokeStyle='rgba(255,230,190,.18)';x.strokeRect(X+1,Y+1,cw-2,ch-2);}
  if(S)S.g.forEach((col,c)=>col.forEach((id,r)=>{if(!id)return;const I=estIt(id),X=20+c*cw,Y=H-30-(r+1)*ch;x.fillStyle=I[5];x.fillRect(X+3,Y+3,cw-6,ch-6);x.font='24px serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(I[4],X+cw/2,Y+ch/2);
    x.font='10px sans-serif';x.fillStyle='rgba(255,255,255,.85)';x.fillText(I[3]?'frágil':'×'+I[2],X+cw/2,Y+ch-8);}));
  x.fillStyle='rgba(255,230,190,.6)';x.font='11px sans-serif';x.textAlign='left';x.fillText('babor',4,14);x.textAlign='right';x.fillText('estribor',W-4,14);x.restore();}
function estSail(){const S=HJ.est,D=estD(),z=estZ();if(!S||S.done)return;S.done=true;const k=estScore();const cv=HJ.box.querySelector('canvas');let t=0;const goal=Math.max(-0.35,Math.min(0.35,k.tilt*0.6+(k.cg>1.6?Math.sign(k.tilt||1)*0.08:0)));
  const anim=()=>{if(!HJ.box||HJ.est!==S)return;t+=0.04;const a=goal*Math.min(1,t)+Math.sin(t*3)*0.03*(1+k.cg);estPaint(cv,a);if(t<2.2)requestAnimationFrame(anim);else estEnd(k);};anim();}
function estEnd(k){const S=HJ.est,D=estD(),z=estZ();const good=k.s>=70;if(good){z.done++;z.best=Math.max(z.best,k.s);const d=qjDay();if(z.day!==d){z.day=d;hjP(k.s>=90?4:2);hjQ('ar',1,'Cargas bien un barco');}else hjP(1);}try{save();}catch(e){}
  const b=HJ.box.querySelector('.estInfo');if(b)b.innerHTML=estScoreHtml(true)+'<p>'+(k.s>=90?'«¡Va derecho como un junco! Te pago con gusto».':good?'«Escora un poco, pero navegará».':'«¡Así no salgo del puerto! Mira cómo se tumba. Hay que rehacerla».')+'</p>'+hjSrc(D.note)+'<p style="margin-top:6px"><button type="button" class="estAg">'+(good?'Cargar otro barco':'Rehacer la carga')+'</button></p>';
  const ag=HJ.box.querySelector('.estAg');if(ag)ag.onclick=estOpen;}

// ---------------------------------------------------------------- (5) ¿quién es quién?
// figuras (de izquierda a derecha): [nombre, papel, dibujo]; dibujo: c color de la ropa, h alto, f mujer, o anciano, k niño, s sentado, i iconos
const QEQ={atenas:{title:'La procesión de las Panateneas',at:['pompeion','dipilon','ceramico'],who:['Un pintor de vasos','quiere pintar la procesión sin equivocarse'],
  intro:'La procesión de las Panateneas va del Dípilon a la Acrópolis. El pintor la ha dibujado (avanza hacia la izquierda: el de la izquierda va el primero) y necesita saber quién es cada uno.',
  roles:[['Flautista','toca el aulós y marca el paso'],['Canéfora','muchacha de familia ilustre que lleva la cesta sagrada en la cabeza'],['Escafefóro','meteco con túnica de color que lleva una bandeja (skáphē) con ofrendas'],['Escíadéfora','hija de metecos que lleva una sombrilla (o una silla) para las canéforas'],['Hidriáforo','joven que lleva una hidria al hombro, como en el friso del Partenón'],['Talóforo','anciano que lleva una rama de olivo; los elegían entre los más apuestos']],
  figs:[['Telesias','Flautista',{c:'#e8e0d0',h:1,i:['🎶']}],['Filina','Canéfora',{c:'#f2ead8',h:0.92,f:1,i:['🧺top']}],['Damón','Escafefóro',{c:'#7a2a5a',h:1,i:['🍽']}],['Nicarete','Escíadéfora',{c:'#c88aa8',h:0.9,f:1,i:['☂']}],['Calias','Hidriáforo',{c:'#d8d0c0',h:0.98,i:['🏺sh']}],['Aristón','Talóforo',{c:'#e8e0d0',h:0.97,o:1,i:['🌿']}]],
  clues:['Telesias va el primero y marca el paso a todos los demás.','Filina, de una familia ilustre, va justo detrás de Telesias, con algo sagrado que no se le puede caer.','Damón es meteco del Pireo y lleva lo mismo que todos los metecos varones de la procesión.','Nicarete es la hermana de Damón y va justo detrás de él.','Aristón es el abuelo de Calias y cierra la marcha.','Calias va entre Nicarete y su abuelo.'],
  src:'Jenofonte, Banquete 4.17 (los ancianos con ramas de olivo); Eliano, Historias curiosas VI 1 (las hijas de los metecos con sombrillas y sillas); el friso del Partenón (los jóvenes con hidrias)'},
 roma:{title:'La salutatio de la mañana',at:['ro_palatino','ro_subura','ro_insulae'],who:['Un pintor de frescos','prepara una escena para un comedor'],
  intro:'Al amanecer, los clientes van a saludar a su patrono. El pintor ha dibujado el atrio de una casa (la puerta, a la izquierda; el patrono, sentado al fondo) y quiere poner el nombre de cada uno.',
  roles:[['Portero','esclavo que guarda la puerta (ostiarius)'],['Cliente','ciudadano que viene a saludar con la toga puesta y cobra la espórtula'],['Liberto','antiguo esclavo del patrono, ahora ciudadano y cliente suyo'],['Nomenclátor','esclavo que susurra al amo el nombre de cada visitante'],['Patrono','el dueño de la casa, que recibe sentado'],['Hijo','niño libre que aún lleva la bula al cuello']],
  figs:[['Fortunato','Portero',{c:'#8a6a4a',h:0.98,i:['🔑']}],['Lucio Vibio Crescente','Cliente',{c:'#f2f0ea',h:1,i:['🪙']}],['Marco Arrio Hermeros','Liberto',{c:'#ece8de',h:0.96,i:['📜']}],['Filólogo','Nomenclátor',{c:'#9a8a6a',h:0.95,i:['💬']}],['Marco Arrio Flaco','Patrono',{c:'#fbfaf5',h:1,s:1,i:['🪑']}],['Marco Arrio Flaco, el hijo','Hijo',{c:'#fbfaf5',h:0.6,k:1,i:['●']}]],
  clues:['Los esclavos tienen un solo nombre; los ciudadanos, tres: praenomen, nomen y cognomen.','El liberto lleva el praenomen y el nomen de su antiguo amo, y de cognomen su viejo nombre griego.','Fortunato no se separa de la puerta desde que amanece.','Filólogo está siempre junto a su amo y le habla al oído.','Lucio Vibio Crescente no es de la familia: ha venido desde la Subura, con la toga, a cobrar la espórtula.','El hijo se llama como su padre y todavía es un niño.'],
  src:'Marcial III 36 y IV 8.1 (la salutatio ocupa las primeras horas); Juvenal I 95-96 (la espórtula); Plutarco, Cuestiones romanas 101 (la bula)'}};
function qeqD(){return QEQ[hjRO()?'roma':'atenas'];}
function qeqZ(){return hjz('qeq',{done:0});}
function qeqSetup(){const D=qeqD();hjPerson(D.at,5,5,hjRO()?{tunic:'#8a5a3a',hair:'#4a3a2a'}:{chiton:'#8a5a3a',hair:'#4a3a2a',beard:true},'qj:qeq:x',D.who[0],D.who[1]);}
QJ.h.qeq=function(){const D=qeqD(),z=qeqZ();hjSay('🎨',D.who[0],D.who[1],'<p>«'+D.intro+'»</p>'+(z.done?'<p class="sub">Ya lo resolviste una vez. Puedes repasarlo.</p>':''),[['Ver la escena',qeqOpen,'quiz'],vmBye]);};
function qeqOpen(){const D=qeqD();closeDialog();HJ.qeq={a:D.figs.map(()=>['','']),lock:D.figs.map(()=>false)};hjBox('🎨 ¿Quién es quién? · '+D.title,D.who[0],620);qeqDraw();}
function qeqDraw(){const D=qeqD(),S=HJ.qeq;if(!S||!HJ.box)return;const names=D.figs.map(f=>f[0]),roles=D.roles.map(r=>r[0]);
  const sel=(i,k,list)=>S.lock[i]?'<b>'+(k?S.a[i][1]:S.a[i][0])+'</b>':'<select data-i="'+i+'" data-k="'+k+'" style="max-width:100%"><option value="">—</option>'+list.map(v=>'<option'+(S.a[i][k]===v?' selected':'')+'>'+v+'</option>').join('')+'</select>';
  const tab='<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;font-size:.78rem;text-align:center">'+D.figs.map((f,i)=>'<div style="'+(S.lock[i]?'background:#3a5a2a;border-radius:6px;padding:2px':'')+'">'+(i+1)+'<br>'+sel(i,0,names)+'<br>'+sel(i,1,roles)+'</div>').join('')+'</div>';
  const n=S.lock.filter(Boolean).length;
  const b=hjSet('<canvas width="600" height="190" style="width:100%;display:block;background:#e8d8b0;border-radius:8px"></canvas>'+tab+
    '<details open style="margin-top:6px"><summary><b>Pistas</b></summary><ul style="margin:4px 0 0 18px;padding:0">'+D.clues.map(c=>'<li>'+c+'</li>').join('')+'</ul></details>'+
    '<details style="margin-top:4px"><summary><b>Guía de papeles</b></summary><ul style="margin:4px 0 0 18px;padding:0">'+D.roles.map(r=>'<li><b>'+r[0]+'</b>: '+r[1]+'.</li>').join('')+'</ul></details>'+
    '<p class="sub">Fijadas: '+n+' de 6. Cuando tengas tres bien (nombre y papel), quedan fijadas.</p>',n>=6?[['Cerrar',hjClose]]:[['Comprobar',qeqCheck,'background:#7a4a20']]);
  b.querySelectorAll('select').forEach(s=>s.onchange=()=>{S.a[+s.dataset.i][+s.dataset.k]=s.value;});qeqPaint(b.querySelector('canvas'));}
function qeqPaint(cv){const D=qeqD(),x=cv.getContext('2d'),W=600,H=190;x.fillStyle='#e8d8b0';x.fillRect(0,0,W,H);x.fillStyle='#c8b088';x.fillRect(0,H-26,W,26);
  if(hjRO()){x.fillStyle='#b89870';x.fillRect(6,30,46,H-56);x.fillStyle='#7a5a3a';x.fillRect(14,40,30,H-66);}
  D.figs.forEach((f,i)=>{const d=f[2],cx=55+i*98,base=H-26,h=(d.k?92:150)*(d.h||1)*(d.k?1:1);const top=base-h;
    x.fillStyle=d.c;if(d.s){x.fillStyle='#7a5a3a';x.fillRect(cx-26,base-58,52,8);x.fillRect(cx-24,base-58,6,58);x.fillRect(cx+18,base-58,6,58);x.fillStyle=d.c;x.fillRect(cx-18,base-118,36,64);x.fillRect(cx-18,base-60,40,14);}
    else{x.beginPath();x.moveTo(cx-(d.f?20:16),base);x.lineTo(cx+(d.f?20:16),base);x.lineTo(cx+13,top+26);x.lineTo(cx-13,top+26);x.closePath();x.fill();}
    const hy=d.s?base-132:top+14;x.fillStyle='#c89a72';x.beginPath();x.arc(cx,hy,12*(d.k?0.85:1),0,7);x.fill();x.fillStyle=d.o?'#d8d8d0':(d.f?'#3a2010':'#4a3020');x.beginPath();x.arc(cx,hy-4,12*(d.k?0.85:1),Math.PI,0);x.fill();
    if(d.o){x.fillStyle='#d8d8d0';x.beginPath();x.arc(cx,hy+9,7,0,Math.PI);x.fill();}
    for(const ic of d.i||[]){const e=ic.replace(/top|sh/,'');x.font='24px serif';x.textAlign='center';x.textBaseline='middle';
      if(e==='●'){x.fillStyle='#d8a830';x.beginPath();x.arc(cx,hy+18,4,0,7);x.fill();continue;}
      if(ic.endsWith('top'))x.fillText(e,cx,hy-26);else if(ic.endsWith('sh'))x.fillText(e,cx+16,hy+12);else if(e==='💬')x.fillText(e,cx+24,hy-10);else if(e==='🪑')continue;else x.fillText(e,cx+20,(d.s?base-90:top+60));}
    x.fillStyle='#4a3020';x.font='bold 13px serif';x.textAlign='center';x.fillText(String(i+1),cx,H-10);});}
function qeqCheck(){const D=qeqD(),S=HJ.qeq,z=qeqZ();const ok=D.figs.map((f,i)=>S.a[i][0]===f[0]&&S.a[i][1]===f[1]);const nOk=ok.filter(Boolean).length,nL=S.lock.filter(Boolean).length;
  if(nOk>=Math.min(6,nL+3)){ok.forEach((v,i)=>{if(v)S.lock[i]=true;});try{sfxChime();}catch(e){}const all=S.lock.every(Boolean);
    if(all){if(!z.done){z.done=1;hjQ('so',2,'Resuelves «¿quién es quién?»');hjP(4);}try{save();}catch(e){}qeqDraw();HJ.box.querySelector('.hjB').insertAdjacentHTML('afterbegin','<p style="background:#3a5a2a;padding:6px;border-radius:6px">✔ ¡Todas! «Ahora puedo pintarlo sin equivocarme».</p>'+hjSrc(D.src));return;}
    qeqDraw();toast('<span class="label">¿Quién es quién?</span><br>✔ Tienes al menos tres bien: quedan fijadas.');}
  else{toast('<span class="label">¿Quién es quién?</span><br>Todavía no hay tres nuevas correctas. Repasa las pistas.');}}

// ---------------------------------------------------------------- (6) fundar una colonia
const FUN_W=12,FUN_H=8;
// terreno: s mar · r río · h colina · m marisma · w manantial · . llano
const FUN_MAPS=[
 ['ssss........','sss....hh...','ss....hhh...','ss.........r','sm.....w..r.','smm......r..','smrrrrrrrr..','ss..........'],
 ['............','..hh........','.hhh....w...','..h.........','rrrr........','...rrrr.....','mm....rrrr..','ssssssssssss'],
 ['.....r......','.....r..hhh.','.w...r...hh.','.....rr.....','......r.....','.....mrm....','....mmrmm...','sssssssssss.']];
const FUN={atenas:{who:['Un constructor del Pireo','aprendió con los planos de Hipódamo'],at:['pir_cuadricula','pir_agora'],
  B:[['agora','Ágora',2,'🏛','#d8c8a0'],['templo','Templo de la diosa protectora',1,'⛩','#e8e0c8'],['puerto','Puerto',1,'⚓','#5a7a9a'],['teatro','Teatro',1,'🎭','#c8a878'],['fuente','Fuente',1,'💧','#7ab0d0'],['gimnasio','Gimnasio',1,'🏃','#a8c078'],['necro','Necrópolis',1,'⚱','#8a8070'],['casa','Manzana de casas',1,'🏠','#c87a4a']],
  intro:'«Atenas manda colonos a una tierra nueva y me han pedido el plano. Hipódamo de Mileto, el que trazó este Pireo, decía que una ciudad se divide en partes y se traza a cordel. ¿Me ayudas?»'},
 roma:{who:['Un agrimensor','gromaticus, con su groma al hombro'],at:['ro_tabularium','ro_curia'],
  B:[['agora','Foro',2,'🏛','#d8c8a0'],['templo','Capitolio (templo de Júpiter)',1,'⛩','#e8e0c8'],['puerto','Puerto',1,'⚓','#5a7a9a'],['teatro','Anfiteatro',1,'🏟','#c8a878'],['fuente','Llegada del acueducto',1,'💧','#7ab0d0'],['gimnasio','Termas',1,'♨','#a8c078'],['necro','Necrópolis',1,'⚱','#8a8070'],['casa','Manzana de casas',1,'🏠','#c87a4a']],
  intro:'«El Senado deduce una colonia de veteranos y libertos, y hay que trazarla: cardo y decumano, el foro donde se cruzan, el Capitolio… ¿Me echas una mano?»'}};
function funD(){return FUN[hjRO()?'roma':'atenas'];}
function funZ(){const z=hjz('col',{done:0,best:0,day:0});z.done=z.done||0;z.best=z.best||0;z.day=z.day||0;return z;}
function funSetup(){const D=funD();hjPerson(D.at,-6,-6,hjRO()?{tunic:'#6a6a4a',hair:'#3a2a1a'}:{chiton:'#6a6a4a',hair:'#3a2a1a',beard:true},'qj:col:x',D.who[0],D.who[1]);}
QJ.h.col=function(){const D=funD(),z=funZ();hjSay('📐',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">Planos hechos: '+z.done+(z.best?' · mejor nota '+z.best:'')+'.</p>',[['Trazar una colonia',()=>funOpen(),'quiz'],vmBye]);};
function funOpen(m){const D=funD();closeDialog();const map=m!==undefined?m:(qjDay()+funZ().done)%FUN_MAPS.length;HJ.col={map,T:FUN_MAPS[map].map(r=>r.split('')),P:{},sel:'agora'};hjBox('📐 Fundar una colonia',D.who[0]+' · '+D.who[1],620);funDraw();}
function funT(c,r){const S=HJ.col;return S.T[r]&&S.T[r][c]||'s';}
function funCount(k){const S=HJ.col;return Object.values(S.P).filter(v=>v.k===k&&v.root).length;}
function funMax(k){return k==='casa'?8:1;}
function funDraw(){const D=funD(),S=HJ.col;if(!S||!HJ.box)return;
  const pal=D.B.map(B=>'<button type="button" data-k="'+B[0]+'" style="'+(S.sel===B[0]?'outline:2px solid #ffd27a;':'')+'">'+B[3]+' '+B[1]+' '+funCount(B[0])+'/'+funMax(B[0])+'</button>').join(' ')+' <button type="button" data-k="x" style="'+(S.sel==='x'?'outline:2px solid #ffd27a;':'')+'">✖ Quitar</button>';
  const b=hjSet('<p class="sub">Elige qué construir y toca el terreno. Leyenda: azul oscuro, mar · azul claro, río · marrón, colina · verde con puntos, marisma · gota, manantial.</p><div style="display:flex;flex-wrap:wrap;gap:4px;font-size:.82rem">'+pal+'</div><canvas width="600" height="400" style="width:100%;display:block;margin-top:6px;cursor:crosshair;border-radius:6px"></canvas><div class="colRes"></div>',
    [['Evaluar el plano',funEval,'background:#7a4a20'],['Otro terreno',()=>funOpen((S.map+1)%FUN_MAPS.length)]]);
  b.querySelectorAll('button[data-k]').forEach(x=>x.onclick=()=>{S.sel=x.dataset.k;funDraw();});const cv=b.querySelector('canvas');funPaint(cv);
  cv.onclick=e=>{const r=cv.getBoundingClientRect();const c=Math.floor((e.clientX-r.left)/r.width*FUN_W),rr=Math.floor((e.clientY-r.top)/r.height*FUN_H);funPut(c,rr);};}
function funPut(c,r){const S=HJ.col,D=funD();const key=(c,r)=>c+','+r;
  if(S.sel==='x'){const v=S.P[key(c,r)];if(v){const id=v.id;for(const k in S.P)if(S.P[k].id===id)delete S.P[k];}funDraw();return;}
  const B=D.B.find(x=>x[0]===S.sel);if(!B)return;if(funCount(B[0])>=funMax(B[0])){toast('Ya has puesto '+(funMax(B[0])>1?'todas las manzanas':'este edificio')+'. Quítalo para moverlo.');return;}
  const sz=B[2],cells=[];for(let i=0;i<sz;i++)for(let j=0;j<sz;j++)cells.push([c+i,r+j]);
  for(const[a,b2]of cells){if(a>=FUN_W||b2>=FUN_H||S.P[key(a,b2)]){toast('No cabe ahí.');return;}const t=funT(a,b2);if(t==='s'&&B[0]!=='puerto'||t==='r'){toast(t==='s'?'Eso es mar.':'Eso es el río.');return;}if(B[0]==='puerto'&&t!=='s'&&!funAdj(a,b2,'s')){toast('El puerto tiene que tocar el mar.');return;}}
  const id=B[0]+Date.now()%100000+Math.random();cells.forEach(([a,b2],i)=>{S.P[key(a,b2)]={k:B[0],id,root:i===0};});if(aOK())try{gfNoise(AUD.ctx.currentTime,'bandpass',900,2,0.08,0.005,0.12);}catch(e){}funDraw();}
function funAdj(c,r,t){for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(funT(c+a,r+b)===t)return true;return false;}
function funPaint(cv){const S=HJ.col,D=funD(),x=cv.getContext('2d'),cw=600/FUN_W,ch=400/FUN_H;
  for(let r=0;r<FUN_H;r++)for(let c=0;c<FUN_W;c++){const t=funT(c,r),X=c*cw,Y=r*ch;x.fillStyle={s:'#2a5a8a',r:'#6aa8d8',h:'#9a7a52',m:'#6a8a5a',w:'#c8c08a','.':'#c8c08a'}[t]||'#c8c08a';x.fillRect(X,Y,cw,ch);
    if(t==='m'){x.fillStyle='#3a5a3a';for(let k=0;k<6;k++)x.fillRect(X+((k*13)%cw),Y+((k*29)%ch),3,3);}if(t==='h'){x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.arc(X+cw/2,Y+ch/2,cw*0.35,0,7);x.fill();}
    if(t==='w'){x.font='22px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('💧',X+cw/2,Y+ch/2);}x.strokeStyle='rgba(0,0,0,.08)';x.strokeRect(X,Y,cw,ch);}
  const seen={};for(const k in S.P){const v=S.P[k];const[c,r]=k.split(',').map(Number);const B=D.B.find(b=>b[0]===v.k);x.fillStyle=B[4];x.globalAlpha=0.9;x.fillRect(c*cw+2,r*ch+2,cw-4,ch-4);x.globalAlpha=1;
    if(!seen[v.id]){seen[v.id]=1;const s=B[2];x.font=(s>1?34:22)+'px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(B[3],c*cw+cw*s/2,r*ch+ch*s/2);}}
  const ag=Object.keys(S.P).find(k=>S.P[k].k==='agora'&&S.P[k].root);if(ag){const[c,r]=ag.split(',').map(Number);x.strokeStyle='rgba(90,50,20,.55)';x.setLineDash([6,5]);x.lineWidth=2;
    x.beginPath();x.moveTo(0,(r+1)*ch);x.lineTo(600,(r+1)*ch);x.moveTo((c+1)*cw,0);x.lineTo((c+1)*cw,400);x.stroke();x.setLineDash([]);}}
function funEval(){const S=HJ.col,D=funD(),z=funZ(),ro=hjRO();const L=[];let sc=0,max=0;
  const of=k=>Object.keys(S.P).filter(q=>S.P[q].k===k).map(q=>q.split(',').map(Number));const has=k=>of(k).length>0;const near=(a,b,d)=>a.some(p=>b.some(q=>Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])<=d));
  const add=(pts,ok,good,bad,src)=>{max+=pts;if(ok)sc+=pts;L.push('<li>'+(ok?'✔ ':'✘ ')+(ok?good:bad)+(src?' <span style="opacity:.65">('+src+')</span>':'')+'</li>');};
  const casas=of('casa');if(casas.length<8){toast('Faltan manzanas de casas: pon las ocho.');return;}
  for(const k of ['agora','templo','puerto','teatro','fuente','gimnasio','necro'])if(!has(k)){toast('Te falta: '+D.B.find(b=>b[0]===k)[1]+'.');return;}
  add(15,!casas.some(p=>funT(p[0],p[1])==='m')&&!casas.some(p=>funAdj(p[0],p[1],'m')),'Las casas están lejos de la marisma.','Hay casas en la marisma o pegadas a ella: el aire de los pantanos enferma.',ro?'Vitruvio I 4.1':'Aristóteles, Política VII 11');
  const wsp=[];for(let r=0;r<FUN_H;r++)for(let c=0;c<FUN_W;c++)if(funT(c,r)==='w')wsp.push([c,r]);const wat=of('fuente').concat(wsp);
  add(15,casas.filter(p=>near([p],wat,4)).length>=6,'Casi todas las casas tienen agua cerca.','Muchas casas quedan lejos del agua.',ro?'Vitruvio VIII 1':'Aristóteles, Política VII 11');
  add(10,near(of('fuente'),wsp,1)||ro,ro?'El acueducto trae el agua; da igual el manantial.':'La fuente está junto al manantial.','La fuente está lejos del manantial: ¿de dónde sale el agua?','');
  const hill=of('templo').some(p=>funT(p[0],p[1])==='h');add(15,hill,'El templo principal está en la colina, a la vista de todos.','El templo principal debería estar en lo alto.',ro?'Vitruvio I 7.1':'como la Acrópolis de Atenas');
  add(10,near(of('agora'),of('puerto'),3),(ro?'El foro':'El ágora')+' está cerca del puerto, donde llega el comercio.',(ro?'El foro':'El ágora')+' queda muy lejos del puerto.',ro?'Vitruvio I 7.1: en las ciudades costeras, el foro, junto al puerto':'Aristóteles, Política VII 12: el ágora del comercio, cerca del puerto');
  if(ro)add(10,of('teatro').some(p=>p[0]<=1||p[1]<=1||p[0]>=FUN_W-2||p[1]>=FUN_H-2||casas.every(q=>Math.abs(q[0]-p[0])+Math.abs(q[1]-p[1])>1)),'El anfiteatro queda en el borde, donde las multitudes entran y salen sin atascar la ciudad.','El anfiteatro está metido entre las casas.','como en Pompeya, en una esquina de la muralla');
  else add(10,of('teatro').some(p=>funAdj(p[0],p[1],'h')||funT(p[0],p[1])==='h'),'El teatro se apoya en la ladera de la colina.','El teatro griego necesita una ladera para las gradas.','como el de Dioniso, bajo la Acrópolis');
  const bx=[FUN_W,FUN_H,-1,-1];for(const p of casas.concat(of('agora'))){bx[0]=Math.min(bx[0],p[0]);bx[1]=Math.min(bx[1],p[1]);bx[2]=Math.max(bx[2],p[0]);bx[3]=Math.max(bx[3],p[1]);}
  const out=p=>p[0]<bx[0]||p[0]>bx[2]||p[1]<bx[1]||p[1]>bx[3];
  add(15,of('necro').every(out),'La necrópolis está fuera de la ciudad.','La necrópolis queda dentro: a los muertos se los enterraba fuera de las murallas.',ro?'Doce Tablas X 1, en Cicerón, Leyes II 58':'como el Cerámico, fuera de la muralla');
  if(ro)add(10,near(of('gimnasio'),of('fuente'),3),'Las termas están cerca de donde llega el agua.','Las termas necesitan mucha agua: ponlas cerca del acueducto.','Vitruvio V 10');
  else add(10,of('gimnasio').some(p=>funAdj(p[0],p[1],'r')&&out(p)),'El gimnasio está junto al río, a las afueras, como la Academia y el Liceo.','El gimnasio va a las afueras y junto al agua, como la Academia junto al Cefiso.','');
  const s=Math.round(sc/max*100);const good=s>=70;if(good){z.done++;z.best=Math.max(z.best,s);const d=qjDay();if(z.day!==d){z.day=d;hjQ('so',1,'Trazas una colonia');hjQ('kl',1);hjP(3);}}try{save();}catch(e){}
  const extra=ro?'<p>Los agrimensores trazaban con la groma dos calles principales, el cardo y el decumano; el foro solía ir cerca de su cruce (la línea de puntos en el plano).</p>':
    '<p>Aristóteles dirá unas décadas después que Hipódamo «inventó la división de las ciudades» y trazó el Pireo (Política II 8), y que la acrópolis conviene a la oligarquía y a la monarquía; a la democracia, el llano (Política VII 11). '+(hill?'Tu templo está en lo alto: ¿qué régimen tendrá la colonia?':'')+'</p>';
  HJ.box.querySelector('.colRes').innerHTML='<p style="margin-top:6px"><b>Nota: '+s+' / 100</b> · '+(s>=90?'«¡Un plano de maestro!»':good?'«Se puede fundar».':'«Así no; los colonos se quejarían».')+'</p><ul style="margin:0 0 0 18px;padding:0;font-size:.9rem">'+L.join('')+'</ul>'+extra;}

QJ_SETUP.push(['hj2',()=>{if(HJ_OFF)return;estSetup();qeqSetup();funSetup();}]);
function hjReport2(){if(HJ_OFF)return 'Jugabilidad R (4-6): apagada';const e=estZ(),q=qeqZ(),c=funZ();return 'Jugabilidad R (4-6): bodegas '+e.done+' (mejor '+e.best+') · quién es quién '+(q.done?'resuelto':'pendiente')+' · colonias '+c.done+' (mejor '+c.best+')';}
