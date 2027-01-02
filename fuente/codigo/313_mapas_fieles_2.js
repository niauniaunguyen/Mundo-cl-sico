// ============================================================ MAPAS FIELES: SEGUNDA TANDA (30/11, modo Atenas)
// Destinos que no son plantilla (Egina, Naxos, Lesbos, Delos…) se construyen con su propio código: para ellos, MF se aplica al final de la
// construcción del mundo (paso «mapas fieles»), sobre el terreno ya hecho (sin allanamientos nuevos).
function mfRest(){for(const id in MF){const D=MF[id];if(D.done||(D.mode||'atenas')!==MODE)continue;const S=D.mode==='roma'?(typeof SIMPLE_RO!=='undefined'?SIMPLE_RO:{}):(typeof SIMPLE_GR!=='undefined'?SIMPLE_GR:{});if(S[id])continue;
  const I=ISLANDS.find(i=>i.id===id);if(!I)continue;D.done=1;try{D.build(I);MFS.built.push(id);}catch(e){MFS.err[id]=String(e).slice(0,140);console.warn('mapas fieles '+id,e);}}}
{const f=bwSteps;bwSteps=function(){const L=f.apply(this,arguments);try{L.push(['mapasFieles',()=>{const n0=PLACES.length;mfRest();for(const pl of PLACES.slice(n0)){const s=stele(pl.x,pl.z,pl.rot,pl.id);signObjs.push({kind:'sign',data:pl,g:s.g,mk:s.mk,x:pl.x,z:pl.z});}}]);}catch(e){}return L;};}
// ---- LARISA
MF.larisa={mode:'atenas',site:[120,-80,22],blobs:[[60,-60,110,22]],
 build(I){mfWall(I,[[10,-130],[130,-140],[150,-10],[20,0]],{h:6,gates:[[20,-60]]});{const pts=[];for(let i=0;i<=30;i++){const t=i/30;pts.push(mfW(I,-420+t*840,140+Math.sin(t*6)*40));}try{riverRibbon(pts,16);}catch(e){}}
  mfStele('lar_aleuadas','Los Aléuadas y Gorgias','ΛΑΡΙΣΑ','Larisa, junto al Peneo, es la ciudad de los Aléuadas, la gran familia de nobles tesalios que se dicen descendientes de Heracles. Aquí vivió muchos años el sofista Gorgias: en el Menón de Platón, Sócrates dice que los tesalios, antes famosos por sus caballos y su riqueza, ahora lo son por su sabiduría gracias a él. Y aquí morirá, dicen, el viejo Hipócrates.',60,-20,I,A_(['Platón, Menón 70a-b','Heródoto VII 6','Sorano, Vida de Hipócrates'],['B. Helly, L’état thessalien (1995)']));}};
// ---- PELA: la capital junto a la laguna
MF.pela={mode:'atenas',site:[-60,-130,30],lake:[60,220,240,90],
 build(I){for(let i=0;i<4;i++)for(let j=0;j<3;j++)mfBuilding(I,-160+i*34,-30+j*30,22,18,4.5,0,'',i%2?'#d8ccb0':'#cfc0a2');
  mfStele('pel_arquelao','La corte de Arquelao','ΠΕΛΛΑ','Arquelao trasladó aquí la capital, junto a una laguna navegable unida al mar por el río Ludias. Hizo pintar su palacio a Zeuxis, por cuatrocientas minas, y trajo a su corte a poetas: Eurípides escribió aquí Las bacantes y murió en Macedonia en el 406. Los grandes palacios y los mosaicos de guijarros que se ven hoy son de los reyes posteriores.',-100,40,I,A_(['Eliano, Historias varias XIV 17','Tucídides II 100','Estrabón VII fr. 20'],['M. Lilimpaki-Akamati, Pella (2011)'],['El palacio y las casas con mosaicos son de Filipo II y después.']));}};
// ---- DODONA: la casa sagrada junto a la encina
MF.dodona={mode:'atenas',
 build(I){const s=I.site||{x:I.x+60,z:I.z-40};const dx=s.x-I.x,dz=s.z-I.z;mfBuilding(I,dx+22,dz-4,8,6,4,0,'Casa sagrada de Zeus','#d4c8ae');mfWall(I,[[dx-20,dz-20],[dx+30,dz-20],[dx+30,dz+22],[dx-20,dz+22]],{h:2,noTowers:true,gates:[[dx-20,dz]]});
  mfStele('dod_plomo','Preguntas en plomo','ΕΡΩΤΗΣΕΙΣ','Junto a la encina hay ahora una casa sagrada pequeña, de piedra: el primer edificio del santuario. Los fieles graban sus preguntas en tiras de plomo: «¿Es mío el hijo que espera mi mujer?», «¿Me conviene comprar la casa del pueblo?». El teatro grande, los pórticos y el templo de Zeus con columnas son de tiempos del rey Pirro, un siglo después.',dx+30,dz+10,I,A_(['Ilíada XVI 233-235','Heródoto II 52-57'],['É. Lhôte, Les lamelles oraculaires de Dodone (2006)'],['El teatro es de hacia el 290 a.C.']));}};
