// ============================================================ BRUNDISIUM EN EL AÑO 80 d.C. (20/12)  ·  ?bru80=0 vuelve al mapa anterior
// El mapa de «Apulia et Calabria · Brundisium» tenía un muelle recto en una costa lisa, tres almacenes, un templo, un foro y unas
// casas, y además dos espigones y una columna de los «mapas fieles» (las columnas del puerto son posteriores). Ahora:
//  · el puerto interior con sus dos brazos de mar, «como la cornamenta de un ciervo», y la ciudad en la lengua de tierra entre ellos;
//  · el canal de la boca (el que César quiso cerrar en el 49 a.C.), el puerto exterior y las islas que lo protegen;
//  · la muralla por el lado de tierra, con la puerta de la Vía Apia; el final de la Vía Apia junto al agua;
//  · el foro con su templo, una casa con baños, un taller de espejos de bronce, muelles, almacenes, barcos y barcas;
//  · fuera, las tumbas del camino, los tres caminos (la Apia de Tarento, el de Lucania y el de las mulas, por Canusio), los rebaños
//    y los viveros de ostras.
// Licencias: el puerto, reducido y simplificado; las islas, más cerca; el foro y el templo, de sitio y forma supuestos.
// Fuentes: Estrabón VI 3, 6-8 y VII 7, 4; César, Guerra civil I 25-28 y III 23-24; Cicerón, Ático IV 1, 4; Tácito, Anales III 1;
//   Apiano, Guerras civiles I 79 y V 64-65; Veleyo I 14, 8; Horacio, Sátiras I 5; Donato, Vida de Virgilio 35-39; Plinio III 99-102,
//   VIII 190, XXXII 61, XXXIII 130 y XXXV 19; Varrón, Agricultura II 1-2; Gelio XIII 2 y XVII 17.
const BRU80={on:!/[?&]bru80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null,res:[],wet:[]};
// los dos brazos del puerto interior (polilíneas con su anchura) y el canal de la boca
const BRU_ARMS=[{p:[[332,-10],[200,-12],[140,-80],[40,-168],[-80,-212],[-200,-232]],r:[15,14,22,24,21,13]},
  {p:[[200,-8],[140,72],[40,150],[-80,194],[-170,208]],r:[14,22,24,20,13]}];
const BRU_ISL=[[392,-72,24],[404,84,17],[436,126,10]];   // las islas de la boca (Sant'Andrea y las Pedagne)
const BRU_POLY=[[188,-10],[135,-62],[40,-142],[-80,-186],[-196,-206],[-248,-188],[-252,186],[-170,190],[-80,172],[40,128],[135,56]];
const BRU_C={fo:[-60,-22,28,16],te:[-60,-58],dom:[26,58],sp:[-14,22],gate:[-254,0],tip:[182,-10]};
function bruInit(){if(!BRU80.I)BRU80.I=ISLANDS.find(i=>i.id==='apulia');return BRU80.I;}
function bruSegT(px,pz,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz;return L2?Math.max(0,Math.min(1,((px-a[0])*dx+(pz-a[1])*dz)/L2)):0;}
function bruArmD(lx,lz){let m=1e9;for(const A of BRU_ARMS)for(let i=0;i<A.p.length-1;i++){const a=A.p[i],b=A.p[i+1],t=bruSegT(lx,lz,a,b),x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;
  m=Math.min(m,Math.hypot(lx-x,lz-z)-lerp(A.r[i],A.r[i+1],t));}return m;}
function bruSeaD(lx,lz){let d=345+10*Math.sin(lz*0.015)-lx;d=Math.min(d,tibRR(lx,lz,300,-10,50,128,30));
  for(const[ix,iz,ir]of BRU_ISL){const di=ir-Math.hypot(lx-ix,lz-iz);if(di>0)d=Math.max(d,di);}return d;}
function bruWD(lx,lz){return Math.min(bruArmD(lx,lz),bruSeaD(lx,lz));}   // distancia al agua (negativa dentro)
function bruPolyD(lx,lz){const P=BRU_POLY;let inside=false,m=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];
  if((a[1]>lz)!==(b[1]>lz)&&lx<(b[0]-a[0])*(lz-a[1])/(b[1]-a[1])+a[0])inside=!inside;const t=bruSegT(lx,lz,a,b);m=Math.min(m,Math.hypot(lx-(a[0]+(b[0]-a[0])*t),lz-(a[1]+(b[1]-a[1])*t)));}
  return inside?-m:m;}
