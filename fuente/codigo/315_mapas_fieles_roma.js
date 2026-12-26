// ============================================================ MAPAS FIELES: MODO ROMA (80 d.C.), PRIMERA TANDA (30/11)
// Kit romano: cada pieza busca sola un hueco libre (sin edificios ni mar) cerca de donde se pide, para no pisar lo que ya había.
function mfFit(I,dx,dz,r){for(let k=0;k<90;k++){const a=k*2.39996,d=k?10*Math.sqrt(k):0,cx=dx+Math.cos(a)*d,cz=dz+Math.sin(a)*d;if(Math.hypot(cx,cz)>I.R*0.86-r*0.5)continue;
  const[x,z]=mfW(I,cx,cz);let ok=true;for(const[ox,oz]of[[0,0],[r,0],[-r,0],[0,r],[0,-r]]){if(terrainH(x+ox,z+oz)<1.3){ok=false;break;}}if(!ok)continue;
  try{if(!isFree(x,z,r*0.7))continue;}catch(e){}return[cx,cz];}return[dx,dz];}
function rTemple(I,dx,dz,o){const p=mfFit(I,dx,dz,Math.max(o.W||14,o.L||24)/2+3),[x,z]=mfW(I,p[0],p[1]);romanTemple(Object.assign({rot:0,W:14,L:24,pod:3,colD:0.9,colH:8,nW:6,deep:2},o,{x,z}));footprints.push({x,z,r:Math.max(o.W||14,o.L||24)/2+2});return p;}
function rRound(I,dx,dz,o){const p=mfFit(I,dx,dz,(o.r||6)+3),[x,z]=mfW(I,p[0],p[1]);roundTemple(Object.assign({r:6,pod:2,nCols:18,colH:6,colD:0.6},o,{x,z}));return p;}
function rAmphi(I,dx,dz,rx,rz,name,rot){const p=mfFit(I,dx,dz,rx+4),[x,z]=mfW(I,p[0],p[1]);amphi(x,z,rot||0,rx,rz,Math.min(16,rx*0.35),name);footprints.push({x,z,r:rx+2});return p;}
function rTheatre(I,dx,dz,R1,name,rot){const p=mfFit(I,dx,dz,R1+4),[x,z]=mfW(I,p[0],p[1]);greekTheatre({x,z,rot:rot||0,R0:R1*0.25,R1,H:R1*0.42,name});footprints.push({x,z,r:R1+2});return p;}
function rForum(I,dx,dz,w,d,name){const p=mfFit(I,dx,dz,Math.max(w,d)/2+2),[x,z]=mfW(I,p[0],p[1]);forumR(x,z,w,d,name);return p;}
function rBasil(I,dx,dz,L,D,name,rot){const p=mfFit(I,dx,dz,L/2+3),[x,z]=mfW(I,p[0],p[1]);basilica({x,z,rot:rot||0,L,D,name});return p;}
function rArch(I,dx,dz,o){const p=mfFit(I,dx,dz,(o.W||12)/2+2),[x,z]=mfW(I,p[0],p[1]);arch(Object.assign({rot:0,W:12,D:5,H:12},o,{x,z}));return p;}
function rAqueduct(I,dx,dz,rot,L){const[x,z]=mfW(I,dx,dz);try{aqueductBridge(x,z,rot||0,L);}catch(e){}}
function rCastra(I,dx,dz,w,d,name){const p=mfFit(I,dx,dz,Math.max(w,d)/2),[cx,cz]=p,hw=w/2,hd=d/2;
  mfWall(I,[[cx-hw,cz-hd],[cx+hw,cz-hd],[cx+hw,cz+hd],[cx-hw,cz+hd]],{h:5,col:'#b8aa8a',gates:[[cx,cz-hd],[cx,cz+hd],[cx-hw,cz],[cx+hw,cz]]});
  mfBuilding(I,cx,cz,34,26,7,0,name||'Principia','#d6cab0');for(let i=-2;i<=2;i++)for(const s of[-1,1]){if(!i)continue;mfBuilding(I,cx+i*(hw/3),cz+s*hd*0.55,hw/3.6,hd*0.55,3.2,0,'',i%2?'#cfc0a2':'#d8ccb0');}return p;}
function rColStreet(I,x0,z0,x1,z1,w,n){const L=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L,nx=-uz,nz=ux;for(let i=0;i<n;i++){const t=i/(n-1);for(const s of[-1,1]){const[x,z]=mfW(I,x0+(x1-x0)*t+nx*s*w/2,z0+(z1-z0)*t+nz*s*w/2);if(terrainH(x,z)<1.2)continue;try{addColumn(x,terrainH(x,z),z,0.4,6,0,'corinthian');}catch(e){}}}}
function rRuins(I,dx,dz,n,sp,col){const m=mfMat(col||'#cdbf9f');for(let i=0;i<n;i++){const a=hash(i,7)*TAU,d=sp*Math.sqrt(hash(i,9)),[x,z]=mfW(I,dx+Math.cos(a)*d,dz+Math.sin(a)*d);if(terrainH(x,z)<1.2)continue;const w=3+hash(i,3)*9,h=0.8+hash(i,5)*3.2;const b=box(w,h,0.9,m,x,terrainH(x,z)+h/2-0.3,z);b.rotation.y=hash(i,11)*Math.PI;}}
function rTower(I,dx,dz,w,h,col){const[x,z]=mfW(I,dx,dz);box(w,h,w,mfMat(col||'#cbbf9f'),x,terrainH(x,z)+h/2-0.5,z);addBox(x,z,w,w,0);}
function rRiver(I,pts,w,col){try{riverRibbon(pts.map(p=>mfW(I,p[0],p[1])),w,col);}catch(e){}}
const R_=(a,m,n)=>({a,m,n});

