// ============================================================ MAPAS FIELES: TERCERA TANDA (30/11, modo Atenas)
// Lo que la revisión echaba en falta en los destinos de prioridad alta: Troya, Micenas, Mégara, Platea, Argos, Epidauro, Mantinea,
// Maratón, Lebadea, Sardes, Salamina, Quíos, Bizancio, Olinto, Náucratis, Emporion y Caere.
function mfDitch(I,cx,cz,r,a0,a1,n){const m=mfMat('#5e4a34');for(let i=0;i<n;i++){const t0=a0+(a1-a0)*i/n,t1=a0+(a1-a0)*(i+1)/n;const[ax,az]=mfW(I,cx+Math.cos(t0)*r,cz+Math.sin(t0)*r),[bx,bz]=mfW(I,cx+Math.cos(t1)*r,cz+Math.sin(t1)*r);
  const L=Math.hypot(bx-ax,bz-az),mx=(ax+bx)/2,mz=(az+bz)/2;const b=box(3.2,0.12,L+0.2,m,mx,terrainH(mx,mz)+0.06,mz);b.rotation.y=Math.atan2(bx-ax,bz-az);b.castShadow=false;}}
function mfPool(I,dx,dz,r){const[x,z]=mfW(I,dx,dz);const w=new THREE.Mesh(new THREE.CircleGeometry(r,20),new THREE.MeshPhongMaterial({color:'#3f7a8a',shininess:80}));w.rotation.x=-Math.PI/2;w.position.set(x,terrainH(x,z)+0.12,z);scene.add(w);addCirc(x,z,r);}
function mfColumn(I,dx,dz,h,col){const[x,z]=mfW(I,dx,dz),y=terrainH(x,z);box(2.4,1,2.4,mfMat('#cfc6b0'),x,y+0.5,z);const c=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.62,h,14),mfMat(col||'#e8e0cc'));c.position.set(x,y+1+h/2,z);c.castShadow=true;scene.add(c);addCirc(x,z,1.4);}
// ---- TROYA: la ciudad baja de la Edad del Bronce y su foso
MF.troya={mode:'atenas',
 build(I){mfDitch(I,106,-46,215,0.15,Math.PI-0.15,40);
  mfStele('tro_foso','La ciudad de abajo','ΚΑΤΩ ΠΟΛΙΣ','La colina amurallada era solo el palacio y las casas de los nobles: unos doscientos metros de lado. Las excavaciones de Korfmann encontraron, a unos 400 metros al sur, un foso tallado en la roca que rodeaba una ciudad baja de casas, de unas veinte o treinta hectáreas, quizá con cinco o diez mil habitantes, hacia el 1300 a.C. Los colonos eolios de Ilión no saben nada de esto: viven sobre la colina y señalan las piedras grandes como obra de los dioses.',106,170,I,A_(['Heródoto VII 43','Estrabón XIII 1, 25-42'],['M. Korfmann, Troia/Wilusa: guía (2005)','C. W. Blegen, Troy and the Trojans (1963)'],['El foso es de Troya VI (hacia 1700-1250 a.C.).']));}};
// ---- MICENAS: lo que quedaba fuera de la ciudadela
MF.micenas={mode:'atenas',
 build(I){mfTumulus(I,-150,-20,13,'#8c8466');
  {const P=[];for(let i=0;i<14;i++){const a=i/14*TAU;P.push([-120+Math.cos(a)*14,-110+Math.sin(a)*14]);}mfWall(I,P,{h:1.2,th:1,noTowers:true,col:'#a99d84'});}
  mfStele('mic_clitemnestra','La «tumba de Clitemnestra»','ΘΟΛΟΣ','Fuera de la ciudadela hay varias tumbas de cúpula, como la llamada de Atreo. Esta, muy cerca de la Puerta de los Leones, se atribuye a Clitemnestra, aunque es siglos anterior a cualquier reina de la que hable la épica. Al lado, otro círculo de tumbas más antiguo que el de dentro, el Círculo B. Pausanias vio aquí las tumbas que la gente atribuía a Atreo, a Agamenón y a Clitemnestra.',-130,-50,I,A_(['Pausanias II 16, 5-7'],['S. Iakovidis, Late Helladic Citadels on Mainland Greece (1983)','E. French, Mycenae: Agamemnon’s Capital (2002)']));
  mfStele('mic_norte','La puerta del norte','ΠΥΛΙΣ','Al otro lado de la ciudadela hay una puerta más pequeña, la del norte, con el mismo sistema de dintel y triángulo de descarga. Dentro, junto a ella, almacenes. En el 386 Micenas es una aldea de Argos: los argivos la tomaron hacia el 468 y echaron a sus habitantes.',32,-135,I,A_(['Diodoro XI 65','Pausanias II 16, 5'],['S. Iakovidis, Mycenae-Epidaurus (1978)']));}};