function bruIn(lx,lz,w){return bruPolyD(lx,lz)<0&&bruWD(lx,lz)>(w||8);}
function bruRaw(lx,lz){
  // la llanura de alrededor, casi plana, que sube un poco hacia el oeste; la ciudad, en una loma baja entre los dos brazos
  const b=5.5+0.012*Math.max(0,-lx-150)+(fbm(lx*0.01+2.3,lz*0.01-4.1)-0.45)*3,dc=bruPolyD(lx,lz),tg=lerp(b,9.5,tibSS(Math.min(1,Math.max(0,-dc/30)))),wd=bruWD(lx,lz);
  if(wd<0)return lerp(0.9,-4.5,tibSS(Math.min(1,-wd/5)));
  return lerp(1.4,tg,tibSS(Math.min(1,wd/45)));}
function bruShape(lx,lz){let h=bruRaw(lx,lz);const C=BRU_C;
  for(const[cx,cz,hx,hz]of[[C.fo[0],C.fo[1],C.fo[2],C.fo[3]],[C.te[0],C.te[1],9,14],[C.dom[0],C.dom[1],14,12]]){const d=tibRR(lx,lz,cx,cz,hx,hz,3);if(d<8)h=lerp(bruRaw(cx,cz),h,tibSS(Math.max(0,d)/8));}
  return h;}
if(BRU80.on){const f=sqm0;SQM['apulia']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='apulia'||MODE!=='roma')return r;const I=bruInit();if(!I)return r;const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));
  if(m>=575)return r;const v=bruShape(lx,lz);return m>515?lerp(v,r,tibSS((m-515)/60)):v;};}
// colores: tierra pisada dentro de la muralla (también después de los biomas de 222, que repintan el suelo)
const BRU_EAR=new THREE.Color('#b8a27a');
function bruCol(lx,lz,h,c){if(h<0.5)return;const d=bruPolyD(lx,lz);if(d<8)c.lerp(BRU_EAR,0.7*(1-tibSS(Math.max(0,d)/8)));}
function bruPre(){if(!BRU80.on||MODE!=='roma')return;const I=bruInit();if(!I)return;try{
  if(I.town)I.pads=I.pads.filter(p=>p!==I.town);
  I.town={x:I.x+BRU_C.fo[0],z:I.z+BRU_C.fo[1],r:40,h:bruRaw(BRU_C.fo[0],BRU_C.fo[1]),house:true};
  if(I.arrive)I.arrive.h=Math.max(1.6,bruShape(I.arrive.x-I.x,I.arrive.z-I.z));
  I.tint=(x,z,h,c)=>bruCol(x-I.x,z-I.z,h,c);
  GR_URB.push([I.x-256,I.z-215,I.x+190,I.z+200]);}catch(e){BRU80.err='pre: '+String(e.message||e).slice(0,80);}}
if(BRU80.on&&typeof defineRomaDests==='function'){const f=defineRomaDests;defineRomaDests=function(){const r=f.apply(this,arguments);bruPre();return r;};}
if(BRU80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='apulia'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z,h=P.getY(i);if(h<0.5||lx<-270||lx>200||lz<-230||lz>215)continue;
    c.setRGB(A.getX(i),A.getY(i),A.getZ(i));bruCol(lx,lz,h,c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){BRU80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
// los caminos de tierra que salen de las puertas del mapa siguen los tres caminos de verdad y entran por la puerta de la muralla
const BRU_ROUTES={lucania:[[-262,0],[-549,0]],tarentum:[[-262,0],[-330,0],[-420,-60],[-549,-201]],samnium:[[-262,0],[-330,0],[-420,60],[-549,201]]};
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!BRU80.on||!I||I.id!=='apulia'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in BRU_ROUTES){const q=BRU_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>40)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(Math.max(1.6,bruShape(p[0]-I.x,p[1]-I.z)));}};}
// el mapa fiel viejo (dos espigones y una columna posterior) ya no hace falta
if(BRU80.on&&typeof MF!=='undefined'&&MF.apulia)MF.apulia.build=function(){};

