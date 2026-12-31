// ============================================================ SAEPINUM EN EL AÑO 80 d.C. (21/12)  ·  ?sae80=0 vuelve al mapa anterior
// El mapa de «Samnium · Saepinum» tenía una muralla rectangular con dos arcos, un foro, una basílica, un teatro, casas sueltas y
// la cañada de los rebaños de norte a sur. Ahora, girado un poco (el tratturo, que de verdad va de noroeste a sureste, aquí va de
// oeste a este):
//  · la muralla de piedra con torres redondas que pagaron Tiberio y Druso, con sus cuatro puertas: Bovianum (oeste), Beneventum
//    (este), el Tammaro (norte) y Terravecchia (sur), y las estatuas de los prisioneros en la de Bovianum;
//  · el tratturo, que dentro de la muralla es la calle mayor (el decumano); el cardo de puerta a puerta;
//  · el foro con su templo, la curia y las bases de estatuas; la basílica con su patio de columnas; el mercado con el patio de seis
//    lados; la fuente del grifo; el teatro, con la grada apoyada en la muralla; casas, el molino con su asno y un taller de lana;
//  · fuera: los mausoleos de los Numisios y de Ennio Marso, el puesto del arrendatario de los pastos que cuenta las ovejas, los
//    rebaños con sus perros blancos, el río Tammaro con su puente, los campos y, en el monte, la vieja fortaleza samnita.
// Licencias: el tratturo, mucho más estrecho (de verdad, unos 110 m); la fortaleza del monte y Pietrabbondante, mucho más cerca.
// Fuentes: Livio X 45; Varrón, Sobre la agricultura II 1, 16; II 2, 9 y II 9; Plinio VIII 190; CIL IX 2443 (muralla), 2438 (pastores,
//   posterior); Historia Augusta, Adriano 4, 8; M. Matteini Chiari (ed.), Saepinum; Soprintendenza del Molise, Altilia.
const SAE80={on:!/[?&]sae80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null,res:[]};
const SAE_WALL=[[-165,-158],[160,-168],[172,155],[-172,162]];
const SAE_G={boj:[-168.5,0],ben:[166.2,0],tam:[0,-163.1],ter:[0,158.5]};
const SAE_C={fo:[40,25,35,15],tp:[87,25],cu:[40,50],ba:[-32,-24],ma:[36,-26],gr:[-70,7],th:[-70,-126],mo:[-84,36],la:[104,40],im:[104,-28],
  nu:[-202,-18],en:[206,18],st:[-236,-26],tv:[-330,410]};
const SAE_TAM=[[330,560],[322,400],[340,250],[326,120],[334,0],[316,-150],[330,-300],[320,-450],[330,-575]];
const SAE_ROUTES={praeneste:[[-176,0],[-262,0],[-400,40],[-549,134]],atenas:[[-176,0],[-262,0],[-400,-40],[-549,-134]],
  picenum:[[0,-171],[0,-232],[-60,-330],[-138,-549]],caudium:[[0,166],[0,232],[30,380],[39,549]],apulia:[[174,0],[260,10],[400,60],[549,87]]};
function saeInit(){if(!SAE80.I)SAE80.I=ISLANDS.find(i=>i.id==='samnium');return SAE80.I;}
function saePolyD(lx,lz){const P=SAE_WALL;let inside=false,m=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];
  if((a[1]>lz)!==(b[1]>lz)&&lx<(b[0]-a[0])*(lz-a[1])/(b[1]-a[1])+a[0])inside=!inside;const t=paeSegT(lx,lz,a,b);m=Math.min(m,Math.hypot(lx-(a[0]+(b[0]-a[0])*t),lz-(a[1]+(b[1]-a[1])*t)));}
  return inside?-m:m;}
function saeIn(lx,lz,w){return saePolyD(lx,lz)<-(w||6);}
function saeT(lx,lz){return 23+0.025*lz+0.004*lx;}   // el llano de la ciudad, con una leve pendiente hacia el norte
// el terreno: la ciudad, llana y algo inclinada; alrededor, el valle de siempre
if(SAE80.on){const f=sqm0;SQM['samnium']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='samnium'||MODE!=='roma')return r;const I=saeInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z;if(Math.abs(lx)>240||Math.abs(lz)>240)return r;const d=saePolyD(lx,lz),t=saeT(lx,lz);if(d<=4)return t;return d<40?lerp(t,r,tibSS((d-4)/36)):r;};}
const SAE_EAR=new THREE.Color('#b3a684'),SAE_TRA=new THREE.Color('#8f9a62');
function saeCol(lx,lz,h,c){const d=saePolyD(lx,lz);if(d<6)c.lerp(SAE_EAR,0.6*(1-tibSS(Math.max(0,d)/6)));else if(Math.abs(lz-saeTrZ(lx))<22)c.lerp(SAE_TRA,0.35);}
function saeTrZ(lx){return lx<-176?0:lx<174?0:lx<400?(lx-174)/226*50:50+(lx-400)/175*25;}   // el eje del tratturo
function saePre(){if(!SAE80.on||MODE!=='roma')return;const I=saeInit();if(!I)return;try{const C=SAE_C;
  I.pads=I.pads.filter(p=>p!==I.town);
  I.town={x:I.x+C.fo[0],z:I.z+C.fo[1],r:30,h:saeT(C.fo[0],C.fo[1]),house:true};
  I.tint=(x,z,h,c)=>saeCol(x-I.x,z-I.z,h,c);
  GR_URB.push([I.x-172,I.z-168,I.x+172,I.z+162]);}catch(e){SAE80.err='pre: '+String(e.message||e).slice(0,80);}}
