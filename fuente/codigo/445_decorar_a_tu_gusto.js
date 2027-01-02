// ============================================================ DECORAR LA CASA A TU GUSTO (18/12)
// La casa ya se compra (052) y tiene una decoración por categorías (suelo, paredes, muebles y figurillas: 257). Ahora, además, se puede
// amueblar libremente, como en Animal Crossing o Los Sims: compras objetos de la época en un catálogo, los llevas a tu inventario y los
// colocas donde quieras dentro de la casa (aparecen delante de ti; caminas para moverlos y los giras). Se pueden mover y quitar, y vuelven
// al inventario, así que solo se pagan una vez. La casa gana «belleza» (variedad, objetos y habitaciones amuebladas): al pasar ciertos
// umbrales sube tu Kléos o Fama, y las visitas comentan lo que ven.
// Catálogo con objetos documentados: en Atenas, la silla klismos de la estela de Hegeso, la crátera para el simposio, el kálathos de la
// lana (Jenofonte, Económico VII 6), el telar de pesas; en Roma, el cartibulum del atrio (Varrón, La lengua latina V 125), el arca, los
// candelabros de bronce (Plinio XXXIV 11), el telar de la casa (Suetonio, Augusto 73).
// Se abre desde el menú de gestos (tecla ,) estando en casa o desde «Decorar la casa». Teclas al decorar: R gira, Intro coloca, X quita el
// objeto más cercano, Esc termina. ?dcf=0 (o ?nuevo=0) lo apaga. Prefijo dcf; partida en state.casa.dcf.
const DCF_OFF=/[?&](dcf|nuevo)=0/.test(location.search);
const DCF={on:false,sel:null,rot:0,ghost:null,ring:null,g:null,sig:'',meshes:[],pt:null,ok:false,panel:null,err:'',n:{put:0,del:0}};
// [id, nombre, precio, icono, radio, texto, fuente]
const DCF_CAT={A:[
 ['diphros','Taburete (díphros)',6,'🪑',0.35,'El asiento más corriente: cuatro patas, sin respaldo; se llevaba de un sitio a otro.',''],
 ['klismos','Silla klismos',18,'🪑',0.4,'La silla de patas curvas y respaldo ancho de las señoras de la casa.','Estela de Hegeso (Cerámico, h. 410 a.C.)'],
 ['trapeza','Mesa de tres patas (trápeza)',10,'🟫',0.45,'Mesitas bajas que en el banquete se metían debajo de los lechos.',''],
 ['kline','Lecho (klíne)',30,'🛏',1.1,'Para recostarse en el banquete; de día también servía para descansar.',''],
 ['kibotos','Arcón (kibotós)',14,'🧰',0.7,'En los arcones se guardaba la ropa y lo que tenía valor.',''],
 ['krater','Crátera de figuras rojas',40,'🏺',0.45,'En ella se mezclaba el vino con agua para el simposio. Las de figuras rojas son la moda de Atenas.',''],
 ['hidria','Hidria',8,'🏺',0.3,'El cántaro del agua de la fuente, con dos asas para levantarlo y una para verter.',''],
 ['anforas','Ánforas en su soporte',10,'🏺',0.6,'Vino y aceite, apoyados en un soporte de madera.',''],
 ['lampara','Lámpara en un pie de bronce',20,'🕯',0.3,'Lucernas de barro con aceite, puestas en alto para alumbrar más.',''],
 ['brasero','Brasero (eschára)',12,'🔥',0.4,'En invierno se calentaba la casa con braseros de carbón.',''],
 ['kalathos','Cesto de lana (kálathos)',5,'🧺',0.3,'El cesto de la lana para hilar, la tarea de la casa que Iscómaco espera que su mujer ya sepa.','Jenofonte, Económico VII 6'],
 ['telar','Telar de pesas',22,'🧵',0.8,'Un telar vertical: los hilos se tensan con pesas de barro, que aparecen a montones en las excavaciones.',''],
 ['maceta','Maceta con mirto',6,'🌿',0.3,'El mirto, planta de Afrodita, también se usaba para coronas.',''],
 ['herma','Herma pequeña',25,'🗿',0.3,'Un pilar con la cabeza de Hermes, como los de las puertas y las encrucijadas.',''],
 ['espejo','Espejo de bronce en su pie',35,'🪞',0.3,'Los espejos se pulían a mano; los más ricos se sostenían sobre una figurilla.',''],
 ['lira','Lira en su soporte',28,'🎼',0.35,'La lira de caparazón de tortuga, la que se aprendía a tocar en la escuela de música.','']],
R:[
 ['sella','Taburete (sella)',8,'🪑',0.35,'El asiento sencillo, sin respaldo.',''],
 ['cathedra','Sillón (cathedra)',30,'🪑',0.45,'Sillón de respaldo curvo, cómodo, que se asociaba a las señoras de la casa.',''],
 ['cartibulum','Mesa de mármol del atrio (cartibulum)',60,'🟫',0.6,'Una mesa de piedra junto al impluvio, donde se ponían los vasos de bronce.','Varrón, La lengua latina V 125'],
 ['lectus','Lecho (lectus)',45,'🛏',1.1,'Para comer recostado en el triclinio y para descansar.',''],
 ['arca','Arca reforzada',40,'🧰',0.6,'La caja de caudales, con refuerzos de hierro, se dejaba a la vista en el atrio: era una forma de mostrar riqueza.',''],
 ['candelabro','Candelabro de bronce',35,'🕯',0.3,'Alto y fino, para poner encima las lucernas. Plinio dice que los mejores venían de Egina y de Tarento.','Plinio XXXIV 11'],
 ['brasero','Brasero de bronce',25,'🔥',0.4,'Para calentar las habitaciones en invierno.',''],
 ['tripode','Trípode de bronce',40,'🏺',0.35,'Mesita de bronce de tres patas, a veces con figuras de sátiros o esfinges.',''],
 ['estatuilla','Estatuilla de bronce en su pedestal',50,'🗿',0.3,'Copias pequeñas de esculturas griegas famosas.',''],
 ['busto','Busto de mármol',70,'🗿',0.3,'El retrato de un antepasado o de un poeta griego.',''],
 ['rosas','Macetas con rosas',10,'🌹',0.35,'Las rosas de Paestum, que florecían dos veces al año, eran las más famosas.',''],
 ['dolium','Dolio (tinaja grande)',15,'🏺',0.5,'Para guardar grano, aceite o vino.',''],
 ['anforas','Ánforas apoyadas',12,'🏺',0.6,'De vino, aceite o garo.',''],
 ['jaula','Un pájaro en su jaula',18,'🐦',0.25,'Los romanos tenían pájaros en casa; Catulo escribe sobre el gorrión de Lesbia.','Catulo 2 y 3'],
 ['telar','Telar',22,'🧵',0.8,'Augusto presumía de llevar ropa tejida en casa por su mujer, su hermana y su hija.','Suetonio, Augusto 73'],
 ['armarium','Armario (armarium)',30,'🗄',0.6,'Armario de madera con puertas, para libros, vajilla o ropa.','']]};
