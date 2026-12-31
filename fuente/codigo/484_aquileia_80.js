// ============================================================ AQUILEA EN EL AÑO 80 d.C. (22/12)  ·  ?aqu80=0 vuelve al mapa anterior
// Había (109) 46 casas genéricas, un templo genérico, un foro, un río (el Natisón) con cinco muelles sueltos y dos estelas; encima (315)
// otro río, doce muelles, una muralla, otro foro, una basílica y otra estela. Ahora:
//  · la ciudad en cuadrícula, con muralla y cuatro puertas: el foro con su templo, la basílica y la curia; el teatro; casas con patio y
//    bloques de pisos; talleres de ámbar y de vidrio; el mercado del hierro de Nórico;
//  · el puerto fluvial del Natisón: un muelle de piedra larguísimo con escaleras y argollas, almacenes, una grúa, barcazas, y un puente;
//  · fuera, las tumbas en la vía de poniente (con un gran mausoleo en torre), carros de toneles de vino que salen hacia el Danubio y
//    campos repartidos en centurias;
//  · al este, las fuentes del Timavo, que brotan de la roca por varias bocas, con el santuario de Diomedes en su bosque; y el monte
//    pedregoso donde se hace el vino de Pucino.
// Licencias: todo, reducido; el Timavo y Pucino están a unos 20 km de Aquilea y aquí se ponen al otro lado del río; el trazado de la
//   muralla y de las calles es aproximado; los talleres y su sitio son supuestos.
// Fuentes: Livio XL 34 y XLIII 1; Estrabón V 1, 8-9; Plinio III 126-128, XIV 60 y XXXVII 43-45; Virgilio, Eneida I 242-246;
//   Suetonio, Tiberio 7; L. Bertacchi, Nuova pianta archeologica di Aquileia (2003); M. Buora (ed.), Aquileia (guía).
const AQU80={on:!/[?&]aqu80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null};
const AQU_W={x0:-240,x1:80,z0:-160,z1:150,y:6.5};
const AQU_G={w:[-240,30],e:[80,-40],n:[-80,-160],s:[-80,150]};
const AQU_NAT=[[140,-560],[150,-300],[135,-150],[140,0],[132,150],[150,300],[160,560]];
const AQU_TIM={c:[360,230]},AQU_PUC={c:[380,-300]};
const AQU_TIMRIV=[[330,250],[322,330],[330,440],[318,560]];
const AQU_C={fo:[-50,-8,22,26],bas:[-50,62],cur:[-10,-30],th:[-185,-110],amb:[-125,62],glass:[-10,105],iron:[100,70],casks:[45,-60],maus:[-292,62],tomb0:-300,quay:128,hor:103,bridgeZ:-40};
const AQU_ROUTES={venetia:[[-317,30],[-420,-20],[-524,-54]],emona:[[-317,30],[-240,30],[-80,30],[-80,-40],[80,-40],[175,-40],[300,-90],[524,-128]]};
const AQU_STREETS=[[[-240,30],[80,30]],[[-240,-100],[80,-100]],[[-240,95],[80,95]],[[-80,-160],[-80,150]],[[-180,-160],[-180,150]],[[30,-160],[30,150]],[[-130,-160],[-130,150]],[[-240,-40],[80,-40]],
  [[-80,-160],[-80,-300],[-60,-540]],[[-80,150],[-80,300],[-100,540]],[[175,-40],[300,120],[330,215]],[[300,-90],[360,-250]]];
function aquInit(){if(!AQU80.I)AQU80.I=ISLANDS.find(i=>i.id==='aquileia');return AQU80.I;}
function aquShape(lx,lz,r){let v=r;const W=AQU_W;
  {const d=tibRR(lx,lz,(W.x0+W.x1)/2,(W.z0+W.z1)/2,(W.x1-W.x0)/2+14,(W.z1-W.z0)/2+14,10);if(d<30)v=lerp(W.y,v,tibSS(Math.max(0,d)/30));}
  // el puerto: la orilla oeste del río, llana a la altura del muelle
  {const d=Math.abs(lx-112);if(d<22&&lz>-170&&lz<160)v=lerp(W.y,v,tibSS(Math.max(0,d-8)/14));}
  // las rocas calizas del Timavo, con un rellano al pie para las fuentes y el santuario
  {const[cx,cz]=AQU_TIM.c,d=Math.hypot((lx-cx-40)/1.2,lz-cz+10);if(d<120)v=Math.max(v,r+30*(1-tibSS(d/120))+4*Math.sin(lx/9)*Math.sin(lz/11)*(1-tibSS(d/120)));
   const dp=tibRR(lx,lz,cx-30,cz+20,26,20,6);if(dp<12)v=lerp(r+1,v,tibSS(Math.max(0,dp)/12));}
  // el monte pedregoso de Pucino
  {const[cx,cz]=AQU_PUC.c,d=Math.hypot(lx-cx,lz-cz);if(d<110)v=Math.max(v,r+26*(1-tibSS(d/110)));}
  return v;}