if(SAE80.on&&typeof defineRomaDests==='function'){const f=defineRomaDests;defineRomaDests=function(){const r=f.apply(this,arguments);saePre();return r;};}
if(SAE80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='samnium'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z,h=P.getY(i);if(Math.abs(lx)>580||Math.abs(lz)>200)continue;
    c.setRGB(A.getX(i),A.getY(i),A.getZ(i));saeCol(lx,lz,h,c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){SAE80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
// los caminos de las salidas pasan por las cuatro puertas
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!SAE80.on||!I||I.id!=='samnium'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in SAE_ROUTES){const q=SAE_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
// lo viejo cede su sitio (el Pietrabbondante de 317 se queda)
OSTC.ret='#cfc6ad';OSTC.poly='#a8a396';OSTC.wool='#ece4d0';OSTC.dye='#8a3a2e';OSTC.field=OSTC.field||'#b9a865';OSTC.canvas=OSTC.canvas||'#cfc2a4';OSTC.grass='#7f8c4f';

function saeSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);SAE80.steles++;}catch(e){SAE80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function saeRes(I,lx,lz,w,d){SAE80.res.push({x:I.x+lx,z:I.z+lz,w,d,a:0,reserve:true,noFlat:true});}
if(SAE80.on){const f=destTrees;destTrees=function(I,n,k){if(!I||I.id!=='samnium'||MODE!=='roma'||!SAE80.res.length)return f.apply(this,arguments);const n0=footprints.length;footprints.push(...SAE80.res);
  try{return f.apply(this,arguments);}finally{footprints.splice(n0,SAE80.res.length);}};}
function saeStreet(B,I,a,b,w){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/3);let run=null;
  for(let k=0;k<=n;k++){const x=lerp(a[0],b[0],k/n),z=lerp(a[1],b[1],k/n),ok=saeIn(x,z,5)&&ostFree(x,z,1,1,1.5);if(ok){if(!run)run=[[x,z],[x,z]];else run[1]=[x,z];}
    if((!ok||k===n)&&run){if(Math.hypot(run[1][0]-run[0][0],run[1][1]-run[0][1])>10)praRoad(B,I,run,w);run=null;}}}
// la muralla: lienzos de piedra con torres redondas; en cada puerta, un arco entre dos torres
function saeWalls(B,I){const P=SAE_WALL.concat([SAE_WALL[0]]),h=7.5,th=2.6,gap=6,gates=Object.values(SAE_G);
  for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L,ry=Math.atan2(ux,uz),cuts=[];
    for(const g of gates){const t=(g[0]-a[0])*ux+(g[1]-a[1])*uz;if(t>0&&t<L&&ostSegD(g[0],g[1],a,b)<3)cuts.push(t);}cuts.sort((p,q)=>p-q);
    const spans=[];let t0=0;for(const c of cuts){spans.push([t0,c-gap]);t0=c+gap;}spans.push([t0,L]);
    for(const[s0,s1]of spans){const n=Math.max(1,Math.ceil((s1-s0)/16));for(let k=0;k<n;k++){const p0=s0+(s1-s0)*k/n,p1=s0+(s1-s0)*(k+1)/n,ax=I.x+a[0]+ux*p0,az=I.z+a[1]+uz*p0,bx=I.x+a[0]+ux*p1,bz=I.z+a[1]+uz*p1,mx=(ax+bx)/2,mz=(az+bz)/2;
      const gy=Math.min(terrainH(ax,az),terrainH(bx,bz),terrainH(mx,mz));B.bx('ret',mx,gy+h/2-1,mz,th,h+2,p1-p0+0.2,ry);B.bx('ret',mx,gy+h+0.2,mz,th+0.4,0.4,p1-p0+0.2,ry);addSeg(ax,az,bx,bz,th/2);}}
    // torres redondas cada ~40 m, menos junto a las puertas
    const nt=Math.round(L/40),nx=-uz,nz=ux,sg=Math.sign(nx*(a[0]+b[0])+nz*(a[1]+b[1]))||1;for(let k=0;k<=nt;k++){const t=L*k/nt;if(cuts.some(c=>Math.abs(c-t)<gap+8))continue;
      const ox=a[0]+ux*t+nx*sg*1.6,oz=a[1]+uz*t+nz*sg*1.6,x=I.x+ox,z=I.z+oz,gy=terrainH(x,z);B.cy('ret',x,gy+(h+3)/2-1,z,3,h+5);B.cy('ret',x,gy+h+2.7,z,3.3,0.4);addCirc(x,z,3.1);ostOcc(ox,oz,8,8);}
    for(const t of cuts){const gx=a[0]+ux*t,gz=a[1]+uz*t,X=I.x+gx,Z=I.z+gz,gy=terrainH(X,Z);
      for(const s of[-1,1]){const tx=X+ux*s*(gap+3),tz=Z+uz*s*(gap+3);B.cy('ret',tx,gy+(h+4)/2-1,tz,3.7,h+6);B.cy('ret',tx,gy+h+3.7,tz,4,0.4);addCirc(tx,tz,3.7);}
      try{arch({x:X,z:Z,rot:ry+Math.PI/2,W:gap*2,D:th+1.4,H:10});}catch(e){B.bx('ret',X,gy+h,Z,th+1,2.6,gap*2,ry);}ostOcc(gx,gz,18,18);}}}