// ---- CALCIS: el Euripo y su puente
MF.calcis={mode:'atenas',site:[90,-80,22],
 build(I){{const pts=[];for(let i=0;i<=20;i++)pts.push(mfW(I,240+Math.sin(i*0.4)*8,-300+i*30));try{riverRibbon(pts,34,'#3f7a8a');}catch(e){}
   const[x,z]=mfW(I,240,0),y=Math.max(terrainH(x-24,z),terrainH(x+24,z))+1.2;box(50,0.8,7,mfMat('#8a6a48'),x,y,z);for(const s of[-1,1])box(50,1,0.25,mfMat('#6e5236'),x,y+0.9,z+s*3.4);addPlat(x,z,50,7,0,y+0.4);}
  mfWall(I,[[-120,-120],[140,-130],[150,90],[-120,90]],{h:6,gates:[[150,0],[-120,0]]});
  mfStele('cal_euripo','El Euripo','ΕΥΡΙΠΟΣ','El estrecho entre Eubea y Beocia, el Euripo, cambia de corriente varias veces al día, y nadie sabe explicar por qué: se cuenta que Aristóteles murió aquí de tanto pensarlo. Hace veinticinco años, en el 411, los eubeos y los beocios lo cerraron con diques y un puente de madera para unir la isla al continente.',220,20,I,A_(['Diodoro XIII 47','Estrabón IX 2, 2 y X 1, 8'],[],['La muerte de Aristóteles por el Euripo es una leyenda tardía.']));}};
// ---- CALIDÓN: Ártemis Lafria
MF.calidon={mode:'atenas',
 build(I){mfWall(I,[[-140,-140],[60,-150],[80,20],[-140,30]],{h:6,gates:[[-140,-50]]});
  mfStele('cal_lafria','Ártemis Lafria','ΛΑΦΡΙΑ','En el santuario de Ártemis Lafria hay una estatua de la diosa cazadora en oro y marfil. Augusto se la llevará a Patras cuando despueble Etolia para fundar Nicópolis, y allí la verá Pausanias. Los etolios celebran en su honor una fiesta con una gran hoguera en la que arrojan animales vivos.',-40,-40,I,A_(['Pausanias VII 18, 8-13','Estrabón X 2, 21']));}};
// ---- EGIO: y la vecina Hélice, que se hundirá
MF.egio={mode:'atenas',
 build(I){mfStoa(I,-40,-60,{name:'Pórtico del ágora',len:34,rot:0});
  mfStele('egi_helice','Hélice','ΕΛΙΚΗ','A unos kilómetros de aquí está Hélice, la gran ciudad de los aqueos, con el santuario de Poseidón Heliconio. Dentro de trece años, en el invierno del 373, un terremoto la hundirá de noche bajo el mar con todos sus habitantes; durante siglos se verán sus ruinas bajo el agua. La liga de los aqueos se reunirá desde entonces en Egio.',-60,-20,I,A_(['Estrabón VIII 7, 2','Pausanias VII 24, 5-13','Diodoro XV 48'],['D. Katsonopoulou y S. Soter, The Helike Project']));}};
// ---- EGINA: el templo de Apolo en el cabo y los puertos
MF.egina={mode:'atenas',
 build(I){mfTemple(I,-190,-30,{name:'Templo de Apolo (Colona)',W:14,L:30,nW:6,nL:12,colD:1.1,colH:6.5});mfMole(I,[-250,70],[-300,110]);mfMole(I,[-260,-20],[-320,-40]);
  mfStele('egi_colona','Colona y los puertos','ΑΙΓΙΝΑ','Junto a la ciudad, en el cabo de Colona, se alza el templo de Apolo; hoy solo queda una columna en pie. Egina tiene dos puertos: el comercial y uno «escondido» para la flota, cerrados con espigones. Los eginetas fueron los primeros griegos en acuñar moneda, sus «tortugas», y fueron grandes rivales de Atenas: Pericles llamó a la isla «la legaña del Pireo». Echados por Atenas en el 431, volvieron a su isla en el 405.',-210,-10,I,A_(['Aristóteles, Retórica III 1411a','Tucídides II 27','Pausanias II 29-30'],['G. Welter, Aegina (1938)']));}};
