// ============================================================ PAESTUM EN EL AÑO 80 d.C. (20/12)  ·  ?pae80=0 vuelve al mapa anterior
// El mapa de «Lucania et Bruttii · Paestum» tenía los tres templos en fila sobre una explanada, un foro, un templo romano, unas
// casas y un campo de rosas, y encima (317) una muralla cuadrada y un anfiteatro. Ahora, girado para que el mar quede al sur
// (el norte de verdad queda a la izquierda, al oeste del mapa):
//  · la muralla griega de piedra, larga e irregular, con sus cuatro puertas (la Sirena, la Marina, la Áurea y la de la Justicia);
//  · la Vía Sacra, que cruza la ciudad de puerta a puerta; al sur de ella, el santuario de Hera con sus dos templos y sus altares;
//    en el otro extremo, el templo de Atenea; en el centro, el foro romano con su templo, el comicio, el anfiteatro y la piscina;
//  · el heroon, la tumba sagrada del fundador; las calles en cuadrícula y las casas;
//  · fuera: los rosales entre la muralla y el mar, la marisma que hace la ciudad poco sana, el río Salso y el Silaro (el Sele), con
//    el viejo santuario de Hera Argiva en su desembocadura; las tumbas de los caminos y las colinas del interior.
// Licencias: la ciudad, reducida a algo más de un tercio (los templos, a tamaño real); el Hereo del Silaro, mucho más cerca.
// Fuentes: Estrabón V 4, 13 y VI 1, 1; Plinio II 226 y III 70-71; Ateneo XIV 632a (Aristóxeno); Livio XXII 36, 9 y XXVII 10;
//   Veleyo I 14, 7; Virgilio, Geórgicas IV 119; Ovidio, Metamorfosis XV 708; Propercio IV 5, 61; Marcial IV 42 y IX 60;
//   E. Greco y D. Theodorescu, Poseidonia-Paestum; J. G. Pedley, Paestum; Parque Arqueológico de Paestum y Velia.
const PAE80={on:!/[?&]pae80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null,res:[],wet:[]};
const PAE_WALL=[[-200,-195],[-30,-205],[150,-195],[215,-140],[235,-50],[215,60],[150,118],[-30,126],[-190,115],[-236,40],[-238,-50],[-230,-150]];
const PAE_C={vs:-50,dec:-30,fo:[25,-100,14,32],tp:[-3,-100],com:[-4,-125],amp:[30,-163,26,18],her:[-62,-72],pool:[86,-92],
  h1:[165,14],h2:[115,10],ath:[-165,-90],tem:[88,-42,198,55],hereo:[-395,215],
  gates:{sir:[-30,-205],mar:[-30,126],aur:[-238,-50],giu:[235,-50]}};
const PAE_SELE=[[-430,-620],[-450,-300],[-468,0],[-488,180],[-505,340]];
const PAE_SALSO=[[300,-620],[290,-300],[272,-120],[268,0],[275,150],[285,320]];
function paeInit(){if(!PAE80.I)PAE80.I=ISLANDS.find(i=>i.id==='lucania');return PAE80.I;}
function paeSegT(px,pz,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz;return L2?Math.max(0,Math.min(1,((px-a[0])*dx+(pz-a[1])*dz)/L2)):0;}
function paeLineD(px,pz,P){let m=1e9;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],t=paeSegT(px,pz,a,b);m=Math.min(m,Math.hypot(px-a[0]-(b[0]-a[0])*t,pz-a[1]-(b[1]-a[1])*t));}return m;}
function paeLineX(P,lz){for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];if((lz>=a[1]&&lz<=b[1])||(lz<=a[1]&&lz>=b[1]))return lerp(a[0],b[0],(lz-a[1])/((b[1]-a[1])||1));}return P[P.length-1][0];}
function paeShoreZ(lx){return 300+12*Math.sin(lx*0.01+0.7);}
function paeWD(lx,lz){return Math.min(paeShoreZ(lx)-lz,paeLineD(lx,lz,PAE_SELE)-7,paeLineD(lx,lz,PAE_SALSO)-3.5);}   // distancia al agua (negativa dentro)
function paePolyD(lx,lz){const P=PAE_WALL;let inside=false,m=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];
  if((a[1]>lz)!==(b[1]>lz)&&lx<(b[0]-a[0])*(lz-a[1])/(b[1]-a[1])+a[0])inside=!inside;const t=paeSegT(lx,lz,a,b);m=Math.min(m,Math.hypot(lx-(a[0]+(b[0]-a[0])*t),lz-(a[1]+(b[1]-a[1])*t)));}
  return inside?-m:m;}
function paeIn(lx,lz,w){return paePolyD(lx,lz)<-(w||6);}
// la marisma: junto a la boca del Salso y a lo largo de la costa, al este
function paeMarsh(lx,lz){if(lx<170||lx>450||lz<190)return 0;return tibSS(Math.min(1,(lx-170)/40))*tibSS(Math.min(1,(450-lx)/40))*tibSS(Math.min(1,(lz-190)/30));}
function paeRaw(lx,lz){
  // la llanura de la costa, casi plana; las colinas del interior al norte; la ciudad, sobre su banco de travertino, un poco más alta
  let b=3.4+0.035*Math.max(0,-lz-320)+(fbm(lx*0.01+5.1,lz*0.01-2.7)-0.45)*2.4;
  const dc=paePolyD(lx,lz);b=lerp(b,6.4,tibSS(Math.min(1,Math.max(0,(14-dc)/34))));
  const m=paeMarsh(lx,lz);if(m>0){const f=fbm(lx*0.03+1.7,lz*0.03+8.2);b=lerp(b,f>0.5?-0.35:1.0,m);}
  const ds=paeLineD(lx,lz,PAE_SELE),da=paeLineD(lx,lz,PAE_SALSO);
  if(ds<26)b=Math.min(b,ds<7?lerp(-2.2,-0.4,ds/7):lerp(1.1,b,tibSS((ds-7)/19)));
  if(da<16)b=Math.min(b,da<3.5?-1.1:lerp(1.0,b,tibSS((da-3.5)/12.5)));
  const wd=paeShoreZ(lx)-lz;if(wd<0)return lerp(0.6,-5,tibSS(Math.min(1,-wd/14)));
  return lerp(1.0,b,tibSS(Math.min(1,wd/40)));}
