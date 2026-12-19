// ============================================================ JUGABILIDAD S (19/12), 1-4: TEMPLO BLOQUE A BLOQUE · BANCO DE TRABAJO · MECANISMOS · HUERTO
//  (1) TEMPLO BLOQUE A BLOQUE (Minecraft, modo creativo). Un maestro de obras te deja levantar la maqueta de un templo pieza a pieza, con
//      «gravedad»: nada se sostiene en el aire. Atenas: crepidoma, estilóbato, columnas dóricas o jónicas, arquitrabe, friso, cornisa,
//      frontón y tejado; el dórico no lleva basa. Roma: podio alto y columnas corintias o toscanas (Vitruvio III 4, IV 1 y IV 7).
//  (2) BANCO DE TRABAJO (Minecraft, crafteo). Los materiales se compran en sitios distintos de la ciudad y uno solo en un destino
//      (el papiro, en Náucratis o en Alejandría); en una cuadrícula de 3 × 3 se combinan, y luego hay que acertar con la técnica.
//  (3) MECANISMOS (Minecraft, «redstone»). Cadenas de causa y efecto con máquinas reales: la grúa, la clepsidra del tribunal y el
//      diolkos (Atenas); las puertas del templo, el agua lustral y la eolípila de Herón (Roma). La señal recorre la cadena y se para
//      donde falla.
//  (4) HUERTO CON EL CALENDARIO (Stardew Valley y el cultivo de Minecraft). Un año de trabajo en doce meses guiado por las estrellas:
//      Hesíodo, Trabajos y días (Atenas); Virgilio, Geórgicas, y Columela (Roma). La cosecha sirve para la cocina (449).
// Prefijos tpl, ben, mec, hue; inventario compartido w10Inv. ?w10=0 (o ?nuevo=0, ?hj=0) lo apaga.
const W10_OFF=/[?&](w10|nuevo|hj)=0/.test(location.search);
const W10_IT={cobre:['cobre','🟠'],estano:['estaño','⚪'],carbon:['carbón vegetal','⚫'],arcilla:['arcilla','🟫'],miltos:['almagre (ocre rojo)','🔴'],
  hollin:['negro de humo','🖤'],goma:['goma arábiga','🟡'],cera:['cera de abejas','🟨'],madera:['tabla de madera','🪵'],papiro:['hojas de papiro','📜'],
  arena:['arena de río','🏖️'],natron:['natrón','🧂'],calamina:['calamina','🪨'],murex:['caracolas de múrice','🐚'],sal:['sal','🧂'],
  bronce:['estatuilla de bronce','🗿'],vaso:['vaso de figuras rojas','🏺'],tinta:['tinta','🖋️'],tablilla:['tablilla de cera','📋'],rollo:['rollo escrito','📜'],
  vidrio:['vaso de vidrio soplado','🥛'],laton:['latón (oricalco)','🟡'],purpura:['lana teñida de púrpura','🟣'],
  trigo:['trigo','🌾'],cebada:['cebada','🌾'],habas:['habas','🫘'],uvas:['uvas','🍇'],aceitunas:['aceitunas','🫒'],higos:['higos','🟤'],farro:['farro','🌾']};
function w10Inv(){return hjz('inv',{});}
function w10Has(k,n){return (w10Inv()[k]||0)>=(n||1);}
function w10Add(k,n){const I=w10Inv();I[k]=Math.max(0,(I[k]||0)+n);if(!I[k])delete I[k];}
function w10Nm(k){const t=W10_IT[k];return t?t[1]+' '+t[0]:k;}
function w10Buy(k,p){if((state.obols||0)<p){toast('No tienes bastante dinero: cuesta '+qjCur(p)+'.');return false;}qjPay(-p);w10Add(k,1);return true;}
function w10Look(f,c){return hjRO()?{tunic:c||'#6a5a4a',hair:'#3a2a1a',female:!!f}:{chiton:c||'#6a5a4a',hair:'#3a2a1a',beard:!f,female:!!f};}

// ---------------------------------------------------------------- (1) templo bloque a bloque
const TPL={atenas:{who:['Teodoro','maestro de obras'],at:['hefesto','agora'],base:'esc',baseN:'escalón del crepidoma',
  ord:{dorico:{n:'dórico',basa:false,h:[5,6],cap:'dor',note:'Las columnas dóricas de los grandes templos atenienses miden de 5 a 6 diámetros: el Partenón, unos 5,5.'},
       jonico:{n:'jónico',basa:true,h:[8,10],cap:'jon',note:'Las columnas jónicas son más esbeltas, de 8 a 10 diámetros, como las del Erecteion.'}},
  intro:'«¿Sabes cómo se levanta un templo? De abajo arriba y en orden, como siempre. Toma estas piezas de la maqueta: primero el crepidoma, los escalones de piedra; el de arriba, donde se apoyan las columnas, es el estilóbato. Luego las columnas, tambor a tambor. Y no pongas nada en el aire: lo que no se apoya, se cae».',
  src:'Vitruvio IV 1 y IV 3 (proporciones); J. J. Coulton, Greek Architects at Work (1977). En los templos griegos las columnas se hacían con tambores unidos por espigas de madera y el acanalado se tallaba al final, ya montadas.'},
 roma:{who:['Cayo Severo','contratista de obras (redemptor)'],at:['ro_paz','ro_augusto'],base:'pod',baseN:'hilada del podio',
  ord:{corintio:{n:'corintio',basa:true,h:[9,10],cap:'cor',note:'Vitruvio da al corintio las proporciones del jónico con un capitel más alto: unos 10 diámetros en total.'},
       toscano:{n:'toscano',basa:true,h:[6,7],cap:'tos',note:'El toscano, el orden de los viejos templos de Italia, es más robusto: 7 diámetros según Vitruvio (IV 7).'}},
  intro:'«Un templo romano no se levanta sobre tres escalones, como los griegos, sino sobre un podio alto de hormigón revestido de piedra, con la escalinata solo delante. Ahí arriba, las columnas. Hazme la maqueta para el cliente, y que no se caiga nada».',
  src:'Vitruvio III 4-5, IV 1 y IV 7; J.-P. Adam, La construcción romana (1984). El hormigón romano (opus caementicium) se revestía con ladrillo o placas de piedra.'}};
