// ============================================================ AUGUSTA PRAETORIA (AOSTA) EN EL AÑO 80 d.C. (22/12)  ·  ?apr80=0 vuelve al mapa anterior
// Había (109) 26 casas genéricas, un arco de cajas y una placa, con dos estelas y montes de manchas; encima (317) una muralla, un teatro,
// la Puerta Pretoria y otra estela. Ahora:
//  · el valle entre montañas altas y nevadas, con el Duria (la Dora Baltea) al sur y el torrente que baja del Alpis Poenina al este;
//  · la colonia con plano de campamento: muralla con torres, la Puerta Pretoria doble, la cuadrícula de calles, el foro en alto con dos
//    templos sobre el criptopórtico, el teatro con su fachada altísima, casas y bloques de pisos;
//  · fuera: el arco de Augusto, el puente de piedra sobre el torrente, la posada donde se espera a que se abra el paso, la vía cortada en
//    la roca con su miliario, el puente-acueducto sobre la garganta (como el Pont d'Ael), los lavaderos de oro de los salasos en el río,
//    y una quesería en los pastos altos.
// Licencias: todo, reducido; el puente-acueducto y la vía en la roca están en realidad a decenas de kilómetros (Cogne y Donnas); el trazado
//   de calles y casas es aproximado; la posada, los lavaderos y la quesería son supuestos.
// Fuentes: Estrabón IV 6, 6-7; Dion Casio LIII 25; Plinio III 123 y XI 240; Polibio III 47-56; Livio XXI 35-38;
//   R. Mollo Mezzena, Aosta romana; inscripción del Pont d'Ael (CIL V 6899).
const APR80={on:!/[?&]apr80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null};
const APR_W={x0:-180,x1:180,z0:-150,z1:140,y:18};
const APR_G={w:[-180,30],e:[180,30],n:[0,-150],s:[0,140]};
const APR_DUR=[[-560,215],[-300,205],[0,218],[300,200],[560,212]];
const APR_BUT=[[285,-560],[275,-300],[280,-100],[272,100],[285,205]];
const APR_C={fo:[-40,-40],th:[100,-80],arch:[230,30],bridgeZ:30,inn:[340,78],cut:[440,30],aq:[-330,-300],gold:[-420,180],cheese:[60,-280]};
const APR_ROUTES={transpadana:[[-317,30],[-180,30],[180,30],[340,30],[470,30],[524,-128]],mediolanum:[[-317,30],[-180,30],[180,30],[340,30],[470,30],[524,128]]};
const APR_STREETS=[[[-180,30],[180,30]],[[-180,-90],[180,-90]],[[-180,90],[180,90]],[[0,-150],[0,140]],[[-90,-150],[-90,140]],[[90,-150],[90,140]],
  [[0,-150],[0,-230],[30,-290]],[[-317,30],[-360,-60],[-360,-280]],[[-317,30],[-400,120],[-420,165]]];
function aprInit(){if(!APR80.I)APR80.I=ISLANDS.find(i=>i.id==='alpes');return APR80.I;}
function aprShape(lx,lz,r){let v=r;const W=APR_W;
  // las montañas: al norte, altas y nevadas; al sur, más bajas
  if(lz<-200)v+=150*tibSS(Math.min(1,(-lz-200)/280))*(0.8+0.2*Math.sin(lx/70));
  if(lz>290)v+=60*tibSS(Math.min(1,(lz-290)/220));
  {const d=tibRR(lx,lz,(W.x0+W.x1)/2,(W.z0+W.z1)/2,(W.x1-W.x0)/2+20,(W.z1-W.z0)/2+20,10);if(d<40)v=lerp(W.y,v,tibSS(Math.max(0,d)/40));}
  // la garganta del puente-acueducto
  {const[ax]=APR_C.aq,d=Math.abs(lx-ax);if(lz<-180&&d<50){const fl=W.y+Math.max(0,(-lz-200))*0.2;v=lerp(fl,v,tibSS(Math.max(0,d-6)/44));}}
  // la quesería: un rellano en los pastos
  {const[cx,cz]=APR_C.cheese,d=Math.hypot(lx-cx,lz-cz);if(d<40){const top=r+150*tibSS(Math.min(1,(-cz-200)/280));v=lerp(Math.min(v,top),v,tibSS(Math.max(0,d-24)/16));}}
  return v;}