// ---- MÉGARA: las dos acrópolis y los muros largos de Nisea
MF.megara={mode:'atenas',
 build(I){mfTemple(I,70,-150,{name:'Templo de Dioniso Nictelio (Caria)',W:8,L:14,nW:4,prostyle:true,colD:0.55,colH:4.2,cella:{w:6,l:8,door:2}});
  mfTemple(I,-70,-160,{name:'Templo de Atenea (Alcátoo)',W:9,L:16,nW:4,prostyle:true,colD:0.6,colH:4.4,cella:{w:7,l:9,door:2.2}});
  mfWall(I,[[-30,195],[-30,410]],{h:5,open:true,noTowers:true});mfWall(I,[[30,195],[30,410]],{h:5,open:true,noTowers:true});
  mfStele('meg_acropolis','Caria y Alcátoo','ΑΚΡΟΠΟΛΕΙΣ','Mégara tiene dos acrópolis. En la Caria está el templo de Dioniso Nictelio, «el nocturno», y un oráculo de la Noche. En la de Alcátoo, la de Atenea; allí se enseña una piedra que, si se le tira un guijarro, suena como una lira: dicen que Apolo dejó la suya encima cuando ayudó a Alcátoo a levantar la muralla.',0,-160,I,A_(['Pausanias I 40, 6 y I 42, 1-2','Teognis 773-774'],['A. Muller, «Megarika», Bulletin de Correspondance Hellénique (1980-1984)']));
  mfStele('meg_largos','Los muros largos de Nisea','ΜΑΚΡΑ ΤΕΙΧΗ','Estos dos muros paralelos llevan, a lo largo de unos ocho estadios, hasta el puerto de Nisea. Los construyeron los atenienses en el 459, cuando Mégara era su aliada, para que la ciudad no pudiera quedar aislada del mar.',0,380,I,A_(['Tucídides I 103 y IV 66-69','Estrabón IX 1, 4']));}};
// ---- PLATEA: el Asopo y la fuente Gargafia
MF.platea={mode:'atenas',
 build(I){{const pts=[];for(let i=0;i<=30;i++){const t=i/30;pts.push(mfW(I,-420+t*840,-300+Math.sin(t*7)*30));}try{riverRibbon(pts,12);}catch(e){}}
  mfPool(I,-60,-150,4);
  mfStele('pla_gargafia','La fuente Gargafia','ΓΑΡΓΑΦΙΗ','Antes de la batalla del 479, los griegos acamparon junto a esta fuente, que les daba agua a todos; la caballería persa la cegó y tuvieron que retirarse de noche, y así empezó la batalla. Al norte corre el Asopo, la frontera con Tebas. Este año, con la paz del Rey, Esparta deja volver a los plateenses y vuelven a levantar su ciudad.',-40,-140,I,A_(['Heródoto IX 25, 49-51','Pausanias IX 1, 4'],['W. K. Pritchett, Studies in Ancient Greek Topography I (1965)']));}};