// ---- NAXOS: el templo de Deméter en Sangri
MF.naxos={mode:'atenas',
 build(I){mfTemple(I,60,120,{name:'Templo de Deméter (Sangri)',W:12,L:14,nW:5,nL:4,colD:0.8,colH:5,prostyle:true});
  mfStele('nax_sangri','Un templo todo de mármol','ΔΗΜΗΤΡΑ','En el interior de la isla, entre campos de cereal, hay un templo de Deméter y de Apolo de hacia el 530, hecho entero de mármol de Naxos, hasta las tejas. Los naxios fueron maestros del mármol: suya es la gran esfinge de Delfos y suyos los primeros colosos de Delos. Dentro de diez años, en el 376, la flota ateniense de Cabrias vencerá aquí a la espartana.',80,100,I,A_(['Diodoro XV 34-35'],['M. Korres y G. Gruben, estudios del templo de Gyroula'],['La batalla de Naxos (376) es posterior.']));}};
// ---- LESBOS: Mitilene y el santuario de Meso
MF.lesbos={mode:'atenas',
 build(I){mfWall(I,[[-60,-120],[100,-140],[140,20],[-40,40]],{h:6,gates:[[-60,-40]]});mfMole(I,[140,-60],[200,-80]);mfTemple(I,-120,180,{name:'Santuario de Meso (Zeus, Hera y Dioniso)',W:12,L:22,nW:6,nL:11});
  mfStele('les_mitilene','Mitilene','ΜΥΤΙΛΗΝΗ','Mitilene, la ciudad mayor de Lesbos, tiene dos puertos. En el 428 se rebeló contra Atenas; la asamblea ateniense votó matar a todos los hombres y al día siguiente se arrepintió: una segunda trirreme llegó justo a tiempo. Aquí vivieron Safo y Alceo, y el sabio Pítaco, que gobernó diez años y luego dejó el poder.',40,-60,I,A_(['Tucídides III 2-50','Diógenes Laercio I 74-81'],['H. Williams, excavaciones de Mitilene']));
  mfStele('les_meso','El santuario de Meso','ΜΕΣΟΝ','En el centro de la isla, el santuario común de los lesbios, dedicado a Zeus, a Hera y a Dioniso. Allí se celebraban, según un poema de Alceo, concursos de belleza de las mujeres de Lesbos.',-100,160,I,A_(['Alceo, fr. 130b Voigt'],['R. Koldewey, Die antiken Baureste der Insel Lesbos (1890)']));}};
// ---- DELOS: el puerto sagrado y los edificios de los naxios
MF.delos={mode:'atenas',
 build(I){mfMole(I,[-150,-40],[-200,-70]);mfBuilding(I,-80,-40,30,12,6,0,'Casa de los naxios','#e2dac6');mfTemple(I,-60,20,{name:'Templo de los delios (en obras)',W:13,L:29,nW:6,nL:13,colD:0.9,colH:5.5});
  mfStele('del_purificada','La isla purificada','ΚΑΘΑΡΣΙΣ','En el invierno del 426 los atenienses purificaron Delos: sacaron todas las tumbas y prohibieron que nadie naciera ni muriera en la isla; los que están a punto de dar a luz o de morir son llevados a Renea, la isla de enfrente. Restauraron también la gran fiesta de las Delias, con coros de todas las ciudades jonias. Atenas administra el santuario y su tesoro.',-60,-60,I,A_(['Tucídides III 104 y V 1'],['P. Bruneau y J. Ducat, Guide de Délos (4.ª ed., 2005)']));}};
// ---- MILETO (mar al norte, −z): la ciudad en cuadrícula de Hipódamo y el Delfinio
MF.mileto={mode:'atenas',houses:8,
 build(I){for(let i=0;i<6;i++)for(let j=0;j<4;j++){if((i+j)%5===2)continue;mfBuilding(I,-120+i*32,-20+j*30,24,22,4.2,0,'',(i+j)%2?'#d8ccb0':'#cfc0a2');}
  mfWall(I,[[60,-110],[110,-110],[110,-60],[60,-60]],{h:2.5,noTowers:true,gates:[[85,-110]]});
  mfStele('mil_cuadricula','Una ciudad con escuadra','ΙΠΠΟΔΑΜΟΣ','Los persas arrasaron Mileto en el 494. Al reconstruirla, después del 479, se trazó con calles rectas que se cruzan en ángulo recto, en manzanas iguales: es la manera de Hipódamo de Mileto, que luego dibujó el Pireo y Turios. Junto al puerto de los Leones está el Delfinio, el santuario de Apolo de los navegantes.',-20,-60,I,A_(['Aristóteles, Política II 1267b y VII 1330b','Heródoto VI 18-21'],['A. von Gerkan, Griechische Städteanlagen (1924)']));}};