function paeShape(lx,lz){let h=paeRaw(lx,lz);const C=PAE_C;
  for(const[cx,cz,hx,hz]of[[C.fo[0],C.fo[1],C.fo[2]+4,C.fo[3]+4],[C.tp[0],C.tp[1],13,9],[C.com[0],C.com[1],11,11],[C.amp[0],C.amp[1],C.amp[2]+3,C.amp[3]+3],
    [C.h1[0],C.h1[1],16,32],[C.h2[0],C.h2[1],16,35],[C.ath[0],C.ath[1],11,24],[C.hereo[0],C.hereo[1]-8,14,34],[C.pool[0],C.pool[1],16,10]]){const d=tibRR(lx,lz,cx,cz,hx,hz,3);if(d<8)h=lerp(paeRaw(cx,cz),h,tibSS(Math.max(0,d)/8));}
  return h;}
if(PAE80.on){const f=sqm0;SQM['lucania']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='lucania'||MODE!=='roma')return r;const I=paeInit();if(!I)return r;const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));
  if(m>=600)return r;const v=paeShape(lx,lz);return m>540?lerp(v,r,tibSS((m-540)/60)):v;};}
// colores: tierra pisada dentro de la muralla; verde oscuro y pardo en la marisma (también después de los biomas de 222)
const PAE_EAR=new THREE.Color('#bba57c'),PAE_MAR=new THREE.Color('#5d6b3e');
function paeCol(lx,lz,h,c){if(h<-0.2)return;const d=paePolyD(lx,lz);if(d<8&&h>0.5)c.lerp(PAE_EAR,0.65*(1-tibSS(Math.max(0,d)/8)));const m=paeMarsh(lx,lz);if(m>0)c.lerp(PAE_MAR,0.6*m);}
function paePre(){if(!PAE80.on||MODE!=='roma')return;const I=paeInit();if(!I)return;try{const C=PAE_C;
  I.pads=I.pads.filter(p=>p!==I.town&&p!==I.sanct);
  I.town={x:I.x+C.fo[0],z:I.z+C.fo[1],r:30,h:paeRaw(C.fo[0],C.fo[1]),house:true};
  I.sanct={x:I.x+(C.h1[0]+C.h2[0])/2,z:I.z+C.h1[1],r:50,h:paeRaw(C.h2[0],C.h2[1])};
  if(I.arrive)I.arrive.h=Math.max(1.6,paeShape(I.arrive.x-I.x,I.arrive.z-I.z));
  I.tint=(x,z,h,c)=>paeCol(x-I.x,z-I.z,h,c);
  GR_URB.push([I.x-238,I.z-205,I.x+235,I.z+126]);}catch(e){PAE80.err='pre: '+String(e.message||e).slice(0,80);}}
if(PAE80.on&&typeof defineRomaDests==='function'){const f=defineRomaDests;defineRomaDests=function(){const r=f.apply(this,arguments);paePre();return r;};}
if(PAE80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='lucania'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z,h=P.getY(i);if(lx<-250||lx>460||lz<-215||lz>310)continue;
    c.setRGB(A.getX(i),A.getY(i),A.getZ(i));paeCol(lx,lz,h,c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){PAE80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
// los caminos de tierra de las salidas: a Campania por la puerta Áurea y el puente del Silaro; al interior por la puerta Sirena;
// al sur (Velia, el Brucio, Tarento) por la puerta de la Justicia y el puente del Salso
const PAE_ROUTES={campania:[[-246,-50],[-300,-30],[-350,18],[-430,90],[-486,152],[-574,178]],apulia:[[-30,-213],[-30,-250],[250,-250],[400,-218],[574,-210]],
  tarentum:[[243,-50],[330,-40],[574,0]],sila:[[243,-50],[330,-40],[420,120],[574,210]]};
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!PAE80.on||!I||I.id!=='lucania'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in PAE_ROUTES){const q=PAE_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(Math.max(1.6,paeShape(p[0]-I.x,p[1]-I.z)));}};}
// el mapa fiel viejo (muralla cuadrada, foro y anfiteatro) cede su sitio
if(PAE80.on&&typeof MF!=='undefined'&&MF.lucania)MF.lucania.build=function(){};
OSTC.rose='#c9466e';OSTC.rosp='#e6789a';OSTC.leaf='#4d6b35';OSTC.reed='#9a9a5a';