// ---- TÍBUR: el templo redondo sobre las cascadas y Hércules Vencedor
MF.tibur={mode:'roma',
 build(I){if(typeof TIB80!=='undefined'&&TIB80.on){tib80(I);return;}   // la Tíbur del año 80: 461_tibur_80.js
  const p=rRound(I,-120,-160,{r:7,name:'Templo de Vesta (o de la Sibila)'});rTemple(I,p[0]+26,p[1],{W:12,L:20,nW:4,name:'Templo de Tiburno'});
  {const[x,z]=mfW(I,p[0]-10,p[1]-34);const w=new THREE.Mesh(new THREE.PlaneGeometry(14,30),new THREE.MeshPhongMaterial({color:'#dfeef0',transparent:true,opacity:0.8,side:THREE.DoubleSide}));w.position.set(x,terrainH(x,z)-4,z);scene.add(w);}
  const h=mfFit(I,180,120,60);mfWall(I,[[h[0]-60,h[1]-45],[h[0]+60,h[1]-45],[h[0]+60,h[1]+45],[h[0]-60,h[1]+45]],{h:8,noTowers:true,col:'#d9cfb6',gates:[[h[0],h[1]+45]]});rTemple(I,h[0],h[1]-15,{W:24,L:40,nW:8,colH:11,name:'Templo de Hércules Vencedor'});
  mfStele('tib_sibila','Sobre las cascadas','TIBVR','Al borde del precipicio del Anio se alza un templo redondo de columnas corintias, de hacia el 80 a.C., junto a otro rectangular; la tradición lo atribuye a la Sibila de Tíbur, Albunea. Abajo, el río cae en cascadas. En la otra punta de la ciudad, el enorme santuario de Hércules Vencedor, con su templo, su teatro y su gran plaza sobre arcos. La villa de Adriano todavía no existe: se empezará hacia el 118.',p[0]+10,p[1]+30,I,R_(['Horacio, Odas I 7, 12-14','Estrabón V 3, 11','Suetonio, Augusto 72'],['F. Coarelli, Lazio (Guide archeologiche Laterza)'],['La villa Adriana es posterior.']));}};
// ---- PRENESTE: el santuario de la Fortuna Primigenia en terrazas
MF.praeneste={mode:'roma',
 build(I){if(typeof PRA80!=='undefined'&&PRA80.on){pra80(I);return;}const p=mfFit(I,0,-160,70);for(let k=0;k<5;k++){const[x,z]=mfW(I,p[0],p[1]-k*14),y=terrainH(x,z);box(130-k*18,4+k*4,12,mfMat(k%2?'#d9cfb6':'#cdc2a6'),x,y+(4+k*4)/2-1,z);addBox(x,z,130-k*18,12,0);}
  {const[x,z]=mfW(I,p[0],p[1]-80);rRound(I,p[0],p[1]-80,{r:6,name:'Tholos de la Fortuna'});}
  mfStele('pre_terrazas','Un monte hecho santuario','FORTVNA','El santuario de la Fortuna Primigenia, de finales del siglo II a.C., sube por la ladera en terrazas unidas por rampas y escaleras, como un enorme decorado: es uno de los mayores de Italia. En lo alto, un graderío en semicírculo y un templete redondo. Aquí se sacaban las suertes: tablillas de roble con letras antiguas que un niño escogía al azar.',p[0]+70,p[1],I,R_(['Cicerón, Sobre la adivinación II 85-87','Estrabón V 3, 11'],['F. Fasolo y G. Gullini, Il santuario della Fortuna Primigenia (1953)']));}};
// ---- CAPUA: el anfiteatro, el Capitolio y la Seplasia
MF.capua={mode:'roma',
 build(I){if(typeof CAP80!=='undefined'&&CAP80.on){cap80(I);return;}rAmphi(I,150,-60,55,45,'Anfiteatro de Capua');rTemple(I,-60,120,{W:18,L:30,name:'Capitolio de Capua'});rForum(I,40,80,46,28,'Foro de Capua');rArch(I,-200,-160,{W:12,H:12,name:'Arco de la Vía Apia'});
  mfStele('cap_seplasia','La ciudad de los perfumes','SEPLASIA','Capua es rica: tiene tierras de trigo, bronces famosos y una plaza entera, la Seplasia, llena de perfumistas. El anfiteatro viejo, junto a la escuela de gladiadores de donde escapó Espartaco en el 73 a.C., pronto se quedará pequeño: el gran anfiteatro que vemos hoy se levantará a finales de este siglo y principios del siguiente.',100,0,I,R_(['Cicerón, Contra Pisón 24','Plinio XXXIV 95','Plutarco, Craso 8'],['S. De Caro, Capua (Guide archeologiche)'],['El anfiteatro grande es de finales del siglo I o principios del II.']));}};