if(APR80.on){const f=sqMount;sqMount=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='alpes'||MODE!=='roma')return r;const I=aprInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=550)return r;const v=aprShape(lx,lz,r);return m>490?lerp(v,r,tibSS((m-490)/60)):v;};}
const APR_EAR=new THREE.Color('#a39478'),APR_ROCK=new THREE.Color('#8a8a86'),APR_SNOW=new THREE.Color('#f2f4f6');
function aprCol(lx,lz,h,c){const W=APR_W;{const d=tibRR(lx,lz,(W.x0+W.x1)/2,(W.z0+W.z1)/2,(W.x1-W.x0)/2,(W.z1-W.z0)/2,4);if(d<6){c.lerp(APR_EAR,0.7*(1-tibSS(Math.max(0,d)/6)));return;}}
  if(h>90)c.lerp(APR_ROCK,Math.min(0.75,(h-90)/50));if(h>150)c.lerp(APR_SNOW,Math.min(1,(h-150)/25));
  {const[ax]=APR_C.aq,d=Math.abs(lx-ax);if(lz<-180&&d<14)c.lerp(APR_ROCK,0.6*(1-d/14));}}
if(APR80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='alpes'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z;if(Math.abs(lx)>560||Math.abs(lz)>560)continue;c.setRGB(A.getX(i),A.getY(i),A.getZ(i));aprCol(lx,lz,P.getY(i),c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){APR80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
if(APR80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.alpes){const o=SIMPLE_RO.alpes;
  o.steles=[];o.houses=-1;o.blobs=[];delete o.site;o.rtemple=null;o.tint=null;o.tx=-40;o.tz=-40;o.tr=30;
  const ex=o.extra;o.extra=function(I){if(MODE!=='roma'||!I||I.id!=='alpes')return ex?ex.apply(this,arguments):undefined;try{apr80(I);}catch(e){APR80.err='mapa: '+String(e.message||e).slice(0,80);}};}
if(APR80.on){const f=defineSimple;defineSimple=function(I,o){const r=f.apply(this,arguments);try{if(I.id==='alpes'&&MODE==='roma'){if(I.arrive){const a=I.arrive;a.h=islandBase(I,a.x,a.z);}const t0=I.tint;I.tint=(x,z,h,c)=>{if(t0)t0(x,z,h,c);aprCol(x-I.x,z-I.z,h,c);};
  const W=APR_W;GR_URB.push([I.x+W.x0,I.z+W.z0,I.x+W.x1,I.z+W.z1]);}}catch(e){APR80.err='def: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!APR80.on||!I||I.id!=='alpes'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in APR_ROUTES){const q=APR_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
if(APR80.on&&typeof MF!=='undefined'&&MF.alpes)MF.alpes.build=function(){};
Object.assign(OSTC,{wood:OSTC.wood||'#6a4a30',bark:OSTC.bark||'#5a4632',rope:OSTC.rope||'#a8946a',terr:OSTC.terr||'#b8643a',vine:OSTC.vine||'#56703a',coal:OSTC.coal||'#2a2622',
  istr:OSTC.istr||'#e6e0d0',water2:OSTC.water2||'#4a8a9a',
  apst:'#c9bfa8',arock:'#8a8680',aslab:'#6a6a6e',cheese:'#e8d898',gold:'#d8b040',fir:'#2e4a30'});

function aprSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);APR80.steles++;}catch(e){APR80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}

function apr80(I){if(!APR80.on||APR80.built||!I||I.id!=='alpes'||MODE!=='roma')return;APR80.built=true;APR80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,G=(lx,lz)=>terrainH(X(lx),Z(lz)),C=APR_C,W=APR_W,y=W.y;const c0={mesh:OST80.mesh,ins:OST80.ins,dom:OST80.dom};
  let seed=486080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const SPH=new THREE.SphereGeometry(1,8,6),CON=new THREE.ConeGeometry(1,1,7),crowns=[];
  const S={transpadana:[524,-128],mediolanum:[524,128]};try{const E=edgeSlots('alpes');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  const Wp=q=>q.map(p=>[X(p[0]),Z(p[1])]);
  try{addRiver(Wp(APR_DUR),26,{dep:2.4,name:'El Duria'});}catch(e){APR80.err='río: '+String(e.message||e).slice(0,60);}
  try{addRiver(Wp(APR_BUT),12,{dep:1.8,name:'El torrente'});}catch(e){}
  for(const k in APR_ROUTES)praRoad(B,I,APR_ROUTES[k].slice(0,-1).concat([S[k]]),6);
  for(const s of APR_STREETS)praRoad(B,I,s,4.5);
  // --- la muralla con torres cuadradas, como un campamento
  try{ostWalls(B,I,[[W.x0,W.z0],[W.x1,W.z0],[W.x1,W.z1],[W.x0,W.z1],[W.x0,W.z0]],Object.values(APR_G).map(g=>({x:g[0],z:g[1]})));}catch(e){APR80.err='muralla: '+String(e.message||e).slice(0,60);}
  {const tw=(lx,lz)=>{if(Object.values(APR_G).some(g=>Math.hypot(g[0]-lx,g[1]-lz)<16))return;B.bx('apst',X(lx),y+5,Z(lz),7,10,7);B.bx('aslab',X(lx),y+10.3,Z(lz),7.6,0.6,7.6);addBox(X(lx),Z(lz),7,7,0);};
   for(let x=W.x0;x<=W.x1;x+=60){tw(x,W.z0);tw(x,W.z1);}for(let z=W.z0+58;z<W.z1;z+=58){tw(W.x0,z);tw(W.x1,z);}tw(W.x1,W.z1);}
  for(let x=W.x0;x<=W.x1;x+=6){ostOcc(x,W.z0,8,8);ostOcc(x,W.z1,8,8);}for(let z=W.z0;z<=W.z1;z+=6){ostOcc(W.x0,z,8,8);ostOcc(W.x1,z,8,8);}
  // --- la Puerta Pretoria: doble, con patio entre dos frentes de tres arcos y dos torres
  try{arch({x:X(W.x1),z:Z(30),rot:Math.PI/2,W:14,D:4,H:11,three:true,name:'Puerta Pretoria'});arch({x:X(W.x1-18),z:Z(30),rot:Math.PI/2,W:14,D:3,H:10,three:true,name:'Puerta Pretoria (frente interior)'});}catch(e){APR80.err='puerta: '+String(e.message||e).slice(0,60);}
  for(const s of[-1,1]){B.bx('apst',X(W.x1-9),y+6.5,Z(30+s*13),20,13,8);addBox(X(W.x1-9),Z(30+s*13),20,8,0);}ostOcc(W.x1-9,30,24,36);
  // --- el foro en alto: una terraza sobre el criptopórtico, con dos templos gemelos; la plaza delante, con pórticos
  {const[fx,fz]=C.fo;B.bx('apst',X(fx),y+1.5,Z(fz-10),46,3,24);addPlat(X(fx),Z(fz-10),46,24,0,y+3);for(let k=0;k<10;k++)B.bx('coal',X(fx-20+k*4.4),y+1.1,Z(fz+2.02),1.6,1.8,0.04);
   for(let k=0;k<3;k++)B.bx('apst',X(fx),y+0.5*(k+1)-0.25,Z(fz+3.2+(2-k)*0.8),10,0.5,0.8);
   for(const s of[-1,1])try{romanTemple({x:X(fx+s*11),z:Z(fz-12),rot:0,W:10,L:15,pod:2,colD:0.7,colH:7,nW:4,deep:2,name:s<0?'Templo gemelo del oeste':'Templo gemelo del este'});}catch(e){APR80.err='templo: '+String(e.message||e).slice(0,60);}
   B.bx('istr',X(fx),y+0.08,Z(fz+22),46,0.16,34);for(const s of[-1,1]){for(let k=0;k<8;k++)try{addColumn(X(fx+s*21),y,Z(fz+8+k*4),0.32,5,0,'tuscan');}catch(e){}B.bx('terr',X(fx+s*22),y+5.3,Z(fz+22),4,0.35,32);}
   ostOcc(fx,fz,50,50);ostOcc(fx,fz+22,50,36);}
  // --- el teatro y su fachada altísima, de cuatro pisos de ventanas
  try{rTheatre(I,C.th[0],C.th[1],30,'Teatro de Augusta Praetoria',Math.PI);}catch(e){}
  {const[tx,tz]=C.th;B.bx('apst',X(tx),y+11,Z(tz+34),64,22,2.4);for(let r=0;r<4;r++)for(let k=0;k<10;k++)B.bx('coal',X(tx-27+k*6),y+2.6+r*5,Z(tz+35.22),r?2:2.6,r?3:4,0.04);addBox(X(tx),Z(tz+34),64,2.4,0);}
  ostOcc(C.th[0],C.th[1]+4,70,48);
  // --- casas por manzanas: casas con patio y bloques de pisos con tiendas
  {const xs=[-180,-90,0,90,180],zs=[-150,-90,-20,30,90,140];
   for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){const bx0=xs[i]+4,bx1=xs[i+1]-4,bz0=zs[j]+4,bz1=zs[j+1]-4;
     for(let gx=bx0;gx<bx1-8;gx+=15)for(let gz=bz0;gz<bz1-8;gz+=14){const w=Math.min(14,bx1-gx-1),d=Math.min(13,bz1-gz-1);if(w<9||d<8)continue;const lx=gx+w/2,lz=gz+d/2;
       if(!ostFree(lx,lz,w,d,1))continue;if(rnd()<0.15)continue;
       if(rnd()<0.4)ostDomus(B,I,lx,lz,w,d,ostRoadD(lx,lz)<8);else ostInsula(B,I,lx,lz,w,d,rnd()<0.3?2:1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);APR80.lots++;}}}
  // --- el arco de Augusto y el puente de piedra sobre el torrente
  try{arch({x:X(C.arch[0]),z:Z(C.arch[1]),rot:Math.PI/2,W:12,D:6,H:15,name:'Arco de Augusto'});}catch(e){}
  try{ascBridge(B,I,[258,C.bridgeZ],[302,C.bridgeZ],y+2.4,[[22,12]],8);}catch(e){B.bx('apst',X(280),y+2.4,Z(C.bridgeZ),44,0.8,8);addPlat(X(280),Z(C.bridgeZ),44,8,0,y+2.8);}
  // --- la posada del camino, donde se espera a que se abra el paso; mulas con sus albardas
  {const[nx,nz]=C.inn;try{natInn(X(nx),Z(nz),0,true);}catch(e){}
   for(let k=0;k<4;k++){const lx=nx-12+k*3,lz=nz-14,gy=G(lx,lz);try{const g=grp(X(lx),gy,Z(lz),Math.PI/2);oxGeo(g,k%2?'#6a5a4a':'#4a3e34');}catch(e){}B.bx('rope',X(lx),gy+1.55,Z(lz),0.9,0.5,1.2);}}
  // --- la vía cortada en la roca, con un arco tallado y un miliario
  {const[cx,cz]=C.cut;for(const s of[-1,1]){const gy=G(cx,cz+s*8);B.bx('arock',X(cx),gy+7,Z(cz+s*9),60,14,6);addBox(X(cx),Z(cz+s*9),60,6,0);}
   const gy=G(cx,cz);B.bx('arock',X(cx+18),gy+9.5,Z(cz),3,5,12);B.bx('arock',X(cx+18),gy+3,Z(cz-4.6),3,6,2.8);B.bx('arock',X(cx+18),gy+3,Z(cz+4.6),3,6,2.8);
   addBox(X(cx+18),Z(cz-4.6),3,2.8,0);addBox(X(cx+18),Z(cz+4.6),3,2.8,0);B.cy('apst',X(cx-10),gy+1.2,Z(cz+4.5),0.4,2.4);addCirc(X(cx-10),Z(cz+4.5),0.4);
   for(let k=0;k<3;k++)B.bx('coal',X(cx-20+k*12),gy+0.06,Z(cz+(k%2?1:-1)*1.2),6,0.04,0.25);}
  // --- el puente-acueducto sobre la garganta: un arco, el canal encima y el pasillo cubierto debajo
  {const[ax,az]=C.aq,fl=G(ax,az),tops=[G(ax-46,az),G(ax+46,az)],top=Math.min(...tops)+1,R=Math.min(16,(top-fl)*0.45),yb=top-4-R;
   for(let dx=-38;dx<=38;dx+=2){const a=Math.abs(dx),low=a<R?yb+Math.sqrt(R*R-a*a):Math.max(fl,G(ax+dx,az)-2);const h=top-low;if(h>0.5)B.bx('apst',X(ax+dx),low+h/2,Z(az),2.05,h,4);}
   B.bx('apst',X(ax),top+0.5,Z(az),78,1,4.6);for(const s of[-1,1])B.bx('apst',X(ax),top+1.6,Z(az+s*1.9),78,1.2,0.6);B.bx('water2',X(ax),top+1.1,Z(az),78,0.1,2.8);
   addPlat(X(ax),Z(az),78,4,0,top+1);}
  // --- los lavaderos de oro: canales de madera sobre caballetes, una artesa con escalones y montones de grava
  {const[gx,gz]=C.gold;for(let k=0;k<6;k++){const lx=gx-30+k*8,gy=G(lx,gz);B.bx('wood',X(lx),gy+0.6+k*0.1,Z(gz-2),0.15,1.2+k*0.2,0.15);B.bx('wood',X(lx),gy+0.6+k*0.1,Z(gz+2),0.15,1.2+k*0.2,0.15);}
   B.bx('wood',X(gx-10),G(gx,gz)+1.6,Z(gz),48,0.15,1.4,0,0);for(const s of[-1,1])B.bx('wood',X(gx-10),G(gx,gz)+1.9,Z(gz+s*0.7),48,0.6,0.08);B.bx('water2',X(gx-10),G(gx,gz)+1.72,Z(gz),48,0.08,1.2);
   for(let k=0;k<6;k++)B.bx('wood',X(gx+16+k*1),G(gx,gz)+0.8,Z(gz),0.8,0.08,1.6);for(let k=0;k<5;k++){const lx=gx-24+k*10,lz=gz-9;B.co('arock',X(lx),G(lx,lz)+0.8,Z(lz),2.4,1.6);}
   B.bx('gold',X(gx+20),G(gx,gz)+0.95,Z(gz+0.3),0.4,0.06,0.3);addBox(X(gx-10),Z(gz),48,1.6,0);}
  // --- la quesería de los pastos altos: cabaña de piedra con tejado de losas, quesos en el estante, vacas
  {const[cx,cz]=C.cheese,gy=G(cx,cz);B.bx('apst',X(cx),gy+1.4,Z(cz),8,2.8,6);for(const s of[-1,1])B.bx('aslab',X(cx),gy+3.5,Z(cz+s*1.6),8.6,0.25,3.8,0,s*0.55);addBox(X(cx),Z(cz),8,6,0);
   B.bx('wood',X(cx+5.5),gy+1.1,Z(cz),0.8,0.08,4);for(let k=0;k<5;k++)B.cy('cheese',X(cx+5.5),gy+1.3,Z(cz-1.6+k*0.8),0.32,0.2);B.bx('wood',X(cx+5.5),gy+0.55,Z(cz),0.8,1.1,0.1);
   for(let k=0;k<4;k++){const lx=cx-14+k*6,lz=cz+14+(k%2)*4;try{const g=grp(X(lx),G(lx,lz),Z(lz),k);oxGeo(g,k%2?'#8a6a4a':'#c8b8a0');}catch(e){}}}
  // --- abetos y alerces en las laderas
  for(let k=0;k<70;k++){const lx=(rnd()-0.5)*960,lz=-200-rnd()*270;const g=G(lx,lz);if(g>W.y+130||Math.abs(lx-C.aq[0])<20||Math.hypot(lx-C.cheese[0],lz-C.cheese[1])<30||ostRoadD(lx,lz)<5)continue;const s=1+rnd()*0.6;
    B.cy('bark',X(lx),g+1.5*s,Z(lz),0.35*s,3*s);crowns.push([CON,ostM(X(lx),g+6.5*s,Z(lz),2.6*s,8*s,2.6*s)]);}
  for(let k=0;k<30;k++){const lx=(rnd()-0.5)*960,lz=300+rnd()*170;const g=G(lx,lz);if(ostRoadD(lx,lz)<5)continue;const s=1+rnd()*0.5;B.cy('bark',X(lx),g+1.5*s,Z(lz),0.35*s,3*s);crowns.push([CON,ostM(X(lx),g+6.5*s,Z(lz),2.6*s,8*s,2.6*s)]);}
  try{if(crowns.length){const m=new THREE.Mesh(mergeGeos(crowns),lam('#2e4a30'));m.userData.ost80=1;scene.add(m);OST80.mesh++;}}catch(e){APR80.err='abetos: '+String(e.message||e).slice(0,60);}
  B.flush();APR80.mesh=OST80.mesh-c0.mesh;OST80.mesh=c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;
  apr80Steles(I);}

function apr80Steles(I){const C=APR_C;
  aprSt(I,'salasos','La ciudad de los salasos','AVGVSTA PRAETORIA','Este valle era de los salasos, que controlaban los caminos de los Alpes y cobraban peaje a todos los que pasaban. Después de muchas guerras, en el 25 a.C. Augusto los venció y los expulsó del valle; Estrabón cuenta que muchos fueron vendidos como esclavos. En su lugar se fundó esta colonia para tres mil veteranos de la guardia del emperador.',-300,22,I,R_(['Estrabón IV 6, 7','Dion Casio LIII 25'],[]));
  aprSt(I,'alp_aosta','Un campamento hecho ciudad','CASTRA','La ciudad tiene el plano de un campamento militar: un rectángulo perfecto, con torres en la muralla y calles que se cruzan en ángulo recto. Por eso es tan fácil orientarse. Los primeros vecinos fueron soldados licenciados de la guardia pretoriana, con sus familias.',-150,52,I,R_(['Estrabón IV 6, 7'],['R. Mollo Mezzena, Aosta romana']));
  aprSt(I,'apr_puerta','La Puerta Pretoria','PORTA PRAETORIA','La puerta principal es doble: dos frentes de tres arcos, uno fuera y otro dentro, con un patio en medio y dos torres. El arco central es para los carros; los de los lados, para la gente a pie. Si hace falta, se puede cerrar al viajero en el patio y preguntarle quién es.',150,48,I,R_([],['R. Mollo Mezzena, Aosta romana']));
  aprSt(I,'arco_augusto','El arco de Augusto','ARCVS','Delante de la Puerta Pretoria, junto al puente del torrente, se levanta un arco de piedra que celebra a Augusto, el fundador de la colonia. Es lo primero que ve el viajero que llega desde Italia.',C.arch[0]-4,C.arch[1]+18,I,R_([],['R. Mollo Mezzena, Aosta romana']));
  aprSt(I,'apr_foro','El foro sobre el criptopórtico','CRYPTOPORTICVS','Los dos templos del foro están en una terraza. Debajo hay un criptopórtico: un enorme pasillo cubierto, con bóvedas y ventanucos, que rodea la terraza. Allí se pasea a la sombra en verano y al abrigo en invierno, y quizá se guarda grano.',C.fo[0]+30,C.fo[1]+44,I,R_([],['R. Mollo Mezzena, Aosta romana'],['El uso del criptopórtico es discutido.']));
  aprSt(I,'apr_teatro','La fachada del teatro','THEATRVM','La fachada del teatro mide más de veinte metros de alto, con cuatro pisos de ventanas y arcos. En una ciudad donde nieva medio año, un teatro tan grande es una manera de decir: aquí se vive como en Roma.',C.th[0]-38,C.th[1]+40,I,R_([],['R. Mollo Mezzena, Aosta romana'],['El teatro pudo cubrirse más tarde; aquí se ve descubierto.']));
  aprSt(I,'alpis_graia','Los pasos de los Alpes','ALPIS GRAIA','Desde aquí salen dos caminos: uno al Alpis Graia, hacia la Galia, y otro al Alpis Poenina, hacia el país de los helvecios. El primero se puede pasar con carros; el segundo es estrecho y empinado, solo para mulas. En invierno la nieve los cierra. Los antiguos discuten por qué paso cruzó Aníbal con sus elefantes; nadie lo sabe con seguridad.',-372,-70,I,R_(['Estrabón IV 6, 7','Polibio III 47-56','Livio XXI 35-38'],[]));
  aprSt(I,'apr_aludes','La nieve y los aludes','NIVES','Estrabón cuenta que en los pasos altos la nieve forma placas heladas que se desprenden y se llevan caravanas enteras al barranco. Por eso los viajeros esperan en la ciudad a que el camino se abra, y suben con guías del país.',C.inn[0]-14,C.inn[1]+16,I,R_(['Estrabón IV 6, 6'],[]));
  aprSt(I,'apr_via','El camino en la roca','VIA','Para que la vía pase por las gargantas del valle, los ingenieros cortaron la roca a pico, dejando un arco tallado en la misma piedra. Las rodadas de los carros se marcan en el suelo. Los miliarios cuentan las millas que faltan para la ciudad.',C.cut[0]-20,C.cut[1]+16,I,R_([],['La vía de Donnas, en el valle de Aosta'],['En realidad está a unos 50 km, valle abajo.']));
  aprSt(I,'apr_puente','El puente-acueducto','PONS','Sobre esta garganta, un tal Cayo Avilio Caimo, de Patavium, hizo construir a su costa un puente de un solo arco: por arriba pasa un canal de agua, y por dentro un pasillo cubierto para la gente. Lo dice la inscripción, del año 3 a.C.',C.aq[0]+44,C.aq[1]+10,I,R_([],['Inscripción del Pont d\'Ael (CIL V 6899)'],['En realidad está en el valle de Cogne, a unos 20 km.']));
  aprSt(I,'apr_oro','El oro del río','AVRVM','Estrabón cuenta que los salasos sacaban oro lavando la arena del río, y que para ello desviaban el agua por canales; los campesinos de valle abajo se quejaban porque se quedaban sin agua para regar. Después de la conquista, el oro lo explotaron arrendatarios romanos.',C.gold[0]+20,C.gold[1]-16,I,R_(['Estrabón IV 6, 7'],[],['Los lavaderos son supuestos.']));
  aprSt(I,'apr_queso','Quesos de los Alpes','CASEVS','Plinio dice que en Roma se aprecian los quesos de los Alpes, como el «vatusico» de los ceutrones, el pueblo que vive al otro lado del Alpis Graia. En verano las vacas suben a los pastos altos, y los pastores hacen allí el queso.',C.cheese[0]-16,C.cheese[1]+20,I,R_(['Plinio XI 240'],[],['La quesería es supuesta.']));}

// ---------------------------------------------------------------- cuatro personajes inventados (el arriero Cotio de 109 ya estaba)
const APR_NPC={
 pos:{at:['apr_aludes'],dx:4,dz:3,ic:'🏔️',name:'Valeria, posadera',sub:'calienta vino con especias',look:{female:true,chiton:'#8a6a4a',himation:'#5a3a2a',hair:'#4a2e1a',veil:true},
  hi:'«¿Quieres subir al paso? Siéntate, que hasta que el guía diga que se puede, no sube nadie».',
  t:[['¿Cuándo se abre el paso?','Depende del año. A finales de primavera, cuando se ha ido la nieve blanda. Mientras tanto, aquí me llenan la posada comerciantes, correos y algún senador con mucha prisa que tiene que esperar como todos.'],
     ['¿Eres de aquí?','Mi abuelo fue de los primeros colonos, un soldado de la guardia de Augusto. Le dieron tierra aquí al licenciarse. Mi abuela era de un pueblo del valle. En casa se hablaba latín y un poco de la lengua de los montes.']],src:'Estrabón IV 6, 6-7. Escena verosímil; nombre inventado.'},
 que:{at:['apr_queso'],dx:4,dz:-3,ic:'🧀',name:'Atrecto, quesero ceutrón',sub:'da vueltas a los quesos',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#6a4a2a',beard:true},
  hi:'«Cada queso, una vuelta al día. Si no, se agrieta».',
  t:[['¿Cómo lo haces?','La leche de la mañana, tibia, con cuajo de cabrito. Cuando cuaja, se corta, se escurre en un paño y se aprieta en el molde. Luego, sal y paciencia: meses en esta cabaña fresca.'],
     ['¿Adónde van tus quesos?','Los bajo en otoño, con las vacas. Los compra un comerciante de la ciudad y los manda a Italia. Dicen que en Roma los comen en los banquetes; yo nunca he visto Roma.']],src:'Plinio XI 240. Nombre inventado (Atrecto es un nombre celta documentado).'},
 oro:{at:['apr_oro'],dx:-4,dz:3,ic:'✨',name:'Tasgecio, lavador de oro',sub:'remueve la arena en la artesa',look:{short:true,noHimation:true,chiton:'#7a7a6a',hair:'#3a2a1a'},
  hi:'«Mira, ¿ves ese brillo? Ahí. No, más pequeño. ¡Eso es oro!».',
  t:[['¿Cómo se saca?','Se echa la arena del río en el canal y se deja correr el agua. La arena se va, y el oro, que pesa más, se queda en los escalones y en las pieles de oveja del fondo. Al final del día lo recogemos.'],
     ['¿Es tuyo el oro?','¡Ojalá! El permiso es de un arrendatario de la ciudad, que paga al Estado. Yo cobro un jornal. Mi abuelo decía que antes, cuando el valle era de los salasos, cada familia lavaba su propio oro.']],src:'Estrabón IV 6, 7; Plinio XXXIII 66-67. Nombre inventado.'},
 can:{at:['apr_via'],dx:4,dz:3,ic:'⛏️',name:'Severo, cantero',sub:'repasa las rodadas del camino',look:{short:true,noHimation:true,chiton:'#9a8a6a',hair:'#5a5a5a',beard:true},
  hi:'«Cada invierno el hielo raja la piedra, y cada primavera la arreglamos».',
  t:[['¿Cómo se corta la roca?','A golpe de pico y cincel, palmo a palmo. Para la roca muy dura, se calienta con fuego y se echa agua fría encima, y se cuartea. Mi abuelo trabajó en este tramo cuando se abrió: tardaron años.'],
     ['¿Para qué son esas marcas?','Son las rodadas de los carros. Al principio las hacen las ruedas; luego las ahondamos nosotros para que los carros vayan guiados y no resbalen hacia el barranco.']],src:'Inscripciones y restos de la vía de las Galias en el valle de Aosta. Escena verosímil; nombre inventado.'}};
const APR_P={};
QJ.h.apr=function(arg){const D=APR_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['apr80',()=>{if(!APR80.on||!qjRO()||HJ_OFF)return;for(const k in APR_NPC){const D=APR_NPC[k];if(APR_P[k])continue;APR_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:apr:'+k,D.name,D.sub);if(APR_P[k])APR80.npc++;}}]);

function apr80Report(){if(!APR80.on)return 'Augusta Praetoria del 80: apagada (?apr80=0)';if(MODE!=='roma')return 'Augusta Praetoria del 80: solo en el modo Roma';
  return 'Augusta Praetoria del 80: '+(APR80.built?'construida':'sin construir')+' · '+APR80.lots+' casas · '+APR80.steles+' estelas · '+APR80.npc+'/4 personajes · '+APR80.mesh+' mallas'+(APR80.err?' · error: '+APR80.err:'');}
