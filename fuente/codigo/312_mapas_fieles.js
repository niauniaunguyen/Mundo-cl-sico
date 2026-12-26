// ============================================================ MAPAS FIELES: KIT Y PRIMERA TANDA (30/11)
// Sale de la revisión de los 190 mapas (página «Revisión de los mapas»): los destinos que eran solo una plantilla (casas, un templo
// genérico y dos estelas) reciben su planta real —murallas, ágora, santuarios, puerto, teatro, necrópolis— situada según las fuentes, y
// estelas junto a cada monumento con sus fuentes (PSRC). Lo que no existe en la fecha del juego se dice, o no se pone.
// El kit (mf*) sirve para todas las tandas: MF[id]={mode,pads,blobs,lake,site,temple,build(I)}; las pads y montes se añaden a la
// configuración del destino (SIMPLE_GR / SIMPLE_RO) antes de definir el relieve, y build(I) se llama al levantar el destino.
const MF={},MFS={n:0,built:[],err:{}};
const mfW=(I,dx,dz)=>[I.x+dx,I.z+dz];
function mfMat(c){return lam(c);}
// muralla: polígono (coordenadas relativas), con torres en los vértices y huecos donde hay puertas
function mfWall(I,P,o){o=o||{};const h=o.h||6,th=o.th||2.2,wm=mfMat(o.col||'#b9a888'),tw=mfMat(o.tcol||'#ab9a78'),closed=o.open?0:1;
  // cada puerta, llevada al punto más cercano de la muralla; el muro se corta 7 m a cada lado (justo entre las dos torres).
  // Antes solo se quitaba un tramo si la puerta caía cerca de su centro: en Milo, Rodas o Itanos había torres de puerta sobre un muro macizo.
  const gates=(o.gates||[]).map(g=>{let r=null,bd=1e9;for(let i=0;i<P.length-1+closed;i++){const a=P[i],b=P[(i+1)%P.length],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1,t=Math.max(0,Math.min(1,((g[0]-a[0])*dx+(g[1]-a[1])*dz)/(L*L))),x=a[0]+dx*t,z=a[1]+dz*t,d=Math.hypot(x-g[0],z-g[1]);if(d<bd){bd=d;r={x,z,ux:dx/L,uz:dz/L};}}return r;});
  for(let i=0;i<P.length-1+closed;i++){const a=P[i],b=P[(i+1)%P.length],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;
    let T=[[0,L]];for(const g of gates){const s=(g.x-a[0])*ux+(g.z-a[1])*uz,d=Math.abs((g.x-a[0])*uz-(g.z-a[1])*ux);if(d>=7)continue;const w=Math.sqrt(49-d*d);T=T.flatMap(([p,q])=>[[p,Math.min(q,s-w)],[Math.max(p,s+w),q]].filter(v=>v[1]-v[0]>0.5));}
    for(const[p,q]of T){const n=Math.max(1,Math.round((q-p)/24));for(let k=0;k<n;k++){const s0=p+(q-p)*k/n,s1=p+(q-p)*(k+1)/n,ax=a[0]+ux*s0,az=a[1]+uz*s0,bx=a[0]+ux*s1,bz=a[1]+uz*s1,A=mfW(I,ax,az),B=mfW(I,bx,bz),M2=mfW(I,(ax+bx)/2,(az+bz)/2),g0=Math.min(terrainH(A[0],A[1]),terrainH(B[0],B[1]));
      const m=box(th,h+3,s1-s0+0.3,wm,M2[0],g0+h/2-1.5,M2[1]);m.rotation.y=Math.atan2(bx-ax,bz-az);addSeg(A[0],A[1],B[0],B[1],th/2);}}
    if(!o.noTowers){const A=mfW(I,a[0],a[1]);const t=box(6,h+3,6,tw,A[0],terrainH(A[0],A[1])+(h+3)/2-1.5,A[1]);addCirc(A[0],A[1],3.5);}}
  for(const g of gates){const G=mfW(I,g.x,g.z);for(const s of[-1,1]){const q=[G[0]+s*7*g.ux,G[1]+s*7*g.uz];box(6,h+5,6,tw,q[0],terrainH(q[0],q[1])+(h+5)/2-1.5,q[1]);addCirc(q[0],q[1],3.5);}}}
// teatro: graderío en arco, orquesta y escena sencilla (rot: hacia dónde mira la escena)
function mfTheatre(I,dx,dz,r,rot,o){o=o||{};const[x,z]=mfW(I,dx,dz),gy=terrainH(x,z),st=mfMat(o.col||'#c8bba0'),rows=o.rows||10,g=grp(x,gy,z,rot||0);
  for(let k=0;k<rows;k++){const rr2=r+k*1.1,n=Math.max(10,Math.round(rr2*0.9));for(let i=0;i<n;i++){const a0=-Math.PI*0.62+i/n*Math.PI*1.24,a1=-Math.PI*0.62+(i+1)/n*Math.PI*1.24,am=(a0+a1)/2,len=rr2*(a1-a0)+0.1;
      const b=box(len,0.5+k*0.5,1.1,st,Math.sin(am)*rr2,(0.5+k*0.5)/2,-Math.cos(am)*rr2,g);b.rotation.y=-am;}}
  const orc=new THREE.Mesh(new THREE.CircleGeometry(r*0.9,28),mfMat('#d8ccb0'));orc.rotation.x=-Math.PI/2;orc.position.y=0.05;g.add(orc);
  if(!o.noSkene)box(r*2.2,4,3,mfMat('#b8a888'),0,2,r*0.95,g);
  footprints.push({x,z,r:r+rows*1.1+2});const R2=r+rows*1.1;for(let i=0;i<=12;i++){const a=-Math.PI*0.62+i/12*Math.PI*1.24,p=toW(Math.sin(a)*R2,-Math.cos(a)*R2,x,z,rot||0);addCirc(p[0],p[1],0.8);}return g;}
