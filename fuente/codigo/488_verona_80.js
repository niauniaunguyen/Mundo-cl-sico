// ============================================================ VERONA EN EL AÑO 80 d.C. (22/12)  ·  ?vro80=0 vuelve al mapa anterior
// Venetia es una región principal (027/028): había un río dibujado (sin agua de verdad), una muralla cuadrada, un foro, un capitolio,
// casas genéricas, un anfiteatro y un teatro sueltos; encima (317) otro anfiteatro, una puerta y otra estela. Ahora:
//  · el Atesis (el Adigio) rodea la ciudad en un meandro, por el norte y por el este;
//  · la ciudad en cuadrícula, con muralla y torres; la Vía Postumia la cruza de oeste a este y es su calle mayor; la Puerta Iovia
//    (la «de los Borsari»), con su fachada doble de dos arcos y dos pisos de ventanas; la Puerta de los Leones al sur; el foro con el
//    Capitolio; casas, tiendas y bloques de pisos;
//  · fuera: el arco de los Gavios en la Postumia; la gran arena de piedra rosada; el puente de piedra al teatro, en la ladera de la
//    colina al otro lado del río; el puente de la Postumia al este;
//  · el campo: la cantera de piedra rosada de los montes del norte, viñas del vino rético en las laderas, caballos vénetos en un
//    cercado y, en un rincón del mapa, el lago Benaco con la península de Sirmio y la villa de la familia de Catulo.
// Licencias: todo, reducido; el lago Benaco está a unos 30 km y la cantera, a unos 15; el trazado de calles y casas es aproximado; la
//   villa de Sirmio que se ve es la de época de Augusto (no se sabe cómo era la de Catulo).
// Fuentes: Catulo 31 y 35; Estrabón V 1, 4 y V 1, 6; Plinio III 130 y XIV 67; Virgilio, Geórgicas II 95-96; Suetonio, Augusto 77;
//   Tácito, Historias III 8 y 10; G. Cavalieri Manasse, Verona romana; Fondazione Arena di Verona.
const VRO80={on:!/[?&]vro80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null};
const VRO_W={x0:-130,x1:100,z0:-85,z1:120,y:20};
const VRO_G={w:[-130,30],e:[100,30],n:[-10,-85],s:[-10,120]};
const VRO_RIV=[[-330,-560],[-260,-300],[-180,-150],[-100,-114],[-10,-110],[80,-114],[128,-70],[134,30],[128,130],[160,240],[260,380],[330,560]];
const VRO_LAKE=[-430,345,95,110];
const VRO_C={fo:[-20,0],th:[-10,-165],hill:[-10,-255],arena:[-150,195],gavi:[-162,30],quarry:[-300,-330],vines:[260,-300],horses:[280,250],sirmio:[-430,280],brE:[[118,30],[150,30]],brN:[[-10,-92],[-10,-130]]};
const VRO_ROUTES={aquileia:[[-345,30],[-130,30],[100,30],[150,30],[300,30],[430,-60],[574,-140]],padus:[[-345,30],[-130,30],[100,30],[150,30],[300,30],[430,100],[574,140]],transpadana:[[-345,30],[-470,60],[-574,80]]};
const VRO_STREETS=[[[-130,30],[100,30]],[[-130,-30],[100,-30]],[[-130,80],[100,80]],[[-10,-85],[-10,120]],[[-70,-85],[-70,120]],[[50,-85],[50,120]],
  [[-10,-92],[-10,-140]],[[-10,120],[-60,170],[-110,195]],[[-345,30],[-400,180],[-430,250]],[[-200,30],[-260,-150],[-300,-300]],[[150,30],[220,-120],[250,-240]],[[300,30],[280,200]]];
