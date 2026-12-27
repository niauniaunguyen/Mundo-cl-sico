// ============================================================ JUGABILIDAD T (19/12), 1-3: PINCEL Y FRAGMENTOS · TINTES Y TELAR · COLMENAS
//  (1) PINCEL Y FRAGMENTOS (arqueología de Minecraft 1.20). Por el barrio hay tierra removida de unos cimientos: con el pincel se limpia
//      despacio (si se rasca deprisa, el fragmento se raja). Con cuatro fragmentos, un alfarero te ayuda a montar la vasija (girar y
//      encajar) y a reconocer su estilo y su fecha. Atenas, en el Cerámico: geométrico, corintio, figuras negras y figuras rojas.
//      Roma, en el Foro Boario (donde están las excavaciones de Sant'Omobono): impasto del Lacio, bucchero etrusco, figuras negras
//      áticas importadas y sigilata de Arezzo. Distinto de la excavación por estratos de 432: aquí se trata de limpiar, montar y fechar.
//  (2) TINTES Y TELAR (los estandartes de Minecraft). Una tejedora recibe encargos: se tiñe el fondo y se añaden capas (franja, meandro,
//      olas, palmetas, estrellas, friso de figuras; en Roma, el clavus) con tintes reales de precio muy distinto (el múrice, carísimo).
//      Atenas: el peplo de azafrán de la diosa (Eurípides, Hécuba 466-474; Platón, Eutifrón 6b-c) y las prendas ofrecidas a Ártemis
//      Braurona (inventarios IG II² 1514-1531). Roma: la toga praetexta, el clavus estrecho del caballero y la palla de colores que
//      aconseja Ovidio (Arte de amar III 169-192), que se burla de llevar púrpura de Tiro.
//  (3) COLMENAS (las abejas de Minecraft). Un año de apicultura en seis turnos: tipo de colmena, enjambres, castra con humo, flores,
//      invierno. Atenas: colmenas de barro horizontales como las de la casa de Vari, la miel del Himeto (Estrabón IX 1.23) y el
//      tomillo. Roma: Varrón III 16 y Columela IX (que desaconseja las de barro). Ambas: las abejas se juntan con ruido de bronce o de
//      piedras (Aristóteles, Historia de los animales IX 40, 627a; Virgilio, Geórgicas IV 64). Da miel y cera para el inventario (448).
// Prefijos arq, tel, col. ?w11=0 (o ?w10=0, ?nuevo=0, ?hj=0) lo apaga. Partida en state.qj.hj_*.
const W11_OFF=(typeof W10_OFF!=='undefined'&&W10_OFF)||/[?&]w11=0/.test(location.search);
try{W10_IT.miel=['miel','🍯'];W10_IT.symbolon=['mitad de una téssera de hospitalidad','🪙'];}catch(e){}
const W11={err:'',n:{dig:0,vas:0,tel:0,col:0}};
function w11E(e){if(!W11.err)W11.err=String(e&&e.message||e).slice(0,140);try{console.warn('w11',e);}catch(_){}}
function w11Cv(id){return HJ.box?HJ.box.querySelector('#'+id):null;}
function w11Pt(ev,cv){const r=cv.getBoundingClientRect();return[(ev.clientX-r.left)/r.width*cv.width,(ev.clientY-r.top)/r.height*cv.height];}

// ---------------------------------------------------------------- (1) pincel y fragmentos
const ARQ={atenas:{who:['Bacón','alfarero del Cerámico (personaje inventado)'],at:['ceramico','demo_kerameis'],
  dig:[['ceramico',18,10],['ceramico',-16,14],['dipilon',12,-14],['pompeion',-14,-10]],
  intro:'«Cada vez que alguien cava los cimientos de una casa por aquí, sale cerámica vieja: de nuestros abuelos y de los abuelos de sus abuelos. Yo la junto, porque me enseña cómo pintaban antes. Toma este pincel. Limpia despacio la tierra removida que hay por el barrio; si rascas deprisa, el trozo se raja. Tráeme cuatro fragmentos y montamos la vasija».',
  S:[{k:'geo',n:'geométrico',d:'siglo VIII a.C.',why:'Franjas de meandros y zigzags y figuras de palitos, en oscuro sobre el barro claro: el estilo de las grandes ánforas de las tumbas del Dípilon.'},
     {k:'cor',n:'corintio',d:'siglos VII-VI a.C.',why:'Frisos de animales en fila y rosetas que rellenan los huecos, sobre fondo amarillento: venía de Corinto, que entonces vendía su cerámica por todo el Mediterráneo.'},
     {k:'bf',n:'ático de figuras negras',d:'siglo VI a.C.',why:'Figuras negras sobre el barro anaranjado, con los detalles rayados a punzón: el estilo de la época de los tiranos.'},
     {k:'rf',n:'ático de figuras rojas',d:'desde hacia el 530 a.C. hasta hoy',why:'Al revés que antes: el fondo se pinta de negro y las figuras quedan del color del barro, con los detalles a pincel. Es lo que se hace hoy en el Cerámico.'}],
  deco:'hidria',
  src:'J. N. Coldstream, Greek Geometric Pottery (1968); J. Boardman, Athenian Black Figure Vases (1974) y Athenian Red Figure Vases (1975). Los antiguos también encontraban objetos más viejos: al purificar Delos en el 426 a.C. aparecieron tumbas que los atenienses atribuyeron a los carios (Tucídides I 8).'},
 roma:{who:['Lucio Fulvio','alfarero, figulus (personaje inventado)'],at:['ro_portuno','ro_hercules'],
  dig:[['ro_portuno',14,-12],['ro_portuno',-12,16],['ro_hercules',16,10],['ro_hercules',-14,-12]],
  intro:'«En el Foro Boario, cada vez que se cavan cimientos sale cerámica de cuando Roma era un pueblo de cabañas: vasos negros de los etruscos, cosas de los griegos… Yo la junto, me gusta saber cómo trabajaban los de antes. Toma un pincel y limpia la tierra removida sin prisa, que si rascas fuerte el trozo se raja. Con cuatro fragmentos montamos la vasija».',
  S:[{k:'imp',n:'impasto del Lacio',d:'siglos VIII-VII a.C.',why:'Barro pardo y grueso, modelado a mano o con torno lento y cocido en hogueras: la vajilla de las primeras aldeas.'},
     {k:'buc',n:'bucchero etrusco',d:'siglos VII-VI a.C.',why:'Negro y brillante de parte a parte porque se cocía sin aire, con rayas y abanicos grabados. Lo hacían los etruscos, y en la Roma de los reyes se usaba mucho.'},
     {k:'bf',n:'ático de figuras negras (importado)',d:'siglo VI a.C.',why:'Figuras negras sobre barro anaranjado, traídas de Atenas por los mercaderes: aparecen en el santuario arcaico junto al puerto del río.'},
     {k:'sig',n:'sigilata itálica (de Arezzo)',d:'desde hace un siglo hasta hoy',why:'Rojo brillante, con figuras en relieve sacadas de molde y el sello del taller: la vajilla fina de ahora. Plinio pone Arezzo entre los mejores talleres.'}],
  deco:'anforas',
  src:'Excavaciones del área sacra de Sant\'Omobono, en el Foro Boario (cerámica de los siglos VIII-VI a.C., con importaciones griegas); Plinio XXXV 160-161 (los vasos de Arezzo). La escena de los cimientos es imaginada.'}};
