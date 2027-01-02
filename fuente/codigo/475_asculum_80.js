// ============================================================ ASCULUM EN EL AÑO 80 d.C. (21/12)  ·  ?asc80=0 vuelve al mapa anterior
// El mapa de «Picenum · Asculum» tenía un río recto, un puente plano, un templo, un foro y casas. Ahora:
//  · la ciudad sobre su meseta de travertino, entre el Tronto (al norte) y el Castellano (al este), con los ríos hundidos entre
//    barrancos; la muralla de sillares, la puerta Gémina de dos arcos por donde entra la Vía Salaria;
//  · el puente de un solo arco sobre el Tronto (Solestà) y el de dos arcos sobre el Castellano;
//  · el foro con su templo corintio, las calles en cuadrícula y las casas; el anfiteatro;
//  · fuera, al sur: el teatro al pie de la colina de la Annunziata y la gran terraza con bóvedas; huertos de manzanos y olivares;
//  · al norte, pasado el puente: las canteras de travertino; al este, el camino de la costa.
// Licencias: la ciudad, reducida a la mitad más o menos; el anfiteatro, dentro de la muralla y más pequeño.
// Fuentes: Estrabón V 4, 2; Plinio III 110-111; Apiano, Guerras civiles I 38 y 47-48; Veleyo II 15 y 21; Gelio XV 4; Horacio,
//   Sátiras II 4, 70; Plinio XXXI 89 (la sal); glandes de plomo de Asculum (CIL I² 848-884); Comune di Ascoli Piceno, Ascoli romana.
const ASC80={on:!/[?&]asc80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null,res:[]};
const ASC_WALL=[[-205,-60],[-170,-100],[-60,-118],[80,-112],[175,-95],[212,-45],[212,35],[160,90],[120,100],[-40,105],[-170,80],[-205,30]];
const ASC_G={rom:[-205,-15],sol:[-30,-116.7],cec:[212,-5],sud:[-30,104.7]};
const ASC_C={fo:[40,14,32,14],tp:[-4,14],am:[-140,40,30,24],th:[-100,188],gr:[110,250,45,18],qu:[-140,-275,30,14],sp:[-30,-215],ep:[300,-5]};
const ASC_TR=[[-480,-55,29],[-380,-70,27],[-220,-150,24],[-60,-165,22],[100,-160,20],[240,-150,17],[400,-120,14],[480,-135,12]];
const ASC_CA=[[165,470,36],[170,350,32],[230,200,26],[250,60,22],[245,-60,19],[240,-150,17]];
const ASC_ROUTES={clitumno:[[-212,-15],[-300,-10],[-420,0],[-550,5]],atenas:[[-212,-15],[-300,-10],[-340,120],[-220,330],[0,440],[128,550]],
  samnium:[[-30,112],[-30,160],[-20,260],[-90,400],[-128,550]]};
function ascInit(){if(!ASC80.I)ASC80.I=ISLANDS.find(i=>i.id==='picenum');return ASC80.I;}
function ascPolyD(lx,lz){const P=ASC_WALL;let inside=false,m=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];
  if((a[1]>lz)!==(b[1]>lz)&&lx<(b[0]-a[0])*(lz-a[1])/(b[1]-a[1])+a[0])inside=!inside;const t=paeSegT(lx,lz,a,b);m=Math.min(m,Math.hypot(lx-(a[0]+(b[0]-a[0])*t),lz-(a[1]+(b[1]-a[1])*t)));}
  return inside?-m:m;}
function ascIn(lx,lz,w){return ascPolyD(lx,lz)<-(w||6);}
function ascT(lx,lz){return 42-0.015*lx;}
function ascRiv(lx,lz,P){let best=1e9,bh=0;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],t=paeSegT(lx,lz,a,b),d=Math.hypot(lx-a[0]-(b[0]-a[0])*t,lz-a[1]-(b[1]-a[1])*t);if(d<best){best=d;bh=lerp(a[2],b[2],t);}}return[best,bh];}
function ascFlat(v,lx,lz,cx,cz,hx,hz,h,bl){const d=tibRR(lx,lz,cx,cz,hx,hz,3);return d<bl?lerp(h,v,tibSS(Math.max(0,d)/bl)):v;}
function ascShape(lx,lz,r){let v=r;const C=ASC_C;
  // el monte de las canteras, al norte del Tronto, con su frente escalonado
  {const dq=Math.hypot(lx-C.qu[0],lz-(C.qu[1]-55));if(dq<110)v=Math.max(v,30+38*tibSS(1-dq/110));
   const[qx,qz,hx,hz]=C.qu;if(Math.abs(lx-qx)<hx&&lz<qz+hz&&lz>qz-hz-30){const k=Math.max(0,Math.min(4,Math.floor((qz+hz-lz)/7)));v=Math.min(v,32+6*k);}}
  // la meseta de la ciudad
  {const d=ascPolyD(lx,lz),t=ascT(lx,lz);if(d<=3)v=t;else if(d<45)v=lerp(t,v,tibSS((d-3)/42));}
  // el teatro y la terraza de la Annunziata
  v=ascFlat(v,lx,lz,C.th[0],C.th[1]-4,30,24,25,14);v=ascFlat(v,lx,lz,C.gr[0],C.gr[1],C.gr[2],C.gr[3],40,22);
  // las cabezas de los puentes
  v=ascFlat(v,lx,lz,C.sp[0],C.sp[1]-6,14,14,41.5,30);v=ascFlat(v,lx,lz,C.ep[0]+6,C.ep[1],14,14,39.5,30);
  // los ríos, hundidos entre barrancos
  for(const P of[ASC_TR,ASC_CA]){const[d,hb]=ascRiv(lx,lz,P);if(d<80)v=Math.min(v,d<7?hb:hb+1.5+(d-7)*0.85);}
  return v;}