// ---- ARGOS: el Aspis y el camino del Hereo
MF.argos={mode:'atenas',
 build(I){mfTemple(I,80,-200,{name:'Apolo Pitaeo (Aspis)',W:7,L:12,nW:4,prostyle:true,colD:0.5,colH:4,cella:{w:6,l:7,door:2}});
  mfStele('arg_hereo','El camino del Hereo','ΗΡΑΙΟΝ','Por aquí sale el camino al gran santuario de Hera, a unos ocho kilómetros, en las laderas del monte Eubea. Su templo viejo ardió en el 423 porque la sacerdotisa Crisis se durmió con una lámpara encendida; el nuevo, con la estatua de oro y marfil de Policleto, se terminó hace unos treinta años. Allí está también la historia de Cleobis y Bitón, que tiraron del carro de su madre hasta el santuario.',330,-60,I,A_(['Tucídides IV 133','Pausanias II 17','Heródoto I 31'],['M. Piérart y G. Touchais, Argos (1996)']));}};
// ---- EPIDAURO: lo que vendrá
MF.epidauro={mode:'atenas',
 build(I){mfPool(I,-10,30,2.5);
  mfStele('epi_futuro','Un santuario en obras','ΙΑΜΑΤΑ','Junto al pórtico de los sueños hay un pozo sagrado. El santuario está empezando a crecer: después del templo vendrán la Tolo, un edificio redondo y misterioso (hacia el 360-320), y el gran teatro, el más famoso de Grecia, a finales de este siglo. También se grabarán en estelas las curaciones milagrosas del dios, que hoy leemos en el museo.',0,50,I,A_(['Pausanias II 27','Inscriptiones Graecae IV² 1, 121-124'],['M. Melfi, Il santuario di Asclepio a Epidauro (2007)','J. W. Riethmüller, Asklepios (2005)']));}};
// ---- MANTINEA: la ciudad que Esparta deshará el año que viene
MF.mantinea={mode:'atenas',
 build(I){mfStele('man_385','Muros de adobe y un río','ΟΦΙΣ','La muralla de Mantinea tiene la base de piedra y el resto de adobe. El año que viene, en el 385, el rey espartano Agesípolis cerrará con un dique el río Ofis, que cruza la ciudad: el agua deshará los adobes, la ciudad se rendirá y Esparta obligará a los mantineos a vivir otra vez en cuatro aldeas. Quince años después volverán y levantarán la muralla elíptica que se ve hoy, de unos cuatro kilómetros.',0,-120,I,A_(['Jenofonte, Helénicas V 2, 1-7','Diodoro XV 5 y 12','Pausanias VIII 8, 7-9'],['G. Fougères, Mantinée et l’Arcadie orientale (1898)']));}};
// ---- MARATÓN: la marisma y la playa de los persas
MF.maraton={mode:'atenas',
 build(I){mfStele('mar_marisma','La gran marisma','ΕΛΟΣ','Al norte de la llanura hay una gran marisma, y junto al mar una playa larga, la de Esquinias, donde fondearon los barcos persas. Según Pausanias, muchos persas, al huir, se metieron en la marisma sin conocer el terreno y allí murieron. El túmulo de los atenienses, el Soros, mide unos cincuenta metros de ancho y nueve de alto.',110,-180,I,A_(['Heródoto VI 107-117','Pausanias I 32, 3-7'],['B. Petrakos, Marathon (1996)']));}};
// ---- LEBADEA: el bosque de Trofonio, la Hercina y las fuentes del Olvido y la Memoria
MF.lebadea={mode:'atenas',
 build(I){{const pts=[];for(let i=0;i<=24;i++){const t=i/24;pts.push(mfW(I,-120+Math.sin(t*5)*20,-420+t*840));}try{riverRibbon(pts,8);}catch(e){}}
  mfPool(I,-140,-40,2.5);mfPool(I,-140,-10,2.5);
  {const[x,z]=mfW(I,-60,-80),y=terrainH(x,z),P=[];const ring=new THREE.Mesh(new THREE.CylinderGeometry(4,4,1.2,24,1,true),mfMat('#bfb39a'));ring.position.set(x,y+0.6,z);scene.add(ring);const hole=new THREE.Mesh(new THREE.CircleGeometry(3.8,24),mfMat('#1e1914'));hole.rotation.x=-Math.PI/2;hole.position.set(x,y+0.08,z);scene.add(hole);addCirc(x,z,4.2);}
  mfStele('leb_fuentes','Olvido y Memoria','ΛΗΘΗ ΚΑΙ ΜΝΗΜΟΣΥΝΗ','Quien baja a consultar a Trofonio bebe antes de dos fuentes junto al río Hercina: la del Olvido, para olvidar lo que pensaba, y la de la Memoria, para recordar lo que verá. Luego, de noche y vestido de lino, baja por una escalera a un pozo hecho de piedra como un horno, y por un agujero estrecho le arrastra una fuerza. Sale aturdido y lo sientan en el trono de la Memoria.',-110,-25,I,A_(['Pausanias IX 39, 5-14','Aristófanes, Las nubes 506-508'],['P. Bonnechere, Trophonios de Lébadée (2003)']));}};