// ---- CUMAS Y BAYAS: la galería de la Sibila, el Puerto Julio y las cúpulas de Bayas
MF.cumae={mode:'roma',
 build(I){if(typeof CUM80!=='undefined'&&CUM80.on){cum80(I);return;}{const p=mfFit(I,-200,-130,10),[x,z]=mfW(I,p[0],p[1]);const g=grp(x,terrainH(x,z),z,0);box(6,7,2,mfMat('#c9b48e'),0,3.5,0,g);const sh=new THREE.Shape();sh.moveTo(-1.6,0);sh.lineTo(1.6,0);sh.lineTo(0.9,5);sh.lineTo(-0.9,5);sh.lineTo(-1.6,0);const d=new THREE.Mesh(new THREE.ShapeGeometry(sh),mfMat('#1d1712'));d.position.set(0,0.05,1.02);g.add(d);addBox(x,z,6,2,0);}
  {const p=mfFit(I,150,40,14),[x,z]=mfW(I,p[0],p[1]),y=terrainH(x,z);const c=new THREE.Mesh(new THREE.CylinderGeometry(12,12,7,28),mfMat('#d6c9ad'));c.position.set(x,y+3.5,z);scene.add(c);const dm=new THREE.Mesh(new THREE.SphereGeometry(12,28,12,0,TAU,0,Math.PI/2),mfMat('#cbbd9f'));dm.position.set(x,y+7,z);scene.add(dm);addCirc(x,z,12.2);
   footprints.push({x,z,r:13,name:'Termas de Bayas'});}
  mfStele('cum_sibila','La gruta de la Sibila','ANTRVM','Bajo la acrópolis se abre una galería larga, de sección trapezoidal, tallada en la toba: los visitantes la llaman la gruta de la Sibila, que daba aquí sus oráculos. En el 37 a.C. Agripa unió con canales los lagos Lucrino y Averno al mar para hacer un puerto de guerra, el Puerto Julio, y abrió túneles en la montaña. Al otro lado, en Bayas, los ricos se bañan en termas de vapor bajo grandes cúpulas.',-170,-110,I,R_(['Virgilio, Eneida VI 42-44','Estrabón V 4, 5','Suetonio, Augusto 16'],['P. Caputo, Cuma e il suo parco archeologico','F. Yegül, Bathing in the Roman World (2010)']));}};
// ---- POMPEYA: lo que asoma de la ceniza
MF.pompeii={mode:'roma',
 build(I){if(typeof POM80!=='undefined'&&POM80.on){pom80(I);return;}rRuins(I,-40,-40,40,80,'#cdbfa0');{const p=mfFit(I,60,-120,4),[x,z]=mfW(I,p[0],p[1]),y=terrainH(x,z);const sh=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,0.3,12),mfMat('#1d1712'));sh.position.set(x,y+0.1,z);scene.add(sh);for(let i=0;i<5;i++)box(0.15,1.4,0.15,mfMat('#7a5a3a'),x+(i%2?1.6:-1.6),y+0.7,z+(i-2)*0.6);addCirc(x,z,1.8);}
  mfStele('pom_tuneles','Los que vuelven a excavar','CVNICVLI','Bajo varios metros de piedra pómez y ceniza asoman las puntas de algunos muros y techos. Algunos supervivientes han vuelto y abren pozos y túneles para recuperar lo que dejaron: estatuas, dinero, hasta el mármol de los foros. Tito ha mandado a dos excónsules a ocuparse de la Campania y ha dedicado a reconstruirla los bienes de los muertos sin herederos.',40,-100,I,R_(['Suetonio, Tito 8, 3-4','Plinio el Joven, Cartas VI 16 y 20','Dion Casio LXVI 21-24'],['M. Beard, Pompeya (2008)']));}};
// ---- AQUILEA: el puerto en el río, el foro y las murallas
MF.aquileia={mode:'roma',
 build(I){rRiver(I,[[260,-420],[250,-200],[230,0],[250,200],[260,420]],18);{const[x,z]=mfW(I,215,0);for(let i=0;i<12;i++)box(6,1.6,14,mfMat('#bfae8e'),x,terrainH(x,z+(i-6)*15)+0.6,z+(i-6)*15);}
  mfWall(I,[[-180,-200],[190,-200],[190,180],[-180,180]],{h:6,gates:[[0,-200],[0,180],[-180,0]]});rForum(I,-20,40,60,34,'Foro de Aquilea');rBasil(I,-20,-10,40,20,'Basílica');
  mfStele('aqu_puerto','El puerto del ámbar','PORTVS','Aquilea es la gran puerta de Italia hacia el norte y el este. Su puerto, con muelles de piedra a lo largo del río Natisón, recibe las barcas que vienen del mar y las mercancías que bajan de los Alpes. Por aquí llega del Báltico el ámbar, que los talleres de la ciudad tallan en anillos, cajitas y figuritas.',180,-60,I,R_(['Estrabón V 1, 8','Plinio XXXVII 43-45'],['L. Bertacchi, Nuova pianta archeologica di Aquileia (2003)']));}};