// muelle de puerto: un espigón de piedra en el agua
function mfMole(I,a,b,o){o=o||{};const A=mfW(I,a[0],a[1]),B=mfW(I,b[0],b[1]),L=Math.hypot(B[0]-A[0],B[1]-A[1]),mx=(A[0]+B[0])/2,mz=(A[1]+B[1])/2;
  const m=box(o.w||6,3.5,L,mfMat('#a89c86'),mx,0.2,mz);m.rotation.y=Math.atan2(B[0]-A[0],B[1]-A[1]);addSeg(A[0],A[1],B[0],B[1],(o.w||6)/2);return m;}
// cantera: paredes de roca alrededor de un fondo hundido
function mfQuarry(I,dx,dz,w,d){const[x,z]=mfW(I,dx,dz),gy=terrainH(x,z),rk=mfMat('#c9b48e');
  for(const[s,L,horiz]of[[-1,w,1],[1,w,1],[-1,d,0],[1,d,0]]){const px=horiz?x:x+s*w/2,pz=horiz?z+s*d/2:z;const b=box(horiz?L:2,9,horiz?2:L,rk,px,gy+2,pz);}
  const f=new THREE.Mesh(new THREE.PlaneGeometry(w-2,d-2),mfMat('#7a6a50'));f.rotation.x=-Math.PI/2;f.position.set(x,gy+0.1,z);scene.add(f);addBox(x,z,w,d,0,0.4);footprints.push({x,z,w,d});}
// túmulo
function mfTumulus(I,dx,dz,r,col){const[x,z]=mfW(I,dx,dz),gy=terrainH(x,z),m=new THREE.Mesh(new THREE.SphereGeometry(r,20,10,0,TAU,0,Math.PI/2),mfMat(col||'#7d8a52'));m.scale.y=0.5;m.position.set(x,gy-0.3,z);m.castShadow=true;scene.add(m);addCirc(x,z,r*0.92);footprints.push({x,z,r});}
// tumbas en la roca: fachadas en una ladera
function mfRockTombs(I,dx,dz,n,rot){const[x,z]=mfW(I,dx,dz),g=grp(x,terrainH(x,z),z,rot||0);for(let i=0;i<n;i++){box(5,6,2,mfMat('#c4b08a'),i*6.5-(n-1)*3.25,3,0,g);box(1.4,2.4,0.3,mfMat('#3a2e22'),i*6.5-(n-1)*3.25,1.2,1.05,g);}addBox(x,z,n*6.5,2,rot||0);}
// estela con fuentes
function mfStele(id,name,gr,text,dx,dz,I,src){const[x,z]=mfW(I,dx,dz),p=findFree(x,z,1.2)||[x,z];place(id,name,gr,text,p[0],p[1],0);if(src)PSRC[id]=src;MFS.n++;}
// edificio sencillo (con colisión)
function mfBuilding(I,dx,dz,w,d,h,rot,name,col){const[x,z]=mfW(I,dx,dz);try{blockBuilding({name:name||'',x,z,rot:rot||0,w,d,h,door:true,mat:col?mfMat(col):undefined});}catch(e){const b=box(w,h,d,mfMat(col||'#d8cdb4'),x,terrainH(x,z)+h/2,z);b.rotation.y=rot||0;addBox(x,z,w,d,rot||0);}footprints.push({x,z,w,d,a:rot||0});}
function mfTemple(I,dx,dz,o){const[x,z]=mfW(I,dx,dz);temple(Object.assign({x,z,rot:0,W:10,L:18,nW:6,nL:11,colD:0.8,colH:5,cella:{w:6.5,l:10,door:2.2}},o));footprints.push({x,z,r:Math.max(o.W||10,o.L||18)/2+2});}
function mfStoa(I,dx,dz,o){const[x,z]=mfW(I,dx,dz);const r=stoa(Object.assign({x,z,rot:0,len:40,depth:9,colH:5,colD:0.7,nCols:14},o));footprints.push({x,z,w:(o.len||40)+2,d:(o.depth||9)+2,a:o.rot||0});return r;}
// enganche: antes de definir (pads, montes, lago, solar del templo) y al construir (build)
function mfHook(){for(const id in MF){const D=MF[id];if(D.hooked)continue;const S=D.mode==='roma'?(typeof SIMPLE_RO!=='undefined'?SIMPLE_RO:null):(typeof SIMPLE_GR!=='undefined'?SIMPLE_GR:null);if(!S||!S[id])continue;const o=S[id];D.hooked=1;
  if(D.pads)o.pads=(o.pads||[]).concat(D.pads);if(D.blobs)o.blobs=(o.blobs||[]).concat(D.blobs);if(D.lake)o.lake=D.lake;if(D.site)o.site=D.site;if(D.temple!==undefined)o.temple=D.temple;if(D.houses!==undefined)o.houses=D.houses;if(D.spread!==undefined)o.spread=D.spread;if(D.tx!==undefined){o.tx=D.tx;o.tz=D.tz;}
  if(D.steles)o.steles=D.steles;
  const ex=o.extra;o.extra=function(I){if(ex)try{ex.call(this,I);}catch(e){console.warn('extra '+id,e);}try{D.build(I);MFS.built.push(id);}catch(e){MFS.err[id]=String(e).slice(0,140);console.warn('mapas fieles '+id,e);}};}}