// ---- SARDES: el Pactolo, el oro y el altar de Ártemis
MF.sardes={mode:'atenas',
 build(I){{const pts=[];for(let i=0;i<=24;i++){const t=i/24;pts.push(mfW(I,-200+Math.sin(t*6)*18,-420+t*840));}try{riverRibbon(pts,9,'#8a8a5a');}catch(e){}}
  mfBuilding(I,-170,60,14,10,3.5,0,'Refinería de oro','#c9b89a');
  {const[x,z]=mfW(I,-150,180),y=terrainH(x,z);box(9,1.6,6,mfMat('#d8cfb8'),x,y+0.8,z);addBox(x,z,9,6,0);}
  mfTumulus(I,330,-300,40,'#8a8a5c');mfTumulus(I,250,-360,28,'#8a8a5c');
  {const P=[];for(let i=0;i<12;i++){const a=i/12*TAU;P.push([Math.cos(a)*70,-210+Math.sin(a)*45]);}mfWall(I,P,{h:5,gates:[[0,-165]]});}
  mfStele('sar_oro','El oro del Pactolo','ΠΑΚΤΩΛΟΣ','El Pactolo baja del Tmolo arrastrando pepitas de oro y plata mezclados. Junto al río, los lidios separaban los dos metales en hornos y crisoles: aquí se acuñaron las primeras monedas de oro puro, en tiempos de Creso. Al lado hay un altar de Ártemis; el gran templo jónico se construirá más tarde, hacia el 300. Arriba, la acrópolis, que Ciro tomó en el 547.',-140,110,I,A_(['Heródoto I 84 y 93, V 101','Estrabón XIII 4, 5'],['A. Ramage y P. Craddock, King Croesus’ Gold (2000)','Sardis Expedition, sardisexpedition.org']));}};
// ---- SALAMINA: el trofeo y el puerto
MF.salamina={mode:'atenas',
 build(I){mfColumn(I,-196,-100,7);mfMole(I,[-300,-40],[-340,-70]);
  mfStele('sal_trofeo','El trofeo de Cinosura','ΤΡΟΠΑΙΟΝ','En la punta de Cinosura, «cola de perro», los atenienses levantaron un trofeo por la victoria del 480. La ciudad de los salaminios está en la costa que mira al Ática; la vieja, según Estrabón, en el sur de la isla. La isla es de Atenas desde los tiempos de Solón, que animó a conquistarla con un poema.',-210,-80,I,A_(['Heródoto VIII 76-96','Plutarco, Solón 8-10','Estrabón IX 1, 9'],['Y. Lolos, excavaciones de Salamina (Universidad de Ioannina)']));}};