function paeSt(I,id,name,gr,text,lx,lz,src){try{if(paeWD(lx,lz)<5)lz-=12;mfStele(id,name,gr,text,lx,lz,I,src);PAE80.steles++;if(terrainH(I.x+lx,I.z+lz)<0.6)PAE80.wet.push(id);}catch(e){PAE80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function paeRes(I,lx,lz,w,d){PAE80.res.push({x:I.x+lx,z:I.z+lz,w,d,a:0,reserve:true,noFlat:true});}
if(PAE80.on){const f=destTrees;destTrees=function(I,n,k){if(!I||I.id!=='lucania'||MODE!=='roma'||!PAE80.res.length)return f.apply(this,arguments);const n0=footprints.length;footprints.push(...PAE80.res);
  try{return f.apply(this,arguments);}finally{footprints.splice(n0,PAE80.res.length);}};}
// un tramo de calle solo donde hay ciudad libre (sin monumentos)
function paeStreet(B,I,a,b,w){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/3);let run=null;
  for(let k=0;k<=n;k++){const x=lerp(a[0],b[0],k/n),z=lerp(a[1],b[1],k/n),ok=paeIn(x,z,5)&&ostFree(x,z,1,1,1.5);if(ok){if(!run)run=[[x,z],[x,z]];else run[1]=[x,z];}
    if((!ok||k===n)&&run){if(Math.hypot(run[1][0]-run[0][0],run[1][1]-run[0][1])>10)praRoad(B,I,run,w);run=null;}}}
// un puente de madera sobre pilas de piedra, a lo largo del camino (ux,uz)
function paeBridge(B,I,lx,lz,ux,uz,len){const x=I.x+lx,z=I.z+lz,ry=Math.atan2(ux,uz),y=Math.max(terrainH(x-ux*len/2,z-uz*len/2),terrainH(x+ux*len/2,z+uz*len/2),1.2)+0.25;
  B.bx('wood',x,y-0.4,z,6,0.8,len,ry);for(const s of[-1,1])B.bx('wood',x-uz*s*2.8,y+0.5,z+ux*s*2.8,0.25,1,len,ry);
  for(let k=-2;k<=2;k++)B.bx('tuf',x+ux*k*len*0.2,y-3.2,z+uz*k*len*0.2,5.4,5.6,1.6,ry);addPlat(x,z,6,len,ry,y);
  for(const s of[-1,1])addSeg(x-uz*s*3-ux*len/2,z+ux*s*3-uz*len/2,x-uz*s*3+ux*len/2,z+ux*s*3+uz*len/2,0.3);}
// un muro bajo (recintos sagrados)
function paeLow(B,I,a,b,h){const x0=I.x+a[0],z0=I.z+a[1],x1=I.x+b[0],z1=I.z+b[1],L=Math.hypot(x1-x0,z1-z0),ry=Math.atan2(x1-x0,z1-z0),mx=(x0+x1)/2,mz=(z0+z1)/2,
  gy=Math.min(terrainH(x0,z0),terrainH(x1,z1),terrainH(mx,mz));B.bx('tuf',mx,gy+h/2-0.4,mz,1,h+0.8,L,ry);addSeg(x0,z0,x1,z1,0.6);}
function paeAltar(B,I,lx,lz,w,d){const x=I.x+lx,z=I.z+lz,y=terrainH(x,z);B.bx('tuf',x,y+0.4,z,w+1.4,0.8,d+1.4);B.bx('pla',x,y+1.3,z,w,1.2,d);B.bx('tuf',x,y+2.0,z,w+0.3,0.25,d+0.3);addBox(x,z,w+1.4,d+1.4,0);ostOcc(lx,lz,w+3,d+3);}

function pae80(I){if(!PAE80.on||PAE80.built||!I||I.id!=='lucania'||MODE!=='roma')return;PAE80.built=true;PAE80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,C=PAE_C,G=(lx,lz)=>terrainH(X(lx),Z(lz)),GT=C.gates;const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh,tombs:OST80.tombs};
  let seed=870080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={campania:[-574,178],apulia:[574,-210],tarentum:[574,0],sila:[574,210]};
  try{const E=edgeSlots('lucania');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  if(I.arrive)ostOcc(I.arrive.x-I.x,I.arrive.z-I.z,30,30);
  for(const p of I.pads)if(p.road)ostOcc(p.x-I.x,p.z-I.z,8,8);
  // --- los caminos de fuera, con sus puentes sobre el Silaro y el Salso
  {const R=PAE_ROUTES;for(const k of['campania','apulia','tarentum'])praRoad(B,I,R[k].slice(0,-1).concat([S[k]]),5);praRoad(B,I,[[330,-40],[420,120],S.sila],4);}
  {const zc=152,xs=paeLineX(PAE_SELE,zc),a=PAE_ROUTES.campania,ux=(a[5][0]-a[4][0]),uz=(a[5][1]-a[4][1]),L=Math.hypot(ux,uz);paeBridge(B,I,xs,zc+(xs+486)*uz/ux,ux/L,uz/L,26);}
  {const xs=paeLineX(PAE_SALSO,-44);paeBridge(B,I,xs,-44,1,0.11,14);const xa=paeLineX(PAE_SALSO,-250);paeBridge(B,I,xa,-250,1,0,14);}
  // --- la muralla griega, con sus cuatro puertas
  ostWalls(B,I,PAE_WALL.concat([PAE_WALL[0]]),[{x:GT.sir[0],z:GT.sir[1]},{x:GT.mar[0],z:GT.mar[1]},{x:GT.aur[0],z:GT.aur[1]},{x:GT.giu[0],z:GT.giu[1]}]);
  for(let i=0;i<PAE_WALL.length;i++){const a=PAE_WALL[i],b=PAE_WALL[(i+1)%PAE_WALL.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<L;t+=6)ostOcc(lerp(a[0],b[0],t/L),lerp(a[1],b[1],t/L),7,7);
    if(L>120){const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;let near=false;for(const k in GT)if(Math.hypot(GT[k][0]-mx,GT[k][1]-mz)<25)near=true;
      if(!near){const y=G(mx,mz),ry=Math.atan2(b[0]-a[0],b[1]-a[1]);B.bx('tuf',X(mx),y+4.5,Z(mz),6.5,11,6.5,ry);addCirc(X(mx),Z(mz),3.4);}}}
  // --- el santuario de Hera: el recinto, los dos templos y sus altares delante (al este de verdad, aquí al norte)
  {const[x0,z0,x1,z1]=C.tem;ostOcc((x0+x1)/2,(z0+z1)/2,x1-x0+2,z1-z0+2);
   paeLow(B,I,[x0,z0],[x0+40,z0],1.6);paeLow(B,I,[x0+60,z0],[x1,z0],1.6);paeLow(B,I,[x1,z0],[x1,z1],1.6);paeLow(B,I,[x1,z1],[x0,z1],1.6);paeLow(B,I,[x0,z1],[x0,z0],1.6);
   const gy=G(C.h2[0],C.h2[1])-0.1;
   try{temple({name:'Templo de Hera (el más antiguo)',x:X(C.h1[0]),z:Z(C.h1[1]),rot:0,W:24.5,L:54.3,nW:9,nL:18,colD:1.45,colH:6.4,gy,roofMat:M.tile,cella:{w:13,l:34,door:3}});}catch(e){PAE80.err='hera1: '+String(e.message||e).slice(0,80);}
   try{temple({name:'Segundo templo de Hera',x:X(C.h2[0]),z:Z(C.h2[1]),rot:0,W:24.3,L:59.9,nW:6,nL:14,colD:2,colH:8.9,gy,roofMat:M.tile,cella:{w:13,l:36,door:3,antis:4,antisCols:true}});}catch(e){PAE80.err='hera2: '+String(e.message||e).slice(0,80);}
   footprints.push({x:X(C.h1[0]),z:Z(C.h1[1]),r:30},{x:X(C.h2[0]),z:Z(C.h2[1]),r:32});
   paeAltar(B,I,C.h1[0],C.h1[1]-44,14,4);paeAltar(B,I,C.h2[0],C.h2[1]-44,20,5);
   // exvotos: pequeñas columnas con ofrendas y una estatua de la diosa
   for(let i=0;i<6;i++){const lx=93,lz=-8+i*10,y=G(lx,lz);B.cy('pla',X(lx),y+0.9,Z(lz),0.3,1.8);B.bx('brk',X(lx),y+1.95,Z(lz),0.5,0.3,0.5);addCirc(X(lx),Z(lz),0.4);}
   try{statue(X(140),G(140,-30)+1.2,Z(-30),Math.PI,1.1,'marble');B.bx('pla',X(140),G(140,-30)+0.6,Z(-30),1.6,1.2,1.6);addBox(X(140),Z(-30),1.6,1.6,0);}catch(e){}}
  // --- el templo de Atenea, en el otro extremo de la Vía Sacra, con su altar
  {const[ax,az]=C.ath;try{temple({name:'Templo de Atenea',x:X(ax),z:Z(az),rot:0,W:14.5,L:32.9,nW:6,nL:13,colD:1.25,colH:6.1,gy:G(ax,az)-0.1,roofMat:M.tile,cella:{w:8,l:18,door:2.6}});}catch(e){PAE80.err='atenea: '+String(e.message||e).slice(0,80);}
   footprints.push({x:X(ax),z:Z(az),r:19});ostOcc(ax,az,22,40);paeAltar(B,I,ax,az-25,8,3);
   paeLow(B,I,[ax-22,az-34],[ax+22,az-34],1.2);paeLow(B,I,[ax+22,az-34],[ax+22,az+24],1.2);paeLow(B,I,[ax-22,az+24],[ax-22,az-34],1.2);ostOcc(ax,az-5,46,60);}
  // --- la Vía Sacra (de la puerta Áurea a la de la Justicia) y el eje de la puerta Sirena a la Marina
  praRoad(B,I,[[GT.aur[0]+4,C.vs],[GT.giu[0]-4,C.vs]],6);praRoad(B,I,[[C.dec,GT.sir[1]+4],[C.dec,GT.mar[1]-4]],6);
  praRoad(B,I,[[GT.mar[0],GT.mar[1]+6],[-30,200],[-20,270]],4);
  // --- el foro: el suelo enlosado, pórticos con tiendas a los lados, el templo y el comicio
  {const[fx,fz,hx,hz]=C.fo,y=paeRaw(fx,fz);B.bx('pave',X(fx),y+0.08,Z(fz),hx*2,0.16,hz*2);ostOcc(fx,fz,hx*2+2,hz*2+2);
   for(const s of[-1,1]){const pz=fz+s*(hz-3);B.bx('pla',X(fx),y+3,Z(pz+s*3),hx*2-4,6,1);addSeg(X(fx-hx+2),Z(pz+s*3),X(fx+hx-2),Z(pz+s*3),0.6);B.bx('tile',X(fx),y+6.2,Z(pz+s*0.5),hx*2-4,0.4,6.5);
     for(let i=0;i<5;i++)try{addColumn(X(fx-hx+3+i*(hx*2-6)/4),y,Z(pz-s*1.5),0.3,5.8,0,'doric');}catch(e){}}
   {const px=fx+hx+4;B.bx('pla',X(px),y+2.5,Z(fz),6,5,hz*2-10);B.bx('tile',X(px),y+5.3,Z(fz),7,0.4,hz*2-9);for(let i=0;i<6;i++)B.bx('dark',X(px-3.02),y+1.2,Z(fz-hz+9+i*(hz*2-18)/5),0.06,2.2,1.8);addBox(X(px),Z(fz),6,hz*2-10,0);ostOcc(px,fz,8,hz*2-8);}
   for(let i=0;i<3;i++){const sx=X(fx+4),sz=Z(fz-14+i*14);B.bx('wood',sx,y+0.9,sz,2,0.15,4);for(const dz of[-1.7,1.7])B.bx('wood',sx,y+0.45,sz+dz,1.8,0.9,0.15);B.bx('canvas',sx+0.9,y+2.6,sz,1.4,0.12,4.4);
     for(let k=0;k<3;k++)B.bx(k%2?'rose':'field',sx,y+1.2,sz-1.2+k*1.2,0.9,0.5,0.9);addBox(sx,sz,2,4,0);}
   try{statue(X(fx-6),y+1.6,Z(fz+hz-12),Math.PI/2,1,'bronze');}catch(e){try{statue(X(fx-6),y+1.6,Z(fz+hz-12),Math.PI/2,1,'marble');}catch(e2){}}B.bx('pla',X(fx-6),y+0.8,Z(fz+hz-12),1.8,1.6,1.8);addBox(X(fx-6),Z(fz+hz-12),1.8,1.8,0);}
  {const[tx,tz]=C.tp;try{romanTemple({x:X(tx),z:Z(tz),rot:Math.PI/2,W:13,L:22,pod:3,colD:0.85,colH:7.5,nW:4,deep:2,name:'Templo del foro de Paestum'});}catch(e){PAE80.err='templo foro: '+String(e.message||e).slice(0,80);}footprints.push({x:X(tx),z:Z(tz),r:13});ostOcc(tx,tz,26,16);}
  {const[cx,cz]=C.com,y=paeRaw(cx,cz);for(const[a,b]of[[[cx-10,cz-10],[cx+10,cz-10]],[[cx-10,cz+10],[cx-10,cz-10]],[[cx+10,cz-10],[cx+10,cz-3]],[[cx-10,cz+10],[cx-3,cz+10]]])paeLow(B,I,a,b,1.4);
   for(let k=0;k<4;k++){const r=3.2+k*1.5,n=10+k*3;for(let i=0;i<n;i++){const t=i/n*Math.PI*2;B.bx('tuf',X(cx+Math.cos(t)*r),y+0.2+k*0.42,Z(cz+Math.sin(t)*r),1.6,0.42,2*Math.PI*r/n+0.2,-t);}}ostOcc(cx,cz,22,22);addCirc(X(cx),Z(cz),8);}
  // --- el anfiteatro (de los primeros emperadores)
  {const[ax,az,rx,rz]=C.amp;try{amphi(X(ax),Z(az),0,rx,rz,8,'Anfiteatro de Paestum');}catch(e){PAE80.err='anfiteatro: '+String(e.message||e).slice(0,80);}ostOcc(ax,az,rx*2+4,rz*2+4);}
  // --- la piscina del santuario de la Fortuna Viril
  {const[px,pz]=C.pool,y=paeRaw(px,pz);B.bx('pla',X(px),y+0.15,Z(pz),26,0.3,13);B.bx('wat',X(px),y+0.22,Z(pz),22,0.2,9);for(const s of[-1,1])B.bx('pla',X(px+s*12.2),y+0.6,Z(pz),1.2,0.9,13);addBox(X(px),Z(pz),24,11,0);ostOcc(px,pz,30,16);}
  // --- el heroon: la tumba sagrada del fundador, cerrada, dentro de su recinto
  {const[hx,hz]=C.her,y=G(hx,hz);for(const[a,b]of[[[hx-9,hz-7],[hx+9,hz-7]],[[hx+9,hz-7],[hx+9,hz+7]],[[hx+9,hz+7],[hx-9,hz+7]],[[hx-9,hz+7],[hx-9,hz-7]]])paeLow(B,I,a,b,1.6);
   B.bx('tuf',X(hx),y+0.5,Z(hz),5,1.2,3.6);B.bx('tile',X(hx),y+1.4,Z(hz)-0.9,5.4,0.3,2.1,0,0.45);B.bx('tile',X(hx),y+1.4,Z(hz)+0.9,5.4,0.3,2.1,0,-0.45);addBox(X(hx),Z(hz),5,3.6,0);ostOcc(hx,hz,20,16);}
  // --- las calles en cuadrícula
  for(const x of[-200,-160,-120,-80,10,60,100,150,190])paeStreet(B,I,[x,-205],[x,125],4);
  for(const z of[-178,-150,-120,-90,-20,15,50,85,110])paeStreet(B,I,[-238,z],[235,z],4);
  // --- las casas
  for(let gx=-232;gx<=228;gx+=15)for(let gz=-198;gz<=120;gz+=14)for(const sc of[1,0.7]){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=(11+rnd()*4)*sc,d=(10+rnd()*4)*sc;if(sc===1&&rnd()<0.12)break;
    let ok=true;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])if(!paeIn(lx+a*w/2,lz+b*d/2,5)){ok=false;break;}if(!ok)continue;if(!ostFree(lx,lz,w,d,2))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
    if(rnd()<0.35)ostDomus(B,I,lx,lz,w,d,rnd()<0.3);else ostInsula(B,I,lx,lz,w,d,1,ostRoadD(lx,lz)<8,false);ostOcc(lx,lz,w,d);PAE80.lots++;break;}
  for(let gx=-225;gx<=228;gx+=11)for(let gz=-192;gz<=120;gz+=10){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=7+rnd()*3,d=7+rnd()*3;
    let ok=true;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])if(!paeIn(lx+a*w/2,lz+b*d/2,5)){ok=false;break;}if(!ok||!ostFree(lx,lz,w,d,1.6))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4)continue;
    ostInsula(B,I,lx,lz,w,d,1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);PAE80.lots++;}
  // --- los rosales, entre la muralla y el mar, a los dos lados del camino de la puerta Marina
  for(const[x0,x1]of[[-205,-48],[-12,150]])for(let z=148;z<=212;z+=4.2)for(let x=x0;x<=x1;x+=3.3){const lx=x+(rnd()-0.5)*0.8,lz=z,y=G(lx,lz);if(y<0.6||paeMarsh(lx,lz)>0.1)continue;
    B.co('leaf',X(lx),y+0.42,Z(lz),0.5,0.95);for(let k=0;k<2;k++)if(rnd()<0.75)B.cy(rnd()<0.6?'rose':'rosp',X(lx+(rnd()-0.5)*0.6),y+0.35+rnd()*0.4,Z(lz+(rnd()-0.5)*0.6),0.14,0.14);}
  paeRes(I,-126,180,166,74);paeRes(I,69,180,170,74);
  {const y=G(-44,140);B.bx('wood',X(-44),y+0.9,Z(140),4,0.15,2);B.bx('canvas',X(-44),y+2.6,Z(139.1),4.4,0.12,1.4);for(const dx of[-1.9,1.9])B.bx('wood',X(-44+dx),y+1.3,Z(139.1),0.12,2.6,0.12);
   for(let k=0;k<4;k++)B.cy(k%2?'rose':'rosp',X(-45.5+k),y+1.1,Z(140),0.35,0.3);addBox(X(-44),Z(140),4,2,0);ostOcc(-44,140,6,4);}
  // --- la marisma: cañas
  for(let i=0;i<90;i++){const cx=170+rnd()*280,cz=195+rnd()*100;for(let k=0;k<9;k++){const lx=cx+(rnd()-0.5)*6,lz=cz+(rnd()-0.5)*6,m=paeMarsh(lx,lz),y=G(lx,lz);if(m<0.5||y<-0.25||y>1.6)continue;const hh=1.4+rnd()*0.9;B.cy('reed',X(lx),y+hh/2,Z(lz),0.05,hh);}}
  // --- las barcas varadas en la playa
  for(const[bx,ry]of[[-60,0.3],[-14,-0.2],[24,0.5]]){const lz=paeShoreZ(bx)-8;ostBarge(B,X(bx),Z(lz),G(bx,lz)-0.3,ry);}
  // --- las tumbas de los caminos, fuera de las puertas
  for(let i=0;i<6;i++){const lx=300+i*16;for(const s of[-1,1])if((i+(s>0?1:0))%2===0||i<2)ostTomb(B,I,lx,lerp(-50,-40,(lx-243)/87)+s*11,(i+(s>0?1:2))%3,s>0?-1:1);}
  for(let i=0;i<2;i++)for(const s of[-1,1])ostTomb(B,I,-30+s*11,-226-i*14,(i+(s>0?0:1))%3,s>0?-1:1);
  paeRes(I,350,-45,140,40);
  // --- el Hereo del Silaro: el viejo santuario de Hera Argiva junto a la desembocadura
  {const[hx,hz]=C.hereo;praRoad(B,I,[[-390,54],[hx,hz-40]],4);
   try{temple({name:'Templo de Hera Argiva',x:X(hx),z:Z(hz),rot:0,W:18.6,L:38.9,nW:8,nL:17,colD:1.3,colH:6,gy:G(hx,hz)-0.1,roofMat:M.tile,cella:{w:10,l:24,door:2.6}});}catch(e){PAE80.err='hereo: '+String(e.message||e).slice(0,80);}
   footprints.push({x:X(hx),z:Z(hz),r:22});ostOcc(hx,hz,24,44);paeAltar(B,I,hx,hz-30,10,3);
   {const ty=G(hx-26,hz-18);B.bx('tuf',X(hx-26),ty+2,Z(hz-18),6,4,9);ostRoof(B,X(hx-26),ty+4,Z(hz-18),6,9,'tuf');addBox(X(hx-26),Z(hz-18),6,9,0);ostOcc(hx-26,hz-18,8,11);}
   paeRes(I,hx-6,hz-6,60,70);}
  // --- los rebaños y bueyes en la llanura de dentro
  try{for(const[fx,fz,n]of[[-300,-300,12],[150,-330,10]]){const fl=grp(X(fx),G(fx,fz),Z(fz),0);for(let i=0;i<n;i++)sheep(fl,rr(-14,14),rr(-10,10));}}catch(e){}
  paeRes(I,0,-40,480,340);
  B.flush();
  PAE80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;OST80.tombs=c0.tombs;
  try{romaArrive(I,'Paestum');}catch(e){}
  NPC_POS.hostilia=[X(-44),Z(145),Math.PI];
  try{romaVillagers(I,X(-20),Z(-60),6,['Las rosas de aquí florecen dos veces al año. Las vendemos en Roma.','Estos templos ya eran viejos cuando Aníbal pasó por Italia.','En verano, junto a la marisma, hay fiebres. Mejor dormir dentro de la muralla.','Mi abuelo todavía sabía decir algo en la lengua de los lucanos.','Dicen que el emperador ha mandado aquí a marineros licenciados de la flota de Miseno.']);}catch(e){}
  pae80Steles(I);}