// ---- RÁVENA: Classe, la flota del Adriático
MF.ravenna={mode:'roma',
 build(I){mfMole(I,[250,-160],[340,-180]);mfMole(I,[250,-20],[340,0]);for(let i=0;i<4;i++){const[x,z]=mfW(I,300,-120+i*30);try{makeShip(x,z,Math.PI/2);}catch(e){}}
  rTower(I,350,-90,7,24,'#d8cdb4');rCastra(I,120,-120,110,90,'Cuartel de la flota');
  mfStele('rav_classe','La flota de Classe','CLASSIS','A unos kilómetros de Rávena, Augusto instaló uno de los dos grandes puertos de la flota de guerra de Italia, el de Classe; el otro está en Miseno. Un canal, la Fosa Augusta, lo une con el Po. Plinio cuenta que en la entrada hay un faro como el de Alejandría. La ciudad está entre lagunas y canales, y el agua potable es más cara que el vino, dice Marcial.',250,-60,I,R_(['Plinio XXXVI 83','Marcial III 56','Jordanes, Getica 150 (Dion)'],['A. Augenti, Ravenna e Classe (2011)']));}};
// ---- MEDIOLANUM: el foro, el teatro y la muralla
MF.mediolanum={mode:'roma',
 build(I){mfWall(I,[[-210,-180],[200,-200],[220,190],[-200,200]],{h:7,gates:[[0,-190],[210,0],[0,195],[-205,0]]});rForum(I,0,-10,60,34,'Foro de Mediolanum');rTheatre(I,120,100,36,'Teatro de Mediolanum',Math.PI);
  mfStele('med_ciudad','Una ciudad de la llanura','MEDIOLANVM','Mediolanum, «en medio de la llanura», fue fundada por los ínsubres, un pueblo galo, y es municipio romano desde el 49 a.C. Tiene muralla de ladrillo con torres, un foro donde hoy está la Piazza San Sepolcro y un teatro de época de Augusto. Aquí estudió Virgilio de joven. Dentro de dos siglos será capital del Imperio.',60,40,I,R_(['Estrabón V 1, 6','Livio V 34','Donato, Vida de Virgilio 7'],['M. Sannazaro, Milano romana']));}};
// ---- CORINTO: el foro romano, el templo E y la tribuna
MF.corinthus={mode:'roma',
 build(I){rForum(I,60,60,90,50,'Foro de Corinto');rTemple(I,60,-60,{W:22,L:44,nW:6,name:'Templo E (¿de Octavia?)'});rBasil(I,140,60,46,22,'Basílica Julia',Math.PI/2);
  {const p=mfFit(I,40,110,8),[x,z]=mfW(I,p[0],p[1]);box(12,2.4,8,mfMat('#e2d9c4'),x,terrainH(x,z)+1.2,z);addBox(x,z,12,8,0);}
  rArch(I,0,180,{W:14,H:13,name:'Propileos del Lequeo'});
  mfStele('cor_bema','La tribuna de Galión','ΒΗΜΑ','Corinto, arrasada por Mumio en el 146 a.C., la refundó César en el 44 como colonia de libertos; es la capital de la provincia de Acaya. En el centro del foro hay una tribuna de mármol, la bema, donde el gobernador juzga. Según los Hechos de los Apóstoles, aquí se presentó a Pablo ante el procónsul Galión, hacia el 51-52.',40,90,I,R_(['Hechos 18, 12-17','Pausanias II 2, 6-3, 5','Estrabón VIII 6, 23'],['Corinth Excavations, ASCSA (ascsa.edu.gr)']));}};
// ---- DELOS: la isla saqueada
MF.delos={mode:'roma',
 build(I){rRuins(I,-60,-20,30,70);{const p=mfFit(I,80,-120,24);mfTheatre(I,p[0],p[1],22,0,{rows:12,noSkene:true});}
  mfStele('del_italicos','El ágora de los italianos','AGORA','Hace dos siglos Delos era el gran mercado de esclavos del Egeo: Estrabón dice que podían venderse diez mil en un día. Aquí se construyó el ágora de los italianos, con nichos y baños. Pero los generales de Mitrídates la saquearon en el 88 a.C. y los piratas en el 69, y ya no se recuperó. Hoy quedan pocos guardianes y muchas ruinas.',-30,10,I,R_(['Estrabón X 5, 4 y XIV 5, 2','Pausanias III 23, 3-5'],['P. Bruneau y J. Ducat, Guide de Délos (2005)']));}};
