// ============================================================ GENUA (GÉNOVA) EN EL AÑO 80 d.C. (22/12)  ·  ?lgu80=0 vuelve al mapa anterior
// Liguria es una región principal (027/028): había un barco, un muelle de cajas, siete bancales, un templo, casas genéricas y la tabla del
// Polcevera en un poste; encima (317) un espigón, una muralla y otra estela. Ahora:
//  · la bahía natural al pie de los montes, con el espigón, el muelle y los barcos; entre dos torrentes, el Polcevera y el Bisagno;
//  · el viejo poblado fortificado en lo alto de la colina (el Castello), con su muralla y su templo, y abajo, junto al puerto, el barrio
//    nuevo con el foro (donde se guarda una copia de la sentencia del Polcevera) y las casas;
//  · el mercado del puerto: troncos enormes para barcos, ganado, pieles y miel que bajan de los montes, y ánforas de aceite y de vino
//    que llegan de Italia; un astillero con un casco en la grada;
//  · los montes: una aldea ligur de cabañas de piedra entre bancales, colmenas, leñadores con un tobogán de troncos, los mojones de la
//    sentencia en el valle del Polcevera, y la Vía Postumia que sale de aquí hacia el norte y llega hasta Aquilea.
// Licencias: todo, reducido; el trazado del poblado, del barrio y del puerto es aproximado; los mojones son simbólicos.
// Fuentes: Estrabón IV 6, 1-2 y V 1, 3; Diodoro V 39; Livio XXX 1, 10 y XL 38; Sentencia de los Minucios (CIL I² 584 = V 7749);
//   Museo di Archeologia Ligure, Genova; P. Melli, Genova preromana e romana.
const LGU80={on:!/[?&]lgu80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null};
const LGU_T={x0:-145,x1:-10,z0:-20,z1:74,y:4};
const LGU_OP={x0:12,x1:68,z0:12,z1:68,y:28,c:[40,40]};
const LGU_BAY=[-70,118,62,40];
const LGU_POL=[[-300,-560],[-272,-300],[-252,-100],[-256,60],[-246,220]];
const LGU_BIS=[[232,-560],[214,-300],[204,-100],[200,60],[206,220]];
const LGU_C={fo:[-75,22],quay:84,mole:[[-140,135],[-75,180]],yard:[-165,96],village:[-150,-260],hives:[-80,-225],logs:[120,-240],termini:[[-285,-120],[-270,-200],[-262,-300]],mil:[62,-110]};
const LGU_ROUTES={lunae:[[-317,30],[-145,30],[-10,40],[110,80],[200,80],[340,80],[524,128]],aemilia:[[-317,30],[-145,30],[-10,40],[110,80],[200,80],[340,80],[524,-128]],
  transpadana:[[-317,30],[-145,30],[-10,40],[12,40],[40,40],[40,12],[60,-110],[40,-300],[21,-524]]};
const LGU_STREETS=[[[-145,30],[-10,30]],[[-145,-10],[-10,-10]],[[-145,62],[-10,62]],[[-110,-20],[-110,84]],[[-40,-20],[-40,84]],[[-75,-20],[-75,84]],[[40,40],[68,40]],
  [[-317,30],[-280,-120],[-262,-300]],[[-145,-10],[-150,-150],[-150,-240]],[[60,-110],[110,-180],[120,-230]],[[-140,84],[-165,96]]];
