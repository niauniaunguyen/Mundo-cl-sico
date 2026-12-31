// ============================================================ MEDIOLANUM EN EL AÑO 80 d.C. (22/12)  ·  ?mdn80=0 vuelve al mapa anterior
// Había (109) 44 casas genéricas, un templo genérico, un foro (forumR) y un teatro, con dos estelas; encima (315) una muralla, otro foro,
// otro teatro y otra estela. Ahora:
//  · la ciudad de la llanura, en cuadrícula, con muralla de ladrillo, torres, cuatro puertas y un foso con agua de los arroyos;
//  · el foro con su templo, la basílica y una escuela de gramática bajo un pórtico; el teatro; casas y bloques de pisos con tiendas;
//  · el taller de lana: tinas de lavar y teñir, telares, mantas puestas a secar (la lana basta de los ínsubres, Estrabón V 1, 12);
//  · fuera: el arroyo con su puente, una posada barata en la vía hacia Placentia (Polibio II 15), las tumbas de la vía del norte,
//    un santuario de las Matronas, las diosas madres de los celtas, y campos de trigo y mijo con un robledal.
// Licencias: todo, reducido; el trazado de la muralla, de las calles y del foso es aproximado; el taller, la posada y el santuario son
//   supuestos (las dedicatorias a las Matronas son frecuentes en las inscripciones de la región).
// Fuentes: Livio V 34; Polibio II 15 y II 34; Estrabón V 1, 6 y V 1, 12; Plinio III 124; Tácito, Historias I 70; Donato, Vida de Virgilio 7;
//   M. Sannazaro y otros, Milano romana; CIL V (inscripciones de Mediolanum).
const MDN80={on:!/[?&]mdn80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null};
const MDN_W={x0:-220,x1:120,z0:-150,z1:140,y:12};
const MDN_G={w:[-220,30],e:[120,30],n:[-50,-150],s:[-50,140]};
const MDN_SEV=[[175,-560],[180,-300],[168,-100],[172,100],[162,300],[176,560]];
const MDN_C={fo:[-50,-10,22,26],bas:[-50,62],sch:[0,-62],th:[-160,-95],lana:[60,100],inn:[245,72],tomb0:-170,mat:[-300,-140],fields:[-260,230],oaks:[280,-260],bridgeZ:30};
const MDN_ROUTES={alpes:[[-317,30],[-420,45],[-524,57]],aemilia:[[-317,30],[-220,30],[120,30],[230,60],[524,153]],transpadana:[[-317,30],[-220,30],[-50,30],[-50,-150],[-55,-320],[-59,-524]]};
const MDN_STREETS=[[[-220,30],[120,30]],[[-220,-95],[120,-95]],[[-220,95],[120,95]],[[-50,-150],[-50,140]],[[-140,-150],[-140,140]],[[40,-150],[40,140]],[[-220,-40],[120,-40]],
  [[-50,140],[-50,300],[-40,540]],[[-317,30],[-300,-60],[-300,-130]],[[230,60],[260,-120],[280,-220]]];
function mdnInit(){if(!MDN80.I)MDN80.I=ISLANDS.find(i=>i.id==='mediolanum');return MDN80.I;}
function mdnShape(lx,lz,r){let v=r;const W=MDN_W;
  {const d=tibRR(lx,lz,(W.x0+W.x1)/2,(W.z0+W.z1)/2,(W.x1-W.x0)/2+22,(W.z1-W.z0)/2+22,10);if(d<40)v=lerp(W.y,v,tibSS(Math.max(0,d)/40));}
  // la llanura alrededor, suave: se rebajan los montículos que había dentro del radio de la ciudad
  {const m=Math.max(Math.abs(lx),Math.abs(lz));if(m<420&&v>W.y+6)v=lerp(W.y+6,v,tibSS(Math.max(0,m-300)/120));}
  return v;}