function mfReport(){return 'Mapas fieles: '+Object.keys(MF).length+' destinos con planta real, '+MFS.built.length+' construidos, '+MFS.n+' estelas nuevas'+(Object.keys(MFS.err).length?' · ERRORES '+JSON.stringify(MFS.err):'');}

// ============================================================ PRIMERA TANDA: modo Atenas (386 a.C.)
const A_=(a,m,n)=>({a:a||[],m:m||[],n:n||[]});
// ---- SIRACUSA (costa al este, +x): Ortigia junto al mar, Acradina, Epípolas al oeste con el Euríalo, las canteras
MF.siracusa386={mode:'atenas',site:[130,-40,26],pads:[[150,40,24],[-60,80,30],[-380,-20,30],[30,200,26]],blobs:[[-330,-10,170,30]],
 build(I){mfWall(I,[[110,-110],[175,-90],[185,40],[150,90],[100,60]],{h:7,gates:[[105,0]]});   // la fortaleza de Dionisio en Ortigia, junto al istmo
  mfTemple(I,150,40,{name:'Templo de Apolo (Ortigia)',W:12,L:24,nW:6,nL:13,colD:1.1,colH:6});
  {const[x,z]=mfW(I,165,-75);const w=new THREE.Mesh(new THREE.CircleGeometry(1,24),new THREE.MeshPhongMaterial({color:'#3f7a8a',shininess:80}));w.rotation.x=-Math.PI/2;w.scale.set(8,5,1);w.position.set(x,terrainH(x,z)+0.1,z);scene.add(w);addCirc(x,z,6);}
  mfQuarry(I,-60,-60,46,30);mfQuarry(I,-20,-110,30,22);
  mfTheatre(I,-60,80,9,Math.PI,{rows:8});
  mfWall(I,[[-420,-160],[-300,-150],[-160,-140],[-60,-170]],{open:true,h:6,noTowers:false});mfWall(I,[[-420,120],[-300,140],[-160,160],[-40,190]],{open:true,h:6});
  {const[x,z]=mfW(I,-380,-20);const g=grp(x,terrainH(x,z),z,0);for(const[a,b,w,d,h]of[[0,0,24,18,10],[-18,0,6,26,8],[14,10,8,8,13],[14,-10,8,8,13]])box(w,h,d,mfMat('#b3a17e'),a,h/2,b,g);addBox(x,z,30,26,0);footprints.push({x,z,r:18});}
  mfTemple(I,30,200,{name:'Olimpieion de Siracusa',W:12,L:26,nW:6,nL:14,colD:1.1,colH:6});
  mfStele('sir_ortigia','Ortigia y la fuente Aretusa','ΟΡΤΥΓΙΑ','Ortigia, la isla donde fundaron Siracusa los corintios hacia el 733 a.C., está unida a tierra por un dique. Dionisio la ha convertido en su fortaleza: murallas, arsenales y su palacio, donde solo entran sus mercenarios y sus amigos. Junto al mar brota agua dulce: la fuente Aretusa, la ninfa que, según el mito, huyó bajo el mar desde Olimpia perseguida por el río Alfeo.',150,-60,I,A_(['Tucídides VI 3','Diodoro XIV 7','Píndaro, Nemea I 1-4'],['D. Mertens, Città e monumenti dei Greci d’Occidente (2006)']));
  mfStele('sir_epipolas','Las murallas de Epípolas','ΕΠΙΠΟΛΑΙ','Hace quince años Dionisio cerró con murallas toda la meseta de Epípolas, por donde los atenienses casi toman la ciudad en el 414. Según Diodoro, sesenta mil hombres levantaron unos treinta estadios en veinte días, con el tirano trabajando entre ellos. En el extremo oeste, el castillo del Euríalo guarda la entrada. Con unos 27 km de murallas, Siracusa es la mayor ciudad fortificada del mundo griego.',-300,-130,I,A_(['Diodoro XIV 18','Tucídides VI 96-97 y VII 2-6'],['F. A. Cooper y otros, Euryalos (estudios de la fortaleza)'],['El castillo del Euríalo que se visita hoy es en buena parte de época de Agatocles o de Hierón II; aquí, su primera forma.']));
  mfStele('sir_latomias','Las canteras','ΛΑΤΟΜΙΑΙ','De estas canteras salió la piedra de Siracusa, y en ellas encerraron a los atenienses vencidos en el 413: unos siete mil, al sol de día y al frío de noche, con media cotila de agua y dos de grano. Tucídides dice que murieron muchos y que el resto fue vendido. Se cuenta que algunos salvaron la vida recitando versos de Eurípides, que los siracusanos adoraban.',-90,-40,I,A_(['Tucídides VII 86-87','Plutarco, Nicias 29']));
  mfStele('sir_teatro','El teatro','ΘΕΑΤΡΟΝ','Siracusa tiene teatro desde hace casi un siglo: Esquilo estrenó aquí Las etneas y repuso Los persas para el tirano Hierón I, y aquí escribía sus comedias Epicarmo. Este es un graderío sencillo excavado en la ladera; el gran teatro que se ve hoy es del rey Hierón II, un siglo y medio después.',-60,100,I,A_(['Vida de Esquilo 8-10','Aristóteles, Poética 1448a'],['Mertens (2006)']));}};