if(ASC80.on){const f=sqm0;SQM['picenum']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='picenum'||MODE!=='roma')return r;const I=ascInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=550)return r;const v=ascShape(lx,lz,r);return m>490?lerp(v,r,tibSS((m-490)/60)):v;};}
const ASC_EAR=new THREE.Color('#bdb090');
function ascCol(lx,lz,h,c){const d=ascPolyD(lx,lz);if(d<6)c.lerp(ASC_EAR,0.6*(1-tibSS(Math.max(0,d)/6)));
  const[qx,qz,hx,hz]=ASC_C.qu;if(Math.abs(lx-qx)<hx+2&&lz<qz+hz+2&&lz>qz-hz-32)c.lerp(_c1.set('#e0d8c4'),0.8);}
function ascPre(){if(!ASC80.on||MODE!=='roma')return;const I=ascInit();if(!I)return;try{const C=ASC_C;
  I.pads=I.pads.filter(p=>p!==I.town);I.town={x:I.x+C.fo[0],z:I.z+C.fo[1],r:30,h:ascT(C.fo[0],C.fo[1]),house:true};
  I.tint=(x,z,h,c)=>ascCol(x-I.x,z-I.z,h,c);GR_URB.push([I.x-205,I.z-118,I.x+212,I.z+105]);}catch(e){ASC80.err='pre: '+String(e.message||e).slice(0,80);}}
if(ASC80.on&&typeof defineRomaDests==='function'){const f=defineRomaDests;defineRomaDests=function(){const r=f.apply(this,arguments);ascPre();return r;};}
if(ASC80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='picenum'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z,h=P.getY(i);if(lx<-215||lx>220||lz<-330||lz>110)continue;
    c.setRGB(A.getX(i),A.getY(i),A.getZ(i));ascCol(lx,lz,h,c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){ASC80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!ASC80.on||!I||I.id!=='picenum'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in ASC_ROUTES){const q=ASC_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
if(ASC80.on&&typeof MF!=='undefined'&&MF.picenum)MF.picenum.build=function(){};
Object.assign(OSTC,{trav:'#e3dccb',olv:OSTC.olv||'#6c7a4a',bark:OSTC.bark||'#5a4632',apple:'#b8432e',field:OSTC.field||'#b9a865',canvas:OSTC.canvas||'#cfc2a4',salt:OSTC.salt||'#f2efe6'});

function ascSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);ASC80.steles++;}catch(e){ASC80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function ascRes(I,lx,lz,w,d){ASC80.res.push({x:I.x+lx,z:I.z+lz,w,d,a:0,reserve:true,noFlat:true});}
if(ASC80.on){const f=destTrees;destTrees=function(I,n,k){if(!I||I.id!=='picenum'||MODE!=='roma'||!ASC80.res.length)return f.apply(this,arguments);const n0=footprints.length;footprints.push(...ASC80.res);
  try{return f.apply(this,arguments);}finally{footprints.splice(n0,ASC80.res.length);}};}
function ascStreet(B,I,a,b,w){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/3);let run=null;
  for(let k=0;k<=n;k++){const x=lerp(a[0],b[0],k/n),z=lerp(a[1],b[1],k/n),ok=ascIn(x,z,5)&&ostFree(x,z,1,1,1.5);if(ok){if(!run)run=[[x,z],[x,z]];else run[1]=[x,z];}
    if((!ok||k===n)&&run){if(Math.hypot(run[1][0]-run[0][0],run[1][1]-run[0][1])>10)praRoad(B,I,run,w);run=null;}}}
// un puente de piedra con arcos: macizo hasta el tablero salvo los huecos de los arcos (centros en s, radio R)
function ascBridge(B,I,a,b,y,arches,w){const ax=I.x+a[0],az=I.z+a[1],bx=I.x+b[0],bz=I.z+b[1],L=Math.hypot(bx-ax,bz-az),ux=(bx-ax)/L,uz=(bz-az)/L,ry=Math.atan2(ux,uz),mx=(ax+bx)/2,mz=(az+bz)/2;
  B.bx('trav',mx,y-0.6,mz,w,1.2,L,ry);for(const s of[-1,1]){B.bx('trav',mx-uz*s*(w/2-0.3),y+0.55,mz+ux*s*(w/2-0.3),0.6,1.1,L,ry);addSeg(ax-uz*s*(w/2-0.3),az+ux*s*(w/2-0.3),bx-uz*s*(w/2-0.3),bz+ux*s*(w/2-0.3),0.3);}
  addPlat(mx,mz,w,L,ry,y);
  for(let s=0.75;s<L;s+=1.5){const x=ax+ux*s,z=az+uz*s;let bot=terrainH(x,z)-1;for(const[c,R]of arches){const q=Math.abs(s-c);if(q<R)bot=Math.max(bot,y-1.2-R+Math.sqrt(R*R-q*q)*1.0+0.01);}
    const top=y-1.2;if(top-bot>0.2)B.bx('trav',x,(top+bot)/2,z,w-0.4,top-bot,1.55,ry);}}
