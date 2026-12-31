// ============================================================ COMUM Y EL LAGO LARIO EN EL AÑO 80 d.C. (22/12)  ·  ?cmm80=0 vuelve al mapa anterior
// Transpadana es una región principal (027/028): había una muralla cuadrada, un foro, un templo, casas genéricas, una «villa junto al
// lago» suelta y un embarcadero, y un lago largo que cruzaba todo el mapa; encima (317) otro lago, dos villas y una estela. Ahora:
//  · el lago Lario, largo y estrecho entre montañas, que acaba al sur en la ciudad; las montañas caen a pico sobre el agua;
//  · Comum, con plano en cuadrícula, muralla y cuatro puertas: el foro con su templo, casas, una herrería (el agua de Comum es famosa
//    para templar el hierro); el puerto en la punta del lago, con su muelle, almacenes, barcas y redes;
//  · en las orillas, las dos villas que Plinio el Joven describirá («Tragedia» en lo alto de una roca, «Comedia» al borde del agua) y
//    la fuente que crece y mengua tres veces al día;
//  · castaños en las laderas, tumbas en la vía de Mediolanum.
// Licencias: todo, reducido; las villas, ya construidas en el 80 (Plinio las describirá hacia el 100); el trazado de la ciudad, aproximado.
// Fuentes: Estrabón V 1, 6; Catulo 35; Virgilio, Geórgicas II 159; Plinio II 232 y XXXIV 144; Plinio el Joven, Cartas I 3, IV 13,
//   IV 30 y IX 7; Suetonio, César 28.
const CMM80={on:!/[?&]cmm80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null};
const CMM_LAKE=[40,-200,150,330];
const CMM_W={x0:-30,x1:150,z0:200,z1:360,y:14};
const CMM_G={n:[60,200],s:[60,360],w:[-30,280],e:[150,280]};
const CMM_C={fo:[60,268],forge:[118,330],quay:135,trag:[-148,-60],tragH:46,com:[210,-80],fons:[200,-280],nets:[-55,150],tomb:[[60,375],[-50,470]]};
const CMM_ROUTES={mediolanum:[[-345,30],[-200,200],[-30,280],[60,280],[60,360],[-60,470],[-140,574]],liguria:[[-345,30],[-200,200],[-30,280],[60,280],[60,360],[120,470],[140,574]],
  aemilia:[[-345,30],[-200,200],[-30,280],[150,280],[400,240],[574,140]],venetia:[[-345,30],[-200,200],[-30,280],[150,280],[400,240],[490,90],[574,-140]],alpes:[[-345,30],[-460,0],[-574,-17]]};
const CMM_STREETS=[[[-30,280],[150,280]],[[-30,240],[150,240]],[[-30,320],[150,320]],[[60,200],[60,360]],[[15,200],[15,360]],[[105,200],[105,360]],[[60,200],[60,140]],
  [[-200,200],[-150,40],[-150,-40]],[[150,280],[215,180],[212,-60]]];
function cmmInit(){if(!CMM80.I)CMM80.I=ISLANDS.find(i=>i.id==='transpadana');return CMM80.I;}
function cmmLakeQ(lx,lz){const[cx,cz,rx,rz]=CMM_LAKE;return Math.hypot((lx-cx)/rx,(lz-cz)/rz);}
function cmmShape(lx,lz,r){if(cmmLakeQ(lx,lz)<1.0)return r;let v=r;const W=CMM_W;const lq=tibSS(Math.min(1,Math.max(0,(cmmLakeQ(lx,lz)-1.0)/0.25)));
  // las montañas a los dos lados del lago, que caen a pico sobre el agua
  if(lx<-110&&lz<-30)v+=lq*180*tibSS(Math.min(1,(-110-lx)/200))*tibSS(Math.min(1,(-30-lz)/130))*(0.85+0.15*Math.sin(lz/60));
  if(lx>225&&lz<-10)v+=lq*170*tibSS(Math.min(1,(lx-225)/150))*tibSS(Math.min(1,(-10-lz)/120))*(1-tibSS(Math.max(0,Math.min(1,(lx-420)/70))))*(0.85+0.15*Math.sin(lz/50));
  // la ciudad, llana
  {const d=tibRR(lx,lz,(W.x0+W.x1)/2,(W.z0+W.z1)/2,(W.x1-W.x0)/2+18,(W.z1-W.z0)/2+18,10);if(d<36)v=lerp(W.y,v,tibSS(Math.max(0,d)/36));}
  // la roca de la villa «Tragedia»
  {const[tx,tz]=CMM_C.trag,d=Math.hypot(lx-tx,lz-tz);if(d<46)v=lerp(CMM_C.tragH,v,tibSS(Math.max(0,d-16)/30));}
  // el rellano de la villa «Comedia» y el de la fuente, a ras del agua
  for(const[cx,cz]of[CMM_C.com,CMM_C.fons]){const d=Math.hypot(lx-cx-6,lz-cz);if(d<40)v=lerp(2.6,v,tibSS(Math.max(0,d-14)/26));}
  return v;}