function vroInit(){if(!VRO80.I)VRO80.I=ISLANDS.find(i=>i.id==='venetia');return VRO80.I;}
function vroLakeQ(lx,lz){const[cx,cz,rx,rz]=VRO_LAKE;return Math.hypot((lx-cx)/rx,(lz-cz)/rz);}
function vroShape(lx,lz,r){let v=r;const W=VRO_W,C=VRO_C;
  // la península de Sirmio, que entra en el lago desde el sur
  if(vroLakeQ(lx,lz)<1.25){const[sx,sz]=C.sirmio,d=ostSegD(lx,lz,[sx,VRO_LAKE[1]-VRO_LAKE[3]*1.3],[sx,VRO_LAKE[1]+VRO_LAKE[3]]);   // desde la orilla sur (antes empezaba en la villa y quedaba aislada)
    if(d<26)v=Math.max(v,lerp(4,-7,tibSS(Math.max(0,d-12)/14)));return v;}
  // los montes del norte (de donde sale la piedra rosada) y la colina del teatro
  if(lz<-260)v+=90*tibSS(Math.min(1,(-lz-260)/200))*(0.8+0.2*Math.sin(lx/80));
  {const[hx,hz]=C.hill,d=Math.hypot((lx-hx)/1.6,lz-hz);if(d<110)v=Math.max(v,r+48*tibSS(1-d/110));}
  {const d=tibRR(lx,lz,C.th[0],C.th[1]+6,40,24,6);if(d<14)v=lerp(W.y,v,tibSS(Math.max(0,d)/14));}
  {const d=tibRR(lx,lz,(W.x0+W.x1)/2,(W.z0+W.z1)/2,(W.x1-W.x0)/2+16,(W.z1-W.z0)/2+16,10);if(d<34)v=lerp(W.y,v,tibSS(Math.max(0,d)/34));}
  {const[ax,az]=C.arena,d=Math.hypot((lx-ax)/1.2,lz-az);if(d<90)v=lerp(W.y,v,tibSS(Math.max(0,d-70)/20));}
  {const[qx,qz]=C.quarry,d=tibRR(lx,lz,qx,qz,30,14,4);if(d<16){const fl=r+20;v=Math.min(v,lerp(fl,v,tibSS(Math.max(0,d)/16)));}}
  return v;}
if(VRO80.on){const f=sqm0;SQM['venetia']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='venetia'||MODE!=='roma')return r;const I=vroInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=560)return r;const v=vroShape(lx,lz,r);return m>500?lerp(v,r,tibSS((m-500)/60)):v;};}
const VRO_EAR=new THREE.Color('#a8957a'),VRO_PINK=new THREE.Color('#c08a78'),VRO_VIN=new THREE.Color('#6f7f45');
function vroCol(lx,lz,h,c){const W=VRO_W,C=VRO_C;{const d=tibRR(lx,lz,(W.x0+W.x1)/2,(W.z0+W.z1)/2,(W.x1-W.x0)/2,(W.z1-W.z0)/2,4);if(d<6){c.lerp(VRO_EAR,0.7*(1-tibSS(Math.max(0,d)/6)));return;}}
  {const[qx,qz]=C.quarry,d=tibRR(lx,lz,qx,qz,34,18,4);if(d<14)c.lerp(VRO_PINK,0.8*(1-tibSS(Math.max(0,d)/14)));}
  {const[vx,vz]=C.vines,d=tibRR(lx,lz,vx,vz,110,70,10);if(d<10)c.lerp(VRO_VIN,0.5*(1-tibSS(Math.max(0,d)/10)));}}
function vroPre(){if(!VRO80.on||MODE!=='roma')return;const I=vroInit();if(!I)return;try{
  const old=[I.thea,I.town,I.arena].filter(Boolean);I.pads=I.pads.filter(p=>!old.includes(p));I.blobs=I.blobs.filter(b=>!(Math.abs(b.x-I.x-160)<1&&Math.abs(b.z-I.z+140)<1));
  const[lx,lz,rx,rz]=VRO_LAKE;I.lake={x:I.x+lx,z:I.z+lz,rx,rz};
  I.town={x:I.x-20,z:I.z+20,r:40,h:VRO_W.y,house:true};I.thea={x:I.x+VRO_C.th[0],z:I.z+VRO_C.th[1],r:30,h:VRO_W.y};I.arena={x:I.x+VRO_C.arena[0],z:I.z+VRO_C.arena[1],r:60,h:VRO_W.y};
  I.tint=(x,z,h,c)=>vroCol(x-I.x,z-I.z,h,c);const W=VRO_W;GR_URB.push([I.x+W.x0,I.z+W.z0,I.x+W.x1,I.z+W.z1]);}catch(e){VRO80.err='pre: '+String(e.message||e).slice(0,80);}}
