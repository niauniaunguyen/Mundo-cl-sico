// ============================================================ ARIMINUM EN EL AÑO 80 d.C. (21/12)  ·  ?ari80=0 vuelve al mapa anterior
// El mapa de «Umbria et Ager Gallicus · Ariminum» tenía un río recto con un puente plano, un arco suelto, un foro, un templo y casas;
// los «mapas fieles» añadían un espigón y el anfiteatro, que es de época de Adriano (posterior). Ahora:
//  · la llanura de la costa, con el mar al norte; la ciudad amurallada entre dos ríos: el Ariminus (Marecchia), al oeste, y el
//    Aprusa (Ausa), al este; la playa, el puerto fluvial en la desembocadura, con muelle, almacenes y barcos;
//  · la Vía Flaminia, que llega de Roma y entra por el Arco de Augusto; la Vía Emilia, que sale por el puente de Tiberio
//    (cinco arcos) hacia el Rubicón y el Po; el camino de Arretium por la puerta Montanara (dos arcos);
//  · el foro en el cruce del cardo y el decumano, con pórticos, templo y curia; calles en cuadrícula y casas;
//  · fuera: tumbas en los dos caminos, una posada, los campos repartidos en cuadrícula, la playa con barcas y redes.
// Licencias: la ciudad, reducida a la mitad más o menos; el templo y la curia, de sitio y forma supuestos; el puente del Aprusa,
//   simplificado. No hay anfiteatro: se construirá unos cincuenta años después.
// Fuentes: Estrabón V 1, 11 y V 2, 10; Plinio III 115; Livio, Periocha 15 y XXI 63; Suetonio, César 31-33 y Augusto 30;
//   Res gestae 20; Lucano I 183-235; CIL XI 365 y 367 (el arco y el puente); Comune di Rimini, Rimini romana.
const ARI80={on:!/[?&]ari80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null,res:[]};
const ARI_WALL=[[-160,-122],[-132,-150],[142,-150],[170,-122],[170,38],[148,60],[-138,60],[-160,38]];
const ARI_G={pon:[-160,-40],arc:[170,-40],mon:[20,60],mar:[20,-150]};
const ARI_C={fo:[20,-40,38,17],tp:[-4,-76],cu:[46,-72],br:[-172,-252],ab:[184,234],qy:[-194,-158,-202],ho:[-150,-180],inn:[300,-72]};
// los ríos: el Ariminus (Marecchia) viene del suroeste; el Aprusa (Ausa), del sur; los dos llegan al mar
const ARI_MA=[[-420,440],[-330,300],[-250,170],[-212,60],[-208,-40],[-212,-130],[-225,-215],[-245,-300]];
const ARI_AU=[[195,420],[205,250],[205,120],[205,20],[208,-100],[220,-215],[228,-300]];
const ARI_ROUTES={rubico:[[-258,-40],[-300,-30],[-420,40],[-549,89]],soracte:[[240,-40],[300,-40],[330,60],[320,250],[250,420],[134,549]],
  clitumno:[[20,66],[20,130],[-20,260],[-90,420],[-134,549]]};
function ariInit(){if(!ARI80.I)ARI80.I=ISLANDS.find(i=>i.id==='umbria');return ARI80.I;}
function ariPolyD(lx,lz){const P=ARI_WALL;let inside=false,m=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];
  if((a[1]>lz)!==(b[1]>lz)&&lx<(b[0]-a[0])*(lz-a[1])/(b[1]-a[1])+a[0])inside=!inside;const t=paeSegT(lx,lz,a,b);m=Math.min(m,Math.hypot(lx-(a[0]+(b[0]-a[0])*t),lz-(a[1]+(b[1]-a[1])*t)));}
  return inside?-m:m;}
function ariIn(lx,lz,w){return ariPolyD(lx,lz)<-(w||6);}
function ariCoast(lx){return -205+6*Math.sin(lx*0.012);}
function ariRivD(lx,lz,P){let best=1e9;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],t=paeSegT(lx,lz,a,b);best=Math.min(best,Math.hypot(lx-a[0]-(b[0]-a[0])*t,lz-a[1]-(b[1]-a[1])*t));}return best;}
function ariFlat(v,lx,lz,cx,cz,hx,hz,h,bl){const d=tibRR(lx,lz,cx,cz,hx,hz,2);return d<bl?lerp(h,v,tibSS(Math.max(0,d)/bl)):v;}
const ARI_TOWN=5;
function ariShape(lx,lz){const cl=ariCoast(lx);
  if(lz<cl)return lerp(0.2,-5,tibSS(Math.min(1,(cl-lz)/45)));
  let v=3.2+0.008*Math.max(0,lz)+(fbm(lx*0.008+1.7,lz*0.008-3.2)-0.45)*2;
  v=lerp(0.9,v,tibSS(Math.min(1,(lz-cl)/35)));
  // junto a los ríos, la llanura baja un poco
  for(const P of[ARI_MA,ARI_AU]){const d=ariRivD(lx,lz,P);if(d<60&&v>2.3)v=lerp(2.3,v,tibSS(d/60));}
  // la ciudad, en un llano algo más alto
  {const d=ariPolyD(lx,lz);if(d<=2)v=ARI_TOWN;else if(d<30)v=lerp(ARI_TOWN,v,tibSS((d-2)/28));}
  // las cabezas de los puentes
  const C=ARI_C;v=ariFlat(v,lx,lz,C.br[0]+4,-40,5,6,7,14);v=ariFlat(v,lx,lz,C.br[1]-4,-40,5,6,7,22);
  v=ariFlat(v,lx,lz,C.ab[0]-3,-40,4,6,6.5,12);v=ariFlat(v,lx,lz,C.ab[1]+3,-40,4,6,6.5,20);
  return v;}