if(CMM80.on){const f=sqm0;SQM['transpadana']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='transpadana'||MODE!=='roma')return r;const I=cmmInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=560)return r;const v=cmmShape(lx,lz,r);return m>500?lerp(v,r,tibSS((m-500)/60)):v;};}
const CMM_EAR=new THREE.Color('#a59478'),CMM_ROCK=new THREE.Color('#8a8a84'),CMM_GRN=new THREE.Color('#4e6a3a');
function cmmCol(lx,lz,h,c){const W=CMM_W;{const d=tibRR(lx,lz,(W.x0+W.x1)/2,(W.z0+W.z1)/2,(W.x1-W.x0)/2,(W.z1-W.z0)/2,4);if(d<6){c.lerp(CMM_EAR,0.7*(1-tibSS(Math.max(0,d)/6)));return;}}
  if(h>30)c.lerp(CMM_GRN,Math.min(0.5,(h-30)/60));if(h>140)c.lerp(CMM_ROCK,Math.min(0.7,(h-140)/40));}
function cmmPre(){if(!CMM80.on||MODE!=='roma')return;const I=cmmInit();if(!I)return;try{
  const old=[I.villa,I.town].filter(Boolean);I.pads=I.pads.filter(p=>!old.includes(p));
  const[lx,lz,rx,rz]=CMM_LAKE;I.lake={x:I.x+lx,z:I.z+lz,rx,rz};
  I.town={x:I.x+60,z:I.z+280,r:40,h:CMM_W.y,house:true};
  I.tint=(x,z,h,c)=>cmmCol(x-I.x,z-I.z,h,c);const W=CMM_W;GR_URB.push([I.x+W.x0,I.z+W.z0,I.x+W.x1,I.z+W.z1]);}catch(e){CMM80.err='pre: '+String(e.message||e).slice(0,80);}}