function lguInit(){if(!LGU80.I)LGU80.I=ISLANDS.find(i=>i.id==='liguria');return LGU80.I;}
function lguBayQ(lx,lz){const[cx,cz,rx,rz]=LGU_BAY;return Math.hypot((lx-cx)/rx,(lz-cz)/rz);}
function lguShape(lx,lz,r){let v=r;const T=LGU_T,O=LGU_OP;
  // el barrio bajo, llano junto al puerto
  {const d=tibRR(lx,lz,(T.x0+T.x1)/2,(T.z0+T.z1)/2,(T.x1-T.x0)/2+14,(T.z1-T.z0)/2+10,10);if(d<30)v=lerp(T.y,v,tibSS(Math.max(0,d)/30));}
  // la colina del Castello, con la cima llana
  {const[cx,cz]=O.c,d=Math.hypot(lx-cx,lz-cz);if(d<95)v=Math.max(v,lerp(O.y,r,tibSS(Math.max(0,d-36)/59)));}
  // la bahía, más honda y recogida
  {const q=lguBayQ(lx,lz);if(q<1.25)v=Math.min(v,lerp(-5,v,tibSS(Math.max(0,q-0.8)/0.45)));}
  // el muelle: la orilla norte de la bahía, a 1,6 m
  {const d=Math.abs(lz-LGU_C.quay+3);if(d<8&&lx>-125&&lx<-15)v=Math.max(Math.min(v,T.y),lerp(1.6,v,tibSS(Math.max(0,d-3)/5)));}
  // el astillero: una playa en rampa
  {const[yx,yz]=LGU_C.yard,d=tibRR(lx,lz,yx,yz,12,18,4);if(d<10)v=lerp(lerp(2.5,-0.5,Math.min(1,Math.max(0,(lz-yz+18)/36))),v,tibSS(Math.max(0,d)/10));}
  // el rellano de la aldea ligur
  {const[ax,az]=LGU_C.village,d=Math.hypot(lx-ax,lz-az);if(d<40){const top=r;v=lerp(top,v,tibSS(Math.max(0,d-22)/18));}}
  return v;}
if(LGU80.on){const f=sqm0;SQM['liguria']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='liguria'||MODE!=='roma')return r;const I=lguInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=530)return r;const v=lguShape(lx,lz,r);return m>470?lerp(v,r,tibSS((m-470)/60)):v;};}
const LGU_EAR=new THREE.Color('#a39070'),LGU_ROCK=new THREE.Color('#8e8a80'),LGU_DARK=new THREE.Color('#4a6034');
function lguCol(lx,lz,h,c){const T=LGU_T;{const d=tibRR(lx,lz,(T.x0+T.x1)/2,(T.z0+T.z1)/2,(T.x1-T.x0)/2,(T.z1-T.z0)/2,4);if(d<6){c.lerp(LGU_EAR,0.7*(1-tibSS(Math.max(0,d)/6)));return;}}
  {const O=LGU_OP,d=tibRR(lx,lz,O.c[0],O.c[1],28,28,4);if(d<6){c.lerp(LGU_EAR,0.6*(1-tibSS(Math.max(0,d)/6)));return;}}
  if(h>40)c.lerp(LGU_DARK,Math.min(0.45,(h-40)/80));if(h>130)c.lerp(LGU_ROCK,Math.min(0.6,(h-130)/50));}
function lguPre(){if(!LGU80.on||MODE!=='roma')return;const I=lguInit();if(!I)return;try{
  const old=[I.town].filter(Boolean);I.pads=I.pads.filter(p=>!old.includes(p));
  I.town={x:I.x-75,z:I.z+30,r:40,h:LGU_T.y,house:true};
  I.tint=(x,z,h,c)=>lguCol(x-I.x,z-I.z,h,c);const T=LGU_T,O=LGU_OP;GR_URB.push([I.x+T.x0,I.z+T.z0,I.x+T.x1,I.z+T.z1]);GR_URB.push([I.x+O.x0,I.z+O.z0,I.x+O.x1,I.z+O.z1]);}catch(e){LGU80.err='pre: '+String(e.message||e).slice(0,80);}}
if(LGU80.on&&typeof defineRomaDests==='function'){const f=defineRomaDests;defineRomaDests=function(){const r=f.apply(this,arguments);lguPre();return r;};}
if(LGU80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='liguria'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z;if(Math.abs(lx)>540||Math.abs(lz)>540)continue;c.setRGB(A.getX(i),A.getY(i),A.getZ(i));lguCol(lx,lz,P.getY(i),c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){LGU80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!LGU80.on||!I||I.id!=='liguria'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in LGU_ROUTES){const q=LGU_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
if(LGU80.on&&typeof MF!=='undefined'&&MF.liguria)MF.liguria.build=function(){};
Object.assign(OSTC,{wood:OSTC.wood||'#6a4a30',bark:OSTC.bark||'#5a4632',rope:OSTC.rope||'#a8946a',terr:OSTC.terr||'#b8643a',vine:OSTC.vine||'#56703a',coal:OSTC.coal||'#2a2622',
  istr:OSTC.istr||'#e6e0d0',trav:OSTC.trav||'#e3dccb',water2:OSTC.water2||'#4a8a9a',hay:OSTC.hay||'#c8b46a',bronze:OSTC.bronze||'#7a5a2e',
  lgst:'#a89c88',lgdry:'#8a8274',lglog:'#7a5a3c',lghide:'#8a6a4a',lghon:'#c89a3a',lgthatch:'#9a8456'});

function lguSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);LGU80.steles++;}catch(e){LGU80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}