// ---- TARENTO (mar al sur, +z): la acrópolis entre dos mares, el Mar Piccolo al norte
MF.tarento={mode:'atenas',site:[40,120,22],lake:[-40,-250,230,90],pads:[[-150,60,30],[180,40,40]],
 build(I){mfTemple(I,40,120,{name:'Templo dórico de la acrópolis',W:12,L:26,nW:6,nL:13,colD:1.1,colH:6});
  mfWall(I,[[-210,-140],[-60,-150],[120,-140],[230,-60],[230,120],[-210,150]],{h:6,gates:[[230,30],[-210,0]]});
  mfStoa(I,-150,60,{name:'Pórtico del ágora',len:46,depth:9,rot:0});
  for(let i=0;i<8;i++){const[x,z]=mfW(I,170+(i%4)*16,10+Math.floor(i/4)*20),gy=terrainH(x,z),g=grp(x,gy,z,0);box(2.4,0.6,2.4,mfMat('#d8ccb0'),0,0.3,0,g);for(const s of[-1,1])box(0.4,2.4,0.4,mfMat('#e2d8c2'),s*0.9,1.8,0.9,g);box(2.6,0.5,2.6,mfMat('#e2d8c2'),0,3.2,0,g);addCirc(x,z,1.3);}
  mfStele('tar_dosmares','Entre dos mares','ΤΑΡΑΣ','Tarento ocupa una lengua de tierra entre el mar abierto y una laguna honda, el «mar pequeño», que hace de puerto perfecto. La fundaron hacia el 706 los partenios, hijos de espartanas y de hombres que no eran ciudadanos, guiados por Falanto, según la tradición. Es la ciudad más rica de la Magna Grecia: pesca, lana fina, púrpura de los múrices y su caballería, la mejor de Italia.',-40,-130,I,A_(['Estrabón VI 3, 2-4','Antíoco de Siracusa (en Estrabón)'],['Mertens (2006)']));
  mfStele('tar_naiskoi','Las tumbas dentro de la muralla','ΝΑΪΣΚΟΙ','Un oráculo dijo a los tarentinos que les iría mejor si vivían «con la mayoría»; ellos lo entendieron como «con los muertos» y por eso entierran dentro de las murallas, al este, en tumbas coronadas por pequeños templetes de piedra (naiskoi). Lo cuenta Polibio.',200,-10,I,A_(['Polibio VIII 28, 6']));
  mfStele('tar_arquitas','Arquitas','ΑΡΧΥΤΑΣ','El filósofo pitagórico Arquitas, matemático y amigo de Platón, es uno de los ciudadanos más respetados. Hacia el 367-361 lo elegirán estratego siete veces seguidas, aunque la ley lo prohibía. Se le atribuyen una paloma de madera que volaba y un sonajero para que los niños no rompieran cosas.',30,90,I,A_(['Diógenes Laercio VIII 79-83','Aulo Gelio X 12, 8-10','Aristóteles, Política VIII 1340b'],[],['En el 386 aún no gobierna: sus mandatos son unos veinte años posteriores.']));}};
// ---- CIRENE (mar al norte de la llanura, +z): la terraza de Apolo y la fuente, el gran templo de Zeus, el ágora y las tumbas en la roca
MF.cirene={mode:'atenas',site:[-80,40,26],pads:[[180,-120,30],[0,-60,28],[-60,180,20]],blobs:[[0,-200,220,30]],
 build(I){mfTemple(I,180,-120,{name:'Templo de Zeus',W:18,L:36,nW:8,nL:17,colD:1.6,colH:8.5});
  {const[x,z]=mfW(I,-110,60);const w=new THREE.Mesh(new THREE.CircleGeometry(3,20),new THREE.MeshPhongMaterial({color:'#3f7a8a',shininess:80}));w.rotation.x=-Math.PI/2;w.position.set(x,terrainH(x,z)+0.1,z);scene.add(w);addCirc(x,z,3);}
  mfStoa(I,0,-60,{name:'Pórtico del ágora',len:40,rot:0});mfTumulus(I,20,-80,4,'#a89c80');
  mfRockTombs(I,-60,190,6,Math.PI);mfRockTombs(I,40,200,4,Math.PI);
  mfStele('cir_apolo','La fuente de Apolo','ΚΥΡΗ','Aquí brota la fuente Cire, que dio nombre a la ciudad. Hacia el 631, colonos de la isla de Tera, guiados por Bato y empujados por un oráculo de Delfos, se instalaron junto a ella. A su lado está el santuario de Apolo, el dios que les mandó venir; Píndaro cantó la fundación en la Pítica IV para el rey Arcesilao.',-110,40,I,A_(['Heródoto IV 150-159','Píndaro, Pítica IV y V'],['C. Bonacasa y S. Ensoli (eds.), Cirene (2000)']));
  mfStele('cir_zeus','El templo de Zeus','ΔΙΟΣ ΝΑΟΣ','En la colina del este, un templo dórico de Zeus casi tan grande como el de Olimpia, de mediados del siglo VI. Los cireneos son ricos: venden el silfio, una planta que solo crece aquí y que vale casi su peso en plata. En las monedas lleva su figura.',160,-100,I,A_(['Heródoto IV 169','Teofrasto, Historia de las plantas VI 3'],['Bonacasa y Ensoli (2000)']));
  mfStele('cir_bato','La tumba de Bato','ΒΑΤΤΟΣ','En el ágora está la tumba del fundador, Bato, venerado como héroe. Sus descendientes reinaron unos dos siglos; el último rey cayó hacia el 440 y ahora Cirene es una república, a menudo en guerra civil.',22,-62,I,A_(['Píndaro, Pítica V 93-95','Heródoto IV 159-205']));}};
