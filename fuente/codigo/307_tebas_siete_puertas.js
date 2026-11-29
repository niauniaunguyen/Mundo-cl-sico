// ============================================================ TEBAS DE LAS SIETE PUERTAS, A ESCALA (29/11)
// Antes, Tebas era solo la Cadmea: un círculo de 160 m de radio con las siete puertas. Ahora, a partir del mapa de Invicta (Tebas en
// época clásica) comprobado con la arqueología:
//  · la CADMEA, la acrópolis: una meseta alargada de norte a sur, de unos 700 m de largo y 300-400 de ancho (unas 20 ha), entre dos
//    arroyos, el Dirce al oeste y el Estrofia al este (S. Symeonoglou, The Topography of Thebes, 1985; Pausanias IX 5-12);
//  · la CIUDAD BAJA amurallada alrededor, sobre todo al norte y al oeste, con un circuito de unos 7 km (Heráclides Crítico, s. III a.C.,
//    da 43 estadios: unos 7,6 km; Symeonoglou calcula unas 330 ha dentro de las murallas). En el mapa de Invicta, 1,7 × 1,3 km;
//  · el ISMENO, fuera de la muralla al este; el santuario de Apolo Ismenio, en una colina al sureste, fuera de la puerta Electra; el
//    Heracleo y la casa de Anfitrión, junto a la puerta Electra (Pausanias IX 10-11);
//  · las SIETE PUERTAS en el circuito exterior, con los nombres de Esquilo y Pausanias; dónde estaba cada una se discute: aquí se siguen,
//    aproximadamente, las propuestas de Symeonoglou (Electra al sur, Prétide al este, Homolóide al noreste...).
// Lo que no sabemos y el mapa inventa: la trama de las calles y la densidad de casas; aquí también es aproximada.
// RENDIMIENTO: las casas (unas 2.000) son instancias de dos cajas (muro y tejado) agrupadas por barrios de 250 m; los barrios a más de
// 900 m de la cámara se ocultan. Las colisiones y las huellas de casa (para las escenas de los barrios) sí son de cada casa.
const TB7={K:4,c:[472,262],built:false,chunks:[],houses:0};
const TB7P=(px,py)=>[(px-TB7.c[0])*TB7.K,(py-TB7.c[1])*TB7.K];
// los contornos, sacados del mapa (píxeles del mapa → metros desde el centro del destino; el norte, arriba)
const TB7_OUT=[[265,160],[285,125],[330,96],[490,100],[505,135],[550,115],[600,120],[630,105],[668,115],[670,180],[655,215],[660,270],[665,330],[680,385],[685,425],[640,415],[600,395],[560,398],[520,393],[470,368],[330,382],[258,382],[258,330],[262,272]].map(p=>TB7P(p[0],p[1]));
const TB7_CAD=[[505,255],[548,215],[583,222],[586,262],[578,300],[586,330],[578,395],[525,392],[480,345],[490,300]].map(p=>TB7P(p[0],p[1]));
const TB7_RIV={dirce:[[468,640],[470,470],[475,385],[492,300],[500,220],[500,140],[508,-20]],estrofia:[[585,640],[590,470],[598,395],[605,300],[600,200],[600,120],[606,-20]],ismeno:[[740,640],[715,470],[700,390],[690,300],[690,200],[690,120],[682,-20]],oeste:[[160,640],[215,450],[238,300],[248,160],[240,-20]]};
// las puertas: [nombre, x, y en el mapa, hacia dónde va el camino]
const TB7_GATES=[['Electra',545,396,'Platea y Atenas'],['Prétide',665,320,'Calcis'],['Homolóide',668,150,'el monte Hómole'],['Ogigia',520,118,'Onquesto'],['Hipsista',420,97,'Tespias'],['Crenea',290,122,'la fuente'],['Neíta',262,250,'Tanagra (camino del oeste)']];
function tb7In(P,x,z){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}
function tb7SegD(x,z,L){let d=1e9;for(let i=0;i<L.length-1;i++){const[a,b]=[L[i],L[i+1]],dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1);d=Math.min(d,Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz));}return d;}
// ---------- el relieve: la Cadmea alargada (sustituye al círculo de antes)
{const f=defineMainlandLayout;defineMainlandLayout=function(){const r=f.apply(this,arguments);try{tb7Layout();}catch(e){console.warn('Tebas',e);}return r;};}
function tb7Layout(){const B=ISLANDS.find(I=>I.id==='tebas');if(!B)return;
  B.blobs=B.blobs.filter(b=>!(Math.abs(b.x-(B.x+60))<1&&Math.abs(b.z-B.z)<1)&&!(Math.abs(b.x-(B.x+330))<1&&Math.abs(b.z-(B.z+70))<1));
  B.pads=B.pads.filter(p=>p!==B.cadmea&&p!==B.ismen&&p!==B.dirce&&p!==B.arrive);
  const X=(p)=>[B.x+p[0],B.z+p[1]];
  // la meseta: cinco montes en fila y allanamientos a la misma altura
  const axis=[[262,-150],[250,-20],[240,110],[235,240],[225,380]];for(const a of axis)B.blobs.push({x:B.x+a[0],z:B.z+a[1],R:230,H:22});
  const h0=islandBase(B,B.x+240,B.z+110)+2;B.cadPads=axis.map((a,i)=>pad(B,a[0],a[1],i===4?120:150,0,h0));B.cadmea=B.cadPads[2];B.cadmea.r=150;
  // la colina del Ismenion, al sureste, fuera de la puerta Electra
  B.blobs.push({x:B.x+570,z:B.z+720,R:90,H:14});B.ismen=pad(B,570,720,24);
  B.dirce=pad(B,-20,430,30,0,3);B.arrive=pad(B,300,1030,24,0,3);
  TB7.B=B;}