if(CMM80.on&&typeof defineRomaDests==='function'){const f=defineRomaDests;defineRomaDests=function(){const r=f.apply(this,arguments);cmmPre();return r;};}
if(CMM80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='transpadana'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z;if(Math.abs(lx)>570||Math.abs(lz)>570)continue;c.setRGB(A.getX(i),A.getY(i),A.getZ(i));cmmCol(lx,lz,P.getY(i),c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){CMM80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!CMM80.on||!I||I.id!=='transpadana'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in CMM_ROUTES){const q=CMM_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
if(CMM80.on&&typeof MF!=='undefined'&&MF.transpadana)MF.transpadana.build=function(){};
Object.assign(OSTC,{wood:OSTC.wood||'#6a4a30',bark:OSTC.bark||'#5a4632',rope:OSTC.rope||'#a8946a',terr:OSTC.terr||'#b8643a',vine:OSTC.vine||'#56703a',coal:OSTC.coal||'#2a2622',
  istr:OSTC.istr||'#e6e0d0',water2:OSTC.water2||'#4a8a9a',fire:OSTC.fire||'#ffb040',iron:OSTC.iron||'#4a4a4e',
  cmst:'#cfc6b2',cmpl:'#ece4d2',crock:'#7e7c76',cnet:'#9a8c6a'});

function cmmSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);CMM80.steles++;}catch(e){CMM80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
// una villa: cuerpo principal con tejado a dos aguas, pórtico delante, alas cortas y una terraza
function cmmVilla(B,X,Z,cx,cz,gy,face,L,D,H){const cs=Math.cos(face),sn=Math.sin(face),P=(u,v)=>[X(cx+u*cs+v*sn),Z(cz-u*sn+v*cs)];
  {const[x,z]=P(0,0);B.bx('cmpl',x,gy+H/2,z,L,H,D,face);addBox(x,z,L,D,face);}
  for(const s of[-1,1]){const[x,z]=P(0,s*D/4);B.bx('terr',x,gy+H+0.9,z,L+1,0.3,D/2+0.8,face,-s*0.45);}
  for(const s of[-1,1]){const[x,z]=P(s*(L/2+3),D/2+2);B.bx('cmpl',x,gy+(H-1)/2,z,6,H-1,D+4,face);addBox(x,z,6,D+4,face);}
  const[px,pz]=P(0,D/2+2.6);B.bx('istr',px,gy+0.2,pz,L,0.4,5.2,face);
  for(let k=0;k<9;k++){const[x,z]=P(-L/2+1.5+k*(L-3)/8,D/2+4.6);try{addColumn(x,gy+0.4,z,0.28,H-1.6,0,'tuscan',true);}catch(e){}}
  {const[x,z]=P(0,D/2+4.6);B.bx('terr',x,gy+H-0.9,z,L,0.3,1.2,face);}}

function cmm80(I){if(!CMM80.on||CMM80.built||!I||I.id!=='transpadana'||MODE!=='roma')return;CMM80.built=true;CMM80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,G=(lx,lz)=>terrainH(X(lx),Z(lz)),C=CMM_C,W=CMM_W,y=W.y;const c0={mesh:OST80.mesh,ins:OST80.ins,dom:OST80.dom};
  let seed=487080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const SPH=new THREE.SphereGeometry(1,8,6),crowns=[];
  const S={mediolanum:[-140,574],liguria:[140,574],aemilia:[574,140],venetia:[574,-140],alpes:[-574,-17]};try{const E=edgeSlots('transpadana');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  for(const k in CMM_ROUTES)praRoad(B,I,CMM_ROUTES[k].slice(0,-1).concat([S[k]]),6);
  for(const s of CMM_STREETS)praRoad(B,I,s,4.5);
  // --- la muralla con torres y cuatro puertas
  try{ostWalls(B,I,[[W.x0,W.z0],[W.x1,W.z0],[W.x1,W.z1],[W.x0,W.z1],[W.x0,W.z0]],Object.values(CMM_G).map(g=>({x:g[0],z:g[1]})));}catch(e){CMM80.err='muralla: '+String(e.message||e).slice(0,60);}
  {const tw=(lx,lz)=>{if(Object.values(CMM_G).some(g=>Math.hypot(g[0]-lx,g[1]-lz)<14))return;B.bx('cmst',X(lx),y+4.5,Z(lz),6,9,6);addBox(X(lx),Z(lz),6,6,0);};
   for(let x=W.x0;x<=W.x1;x+=45){tw(x,W.z0);tw(x,W.z1);}for(let z=W.z0+40;z<W.z1;z+=40){tw(W.x0,z);tw(W.x1,z);}}
  for(let x=W.x0;x<=W.x1;x+=6){ostOcc(x,W.z0,8,8);ostOcc(x,W.z1,8,8);}for(let z=W.z0;z<=W.z1;z+=6){ostOcc(W.x0,z,8,8);ostOcc(W.x1,z,8,8);}
  // --- el foro con pórticos y el templo al norte
  {const[fx,fz]=C.fo,hx=18,hz=20;B.bx('istr',X(fx),y+0.08,Z(fz),hx*2,0.16,hz*2);
   for(const s of[-1,1]){for(let k=0;k<7;k++)try{addColumn(X(fx+s*(hx-2.5)),y,Z(fz-hz+7+k*(hz*2-10)/6),0.32,5,0,'tuscan');}catch(e){}B.bx('terr',X(fx+s*(hx-1.5)),y+5.4,Z(fz+2),4.6,0.35,hz*2-6);addSeg(X(fx+s*hx),Z(fz-hz+4),X(fx+s*hx),Z(fz+hz),0.4);}
   try{romanTemple({x:X(fx),z:Z(fz-hz+7),rot:0,W:12,L:18,pod:2.8,colD:0.8,colH:7,nW:4,deep:2,name:'Templo de Comum'});}catch(e){CMM80.err='templo: '+String(e.message||e).slice(0,60);}
   ostOcc(fx,fz,hx*2+4,hz*2+4);}
  // --- la herrería: horno, fuelle, yunque, la pila de agua para templar y barras de hierro
  {const[hx,hz]=C.forge;ostOcc(hx,hz,16,12);B.bx('cmst',X(hx),y+0.05,Z(hz),14,0.1,10);B.bx('terr',X(hx-4),y+1.1,Z(hz-2),2.4,2.2,2.4);B.bx('fire',X(hx-4),y+1.4,Z(hz-0.78),0.9,0.6,0.04);B.co('terr',X(hx-4),y+2.8,Z(hz-2),0.6,1.6);addBox(X(hx-4),Z(hz-2),2.4,2.4,0);
   B.bx('wood',X(hx-1.6),y+0.8,Z(hz-2),1.4,0.5,1);B.bx('iron',X(hx+1),y+0.45,Z(hz),0.5,0.9,0.5);B.bx('iron',X(hx+1),y+0.95,Z(hz),1,0.22,0.4);addBox(X(hx+1),Z(hz),1,0.5,0);
   B.bx('cmst',X(hx+4),y+0.4,Z(hz-1),2.6,0.8,1.2);B.bx('water2',X(hx+4),y+0.82,Z(hz-1),2.3,0.05,0.9);addBox(X(hx+4),Z(hz-1),2.6,1.2,0);
   for(let k=0;k<8;k++)B.bx('iron',X(hx+3),y+0.08+Math.floor(k/4)*0.16,Z(hz+2.5+(k%4)*0.3),2.6,0.12,0.12);}
  // --- casas por manzanas
  {const xs=[-30,15,60,105,150],zs=[200,240,280,320,360];
   for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){const bx0=xs[i]+4,bx1=xs[i+1]-4,bz0=zs[j]+4,bz1=zs[j+1]-4;
     for(let gx=bx0;gx<bx1-8;gx+=13)for(let gz=bz0;gz<bz1-8;gz+=13){const w=Math.min(12,bx1-gx-1),d=Math.min(12,bz1-gz-1);if(w<9||d<8)continue;const lx=gx+w/2,lz=gz+d/2;
       if(!ostFree(lx,lz,w,d,1))continue;if(rnd()<0.1)continue;
       if(rnd()<0.35)ostDomus(B,I,lx,lz,w,d,ostRoadD(lx,lz)<8);else ostInsula(B,I,lx,lz,w,d,rnd()<0.3?2:1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);CMM80.lots++;}}}
  // --- el puerto en la punta del lago: muelle de piedra, espigón, almacenes y barcas
  {const qz=C.quay,gy=Math.max(0.6,G(40,qz+8));B.bx('cmst',X(40),gy-1.2,Z(qz+2),110,3,8);addPlat(X(40),Z(qz+2),110,8,0,gy+0.3);
   B.bx('cmst',X(40),-0.8,Z(qz-14),6,2.6,30);addPlat(X(40),Z(qz-14),6,30,0,0.5);for(let k=0;k<5;k++)B.cy('wood',X(42.6),0.9,Z(qz-26+k*6),0.2,0.8);
   for(let k=0;k<4;k++)try{ostBarge(B,X(k<2?30-k*16:52+(k-2)*16),Z(qz-14-(k%2)*8),0.3,Math.PI/2+(k%2?0.1:-0.1));}catch(e){}
   for(const ax of[0,85])try{ostCourt(B,I,ax,175,26,20,4,4.5,{gate:1});ostOcc(ax,175,28,22);}catch(e){}
   for(let k=0;k<8;k++){const ax=10+k*2.2,gz=qz+4;B.cy('terr',X(ax),gy+0.7,Z(gz),0.26,0.7);B.co('terr',X(ax),gy+0.2,Z(gz),0.12,0.4);}}
  // --- redes a secar y una barca varada
  {const[nx,nz]=C.nets,gy=G(nx,nz);for(let k=0;k<4;k++){B.bx('wood',X(nx-6+k*4),gy+1.1,Z(nz),0.12,2.2,0.12);}B.bx('wood',X(nx),gy+2.2,Z(nz),12.4,0.1,0.1);B.bx('cnet',X(nx),gy+1.5,Z(nz),12,1.3,0.04);
   B.bx('wood',X(nx+3),gy+0.35,Z(nz-8),1.6,0.6,6,0.3);addBox(X(nx),Z(nz),12,0.4,0);}
  // --- la villa «Tragedia», en lo alto de la roca, mirando al lago
  {const[tx,tz]=C.trag;cmmVilla(B,X,Z,tx,tz,G(tx,tz),-Math.PI/2,26,12,8);}
  // --- la villa «Comedia», al borde del agua, con una terraza sobre el lago y su embarcadero
  {const[cx,cz]=C.com,gy=G(cx+8,cz);cmmVilla(B,X,Z,cx+10,cz,gy,Math.PI/2,24,10,6);B.bx('istr',X(cx-6),gy-0.4,Z(cz),8,1.6,20);addPlat(X(cx-6),Z(cz),8,20,0,gy+0.4);
   B.bx('wood',X(cx-16),0.4,Z(cz+6),14,0.3,2.4);for(let k=0;k<3;k++)B.cy('wood',X(cx-22+k*5),0,Z(cz+7),0.15,1.4);try{ostBarge(B,X(cx-18),Z(cz+11),0.3,0);}catch(e){}}
  // --- la fuente que crece y mengua: una gruta en la roca, una pila y un banco
  {const[fx,fz]=C.fons,gy=G(fx+8,fz);B.bx('crock',X(fx+16),gy+5,Z(fz),8,10,16);addBox(X(fx+16),Z(fz),8,16,0);B.bx('coal',X(fx+11.98),gy+1.8,Z(fz),0.04,3,3);
   B.bx('cmst',X(fx+9),gy+0.35,Z(fz),4,0.7,5);B.bx('water2',X(fx+9),gy+0.72,Z(fz),3.6,0.05,4.6);addBox(X(fx+9),Z(fz),4,5,0);
   B.bx('cmst',X(fx+4),gy+0.25,Z(fz-4.2),3,0.5,0.8);B.bx('cmst',X(fx+4),gy+0.25,Z(fz+4.2),3,0.5,0.8);}
  // --- barcas en el lago, camino de los pasos del norte
  for(const[bx,bz,a]of[[30,-60,0.1],[90,-260,-0.2],[0,-420,0.05]])try{ostBarge(B,X(bx),Z(bz),0.3,a);}catch(e){}
  // --- las tumbas de la vía de Mediolanum
  {const[a,b]=C.tomb;for(let k=0;k<8;k++){const t=(k+0.5)/8,lx=lerp(a[0],b[0],t)+(k%2?10:-10),lz=lerp(a[1],b[1],t);try{ostTomb(B,I,lx,lz,k%3,k%2?-1:1);}catch(e){}}}
  // --- castaños en las laderas
  for(let k=0;k<90;k++){const lx=(rnd()-0.5)*1000,lz=-500+rnd()*560;if(cmmLakeQ(lx,lz)<1.12)continue;const g=G(lx,lz);if(g<4||g>W.y+150)continue;
    if(Math.hypot(lx-C.trag[0],lz-C.trag[1])<36||Math.hypot(lx-C.com[0],lz-C.com[1])<36||Math.hypot(lx-C.fons[0],lz-C.fons[1])<30||ostRoadD(lx,lz)<6)continue;const s=0.9+rnd()*0.5;
    B.cy('bark',X(lx),g+1.6*s,Z(lz),0.4*s,3.2*s);crowns.push([SPH,ostM(X(lx),g+4.6*s,Z(lz),3.4*s,2.6*s,3.4*s)]);addCirc(X(lx),Z(lz),0.5*s);}
  try{if(crowns.length){const m=new THREE.Mesh(mergeGeos(crowns),lam('#4f6b33'));m.userData.ost80=1;scene.add(m);OST80.mesh++;}}catch(e){CMM80.err='castaños: '+String(e.message||e).slice(0,60);}
  B.flush();CMM80.mesh=OST80.mesh-c0.mesh;OST80.mesh=c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;
  try{romaArrive(I,'Comum');}catch(e){}NPC_POS.hermes_liberto=[X(C.fo[0]-20),Z(C.fo[1]+30),0];
  try{romaVillagers(I,X(C.fo[0]),Z(C.fo[1]+30),5,['El lago es tan largo que sus orillas parecen dos países.','Los Plinios son de aquí: el tío y el sobrino.','De aquí se sube en barca hasta el pie de los Alpes.','En invierno baja del norte un viento que corta la cara.','El hierro templado en nuestra agua es el mejor.']);}catch(e){}
  cmm80Steles(I);}

function cmm80Steles(I){const C=CMM_C;
  cmmSt(I,'transpadanos','Los transpadanos','TRANSPADANI','Los pueblos al norte del Po recibieron el derecho latino en el 89 a.C. y la ciudadanía romana completa en el 49, gracias a César. La gran ciudad de la región es Mediolanum, en la llanura; al norte, por los lagos y los Alpes, se va a la Retia.',-315,0,I,R_(['Dion Casio XLI 36'],[]));
  cmmSt(I,'comum','Novum Comum','COMVM','César refundó la ciudad en el 59 a.C. con cinco mil colonos, entre ellos quinientos griegos ilustres; por eso se llamó Novum Comum, la «Comum nueva». Está en la punta sur del lago Lario, largo y estrecho entre montañas, por el que se navega hacia los pasos de los Alpes.',C.fo[0]+24,C.fo[1]+32,I,R_(['Estrabón V 1, 6','Suetonio, César 28'],[]));
  cmmSt(I,'plinio_viejo','Plinio el Viejo','PLINIVS','Aquí nació, hacia el 23, Gayo Plinio Segundo: soldado, abogado, procurador, almirante y, sobre todo, lector incansable. Escribió una Historia natural en treinta y siete libros sobre todo lo que se sabía del mundo, y se la dedicó a Tito. Murió el año pasado en la erupción del Vesubio, por querer verla de cerca y ayudar a los que huían.',C.fo[0]-24,C.fo[1]+32,I,R_(['Plinio el Joven, Cartas III 5 y VI 16'],[]));
  cmmSt(I,'plinio_joven','Plinio el Joven','PLINIVS CAECILIVS','Su sobrino y heredero, Gayo Plinio Cecilio Segundo, nació aquí hacia el 61. Ahora tiene unos dieciocho años y estudia retórica en Roma con Quintiliano. Será abogado, cónsul y gobernador, y dejará diez libros de cartas en las que hablará mucho de su tierra y de su lago.',C.trag[0]+24,C.trag[1]+24,I,R_(['Plinio el Joven, Cartas II 14 y VI 6'],[]));
  cmmSt(I,'tra_villas','«Tragedia» y «Comedia»','LARIVS','Plinio el Joven escribirá que tiene muchas villas en el lago, y que dos le gustan más que ninguna: una, en lo alto de una roca, como sobre los coturnos de los actores trágicos, y por eso la llama «Tragedia»; otra, al borde del agua, como con las zapatillas de los cómicos, y la llama «Comedia». Desde la primera se ve el lago entero; desde la segunda se puede pescar desde la cama.',C.com[0]-22,C.com[1]-18,I,R_(['Plinio el Joven, Cartas IX 7'],[],['Plinio las describirá hacia el 100; aquí ya existen.']));
  cmmSt(I,'cmm_fuente','La fuente que crece y mengua','FONS','En la orilla del lago hay una fuente que tres veces al día crece y mengua, como si respirara. Plinio el Viejo la cuenta entre las maravillas del mundo. Su sobrino escribirá una carta entera intentando explicar por qué ocurre, sin conseguirlo.',C.fons[0]-14,C.fons[1]+12,I,R_(['Plinio II 232','Plinio el Joven, Cartas IV 30'],[]));
  cmmSt(I,'cmm_hierro','El agua que templa el hierro','FERRVM','Plinio el Viejo dice que la calidad del hierro depende mucho del agua en la que se templa, y entre los sitios famosos por su agua pone a Comum. Los herreros de la ciudad meten el hierro al rojo en la pila, y sale duro y bueno.',C.forge[0]-16,C.forge[1]+12,I,R_(['Plinio XXXIV 144'],[]));
  cmmSt(I,'cmm_lago','El lago Lario','LARIVS','El Lario es uno de los grandes lagos al pie de los Alpes. Virgilio lo llama «el Lario, el más grande». Por él suben en barca los viajeros y las mercancías hasta el extremo norte, donde empiezan los caminos de los pasos alpinos.',C.nets[0]-14,C.nets[1]-12,I,R_(['Virgilio, Geórgicas II 159','Estrabón IV 6, 6'],[]));
  cmmSt(I,'cmm_puerto','El puerto de Comum','PORTVS','En la punta del lago se cargan y descargan las barcas: vino, aceite y cerámica de Italia hacia el norte; madera, pieles, queso y hierro hacia el sur. En los almacenes se guarda la carga hasta que sale en carro hacia Mediolanum.',C.fo[0]+40,C.quay+22,I,R_([],[],['Escena verosímil.']));
  cmmSt(I,'cmm_catulo','Un poeta en Comum','CATVLLVS','Catulo escribió un poema a su amigo Cecilio, también poeta, para pedirle que dejara «las murallas de Novum Comum y la orilla del Lario» y fuera a verlo a Verona. Le decía que una muchacha estaba loca por él desde que le había leído el principio de su poema sobre Cibeles.',C.fo[0]-40,C.fo[1]-14,I,R_(['Catulo 35'],[]));
  cmmSt(I,'cmm_escuela','Estudiar fuera','SCHOLA','En Comum no hay maestros de retórica, y los muchachos tienen que ir a estudiar a Mediolanum. Plinio el Joven escribirá que eso es un gasto y un peligro para las familias, y ofrecerá pagar un tercio del sueldo de un maestro si los padres pagan el resto. También le dará a la ciudad una biblioteca.',C.fo[0]+40,C.fo[1]-14,I,R_(['Plinio el Joven, Cartas IV 13 y I 8'],[]));
  cmmSt(I,'cmm_tumbas','La vía de Mediolanum','VIA','Por la puerta del sur sale el camino de Mediolanum, a un día y medio de viaje. Como en todas las ciudades, las tumbas se ponen junto al camino, fuera de la muralla.',C.tomb[0][0]+16,C.tomb[0][1]+30,I,R_([],[]));}

// ---------------------------------------------------------------- cuatro personajes inventados (el liberto de 028 ya estaba)
const CMM_NPC={
 her:{at:['cmm_hierro'],dx:4,dz:3,ic:'⚒️',name:'Novelio, herrero',sub:'mete una hoja al rojo en el agua',look:{short:true,noHimation:true,chiton:'#6a5a4a',hair:'#2a1e14',beard:true},
  hi:'«¡Sssh! ¿Oyes cómo silba? Eso es que el agua la ha cogido bien».',
  t:[['¿Qué tiene de especial esta agua?','Dicen que es fría y limpia, que baja de las montañas. Yo solo sé que el hierro templado aquí no se dobla ni se mella. Los de fuera vienen a comprarme hoces, cuchillos y herrajes.'],
     ['¿De dónde sale el hierro?','Viene en barca del norte, de las montañas al otro lado del lago, y de Nórico por los pasos. Yo lo caliento, lo golpeo y lo templo. Mi padre era herrero, y su padre también.']],src:'Plinio XXXIV 144. Nombre inventado.'},
 bar:{at:['cmm_lago'],dx:-4,dz:3,ic:'⛵',name:'Tertula, barquera',sub:'remienda una vela',look:{female:true,chiton:'#7a7a6a',himation:'#4a5a6a',hair:'#3a2618',veil:true},
  hi:'«¿Al norte? Sale una barca mañana al alba, si el viento lo permite».',
  t:[['¿Cuánto se tarda?','Con buen viento, un par de días hasta la punta norte. Por la mañana sopla del norte y por la tarde del sur: hay que saber cuándo salir. Allí se toman las mulas para los pasos.'],
     ['¿Es peligroso?','El lago es traicionero: las montañas lo encajonan y las tormentas llegan de golpe. Pero yo me lo conozco de memoria. Mi madre llevaba esta barca, y yo aprendí a remar antes que a andar.']],src:'Escena verosímil; nombre inventado.'},
 pes:{at:['cmm_puerto'],dx:4,dz:-3,ic:'🐟',name:'Ático, pescador',sub:'vende pescado en el muelle',look:{short:true,noHimation:true,chiton:'#8a8a7a',hair:'#5a4a3a'},
  hi:'«¡Pescado del lago, fresco de esta mañana!».',
  t:[['¿Qué pescas?','Lo que da el lago: peces pequeños que se secan al sol, truchas, tencas, anguilas. De noche pescamos con luces, que atraen a los peces.'],
     ['¿Conoces a los Plinios?','¿Quién no? El viejo, que en paz descanse, iba a todas partes con un esclavo que le leía. El joven tiene villas aquí y paga bien. Una vez le vendí una tenca así de grande.']],src:'Escena verosímil; nombre inventado.'},
 vil:{at:['tra_villas'],dx:-4,dz:-3,ic:'🏛️',name:'Cálidas, administrador',sub:'repasa las cuentas de la villa',look:{short:true,chiton:'#c8b896',himation:'#8a7a5a',hair:'#8a8a8a'},
  hi:'«El amo está en Roma, estudiando. Aquí me toca a mí que todo esté en orden».',
  t:[['¿De quién es la villa?','Del joven Gayo Plinio, que la heredó de su tío. Ahora tiene dieciocho años y está con Quintiliano, aprendiendo a hablar en los tribunales. Escribe a menudo preguntando por el lago, por las vides y por los colonos.'],
     ['¿Qué haces tú?','Llevo las cuentas, vigilo las cosechas y cobro las rentas de los arrendatarios. Si hay mala cosecha, el amo suele perdonar parte de la renta; es generoso, pero lo apunta todo.']],src:'Plinio el Joven, Cartas IX 7, III 19 y IX 37. Escena verosímil; nombre inventado.'}};
const CMM_P={};
QJ.h.cmm=function(arg){const D=CMM_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['cmm80',()=>{if(!CMM80.on||!qjRO()||HJ_OFF)return;for(const k in CMM_NPC){const D=CMM_NPC[k];if(CMM_P[k])continue;CMM_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:cmm:'+k,D.name,D.sub);if(CMM_P[k])CMM80.npc++;}}]);

function cmm80Report(){if(!CMM80.on)return 'Comum del 80: apagada (?cmm80=0)';if(MODE!=='roma')return 'Comum del 80: solo en el modo Roma';
  return 'Comum del 80: '+(CMM80.built?'construida':'sin construir')+' · '+CMM80.lots+' casas · '+CMM80.steles+' estelas · '+CMM80.npc+'/4 personajes · '+CMM80.mesh+' mallas'+(CMM80.err?' · error: '+CMM80.err:'');}