const DCF_SAY={krater:'¡Una crátera! Ya solo falta el vino… y los invitados.',klismos:'Qué silla tan elegante: como la de las estelas del Cerámico.',telar:'Un telar en casa: aquí no se compra la ropa hecha.',lira:'¿Tocas la lira? ¡Toca algo!',herma:'Hermes cuida tu casa.',espejo:'Un espejo de bronce… ¿me dejas mirarme?',maceta:'Ese mirto huele muy bien.',kline:'Con este lecho ya puedes dar un banquete.',
  cartibulum:'¡Un cartibulum de mármol! Eso es una casa como es debido.',arca:'Y el arca bien a la vista, para que se vea que hay dinero…',candelabro:'Buen bronce. ¿De Egina o de Tarento?',busto:'¿Quién es el del busto? ¿Un antepasado tuyo?',jaula:'¡Qué bien canta tu pájaro!',rosas:'Rosas: así huele una casa elegante.',estatuilla:'Esa estatuilla es una copia de una griega, ¿verdad?',lectus:'Un lecho para el triclinio: ¿cuándo me invitas a cenar?',tripode:'Qué trípode más fino.'};
function dcfK(){return MODE==='roma'?'R':'A';}
function dcfZ(){const c=cz();if(!c.dcf||typeof c.dcf!=='object')c.dcf={};const k=dcfK();if(!c.dcf[k])c.dcf[k]={inv:{},items:[],lv:0};return c.dcf[k];}
function dcfDef(id){return DCF_CAT[dcfK()].find(x=>x[0]===id);}
function dcfOwn(){try{return cz().st>=3;}catch(e){return false;}}
function dcfInside(){return typeof CASA!=='undefined'&&CASA.X&&Math.abs(player.feet-CASA.Y)<6&&Math.abs(player.x-CASA.X)<13&&Math.abs(player.z-CASA.Z)<16;}
// ---------- modelos (pocas piezas, materiales compartidos)
const DCF_GEO={};
function dcfCyl(rt,rb,h,col,x,y,z,p,seg){const k=rt+'|'+rb+'|'+h+'|'+(seg||12);if(!DCF_GEO[k])DCF_GEO[k]=new THREE.CylinderGeometry(rt,rb,h,seg||12);const m=new THREE.Mesh(DCF_GEO[k],lam(col));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m;}
function dcfVase(pts,col,x,y,z,p,s){const k='v'+pts.join(',');if(!DCF_GEO[k])DCF_GEO[k]=new THREE.LatheGeometry(pts.reduce((a,v,i)=>i%2?a:a.concat([new THREE.Vector2(pts[i],pts[i+1])]),[]),14);const m=new THREE.Mesh(DCF_GEO[k],lam(col,{side:THREE.DoubleSide}));m.position.set(x,y,z);if(s)m.scale.setScalar(s);m.castShadow=true;p.add(m);return m;}
const DCF_KRATER=[0.02,0,0.14,0.02,0.1,0.1,0.18,0.18,0.26,0.36,0.3,0.5,0.32,0.52];
const DCF_HIDRIA=[0.02,0,0.12,0.02,0.2,0.16,0.22,0.3,0.16,0.42,0.07,0.5,0.06,0.6,0.1,0.62];
const DCF_ANFORA=[0.01,0,0.04,0.06,0.16,0.3,0.2,0.55,0.15,0.75,0.06,0.82,0.06,0.95,0.08,0.97];
function dcfModel(id){const g=new THREE.Group(),W='#6a4a30',W2='#4a3020',BR='#8a6a3a',CL='#b0603a',MA='#e8e2d6';const B=(w,h,d,c,x,y,z)=>box(w,h,d,lam(c),x,y,z,g);
  const legs4=(w,d,h,c)=>{for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])B(0.05,h,0.05,c||W2,a*w/2,h/2,b*d/2);};
  switch(id){
   case 'diphros':case 'sella':B(0.5,0.05,0.42,W,0,0.46,0);legs4(0.42,0.34,0.44);break;
   case 'klismos':case 'cathedra':{B(0.52,0.06,0.5,W,0,0.46,0);for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const l=B(0.05,0.48,0.05,W2,a*0.22,0.23,b*0.22);l.rotation.x=b*0.25;}const bk=B(0.5,id==='cathedra'?0.55:0.22,0.05,W,0,id==='cathedra'?0.78:0.88,-0.27);bk.rotation.x=-0.25;if(id==='cathedra')B(0.5,0.06,0.48,'#7a2a2a',0,0.52,0);break;}
   case 'trapeza':B(0.8,0.05,0.5,W,0,0.55,0);for(const[a,b]of[[-0.32,-0.18],[-0.32,0.18],[0.32,0]])B(0.05,0.53,0.05,W2,a,0.27,b);break;
   case 'kline':case 'lectus':B(0.95,0.12,2.1,W,0,0.62,0);B(0.92,0.12,2.0,dcfK()==='R'?'#8a2a2a':'#c8b89a',0,0.74,0);legs4(0.8,1.9,0.62);B(0.9,0.32,0.1,W,0,0.92,-1.0);B(0.5,0.14,0.3,'#e8e0d0',0,0.86,-0.8);break;
   case 'kibotos':case 'arca':B(1.1,0.62,0.6,id==='arca'?'#5a3a22':W,0,0.31,0);B(1.14,0.06,0.64,W2,0,0.64,0);if(id==='arca'){for(const a of[-0.4,0,0.4])B(0.06,0.64,0.62,'#3a3a3a',a,0.32,0);B(0.16,0.12,0.02,'#c9a64a',0,0.45,0.31);}break;
   case 'krater':dcfCyl(0.12,0.16,0.08,'#1a1410',0,0.04,0,g);dcfVase(DCF_KRATER,'#c06a3a',0,0.08,0,g,1.1);dcfCyl(0.33,0.31,0.06,'#1a1410',0,0.62,0,g,16);break;
   case 'hidria':dcfVase(DCF_HIDRIA,'#c47a4a',0,0,0,g,1);break;
   case 'anforas':{B(1.1,0.06,0.3,W,0,0.5,0);for(const a of[-0.45,0.45])B(0.06,0.5,0.3,W2,a,0.25,0);for(const a of[-0.3,0,0.3]){const v=dcfVase(DCF_ANFORA,CL,a,0.02,0,g,0.9);v.rotation.z=0.08*a;}break;}
   case 'dolium':dcfVase([0.01,0,0.2,0.03,0.42,0.3,0.46,0.55,0.38,0.85,0.22,0.95,0.24,1.0],'#b0603a',0,0,0,g,1);break;
   case 'lampara':case 'candelabro':{dcfCyl(0.16,0.2,0.04,BR,0,0.02,0,g,10);dcfCyl(0.02,0.025,1.3,BR,0,0.68,0,g,8);dcfCyl(0.12,0.06,0.04,BR,0,1.34,0,g,10);const l=dcfVase([0.01,0,0.07,0.01,0.08,0.04,0.03,0.06],id==='lampara'?CL:BR,0,1.36,0,g,1);
     const f=new THREE.Mesh(new THREE.SphereGeometry(0.025,6,5),new THREE.MeshBasicMaterial({color:0xffc060}));f.position.set(0.07,1.44,0);g.add(f);break;}
   case 'brasero':dcfCyl(0.32,0.22,0.14,id==='brasero'&&dcfK()==='R'?BR:'#5a4a3a',0,0.42,0,g,14);for(let i=0;i<3;i++)B(0.04,0.36,0.04,'#3a3a3a',Math.cos(i*2.09)*0.22,0.18,Math.sin(i*2.09)*0.22);{const e=new THREE.Mesh(new THREE.CylinderGeometry(0.27,0.27,0.02,14),new THREE.MeshBasicMaterial({color:0xd05a20}));e.position.y=0.5;g.add(e);}break;
   case 'kalathos':dcfVase([0.01,0,0.1,0.01,0.2,0.36],'#c8a870',0,0,0,g,1);{const w=new THREE.Mesh(new THREE.SphereGeometry(0.13,10,8),lam('#e8e0d0'));w.position.y=0.36;g.add(w);}break;
   case 'telar':{B(0.08,1.9,0.08,W,-0.6,0.95,0);B(0.08,1.9,0.08,W,0.6,0.95,0);B(1.3,0.08,0.08,W,0,1.86,0);const t=B(1.1,1.3,0.02,dcfK()==='R'?'#8a3a5a':'#c46a4a',0,1.15,0.02);t.rotation.x=0.08;for(let i=0;i<9;i++)dcfCyl(0.04,0.04,0.08,'#9a5a3a',-0.5+i*0.125,0.42,0.06,g,6);break;}
   case 'maceta':case 'rosas':{dcfVase([0.01,0,0.13,0.01,0.17,0.25,0.18,0.26],'#a0502a',0,0,0,g,1);const c=id==='rosas'?'#c03a4a':'#3a6a3a';for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(0.11,8,6),lam(i%2&&id==='rosas'?'#3a6a3a':c));s.position.set(Math.cos(i*1.26)*0.08,0.36+0.05*(i%3),Math.sin(i*1.26)*0.08);g.add(s);}break;}
   case 'herma':B(0.24,1.1,0.22,MA,0,0.55,0);{const h=new THREE.Mesh(new THREE.SphereGeometry(0.14,10,8),lam(MA));h.position.y=1.24;g.add(h);}break;
   case 'estatuilla':case 'busto':{B(0.32,1.0,0.32,MA,0,0.5,0);if(id==='busto'){const t=new THREE.Mesh(new THREE.SphereGeometry(0.2,10,8,0,Math.PI*2,0,Math.PI/2),lam(MA));t.position.y=1.0;g.add(t);const h=new THREE.Mesh(new THREE.SphereGeometry(0.11,10,8),lam(MA));h.position.y=1.28;g.add(h);}
     else{dcfCyl(0.05,0.09,0.32,BR,0,1.16,0,g,8);const h=new THREE.Mesh(new THREE.SphereGeometry(0.05,8,6),lam(BR));h.position.y=1.37;g.add(h);const a=B(0.03,0.22,0.03,BR,0.08,1.28,0);a.rotation.z=-0.7;}break;}
   case 'espejo':dcfCyl(0.12,0.15,0.04,BR,0,0.02,0,g,10);dcfCyl(0.02,0.02,1.1,BR,0,0.58,0,g,6);{const m=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.02,18),new THREE.MeshPhongMaterial({color:0xc8a868,shininess:90}));m.rotation.x=Math.PI/2;m.position.y=1.3;g.add(m);}break;
   case 'lira':B(0.3,0.9,0.3,W,0,0.45,0);{const s=new THREE.Mesh(new THREE.SphereGeometry(0.14,10,8,0,Math.PI*2,0,Math.PI/2),lam('#6a5a3a'));s.rotation.x=Math.PI/2;s.position.set(0,1.05,0);g.add(s);for(const a of[-1,1]){const r=B(0.03,0.45,0.03,'#d8c8a0',a*0.12,1.28,0);r.rotation.z=-a*0.25;}B(0.34,0.03,0.03,'#d8c8a0',0,1.5,0);}break;
   case 'cartibulum':B(1.2,0.1,0.6,MA,0,0.86,0);for(const a of[-0.45,0.45]){B(0.14,0.8,0.5,MA,a,0.4,0);}dcfCyl(0.09,0.06,0.14,BR,0.2,0.98,0,g,10);dcfCyl(0.06,0.06,0.1,BR,-0.25,0.96,0.05,g,10);break;
   case 'tripode':dcfCyl(0.24,0.24,0.04,BR,0,0.85,0,g,14);for(let i=0;i<3;i++){const l=B(0.03,0.86,0.03,BR,Math.cos(i*2.09)*0.16,0.42,Math.sin(i*2.09)*0.16);}break;
   case 'jaula':{B(0.08,1.2,0.08,W,0,0.6,0);const c=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.17,0.32,10,1,true),new THREE.MeshLambertMaterial({color:0xc8a870,wireframe:true}));c.position.y=1.4;g.add(c);const b=new THREE.Mesh(new THREE.SphereGeometry(0.05,8,6),lam('#7a5a3a'));b.position.y=1.36;g.add(b);dcfCyl(0.02,0.19,0.1,'#c8a870',0,1.6,0,g,10);break;}
   case 'armarium':B(1.2,1.9,0.5,W,0,0.95,0);B(0.02,1.7,0.02,W2,0,0.95,0.26);for(const a of[-0.25,0.25])B(0.06,0.06,0.03,'#c9a64a',a*0.3,1.0,0.27);break;
   default:B(0.4,0.4,0.4,'#999',0,0.2,0);}
  g.userData.dcf=id;return g;}