const TPL_P=[['base','',1],['est','estilóbato',1],['bas','basa',2],['tam','tambor de columna',2],['cap','capitel',2],['arq','arquitrabe',1],['fri','friso',1],['cor','cornisa',1],['fro','frontón',1],['tej','tejado',1]];
const TPL_COLX=[1,3,5,7,9,11];
function tplD(){return TPL[hjRO()?'roma':'atenas'];}
function tplZ(){return hjz('tpl',{done:0,best:0});}
function tplSetup(){const D=tplD();hjPerson(D.at,-8,6,w10Look(0,'#7a6a5a'),'qj:tpl:x',D.who[0],D.who[1]);}
QJ.h.tpl=function(){const D=tplD(),z=tplZ();hjSay('🏛️',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">Maquetas terminadas: '+z.done+(z.best?' · mejor nota '+z.best:'')+'.</p>',[['Levantar una maqueta',tplOpen,'quiz'],vmBye]);};
function tplOpen(){const D=tplD();closeDialog();HJ.tpl={o:null,base:0,est:0,C:[[],[],[],[],[],[]],up:[],sel:'base',all:false,slip:0,msg:'',done:false};hjBox('🏛️ Templo bloque a bloque',D.who[0]+' · '+D.who[1],600);tplDraw();}
function tplPN(k){const D=tplD();return k==='base'?D.baseN:TPL_P.find(p=>p[0]===k)[1];}
function tplNo(m){const S=HJ.tpl;S.slip++;S.msg='✋ '+m;tplDraw();}
function tplRow(k){const S=HJ.tpl,D=tplD(),seq=['arq','fri','cor','fro','tej'];
  if(k==='base'){if(S.est)return tplNo('El estilóbato ya está puesto: no se pueden añadir escalones debajo.');if(S.base>=4)return tplNo('Ya hay bastantes hiladas.');S.base++;}
  else if(k==='est'){if(!S.base)return tplNo('Primero hace falta una base: el estilóbato no flota.');if(S.est)return tplNo('Solo hay un estilóbato.');S.est=1;}
  else{const i=seq.indexOf(k),need=i?seq[i-1]:null;
    if(!i){if(!S.C.every(c=>c.length&&c[c.length-1]==='cap'))return tplNo('El arquitrabe se apoya en los capiteles: antes tienen que estar terminadas las seis columnas.');
      const h=S.C.map(c=>c.filter(x=>x==='tam').length+c.filter(x=>x==='bas').length*0.3);if(Math.max(...h)-Math.min(...h)>0.01)return tplNo('Las columnas no tienen la misma altura: el arquitrabe quedaría torcido.');}
    else if(S.up[S.up.length-1]!==need)return tplNo('Antes de '+tplPN(k)+' va '+tplPN(need)+'.');
    S.up.push(k);if(k==='tej')return tplEnd();}
  S.msg='';tplDraw();}
function tplCol(k,i){const S=HJ.tpl,D=tplD(),c=S.C[i],top=c[c.length-1];
  if(!S.est)return tplNo('Las columnas se apoyan en el estilóbato, y aún no está.');if(S.up.length)return tplNo('El entablamento ya está puesto: no se pueden tocar las columnas.');
  if(k==='bas'){if(c.length)return tplNo('La basa va debajo de todo, directamente sobre el estilóbato.');}
  else if(k==='tam'){if(top==='cap')return tplNo('Encima del capitel no va otro tambor.');if(c.filter(x=>x==='tam').length>=12)return tplNo('Demasiado alta: se caería.');}
  else if(k==='cap'){if(top!=='tam')return tplNo('El capitel corona un fuste: primero pon algún tambor.');}
  c.push(k);S.msg='';return true;}
function tplClick(ev,cv){const S=HJ.tpl;if(!S||S.done)return;if(!S.o)return;const r=cv.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width*13;
  const k=S.sel;if(['bas','tam','cap'].includes(k)){if(S.all){let ok=0;for(let i=0;i<6;i++){if(tplCol(k,i))ok++;else break;}if(ok)tplDraw();return;}
    let bi=-1,bd=9;TPL_COLX.forEach((cx,i)=>{const d=Math.abs(cx+0.5-x);if(d<bd){bd=d;bi=i;}});if(bd>1)return tplNo('Toca encima de una de las seis columnas.');if(tplCol(k,bi))tplDraw();return;}
  tplRow(k);}
function tplDraw(){const S=HJ.tpl,D=tplD();if(!S||!HJ.box)return;
  if(!S.o){hjSet('<p>Elige el orden del templo:</p>'+Object.entries(D.ord).map(([k,o])=>'<p><b>'+o.n+':</b> '+o.note+'</p>').join(''),Object.entries(D.ord).map(([k,o])=>['Orden '+o.n,()=>{S.o=k;tplDraw();}]));return;}
  const O=D.ord[S.o];let h='<p class="sub">Orden <b>'+O.n+'</b>. Elige una pieza y toca la maqueta. Las de columna se ponen tocando encima de cada columna (o en las seis a la vez).</p><div class="tplP" style="display:flex;flex-wrap:wrap;gap:4px;margin:4px 0"></div>'+
    '<canvas width="520" height="400" style="width:100%;display:block;background:#cfe2ee;border-radius:8px;cursor:crosshair;touch-action:manipulation"></canvas><p class="tplM" style="min-height:1.3em;margin:4px 0">'+(S.msg||'')+'</p>';
  const b=hjSet(h,S.done?[['Otra maqueta',tplOpen],['Cerrar',hjClose]]:[[S.all?'☑ En las seis columnas':'☐ En las seis columnas',()=>{S.all=!S.all;tplDraw();}],['Empezar de nuevo',tplOpen]]);
  const pp=b.querySelector('.tplP');for(const[k]of TPL_P){const x=document.createElement('button');x.type='button';x.textContent=tplPN(k);if(S.sel===k)x.style.outline='2px solid #ffd27a';x.disabled=S.done;x.onclick=()=>{S.sel=k;tplDraw();};pp.appendChild(x);}
  const cv=b.querySelector('canvas');cv.onclick=e=>tplClick(e,cv);tplPaint(cv);}
function tplPaint(cv){const S=HJ.tpl,D=tplD(),O=D.ord[S.o],c=cv.getContext('2d'),u=40,cw=u*0.62,mar='#efe8da',ed='#9a8f7a';let y=392;
  c.clearRect(0,0,520,400);c.fillStyle='#8aa86a';c.fillRect(0,392,520,8);const box=(x0,w,hh,col)=>{y-=hh;c.fillStyle=col||mar;c.fillRect(x0,y,w,hh);c.strokeStyle=ed;c.strokeRect(x0+.5,y+.5,w-1,hh-1);};
  for(let i=0;i<S.base;i++){const ins=D.base==='esc'?i*6:0;if(D.base==='pod'){box(14,492,14,i%2?'#d8cdb8':'#cfc3ab');}else box(10+ins,500-ins*2,10);}
  if(D.base==='pod'&&S.base){c.fillStyle='#bdb19a';const st=S.base*14;for(let i=0;i<6;i++)c.fillRect(200,392-st+i*st/6,120,2);}
  if(S.est)box(22,476,9);const y0=y;let maxTop=y0;
  S.C.forEach((col,i)=>{let yy=y0;const cx=TPL_COLX[i]*u+u/2;for(const p of col){if(p==='bas'){yy-=8;c.fillStyle=mar;c.fillRect(cx-cw/2-4,yy,cw+8,8);c.strokeStyle=ed;c.strokeRect(cx-cw/2-4,yy,cw+8,8);}
    else if(p==='tam'){yy-=cw;c.fillStyle=mar;c.fillRect(cx-cw/2,yy,cw,cw);c.strokeStyle=ed;c.strokeRect(cx-cw/2,yy,cw,cw);c.strokeStyle='rgba(120,110,90,.35)';for(let f=1;f<4;f++){c.beginPath();c.moveTo(cx-cw/2+f*cw/4,yy);c.lineTo(cx-cw/2+f*cw/4,yy+cw);c.stroke();}}
    else if(p==='cap'){const t=O.cap;yy-=t==='cor'?18:12;c.fillStyle=mar;c.strokeStyle=ed;
      if(t==='dor'||t==='tos'){c.fillRect(cx-cw/2-5,yy,cw+10,5);c.strokeRect(cx-cw/2-5,yy,cw+10,5);c.beginPath();c.moveTo(cx-cw/2,yy+12);c.quadraticCurveTo(cx-cw/2-4,yy+6,cx-cw/2-3,yy+5);c.lineTo(cx+cw/2+3,yy+5);c.quadraticCurveTo(cx+cw/2+4,yy+6,cx+cw/2,yy+12);c.fill();c.stroke();}
      else if(t==='jon'){c.fillRect(cx-cw/2-6,yy+2,cw+12,6);c.strokeRect(cx-cw/2-6,yy+2,cw+12,6);for(const s of[-1,1]){c.beginPath();c.arc(cx+s*(cw/2+3),yy+8,4,0,7);c.stroke();}}
      else{c.fillRect(cx-cw/2-5,yy,cw+10,4);c.fillStyle='#b9c99a';for(let r=0;r<2;r++)for(let l=-1;l<=1;l++){c.beginPath();c.ellipse(cx+l*7,yy+12-r*5,4,5,0,0,7);c.fill();}}}
    maxTop=Math.min(maxTop,yy);}});
  y=maxTop;
  for(const k of S.up){if(k==='arq')box(22,476,16);else if(k==='fri'){box(22,476,16);if(S.o==='dorico'){for(let i=0;i<20;i++){const x=24+i*23.6;c.fillStyle='#b9ae98';c.fillRect(x,y+1,9,14);c.fillStyle='#e7dcc8';}}else{c.strokeStyle='rgba(120,110,90,.5)';c.beginPath();c.moveTo(26,y+8);for(let x=26;x<494;x+=6)c.lineTo(x,y+8+Math.sin(x*.3)*3);c.stroke();}}
    else if(k==='cor')box(14,492,7);else if(k==='fro'){c.fillStyle=mar;c.strokeStyle=ed;c.beginPath();c.moveTo(14,y);c.lineTo(260,y-48);c.lineTo(506,y);c.closePath();c.fill();c.stroke();y-=48;}
    else if(k==='tej'){c.strokeStyle='#a0583a';c.lineWidth=5;c.beginPath();c.moveTo(8,y+49);c.lineTo(260,y-3);c.lineTo(512,y+49);c.stroke();c.lineWidth=1;}}
  if(!S.base){c.fillStyle='rgba(40,40,40,.55)';c.font='14px sans-serif';c.textAlign='center';c.fillText('Empieza por abajo: '+D.baseN,260,370);}}
function tplEnd(){const S=HJ.tpl,D=tplD(),O=D.ord[S.o],z=tplZ();S.done=true;const L=[];let sc=100;
  const hasB=S.C.some(c=>c.includes('bas'));if(O.basa&&!hasB){sc-=15;L.push('✘ Al '+O.n+' le faltan las basas: esta columna se apoya en una basa moldurada.');}else if(!O.basa&&hasB){sc-=15;L.push('✘ El dórico no lleva basa: el fuste se apoya directamente en el estilóbato.');}else L.push('✔ '+(O.basa?'Basas en su sitio.':'Sin basas, como debe ser en el dórico.'));
  const n=S.C[0].filter(x=>x==='tam').length;if(n<O.h[0]||n>O.h[1]){sc-=20;L.push('✘ Las columnas miden '+n+' diámetros; para el '+O.n+' lo normal es de '+O.h[0]+' a '+O.h[1]+'. '+O.note);}else L.push('✔ Columnas de '+n+' diámetros: buena proporción. '+O.note);
  if(D.base==='esc'){if(S.base!==2){sc-=10;L.push('✘ El crepidoma clásico tiene tres escalones: dos y el estilóbato encima (tú has puesto '+(S.base+1)+').');}else L.push('✔ Crepidoma de tres escalones, el de arriba es el estilóbato.');}
  else{if(S.base<3){sc-=10;L.push('✘ El podio es bajo: los templos romanos se alzan sobre un podio alto, con escalinata solo delante.');}else L.push('✔ Podio alto con escalinata delante, a la romana.');}
  if(S.slip){const p=Math.min(20,S.slip*3);sc-=p;L.push('Tropiezos (piezas que no se sostenían): '+S.slip+'.');}
  sc=Math.max(0,sc);z.done++;z.best=Math.max(z.best,sc);if(z.done===1){hjQ('so',1,'Has levantado un templo');hjP(4);}else if(sc>=80)hjP(2);try{save();}catch(e){}
  S.msg='<b>Terminado. Nota: '+sc+' / 100.</b><br>'+L.join('<br>')+hjSrc(D.src);tplDraw();}

// ---------------------------------------------------------------- (2) banco de trabajo
const BEN={atenas:{who:['Mirón','broncista'],at:['hefesto','agora'],
  sellers:[[['pir_agora','pireo'],5,-6,'Eutidemo','mercader del emporio',[['cobre',3,'de Chipre'],['estano',6,'llega por Massalia; Heródoto (III 115) no sabe de qué islas viene'],['carbon',1,'de Acarnas, el pueblo de los carboneros']]],
           [['ceramico','pompeion'],6,8,'Nicóstrata','alfarera del Cerámico',[['arcilla',1,'del Cerámico'],['miltos',2,'de Ceos: Atenas controla su venta']]],
           [['mercado','agora'],-9,9,'Filino','tendero',[['cera',2,'del Himeto'],['madera',1,'de los montes de Macedonia'],['hollin',1,'rascado de las lámparas'],['goma',2,'de Egipto']]],
           [['papiro','naucratis_amasis','hakor'],4,4,'Petubastis','papirero de Náucratis',[['papiro',3,'del Nilo: solo se hace en Egipto']]]],
  R:[['bronce','Estatuilla de bronce',{cobre:8,estano:1},2,['Funde y vierte en un molde de arcilla hecho sobre un modelo de cera (a la cera perdida)','Martillea el cobre en frío y luego échale el estaño por encima','Mezcla el polvo de los dos metales sin fundirlos'],0,'El bronce es una aleación de unas nueve partes de cobre por una de estaño. Las estatuas se hacían a la cera perdida, a menudo en varias piezas soldadas.',9],
     ['vaso','Vaso de figuras rojas',{arcilla:7,miltos:1},2,['Cocer en tres fases: con aire, sin aire (con leña verde) y otra vez con aire','Cocer a fuego fuerte con el horno siempre abierto','Pintar las figuras de rojo con almagre después de cocer'],0,'El negro brillante no es una pintura: es arcilla muy fina que se vuelve negra al cocer sin aire y ya no se aclara cuando vuelve a entrar el aire. El almagre aviva el naranja.',7],
     ['tinta','Tinta',{hollin:2,goma:1},0,['Mezclar con agua y dejar secar en pastillas, que se mojan al escribir','Hervir con vinagre durante un día','Quemarlas juntas en el horno'],0,'La tinta negra se hacía con negro de humo y goma; se guardaba seca y se mojaba al usarla.',3],
     ['tablilla','Tablilla de cera',{madera:2,cera:2,hollin:1},1,['Vaciar un hueco en la madera y verter la cera fundida, oscurecida con un poco de negro','Pegar la cera fría en láminas','Pintar la madera con cera disuelta en agua'],0,'En la escuela se escribía en tablillas de cera con un punzón; con el otro extremo, plano, se borraba.',5],
     ['rollo','Rollo escrito',{papiro:3,tinta:1},0,['Escribir en la cara de las fibras horizontales, en columnas, con cálamo','Escribir de arriba abajo en una sola línea larga','Escribir en las dos caras a la vez, para ahorrar'],0,'Los rollos se escribían por la cara de las fibras horizontales, en columnas, con un cálamo de caña.',12]]},
 roma:{who:['Ascla','vidriero y broncista'],at:['ro_argentina','ro_saepta'],
  sellers:[[['ro_emporio','ro_portuno'],5,-6,'Primo','mercader del Emporio',[['cobre',3,'de las minas de Hispania'],['estano',6,'de Britania y del noroeste de Hispania'],['calamina',3,'de Germania; Plinio la llama cadmia'],['carbon',1,'del Lacio']]],
           [['ro_portuno','ro_emporio'],-6,5,'Sura','vendedora del puerto',[['arena',1,'del Volturno, en Campania'],['natron',3,'de Egipto'],['murex',4,'de Tiro y de Tarento'],['sal',1,'de las salinas de Ostia']]],
           [['ro_saepta','ro_argentina'],7,-5,'Eros','tendero de los Saepta',[['hollin',1,'rascado de las lámparas'],['goma',2,'de Egipto'],['cera',2,'de Córcega'],['madera',1,'de abeto']]],
           [['emporio','alex_ciudad','gran_puerto'],4,4,'Anubión','papirero de Alejandría',[['papiro',3,'del Nilo: solo se hace en Egipto']]]],
  R:[['vidrio','Vaso de vidrio soplado',{arena:6,natron:2},2,['Fundir y soplar por una caña hueca una bola de vidrio','Verter el vidrio en un molde de arena y dejarlo enfriar','Tallar el vaso en un bloque de cristal de roca'],0,'Plinio (XXXVI 191-194) cuenta que el vidrio se hacía con arena y natrón. El soplado, inventado en el siglo I a.C. en la costa de Siria, abarató el vidrio: en Roma ya se usa en cualquier casa.',8],
     ['bronce','Estatuilla de bronce',{cobre:8,estano:1},2,['Funde y vierte en un molde de arcilla hecho sobre un modelo de cera (a la cera perdida)','Martillea el cobre en frío y luego échale el estaño por encima','Mezcla el polvo de los dos metales sin fundirlos'],0,'El bronce es una aleación de unas nueve partes de cobre por una de estaño. Las estatuas se hacían a la cera perdida.',9],
     ['laton','Latón (oricalco)',{cobre:7,calamina:2},2,['Calentar el cobre con la calamina en un crisol tapado, con carbón','Echar la calamina al cobre ya frío','Fundir la calamina sola'],0,'El oricalco, de color dorado, se hacía calentando cobre con calamina, un mineral de zinc. Con él se acuñan los sestercios y los dupondios.',7],
     ['purpura','Lana teñida de púrpura',{murex:6,sal:2},0,['Dejar la carne en sal tres días y cocer a fuego lento unos diez en un recipiente de plomo','Hervir las caracolas enteras un momento','Secar las caracolas al sol y molerlas'],0,'Plinio (IX 133-135) explica el tinte de púrpura: sal, tres días de reposo y unos diez de cocción lenta. Hacían falta miles de caracolas para un manto: de ahí su precio.',14],
     ['tinta','Tinta',{hollin:2,goma:1},0,['Mezclar con agua y dejar secar en pastillas, que se mojan al escribir','Hervir con vinagre durante un día','Quemarlas juntas en el horno'],0,'La tinta (atramentum) se hacía con negro de humo y goma (Plinio XXXV 41-43).',3],
     ['rollo','Rollo escrito',{papiro:3,tinta:1},0,['Escribir en la cara de las fibras horizontales, en columnas, con cálamo','Escribir de arriba abajo en una sola línea larga','Escribir en las dos caras a la vez, para ahorrar'],0,'Plinio (XIII 74-82) explica cómo se hace el papel de papiro: tiras en dos capas cruzadas, prensadas y alisadas. Se escribe por la cara de las fibras horizontales.',12]]}};
function benD(){return BEN[hjRO()?'roma':'atenas'];}
function benZ(){return hjz('ben',{made:{},n:0});}
function benSetup(){const D=benD();hjPerson(D.at,7,-7,w10Look(0,'#5a4a3a'),'qj:ben:x',D.who[0],D.who[1]);
  D.sellers.forEach((s,i)=>hjPerson(s[0],s[1],s[2],w10Look(/a$/.test(s[3]),['#7a5a3a','#8a6a4a','#6a5a6a','#7a7a5a'][i]),'qj:bns:'+i,s[3],s[4]));}
QJ.h.bns=function(a){const D=benD(),s=D.sellers[+a];if(!s)return;const items=s[5];
  hjSay('🛒',s[3],s[4],'<p>«¿Qué te pongo? Todo de primera».</p>'+items.map(it=>'<p>'+w10Nm(it[0])+': <b>'+qjCur(it[1])+'</b> <span class="sub">('+it[2]+')</span> · tienes '+(w10Inv()[it[0]]||0)+'</p>').join('')+'<p class="sub">Tienes '+qjCur(state.obols||0)+'.</p>',
   items.map(it=>['Comprar '+W10_IT[it[0]][0],()=>{if(w10Buy(it[0],it[1])){try{sfxCoin();}catch(e){}QJ.h.bns(a);}}]).concat([vmBye]));};
QJ.h.ben=function(){const D=benD(),z=benZ();hjSay('⚒️',D.who[0],D.who[1],'<p>«Tengo el banco libre. Trae los materiales y combínalos en la cuadrícula, pero luego hay que saber el oficio. Los materiales se venden en sitios distintos: pregunta por ahí».</p>'+
  '<p class="sub">Vendedores: '+D.sellers.map(s=>s[3]+' ('+s[4]+')').join(' · ')+'. Objetos hechos: '+z.n+'.</p>',[['Usar el banco',benOpen,'quiz'],['Vender lo fabricado',benSell],vmBye]);};
function benSell(){const D=benD();let got=0;for(const r of D.R){const n=w10Inv()[r[0]]||0;if(n&&r[0]!=='tinta'){got+=n*r[7];w10Add(r[0],-n);}}
  if(got){qjPay(got);toast('Vendes lo que has fabricado por '+qjCur(got)+'.');}else toast('No tienes nada fabricado para vender (la tinta la guardas para escribir).');QJ.h.ben();}
function benOpen(){closeDialog();HJ.ben={g:Array(9).fill(null),fuel:0,step:null,msg:''};hjBox('⚒️ Banco de trabajo',benD().who[0]+' · '+benD().who[1],600);benDraw();}
function benDraw(){const S=HJ.ben,D=benD();if(!S||!HJ.box)return;const inv=w10Inv(),cnt={};S.g.forEach(k=>{if(k)cnt[k]=(cnt[k]||0)+1;});
  if(S.step){const r=S.step,opts=hjShuffle(r[4].map((t,i)=>[t,i]));hjSet('<p><b>'+r[1]+'</b>: la mezcla está bien. Ahora, ¿cómo se hace?</p>',opts.map(([t,i])=>[t,()=>benDo(r,i===0)]));return;}
  let h='<div style="display:flex;gap:12px;flex-wrap:wrap"><div><div style="display:grid;grid-template-columns:repeat(3,52px);gap:4px" class="benG"></div><p class="sub" style="margin:6px 0 0">Fuego: <span class="benF"></span></p></div>'+
    '<div style="flex:1;min-width:220px"><p style="margin:0 0 4px">Tus materiales (toca para ponerlos en la cuadrícula):</p><div class="benI" style="display:flex;flex-wrap:wrap;gap:4px"></div><p class="sub" style="margin-top:8px">Recetas: '+D.R.map(r=>'<b>'+W10_IT[r[0]][1]+' '+r[1]+'</b>: '+Object.entries(r[2]).map(([k,n])=>n+' '+W10_IT[k][0]).join(' + ')+(r[3]?' · '+r[3]+' de carbón':'')).join(' · ')+'</p></div></div><p class="benM" style="min-height:1.2em">'+(S.msg||'')+'</p>';
  const b=hjSet(h,[['Fabricar',benMake,'background:#7a4a20'],['Vaciar la cuadrícula',()=>{for(const k of S.g)if(k)w10Add(k,1);if(S.fuel)w10Add('carbon',S.fuel);S.g.fill(null);S.fuel=0;S.msg='';benDraw();}]]);
  const G=b.querySelector('.benG');S.g.forEach((k,i)=>{const x=document.createElement('button');x.type='button';x.style.cssText='width:52px;height:52px;font-size:22px;padding:0';x.textContent=k?W10_IT[k][1]:'';x.title=k?W10_IT[k][0]:'vacío';x.onclick=()=>{if(S.g[i]){w10Add(S.g[i],1);S.g[i]=null;benDraw();}};G.appendChild(x);});
  const F=b.querySelector('.benF');F.textContent=S.fuel?'⚫'.repeat(S.fuel):'—';const fb=document.createElement('button');fb.type='button';fb.textContent='+ carbón';fb.style.marginLeft='6px';fb.onclick=()=>{if(!w10Has('carbon')){toast('No tienes carbón vegetal.');return;}w10Add('carbon',-1);S.fuel++;benDraw();};F.after(fb);
  const I=b.querySelector('.benI');const ks=Object.keys(inv).filter(k=>k!=='carbon'&&W10_IT[k]);if(!ks.length)I.innerHTML='<span class="sub">Nada todavía: compra materiales a los vendedores.</span>';
  for(const k of ks){const x=document.createElement('button');x.type='button';x.textContent=W10_IT[k][1]+' '+W10_IT[k][0]+' × '+inv[k];x.onclick=()=>{const j=S.g.indexOf(null);if(j<0){toast('La cuadrícula está llena.');return;}w10Add(k,-1);S.g[j]=k;benDraw();};I.appendChild(x);}}
function benMake(){const S=HJ.ben,D=benD(),cnt={};S.g.forEach(k=>{if(k)cnt[k]=(cnt[k]||0)+1;});
  const r=D.R.find(r=>{const need=r[2];const ks=Object.keys(need);return ks.length===Object.keys(cnt).length&&ks.every(k=>cnt[k]===need[k]);});
  if(!r){S.msg='✘ Esa mezcla no da nada útil. Mira las recetas: cuenta bien cada material.';benDraw();return;}
  if(S.fuel<r[3]){S.msg='✘ Para '+r[1].toLowerCase()+' hace falta fuego: '+r[3]+' de carbón.';benDraw();return;}
  S.step=r;benDraw();}
function benDo(r,ok){const S=HJ.ben,z=benZ();S.step=null;S.g.fill(null);S.fuel=0;
  if(ok){w10Add(r[0],1);z.n++;const first=!z.made[r[0]];z.made[r[0]]=(z.made[r[0]]||0)+1;if(first){hjQ('ar',1,'Aprendes un oficio');hjP(1);}S.msg='✔ Has hecho: <b>'+w10Nm(r[0])+'</b>. '+r[6];}
  else S.msg='✘ Se ha estropeado: así no se hace. '+r[6]+' Los materiales se han perdido.';try{save();}catch(e){}benDraw();}

// ---------------------------------------------------------------- (3) mecanismos
const MEC={atenas:{who:['Hestieo','discípulo de Arquitas de Tarento'],at:['academia','agora'],
  intro:'«Mi maestro Arquitas, el amigo de Platón, dice que la mecánica es geometría que se mueve. Aquí tienes piezas sueltas: ponlas en orden, de la causa al efecto, y haremos que la máquina funcione».',
  P:[{n:'La grúa del templo',goal:'Subir un tambor de columna de varias toneladas hasta lo alto del templo.',
      s:['Unos obreros giran el torno con palancas','La cuerda se enrolla en el torno','La cuerda pasa por una polea compuesta (polipasto), que multiplica la fuerza','La cuerda está atada en las ranuras en U talladas en el tambor','El tambor sube y se coloca en su sitio'],
      d:['Una rampa de tierra muy larga','Un contrapeso de arena','Rodillos bajo el tambor'],src:'Desde finales del siglo VI a.C. los griegos usaban grúas con torno y poleas; en los bloques se ven las ranuras y los salientes para la cuerda (J. J. Coulton, Greek Architects at Work).'},
     {n:'La clepsidra del tribunal',goal:'Medir el tiempo de cada orador en un juicio.',
      s:['Se llena de agua la vasija de arriba','Un oficial quita el tapón del caño de bronce','El agua cae a la vasija de abajo','Cuando se vacía la de arriba, el orador tiene que callar'],
      d:['Se pone a la sombra un reloj de sol','Se gira un reloj de arena'],src:'En el Ágora se ha hallado una clepsidra de hacia el 400 a.C.: unos 6,4 litros, que tardan unos 6 minutos en vaciarse. Aristóteles, Constitución de los atenienses 67, explica su uso.'},
     {n:'El diolkos de Corinto',goal:'Llevar un barco por tierra de un mar a otro a través del istmo.',
      s:['Se descarga el barco para que pese menos','Se sube el barco a un carro de ruedas','El carro va por las ranuras talladas en la calzada de piedra','Hombres y animales tiran con cuerdas y cabrestantes','El barco vuelve al agua en el otro mar'],
      d:['Se cava un canal en una noche','Se hace flotar el barco con odres'],src:'El diolkos, una calzada de piedra con surcos para las ruedas, se usó desde el siglo VI a.C. (Tucídides III 15 y VIII 7-8 cuentan barcos llevados por el istmo).'}]},
 roma:{who:['Ctesibio el Joven','discípulo de Herón de Alejandría'],at:['ro_paz','ro_argentina'],
  intro:'«En Alejandría, mi maestro Herón hace que las puertas se abran solas y que una estatua sirva vino. No es magia: es aire, agua y fuego. Pon las piezas en orden y verás».',
  P:[{n:'Las puertas del templo',goal:'Que las puertas del templo se abran solas al encender el fuego del altar.',
      s:['Se enciende el fuego en el altar hueco','El aire de dentro se calienta y se dilata','El aire empuja el agua de una esfera a un cubo colgante','El cubo pesa más y baja','Las cuerdas enrolladas en los ejes giran las puertas'],
      d:['Un sacerdote escondido empuja','Un imán atrae los pomos'],src:'Herón, Pneumática I 38. Al apagar el fuego, el aire se enfría, el agua vuelve y un contrapeso cierra las puertas.'},
     {n:'La máquina del agua lustral',goal:'Que salga un poco de agua sagrada al echar una moneda.',
      s:['Se echa una moneda por la ranura','La moneda cae sobre un platillo','El platillo baja como una balanza y levanta la palanca','La palanca abre la válvula y sale el agua','La moneda resbala del platillo y la válvula se cierra'],
      d:['La moneda se derrite','Un esclavo oye la moneda y abre el grifo'],src:'Herón, Pneumática I 21: la primera máquina de monedas que se conoce.'},
     {n:'La eolípila',goal:'Hacer girar una esfera solo con vapor.',
      s:['Se enciende fuego bajo el caldero','El agua del caldero hierve','El vapor sube por dos tubos','El vapor entra en la esfera, que gira sobre ellos','El vapor sale por dos toberas dobladas y la hace girar'],
      d:['Se sopla con un fuelle','Un muelle de bronce la empuja'],src:'Herón, Pneumática II 11. Fue un juguete admirado: nadie la usó para mover máquinas.'}]}};
function mecD(){return MEC[hjRO()?'roma':'atenas'];}
function mecZ(){return hjz('mec',{ok:{}});}
function mecSetup(){const D=mecD();hjPerson(D.at,6,7,w10Look(0,'#4a5a6a'),'qj:mec:x',D.who[0],D.who[1]);}
QJ.h.mec=function(){const D=mecD(),z=mecZ();hjSay('⚙️',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">Máquinas que funcionan: '+Object.keys(z.ok).length+' de '+D.P.length+'.</p>',D.P.map((p,i)=>[(z.ok[i]?'✔ ':'')+p.n,()=>mecOpen(i)]).concat([vmBye]));};
function mecOpen(i){const D=mecD(),P=D.P[i];closeDialog();HJ.mec={i,P,slots:Array(P.s.length).fill(null),pal:hjShuffle(P.s.concat(P.d)),run:-1,msg:'',raf:0};HJ.onClose=()=>{cancelAnimationFrame(HJ.mec&&HJ.mec.raf);};hjBox('⚙️ '+P.n,mecD().who[0],620);mecDraw();}
function mecDraw(){const S=HJ.mec;if(!S||!HJ.box)return;const P=S.P;
  const b=hjSet('<p><b>Objetivo:</b> '+P.goal+'</p><canvas width="580" height="70" style="width:100%;display:block;background:#2a2320;border-radius:8px"></canvas><ol class="mecS" style="padding-left:1.4em;margin:6px 0"></ol><p style="margin:4px 0">Piezas (toca para ponerlas en el primer hueco libre):</p><div class="mecP" style="display:flex;flex-direction:column;gap:4px"></div><p class="mecM" style="min-height:1.2em">'+S.msg+'</p>',
    [['▶ Probar la máquina',mecRun,'background:#7a2a20'],['Quitar todo',()=>{S.slots.fill(null);S.run=-1;S.msg='';mecDraw();}]]);
  const L=b.querySelector('.mecS');S.slots.forEach((t,k)=>{const li=document.createElement('li');li.style.cssText='padding:3px 6px;margin:2px 0;border-radius:6px;background:'+(S.run>=0&&k<S.run?'#3a5a2a':S.run===k?'#6a2a1a':'rgba(255,255,255,.06)');li.textContent=t||'…';li.style.cursor=t?'pointer':'default';li.onclick=()=>{if(S.slots[k]){S.slots[k]=null;S.run=-1;mecDraw();}};L.appendChild(li);});
  const pl=b.querySelector('.mecP');for(const t of S.pal){if(S.slots.includes(t))continue;const x=document.createElement('button');x.type='button';x.style.textAlign='left';x.textContent=t;x.onclick=()=>{const j=S.slots.indexOf(null);if(j<0)return;S.slots[j]=t;S.run=-1;S.msg='';mecDraw();};pl.appendChild(x);}
  mecPaint(b.querySelector('canvas'),S.run<0?0:S.run);}
function mecPaint(cv,lit){const S=HJ.mec,c=cv.getContext('2d'),n=S.slots.length,w=580/n;c.clearRect(0,0,580,70);
  for(let k=0;k<n;k++){const x=k*w+8,on=k<lit;c.fillStyle=on?'#c0392b':'#4a3f38';c.fillRect(x,22,w-28,26);c.fillStyle=on?'#ffd0c0':'#9a8f86';c.font='12px sans-serif';c.textAlign='center';c.fillText(String(k+1),x+(w-28)/2,40);
    if(k<n-1){c.strokeStyle=k<lit-1?'#ff5a3a':'#6a5f58';c.lineWidth=3;c.beginPath();c.moveTo(x+w-28,35);c.lineTo(x+w-8,35);c.stroke();}}}
function mecRun(){const S=HJ.mec,P=S.P,z=mecZ();if(S.slots.includes(null)){S.msg='Faltan piezas: rellena todos los huecos.';mecDraw();return;}
  let bad=S.slots.findIndex((t,k)=>t!==P.s[k]);const stop=bad<0?S.slots.length:bad;let k=0;const cv=HJ.box&&HJ.box.querySelector('canvas');
  const step=()=>{if(!HJ.mec||HJ.mec!==S)return;k++;if(cv)mecPaint(cv,Math.min(k,stop));if(aOK())try{gfNoise(AUD.ctx.currentTime,'bandpass',300+k*90,4,0.08,0.005,0.12);}catch(e){}
    if(k<stop){setTimeout(step,380);return;}
    if(bad<0){S.run=S.slots.length;const first=!z.ok[S.i];z.ok[S.i]=1;if(first){hjQ('so',1,'Una máquina que funciona');hjP(3);}try{save();}catch(e){}S.msg='✔ ¡Funciona! '+hjSrc(P.src);}
    else{S.run=bad;S.msg='✘ La señal se para en el paso '+(bad+1)+': «'+S.slots[bad]+'» '+(P.d.includes(S.slots[bad])?'no forma parte de esta máquina.':'no va aquí; piensa qué tiene que pasar justo antes.');}
    mecDraw();};
  S.run=-1;step();}

// ---------------------------------------------------------------- (4) huerto con el calendario
// meses del año agrícola (empieza en septiembre); A: acción, cultivo, meses buenos (0 = sep … 11 = ago)
const W10HUE={atenas:{who:['Perses','labrador (sí, como el hermano de Hesíodo)'],at:['academia','liceo'],
  M:[['Septiembre (Boedromión)','Orión y Sirio están en medio del cielo y Arturo sale al alba.'],['Octubre (Pianopsión)','Se oye a la grulla que grita desde las nubes: llega la lluvia.'],['Noviembre (Memacterión)','Las Pléyades, las Híades y Orión se ponen.'],['Diciembre (Posideón)','Solsticio de invierno: días cortos, frío y viento del norte.'],['Enero (Gamelión)','Pleno invierno. Mal tiempo para el mar y para el campo.'],['Febrero (Antesterión)','Sesenta días tras el solsticio, Arturo sale al anochecer.'],['Marzo (Elafebolión)','Vuelve la golondrina.'],['Abril (Muniquión)','Primavera: el campo verdea.'],['Mayo (Targelión)','Salen las Pléyades al alba; el caracol trepa a las plantas.'],['Junio (Esciroforión)','Calor; el cardo florece y canta la cigarra.'],['Julio (Hecatombeón)','Orión asoma al alba.'],['Agosto (Metagitnión)','La Canícula: Sirio quema.']],
  src:'Hesíodo, Trabajos y días 383-617: siega al salir las Pléyades y ara al ponerse (383-384); la grulla anuncia la sementera (448-451); poda antes de la golondrina, cuando Arturo sale al anochecer (564-570); con el caracol en las plantas, deja la viña y afila las hoces (571-573); trilla cuando aparece Orión (597-599); vendimia con Arturo al alba (609-611). La aceituna no está en Hesíodo: se cosechaba a comienzos del invierno.'},
 roma:{who:['Rústica','granjera de los huertos del Esquilino'],at:['ro_mecenas','ro_salustio'],
  M:[['Septiembre','Arturo sale al alba; equinoccio de otoño.'],['Octubre','Las grullas pasan hacia el sur.'],['Noviembre','Se ponen las Pléyades (las Vergilias).'],['Diciembre','Solsticio: las Saturnales.'],['Enero','Frío: se reparan herramientas a la luz del fuego.'],['Febrero','Sopla el Favonio, el viento del oeste: empieza la primavera.'],['Marzo','Vuelve la golondrina.'],['Abril','Las Pléyades se esconden con el sol; crecen los brotes.'],['Mayo','Salen las Pléyades al alba.'],['Junio','Solsticio de verano.'],['Julio','Sale Sirio, la Canícula.'],['Agosto','Calor fuerte; se acerca la vendimia.']],
  src:'Virgilio, Geórgicas I 204-230 (sembrar según las estrellas: el trigo tras el ocaso de las Pléyades) y II 397-419 (cavar y podar la viña); Columela XI 2 (calendario de tareas por meses); Catón, De agricultura. La vendimia, a finales de septiembre y en octubre; la aceituna, en noviembre y diciembre.'}};
const HUE_A=[['arar','Arar el campo','c',[1,2]],['sembrar','Sembrar el trigo y la cebada','c',[1,2]],['siega','Segar','c',[8,9]],['trilla','Trillar en la era','c',[10]],
  ['podar','Podar la viña','v',[5,6]],['cavar','Cavar la viña','v',[6,7]],['vendimia','Vendimiar','v',[0,1]],['varear','Varear los olivos','o',[2,3]],['habas','Sembrar habas','h',[1,2]],['cosechah','Recoger las habas','h',[7,8]],['higos','Recoger higos','f',[10,11,0]],['sombra','Descansar a la sombra','x',[9,10,11]]];
function hueD(){return W10HUE[hjRO()?'roma':'atenas'];}
function hueZ(){return hjz('hue',{years:0,best:0});}
function hueSetup(){const D=hueD();hjPerson(D.at,9,-4,w10Look(hjRO(),'#7a6a3a'),'qj:hue:x',D.who[0],D.who[1]);}
QJ.h.hue=function(){const D=hueD(),z=hueZ();hjSay('🌱',D.who[0],D.who[1],'<p>«Un año en el campo no se hace a ojo: se hace mirando el cielo. Cada mes te diré qué estrellas salen y qué ave canta; tú decides qué trabajo toca. Puedes hacer dos cosas al mes. Lo que coseches es tuyo».</p><p class="sub">Años trabajados: '+z.years+(z.best?' · mejor cosecha '+z.best+' %':'')+'.</p>',[['Empezar el año (septiembre)',w10hueOpen,'quiz'],vmBye]);};
function w10hueOpen(){closeDialog();HJ.hue={m:0,pick:[],did:{},log:[],end:false};hjBox('🌱 Un año en el huerto',hueD().who[0],580);hueDraw();}
function hueDraw(){const S=HJ.hue,D=hueD();if(!S||!HJ.box)return;if(S.end)return hueEnd();const M=D.M[S.m];
  const b=hjSet('<p><b>'+M[0]+'.</b> 🌌 '+M[1]+'</p><p class="sub">Elige hasta dos trabajos para este mes ('+(12-S.m)+' meses por delante).</p><div class="hueA" style="display:flex;flex-wrap:wrap;gap:4px"></div><div class="sub" style="margin-top:8px;max-height:120px;overflow:auto">'+S.log.slice(-4).join('<br>')+'</div>',
    [['Pasar al mes siguiente ▸',hueNext,'background:#4a6a2a']]);
  const A=b.querySelector('.hueA');for(const a of HUE_A){const x=document.createElement('button');x.type='button';const on=S.pick.includes(a[0]);x.textContent=(on?'☑ ':'☐ ')+a[1];x.onclick=()=>{if(on)S.pick=S.pick.filter(k=>k!==a[0]);else if(S.pick.length<2)S.pick.push(a[0]);else toast('Solo dos trabajos al mes.');hueDraw();};A.appendChild(x);}}
function hueNext(){const S=HJ.hue,D=hueD(),L=[];
  for(const k of S.pick){const a=HUE_A.find(q=>q[0]===k),good=a[3].includes(S.m);
    if(k==='sombra'){S.did.sombra=(S.did.sombra||0)+(good?1:-1);L.push(good?'☀️ Descansas a la sombra en lo peor del calor, como aconseja Hesíodo.':'Descansar ahora es perder el tiempo.');continue;}
    if(S.did[k]!==undefined){L.push('«'+a[1]+'» ya estaba hecho.');continue;}
    if(k==='sembrar'&&!S.did.arar){S.did[k]=0;L.push('✘ Siembras sin arar: la semilla se queda encima y se la comen los pájaros.');continue;}
    if(k==='trilla'&&!S.did.siega){S.did[k]=0;L.push('✘ No hay nada que trillar: aún no has segado.');continue;}
    if((k==='siega'&&!S.did.sembrar)||(k==='cosechah'&&!S.did.habas)){S.did[k]=0;L.push('✘ No hay nada que recoger: no se sembró.');continue;}
    S.did[k]=good?1:0.4;L.push((good?'✔ ':'△ ')+a[1]+(good?': es el momento.':': no es el mejor momento, rinde menos.'));}
  S.log.push('<b>'+D.M[S.m][0]+':</b> '+(L.length?L.join(' '):'nada.'));S.pick=[];S.m++;if(S.m>=12)S.end=true;hueDraw();}
function hueEnd(){const S=HJ.hue,D=hueD(),z=hueZ(),d=S.did,v=k=>d[k]||0;
  const c=(v('arar')+v('sembrar')+v('siega')+v('trilla'))/4,vi=(v('podar')+v('cavar')+v('vendimia'))/3,o=v('varear'),h=(v('habas')+v('cosechah'))/2,f=v('higos');
  const tot=Math.round((c*0.4+vi*0.25+o*0.15+h*0.1+f*0.05+Math.max(0,Math.min(1,(d.sombra||0)))*0.05)*100);
  const crop=hjRO()?['farro','trigo']:['cebada','trigo'];const gains=[[crop[0],Math.round(c*4)],[crop[1],Math.round(c*3)],['uvas',Math.round(vi*4)],['aceitunas',Math.round(o*4)],['habas',Math.round(h*4)],['higos',Math.round(f*3)]].filter(g=>g[1]>0);
  for(const[k,n]of gains)w10Add(k,n);z.years++;z.best=Math.max(z.best,tot);if(z.years===1){hjQ('eu',1,'Un año de trabajo en el campo');hjP(3);}else if(tot>=70)hjP(2);try{save();}catch(e){}
  hjSet('<p><b>Fin del año. Cosecha: '+tot+' %</b> de lo posible.</p><p>Te llevas: '+(gains.length?gains.map(g=>g[1]+' × '+w10Nm(g[0])).join(', '):'nada')+'. Puedes cocinarlo con el cocinero del mercado.</p><div class="sub" style="max-height:160px;overflow:auto">'+S.log.join('<br>')+'</div>'+hjSrc(D.src),[['Otro año',w10hueOpen],['Cerrar',hjClose]]);}

QJ_SETUP.push(['w10a',()=>{if(W10_OFF||HJ_OFF)return;tplSetup();benSetup();mecSetup();hueSetup();}]);
function w10Report1(){if(W10_OFF||HJ_OFF)return 'Jugabilidad S (1-4): apagada';const t=tplZ(),b=benZ(),m=mecZ(),h=hueZ();
  return 'Jugabilidad S (1-4): templos '+t.done+' (mejor '+t.best+') · objetos fabricados '+b.n+' · máquinas '+Object.keys(m.ok).length+' · años de huerto '+h.years+' (mejor '+h.best+' %)';}