function pae80Steles(I){const C=PAE_C;
  paeSt(I,'templos_paestum','Los templos de Posidonia','POSEIDONIA','Los griegos de Síbaris fundaron aquí Posidonia, la ciudad de Poseidón, hacia el 600 a.C., y levantaron grandes templos dóricos de piedra caliza. Estos dos del sur estaban dedicados probablemente a Hera, la diosa principal de la ciudad. Sus columnas engordan un poco hacia el centro y sus capiteles son anchos como mesas. Cuando los veas, ya tienen más de quinientos años.',134,-36,I,R_(['Estrabón V 4, 13'],['Parque Arqueológico de Paestum'],['Los templos tienen su tamaño real; la ciudad está reducida.']));
  paeSt(I,'pae_hera1','El templo más antiguo','HERA','Es el templo más antiguo de la ciudad, de hacia el 550 a.C. Tiene nueve columnas en la fachada, un número impar muy raro, y una fila de columnas en el centro de la sala, que la divide en dos naves. Nota de hoy: los viajeros del siglo XVIII lo llamaron «la Basílica» porque, sin el techo ni los frontones, no parecía un templo.',165,-38,I,R_([],['Parque Arqueológico de Paestum'],['Nota de hoy: el nombre de «Basílica» es moderno.']));
  paeSt(I,'pae_hera2','El segundo templo de Hera','HERA','Construido hacia el 460 a.C., es el más grande y el mejor conservado: seis columnas en la fachada y catorce en los lados, y dentro, dos pisos de columnas que sostenían el techo. Era también, probablemente, de Hera. Nota de hoy: lo llaman «templo de Neptuno», porque los viajeros pensaron que la ciudad de Poseidón tendría su gran templo; es uno de los templos griegos mejor conservados del mundo.',112,-40,I,R_([],['Parque Arqueológico de Paestum'],['Nota de hoy: el nombre de «templo de Neptuno» es moderno.']));
  paeSt(I,'pae_altares','Los altares y las ofrendas','ARAE','Los sacrificios no se hacen dentro del templo sino fuera, en el altar que hay delante de la puerta, al este. Los fieles traen a Hera figuritas de barro: una diosa sentada con una granada en la mano, o con un niño en brazos, porque protege a las madres y a los recién nacidos. Se han encontrado miles.',100,-22,I,R_(['Pausanias II 17, 4 (Hera con la granada, en Argos)'],['Museo Arqueológico de Paestum']));
  paeSt(I,'pae_atenea','El templo de Atenea','MINERVA','En el extremo norte de la Vía Sacra está el templo de Atenea, de hacia el 500 a.C. Por fuera es dórico, pero en el pórtico tenía columnas jónicas, más finas: una mezcla rara. Nota de hoy: durante mucho tiempo lo llamaron «templo de Ceres»; las figuritas de Atenea encontradas alrededor dicen de quién era.',-165,-62,I,R_([],['Parque Arqueológico de Paestum'],['Nota de hoy: el nombre de «templo de Ceres» es moderno.']));
  paeSt(I,'posidonia','De Posidonia a Paestum','PAESTVM','Hacia el 400 a.C., los lucanos, un pueblo itálico de las montañas, se hicieron con la ciudad griega. Aristóxeno, un sabio griego de Tarento, contó que los posidoniatas habían olvidado su lengua y sus costumbres, y que solo se reunían una vez al año, en una fiesta griega, para recordar los nombres antiguos y llorar juntos lo perdido. En el 273 a.C. Roma fundó aquí una colonia latina, Paestum.',-16,-64,I,R_(['Ateneo XIV 632a (cita a Aristóxeno)','Veleyo Patérculo I 14, 7','Livio, Periocha 14'],[]));
  paeSt(I,'pae_foro','El foro','FORVM','Los colonos romanos hicieron su foro en el centro de la ciudad, entre los dos santuarios griegos: una plaza larga rodeada de pórticos con tiendas. Aquí se venden también rosas y guirnaldas. Nota de hoy: debajo hay restos de la plaza de los griegos, que estaba algo más al norte.',44,-72,I,R_([],['Parque Arqueológico de Paestum'],['Los pórticos y las tiendas están simplificados.']));
  paeSt(I,'pae_templo_foro','El templo del foro','TEMPLVM','En un lado del foro está el templo más importante de la colonia romana, sobre un podio alto y con la escalera delante. Lo construyeron hacia el 200 a.C. con una mezcla de estilos: capiteles corintios y un friso dórico. Nota de hoy: lo llaman «templo de la Paz», pero no se sabe a qué dioses estaba dedicado; quizá a Júpiter, Juno y Minerva.',14,-118,I,R_([],['Parque Arqueológico de Paestum'],['La forma del templo es una reconstrucción.']));
  paeSt(I,'pae_comicio','El comicio','COMITIVM','Este edificio redondo con gradas es el comicio, donde los ciudadanos de la colonia se reúnen para votar y oír a los magistrados. Nota de hoy: los griegos y los lucanos tenían un edificio parecido un poco más al norte, el ekklesiasterion, para la asamblea; los romanos lo enterraron y construyeron este en su lugar.',14,-138,I,R_([],['Parque Arqueológico de Paestum']));
  paeSt(I,'pae_heroon','La tumba del fundador','HEROON','Este recinto cerrado guarda una tumba sagrada, sin muerto dentro, dedicada al fundador de la ciudad, que era venerado como un héroe. Nadie lo abre. Nota de hoy: se abrió en 1954 y dentro había vasos de bronce sellados con miel, una cama de hierro y un vaso pintado de Atenas: ofrendas de hacia el 510 a.C.',-62,-88,I,R_([],['Museo Arqueológico de Paestum']));
  paeSt(I,'pae_anfi','El anfiteatro','AMPHITHEATRVM','El anfiteatro es pequeño, para unos pocos miles de personas: Paestum no es una ciudad grande. Se construyó hace más de cien años y se amplió en tiempos de los emperadores. Nota de hoy: una carretera moderna lo atraviesa por la mitad.',62,-140,I,R_([],['Parque Arqueológico de Paestum'],['Nota de hoy: la carretera nacional 18 pasa sobre la mitad este del anfiteatro.']));
  paeSt(I,'pae_piscina','La piscina','PISCINA','Esta gran piscina, con una plataforma en medio, formaba parte de un santuario, quizá de la Fortuna Viril o de Venus. Según una idea, aquí se bañaban las mujeres en una fiesta en honor de las diosas, el primer día de abril. Nota de hoy: otros piensan que era la piscina de un gimnasio.',86,-110,I,R_(['Ovidio, Fastos IV 133-156 (la fiesta de abril en Roma)'],['Parque Arqueológico de Paestum'],['El uso de la piscina es dudoso.']));
  paeSt(I,'pae_murallas','La muralla','MOENIA','La muralla de piedra rodea toda la ciudad, casi cinco kilómetros, con torres y cuatro puertas: la Sirena, al este, por donde se va al interior; la Marina, al oeste, hacia el mar; la Áurea, al norte, y la de la Justicia, al sur. La empezaron los griegos y la reforzaron los lucanos y los romanos. Nota de hoy: aún se conserva casi entera.',-56,-214,I,R_([],['Parque Arqueológico de Paestum'],['El mapa está girado: el mar, que de verdad está al oeste, aquí queda al sur.']));
  paeSt(I,'pae_moneda','La moneda de Paestum','P · S · S · C','Paestum tuvo durante mucho tiempo un privilegio rarísimo en Italia: acuñar sus propias monedas de bronce con permiso del Senado de Roma. Por eso llevan las letras PSSC: «Paestum, por decisión del Senado». Las siguió haciendo hasta tiempos del emperador Tiberio.',50,-60,I,R_([],['Museo Arqueológico de Paestum'],['Hasta cuándo se acuñaron, discutido.']));
  paeSt(I,'pae_pateras','El oro de Paestum','PATERAE AVREAE','En el 216 a.C., cuando Aníbal recorría Italia, los de Paestum enviaron a Roma unas copas de oro para ayudarla. El Senado les dio las gracias, pero no las aceptó. Años después, cuando muchas colonias latinas dijeron que ya no podían enviar más soldados ni dinero, Paestum fue de las que siguieron cumpliendo.',4,-60,I,R_(['Livio XXII 36, 9 y XXVII 10, 7-8'],[]));
  paeSt(I,'pae_vespasiano','Los marineros de Miseno','VETERANI','Hace unos diez años, el emperador Vespasiano mandó a vivir aquí a marineros licenciados de la flota de Miseno, que recibieron tierras de cultivo. Por eso se oyen en Paestum acentos de todo el Mediterráneo: egipcios, dálmatas, sirios. Nota de hoy: se sabe por las inscripciones; los detalles se discuten.',-100,30,I,R_([],['Inscripciones de Paestum'],['La fecha y la forma del asentamiento, discutidas.']));
  paeSt(I,'rosas_paestum','Las rosas de Paestum','ROSARIA PAESTI','Los rosales de Paestum son famosos porque florecen dos veces al año, en primavera y en otoño. Virgilio, Ovidio, Propercio y Marcial hablan de ellos. Las rosas se venden en Roma para coronas, guirnaldas, perfumes y banquetes; con los pétalos se hace también aceite de rosas.',-30,150,I,R_(['Virgilio, Geórgicas IV 119','Ovidio, Metamorfosis XV 708','Propercio IV 5, 61','Marcial IV 42, 10'],[]));
  paeSt(I,'pae_pantano','La marisma','PALVS','Estrabón dice que la ciudad es poco sana por culpa de un río que se desborda y forma una marisma. En verano el agua quieta se llena de mosquitos, y con ellos llegan las fiebres. Nota de hoy: esas fiebres eran la malaria; la marisma creció tanto que la ciudad se abandonó siglos después, y por eso los templos se conservaron.',196,190,I,R_(['Estrabón V 4, 13'],[]));
  paeSt(I,'pae_tumbas','Tumbas pintadas','SEPVLCRA','Bajo estos campos hay muchas tumbas antiguas de los griegos y de los lucanos: cajas de losas de piedra pintadas por dentro con guerreros que vuelven a casa, carreras de carros, mujeres y banquetes. Nota de hoy: la más famosa, la «tumba del Nadador», de hacia el 480 a.C., se encontró en 1968: en la tapa, un joven salta de un trampolín al mar.',322,-76,I,R_([],['Museo Arqueológico de Paestum']));
  paeSt(I,'pae_hereo','El Hereo del Silaro','HERAION','En la desembocadura del Silaro está el santuario más antiguo de la comarca, el de Hera Argiva. Estrabón cuenta que lo fundó Jasón, el de los argonautas. Sus templos están decorados con relieves de los héroes: Heracles, Orestes, los centauros. Nota de hoy: esos relieves se guardan en el Museo de Paestum.',-395,175,I,R_(['Estrabón VI 1, 1','Plinio III 70'],['Museo Arqueológico de Paestum'],['El santuario está en realidad a unos diez kilómetros de la ciudad.']));
  paeSt(I,'pae_silaro','El río Silaro','SILARVS','El Silaro separa Lucania de la Campania. Plinio y Estrabón cuentan una rareza de sus aguas: las ramas que caen al río se cubren de piedra y se quedan duras, sin perder la forma ni el color. Es por la cal que lleva el agua, la misma que ha formado la piedra en la que está construida la ciudad.',-455,120,I,R_(['Plinio II 226 y III 71','Estrabón V 4, 13'],[]));
  paeSt(I,'brucio','Lucania y el Brucio','BRVTTII','Más al sur, la punta de Italia es el Brucio, tierra de bosques: la pez del monte Sila calafatea los barcos de medio Imperio. Allí está Regio, junto al estrecho donde los marineros dicen que viven Escila y Caribdis. Por la puerta de la Justicia sale el camino hacia Velia, la ciudad del filósofo Parménides, y hacia el sur.',-330,-34,I,R_(['Estrabón VI 1, 1-9','Plinio III 71-74'],[]));}