// la muralla de sillares, con torres cuadradas; en cada puerta, un arco (dos en la Gémina)
function ascWalls(B,I){const P=ASC_WALL.concat([ASC_WALL[0]]),h=8,th=2.6,gap=6,gates=Object.entries(ASC_G);
  for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L,ry=Math.atan2(ux,uz),cuts=[];
    for(const[k,g]of gates){const t=(g[0]-a[0])*ux+(g[1]-a[1])*uz;if(t>0&&t<L&&ostSegD(g[0],g[1],a,b)<3)cuts.push([t,k]);}cuts.sort((p,q)=>p[0]-q[0]);
    const spans=[];let t0=0;for(const[c]of cuts){spans.push([t0,c-gap]);t0=c+gap;}spans.push([t0,L]);
    for(const[s0,s1]of spans){const n=Math.max(1,Math.ceil((s1-s0)/16));for(let k=0;k<n;k++){const p0=s0+(s1-s0)*k/n,p1=s0+(s1-s0)*(k+1)/n,ax=I.x+a[0]+ux*p0,az=I.z+a[1]+uz*p0,bx=I.x+a[0]+ux*p1,bz=I.z+a[1]+uz*p1,mx=(ax+bx)/2,mz=(az+bz)/2;
      const gy=Math.min(terrainH(ax,az),terrainH(bx,bz),terrainH(mx,mz));B.bx('trav',mx,gy+h/2-1.5,mz,th,h+3,p1-p0+0.2,ry);B.bx('trav',mx,gy+h+0.2,mz,th+0.4,0.4,p1-p0+0.2,ry);addSeg(ax,az,bx,bz,th/2);}}
    {const tx=I.x+a[0],tz=I.z+a[1],gy=terrainH(tx,tz);B.bx('trav',tx,gy+(h+3)/2-1.5,tz,6,h+6,6,ry);addBox(tx,tz,6,6,ry);ostOcc(a[0],a[1],8,8);}
    for(const[t,k]of cuts){const gx=a[0]+ux*t,gz=a[1]+uz*t,X=I.x+gx,Z=I.z+gz,gy=terrainH(X,Z);
      for(const s of[-1,1]){const tx=X+ux*s*(gap+3),tz=Z+uz*s*(gap+3);B.bx('trav',tx,gy+(h+4)/2-1.5,tz,6.5,h+7,6,ry);addBox(tx,tz,6.5,6,ry);}
      try{if(k==='rom'){for(const s of[-1,1])arch({x:X+ux*s*2.9,z:Z+uz*s*2.9,rot:ry+Math.PI/2,W:5.6,D:th+1.6,H:10});}else arch({x:X,z:Z,rot:ry+Math.PI/2,W:gap*2,D:th+1.4,H:10.5});}catch(e){B.bx('trav',X,gy+h,Z,th+1,2.6,gap*2,ry);}
      ostOcc(gx,gz,20,20);}}}