// ---------- colocación guardada
function dcfBuild(force){if(DCF_OFF||typeof CASA==='undefined'||!CASA.X||!dcfOwn())return;const z=dcfZ(),sig=MODE+JSON.stringify(z.items);if(!force&&DCF.g&&DCF.sig===sig)return;DCF.sig=sig;
  if(DCF.g){scene.remove(DCF.g);}const g=new THREE.Group();g.position.set(CASA.X,CASA.Y,CASA.Z);g.userData.noSeal=true;scene.add(g);DCF.g=g;
  for(const it of z.items){if(!dcfDef(it.k))continue;try{const m=dcfModel(it.k);m.position.set(it.x,0,it.z);m.rotation.y=it.r||0;g.add(m);}catch(e){DCF.err=String(e.message||e).slice(0,100);}}}
slowTick(()=>{try{dcfBuild();}catch(e){DCF.err=String(e.message||e).slice(0,100);}},1500,'445_decorar');
// ---------- belleza
function dcfBeauty(){const z=dcfZ();if(!z.items.length)return{b:0,kinds:0,rooms:0};const kinds=new Set(z.items.map(i=>i.k)).size;const rooms=new Set(z.items.map(i=>(i.x<-6?'o':i.x>6?'e':'c')+(i.z<-5?'n':i.z>5?'s':'m'))).size;
  let v=0;for(const it of z.items){const d=dcfDef(it.k);if(d)v+=Math.min(30,d[2])*0.6;}return{b:Math.round(v+kinds*6+rooms*8),kinds,rooms};}