// ---------------------------------------------------------------- cuatro personajes inventados
const PAE_NPC={
 ros:{at:['rosas_paestum','pae_foro'],dx:5,dz:-3,ic:'💐',name:'Eutico, coronero',sub:'trenza coronas y guirnaldas',look:{short:true,noHimation:true,chiton:'#c9b48a',hair:'#3a2a1e'},
  hi:'«¿Una corona para el banquete de esta noche? De rosas de Paestum, de la segunda flor. No las hay mejores».',
  t:[['¿Para qué sirven las coronas?','Para todo. Se las ponen los invitados en los banquetes, se cuelgan en las puertas en las fiestas, se ofrecen a los dioses y se dejan en las tumbas. En tiempos antiguos solo se daban a los vencedores y a los dioses; ahora cualquiera con unas monedas lleva una.'],
     ['¿Cómo se hacen?','Se cosen las flores, una a una, sobre una tira de corteza de tilo o de junco. Las más caras llevan solo pétalos de rosa cosidos. Hay que hacerlas el mismo día, porque al día siguiente ya están mustias.']],src:'Plinio XXI 1-14. Nombre inventado.'},
 cor:{at:['pae_altares','pae_hera2'],dx:-4,dz:3,ic:'🏺',name:'Dión, alfarero',sub:'hace figuritas para Hera',look:{short:true,noHimation:true,chiton:'#a89070',hair:'#4a3626',beard:true},
  hi:'«¿Una diosa con la granada? Dos ases. Con el niño en brazos, tres».',
  t:[['¿Para qué son las figuritas?','Para dejarlas junto al altar de Hera. Las madres le piden un buen parto, las muchachas una buena boda y los campesinos buena cosecha. Cuando hay demasiadas, los sacerdotes las entierran en hoyos sagrados, porque lo que se da a la diosa no se tira.'],
     ['¿Cómo se hacen?','Con molde: aprieto el barro dentro de un molde de dos piezas, lo saco, lo seco y lo cuezo en el horno. Luego las pinto de blanco, rojo y azul. Mi abuelo hacía las mismas, con los mismos moldes.']],src:'Museo Arqueológico de Paestum (exvotos de terracota). Nombre inventado.'},
 luc:{at:['pae_hereo','pae_silaro'],dx:4,dz:4,ic:'🗝️',name:'Stenio, guardián',sub:'cuida el templo de Hera Argiva',look:{chiton:'#efe6d4',himation:'#8a7a5a',hair:'#d8d4cc',beard:true},
  hi:'«Bienvenido al santuario de la Hera de Argos. Es más viejo que la propia Posidonia».',
  t:[['¿Quién fundó este santuario?','Dicen que Jasón, cuando volvía con los argonautas, desembarcó en la boca de este río y dedicó un templo a Hera, que lo había protegido en el viaje. Los griegos que vinieron después siguieron adorando aquí a la diosa, y luego los lucanos y los romanos.'],
     ['¿Qué hay en las paredes?','Relieves de piedra con historias de héroes: Heracles con los centauros, Orestes, la guerra de Troya. Muchos tienen ya casi seiscientos años. Mi trabajo es barrer, abrir las puertas al amanecer y vigilar que nadie se lleve las ofrendas.']],src:'Estrabón VI 1, 1. Nombre inventado (Stenio es un nombre osco).'},
 mar:{at:['pae_vespasiano','pae_murallas'],dx:-5,dz:-3,ic:'⚓',name:'Saturnino, veterano',sub:'antiguo marinero de la flota de Miseno',look:{short:true,noHimation:true,chiton:'#7a8a9a',hair:'#3b2a1d',beard:true},
  hi:'«Veintiséis años remando y en cubierta. Ahora tengo un campo y no sé distinguir el trigo de la cebada».',
  t:[['¿Qué es la flota de Miseno?','La gran flota de guerra del emperador, que tiene su puerto en el cabo Miseno, en la bahía de Neápolis. Cuando el Vesubio estalló, el almirante Plinio salió con las naves a socorrer a la gente de la costa, y allí murió. Yo ya me había licenciado.'],
     ['¿Qué te dieron al licenciarte?','La ciudadanía romana, para mí y para mis hijos, y este pedazo de tierra. Somos muchos los veteranos que hemos venido: de Egipto, de Dalmacia, de Siria. En la taberna se oyen todas las lenguas.']],src:'Plinio el Joven, Cartas VI 16. Nombre inventado.'}};
const PAE_P={};
QJ.h.pae=function(arg){const D=PAE_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['pae80',()=>{if(!PAE80.on||!qjRO()||HJ_OFF)return;for(const k in PAE_NPC){const D=PAE_NPC[k];if(PAE_P[k])continue;PAE_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:pae:'+k,D.name,D.sub);if(PAE_P[k])PAE80.npc++;}}]);

function pae80Report(){if(!PAE80.on)return 'Paestum del 80: apagada (?pae80=0)';if(MODE!=='roma')return 'Paestum del 80: solo en el modo Roma';
  return 'Paestum del 80: '+(PAE80.built?'construida':'sin construir')+' · '+PAE80.lots+' casas · '+PAE80.steles+' estelas · '+PAE80.npc+'/4 personajes · '+PAE80.mesh+' mallas'+(PAE80.wet.length?' · en el agua: '+PAE80.wet.join(','):'')+(PAE80.err?' · error: '+PAE80.err:'');}