if(ARI80.on){const f=sqm0;SQM['umbria']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='umbria'||MODE!=='roma')return r;const I=ariInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=550)return r;const v=ariShape(lx,lz);return m>490?lerp(v,r,tibSS((m-490)/60)):v;};}
const ARI_EAR=new THREE.Color('#bba985'),ARI_SAND=new THREE.Color('#dccba0');
function ariCol(lx,lz,h,c){const d=ariPolyD(lx,lz);if(d<6)c.lerp(ARI_EAR,0.6*(1-tibSS(Math.max(0,d)/6)));
  const cl=ariCoast(lx);if(h>-0.5&&lz<cl+26)c.lerp(ARI_SAND,0.85*(1-tibSS(Math.max(0,lz-cl-14)/12)));}
function ariPre(){if(!ARI80.on||MODE!=='roma')return;const I=ariInit();if(!I)return;try{const C=ARI_C;
  I.pads=I.pads.filter(p=>p!==I.town);I.town={x:I.x+C.fo[0],z:I.z+C.fo[1],r:30,h:ARI_TOWN,house:true};
  if(I.arrive)I.arrive.h=Math.max(1.6,ariShape(I.arrive.x-I.x,I.arrive.z-I.z));
  I.tint=(x,z,h,c)=>ariCol(x-I.x,z-I.z,h,c);GR_URB.push([I.x-160,I.z-150,I.x+170,I.z+60]);}catch(e){ARI80.err='pre: '+String(e.message||e).slice(0,80);}}
if(ARI80.on&&typeof defineRomaDests==='function'){const f=defineRomaDests;defineRomaDests=function(){const r=f.apply(this,arguments);ariPre();return r;};}
if(ARI80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='umbria'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z,h=P.getY(i);if(Math.abs(lx)>520||lz>70||lz<-260)continue;
    c.setRGB(A.getX(i),A.getY(i),A.getZ(i));ariCol(lx,lz,h,c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){ARI80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!ARI80.on||!I||I.id!=='umbria'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in ARI_ROUTES){const q=ARI_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(Math.max(1.6,terrainH(p[0],p[1])));}};}
// el mapa fiel viejo (un espigón y el anfiteatro, que es posterior) ya no hace falta
if(ARI80.on&&typeof MF!=='undefined'&&MF.umbria)MF.umbria.build=function(){};
Object.assign(OSTC,{trav:OSTC.trav||'#e3dccb',istr:'#ebe6da',field:OSTC.field||'#b9a865',grn:'#7d8f4a',vine:'#56703a',sand:'#d8c79a',net:'#b3a684',canvas:OSTC.canvas||'#cfc2a4',fish:'#9aa6a8',bronze:OSTC.bronze||'#7a5a2e'});

function ariSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);ARI80.steles++;}catch(e){ARI80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function ariRes(I,lx,lz,w,d){ARI80.res.push({x:I.x+lx,z:I.z+lz,w,d,a:0,reserve:true,noFlat:true});}
if(ARI80.on){const f=destTrees;destTrees=function(I,n,k){if(!I||I.id!=='umbria'||MODE!=='roma'||!ARI80.res.length)return f.apply(this,arguments);const n0=footprints.length;footprints.push(...ARI80.res);
  try{return f.apply(this,arguments);}finally{footprints.splice(n0,ARI80.res.length);}};}
function ariStreet(B,I,a,b,w){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/3);let run=null;
  for(let k=0;k<=n;k++){const x=lerp(a[0],b[0],k/n),z=lerp(a[1],b[1],k/n),ok=ariIn(x,z,5)&&ostFree(x,z,1,1,1.5);if(ok){if(!run)run=[[x,z],[x,z]];else run[1]=[x,z];}
    if((!ok||k===n)&&run){if(Math.hypot(run[1][0]-run[0][0],run[1][1]-run[0][1])>10)praRoad(B,I,run,w);run=null;}}}