function sae80(I){if(!SAE80.on||SAE80.built||!I||I.id!=='samnium'||MODE!=='roma')return;SAE80.built=true;SAE80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,C=SAE_C,G=(lx,lz)=>terrainH(X(lx),Z(lz)),GT=SAE_G;const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh,tombs:OST80.tombs};
  let seed=730080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={praeneste:[-549,134],atenas:[-549,-134],picenum:[-138,-549],caudium:[39,549],apulia:[549,87]};
  try{const E=edgeSlots('samnium');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  if(I.arrive)ostOcc(I.arrive.x-I.x,I.arrive.z-I.z,30,30);
  // --- el río Tammaro, al este, con su puente en el camino de Apulia
  try{riverRibbon(SAE_TAM.map(p=>[X(p[0]),Z(p[1])]),14);}catch(e){SAE80.err='río: '+String(e.message||e).slice(0,80);}
  {const R=SAE_ROUTES.apulia,ux=R[2][0]-R[1][0],uz=R[2][1]-R[1][1],L=Math.hypot(ux,uz),lz=10+50*(331-260)/140;try{paeBridge(B,I,331,lz,ux/L,uz/L,30);}catch(e){}ostOcc(331,lz,34,34);}
  // --- el tratturo: la cañada ancha y verde de los rebaños, fuera de la muralla
  {const mat=new THREE.MeshLambertMaterial({color:'#8c9a5c'});try{drapeStrip(X(-575),Z(0),X(-178),Z(0),40,mat,0.06);drapeStrip(X(178),Z(2),X(400),Z(50),40,mat,0.06);drapeStrip(X(400),Z(50),X(575),Z(75),40,mat,0.06);}catch(e){}}
  for(const[a,b]of[[[-575,0],[-178,0]],[[178,2],[400,50]],[[400,50],[575,75]]]){const L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=8;t<L;t+=60){const lx=lerp(a[0],b[0],t/L),lz=lerp(a[1],b[1],t/L);
    for(const s of[-1,1]){const y=G(lx,lz+s*21);B.bx('pla',X(lx),y+0.45,Z(lz+s*21),0.5,1.1,0.4);addCirc(X(lx),Z(lz+s*21),0.3);}}}   // los mojones que marcan la anchura
  // --- caminos de las salidas
  for(const k of['praeneste','atenas','picenum','caudium','apulia']){const R=SAE_ROUTES[k];praRoad(B,I,R.slice(0,-1).concat([S[k]]),k==='picenum'||k==='caudium'?4:5);}
  // --- la muralla y las puertas
  saeWalls(B,I);
  // las estatuas de los prisioneros a los lados de la puerta de Bovianum, mirando hacia fuera
  {const[gx,gz]=GT.boj;for(const s of[-1,1]){const lx=gx-2.2,lz=gz+s*4.2,y=G(lx,lz);B.bx('ret',X(lx),y+1.6,Z(lz),1.2,3.2,1.4);try{statue(X(lx-0.3),y+3.2,Z(lz),-Math.PI/2,0.85,'marble');}catch(e){}}
   B.bx('mar',X(gx-1.6),G(gx,gz)+8.4,Z(gz),0.2,1.2,7);}
  for(const k in GT){const[gx,gz]=GT[k];if(k!=='boj')B.bx('mar',X(gx+(k==='ben'?1.6:0)),G(gx,gz)+8.4,Z(gz+(k==='tam'?-1.6:k==='ter'?1.6:0)),k==='ben'?0.2:7,1.2,k==='ben'?7:0.2);}
  // --- el decumano (el tratturo dentro de la ciudad) y el cardo
  praRoad(B,I,[[GT.boj[0]-6,0],[GT.ben[0]+6,0]],7);praRoad(B,I,[[0,GT.tam[1]-6],[0,GT.ter[1]+6]],5);
  // --- el foro: la plaza enlosada, bases de estatuas, el templo al fondo y la curia al lado
  {const[fx,fz,hx,hz]=C.fo,y=saeT(fx,fz);B.bx('pave',X(fx),y+0.08,Z(fz),hx*2,0.16,hz*2);ostOcc(fx,fz,hx*2+2,hz*2+2);
   for(let i=0;i<5;i++){const bx=fx-hx+8+i*13,bz=fz+hz-3;B.bx('mar',X(bx),y+0.8,Z(bz),1.6,1.6,1.4);addBox(X(bx),Z(bz),1.6,1.4,0);if(i%2===0)try{statue(X(bx),y+1.6,Z(bz),Math.PI,0.95,i===2?'bronze':'marble');}catch(e){}}
   for(let i=0;i<7;i++)try{addColumn(X(fx-hx+4+i*(hx*2-8)/6),y,Z(fz+hz+1.5),0.3,5.4,0,'doric');}catch(e){}
   B.bx('tile',X(fx),y+5.6,Z(fz+hz+3.5),hx*2-4,0.4,5);B.bx('pla',X(fx),y+2.8,Z(fz+hz+6),hx*2-4,5.6,0.8);addSeg(X(fx-hx+2),Z(fz+hz+6),X(fx+hx-2),Z(fz+hz+6),0.5);ostOcc(fx,fz+hz+3.5,hx*2,8);
   // tenderetes de un día de mercado
   for(let i=0;i<3;i++){const sx=X(fx-14+i*14),sz=Z(fz-4);B.bx('wood',sx,y+0.9,sz,3.5,0.15,1.8);B.bx('canvas',sx,y+2.6,sz-0.4,4,0.12,2.4);for(const dx of[-1.6,1.6])B.bx('wood',sx+dx,y+0.45,sz,0.15,0.9,1.6);
     for(let k=0;k<3;k++)B.bx(i===1?'wool':k%2?'field':'pla',sx-1.1+k*1.1,y+1.2,sz,0.8,0.5,0.8);addBox(sx,sz,3.5,1.8,0);}}
  {const[tx,tz]=C.tp;try{romanTemple({x:X(tx),z:Z(tz),rot:-Math.PI/2,W:12,L:20,pod:3,colD:0.8,colH:7,nW:4,deep:2,name:'Templo del foro de Saepinum'});}catch(e){SAE80.err='templo: '+String(e.message||e).slice(0,80);}footprints.push({x:X(tx),z:Z(tz),r:12});ostOcc(tx,tz,24,16);}
  {const[cx,cz]=C.cu,y=saeT(cx,cz);ostInsula(B,I,cx,cz+4,18,10,1,false,false);B.bx('pla',X(cx),y+3,Z(cz-1.2),6,6,0.4);B.bx('dark',X(cx),y+1.6,Z(cz-1.3),2,3,0.2);ostOcc(cx,cz+4,20,12);}
  // --- la basílica: un patio cubierto con veinte columnas jónicas por dentro
  {const[bx,bz]=C.ba;try{basilica({x:X(bx),z:Z(bz),rot:0,L:38,D:22,name:'Basílica de Saepinum'});}catch(e){SAE80.err='basílica: '+String(e.message||e).slice(0,80);}footprints.push({x:X(bx),z:Z(bz),r:20});ostOcc(bx,bz,42,26);}
  // --- el mercado (macellum): tiendas alrededor de un patio de seis lados con una pila en medio
  {const[mx,mz]=C.ma,y=saeT(mx,mz),W=24;for(const[ax,az,w,d]of[[0,-W/2,W,1],[0,W/2,W*0.36,1],[-W/2,0,1,W],[W/2,0,1,W]]){B.bx('pla',X(mx+ax-(ax===0&&az>0?W*0.32:0)),y+2.2,Z(mz+az),w,4.4,d);if(ax===0&&az>0)B.bx('pla',X(mx+W*0.32),y+2.2,Z(mz+az),W*0.36,4.4,1);}
   for(const s of[-1,1]){B.bx('tile',X(mx+s*(W/2-2.5)),y+4.6,Z(mz),5.4,0.35,W);B.bx('tile',X(mx),y+4.6,Z(mz-W/2+2.5),W,0.35,5.4);}
   for(let i=0;i<6;i++){const t=i/6*Math.PI*2,r=5.2;B.bx('pla',X(mx+Math.cos(t)*r),y+0.3,Z(mz+Math.sin(t)*r),0.7,0.6,5.6,-t+Math.PI/2);B.cy('pla',X(mx+Math.cos(t+Math.PI/6)*r*1.05),y+2,Z(mz+Math.sin(t+Math.PI/6)*r*1.05),0.28,3.4);}
   B.cy('pla',X(mx),y+0.4,Z(mz),2.2,0.8);B.cy('wat',X(mx),y+0.82,Z(mz),1.9,0.1);addCirc(X(mx),Z(mz),2.2);
   for(const[a,b]of[[[-W/2,-W/2],[W/2,-W/2]],[[-W/2,-W/2],[-W/2,W/2]],[[W/2,-W/2],[W/2,W/2]],[[-W/2,W/2],[-3,W/2]],[[3,W/2],[W/2,W/2]]])addSeg(X(mx+a[0]),Z(mz+a[1]),X(mx+b[0]),Z(mz+b[1]),0.5);ostOcc(mx,mz,W+2,W+2);}
  // --- la fuente del grifo, junto al decumano
  {const[gx,gz]=C.gr,y=G(gx,gz);B.bx('pla',X(gx),y+0.45,Z(gz),4,0.9,2.4);B.bx('wat',X(gx),y+0.86,Z(gz),3.4,0.1,1.8);B.bx('pla',X(gx),y+1.5,Z(gz+1.3),4,3,0.4);B.bx('tuf',X(gx),y+2,Z(gz+1.08),1.6,1.2,0.1);addBox(X(gx),Z(gz),4,2.8,0);ostOcc(gx,gz,6,5);}
  // --- el teatro, con la grada apoyada en la muralla
  {const[tx,tz]=C.th;try{theatre({x:X(tx),z:Z(tz),rot:0,R0:8,R1:27,H:11,name:'Teatro de Saepinum',noPlays:true});}catch(e){SAE80.err='teatro: '+String(e.message||e).slice(0,80);}footprints.push({x:X(tx),z:Z(tz),r:28});ostOcc(tx,tz-6,60,40);}
  // --- el molino y la panadería: dos muelas de piedra, una movida por un asno
  {const[mx,mz]=C.mo,y=G(mx,mz);ostInsula(B,I,mx,mz+8,14,9,1,true,false);ostOcc(mx,mz+8,16,11);
   for(const s of[-1,1]){const x=X(mx+s*3.4),z=Z(mz-1);B.cy('bas',x,y+0.4,z,1.1,0.8);B.co('bas',x,y+1.4,z,0.85,1.3);B.cy('bas',x,y+1.9,z,0.95,1.3);B.bx('wood',x,y+1.9,z,3.2,0.18,0.18);addCirc(x,z,1.2);}
   for(const[dx,dz]of[[-6,-5],[6,-5],[-6,3],[6,3]])B.bx('wood',X(mx+dx),y+1.5,Z(mz-1+dz*0.8),0.25,3,0.25);B.bx('tile',X(mx),y+3.1,Z(mz-1),13,0.3,8);ostOcc(mx,mz-1,14,9);
   try{donkey(X(mx-3.4+1.6),Z(mz-1),0);}catch(e){}
   B.bx('brk',X(mx+5),y+1,Z(mz+3.5),2.6,2,2.6);B.co('brk',X(mx+5),y+2.4,Z(mz+3.5),1.5,1);}
  // --- el taller de lana: vellones, ovillos y un telar de pesas
  {const[lx,lz]=C.la,y=G(lx,lz);ostDomus(B,I,lx,lz+6,16,12,true);ostOcc(lx,lz+6,18,14);
   B.bx('wood',X(lx-3),y+1.6,Z(lz-2.4),0.2,3.2,0.2);B.bx('wood',X(lx+3),y+1.6,Z(lz-2.4),0.2,3.2,0.2);B.bx('wood',X(lx),y+3.1,Z(lz-2.4),6.4,0.2,0.2);B.bx('wool',X(lx),y+2,Z(lz-2.38),5.4,2.2,0.05);
   for(let i=0;i<10;i++)B.cy('bas',X(lx-2.7+i*0.6),y+0.6,Z(lz-2.3),0.12,0.3);
   for(let i=0;i<4;i++)B.cy(i%2?'dye':'wool',X(lx+5+i*0.9),y+0.4,Z(lz-2),0.45,0.8);addBox(X(lx),Z(lz-2.4),6.4,0.6,0);}
  // --- la casa del impluvio, al estilo samnita antiguo
  {const[hx,hz]=C.im;ostDomus(B,I,hx,hz,18,16,true);ostOcc(hx,hz,20,18);}
  // --- las calles
  for(const x of[-130,-95,-50,70,128])saeStreet(B,I,[x,-165],[x,160],4);
  for(const z of[-130,-90,-55,70,110,140])saeStreet(B,I,[-170,z],[170,z],4);
  // --- las casas (Saepinum es pequeña: hay huertos entre ellas)
  for(let gx=-162;gx<=162;gx+=15)for(let gz=-158;gz<=154;gz+=14){if(rnd()<0.22)continue;const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=10+rnd()*5,d=9+rnd()*5;
    let ok=true;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])if(!saeIn(lx+a*w/2,lz+b*d/2,5)){ok=false;break;}if(!ok||!ostFree(lx,lz,w,d,2))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
    if(rnd()<0.4)ostDomus(B,I,lx,lz,w,d,ostRoadD(lx,lz)<8);else ostInsula(B,I,lx,lz,w,d,1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);SAE80.lots++;}
  // casitas y tiendas más pequeñas entre las grandes (pero quedan huertos)
  for(let gx=-160;gx<=160;gx+=11)for(let gz=-156;gz<=152;gz+=10){if(rnd()<0.45)continue;const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=7+rnd()*3,d=7+rnd()*3;
    let ok=true;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])if(!saeIn(lx+a*w/2,lz+b*d/2,5)){ok=false;break;}if(!ok||!ostFree(lx,lz,w,d,1.6))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
    ostInsula(B,I,lx,lz,w,d,1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);SAE80.lots++;}
  // huertos en los solares libres
  for(let gx=-150;gx<=150;gx+=24)for(let gz=-145;gz<=140;gz+=22){const lx=gx+(rnd()-0.5)*4,lz=gz+(rnd()-0.5)*4;if(!saeIn(lx,lz,10)||!ostFree(lx,lz,12,9,1)||ostRoadD(lx,lz)<7||rnd()<0.5)continue;
    const y=G(lx,lz);for(let r=0;r<4;r++)B.bx(r%2?'grass':'field',X(lx),y+0.12,Z(lz-3+r*2),10,0.24,1.2);ostOcc(lx,lz,12,9);}
  // --- fuera de la puerta de Bovianum: el mausoleo de los Numisios (en forma de altar) y otras tumbas
  {const[nx,nz]=C.nu,y=G(nx,nz);B.bx('ret',X(nx),y+0.8,Z(nz),7,1.6,7);B.bx('mar',X(nx),y+4.2,Z(nz),5.6,5.4,5.6);B.bx('mar',X(nx),y+7.1,Z(nz),6.2,0.5,6.2);
   for(const s of[-1,1])B.bx('mar',X(nx),y+7.8,Z(nz+s*2.6),5.8,0.9,0.9);B.bx('pla',X(nx),y+5,Z(nz+2.82),3.4,1.6,0.08);addBox(X(nx),Z(nz),7,7,0);ostOcc(nx,nz,9,9);footprints.push({x:X(nx),z:Z(nz),r:5});}
  for(let i=0;i<3;i++)for(const s of[-1,1])if(i+s!==0)ostTomb(B,I,-216-i*16,s*(i===0&&s<0?30:14),(i+(s>0?0:1))%3,s>0?-1:1);
  // --- fuera de la puerta de Beneventum: el mausoleo redondo de Ennio Marso, con sus leones
  {const[ex,ez]=C.en,y=G(ex,ez);B.bx('ret',X(ex),y+0.7,Z(ez),12,1.4,12);B.cy('mar',X(ex),y+3.4,Z(ez),5.4,4.2);B.cy('mar',X(ex),y+5.7,Z(ez),5.7,0.4);B.co('grass',X(ex),y+6.9,Z(ez),5.4,2);
   for(const s of[-1,1]){const lx=ex-6.2,lz=ez+s*4.2,ly=y+1.4;B.bx('mar',X(lx),ly+0.5,Z(lz),1.6,0.9,0.8);B.bx('mar',X(lx-0.7),ly+1.1,Z(lz),0.7,0.8,0.75);B.bx('mar',X(lx+0.9),ly+0.25,Z(lz),0.6,0.4,0.6);}
   B.bx('pla',X(ex-5.42),y+3.6,Z(ez),0.08,1.4,3.6);addCirc(X(ex),Z(ez),6);ostOcc(ex,ez,14,14);footprints.push({x:X(ex),z:Z(ez),r:8});}
  for(let i=0;i<3;i++)for(const s of[-1,1])if(!(i===0&&s>0))ostTomb(B,I,222+i*16,lerp(2,40,(222+i*16-178)/222)+s*16,(i+(s>0?1:2))%3,s>0?-1:1);
  // --- el puesto del arrendatario de los pastos: un cobertizo, una mesa y un pasillo de vallas para contar las ovejas una a una
  {const[sx,sz]=C.st,y=G(sx,sz);B.bx('wood',X(sx),y+1,Z(sz),3,0.15,1.4);for(const dx of[-1.3,1.3])B.bx('wood',X(sx+dx),y+0.5,Z(sz),0.15,1,1.2);B.bx('canvas',X(sx),y+2.9,Z(sz-0.4),4.6,0.12,3);
   for(const[dx,dz]of[[-2.2,-1.8],[2.2,-1.8],[-2.2,1.2],[2.2,1.2]])B.bx('wood',X(sx+dx),y+1.4,Z(sz+dz),0.15,2.8,0.15);B.bx('pla',X(sx-0.6),y+1.12,Z(sz),0.5,0.08,0.4);B.cy('bas',X(sx+0.8),y+1.2,Z(sz),0.12,0.2);addBox(X(sx),Z(sz),3,1.4,0);
   for(const s of[-1,1])for(let k=0;k<7;k++){const lx=sx+8,lz=sz+4+k*2.2;B.bx('wood',X(lx+s*1),G(lx,lz)+0.55,Z(lz),0.12,1.1,0.12);}
   for(const s of[-1,1]){const lx=sx+8+s,y2=G(sx+8,sz+10.6);B.bx('wood',X(lx),y2+0.85,Z(sz+10.6),0.08,0.1,15);B.bx('wood',X(lx),y2+0.45,Z(sz+10.6),0.08,0.1,15);addSeg(X(lx),Z(sz+3),X(lx),Z(sz+18),0.2);}
   ostOcc(sx+3,sz+7,16,20);}
  // --- los rebaños en la cañada, con sus perros blancos
  try{for(const[fx,fz,n,w,d]of[[-300,-6,26,40,12],[-440,6,22,36,12],[262,22,20,30,12]]){const fl=grp(X(fx),G(fx,fz),Z(fz),0);for(let i=0;i<n;i++)sheep(fl,rr(-w/2,w/2),rr(-d/2,d/2));}}catch(e){}
  try{for(const[dx,dz,a]of[[-282,10,1.2],[-458,-8,-0.6],[245,30,2]]){const A=animal('dog',{coat:'#ece6d6'});if(A&&A.g){A.g.position.set(X(dx),G(dx,dz),Z(dz));A.g.rotation.y=a;scene.add(A.g);}}}catch(e){}
  // --- los campos de cereal al norte y una granja
  for(let i=0;i<8;i++){const fx=-150+i*42,fz=-250-((i*37)%3)*26;if(Math.hypot(fx-(-60),fz-(-330))<30||Math.abs(fx)<14)continue;const y=G(fx,fz);B.bx(i%3?'field':'grass',X(fx),y+0.1,Z(fz),34,0.2,22);ostOcc(fx,fz,36,24);}
  {const fx=120,fz=-300;ostDomus(B,I,fx,fz,16,12,false);ostOcc(fx,fz,18,14);for(let k=0;k<3;k++)B.co('field',X(fx+12),G(fx+12,fz-4+k*4)+1.2,Z(fz-4+k*4),1.6,2.4);}
  // --- la vieja fortaleza samnita del monte (Terravecchia): un anillo de grandes bloques sin argamasa, medio caído
  {const[cx,cz]=C.tv;praRoad(B,I,[[0,232],[-120,300],[-230,370],[cx+40,cz-20]],3);
   for(let t=0;t<Math.PI*2;t+=0.07){if(Math.sin(t*3+1)>0.82)continue;const r=58+Math.sin(t*5)*8,lx=cx+Math.cos(t)*r,lz=cz+Math.sin(t)*r*0.8,y=G(lx,lz),hh=1.2+rnd()*2.2;
     B.bx('poly',X(lx),y+hh/2-0.3,Z(lz),3.4,hh,2.6,-t+(rnd()-0.5)*0.3);if(hh>1.6)addCirc(X(lx),Z(lz),1.6);}
   for(let i=0;i<14;i++){const lx=cx+(rnd()-0.5)*70,lz=cz+(rnd()-0.5)*56,y=G(lx,lz);B.bx('poly',X(lx),y+0.3,Z(lz),1.4+rnd()*1.6,0.7,1.2+rnd(),rnd()*3);}
   saeRes(I,cx,cz,150,120);}
  // reservas para que el bosque no se meta
  saeRes(I,0,0,360,350);saeRes(I,-375,0,400,60);saeRes(I,375,40,400,80);saeRes(I,-30,-280,380,110);
  B.flush();
  SAE80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;OST80.tombs=c0.tombs;
  try{romaArrive(I,'Saepinum');}catch(e){}
  NPC_POS.gavio=[X(-268),Z(-12),Math.PI/2];
  try{romaVillagers(I,X(10),Z(6),6,['Mi abuelo todavía hablaba osco en casa.','En otoño pasan por la calle mayor miles de ovejas camino de Apulia. No se puede ni salir de casa.','Aquí no hay mar ni grandes ciudades: piedras, ovejas y frío.','Los del arrendatario cuentan las ovejas mejor que los propios pastores.','Los Neracios pagaron otra estatua para el foro. Ya no caben.']);}catch(e){}
  sae80Steles(I);}