if(AQU80.on){const f=sqm0;SQM['aquileia']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='aquileia'||MODE!=='roma')return r;const I=aquInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=550)return r;const v=aquShape(lx,lz,r);return m>490?lerp(v,r,tibSS((m-490)/60)):v;};}
const AQU_EAR=new THREE.Color('#ac9878'),AQU_LIME=new THREE.Color('#bdb8a8');
function aquCol(lx,lz,h,c){const W=AQU_W;{const d=tibRR(lx,lz,(W.x0+W.x1)/2,(W.z0+W.z1)/2,(W.x1-W.x0)/2,(W.z1-W.z0)/2,4);if(d<6){c.lerp(AQU_EAR,0.7*(1-tibSS(Math.max(0,d)/6)));return;}}
  for(const P of[AQU_TIM,AQU_PUC]){const d=Math.hypot(lx-P.c[0]-(P===AQU_TIM?40:0),lz-P.c[1]);if(d<110)c.lerp(AQU_LIME,0.65*(1-tibSS(d/110))*(P===AQU_TIM?1:0.8));}}
if(AQU80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='aquileia'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z;if(Math.abs(lx)>560||Math.abs(lz)>560)continue;c.setRGB(A.getX(i),A.getY(i),A.getZ(i));aquCol(lx,lz,P.getY(i),c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){AQU80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
// cambios en la definición del destino (109)
if(AQU80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.aquileia){const o=SIMPLE_RO.aquileia;
  o.steles=[];o.houses=-1;o.blobs=[];delete o.site;o.rtemple=null;o.tx=-50;o.tz=-8;o.tr=30;
  const ex=o.extra;o.extra=function(I){if(MODE!=='roma'||!I||I.id!=='aquileia')return ex?ex.apply(this,arguments):undefined;try{aqu80(I);}catch(e){AQU80.err='mapa: '+String(e.message||e).slice(0,80);}};}
if(AQU80.on){const f=defineSimple;defineSimple=function(I,o){const r=f.apply(this,arguments);try{if(I.id==='aquileia'&&MODE==='roma'){if(I.arrive){const a=I.arrive;a.h=islandBase(I,a.x,a.z);}const t0=I.tint;I.tint=(x,z,h,c)=>{if(t0)t0(x,z,h,c);aquCol(x-I.x,z-I.z,h,c);};
  const W=AQU_W;GR_URB.push([I.x+W.x0,I.z+W.z0,I.x+W.x1,I.z+W.z1]);GR_URB.push([I.x+90,I.z-160,I.x+126,I.z+150]);}}catch(e){AQU80.err='def: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!AQU80.on||!I||I.id!=='aquileia'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in AQU_ROUTES){const q=AQU_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
if(AQU80.on&&typeof MF!=='undefined'&&MF.aquileia)MF.aquileia.build=function(){};
Object.assign(OSTC,{trav:OSTC.trav||'#e3dccb',wood:OSTC.wood||'#6a4a30',log:OSTC.log||'#8a6a48',hay:OSTC.hay||'#c8b46a',coal:OSTC.coal||'#2a2622',bark:OSTC.bark||'#5a4632',
  rope:OSTC.rope||'#a8946a',terr:OSTC.terr||'#b8643a',vine:OSTC.vine||'#56703a',cask:OSTC.cask||'#7a5636',hoop:OSTC.hoop||'#3e3a36',fire:OSTC.fire||'#ffb040',iron:OSTC.iron||'#4a4a4e',
  istr:'#e6e0d0',amber:'#d08a2a',glass:'#7ab8a8',field:OSTC.field||'#b9a865',field2:'#8f9a55',lime:'#c8c2b2',water2:'#4a8a9a'});

function aquSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);AQU80.steles++;}catch(e){AQU80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function aquRivD(lx,lz){let d=1e9;for(let i=0;i<AQU_NAT.length-1;i++)d=Math.min(d,ostSegD(lx,lz,AQU_NAT[i],AQU_NAT[i+1])-9);return d;}

function aqu80(I){if(!AQU80.on||AQU80.built||!I||I.id!=='aquileia'||MODE!=='roma')return;AQU80.built=true;AQU80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,G=(lx,lz)=>terrainH(X(lx),Z(lz)),C=AQU_C,W=AQU_W,y=W.y;const c0={mesh:OST80.mesh,ins:OST80.ins,dom:OST80.dom};
  let seed=484080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={venetia:[-524,-54],emona:[524,-128]};try{const E=edgeSlots('aquileia');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  const Wp=q=>q.map(p=>[X(p[0]),Z(p[1])]);
  try{addRiver(Wp(AQU_NAT),18,{dep:2.6,name:'El Natisón'});}catch(e){AQU80.err='río: '+String(e.message||e).slice(0,60);}
  try{addRiver(Wp(AQU_TIMRIV),12,{dep:2,name:'El Timavo'});}catch(e){}
  for(const k in AQU_ROUTES)praRoad(B,I,AQU_ROUTES[k].slice(0,-1).concat([S[k]]),6);
  for(const s of AQU_STREETS)praRoad(B,I,s,4.5);
  // --- la muralla con sus cuatro puertas
  try{ostWalls(B,I,[[W.x0,W.z0],[W.x1,W.z0],[W.x1,W.z1],[W.x0,W.z1],[W.x0,W.z0]],Object.values(AQU_G).map(g=>({x:g[0],z:g[1]})));}catch(e){AQU80.err='muralla: '+String(e.message||e).slice(0,60);}
  for(let x=W.x0;x<=W.x1;x+=6){ostOcc(x,W.z0,6,6);ostOcc(x,W.z1,6,6);}for(let z=W.z0;z<=W.z1;z+=6){ostOcc(W.x0,z,6,6);ostOcc(W.x1,z,6,6);}
  // --- el foro: la plaza enlosada con pórticos, el templo al norte, la curia y la basílica al sur
  {const[fx,fz,hx,hz]=C.fo;B.bx('istr',X(fx),y+0.08,Z(fz),hx*2,0.16,hz*2);
   for(const s of[-1,1]){for(let k=0;k<9;k++)try{addColumn(X(fx+s*(hx-2.5)),y,Z(fz-hz+8+k*(hz*2-12)/8),0.35,5.4,0,'tuscan');}catch(e){}B.bx('terr',X(fx+s*(hx-1.5)),y+5.8,Z(fz+2),5,0.35,hz*2-8);addSeg(X(fx+s*hx),Z(fz-hz+4),X(fx+s*hx),Z(fz+hz),0.4);}
   try{romanTemple({x:X(fx),z:Z(fz-hz+8),rot:0,W:13,L:20,pod:3,colD:0.85,colH:8,nW:4,deep:2,name:'Templo del foro de Aquilea'});}catch(e){AQU80.err='templo: '+String(e.message||e).slice(0,60);}
   try{statue(X(fx),y+1.6,Z(fz+6),Math.PI,1,'bronze');B.bx('istr',X(fx),y+0.8,Z(fz+6),1.6,1.6,1.6);addBox(X(fx),Z(fz+6),1.6,1.6,0);}catch(e){}
   ostOcc(fx,fz,hx*2+4,hz*2+4);}
  try{rBasil(I,C.bas[0],C.bas[1],46,18,'Basílica de Aquilea',0);}catch(e){}ostOcc(C.bas[0],C.bas[1],50,22);
  {const[cx,cz]=C.cur;try{ostInsula(B,I,cx,cz,12,14,1,false,false);}catch(e){}B.bx('istr',X(cx-6.2),y+2.6,Z(cz),0.3,4.4,3);ostOcc(cx,cz,14,16);}
  try{rTheatre(I,C.th[0],C.th[1],30,'Teatro de Aquilea',Math.PI);}catch(e){}ostOcc(C.th[0],C.th[1],66,40);
  // --- las casas: con patio (y suelos de mosaico) o bloques de pisos con tiendas, por manzanas
  {const xs=[-240,-180,-130,-80,30,80],zs=[-160,-100,-40,30,95,150];
   for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){const bx0=xs[i]+4,bx1=xs[i+1]-4,bz0=zs[j]+4,bz1=zs[j+1]-4;
     for(let gx=bx0;gx<bx1-8;gx+=15)for(let gz=bz0;gz<bz1-8;gz+=14){const w=Math.min(14,bx1-gx-1),d=Math.min(13,bz1-gz-1);if(w<9||d<8)continue;const lx=gx+w/2,lz=gz+d/2;
       if(!ostFree(lx,lz,w,d,1))continue;if(rnd()<0.12)continue;
       if(rnd()<0.38)ostDomus(B,I,lx,lz,w,d,ostRoadD(lx,lz)<8);else ostInsula(B,I,lx,lz,w,d,rnd()<0.4?2:1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);AQU80.lots++;}}}
  // --- el taller del ámbar: el mostrador con cuentas, anillos y figuritas, y el banco del torno
  {const[ax,az]=C.amb;B.bx('wood',X(ax),y+0.5,Z(az+7.5),6,1,1);for(let k=0;k<14;k++)B.bx('amber',X(ax-2.6+k*0.4),y+1.06,Z(az+7.5+(k%3-1)*0.25),0.12,0.12,0.12);
   for(let k=0;k<4;k++)B.co('amber',X(ax-2+k*1.3),y+1.2,Z(az+7.3),0.12,0.35);B.bx('wood',X(ax+4.5),y+0.45,Z(az+7),1.6,0.9,0.8);B.cy('wood',X(ax+4.5),y+1.1,Z(az+7),0.25,0.4);}
  // --- el taller de vidrio: el horno redondo con su boca encendida, y vasos y frascos verdes en un estante
  {const[gx,gz]=C.glass;B.cy('terr',X(gx),y+1.2,Z(gz+9),1.6,2.4);B.co('terr',X(gx),y+3,Z(gz+9),1.6,1.2);B.cy('fire',X(gx),y+0.9,Z(gz+10.5),0.4,0.5);addCirc(X(gx),Z(gz+9),1.6);
   B.bx('wood',X(gx+4),y+1.4,Z(gz+9),3,0.12,0.8);for(let k=0;k<7;k++)B.cy('glass',X(gx+2.8+k*0.4),y+1.7,Z(gz+9),0.12,0.45);B.bx('wood',X(gx+4),y+0.9,Z(gz+9),3,0.12,0.8);for(let k=0;k<6;k++)B.cy('glass',X(gx+2.9+k*0.45),y+1.15,Z(gz+9),0.15,0.35);}
  // --- el puerto fluvial: el muelle de piedra, con escaleras, argollas y bolardos; los almacenes detrás; la grúa; las barcazas
  {const qx=C.quay;B.bx('istr',X(qx),y-1.1,Z(-5),6,3.4,290);addPlat(X(qx),Z(-5),6,290,0,y+0.6);B.bx('trav',X(qx+2.9),y+0.65,Z(-5),0.4,0.3,290);
   for(let k=0;k<12;k++){const z=-140+k*24;B.cy('istr',X(qx+1.8),y+0.6,Z(z),0.3,0.9);B.bx('iron',X(qx+2.52),y-0.7,Z(z+6),0.05,0.5,0.5);if(k%3===0){for(let s=0;s<6;s++)B.bx('istr',X(qx+2.8+s*0.5),y-0.3-s*0.45,Z(z+12),0.5,0.45,3);}}
   for(let k=0;k<7;k++){const z=-130+k*38;try{ostCourt(B,I,C.hor,z,18,30,4.5,5,{gate:1});}catch(e){try{ostInsula(B,I,C.hor,z,18,30,1,false,false);}catch(e2){}}ostOcc(C.hor,z,20,32);}
   for(let k=0;k<5;k++){const z=-120+k*55;try{ostBarge(B,X(qx+8),Z(z),0.5,0.05*(k%2?1:-1));}catch(e){}}
   {const gx=qx-1,gz=20;B.cy('wood',X(gx),y+4.5,Z(gz),0.22,9);const L=8,ang=0.7;B.bx('wood',X(gx+Math.sin(ang)*L/2),y+1.2+Math.cos(ang)*L/2,Z(gz),0.26,L,0.26,Math.PI/2,ang);
    B.bx('rope',X(gx+Math.sin(ang)*L),y+1.2+Math.cos(ang)*L/2+0.4,Z(gz),0.05,Math.cos(ang)*L,0.05);B.cy('cask',X(gx+Math.sin(ang)*L),y+1.6,Z(gz),0.6,1.4);addCirc(X(gx),Z(gz),0.4);}
   // fardos, ánforas y lingotes en el muelle
   for(let k=0;k<10;k++){const z=-100+k*7,ax=qx-1.4,gy=y;B.co('terr',X(ax),gy+0.2,Z(z),0.12,0.4);B.cy('terr',X(ax),gy+0.65,Z(z),0.26,0.6);B.cy('terr',X(ax),gy+1.1,Z(z),0.08,0.35);}}
  // --- el mercado del hierro de Nórico: lingotes apilados y una balanza
  {const[ix,iz]=C.iron;for(let r=0;r<4;r++)for(let k=0;k<6;k++)B.bx('iron',X(ix+k*0.5-1.2),y+0.15+r*0.22,Z(iz+(r%2?0.3:-0.3)),0.4,0.2,1.6,r%2?0:Math.PI/2);addBox(X(ix),Z(iz),3.4,2,0);
   B.cy('wood',X(ix+4),y+1.1,Z(iz),0.1,2.2);B.bx('wood',X(ix+4),y+2.2,Z(iz),2.2,0.1,0.1);for(const s of[-1,1]){B.bx('rope',X(ix+4+s*1),y+1.8,Z(iz),0.03,0.8,0.03);B.cy('iron',X(ix+4+s*1),y+1.4,Z(iz),0.35,0.08);}}
  // --- los carros de toneles de vino (Estrabón V 1, 8), listos para salir hacia el Danubio
  for(let k=0;k<3;k++){const cx=C.casks[0]+k*9,cz=C.casks[1],gy=G(cx,cz);B.bx('wood',X(cx),gy+1,Z(cz),2.6,0.3,5.2);for(const s of[-1,1])for(const f of[-1,1])B.cy('wood',X(cx+s*1.4),gy+0.6,Z(cz+f*1.8),0.6,0.2);
    B.cy('cask',X(cx),gy+1.9,Z(cz),0.9,3.6);B.cy('hoop',X(cx),gy+1.9,Z(cz),0.95,0.12);try{const g=grp(X(cx),gy,Z(cz-5),Math.PI);oxGeo(g,k%2?'#8a6a4a':'#d8ccb4');}catch(e){}addBox(X(cx),Z(cz-1),2.8,9,0);}
  // --- el puente sobre el Natisón, de piedra, camino de Emona
  try{ascBridge(B,I,[112,C.bridgeZ],[172,C.bridgeZ],y+2.6,[[28,16]],8);}catch(e){const z=C.bridgeZ;B.bx('istr',X(142),y+2.6,Z(z),60,0.8,8);addPlat(X(142),Z(z),60,8,0,y+3);}
  // --- las tumbas de la vía de poniente, con el gran mausoleo en torre
  for(let k=0;k<12;k++){const t=k/12,lx=C.tomb0-t*110,lz=lerp(30,-6,t)+(k%2?9:-9);try{ostTomb(B,I,lx,lz,k%3,k%2?-1:1);}catch(e){}}
  {const[mx,mz]=C.maus,gy=G(mx,mz);B.bx('istr',X(mx),gy+2,Z(mz),7,4,7);B.bx('istr',X(mx),gy+6.5,Z(mz),5,5,5);for(let k=0;k<6;k++){const a=k/6*TAU;B.cy('istr',X(mx+Math.cos(a)*2.6),gy+11,Z(mz+Math.sin(a)*2.6),0.25,4);}
   B.co('istr',X(mx),gy+15,Z(mz),3.4,4);B.bx('coal',X(mx),gy+6.5,Z(mz+2.52),2.6,1.4,0.04);addBox(X(mx),Z(mz),7,7,0);}
  // --- los campos repartidos en centurias, al sur
  for(let i=0;i<6;i++)for(let j=0;j<3;j++){const cx=-300+i*60,cz=230+j*70;if(aquRivD(cx,cz)<30||cx>100)continue;const gy=G(cx,cz);
    for(let r=0;r<4;r++)B.bx(r%2?'field':'field2',X(cx),gy+0.04,Z(cz-24+r*14),52,0.08,12);B.bx('coal',X(cx+28),gy+0.03,Z(cz),1,0.06,60);}
  // --- las fuentes del Timavo: bocas en la roca, pozas, el santuario de Diomedes en su bosque
  {const[cx,cz]=AQU_TIM.c,px=cx-30,pz=cz+20,gy=G(px,pz);
   for(let k=0;k<5;k++){const sx=px-14+k*7,sz=pz-14,sy=G(sx,sz);B.bx('lime',X(sx),sy+1.6,Z(sz),5,3.2,2);B.bx('coal',X(sx),sy+0.7,Z(sz+1.02),1.6,1.2,0.04);B.bx('water2',X(sx),gy-0.2,Z(sz+3.5),3,0.1,4);}
   B.bx('water2',X(px),gy-0.15,Z(pz-4),34,0.1,10);
   try{romanTemple({x:X(px+20),z:Z(pz+8),rot:-Math.PI/2,W:8,L:12,pod:1.8,colD:0.6,colH:5,nW:4,deep:1,name:'Santuario de Diomedes en el Timavo'});}catch(e){}
   for(let k=0;k<10;k++){const a=k/10*TAU,lx=px+20+Math.cos(a)*16,lz=pz+8+Math.sin(a)*14;if(Math.abs(a-Math.PI)<0.5)continue;const g=G(lx,lz);B.cy('bark',X(lx),g+2,Z(lz),0.45,4);B.co('vine',X(lx),g+5.6,Z(lz),3,4.5);addCirc(X(lx),Z(lz),0.5);}}
  // --- el monte de Pucino: terrazas de piedra seca con viñas
  {const[cx,cz]=AQU_PUC.c;for(let r=0;r<9;r++){const lz=cz-48+r*12;for(let k=0;k<3;k++){const lx=cx-40+k*40,gy=G(lx,lz);B.bx('lime',X(lx),gy+0.3,Z(lz+4),34,0.9,0.9);B.bx('vine',X(lx),gy+0.8,Z(lz),32,1,0.5);}}}
  B.flush();AQU80.mesh=OST80.mesh-c0.mesh;OST80.mesh=c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;
  aqu80Steles(I);}

function aqu80Steles(I){const C=AQU_C;
  aquSt(I,'aquilea_colonia','La puerta del nordeste','AQVILEIA','Aquilea se fundó en el 181 a.C., como colonia latina con tres mil familias de colonos, para cerrar a los pueblos de los Alpes el paso hacia Italia. Hoy es una de las ciudades más ricas de Italia: es el mercado donde se encuentran los comerciantes del Mediterráneo y los del Danubio.',-300,22,I,R_(['Livio XL 34','Estrabón V 1, 8'],[]));
  aquSt(I,'aqu_puerto','El puerto del Natisón','PORTVS','Estrabón dice que a Aquilea se llega desde el mar subiendo el río Natisón unos sesenta estadios, en barcazas. A lo largo del río hay un muelle de piedra larguísimo, con escaleras para bajar al agua y argollas para amarrar, y detrás, los almacenes donde se guarda el vino, el aceite y lo que baja de los Alpes.',C.quay-12,-70,I,R_(['Estrabón V 1, 8'],['L. Bertacchi, Nuova pianta archeologica di Aquileia (2003)']));
  aquSt(I,'aqu_toneles','Vino para el Danubio','CVPAE','Estrabón cuenta que desde Aquilea se lleva a los pueblos del Danubio el vino del mar en toneles de madera cargados en carros, y aceite. A cambio, ellos traen ganado, pieles y esclavos. Los toneles de madera, del norte, aguantan mejor los caminos de montaña que las ánforas de barro.',C.casks[0]+8,C.casks[1]+10,I,R_(['Estrabón V 1, 8'],[]));
  aquSt(I,'ambar','La ruta del ámbar','SVCINVM','El ámbar llega del mar del Norte por una ruta larguísima que baja por Carnuntum, en el Danubio, hasta aquí. En los talleres de Aquilea se pule y se talla: cuentas, anillos, cajitas y figuritas. Plinio cuenta que Nerón mandó a un caballero hasta aquellas costas, y que volvió con tanto ámbar que se adornó con él todo un espectáculo en Roma.',C.amb[0]+10,C.amb[1]+16,I,R_(['Plinio XXXVII 43-45'],[]));
  aquSt(I,'aqu_vidrio','El vidrio soplado','VITRVM','Hace poco más de un siglo que alguien descubrió que el vidrio se puede soplar con una caña, como una pompa. Desde entonces los vasos y los frascos de vidrio son baratos, y Aquilea tiene talleres famosos: con arena y ceniza se hace el vidrio en el horno, y el vidriero lo sopla y lo moldea mientras está blando.',C.glass[0]+10,C.glass[1]+16,I,R_(['Plinio XXXVI 190-199'],['M. Buora (ed.), Aquileia (guía)'],['El taller es supuesto.']));
  aquSt(I,'aqu_hierro','El hierro de Nórico','FERRVM NORICVM','Por los caminos de los Alpes baja a Aquilea el hierro de Nórico, el mejor del Imperio. Se vende en lingotes y con él se hacen herramientas, clavos, aperos y cerraduras. Plinio explica que la calidad del hierro depende mucho del agua en la que se templa.',C.iron[0]-14,C.iron[1]+6,I,R_(['Plinio XXXIV 144-145','Estrabón V 1, 8'],[]));
  aquSt(I,'aqu_foro','El foro','FORVM','En el foro de Aquilea, enlosado con piedra blanca de Istria, están el templo, la curia donde se reúnen los decuriones y, al sur, la basílica, donde se juzgan los pleitos y se cierran los negocios. Los comerciantes ricos ponen aquí estatuas y dedicatorias para que todos vean lo que han hecho por la ciudad.',C.fo[0]+28,C.fo[1]+30,I,R_([],['L. Bertacchi, Nuova pianta archeologica di Aquileia (2003)']));
  aquSt(I,'aqu_mosaicos','Suelos de mosaico','TESSELLATVM','Las casas ricas de Aquilea tienen suelos de mosaico, hechos con miles de piedrecitas de colores: dibujos geométricos, peces, frutas, escenas del mar. Los talleres de mosaicistas de la ciudad trabajan sin parar.',-150,0,I,R_([],['M. Buora (ed.), Aquileia (guía)']));
  aquSt(I,'aqu_teatro','El teatro','THEATRVM','En el teatro de Aquilea se representan comedias y pantomimas en los días de fiesta. Los asientos se reparten por categorías: delante, los magistrados y los decuriones; detrás, el pueblo.',C.th[0]+38,C.th[1]+4,I,R_([],[],['El teatro de Aquilea está documentado, pero su forma es supuesta.']));
  aquSt(I,'aqu_tumbas','La calle de las tumbas','SEPVLCRA','Como en todas las ciudades romanas, los muertos se entierran fuera de la muralla, a lo largo de los caminos. Las familias ricas levantan grandes monumentos, como este mausoleo en forma de torre, para que los viajeros lean sus nombres al pasar.',C.maus[0]-8,C.maus[1]+14,I,R_([],['El mausoleo de los Curii, en el Museo Archeologico Nazionale di Aquileia']));
  aquSt(I,'aqu_centurias','Los campos de los colonos','CENTVRIATIO','Al fundar la colonia, los agrimensores dividieron el campo en cuadrados iguales, las centurias, con caminos y zanjas rectos, y los repartieron entre los colonos. Livio cuenta que a cada infante le tocaron cincuenta yugadas, y a cada jinete, ciento cuarenta.',-200,250,I,R_(['Livio XL 34'],[]));
  aquSt(I,'aqu_timavo','Las fuentes del Timavo','TIMAVVS','El Timavo nace de golpe de la roca por varias bocas, ya tan caudaloso que es navegable casi enseguida. Virgilio cuenta que el troyano Antenor pasó por aquí, junto a las nueve bocas por donde el río sale «como un mar». Estrabón dice que junto a las fuentes hay un bosque y un santuario de Diomedes.',AQU_TIM.c[0]-40,AQU_TIM.c[1]+42,I,R_(['Virgilio, Eneida I 242-246','Estrabón V 1, 8'],[],['Las fuentes están a unos 20 km de Aquilea.']));
  aquSt(I,'aqu_pucino','El vino de Pucino','VINVM PVCINVM','En un monte pedregoso junto al mar se hace el vino de Pucino. Plinio cuenta que Livia, la esposa de Augusto, decía que había vivido ochenta y dos años porque no bebía otro vino.',AQU_PUC.c[0]-60,AQU_PUC.c[1]+60,I,R_(['Plinio III 127 y XIV 60'],[]));
  aquSt(I,'aqu_augusto','Una ciudad de emperadores','PRINCIPES','Augusto pasó temporadas en Aquilea, cerca de las guerras de los Alpes y de Iliria. Su hija Julia dio a luz aquí a un hijo de Tiberio. Suetonio lo contará en su vida de Tiberio.',C.cur[0]+12,C.cur[1]-4,I,R_(['Suetonio, Tiberio 7'],[]));}

// ---------------------------------------------------------------- cuatro personajes inventados (la comerciante de ámbar de 109 ya estaba)
const AQU_NPC={
 vid:{at:['aqu_vidrio'],dx:4,dz:3,ic:'🫙',name:'Ennión, vidriero',sub:'sopla un frasco',look:{short:true,noHimation:true,chiton:'#a89a80',hair:'#2a1e14',beard:true},
  hi:'«¡Mira! Un soplo y la bola se hace frasco. Antes de que se enfríe, hay que darle forma».',
  t:[['¿Cómo se hace el vidrio?','Con arena muy fina y ceniza de plantas del mar, fundidas en el horno. Cojo una gota de vidrio en la punta de la caña y soplo. Con unas pinzas le doy forma, le pego un asa y lo dejo enfriar despacio, para que no se rompa.'],
     ['¿Por qué es tan barato ahora?','Porque soplando se hace un vaso en un momento. Antes se moldeaba, y era cosa de ricos. Hoy cualquiera tiene un frasco para el aceite o un vaso para el vino. Algunos vidrieros firman sus piezas, para que se sepa quién las hizo.']],src:'Plinio XXXVI 190-199. Nombre inventado (Ennión es el nombre de un vidriero famoso de la época).'},
 bar:{at:['aqu_puerto'],dx:-4,dz:3,ic:'⛵',name:'Vibia, patrona de barcaza',sub:'cuenta las ánforas que descarga',look:{female:true,chiton:'#7a8a7a',himation:'#5a4a3a',hair:'#3a2618',veil:true},
  hi:'«Treinta y siete, treinta y ocho... ¡Faltan dos! Ah, no, están detrás del fardo».',
  t:[['¿De dónde vienes?','Del puerto del mar, abajo, donde los barcos grandes descargan. Subimos el río con la sirga y bajamos con la corriente. Traigo aceite de Istria, vino de Apulia y garum de Hispania. Me llevo hierro, pieles y ámbar.'],
     ['¿Es tuya la barcaza?','Era de mi marido; ahora es mía. Llevo yo las cuentas y los hombres. En los papeles del puerto pone mi nombre, y nadie se atreve a engañarme dos veces.']],src:'Estrabón V 1, 8. Escena verosímil; nombre inventado.'},
 her:{at:['aqu_hierro'],dx:4,dz:-3,ic:'⚒️',name:'Voccio, mercader nórico',sub:'pesa lingotes de hierro',look:{short:true,noHimation:true,chiton:'#6a6a5a',hair:'#8a6a3a',beard:true},
  hi:'«Hierro de las montañas de Nórico. Golpéalo: suena como una campana».',
  t:[['¿De dónde viene?','De las minas de mi tierra, al otro lado de los Alpes. Allí se funde en hornos de barro y se forja en lingotes como estos. Bajamos con mulas por los pasos de montaña, que en invierno se cierran por la nieve.'],
     ['¿Qué te llevas a cambio?','Vino, sobre todo, en toneles. Y aceite, cerámica fina y vidrio. En mi tierra el vino del sur se paga muy bien. Mi padre ya comerciaba aquí, cuando Nórico aún era un reino.']],src:'Estrabón V 1, 8; Plinio XXXIV 145. Nombre inventado (Voccio fue un rey nórico).'},
 sac:{at:['aqu_timavo'],dx:-4,dz:-3,ic:'🌿',name:'Ostila, guardiana del santuario',sub:'deja flores junto a las fuentes',look:{female:true,chiton:'#e8e2d4',himation:'#8a9a7a',hair:'#d8d0c0',veil:true},
  hi:'«Escucha: el río sale de la roca rugiendo. Nadie sabe de dónde viene».',
  t:[['¿Por qué es sagrado este lugar?','Porque un río que nace así, de golpe y ya tan grande, tiene que ser cosa de los dioses. Aquí se honra a Diomedes, el héroe griego que, dicen, llegó al Adriático después de la guerra de Troya. Los viajeros dejan monedas y flores en las pozas.'],
     ['¿Es verdad que pasó Antenor?','Eso cuentan los poetas: que Antenor, huyendo de Troya, llegó hasta el fondo del Adriático y pasó junto a estas bocas antes de fundar Patavium. Virgilio lo escribió, y aquí lo repetimos a todo el que pregunta.']],src:'Virgilio, Eneida I 242-246; Estrabón V 1, 8. Nombre inventado.'}};
const AQU_P={};
QJ.h.aqu=function(arg){const D=AQU_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['aqu80',()=>{if(!AQU80.on||!qjRO()||HJ_OFF)return;for(const k in AQU_NPC){const D=AQU_NPC[k];if(AQU_P[k])continue;AQU_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:aqu:'+k,D.name,D.sub);if(AQU_P[k])AQU80.npc++;}}]);

function aqu80Report(){if(!AQU80.on)return 'Aquilea del 80: apagada (?aqu80=0)';if(MODE!=='roma')return 'Aquilea del 80: solo en el modo Roma';
  return 'Aquilea del 80: '+(AQU80.built?'construida':'sin construir')+' · '+AQU80.lots+' casas · '+AQU80.steles+' estelas · '+AQU80.npc+'/4 personajes · '+AQU80.mesh+' mallas'+(AQU80.err?' · error: '+AQU80.err:'');}