if(VRO80.on&&typeof defineRomaDests==='function'){const f=defineRomaDests;defineRomaDests=function(){const r=f.apply(this,arguments);vroPre();return r;};}
if(VRO80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='venetia'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z;if(Math.abs(lx)>570||Math.abs(lz)>570)continue;c.setRGB(A.getX(i),A.getY(i),A.getZ(i));vroCol(lx,lz,P.getY(i),c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){VRO80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!VRO80.on||!I||I.id!=='venetia'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in VRO_ROUTES){const q=VRO_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
if(VRO80.on&&typeof MF!=='undefined'&&MF.venetia)MF.venetia.build=function(){};
Object.assign(OSTC,{wood:OSTC.wood||'#6a4a30',bark:OSTC.bark||'#5a4632',rope:OSTC.rope||'#a8946a',terr:OSTC.terr||'#b8643a',vine:OSTC.vine||'#56703a',coal:OSTC.coal||'#2a2622',
  istr:OSTC.istr||'#e6e0d0',trav:OSTC.trav||'#e3dccb',water2:OSTC.water2||'#4a8a9a',
  vrosa:'#d4a594',vbrick:'#b0603e',vwhite:'#e8e0d0',vpl:'#ece2cf'});

function vroSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);VRO80.steles++;}catch(e){VRO80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}