// la muralla de sillares, con torres cuadradas; en cada puerta, un arco (dos en la Montanara); al este, el Arco de Augusto hace de puerta
function ariWalls(B,I){const P=ARI_WALL.concat([ARI_WALL[0]]),h=7.5,th=2.6,gates=Object.entries(ARI_G);
  for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L,ry=Math.atan2(ux,uz),cuts=[];
    for(const[k,g]of gates){const t=(g[0]-a[0])*ux+(g[1]-a[1])*uz;if(t>0&&t<L&&ostSegD(g[0],g[1],a,b)<3)cuts.push([t,k]);}cuts.sort((p,q)=>p[0]-q[0]);
    const gapOf=k=>k==='arc'?9:6,spans=[];let t0=0;for(const[c,k]of cuts){spans.push([t0,c-gapOf(k)]);t0=c+gapOf(k);}spans.push([t0,L]);
    for(const[s0,s1]of spans){const n=Math.max(1,Math.ceil((s1-s0)/16));for(let k=0;k<n;k++){const p0=s0+(s1-s0)*k/n,p1=s0+(s1-s0)*(k+1)/n,ax=I.x+a[0]+ux*p0,az=I.z+a[1]+uz*p0,bx=I.x+a[0]+ux*p1,bz=I.z+a[1]+uz*p1,mx=(ax+bx)/2,mz=(az+bz)/2;
      const gy=Math.min(terrainH(ax,az),terrainH(bx,bz),terrainH(mx,mz));B.bx('tuf',mx,gy+h/2-1,mz,th,h+2,p1-p0+0.2,ry);B.bx('tuf',mx,gy+h+0.2,mz,th+0.4,0.4,p1-p0+0.2,ry);addSeg(ax,az,bx,bz,th/2);}}
    {const tx=I.x+a[0],tz=I.z+a[1],gy=terrainH(tx,tz);B.bx('tuf',tx,gy+(h+3)/2-1,tz,6,h+5,6,ry);addBox(tx,tz,6,6,ry);ostOcc(a[0],a[1],8,8);}
    for(const[t,k]of cuts){const gx=a[0]+ux*t,gz=a[1]+uz*t,X=I.x+gx,Z=I.z+gz,gy=terrainH(X,Z),gap=gapOf(k);
      for(const s of[-1,1]){const tx=X+ux*s*(gap+3),tz=Z+uz*s*(gap+3);B.bx('tuf',tx,gy+(h+4)/2-1,tz,6.5,h+6,6,ry);addBox(tx,tz,6.5,6,ry);}
      try{if(k==='arc')ariArch(B,I,gx,gz,ry);else if(k==='mon'){for(const s of[-1,1])arch({x:X+ux*s*2.9,z:Z+uz*s*2.9,rot:ry+Math.PI/2,W:5.6,D:th+1.6,H:9.5});}
        else arch({x:X,z:Z,rot:ry+Math.PI/2,W:gap*2,D:th+1.4,H:9.5});}catch(e){B.bx('tuf',X,gy+h,Z,th+1,2.6,gap*2,ry);}
      ostOcc(gx,gz,20,20);}}}
// el Arco de Augusto: un solo vano muy ancho, columnas corintias adosadas, frontón, medallones y, arriba, la estatua del emperador en su carro
function ariArch(B,I,gx,gz,ry){const X=I.x+gx,Z=I.z+gz,gy=terrainH(X,Z);
  arch({x:X,z:Z,rot:ry+Math.PI/2,W:17,D:4.2,H:16});
  const ux=Math.sin(ry),uz=Math.cos(ry);   // a lo largo de la muralla
  for(const f of[-1,1]){const nx=uz*f,nz=-ux*f;   // las dos caras (dentro y fuera)
    for(const s of[-1,1]){const cx=X+ux*s*6.4+nx*2.35,cz=Z+uz*s*6.4+nz*2.35;try{addColumn(cx,gy,cz,0.4,9.8,ry,'corinthian',true);}catch(e){}
      B.bx('istr',X+ux*s*4.1+nx*2.15,gy+10.4,Z+uz*s*4.1+nz*2.15,0.25,1.8,1.8,ry);}   // medallones de los dioses
    // frontón
    B.bx('istr',X+nx*2.3,gy+11.6,Z+nz*2.3,16,0.5,0.6,ry+Math.PI/2);}
  // el ático y la estatua de Augusto en la cuadriga (perdida)
  B.bx('istr',X,gy+17.6,Z,8,1.4,3,ry+Math.PI/2);
  for(let i=0;i<4;i++)B.bx('bronze',X+ux*(-1.5+i),gy+19.1,Z+uz*(-1.5+i),0.5,1.6,1.8,ry);
  B.cy('bronze',X,gy+20.3,Z,0.35,2.2);}