// ---- ÉFESO: teatro, ágoras, basílica y puerto
MF.ephesus={mode:'roma',
 build(I){rTheatre(I,60,-80,48,'Gran teatro (en obras)',-Math.PI/2);rForum(I,-40,-40,80,80,'Ágora comercial');rForum(I,80,-220,90,50,'Ágora del Estado');rBasil(I,80,-260,80,18,'Basílica Estoa');
  rColStreet(I,-60,-100,-260,-100,14,18);mfMole(I,[-300,-140],[-360,-150]);mfMole(I,[-300,-60],[-360,-40]);
  mfStele('efe_teatro','La capital de Asia','ΘΕΑΤΡΟΝ','Éfeso es la capital de la provincia de Asia y una de las mayores ciudades del Imperio. Desde el puerto, que el río Caístro llena de barro sin parar, una calle lleva al teatro, que se está ampliando y llegará a unos veinte mil asientos. Aquí, según los Hechos, los plateros que vendían templetes de Ártemis se amotinaron contra Pablo. La biblioteca de Celso aún no existe: será del 110-120.',20,-120,I,R_(['Hechos 19, 23-40','Estrabón XIV 1, 20-24','Plinio V 115'],['P. Scherrer (ed.), Ephesus: The New Guide (2000)'],['La biblioteca de Celso es posterior.']));}};
// ---- PÉRGAMO: el altar, el teatro empinado, la biblioteca y el Asclepieion
MF.pergamum={mode:'roma',
 build(I){{const p=mfFit(I,80,-140,22),[x,z]=mfW(I,p[0],p[1]),y=terrainH(x,z);const g=grp(x,y,z,0);box(36,5,34,mfMat('#e4dccb'),0,2.5,0,g);box(20,2,18,mfMat('#d8cfb8'),0,5,4,g);for(let i=0;i<20;i++)box(0.6,4,0.6,mfMat('#eee6d6'),-17+i*1.8,7,-16,g);addBox(x,z,36,34,0);footprints.push({x,z,r:20,name:'Altar de Zeus'});}
  rTheatre(I,-80,-120,40,'Teatro de Pérgamo',0);mfBuilding(I,40,-210,30,16,8,0,'Biblioteca','#ddd3bd');
  {const p=mfFit(I,-180,240,50);mfStoa(I,p[0],p[1]-30,{name:'Pórtico del Asclepieion',len:60});mfPool(I,p[0],p[1],3);}
  mfStele('per_altar','El altar y los libros','ΒΩΜΟΣ','En lo alto de la acrópolis, el altar de Zeus, del siglo II a.C., con un friso de más de cien metros en el que los dioses luchan contra los gigantes. Debajo, un teatro muy empinado, colgado de la ladera, y la biblioteca, que llegó a tener doscientos mil rollos; Marco Antonio se los habría regalado a Cleopatra. Abajo en la llanura, el Asclepieion, donde los enfermos duermen esperando el sueño que los cure.',40,-170,I,R_(['Plinio XIII 70 y XXXIV 49','Plutarco, Antonio 58','Ampelio 8, 14'],['W. Radt, Pergamon (1999)'],['El templo de Trajano y la rotonda del Asclepieion son posteriores.']));}};
// ---- RODAS: la ciudad, los puertos y el Coloso caído
MF.rhodus={mode:'roma',
 build(I){mfMole(I,[-60,-200],[-120,-260]);mfMole(I,[60,-200],[110,-260]);mfWall(I,[[-260,-180],[220,-180],[240,200],[-240,220]],{h:7,gates:[[-10,-180],[-250,0],[230,0]]});
  {const p=mfFit(I,0,-150,20),[x,z]=mfW(I,p[0],p[1]),y=terrainH(x,z),bz=new THREE.MeshLambertMaterial({color:'#7a5a36',side:THREE.DoubleSide});for(const[ox,oz,r,l,rz]of[[0,0,2.6,16,0.2],[7,6,2.2,13,-0.4],[-6,-8,3.4,9,1.2],[12,-10,1.6,7,0.8]]){const c=new THREE.Mesh(new THREE.CylinderGeometry(r*0.8,r,l,12,1,true),bz);c.rotation.z=Math.PI/2;c.rotation.y=rz;c.position.set(x+ox,y+r*0.7,z+oz);scene.add(c);addCirc(x+ox,z+oz,r+1);}}
  mfStele('rod_coloso','El Coloso, en el suelo','ΚΟΛΟΣΣΟΣ','La estatua de bronce del Sol, de unos treinta y tres metros, la hizo Cares de Lindos con el dinero del asedio de Demetrio. Solo estuvo en pie unos cincuenta y seis años: un terremoto la tiró hacia el 226 a.C. Plinio dice que, caída, sigue siendo una maravilla: pocos pueden abrazar su pulgar y sus dedos son más grandes que muchas estatuas; por dentro se ven las piedras que la sujetaban.',30,-120,I,R_(['Plinio XXXIV 41','Estrabón XIV 2, 5','Polibio V 88'],[],['No estaba con las piernas abiertas sobre el puerto: es una imagen moderna.']));}};
// ---- ANTIOQUÍA: la gran calle de columnas y el Orontes
MF.antiochia={mode:'roma',
 build(I){rColStreet(I,60,-300,60,300,22,34);rRiver(I,[[-140,-420],[-170,-200],[-190,0],[-160,200],[-140,420]],26);{const p=mfFit(I,-260,-60,30);mfBuilding(I,p[0],p[1],40,26,6,0,'Isla del Orontes','#d8ccb0');}
  mfStele('ant_calle','Una calle cubierta de columnas','ΠΛΑΤΕΙΑ','Antioquía, la capital de Siria y la tercera ciudad del Imperio, tiene una calle principal de unos tres kilómetros. Herodes el Grande la pavimentó de mármol y Tiberio la flanqueó de pórticos con columnas, para pasear a la sombra. A un lado corre el Orontes, con una isla; al sur, en Dafne, el bosque de laureles y cipreses de Apolo. Aquí a los seguidores de Jesús se les llamó «cristianos» por primera vez.',80,-40,I,R_(['Josefo, Antigüedades judías XVI 148','Malalas, Cronografía X 8','Hechos 11, 26'],['G. Downey, A History of Antioch in Syria (1961)']));}};