// ---- QUÍOS: la ciudad, su muralla y el lejano Apolo Faneo
MF.quios={mode:'atenas',temple:{name:'Santuario de Atenea Poliuco'},
 build(I){mfWall(I,[[30,-180],[220,-190],[230,0],[20,10]],{h:6,gates:[[30,-90],[125,5]]});mfMole(I,[240,-60],[300,-80]);
  mfTemple(I,300,250,{name:'Templo de Apolo Faneo (al sur de la isla)',W:14,L:30,nW:6,nL:13,colD:0.9,colH:6,cella:{w:8,l:16,door:2.4}});
  mfStele('qui_faneo','Apolo Faneo','ΦΑΝΑΙΟΣ','En el extremo sur de la isla, en Fanas, hay un gran templo jónico de Apolo, el de los que navegan. Aquí, para que lo veas, lo hemos acercado. En la ciudad, el santuario de Atenea Poliuco. Los quiotas fueron los primeros griegos en comprar esclavos, dice Teopompo, y su vino es el más caro.',270,230,I,A_(['Estrabón XIV 1, 35','Tucídides VIII 24','Ateneo VI 265b (Teopompo)'],['J. Boardman, Excavations in Chios (1967)'],['El templo de Fanas está a unos 50 km de la ciudad: en el juego, acercado.']));}};
// ---- BIZANCIO: la acrópolis en la punta, el Cuerno y la muralla
MF.bizancio={mode:'atenas',
 build(I){{const P=[];for(let i=0;i<12;i++){const a=i/12*TAU;P.push([-160+Math.cos(a)*90,-180+Math.sin(a)*60]);}mfWall(I,P,{h:6,gates:[[-250,-180]]});}
  mfWall(I,[[-300,-300],[-300,320]],{h:7,open:true,gates:[[-300,0]]});mfMole(I,[160,-170],[240,-190]);mfMole(I,[160,-120],[240,-110]);
  mfStele('biz_cuerno','El Cuerno de Oro','ΚΕΡΑΣ','Al norte de la ciudad, una entrada de mar larga y tranquila hace de puerto: el Cuerno, que se llamará de Oro por la riqueza que da, sobre todo los atunes que bajan del mar Negro en bancos. Desde la acrópolis, en la punta, se vigila el estrecho. Los bizantinos cobran un peaje a cada barco que pasa, y por eso Atenas vigila de cerca a la ciudad.',150,-140,I,A_(['Estrabón VII 6, 2','Polibio IV 38-45','Jenofonte, Helénicas I 1, 22'],['A. Russell, Byzantium and the Bosporus (2017)']));}};
// ---- OLINTO: la cuadrícula de la Colina Norte
MF.olinto={mode:'atenas',houses:6,
 build(I){const col=['#d8ccb0','#cfc0a2','#d4c6aa'];for(let bi=0;bi<4;bi++)for(let bj=0;bj<2;bj++){const x0=-170+bi*44,z0=-40+bj*93;for(let r=0;r<2;r++)for(let k=0;k<5;k++){const[x,z]=mfW(I,x0+8.5+r*17,z0+8.5+k*17);try{courtyardHouse(x,z,r?Math.PI:0,15.5,15.5,4.2,(k+bi)%4===1);}catch(e){mfBuilding(I,x0+8.5+r*17,z0+8.5+k*17,16,16,4,0,'',col[(bi+bj+r+k)%3]);}}}
  mfStele('oli_cuadricula','Manzanas de diez casas','ΟΙΚΙΑΙ','En la Colina Norte, Olinto se trazó en manzanas iguales, con calles de cinco metros y avenidas de siete. Cada manzana tiene dos filas de cinco casas de unos diecisiete metros de lado, con patio, sala de banquetes y a veces mosaicos de guijarros. Gracias a que Filipo arrasó la ciudad en el 348 y nadie volvió a vivir aquí, es el mejor ejemplo de casas griegas que conocemos.',-60,150,I,A_(['Demóstenes, Olintíacos I-III','Diodoro XVI 53'],['D. M. Robinson y otros, Excavations at Olynthus (1929-1952)','N. Cahill, Household and City Organization at Olynthus (2002)']));}};