function vro80(I){if(!VRO80.on||VRO80.built||!I||I.id!=='venetia'||MODE!=='roma')return;VRO80.built=true;VRO80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,G=(lx,lz)=>terrainH(X(lx),Z(lz)),C=VRO_C,W=VRO_W,y=W.y;const c0={mesh:OST80.mesh,ins:OST80.ins,dom:OST80.dom};
  let seed=488080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const SPH=new THREE.SphereGeometry(1,8,6),CYP=new THREE.ConeGeometry(1,1,7),crowns=[],cyps=[];
  const S={aquileia:[574,-140],padus:[574,140],transpadana:[-574,80]};try{const E=edgeSlots('venetia');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  try{addRiver(VRO_RIV.map(p=>[X(p[0]),Z(p[1])]),30,{dep:2.6,name:'El Atesis'});}catch(e){VRO80.err='río: '+String(e.message||e).slice(0,60);}
  for(const k in VRO_ROUTES)praRoad(B,I,VRO_ROUTES[k].slice(0,-1).concat([S[k]]),6);
  for(const s of VRO_STREETS)praRoad(B,I,s,4.5);
  // --- la muralla de ladrillo y piedra con torres redondas
  try{ostWalls(B,I,[[W.x0,W.z0],[W.x1,W.z0],[W.x1,W.z1],[W.x0,W.z1],[W.x0,W.z0]],Object.values(VRO_G).map(g=>({x:g[0],z:g[1]})));}catch(e){VRO80.err='muralla: '+String(e.message||e).slice(0,60);}
  {const tw=(lx,lz)=>{if(Object.values(VRO_G).some(g=>Math.hypot(g[0]-lx,g[1]-lz)<16))return;B.cy('vbrick',X(lx),y+4.5,Z(lz),3.4,9);addCirc(X(lx),Z(lz),3.4);};
   for(let x=W.x0;x<=W.x1;x+=46){tw(x,W.z0);tw(x,W.z1);}for(let z=W.z0+41;z<W.z1;z+=41){tw(W.x0,z);tw(W.x1,z);}}
  for(let x=W.x0;x<=W.x1;x+=6){ostOcc(x,W.z0,8,8);ostOcc(x,W.z1,8,8);}for(let z=W.z0;z<=W.z1;z+=6){ostOcc(W.x0,z,8,8);ostOcc(W.x1,z,8,8);}
  // --- las puertas: la Iovia (de los Borsari), fachada de piedra blanca con dos arcos y dos pisos de ventanas; la de los Leones, al sur
  const gateFront=(gx,gz,rot,name)=>{const cs=Math.cos(rot),sn=Math.sin(rot),P=(u,v)=>[X(gx+u*cs+v*sn),Z(gz-u*sn+v*cs)];
    try{for(const s of[-1,1]){const[x,z]=P(s*3.6,0);arch({x,z,rot,W:6,D:3,H:7.5,name:s<0?name:name+' (segundo arco)'});}}catch(e){}
    {const[x,z]=P(0,0);B.bx('vwhite',x,y+11,z,16,6,3,rot);}
    for(let r=0;r<2;r++)for(let k=0;k<6;k++){const[x,z]=P(-6.25+k*2.5,1.52);B.bx('coal',x,y+9.2+r*2.8,z,1.1,1.6,0.04,rot);}
    for(const s of[-1,1]){const[x,z]=P(s*12,-6);B.bx('vbrick',x,y+6,z,7,12,8,rot);addBox(x,z,7,8,rot);}};
  gateFront(W.x0,30,Math.PI/2,'Puerta Iovia');gateFront(-10,W.z1,0,'Puerta de los Leones');
  // --- el foro con el Capitolio de tres celdas
  {const[fx,fz]=C.fo,hx=24,hz=24;B.bx('istr',X(fx),y+0.08,Z(fz),hx*2,0.16,hz*2);
   for(const s of[-1,1]){for(let k=0;k<8;k++)try{addColumn(X(fx+s*(hx-2.5)),y,Z(fz-hz+7+k*(hz*2-10)/7),0.34,5.4,0,'tuscan');}catch(e){}B.bx('terr',X(fx+s*(hx-1.5)),y+5.8,Z(fz+2),4.8,0.35,hz*2-6);addSeg(X(fx+s*hx),Z(fz-hz+4),X(fx+s*hx),Z(fz+hz),0.4);}
   try{romanTemple({x:X(fx),z:Z(fz-hz-2),rot:0,W:16,L:24,pod:3.5,colD:1,colH:9,nW:6,deep:2,name:'Capitolio de Verona'});}catch(e){VRO80.err='templo: '+String(e.message||e).slice(0,60);}
   ostOcc(fx,fz-6,hx*2+4,hz*2+20);}
  // --- casas por manzanas
  {const xs=[-130,-70,-10,50,100],zs=[-85,-30,30,80,120];
   for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){const bx0=xs[i]+4,bx1=xs[i+1]-4,bz0=zs[j]+4,bz1=zs[j+1]-4;
     for(let gx=bx0;gx<bx1-8;gx+=13)for(let gz=bz0;gz<bz1-8;gz+=13){const w=Math.min(12,bx1-gx-1),d=Math.min(12,bz1-gz-1);if(w<9||d<8)continue;const lx=gx+w/2,lz=gz+d/2;
       if(!ostFree(lx,lz,w,d,1))continue;if(rnd()<0.1)continue;
       if(rnd()<0.35)ostDomus(B,I,lx,lz,w,d,ostRoadD(lx,lz)<8);else ostInsula(B,I,lx,lz,w,d,rnd()<0.35?2:1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);VRO80.lots++;}}}
  // --- el arco de los Gavios, sobre la Postumia
  try{arch({x:X(C.gavi[0]),z:Z(C.gavi[1]),rot:Math.PI/2,W:10,D:10,H:12,name:'Arco de los Gavios'});}catch(e){}
  // --- la arena: el gran anfiteatro de piedra rosada, fuera de la muralla
  try{const n0=scene.children.length;amphi(X(C.arena[0]),Z(C.arena[1]),0,60,49,18,'Arena de Verona');const pink=new THREE.Color('#d9ab98'),done=new Map();
   for(let i=n0;i<scene.children.length;i++)scene.children[i].traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material)||!o.material.color)return;const c=o.material.color;if(c.r+c.g+c.b<1.9)return;
     let m=done.get(o.material);if(!m){m=o.material.clone();m.color.lerp(pink,0.75);done.set(o.material,m);}o.material=m;});}catch(e){VRO80.err='arena: '+String(e.message||e).slice(0,60);}
  // --- los dos puentes: el de piedra, hacia el teatro; el de la Postumia, al este
  try{const[a,b]=C.brN;ascBridge(B,I,a,b,y+2.6,[[13,7],[27,7]],7);}catch(e){}
  try{const[a,b]=C.brE;ascBridge(B,I,a,b,y+2.6,[[10,7],[22,7]],8);}catch(e){}
  // --- el teatro, en la ladera de la colina, al otro lado del río, mirando a la ciudad; terrazas y un templete arriba
  try{theatre({x:X(C.th[0]),z:Z(C.th[1]),rot:0,R0:10,R1:30,H:14,name:'Teatro de Verona',noPlays:true});}catch(e){VRO80.err='teatro: '+String(e.message||e).slice(0,60);}
  {const[hx,hz]=C.th;for(let k=0;k<3;k++){const lz=hz-42-k*14,gy=G(hx,lz);B.bx('vpl',X(hx),gy-1.4,Z(lz),70-k*12,3,1.4);}
   const tz=hz-95,gy=G(hx,tz);try{romanTemple({x:X(hx),z:Z(tz),rot:0,W:8,L:11,pod:1.6,colD:0.55,colH:5,nW:4,deep:1,name:'Templete sobre el teatro'});}catch(e){}
   for(let k=0;k<12;k++){const lx=hx-60+k*11,lz=hz-50-(k%3)*8,g=G(lx,lz);cyps.push([CYP,ostM(X(lx),g+5,Z(lz),1.1,10,1.1)]);B.cy('bark',X(lx),g+0.6,Z(lz),0.25,1.2);addCirc(X(lx),Z(lz),0.4);}}
  // --- la cantera de piedra rosada: frentes cortados en escalones, bloques, una grúa de mástil y un carro
  {const[qx,qz]=C.quarry,fl=G(qx,qz);for(let k=0;k<3;k++)B.bx('vrosa',X(qx),fl+3+k*4,Z(qz-14-k*4),56-k*10,4,4);addSeg(X(qx-28),Z(qz-14),X(qx+28),Z(qz-14),2);
   for(let k=0;k<7;k++){const bx=qx-20+k*6.5,bz=qz+(k%2)*3;B.bx('vrosa',X(bx),fl+0.8,Z(bz),2.6,1.6,1.6,k*0.2);addBox(X(bx),Z(bz),2.6,1.6,k*0.2);}
   B.cy('wood',X(qx+22),fl+5,Z(qz-4),0.22,10);{const L=8,ang=0.65;B.bx('wood',X(qx+22-Math.sin(ang)*L/2),fl+1.5+Math.cos(ang)*L/2,Z(qz-4),0.24,L,0.24,Math.PI/2,-ang);}addCirc(X(qx+22),Z(qz-4),0.4);
   {const cx=qx+8,cz=qz+12,gy=G(cx,cz);B.bx('wood',X(cx),gy+1,Z(cz),2.4,0.3,4.6);for(const s of[-1,1])for(const f of[-1,1])B.cy('wood',X(cx+s*1.3),gy+0.6,Z(cz+f*1.6),0.6,0.2);B.bx('vrosa',X(cx),gy+1.75,Z(cz),1.8,1.2,2.4);
    try{const g=grp(X(cx),gy,Z(cz+5),0);oxGeo(g,'#d8ccb4');}catch(e){}addBox(X(cx),Z(cz),2.6,5,0);}}
  // --- las viñas del vino rético, en hileras sobre la ladera
  {const[vx,vz]=C.vines;for(let r=0;r<10;r++){const lz=vz-60+r*12;for(let k=0;k<3;k++){const lx=vx-70+k*70;if(ostRoadD(lx,lz)<6)continue;const gy=G(lx,lz);
     for(let p=0;p<6;p++)B.cy('wood',X(lx-25+p*10),gy+0.8,Z(lz),0.07,1.6);B.bx('vine',X(lx),gy+1.4,Z(lz),52,0.9,0.6);}}}
  // --- caballos vénetos en un cercado, con un abrevadero
  {const[hx,hz]=C.horses,gy=G(hx,hz);for(const[a,b]of[[[-30,-20],[30,-20]],[[30,-20],[30,20]],[[30,20],[-30,20]],[[-30,20],[-30,-20]]]){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/3);
     for(let k=0;k<=n;k++){const lx=hx+lerp(a[0],b[0],k/n),lz=hz+lerp(a[1],b[1],k/n);B.cy('wood',X(lx),G(lx,lz)+0.6,Z(lz),0.08,1.2);}
     B.bx('wood',X(hx+(a[0]+b[0])/2),gy+1,Z(hz+(a[1]+b[1])/2),a[0]===b[0]?0.1:L,0.1,a[0]===b[0]?L:0.1);addSeg(X(hx+a[0]),Z(hz+a[1]),X(hx+b[0]),Z(hz+b[1]),0.2);}
   B.bx('wood',X(hx),gy+0.35,Z(hz+12),5,0.7,1);B.bx('water2',X(hx),gy+0.72,Z(hz+12),4.6,0.05,0.7);
   for(let k=0;k<6;k++)try{horse(X(hx-20+k*8),Z(hz-8+(k%2)*10),k*1.1);}catch(e){}}
  // --- Sirmio: la península en el lago y, en la punta, una gran villa con terrazas
  {const[sx,sz]=C.sirmio,gy=Math.max(1.5,G(sx,sz));B.bx('vpl',X(sx),gy+3,Z(sz),20,6,14);addBox(X(sx),Z(sz),20,14,0);for(const s of[-1,1])B.bx('terr',X(sx),gy+6.8,Z(sz+s*3.6),21,0.3,7.6,0,-s*0.4);
   B.bx('istr',X(sx),gy+0.3,Z(sz-10),24,0.6,6);for(let k=0;k<7;k++)try{addColumn(X(sx-10+k*3.3),gy+0.6,Z(sz-12),0.25,4,0,'tuscan',true);}catch(e){}
   for(let k=0;k<8;k++){const lx=sx-10+(k%4)*7,lz=sz+12+Math.floor(k/4)*8,g=G(lx,lz);if(g<0.5)continue;B.cy('bark',X(lx),g+1,Z(lz),0.3,2);crowns.push([SPH,ostM(X(lx),g+3,Z(lz),2.2,1.8,2.2)]);}}
  // --- árboles sueltos por el campo y una hilera de cipreses en la vía del sur
  for(let k=0;k<50;k++){const lx=(rnd()-0.5)*960,lz=(rnd()-0.5)*960;if(vroLakeQ(lx,lz)<1.2)continue;const g=G(lx,lz);if(g<3)continue;
    if(Math.abs(lx+15)<150&&lz>-140&&lz<260)continue;if(ostRoadD(lx,lz)<6||!ostFree(lx,lz,4,4,1))continue;const s=0.9+rnd()*0.5;
    B.cy('bark',X(lx),g+1.6*s,Z(lz),0.4*s,3.2*s);crowns.push([SPH,ostM(X(lx),g+4.6*s,Z(lz),3.2*s,2.5*s,3.2*s)]);addCirc(X(lx),Z(lz),0.5*s);}
  try{if(crowns.length){const m=new THREE.Mesh(mergeGeos(crowns),lam('#4f6b33'));m.userData.ost80=1;scene.add(m);OST80.mesh++;}if(cyps.length){const m=new THREE.Mesh(mergeGeos(cyps),lam('#2e4a2a'));m.userData.ost80=1;scene.add(m);OST80.mesh++;}}catch(e){VRO80.err='árboles: '+String(e.message||e).slice(0,60);}
  B.flush();VRO80.mesh=OST80.mesh-c0.mesh;OST80.mesh=c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;
  try{romaArrive(I,'Verona');}catch(e){}NPC_POS.valeria=[X(C.fo[0]+20),Z(C.fo[1]+30),0];
  try{romaVillagers(I,X(C.fo[0]),Z(C.fo[1]+30),5,['En la arena caben más veroneses de los que viven en Verona.','Los caballos vénetos ganaban carreras hasta en Olimpia.','El ámbar del norte llega a Aquilea y de allí a toda Italia.','Catulo era de aquí. Mi abuela se sabía de memoria sus versos.','El vino rético le gustaba a Augusto más que ninguno.']);}catch(e){}
  vro80Steles(I);}