function sae80Steles(I){const C=SAE_C;
  saeSt(I,'saepinum','Saepinum','SAEPINVM','Un pueblo pequeño en un valle de montaña, en el corazón del antiguo Samnio, al pie de los montes del Matese. Sus murallas con torres las pagaron Tiberio y su hermano Druso en tiempos de Augusto. Dentro hay un foro, una basílica, un mercado, un teatro y tiendas: todo lo de una ciudad romana, pero en pequeño y con más ovejas que gente.',-150,-14,I,R_(['Plinio III 107 (Saepinates)'],['Soprintendenza del Molise, Altilia'],['El mapa está girado: el tratturo, que de verdad va de noroeste a sureste, aquí va de oeste a este.']));
  saeSt(I,'sae_muralla','La muralla de Tiberio y Druso','MVRVS PORTAE TVRRES','La inscripción, repetida sobre las cuatro puertas, dice que Tiberio Claudio Nerón y su hermano Nerón Claudio Druso pagaron de su dinero la muralla, las puertas y las torres. Es de hacia el cambio de era, antes de que Tiberio fuera emperador. La muralla tiene más de veinte torres redondas y da la vuelta al pueblo, algo más de un kilómetro.',-150,-60,I,R_(['CIL IX 2443'],['Soprintendenza del Molise, Altilia'],['La fecha exacta de la inscripción se discute.']));
  saeSt(I,'sae_bojano','La puerta de Bovianum','PORTA','Por esta puerta entra el camino de los rebaños que baja de los montes del Samnio. A los lados del arco hay dos estatuas de prisioneros bárbaros, de pie y con las manos atadas, que recuerdan las victorias de Tiberio y de Druso en Germania. En la clave del arco, una cabeza con casco mira a los que llegan.',-188,16,I,R_([],['Soprintendenza del Molise, Altilia (porta di Bojano)']));
  saeSt(I,'tratturo','El camino de los rebaños','CALLIS','La calle mayor de Saepinum es también un camino de trashumancia: cada otoño bajan por aquí miles de ovejas desde los pastos de verano de los montes a los de invierno de Apulia, y en primavera vuelven a subir. Fuera de la ciudad el camino es una cañada ancha de hierba, marcada con mojones, donde los rebaños pastan mientras andan. Nota de hoy: lo llaman tratturo Pescasseroli-Candela y tiene unos 110 metros de ancho.',-252,22,I,R_(['Varrón, Sobre la agricultura II 2, 9'],['E. Gabba y M. Pasquinucci, Strutture agrarie e allevamento transumante'],['La cañada está dibujada mucho más estrecha.']));
  saeSt(I,'sae_scriptura','El arrendatario de los pastos','SCRIPTVRA','Los pastos de los montes y de Apulia son en parte del pueblo romano, y quien los usa paga un tanto por cabeza a la compañía que tiene arrendado el cobro. Por eso, a la entrada, sus empleados cuentan las ovejas una a una por un pasillo de vallas. Varrón avisa: si llevas a pastar ovejas sin declararlas, la ley te castiga. Nota de hoy: un siglo después, en esta misma puerta se grabará una carta de los prefectos del pretorio que ordena a los magistrados de Saepinum dejar en paz a los pastores de los rebaños del emperador.',-236,-40,I,R_(['Varrón, Sobre la agricultura II 1, 16','CIL IX 2438 (hacia 170 d.C.)'],[]));
  saeSt(I,'sae_perros','Perros blancos','CANES','Los pastores prefieren los perros blancos y grandes, con collar de clavos contra los lobos. Varrón explica por qué blancos: de noche, el pastor distingue a su perro del lobo y no le hiere por error. Cada rebaño grande lleva varios, y los pastores los alimentan con pan de cebada mojado en leche.',-300,24,I,R_(['Varrón, Sobre la agricultura II 9'],[]));
  saeSt(I,'sae_foro','El foro','FORVM','El foro no está en el centro exacto sino junto al cruce de la calle mayor con el cardo. Es una plaza enlosada con bases de estatuas: los notables de la ciudad y sus benefactores. Los días de mercado se llena de puestos de lana, queso y grano. Al fondo está el templo principal; al lado, la curia, donde se reúnen los decuriones, el consejo de la ciudad.',18,20,I,R_([],['Soprintendenza del Molise, Altilia'],['La forma de la curia y de los pórticos está simplificada.']));
  saeSt(I,'sae_templo','El templo del foro','TEMPLVM','En el lado corto del foro, sobre un podio, está el templo principal de la ciudad. No se sabe con seguridad a qué dioses estaba dedicado; probablemente a Júpiter, Juno y Minerva, como el Capitolio de Roma, que muchas ciudades imitan.',70,10,I,R_([],['Soprintendenza del Molise, Altilia'],['La dedicación del templo es dudosa.']));
  saeSt(I,'sae_basilica','La basílica','BASILICA','La basílica es la sala cubierta donde se juzgan pleitos y se hacen negocios cuando llueve o hace frío, que aquí es a menudo. Por dentro tiene un patio rodeado de veinte columnas jónicas. Nota de hoy: las columnas siguen en pie y son lo primero que se ve al llegar a las ruinas.',-32,-2,I,R_([],['Soprintendenza del Molise, Altilia']));
  saeSt(I,'sae_mercado','El mercado','MACELLVM','El mercado de la carne y el pescado es un edificio cerrado con tiendas alrededor de un patio de seis lados. En el centro hay una pila con agua para lavar el género. Como el pescado de mar tarda días en llegar hasta aquí, se vende salado; lo fresco es la carne de cordero y de cerdo.',36,-6,I,R_([],['Soprintendenza del Molise, Altilia'],['El patio está dibujado de forma esquemática.']));
  saeSt(I,'sae_grifo','La fuente del grifo','LACVS','En la calle mayor hay fuentes públicas donde la gente llena los cántaros. Esta tiene un relieve con un grifo, el animal fabuloso con cuerpo de león y cabeza y alas de águila. Nota de hoy: la llaman «fontana del Grifo».',-70,-10,I,R_([],['Soprintendenza del Molise, Altilia'],['Nota de hoy: el nombre es moderno.']));
  saeSt(I,'sae_teatro','El teatro','THEATRVM','El teatro se construyó pegado a la muralla: la grada se apoya en ella y unas puertecitas en el muro dejan entrar al público que viene del campo sin cruzar la ciudad. Caben unas tres mil personas, muchas más de las que viven aquí: se llena en las fiestas, cuando baja gente de los montes. Nota de hoy: encima de la grada se construyeron casas de campesinos, que siguen habitadas.',-30,-120,I,R_([],['Soprintendenza del Molise, Altilia'],['El aforo es aproximado.']));
  saeSt(I,'sae_molino','El molino del panadero','PISTRINVM','Los panaderos muelen su propio grano: la piedra de abajo es un cono fijo y la de arriba, hueca como un reloj de arena, gira encima movida por un asno o por esclavos. La harina cae alrededor. Junto al molino está el horno de leña. Muchos panaderos de Italia trabajan así.',-62,40,I,R_([],['Molinos iguales en Pompeya']));
  saeSt(I,'sae_lana','La lana del Samnio','LANA','Las ovejas del Samnio dan lana basta pero fuerte, buena para mantos y capas de abrigo; la más fina de Italia viene de Apulia y de Tarento. Aquí se lava, se carda, se hila con la rueca y el huso y se teje en telares verticales: los hilos cuelgan tensados por pesas de barro.',104,22,I,R_(['Plinio VIII 190'],[]));
  saeSt(I,'sae_impluvio','La casa del impluvio','DOMVS','Algunas casas son antiguas, de antes de la llegada de los romanos, y siguen la costumbre samnita: un patio con el techo abierto en medio, que recoge el agua de lluvia en un estanque, el impluvio. Nota de hoy: la casa que hay aquí la llaman «casa del impluvio sannitico».',126,-18,I,R_([],['Soprintendenza del Molise, Altilia'],['Nota de hoy: el nombre es moderno.']));
  saeSt(I,'sae_neracios','Los Neracios','NERATII','La familia más poderosa de Saepinum es la de los Neracios, que llegó al Senado de Roma. Uno de ellos, Marco Hirrio Frontón Neracio Pansa, fue cónsul en tiempos de Vespasiano y ahora gobierna provincias en Oriente. Sus estatuas y sus inscripciones adornan el foro y la basílica. Nota de hoy: un joven de la familia, Lucio Neracio Prisco, será uno de los grandes juristas de Roma, y se dice que el emperador Trajano pensó en él como sucesor.',-6,-40,I,R_(['Historia Augusta, Adriano 4, 8'],['Inscripciones de Saepinum (CIL IX)'],['Las fechas de los cargos de Neracio Pansa son aproximadas.']));
  saeSt(I,'sae_numisios','La tumba de los Numisios','SEPVLCRVM','A la salida de la puerta de Bovianum, como es costumbre, las tumbas bordean el camino. La más grande es la de la familia de los Numisios, en forma de altar gigante, con dos rollos de piedra en lo alto. Quien pasa lee los nombres de los muertos, y así los recuerda.',-202,-36,I,R_([],['Soprintendenza del Molise, Altilia']));
  saeSt(I,'sae_ennio','El mausoleo de Ennio Marso','SEPVLCRVM','Fuera de la puerta de Beneventum está la tumba redonda de Cayo Ennio Marso, un notable de Saepinum que fue magistrado de la ciudad: un tambor de piedra sobre una base cuadrada, con dos leones echados que la guardan. La inscripción cuenta sus cargos y los juegos que pagó para el pueblo.',190,36,I,R_([],['Soprintendenza del Molise, Altilia'],['Los cargos de Ennio Marso, resumidos.']));
  saeSt(I,'sae_tammaro','El río Tammaro','TAMARVS','Al este corre el Tammaro, que baja hacia Beneventum y el río Calore. Los rebaños lo cruzan por el puente o por los vados, y en verano casi se puede pasar a pie. En sus orillas los vecinos lavan la lana y la ropa.',300,60,I,R_([],['Tabula Peutingeriana (Ad Tamarum)']));
  saeSt(I,'sae_terravecchia','La fortaleza del monte','SAIPINS','En lo alto del monte están los restos de la vieja Saepinum de los samnitas: una muralla de grandes bloques sin argamasa, donde se refugiaba la gente con sus rebaños en tiempos de guerra. En el 293 a.C. la sitió el cónsul romano Lucio Papirio Cursor y la tomó tras duros combates. Después, los vecinos bajaron a vivir al valle, junto al camino.',-300,350,I,R_(['Livio X 45'],['Soprintendenza del Molise, Terravecchia'],['La fortaleza está mucho más cerca que en la realidad; que sea la Saepinum de Livio se discute.']));
  saeSt(I,'guerras_samnitas','Las guerras samnitas','SAMNITES','Los samnitas fueron los rivales más duros de Roma en Italia: tres guerras entre el 343 y el 290 a.C. En el 321 atraparon a un ejército romano en el desfiladero de Caudio y lo hicieron pasar bajo el yugo, una humillación que Roma no olvidó. En el 82 a.C., Sila los derrotó a las puertas de Roma y castigó al Samnio con gran dureza.',-331,-40,I,R_(['Livio IX 1-6','Plutarco, Sila 29-31'],[]));
  saeSt(I,'sae_osco','El osco','LINGVA OSCA','Los samnitas hablaban osco, una lengua hermana del latín que se escribía con un alfabeto propio, de derecha a izquierda. Tras la guerra de los aliados, cuando los italianos recibieron la ciudadanía, el latín se fue imponiendo. Hoy aún hay abuelos que la hablan en casa. Nota de hoy: en inscripciones en osco aparece el nombre que los samnitas daban a su tierra: Safinim.',-120,22,I,R_([],['Inscripciones oscas de Pietrabbondante'],[]));}