function asc80(I){if(!ASC80.on||ASC80.built||!I||I.id!=='picenum'||MODE!=='roma')return;ASC80.built=true;ASC80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,C=ASC_C,G=(lx,lz)=>terrainH(X(lx),Z(lz)),GT=ASC_G;const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh,tombs:OST80.tombs};
  let seed=475080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={clitumno:[-550,5],atenas:[128,550],samnium:[-128,550]};try{const E=edgeSlots('picenum');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  if(I.arrive)ostOcc(I.arrive.x-I.x,I.arrive.z-I.z,30,30);
  // --- los dos ríos
  try{riverRibbon(ASC_TR.map(p=>[X(p[0]),Z(p[1])]),14);}catch(e){ASC80.err='Tronto: '+String(e.message||e).slice(0,80);}
  try{riverRibbon(ASC_CA.map(p=>[X(p[0]),Z(p[1])]),9);}catch(e){ASC80.err='Castellano: '+String(e.message||e).slice(0,80);}
  // --- los puentes: el de Solestà (un arco) y el del Castellano (dos arcos)
  {const a=[GT.sol[0],GT.sol[1]-4],b=[C.sp[0],C.sp[1]],sr=ascRiv(-30,-164.6,ASC_TR);try{ascBridge(B,I,a,b,41.5,[[Math.abs(-164.6-a[1]),12.5]],7);}catch(e){ASC80.err='Solestà: '+String(e.message||e).slice(0,80);}ostOcc(-30,(a[1]+b[1])/2,12,Math.abs(b[1]-a[1]));}
  {const a=[GT.cec[0]+4,GT.cec[1]],b=[C.ep[0],C.ep[1]];try{ascBridge(B,I,a,b,39.8,[[241-a[0],6.6],[254.5-a[0],6.6]],7);}catch(e){ASC80.err='Cecco: '+String(e.message||e).slice(0,80);}ostOcc((a[0]+b[0])/2,-5,Math.abs(b[0]-a[0]),12);}
  // --- caminos: la Salaria por la puerta Gémina, el camino del sur, el de la costa y el de las canteras
  praRoad(B,I,ASC_ROUTES.clitumno.slice(0,-1).concat([S.clitumno]),5.5);praRoad(B,I,ASC_ROUTES.atenas.slice(1,-1).concat([S.atenas]),5);praRoad(B,I,ASC_ROUTES.samnium.slice(0,-1).concat([S.samnium]),4.5);
  praRoad(B,I,[[C.ep[0],C.ep[1]],[420,-20],[548,-40]],5);praRoad(B,I,[[C.sp[0],C.sp[1]],[-60,-240],[C.qu[0]+10,C.qu[1]+C.qu[3]+6]],4);
  // --- la muralla y las puertas
  ascWalls(B,I);
  // --- el decumano (la Salaria dentro de la ciudad) y el cardo
  praRoad(B,I,[[GT.rom[0]-6,GT.rom[1]],[0,-12],[GT.cec[0]+6,GT.cec[1]]],7);praRoad(B,I,[[-30,GT.sol[1]-6],[-30,GT.sud[1]+6]],6);
  // --- el foro, con pórticos y el templo corintio al fondo
  {const[fx,fz,hx,hz]=C.fo,y=ascT(fx,fz);B.bx('trav',X(fx),y+0.08,Z(fz),hx*2,0.16,hz*2);ostOcc(fx,fz,hx*2+2,hz*2+2);
   for(const s of[-1,1]){const pz=fz+s*(hz+2.5);for(let i=0;i<8;i++)try{addColumn(X(fx-hx+3+i*(hx*2-6)/7),y,Z(pz-s*1.2),0.32,6,0,'corinthian');}catch(e){}
     B.bx('tile',X(fx),y+6.3,Z(pz+s*0.6),hx*2,0.4,6);B.bx('pla',X(fx),y+3.2,Z(pz+s*3.2),hx*2,6.4,0.8);addSeg(X(fx-hx),Z(pz+s*3.2),X(fx+hx),Z(pz+s*3.2),0.5);ostOcc(fx,pz+s*1,hx*2+2,8);
     for(let i=0;i<7;i++)B.bx('dark',X(fx-hx+4+i*(hx*2-8)/6),y+1.2,Z(pz+s*2.78),1.8,2.4,0.06);}
   for(let i=0;i<3;i++){const bx=fx-16+i*16,bz=fz;B.bx('trav',X(bx),y+0.8,Z(bz),1.6,1.6,1.6);addBox(X(bx),Z(bz),1.6,1.6,0);try{statue(X(bx),y+1.6,Z(bz),-Math.PI/2,1,i===1?'bronze':'marble');}catch(e){}}
   for(let i=0;i<2;i++){const sx=X(fx+8+i*12),sz=Z(fz+7);B.bx('wood',sx,y+0.9,sz,3,0.15,1.6);B.bx('canvas',sx,y+2.6,sz,3.6,0.12,2.2);for(let k=0;k<4;k++)B.cy(i?'apple':'olv',sx-1.1+k*0.75,y+1.1,sz,0.3,0.25);addBox(sx,sz,3,1.6,0);}}
  {const[tx,tz]=C.tp;try{romanTemple({x:X(tx),z:Z(tz),rot:Math.PI/2,W:11,L:18,pod:3,colD:0.8,colH:7.5,nW:4,deep:2,podMat:typeof TRAV!=='undefined'?TRAV:undefined,name:'Templo del foro de Asculum'});}catch(e){ASC80.err='templo: '+String(e.message||e).slice(0,80);}footprints.push({x:X(tx),z:Z(tz),r:11});ostOcc(tx,tz,22,14);}
  // --- el anfiteatro
  {const[ax,az,rx,rz]=C.am;try{amphi(X(ax),Z(az),0,rx,rz,9,'Anfiteatro de Asculum');}catch(e){ASC80.err='anfiteatro: '+String(e.message||e).slice(0,80);}ostOcc(ax,az,rx*2+4,rz*2+4);}
  // --- las calles en cuadrícula y las casas
  for(const x of[-170,-130,-90,10,80,120,160,190])ascStreet(B,I,[x,-118],[x,105],4);
  for(const z of[-90,-60,-35,40,62,85])ascStreet(B,I,[-205,z],[212,z],4);
  for(let gx=-200;gx<=208;gx+=15)for(let gz=-114;gz<=100;gz+=14)for(const sc of[1,0.7]){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=(11+rnd()*4)*sc,d=(10+rnd()*4)*sc;if(sc===1&&rnd()<0.1)break;
    let ok=true;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])if(!ascIn(lx+a*w/2,lz+b*d/2,5)){ok=false;break;}if(!ok||!ostFree(lx,lz,w,d,2))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
    if(rnd()<0.35)ostDomus(B,I,lx,lz,w,d,ostRoadD(lx,lz)<8);else ostInsula(B,I,lx,lz,w,d,rnd()<0.3?2:1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);ASC80.lots++;break;}
  for(let gx=-198;gx<=208;gx+=11)for(let gz=-112;gz<=100;gz+=10){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=7+rnd()*3,d=7+rnd()*3;
    let ok=true;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])if(!ascIn(lx+a*w/2,lz+b*d/2,5)){ok=false;break;}if(!ok||!ostFree(lx,lz,w,d,1.6))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
    ostInsula(B,I,lx,lz,w,d,1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);ASC80.lots++;}
  // --- el teatro, al pie de la colina de la Annunziata, con la grada hacia el sur
  {const[tx,tz]=C.th;try{theatre({x:X(tx),z:Z(tz),rot:Math.PI,R0:8,R1:28,H:12,name:'Teatro de Asculum',noPlays:true});}catch(e){ASC80.err='teatro: '+String(e.message||e).slice(0,80);}footprints.push({x:X(tx),z:Z(tz),r:29});ostOcc(tx,tz+4,62,44);
   praRoad(B,I,[[-30,150],[tx+10,tz-30]],4);}
  // --- la gran terraza de la Annunziata, sostenida por bóvedas, con un pequeño templo arriba
  {const[gx,gz,hx,hz]=C.gr,front=gz-hz,top=40;let low=1e9;for(let i=-4;i<=4;i++)low=Math.min(low,G(gx+i*hx/4,front-4));
   B.bx('trav',X(gx),(top+low)/2-0.5,Z(front+1.2),hx*2,top-low+1,2.4);B.bx('trav',X(gx),top+0.5,Z(front+0.6),hx*2+1,1,3);addSeg(X(gx-hx),Z(front),X(gx+hx),Z(front),1.2);
   const n=12,sp=hx*2/n;for(let i=0;i<n;i++){const ox=gx-hx+sp*(i+0.5),oh=Math.min(8,top-low-2.5);if(oh<3)continue;B.bx('dark',X(ox),low+oh/2,Z(front-0.02),sp*0.62,oh,0.08);B.bx('dark',X(ox),low+oh+0.5,Z(front-0.02),sp*0.42,1,0.08);B.bx('dark',X(ox),low+oh+1.15,Z(front-0.02),sp*0.22,0.5,0.08);}
   for(const s of[-1,1])B.bx('trav',X(gx+s*hx),(top+low)/2-0.5,Z(gz),2.4,top-low+1,hz*2);
   try{romanTemple({x:X(gx),z:Z(gz+4),rot:0,W:9,L:14,pod:2,colD:0.6,colH:5,nW:4,deep:1,name:'Templete de la terraza'});}catch(e){}footprints.push({x:X(gx),z:Z(gz+4),r:9});
   ostOcc(gx,gz,hx*2+4,hz*2+10);praRoad(B,I,[[gx-hx-6,gz+hz],[gx-hx-30,gz+40],[-20,260]],3);}
  // --- huertos de manzanos junto a la puerta del sur y olivares en las colinas
  for(let gx=20;gx<=90;gx+=7)for(let gz=128;gz<=190;gz+=7){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2;if(!ostFree(lx,lz,3,3,0.5)||ostRoadD(lx,lz)<4)continue;const x=X(lx),z=Z(lz),y=terrainH(x,z);
    B.cy('bark',x,y+0.8,z,0.18,1.6);B.cy('olv',x,y+2.2,z,1.3,1.3);B.co('olv',x,y+3.1,z,1,0.8);if(rnd()<0.7)for(let k=0;k<3;k++)B.cy('apple',x+(rnd()-0.5)*2,y+1.7+rnd()*0.9,z+(rnd()-0.5)*2,0.12,0.2);addCirc(x,z,0.25);ostOcc(lx,lz,3,3);}
  ascRes(I,55,160,80,70);
  for(const[x0,x1,z0,z1]of[[-330,-160,130,300],[150,330,140,320],[-400,-250,-140,-30]])for(let gx=x0;gx<=x1;gx+=9)for(let gz=z0;gz<=z1;gz+=9){const lx=gx+(rnd()-0.5)*3,lz=gz+(rnd()-0.5)*3;
    if(rnd()<0.15||!ostFree(lx,lz,3,3,0.5)||ostRoadD(lx,lz)<4||ascRiv(lx,lz,ASC_TR)[0]<30||ascRiv(lx,lz,ASC_CA)[0]<30)continue;const x=X(lx),z=Z(lz),y=terrainH(x,z),s=0.9+rnd()*0.3;
    B.cy('bark',x,y+0.8*s,z,0.22*s,1.6*s);B.cy('olv',x,y+2.1*s,z,1.5*s,1.1*s);B.co('olv',x,y+3.1*s,z,1.2*s,1*s);addCirc(x,z,0.3);}
  ascRes(I,-245,215,180,180);ascRes(I,240,230,190,190);ascRes(I,-325,-85,160,120);
  // --- las canteras de travertino, al norte del Tronto
  {const[qx,qz,hx,hz]=C.qu;for(let k=0;k<5;k++){const lz=qz+hz-3.5-k*7;for(let i=0;i<6;i++){const lx=qx-hx+5+i*(hx*2-10)/5+(rnd()-0.5)*2,y=G(lx,lz+2);if(rnd()<0.6)B.bx('trav',X(lx),y+0.6,Z(lz+2),2.4,1.2,1.4,rnd()*0.3);}}
   for(let i=0;i<14;i++){const lx=qx-hx+4+rnd()*(hx*2-8),lz=qz+hz+3+rnd()*8,y=G(lx,lz),hh=0.8+rnd()*0.6;B.bx('trav',X(lx),y+hh/2,Z(lz),1.6+rnd(),hh,1+rnd()*0.6,rnd()*3);}
   {const lx=qx+hx-6,lz=qz+hz+6,y=G(lx,lz);B.bx('wood',X(lx),y+0.4,Z(lz),1.6,0.3,4);B.bx('trav',X(lx),y+1,Z(lz),1.4,0.9,2.4);try{const g=grp(X(lx),y,Z(lz+4.5),0);oxGeo(g,'#8a7a62');}catch(e){}}
   ascRes(I,qx,qz,hx*2+20,hz*2+50);}
  // --- tumbas en la Salaria, fuera de la puerta Gémina
  for(let i=0;i<4;i++)for(const s of[-1,1])if(!(i===0&&s>0))ostTomb(B,I,-232-i*16,-13-i*0.6+s*12,(i+(s>0?0:1))%3,s>0?-1:1);
  ascRes(I,0,0,440,240);ascRes(I,-30,-165,30,110);ascRes(I,256,-5,100,30);
  B.flush();
  ASC80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;OST80.tombs=c0.tombs;
  try{romaArrive(I,'Asculum');}catch(e){}
  NPC_POS.ventidio_nieto=[X(18),Z(-4),0];
  try{romaVillagers(I,X(40),Z(-10),6,['Las aceitunas del Piceno son las mejores: pregunta en cualquier mesa de Roma.','El pájaro carpintero guió a nuestros antepasados hasta aquí.','Mi bisabuelo vio el asedio desde las murallas. Ahora somos más romanos que nadie.','Toda la ciudad es de travertino, de las canteras de ahí enfrente.','Por la Salaria baja la sal del mar y sube de todo.']);}catch(e){}
  asc80Steles(I);}