function bruSt(I,id,name,gr,text,lx,lz,src){try{if(bruWD(lx,lz)<5){const b=bruBank(lx,lz,6);lx=b[0];lz=b[1];}mfStele(id,name,gr,text,lx,lz,I,src);BRU80.steles++;if(terrainH(I.x+lx,I.z+lz)<1)BRU80.wet.push(id);}catch(e){BRU80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function bruRes(I,lx,lz,w,d){BRU80.res.push({x:I.x+lx,z:I.z+lz,w,d,a:0,reserve:true,noFlat:true});}
if(BRU80.on){const f=destTrees;destTrees=function(I,n,k){if(!I||I.id!=='apulia'||MODE!=='roma'||!BRU80.res.length)return f.apply(this,arguments);const n0=footprints.length;footprints.push(...BRU80.res);
  try{return f.apply(this,arguments);}finally{footprints.splice(n0,BRU80.res.length);}};}
// el borde de tierra más cercano a un punto del agua, yendo hacia el centro de la ciudad
function bruBank(lx,lz,m){const cx=-40,cz=0,L=Math.hypot(cx-lx,cz-lz),ux=(cx-lx)/L,uz=(cz-lz)/L;for(let t=0;t<200;t++){const x=lx+ux*t,z=lz+uz*t;if(bruWD(x,z)>(m||3))return[x,z,ux,uz];}return[lx,lz,ux,uz];}
// un tramo de calle solo donde hay ciudad seca
function bruStreet(B,I,a,b,w){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/3);let run=null;
  for(let k=0;k<=n;k++){const x=lerp(a[0],b[0],k/n),z=lerp(a[1],b[1],k/n),ok=bruIn(x,z,7);if(ok){if(!run)run=[[x,z],[x,z]];else run[1]=[x,z];}
    if((!ok||k===n)&&run){if(Math.hypot(run[1][0]-run[0][0],run[1][1]-run[0][1])>10)praRoad(B,I,run,w);run=null;}}}

function bru80(I){if(!BRU80.on||BRU80.built||!I||I.id!=='apulia'||MODE!=='roma')return;BRU80.built=true;BRU80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,C=BRU_C,G=(lx,lz)=>terrainH(X(lx),Z(lz));const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh,tombs:OST80.tombs};
  let seed=868080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={lucania:[-549,0],tarentum:[-549,-201],samnium:[-549,201]};
  try{const E=edgeSlots('apulia');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  // --- los tres caminos: la Vía Apia desde Tarento, el de Lucania y el de las mulas (Canusio y Benevento)
  praRoad(B,I,[[C.gate[0]-6,0],[-330,0],[S.lucania[0],S.lucania[1]]],5);praRoad(B,I,[[-330,0],[-420,-60],[S.tarentum[0],S.tarentum[1]]],5);praRoad(B,I,[[-330,0],[-420,60],[S.samnium[0],S.samnium[1]]],4);
  for(const p of I.pads)if(p.road){const lx=p.x-I.x,lz=p.z-I.z;if(lx>-560)ostOcc(lx,lz,8,8);}
  // --- las calles: la Vía Apia sigue dentro de la ciudad hasta el agua; calles en cuadrícula
  praRoad(B,I,[[C.gate[0]+2,0],[C.tip[0]-4,-6]],6);
  for(const z of[-140,-92,-46,46,94,140])bruStreet(B,I,[-250,z],[190,z],4);
  for(let x=-210;x<=150;x+=40)bruStreet(B,I,[x,-215],[x,200],4);
  // --- la muralla por el lado de tierra, con la puerta de la Vía Apia
  ostWalls(B,I,[[-194,-212],[-250,-190],[-254,-60],[-254,60],[-250,186],[-170,188]],[{x:C.gate[0],z:C.gate[1]}]);
  for(let z=-210;z<=190;z+=6)ostOcc(-252,z,8,6);
  // --- el foro: el suelo enlosado, pórticos a los lados, el templo al fondo y unos puestos
  {const[fx,fz,hx,hz]=C.fo,y=bruRaw(fx,fz);B.bx('pave',X(fx),y+0.08,Z(fz),hx*2,0.16,hz*2);ostOcc(fx,fz,hx*2+2,hz*2+2);
   for(const s of[-1,1]){const px=fx+s*(hx-3);B.bx('pla',X(px+s*3),y+3,Z(fz),1,6,hz*2-4);addSeg(X(px+s*3),Z(fz-hz+2),X(px+s*3),Z(fz+hz-2),0.6);B.bx('tile',X(px+s*0.5),y+6.2,Z(fz),6.5,0.4,hz*2-4);
     for(let i=0;i<8;i++)try{addColumn(X(px-s*1.5),y,Z(fz-hz+3+i*(hz*2-6)/7),0.3,5.8,0,'doric');}catch(e){}}
   for(let i=0;i<4;i++){const sx=X(fx-12+i*8),sz=Z(fz+8);B.bx('wood',sx,y+0.9,sz,4,0.15,2);for(const dx of[-1.7,1.7])B.bx('wood',sx+dx,y+0.45,sz,0.15,0.9,1.8);B.bx('canvas',sx,y+2.6,sz-0.9,4.4,0.12,1.4);
     for(const dx of[-1.9,1.9])B.bx('wood',sx+dx,y+1.3,sz-0.9,0.12,2.6,0.12);for(let k=0;k<3;k++)B.bx(k%2?'field':'brz',sx-1.2+k*1.2,y+1.2,sz,0.9,0.5,0.9);addBox(sx,sz,4,2,0);}}
  {const[tx,tz]=C.te;try{romanTemple({x:X(tx),z:Z(tz),rot:0,W:13,L:22,pod:3,colD:0.85,colH:8,nW:4,deep:2,name:'Templo del foro de Brundisium'});}catch(e){BRU80.err='templo: '+String(e.message||e).slice(0,80);}footprints.push({x:X(tx),z:Z(tz),r:13});ostOcc(tx,tz,26,30);}
  // --- una casa rica con sus baños (como la de San Pietro degli Schiavoni)
  {const[dx,dz]=C.dom;ostDomus(B,I,dx,dz,24,20,false);ostOcc(dx,dz,26,22);const y=bruRaw(dx,dz);B.cy('brk',X(dx+16),y+2.4,Z(dz),3.4,4.8);B.co('tile',X(dx+16),y+5.6,Z(dz),3.8,1.8);addCirc(X(dx+16),Z(dz),3.5);ostOcc(dx+16,dz,8,8);}
  // --- el taller de espejos de bronce: la tienda abierta y los discos pulidos sobre la mesa
  {const[sx,sz]=C.sp;ostInsula(B,I,sx,sz,14,10,1,true,false);ostOcc(sx,sz,16,12);const y=G(sx,sz+7);B.bx('wood',X(sx),y+0.9,Z(sz+7),5,0.15,1.6);for(const d of[-2.2,2.2])B.bx('wood',X(sx+d),y+0.45,Z(sz+7),0.15,0.9,1.4);
   for(let k=0;k<5;k++)B.cy('brz',X(sx-2+k),y+1.02,Z(sz+7),0.36,0.06);for(let k=0;k<3;k++)B.bx('brz',X(sx-1.5+k*1.5),y+1.5,Z(sz+7.7),0.7,0.9,0.06);addBox(X(sx),Z(sz+7),5,1.6,0);}
  // --- el final de la Vía Apia: un mojón de piedra al borde del agua y la escalera al muelle
  {const[tx,tz]=C.tip,y=G(tx-6,tz+4);B.bx('mar',X(tx-6),y+0.5,Z(tz+4),1.6,1,1.6);B.cy('mar',X(tx-6),y+2.2,Z(tz+4),0.5,2.6);B.bx('dark',X(tx-5.45),y+2.4,Z(tz+4),0.02,0.9,0.7);addCirc(X(tx-6),Z(tz+4),1);}
  // --- los muelles: piedra a lo largo de las dos orillas de la ciudad, con bolardos
  for(const A of BRU_ARMS)for(let i=0;i<A.p.length-1;i++){const a=A.p[i],b=A.p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,ry=Math.atan2(ux,uz);
    for(let t=4;t<L;t+=8){const px=a[0]+ux*t,pz=a[1]+uz*t,r=lerp(A.r[i],A.r[i+1],t/L);let nx=-uz,nz=ux;if(nx*(-40-px)+nz*(0-pz)<0){nx=-nx;nz=-nz;}
      const qx=px+nx*(r+1.2),qz=pz+nz*(r+1.2);if(bruPolyD(qx,qz)>14||qx>196)continue;B.bx('quay',X(qx),-0.1,Z(qz),5.6,3.6,8.3,ry);if(((t/8)|0)%2)B.cy('dark',X(qx+nx*0.8),1.95,Z(qz+nz*0.8),0.22,0.6);ostOcc(qx,qz,8,8);}}
  // --- los almacenes junto al agua
  for(const[ax,az,w,d]of[[150,-104,0,0],[70,-150,0,0],[-20,-178,0,0],[110,98,0,0],[20,160,0,0]]){const[bx,bz,ux,uz]=bruBank(ax,az,4),cx=bx+ux*9,cz=bz+uz*9,W=Math.abs(ux)>Math.abs(uz)?12:24,D=Math.abs(ux)>Math.abs(uz)?24:12;
    let ok=true;for(const[sx,sz]of[[-1,-1],[1,-1],[-1,1],[1,1]])if(bruWD(cx+sx*W/2,cz+sz*D/2)<3)ok=false;if(!ok||!ostFree(cx,cz,W,D,1))continue;ostInsula(B,I,cx,cz,W,D,1,false,false);ostOcc(cx,cz,W,D);}
  // --- barcos: en los dos brazos, en el canal y en el puerto exterior; barcas junto a los muelles
  try{makeShip(X(92),Z(-128),2.3);makeShip(X(92),Z(118),0.7);makeShip(X(262),Z(-14),Math.PI/2);makeShip(X(300),Z(70),0.2);makeShip(X(-20),Z(-196),1.9);}catch(e){BRU80.err='barcos: '+String(e.message||e).slice(0,80);}
  for(const[bx,bz,ry]of[[150,-70,2.4],[30,-160,2.0],[140,60,0.8],[-30,174,1.2],[-120,-218,1.7]])ostBarge(B,X(bx),Z(bz),0,ry);
  // --- los viveros de ostras: hileras de estacas en el agua del brazo sur
  for(let i=0;i<5;i++)for(let k=0;k<9;k++){const t=k/8,lx=lerp(-60,-140,t),lz=lerp(186,204,t)+(i-2)*3.2;if(bruArmD(lx,lz)>-2)continue;B.cy('wood',X(lx),0.1,Z(lz),0.12,2.6);}
  for(let k=0;k<6;k++){const lx=-70-k*14,lz=lerp(186,204,k/6);B.bx('wood',X(lx),0.9,Z(lz),12,0.12,0.3,0.2);}
  // --- las tumbas del camino, fuera de la puerta
  for(let i=0;i<8;i++){const lx=-272-i*13;for(const s of[-1,1])if((i+(s>0?1:0))%2===0||i<3)ostTomb(B,I,lx,s*11,(i+(s>0?1:2))%3,s>0?-1:1);}
  for(let i=0;i<5;i++){const t=(i+0.5)/5,lx=lerp(-336,-414,t),lz=lerp(-6,-58,t);ostTomb(B,I,lx+8,lz+8,i%3,1);}
  bruRes(I,-330,0,170,40);
  // --- los rebaños: en las llanuras de fuera, al sur y al norte
  try{for(const[fx,fz,n]of[[-420,230,16],[-380,-300,10]]){const fl=grp(X(fx),G(fx,fz),Z(fz),0);for(let i=0;i<n;i++)sheep(fl,rr(-14,14),rr(-10,10));}}catch(e){}
  // --- las casas: manzanas entre las calles de la ciudad
  for(let gx=-244;gx<=180;gx+=15)for(let gz=-205;gz<=190;gz+=14)for(const sc of[1,0.7]){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=(11+rnd()*4)*sc,d=(10+rnd()*4)*sc;if(sc===1&&rnd()<0.1)break;
    let ok=true;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])if(!bruIn(lx+a*w/2,lz+b*d/2,6)){ok=false;break;}if(!ok)continue;if(!ostFree(lx,lz,w,d,2))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
    if(rnd()<0.35)ostDomus(B,I,lx,lz,w,d,rnd()<0.35);else ostInsula(B,I,lx,lz,w,d,rnd()<0.5?2:1,ostRoadD(lx,lz)<8,rnd()<0.2);ostOcc(lx,lz,w,d);BRU80.lots++;break;}
  bruRes(I,-30,-10,450,430);bruRes(I,330,-10,160,300);
  B.flush();
  BRU80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;OST80.tombs=c0.tombs;
  try{romaArrive(I,'Brundisium');}catch(e){}
  {const[bx,bz,ux,uz]=bruBank(124,-96,3);NPC_POS.pactumeio=[X(bx+ux*2),Z(bz+uz*2),Math.atan2(-ux,-uz)];}
  try{romaVillagers(I,X(-40),Z(14),6,['Mañana zarpa una nave a Dirraquio, si el viento lo permite.','Mis ovejas pasan el verano en los montes del Samnio y el invierno aquí.','Ennio era de por aquí cerca, de Rudias: hablaba tres lenguas y decía que tenía tres corazones.','Aquí desembarcan todos los que vuelven de Grecia contando maravillas.','Dicen que el vino de Campania ha subido mucho desde lo del Vesubio.']);}catch(e){}
  bru80Steles(I);}