// ---------- la construcción
{const f=buildThebes;buildThebes=function(){try{tb7Build();}catch(e){console.warn('Tebas',e);try{f.apply(this,arguments);}catch(e2){}}};}
function tb7Mat(c){return new THREE.MeshLambertMaterial({color:c});}
function tb7Build(){const B=ISLANDS.find(I=>I.id==='tebas');if(!B||TB7.built)return;TB7.built=true;const c=B.cadmea,gy=c.h,W=p=>[B.x+p[0],B.z+p[1]];
  const R0=mulberry32(7007),rr0=(a,b)=>a+(b-a)*R0();
  // ríos: Dirce y Estrofia a los lados de la Cadmea, Ismeno fuera de la muralla al este, otro arroyo al oeste
  for(const k in TB7_RIV){const pts=TB7_RIV[k].map(p=>W(TB7P(p[0],p[1])));try{riverRibbon(pts,k==='ismeno'?9:5);}catch(e){}}
  // murallas: la exterior (con las siete puertas) y la de la Cadmea
  const wm=lam('#b5a37e'),tw=lam('#a8966f');const gates=TB7_GATES.map(g=>({n:g[0],to:g[3],p:TB7P(g[1],g[2])}));
  const wall=(P,hh,th,gapAt)=>{for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/30));
      for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n,ax=a[0]+(b[0]-a[0])*t0,az=a[1]+(b[1]-a[1])*t0,bx=a[0]+(b[0]-a[0])*t1,bz=a[1]+(b[1]-a[1])*t1,mx=(ax+bx)/2,mz=(az+bz)/2;
        if(gapAt&&gapAt.some(g=>Math.hypot(g.p[0]-mx,g.p[1]-mz)<14))continue;const[wx,wz]=W([mx,mz]),A=W([ax,az]),Bp=W([bx,bz]),g0=Math.min(terrainH(A[0],A[1]),terrainH(Bp[0],Bp[1]));
        const m=box(th,hh+3,Math.hypot(bx-ax,bz-az)+0.4,wm,wx,g0+hh/2-1.5,wz);m.rotation.y=Math.atan2(bx-ax,bz-az);addSeg(A[0],A[1],Bp[0],Bp[1],th/2);
        if(k===0&&i%2===0){const t=box(7,hh+4,7,tw,A[0],terrainH(A[0],A[1])+(hh+4)/2-1.5,A[1]);t.rotation.y=m.rotation.y;addCirc(A[0],A[1],4);}}}};
  wall(TB7_OUT,7,2.4,gates);wall(TB7_CAD,9,2.8,[{p:TB7P(545,394)},{p:TB7P(548,217)},{p:TB7P(484,330)}]);
  for(const g of gates){const[x,z]=W(g.p);for(const s of[-1,1]){const q=[x+s*8,z];box(7,12,7,tw,q[0],terrainH(q[0],q[1])+4.5,q[1]);addCirc(q[0],q[1],4);}}
  footprints.push({x:c.x,z:c.z,r:150,c:'#cdbf9f',name:'Cadmea'});
  // en la Cadmea: el palacio de Cadmo en ruinas y el Tesmoforio (Pausanias IX 12 y 16)
  {const[px,pz]=W([232,90]);for(let i=0;i<5;i++)for(let j=0;j<4;j++){if(R0()<0.4)continue;const hh=rr0(0.5,1.8);box(9,hh+1,0.8,lam('#bdb091'),px+i*9-18,gy+hh/2-0.5,pz+j*9-13);addSeg(px+i*9-22.5,pz+j*9-13,px+i*9-13.5,pz+j*9-13,0.4);}
   footprints.push({x:px,z:pz,r:30});
   place('palacio_cadmo','Ruinas del palacio de Cadmo','ΚΑΔΜΕΙΟΝ','Restos de un palacio muy antiguo en lo alto de la Cadmea. Los tebanos enseñan aquí la estancia nupcial de Sémele, la hija de Cadmo, a la que Zeus fulminó con su rayo cuando ella le pidió verlo en todo su esplendor. Los arqueólogos han encontrado en la Cadmea un palacio micénico de la Edad del Bronce, con tablillas en lineal B y sellos de Oriente.',px+26,pz+4,0);}
  {const[x,z]=W([180,250]);temple({name:'Templo de Deméter Tesmófora',x,z,rot:Math.PI/2,W:8,L:14,nW:4,prostyle:true,colD:0.6,colH:4.6,gy,cella:{w:7,l:8.5,oz:-1.5,door:2.2}});footprints.push({x,z,r:14});}
  NPC_POS.epaminondas=[c.x+46,c.z-4,0];NPC_POS.ismenias=[c.x+70,c.z+26,-Math.PI/2];
  place('cadmea','La Cadmea','ΚΑΔΜΕΙΑ','La acrópolis de Tebas: una meseta alargada de unos 700 metros de norte a sur, entre los arroyos Dirce y Estrofia, fortificada según el mito por Cadmo. Aquí están los edificios de gobierno, los templos más antiguos y las casas de las familias nobles; la ciudad baja la rodea por el norte, el este y el oeste. Cuatro años después de tu visita, en el 382, un general espartano la ocupará a traición con ayuda de los tebanos partidarios de Esparta.',c.x+60,c.z+8,0);
  // la puerta Electra: las siete puertas, la casa de Anfitrión y el Heracleo
  {const g=gates[0],[x,z]=W(g.p);place('siete_puertas','Las siete puertas de Tebas','ΕΠΤΑΠΥΛΟΙ ΘΗΒΑΙ','Tebas es famosa por sus siete puertas, que Esquilo nombra en Los siete contra Tebas: Electra, Prétide, Neíta, Crenea, Hipsista, Ogigia y Homolóide. Ante ellas lucharon los siete jefes que acompañaban a Polinices contra su hermano Eteocles. Esta es la puerta Electra, al sur, por donde llega el camino de Platea y de Atenas. Dónde estaba cada una de las otras se discute; aquí siguen, más o menos, la propuesta del arqueólogo Symeonoglou.',x-14,z-16,0);
   const ha=[x-40,z-30];courtyardHouse(ha[0],ha[1],0,12,11,3.6,false,true);place('casa_anfitrion','Casa de Anfitrión','ΟΙΚΙΑ ΑΜΦΙΤΡΥΩΝΟΣ','Junto a la puerta Electra, los tebanos enseñan las ruinas de la casa de Anfitrión, donde nació Heracles: hijo de Zeus, que tomó la apariencia de Anfitrión para unirse a su esposa Alcmena. Por eso Heracles es el gran héroe de Tebas.',ha[0]+10,ha[1]+10,0);
   const hx=x-90,hz=z+150;temple({name:'Heracleo de Tebas',x:hx,z:hz,rot:0,W:8,L:14,nW:4,prostyle:true,colD:0.6,colH:4.6,cella:{w:7,l:8.5,door:2.2}});footprints.push({x:hx,z:hz,r:14});
   place('heracleo_tebas','El Heracleo y el regalo de Trasibulo','ΗΡΑΚΛΕΙΟΝ','El santuario de Heracles, fuera de la puerta Electra, junto al gimnasio de Yolao, su sobrino y compañero. Dentro hay dos grandes estatuas de mármol, una Atenea y un Heracles, obra del escultor ateniense Alcámenes. Las dedicó Trasibulo: en el 404, cuando los Treinta Tiranos gobernaban Atenas, Tebas acogió a los demócratas desterrados, y desde aquí salió Trasibulo con setenta hombres a tomar la fortaleza de File.',hx+14,hz+8,0);
   place('anguilas','Las anguilas del Copais','ΕΓΧΕΛΥΣ ΚΩΠΑΪΣ','Al norte de Tebas se extiende el lago Copais, rodeado de cañaverales: de ahí salen las cañas para los aulós, las flautas, y las anguilas más famosas de Grecia. En Los acarnienses de Aristófanes, un beocio llega al mercado de Atenas con patos, liebres, tordos y anguilas del Copais, y el ateniense las recibe como a una diosa. Los atenienses se burlan de los beocios: dicen que son gordos, comilones y lentos, «cerdos beocios».',x+30,z-60,0);}
  // las otras puertas: un letrero con su nombre
  gates.slice(1).forEach((g,i)=>{const[x,z]=W(g.p),dx=g.p[0],dz=g.p[1],l=Math.hypot(dx,dz)||1;place('tb7_'+g.n.toLowerCase().replace(/[^a-z]/g,''),'Puerta '+g.n,'ΠΥΛΑΙ','La puerta '+g.n+', una de las siete de Tebas. Por aquí sale el camino hacia '+g.to+'. Su situación exacta se discute: los textos (Esquilo, Eurípides, Pausanias) dan los nombres, pero no siempre el orden.',x-dx/l*20,z-dz/l*20,0);});
  // el Dirce y la casa de Píndaro (al otro lado del Dirce: Pausanias IX 25, 3)
  {const d=B.dirce;const w=new THREE.Mesh(new THREE.CircleGeometry(1,28),new THREE.MeshPhongMaterial({color:'#3f7a8a',shininess:80}));w.rotation.x=-Math.PI/2;w.scale.set(11,7,1);w.position.set(d.x,d.h+0.08,d.z);scene.add(w);
   for(let i=0;i<18;i++){const a=i/18*TAU;addCirc(d.x+Math.cos(a)*10.5,d.z+Math.sin(a)*6.5,1);}footprints.push({x:d.x,z:d.z,r:22});
   blockBuilding({name:'Fuente Dirce',x:d.x,z:d.z-12,rot:0,w:12,d:5,h:4,mat:M.limestone});
   const pp=[d.x-70,d.z-30];courtyardHouse(pp[0],pp[1],0,13,12,3.8,true,true);NPC_POS.pelopidas=[d.x+12,d.z+2,Math.PI/2];
   place('dirce','Fuente Dirce','ΔΙΡΚΗ','La fuente sagrada de Tebas, junto al arroyo del mismo nombre, al oeste de la Cadmea. Según el mito, Dirce, esposa del rey Lico, maltrató a Antíope, madre de los gemelos Anfión y Zeto; cuando estos crecieron, la ataron a un toro salvaje y la arrojaron aquí. Anfión construyó después las murallas de Tebas: las piedras se movían solas al son de su lira.',d.x-14,d.z+4,0);
   place('casa_pindaro','Casa de Píndaro','ΟΙΚΙΑ ΠΙΝΔΑΡΟΥ','Aquí, al otro lado del Dirce, vivió Píndaro (c. 518-438), el gran poeta de las odas para los vencedores de los juegos. Su casa se respeta como un lugar casi sagrado. Medio siglo después de tu visita, cuando Alejandro Magno arrase Tebas en el 335, ordenará respetar solo esta casa.',pp[0],pp[1]+10,0);}
  // el Ismenion
  {const s=B.ismen;temple({name:'Templo de Apolo Ismenio',x:s.x,z:s.z,rot:Math.PI/2,W:11,L:23,nW:6,nL:11,colD:0.85,colH:5.4,gy:s.h,cella:{w:7.4,l:13,door:2.4,antis:3,antisCols:true}});footprints.push({x:s.x,z:s.z,r:20});
   place('ismenion','Ismenion','ΙΣΜΗΝΙΟΝ','Santuario de Apolo Ismenio, en una colina junto al río Ismeno, fuera de la puerta Electra. Aquí se consultaba al dios y se dedicaban trípodes; Heródoto vio en él trípodes con inscripciones en «letras cadmeas», que atribuyó a tiempos de Edipo y Layo.',s.x+20,s.z+8,0);}
  place('tebas_ciudad','La ciudad baja','ΘΗΒΑΙ','Alrededor de la Cadmea se extiende la ciudad baja, con su propia muralla de unos siete kilómetros: casas de adobe sobre zócalo de piedra, huertos y talleres entre los arroyos. Tebas es, con Atenas y Esparta, una de las grandes ciudades de Grecia. Este mismo año la paz del Rey ha disuelto la liga de los beocios que ella dirigía.',...W(TB7P(420,240)),0);
  // llegada por el camino de Platea
  {const a=B.arrive;arriero('tebas',a.x+3,a.z+3,0);PORTS.tebas={x:a.x-4,z:a.z,yaw:0,label:'Tebas'};
   footprints.push({x:a.x,z:a.z,r:20});}
  tb7Houses(B,W,R0,rr0);
  islandVillagers(B,c.x+20,c.z+60,5,['La Cadmea es nuestra; que no se les ocurra a los espartanos.','En el Ismenion hay trípodes que dicen que son del tiempo de Edipo.','Píndaro vivía al otro lado del Dirce; su casa no la toca nadie.']);}
