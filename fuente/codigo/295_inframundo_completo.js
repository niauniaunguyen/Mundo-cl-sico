// ============================================================ EL INFRAMUNDO COMPLETO (29/11)
// El Inframundo de 255 (con la luz y las plantas de 275) era un círculo de 520 m: la orilla del Aqueronte, la puerta, los jueces,
// Asfódelos, los Elíseos, un foso del Tártaro y la casa de Hades. Aquí se abre la muralla de roca por siete pasos y alrededor se
// levanta todo lo que cuentan las fuentes, cada cosa en el sitio que le dan (o, si no lo dicen, donde tiene sentido):
//  SUR — EL CAMINO DE BAJADA: el bosque de Perséfone, de álamos negros y sauces (Odisea X 509-510), con Orfeo apoyado en un sauce,
//    Promedonte, Támiris con la lira rota, Marsias y Olimpo (Polignoto, en Pausanias X 30,6-9); la Roca Blanca, las puertas del Sol
//    y el pueblo de los sueños (Odisea XXIV 11-12); Ulises en el foso con Tiresias, Anticlea, Elpénor y Perimedes y Euríloco con los
//    carneros negros (Odisea XI; Pausanias X 29,8-10). En Roma, el vestíbulo del Orco con sus figuras y el olmo de los sueños
//    (Eneida VI 273-289) y las puertas del Sueño, de cuerno y de marfil (VI 893-898).
//  SUROESTE — EL LAGO AQUERUSIO, donde esperan las almas de la mayoría (Platón, Fedón 113a), y el Cocito, el río de los lamentos,
//    que llega a él por el lado contrario al de fuego (113c). Las heroínas de Polignoto en sus rocas (Pausanias X 29,3-30,5); en
//    Roma, los Campos del Llanto con su bosque de mirtos (Eneida VI 440-476).
//  SURESTE — EL PIRIFLEGETONTE, lago de fuego, agua hirviendo y barro (Fedón 113a-b), y el barro donde yacen los que pegaron a sus
//    padres o perjuraron, y al lado el prado de los iniciados, con mirtos y antorchas, junto al camino de la puerta (Aristófanes,
//    Ranas 145-163 y 316-459).
//  OESTE — EL PRADO DE LOS HÉROES de Polignoto (Pausanias X 30,9-31,8) y Orión cazando (Odisea XI 572-575); más allá, el prado del
//    mito de Er (Platón, República X 614b-621b): las cuatro aberturas, los jueces sentados entre ellas, las almas acampadas «como en
//    una fiesta», la columna de luz, el huso de la Necesidad con sus ocho torteras, las tres Moiras y el heraldo con los lotes; y la
//    llanura del Olvido (Lete) con el río Ameles, y, de las laminillas de oro (Hiponion, hacia el 400 a.C.), la fuente del ciprés
//    blanco y el lago de la Memoria con sus guardianes.
//  NORTE — LA CIUDAD DE HADES: muralla y puerta, la calle, el huerto de granados del palacio (Himno a Deméter 371-374), las cuadras
//    de los caballos negros de su carro (Himno a Deméter 18-19), y las casas, el ágora y los talleres de las sombras, que siguen
//    haciendo lo que hacían (Odisea XI 568-575: Minos juzga, Orión caza). Una ciudad de los muertos con foro y oficios la describe
//    Ovidio (Metamorfosis IV 443-446, del año 8 d.C.); en el modo Atenas es una reconstrucción a partir de Homero, y se dice.
//  NORESTE — LAS CASAS DE LA NOCHE, EL SUEÑO Y LA MUERTE, con Atlas sosteniendo el cielo ante ellas y el umbral de bronce donde la
//    Noche y el Día se saludan (Hesíodo, Teogonía 744-766); la casa de Estigia, techada con grandes rocas y sostenida por columnas de
//    plata (777-779), y su laguna, en una región «de color azul oscuro, como el lapislázuli» (Fedón 113b-c).
//  NOROESTE — EL TÁRTARO: el abismo cercado por un muro de bronce, con la noche «en tres capas» alrededor del cuello y las puertas de
//    bronce de Poseidón, guardadas por los Hecatónquiros (Teogonía 726-735); en Roma, la triple muralla rodeada por el Flegetonte, la
//    puerta de columnas de adamante, la torre de hierro y Tisífone (Eneida VI 548-556). Dentro: Ticio, Ixión en su rueda (Píndaro,
//    Pítica II 21-48, del 474 a.C.), Ocno trenzando la cuerda que se come la burra, el hijo que maltrató a su padre, el ladrón de templos
//    y el demonio Eurínomo sobre una piel de buitre (Polignoto, en Pausanias X 28,4-7; 29,1-2), Teseo y Pirítoo sentados (29,9).
//  ESTE — LA LLANURA ELISIA y el OCÉANO con la isla de los Bienaventurados: brisas del Océano, flores de oro, la torre de Crono y
//    Radamantis (Píndaro, Olímpica II 68-80); juegos, caballos, damas y liras, incienso en los altares (Píndaro, fr. 129); tres
//    cosechas al año (Hesíodo, Trabajos 170-173); sin nieve ni tormentas (Odisea IV 563-568).
// Todo va en pocas mallas (una por material) y las multitudes de sombras en mallas instanciadas: son unas pocas llamadas de dibujo.
const INFX={built:false,g:null,B:new Map(),anim:[],R:780,mats:{}};
// ---------- materiales y lotes (una malla por material al final)
function ixM(k){const M=INFX.mats;if(M[k])return M[k];const T=(c,t,s)=>{try{return triplanar(new THREE.MeshLambertMaterial({color:c}),PTEX[t],s);}catch(e){return lam(c);}};
  const D={piedra:()=>T('#5a5560','stone',2),roca:()=>T('#3c3840','stone',3),marmol:()=>T('#c9c4bc','marble',4),bronce:()=>new THREE.MeshPhongMaterial({color:'#8a6a3a',shininess:70,specular:'#c8a060'}),
    plata:()=>new THREE.MeshPhongMaterial({color:'#c8ccd4',shininess:90,specular:'#ffffff'}),hierro:()=>new THREE.MeshPhongMaterial({color:'#3a3c42',shininess:40}),oro:()=>new THREE.MeshPhongMaterial({color:'#c9a040',shininess:80,specular:'#ffe0a0'}),
    adobe:()=>T('#6a6470','plaster',5),madera:()=>T('#3a2c22','wood',2),teja:()=>T('#4a3a3e','tile',3),fuego:()=>new THREE.MeshBasicMaterial({color:'#ff7a2a'}),brasa:()=>new THREE.MeshPhongMaterial({color:'#5a2a18',emissive:'#a03a10'}),
    agua:()=>new THREE.MeshPhongMaterial({color:'#1d2c38',shininess:90}),azul:()=>new THREE.MeshLambertMaterial({color:'#101840'}),barro:()=>new THREE.MeshLambertMaterial({color:'#3a3026'}),
    negro:()=>new THREE.MeshBasicMaterial({color:'#050406'}),hierba:()=>T('#3a5230','grass',3.2),gris:()=>T('#55565c','gravel',3),arena:()=>T('#a89a74','ground',5),suelo:()=>T('#3a3640','ground',6),tierra:()=>T('#4a463e','ground',5),prado:()=>T('#6a6c62','grass',3),
    luz:()=>new THREE.MeshBasicMaterial({color:'#fff2c8',transparent:true,opacity:0.35,depthWrite:false}),mirto:()=>lam('#2e4a2a'),alamo:()=>lam('#1e2a22'),ciprés:()=>lam('#e8e6dc'),rosa:()=>lam('#c83a4a'),dorado:()=>lam('#e8b830')};
  return M[k]=(D[k]||(()=>lam(k)))();}
function ixPut(geo,mat,x,y,z,ry,rx,sx,sy,sz){const m=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,0)),new THREE.Vector3(sx||1,sy||1,sz||1));
  let L=INFX.B.get(mat);if(!L)INFX.B.set(mat,L=[]);L.push([geo,m]);}
const IXG={box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(0.5,0.5,1,14),cyl8:new THREE.CylinderGeometry(0.5,0.5,1,8),cone:new THREE.ConeGeometry(0.5,1,10),sph:new THREE.SphereGeometry(0.5,12,9),
  rock:new THREE.DodecahedronGeometry(0.5,1),torus:new THREE.TorusGeometry(1,0.06,6,48),disc:new THREE.CircleGeometry(0.5,40),plane:new THREE.PlaneGeometry(1,1)};
function ixB(w,h,d,x,y,z,mat,ry,col){ixPut(IXG.box,ixM(mat),x,y+h/2,z,ry,0,w,h,d);if(col)addBox(INF.X+x,INF.Z+z,w,d,ry||0,0.25);}
function ixC(r,h,x,y,z,mat,col,seg){ixPut(seg===8?IXG.cyl8:IXG.cyl,ixM(mat),x,y+h/2,z,0,0,r*2,h,r*2);if(col)addCirc(INF.X+x,INF.Z+z,r+0.2);}
function ixFloor(w,d,x,z,mat,y){ixPut(IXG.plane,ixM(mat),x,y||0.02,z,0,-Math.PI/2,w,d,1);}
function ixDisc(r,x,z,mat,y){ixPut(IXG.disc,ixM(mat),x,y||0.03,z,0,-Math.PI/2,r*2,r*2,1);}
function ixFlush(){for(const[mat,L]of INFX.B){let nv=0;const parts=L.map(([g0,m])=>{const g=(g0.index?g0.toNonIndexed():g0.clone()).applyMatrix4(m);nv+=g.attributes.position.count;return g;});
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3);let o=0;for(const g of parts){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count;g.dispose();}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.computeBoundingSphere();
    const me=new THREE.Mesh(G,mat);me.receiveShadow=true;me.castShadow=!mat.transparent&&mat.type!=='MeshBasicMaterial';INFX.g.add(me);}INFX.B.clear();}