// ---------------------------------------------------------------- cuatro personajes inventados
const SAE_NPC={
 cnt:{at:['sae_scriptura','tratturo'],dx:4,dz:3,ic:'📜',name:'Eros, contador',sub:'esclavo de la compañía de los pastos',look:{short:true,noHimation:true,chiton:'#b8a888',hair:'#2e2218'},
  hi:'«¡Uno, dos, tres…! No me distraigas, que pierdo la cuenta y luego el amo me la cobra a mí».',
  t:[['¿Qué cuentas?','Las ovejas que entran en los pastos públicos. Cada pastor declara cuántas lleva y paga un tanto por cabeza. Yo las cuento al pasar por este pasillo de vallas, de una en una, y lo apunto en las tablillas. Si traen más de las que han declarado, se les cobra la multa.'],
     ['¿Para quién trabajas?','Para una compañía de arrendatarios: pagan al Estado una cantidad por el derecho a cobrar el pasto, y luego lo cobran ellos a los pastores. Yo soy esclavo de uno de los socios. Si un día ahorro lo bastante, compraré mi libertad.']],src:'Varrón, Sobre la agricultura II 1, 16. Nombre inventado.'},
 lan:{at:['sae_lana','sae_foro'],dx:-4,dz:3,ic:'🧶',name:'Pacia, tejedora',sub:'teje mantos de lana del Samnio',look:{female:true,chiton:'#8a3a2e',himation:'#6a5a44',hair:'#2a1d14',veil:true},
  hi:'«¿Buscas un manto para el invierno? Los de aquí no son finos, pero no pasarás frío».',
  t:[['¿Cómo se hace un manto?','Primero se lava la lana en el río, se seca y se carda con peines para soltar las fibras. Luego se hila: la rueca en una mano, el huso girando en la otra. Al final se teje en el telar, de pie, con los hilos colgando tensados por pesas de barro. Un manto me lleva semanas.'],
     ['¿De qué color los teñís?','Casi todos se quedan del color de la oveja: blanco, pardo o negro. Teñir cuesta: la granza da rojo, la gualda amarillo. La púrpura de verdad, la de los ricos de Roma, aquí no la ha visto nadie.']],src:'Plinio VIII 190-193. Nombre inventado (Pacio es un nombre osco).'},
 mol:{at:['sae_molino','sae_grifo'],dx:4,dz:-3,ic:'🍞',name:'Numerio, panadero',sub:'muele el grano y cuece el pan',look:{short:true,noHimation:true,chiton:'#e4dccb',hair:'#4a3626'},
  hi:'«Mi asno y yo nos levantamos antes que el sol. Él da vueltas; yo amaso».',
  t:[['¿Cómo funciona el molino?','La piedra de abajo es un cono fijo. La de arriba, hueca, se apoya encima y gira; el grano cae por la boca de arriba y sale hecho harina por abajo. La mueve el asno, con los ojos tapados para que no se maree dando vueltas.'],
     ['¿Qué pan vendes?','Pan redondo partido en ocho, como en todas partes. El de trigo candeal, para los que pagan; el de harina con salvado, para los demás. En invierno, cuando bajan los pastores, se llevan hogazas enteras para el camino.']],src:'Molinos de panadería de Pompeya. Nombre inventado (Numerio es un nombre osco).'},
 ner:{at:['sae_neracios','sae_basilica'],dx:4,dz:4,ic:'🏛️',name:'Félix, liberto',sub:'administra las tierras de los Neracios',look:{chiton:'#efe6d4',himation:'#6a7a8a',hair:'#3b2a1d'},
  hi:'«Bienvenido. Si vienes a ver a mis patronos, están en Roma; yo llevo sus tierras y sus rebaños».',
  t:[['¿Quiénes son los Neracios?','La familia más importante de Saepinum. Eran notables de aquí y ahora son senadores en Roma. El señor Neracio Pansa fue cónsul con Vespasiano y luego gobernó Capadocia, en Asia. Pero no olvidan su tierra: pagan estatuas, reparan edificios y vuelven en verano.'],
     ['¿Qué es un liberto?','Un esclavo liberado. Yo nací esclavo en esta familia. Mi amo me dio la libertad y ahora llevo su nombre, Neracio, y sigo a su servicio como cliente. Le debo respeto y algunos días de trabajo, pero mis hijos nacerán libres.']],src:'Inscripciones de Saepinum (CIL IX). Nombre inventado.'}};
const SAE_P={};
QJ.h.sae=function(arg){const D=SAE_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['sae80',()=>{if(!SAE80.on||!qjRO()||HJ_OFF)return;for(const k in SAE_NPC){const D=SAE_NPC[k];if(SAE_P[k])continue;SAE_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:sae:'+k,D.name,D.sub);if(SAE_P[k])SAE80.npc++;}}]);

function sae80Report(){if(!SAE80.on)return 'Saepinum del 80: apagada (?sae80=0)';if(MODE!=='roma')return 'Saepinum del 80: solo en el modo Roma';
  return 'Saepinum del 80: '+(SAE80.built?'construida':'sin construir')+' · '+SAE80.lots+' casas · '+SAE80.steles+' estelas · '+SAE80.npc+'/4 personajes · '+SAE80.mesh+' mallas'+(SAE80.err?' · error: '+SAE80.err:'');}