// ---- NÁUCRATIS: los santuarios de cada ciudad griega
MF.naucratis={mode:'atenas',
 build(I){mfWall(I,[[40,-140],[130,-140],[130,-60],[40,-60]],{h:3.5,noTowers:true,gates:[[85,-60]]});
  mfTemple(I,-40,-160,{name:'Apolo de los milesios',W:9,L:16,nW:4,prostyle:true,colD:0.55,colH:4.4,cella:{w:7,l:9,door:2}});
  mfTemple(I,20,-190,{name:'Hera de los samios',W:9,L:16,nW:4,prostyle:true,colD:0.55,colH:4.4,cella:{w:7,l:9,door:2}});
  mfTemple(I,-110,-120,{name:'Afrodita',W:8,L:13,nW:4,prostyle:true,colD:0.5,colH:4,cella:{w:6,l:7,door:2}});
  mfTemple(I,170,-40,{name:'Los Dioscuros',W:7,L:11,nW:4,prostyle:true,colD:0.45,colH:3.8,cella:{w:5,l:6,door:1.8}});
  mfStele('nau_santuarios','Un santuario por ciudad','ΙΕΡΑ','El faraón Amasis dio Náucratis a los griegos como único puerto de Egipto para ellos. Las ciudades que tenían su propio santuario eran Egina (Zeus), Samos (Hera) y Mileto (Apolo); otras nueve, entre ellas Quíos, Rodas y Halicarnaso, levantaron juntas el Helenion, el recinto más grande, con sus propios inspectores del mercado.',0,-120,I,A_(['Heródoto II 178-179','Ateneo XV 675f-676c'],['A. Villing y otros, Naukratis: Greeks in Egypt (British Museum, en línea)']));}};
// ---- EMPORION: la ciudad vieja del islote y la nueva
MF.emporion386={mode:'atenas',
 build(I){mfTumulus(I,230,-170,38,'#b8ab86');
  {const P=[];for(let i=0;i<10;i++){const a=i/10*TAU;P.push([60+Math.cos(a)*75,-60+Math.sin(a)*65]);}mfWall(I,P,{h:5,gates:[[60,5]]});}
  mfStele('emp_palaia','La ciudad vieja y la nueva','ΠΑΛΑΙΑ ΠΟΛΙΣ','Los primeros foceos se instalaron en un islote junto a la costa, la Palaiápolis, donde hoy está el pueblo de Sant Martí d’Empúries. Después la ciudad creció en tierra firme, la Neápolis, con su muralla y un santuario de Ártemis de Éfeso, la diosa de Massalia. Al lado vivían los indiketes, separados por un muro con una sola puerta, según Estrabón; su gran ciudad, Ullastret, está tierra adentro.',150,-120,I,A_(['Estrabón III 4, 8','Livio XXXIV 9'],['X. Aquilué y otros, Empúries (Museu d’Arqueologia de Catalunya)'],['El Asclepieion y el gran templo de la Neápolis son posteriores.']));}};
// ---- CAERE: la Banditaccia
MF.caere386={mode:'atenas',
 build(I){const T=[[-250,170,20],[-205,215,16],[-160,180,24],[-120,240,14],[-280,250,18],[-215,290,22],[-150,300,15],[-300,320,13]];for(const[x,z,r]of T){mfTumulus(I,x,z,r,'#7f8a56');const[wx,wz]=mfW(I,x,z),d=new THREE.Mesh(new THREE.CylinderGeometry(r,r+0.3,2.2,28,1,true),mfMat('#b59a6a'));d.position.set(wx,terrainH(wx,wz)+0.5,wz);scene.add(d);}
  mfRockTombs(I,-200,250,4,0.3);
  mfStele('cae_banditaccia','La ciudad de los muertos','ΝΕΚΡΟΠΟΛΙΣ','Frente a la ciudad, en otra colina, está la Banditaccia: cientos de túmulos redondos con un zócalo de toba, alineados en calles como una ciudad. Dentro, las cámaras imitan casas: techos con vigas talladas, puertas, camas de piedra para los muertos. Las familias ricas siguen enterrando aquí; ahora también se tallan tumbas cúbicas en fila.',-200,200,I,A_(['Estrabón V 2, 3','Dionisio de Halicarnaso I 20 y III 58'],['Desperta Ferro Arqueología e Historia 21 (Los etruscos, 2018)','UNESCO: Necrópolis etruscas de Cerveteri y Tarquinia']));}};
mfHook();