const DCF_LV=[[60,'Una casa con gusto'],[150,'Una casa que da gusto visitar'],[300,'La casa más bonita del barrio']];
function dcfLevel(){const z=dcfZ(),B=dcfBeauty();let lv=0;for(let i=0;i<DCF_LV.length;i++)if(B.b>=DCF_LV[i][0])lv=i+1;if(lv>z.lv){for(let i=z.lv;i<lv;i++){try{qAdd('kl',1,DCF_LV[i][1]);}catch(e){}}z.lv=lv;toast('<span class="label">🏺 Belleza de tu casa: '+B.b+'</span><br>«'+DCF_LV[lv-1][1]+'». Los vecinos lo comentan.');}}
// ---------- modo decorar
function dcfToggle(){if(DCF.on){dcfStop();return;}if(!dcfOwn()){toast('Primero necesitas una casa: pregunta en la casa en venta.');return;}if(!dcfInside()){toast('Entra en tu casa para decorarla.');return;}dcfStart();}
function dcfStart(){DCF.on=true;try{closeDialog();}catch(e){}const ring=new THREE.Mesh(new THREE.RingGeometry(0.42,0.55,24),new THREE.MeshBasicMaterial({color:0x8ad08a,transparent:true,opacity:0.8,depthWrite:false}));ring.rotation.x=-Math.PI/2;scene.add(ring);DCF.ring=ring;
  const z=dcfZ();if(!DCF.sel){const own=Object.keys(z.inv).find(k=>z.inv[k]>0);DCF.sel=own||null;}dcfGhost();dcfPanel();if(!z.seen){z.seen=1;toast('<span class="label">Decorar a tu gusto</span><br>Compra un objeto, camina hasta donde lo quieras y pulsa Intro (o «Colocar»). R lo gira, X quita el más cercano, Esc termina.');}}