function asc80Steles(I){
  ascSt(I,'asculum','Asculum','ASCVLVM','Asculum, la capital de los picenos, está sobre una meseta de travertino, rodeada casi por completo por dos ríos hundidos entre barrancos: el Tronto al norte y el Castellano al este. Solo se entra por tierra desde poniente, por donde llega la Vía Salaria. Por eso fue tan difícil de tomar. Es colonia romana y tiene foro, templos, teatro y anfiteatro.',70,-36,I,R_(['Estrabón V 4, 2'],['Comune di Ascoli Piceno, Ascoli romana'],['La ciudad está reducida.']));
  ascSt(I,'ventidio','El niño cautivo que fue cónsul','VENTIDIVS','Entre los prisioneros de Asculum desfiló en el triunfo de Pompeyo Estrabón un niño, Publio Ventidio. De mayor alquilaba mulas y carros para los magistrados, se ganó la confianza de César, llegó a cónsul y en el 38 a.C. venció a los partos. Fue el primer romano que celebró un triunfo sobre ellos: había entrado en Roma como cautivo en un triunfo y volvió como triunfador.',8,-30,I,R_(['Gelio XV 4','Veleyo Patérculo II 65, 3'],[]));
  ascSt(I,'salaria','La Vía Salaria','VIA SALARIA','Por este camino los sabinos llevaban la sal desde las salinas de la desembocadura del Tíber hacia el interior: de ahí su nombre, el camino de la sal. Une Roma con Asculum y sigue hasta el Adriático. Dentro de la ciudad es la calle mayor, de la puerta Gémina al puente del Castellano.',-232,-36,I,R_(['Plinio XXXI 89','Festo, s.v. Salaria'],[]));
  ascSt(I,'picenos','Los picenos y el pájaro carpintero','PICENTES','Según la leyenda, los antepasados de los picenos llegaron aquí desde la Sabina siguiendo a un pájaro carpintero, el picus, el ave de Marte: de ahí su nombre. Fue una «primavera sagrada»: en tiempos de peligro, los sabinos ofrecían a los dioses lo que naciera en una primavera, y cuando esos niños crecían, se iban a fundar una ciudad nueva.',-282,-34,I,R_(['Estrabón V 4, 2','Plinio III 110'],[]));
  ascSt(I,'pic_solesta','El puente de Solestà','PONS','El puente sobre el Tronto tiene un solo arco de piedra, muy alto, que salta de una orilla del barranco a la otra. Es de los tiempos de Augusto y está hecho, como toda la ciudad, de travertino. Por él se va a las canteras y a los campos del norte. Nota de hoy: sigue en pie y se usa a diario.',-14,-132,I,R_([],['Comune di Ascoli Piceno, Ponte di Solestà'],['La forma del arco está simplificada.']));
  ascSt(I,'pic_gemina','La puerta Gémina','PORTA GEMINA','La Salaria entra en la ciudad por esta puerta de dos arcos, uno para cada sentido. Es de antes de Augusto, del último siglo de la República. Fuera, como siempre, las tumbas bordean el camino. Nota de hoy: aún se conserva, con su nombre, en el extremo occidental de Ascoli.',-222,8,I,R_([],['Comune di Ascoli Piceno, Porta Gemina']));
  ascSt(I,'pic_cecco','El puente del Castellano','PONS','El otro puente romano de Asculum cruza el Castellano con dos arcos. Por él sale el camino de la costa, hacia Castrum Truentinum, en el Adriático. Nota de hoy: lo llaman «ponte di Cecco», por una leyenda medieval sobre Cecco d’Ascoli, un sabio que lo habría construido en una sola noche con ayuda del diablo.',226,14,I,R_([],['Comune di Ascoli Piceno, Ponte di Cecco'],['Nota de hoy: el nombre es medieval.']));
  ascSt(I,'pic_foro','El foro','FORVM','En el centro de la ciudad, junto a la calle mayor, está el foro, con pórticos llenos de tiendas. Se venden las aceitunas y las manzanas del Piceno, lana, vino y la sal que llega por la Salaria. Aquí se reúnen los decuriones y se celebran los juicios.',40,36,I,R_([],['Comune di Ascoli Piceno'],['La forma del foro es una suposición.']));
  ascSt(I,'pic_templo','El templo del foro','TEMPLVM','Este templo sobre un podio, con cuatro columnas corintias en la fachada, es de los primeros emperadores. No se sabe a qué dios estaba dedicado. Nota de hoy: sus muros y dos de sus columnas siguen en pie, metidos dentro de la iglesia de San Gregorio Magno.',-4,36,I,R_([],['Comune di Ascoli Piceno, Tempio di San Gregorio'],['La dedicación es desconocida.']));
  ascSt(I,'pic_teatro','El teatro','THEATRVM','Al pie de la colina, fuera de la muralla, está el teatro, con la grada apoyada en la ladera. En el 91 a.C. empezó aquí la guerra de los aliados: durante unos juegos, el pretor romano Servilio habló con dureza a los ascolanos, que pedían la ciudadanía; hubo un tumulto en el que murieron él y los romanos que había en la ciudad. Fue la chispa de la guerra.',-60,158,I,R_(['Apiano, Guerras civiles I 38','Veleyo Patérculo II 15, 1'],['Comune di Ascoli Piceno, Teatro romano']));
  ascSt(I,'pic_asedio','El asedio','OBSIDIO','En el 89 a.C., el cónsul Gneo Pompeyo Estrabón, padre de Pompeyo Magno, sitió Asculum durante meses. Los dos bandos se lanzaban con hondas balas de plomo con letras grabadas: el nombre de la legión, de un general, o burlas al enemigo. La ciudad se rindió por hambre. Nota de hoy: se han encontrado cientos de esas balas, y se guardan en el museo.',-182,-66,I,R_(['Apiano, Guerras civiles I 47-48','Veleyo Patérculo II 21'],['Glandes de plomo de Asculum (CIL I² 848-884)']));
  ascSt(I,'pic_anfi','El anfiteatro','AMPHITHEATRVM','El anfiteatro es de los primeros emperadores. Se llena para los combates de gladiadores y las cacerías de fieras que pagan los magistrados para ganarse al pueblo. Nota de hoy: de él quedan pocos restos.',-104,72,I,R_([],['Comune di Ascoli Piceno'],['Está dibujado más pequeño y más dentro de la ciudad.']));
  ascSt(I,'pic_grotte','La terraza de la colina','SVBSTRVCTIONES','En la ladera de la colina se levanta una gran terraza sostenida por una fila de bóvedas de travertino, con un pequeño templo arriba. Desde ella se ve toda la ciudad. Nota de hoy: las bóvedas se llaman «grotte dell’Annunziata»; no se sabe bien para qué servía la terraza: quizá un santuario, quizá un gimnasio.',70,216,I,R_([],['Comune di Ascoli Piceno, Grotte dell’Annunziata'],['El uso de la terraza es dudoso.']));
  ascSt(I,'pic_travertino','La ciudad de travertino','LAPIS TIBVRTINVS','En el monte de enfrente están las canteras de travertino, la piedra clara que también sale de Tíbur, cerca de Roma. Los canteros cortan bloques con cuñas y picos en escalones, y los bueyes los bajan en trineos y carros. Con ella están hechos las murallas, los puentes y los templos. Nota de hoy: Ascoli sigue siendo la «ciudad de travertino».',-110,-246,I,R_(['Plinio XXXVI 167 (el travertino de Tíbur)'],['Comune di Ascoli Piceno']));
  ascSt(I,'pic_olivas','Las aceitunas del Piceno','OLIVAE','En las colinas alrededor de Asculum, los olivos llegan hasta donde empieza el monte. Las aceitunas del Piceno son famosas en Roma, sobre todo para comer: se conservan en salmuera o en aceite. Nota de hoy: las «olive ascolane», rellenas de carne y fritas, se inventaron muchos siglos después.',-180,140,I,R_(['Columela XII 49'],[],['Nota de hoy: la receta rellena es moderna.']));
  ascSt(I,'pic_manzanas','Las manzanas del Piceno','POMA','Horacio, que entendía de comida, dice que las manzanas de Tíbur tienen menos jugo que las del Piceno. Aquí, junto a la puerta del sur, hay huertos de manzanos y perales que abastecen el mercado de la ciudad.',28,122,I,R_(['Horacio, Sátiras II 4, 70'],[]));
  ascSt(I,'pic_tronto','El Tronto','TRVENTVS','El Tronto baja de los montes de los sabinos y llega al Adriático en Castrum Truentinum. Corre muy hundido al pie de la ciudad, entre paredes de roca: una defensa natural mejor que cualquier muralla. Plinio cuenta que Truentum, en su desembocadura, es lo único que queda en Italia de los liburnos, un pueblo de la otra orilla del Adriático.',-120,-128,I,R_(['Plinio III 110'],[]));}