function vro80Steles(I){const C=VRO_C;
  vroSt(I,'aquileia_patavium','Patavium y Aquilea','PATAVIVM · AQVILEIA','Al este están Patavium, donde nació Tito Livio, el gran historiador de Roma, y Aquilea, colonia desde el 181 a.C. y gran puerto del Adriático, adonde llega el ámbar del norte. Más allá, en Istria, Pola tiene también su anfiteatro.',-316,0,I,R_(['Livio XL 34','Plinio III 130'],[]));
  vroSt(I,'vénetos','Los vénetos','VENETI','Los vénetos, aliados de Roma desde antiguo contra los galos, decían descender de los énetos de Paflagonia que llegaron con Antenor después de la guerra de Troya. Estrabón cuenta que eran famosos criadores de caballos: el tirano Dionisio de Siracusa tenía yeguadas de caballos vénetos, y con ellos se ganaban carreras hasta en Grecia.',C.horses[0]-40,C.horses[1]-10,I,R_(['Estrabón V 1, 4'],[]));
  vroSt(I,'ven_atesis','La ciudad en el meandro','ATHESIS','Verona está metida en una curva del Atesis, un río rápido que baja de los Alpes. El agua la protege por el norte y por el este; por el oeste y el sur, la muralla. La Vía Postumia, que une Génova con Aquilea, la atraviesa de punta a punta: es su calle mayor.',110,-10,I,R_(['Estrabón V 1, 6','Plinio III 130'],['G. Cavalieri Manasse, Verona romana']));
  vroSt(I,'ven_puerta','La Puerta Iovia','PORTA IOVIA','Por esta puerta entra la Vía Postumia en la ciudad. Por fuera tiene una fachada de piedra blanca con dos arcos, uno para cada sentido del tráfico, y encima dos pisos de ventanas con columnitas y frontones, como el decorado de un teatro. Es lo primero que ve el viajero que llega de poniente.',-150,48,I,R_([],['G. Cavalieri Manasse, Verona romana'],['La fachada actual de la Porta Borsari se fecha a mediados del siglo I.']));
  vroSt(I,'ven_gavi','El arco de los Gavios','ARCVS GAVIORVM','Una familia rica de la ciudad, los Gavios, levantó este arco sobre la vía, con las estatuas de sus parientes. En un lado está grabado el nombre del arquitecto, Lucio Vitruvio Cerdón, un liberto. Es raro: casi nunca se sabe quién hizo un edificio.',C.gavi[0]-6,C.gavi[1]+16,I,R_([],['CIL V 3464','G. Cavalieri Manasse, Verona romana']));
  vroSt(I,'arena_verona','La arena','AMPHITHEATRVM','Fuera de la muralla se ha levantado hace pocas décadas uno de los anfiteatros más grandes de Italia, de piedra rosada de los montes cercanos. Caben unas treinta mil personas, más que veroneses hay en la ciudad: viene gente de todo el territorio a ver los espectáculos de los días de fiesta.',C.arena[0]+70,C.arena[1]-20,I,R_(['Plinio XXXVI 48'],['Fondazione Arena di Verona'],['La fecha de la arena (hacia el 30 d.C.) se discute.']));
  vroSt(I,'ven_teatro','El teatro en la colina','THEATRVM','Al otro lado del río, apoyado en la ladera de la colina, está el teatro. Para hacerlo se tallaron terrazas en la roca, y arriba del todo hay un templete. Se llega por el puente de piedra. Desde las gradas se ve toda la ciudad, al otro lado del agua.',C.th[0]+42,C.th[1]+16,I,R_([],['G. Cavalieri Manasse, Verona romana']));
  vroSt(I,'ven_foro','El foro y el Capitolio','CAPITOLIVM','En el foro, donde se cruzan las calles mayores, está el Capitolio: un templo con tres celdas para Júpiter, Juno y Minerva, como el de Roma. Alrededor, pórticos con tiendas y oficinas. Aquí se pregonan las noticias y se reúnen los decuriones.',C.fo[0]+30,C.fo[1]+32,I,R_([],['G. Cavalieri Manasse, Verona romana']));
  vroSt(I,'catulo','La ciudad de Catulo','CATVLLVS','Aquí nació, hacia el 84 a.C., el poeta Catulo. En Roma se enamoró de una mujer a la que llamó Lesbia y le escribió versos que todavía se recitan: «Odio y amo. Quizá me preguntes por qué lo hago. No lo sé, pero siento que ocurre, y sufro». Suetonio contará que su padre recibía en su casa a Julio César cuando pasaba por aquí.',C.fo[0]-30,C.fo[1]+32,I,R_(['Catulo 85','Suetonio, César 73'],[]));
  vroSt(I,'ven_sirmio','Sirmio','SIRMIO','«Sirmio, ojito de todas las penínsulas y de todas las islas»: así empieza el poema en que Catulo saluda a su casa del lago Benaco al volver de un largo viaje. Nada le parecía mejor, decía, que dejar las preocupaciones y dormir en su propia cama.',C.sirmio[0]+8,C.sirmio[1]-18,I,R_(['Catulo 31'],[],['El lago está a unos 30 km de Verona; la villa que se ve es posterior a Catulo.']));
  vroSt(I,'ven_vino','El vino rético','VINVM RAETICVM','En las laderas al norte de Verona se hace el vino rético. Virgilio lo alaba en las Geórgicas, y Augusto lo prefería a cualquier otro. Plinio dice que se da en el territorio de Verona.',C.vines[0]-80,C.vines[1]+70,I,R_(['Virgilio, Geórgicas II 95-96','Plinio XIV 67'],[]));
  vroSt(I,'ven_cantera','La piedra rosada','LAPIS','En los montes del norte se corta una piedra caliza rosada y blanca, llena de conchas de animales antiquísimos. Con ella se han hecho la arena, las puertas y los pavimentos. Los bloques bajan en carros de bueyes por los caminos de los valles.',C.quarry[0]+40,C.quarry[1]+24,I,R_([],['G. Cavalieri Manasse, Verona romana'],['La cantera está a unos 15 km; aquí, más cerca.']));
  vroSt(I,'ven_69','Verona en el 69','ANNO LXIX','Hace once años, en la guerra civil, Verona fue el cuartel de las legiones del Danubio que venían a apoyar a Vespasiano: su llanura abierta era buena para la caballería y la ciudad, rica, podía alimentarlas. Tácito lo contará en sus Historias.',C.brE[1][0]+20,C.brE[1][1]+14,I,R_(['Tácito, Historias III 8 y 10'],[]));}