function dcfStop(){DCF.on=false;if(DCF.ghost){scene.remove(DCF.ghost);DCF.ghost=null;}if(DCF.ring){scene.remove(DCF.ring);DCF.ring.geometry.dispose();DCF.ring=null;}if(DCF.panel){DCF.panel.remove();DCF.panel=null;}try{save();}catch(e){}}
function dcfGhost(){if(DCF.ghost){scene.remove(DCF.ghost);DCF.ghost=null;}if(!DCF.sel)return;const g=dcfModel(DCF.sel);g.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=0.6;o.castShadow=false;}});scene.add(g);DCF.ghost=g;}
function dcfPanel(){if(DCF.panel)DCF.panel.remove();const z=dcfZ(),cat=DCF_CAT[dcfK()],mon=MODE==='roma'?'sestercios':'óbolos',B=dcfBeauty();const d=document.createElement('div');d.id='dcfPanel';
  d.style.cssText='position:fixed;left:10px;bottom:96px;z-index:56;width:min(360px,94vw);max-height:60vh;overflow:auto;background:rgba(36,25,15,.94);border:2px solid #d9874a;border-radius:12px;padding:10px;color:#f1e8d8;font-size:.86rem';
  const sd=DCF.sel?dcfDef(DCF.sel):null;
  d.innerHTML='<b>🏺 Decorar a tu gusto</b> <span style="opacity:.75">· belleza '+B.b+' · '+state.obols+' '+mon+'</span>'+
    (sd?'<div style="margin:6px 0;padding:6px;border:1px solid #6a4a30;border-radius:8px"><b>'+sd[3]+' '+sd[1]+'</b> (tienes '+(z.inv[sd[0]]||0)+')<br><span style="opacity:.8">'+sd[5]+'</span>'+(sd[6]?'<br><span style="opacity:.6">'+sd[6]+'</span>':'')+'</div>':'<p style="opacity:.8">Elige un objeto del catálogo.</p>')+
    '<div style="display:flex;flex-wrap:wrap;gap:4px;margin:6px 0"><button type="button" data-a="put">Colocar (Intro)</button><button type="button" data-a="rot">Girar (R)</button><button type="button" data-a="del">Quitar el más cercano (X)</button><button type="button" data-a="end">Terminar (Esc)</button></div>'+
    '<div style="display:grid;grid-template-columns:1fr auto;gap:3px 6px;align-items:center">'+cat.map(c=>'<span style="cursor:pointer;'+(DCF.sel===c[0]?'color:#ffd27a;font-weight:bold':'')+'" data-s="'+c[0]+'">'+c[3]+' '+c[1]+(z.inv[c[0]]?' <span style="opacity:.7">×'+z.inv[c[0]]+'</span>':'')+'</span><button type="button" data-b="'+c[0]+'" style="font-size:.78rem;padding:1px 6px">Comprar · '+c[2]+'</button>').join('')+'</div>'+
    '<p style="opacity:.65;margin-top:6px">Los objetos que quitas vuelven al inventario. Belleza: variedad '+B.kinds+', habitaciones '+B.rooms+'.</p>';
  document.body.appendChild(d);DCF.panel=d;
  d.querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{DCF.sel=e.dataset.s;dcfGhost();dcfPanel();});
  d.querySelectorAll('[data-b]').forEach(e=>e.onclick=()=>dcfBuy(e.dataset.b));
  d.querySelectorAll('[data-a]').forEach(e=>e.onclick=()=>({put:dcfPut,rot:dcfRot,del:dcfDel,end:dcfStop})[e.dataset.a]());}