function ari80(I){if(!ARI80.on||ARI80.built||!I||I.id!=='umbria'||MODE!=='roma')return;ARI80.built=true;ARI80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,C=ARI_C,G=(lx,lz)=>terrainH(X(lx),Z(lz)),GT=ARI_G,y0=ARI_TOWN;const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh,tombs:OST80.tombs};
  let seed=476080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={rubico:[-549,89],soracte:[134,549],clitumno:[-134,549]};try{const E=edgeSlots('umbria');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  if(I.arrive)ostOcc(I.arrive.x-I.x,I.arrive.z-I.z,30,30);
  // --- los dos ríos
  try{riverRibbon(ARI_MA.map(p=>[X(p[0]),Z(p[1])]),26);}catch(e){ARI80.err='Marecchia: '+String(e.message||e).slice(0,80);}
  try{riverRibbon(ARI_AU.map(p=>[X(p[0]),Z(p[1])]),11);}catch(e){ARI80.err='Ausa: '+String(e.message||e).slice(0,80);}
  // --- el puente de Tiberio (cinco arcos de piedra de Istria) y el del Aprusa (uno)
  {const a=[C.br[0],-40],b=[C.br[1],-40];try{ascBridge(B,I,a,b,7,[[11,4.2],[23.5,4.8],[36,4.8],[48.5,4.8],[61,4.2]],8.4);}catch(e){ARI80.err='puente: '+String(e.message||e).slice(0,80);}
   const L=C.br[0]-C.br[1];for(const s of[-1,1])B.bx('istr',X((C.br[0]+C.br[1])/2),7.75,Z(-40+s*4.05),L,0.35,0.7);   // el pretil de piedra blanca
   ostOcc((a[0]+b[0])/2,-40,L,12);}
  {const a=[C.ab[0],-40],b=[C.ab[1],-40];try{ascBridge(B,I,a,b,6.5,[[24,6]],7);}catch(e){ARI80.err='Aprusa: '+String(e.message||e).slice(0,80);}ostOcc((a[0]+b[0])/2,-40,b[0]-a[0],12);}
  // --- caminos: la Emilia por el puente, la Flaminia por el arco, el de Arretium por la Montanara, y el de la playa
  praRoad(B,I,ARI_ROUTES.rubico.slice(0,-1).concat([S.rubico]),6);praRoad(B,I,ARI_ROUTES.soracte.slice(0,-1).concat([S.soracte]),6);praRoad(B,I,ARI_ROUTES.clitumno.slice(0,-1).concat([S.clitumno]),4.5);
  praRoad(B,I,[[20,-156],[20,-190]],4);
  // --- la muralla y las puertas
  ariWalls(B,I);
  // --- el decumano (la Flaminia que sigue como Emilia) y el cardo
  praRoad(B,I,[[C.br[0],-40],[C.ab[0],-40]],7);praRoad(B,I,[[20,GT.mar[1]-6],[20,GT.mon[1]+6]],6);
  // --- el foro, con pórticos de tiendas a los dos lados del decumano; el templo y la curia, al norte
  {const[fx,fz,hx,hz]=C.fo;B.bx('istr',X(fx),y0+0.08,Z(fz),hx*2,0.16,hz*2);
   for(const s of[-1,1]){const pz=fz+s*(hz-3);for(const[x0,x1]of[[fx-hx,fx-7],[fx+7,fx+hx]]){const w=x1-x0,mx=(x0+x1)/2;
       if(s<0&&x1<fx&&x0<C.tp[0]+8&&x1>C.tp[0]-8)continue;   // delante del templo, sin pórtico
       const n=Math.max(2,Math.round(w/4.2));for(let i=0;i<=n;i++)try{addColumn(X(x0+i*w/n),y0,Z(pz-s*2.6),0.3,5.6,0,'corinthian');}catch(e){}
       B.bx('tile',X(mx),y0+5.9,Z(pz),w,0.4,6.2);B.bx('pla',X(mx),y0+3,Z(pz+s*3),w,6,0.8);addSeg(X(x0),Z(pz+s*3),X(x1),Z(pz+s*3),0.5);ostOcc(mx,pz,w,7);
       for(let i=0;i<Math.floor(w/5);i++)B.bx('dark',X(x0+2.5+i*5),y0+1.2,Z(pz+s*2.58),1.8,2.4,0.06);}}
   for(const i of[0,1,2]){const bx=fx-24+i*24,bz=fz-9;B.bx('istr',X(bx),y0+0.8,Z(bz),1.6,1.6,1.6);addBox(X(bx),Z(bz),1.6,1.6,0);try{statue(X(bx),y0+1.6,Z(bz),0,1,i===1?'bronze':'marble');}catch(e){}}
   // el pedestal desde donde se hablaba al pueblo
   B.bx('istr',X(fx+16),y0+0.9,Z(fz+9),4,1.8,3);addBox(X(fx+16),Z(fz+9),4,3,0);
   for(let i=0;i<3;i++){const sx=X(fx-14+i*9),sz=Z(fz+9);B.bx('wood',sx,y0+0.9,sz,3,0.15,1.6);B.bx('canvas',sx,y0+2.6,sz,3.6,0.12,2.2);for(let k=0;k<4;k++)B.cy(i===1?'fish':'field',sx-1.1+k*0.75,y0+1.1,sz,0.3,0.2);addBox(sx,sz,3,1.6,0);}
   ostOcc(fx,fz,hx*2,hz*2);}
  {const[tx,tz]=C.tp;try{romanTemple({x:X(tx),z:Z(tz),rot:0,W:12,L:20,pod:3,colD:0.8,colH:7.5,nW:4,deep:2,name:'Templo del foro de Ariminum'});}catch(e){ARI80.err='templo: '+String(e.message||e).slice(0,80);}footprints.push({x:X(tx),z:Z(tz),r:12});ostOcc(tx,tz,16,26);}
  {const[cx,cz]=C.cu;B.bx('brk',X(cx),y0+3.5,Z(cz),16,7,13);B.bx('tile',X(cx),y0+7.3,Z(cz),16.6,0.6,13.6);B.bx('dark',X(cx),y0+1.8,Z(cz+6.53),2.4,3.6,0.08);
   B.bx('istr',X(cx),y0+0.3,Z(cz+7.6),8,0.6,2.2);addBox(X(cx),Z(cz),16,13,0);footprints.push({x:X(cx),z:Z(cz),w:16,d:13,a:0});ostOcc(cx,cz,18,16);}
  // --- las calles en cuadrícula y las casas
  for(const x of[-125,-90,-55,-18,58,95,130])ariStreet(B,I,[x,-150],[x,60],4);
  for(const z of[-115,-80,-5,28])ariStreet(B,I,[-160,z],[170,z],4);
  for(let gx=-155;gx<=166;gx+=15)for(let gz=-146;gz<=56;gz+=14)for(const sc of[1,0.7]){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=(11+rnd()*4)*sc,d=(10+rnd()*4)*sc;if(sc===1&&rnd()<0.1)break;
    let ok=true;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])if(!ariIn(lx+a*w/2,lz+b*d/2,5)){ok=false;break;}if(!ok||!ostFree(lx,lz,w,d,2))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
    if(rnd()<0.35)ostDomus(B,I,lx,lz,w,d,ostRoadD(lx,lz)<8);else ostInsula(B,I,lx,lz,w,d,rnd()<0.3?2:1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);ARI80.lots++;break;}
  for(let gx=-154;gx<=166;gx+=11)for(let gz=-146;gz<=56;gz+=10){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=7+rnd()*3,d=7+rnd()*3;
    let ok=true;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])if(!ariIn(lx+a*w/2,lz+b*d/2,5)){ok=false;break;}if(!ok||!ostFree(lx,lz,w,d,1.6))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
    ostInsula(B,I,lx,lz,w,d,1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);ARI80.lots++;}
  // --- el puerto en la boca del Ariminus: muelle de piedra, almacenes y barcos
  {const[qx,q0,q1]=C.qy,L=q0-q1,mz=(q0+q1)/2;let gy=1e9;for(let k=0;k<=6;k++)gy=Math.min(gy,G(qx+3,q0-k*L/6));gy=Math.max(1.2,gy);
   B.bx('quay',X(qx),gy-0.4,Z(mz),6,3,L);addPlat(X(qx),Z(mz),6,L,0,gy+1.1);for(let k=0;k<5;k++)B.cy('istr',X(qx-2.4),gy+1.5,Z(q0-4-k*L/5),0.3,0.8);
   ostOcc(qx,mz,8,L);for(let k=0;k<3;k++){const bz=q0-8-k*14;try{ostBarge(B,X(qx-8),Z(bz),0.6,0.12*(k-1));}catch(e){}
     for(let j=0;j<4;j++){const ax=X(qx+1+(j%2)*1.1),az=Z(bz+(j-1.5)*1.3);B.cy('brk',ax,gy+1.1+0.5,az,0.3,1);B.co('brk',ax,gy+1.1+1.2,az,0.3,0.4);}}}
  {const[hx,hz]=C.ho;try{ostCourt(B,I,hx,hz,34,24,6,6,{gate:1});}catch(e){ARI80.err='almacenes: '+String(e.message||e).slice(0,80);}ostOcc(hx,hz,36,26);}
  try{makeShip(X(-236),Z(-262),0.4);makeShip(X(-120),Z(-250),1.4);makeShip(X(60),Z(-280),2.6);}catch(e){ARI80.err='barcos: '+String(e.message||e).slice(0,80);}
  // --- la playa: barcas varadas, redes tendidas a secar, cestos de pescado
  for(let i=0;i<7;i++){const lx=40+i*17+(rnd()-0.5)*6,cl=ariCoast(lx),lz=cl+5+rnd()*5,y=Math.max(0.3,G(lx,lz)),ry=Math.PI/2+(rnd()-0.5)*0.5;
    B.bx('wood',X(lx),y+0.35,Z(lz),1.7,0.7,5.6,ry);B.bx('dark',X(lx),y+0.66,Z(lz),1.3,0.08,5,ry);addBox(X(lx),Z(lz),1.8,5.8,ry);
    if(i%2===0){const nz=lz+9;for(const s of[-1,1])B.cy('wood',X(lx+s*3),G(lx+s*3,nz)+1.1,Z(nz),0.08,2.2);B.cy('wood',X(lx),G(lx,nz)+2.15,Z(nz),0.05,0.05);B.bx('wood',X(lx),G(lx,nz)+2.15,Z(nz),6,0.06,0.06);B.bx('net',X(lx),G(lx,nz)+1.5,Z(nz),5.6,1.2,0.04);}
    for(let k=0;k<2;k++){const bx=lx+2+k*0.9,bz=lz+3;B.cy('wood',X(bx),G(bx,bz)+0.3,Z(bz),0.35,0.6);B.cy('fish',X(bx),G(bx,bz)+0.62,Z(bz),0.3,0.06);}}
  // --- fuera del Arco: el puente del Aprusa, tumbas en la Flaminia y una posada; fuera del puente de Tiberio, tumbas en la Emilia
  for(let i=0;i<4;i++)for(const s of[-1,1])ostTomb(B,I,250+i*15,-40+s*12,(i+(s>0?0:1))%3,s>0?-1:1);
  for(let i=0;i<3;i++)for(const s of[-1,1])ostTomb(B,I,-272-i*15,-38+i*1.5+s*12,(i+(s>0?1:0))%3,s>0?-1:1);
  {const[nx,nz]=C.inn;try{natInn(X(nx),Z(nz),0,true);}catch(e){ARI80.err='posada: '+String(e.message||e).slice(0,80);}ostOcc(nx,nz,16,14);try{natMile(X(300),Z(-28));}catch(e){}}
  // --- los campos repartidos en cuadrícula, al sur de la ciudad: lindes rectas cada 70 m, trigo, viñas y alguna granja
  {const fx0=-300,fx1=300,fz0=110,fz1=430,st=70;
   for(let x=fx0;x<=fx1;x+=st)ariLane(B,I,[x,fz0],[x,fz1]);for(let z=fz0;z<=fz1;z+=st)ariLane(B,I,[fx0,z],[fx1,z]);
   for(let cx=fx0;cx<fx1;cx+=st)for(let cz=fz0;cz<fz1;cz+=st){const kind=rnd();if(kind<0.18)continue;
     for(let px=cx+3;px<cx+st-3;px+=8)for(let pz=cz+3;pz<cz+st-3;pz+=8){const lx=px+4,lz=pz+4;if(!ostFree(lx,lz,8,8,0)||ostRoadD(lx,lz)<5||ariRivD(lx,lz,ARI_MA)<26||ariRivD(lx,lz,ARI_AU)<15)continue;
       const y=G(lx,lz);if(kind<0.62)B.bx(kind<0.4?'field':'grn',X(lx),y+0.08,Z(lz),7.6,0.2,7.6);
       else for(let r=0;r<3;r++){B.bx('vine',X(lx-2.6+r*2.6),y+0.6,Z(lz),0.5,1.1,7.2);}}
     if(rnd()<0.3){const lx=cx+st-14,lz=cz+14;if(ostFree(lx,lz,12,10,1)&&ostRoadD(lx,lz)>7&&ariRivD(lx,lz,ARI_MA)>30){ostDomus(B,I,lx,lz,12,10,false);ostOcc(lx,lz,12,10);}}
     ariRes(I,cx+st/2,cz+st/2,st,st);}}
  ariRes(I,5,-45,340,220);ariRes(I,-210,-40,110,20);ariRes(I,210,-40,70,20);ariRes(I,-160,-185,90,50);ariRes(I,90,-190,200,40);ariRes(I,300,-72,24,20);
  B.flush();
  ARI80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;OST80.tombs=c0.tombs;
  try{romaArrive(I,'Ariminum');}catch(e){}
  NPC_POS.cesio=[X(150),Z(-30),-Math.PI/2];
  try{romaVillagers(I,X(20),Z(-30),6,['Aquí termina la Flaminia y empieza la Emilia: todo el mundo pasa por Ariminum.','Dicen que César habló a sus soldados en este mismo foro.','El pescado del Adriático es mejor que el del Tíber.','Del puerto salen barcos hacia Istria y Dalmacia.','Cuando llueve en los montes, el río baja crecido y marrón: menos mal que el puente es de piedra.']);}catch(e){}
  ari80Steles(I);}