function bru80Steles(I){
  bruSt(I,'brundisium','El puerto de Brundisium','BRVNDISIVM','Brundisium tiene uno de los mejores puertos de Italia: una sola boca y, dentro, un brazo de mar que se abre en dos, como la cornamenta de un ciervo. Por eso, dice Estrabón, se llama así: en la lengua de los mesapios, «brentíon» quiere decir «cabeza de ciervo». La ciudad ocupa la lengua de tierra entre los dos brazos, y los barcos atracan casi a la puerta de las casas.',150,-56,I,R_(['Estrabón VI 3, 6'],[],['El puerto está reducido y simplificado; las islas de la boca, más cerca.']));
  bruSt(I,'fin_apia','El final de la Vía Apia','VIA APPIA','Aquí, junto al agua, termina la Vía Apia. El censor Apio Claudio la abrió en el 312 a.C. de Roma a Capua, y después se alargó por Benevento y Tarento hasta este puerto. Desde Benevento hay otro camino más corto, solo para mulas, por Canusio y Egnacia: el que hizo Horacio en el 37 a.C. Su poema del viaje termina así: «Brundisium es el final de un largo camino y de un largo papel».',170,6,I,R_(['Livio IX 29, 6','Estrabón VI 3, 7','Horacio, Sátiras I 5, 104'],[],['Nota de hoy: las dos grandes columnas que se ven sobre el puerto de Brindisi se levantaron más tarde, quizá en el siglo II o después; por eso aquí no están.']));
  bruSt(I,'virgilio_muerte','Aquí murió Virgilio','VERGILIVS','En el 19 a.C., Virgilio viajó a Grecia para pasar tres años puliendo la Eneida. En Atenas se encontró con Augusto, que volvía de Oriente, y decidió regresar con él. Enfermó por el camino, desembarcó aquí y murió a los pocos días, el 21 de septiembre. Había pedido que quemaran la Eneida, porque no estaba terminada; Augusto no lo permitió y mandó publicarla. Lo enterraron en Neápolis.',60,-128,I,R_(['Donato, Vida de Virgilio 35-39'],[]));
  bruSt(I,'calabria','Calabria, el talón de Italia','CALABRIA','En tu época, Calabria no es la punta de Italia sino el talón: la península de los mesapios, con Brundisium, Tarento e Hidrunte. La punta es el Brucio. En Rudias, no lejos de aquí, nació el poeta Ennio, el padre de la poesía latina, que decía tener tres corazones porque sabía hablar griego, osco y latín.',-340,120,I,R_(['Gelio XVII 17, 1','Estrabón VI 3, 5','Plinio III 99-102'],[]));
  bruSt(I,'bru_pacuvio','Pacuvio, poeta y pintor','PACVVIVS','Aquí nació Marco Pacuvio, sobrino de Ennio, hacia el 220 a.C. Escribió tragedias en latín sobre los héroes griegos y además fue pintor: hizo una pintura en el templo de Hércules del Foro Boario, en Roma. Ya muy viejo se fue a vivir a Tarento, y allí lo visitó el joven Accio, que le leyó una tragedia suya. Pacuvio le dijo que era sonora y grandiosa, pero algo dura y áspera, como la fruta que aún no ha madurado.',-104,-34,I,R_(['Plinio XXXV 19','Gelio XIII 2'],[]));
  bruSt(I,'bru_colonia','Una colonia latina','COLONIA','Roma envió colonos latinos a Brundisium en el 244 a.C., para vigilar el paso a Grecia. Cuando Sila desembarcó aquí en el 83 a.C., al volver de Oriente, los brundisinos le abrieron las puertas, y él les concedió en agradecimiento no pagar ciertos impuestos, algo que todavía conservan. Hoy sus habitantes son ciudadanos romanos.',-104,-6,I,R_(['Veleyo Patérculo I 14, 8','Apiano, Guerras civiles I 79'],[]));
  bruSt(I,'bru_pompeyo','El canal de la boca','FAVCES PORTVS','En el 49 a.C., al empezar la guerra civil, Pompeyo se encerró aquí con sus tropas para cruzar a Grecia. César llegó detrás e intentó cerrar la boca del puerto: echó tierra desde las dos orillas para hacer diques y, donde el agua era profunda, ancló balsas de unos nueve metros de lado cubiertas de tierra. Antes de que terminara, Pompeyo salió de noche con sus barcos por el paso que aún quedaba abierto.',222,-40,I,R_(['César, Guerra civil I 25-28','Plutarco, Pompeyo 62'],[],['El canal y las orillas, aproximados.']));
  bruSt(I,'bru_paz','La paz de Brundisium','PAX','En el 40 a.C., Marco Antonio y Octaviano, que estaban a punto de enfrentarse, firmaron aquí un acuerdo: se repartieron el mundo romano, Oriente para Antonio y Occidente para Octaviano, y Antonio se casó con Octavia, la hermana de Octaviano. En Roma se celebró como el final de las guerras.',-30,-30,I,R_(['Apiano, Guerras civiles V 64-65','Plutarco, Antonio 31','Dion Casio XLVIII 28-31'],[]));
  bruSt(I,'bru_ciceron','El regreso de Cicerón','CICERO','Cicerón, desterrado de Roma, volvió de Grecia y desembarcó aquí el 5 de agosto del 57 a.C. Era el cumpleaños de la colonia y también el de su hija Tulia, que lo estaba esperando. Los brundisinos lo recibieron con fiestas, y por todo el camino hasta Roma la gente salía a saludarlo.',78,120,I,R_(['Cicerón, Cartas a Ático IV 1, 4'],[]));
  bruSt(I,'bru_agripina','Agripina y las cenizas de Germánico','AGRIPPINA','Hace sesenta años, a comienzos del año 20, desembarcó aquí Agripina con las cenizas de su marido Germánico, el general más querido de Roma, que había muerto en Siria. Tácito cuenta que el puerto, las murallas y hasta los tejados estaban llenos de gente en silencio, y que cuando bajó del barco con la urna en las manos y sus dos hijos al lado, todos lloraron con ella.',150,36,I,R_(['Tácito, Anales III 1'],[]));
  bruSt(I,'bru_espejos','Los espejos de Brundisium','SPECVLA','Los antiguos decían que los mejores espejos eran los de Brundisium, de bronce mezclado con estaño y pulidos hasta brillar. Plinio el Viejo cuenta que después se pusieron de moda los de plata. Un espejo así no refleja tan claro como el cristal de hoy: hay que pulirlo de vez en cuando para que no se empañe.',-4,34,I,R_(['Plinio XXXIII 130'],[]));
  bruSt(I,'bru_ostras','Ostras de Brundisium','OSTREA','Las ostras de Brundisium son famosas. Plinio cuenta que se llevan a los lagos de la Campania para engordarlas, y que allí guardan su propio sabor y toman además el de las ostras del lago Lucrino. Estas estacas en el agua son para criarlas.',-96,168,I,R_(['Plinio XXXII 61'],[],['Cómo eran los viveros de aquí no se sabe; las estacas son una suposición.']));
  bruSt(I,'bru_dirraquio','A Grecia en un día','DYRRACHIVM','Desde aquí se cruza el Adriático hasta Dirraquio o Apolonia, en la costa de Iliria, en un día y una noche con buen viento. Allí empieza la Vía Egnatia, que atraviesa Macedonia hasta Tesalónica, en el mar Egeo. Por eso todo el que va a Grecia o a Oriente pasa por aquí: gobernadores, soldados, estudiantes y mercaderes.',290,-178,I,R_(['Estrabón VI 3, 8 y VII 7, 4','Plinio III 101'],[]));
  bruSt(I,'bru_mesapios','Los mesapios','MESSAPII','Antes de los romanos, esta tierra era de los mesapios, un pueblo que escribía su lengua con letras parecidas a las griegas; todavía se leen sus inscripciones en las tumbas antiguas. Heródoto dice que descendían de cretenses, y Estrabón cuenta que Brundisium la fundaron unos cretenses llegados de Cnosos con Teseo.',-300,-40,I,R_(['Estrabón VI 3, 6','Heródoto VII 170'],[]));
  bruSt(I,'bru_lana','Los rebaños','OVES','Apulia y Calabria son tierras de ovejas. En verano los pastores suben los rebaños a los montes, donde hay hierba fresca, y en invierno los bajan a estas llanuras por cañadas larguísimas. El escritor Varrón, que tenía rebaños, los hacía invernar en Apulia y veranear en los montes de Reate. La lana de Tarento y de Canusio es de las más finas de Italia.',-400,200,I,R_(['Varrón, Agricultura II 1, 16 y II 2, 9','Plinio VIII 190'],[]));
  bruSt(I,'bru_casa','Una casa con baños','DOMVS','Las casas ricas de Brundisium tienen patio, suelos de mosaico y a veces sus propios baños, con una sala caliente bajo una cúpula. Nota de hoy: bajo el Teatro Verdi de Brindisi, que se construyó sobre pilares para dejarlas a la vista, están las excavaciones de San Pietro degli Schiavoni: una calle romana, casas y unas termas.',48,40,I,R_([],['Área arqueológica de San Pietro degli Schiavoni (Brindisi)']));
  bruSt(I,'bru_islas','Las islas de la boca','INSVLAE','Delante del puerto hay islas que lo protegen del mar abierto. En la guerra civil, en el 48 a.C., Libón, un almirante de Pompeyo, ocupó la mayor para cerrar el puerto, pero tuvo que marcharse porque en la isla no había agua y Marco Antonio vigilaba la costa para que sus marineros no pudieran cogerla.',330,-158,I,R_(['César, Guerra civil III 23-24'],[],['Las islas están más cerca de lo que están en realidad.']));
  bruSt(I,'bru_tumbas','Las tumbas del camino','SEPVLCRA','Como en todas las ciudades romanas, los muertos se entierran fuera de la muralla, junto a los caminos. En Brundisium se han encontrado cientos de lápidas, muchas de marineros, libertos y comerciantes llegados de Grecia y de Oriente. Algunas tienen versos que piden al caminante que se pare a leer.',-300,24,I,R_(['Inscripciones de Brundisium (CIL IX)'],[]));
  bruSt(I,'bru_foro','El foro','FORVM','Aquí está el foro de Brundisium, con sus pórticos, sus tiendas y su templo, donde se reúnen los magistrados de la ciudad, los duunviros. Nota de hoy: de la Brundisium romana se sabe poco, porque la ciudad moderna está encima.',-60,4,I,R_([],[],['El sitio del foro y la forma del templo son una reconstrucción.']));}