// ---------- personas, figuras y conversaciones
function ixP(kind,cfg,x,z,a,sc,ghost,y){const g=infPerson(kind,cfg,x,z,a,sc,ghost);if(y)g.position.y+=y;return g;}
function ixT(x,z,glyph,name,sub,title,intro,topics,src,r){return infObj(x,z,()=>infTalk(glyph,name,title,intro,topics,src),name,sub,r||3.2);}
// multitudes de sombras: una figura sencilla (cuerpo, cabeza) instanciada, azulada y translúcida
function ixCrowd(pts,col,op){const b=new THREE.CylinderGeometry(0.18,0.32,1.5,8);b.translate(0,0.75,0);const h=new THREE.SphereGeometry(0.15,8,6);h.translate(0,1.68,0);
  const G=mergeGeos([[b,new THREE.Matrix4()],[h,new THREE.Matrix4()]]);const im=new THREE.InstancedMesh(G,new THREE.MeshLambertMaterial({color:col||'#9aa8c8',transparent:true,opacity:op||0.45,emissive:'#1a2638',depthWrite:false}),pts.length);
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),u=new THREE.Vector3(0,1,0);pts.forEach((p,i)=>{q.setFromAxisAngle(u,p[2]||0);m4.compose(new THREE.Vector3(p[0],p[3]||0,p[1]),q,new THREE.Vector3(1,p[4]||1,1));im.setMatrixAt(i,m4);});
  im.frustumCulled=false;im.userData.noCull=1;INFX.g.add(im);INFX.anim.push(t=>{im.position.y=0.1+Math.sin(t*0.7)*0.06;});return im;}
function ixScatter(n,cx,cz,rx,rz,f){const L=[];for(let i=0;i<n;i++){const a=Math.random()*TAU,r=Math.sqrt(Math.random());L.push(f?f(cx+Math.cos(a)*r*rx,cz+Math.sin(a)*r*rz,i):[cx+Math.cos(a)*r*rx,cz+Math.sin(a)*r*rz,Math.random()*TAU]);}return L;}
function ixGlow(x,y,z,col,s,op){const f=new THREE.Sprite(new THREE.SpriteMaterial({map:TORCH_TEX,color:col,transparent:true,opacity:op||0.6,blending:THREE.AdditiveBlending,depthWrite:false}));f.scale.set(s,s*1.4,1);f.position.set(x,y,z);INFX.g.add(f);return f;}
function ixTrees(list,trunk,crown,h,r,kind){if(kind&&typeof treesGLB==='function'){try{treesGLB(list.map(([x,z])=>({x:INF.X+x,z:INF.Z+z,y:INF.Y,kind,k:h/9*(0.85+Math.random()*0.3),collide:true})));return;}catch(e){}}for(const[x,z]of list){ixC(0.25,h*0.55,x,0,z,trunk,true,8);ixPut(IXG.sph,ixM(crown),x,h*0.75,z,0,0,r*2,h*0.7,r*2);}}
// ---------- la muralla de roca de 255: se abren los pasos
function ixOpenRing(gaps){const X=INF.X,Z=INF.Z,inGap=a=>gaps.some(g=>Math.abs(Math.atan2(Math.sin(a-g),Math.cos(a-g)))<0.13);
  for(let i=Math.floor((X-260)/CELL);i<=Math.floor((X+260)/CELL);i++)for(let j=Math.floor((Z-260)/CELL);j<=Math.floor((Z+260)/CELL);j++){const k=ck(i,j),arr=cgrid.get(k);if(!arr)continue;
    cgrid.set(k,arr.filter(o=>{if(!o.s)return true;const mx=(o.x1+o.x2)/2-X,mz=(o.z1+o.z2)/2-Z,r=Math.hypot(mx,mz);return !(r>226&&r<238&&inGap(Math.atan2(mz,mx)));}));}
  const G=scene.children.find(o=>o.isGroup&&Math.abs(o.position.x-X)<1&&Math.abs(o.position.z-Z)<1&&Math.abs(o.position.y-INF.Y)<1);
  if(G)for(const c of G.children){if(!c.isMesh||c.geometry.type!=='DodecahedronGeometry')continue;const r=Math.hypot(c.position.x,c.position.z);if(r>230&&inGap(Math.atan2(c.position.z,c.position.x)))c.visible=false;}}