// ---------------------------------------------------------------- cuatro personajes inventados (Tito Ventidio, el olivarero, ya estaba)
const ASC_NPC={
 can:{at:['pic_travertino'],dx:4,dz:3,ic:'⛏️',name:'Fulvio, cantero',sub:'saca travertino del monte',look:{short:true,noHimation:true,chiton:'#b8ab92',hair:'#3a2a1e',beard:true},
  hi:'«Cuidado con dónde pisas: esta piedra parece blanda al sacarla, pero se endurece con el aire».',
  t:[['¿Cómo se saca un bloque?','Primero marco el bloque y abro una zanja alrededor con el pico. Luego meto cuñas de hierro o de madera por debajo y golpeo hasta que se suelta. El travertino se trabaja bien recién sacado; con los años se pone duro como el mármol.'],
     ['¿Adónde van los bloques?','A la ciudad: a reparar la muralla, a los templos, a las casas de los ricos. Los bueyes los bajan en trineo hasta el puente. Para Roma no: allí ya tienen las canteras de Tíbur, más cerca.']],src:'Plinio XXXVI 167; Vitruvio II 7, 2. Nombre inventado.'},
 fru:{at:['pic_manzanas','pic_foro'],dx:-4,dz:3,ic:'🍎',name:'Asinia, frutera',sub:'vende manzanas y peras en el foro',look:{female:true,chiton:'#a85a3a',himation:'#6a5a44',hair:'#2a1e14',veil:true},
  hi:'«¡Manzanas del Piceno, las más jugosas de Italia! Lo dijo un poeta de Roma, no yo».',
  t:[['¿Cómo las conservas todo el invierno?','En un cuarto fresco y seco, sobre paja, sin que se toquen unas con otras. Algunas las guardo en tinajas con serrín, o las seco al sol en rodajas. Las peras se cuecen con mosto y aguantan meses.'],
     ['¿Las llevas a Roma?','Yo no, pero los mercaderes sí, por la Salaria, en carros, cuando empieza el frío. Allí se pagan caras: los ricos quieren fruta del Piceno en la mesa, y las aceitunas también.']],src:'Horacio, Sátiras II 4, 70; Columela XII 47. Nombre inventado.'},
 sal:{at:['salaria','pic_gemina'],dx:4,dz:-3,ic:'🧂',name:'Pacuvio, arriero',sub:'lleva sal por la Salaria',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#3b2a1d'},
  hi:'«Sal de la costa, buena para las aceitunas, para el queso y para los cerdos. ¿Cuánta quieres?».',
  t:[['¿Para qué sirve tanta sal?','Para todo lo que hay que guardar: las aceitunas, el queso, la carne, el pescado. Los pastores la dan también a las ovejas. Sin sal no se pasa el invierno. Por eso los caminos de la sal son de los más antiguos de Italia.'],
     ['¿De dónde la traes?','De las salinas de la costa, donde se deja evaporar el agua del mar al sol en balsas. La cargo en sacos en las mulas y la vendo pueblo a pueblo. Dicen que antes, a los soldados, parte de la paga se les daba para comprar sal.']],src:'Plinio XXXI 81-89. Nombre inventado.'},
 tea:{at:['pic_teatro','pic_grotte'],dx:-4,dz:-3,ic:'🎭',name:'Ofilio, actor',sub:'hace farsas en el teatro',look:{chiton:'#d8c090',himation:'#8a3a2e',hair:'#4a3626'},
  hi:'«¿Vienes a la función de esta tarde? Farsa atelana: Maco el glotón y Bucón el charlatán. Te vas a reír».',
  t:[['¿Qué se representa aquí?','Sobre todo farsas y mimos: historias cortas de campesinos tontos, viejos avaros y esclavos listos, con máscaras y mucha improvisación. Las tragedias griegas ya casi nadie las aguanta enteras; la gente quiere reírse.'],
     ['¿Es verdad lo que pasó aquí hace tiempo?','Lo cuentan los viejos: que en unos juegos, un magistrado romano habló con desprecio a los ascolanos, la gente se levantó y acabó en desgracia, y así empezó la guerra de los aliados. Hoy nadie lo recuerda con odio: somos ciudadanos romanos desde entonces.']],src:'Apiano, Guerras civiles I 38. Nombre inventado.'}};
const ASC_P={};
QJ.h.asc=function(arg){const D=ASC_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['asc80',()=>{if(!ASC80.on||!qjRO()||HJ_OFF)return;for(const k in ASC_NPC){const D=ASC_NPC[k];if(ASC_P[k])continue;ASC_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:asc:'+k,D.name,D.sub);if(ASC_P[k])ASC80.npc++;}}]);

function asc80Report(){if(!ASC80.on)return 'Asculum del 80: apagada (?asc80=0)';if(MODE!=='roma')return 'Asculum del 80: solo en el modo Roma';
  return 'Asculum del 80: '+(ASC80.built?'construida':'sin construir')+' · '+ASC80.lots+' casas · '+ASC80.steles+' estelas · '+ASC80.npc+'/4 personajes · '+ASC80.mesh+' mallas'+(ASC80.err?' · error: '+ASC80.err:'');}