function lgu80(I){if(!LGU80.on||LGU80.built||!I||I.id!=='liguria'||MODE!=='roma')return;LGU80.built=true;LGU80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,G=(lx,lz)=>terrainH(X(lx),Z(lz)),C=LGU_C,T=LGU_T,O=LGU_OP,y=T.y;const c0={mesh:OST80.mesh,ins:OST80.ins,dom:OST80.dom};
  let seed=489080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const SPH=new THREE.SphereGeometry(1,8,6),crowns=[];
  const S={lunae:[524,128],aemilia:[524,-128],transpadana:[21,-524]};try{const E=edgeSlots('liguria');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  const Wp=q=>q.map(p=>[X(p[0]),Z(p[1])]);
  try{addRiver(Wp(LGU_POL),14,{dep:1.8,name:'El Polcevera'});}catch(e){LGU80.err='río: '+String(e.message||e).slice(0,60);}
  try{addRiver(Wp(LGU_BIS),12,{dep:1.6,name:'El Bisagno'});}catch(e){}
  for(const k in LGU_ROUTES)praRoad(B,I,LGU_ROUTES[k].slice(0,-1).concat([S[k]]),5.5);
  for(const s of LGU_STREETS)praRoad(B,I,s,4);
  try{ascBridge(B,I,[-272,30],[-238,30],G(-290,30)+1.5,[[17,9]],6);}catch(e){}
  try{ascBridge(B,I,[186,80],[218,80],Math.max(G(180,80),G(225,80))+1.2,[[16,8]],6);}catch(e){}
  // --- el poblado de la colina: muralla de piedra seca, dos puertas, el templo y casas
  try{ostWalls(B,I,[[O.x0,O.z0],[O.x1,O.z0],[O.x1,O.z1],[O.x0,O.z1],[O.x0,O.z0]],[{x:O.x0,z:40},{x:40,z:O.z0}]);}catch(e){LGU80.err='muralla: '+String(e.message||e).slice(0,60);}
  for(let x=O.x0;x<=O.x1;x+=6){ostOcc(x,O.z0,8,8);ostOcc(x,O.z1,8,8);}for(let z=O.z0;z<=O.z1;z+=6){ostOcc(O.x0,z,8,8);ostOcc(O.x1,z,8,8);}
  try{romanTemple({x:X(46),z:Z(26),rot:0,W:10,L:16,pod:2.4,colD:0.7,colH:6,nW:4,deep:2,name:'Templo del poblado de Genua'});}catch(e){LGU80.err='templo: '+String(e.message||e).slice(0,60);}ostOcc(46,30,14,22);
  for(const[hx,hz]of[[24,56],[38,58],[56,56],[22,24],[60,46]]){if(!ostFree(hx,hz,10,9,1))continue;ostInsula(B,I,hx,hz,10,9,1,false,false);ostOcc(hx,hz,10,9);LGU80.lots++;}
  // --- el barrio del puerto: el foro con la sentencia del Polcevera en bronce, y casas
  {const[fx,fz]=C.fo;B.bx('istr',X(fx),y+0.08,Z(fz),34,0.16,28);for(const s of[-1,1]){for(let k=0;k<6;k++)try{addColumn(X(fx+s*15),y,Z(fz-11+k*4.4),0.3,4.6,0,'tuscan');}catch(e){}B.bx('terr',X(fx+s*16),y+4.9,Z(fz),4,0.3,26);}
   B.bx('lgst',X(fx),y+0.8,Z(fz-8),2,1.6,0.8);B.bx('bronze',X(fx),y+2.3,Z(fz-7.7),1.6,1.2,0.08);addBox(X(fx),Z(fz-8),2,0.8,0);ostOcc(fx,fz,38,32);}
  {const xs=[-145,-110,-75,-40,-10],zs=[-20,-10,30,62,74];
   for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){const bx0=xs[i]+3,bx1=xs[i+1]-3,bz0=zs[j]+3,bz1=zs[j+1]-3;
     for(let gx=bx0;gx<bx1-7;gx+=11)for(let gz=bz0;gz<bz1-6;gz+=11){const w=Math.min(10,bx1-gx-1),d=Math.min(10,bz1-gz-1);if(w<7||d<6)continue;const lx=gx+w/2,lz=gz+d/2;
       if(!ostFree(lx,lz,w,d,1))continue;if(rnd()<0.1)continue;
       if(rnd()<0.25)ostDomus(B,I,lx,lz,w,d,ostRoadD(lx,lz)<7);else ostInsula(B,I,lx,lz,w,d,rnd()<0.3?2:1,ostRoadD(lx,lz)<6,false);ostOcc(lx,lz,w,d);LGU80.lots++;}}}
  // --- el puerto: muelle de piedra, espigón, barcos y el mercado (troncos, ganado, pieles, miel; ánforas de aceite y de vino)
  {const qz=C.quay;B.bx('lgst',X(-70),-0.4,Z(qz+2),110,2.4,6);addPlat(X(-70),Z(qz+2),110,6,0,1.6);for(let k=0;k<10;k++)B.cy('lgst',X(-118+k*10.5),2,Z(qz+4.4),0.3,0.8);
   {const[a,b]=C.mole;const L=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=Math.atan2(b[0]-a[0],b[1]-a[1]),mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;B.bx('lgst',X(mx),-1,Z(mz),8,4,L,ry);addPlat(X(mx),Z(mz),8,L,ry,1.2);
    B.cy('lgst',X(b[0]),2.5,Z(b[1]),2.4,5);}
   try{makeShip(X(-55),Z(122),Math.PI/2);makeShip(X(-20),Z(230),0.3);}catch(e){}
   for(let k=0;k<3;k++)try{ostBarge(B,X(-100+k*16),Z(qz+12),0.3,Math.PI/2);}catch(e){}
   const gq=G(-80,qz-7);for(let r=0;r<3;r++)for(let k=0;k<5-r;k++)B.bx('lglog',X(-112+k*1.6+r*0.8),gq+0.7+r*1.4,Z(qz-6),1.4,1.4,12);addBox(X(-109),Z(qz-6),9,12,0);
   B.bx('lglog',X(-95),gq+1.2,Z(qz-6),2.4,2.4,16);addBox(X(-95),Z(qz-6),2.6,16,0);
   for(let k=0;k<6;k++)B.bx('lghide',X(-82+k*1.2),gq+0.06,Z(qz-8),1,0.1,1.6,0,0.3);B.bx('wood',X(-79),gq+2,Z(qz-6),5,0.12,0.12);for(let k=0;k<4;k++)B.bx('lghide',X(-81+k*1.3),gq+1.3,Z(qz-6),1,1.4,0.05);
   for(let k=0;k<8;k++){const hx=-70+(k%4)*0.9,hz=qz-8+Math.floor(k/4)*0.9;B.cy('terr',X(hx),gq+0.3,Z(hz),0.32,0.6);B.cy('lghon',X(hx),gq+0.62,Z(hz),0.25,0.04);}
   for(let k=0;k<14;k++){const ax=-55+k*1.1,az=qz-5+(k%2)*0.7;B.cy('terr',X(ax),gq+0.75,Z(az),0.27,0.75);B.co('terr',X(ax),gq+0.2,Z(az),0.13,0.4);B.cy('terr',X(ax),gq+1.3,Z(az),0.08,0.35);}
   {const px=-30,pz=qz-10,gy=G(px,pz);for(const[a,b]of[[[-6,-4],[6,-4]],[[6,-4],[6,4]],[[6,4],[-6,4]],[[-6,4],[-6,-4]]]){B.bx('wood',X(px+(a[0]+b[0])/2),gy+0.9,Z(pz+(a[1]+b[1])/2),a[0]===b[0]?0.1:12,0.1,a[0]===b[0]?8:0.1);addSeg(X(px+a[0]),Z(pz+a[1]),X(px+b[0]),Z(pz+b[1]),0.2);}
    for(let k=0;k<4;k++)try{const g=grp(X(px-3+k*2),gy,Z(pz-1+(k%2)*2),k);oxGeo(g,k%2?'#6a4a3a':'#a8906a');}catch(e){}}}
  // --- el astillero: un casco a medio hacer en la grada, con sus cuadernas, y una pila de tablones
  {const[yx,yz]=C.yard,gy=G(yx,yz);for(let k=0;k<9;k++){const z=yz-12+k*3,w=4.4-Math.abs(k-4)*0.5;for(const s of[-1,1])B.bx('wood',X(yx+s*w/2),gy+1.6,Z(z),0.25,2.6,0.25);B.bx('wood',X(yx),gy+0.4,Z(z),w,0.25,0.25);}
   B.bx('wood',X(yx),gy+0.25,Z(yz),0.5,0.5,28);for(const s of[-1,1])B.bx('wood',X(yx+s*2.1),gy+1.4,Z(yz),0.12,0.6,22);addBox(X(yx),Z(yz),5,28,0);
   for(let k=0;k<6;k++)B.bx('wood',X(yx+8),gy+0.15+k*0.18,Z(yz),1.2,0.15,8);addBox(X(yx+8),Z(yz),1.4,8,0);}
  // --- la aldea ligur: cabañas redondas de piedra con techo de paja, rodeadas de bancales de piedra seca
  {const[vx,vz]=C.village;for(let k=0;k<8;k++){const a=k/8*TAU,lx=vx+Math.cos(a)*14,lz=vz+Math.sin(a)*11,gy=G(lx,lz);B.cy('lgdry',X(lx),gy+1.1,Z(lz),2.6,2.2);B.co('lgthatch',X(lx),gy+3.3,Z(lz),3.1,2.4);B.bx('coal',X(lx-Math.cos(a)*2.58),gy+0.8,Z(lz-Math.sin(a)*2.58),0.9,1.5,0.9,-a);addCirc(X(lx),Z(lz),2.6);}
   for(let r=0;r<8;r++){const lz=vz+34+r*12;for(let k=0;k<2;k++){const lx=vx-30+k*60,gy=G(lx,lz);B.bx('lgdry',X(lx),gy+0.3,Z(lz+4),48,1.2,1);B.bx(r%2?'vine':'hay',X(lx),gy+0.15,Z(lz),46,0.2,7);}}
   for(let k=0;k<6;k++){try{sheep(scene,X(vx-10+k*4),Z(vz-24+(k%2)*3));}catch(e){break;}}}
  // --- colmenas de corcho y paja
  {const[hx,hz]=C.hives,gy=G(hx,hz);B.bx('wood',X(hx),gy+0.4,Z(hz),12,0.15,1.6);for(let k=0;k<8;k++){B.cy('lgthatch',X(hx-5+k*1.4),gy+0.9,Z(hz),0.5,0.9);B.co('lgthatch',X(hx-5+k*1.4),gy+1.55,Z(hz),0.55,0.4);}addBox(X(hx),Z(hz),12,1.6,0);}
  // --- leñadores: troncos cortados, un tobogán de troncos ladera abajo, tocones
  {const[lx0,lz0]=C.logs;for(let k=0;k<4;k++){const gy=G(lx0+k*3,lz0);B.bx('lglog',X(lx0+k*3),gy+0.7,Z(lz0),1.4,1.4,14);}addBox(X(lx0+4.5),Z(lz0),12,14,0);
   for(let k=0;k<12;k++){const lz=lz0+10+k*5,lx=lx0-6,gy=G(lx,lz);for(const s of[-1,1])B.bx('lglog',X(lx+s*0.9),gy+0.35,Z(lz),0.35,0.35,5.2);}
   for(let k=0;k<6;k++){const tx=lx0+14+(k%3)*6,tz=lz0-8+Math.floor(k/3)*7,gy=G(tx,tz);B.cy('bark',X(tx),gy+0.35,Z(tz),0.7,0.7);}}
  // --- los mojones de la sentencia en el valle del Polcevera
  for(const[mx,mz]of C.termini){const gy=G(mx,mz);B.bx('lgst',X(mx),gy+0.6,Z(mz),0.6,1.2,0.6);B.bx('coal',X(mx),gy+1.0,Z(mz+0.31),0.3,0.3,0.02);addBox(X(mx),Z(mz),0.6,0.6,0);}
  // --- el primer miliario de la Vía Postumia
  {const[mx,mz]=C.mil,gy=G(mx,mz);B.cy('lgst',X(mx),gy+1.2,Z(mz),0.4,2.4);B.bx('lgst',X(mx),gy+0.15,Z(mz),1,0.3,1);addCirc(X(mx),Z(mz),0.5);}
  // --- robles, castaños y pinos por los montes
  for(let k=0;k<110;k++){const lx=(rnd()-0.5)*960,lz=-480+rnd()*520;const g=G(lx,lz);if(g<8||g>190)continue;if(ostRoadD(lx,lz)<6||!ostFree(lx,lz,4,4,1))continue;
    if(Math.hypot(lx-C.village[0],lz-C.village[1])<30||(lx>-150&&lx<75&&lz>-25&&lz<80))continue;const s=0.9+rnd()*0.6;
    B.cy('bark',X(lx),g+1.6*s,Z(lz),0.4*s,3.2*s);crowns.push([SPH,ostM(X(lx),g+4.6*s,Z(lz),3.4*s,2.6*s,3.4*s)]);addCirc(X(lx),Z(lz),0.5*s);}
  try{if(crowns.length){const m=new THREE.Mesh(mergeGeos(crowns),lam('#4a6632'));m.userData.ost80=1;scene.add(m);OST80.mesh++;}}catch(e){LGU80.err='árboles: '+String(e.message||e).slice(0,60);}
  B.flush();LGU80.mesh=OST80.mesh-c0.mesh;OST80.mesh=c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;
  try{romaArrive(I,'Genua');}catch(e){}NPC_POS.veturia=[X(-60),Z(C.quay-14),Math.PI];
  try{romaVillagers(I,X(C.fo[0]),Z(C.fo[1]+20),5,['En nuestros montes no se cultiva: se arranca la tierra a la piedra, bancal a bancal.','La madera de Liguria hace los mejores barcos.','Los de la costa somos marineros; los del monte, duros como sus robles.','En invierno el puerto se llena de barcos que esperan el buen tiempo.','Nuestro vino es poco y áspero: el bueno viene del sur.']);}catch(e){}
  lgu80Steles(I);}