if(MDN80.on){const f=sqm0;SQM['mediolanum']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='mediolanum'||MODE!=='roma')return r;const I=mdnInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=550)return r;const v=mdnShape(lx,lz,r);return m>490?lerp(v,r,tibSS((m-490)/60)):v;};}
const MDN_EAR=new THREE.Color('#a89474'),MDN_FLD=new THREE.Color('#b8a860');
function mdnCol(lx,lz,h,c){const W=MDN_W;{const d=tibRR(lx,lz,(W.x0+W.x1)/2,(W.z0+W.z1)/2,(W.x1-W.x0)/2,(W.z1-W.z0)/2,4);if(d<6){c.lerp(MDN_EAR,0.7*(1-tibSS(Math.max(0,d)/6)));return;}}
  {const[fx,fz]=MDN_C.fields,d=tibRR(lx,lz,fx+150,fz+40,170,80,10);if(d<10)c.lerp(MDN_FLD,0.5*(1-tibSS(Math.max(0,d)/10)));}}
if(MDN80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='mediolanum'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z;if(Math.abs(lx)>560||Math.abs(lz)>560)continue;c.setRGB(A.getX(i),A.getY(i),A.getZ(i));mdnCol(lx,lz,P.getY(i),c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){MDN80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
if(MDN80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.mediolanum){const o=SIMPLE_RO.mediolanum;
  o.steles=[];o.houses=-1;o.blobs=[];delete o.site;o.rtemple=null;o.tx=-50;o.tz=-10;o.tr=30;
  const ex=o.extra;o.extra=function(I){if(MODE!=='roma'||!I||I.id!=='mediolanum')return ex?ex.apply(this,arguments):undefined;try{mdn80(I);}catch(e){MDN80.err='mapa: '+String(e.message||e).slice(0,80);}};}
if(MDN80.on){const f=defineSimple;defineSimple=function(I,o){const r=f.apply(this,arguments);try{if(I.id==='mediolanum'&&MODE==='roma'){if(I.arrive){const a=I.arrive;a.h=islandBase(I,a.x,a.z);}const t0=I.tint;I.tint=(x,z,h,c)=>{if(t0)t0(x,z,h,c);mdnCol(x-I.x,z-I.z,h,c);};
  const W=MDN_W;GR_URB.push([I.x+W.x0,I.z+W.z0,I.x+W.x1,I.z+W.z1]);}}catch(e){MDN80.err='def: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!MDN80.on||!I||I.id!=='mediolanum'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in MDN_ROUTES){const q=MDN_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
if(MDN80.on&&typeof MF!=='undefined'&&MF.mediolanum)MF.mediolanum.build=function(){};
Object.assign(OSTC,{wood:OSTC.wood||'#6a4a30',bark:OSTC.bark||'#5a4632',rope:OSTC.rope||'#a8946a',terr:OSTC.terr||'#b8643a',vine:OSTC.vine||'#56703a',coal:OSTC.coal||'#2a2622',
  field:OSTC.field||'#b9a865',field2:OSTC.field2||'#8f9a55',water2:OSTC.water2||'#4a8a9a',istr:OSTC.istr||'#e6e0d0',
  mbrick:'#a85a3a',mlime:'#d6cfbe',wool:'#e4dcc6',wred:'#9a3a2a',wblue:'#3a4a7a',wyel:'#c8a040',millet:'#c8b070'});

function mdnSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);MDN80.steles++;}catch(e){MDN80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}

function mdn80(I){if(!MDN80.on||MDN80.built||!I||I.id!=='mediolanum'||MODE!=='roma')return;MDN80.built=true;MDN80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,G=(lx,lz)=>terrainH(X(lx),Z(lz)),C=MDN_C,W=MDN_W,y=W.y;const c0={mesh:OST80.mesh,ins:OST80.ins,dom:OST80.dom};
  let seed=485080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={alpes:[-524,57],aemilia:[524,153],transpadana:[-59,-524]};try{const E=edgeSlots('mediolanum');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  const Wp=q=>q.map(p=>[X(p[0]),Z(p[1])]);
  try{addRiver(Wp(MDN_SEV),12,{dep:2,name:'El arroyo'});}catch(e){MDN80.err='río: '+String(e.message||e).slice(0,60);}
  for(const k in MDN_ROUTES)praRoad(B,I,MDN_ROUTES[k].slice(0,-1).concat([S[k]]),6);
  for(const s of MDN_STREETS)praRoad(B,I,s,4.5);
  // --- el foso con agua, delante de la muralla (sin colisión: es poco hondo), cortado en las puertas
  {const o=9,gaps=Object.values(MDN_G);const ditch=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.ceil(L/10);for(let k=0;k<n;k++){const lx=lerp(x0,x1,(k+0.5)/n),lz=lerp(z0,z1,(k+0.5)/n);if(gaps.some(g=>Math.hypot(g[0]-lx,g[1]-lz)<12))continue;
      B.bx('water2',X(lx),y+0.05,Z(lz),x0===x1?4:L/n+0.2,0.1,x0===x1?L/n+0.2:4);}};
   ditch(W.x0-o,W.z0-o,W.x1+o,W.z0-o);ditch(W.x0-o,W.z1+o,W.x1+o,W.z1+o);ditch(W.x0-o,W.z0-o,W.x0-o,W.z1+o);ditch(W.x1+o,W.z0-o,W.x1+o,W.z1+o);}
  // --- la muralla de ladrillo con torres y cuatro puertas
  try{ostWalls(B,I,[[W.x0,W.z0],[W.x1,W.z0],[W.x1,W.z1],[W.x0,W.z1],[W.x0,W.z0]],Object.values(MDN_G).map(g=>({x:g[0],z:g[1]})));}catch(e){MDN80.err='muralla: '+String(e.message||e).slice(0,60);}
  {const tw=(lx,lz)=>{if(Object.values(MDN_G).some(g=>Math.hypot(g[0]-lx,g[1]-lz)<16))return;B.bx('mbrick',X(lx),y+4.5,Z(lz),6,9,6);addBox(X(lx),Z(lz),6,6,0);};
   for(let x=W.x0;x<=W.x1;x+=56){tw(x,W.z0);tw(x,W.z1);}for(let z=W.z0+56;z<W.z1;z+=56){tw(W.x0,z);tw(W.x1,z);}tw(W.x1,W.z0);tw(W.x1,W.z1);}
  for(let x=W.x0;x<=W.x1;x+=6){ostOcc(x,W.z0,8,8);ostOcc(x,W.z1,8,8);}for(let z=W.z0;z<=W.z1;z+=6){ostOcc(W.x0,z,8,8);ostOcc(W.x1,z,8,8);}
  // --- el foro: plaza enlosada con pórticos, el templo al norte, una estatua; la basílica al sur
  {const[fx,fz,hx,hz]=C.fo;B.bx('istr',X(fx),y+0.08,Z(fz),hx*2,0.16,hz*2);
   for(const s of[-1,1]){for(let k=0;k<9;k++)try{addColumn(X(fx+s*(hx-2.5)),y,Z(fz-hz+8+k*(hz*2-12)/8),0.35,5.4,0,'tuscan');}catch(e){}B.bx('terr',X(fx+s*(hx-1.5)),y+5.8,Z(fz+2),5,0.35,hz*2-8);addSeg(X(fx+s*hx),Z(fz-hz+4),X(fx+s*hx),Z(fz+hz),0.4);}
   try{romanTemple({x:X(fx),z:Z(fz-hz+8),rot:0,W:13,L:20,pod:3,colD:0.85,colH:8,nW:4,deep:2,name:'Templo del foro de Mediolanum'});}catch(e){MDN80.err='templo: '+String(e.message||e).slice(0,60);}
   try{B.bx('istr',X(fx),y+0.8,Z(fz+6),1.6,1.6,1.6);statue(X(fx),y+1.6,Z(fz+6),Math.PI,1,'bronze');addBox(X(fx),Z(fz+6),1.6,1.6,0);}catch(e){}
   ostOcc(fx,fz,hx*2+4,hz*2+4);}
  try{rBasil(I,C.bas[0],C.bas[1],46,18,'Basílica de Mediolanum',0);}catch(e){}ostOcc(C.bas[0],C.bas[1],50,22);
  // --- la escuela del gramático: un pórtico con bancos, el sillón del maestro, tablillas y un ábaco
  {const[sx,sz]=C.sch;B.bx('istr',X(sx),y+0.1,Z(sz),18,0.2,9);for(let k=0;k<6;k++)try{addColumn(X(sx-8+k*3.2),y,Z(sz+4),0.25,4,0,'tuscan');}catch(e){}B.bx('terr',X(sx),y+4.2,Z(sz),18.4,0.3,9.4);
   B.bx('mlime',X(sx),y+2.1,Z(sz-4.4),18,4.2,0.4);addSeg(X(sx-9),Z(sz-4.4),X(sx+9),Z(sz-4.4),0.3);
   B.bx('wood',X(sx),y+0.5,Z(sz-3),1.2,1,1);B.bx('wood',X(sx),y+1.5,Z(sz-3.5),1.2,1.2,0.12);
   for(let r=0;r<3;r++)B.bx('wood',X(sx),y+0.25,Z(sz-0.6+r*1.5),10,0.5,0.4);for(let k=0;k<6;k++)B.bx('coal',X(sx-4+k*1.6),y+0.52,Z(sz-0.6+(k%3)*1.5),0.3,0.04,0.22);
   B.bx('wood',X(sx+6),y+1,Z(sz-3.8),1.6,1.2,0.1);ostOcc(sx,sz,20,11);}
  try{rTheatre(I,C.th[0],C.th[1],30,'Teatro de Mediolanum',Math.PI);}catch(e){}ostOcc(C.th[0],C.th[1],66,40);
  // --- el taller de lana: tinas de lavar y de teñir, dos telares y mantas a secar en varas
  {const[lx,lz]=C.lana;ostOcc(lx,lz,26,18);B.bx('mlime',X(lx),y+0.05,Z(lz),24,0.1,16);
   const dyes=['wool','wred','wblue','wyel'];for(let k=0;k<4;k++){B.cy('terr',X(lx-9+k*3),y+0.5,Z(lz-5),1.1,1);B.cy(dyes[k],X(lx-9+k*3),y+1.02,Z(lz-5),0.95,0.05);addCirc(X(lx-9+k*3),Z(lz-5),1.1);}
   for(let k=0;k<2;k++){const tx=lx+4+k*5,tz=lz-5;B.bx('wood',X(tx-1.2),y+1.2,Z(tz),0.12,2.4,0.12);B.bx('wood',X(tx+1.2),y+1.2,Z(tz),0.12,2.4,0.12);B.bx('wood',X(tx),y+2.35,Z(tz),2.6,0.12,0.12);
     B.bx(k?'wred':'wool',X(tx),y+1.5,Z(tz),2.2,1.5,0.03);for(let w=0;w<8;w++)B.bx('terr',X(tx-1+w*0.28),y+0.5,Z(tz),0.12,0.25,0.12);addBox(X(tx),Z(tz),2.6,0.4,0);}
   for(let r=0;r<3;r++){const z=lz+2+r*3.5;B.bx('wood',X(lx-11),y+1.1,Z(z),0.1,2.2,0.1);B.bx('wood',X(lx+11),y+1.1,Z(z),0.1,2.2,0.1);B.bx('wood',X(lx),y+2.2,Z(z),22,0.08,0.08);
     for(let k=0;k<5;k++)B.bx(dyes[(k+r)%4],X(lx-9+k*4.4),y+1.5,Z(z),3.4,1.4,0.04);}
   for(let k=0;k<6;k++)B.cy('wool',X(lx+9+(k%3)*0.9),y+0.4+Math.floor(k/3)*0.7,Z(lz+8),0.4,0.7);}
  // --- casas por manzanas
  {const xs=[-220,-140,-50,40,120],zs=[-150,-95,-40,30,95,140];
   for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){const bx0=xs[i]+4,bx1=xs[i+1]-4,bz0=zs[j]+4,bz1=zs[j+1]-4;
     for(let gx=bx0;gx<bx1-8;gx+=15)for(let gz=bz0;gz<bz1-8;gz+=14){const w=Math.min(14,bx1-gx-1),d=Math.min(13,bz1-gz-1);if(w<9||d<8)continue;const lx=gx+w/2,lz=gz+d/2;
       if(!ostFree(lx,lz,w,d,1))continue;if(rnd()<0.12)continue;
       if(rnd()<0.35)ostDomus(B,I,lx,lz,w,d,ostRoadD(lx,lz)<8);else ostInsula(B,I,lx,lz,w,d,rnd()<0.35?2:1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);MDN80.lots++;}}}
  // --- el puente sobre el arroyo, camino de Placentia
  try{ascBridge(B,I,[150,C.bridgeZ],[196,C.bridgeZ],y+2.2,[[22,12]],8);}catch(e){B.bx('istr',X(173),y+2.2,Z(C.bridgeZ),46,0.8,8);addPlat(X(173),Z(C.bridgeZ),46,8,0,y+2.6);}
  // --- la posada de la vía: patio con carro, establo, bancos y el letrero de precios
  {const[nx,nz]=C.inn;try{natInn(X(nx),Z(nz),-0.3,true);}catch(e){try{ostCourt(B,I,nx,nz,20,16,4,4,{gate:1});}catch(e2){}}
   const gy=G(nx-14,nz-2);B.bx('wood',X(nx-14),gy+1,Z(nz-2),2.4,0.3,4.6);for(const s of[-1,1])B.cy('wood',X(nx-14+s*1.3),gy+0.6,Z(nz-2),0.6,0.18);addBox(X(nx-14),Z(nz-2),2.6,4.8,0);}
  // --- las tumbas de la vía del norte
  for(let k=0;k<10;k++){const lz=C.tomb0-k*14,lx=-50+(k%2?-9:9)+lerp(0,-3,k/10);try{ostTomb(B,I,lx,lz,k%3,k%2?1:-1);}catch(e){}}
  // --- el santuario de las Matronas: un recinto con altar y tres diosas sentadas, en un bosquecillo
  {const[mx,mz]=C.mat,gy=G(mx,mz);for(let k=0;k<4;k++){const a=k*Math.PI/2;B.bx('mlime',X(mx+Math.cos(a)*7),gy+0.6,Z(mz+Math.sin(a)*7),k%2?0.5:14,1.2,k%2?14:0.5);}
   B.bx('mlime',X(mx),gy+0.6,Z(mz-4),3,1.2,1.4);for(let k=0;k<3;k++){const sx=mx-1.6+k*1.6;B.bx('mlime',X(sx),gy+1.45,Z(mz-4.2),1,0.5,0.8);B.cy('istr',X(sx),gy+2.2,Z(mz-4.3),0.35,1);B.cy('mlime',X(sx),gy+2.85,Z(mz-4.3),0.4,0.3);}
   B.bx('mlime',X(mx),gy+0.5,Z(mz+1),1.2,1,0.9);B.cy('coal',X(mx),gy+1.05,Z(mz+1),0.35,0.1);addBox(X(mx),Z(mz-4),3,1.4,0);addBox(X(mx),Z(mz+1),1.2,0.9,0);
   for(let k=0;k<9;k++){const a=k/9*TAU+0.3,lx=mx+Math.cos(a)*15,lz=mz+Math.sin(a)*15,g=G(lx,lz);B.cy('bark',X(lx),g+2,Z(lz),0.45,4);B.co('vine',X(lx),g+5.4,Z(lz),3,4.2);addCirc(X(lx),Z(lz),0.5);}}
  // --- campos de trigo y de mijo, en franjas, con zanjas
  {const[fx,fz]=C.fields;for(let i=0;i<6;i++)for(let j=0;j<2;j++){const cx=fx+i*58,cz=fz+j*62,gy=G(cx,cz);if(Math.abs(cx+50)<10)continue;
    for(let r=0;r<4;r++)B.bx(r%2?((i+j)%2?'millet':'field'):'field2',X(cx),gy+0.04,Z(cz-22+r*13),50,0.08,11);B.bx('water2',X(cx+27),gy+0.02,Z(cz),0.8,0.06,54);}}
  // --- un robledal (con cerdos, como en toda la llanura)
  {const[ox,oz]=C.oaks;const SPH=new THREE.SphereGeometry(1,10,7),crowns=[];for(let k=0;k<22;k++){const lx=ox+(rnd()-0.5)*150,lz=oz+(rnd()-0.5)*110;if(ostRoadD(lx,lz)<6)continue;const g=G(lx,lz),s=1+rnd()*0.4;
    B.cy('bark',X(lx),g+2.2*s,Z(lz),0.55*s,4.4*s);crowns.push([SPH,ostM(X(lx),g+6*s,Z(lz),3.8*s,2.8*s,3.8*s)]);addCirc(X(lx),Z(lz),0.6*s);}
   try{if(crowns.length){const m=new THREE.Mesh(mergeGeos(crowns),lam('#4e6a34'));m.userData.ost80=1;scene.add(m);OST80.mesh++;}}catch(e){}
   for(let k=0;k<7;k++){const lx=ox-30+k*9,lz=oz+48+(k%2)*4,g=G(lx,lz);B.bx('coal',X(lx),g+0.55,Z(lz),1.3,0.7,0.6,k*0.7);B.bx('coal',X(lx+0.75*Math.cos(k*0.7)),g+0.65,Z(lz-0.75*Math.sin(k*0.7)),0.45,0.45,0.45,k*0.7);}}
  B.flush();MDN80.mesh=OST80.mesh-c0.mesh;OST80.mesh=c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;
  mdn80Steles(I);}

function mdn80Steles(I){const C=MDN_C;
  mdnSt(I,'mediolanum_celtas','En medio de la llanura','MEDIOLANVM','Livio cuenta que los galos que bajaron de los Alpes, con su jefe Beloveso, fundaron aquí una ciudad y la llamaron Mediolanum; el nombre quiere decir, quizá, «en medio de la llanura». Era la capital de los ínsubres. Roma la tomó en el 222 a.C., y desde el 49 a.C. sus habitantes son ciudadanos romanos.',-300,22,I,R_(['Livio V 34','Polibio II 34','Plinio III 124'],[]));
  mdnSt(I,'med_ciudad','De aldeas a ciudad','OPPIDVM','Estrabón dice que los ínsubres vivían antes en aldeas, y que Mediolanum era casi una aldea más; hoy es una ciudad importante, al otro lado del Po, cerca de los Alpes. Tiene muralla de ladrillo con torres, rodeada por un foso que se llena con el agua de los arroyos.',-232,-40,I,R_(['Estrabón V 1, 6'],['M. Sannazaro y otros, Milano romana']));
  mdnSt(I,'virgilio_milan','El estudiante Virgilio','VERGILIVS','La biografía antigua de Virgilio cuenta que, de muchacho, el poeta de la Eneida vino a estudiar a Mediolanum, antes de irse a Roma y a Neápolis. Las familias de la región siguen mandando aquí a sus hijos a aprender gramática y retórica.',C.sch[0]+14,C.sch[1]+8,I,R_(['Donato, Vida de Virgilio 7'],[]));
  mdnSt(I,'mdn_escuela','La escuela','LVDVS LITTERARIVS','Las clases se dan a primera hora, bajo un pórtico o en una tienda separada de la calle por una cortina. Los niños escriben en tablillas de cera con un punzón y cuentan con piedrecitas en el ábaco. El gramático les hace leer y aprender de memoria a los poetas, sobre todo a Virgilio.',C.sch[0]-14,C.sch[1]+8,I,R_(['Quintiliano I 1-4'],[]));
  mdnSt(I,'mdn_lana','La lana de los ínsubres','LANA','Estrabón cuenta que en Italia la lana más fina es la de Mutina, y que la lana basta de Liguria y de la tierra de los ínsubres sirve para vestir a la mayor parte de los esclavos y de la gente humilde. Aquí se lava, se tiñe, se hila y se teje en mantas y capas gruesas para el invierno.',C.lana[0]-14,C.lana[1]+12,I,R_(['Estrabón V 1, 12'],[],['El taller es supuesto.']));
  mdnSt(I,'mdn_posada','Comer por medio as','CAVPONA','Polibio cuenta que en esta llanura la comida es tan barata que los viajeros, en las posadas, no preguntan el precio de cada cosa: pagan una cantidad fija por todo lo que necesitan, y casi nunca pasa de medio as. El trigo y el mijo se dan aquí en abundancia.',C.inn[0]-10,C.inn[1]+16,I,R_(['Polibio II 15'],[],['Polibio escribe hacia el 150 a.C.; la posada es supuesta.']));
  mdnSt(I,'mdn_foro','El foro','FORVM','El foro de Mediolanum está en el centro de la ciudad, donde se cruzan las dos calles principales. Allí están el templo, la basílica para los juicios y los negocios, y las tiendas. Los decuriones, el consejo de la ciudad, ponen estatuas a los vecinos que han pagado obras públicas.',C.fo[0]+28,C.fo[1]+30,I,R_([],['M. Sannazaro y otros, Milano romana']));
  mdnSt(I,'mdn_teatro','El teatro','THEATRVM','El teatro de Mediolanum se construyó en tiempos de Augusto. En los días de fiesta se representan comedias y pantomimas. Un poeta de comedias famoso, Cecilio Estacio, era ínsubre: llegó a Roma como esclavo y acabó siendo el autor favorito del público.',C.th[0]+38,C.th[1]+4,I,R_(['Gelio IV 20','Jerónimo, Crónica (179 a.C.)'],['M. Sannazaro y otros, Milano romana'],['La forma del teatro es supuesta.']));
  mdnSt(I,'mdn_matronas','Las Matronas','MATRONAE','En la región se honra a las Matronas, diosas madres de los celtas que protegen a las familias, los campos y los niños. Se las representa sentadas, de tres en tres. Muchas inscripciones de la zona son dedicatorias a ellas, a veces junto a los dioses romanos.',C.mat[0]+14,C.mat[1]+14,I,R_([],['CIL V (inscripciones de Mediolanum y su territorio)'],['El santuario es supuesto.']));
  mdnSt(I,'mdn_tumbas','La vía del norte','VIA','La vía que sale por la puerta del norte lleva a Comum y a su lago, al pie de los Alpes. Como en todas las ciudades, las tumbas se ponen a los lados del camino, fuera de la muralla, para que los viajeros lean los nombres de los muertos.',-30,C.tomb0-20,I,R_([],[]));
  mdnSt(I,'mdn_campos','Trigo y mijo','MILIVM','Polibio dice que la llanura del Po da tanto trigo, cebada y mijo que los precios son los más bajos de Italia. El mijo aguanta la sequía y se guarda muchos años; con él se hacen gachas y pan.',C.fields[0]+20,C.fields[1]-36,I,R_(['Polibio II 15','Plinio XVIII 100'],[]));
  mdnSt(I,'mdn_robles','Robles y cerdos','QVERCVS','En la llanura quedan grandes robledales. En otoño los porqueros sueltan a los cerdos para que coman bellotas. Con su carne y su tocino se alimentan las ciudades y los soldados.',C.oaks[0]-60,C.oaks[1]+50,I,R_(['Polibio II 15','Estrabón V 1, 12'],[]));
  mdnSt(I,'mdn_oton','El año de los cuatro emperadores','ANNO LXIX','Hace once años, en la guerra entre Otón y Vitelio, Mediolanum fue de las primeras ciudades de la Transpadana en ponerse del lado de Vitelio, cuando su caballería llegó desde la Galia. Tácito lo contará en sus Historias.',C.fo[0]-28,C.fo[1]+30,I,R_(['Tácito, Historias I 70'],[]));}

// ---------------------------------------------------------------- cuatro personajes inventados (el gramático de 109 ya estaba)
const MDN_NPC={
 tin:{at:['mdn_lana'],dx:4,dz:3,ic:'🧶',name:'Brigantia, tintorera',sub:'remueve una tina de tinte rojo',look:{female:true,chiton:'#9a7a5a',himation:'#6a3a2a',hair:'#a85a2a'},
  hi:'«No te acerques mucho, que salpica. Este rojo no sale ni con lejía».',
  t:[['¿Con qué tiñes?','El rojo, con raíz de rubia; el azul, con hierba pastel, que aquí llamamos glastum; el amarillo, con gualda. Antes se lava la lana con orina vieja y se aclara en el arroyo, para que el color agarre.'],
     ['¿Quién compra estas mantas?','Los campesinos, los arrieros, los soldados de los Alpes... y muchos amos, para vestir a sus esclavos. No es lana fina como la de Mutina, pero abriga, y en esta tierra los inviernos son de niebla y escarcha.']],src:'Estrabón V 1, 12; Plinio XIX 47 y XXII 2. Nombre inventado (Brigantia es una diosa celta).'},
 pos:{at:['mdn_posada'],dx:-4,dz:3,ic:'🍲',name:'Sextio, posadero',sub:'sirve gachas de mijo',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#3a2a1a',beard:true},
  hi:'«¡Pasa, viajero! Cena, cama y pienso para la mula, todo por un precio».',
  t:[['¿Qué hay de cenar?','Gachas de mijo con tocino, pan, queso y vino del país. Si quieres carne, hay salchichas: aquí los cerdos sobran. Y no te cobro cada cosa: un precio por todo, como siempre se ha hecho en esta tierra.'],
     ['¿Viene mucha gente?','Por aquí pasa todo el que va de la vía Emilia a los Alpes: comerciantes, correos del gobernador, soldados. A veces un carro de lana, a veces un maestro que viene a buscar trabajo en la ciudad.']],src:'Polibio II 15. Escena verosímil; nombre inventado.'},
 alu:{at:['mdn_escuela'],dx:4,dz:-3,ic:'📝',name:'Lucio, alumno',sub:'repite versos de memoria',look:{short:true,noHimation:true,chiton:'#c8b896',hair:'#5a3a22',child:true},
  hi:'«Arma virumque cano... Troiae qui primus ab oris... ¿cómo seguía?».',
  t:[['¿Qué aprendes?','A leer, a escribir y las cuentas. Ahora, a recitar a Virgilio. El maestro dice que estudió aquí, en Mediolanum, como yo. Si me equivoco, me da con la férula en la mano.'],
     ['¿Y luego?','Mi padre quiere que vaya a un rétor para aprender a hablar en público, y que sea abogado. Yo preferiría ser auriga, pero eso no se lo digo.']],src:'Quintiliano I 1-4; Donato, Vida de Virgilio 7. Nombre inventado.'},
 dev:{at:['mdn_matronas'],dx:-4,dz:-3,ic:'🕯️',name:'Matrona, campesina',sub:'deja una ofrenda a las diosas madres',look:{female:true,chiton:'#a89a7a',himation:'#5a6a4a',hair:'#6a4a2a',veil:true},
  hi:'«Les traigo pan y una lucecita. Mi hija va a dar a luz».',
  t:[['¿Quiénes son las Matronas?','Las madres. Son tres, y cuidan de las mujeres, de los niños y de las cosechas. Mis abuelos ya les rezaban, antes de que llegaran los romanos. Ahora mi marido les puso una lápida en latín, con su nombre, como hacen los ciudadanos.'],
     ['¿Y los dioses romanos?','También les rezo: a Juno, a Mercurio... ¿Por qué no? Cuantos más dioses te protejan, mejor. Los sacerdotes de la ciudad no se enfadan.']],src:'Inscripciones a las Matronas (CIL V). Escena verosímil; nombre inventado (Matrona es un nombre celta documentado).'}};
const MDN_P={};
QJ.h.mdn=function(arg){const D=MDN_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['mdn80',()=>{if(!MDN80.on||!qjRO()||HJ_OFF)return;for(const k in MDN_NPC){const D=MDN_NPC[k];if(MDN_P[k])continue;MDN_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:mdn:'+k,D.name,D.sub);if(MDN_P[k])MDN80.npc++;}}]);

function mdn80Report(){if(!MDN80.on)return 'Mediolanum del 80: apagada (?mdn80=0)';if(MODE!=='roma')return 'Mediolanum del 80: solo en el modo Roma';
  return 'Mediolanum del 80: '+(MDN80.built?'construida':'sin construir')+' · '+MDN80.lots+' casas · '+MDN80.steles+' estelas · '+MDN80.npc+'/4 personajes · '+MDN80.mesh+' mallas'+(MDN80.err?' · error: '+MDN80.err:'');}