// ======================================================================== la construcción
function infXBuild(){if(INFX.built||!INF.built)return;INFX.built=true;const ro=MODE==='roma',X=INF.X,Y=INF.Y,Z=INF.Z,N=infN;
  INFX.g=new THREE.Group();INFX.g.position.set(X,Y,Z+0.001);scene.add(INFX.g);
  // pasos: E, SE, S, SO, O, NO (Tártaro), N (ciudad), NE
  ixOpenRing([0,0.79,1.57,2.36,3.14,-2.21,-1.35,-0.79]);
  // suelo general y borde: acantilados en un círculo de 780 m
  addPlat(X,Z,1700,1700,0,Y);ixFloor(1700,1700,0,0,'suelo',-0.04);
  {const n=380,im=new THREE.InstancedMesh(IXG.rock,ixM('roca'),n),m4=new THREE.Matrix4(),q=new THREE.Quaternion();for(let i=0;i<n;i++){const a=Math.random()*TAU,r=260+Math.random()*480,s=0.4+Math.random()*2.6;q.setFromEuler(new THREE.Euler(Math.random(),Math.random()*6,0));m4.compose(new THREE.Vector3(Math.cos(a)*r,s*0.2,Math.sin(a)*r),q,new THREE.Vector3(s,s*0.6,s));im.setMatrixAt(i,m4);}im.frustumCulled=false;im.userData.noCull=1;INFX.g.add(im);}
  {const n=170,pts=[];for(let i=0;i<n;i++){const a=i/n*TAU,r=INFX.R+Math.random()*30,s=18+Math.random()*26;pts.push([Math.cos(a)*r,Math.sin(a)*r,s]);}
    const im=new THREE.InstancedMesh(IXG.rock,ixM('roca'),n),m4=new THREE.Matrix4(),q=new THREE.Quaternion();pts.forEach((p,i)=>{q.setFromEuler(new THREE.Euler(Math.random(),Math.random()*6,0));m4.compose(new THREE.Vector3(p[0],p[2]*0.8,p[1]),q,new THREE.Vector3(p[2],p[2]*(1.8+Math.random()*2.2),p[2]));im.setMatrixAt(i,m4);});
    im.frustumCulled=false;im.userData.noCull=1;INFX.g.add(im);for(let i=0;i<64;i++){const a=i/64*TAU,b=(i+1)/64*TAU,R=INFX.R-10;addSeg(X+Math.cos(a)*R,Z+Math.sin(a)*R,X+Math.cos(b)*R,Z+Math.sin(b)*R,1);}}
  // ====================== SUR: el camino de bajada
  {const cz=420;ixFloor(420,260,0,cz,'tierra');
    // el bosque de Perséfone: álamos negros y sauces
    const tr=[];for(let i=0;i<90;i++){const x=(Math.random()-0.5)*380,z=cz-110+Math.random()*230;if(Math.abs(x)<14)continue;tr.push([x,z]);}ixTrees(tr.filter((_,i)=>i%2),'madera','alamo',13,2.2,'cypress');ixTrees(tr.filter((_,i)=>!(i%2)),'madera','mirto',8,3.2,'olive');
    // camino
    ixFloor(14,260,0,cz,'#3a3630',0.04);
    ixT(0,cz+100,'Π','El bosque de Perséfone','álamos negros y sauces','El bosque de Perséfone','Un bosque de álamos negros y sauces que dejan caer el fruto antes de madurar: así lo describe Circe cuando manda a Ulises bajar al Hades.',[
      ['¿Por qué estos árboles?','«Los álamos negros y los sauces que pierden el fruto»: árboles de agua y de luto, sin fruto que sirva (Odisea X 509-510). Polignoto pintó aquí a Orfeo apoyado en un sauce: «el bosque de Perséfone», dice Pausanias (X 30,6).'],
      ['¿Dónde estamos?','En el borde de la tierra, junto al río Océano, en el país de los cimerios, que viven en la niebla sin que el sol los mire nunca (Odisea XI 13-19). Desde aquí se baja a la casa de Hades.']],'Odisea X 508-515 y XI 13-19; Pausanias X 30,6.',4);
    // Orfeo, Promedonte, Támiris, Marsias y Olimpo (Polignoto)
    ixC(0.35,6,-70,0,cz-10,'madera',true,8);ixPut(IXG.sph,ixM('mirto'),-70,7,cz-10,0,0,7,5,7);
    const orf=ixP('ciudadano',{chiton:'#c8bca0',himation:'#5a6a8a'},-68,cz-8,-0.6,1,true);
    ixT(-66,cz-6,'Ο','Orfeo','apoyado en un sauce','Orfeo','Sentado en una loma, Orfeo coge la lira con la mano izquierda y con la derecha toca las ramas de un sauce. Va vestido como un griego, no como un tracio.',[
      ['¿Por qué está aquí?','Bajó vivo a buscar a su mujer, Eurídice, y con su canto convenció a los dioses de abajo. La perdió por mirar atrás antes de tiempo. La versión del final triste es sobre todo de Virgilio (Geórgicas IV 453-527).'],
      ['¿Quién es el de detrás del árbol?','Promedonte, apoyado en el otro lado del sauce: según unos, un griego al que le gustaba mucho oír cantar a Orfeo; según otros, un nombre que se inventó el pintor (Pausanias X 30,7).']],'Pausanias X 30,6-8 (la pintura de Polignoto en Delfos, hacia el 450 a.C.).');
    ixP('ciudadano',{chiton:'#9a9aa8',beard:true},-74,cz-12,0.6,1,true);
    const tam=ixP('ciudadano',{chiton:'#8a8a96',beard:true,hair:'#d8d8d8'},-50,cz+14,2.4,1,true);ixB(1.2,0.1,0.6,-49,0,cz+15.5,'madera',0.4);
    ixT(-50,cz+16,'Θ','Támiris','ciego, con la lira rota','Támiris','Un hombre de pelo y barba largos, ciego, abatido. A sus pies, una lira con los brazos y las cuerdas rotos.',[
      ['¿Qué le pasó?','Presumió de cantar mejor que las Musas y lo retó a ellas. Las Musas lo dejaron ciego y le quitaron el canto (Ilíada II 594-600).']],'Ilíada II 594-600; Pausanias X 30,8.');
    ixB(3,1.6,3,-30,0,cz-28,'roca');ixP('obrero',{chiton:'#7a7a86',beard:true},-30,cz-28,0.5,1,true,1.6);ixP('ciudadano',{chiton:'#a8a8b4'},-27,cz-26,-0.6,0.85,true);
    ixT(-29,cz-24,'Μ','Marsias y Olimpo','el flautista y su discípulo','Marsias','Sentado en una roca, Marsias; a su lado, el joven Olimpo aprendiendo a tocar la flauta doble.',[
      ['¿Quién es Marsias?','Un sátiro de Frigia que retó a Apolo a ver quién tocaba mejor, él la flauta y el dios la lira. Perdió. Los frigios de Celenas decían que el río de su ciudad había sido Marsias (Pausanias X 30,9).']],'Pausanias X 30,9; Heródoto VII 26.');
    // la Roca Blanca, las puertas del Sol y el pueblo de los sueños
    ixPut(IXG.rock,ixM('marmol'),60,7,cz+60,0.4,0,22,16,18);addCirc(X+60,Z+cz+60,10);
    ixT(48,cz+52,'Λ','La Roca Blanca','Leucas','La Roca Blanca','Una peña blanca que brilla en la oscuridad. Por aquí pasan las almas que Hermes lleva de la mano.',[
      ['¿Qué camino es este?','Cuando Hermes baja las almas de los pretendientes de Penélope, pasan por las corrientes del Océano, por la Roca Blanca, por las puertas del Sol y por el pueblo de los Sueños, y llegan al prado de asfódelos (Odisea XXIV 9-14).']],'Odisea XXIV 1-14.');
    ixB(2.5,14,2.5,95,0,cz+20,'oro',0,true);ixB(2.5,14,2.5,105,0,cz+20,'oro',0,true);ixB(14,2,3,100,14,cz+20,'oro');ixGlow(100,8,cz+20,'#ffd890',12,0.5);
    ixT(100,cz+24,'Ἥ','Las puertas del Sol','por donde se pone','Las puertas del Sol','Un pórtico dorado, apagado. Por aquí pasa el Sol cuando se pone y se hunde en el Océano.',[['¿Y detrás?','El pueblo de los Sueños: casas bajas, envueltas en bruma, de donde salen los sueños hacia los que duermen arriba (Odisea XXIV 12).']],'Odisea XXIV 11-12.');
    for(let i=0;i<14;i++){const x=120+(i%5)*12,z=cz+(Math.floor(i/5))*14-10;ixB(7,4,6,x,0,z,'adobe',0.1*(i%3));}
    ixCrowd(ixScatter(26,145,cz,40,30),'#c8b8e8',0.25);
    // Ulises en el foso
    {const ux=0,uz=cz-70;ixDisc(2.2,ux,uz,'negro',0.05);ixP('hoplita',{chiton:'#6a5a4a',beard:true},ux-3,uz,1.6,1);ixP('ciudadano',{chiton:'#b0b0b8',himation:'#6a6a7a',beard:true,staff:true},ux+4,uz-1,-1.5,1,true);
      ixP('mujer',{chiton:'#a8a8b8'},ux+6,uz+4,-2,1,true);ixP('obrero',{chiton:'#8a8a90'},ux-7,uz+5,0.8,1,true);
      ixP('hoplita',{chiton:'#5a4a3a'},ux-10,uz-6,0.3,1);ixP('hoplita',{chiton:'#4a3a2a'},ux-12,uz-3,0.5,1);
      for(let i=0;i<2;i++){ixPut(IXG.sph,ixM('#141214'),ux-11+i*2,0.8,uz-9,0,0,1.6,1.1,0.9);}
      ixT(ux,uz+3,'Ο','Ulises en el foso','con la espada sobre la sangre','Ulises','Ulises, agachado, tiene la espada sobre un foso lleno de sangre de dos carneros negros. Las sombras se acercan a beber; él las aparta hasta que llega el adivino.',[
        ['¿Qué hace?','Circe le dijo que cavara un foso de un codo, vertiera miel, vino y agua, y degollara un carnero y una oveja negros: las sombras beben la sangre y así pueden hablar (Odisea X 516-540; XI 23-50). Ulises no baja al Hades: llama a los muertos desde el borde.'],
        ['¿Quiénes están con él?','Tiresias, el adivino, que avanza hacia el foso; Anticlea, su madre, en una roca; Elpénor, el compañero que se mató al caer de un tejado, con una estera en lugar de ropa; y detrás, Perimedes y Euríloco con los carneros negros (Pausanias X 29,8 y 28,7).'],
        ['¿Qué le dice Tiresias?','Que volverá a Ítaca solo y tarde, que no toque las vacas del Sol, y que un día tendrá que caminar tierra adentro con un remo al hombro hasta que alguien lo confunda con un bieldo (Odisea XI 100-137).']],'Odisea X-XI; Pausanias X 28,7 y 29,8.',4);}
    // en Roma: el vestíbulo del Orco y las puertas del Sueño
    if(ro){ixC(0.6,10,30,0,cz+80,'madera',true,8);ixPut(IXG.sph,ixM('alamo'),30,12,cz+80,0,0,16,10,16);
      const per=['el Llanto','las Preocupaciones','las Enfermedades','la Vejez','el Miedo','el Hambre','la Pobreza','la Muerte','la Fatiga','el Sueño','la Guerra','la Discordia'];
      per.forEach((n,i)=>ixP(i%2?'mujer':'ciudadano',{chiton:'#4a4652'},-40+i*7,cz+70+(i%2)*4,Math.PI,1,true));
      ixT(30,cz+76,'V','El vestíbulo del Orco','el olmo de los sueños','El vestíbulo','En la entrada, el Llanto, las Preocupaciones, las Enfermedades, la Vejez, el Miedo, el Hambre, la Pobreza, la Muerte, la Fatiga, el Sueño, la Guerra y la Discordia con el pelo de serpientes. En medio, un olmo enorme: en sus hojas se pegan los sueños vanos.',[
        ['¿Y los monstruos?','En las puertas acampan los Centauros, las Escilas, Briareo, la Hidra de Lerna, la Quimera, las Gorgonas, las Harpías y Gerión: Eneas saca la espada y la Sibila le dice que son sombras sin cuerpo (Eneida VI 285-294).']],'Virgilio, Eneida VI 273-294 (del 19 a.C.).',4);
      ixB(3,12,3,-110,0,cz+40,'#d8ccb0',0,true);ixB(3,12,3,-96,0,cz+40,'#f2ead8',0,true);
      ixT(-103,cz+44,'S','Las puertas del Sueño','de cuerno y de marfil','Las puertas del Sueño','Dos puertas: una de cuerno, por donde salen los sueños verdaderos, y otra de marfil, por donde salen los falsos. Anquises despidió a Eneas por la de marfil.',[['¿Por qué por la falsa?','Es uno de los enigmas más discutidos de la Eneida (VI 893-898); ya lo era en la Antigüedad.']],'Eneida VI 893-898; Odisea XIX 562-567 (las dos puertas ya están en Homero).');}}
  // ====================== SUROESTE: el lago Aquerusio y el Cocito
  {const cx=-420,cz=360;ixDisc(170,cx,cz,'agua',0.05);for(let i=0;i<48;i++){const a=i/48*TAU,b=(i+1)/48*TAU;addSeg(X+cx+Math.cos(a)*168,Z+cz+Math.sin(a)*168,X+cx+Math.cos(b)*168,Z+cz+Math.sin(b)*168,0.4);}
    ixCrowd(ixScatter(150,cx,cz,200,200,(x,z)=>{const a=Math.atan2(z-cz,x-cx),r=176+Math.random()*30;return [cx+Math.cos(a)*r,cz+Math.sin(a)*r,a+Math.PI];}),'#9aa8c8',0.45);
    for(let i=0;i<40;i++){const a=Math.random()*TAU,r=150+Math.random()*16;ixC(0.06,1.6+Math.random(),cx+Math.cos(a)*r,0,cz+Math.sin(a)*r,'#4a5a3a');}
    ixT(cx+170,cz-60,'Α','El lago Aquerusio','donde esperan las almas','El lago Aquerusio','Un lago inmenso y quieto. En sus orillas esperan miles de sombras, sentadas, sin prisa.',[
      ['¿Qué esperan?','Según el Fedón de Platón (113a), aquí van las almas de la mayoría, los que no fueron ni muy buenos ni muy malos: esperan el tiempo que les toca, se purifican y luego vuelven a nacer.'],
      ['¿Y los que hicieron cosas graves?','Los que mataron en un arrebato y se arrepintieron pasan un año en el Tártaro; luego el Cocito o el Piriflegetonte los trae hasta este lago, donde llaman a gritos a sus víctimas para que los perdonen. Si los perdonan, salen; si no, vuelven al Tártaro (Fedón 114a-b).']],'Platón, Fedón 112e-114b (hacia el 385 a.C.).',5);
    // el Cocito: río negro con sombras que lloran, que entra al lago
    for(let i=0;i<10;i++){const x=cx+130+i*26,z=cz-170-i*14;ixFloor(30,12,x,z,'#141c26',0.06);}
    ixCrowd(ixScatter(30,cx+230,cz-230,70,30),'#7a88a8',0.4);
    ixT(cx+200,cz-215,'Κ','El Cocito','el río de los lamentos','El Cocito','Un río negro y lento. Por la orilla, sombras que lloran sin consuelo.',[['¿Por qué ese nombre?','Kokytós viene de kokýō, «gemir, lamentarse». En la Odisea es un brazo de la Estigia que se une al Aqueronte junto a una roca (X 513-515); en el Fedón da vueltas a la tierra y cae al Tártaro frente al río de fuego (113c).']],'Odisea X 513-515; Fedón 113c.');
    // las heroínas (Polignoto) o los Campos del Llanto (Roma)
    const hx=cx+40,hz=cz-230;for(const[dx,dz,s]of[[0,0,3],[8,4,2.4],[-7,6,2.6],[14,-4,2.2],[-12,-6,2.8],[4,-10,2.4]])ixPut(IXG.rock,ixM('roca'),hx+dx,s*0.4,hz+dz,dx,0,s,s*0.8,s);
    if(!ro){const HER=[['Ariadna',0,0],['Fedra',6,-6],['Cloris',-6,6],['Tía',-8,8],['Procris',-12,4],['Clímene',-14,8],['Mégara',10,6],['Erífila',4,10],['Calisto',16,-2]];
      HER.forEach(([n,dx,dz],i)=>ixP('mujer',{chiton:['#a8a0b8','#b8a8a0','#9aa8b0'][i%3]},hx+dx,hz+dz,i,1,true,1.2));
      ixC(0.06,4,hx+6,0,hz-8,'madera');ixC(0.06,4,hx+7.4,0,hz-8,'madera');
      ixT(hx,hz+4,'Η','Las heroínas','en sus rocas','Las heroínas de Polignoto','En unas rocas, mujeres de los mitos: Ariadna mira a su hermana Fedra, que se columpia agarrada a las dos cuerdas; Cloris apoyada en las rodillas de Tía; Procris; Clímene de espaldas; Mégara; Erífila con el collar escondido en el vestido; Calisto sobre una piel de oso.',[
        ['¿Por qué un columpio?','El pintor lo hizo con gracia, dice Pausanias, pero el gesto deja adivinar cómo murió Fedra, ahorcada (X 29,3).'],
        ['¿Y el collar de Erífila?','Erífila convenció a su marido Anfiarao para ir a la guerra contra Tebas, donde sabía que moriría, a cambio de un collar. Su hijo la mató por ello (Pausanias X 29,7; Odisea XI 326-327).']],'Pausanias X 29,3-7 y 31,10; Odisea XI 225-332.',4);}
    else{const my=[];for(let i=0;i<40;i++)my.push([hx-40+Math.random()*80,hz-30+Math.random()*60]);ixTrees(my,'madera','mirto',5,2.2,'olive');
      ['Dido','Fedra','Procris','Erífila','Evadne','Pasífae','Laodamía'].forEach((n,i)=>ixP('mujer',{chiton:'#a0a0b0'},hx-20+i*6,hz+(i%2)*6,i,1,true));
      ixT(hx,hz,'L','Los Campos del Llanto','el bosque de mirtos','Los Campos del Llanto','Senderos escondidos en un bosque de mirtos: aquí vagan los que murieron por amor. Entre ellas, Dido, que no quiso mirar a Eneas.',[['¿Quiénes son?','Fedra, Procris, Erífila, Evadne, Pasífae, Laodamía y Dido, la reina de Cartago, que se dio muerte cuando Eneas la abandonó; aquí le vuelve la cara y se va con su primer marido, Siqueo (Eneida VI 440-476).']],'Virgilio, Eneida VI 440-476.',4);}}
  // ====================== SURESTE: el Piriflegetonte, el barro y el prado de los iniciados
  {const cx=430,cz=360;ixDisc(150,cx,cz,'brasa',0.06);for(let i=0;i<44;i++){const a=i/44*TAU,b=(i+1)/44*TAU;addSeg(X+cx+Math.cos(a)*148,Z+cz+Math.sin(a)*148,X+cx+Math.cos(b)*148,Z+cz+Math.sin(b)*148,0.4);}
    const jets=[];for(let i=0;i<24;i++){const a=Math.random()*TAU,r=Math.random()*130;jets.push(ixGlow(cx+Math.cos(a)*r,3,cz+Math.sin(a)*r,'#ff6a20',6+Math.random()*6,0.7));}
    INFX.anim.push(t=>{jets.forEach((j,i)=>{const k=0.5+0.5*Math.sin(t*(1.3+i*0.07)+i);j.scale.set(4+k*6,6+k*12,1);j.position.y=3+k*5;});});
    INFX.fireLight=new THREE.PointLight('#ff6a2a',1.4,260,1.4);INFX.fireLight.position.set(cx,30,cz);INFX.g.add(INFX.fireLight);
    ixT(cx-150,cz-40,'Π','El Piriflegetonte','el lago de fuego','El Piriflegetonte','Un lago que hierve: agua, barro y fuego a la vez. De vez en cuando sale un chorro de llamas.',[
      ['¿Qué es?','El río «que arde como el fuego». En el Fedón (113a-b) desemboca en un lugar inmenso lleno de fuego y forma un lago más grande que nuestro mar, hirviendo de agua y de barro; Platón dice que los volcanes son chorros suyos que salen a la superficie.'],
      ['¿Para quién es?','Por él salen del Tártaro, al cabo de un año, los que pegaron a su padre o a su madre en un arrebato y se arrepintieron (Fedón 114a).']],'Platón, Fedón 113a-b y 114a; Odisea X 513.',5);
    // el barro de las Ranas
    const bx=cx-170,bz=cz+140;ixDisc(45,bx,bz,'barro',0.05);for(let i=0;i<8;i++)ixP('obrero',{chiton:'#4a4038'},bx+(Math.random()-0.5)*60,bz+(Math.random()-0.5)*60,Math.random()*6,1,false,-0.9);
    ixT(bx,bz-46,'Β','El barro','donde yacen los malvados','El barro','Un cenagal maloliente. Hundidos hasta la cintura, unos hombres gimen.',[
      ['¿Quiénes son?','En las Ranas de Aristófanes (405 a.C.), Heracles le cuenta a Dioniso el camino: tras el lago, «mucho barro y estiércol que no se acaba», y allí, hundidos, el que faltó a un huésped, el que pegó a su madre o le dio un bofetón a su padre, y el que juró en falso (145-151).']],'Aristófanes, Ranas 137-163.',4);
    // el prado de los iniciados
    const mx=cx-60,mz=cz+250;ixFloor(140,90,mx,mz,'hierba',0.05);const my=[];for(let i=0;i<34;i++)my.push([mx-65+Math.random()*130,mz-40+Math.random()*80]);ixTrees(my,'madera','mirto',4.5,2,'olive');
    const torches=[];for(let i=0;i<16;i++){const a=i/16*TAU,x=mx+Math.cos(a)*18,z=mz+Math.sin(a)*12;const p=ixP(i%2?'mujer':'ciudadano',{chiton:'#f0e6c8',himation:'#c8a050'},x,z,a+Math.PI/2,1);torches.push(ixGlow(x+0.4,2.4,z,'#ffb050',1.8,0.9));}
    INFX.anim.push(t=>{torches.forEach((g,i)=>{g.material.opacity=0.7+0.25*Math.sin(t*9+i*1.7);});});
    ixT(mx,mz+16,'Ι','Los iniciados','el coro de los mistas','Los iniciados','Hombres y mujeres coronados de mirto bailan en corro con antorchas y cantan a Yaco. Aquí hay luz «como la del sol».',[
      ['¿Quiénes son?','Los iniciados en los Misterios de Eleusis. En las Ranas, Heracles anuncia a Dioniso que después del barro oirá flautas, verá una luz hermosísima y bosques de mirto con coros de hombres y mujeres que aplauden: son los iniciados, que viven junto a la puerta de Plutón (154-163). Luego aparecen cantando a Yaco con antorchas (316-459).'],
      ['¿Por qué tienen suerte?','«Para nosotros solos hay sol y luz alegre», cantan: los que se iniciaron y vivieron con piedad (Ranas 454-459). El Himno a Deméter (480-482) ya promete mejor suerte a los iniciados.']],'Aristófanes, Ranas 154-163 y 316-459; Himno homérico a Deméter 480-482.',5);}
  // ====================== OESTE: el prado de los héroes, el prado de Er, la llanura del Olvido
  {const cx=-360,cz=-30;ixFloor(200,240,cx,cz,'prado');
    const H=[['Agamenón','ciudadano',{chiton:'#5a3a3a',himation:'#3a2a4a',beard:true,staff:true},-20,-20],['Aquiles','hoplita',{chiton:'#6a6a7a'},-8,-14],['Patroclo','hoplita',{chiton:'#6a6a7a'},-2,-12],['Antíloco','hoplita',{chiton:'#5a5a6a'},-14,-26],
      ['Protesilao','hoplita',{chiton:'#5a5a6a'},-12,-8],['Palamedes','ciudadano',{chiton:'#6a6a78'},14,-20],['Tersites','obrero',{chiton:'#5a5048',beard:true},18,-18],['Áyax de Salamina','hoplita',{chiton:'#5a5a6a',beard:true},16,-24],
      ['Áyax de Oileo','hoplita',{chiton:'#4a5a6a',beard:true},22,-22],['Meleagro','hoplita',{chiton:'#5a5a6a',beard:true},20,-32],['Héctor','hoplita',{chiton:'#6a4a3a',beard:true},-18,12],['Memnón','ciudadano',{chiton:'#3a3a5a',himation:'#6a5a2a',beard:true},-8,16],
      ['Sarpedón','hoplita',{chiton:'#5a3a3a',beard:true},-2,18],['Paris','ciudadano',{chiton:'#7a4a6a'},8,16],['Pentesilea','mujer',{chiton:'#6a5a3a'},14,20]];
    H.forEach(([n,k,c,dx,dz],i)=>ixP(k,c,cx+dx,cz+dz,i*0.7,1,true));ixB(1.4,0.8,1,cx+16,0,cz-21,'madera');
    ixT(cx,cz-20,'Η','Los héroes de Troya','en el prado','Los héroes de Troya','En grupos, como en la pintura de Polignoto: Agamenón apoyado en el cetro, Aquiles con Patroclo y Antíloco, Protesilao que mira a Aquiles; Palamedes y Tersites jugando a los dados con los dos Áyax mirando, y Meleagro algo más arriba.',[
      ['¿Por qué juegan a los dados?','Los dados los inventó Palamedes, según la tradición. Polignoto juntó a propósito a los enemigos de Ulises: Palamedes, al que Ulises y Diomedes ahogaron; Tersites, al que Ulises pegó; y Áyax de Oileo, al que Ulises quería apedrear (Pausanias X 31,1-2).'],
      ['¿Por qué Áyax tiene ese color?','Polignoto lo pintó con la piel como la de un náufrago, con la sal todavía encima: murió en el mar (Pausanias X 31,1; Odisea IV 499-511).']],'Pausanias X 30,3-31,4.',5);
    ixT(cx-6,cz+18,'Ἕ','Héctor, Memnón y Sarpedón','los vencidos','Los que lucharon por Troya','Héctor, sentado, se abraza la rodilla con las dos manos; Memnón, con un manto bordado de pájaros, pone la mano en el hombro de Sarpedón, que esconde la cara. Paris da palmadas como un patán para llamar a Pentesilea, que lo mira con desprecio.',[
      ['¿Qué pájaros?','Los «memnónides»: dicen los del Helesponto que cada año van a la tumba de Memnón, la barren y la riegan con el agua del río Esepo de sus alas mojadas (Pausanias X 31,6).'],['¿Quién es Pentesilea?','La reina de las amazonas: lleva un arco escita y una piel de leopardo sobre los hombros (Pausanias X 31,8).']],'Pausanias X 31,5-8.',5);
    ixP('hoplita',{chiton:'#4a4a5a',beard:true},cx+60,cz+60,0.8,1.25,true);
    ixT(cx+60,cz+64,'Ω','Orión','cazando','Orión','Un gigante cazador recorre el prado con una maza de bronce, persiguiendo fieras que mató en vida.',[['¿Sigue cazando?','Ulises lo ve en el prado de asfódelos, persiguiendo con una maza de bronce las fieras que había matado en los montes (Odisea XI 572-575). Los muertos siguen haciendo lo que hacían.']],'Odisea XI 572-575.');
    // el prado de Er
    const ex=-560,ez=-30;ixFloor(260,300,ex,ez,'hierba',0.04);
    for(const[dx,dz]of[[-40,-60],[-40,60]]){ixDisc(10,ex+dx,ez+dz,'negro',0.06);ixGlow(ex+dx,1,ez+dz,'#ff5a2a',14,0.4);}
    for(const[dx,dz]of[[40,-60],[40,60]]){ixPut(IXG.cyl,ixM('luz'),ex+dx,40,ez+dz,0,0,14,80,14);}
    for(let i=0;i<4;i++){ixB(3,1.2,2,ex+(i-1.5)*5,0,ez,'piedra');ixP('ciudadano',{chiton:'#2a2630',himation:'#4a3a5a',beard:true},ex+(i-1.5)*5,ez,-Math.PI/2,1,false,1.2);}
    ixCrowd(ixScatter(120,ex,ez,110,130),'#b8c0d8',0.4);for(let i=0;i<10;i++){const x=ex-90+Math.random()*180,z=ez-120+Math.random()*240;ixPut(IXG.cone,ixM('#5a5a6a'),x,1.4,z,0,0,4,2.8,4);}
    ixT(ex+8,ez,'Ε','El prado de Er','las cuatro aberturas','El prado de Er','Un prado enorme. En la tierra se abren dos bocas, y enfrente, en el cielo, otras dos. Entre ellas se sientan los jueces. Por una de las de la tierra bajan los injustos; por una del cielo suben los justos; por las otras dos vuelven las almas, sucias de polvo unas y limpias otras, y acampan en el prado como si fuera una fiesta.',[
      ['¿Quién era Er?','Un guerrero de Panfilia que murió en una batalla; a los doce días, en la pira, revivió y contó lo que había visto. Es el mito con el que Platón termina la República (X 614b-621b), escrita hacia el 375 a.C.'],
      ['¿Cuánto dura el viaje?','Mil años, bajo tierra o en el cielo; cada falta se paga diez veces. Luego las almas pasan siete días en el prado, y al octavo se ponen en camino (615a-616b).']],'Platón, República X 614b-616b.',5);
    // la columna de luz y el huso de la Necesidad
    const sx=-640,sz=-210;ixPut(IXG.cyl,ixM('luz'),sx,120,sz,0,0,10,240,10);const sp=new THREE.Group();sp.position.set(sx,22,sz);INFX.g.add(sp);
    const wc=['#e8e0c8','#d8c070','#c8582a','#e0c860','#f0f0e8','#d8a040','#e8e8f0','#c0c8d8'];for(let i=0;i<8;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(3+i*2.4,0.35,6,64),new THREE.MeshPhongMaterial({color:wc[i],shininess:60,emissive:'#202020'}));r.rotation.x=Math.PI/2;sp.add(r);INFX.anim.push(t=>{r.rotation.z=t*(0.05+i*0.012)*(i===0?1:-1);});}
    const ax=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.4,44,8),ixM('hierro'));sp.add(ax);
    for(const[n,a]of[['Láquesis',0],['Cloto',2.09],['Átropo',4.19]]){const x=sx+Math.cos(a)*30,z=sz+Math.sin(a)*30;ixB(3,3,3,x,0,z,'marmol');ixP('mujer',{chiton:'#f2ece0',himation:'#8a7a9a'},x,z,a+Math.PI,1.3,false,3);}
    ixP('ciudadano',{chiton:'#d8d0c0',himation:'#6a5a8a',beard:true},sx+12,sz+38,Math.PI,1);for(let i=0;i<30;i++)ixB(0.6,0.05,0.4,sx-12+Math.random()*24,0.05,sz+44+Math.random()*12,'#d8c8a0',Math.random()*3);
    ixT(sx,sz+34,'Α','El huso de la Necesidad','y las tres Moiras','El huso de la Necesidad','Una columna de luz recta atraviesa el cielo y la tierra, más brillante que el arco iris. Del centro cuelga un huso enorme con ocho torteras metidas una dentro de otra, de colores distintos, que giran. Alrededor, en tronos, las tres Moiras, hijas de la Necesidad, vestidas de blanco.',[
      ['¿Qué significa?','Es el cielo visto por Platón: las ocho torteras son las esferas de las estrellas fijas, el Sol, la Luna y los planetas. Sobre cada círculo canta una Sirena, una nota cada una, y todas juntas hacen una sola armonía (República X 616b-617c).'],
      ['¿Qué hacen las Moiras?','Láquesis canta lo pasado, Cloto lo presente y Átropo lo por venir. Un heraldo toma de las rodillas de Láquesis los lotes y los modelos de vida, los esparce por el suelo y cada alma elige su vida siguiente: «la culpa es de quien elige; el dios no tiene culpa» (617c-e).'],
      ['¿Qué eligieron los famosos?','Orfeo eligió ser cisne; Áyax, león; Agamenón, águila; Atalanta, ser atleta; y Ulises, ya curado de ambición, buscó mucho tiempo la vida tranquila de un hombre sin cargos, y la encontró tirada en un rincón (620a-d).']],'Platón, República X 616b-620d.',6);
    // la llanura del Olvido y el río Ameles; las fuentes de las laminillas de oro
    const lx=-560,lz=-330;ixFloor(260,180,lx,lz,'arena',0.05);ixFloor(12,180,lx+60,lz,'agua',0.07);
    ixT(lx,lz,'Λ','La llanura del Olvido','y el río Ameles','La llanura del Olvido','Una llanura seca y ardiente, sin un árbol ni una planta. La cruza un río cuya agua no se puede guardar en ninguna vasija.',[
      ['¿Qué pasa aquí?','Las almas, después de elegir vida, llegan a esta llanura del Lete y acampan junto al río Ameles, «el Despreocupado». Todas tienen que beber una medida; las que no son prudentes beben más. Al beber, olvidan todo. A medianoche, un trueno y un terremoto las lanzan arriba, a nacer, como estrellas fugaces (República X 621a-b).']],'Platón, República X 621a-b.',5);
    ixC(0.7,9,lx-90,0,lz+40,'ciprés',true,8);ixPut(IXG.cone,ixM('ciprés'),lx-90,13,lz+40,0,0,4,12,4);ixDisc(3,lx-86,lz+44,'agua',0.08);
    ixDisc(16,lx-60,lz-60,'#2a4a6a',0.08);for(const d of[-5,5])ixP('hoplita',{chiton:'#2a2a3a'},lx-60+d,lz-42,Math.PI,1.1);
    ixT(lx-88,lz+46,'Μ','Las dos fuentes','del ciprés blanco y de la Memoria','Las dos fuentes','Junto a un ciprés blanco brota una fuente; más allá, un lago de agua fresca con dos guardianes delante.',[
      ['¿De cuál bebo?','De la del ciprés no: es la del olvido, donde beben las almas que bajan. Hay que seguir hasta el lago de Mnemósine, la Memoria, y decir a los guardianes: «Soy hija de la Tierra y del Cielo estrellado; tengo sed, dadme de beber». Así lo enseña una laminilla de oro enterrada con una iniciada en Hiponion, en el sur de Italia, hacia el 400 a.C.'],
      ['¿Qué son las laminillas?','Hojas de oro finísimas, dobladas, que algunos iniciados (órficos o báquicos) llevaban a la tumba con instrucciones para el camino. Unas ponen la fuente a la derecha y otras a la izquierda: la de Petelia (siglo IV-III a.C.) la pone a la izquierda.']],'Laminillas de oro de Hiponion (c. 400 a.C.) y Petelia (s. IV-III a.C.), ed. Bernabé y Graf-Johnston.',5);}
  // ====================== NORTE: la ciudad de Hades
  {const cx=60,cz=-470,W=300,D=300;
    for(const[x0,z0,x1,z1]of[[cx-W/2,cz+D/2,cx-14,cz+D/2],[cx+14,cz+D/2,cx+W/2,cz+D/2],[cx-W/2,cz-D/2,cx+W/2,cz-D/2],[cx-W/2,cz-D/2,cx-W/2,cz+D/2],[cx+W/2,cz-D/2,cx+W/2,cz+D/2]]){const L=Math.hypot(x1-x0,z1-z0),a=-Math.atan2(z1-z0,x1-x0);ixB(L,12,3,(x0+x1)/2,0,(z0+z1)/2,'piedra',a);addSeg(X+x0,Z+z0,X+x1,Z+z1,1.6);}
    for(const s of[-1,1]){ixB(8,18,8,cx+s*18,0,cz+D/2,'piedra',0,true);}ixB(28,4,8,cx,18,cz+D/2,'piedra');for(const s2 of[-1,1])ixB(11,15,0.6,cx+s2*15,0,cz+D/2-8,'bronce',s2*1.35);
    ixT(cx,cz+D/2+6,'Π','La puerta de la ciudad',ro?'la ciudad de Dite':'de anchas puertas',ro?'La ciudad de Dite':'La casa de Hades','Una muralla negra con una puerta de bronce abierta de par en par. Hades «de anchas puertas»: todos entran.',[
      ['¿Una ciudad?','Homero llama a Hades «el de las anchas puertas» y habla de su «casa» de techos altos (Ilíada XXIII 74; Odisea X 512). Ovidio, en el año 8 d.C., imagina una ciudad con mil entradas, un foro y la casa del tirano, donde las sombras hacen sus oficios como en vida (Metamorfosis IV 432-446).'+(ro?'':' En el modo Atenas, la ciudad es una reconstrucción hecha con esas pistas.')],
      ['¿Y la muralla?',ro?'Virgilio describe las murallas de Dite levantadas por los Cíclopes, con un arco enfrente donde Eneas deja la rama de oro para Proserpina (Eneida VI 630-636).':'Hesíodo pone una muralla y unas puertas de bronce alrededor del Tártaro, no de la ciudad (Teogonía 726-733); la muralla de la ciudad es una suposición.']],'Ilíada XXIII 71-74; Odisea X 512; Ovidio, Metamorfosis IV 432-446; Eneida VI 630-636.',5);
    // la calle principal y las casas
    ixFloor(14,D,cx,cz,'gris',0.05);
    for(let r=0;r<6;r++)for(const s of[-1,1]){const z=cz+D/2-30-r*36,x=cx+s*30;ixB(26,7,24,x,0,z,'adobe',0,true);ixB(28,0.6,26,x,7,z,'teja');ixB(2,3.2,0.3,x-s*13,0,z,'negro');}
    for(let r=0;r<4;r++)for(const s of[-1,1]){const z=cz+D/2-40-r*50,x=cx+s*95;ixB(40,6,30,x,0,z,'adobe',0,true);ixB(42,0.6,32,x,6,z,'teja');}
    ixCrowd(ixScatter(80,cx,cz+30,40,120),'#a8b0c8',0.45);
    // el ágora de las sombras: pórtico, talleres
    const ax=cx-60,az=cz-10;ixFloor(60,60,ax,az,'gris',0.06);for(let i=0;i<10;i++)ixC(0.5,6,ax-27+i*6,0,az-28,'piedra',true,8);ixB(60,0.8,6,ax,6,az-28,'piedra');ixB(60,6,1,ax,0,az-31,'piedra',0,true);
    const job=[['obrero',{chiton:'#6a6a76'},ax-20,az],['obrero',{chiton:'#6a6a76'},ax-10,az+6],['mujer',{chiton:'#8a8a98'},ax+6,az-4],['ciudadano',{chiton:'#7a7a86',beard:true},ax+16,az+4],['ciudadano',{chiton:'#7a7a86',beard:true},ax+18,az+6]];
    job.forEach(([k,c,x,z],i)=>ixP(k,c,x,z,i,1,true));ixB(2,0.9,1,ax-20,0,az+1.5,'madera');ixC(0.5,0.9,ax-10,0,az+7.5,'#8a6a4a');ixB(1.4,1.6,0.3,ax+6,0,az-5.5,'madera');
    ixT(ax,az+10,'Α',ro?'El foro de las sombras':'El ágora de las sombras','oficios sin fin',ro?'El foro de las sombras':'El ágora de las sombras','Bajo un pórtico, sombras que trabajan: un herrero golpea sin chispas, un alfarero hace girar un torno sin barro, una mujer teje en un telar vacío, dos viejos discuten un pleito sin final.',[
      ['¿Por qué trabajan?','Los muertos de Homero siguen con lo que hacían: Minos juzga, Orión caza, Heracles tiene el arco tensado (Odisea XI 568-608). Ovidio va más allá y dice que unas sombras frecuentan el foro, otras la casa del rey, y otras imitan sus oficios de antes (Metamorfosis IV 443-446).'],
      ['¿Se puede comprar algo?','Nada: aquí no hay comercio. Los muertos solo tienen lo que se llevaron a la tumba, y las ofrendas que les dejan los suyos en los aniversarios.']],'Odisea XI 568-608; Ovidio, Metamorfosis IV 443-446.',5);
    // Minos juzgando (Odisea XI 568-571)
    ixB(4,2,4,cx+60,0,cz-10,'marmol');ixP('ciudadano',{chiton:'#2a2630',himation:'#4a3a5a',beard:true,staff:true},cx+60,cz-10,Math.PI,1.05,false,2);ixCrowd(ixScatter(24,cx+60,cz+8,14,8),'#a0a8c0',0.45);
    ixT(cx+60,cz-4,'Μ','Minos','con el cetro de oro','Minos','Sentado, con un cetro de oro, Minos dicta sentencias; los muertos le preguntan por sus pleitos, de pie y sentados alrededor.',[['¿No era juez de las almas?','En la Odisea (XI 568-571) Minos juzga los pleitos entre los muertos, como un rey en su ciudad. Platón lo convierte, con Radamantis y Éaco, en el juez que decide adónde va cada alma (Gorgias 523e-524a).']],'Odisea XI 568-571; Gorgias 523e-524a.');
    // el huerto de granados y las cuadras
    const gx=cx+90,gz=cz+80;const gr=[];for(let i=0;i<24;i++)gr.push([gx-30+(i%6)*12,gz-20+Math.floor(i/6)*12]);ixTrees(gr,'madera','#2e4a2a',5,2.2,'olive');for(let i=0;i<70;i++){const t=gr[i%gr.length];ixPut(IXG.sph,ixM('#b8283a'),t[0]+(Math.random()-0.5)*3,3.2+Math.random()*1.5,t[1]+(Math.random()-0.5)*3,0,0,0.4,0.4,0.4);}
    ixP('obrero',{chiton:'#4a4040'},gx+34,gz,Math.PI/2,1);
    ixT(gx,gz+28,'Ῥ','El huerto de granados','de la casa de Hades','El huerto de granados','Granados cargados de frutos rojos, en filas. Un jardinero viejo te mira de reojo.',[
      ['¿Por qué granados?','Antes de dejarla volver con su madre, Hades le dio a Perséfone un grano de granada, «dulce como la miel», para que tuviera que volver cada año (Himno a Deméter 371-374).'],
      ['¿Quién es el jardinero?','Ascálafo, que contó que la había visto comer: por chivato, Deméter lo convirtió en búho. La historia está en Ovidio (Metamorfosis V 533-550) y en Apolodoro (Biblioteca I 5,3), ya de época romana'+(ro?'.':'; en el 386 a.C. es una versión que aún no estaba escrita.')]],'Himno homérico a Deméter 371-374; Ovidio, Met. V 533-550; Apolodoro I 5,3.',4);
    const sx2=cx-100,sz2=cz+80;ixB(40,5,14,sx2,0,sz2,'madera',0,true);ixB(42,0.6,16,sx2,5,sz2,'teja');
    for(let i=0;i<4;i++)ixPut(IXG.sph,ixM('#0e0c0e'),sx2-14+i*9,1.6,sz2+9,0,0,1.2,1.4,2.6);ixB(3,1.4,4,sx2+24,0,sz2+10,'oro');for(const d of[-1,1])ixC(0.9,0.15,sx2+24+d*1.6,0.9,sz2+10,'oro');
    ixT(sx2,sz2+14,'Ἵ','Las cuadras','de los caballos negros','Las cuadras de Hades','Cuatro caballos negros, inmortales, y un carro de oro. Con ellos salió Hades de la tierra para llevarse a Perséfone.',[['¿Cuándo los usó?','Perséfone cogía flores en un prado cuando la tierra se abrió y apareció Hades en su carro de oro con caballos inmortales (Himno a Deméter 15-20). Homero lo llama «el de los potros famosos» (Ilíada V 654).']],'Himno homérico a Deméter 15-20 y 375-383; Ilíada V 654.',4);}
  // ====================== NORESTE: la Noche, el Sueño, la Muerte, Atlas y Estigia
  {const cx=440,cz=-420;
    ixB(60,26,40,cx,0,cz-40,'#16141c',0,true);for(let i=0;i<6;i++)ixPut(IXG.sph,ixM('#0e0c14'),cx-28+i*11,30,cz-40,0,0,22,12,18);ixB(10,0.4,6,cx,0,cz-18,'bronce');
    ixP('hoplita',{chiton:'#3a3640',beard:true},cx,cz-12,Math.PI,2.6);ixPut(IXG.sph,ixM('#1a1830'),cx,13,cz-12,0,0,26,2,26);
    for(const[s,n]of[[-1,'Sueño'],[1,'Muerte']]){const x=cx+s*70;ixB(34,14,26,x,0,cz-30,'#24202a',0,true);ixB(36,1,28,x,14,cz-30,'#1a1820');ixP(s<0?'ciudadano':'hoplita',{chiton:s<0?'#4a4a6a':'#1a1a1e'},x,cz-14,Math.PI,1,true);}
    ixT(cx,cz-8,'Ν','Las casas de la Noche','con Atlas delante','La casa de la Noche','Una casa terrible envuelta en nubes negras. Delante, Atlas sostiene el cielo con la cabeza y los brazos, sin cansarse. A los lados, las casas del Sueño y de la Muerte.',[
      ['¿Qué pasa en el umbral?','La Noche y el Día se acercan y se saludan al cruzar el gran umbral de bronce: una entra cuando la otra sale, y nunca están juntas en casa (Teogonía 748-757).'],
      ['¿Y el Sueño y la Muerte?','Son hijos de la Noche. El Sueño recorre la tierra y el mar tranquilo y es amable con los hombres; la Muerte tiene un corazón de hierro y no suelta a quien atrapa; ni el Sol los mira nunca (Teogonía 758-766).']],'Hesíodo, Teogonía 744-766.',5);
    // Estigia
    const sx=cx+40,sz=cz+150;ixDisc(80,sx,sz,'azul',0.06);for(let i=0;i<36;i++){const a=i/36*TAU,b=(i+1)/36*TAU;addSeg(X+sx+Math.cos(a)*78,Z+sz+Math.sin(a)*78,X+sx+Math.cos(b)*78,Z+sz+Math.sin(b)*78,0.4);}
    const hx=sx-110,hz=sz-30;for(let i=0;i<8;i++)for(const d of[-9,9])ixC(0.9,12,hx-14+i*4,0,hz+d,'plata',true);for(let i=0;i<7;i++)ixPut(IXG.rock,ixM('roca'),hx-14+i*4.6,15,hz,i,0,8,6,24);ixB(32,0.6,22,hx,0,hz,'marmol');
    ixP('mujer',{chiton:'#2a3a6a',himation:'#1a2240'},hx,hz,0,1.15);
    ixT(hx,hz+12,'Σ','La casa de Estigia','columnas de plata y techo de rocas','La casa de Estigia','Una casa apartada, con un techo de rocas enormes y sostenida por columnas de plata que llegan al cielo. Al lado, una laguna de agua azul oscura, como el lapislázuli.',[
      ['¿Quién es Estigia?','La hija mayor del Océano. Fue la primera en ponerse del lado de Zeus contra los Titanes, y Zeus le dio un honor: los dioses juran por su agua (Teogonía 383-403 y 775-779).'],
      ['¿Qué pasa si un dios jura en falso?','Iris trae un poco de agua en una jarra de oro. El dios que jura en falso queda un año entero sin aliento, sin néctar ni ambrosía, tumbado, y luego nueve años apartado de los demás dioses (Teogonía 780-806).'],
      ['¿Por qué ese azul?','Sócrates, en el Fedón (113b-c), describe la región donde nace el río Estigio como «salvaje y terrible, toda de color azul oscuro, como el lapislázuli», y allí forma la laguna Estigia.']],'Hesíodo, Teogonía 383-403 y 775-806; Platón, Fedón 113b-c.',5);}
  // ====================== NOROESTE: el Tártaro
  {const cx=-430,cz=-430,R=110;ixDisc(R,cx,cz,'negro',0.05);ixGlow(cx,2,cz,'#ff3a10',R*1.4,0.35);
    for(let k=0;k<3;k++){const ring=new THREE.Mesh(new THREE.TorusGeometry(R+6+k*7,2.5,8,64),new THREE.MeshBasicMaterial({color:'#000000',transparent:true,opacity:0.5-k*0.12,depthWrite:false}));ring.rotation.x=Math.PI/2;ring.position.set(cx,3+k*5,cz);INFX.g.add(ring);}
    const n=56;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,r=R+2;if(Math.abs(Math.atan2(Math.sin(a-0.79),Math.cos(a-0.79)))<0.08)continue;const x0=cx+Math.cos(a)*r,z0=cz+Math.sin(a)*r,x1=cx+Math.cos(b)*r,z1=cz+Math.sin(b)*r;
      ixB(Math.hypot(x1-x0,z1-z0)+0.3,ro?18:10,1.6,(x0+x1)/2,0,(z0+z1)/2,ro?'hierro':'bronce',-Math.atan2(z1-z0,x1-x0));addSeg(X+x0,Z+z0,X+x1,Z+z1,1);}
    const gx=cx+Math.cos(0.79)*(R+2),gz=cz+Math.sin(0.79)*(R+2);for(const d of[-1,1])ixB(2,ro?26:16,2,gx+d*7*0.7,0,gz-d*7*0.7,ro?'hierro':'bronce',-0.79,true);ixB(14,ro?24:14,1,gx,0,gz,ro?'hierro':'bronce',-0.79+Math.PI/2);
    if(ro){ixC(8,46,gx-30,0,gz+30,'hierro',true);const fl=[];for(let i=0;i<40;i++){const a=i/40*TAU;fl.push(ixGlow(cx+Math.cos(a)*(R+26),2,cz+Math.sin(a)*(R+26),'#ff5a10',7,0.6));}INFX.anim.push(t=>fl.forEach((f,i)=>f.scale.y=8+3*Math.sin(t*3+i)));
      ixP('mujer',{chiton:'#5a1a1a',himation:'#2a0a0a'},gx-28,gz+22,0.8,1.1);}
    else for(const[d,n]of[[-14,'Giges'],[0,'Coto'],[14,'Briareo']]){const x=gx+20+d*0.7,z=gz+20-d*0.7;const p=ixP('hoplita',{chiton:'#3a3a44',beard:true},x,z,-2.4,3.2);for(let k=0;k<6;k++){const arm=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.12,1.6,6),lam('#9a8a7a'));arm.position.set((k%2?0.5:-0.5),1.3+Math.floor(k/2)*0.18,0.1);arm.rotation.z=(k%2?-1:1)*(0.6+k*0.15);p.add(arm);}}
    ixT(gx+12,gz+12,'Τ',ro?'La puerta del Tártaro':'Las puertas de bronce','de Poseidón',ro?'El Tártaro':'El Tártaro','Un abismo sin fondo rodeado por un muro de bronce. Alrededor de su boca, la noche se enrosca en tres capas. Las puertas, también de bronce, las puso Poseidón.'+(ro?' Aquí, además, el muro es triple y lo rodea un río de llamas.':''),[
      ['¿Cómo de hondo es?','Un yunque de bronce que cayera del cielo tardaría nueve días en llegar a la tierra; y desde la tierra, otros nueve en llegar al Tártaro (Teogonía 722-725).'],
      [ro?'¿Quién guarda la puerta?':'¿Quiénes son esos gigantes?',ro?'Tisífone, una de las Furias, sentada con el manto lleno de sangre, vigila día y noche; la puerta tiene columnas de adamante y una torre de hierro; dentro se oyen gemidos, golpes y cadenas (Eneida VI 548-561).':'Los Hecatónquiros, los de cien brazos: Giges, Coto y Briareo, «guardianes fieles de Zeus». Ayudaron a Zeus a vencer a los Titanes, que están encerrados ahí abajo (Teogonía 617-735).'],
      ['¿Quién está dentro?','Los Titanes, en el fondo de todo. Y los que cometieron crímenes que no tienen arreglo: sacrilegios, asesinatos terribles. Según el Fedón (113e) no salen nunca.']],'Hesíodo, Teogonía 713-735; Fedón 113e'+(ro?'; Eneida VI 548-627.':'.'),6);
    // los castigados alrededor
    const tx=cx+170,tz=cz+20;const tit=ixP('obrero',{chiton:'#5a5048'},tx,tz,0,7,true);tit.rotation.x=-Math.PI/2;tit.position.y=Y+1.6;
    const vul=[];for(let i=0;i<2;i++){const v=new THREE.Mesh(new THREE.ConeGeometry(0.7,2.4,4),lam('#1a1612'));v.rotation.x=Math.PI/2;INFX.g.add(v);vul.push(v);}INFX.anim.push(t=>vul.forEach((v,i)=>{const a=t*0.6+i*Math.PI;v.position.set(tx+Math.cos(a)*8,10+i*2,tz+Math.sin(a)*8-4);v.rotation.z=a;}));
    ixT(tx+10,tz+8,'Τ','Ticio','tendido en el suelo','Ticio','Un gigante tendido en el suelo, tan largo que no se ve dónde acaba. Dos buitres le comen el hígado.',[['¿Qué hizo?','Intentó forzar a Leto, la madre de Apolo y Ártemis. En la Odisea (XI 576-581) ocupa nueve pletros (unos 270 m); aquí se ve más pequeño. En la pintura de Polignoto ya no lo torturan: está consumido, «una sombra borrosa y mutilada» (Pausanias X 29,3).']],'Odisea XI 576-581; Pausanias X 29,3.',5);
    const ix=cx+120,iz=cz+120;const wh=new THREE.Group();wh.position.set(ix,9,iz);INFX.g.add(wh);const rim=new THREE.Mesh(new THREE.TorusGeometry(5,0.35,8,40),ixM('brasa'));wh.add(rim);for(let k=0;k<4;k++){const sp=new THREE.Mesh(new THREE.BoxGeometry(10,0.3,0.3),ixM('hierro'));sp.rotation.z=k*Math.PI/4;wh.add(sp);}
    const ixp=bestHuman('obrero',{chiton:'#6a5048'},1);ixp.position.set(0,-0.9,0.4);ixp.rotation.x=0;wh.add(ixp);INFX.anim.push(t=>{wh.rotation.z=t*0.8;});ixGlow(ix,9,iz,'#ff6a20',14,0.5);
    ixT(ix,iz+8,'Ι','Ixión','atado a una rueda','Ixión','Un hombre atado a una rueda de fuego que gira sin parar en el aire.',[['¿Qué hizo?','Fue el primer hombre que mató a un pariente, y luego, invitado por Zeus al Olimpo, intentó seducir a Hera. Zeus le dio una nube con la forma de la diosa y lo ató a una rueda con alas para siempre (Píndaro, Pítica II 21-48, del 474 a.C.). Píndaro lo pone girando por los aires; en las Eneida está en el Tártaro (VI 601).']],'Píndaro, Pítica II 21-48.',5);
    const ox=cx+40,oz=cz+150;ixB(1.2,0.6,1,ox,0,oz,'madera');ixP('obrero',{chiton:'#6a6050',beard:true},ox,oz,0.3,1,false,0.6);ixPut(IXG.sph,ixM('#6a6058'),ox+2.4,1.2,oz+0.6,0.3,0,0.9,1.1,2);
    ixC(0.05,0.1,ox+1,0.9,oz+0.4,'#a08a5a');
    ixT(ox+1,oz+3,'Ο','Ocno','y su burra','Ocno','Un hombre sentado trenza una cuerda; a su lado, una burra se la come tan deprisa como él la trenza.',[['¿Qué significa?','Dicen que Ocno era muy trabajador y tenía una mujer derrochadora: lo que él ganaba, ella lo gastaba. Los jonios dicen de quien trabaja para nada que «trenza la cuerda de Ocno» (Pausanias X 29,1-2).']],'Pausanias X 29,1-2.');
    const px=cx+100,pz=cz-130;ixP('ciudadano',{chiton:'#5a5a64',beard:true},px,pz,0.5,1,true);ixP('ciudadano',{chiton:'#6a6a74'},px+1.2,pz+0.4,-2.6,1,true);
    ixP('ciudadano',{chiton:'#5a4a44'},px+10,pz+2,0,1,true);ixP('mujer',{chiton:'#3a2a4a'},px+11.5,pz+1,-2,1);
    ixPut(IXG.box,ixM('#2a3a5a'),px+30,1.3,pz,0,0,1,0.1,2.2);ixP('ciudadano',{chiton:'#2a2a3a'},px+30,pz-0.6,0,1,false,0.5);
    ixT(px+6,pz+4,'Κ','Los castigados de Polignoto','junto a la barca','Los castigados','Un padre estrangula a su hijo, que lo maltrató en vida. Al lado, un ladrón de templos al que una mujer experta en venenos le da su castigo. Más arriba, sobre una piel de buitre, un demonio de color entre azul y negro, como las moscas de la carne, enseña los dientes: Eurínomo.',[
      ['¿Quién es Eurínomo?','Según los guías de Delfos, un demonio del Hades que come la carne de los muertos y deja solo los huesos. Pausanias avisa de que ni Homero ni los otros poemas antiguos lo nombran (X 28,7).'],
      ['¿Por qué estos castigos?','«Los de antes respetaban muchísimo a sus padres» y a los dioses, explica Pausanias: por eso Polignoto pintó el castigo del mal hijo y el del sacrílego (X 28,4-6).']],'Pausanias X 28,4-7.',4);
    const ttx=cx-130,ttz=cz+140;for(const d of[-1.2,1.2]){ixB(1,1.1,1,ttx+d,0,ttz,'piedra');ixP('hoplita',{chiton:'#4a4a56',beard:d<0},ttx+d,ttz,0,1,true,1.1);}
    ixT(ttx,ttz+3,'Θ','Teseo y Pirítoo','sentados para siempre','Teseo y Pirítoo','Dos héroes sentados en sillas de piedra. Teseo sostiene su espada y la de su amigo; Pirítoo las mira, enfadado porque no les sirvieron de nada.',[['¿Qué hicieron?','Bajaron vivos para raptar a Perséfone y quedaron sentados en sillas de las que no se podían levantar; el poeta Paniasis dice que la piedra se les pegó a la carne. Heracles liberó a Teseo; Pirítoo se quedó (Pausanias X 29,9).']],'Pausanias X 29,9-10; Odisea XI 631.',4);}
  // ====================== ESTE: la llanura Elisia, el Océano y la isla de los Bienaventurados
  {const cx=420,cz=-20;ixFloor(300,300,cx,cz,'hierba',0.04);
    const tr=[];for(let i=0;i<46;i++){const x=cx-140+Math.random()*190,z=cz-140+Math.random()*280;tr.push([x,z]);}ixTrees(tr,'madera','#3a6a32',8,3,'plane');for(let i=0;i<120;i++){const t=tr[i%tr.length];ixPut(IXG.sph,ixM('dorado'),t[0]+(Math.random()-0.5)*5,5+Math.random()*2.5,t[1]+(Math.random()-0.5)*5,0,0,0.5,0.5,0.5);}
    for(let i=0;i<260;i++)ixPut(IXG.sph,ixM(i%3?'rosa':'dorado'),cx-140+Math.random()*190,0.25,cz-140+Math.random()*280,0,0,0.35,0.35,0.35);
    // el estadio y el picadero
    const sx=cx-40,sz=cz+90;ixFloor(120,16,sx,sz,'arena',0.06);for(const d of[-60,60])ixC(0.4,2,sx+d,0,sz,'marmol',true,8);for(let i=0;i<4;i++)ixP('ciudadano',{chiton:'#f0e6c8'},sx-40+i*24,sz+(i%2?3:-3),Math.PI/2,1);
    const hx=cx-90,hz=cz-90;ixDisc(30,hx,hz,'arena',0.06);
    // damas, liras, altares con incienso
    for(let i=0;i<3;i++){const x=cx-20+i*10,z=cz-60;ixB(1.6,0.8,1.6,x,0,z,'marmol');for(const d of[-1.4,1.4])ixP('ciudadano',{chiton:'#f0e6c8',himation:'#c8a050',beard:i%2===0},x+d,z,d<0?Math.PI/2:-Math.PI/2,1);}
    const tx2=cx+30,tz2=cz+20;for(let i=0;i<8;i++){const a=i/8*TAU;ixC(0.45,6,tx2+Math.cos(a)*7,0,tz2+Math.sin(a)*7,'marmol',true,8);}ixC(8,0.6,tx2,6,tz2,'marmol');ixPut(IXG.cone,ixM('marmol'),tx2,8,tz2,0,0,16,3.4,16);
    ixP('mujer',{chiton:'#f2ecdf',himation:'#8a6aa0'},tx2,tz2,0,1);
    const smoke=[];for(let i=0;i<3;i++){const x=cx-60+i*30,z=cz-10;ixB(1.6,1.2,1.6,x,0,z,'marmol');smoke.push(ixGlow(x,2.4,z,'#e8e0d0',2.4,0.35));}INFX.anim.push(t=>smoke.forEach((s,i)=>{s.position.y=Y*0+2.4+((t*0.6+i)%3);s.material.opacity=0.35*(1-((t*0.6+i)%3)/3);}));
    ixT(cx-20,cz-52,'Π','La llanura Elisia','juegos, liras e incienso','La llanura Elisia','Prados de rosas rojas a la sombra de árboles de incienso y de frutos de oro. Unos corren en el estadio o montan a caballo, otros juegan a las damas, otros tocan la lira; en los altares arde incienso y el aire huele bien.',[
      ['¿Así es?','Casi palabra por palabra lo dice Píndaro en un canto fúnebre (fragmento 129): allí brilla el sol mientras aquí es de noche; caballos, ejercicios, damas y liras; y «el aroma se extiende por el lugar amable».'],
      ['¿Hace frío?','No: «no hay nieve, ni gran tormenta, ni lluvia; el Océano manda siempre el soplo del Céfiro para refrescar a los hombres» (Odisea IV 565-568). Hesíodo añade que la tierra da tres cosechas al año (Trabajos y días 172-173).']],'Píndaro, fr. 129; Odisea IV 561-569; Hesíodo, Trabajos y días 167-173.',5);
    // el Océano y la isla
    const ox=680;ixFloor(160,700,ox,0,'agua',0.07);addSeg(X+ox-80,Z-350,X+ox-80,Z-30,1);addSeg(X+ox-80,Z+30,X+ox-80,Z+350,1);
    ixFloor(80,8,ox-40,0,'arena',0.09);ixDisc(60,ox+40,0,'hierba',0.1);addPlat(X+ox+40,Z,110,110,0,Y);addPlat(X+ox-40,Z,80,8,0,Y);
    ixC(6,26,ox+60,0,0,'piedra',true);ixPut(IXG.cone,ixM('teja'),ox+60,28,0,0,0,14,6,14);ixC(0.6,3,ox+52,0,8,'oro');
    ixP('ciudadano',{chiton:'#f0e6c8',himation:'#6a5a8a',beard:true,hair:'#e8e8e8'},ox+46,4,-Math.PI/2,1.1);for(const[n,dx,dz]of[['Peleo',30,-14],['Cadmo',36,-18],['Aquiles',26,18]])ixP(n==='Aquiles'?'hoplita':'ciudadano',{chiton:'#f0e6c8',beard:n!=='Aquiles'},ox+dx,dz,-1.5,1);
    for(let i=0;i<30;i++){const a=Math.random()*TAU,r=10+Math.random()*44;ixPut(IXG.sph,ixM('dorado'),ox+40+Math.cos(a)*r,0.3,Math.sin(a)*r,0,0,0.5,0.5,0.5);}
    ixT(ox+44,8,'Ῥ','La isla de los Bienaventurados','la torre de Crono','La isla de los Bienaventurados','Una isla en el Océano, con brisas suaves y flores de oro que brillan en la tierra, en los árboles y en el agua. En el centro, una torre: la de Crono. Un anciano sentado, Radamantis, recibe a los que llegan.',[
      ['¿Quién llega aquí?','Los que, tres veces vivos en este mundo y en el otro, mantuvieron el alma limpia de injusticia: siguen el camino de Zeus hasta la torre de Crono. Allí están Peleo, Cadmo y Aquiles, al que llevó su madre Tetis (Píndaro, Olímpica II 68-80, del 476 a.C.).'],
      ['¿Crono no estaba en el Tártaro?','En la Teogonía está encerrado con los Titanes; pero en otra tradición, que recogen Píndaro y unos versos añadidos a Trabajos y días (173a), Zeus lo liberó y lo hizo rey de las islas de los Bienaventurados.'],
      ['¿Y Radamantis?','El hermano de Minos, juez justo. En la Odisea vive en la llanura Elisia, en el extremo de la tierra (IV 564); en Píndaro, se sienta junto a Crono.']],'Píndaro, Olímpica II 68-83; Hesíodo, Trabajos y días 167-173a; Odisea IV 561-569.',6);}
  ixFlush();
  // zonas para el aviso al entrar (255): se añaden detrás de las de dentro
  INF_ZONES.push(['El bosque de Perséfone',0,420,200],['El lago Aquerusio',-420,360,220],['El Piriflegetonte',430,360,200],['El prado de los iniciados',370,610,90],['El prado de los héroes',-360,-30,110],
    ['El prado de Er',-560,-30,140],['El huso de la Necesidad',-640,-210,70],['La llanura del Olvido',-560,-330,120],[MODE==='roma'?'La ciudad de Dite':'La ciudad de Hades',60,-470,170],['La casa de la Noche',440,-430,110],['La casa de Estigia',370,-280,110],
    ['El Tártaro',-430,-430,190],['La llanura Elisia',420,-20,160],['El Océano y la isla de los Bienaventurados',680,0,110]);
  try{toast('<span class="label">El Inframundo se abre</span><br>La muralla de roca tiene ahora siete pasos: al sur, el bosque de Perséfone; al oeste, los héroes y el prado de Er; al norte, la ciudad de Hades; al noroeste, el Tártaro; al noreste, la casa de la Noche; al este, los Elíseos y el Océano.');}catch(e){}}
{const f=buildInf;buildInf=function(){const r=f.apply(this,arguments);try{infXBuild();}catch(e){console.warn('inframundo completo',e);}return r;};}
// lo de 275 (luz, niebla, zonas) vale ahora para todo el mapa, no solo los 420 m del centro
{const f=inf2In;inf2In=function(){if(typeof INF!=='undefined'&&INF.built&&Math.abs(player.feet-INF.Y)<60&&Math.hypot(player.x-INF.X,player.z-INF.Z)<INFX.R+40)return true;return f.apply(this,arguments);};}
{const f=gfTick;gfTick=function(dt){const r=f.apply(this,arguments);try{if(INFX.built&&Math.abs(player.feet-INF.Y)<60){const t=performance.now()/1000;for(const a of INFX.anim)a(t);}}catch(e){if(!INFX.err){INFX.err=1;console.warn('inframundo completo',e);}}return r;};}
// la luz cálida de los Elíseos (275 la pone en los de dentro) también en la llanura Elisia nueva y en la isla
{const f=updateSky;updateSky=function(){const r=f.apply(this,arguments);try{if(!INFX.built||!inf2In())return r;const ex=player.x-INF.X,ez=player.z-INF.Z;
  if(ex>265&&ex<780&&Math.abs(ez)<180){sun.intensity=0.75;sun.color.set('#ffe2a8');hemi.intensity=0.65;hemi.color.set('#d0c090');SKY.uniforms.bot.value.set('#463f30');scene.fog.color.copy(SKY.uniforms.bot.value);}
  else if(ex>300&&ex<620&&ez>200&&ez<560){hemi.color.set('#8a4a3a');SKY.uniforms.bot.value.set('#3a1e18');scene.fog.color.copy(SKY.uniforms.bot.value);}}catch(e){}return r;};}