// ---- CROTONA (mar al este, +x): la ciudad y, en el cabo, el santuario de Hera Lacinia
MF.crotona={mode:'atenas',site:[150,210,26],pads:[[-60,-80,26]],
 build(I){mfStoa(I,-60,-80,{name:'Pórtico del ágora',len:40,rot:Math.PI/2});mfWall(I,[[110,170],[200,170],[200,250],[110,250]],{h:3,noTowers:true,gates:[[155,170]]});
  mfStele('cro_lacinia','Hera Lacinia','ΛΑΚΙΝΙΟΝ','En el cabo, a unos doce kilómetros de la ciudad, está el santuario de Hera Lacinia, el más venerado de la Magna Grecia: un recinto con bosque y pastos donde pacen rebaños de la diosa sin pastor, dice Tito Livio. Su templo dórico es de hacia el 470; hoy solo queda una columna en pie.',150,180,I,A_(['Livio XXIV 3','Cicerón, De inventione II 1'],['Mertens (2006)'],['En el juego el cabo está mucho más cerca de la ciudad.']));
  mfStele('cro_pitagoras','Pitágoras y los atletas','ΚΡΟΤΩΝ','Hacia el 530 se instaló aquí Pitágoras de Samos y fundó una comunidad de discípulos. Crotona tenía entonces los mejores atletas (Milón ganó seis veces en Olimpia) y médicos famosos, como Democedes, que curó al rey Darío, y Alcmeón, que dijo que se piensa con el cerebro. Dentro de siete años, en el 379, Dionisio de Siracusa la conquistará.',-40,-100,I,A_(['Heródoto III 125-137','Estrabón VI 1, 12','Diógenes Laercio VIII'],[],['La toma de Crotona por Dionisio (hacia el 379) es posterior: aquí se anuncia.']));}};
// ---- OLBIA (estuario al este, +x)
MF.olbia={mode:'atenas',site:[-60,-80,22],pads:[[40,-90,26],[120,60,30]],
 build(I){mfTemple(I,40,-90,{name:'Témenos de Zeus',W:9,L:16,nW:4,nL:8,colH:4.5});mfStoa(I,-10,-30,{name:'Ágora',len:34,rot:0});mfWall(I,[[-140,-170],[80,-170],[110,0],[-140,40]],{h:5,gates:[[-140,-60]]});
  mfStele('olb_delfinio','Apolo Delfinio','ΔΕΛΦΙΝΙΟΝ','Los milesios fundaron Olbia hacia el 600 a.C. en la orilla del estuario del Hípanis, el actual Bug. En la ciudad alta están el témenos de Apolo Delfinio, el protector de los navegantes, y el de Zeus, con el ágora al lado. La ciudad baja baja hasta el río, con los almacenes del trigo.',-60,-60,I,A_(['Heródoto IV 17-18 y 78-80'],['Grammenos y Petropoulos (eds.), Ancient Greek Colonies in the Black Sea (2003)']));
  mfStele('olb_escilas','El rey escita que vivía como griego','ΣΚΥΛΗΣ','Heródoto, que estuvo aquí, cuenta que el rey escita Escilas tenía en Olbia una casa con esfinges y grifos de mármol blanco: dejaba a su ejército fuera de la ciudad, se ponía ropa griega y vivía como un griego. Cuando sus súbditos lo vieron en los ritos de Dioniso, lo mataron.',30,40,I,A_(['Heródoto IV 78-80']));}};
// ---- PANTICAPEO (estrecho al este, +x): la acrópolis en el monte y los túmulos
MF.panticapeo={mode:'atenas',site:[-40,-60,26],blobs:[[-40,-60,150,40]],pads:[[40,40,24]],
 build(I){mfWall(I,[[-110,-130],[30,-130],[40,10],[-110,20]],{h:5,gates:[[30,-60]]});mfStoa(I,40,40,{name:'Pórtico junto al puerto',len:34,rot:Math.PI/2});
  for(const[x,z,r]of[[-260,-200,12],[-300,-60,9],[-240,120,10],[-330,40,7]])mfTumulus(I,x,z,r);
  mfStele('pan_monte','El monte del rey','ΠΑΝΤΙΚΑΠΑΙΟΝ','La acrópolis está en lo alto de un monte, sobre el estrecho que separa el mar Negro del lago Meotis. Los milesios fundaron la ciudad hacia el 600. Es la capital del reino del Bósforo, que gobierna la dinastía de los Espartócidas: desde hace tres años reina Leucón.',-40,-40,I,A_(['Estrabón VII 4, 4','Diodoro XIV 93'],['Grammenos y Petropoulos (2003)']));
  mfStele('pan_trigo','El trigo para Atenas','ΣΙΤΟΣ','De aquí sale buena parte del trigo que come Atenas. Leucón da a los atenienses prioridad y los libra del impuesto de exportación, y Atenas lo hace ciudadano de honor: Demóstenes lo recordará en un discurso. Los túmulos de los reyes y los nobles, con cámaras de piedra, rodean la ciudad; el más famoso, el «túmulo real», es de unos años después.',60,20,I,A_(['Demóstenes XX 29-40','Isócrates XVII 57'],[],['El gran túmulo real (Tsarski) es de mediados del siglo IV.']));}};
// ---- SINOPE (mar al norte de la península, +z)
MF.sinope={mode:'atenas',site:[60,100,22],pads:[[-60,60,24]],
 build(I){mfWall(I,[[-180,20],[180,20]],{open:true,h:6,gates:[[0,20]]});mfMole(I,[-150,150],[-150,215]);mfMole(I,[150,150],[150,215]);mfStoa(I,-60,60,{name:'Pórtico del puerto',len:34,rot:0});
  mfStele('sin_istmo','Una ciudad en un istmo','ΣΙΝΩΠΗ','Sinope está en el cuello de una península, con un puerto a cada lado y una muralla que cierra el istmo. La fundaron los milesios y, a su vez, ella fundó Trapezunte y Cotiora. Hace catorce años pasaron por aquí los Diez Mil de Jenofonte, de vuelta de Persia, y los sinopenses les enviaron barcos.',0,40,I,A_(['Jenofonte, Anábasis V 5 y VI 1','Estrabón XII 3, 11'],['Grammenos y Petropoulos (2003)']));
  mfStele('sin_diogenes','El hijo del cambista','ΔΙΟΓΕΝΗΣ','El cambista Hicesias tiene un hijo de unos veinte años, Diógenes. Según la tradición, padre e hijo falsificaron moneda y Diógenes tuvo que irse. En Atenas vivirá en una tinaja, como un perro, y le dirá a Alejandro que se aparte, que le tapa el sol.',-50,80,I,A_(['Diógenes Laercio VI 20-81'],[],['Las fechas de Diógenes son inseguras (hacia 412-323).']));}};