// una linde de tierra entre campos (sin calle pavimentada)
function ariLane(B,I,a,b){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/6),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,ry=Math.atan2(ux,uz);
  for(let k=0;k<n;k++){const lx=a[0]+ux*(k+0.5)*L/n,lz=a[1]+uz*(k+0.5)*L/n;if(ostRoadD(lx,lz)<4||ariRivD(lx,lz,ARI_MA)<24||ariRivD(lx,lz,ARI_AU)<13)continue;
    B.bx('pave',I.x+lx,terrainH(I.x+lx,I.z+lz)+0.04,I.z+lz,2.2,0.1,L/n+0.1,ry);}
  OST80.roads.push({p:[a,b],w:2.2});}

function ari80Steles(I){
  ariSt(I,'umb_ariminum','Ariminum','ARIMINVM','Ariminum es colonia latina desde el 268 a.C., fundada en el «campo galo» que Roma quitó a los galos senones. Está en la llanura de la costa, entre dos ríos: el Ariminus, que le da nombre, y el Aprusa. Aquí se juntan los caminos: la Vía Flaminia llega de Roma, la Emilia sale hacia el Po y la Popilia sube por la costa hacia Rávena y Aquileya. Augusto la hizo colonia suya y la llenó de obras.',-40,-20,I,R_(['Plinio III 115','Livio, Periocha 15','Estrabón V 1, 11'],['Comune di Rimini, Rimini romana'],['La ciudad está reducida.']));
  ariSt(I,'arco_augusto','El Arco de Augusto','ARCVS AVGVSTI','El Senado dedicó este arco a Augusto en el 27 a.C., cuando restauró la Vía Flaminia y las principales calzadas de Italia. Es la puerta de la ciudad para los que llegan de Roma. El vano es tan ancho que nunca tuvo hojas de puerta. En los medallones, Júpiter, Apolo, Neptuno y la diosa Roma; arriba había, probablemente, una estatua del emperador en su carro.',155,-54,I,R_(['Res gestae 20','Suetonio, Augusto 30','CIL XI 365'],['Comune di Rimini, Arco d’Augusto'],['Nota de hoy: la estatua de arriba se perdió; el remate de almenas es medieval.']));
  ariSt(I,'puente_tiberio','El puente de Tiberio','PONS TIBERII','Cinco arcos de piedra de Istria sobre el río Ariminus. Lo empezó Augusto en el 14 d.C. y lo terminó Tiberio en el 21, como dice la inscripción del pretil. Las pilas están giradas un poco para no oponerse a la corriente. Desde aquí sale la Vía Emilia hacia Placentia, por la llanura del Po. Nota de hoy: sigue en uso dos mil años después.',-150,-56,I,R_(['CIL XI 367'],['Comune di Rimini, Ponte di Tiberio'],['El puente está simplificado.']));
  ariSt(I,'rubicon','César en Ariminum','RVBICO','Unas millas al oeste corre el Rubicón, la frontera de Italia: un general no podía cruzarlo con su ejército. En enero del 49 a.C., César lo cruzó y ocupó Ariminum. Suetonio cuenta que aquí, ante sus soldados, se rasgó la ropa y lloró al pedirles que le fueran fieles. Así empezó la guerra civil. Nota de hoy: en la plaza hay una piedra del siglo XVI que dice ser la tribuna desde la que habló.',40,-22,I,R_(['Suetonio, César 31-33','Lucano I 183-235'],[],['Nota de hoy: la «piedra de César» es moderna.']));
  ariSt(I,'umbros','Umbros y galos','VMBRI','Los umbros eran un pueblo antiguo de los montes; en Iguvium guardan unas tablas de bronce con sus ritos escritos en su lengua. Esta costa, en cambio, fue de los galos senones hasta que Roma los venció en el 283 a.C.: por eso la llaman el «campo galo». En el 217 a.C., el cónsul Gayo Flaminio tomó posesión de su cargo aquí, en Ariminum, y no en Roma, como era costumbre; poco después, Aníbal lo derrotó junto al lago Trasimeno.',I.arrive.x-I.x+30,I.arrive.z-I.z-30,R_(['Polibio II 19-21','Livio XXI 63'],[]));
  ariSt(I,'ari_foro','El foro','FORVM','El foro está en el cruce de las dos calles mayores: el decumano, que es la propia Vía Flaminia, y el cardo, que va del mar a la puerta Montanara. A los lados, pórticos con tiendas; en el centro, estatuas de los emperadores y de los patronos de la colonia. Aquí se vende el pescado de la mañana, el trigo de los campos y el vino.',-12,-50,I,R_([],['Comune di Rimini, Rimini romana'],['La forma del foro es una suposición.']));
  ariSt(I,'ari_templo','El templo del foro','TEMPLVM','Un templo sobre un podio, con columnas corintias, domina el foro desde el norte. No sabemos a qué dioses estaba dedicado: quizá a Júpiter, Juno y Minerva, como el capitolio de muchas colonias, quizá al culto del emperador.',12,-66,I,R_([],[],['El sitio y la dedicación son supuestos.']));
  ariSt(I,'ari_flaminia','La Vía Flaminia','VIA FLAMINIA','El censor Gayo Flaminio la abrió en el 220 a.C., de Roma a Ariminum, cruzando los Apeninos: unas doscientas millas. Tres años después, como cónsul, murió en el lago Trasimeno luchando contra Aníbal. En la ciudad, la Flaminia es la calle mayor, del Arco al puente.',268,-28,I,R_(['Livio, Periocha 20','Estrabón V 1, 11'],[]));
  ariSt(I,'ari_puerto','El puerto del río','PORTVS','El puerto de Ariminum está en la boca del río, junto a la ciudad. Aquí se cargan el trigo y el vino de la llanura y llegan el aceite y el vino de Istria y de Dalmacia, la piedra blanca de Istria y la cerámica. Los barcos grandes esperan en el mar y pasan la carga a las barcazas.',-172,-200,I,R_(['Estrabón V 1, 11'],['Comune di Rimini, Rimini romana'],['El puerto está simplificado.']));
  ariSt(I,'ari_playa','La playa y los pescadores','PISCATORES','En la playa, al amanecer, los pescadores varan las barcas y tienden las redes a secar. Del Adriático salen salmonetes, lenguados, rodaballos, sardinas y almejas. Lo que no se vende fresco en el foro se sala en tinajas.',80,-182,I,R_(['Juvenal, Sátiras IV 37-40 (un rodaballo del Adriático)'],[]));
  ariSt(I,'ari_marecchia','Dos ríos','ARIMINVS ET APRVSA','Plinio describe así la costa: «la colonia de Ariminum, con los ríos Ariminus y Aprusa; luego el río Rubicón, en otro tiempo la frontera de Italia». El Ariminus baja de los montes de los umbros; en primavera trae mucha agua y mucha piedra. Nota de hoy: lo llaman Marecchia, y en el siglo XX se desvió su último tramo lejos de la ciudad.',-188,30,I,R_(['Plinio III 115'],[]));
  ariSt(I,'ari_aprusa','El puente del Aprusa','PONS','Antes de llegar al Arco, la Flaminia cruza el Aprusa por un puente de piedra. Es un río pequeño, que en verano casi se seca. Nota de hoy: se llama Ausa.',236,-56,I,R_([],[],['La forma del puente es supuesta.']));
  ariSt(I,'ari_montanara','La puerta Montanara','PORTA','Por esta puerta de dos arcos, uno para cada sentido, sale el camino que cruza los Apeninos hacia Arretium. Es de la época de Sila. Nota de hoy: se desmontó en el siglo XX y se volvió a levantar a pocos pasos de su sitio.',36,70,I,R_([],['Comune di Rimini, Porta Montanara']));
  ariSt(I,'ari_tumbas','Las tumbas de la Flaminia','SEPVLCRA','Como en todas las ciudades romanas, los muertos se entierran fuera de la muralla, a los lados de los caminos. Las inscripciones saludan al viajero: «Tú que pasas, detente y lee». Más allá, una posada para los que llegan tarde y no quieren entrar de noche.',282,-56,I,R_([],['Comune di Rimini, necrópolis de la Vía Flaminia']));
  ariSt(I,'ari_campos','Los campos en cuadrícula','LIMITES','Al fundar la colonia, los agrimensores dividieron la llanura en grandes cuadrados con caminos rectos. Cada colono recibió su lote. Aquí se cultiva trigo y vid, y en las granjas se crían cerdos y gallinas.',-2,98,I,R_(['Frontino, De limitibus'],[]));
  ariSt(I,'ari_domus','Las casas','DOMVS','Las casas ricas tienen el suelo de mosaico, en blanco y negro o de colores, y las paredes pintadas. Nota de hoy: cerca del foro se ha excavado la «casa del cirujano», de unos ciento setenta años después: allí apareció el mayor conjunto de instrumentos de cirugía de época romana, unos ciento cincuenta.',-75,-62,I,R_([],['Comune di Rimini, Domus del Chirurgo'],['Nota de hoy: la casa del cirujano es posterior.']));}