// ---- ÉFESO (mar al oeste, −x): el Artemision de Creso, a su escala
MF.efeso={mode:'atenas',
 build(I){mfTemple(I,200,-140,{name:'Artemision',W:55,L:115,nW:8,nL:21,colD:1.8,colH:18,cella:{w:22,l:60,door:6}});
  mfStele('efe_creso','El templo de Creso','ΑΡΤΕΜΙΣΙΟΝ','El templo de Ártemis es el mayor templo griego: unos 55 por 115 metros y más de cien columnas de mármol de unos dieciocho metros, muchas pagadas por Creso de Lidia, con su nombre grabado. Se tardó más de un siglo en terminarlo. Dentro de treinta años, en el 356, un tal Eróstrato lo quemará para hacerse famoso, la misma noche, dicen, en que nacerá Alejandro.',150,-120,I,A_(['Heródoto I 92','Plinio XXXVI 95-97','Plutarco, Alejandro 3'],['A. Bammer y U. Muss, Das Artemision von Ephesos (1996)']));}};
// ---- SAMOS: el gran Hereo y el muelle de Polícrates
MF.samos={mode:'atenas',site:[150,40,72],temple:{name:'Hereo de Samos (el de Polícrates, sin terminar)',W:55,L:108,nW:8,nL:21,colD:1.7,colH:17,cella:{w:22,l:56,door:6}},houses:18,
 build(I){mfMole(I,[-60,200],[-30,300],{w:9});
  mfStele('sam_hereo','El templo sin terminar','ΗΡΑΙΟΝ','El Hereo de Samos, junto al río Ímbraso, donde según los samios nació Hera bajo un sauce. El templo de Polícrates, de unos 55 por 108 metros, nunca se terminará: muchas columnas siguen sin estrías. Heródoto dice que los samios hicieron las tres obras más grandes de los griegos: el túnel de Eupalino, el muelle del puerto y este templo.',150,-40,I,A_(['Heródoto III 60','Pausanias VII 4, 4'],['H. Kyrieleis, Führer durch das Heraion von Samos (1981)']));}};
// ---- RODAS: la ciudad nueva del 408
MF.rodas={mode:'atenas',houses:10,
 build(I){for(let i=0;i<5;i++)for(let j=0;j<4;j++){if((i*3+j)%4===1)continue;mfBuilding(I,-100+i*34,-80+j*32,24,22,4.2,0,'',(i+j)%2?'#d8ccb0':'#cfc0a2');}
  mfWall(I,[[-150,-140],[110,-150],[140,90],[-150,100]],{h:6,gates:[[-150,-20],[140,-30]]});mfMole(I,[150,40],[210,60]);
  mfStele('rod_nueva','Una ciudad de veinte años','ΡΟΔΟΣ','En el 408 las tres ciudades de la isla, Lindos, Yáliso y Camiro, se juntaron para fundar esta, en la punta norte, con cinco puertos. Se trazó con calles rectas, al modo de Hipódamo, como un teatro que baja hacia el mar. El Coloso del Sol todavía no existe: se hará con el botín del asedio de Demetrio, hacia el 280.',-20,-40,I,A_(['Diodoro XIII 75','Estrabón XIV 2, 9'],['W. Hoepfner y E.-L. Schwandner, Haus und Stadt im klassischen Griechenland (1994)']));}};
// ---- HALICARNASO (mar al sur, +z): la fuente de Salmacis y el puerto
MF.halicarnaso={mode:'atenas',
 build(I){mfMole(I,[-40,180],[-40,230]);{const[x,z]=mfW(I,-150,100);const w=new THREE.Mesh(new THREE.CircleGeometry(5,20),new THREE.MeshPhongMaterial({color:'#3f7a8a',shininess:80}));w.rotation.x=-Math.PI/2;w.position.set(x,terrainH(x,z)+0.1,z);scene.add(w);addCirc(x,z,5);}
  mfWall(I,[[-200,-100],[120,-120],[160,140],[-200,150]],{h:6,open:true,gates:[[-200,20]]});
  mfStele('hal_antes','Antes del Mausoleo','ΑΛΙΚΑΡΝΑΣΣΟΣ','Halicarnaso es una ciudad doria con mucha población caria, en un puerto natural. Aquí nació Heródoto, que se fue a Samos y luego a Turios. El sátrapa cario Hecatomno gobierna desde Milasa; su hijo Mausolo traerá aquí la capital hacia el 370 y construirá la ciudad nueva, con su tumba, el Mausoleo, una de las siete maravillas. En el 386 nada de eso existe todavía.',-120,60,I,A_(['Heródoto I 144 y VII 99','Vitruvio II 8, 10-15'],['K. Jeppesen y P. Pedersen, The Maussolleion at Halikarnassos'],['El Mausoleo es de hacia el 350.']));}};
mfHook();