// ---- JERUSALÉN: las ruinas del Templo, las tres torres y la Legión X
MF.hierosolyma={mode:'roma',
 build(I){{const p=mfFit(I,120,-60,70),[x,z]=mfW(I,p[0],p[1]),y=terrainH(x,z);box(120,8,170,mfMat('#d3c39d'),x,y+2,z);addPlat(x,z,120,170,0,y+6);rRuins(I,p[0],p[1],36,50,'#e0d2b0');}
  for(const[dx,dz,w,h]of[[-170,-120,10,30],[-150,-130,12,40],[-130,-120,9,26]])rTower(I,dx,dz,w,h,'#d9c8a0');rCastra(I,-150,10,130,100,'Campamento de la Legión X Fretense');
  mfStele('jer_torres','Lo que dejó Tito','ΑΙΛΙΑ','Hace diez años, en el 70, las legiones de Tito tomaron la ciudad tras cinco meses de asedio y quemaron el Templo; de su gran explanada solo quedan los muros de contención y montones de piedras. Tito mandó arrasar todo menos tres torres del palacio de Herodes, Hípico, Fasael y Mariamne, para que se viera qué ciudad había vencido, y parte de la muralla, que guarda el campamento de la Legión X Fretense.',-100,-60,I,R_(['Josefo, Guerra de los judíos VI 4-10 y VII 1-2','Tácito, Historias V 1-13'],['H. Geva (ed.), Jewish Quarter Excavations','E. Mazar, The Complete Guide to the Temple Mount Excavations (2002)']));}};
// ---- CIRENE: el gran templo de Zeus, el ágora y el teatro
MF.cyrene={mode:'roma',
 build(I){{const p=mfFit(I,160,-150,42),[x,z]=mfW(I,p[0],p[1]);temple({name:'Templo de Zeus (Cirene)',x,z,rot:Math.PI/2,W:32,L:70,nW:8,nL:17,colD:2,colH:12,cella:{w:16,l:40,door:4}});footprints.push({x,z,r:38});}
  rForum(I,60,-40,60,50,'Ágora de Cirene');rTheatre(I,-200,-40,30,'Teatro del santuario',Math.PI/2);
  mfStele('cir_zeus','Un templo como el de Olimpia','ΖΕΥΣ','En la colina del este, el templo de Zeus, del siglo VI a.C., es casi tan grande como el de Olimpia y dentro tiene una copia de la estatua de Fidias. Cirene vive del trigo, de los caballos y del silfio, la planta medicinal que ya casi no se encuentra: Plinio dice que el último tallo se le regaló a Nerón. Dentro de unos treinta y cinco años, la revuelta judía del 115 dañará mucho la ciudad.',140,-110,I,R_(['Plinio XIX 39','Píndaro, Pítica IV','Dion Casio LXVIII 32'],['S. Stucchi, Architettura cirenaica (1975)']));}};
// ---- LONDINIUM: el primer foro, el puente y el muelle
MF.londinium={mode:'roma',
 build(I){rForum(I,-20,-60,50,34,'Primer foro');rBasil(I,-20,-110,40,16,'Basílica');{const[x,z]=mfW(I,40,170);for(let i=0;i<14;i++){const zz=z+i*6;box(6,1,6.2,mfMat('#7a5a3a'),x,Math.max(0.4,terrainH(x,zz))+0.6,zz);box(0.5,4,0.5,mfMat('#5a4026'),x-2.6,0.5,zz);box(0.5,4,0.5,mfMat('#5a4026'),x+2.6,0.5,zz);}}
  {const[x,z]=mfW(I,-160,165);for(let i=0;i<10;i++)box(10,1.2,6,mfMat('#6e5236'),x+i*10,0.9,z);}
  mfStele('lon_puente','Un puente sobre el Támesis','LONDINIVM','Londinium nació hacia el 50 como puerto en el punto más bajo donde se podía cruzar el Támesis con un puente de madera. En el 60-61 la reina Boudica la quemó entera. Ahora se reconstruye con más fuerza: un foro pequeño con su basílica, muelles de troncos de roble a lo largo del río y almacenes. Tácito dice que ya es famosa por la cantidad de comerciantes.',0,120,I,R_(['Tácito, Anales XIV 33','Dion Casio LXII 1-12'],['Museum of London Archaeology (MOLA)','D. Perring, Roman London (1991)']));}};