function dcfBuy(id){const c=dcfDef(id),z=dcfZ();if(!c)return;if((state.obols||0)<c[2]){toast('No tienes bastante dinero.');return;}state.obols-=c[2];z.inv[id]=(z.inv[id]||0)+1;try{updateStats();sfxCoin();}catch(e){}try{save();}catch(e){}DCF.sel=id;dcfGhost();dcfPanel();}
function dcfRot(){DCF.rot=(DCF.rot+Math.PI/4)%(Math.PI*2);}
function dcfPut(){const z=dcfZ();if(!DCF.sel){toast('Elige un objeto.');return;}if(!(z.inv[DCF.sel]>0)){toast('No te queda ninguno: cómpralo en el catálogo.');return;}if(!DCF.ok||!DCF.pt){toast('Ahí no cabe.');return;}
  if(z.items.length>=48){toast('La casa ya está llena (48 objetos).');return;}z.inv[DCF.sel]--;z.items.push({k:DCF.sel,x:DCF.pt[0],z:DCF.pt[1],r:+DCF.rot.toFixed(3)});DCF.n.put++;dcfBuild(true);dcfLevel();try{save();}catch(e){}
  try{if(aOK())gfNoise(AUD.ctx.currentTime,'lowpass',420,1,0.16,0.005,0.18);}catch(e){}if(!(z.inv[DCF.sel]>0)){/* se queda seleccionado para comprar otro */}dcfPanel();}