// ---------- las casas: instancias por barrios
function tb7Houses(B,W,R0,rr0){const S=15,cells=new Map(),dummy=new THREE.Object3D(),open=[[TB7P(380,330),150],[TB7P(300,240),90],[TB7P(430,300),70]];
  const riv=Object.values(TB7_RIV).map(L=>L.map(p=>TB7P(p[0],p[1])));const nearPlace=(x,z)=>PLACES.some(q=>Math.abs(q.x-x)<26&&Math.abs(q.z-z)<26&&Math.hypot(q.x-x,q.z-z)<26);
  const bigFp=footprints.filter(f=>f.r&&f.r>10&&f.r<100&&Math.abs(f.x-B.x)<1300);
  let n=0;for(let gx=-880;gx<=880;gx+=S)for(let gz=-700;gz<=700;gz+=S){
    if(Math.abs(gx)%(S*5)<1||Math.abs(gz)%(S*6)<1)continue;   // calles
    const lx=gx+rr0(-2,2),lz=gz+rr0(-2,2);const inC=tb7In(TB7_CAD,lx,lz);if(!tb7In(TB7_OUT,lx,lz))continue;
    if(R0()<(inC?0.12:0.22))continue;if(open.some(([p,r])=>Math.hypot(lx-p[0],lz-p[1])<r))continue;
    if(riv.some(L=>tb7SegD(lx,lz,L)<12))continue;
    let wallD=1e9;for(const P of[TB7_OUT,TB7_CAD])for(let i=0;i<P.length;i++)wallD=Math.min(wallD,tb7SegD(lx,lz,[P[i],P[(i+1)%P.length]]));if(wallD<9)continue;
    const[x,z]=W([lx,lz]);if(nearPlace(x,z)||bigFp.some(f=>Math.hypot(f.x-x,f.z-z)<f.r+8))continue;
    const w=rr0(9,12.5),d=rr0(9,12.5),a=(R0()<0.5?0:Math.PI/2)+rr0(-0.05,0.05);
    let lo=1e9,hi=-1e9;for(const[i,j]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const h=terrainH(x+i*w/2,z+j*d/2);lo=Math.min(lo,h);hi=Math.max(hi,h);}if(hi-lo>2.2||lo<0.6)continue;
    const h=rr0(3.2,4.4)+(R0()<0.1?2.6:0);const k=Math.floor(lx/250)+','+Math.floor(lz/250);let C=cells.get(k);if(!C)cells.set(k,C=[]);C.push([x,lo,z,w,d,h,a]);
    addBox(x,z,w,d,a,0.25);footprints.push({x,z,w,d,a,house:true});n++;}
  const geo=new THREE.BoxGeometry(1,1,1),wallM=tb7Mat('#d8ccb0'),wallM2=tb7Mat('#c8b48e'),roofM=tb7Mat('#a85a3a'),flatM=tb7Mat('#b8a27e');
  for(const[k,L]of cells){const g=new THREE.Group();let cx=0,cz=0;for(const q of L){cx+=q[0];cz+=q[2];}cx/=L.length;cz/=L.length;
    const mk=(mat,list,f)=>{if(!list.length)return;const im=new THREE.InstancedMesh(geo,mat,list.length);list.forEach((q,i)=>{f(q);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix);});im.castShadow=true;im.receiveShadow=true;g.add(im);};
    const A=L.filter((q,i)=>i%3),Bq=L.filter((q,i)=>!(i%3)),tiled=L.filter((q,i)=>i%4!==1),flat=L.filter((q,i)=>i%4===1);
    const wallF=q=>{dummy.position.set(q[0],q[1]+q[5]/2-0.4,q[2]);dummy.rotation.set(0,q[6],0);dummy.scale.set(q[3],q[5]+0.8,q[4]);};
    mk(wallM,A,wallF);mk(wallM2,Bq,wallF);
    mk(roofM,tiled,q=>{dummy.position.set(q[0],q[1]+q[5]+0.35,q[2]);dummy.rotation.set(0,q[6],0);dummy.scale.set(q[3]+0.8,0.7,q[4]+0.8);});
    mk(flatM,flat,q=>{dummy.position.set(q[0],q[1]+q[5]+0.12,q[2]);dummy.rotation.set(0,q[6],0);dummy.scale.set(q[3]+0.4,0.25,q[4]+0.4);});
    scene.add(g);TB7.chunks.push({g,x:cx,z:cz});}
  TB7.houses=n;}
// los barrios lejanos se ocultan
function tb7Tick(){if(!TB7.chunks.length)return;const now=performance.now();if(now-(TB7.t||0)<500)return;TB7.t=now;const p=camera.position;for(const C of TB7.chunks){const v=Math.hypot(C.x-p.x,C.z-p.z)<900;if(C.g.visible!==v)C.g.visible=v;}}
{const f=gfTick;gfTick=function(dt){const r=f.apply(this,arguments);try{tb7Tick();}catch(e){}return r;};}
function tb7Report(){return 'Tebas: casas '+TB7.houses+' en '+TB7.chunks.length+' barrios ('+TB7.chunks.filter(c=>c.g.visible).length+' visibles)';}