// ---- COS (isla): en el 386 la ciudad principal es Astipalea, al oeste
MF.cos={mode:'atenas',temple:{name:'Santuario de Apolo en Astipalea',W:10,L:18,nW:6,nL:11},site:[-150,-60,22],tx:-130,tz:20,
 build(I){mfStele('cos_astipalea','Astipalea, la ciudad de entonces','ΑΣΤΥΠΑΛΑΙΑ','En el 386 la ciudad principal de Cos está al oeste, en Astipalea. Dentro de veinte años, en el 366, los coos se juntarán en una ciudad nueva en el nordeste, junto al puerto que mira a Halicarnaso: la ciudad de Cos. El gran santuario de Asclepio, con sus terrazas, se construirá después.',-110,-40,I,A_(['Diodoro XV 76','Estrabón XIV 2, 19'],['S. Sherwin-White, Ancient Cos (1978)']));
  mfStele('cos_asclepiadas','Hipócrates','ΙΠΠΟΚΡΑΤΗΣ','Aquí nació, hacia el 460, Hipócrates, de la familia de los Asclepíadas, médicos que dicen descender de Asclepio. Ya es muy viejo; sus discípulos escriben libros que observan al enfermo y buscan causas naturales. Platón lo cita como modelo de médico.',-90,60,I,A_(['Platón, Protágoras 311b y Fedro 270c'],['J. Jouanna, Hippocrate (1992)']));}};
// ---- CNIDO (mar al sur, +z): la ciudad vieja y el Triopio
MF.cnido={mode:'atenas',site:[180,40,22],
 build(I){mfStoa(I,-40,-40,{name:'Pórtico',len:34,rot:0});mfWall(I,[[-150,-130],[60,-130],[80,60],[-150,80]],{h:5,gates:[[-150,-20]]});
  mfStele('cni_vieja','La Cnido de ahora','ΚΝΙΔΟΣ','Esta es la Cnido de antes del traslado: muchos arqueólogos creen que, hacia el 360, la ciudad se mudará a la punta de la península, con dos puertos. Cnido pertenece a la hexápolis doria, que celebra sus juegos en el santuario de Apolo Triopio. Sus médicos rivalizan con los de Cos; Ctesias, el médico del rey de Persia, es de aquí.',-30,-20,I,A_(['Heródoto I 144 y 174','Estrabón XIV 2, 15'],['N. Tuna; G. Bean, Turkey beyond the Maeander'],['El momento del traslado de Cnido se discute.']));
  mfStele('cni_batalla','La batalla de Cnido','ΝΑΥΜΑΧΙΑ','Hace ocho años, frente a esta costa, el ateniense Conón, al mando de la flota del rey de Persia, destruyó la escuadra de Esparta. Fue el fin del dominio naval espartano; con el oro persa, Conón volvió a Atenas y reconstruyó los Muros Largos.',150,120,I,A_(['Jenofonte, Helénicas IV 3, 10-12','Diodoro XIV 83']));}};
// ---- SAMOTRACIA (isla): el santuario de los Grandes Dioses, todavía sencillo
MF.samotracia={mode:'atenas',temple:null,site:[90,-120,26],
 build(I){const s=mfW(I,90,-120);{const g=grp(s[0],terrainH(s[0],s[1]),s[1],0);const r=new THREE.Mesh(new THREE.DodecahedronGeometry(3.5,0),mfMat('#6a5a6a'));r.scale.set(1.4,0.6,1);r.position.y=1;g.add(r);addCirc(s[0],s[1],4);}
  mfBuilding(I,110,-150,14,10,5,0,'Sala de iniciación','#cfc4ae');mfWall(I,[[-160,-60],[-80,-160],[20,-170],[-40,-30]],{h:5,gates:[[-100,-45]]});
  mfStele('sam_grandes','Los Grandes Dioses','ΜΕΓΑΛΟΙ ΘΕΟΙ','En este valle, junto a una roca sagrada, se celebran los misterios de los Grandes Dioses, a los que los griegos llaman Cabiros. Los iniciados prometen protección en el mar. Heródoto dice que el que ha sido iniciado aquí sabe por qué los atenienses hacen las estatuas de Hermes con el falo erecto. Por ahora el santuario es sencillo: los grandes edificios de mármol (el Hieron, el Arsinoeion, la Victoria alada) se harán en los siglos siguientes.',70,-100,I,A_(['Heródoto II 51','Aristófanes, La paz 277-278'],['K. Lehmann, Samothrace. A Guide (6.ª ed. 1998)'],['Lo monumental del santuario es posterior al 340.']));}};