function dcfDel(){const z=dcfZ();if(!DCF.pt||!z.items.length)return;let bi=-1,bd=1.6;z.items.forEach((it,i)=>{const d=Math.hypot(it.x-DCF.pt[0],it.z-DCF.pt[1]);if(d<bd){bd=d;bi=i;}});if(bi<0){toast('No hay nada cerca del círculo.');return;}
  const it=z.items.splice(bi,1)[0];z.inv[it.k]=(z.inv[it.k]||0)+1;DCF.n.del++;dcfBuild(true);try{save();}catch(e){}dcfPanel();}
function dcfFree(lx,lz,r){if(Math.abs(lx)>11.7-r||Math.abs(lz)>14.7-r)return false;if(Math.abs(lz-14.5)<1.5&&Math.abs(lx)<1.6)return false;
  if(MODE==='roma'&&Math.abs(lx)<2.2+r&&lz>0.3-r&&lz<5.7+r)return false;const z=dcfZ();for(const it of z.items){const d=dcfDef(it.k);if(Math.hypot(it.x-lx,it.z-lz)<(d?d[4]:0.4)+r-0.1)return false;}
  try{const q={x:CASA.X+lx,z:CASA.Z+lz};resolve(q,Math.min(0.45,r));if(Math.hypot(q.x-CASA.X-lx,q.z-CASA.Z-lz)>0.02)return false;}catch(e){}return true;}