// ---- COLONIA AGRIPINA: la muralla y el pretorio sobre el Rin
MF.colonia={mode:'roma',
 build(I){rRiver(I,[[320,-420],[300,-200],[290,0],[300,200],[320,420]],40);mfWall(I,[[-220,-220],[230,-220],[230,220],[-220,220]],{h:8,gates:[[0,-220],[0,220],[-220,0],[230,40]]});
  mfBuilding(I,200,-30,46,24,9,0,'Pretorio del gobernador','#d8ccb0');rTemple(I,140,140,{W:16,L:28,name:'Templo de Marte'});
  mfStele('col_pretorio','La muralla y el pretorio','PRAETORIVM','La colonia se fundó en el 50 por deseo de Agripina, la mujer de Claudio, que nació aquí. Tiene una muralla de casi cuatro kilómetros con diecinueve torres y nueve puertas. Junto al Rin está el pretorio, el palacio del gobernador de la Germania Inferior. Hace diez años, en la revuelta de los bátavos, los colonos se negaron a derribar sus murallas como les pedían los rebeldes.',170,10,I,R_(['Tácito, Anales XII 27 e Historias IV 63-65'],['W. Eck, Köln in römischer Zeit (2004)']));}};
// ---- MOGONTIACUM: el campamento de dos legiones y el monumento de Druso
MF.mogontiacum={mode:'roma',
 build(I){rRiver(I,[[320,-420],[300,-200],[290,0],[300,200],[320,420]],40);rCastra(I,60,-100,170,130,'Principia de las legiones');
  {const p=mfFit(I,-120,-60,8),[x,z]=mfW(I,p[0],p[1]),y=terrainH(x,z);for(let k=0;k<4;k++){const c=new THREE.Mesh(new THREE.CylinderGeometry(8-k*1.6,8.4-k*1.6,5,24),mfMat('#c9bb98'));c.position.set(x,y+2.5+k*5,z);scene.add(c);}addCirc(x,z,8.4);}
  mfColumn(I,-40,60,9,'#d8cdb6');
  mfStele('mog_druso','El monumento de Druso','DRVSVS','El hermano de Tiberio, Druso, murió en el 9 a.C. al volver de una campaña hasta el Elba. Sus soldados le levantaron aquí un monumento vacío, en forma de torre, donde cada año desfilan y hacen sacrificios. En la meseta, el campamento de dos legiones; a sus pies, la ciudad civil y la columna de Júpiter que pagaron los vecinos por la salud de Nerón.',-90,-30,I,R_(['Suetonio, Claudio 1, 3','Eutropio VII 13'],['M. Witteyer y otros, Mogontiacum (Generaldirektion Kulturelles Erbe)']));}};
// ---- CARNUNTUM: el campamento del Danubio
MF.carnuntum={mode:'roma',
 build(I){rRiver(I,[[-420,-300],[-200,-280],[0,-290],[200,-270],[420,-290]],40);rCastra(I,0,-150,160,130,'Principia de la Legión XV Apolinar');rAmphi(I,-200,-60,36,28,'Anfiteatro de la legión');
  mfStele('car_legion','La frontera del Danubio','CARNVNTVM','Carnuntum guarda el paso del Danubio por donde va el camino del ámbar. Aquí está el campamento de la Legión XV Apolinar, que acaba de volver de la guerra de Judea; fuera de sus muros, las cantinas y casas de los soldados, y más allá una ciudad civil que crece. Dentro de un siglo, Marco Aurelio escribirá aquí parte de sus Meditaciones.',60,-40,I,R_(['Veleyo Patérculo II 109','Plinio IV 80 y XXXVII 45'],['F. Humer (ed.), Carnuntum (2014)']));}};
// ---- SALONA: la capital de Dalmacia y su bahía
MF.salona={mode:'roma',
 build(I){mfWall(I,[[-220,-200],[150,-200],[160,160],[-220,180]],{h:7,gates:[[-30,-200],[-220,0],[150,0]]});rForum(I,-40,-20,54,34,'Foro de Salona');rTheatre(I,-140,80,32,'Teatro de Salona',0);mfMole(I,[200,-60],[280,-80]);
  mfStele('sal_capital','La capital de Dalmacia','SALONA','Salona, en el fondo de una bahía tranquila, es la capital de la provincia de Dalmacia y su gran puerto. Tiene muralla, foro con templo, teatro y, pronto, anfiteatro. Dentro de dos siglos, el emperador Diocleciano, nacido aquí, se hará un palacio en la costa cercana, que con el tiempo será la ciudad de Split.',0,20,I,R_(['Plinio III 141','Estrabón VII 5, 5'],['E. Marin, Salona (2002)']));}};
// ---- ELEUSIS: los Propileos pequeños, el pozo Calícoro y la cueva de Plutón
MF.eleusis={mode:'roma',
 build(I){rArch(I,-60,-60,{W:12,D:10,H:9,name:'Propileos pequeños de Apio Claudio'});mfPool(I,-110,-90,2.2);
  {const p=mfFit(I,-10,-110,6),[x,z]=mfW(I,p[0],p[1]);const g=grp(x,terrainH(x,z),z,0);box(10,6,3,mfMat('#a89a7a'),0,3,0,g);const d=new THREE.Mesh(new THREE.CircleGeometry(2,16,0,Math.PI),mfMat('#14100c'));d.position.set(0,0.1,1.52);g.add(d);addBox(x,z,10,3,0);}
  mfStele('ele_propileos','A las puertas del misterio','ΚΑΛΛΙΧΟΡΟΝ','Junto a la entrada del santuario está el pozo Calícoro, donde las mujeres de Eleusis bailaron por primera vez en honor de Deméter. Más adentro, una cueva, el Plutonio, por donde Hades se llevó a Perséfone. Los Propileos pequeños los pagó el romano Apio Claudio Pulcro hacia el 50 a.C.; los grandes, copia de los de la Acrópolis, son del siglo II.',-80,-60,I,R_(['Himno homérico a Deméter 98-99 y 270-274','Pausanias I 38, 6','Cicerón, Cartas a Ático VI 1, 26'],['K. Clinton, Myth and Cult (1992)'],['Los Propileos grandes son de Antonino Pío o de Marco Aurelio.']));}};