// ---------------------------------------------------------------- cuatro personajes inventados (Valeria, de 028, ya estaba)
const VRO_NPC={
 can:{at:['ven_cantera'],dx:4,dz:3,ic:'⛏️',name:'Nevio, cantero',sub:'mide un bloque de piedra rosada',look:{short:true,noHimation:true,chiton:'#9a8a6a',hair:'#3a2a1a',beard:true},
  hi:'«Mira esta piedra: ¿ves los caracoles? Dicen que hubo mar aquí arriba. Yo no me lo explico».',
  t:[['¿Cómo se saca el bloque?','Se marca la piedra, se abre una zanja alrededor con el pico y luego se meten cuñas de madera seca. Se mojan, se hinchan y el bloque se suelta. Después se escuadra con la sierra y el cincel.'],
     ['¿Adónde va?','Mucha fue para la arena, cuando la hicieron: miles de bloques. Ahora sale para casas ricas, para tumbas, para escalones... Hasta a Aquilea mandamos.']],src:'Escena verosímil; nombre inventado.'},
 yeg:{at:['vénetos'],dx:4,dz:-3,ic:'🐎',name:'Enetia, criadora de caballos',sub:'cepilla a una yegua',look:{female:true,chiton:'#8a7a5a',himation:'#5a4a3a',hair:'#3a2a1a',veil:true},
  hi:'«Esta es la más rápida del cercado. Su abuela ganó en el circo de Roma».',
  t:[['¿Qué tienen de especial?','Son ligeros y aguantan mucho. Los vénetos criamos caballos desde siempre: cuentan que hasta un tirano de Sicilia compraba aquí sus yeguas. Ahora se los vendemos a las cuadrillas del circo, y a la caballería.'],
     ['¿Cómo los crías?','Pastos buenos, agua limpia, y mucha paciencia para domarlos sin romperles el ánimo. Los potros pasan dos años sueltos antes de que nadie se les suba encima.']],src:'Estrabón V 1, 4. Nombre inventado.'},
 vin:{at:['ven_vino'],dx:-4,dz:3,ic:'🍇',name:'Firmo, viñador',sub:'ata los sarmientos',look:{short:true,noHimation:true,chiton:'#7a6a4a',hair:'#5a3a22'},
  hi:'«El vino rético: el que bebía Augusto. ¿Quieres probarlo?».',
  t:[['¿Qué tiene este vino?','Es fresco y perfumado; las uvas maduran despacio en estas laderas. Virgilio lo comparó con el de Falerno, aunque decía que no le gana. Nosotros pensamos que sí.'],
     ['¿Dónde se vende?','En Verona, en Mediolanum, y mucho sube en carros hacia los campamentos del Danubio, en toneles. Los soldados pagan bien un vino que les recuerda a Italia.']],src:'Virgilio, Geórgicas II 95-96; Suetonio, Augusto 77; Plinio XIV 67. Nombre inventado.'},
 bar:{at:['ven_atesis'],dx:-4,dz:-3,ic:'🛶',name:'Atesio, almadiero',sub:'ata troncos para bajarlos por el río',look:{short:true,noHimation:true,chiton:'#6a6a5a',hair:'#6a4a2a',beard:true},
  hi:'«El Atesis corre que vuela. Con una almadía bien atada, en dos días estás en el mar».',
  t:[['¿Qué es una almadía?','Troncos atados unos con otros que bajan flotando por el río. La madera de los bosques de los Alpes llega así hasta Verona y más abajo. Encima se puede llevar carga, y a veces algún pasajero valiente.'],
     ['¿Es peligroso?','En primavera, con el deshielo, el río crece y se vuelve loco. Hay que conocer cada curva y cada piedra. Mi padre perdió una almadía entera una vez; nosotros salimos nadando.']],src:'Escena verosímil; nombre inventado.'}};
const VRO_P={};
QJ.h.vro=function(arg){const D=VRO_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['vro80',()=>{if(!VRO80.on||!qjRO()||HJ_OFF)return;for(const k in VRO_NPC){const D=VRO_NPC[k];if(VRO_P[k])continue;VRO_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:vro:'+k,D.name,D.sub);if(VRO_P[k])VRO80.npc++;}}]);

function vro80Report(){if(!VRO80.on)return 'Verona del 80: apagada (?vro80=0)';if(MODE!=='roma')return 'Verona del 80: solo en el modo Roma';
  return 'Verona del 80: '+(VRO80.built?'construida':'sin construir')+' · '+VRO80.lots+' casas · '+VRO80.steles+' estelas · '+VRO80.npc+'/4 personajes · '+VRO80.mesh+' mallas'+(VRO80.err?' · error: '+VRO80.err:'');}