gfHook('445_decorar',dt=>{if(!DCF.on)return;if(!dcfInside()||typeof ui!=='undefined'&&ui==='voyage'){dcfStop();return;}const fx=-Math.sin(player.yaw),fz=-Math.cos(player.yaw);const def=DCF.sel?dcfDef(DCF.sel):null,r=def?def[4]:0.4,dist=1.4+r;
  const lx=Math.round((player.x+fx*dist-CASA.X)*4)/4,lz=Math.round((player.z+fz*dist-CASA.Z)*4)/4;DCF.pt=[lx,lz];DCF.ok=!!def&&dcfFree(lx,lz,r);
  if(DCF.ring){DCF.ring.position.set(CASA.X+lx,CASA.Y+0.03,CASA.Z+lz);DCF.ring.scale.setScalar(Math.max(0.6,r*1.6));DCF.ring.material.color.set(DCF.ok?0x8ad08a:(def?0xd06a5a:0xd8c8a0));}
  if(DCF.ghost){DCF.ghost.position.set(CASA.X+lx,CASA.Y,CASA.Z+lz);DCF.ghost.rotation.y=DCF.rot;DCF.ghost.visible=true;}});
tecla('decorar',60,'keydown',e=>{if(!DCF.on)return;const t=e.target&&e.target.tagName;if(t==='INPUT'||t==='TEXTAREA')return;
  const f={Enter:dcfPut,NumpadEnter:dcfPut,KeyR:dcfRot,KeyX:dcfDel,Delete:dcfDel,Escape:dcfStop}[e.code];if(f){e.preventDefault();e.stopPropagation();if(!e.repeat)f();}},true);
// ---------- acceso: menú de gestos, el rincón «Decorar la casa» y un aviso al entrar
gf8MenuAdd('🏺',()=>DCF.on?'Terminar de decorar':'Decorar la casa a tu gusto',dcfToggle,()=>DCF_OFF?null:(dcfOwn()&&dcfInside()?true:null));
{const f=decoOpen;decoOpen=function(){const r=f.apply(this,arguments);try{if(!DCF_OFF){const o=$('deco');if(o){const b=mgBtn('🏺 Colocar objetos a tu gusto (muebles, cráteras, lámparas…)',()=>{o.remove();ui='play';dcfStart();});b.style.marginBottom='8px';o.insertBefore(b,o.children[1]||null);}}}catch(e){DCF.err=e.message;}return r;};}
{const f=casaTravel;casaTravel=function(inn){const r=f.apply(this,arguments);if(inn&&!DCF_OFF)setTimeout(()=>{try{const z=dcfZ();if(dcfOwn()&&!z.tip){z.tip=1;toast('<span class="label">Novedad: decorar a tu gusto</span><br>Ahora puedes comprar muebles y objetos y colocarlos donde quieras. Menú de gestos (tecla ,) → «Decorar la casa a tu gusto».');}dcfBuild(true);}catch(e){}},2500);else if(!inn&&DCF.on)dcfStop();return r;};}
{const f=decoVisit;decoVisit=function(){try{const z=dcfZ(),d=state.day||1;if(!DCF_OFF&&z.items.length&&z.said!==d&&Math.random()<0.5){const ks=[...new Set(z.items.map(i=>i.k))].filter(k=>DCF_SAY[k]);if(ks.length){z.said=d;const k=ks[(d*7)%ks.length];
    toast('<span class="label">'+(MODE==='roma'?'Tu vecina Cornelia':'Tu vecina Nicarete')+' de visita</span><br>«'+DCF_SAY[k]+'» Belleza de la casa: '+dcfBeauty().b+'.');return;}}}catch(e){}return f.apply(this,arguments);};}
function dcfReport(){if(DCF_OFF)return 'Decorar a tu gusto: apagado';let z={items:[],inv:{}};try{z=dcfZ();}catch(e){}return 'Decorar a tu gusto: '+z.items.length+' objetos colocados · inventario '+Object.values(z.inv).reduce((a,b)=>a+b,0)+' · belleza '+dcfBeauty().b+' · colocados/quitados en la sesión '+DCF.n.put+'/'+DCF.n.del+(DCF.err?' · error: '+DCF.err:'');}