function arqD(){return ARQ[hjRO()?'roma':'atenas'];}
function arqZ(){return hjz('arq',{got:[],vase:null,done:0,seen:{},t:{}});}
const ARQ_SP=[];
function arqSetup(){const D=arqD();hjPerson(D.at,6,-6,w10Look(0,'#8a5a3a'),'qj:arq:x',D.who[0],D.who[1]);ARQ_SP.length=0;
  const G=new THREE.ConeGeometry(0.95,0.28,9),M=new THREE.MeshLambertMaterial({color:0x6b4e33});
  D.dig.forEach((s,i)=>{let f=null;try{f=qjAt([s[0]],s[1],s[2]);}catch(e){}if(!f)return;const y=floorAt(f[0],f[1]);const m=new THREE.Mesh(G,M);m.position.set(f[0],y+0.1,f[1]);m.userData.noInst=1;scene.add(m);
    ARQ_SP.push(m);egxObj(f[0],f[1],undefined,'qj:arqd:'+i,'Tierra removida','Límpiala con el pincel (E)',2.4);});}
QJ.h.arq=function(){const D=arqD(),z=arqZ(),n=z.got.length,seen=D.S.filter(s=>z.seen[s.k]).map(s=>s.n);
  const B=[];if(n>=4)B.push(['Montar la vasija',arqPuzzle,'quiz']);B.push(['¿Dónde busco?',()=>{toast('Busca los montones de tierra removida por el barrio: el letrero dice «Tierra removida».');}]);B.push(vmBye);
  hjSay('🏺',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">Fragmentos que llevas: '+n+' de 4 · vasijas montadas: '+z.done+(seen.length?' · estilos conocidos: '+seen.join(', '):'')+'.</p>',B);};
QJ.h.arqd=function(a){const i=+a,z=arqZ(),D=arqD();if(z.got.length>=4){toast('Ya tienes los cuatro fragmentos: llévaselos a '+D.who[0]+'.');return;}
  const t=z.t[i]||0;if(Date.now()-t<180000){toast('Aquí ya no queda nada a la vista. Vuelve dentro de un rato o prueba en otro montón.');return;}
  if(!z.vase)z.vase={s:Math.floor(Math.random()*D.S.length),seed:Math.floor(Math.random()*1e6)};arqDig(i);};
// la vasija: un ánfora de perfil con la decoración de cada estilo
function arqVase(c,S,W,seed){const k=S.k,H=W;let s=seed||7;const rnd=()=>{s=(s*9301+49297)%233280;return s/233280;};
  const clay={geo:'#dcb98a',cor:'#e3c991',bf:'#d1874a',rf:'#c9773d',imp:'#7a5536',buc:'#1d1916',sig:'#b3432c'}[k]||'#c98a50',dark={geo:'#2b1a10',cor:'#4a2a18',bf:'#17100b',rf:'#17100b',imp:'#4a3020',buc:'#5a5550',sig:'#7a2a1a'}[k]||'#222';
  const P=[[0.43,0.08],[0.43,0.17],[0.38,0.2],[0.36,0.26],[0.24,0.34],[0.2,0.5],[0.24,0.66],[0.33,0.8],[0.38,0.86],[0.36,0.92],[0.42,0.95]];
  c.save();c.beginPath();c.moveTo(P[0][0]*W,P[0][1]*H);for(const p of P)c.lineTo(p[0]*W,p[1]*H);for(let i=P.length-1;i>=0;i--)c.lineTo((1-P[i][0])*W,P[i][1]*H);c.closePath();
  c.fillStyle=k==='rf'?dark:clay;c.fill();c.clip();
  const band=(y,h,col)=>{c.fillStyle=col;c.fillRect(0,y*H,W,h*H);};
  const person=(x,y,sz,col)=>{c.fillStyle=col;c.beginPath();c.arc(x*W,(y-sz*0.8)*H,sz*0.18*W,0,7);c.fill();c.beginPath();c.moveTo(x*W,(y-sz*0.6)*H);c.lineTo((x-sz*0.25)*W,y*H);c.lineTo((x+sz*0.25)*W,y*H);c.closePath();c.fill();};
  const beast=(x,y,sz,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x*W,(y-sz*0.35)*H,sz*0.45*W,sz*0.18*H,0,0,7);c.fill();c.fillRect((x+sz*0.32)*W,(y-sz*0.62)*H,sz*0.12*W,sz*0.3*H);for(const d of[-0.3,-0.15,0.15,0.3])c.fillRect((x+d*sz)*W,(y-sz*0.25)*H,sz*0.05*W,sz*0.25*H);};
  if(k==='geo'){for(const y of[0.22,0.3,0.62,0.74,0.84])band(y,0.012,dark);c.strokeStyle=dark;c.lineWidth=W*0.008;c.beginPath();for(let x=0;x<W;x+=W*0.05){c.moveTo(x,0.36*H);c.lineTo(x+W*0.025,0.33*H);c.lineTo(x+W*0.05,0.36*H);}c.stroke();
    for(let x=0.3;x<0.72;x+=0.06)person(x,0.58,0.12,dark);c.beginPath();for(let x=0;x<W;x+=W*0.06){c.moveTo(x,0.68*H);c.lineTo(x,0.71*H);c.lineTo(x+W*0.03,0.71*H);c.lineTo(x+W*0.03,0.69*H);}c.stroke();}
  else if(k==='cor'){band(0.3,0.012,dark);band(0.56,0.012,dark);band(0.6,0.012,'#8a3a3a');for(let x=0.28;x<0.75;x+=0.14)beast(x,0.52,0.14,dark);
    c.fillStyle='#8a3a3a';for(let i=0;i<14;i++){c.beginPath();c.arc((0.25+rnd()*0.5)*W,(0.35+rnd()*0.12)*H,W*0.008,0,7);c.fill();}for(let x=0.3;x<0.72;x+=0.11)beast(x,0.76,0.1,dark);}
  else if(k==='bf'){band(0.2,0.12,dark);band(0.7,0.25,dark);band(0.32,0.01,dark);person(0.38,0.64,0.2,dark);person(0.5,0.64,0.2,dark);beast(0.63,0.64,0.18,dark);
    c.strokeStyle=clay;c.lineWidth=W*0.003;c.beginPath();c.moveTo(0.36*W,0.55*H);c.lineTo(0.4*W,0.6*H);c.moveTo(0.48*W,0.55*H);c.lineTo(0.52*W,0.6*H);c.stroke();}
  else if(k==='rf'){c.fillStyle=clay;person(0.4,0.64,0.22,clay);person(0.56,0.64,0.22,clay);c.strokeStyle=dark;c.lineWidth=W*0.004;c.beginPath();c.moveTo(0.38*W,0.52*H);c.lineTo(0.42*W,0.6*H);c.moveTo(0.54*W,0.52*H);c.lineTo(0.58*W,0.6*H);c.stroke();
    band(0.3,0.015,clay);c.strokeStyle=clay;c.lineWidth=W*0.006;c.beginPath();for(let x=0;x<W;x+=W*0.06){c.moveTo(x,0.71*H);c.lineTo(x,0.68*H);c.lineTo(x+W*0.04,0.68*H);c.lineTo(x+W*0.04,0.705*H);c.lineTo(x+W*0.02,0.705*H);}c.stroke();}
  else if(k==='imp'){c.fillStyle='rgba(0,0,0,0.18)';for(let i=0;i<40;i++){c.beginPath();c.arc(rnd()*W,(0.2+rnd()*0.7)*H,W*0.01,0,7);c.fill();}c.strokeStyle='#4a3020';c.lineWidth=W*0.006;c.beginPath();c.moveTo(0.25*W,0.4*H);c.lineTo(0.75*W,0.4*H);c.stroke();}
  else if(k==='buc'){c.strokeStyle='#8a8580';c.lineWidth=W*0.004;for(const y of[0.33,0.36,0.6])
    {c.beginPath();c.moveTo(0,y*H);c.lineTo(W,y*H);c.stroke();}for(let x=0.3;x<0.72;x+=0.08){c.beginPath();for(let a=-0.6;a<=0.6;a+=0.3){c.moveTo(x*W,0.58*H);c.lineTo((x+Math.sin(a)*0.04)*W,(0.58-Math.cos(a)*0.08)*H);}c.stroke();}
    const g=c.createLinearGradient(0.3*W,0,0.5*W,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(0.5,'rgba(255,255,255,0.18)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  else if(k==='sig'){c.fillStyle='#d0654a';for(let x=0.27;x<0.75;x+=0.04){c.beginPath();c.arc(x*W,0.4*H,W*0.009,0,7);c.fill();}person(0.42,0.66,0.16,'#c25a40');person(0.58,0.66,0.16,'#c25a40');
    const g=c.createLinearGradient(0.25*W,0,0.5*W,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(0.5,'rgba(255,255,255,0.22)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  c.restore();c.strokeStyle='rgba(0,0,0,0.35)';c.lineWidth=1.5;c.beginPath();c.moveTo(P[0][0]*W,P[0][1]*H);for(const p of P)c.lineTo(p[0]*W,p[1]*H);c.stroke();c.beginPath();c.moveTo((1-P[0][0])*W,P[0][1]*H);for(const p of P)c.lineTo((1-p[0])*W,p[1]*H);c.stroke();}
function arqVaseCanvas(S,W,seed){const cv=document.createElement('canvas');cv.width=cv.height=W;arqVase(cv.getContext('2d'),S,W,seed);return cv;}
// limpiar con el pincel
const ARQ_GX=24,ARQ_GY=16;
function arqDig(i){const D=arqD(),z=arqZ(),S=D.S[z.vase.s],q=[0,1,2,3].find(x=>!z.got.includes(x));
  hjBox('🖌️ Tierra removida','Mantén pulsado y pasa el pincel despacio',470);HJ.arq={i,q,S,cells:new Uint8Array(ARQ_GX*ARQ_GY),crack:0,done:false,last:null,img:arqVaseCanvas(S,320,z.vase.seed),down:false};
  hjSet('<canvas id="arqC" width="384" height="256" style="width:100%;border-radius:6px;touch-action:none;cursor:crosshair"></canvas><div style="display:flex;gap:8px;align-items:center;margin-top:6px"><span>Raja:</span><div style="flex:1;height:8px;background:#3a2a1a;border-radius:4px"><div id="arqK" style="height:8px;width:0;background:#c0402a;border-radius:4px"></div></div><span id="arqP">0 %</span></div><p class="sub" id="arqM">Pasa el pincel por encima de la tierra. Si vas demasiado rápido, la barra roja sube.</p>');
  const cv=w11Cv('arqC');const H=HJ.arq;
  const brush=(ev)=>{if(!H.down||H.done)return;const p=w11Pt(ev,cv),t=performance.now();if(H.last){const dd=Math.hypot(p[0]-H.last[0],p[1]-H.last[1]),dt=Math.max(8,t-H.last[2]),v=dd/dt;if(v>1.1)H.crack+=Math.min(12,(v-1.1)*7);}
    H.last=[p[0],p[1],t];const cw=384/ARQ_GX,ch=256/ARQ_GY;for(let gx=0;gx<ARQ_GX;gx++)for(let gy=0;gy<ARQ_GY;gy++){if(Math.hypot((gx+0.5)*cw-p[0],(gy+0.5)*ch-p[1])<17)H.cells[gy*ARQ_GX+gx]=1;}arqDigDraw();};
  cv.addEventListener('pointerdown',ev=>{H.down=true;H.last=null;try{cv.setPointerCapture(ev.pointerId);}catch(e){}brush(ev);});cv.addEventListener('pointermove',brush);
  const up=()=>{H.down=false;H.last=null;};cv.addEventListener('pointerup',up);cv.addEventListener('pointerleave',up);arqDigDraw();}
function arqDigDraw(){const H=HJ.arq,cv=w11Cv('arqC');if(!H||!cv)return;const c=cv.getContext('2d');c.fillStyle='#8a6c4c';c.fillRect(0,0,384,256);
  c.save();c.beginPath();const cx=192,cy=128;let s=H.q*97+11;const rnd=()=>{s=(s*9301+49297)%233280;return s/233280;};for(let a=0;a<6.28;a+=0.7){const r=70+rnd()*28;c.lineTo(cx+Math.cos(a)*r*1.25,cy+Math.sin(a)*r);}c.closePath();c.clip();
  const sx=(H.q%2)*160,sy=Math.floor(H.q/2)*160;c.drawImage(H.img,sx,sy,160,160,cx-100,cy-100,200,200);c.restore();
  const cw=384/ARQ_GX,ch=256/ARQ_GY;let n=0;for(let gx=0;gx<ARQ_GX;gx++)for(let gy=0;gy<ARQ_GY;gy++){const k=gy*ARQ_GX+gx;if(H.cells[k]){n++;continue;}const v=((gx*31+gy*17)%7);c.fillStyle=['#5e4430','#674a33','#6f5038','#5a412c','#735540','#624733','#6a4c35'][v];c.fillRect(gx*cw,gy*ch,cw+0.5,ch+0.5);}
  const pc=Math.round(n/(ARQ_GX*ARQ_GY)*100),K=HJ.box.querySelector('#arqK'),P=HJ.box.querySelector('#arqP'),M=HJ.box.querySelector('#arqM');if(K)K.style.width=Math.min(100,H.crack)+'%';if(P)P.textContent=pc+' %';
  if(H.done)return;const z=arqZ();
  if(H.crack>=100){H.done=true;z.t[H.i]=Date.now();if(M)M.innerHTML='<b>¡Crac!</b> El fragmento se ha rajado y los trozos ya no casan. Prueba en otro montón, más despacio.';hjSet(HJ.box.querySelector('.hjB').innerHTML,[['Cerrar',hjClose]]);return;}
  if(pc>=88){H.done=true;z.t[H.i]=Date.now();z.got.push(H.q);W11.n.dig++;if(M)M.innerHTML='<b>¡Un fragmento entero!</b> Ya llevas '+z.got.length+' de 4.'+(z.got.length>=4?' Llévaselos a '+arqD().who[0]+' para montar la vasija.':' Busca otro montón de tierra removida.');
    try{sfxTap();}catch(e){}hjQ('so',1,'paciencia con el pincel');try{save();}catch(e){}}}
// montar la vasija
function arqPuzzle(){const D=arqD(),z=arqZ();if(z.got.length<4||!z.vase){toast('Te faltan fragmentos.');return;}closeDialog();const S=D.S[z.vase.s];
  hjBox('🏺 Montar la vasija',D.who[0]+' · '+D.who[1],520);HJ.arqp={S,img:arqVaseCanvas(S,260,z.vase.seed),slots:[null,null,null,null],tray:hjShuffle([0,1,2,3]).map(q=>({q,r:1+Math.floor(Math.random()*3)})),sel:-1,solved:false,tries:0};
  hjSet('<canvas id="arqZ" width="440" height="270" style="width:100%;border-radius:6px;background:#2a2018;touch-action:none"></canvas><p class="sub" id="arqZm">Elige un fragmento de la derecha y ponlo en un hueco. Pulsa un fragmento ya puesto para girarlo; si te equivocas de hueco, pon otro encima y vuelve a la bandeja.</p>');
  const cv=w11Cv('arqZ');cv.addEventListener('click',ev=>{try{arqPzClick(w11Pt(ev,cv));}catch(e){w11E(e);}});arqPzDraw();}
function arqPzPiece(c,P,q,r,x,y,s){c.save();c.translate(x+s/2,y+s/2);c.rotate(r*Math.PI/2);c.drawImage(P.img,(q%2)*130,Math.floor(q/2)*130,130,130,-s/2,-s/2,s,s);c.restore();c.strokeStyle='rgba(255,240,210,.35)';c.strokeRect(x+0.5,y+0.5,s-1,s-1);}
function arqPzDraw(){const P=HJ.arqp,cv=w11Cv('arqZ');if(!P||!cv)return;const c=cv.getContext('2d');c.fillStyle='#2a2018';c.fillRect(0,0,440,270);
  for(let j=0;j<4;j++){const x=5+(j%2)*130,y=5+Math.floor(j/2)*130;c.strokeStyle='#6a5a48';c.setLineDash([4,4]);c.strokeRect(x,y,130,130);c.setLineDash([]);const it=P.slots[j];if(it)arqPzPiece(c,P,it.q,it.r,x,y,130);}
  P.tray.forEach((it,i)=>{if(!it)return;const x=290+(i%2)*74,y=20+Math.floor(i/2)*80;arqPzPiece(c,P,it.q,it.r,x,y,68);if(P.sel===i){c.strokeStyle='#ffd070';c.lineWidth=3;c.strokeRect(x-2,y-2,72,72);c.lineWidth=1;}});
  c.fillStyle='#d8c8a8';c.font='13px Alegreya, Georgia, serif';c.fillText('Bandeja',330,14);}
function arqPzClick(p){const P=HJ.arqp;if(!P||P.solved)return;const[x,y]=p;
  for(let i=0;i<4;i++){const tx=290+(i%2)*74,ty=20+Math.floor(i/2)*80;if(P.tray[i]&&x>=tx&&x<=tx+68&&y>=ty&&y<=ty+68){P.sel=P.sel===i?-1:i;arqPzDraw();return;}}
  for(let j=0;j<4;j++){const sx=5+(j%2)*130,sy=5+Math.floor(j/2)*130;if(x>=sx&&x<=sx+130&&y>=sy&&y<=sy+130){
    if(P.sel>=0){const it=P.tray[P.sel],old=P.slots[j];P.slots[j]=it;P.tray[P.sel]=old||null;P.sel=-1;}
    else if(P.slots[j])P.slots[j].r=(P.slots[j].r+1)%4;arqPzDraw();arqPzCheck();return;}}}
function arqPzCheck(){const P=HJ.arqp;if(P.slots.some(s=>!s))return;P.tries++;const ok=P.slots.every((s,j)=>s.q===j&&s.r===0);const m=HJ.box.querySelector('#arqZm');
  if(!ok){if(m)m.innerHTML='Todavía no encaja: mira los bordes y la dirección de las franjas. Gira o cambia los fragmentos.';return;}
  P.solved=true;const D=arqD(),opts=hjShuffle(D.S.map((s,i)=>i));
  hjSet('<canvas id="arqZ" width="440" height="270" style="width:100%;border-radius:6px;background:#2a2018"></canvas><p><b>¡Encaja!</b> Ahora dime: ¿de qué estilo es, y de cuándo?</p>',opts.map(i=>[D.S[i].n+' <span style="opacity:.7">('+D.S[i].d+')</span>',()=>arqEnd(i)]));arqPzDraw();}
function arqEnd(i){const P=HJ.arqp,D=arqD(),z=arqZ(),S=P.S,ok=D.S[i]===S;z.seen[S.k]=1;z.done++;W11.n.vas++;z.got=[];z.vase=null;z.t={};
  let prize='';if(ok){hjP(4);hjQ('so',1,'fechar cerámica');}else hjP(1);
  try{if(typeof dcfOwn==='function'&&dcfOwn()&&dcfDef(D.deco)){const dz=dcfZ();dz.inv[D.deco]=(dz.inv[D.deco]||0)+1;prize='La vasija montada va a tu inventario de decoración de la casa: colócala donde quieras.';}else{hjP(3);prize='Como no tienes casa donde ponerla, '+D.who[0]+' te la compra.';}}catch(e){}
  try{save();}catch(e){}
  hjSet('<p>'+(ok?'<b>¡Exacto!</b>':'No: es <b>'+S.n+'</b>.')+' '+S.why+' Fecha: <b>'+S.d+'</b>.</p><p>'+prize+'</p>'+hjSrc(D.src),[['Cerrar',hjClose]]);}

// ---------------------------------------------------------------- (2) tintes y telar
const TEL_DYE={blanco:['lana sin teñir','#ece4d2',0],negro:['lana negra natural','#2a2420',1],azafran:['azafrán','#e2a72a',6],rubia:['rubia (raíz)','#b0402e',3],
  kermes:['quermes (grana)','#c8202e',8],glasto:['glasto (hierba pastel)','#3a5a9a',4],verde:['glasto y gualda','#4a7a40',5],purpura:['púrpura de múrice','#6a1a4a',30]};
const TEL_DN={A:{azafran:'azafrán (krókos)',rubia:'rubia (erythródanon)',kermes:'quermes (kókkos)',glasto:'glasto (isatis)',purpura:'púrpura de múrice (porphýra)'},R:{azafran:'azafrán (crocus)',rubia:'rubia (rubia)',kermes:'grana (coccum)',glasto:'glasto (vitrum)',purpura:'púrpura de Tiro (purpura)'}};
const TEL_L={franja:'franja en el borde',cenefa:'meandro',olas:'olas corridas',palmetas:'palmetas',estrellas:'estrellas esparcidas',friso:'friso de figuras',clavus:'clavus (dos franjas verticales)'};
const TEL={atenas:{who:['Filis','tejedora del peplo (personaje inventado)'],at:['arreforas','erecteion','partenon'],layers:['franja','cenefa','olas','palmetas','estrellas','friso'],
  intro:'«Somos varias, de buenas familias, las que tejemos el peplo para la diosa. Pero también hago encargos: tráeme la idea y la tiñes tú misma, que el tinte se paga aparte. Ojo con el múrice: un poco de púrpura cuesta lo que un mes de trabajo».',
  C:[{id:'peplo',t:'El peplo de la diosa',pay:40,want:'Fondo de azafrán, con un friso de figuras (caballos y carros) que no sea del mismo color, y un meandro.',base:['azafran'],need:{friso:'!azafran',cenefa:'*'},
      src:'Eurípides, Hécuba 466-474 («en el peplo de azafrán… bordaré los potros uncidos»); Platón, Eutifrón 6b-c (el peplo bordado que se sube a la Acrópolis).'},
     {id:'braurona',t:'Una ofrenda para Ártemis Braurona',pay:25,want:'Fondo blanco, una franja de púrpura en el borde y olas corridas.',base:['blanco'],need:{franja:'purpura',olas:'*'},
      src:'Los inventarios del santuario de Ártemis Braurona en la Acrópolis (IG II² 1514-1531) enumeran las prendas que ofrecían las mujeres: túnicas «con borde de púrpura», «con olas», «bordadas».'},
     {id:'diario',t:'Un manto de diario',pay:12,want:'Un manto sencillo: lana sin teñir o negra, como mucho con una franja. Nada de púrpura, que es para ricos.',base:['blanco','negro'],max:1,no:['purpura'],
      src:'Los mantos de diario eran de lana sin teñir o de un solo color; la púrpura, carísima, era cosa de ricos y de fiestas.'}]},
 roma:{who:['Junia','lanera, lanifica (personaje inventada)'],at:['ro_subura','ro_insulae'],layers:['franja','clavus','cenefa','olas','estrellas','palmetas'],
  intro:'«Hilo, tejo y tiño por encargo: togas, túnicas, mantos. Elige tú los tintes, que se pagan aparte, y acuérdate de que la púrpura de Tiro vale su peso en plata, y casi más».',
  C:[{id:'praetexta',t:'Una toga praetexta para un niño',pay:30,want:'Toga blanca con el borde de púrpura, la que llevan los niños libres y los magistrados.',base:['blanco'],need:{franja:'purpura'},max:1,
      src:'Plinio IX 127 y VIII 195; Livio XXXIV 7 (la toga praetexta de los niños libres y los magistrados).'},
     {id:'eques',t:'La túnica de un caballero',pay:30,want:'Túnica blanca con el clavus estrecho de púrpura: dos franjas verticales, de los hombros abajo.',base:['blanco'],need:{clavus:'purpura'},max:1,
      src:'Plinio XXXIII 29; Ovidio, Tristes IV 10.35 (el clavus estrecho, propio de los caballeros; el ancho, de los senadores).'},
     {id:'palla',t:'Una palla para una matrona',pay:20,want:'Un manto de color, como los que aconseja Ovidio: azul de cielo, verde de agua o azafrán. Y sin púrpura: ¿para qué llevar encima toda tu fortuna?',base:['glasto','verde','azafran'],no:['purpura'],
      src:'Ovidio, Arte de amar III 169-192 (los colores para el manto y la burla de la púrpura de Tiro: «¿qué locura es llevar encima toda tu fortuna?»).'}]}};
function telD(){return TEL[hjRO()?'roma':'atenas'];}
function telZ(){return hjz('tel',{best:{},n:0});}
function telDN(k){return (TEL_DN[hjRO()?'R':'A'][k])||TEL_DYE[k][0];}
function telSetup(){const D=telD();hjPerson(D.at,-6,8,w10Look(1,'#9a4a3a'),'qj:tel:x',D.who[0],D.who[1]);}
QJ.h.tel=function(){const D=telD(),z=telZ();hjSay('🧶',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">Encargos: '+D.C.map(c=>c.t+(z.best[c.id]?' ('+z.best[c.id]+' %)':'')).join(' · ')+'.</p>',D.C.map((c,i)=>[c.t,()=>telOpen(i),'quiz']).concat([vmBye]));};
function telOpen(i){const D=telD(),C=D.C[i];closeDialog();hjBox('🧶 '+C.t,D.who[0]+' · '+D.who[1],620);HJ.tel={i,C,base:'blanco',L:{},dye:'blanco'};telDraw();}
function telCost(S){let c=TEL_DYE[S.base][2]*3;for(const k in S.L)c+=TEL_DYE[S.L[k]][2];return c;}
function telDraw(){const S=HJ.tel,D=telD();if(!S||!HJ.box)return;
  const sw=Object.keys(TEL_DYE).map(k=>'<button type="button" data-dye="'+k+'" title="'+telDN(k)+'" style="width:34px;height:28px;border-radius:5px;background:'+TEL_DYE[k][1]+';border:'+(S.dye===k?'3px solid #ffd070':'1px solid #444')+'"></button>').join(' ');
  const ly=D.layers.map(k=>'<button type="button" data-ly="'+k+'" style="'+(S.L[k]?'background:'+TEL_DYE[S.L[k]][1]+';color:'+(['blanco','azafran'].includes(S.L[k])?'#222':'#fff'):'')+'">'+TEL_L[k]+'</button>').join(' ');
  hjSet('<p class="sub">'+S.C.want+'</p><div style="display:flex;gap:10px;flex-wrap:wrap"><canvas id="telC" width="220" height="260" style="border-radius:6px;background:#2a2018"></canvas><div style="flex:1;min-width:220px">'+
    '<div><b>Tinte:</b> '+telDN(S.dye)+' · '+qjCur(TEL_DYE[S.dye][2])+' por capa</div><div style="margin:4px 0">'+sw+'</div>'+
    '<div style="margin:6px 0"><button type="button" data-base="1">Teñir el fondo con este tinte</button></div><div><b>Capas</b> (pulsa para ponerla con el tinte elegido; otra vez, para quitarla):</div><div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">'+ly+'</div>'+
    '<p>Coste de los tintes: <b>'+qjCur(telCost(S))+'</b> · paga el encargo: '+qjCur(S.C.pay)+'</p></div></div>',[['Entregar el encargo',telEnd],['Cerrar',hjClose]]);
  const B=HJ.box;B.querySelectorAll('[data-dye]').forEach(b=>b.onclick=()=>{S.dye=b.dataset.dye;telDraw();});B.querySelector('[data-base]').onclick=()=>{S.base=S.dye;telDraw();};
  B.querySelectorAll('[data-ly]').forEach(b=>b.onclick=()=>{const k=b.dataset.ly;if(S.L[k]===S.dye)delete S.L[k];else S.L[k]=S.dye;telDraw();});telPaint(w11Cv('telC'),S);}
function telPaint(cv,S){if(!cv)return;const c=cv.getContext('2d'),W=220,H=260,col=k=>TEL_DYE[k][1];c.clearRect(0,0,W,H);
  c.save();c.beginPath();c.moveTo(30,20);c.lineTo(190,20);c.lineTo(205,245);c.lineTo(15,245);c.closePath();c.fillStyle=col(S.base);c.fill();c.clip();
  const L=S.L;if(L.estrellas){c.fillStyle=col(L.estrellas);for(let y=50;y<200;y+=28)for(let x=40+(y%56?14:0);x<190;x+=28){c.beginPath();for(let a=0;a<8;a++){const r=a%2?2.5:6;c.lineTo(x+Math.cos(a*Math.PI/4)*r,y+Math.sin(a*Math.PI/4)*r);}c.fill();}}
  if(L.friso){c.fillStyle=col(L.friso);for(let x=35;x<190;x+=34){c.beginPath();c.ellipse(x+10,128,12,6,0,0,7);c.fill();c.fillRect(x+18,114,4,12);for(const d of[2,7,13,18])c.fillRect(x+d,130,2,10);}}
  if(L.palmetas){c.fillStyle=col(L.palmetas);for(let x=30;x<200;x+=22){for(let a=-0.9;a<=0.9;a+=0.3){c.save();c.translate(x,58);c.rotate(a);c.beginPath();c.ellipse(0,-8,2.5,8,0,0,7);c.fill();c.restore();}}}
  if(L.olas){c.strokeStyle=col(L.olas);c.lineWidth=3;c.beginPath();for(let x=10;x<210;x+=16){c.moveTo(x,40);c.quadraticCurveTo(x+8,28,x+14,36);c.quadraticCurveTo(x+14,44,x+8,40);}c.stroke();}
  if(L.cenefa){c.strokeStyle=col(L.cenefa);c.lineWidth=3;c.beginPath();for(let x=10;x<210;x+=16){c.moveTo(x,222);c.lineTo(x,208);c.lineTo(x+12,208);c.lineTo(x+12,218);c.lineTo(x+5,218);c.lineTo(x+5,214);}c.stroke();}
  if(L.franja){c.fillStyle=col(L.franja);c.fillRect(0,230,W,20);}
  if(L.clavus){c.fillStyle=col(L.clavus);c.fillRect(70,20,10,230);c.fillRect(140,20,10,230);}
  c.restore();c.strokeStyle='rgba(0,0,0,.4)';c.beginPath();c.moveTo(30,20);c.lineTo(190,20);c.lineTo(205,245);c.lineTo(15,245);c.closePath();c.stroke();}
function telEnd(){const S=HJ.tel,C=S.C,D=telD(),z=telZ(),msg=[];let sc=100;
  if(!C.base.includes(S.base)){sc-=40;msg.push('El fondo tenía que ser '+C.base.map(telDN).join(' o ')+'.');}
  for(const k in (C.need||{})){const w=C.need[k],have=S.L[k];if(!have){sc-=25;msg.push('Falta: '+TEL_L[k]+'.');continue;}
    if(w==='*')continue;if(w[0]==='!'){if(have===w.slice(1)){sc-=15;msg.push('El '+TEL_L[k]+' no se distingue: es del mismo color que el fondo.');}}else if(have!==w){sc-=15;msg.push(TEL_L[k][0].toUpperCase()+TEL_L[k].slice(1)+': tenía que ser de '+telDN(w)+'.');}}
  const nl=Object.keys(S.L).length;if(C.max!==undefined&&nl>C.max){sc-=15*(nl-C.max);msg.push('Demasiados adornos para lo que se pedía.');}
  if(C.no&&(C.no.includes(S.base)||Object.values(S.L).some(v=>C.no.includes(v)))){sc-=35;msg.push('Se pidió expresamente sin '+C.no.map(telDN).join(' ni ')+'.');}
  sc=Math.max(0,sc);const cost=telCost(S),pay=Math.round(C.pay*sc/100),net=pay-cost;qjPay(net>0?net:0);if(net<0&&(state.obols||0)>0)qjPay(Math.max(net,-(state.obols||0)));
  z.best[C.id]=Math.max(z.best[C.id]||0,sc);z.n++;W11.n.tel++;if(sc>=80)hjQ('ar',1,'un buen tejido');try{save();}catch(e){}
  hjSet('<p><b>Nota: '+sc+' %.</b> '+(msg.length?msg.join(' '):'Justo lo que se pedía.')+'</p><p>Te pagan '+qjCur(pay)+' y los tintes costaron '+qjCur(cost)+': '+(net>=0?'ganas '+qjCur(net):'pierdes '+qjCur(-net))+'.</p>'+hjSrc(C.src+' Precios del juego, orientativos.'),[['Otro encargo',()=>{hjClose();QJ.h.tel();}],['Cerrar',hjClose]]);}

// ---------------------------------------------------------------- (3) colmenas
const COL={atenas:{who:['Melisa','apicultora del Himeto (personaje inventado)'],at:['puerta_diomea','liceo','iliso'],
  intro:'«Melisa me llamo, como las abejas: ya ves que no podía dedicarme a otra cosa. La miel del Himeto es la mejor de Grecia, por el tomillo. ¿Quieres llevar unas colmenas un año conmigo?»',
  hives:[['Colmenas de barro, alargadas y tumbadas, con tapa para sacar los panales',2,'Bien: son las del Ática, como las que se han encontrado en la casa de Vari, junto al Himeto; se abren por detrás para castrar sin destrozar el enjambre.'],
         ['Un tronco hueco de árbol',1,'Sirve, pero es difícil sacar los panales sin romperlo todo.'],['Una tinaja de vino vieja, de pie',0,'Las abejas no la quieren: dentro hace demasiado calor en verano y el agua se queda en el fondo.']],
  flor:'el tomillo del Himeto',
  src:'Estrabón IX 1.23 (la miel del Himeto); Aristóteles, Historia de los animales V 22 y IX 40 (las abejas, el humo, el ruido); colmenas de barro horizontales del Ática, como las de la casa de Vari (finales del s. IV a.C.).'},
 roma:{who:['Tito Vetio','apicultor, mellarius (personaje inventado)'],at:['ro_mecenas','ro_acueducto','granja'],
  intro:'«Las abejas son el mejor negocio del campo: Varrón cuenta de dos hermanos, soldados licenciados, que con una casita y unas colmenas sacaban diez mil sestercios al año. ¿Quieres probar un año conmigo?»',
  hives:[['Colmenas de corcho o de cañaheja, ligeras',2,'Bien: Columela las prefiere porque no se calientan en verano ni se hielan en invierno.'],
         ['Colmenas de mimbre untadas de barro y boñiga',1,'Valen: Varrón y Columela las citan, aunque se estropean antes.'],['Colmenas de barro cocido',0,'Mala elección: Columela dice que son las peores, porque se recalientan con el sol del verano y se hielan con el frío del invierno.']],
  flor:'el tomillo, que según Varrón da la mejor miel',
  src:'Varrón, De las cosas del campo III 16 (los hermanos Veianios, el tomillo); Columela IX 6-15 (tipos de colmena, castra, invierno); Virgilio, Geórgicas IV 47 (lejos del tejo) y IV 64 (el ruido de bronce).'}};
const COL_T=[['Enero y febrero: el invierno',[['Tapar las piqueras contra el frío y dejarles su miel',2,'Las abejas pasan el invierno comiéndose la miel que les dejaste.'],['Sacar miel ahora, que hay poca en el mercado',-2,'Sin reservas, muchas abejas mueren de hambre antes de la primavera.'],['Moverlas a otro sitio',-1,'En invierno no se mueven: se enfrían y se desorientan.']]],
  ['Marzo y abril: enjambres',[['Preparar colmenas vacías untadas con hierbas olorosas',2,'Un enjambre nuevo se instala en una de ellas.'],['Golpear un bronce o unas piedras para que el enjambre se pose',2,'Se posa en una rama y lo recoges: los antiguos creían que el ruido las juntaba.'],['No hacer nada',-1,'Un enjambre se marcha al monte y lo pierdes.']]],
  ['Mayo y junio: la primera castra',[['Echar humo y sacar los panales llenos, dejando una parte',2,'Con humo se calman; dejarles una parte hace que trabajen con ganas.'],['Sacarlo todo sin dejar nada',-1,'Hoy sacas mucho, pero la colmena queda débil para el resto del año.'],['Abrirla sin humo',-2,'Se alborotan, pican y estropeas panales.']]],
  ['Julio y agosto: las flores',[['Llevarlas donde florece el tomillo',2,'La miel sale clara, perfumada y espesa.'],['Dejarlas junto a un huerto con habas y flores',1,'Bien, aunque la miel es más corriente.'],['Ponerlas junto a un tejo y unos cangrejos secándose al sol',-2,'Los olores fuertes y el tejo, venenoso, las espantan: los apicultores antiguos lo prohibían.']]],
  ['Septiembre y octubre: la segunda castra',[['Castrar poco y dejar bastante para el invierno',2,'Así llegan fuertes a la primavera.'],['Sacarlo todo, que se vende bien',-2,'El invierno será muy duro para ellas.'],['No castrar',0,'Las abejas lo agradecen, pero tú te quedas sin esa miel.']]],
  ['Noviembre y diciembre: preparar el invierno',[['Abrigar las colmenas con paja y protegerlas del viento del norte',2,'Pasan el frío tranquilas.'],['Lavarlas por dentro con agua fría',-1,'La humedad las enferma.'],['Dejarlas tal cual',0,'Algunas resisten, otras no.']]]];
function colD(){return COL[hjRO()?'roma':'atenas'];}
// hasta la v527 compartía la clave «col» con las colonias (443): se recupera de ahí lo que ya hubiera
function colZ(){const o=(state.qj&&state.qj.hj_col)||{};return hjz('abj',{years:o.years||0,best:o.years?o.best||0:0,miel:o.miel||0});}
function w11colSetup(){const D=colD(),P=hjPerson(D.at,10,6,w10Look(1,'#8a7a3a'),'qj:abj:x',D.who[0],D.who[1]);if(!P)return;
  const ro=hjRO(),M=new THREE.MeshLambertMaterial({color:ro?0x5a4632:0xb4673e}),G=ro?new THREE.BoxGeometry(0.45,0.45,0.9):new THREE.CylinderGeometry(0.22,0.22,0.9,10);
  for(let i=0;i<4;i++){const m=new THREE.Mesh(G,M);const x=P.g.position.x+2+i*0.6,z=P.g.position.z+2.2;m.position.set(x,floorAt(x,z)+0.3,z);if(!ro)m.rotation.x=Math.PI/2;m.userData.noInst=1;scene.add(m);}}
QJ.h.abj=function(){const D=colD(),z=colZ();hjSay('🐝',D.who[0],D.who[1],'<p>'+D.intro+'</p><p class="sub">Años de colmenas: '+z.years+(z.best?' · mejor cosecha '+z.best+' %':'')+' · miel recogida: '+z.miel+'.</p>',[['Un año de colmenas',colOpen,'quiz'],vmBye]);};
function colOpen(){closeDialog();const D=colD();hjBox('🐝 Un año de colmenas',D.who[0]+' · '+D.who[1],560);HJ.col={step:-1,bees:5,pts:0,log:[],miel:0};
  hjSet('<p>Primero, ¿en qué colmenas metemos los enjambres?</p>',hjShuffle(D.hives.map((h,i)=>i)).map(i=>[D.hives[i][0],()=>colHive(i)]));}
function colHive(i){const S=HJ.col,D=colD(),h=D.hives[i];S.pts+=h[1];S.bees+=h[1]-1;S.log.push('Colmenas: '+h[2]);S.step=0;colStep();}
function colStep(){const S=HJ.col;if(S.step>=COL_T.length)return colEnd();const T=COL_T[S.step];
  hjSet('<p><b>'+T[0]+'</b></p><p class="sub">Fuerza de las colmenas: '+'🐝'.repeat(Math.max(0,Math.min(10,S.bees)))+'</p><div class="sub" style="max-height:120px;overflow:auto">'+S.log.slice(-3).join('<br>')+'</div>',
    hjShuffle(T[1].map((o,i)=>i)).map(i=>[T[1][i][0],()=>{const o=T[1][i];S.pts+=o[1];S.bees=Math.max(0,Math.min(10,S.bees+o[1]));if(S.step===2||S.step===4)S.miel+=Math.max(0,Math.round(S.bees*(o[1]>0?0.6:o[1]===-1?1:0.2)));
      if(S.step===3&&o[1]>0)S.bonus=o[1];S.log.push(T[0].split(':')[0]+': '+o[2]);S.step++;colStep();}]));}
function colEnd(){const S=HJ.col,D=colD(),z=colZ();let hb=0;try{if(typeof hueZ==='function'&&hueZ().years>0){hb=1;S.miel+=1;}}catch(e){}
  const pc=Math.max(0,Math.min(100,Math.round((S.pts+hb)/14*100))),miel=Math.max(0,Math.round(S.miel/3+(S.bonus||0))),cera=Math.max(0,Math.round(miel/2));
  if(miel)w10Add('miel',miel);if(cera)w10Add('cera',cera);z.years++;z.best=Math.max(z.best,pc);z.miel+=miel;W11.n.col++;if(pc>=70)hjQ('so',1,'saber de abejas');hjP(Math.round(pc/25));try{save();}catch(e){}
  hjSet('<p><b>Fin del año: '+pc+' %.</b> Recoges '+miel+' × '+w10Nm('miel')+' y '+cera+' × '+w10Nm('cera')+(hb?' (las flores de tu huerto ayudaron)':'')+'. La cera sirve en el banco de trabajo (tablillas, bronce a la cera perdida).</p><div class="sub" style="max-height:170px;overflow:auto">'+S.log.join('<br>')+'</div>'+hjSrc(D.src),[['Otro año',colOpen],['Cerrar',hjClose]]);}

QJ_SETUP.push(['w11a',()=>{if(W11_OFF||HJ_OFF)return;try{arqSetup();}catch(e){w11E(e);}try{telSetup();}catch(e){w11E(e);}try{w11colSetup();}catch(e){w11E(e);}}]);
function w11Report1(){if(W11_OFF||HJ_OFF)return 'Jugabilidad T (1-3): apagada';const a=arqZ(),t=telZ(),c=colZ();
  return 'Jugabilidad T (1-3): vasijas montadas '+a.done+' (fragmentos en curso '+a.got.length+') · tejidos '+t.n+' · años de colmenas '+c.years+' (mejor '+c.best+' %)'+(W11.err?' · ERROR '+W11.err:'');}