// ---- TASOS (isla): murallas con puertas esculpidas, ágora, Heracleo y teatro
MF.tasos={mode:'atenas',site:[90,-110,24],tx:-20,tz:60,pads:[[-20,-30,28],[-110,-110,20]],
 build(I){mfWall(I,[[-190,140],[-200,-60],[-120,-170],[40,-180],[170,-120],[180,40]],{h:7,open:true,gates:[[-200,40],[-160,-115],[100,-150]]});
  mfStoa(I,-20,-30,{name:'Pórtico del ágora',len:46,rot:0});mfTheatre(I,-110,-110,8,0.6,{rows:7});
  mfStele('tas_puertas','Las puertas con relieves','ΠΥΛΑΙ','Las murallas de Tasos, de mármol de la isla, tienen puertas con relieves de dioses: Sileno con la copa, Heracles arquero, Hermes con las Gracias. La isla es rica por sus minas de oro y por el vino, y por las minas del monte Pangeo, en la costa de enfrente. Su colono más famoso fue el poeta Arquíloco, que tiró el escudo en una batalla y escribió versos sobre ello.',-190,40,I,A_(['Heródoto VI 46-47','Arquíloco, fr. 5 West'],['Y. Grandjean y F. Salviat, Guide de Thasos (2000)']));
  mfStele('tas_heracleo','El Heracleo','ΗΡΑΚΛΕΙΟΝ','Los tasios veneran a Heracles como dios y como héroe a la vez. Heródoto vino aquí a ver su santuario, que según él fundaron los fenicios cinco generaciones antes del nacimiento del Heracles griego. Aquí nació también el pintor Polignoto, que pintó la Stoa Pecile de Atenas.',90,-90,I,A_(['Heródoto II 44','Pausanias X 25-31 (Polignoto)'],['Grandjean y Salviat (2000)']));}};
// ---- SICIÓN (en el 386, junto al mar; la meseta será del 303)
MF.sicion={mode:'atenas',site:[90,-110,22],
 build(I){mfStoa(I,-40,-50,{name:'Pórtico de los pintores',len:36,rot:0});mfWall(I,[[-160,-150],[60,-160],[90,80],[-150,90]],{h:5,gates:[[-160,-30]]});
  mfStele('sic_baja','La ciudad baja','ΣΙΚΥΩΝ','En el 386 Sición está en la llanura junto al golfo de Corinto. En el 303, Demetrio Poliorcetes la trasladará a la meseta de arriba, más fácil de defender: allí estará el teatro que se visita hoy. Sición tiene tesoro propio en Olimpia y en Delfos, y fue la primera en tener tiranos que se mantuvieron un siglo, los Ortagóridas, como Clístenes.',-40,-20,I,A_(['Diodoro XX 102','Heródoto V 67-68 y VI 126-131','Pausanias II 7'],['A. Griffin, Sikyon (1982)']));
  mfStele('sic_pintores','La escuela de los pintores','ΓΡΑΦΙΚΗ','Sición es famosa por sus pintores y escultores. Dicen que aquí se inventó el dibujo, siguiendo la sombra de una cara en la pared. Eupompo funda en estos años una escuela; Pánfilo, su discípulo, enseñará al gran Apeles. Algunos autores dicen que el escultor Policleto, el del canon, era de Sición, aunque trabajó sobre todo en Argos.',-30,-70,I,A_(['Plinio, Historia natural XXXV 15, 75-77 y 151'],[],['Plinio escribe mucho después; las fechas de los pintores son aproximadas.']));}};
// ---- LEMNOS (isla): Hefestia y su Cabirio
MF.lemnos={mode:'atenas',site:[80,-120,22],
 build(I){mfBuilding(I,120,-140,14,10,5,0,'Cabirio','#cfc4ae');mfStoa(I,-20,-40,{name:'Pórtico de Hefestia',len:30,rot:0});
  mfStele('lem_hefestia','Hefestia y el Cabirio','ΗΦΑΙΣΤΙΑ','En la costa nordeste de Lemnos está Hefestia, la ciudad del dios herrero, que cayó aquí cuando Zeus lo arrojó del Olimpo. Cerca, un santuario de los Cabiros con misterios, como el de Samotracia. Lemnos tiene colonos atenienses desde hace un siglo, y la paz del Rey de este año la deja, con Imbros y Esciros, en manos de Atenas.',100,-110,I,A_(['Ilíada I 590-594','Jenofonte, Helénicas V 1, 31'],['L. Beschi, «Il Kabirion di Lemno»']));}};
// ---- ÍTACA (isla): la cueva de los trípodes
MF.itaca={mode:'atenas',site:[-80,-120,20],
 build(I){const[x,z]=mfW(I,-120,-40);try{caveMouth(x,z,0);}catch(e){}
  for(let i=0;i<6;i++){const[tx,tz]=mfW(I,-110+i*3,-30),g=grp(tx,terrainH(tx,tz),tz,0);for(let k=0;k<3;k++)box(0.06,1,0.06,M.bronze,Math.cos(k*2.1)*0.25,0.5,Math.sin(k*2.1)*0.25,g);const c=new THREE.Mesh(new THREE.SphereGeometry(0.32,10,6,0,TAU,Math.PI/2,Math.PI/2),M.bronze);c.position.y=1.15;g.add(c);}
  mfStele('ita_trpodes','La cueva de los trípodes','ΣΠΗΛΑΙΟΝ','En una cueva junto a la bahía de Polis se dejan desde hace siglos trípodes de bronce como ofrenda; los itacenses veneran aquí a las ninfas y a Ulises. En la Odisea (XIII 13-22 y 363-371) los feacios regalan trípodes a Ulises y él los esconde en una cueva de las ninfas al volver a casa. En 1930 se encontraron allí doce trípodes de los siglos IX-VIII a.C.',-100,-20,I,A_(['Odisea XIII 13-22 y 363-371'],['S. Benton, «Excavations in Ithaca III», BSA 35 (1934-35)']));}};
