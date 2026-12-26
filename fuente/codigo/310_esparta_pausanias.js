// ============================================================ ESPARTA: LO QUE FALTABA, CON PAUSANIAS (29/11)
// El mapa de Barbié du Bocage (1783, para el «Viaje del joven Anacarsis») sirve como lista: sale de Pausanias, libro III 11-20. Como plano
// no sirve: es anterior a las excavaciones británicas (1906-1910), que encontraron Ortia junto al Eurotas, en Limnas, y el teatro al sur
// de la acrópolis. Aquí se añade lo que faltaba, situado con la arqueología cuando se sabe y aproximado cuando no (se dice):
//  · la Skiás, donde se reúne la asamblea; la Lesche Pecile; el Dromos con los Dioscuros; las tumbas de los reyes Euripóntidas (junto al
//    Dromos) y Agíadas (en Pitane); el heroon de Licurgo; el cenotafio de Brásidas; Afrodita armada y Morfo; el hipódromo; el Febeo de
//    Terapne; las cuatro aldeas (obai) con su nombre y el camino de Amiclas, con el trono de Apolo y las Jacintias.
// Fecha: 386 a.C. Pausanias escribe hacia el 160 d.C., cinco siglos después: lo que solo existe en su tiempo (el teatro de piedra,
// de época de Augusto) no se pone; lo que ya existía en el 386 sí.
const SPP={built:false,n:0};
{const f=buildSparta;buildSparta=function(){const r=f.apply(this,arguments);try{sppBuild();}catch(e){console.warn('Esparta',e);}return r;};}
function sppAt(S,dx,dz,r){const p=findFree(S.x+dx,S.z+dz,r||3);return p&&isFinite(p[0])?p:[S.x+dx,S.z+dz];}
function sppBuild(){const S=ISLANDS.find(I=>I.id==='esparta');if(!S||SPP.built)return;SPP.built=true;const ag=S.agora;
  const pl=(id,name,gr,txt,x,z)=>{place(id,name,gr,txt,x,z,0);SPP.n++;};
  // ---- la Skiás: edificio redondo para la asamblea, junto al ágora (Pausanias III 12, 10)
  {const[x,z]=sppAt(S,-95,70,16),gy=terrainH(x,z),st=M.limestone;const g=grp(x,gy,z,0);
   const wall=new THREE.Mesh(new THREE.CylinderGeometry(12,12,5,28,1,true),st);wall.position.y=2.5;wall.material.side=THREE.DoubleSide;g.add(wall);
   const roof=new THREE.Mesh(new THREE.ConeGeometry(13,4,28),lam('#9a5a3a'));roof.position.y=7;g.add(roof);
   for(let i=0;i<28;i++){const t0=i/28*TAU,t1=(i+1)/28*TAU;if(i===7)continue;addSeg(x+Math.cos(t0)*12,z+Math.sin(t0)*12,x+Math.cos(t1)*12,z+Math.sin(t1)*12,0.4);}footprints.push({x,z,r:13});
   pl('skias','La Skiás','ΣΚΙΑΣ','La «Sombra»: un edificio redondo y cubierto junto al ágora, donde se reúne la asamblea de los espartanos. Pausanias dice que lo construyó Teodoro de Samos, el que inventó la fundición del hierro, y que aquí colgaron la lira de Timoteo de Mileto, condenado por añadir cuerdas de más a la lira: en Esparta, la música nueva era sospechosa. En la asamblea no se discute: se grita a favor o en contra, y gana el grito más fuerte (Tucídides I 87).\n(Pausanias III 12, 10; Plutarco, Licurgo 6. El lugar exacto no se conoce.)',x+15,z+4);}
  // ---- la Lesche Pecile, sala de reunión pintada (III 15, 8)
  {const[x,z]=sppAt(S,-140,-10,10);blockBuilding({name:'Lesche Pecile',x,z,rot:0,w:16,d:8,h:4.4,door:true});
   pl('lesche_pecile','La Lesche Pecile','ΛΕΣΧΗ ΠΟΙΚΙΛΗ','Una «lesche» es un sitio cubierto para charlar y pasar el rato; esta, la «pintada», tiene las paredes decoradas. Cerca están los santuarios de los héroes Cadmo y sus descendientes, y muchos viejos espartanos se reúnen aquí: entre ellos se habla poco y bien, al estilo lacónico.\n(Pausanias III 15, 8. Situación aproximada.)',x,z+8);}
  // ---- el Dromos: la pista donde corren los jóvenes, con los Dioscuros a la salida (III 14, 6-7)
  {const[x0,z0]=sppAt(S,-190,110,4),L=180,W=12,g=new THREE.PlaneGeometry(W,L,1,24);g.rotateX(-Math.PI/2);const P=g.attributes.position;
   for(let i=0;i<P.count;i++){const px=x0+P.getX(i),pz=z0+80+P.getZ(i);P.setY(i,terrainH(px,pz)+0.06);}g.computeVertexNormals();
   const m=new THREE.Mesh(g,lam('#c8b48a'));m.position.set(x0,0,z0+80);m.receiveShadow=true;scene.add(m);
   for(const s of[-1,1])for(let i=0;i<10;i++){const px=x0+s*(W/2+0.6),pz=z0+i*20;box(0.3,1.1,0.3,M.limestone,px,terrainH(px,pz)+0.55,pz);}
   temple({name:'Santuario de los Dioscuros',x:x0,z:z0-14,rot:0,W:6,L:9,nW:4,prostyle:true,colD:0.5,colH:3.6,cella:{w:5.6,l:6,door:1.8}});
   pl('dromos','El Dromos','ΔΡΟΜΟΣ','La pista donde los jóvenes espartanos corren todavía hoy, dice Pausanias. A la salida están los Dioscuros, Cástor y Pólux, que la empiezan a correr, y cerca, los gimnasios. Los Dioscuros, gemelos de Helena, son los dioses de Esparta: cuando los dos reyes salen a la guerra, uno de ellos va con las imágenes de los gemelos (Heródoto V 75).\n(Pausanias III 14, 6-7. Situación aproximada, al oeste del ágora.)',x0+10,z0-6);
   // las tumbas de los reyes Euripóntidas, junto al Dromos (III 12, 8)
   for(let i=0;i<3;i++){const tx=x0-24,tz=z0+20+i*24,gy=terrainH(tx,tz);const mo=new THREE.Mesh(new THREE.SphereGeometry(5,16,8,0,TAU,0,Math.PI/2),lam('#8a8a5a'));mo.scale.y=0.5;mo.position.set(tx,gy-0.2,tz);scene.add(mo);addCirc(tx,tz,4.6);}
   pl('tumbas_euripontidas','Las tumbas de los Euripóntidas','ΤΑΦΟΙ ΕΥΡΥΠΩΝΤΙΔΩΝ','Los reyes de la familia de Euripón, la del rey Agesilao, se entierran aquí, cerca de la Skiás y del Dromos. Los de la otra familia real, los Agíadas, tienen sus tumbas en Pitane. Cuando muere un rey, dice Heródoto (VI 58), jinetes recorren Laconia anunciándolo, y en cada casa un hombre y una mujer tienen que vestirse de luto.\n(Pausanias III 12, 8 y 14, 2.)',x0-34,z0+44);}
  // ---- las tumbas de los Agíadas, en Pitane (III 14, 2)
  {const[x,z]=sppAt(S,-250,-60,6),gy=terrainH(x,z);for(let i=0;i<2;i++){const mo=new THREE.Mesh(new THREE.SphereGeometry(5,16,8,0,TAU,0,Math.PI/2),lam('#8a8a5a'));mo.scale.y=0.5;mo.position.set(x+i*12,gy-0.2,z);scene.add(mo);addCirc(x+i*12,z,4.6);}
   pl('tumbas_agiadas','Las tumbas de los Agíadas','ΤΑΦΟΙ ΑΓΙΑΔΩΝ','En Pitane, la aldea del noroeste, se entierran los reyes de la familia de Agis: la del joven rey Agesípolis. Aquí está también, dice Pausanias, la lesche de los Crótanos, que es una de las compañías del ejército.\n(Pausanias III 14, 2.)',x+6,z+10);}
  // ---- el heroon de Licurgo (III 16, 6) y el cenotafio de Brásidas (III 14, 1)
  {const[x,z]=sppAt(S,60,10,8);temple({name:'Heroon de Licurgo',x,z,rot:Math.PI/2,W:6,L:9,nW:4,prostyle:true,colD:0.5,colH:3.6,cella:{w:5.6,l:6,door:1.8}});
   pl('licurgo','El santuario de Licurgo','ΛΥΚΟΥΡΓΟΣ','A Licurgo, el legislador que según la tradición dio a Esparta sus leyes, se le honra aquí como a un dios. Heródoto (I 65-66) cuenta que la Pitia, al verlo entrar en Delfos, dudó si llamarlo dios u hombre. Los historiadores de hoy no saben si existió ni cuándo: las leyes «de Licurgo» se fueron formando durante siglos.\n(Pausanias III 16, 6; Plutarco, Licurgo.)',x+10,z+6);}
  {const[x,z]=sppAt(S,-20,90,4),gy=terrainH(x,z);box(3,2,3,M.limestone,x,gy+1,z);addBox(x,z,3,3,0);
   pl('brasidas','El cenotafio de Brásidas','ΒΡΑΣΙΔΑΣ','Un monumento sin cuerpo a Brásidas, el general espartano que en el 424 tomó Anfípolis a los atenienses y murió defendiéndola en el 422. Allí, los de Anfípolis lo enterraron en su ágora y lo veneran como fundador. Tucídides, el historiador ateniense, fue desterrado por no llegar a tiempo de salvar la ciudad.\n(Pausanias III 14, 1; Tucídides IV 102-108 y V 6-11.)',x+5,z);}
  // ---- Afrodita armada y Afrodita Morfo (III 15, 10-11)
  {const[x,z]=sppAt(S,-10,-150,8);temple({name:'Templo de Afrodita Armada',x,z,rot:0,W:7,L:12,nW:4,prostyle:true,colD:0.55,colH:4,cella:{w:6.4,l:7.5,door:2}});
   pl('afrodita_morfo','Afrodita armada y Afrodita Morfo','ΑΦΡΟΔΙΤΗ ΕΝΟΠΛΙΟΣ','En Esparta, hasta Afrodita lleva armas: así la representan en su templo antiguo. Encima, en un segundo piso (algo raro, dice Pausanias), está Afrodita Morfo («la de la forma»), sentada, con velo y con grilletes en los pies: según unos, Tindáreo se los puso como símbolo de la fidelidad de las esposas.\n(Pausanias III 15, 10-11. Situación aproximada.)',x+10,z+4);}
  // ---- el hipódromo (lugar desconocido)
  {const[x,z]=sppAt(S,-90,330,10);const g=new THREE.RingGeometry(40,48,48,1);g.rotateX(-Math.PI/2);g.scale(2.6,1,1);const m=new THREE.Mesh(g,lam('#b8a27a'));const gy=terrainH(x,z);m.position.set(x,gy+0.08,z);scene.add(m);
   pl('hipodromo_esparta','El hipódromo','ΙΠΠΟΔΡΟΜΟΣ','Las familias ricas de Esparta crían caballos para las carreras de carros de Olimpia. La hermana del rey Agesilao, Cinisca, ganó en Olimpia con sus caballos hace unos años: es la primera mujer que lo consigue (Pausanias III 8, 1; Jenofonte, Agesilao 9, 6). Pausanias menciona un hipódromo, pero no sabemos dónde estaba: aquí, aproximado.',x,z-56);}
  // ---- el Febeo de Terapne (III 14, 9; 20, 2), junto al Menelaion
  {const mn=S.mene;const[x,z]=sppAt(S,mn.x-S.x-20,mn.z-S.z+60,6);temple({name:'Febeo',x,z,rot:-Math.PI/2,W:5,L:8,nW:4,prostyle:true,colD:0.45,colH:3.2,cella:{w:4.6,l:5,door:1.6}});
   pl('febeo','El Febeo','ΦΟΙΒΑΙΟΝ','Un santuario en Terapne, cerca del Menelaion. Aquí, la noche antes de la pelea del Platanistas, cada grupo de efebos sacrifica un cachorro a Enialio, el dios de la guerra: los espartanos creen que el perro es el animal más valiente. Luego hacen luchar a dos jabalíes: el grupo cuyo jabalí gana suele ganar también la pelea.\n(Pausanias III 14, 9-10 y 20, 2.)',x-8,z);}
  // ---- las cuatro aldeas (obai) y Amiclas
  for(const[id,name,dx,dz,txt]of[['pitane','Pitane',-200,-170,'La aldea del noroeste, la de las familias más antiguas y la de las tumbas de los reyes Agíadas. Heródoto (IX 53) habla de un «batallón de Pitane» y Tucídides (I 20) le corrige: dice que nunca existió.'],
    ['limnas','Limnas',150,-190,'«Los pantanos»: la aldea junto al Eurotas, al noreste, la del santuario de Ortia. Las excavaciones británicas de 1906-1910 encontraron aquí miles de exvotos de plomo y máscaras de terracota.'],
    ['cinosura','Cinosura',-190,170,'«La cola del perro»: la aldea del suroeste. Su nombre, igual que el de la Osa Menor, viene de una palabra antigua; no sabemos por qué la llamaron así.'],
    ['mesoa','Mesoa',110,180,'La aldea del sur, «la del medio», entre la ciudad y el Eurotas. Las cuatro aldeas, con Amiclas, forman Esparta: nunca se juntaron en una ciudad con murallas.']]){
   const[x,z]=sppAt(S,dx,dz,3);pl('oba_'+id,name,'ΩΒΑ',txt+'\n(Las cinco «obai» de Esparta: Pitane, Limnas, Cinosura, Mesoa y Amiclas; la situación de cada una es aproximada.)',x,z);}
  {const[x,z]=sppAt(S,40,560,4),gy=terrainH(x,z);box(0.5,1.6,0.5,M.limestone,x+3,gy+0.8,z);addCirc(x+3,z,0.5);
   pl('amiclas','El camino de Amiclas','ΑΜΥΚΛΑΙ','A unos cinco kilómetros al sur está Amiclas, la quinta aldea de Esparta, con el santuario de Apolo y la tumba de Jacinto, el joven amado por el dios al que mató un disco. El trono de Apolo, obra de Baticles de Magnesia, es un gran asiento de piedra lleno de relieves con una estatua de bronce de Apolo, de más de trece metros. En verano se celebran las Jacintias: tres días, el primero de luto y los otros de fiesta, con coros, carreras y un manto nuevo para Apolo, tejido por las mujeres.\n(Pausanias III 16, 2 y 18, 9 - 19, 5; Ateneo IV 139; Jenofonte, Helénicas IV 5, 11.)',x,z);}}
function sppReport(){return 'Esparta: lugares añadidos '+SPP.n;}