// ---------------------------------------------------------------- cuatro personajes inventados
const BRU_NPC={
 esp:{at:['bru_espejos','bru_foro'],dx:4,dz:3,ic:'🪞',name:'Dama, broncista',sub:'hace espejos de bronce',look:{short:true,noHimation:true,chiton:'#8a7a62',hair:'#3a2a1e',beard:true},
  hi:'«Mírate en este. ¿Ves? Ni una raya. Diez días de pulir».',
  t:[['¿Cómo se hace un espejo?','Se funde el bronce con mucho estaño, que lo vuelve blanco y brillante. Se cuela un disco, se lima y luego se pule y se pule con arenas cada vez más finas. Por detrás se le pone un mango o una tapa con adornos.'],
     ['¿Se venden bien?','Antes, mucho: «espejos de Brundisium» decían en toda Italia. Ahora las señoras ricas los quieren de plata. Yo sigo haciéndolos de bronce para quien no puede pagar la plata, que es casi todo el mundo.']],src:'Plinio XXXIII 130. Nombre inventado.'},
 est:{at:['fin_apia','brundisium'],dx:-4,dz:4,ic:'📜',name:'Lucio, estudiante',sub:'espera barco para ir a Atenas',look:{chiton:'#efe6d4',himation:'#9a8a6a',hair:'#4a3626'},
  hi:'«Voy a Atenas, a estudiar filosofía. Mi padre dice que un año allí vale por diez en casa».',
  t:[['¿Por qué estudiar en Atenas?','Porque allí están las escuelas de los filósofos y los mejores maestros de retórica. El hijo de Cicerón estudió allí, y también el poeta Horacio. Y se aprende griego de verdad, no el de los libros.'],
     ['¿Cuánto tardarás en llegar?','Un día de mar hasta Dirraquio, si el viento ayuda, y luego unas dos semanas por la Vía Egnatia y los caminos de Grecia. Llevo mi manta, comida y cartas de presentación para un maestro.']],src:'Cicerón, Sobre los deberes I 1; Horacio, Epístolas II 2, 43-45. Nombre inventado.'},
 pas:{at:['bru_lana','calabria'],dx:5,dz:-3,ic:'🐑',name:'Dasio, pastor',sub:'baja el rebaño a la llanura',look:{short:true,noHimation:true,chiton:'#a89878',hair:'#2f241a',beard:true},
  hi:'«Llegamos de los montes la semana pasada. Aquí, en invierno, la hierba no se hiela».',
  t:[['¿Siempre viajáis con las ovejas?','Dos veces al año: en primavera a los montes y en otoño a la llanura, por las cañadas. Antes de salir, el dueño declara el rebaño al recaudador y paga por los pastos; si no, te quitan las ovejas.'],
     ['¿Tu nombre es romano?','Dasio es un nombre de los mesapios, de mi abuelo y del abuelo de mi abuelo. En casa todavía decimos alguna palabra en la lengua vieja, pero ya casi nadie la escribe.']],src:'Varrón, Agricultura II 1, 16. Nombre inventado (Dasio es un nombre mesapio).'},
 ost:{at:['bru_ostras','bru_ciceron'],dx:-5,dz:-3,ic:'🦪',name:'Prima, vendedora de ostras',sub:'vende las ostras del brazo sur',look:{female:true,chiton:'#c8b898',himation:'#5a6a7a',hair:'#3b2a1d',veil:true},
  hi:'«¡Ostras de Brundisium, las mejores! Recién sacadas esta mañana».',
  t:[['¿Cómo las criáis?','Se pegan a las estacas y a las cuerdas que ponemos en el agua tranquila del puerto. Las sacamos con barca. Las mejores las mandan vivas a Campania, en el agua, para que engorden en los lagos.'],
     ['¿Quién las compra?','Aquí, los marineros y los viajeros que esperan barco. Las de Campania acaban en los banquetes de los ricos de Bayas y de Roma, que pagan lo que sea por ellas.']],src:'Plinio XXXII 61. Nombre inventado.'}};
const BRU_P={};
QJ.h.bru=function(arg){const D=BRU_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['bru80',()=>{if(!BRU80.on||!qjRO()||HJ_OFF)return;for(const k in BRU_NPC){const D=BRU_NPC[k];if(BRU_P[k])continue;BRU_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:bru:'+k,D.name,D.sub);if(BRU_P[k])BRU80.npc++;}}]);

function bru80Report(){if(!BRU80.on)return 'Brundisium del 80: apagada (?bru80=0)';if(MODE!=='roma')return 'Brundisium del 80: solo en el modo Roma';
  return 'Brundisium del 80: '+(BRU80.built?'construida':'sin construir')+' · '+BRU80.lots+' casas · '+BRU80.steles+' estelas · '+BRU80.npc+'/4 personajes · '+BRU80.mesh+' mallas'+(BRU80.wet.length?' · en el agua: '+BRU80.wet.join(','):'')+(BRU80.err?' · error: '+BRU80.err:'');}