// ---------------------------------------------------------------- cuatro personajes inventados (Gayo Cesio, el de la Flaminia, ya estaba)
const ARI_NPC={
 pes:{at:['ari_playa'],dx:4,dz:3,ic:'🐟',name:'Sexto, pescador',sub:'vara su barca en la playa',look:{short:true,noHimation:true,chiton:'#7a8a8a',hair:'#3a2a1e',beard:true},
  hi:'«Esta noche hubo buena pesca: salmonetes y un par de lenguados. ¿Quieres ver?».',
  t:[['¿Cómo pescáis?','Con redes. Salimos de noche con una lámpara en la proa, que atrae a los peces, y echamos la red en semicírculo. Al amanecer volvemos, varamos la barca y las mujeres limpian el pescado para el foro.'],
     ['¿Qué hacéis con lo que sobra?','Se sala. Se abre, se limpia y se pone en tinajas entre capas de sal. Con las tripas y los peces pequeños se hace garum, la salsa que todo el mundo echa a la comida, aunque huele tan fuerte que los talleres tienen que estar lejos de las casas.']],src:'Plinio IX y XXXI 93-95. Nombre inventado.'},
 nav:{at:['ari_puerto'],dx:-4,dz:3,ic:'⚓',name:'Cornelia, armadora',sub:'tiene dos barcazas en el puerto',look:{female:true,chiton:'#6a5a7a',himation:'#a89070',hair:'#2a1e14',veil:true},
  hi:'«Mis barcazas llevan la carga de los barcos grandes al muelle. Hoy llega aceite de Istria».',
  t:[['¿Una mujer dueña de barcos?','Las heredé de mi marido. No soy la única: hay mujeres que tienen tiendas, talleres, tierras y barcos. Lo que no puedo es votar ni ser magistrada, pero los negocios los llevo yo, y el capataz me rinde cuentas cada tarde.'],
     ['¿Por qué no entran los barcos grandes?','La boca del río tiene poca agua y mucha arena que trae la corriente. Los barcos grandes fondean en el mar y nosotros vamos y venimos con las barcazas. Cuando hay temporal, nadie sale: el Adriático es traicionero.']],src:'Escena verosímil; nombre inventado.'},
 agr:{at:['ari_campos'],dx:4,dz:-3,ic:'📐',name:'Quinto, agrimensor',sub:'mide lindes con la groma',look:{chiton:'#c8b890',himation:'#6a5a44',hair:'#4a3626'},
  hi:'«No pises la linde, por favor: estoy alineando la groma».',
  t:[['¿Qué es la groma?','Una cruz de madera sobre un palo, con cuatro plomadas colgando de los brazos. Mirando por dos plomadas a la vez se trazan líneas rectas y ángulos rectos. Con ella se dividió todo este campo en cuadrados iguales cuando se fundó la colonia.'],
     ['¿Para qué te llaman ahora?','Para pleitos. Un vecino corre un mojón por la noche, el río se lleva una orilla y nadie sabe dónde acaba cada campo… Yo voy con el plano de bronce de la colonia y la groma, y lo resuelvo.']],src:'Frontino, De agrorum qualitate; Hyginus Gromaticus. Nombre inventado.'},
 pos:{at:['ari_tumbas','arco_augusto'],dx:-4,dz:-3,ic:'🍷',name:'Vibia, posadera',sub:'tiene la posada de la Flaminia',look:{female:true,chiton:'#a86a3a',himation:'#6a4a2e',hair:'#3a2618'},
  hi:'«¿Cama, cena y forraje para la mula? Aquí, fuera del Arco, antes del puente».',
  t:[['¿Quién se para aquí?','Todo el que viene de Roma por la Flaminia: mensajeros del correo, mercaderes, soldados que van a la frontera del Danubio, familias. Si llegan de noche, prefieren no entrar en la ciudad y salen al alba hacia la Emilia.'],
     ['¿Qué se come en tu posada?','Pan, legumbres, queso, pescado de la playa y vino de estos campos, aguado. Para los ricos tengo un poco de jamón y de vino mejor. Las mulas, cebada y heno: eso se paga aparte.']],src:'Escena verosímil; nombre inventado.'}};
const ARI_P={};
QJ.h.ari=function(arg){const D=ARI_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['ari80',()=>{if(!ARI80.on||!qjRO()||HJ_OFF)return;for(const k in ARI_NPC){const D=ARI_NPC[k];if(ARI_P[k])continue;ARI_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:ari:'+k,D.name,D.sub);if(ARI_P[k])ARI80.npc++;}}]);

function ari80Report(){if(!ARI80.on)return 'Ariminum del 80: apagada (?ari80=0)';if(MODE!=='roma')return 'Ariminum del 80: solo en el modo Roma';
  return 'Ariminum del 80: '+(ARI80.built?'construida':'sin construir')+' · '+ARI80.lots+' casas · '+ARI80.steles+' estelas · '+ARI80.npc+'/4 personajes · '+ARI80.mesh+' mallas'+(ARI80.err?' · error: '+ARI80.err:'');}