function lgu80Steles(I){const C=LGU_C;
  lguSt(I,'via_aurelia','La costa ligur','VIA AVRELIA','La Vía Aurelia, que sale de Roma por la costa de Etruria, sigue por esta costa de acantilados hacia la Galia. Augusto la prolongó con la Vía Julia Augusta y venció a los últimos pueblos de los Alpes; en La Turbie, junto al mar, se alza su trofeo.',-287,0,I,R_(['Plinio III 136-137'],[]));
  lguSt(I,'genua','Genua','GENVA','El puerto de los ligures, aliado de Roma desde antiguo. En el 205 a.C. el cartaginés Magón lo destruyó, y los romanos lo reconstruyeron poco después. El poblado viejo está en lo alto de la colina; el barrio nuevo ha bajado junto al puerto.',C.fo[0]+30,C.quay-24,I,R_(['Livio XXVIII 46 y XXX 1, 10'],['P. Melli, Genova preromana e romana']));
  lguSt(I,'lig_genua','El mercado de los ligures','EMPORIVM','Estrabón llama a Genua el mercado de los ligures. Bajan de los montes madera, ganado, pieles y miel, y se llevan aceite y vino de Italia: el vino que hacen ellos es poco y áspero, con sabor a resina.',-90,C.quay-24,I,R_(['Estrabón IV 6, 2'],['Museo di Archeologia Ligure, Genova']));
  lguSt(I,'lgu_madera','Árboles para barcos','MATERIA','Estrabón dice que los bosques de Liguria dan madera excelente para construir barcos, con árboles tan gruesos que algunos tienen ocho pies de diámetro. Los troncos se bajan por la ladera, se arrastran hasta el puerto y aquí se aserran o se embarcan.',-116,C.quay-14,I,R_(['Estrabón IV 6, 2'],[]));
  lguSt(I,'lgu_astillero','El astillero','NAVALIA','En la grada se monta primero la quilla; luego se levanta el casco tabla a tabla, encajando cada una con la de al lado con lengüetas y clavijas, y después se le meten las cuadernas por dentro. La madera de los montes de aquí es de las mejores.',C.yard[0]+18,C.yard[1]-20,I,R_([],[],['Escena verosímil.']));
  lguSt(I,'tabla_polcevera','La sentencia del Polcevera','SENTENTIA MINVCIORVM','En el 117 a.C. los genuates y sus vecinos del valle del Polcevera discutían por unas tierras. El Senado envió a dos hermanos, los Minucios Rufos, que dictaron una sentencia: qué campos eran públicos, cuánto vino y trigo se pagaba por ellos y por dónde pasaban los límites, de mojón en mojón. La grabaron en bronce. Se encontrará en 1506.',C.fo[0]+8,C.fo[1]-14,I,R_(['CIL I² 584'],['G. Mennella (ed.), La Tavola di Polcevera (2008)']));
  lguSt(I,'lgu_mojones','Los mojones','TERMINI','La sentencia del Polcevera describe el límite paso a paso: desde el arroyo hasta la fuente, de la fuente a una colina, de la colina a un mojón... Así se marcaban los campos: con piedras clavadas que nadie podía mover sin cometer un sacrilegio.',C.termini[0][0]+16,C.termini[0][1]+6,I,R_(['CIL I² 584'],[],['Los mojones de aquí son simbólicos.']));
  lguSt(I,'ligures','Los ligures','LIGVRES','Los ligures de los montes resistieron a Roma durante más de un siglo. Diodoro cuenta que viven de una tierra pobre que hay que romper a golpes, que las mujeres trabajan como los hombres y que son pequeños, flacos y durísimos. Sus laderas están cortadas en bancales de piedra seca.',C.village[0]+30,C.village[1]+24,I,R_(['Diodoro V 39'],[]));
  lguSt(I,'lgu_miel','La miel de los montes','MEL','Entre las cosas que los ligures bajan a vender, Estrabón pone la miel. Las colmenas se hacen con corcho, con troncos huecos o con paja trenzada, y se ponen al sol, protegidas del viento.',C.hives[0]+14,C.hives[1]+8,I,R_(['Estrabón IV 6, 2','Columela IX 6'],[]));
  lguSt(I,'lgu_postumia','La Vía Postumia','VIA POSTVMIA','Aquí empieza la Vía Postumia, que abrió el cónsul Espurio Postumio Albino en el 148 a.C. Sube por los montes hasta Dertona, cruza la llanura del Po por Placentia, Cremona y Verona, y llega hasta Aquilea, en el otro extremo de Italia del norte.',C.mil[0]+14,C.mil[1]+6,I,R_(['Estrabón V 1, 11'],['CIL V 8045 (miliario)']));
  lguSt(I,'lgu_poblado','El poblado de la colina','OPPIDVM','El primer Genua era un poblado fortificado en lo alto de esta colina, desde donde se vigila la bahía. Todavía hoy está aquí el templo más antiguo. Abajo, junto al agua, han ido creciendo las casas de los comerciantes y de los marineros.',40,78,I,R_([],['P. Melli, Genova preromana e romana']));}