// ---- ESMIRNA: la ciudad de Alejandro en el monte Pagos
MF.smyrna={mode:'roma',
 build(I){rTheatre(I,-60,-180,40,'Teatro de Esmirna',0);try{const p=mfFit(I,150,-120,60),[x,z]=mfW(I,p[0],p[1]);stadiumG(x,z,0,180,30,'Estadio de Esmirna');}catch(e){}rForum(I,0,40,70,50,'Ágora de Esmirna');mfWall(I,[[-150,-260],[150,-260],[170,-170],[-170,-170]],{h:6,gates:[[0,-170]]});
  mfStele('esm_pagos','La ciudad más bella de Asia','ΣΜΥΡΝΑ','La Esmirna vieja la destruyeron los lidios hacia el 600 a.C. La nueva la mandó fundar Alejandro, según cuentan, tras un sueño en el monte Pagos, y la levantaron Antígono y Lisímaco. Estrabón la llama la más bella de las ciudades de Asia: calles rectas pavimentadas, pórticos, un puerto que se cierra y, en la ladera, el teatro y el estadio.',20,-100,I,R_(['Estrabón XIV 1, 37','Pausanias VII 5, 1-3'],['C. Cadwallader / Izmir Agora excavations']));}};
// ---- TIRO: la isla, el dique de Alejandro y la púrpura
MF.tyrus={mode:'roma',
 build(I){{const p=mfFit(I,-200,40,10);mfMole(I,[p[0],p[1]-120],[p[0],p[1]+120],{w:40});}mfMole(I,[120,-200],[200,-220]);mfMole(I,[120,200],[200,220]);
  for(let i=0;i<6;i++){const[x,z]=mfW(I,140+hash(i,2)*60,-60+i*24);const m=new THREE.Mesh(new THREE.SphereGeometry(3+hash(i,4)*2,10,6,0,TAU,0,Math.PI/2),mfMat('#d8d0c0'));m.scale.y=0.5;m.position.set(x,terrainH(x,z)-0.2,z);scene.add(m);}
  rColStreet(I,-40,-160,-40,160,16,20);
  mfStele('tir_dique','Una isla que ya no lo es','ΤΥΡΟΣ','Tiro era una isla. Para tomarla en el 332 a.C., Alejandro hizo un dique de casi un kilómetro desde la costa; con los siglos la arena lo ha ido ensanchando y la isla se ha quedado unida a tierra. Tiene dos puertos, el sidonio al norte y el egipcio al sur. Junto al mar, montones de conchas de múrice: de ellas sale la púrpura, el tinte más caro del mundo, y el olor se nota desde lejos.',100,-20,I,R_(['Arriano, Anábasis II 18-24','Estrabón XVI 2, 23','Plinio IX 124-141'],['N. Marriner y otros, estudios de geoarqueología del tómbolo de Tiro (2007)']));}};
// ---- TRÉVERIS: el puente del Mosela y la cuadrícula
MF.treveri={mode:'roma',
 build(I){rRiver(I,[[-300,-420],[-280,-200],[-270,0],[-280,200],[-300,420]],36);{const[x,z]=mfW(I,-270,-40),y=Math.max(terrainH(x-30,z),terrainH(x+30,z))+2;box(64,1,8,mfMat('#7a5a3a'),x,y+5,z);for(let i=-3;i<=3;i++)box(5,6,6,mfMat('#9a8c72'),x+i*9,y+1.5,z);addPlat(x,z,64,8,0,y+5.5);}
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){if((i+j)%3===1)continue;mfBuilding(I,-120+i*60,-120+j*60,44,44,5,0,'',(i+j)%2?'#d8ccb0':'#cfc0a2');}rForum(I,80,40,60,40,'Foro de Augusta Treverorum');
  mfStele('tre_puente','Un puente nuevo','PONS','En el 71 se construyó aquí un puente sobre el Mosela con pilares de piedra y tablero de madera, el que sigue en uso, con reformas, todavía hoy. La ciudad, fundada en tiempos de Augusto en tierra de los tréveros, tiene calles en cuadrícula de unas cien manzanas iguales. La gran puerta negra, la Porta Nigra, es de finales del siglo II.',-200,-20,I,R_(['Tácito, Historias IV 77','César, Guerra de las Galias V-VI (los tréveros)'],['H. Cüppers, Die Trierer Römerbrücken (1969)','Rheinisches Landesmuseum Trier'],['La Porta Nigra y las termas imperiales son posteriores.']));}};
mfHook();