// ---- CEFALENIA (isla): las cuatro ciudades
MF.cefalonia={mode:'atenas',site:[90,-110,22],
 build(I){mfWall(I,[[-180,-60],[-120,-140],[-60,-60],[-120,10]],{h:5,gates:[[-90,-25],[-150,-25]]});
  mfStele('cef_tetrapolis','Las cuatro ciudades','ΤΕΤΡΑΠΟΛΙΣ','Cefalenia no es una ciudad sino cuatro: Same, Pale, Cranios y Pronos. Tucídides las cuenta como aliadas de Atenas en la guerra. En lo alto del monte Eno, cubierto de abetos, está el santuario de Zeus Eneso. En la Ilíada, los cefalenios son súbditos de Ulises.',-120,-50,I,A_(['Tucídides II 30','Ilíada II 631-637','Estrabón X 2, 13-15']));}};
// ---- LÉUCADE: el canal de los corintios y el salto de la roca blanca
MF.leucade={mode:'atenas',site:[100,-120,24],
 build(I){{const[x,z]=mfW(I,-210,0);const c=new THREE.Mesh(new THREE.PlaneGeometry(14,300),new THREE.MeshPhongMaterial({color:'#4f8a96',shininess:70}));c.rotation.x=-Math.PI/2;c.position.set(x,terrainH(x,z)+0.15,z);scene.add(c);}
  {const[x,z]=mfW(I,150,-160);const r=new THREE.Mesh(new THREE.BoxGeometry(30,26,20),mfMat('#f2efe6'));r.position.set(x,terrainH(x,z)+10,z);scene.add(r);addBox(x,z,30,20,0);}
  mfStele('leu_canal','Una isla hecha a mano','ΔΙΟΡΥΚΤΟΣ','Léucade era una península; los colonos corintios, en el siglo VII, cortaron el istmo con un canal y la convirtieron en isla. El canal se llena de arena y hay que dragarlo; en el 425, los peloponesios arrastraron sus barcos por tierra para cruzarlo.',-190,-20,I,A_(['Estrabón X 2, 8','Tucídides III 81 y IV 8']));
  mfStele('leu_roca','La roca blanca','ΛΕΥΚΑΤΑΣ','En el cabo sur, el acantilado blanco que da nombre a la isla, está el templo de Apolo Leucatas. Cada año, para alejar los males, arrojan al mar a un condenado con plumas y aves atadas que frenen la caída, y lo recogen abajo en barcas. La leyenda dirá que Safo se tiró desde aquí por amor.',130,-140,I,A_(['Estrabón X 2, 9','Menandro, La leucadia (fr.)'],[],['El salto de Safo es una leyenda tardía.']));}};
// ---- ZACINTO: las fuentes de pez
MF.zacinto={mode:'atenas',site:[90,-110,22],lake:[-120,60,40,26],
 build(I){mfStele('zac_pez','Las fuentes de pez','ΠΙΣΣΑ','Heródoto vio en Zacinto unos lagos de los que se saca pez para calafatear barcos: las muchachas atan ramas de mirto a una pértiga, las hunden y sacan la pez pegada, que huele como el asfalto de Babilonia. Las fuentes siguen ahí, en Keri.',-90,20,I,A_(['Heródoto IV 195','Plinio XXXV 178']));}};
// ---- CIME: la ciudad eolia
MF.cime={mode:'atenas',site:[60,-120,22],
 build(I){mfMole(I,[150,-60],[200,-60]);mfStoa(I,-30,-40,{name:'Pórtico del ágora',len:34,rot:0});mfWall(I,[[-150,-150],[100,-160],[140,90],[-150,90]],{h:5,gates:[[-150,-30]]});
  mfStele('cim_hesiodo','La ciudad de Hesíodo y de Éforo','ΚΥΜΗ','Cime es la mayor ciudad eolia de Asia. De aquí salió el padre de Hesíodo, que, pobre, se fue a Ascra, en Beocia, «aldea mala en invierno, dura en verano y nunca buena». Y aquí ha nacido hace pocos años Éforo, que escribirá la primera historia universal griega. Con la paz del Rey de este año, Cime vuelve a quedar bajo el rey de Persia.',-20,-20,I,A_(['Hesíodo, Trabajos y días 633-640','Estrabón XIII 3, 6','Jenofonte, Helénicas V 1, 31']));}};
// ---- OPUNTE: la capital de los locrios
MF.opunte={mode:'atenas',site:[60,-130,20],
 build(I){mfWall(I,[[-140,-140],[80,-150],[100,60],[-140,70]],{h:5,gates:[[-140,-30]]});
  mfStele('opu_doncellas','Las doncellas locrias','ΛΟΚΡΙΔΕΣ','Por el sacrilegio de Áyax el menor, que arrancó a Casandra del altar de Atenea en Troya, los locrios envían desde hace siglos dos doncellas a Ilión cada año, como castigo. Allí viven barriendo el templo de Atenea; los troyanos intentan matarlas si las cogen al entrar.',-40,-40,I,A_(['Eneas el Táctico 31, 24','Polibio XII 5','Estrabón XIII 1, 40']));}};
// ---- ANFISA y DÓRIDE: un poco más
MF.anfisa={mode:'atenas',site:[100,-90,22],build(I){mfWall(I,[[-100,-160],[40,-170],[60,-40],[-110,-40]],{h:6,gates:[[-110,-100]]});}};
MF.doride={mode:'atenas',site:[80,-120,22],build(I){mfWall(I,[[-60,-60],[30,-70],[40,10],[-60,20]],{h:4,noTowers:true,gates:[[-10,15]]});}};
mfHook();