// ---------------------------------------------------------------- cuatro personajes inventados (Veturia, de 022, ya estaba)
const LGU_NPC={
 len:{at:['lgu_madera'],dx:4,dz:3,ic:'🪓',name:'Cauno, leñador ligur',sub:'descansa sobre un tronco enorme',look:{short:true,noHimation:true,chiton:'#6a5a44',hair:'#2a1e14',beard:true},
  hi:'«Tres días para cortarlo, dos para bajarlo. Y aquí me pagan lo que vale un día».',
  t:[['¿Cómo bajáis los troncos?','Por los toboganes: dos hileras de troncos ladera abajo, y el tronco cortado resbala por encima. Donde no se puede, con bueyes y cuerdas. Los más gordos se dejan para el invierno, cuando el suelo helado resbala mejor.'],
     ['¿Para qué los quieren?','Para barcos, sobre todo: quillas, mástiles, tablas. Los constructores de aquí y los de Ostia pagan bien por un tronco largo y sin nudos. Lo que sobra va para vigas y para leña.']],src:'Estrabón IV 6, 2. Nombre inventado.'},
 ace:{at:['lig_genua'],dx:-4,dz:3,ic:'🫒',name:'Licinia, comerciante de aceite',sub:'cambia aceite por pieles',look:{female:true,chiton:'#b8a888',himation:'#6a4a3a',hair:'#3a2618',veil:true},
  hi:'«Un ánfora de aceite de Campania por diez pieles de buey. Ni una menos».',
  t:[['¿Por qué cambias en vez de vender?','Los de los montes tienen poca moneda. Traen lo que tienen: pieles, miel, queso, madera. Yo me llevo eso a Ostia y lo vendo allí, y vuelvo con aceite y vino. Gano dos veces.'],
     ['¿No hacen aceite aquí?','Poco: la tierra es dura y fría arriba. Vino sí hacen, pero ¡qué vino! Áspero y con sabor a resina. Por eso compran el nuestro.']],src:'Estrabón IV 6, 2. Nombre inventado.'},
 api:{at:['lgu_miel'],dx:4,dz:-3,ic:'🐝',name:'Vibenia, apicultora',sub:'saca un panal con humo',look:{female:true,chiton:'#a89a7a',himation:'#5a5a3a',hair:'#6a4a2a',veil:true},
  hi:'«Despacio, despacio... con humo se calman. Si corres, te pican».',
  t:[['¿Cómo se saca la miel?','Se ahúma la colmena para que las abejas se aparten, se cortan los panales de atrás y se dejan los de delante para que ellas pasen el invierno. Luego se estruja el panal en un paño y cae la miel.'],
     ['¿Es buena la miel de aquí?','Es de flores de monte, de brezo y de castaño: oscura y fuerte. En la ciudad la mezclan con vino para hacer mulsum. Y la cera también se vende, para las tablillas y para las velas.']],src:'Estrabón IV 6, 2; Columela IX. Nombre inventado.'},
 car:{at:['lgu_astillero'],dx:-4,dz:-3,ic:'🔨',name:'Fausto, carpintero de ribera',sub:'ajusta una tabla del casco',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#5a5a5a',beard:true},
  hi:'«Esta tabla tiene que encajar con la de abajo como dos manos que se dan».',
  t:[['¿Cómo se unen las tablas?','Con lengüetas de madera dura metidas en muescas, una cada palmo, y clavijas que las atraviesan. Así el casco queda de una pieza, sin una rendija. Luego se calafatea con pez por dentro.'],
     ['¿Cuánto se tarda en hacer un barco?','Uno pequeño como este, de cabotaje, un invierno, con cuatro hombres. Uno grande de los que van a Ostia con trigo, mucho más. Lo importante es tener buena madera seca: aquí no falta.']],src:'Escena verosímil; nombre inventado.'}};
const LGU_P={};
QJ.h.lgu=function(arg){const D=LGU_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['lgu80',()=>{if(!LGU80.on||!qjRO()||HJ_OFF)return;for(const k in LGU_NPC){const D=LGU_NPC[k];if(LGU_P[k])continue;LGU_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:lgu:'+k,D.name,D.sub);if(LGU_P[k])LGU80.npc++;}}]);

function lgu80Report(){if(!LGU80.on)return 'Genua del 80: apagada (?lgu80=0)';if(MODE!=='roma')return 'Genua del 80: solo en el modo Roma';
  return 'Genua del 80: '+(LGU80.built?'construida':'sin construir')+' · '+LGU80.lots+' casas · '+LGU80.steles+' estelas · '+LGU80.npc+'/4 personajes · '+LGU80.mesh+' mallas'+(LGU80.err?' · error: '+LGU80.err:'');}
