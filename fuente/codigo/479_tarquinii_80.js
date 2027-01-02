// ============================================================ TARQUINII EN EL AÑO 80 d.C. (21/12)  ·  ?tq80=0 vuelve al mapa anterior
// El mapa de «Etruria · Tarquinii» tenía unas casas en una loma, un templo sobre una plataforma, catorce túmulos sueltos y una
// tumba pintada; los «mapas fieles» añadían otro templo y cuatro túmulos. Ahora:
//  · la meseta de la Civita, con sus cortados de tufo y la muralla etrusca en el borde; cuatro puertas a las que se sube
//    por caminos tallados en la roca; arriba, el municipio romano: foro, templo, basílica, calles y casas; al este, el gran
//    templo etrusco sobre su plataforma (la «Ara della Regina») y los elogios de los Espurinna;
//  · enfrente, separada por un valle, la colina larga de Monterozzi, la ciudad de los muertos: túmulos con anillo de piedra,
//    puertas de cámaras y una tumba pintada en la que se puede entrar (banquete, leopardos, danzas, el mar);
//  · el río Marta, que baja por el oeste hasta el mar, con dos puentes; la llanura de la costa con trigo, lino, viñas
//    y olivos; las balsas del lino; el campo donde, según la leyenda, salió Tages del surco;
//  · en la costa, la Vía Aurelia y Graviscas, el puerto: colonia amurallada, muelle en el río, barcas y barcos, y el
//    viejo santuario de los mercaderes griegos con el ancla de Sóstrato.
// Licencias: todo, reducido; la muralla, mucho más corta; el foro y sus edificios, de sitio y forma supuestos; el ancla de
//   Sóstrato, visible (estaría enterrada o guardada); la tumba pintada, una mezcla de varias.
// Fuentes: Livio I 34, V 1, IX 36, XXVIII 45, XL 29; Cicerón, Sobre la adivinación II 50-51; Virgilio, Eneida X 184;
//   Heródoto IV 152; Plinio III 51-52, XIX 16-18 y XXXV 152; Estrabón V 2, 2 y 2, 8; Dionisio de Halicarnaso III 46-48;
//   Elogia Tarquiniensia (M. Torelli, 1975); S. Steingräber, Abundance of Life (2006); M. Torelli, Gravisca (1971-).
const TQ80={on:!/[?&]tq80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,tum:0,err:null,I:null,res:[],rampH:null,tombH:null};
const TQ_TOP=36;
const TQ_WALL=[[-40,-200],[0,-250],[130,-262],[250,-245],[310,-200],[305,-140],[260,-95],[130,-82],[20,-100],[-40,-140]];
const TQ_G={w:[-40,-170],n:[100,-259.2],s:[190,-88],e:[307.5,-170]};
// los caminos que suben a las puertas, tallados en la roca: de la puerta a su pie
const TQ_RAMP=[[TQ_G.w,[-150,-120]],[TQ_G.n,[95,-365]],[TQ_G.s,[180,-25]],[TQ_G.e,[420,-155]]];
const TQ_RIDGE=[[-210,80],[270,35]];
const TQ_RIV=[[-320,-470],[-300,-350],[-278,-200],[-282,-60],[-272,80],[-244,200],[-216,300],[-206,360]];
const TQ_AUR=[[-575,257],[-400,252],[-257,247.7],[-207,246.2],[-130,244],[0,240],[200,234],[400,228],[520,262],[575,285]];
const TQ_BR1=[-253,-211],TQ_BR2=[-297,-254];   // los dos puentes del Marta: el de la Aurelia y el del camino del oeste
const TQ_GRV={x:-130,z:282,hx:45,hz:25};
const TQ_C={fo:[130,-195,30,17],tp:[130,-224],ba:[130,-148],ara:[240,-200],tomb:[40,57],san:[-40,296],qy:[-203,262,306],inn:[95,222]};
const TQ_ROUTES={ciminia:[[310,-170],[420,-155],[549,-120]],lunae:[[100,-262],[95,-365],[-40,-460],[-134,-549]],aemilia:[[100,-262],[95,-365],[110,-450],[134,-549]]};
function tqInit(){if(!TQ80.I)TQ80.I=ISLANDS.find(i=>i.id==='etruria');return TQ80.I;}
function tqPolyD(lx,lz){const P=TQ_WALL;let inside=false,m=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];
  if((a[1]>lz)!==(b[1]>lz)&&lx<(b[0]-a[0])*(lz-a[1])/(b[1]-a[1])+a[0])inside=!inside;m=Math.min(m,ostSegD(lx,lz,a,b));}
  return inside?-m:m;}
function tqIn(lx,lz,w){return tqPolyD(lx,lz)<-(w||6);}
function tqCoast(lx){return 328+9*Math.sin(lx*0.011+0.6);}
function tqLineD(lx,lz,P){let best=1e9;for(let i=0;i<P.length-1;i++)best=Math.min(best,ostSegD(lx,lz,P[i],P[i+1]));return best;}
function tqBed(lz){return Math.max(0.3,lerp(9,0.3,Math.min(1,Math.max(0,(lz+470)/800))));}
function tqAurZ(lx){const P=TQ_AUR;for(let i=0;i<P.length-1;i++)if(lx<=P[i+1][0])return lerp(P[i][1],P[i+1][1],(lx-P[i][0])/(P[i+1][0]-P[i][0]));return P[P.length-1][1];}
function tqDeck(k){return k===1?tqBed(247)+5.3:tqBed(30)+5.9;}
// el relieve sin la meseta: la llanura, la costa, la colina de Monterozzi y el valle del río
function tqBase(lx,lz){const cl=tqCoast(lx);
  if(lz>cl)return lerp(0.2,-5,tibSS(Math.min(1,(lz-cl)/45)));
  let b=lz>140?lerp(6.5,1.0,(lz-140)/(cl-140)):lz>-40?lerp(10,6.5,(lz+40)/180):10+Math.min(4,(-40-lz)*0.012);
  b+=(fbm(lx*0.007+2.1,lz*0.007-1.3)-0.45)*3;
  let v=lerp(0.9,b,tibSS(Math.min(1,(cl-lz)/35)));
  {const d=ostSegD(lx,lz,TQ_RIDGE[0],TQ_RIDGE[1]);if(d<80)v+=18*(1-tibSS(d/80));}
  {const d=tqLineD(lx,lz,TQ_RIV);if(d<48){const bed=tqBed(lz);v=Math.min(v,lerp(bed,v,d<7?0:tibSS((d-7)/41)));}}
  return v;}
function tqFlat(v,lx,lz,cx,cz,hx,hz,h,bl){const d=tibRR(lx,lz,cx,cz,hx,hz,2);return d<bl?lerp(h,v,tibSS(Math.max(0,d)/bl)):v;}
function tqShape(lx,lz){let v=tqBase(lx,lz);
  // la meseta de la ciudad, con los cortados de tufo
  const pd=tqPolyD(lx,lz);
  if(pd<=0)v=TQ_TOP+(fbm(lx*0.02,lz*0.02)-0.45)*0.8*Math.min(1,-pd/20);else if(pd<50)v=lerp(TQ_TOP,v,Math.pow(tibSS(pd/50),0.55));
  // los caminos tallados que suben a las puertas
  if(pd>-4){if(!TQ80.rampH)TQ80.rampH=TQ_RAMP.map(r=>tqBase(r[1][0],r[1][1]));
    TQ_RAMP.forEach(([g,e],i)=>{const t=paeSegT(lx,lz,g,e),px=g[0]+(e[0]-g[0])*t,pz=g[1]+(e[1]-g[1])*t,d=Math.hypot(lx-px,lz-pz);
      if(d<13){const tg=lerp(TQ_TOP,TQ80.rampH[i],tibSS(t)),w=1-tibSS(Math.max(0,d-4.5)/8.5);v=lerp(v,tg,w);}});}
  // el sitio de la tumba pintada, llano
  {if(TQ80.tombH==null)TQ80.tombH=tqBase(TQ_C.tomb[0],TQ_C.tomb[1]);v=tqFlat(v,lx,lz,TQ_C.tomb[0],TQ_C.tomb[1]+2,8,9,TQ80.tombH,10);}
  // Graviscas, en un llano junto al mar
  {const G=TQ_GRV;v=tqFlat(v,lx,lz,G.x,G.z,G.hx+4,G.hz+4,2.4,14);}
  // las cabezas de los puentes
  {const y1=tqDeck(1)-0.3,y2=tqDeck(2)-0.3;
   v=tqFlat(v,lx,lz,TQ_BR1[0]-4,tqAurZ(TQ_BR1[0]),5,6,y1,16);v=tqFlat(v,lx,lz,TQ_BR1[1]+4,tqAurZ(TQ_BR1[1]),5,6,y1,16);
   v=tqFlat(v,lx,lz,TQ_BR2[0]-4,30,5,6,y2,18);v=tqFlat(v,lx,lz,TQ_BR2[1]+4,30,5,6,y2,18);}
  return v;}
if(TQ80.on){const f=sqm0;SQM['etruria']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='etruria'||MODE!=='roma')return r;const I=tqInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=550)return r;const v=tqShape(lx,lz);return m>490?lerp(v,r,tibSS((m-490)/60)):v;};}
const TQ_TUFC=new THREE.Color('#b48d5e'),TQ_EAR=new THREE.Color('#b9a582'),TQ_SAND=new THREE.Color('#dccba0');
function tqCol(lx,lz,h,c){const pd=tqPolyD(lx,lz);
  if(pd<6)c.lerp(TQ_EAR,0.45*(1-tibSS(Math.max(0,pd)/6)));else if(pd<60)c.lerp(TQ_TUFC,0.7*(1-tibSS(Math.abs(pd-22)/32)));
  const cl=tqCoast(lx);if(h>-0.5&&lz>cl-26)c.lerp(TQ_SAND,0.85*(1-tibSS(Math.max(0,cl-14-lz)/12)));}
function tqPre(){if(!TQ80.on||MODE!=='roma')return;const I=tqInit();if(!I)return;try{
  const old=[I.civ,I.ara,I.necro].filter(Boolean);I.pads=I.pads.filter(p=>!old.includes(p));
  I.town={x:I.x+130,z:I.z-170,r:30,h:TQ_TOP,house:true};
  if(I.arrive)I.arrive.h=Math.max(1.6,tqShape(I.arrive.x-I.x,I.arrive.z-I.z));
  I.tint=(x,z,h,c)=>tqCol(x-I.x,z-I.z,h,c);GR_URB.push([I.x-40,I.z-262,I.x+310,I.z-82]);GR_URB.push([I.x+TQ_C.tomb[0]-6,I.z+TQ_C.tomb[1]-5,I.x+TQ_C.tomb[0]+6,I.z+TQ_C.tomb[1]+12]);}catch(e){TQ80.err='pre: '+String(e.message||e).slice(0,80);}}
if(TQ80.on&&typeof defineRomaDests==='function'){const f=defineRomaDests;defineRomaDests=function(){const r=f.apply(this,arguments);tqPre();return r;};}
if(TQ80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='etruria'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z,h=P.getY(i);if(Math.abs(lx)>520||lz<-330||(lz>-20&&lz<290))continue;
    c.setRGB(A.getX(i),A.getY(i),A.getZ(i));tqCol(lx,lz,h,c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){TQ80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!TQ80.on||!I||I.id!=='etruria'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in TQ_ROUTES){const q=TQ_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(Math.max(1.6,terrainH(p[0],p[1])));}};}
// los mapas fieles viejos (otro templo y cuatro túmulos) ya no hacen falta
if(TQ80.on&&typeof MF!=='undefined'&&MF.etruria)MF.etruria.build=function(){};
Object.assign(OSTC,{trav:OSTC.trav||'#e3dccb',field:OSTC.field||'#b9a865',grn:OSTC.grn||'#7d8f4a',vine:OSTC.vine||'#56703a',net:OSTC.net||'#b3a684',canvas:OSTC.canvas||'#cfc2a4',
  bronze:OSTC.bronze||'#7a5a2e',ttuf:'#a8855a',nenf:'#8d8a80',flax:'#8fa3c0',flax2:'#a9b58a',oliv:'#6f7d55',hay:'#cdb86e',terr:'#b8643a'});

function tqSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);TQ80.steles++;}catch(e){TQ80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function tqRes(I,lx,lz,w,d){TQ80.res.push({x:I.x+lx,z:I.z+lz,w,d,a:0,reserve:true,noFlat:true});}
if(TQ80.on){const f=destTrees;destTrees=function(I,n,k){if(!I||I.id!=='etruria'||MODE!=='roma'||!TQ80.res.length)return f.apply(this,arguments);const n0=footprints.length;footprints.push(...TQ80.res);
  try{return f.apply(this,arguments);}finally{footprints.splice(n0,TQ80.res.length);}};}
function tqStreet(B,I,a,b,w,inside){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/3);let run=null;
  for(let k=0;k<=n;k++){const x=lerp(a[0],b[0],k/n),z=lerp(a[1],b[1],k/n),ok=inside(x,z)&&ostFree(x,z,1,1,1.5);if(ok){if(!run)run=[[x,z],[x,z]];else run[1]=[x,z];}
    if((!ok||k===n)&&run){if(Math.hypot(run[1][0]-run[0][0],run[1][1]-run[0][1])>10)praRoad(B,I,run,w);run=null;}}}
// una muralla con torres y puertas en arco (la de la ciudad, de bloques de tufo; la de Graviscas, más baja)
function tqWalls(B,I,P0,gates,h,th,col){const P=P0.concat([P0[0]]);
  for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L,ry=Math.atan2(ux,uz),cuts=[];
    for(const g of gates){const t=(g[0]-a[0])*ux+(g[1]-a[1])*uz;if(t>0&&t<L&&ostSegD(g[0],g[1],a,b)<3)cuts.push(t);}cuts.sort((p,q)=>p-q);
    const gap=5.5,spans=[];let t0=0;for(const c of cuts){spans.push([t0,c-gap]);t0=c+gap;}spans.push([t0,L]);
    for(const[s0,s1]of spans){const n=Math.max(1,Math.ceil((s1-s0)/14));for(let k=0;k<n;k++){const p0=s0+(s1-s0)*k/n,p1=s0+(s1-s0)*(k+1)/n,ax=I.x+a[0]+ux*p0,az=I.z+a[1]+uz*p0,bx=I.x+a[0]+ux*p1,bz=I.z+a[1]+uz*p1,mx=(ax+bx)/2,mz=(az+bz)/2;
      const gy=Math.min(terrainH(ax,az),terrainH(bx,bz),terrainH(mx,mz));B.bx(col,mx,gy+h/2-1.5,mz,th,h+3,p1-p0+0.2,ry);B.bx(col,mx,gy+h+0.2,mz,th+0.3,0.4,p1-p0+0.2,ry);addSeg(ax,az,bx,bz,th/2);}}
    {const tx=I.x+a[0],tz=I.z+a[1],gy=terrainH(tx,tz);B.bx(col,tx,gy+(h+2)/2-1.5,tz,5.5,h+5,5.5,ry);addBox(tx,tz,5.5,5.5,ry);ostOcc(a[0],a[1],7,7);}
    for(const t of cuts){const gx=a[0]+ux*t,gz=a[1]+uz*t,X=I.x+gx,Z=I.z+gz,gy=terrainH(X,Z);
      for(const s of[-1,1]){const tx=X+ux*s*(gap+2.8),tz=Z+uz*s*(gap+2.8);B.bx(col,tx,gy+(h+3)/2-1.5,tz,5.6,h+6,5.6,ry);addBox(tx,tz,5.6,5.6,ry);}
      try{arch({x:X,z:Z,rot:ry+Math.PI/2,W:gap*2,D:th+1.4,H:h+2.5});}catch(e){B.bx(col,X,gy+h,Z,th+1,2.4,gap*2,ry);}
      ostOcc(gx,gz,16,16);}}}
// las pinturas de la tumba: sobre lienzos de 1024 píxeles, con el estilo de Tarquinii (los hombres, de piel rojiza; las mujeres, claras)
function tqFig(g,x,y,s,skin,cloth,o){o=o||{};g.save();g.translate(x,y);if(o.flip)g.scale(-1,1);
  g.fillStyle=cloth;g.beginPath();g.moveTo(-7*s,-30*s);g.lineTo(7*s,-30*s);g.lineTo((o.skirt?14:8)*s,0);g.lineTo(-(o.skirt?14:8)*s,0);g.closePath();g.fill();
  g.fillStyle=skin;g.beginPath();g.arc(0,-37*s,6*s,0,TAU);g.fill();g.fillStyle='#2a1a10';g.beginPath();g.arc(-1*s,-40*s,6*s,Math.PI,TAU);g.fill();
  g.strokeStyle=skin;g.lineWidth=3*s;g.lineCap='round';g.beginPath();const a1=o.arms||[-0.6,0.6];
  for(const a of a1){g.moveTo(0,-27*s);g.lineTo(Math.sin(a)*16*s,-27*s-Math.cos(a)*16*s);}g.stroke();
  if(!o.skirt){g.beginPath();g.moveTo(-3*s,0);g.lineTo(-6*s+(o.step||0)*s,14*s);g.moveTo(3*s,0);g.lineTo(6*s-(o.step||0)*s,14*s);g.stroke();}
  g.restore();}
function tqTree(g,x,y,h){g.strokeStyle='#4f6b2e';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h);g.stroke();g.fillStyle='#5f7f3a';
  for(let i=0;i<6;i++){g.beginPath();g.ellipse(x+(i%2?7:-7),y-h*0.35-i*h*0.11,7,3,i%2?0.5:-0.5,0,TAU);g.fill();}g.fillStyle='#a8392b';for(let i=0;i<3;i++){g.beginPath();g.arc(x+(i-1)*6,y-h*0.6-i*6,2.2,0,TAU);g.fill();}}
function tqBands(g,w,h){g.fillStyle='#eadcb8';g.fillRect(0,0,w,h);g.fillStyle='#9a2f22';g.fillRect(0,h-34,w,10);g.fillStyle='#2a1e16';g.fillRect(0,h-24,w,6);g.fillStyle='#b5523a';g.fillRect(0,h-18,w,18);
  for(let i=0;i<w;i+=32){g.fillStyle=i%64?'#9a2f22':'#2f5a4a';g.fillRect(i,0,32,9);}}
function tqPaint(kind){const W=1024,H=kind==='banq'?440:384;return canvasTex(W,H,(g)=>{tqBands(g,W,H);const fl=H-40;
  if(kind==='banq'){   // el frontón con dos leopardos frente a un árbol, y debajo el banquete: tres lechos con parejas, músicos y criados
    g.fillStyle='#e3cfa2';g.beginPath();g.moveTo(0,130);g.lineTo(W/2,16);g.lineTo(W,130);g.closePath();g.fill();g.strokeStyle='#9a2f22';g.lineWidth=6;g.stroke();
    for(const s of[-1,1]){const cx=W/2+s*150;g.fillStyle='#d8a24a';g.beginPath();g.ellipse(cx,100,58,17,0,0,TAU);g.fill();g.beginPath();g.arc(cx-s*58,86,13,0,TAU);g.fill();
      g.fillStyle='#3a2a1a';for(let i=0;i<14;i++){g.beginPath();g.arc(cx-50+((i*37)%100),92+((i*13)%18),2.6,0,TAU);g.fill();}g.strokeStyle='#d8a24a';g.lineWidth=5;g.beginPath();g.moveTo(cx+s*55,98);g.quadraticCurveTo(cx+s*85,60,cx+s*70,50);g.stroke();
      for(const k of[-40,-15,20,45]){g.beginPath();g.moveTo(cx+k,110);g.lineTo(cx+k,126);g.stroke();}}
    tqTree(g,W/2,128,70);
    for(let i=0;i<3;i++){const kx=110+i*300;g.fillStyle='#7a4a2a';g.fillRect(kx-80,fl-60,170,12);g.fillRect(kx-76,fl-48,8,48);g.fillRect(kx+78,fl-48,8,48);g.fillStyle='#e9e2d0';g.fillRect(kx-82,fl-74,174,16);
      g.fillStyle='#c9b56a';g.beginPath();g.ellipse(kx-70,fl-82,14,10,0,0,TAU);g.fill();
      // él, recostado y con una copa; ella, a su lado
      g.save();g.translate(kx-30,fl-74);g.rotate(-0.35);g.fillStyle='#2f5a4a';g.fillRect(-12,-40,26,40);g.restore();g.fillStyle='#a8502e';g.beginPath();g.arc(kx-38,fl-122,9,0,TAU);g.fill();
      g.strokeStyle='#a8502e';g.lineWidth=4;g.beginPath();g.moveTo(kx-26,fl-100);g.lineTo(kx-4,fl-118);g.stroke();g.fillStyle='#2a1e16';g.beginPath();g.ellipse(kx,fl-120,9,3,0,0,TAU);g.fill();
      g.save();g.translate(kx+30,fl-74);g.rotate(-0.25);g.fillStyle='#a8392b';g.fillRect(-12,-42,26,42);g.restore();g.fillStyle='#f3e3cf';g.beginPath();g.arc(kx+26,fl-124,9,0,TAU);g.fill();
      g.fillStyle='#2a1a10';g.beginPath();g.arc(kx+26,fl-128,9,Math.PI,TAU);g.fill();g.fillStyle='#d8a24a';g.fillRect(kx+19,fl-138,14,5);
      if(i<2){tqFig(g,kx+150,fl,1.5,'#a8502e','#e9e2d0',{arms:[-1.2,-0.9]});g.fillStyle='#2a1e16';g.fillRect(kx+158,fl-80,22,3);}}
    tqTree(g,40,fl,90);tqTree(g,W-40,fl,90);}
  else if(kind==='danza'){   // bailarines y músicos entre arbolillos: flauta doble y lira
    for(let i=0;i<6;i++){const x=90+i*165,fem=i%2===0;tqTree(g,x-80,fl,70+((i*17)%30));
      tqFig(g,x,fl,2,fem?'#f3e3cf':'#a8502e',fem?'#3a6a8a':'#a8392b',{skirt:fem,arms:fem?[-2.2,1.2]:[-1.6,0.4],step:i%3*2,flip:i%2===1});
      if(i===1){g.strokeStyle='#2a1e16';g.lineWidth=2;g.beginPath();g.moveTo(x+4,fl-74);g.lineTo(x+34,fl-60);g.moveTo(x+4,fl-74);g.lineTo(x+32,fl-80);g.stroke();}
      if(i===4){g.strokeStyle='#d8a24a';g.lineWidth=3;g.beginPath();g.arc(x+24,fl-58,13,Math.PI*0.9,Math.PI*2.1);g.stroke();}}}
  else {   // el mar: una barca con pescadores, delfines que saltan, pájaros de colores y un muchacho que se tira al agua desde una roca
    g.fillStyle='#6f9fb0';g.fillRect(0,fl-110,W,110);g.strokeStyle='#e9e2d0';g.lineWidth=2;for(let y=fl-100;y<fl;y+=14){g.beginPath();for(let x=0;x<=W;x+=16)g.lineTo(x,y+Math.sin(x*0.05+y)*3);g.stroke();}
    g.fillStyle='#7a4a2a';g.beginPath();g.moveTo(300,fl-106);g.lineTo(480,fl-106);g.lineTo(450,fl-80);g.lineTo(330,fl-80);g.closePath();g.fill();g.fillStyle='#e9e2d0';g.beginPath();g.arc(390,fl-150,6,0,TAU);g.fill();
    tqFig(g,350,fl-106,1.3,'#a8502e','#e9e2d0',{arms:[0.8,1.2]});tqFig(g,430,fl-106,1.3,'#a8502e','#2f5a4a',{arms:[-0.8,-1.4]});
    g.fillStyle='#8a6a4a';g.beginPath();g.moveTo(720,fl-80);g.lineTo(760,fl-210);g.lineTo(840,fl-230);g.lineTo(880,fl-80);g.closePath();g.fill();
    g.save();g.translate(700,fl-150);g.rotate(-1.2);tqFig(g,0,0,1.4,'#a8502e','#a8502e',{arms:[-0.1,0.1]});g.restore();
    for(const[x,s]of[[120,1],[560,-1],[960,1]]){g.fillStyle='#3a4a5a';g.beginPath();g.ellipse(x,fl-118,30,9,s*0.5,0,TAU);g.fill();g.beginPath();g.moveTo(x-s*26,fl-124);g.lineTo(x-s*40,fl-136);g.lineTo(x-s*34,fl-114);g.fill();}
    const bc=['#a8392b','#3a6a8a','#d8a24a','#2f5a4a'];for(let i=0;i<16;i++){const x=40+i*62,y=60+(i*37)%120;g.strokeStyle=bc[i%4];g.lineWidth=4;g.beginPath();g.moveTo(x-12,y-6);g.quadraticCurveTo(x-4,y-2,x,y+2);g.quadraticCurveTo(x+4,y-2,x+12,y-6);g.stroke();}}});}
function tqCheck(){const t=canvasTex(128,128,(g)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#9a2f22':'#eadcb8';g.fillRect(i*16,j*16,16,16);}});t.repeat.set(4,3);return t;}
// la tumba pintada: un túmulo con anillo de piedra; un pasillo baja a la cámara, que se puede recorrer
function tqTomb(B,I,lx,lz){const x=I.x+lx,z=I.z+lz,gy=terrainH(x,z)-0.05,W=8,D=7,H=3.4,R=10.5,tint='#ddd3c0';
  const mat=(k)=>new THREE.MeshBasicMaterial({map:tqPaint(k),color:tint,side:THREE.DoubleSide}),plain=new THREE.MeshBasicMaterial({color:'#cdbf9c'}),stone=lam('#9a8a6a');
  const walls=[[W,0.3,0,-D/2,mat('banq'),4],[0.3,D,-W/2,0,mat('danza'),0],[0.3,D,W/2,0,mat('mar'),1]];
  for(const[w,d,ox,oz,m,face]of walls){const ms=[stone,stone,stone,stone,stone,stone];ms[face]=m;const me=new THREE.Mesh(new THREE.BoxGeometry(w,H,d),ms);me.position.set(x+ox,gy+H/2,z+oz);scene.add(me);}
  for(const s of[-1,1]){const me=new THREE.Mesh(new THREE.BoxGeometry((W-2.2)/2,H,0.3),[stone,stone,stone,stone,stone,plain]);me.position.set(x+s*(W/4+0.55),gy+H/2,z+D/2);scene.add(me);}
  {const me=new THREE.Mesh(new THREE.BoxGeometry(2.2,H-2.4,0.3),[stone,stone,stone,stone,stone,plain]);me.position.set(x,gy+2.4+(H-2.4)/2,z+D/2);scene.add(me);}
  {const ce=new THREE.MeshBasicMaterial({map:tqCheck(),color:tint}),me=new THREE.Mesh(new THREE.BoxGeometry(W+0.6,0.4,D+0.6),[stone,stone,stone,ce,stone,stone]);me.position.set(x,gy+H+0.2,z);scene.add(me);}
  {const me=new THREE.Mesh(new THREE.PlaneGeometry(W,D),new THREE.MeshBasicMaterial({color:'#a8946e'}));me.rotation.x=-Math.PI/2;me.position.set(x,gy+0.14,z);scene.add(me);}
  // un banco de piedra y, encima, el sarcófago con el difunto recostado
  B.bx('nenf',x,gy+0.35,z-D/2+1,W-1,0.7,1.4);B.bx('nenf',x+1.4,gy+1.1,z-D/2+1,2.6,0.8,1);B.bx('nenf',x+0.6,gy+1.75,z-D/2+1,1.2,0.5,0.7);B.cy('nenf',x+1.4,gy+2.15,z-D/2+1,0.25,0.4);
  B.bx('terr',x-2.4,gy+0.95,z-D/2+1,0.4,0.5,0.4);B.cy('bronze',x-1.6,gy+0.85,z-D/2+1,0.2,0.3);
  addSeg(x-W/2,z-D/2,x+W/2,z-D/2,0.2);addSeg(x-W/2,z-D/2,x-W/2,z+D/2,0.2);addSeg(x+W/2,z-D/2,x+W/2,z+D/2,0.2);addSeg(x-W/2,z+D/2,x-1.1,z+D/2,0.2);addSeg(x+1.1,z+D/2,x+W/2,z+D/2,0.2);
  // el túmulo de tierra con su anillo de tufo, y el pasillo de entrada
  const mo=new THREE.Mesh(new THREE.SphereGeometry(R,28,10,0,TAU,0,Math.PI/2),lam('#7f8a56'));mo.scale.y=0.48;mo.position.set(x,gy+H-0.8,z);mo.castShadow=true;scene.add(mo);
  B.cy('ttuf',x,gy+H/2-0.4,z,R,H+0.4);
  for(let i=0;i<20;i++){const a0=i/20*TAU,a1=(i+1)/20*TAU,am=(a0+a1)/2;if(Math.abs(Math.sin(am)-1)<0.02||(Math.sin(am)>0.97))continue;addSeg(x+Math.cos(a0)*R,z+Math.sin(a0)*R,x+Math.cos(a1)*R,z+Math.sin(a1)*R,0.3);}
  for(const s of[-1,1]){B.bx('ttuf',x+s*1.4,gy+H/2,z+D/2+(R-D/2)/2+0.4,0.6,H,R-D/2+1);addSeg(x+s*1.2,z+D/2,x+s*1.2,z+R+0.6,0.3);}
  B.bx('ttuf',x,gy+H-0.2,z+R+0.3,3.4,0.8,0.8);
  footprints.push({x,z,r:R+1,name:'Tumba pintada'});ostOcc(lx,lz,R*2+4,R*2+8);}

function tq80(I){if(!TQ80.on||TQ80.built||!I||I.id!=='etruria'||MODE!=='roma')return;TQ80.built=true;TQ80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,C=TQ_C,G=(lx,lz)=>terrainH(X(lx),Z(lz)),GT=TQ_G,y0=TQ_TOP;const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh,tombs:OST80.tombs};
  let seed=479080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={ciminia:[549,-120],lunae:[-134,-549],aemilia:[134,-549]};try{const E=edgeSlots('etruria');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  const AR=I.arrive?[I.arrive.x-I.x,I.arrive.z-I.z]:[-331,30];ostOcc(AR[0],AR[1],26,26);
  // --- el río Marta, del lago de Volsinii al mar
  try{addRiver(TQ_RIV.map(p=>[X(p[0]),Z(p[1])]),12,{dep:1.6,name:'El Marta',color:'#5f7f7a'});}catch(e){TQ80.err='río: '+String(e.message||e).slice(0,80);}
  // --- los dos puentes
  {const z1=tqAurZ(TQ_BR1[0]),z2=tqAurZ(TQ_BR1[1]),L=TQ_BR1[1]-TQ_BR1[0];try{ascBridge(B,I,[TQ_BR1[0],z1],[TQ_BR1[1],z2],tqDeck(1),[[L/2-11,3.6],[L/2,4.6],[L/2+11,3.6]],7.5);}catch(e){TQ80.err='puente 1: '+String(e.message||e).slice(0,80);}
   ostOcc((TQ_BR1[0]+TQ_BR1[1])/2,(z1+z2)/2,L+6,12);}
  {const L=TQ_BR2[1]-TQ_BR2[0];try{ascBridge(B,I,[TQ_BR2[0],30],[TQ_BR2[1],30],tqDeck(2),[[L/2-11,3.4],[L/2,4.4],[L/2+11,3.4]],6.5);}catch(e){TQ80.err='puente 2: '+String(e.message||e).slice(0,80);}
   ostOcc((TQ_BR2[0]+TQ_BR2[1])/2,30,L+6,12);}
  // --- los caminos: la Aurelia por la costa; el del oeste, del puente a la puerta; el de Graviscas, por encima de Monterozzi; los de los montes
  praRoad(B,I,TQ_AUR.filter(p=>p[0]<=TQ_BR1[0]),6.5);praRoad(B,I,TQ_AUR.filter(p=>p[0]>=TQ_BR1[1]),6.5);
  praRoad(B,I,[[AR[0]+6,AR[1]],[TQ_BR2[0],30]],5);praRoad(B,I,[[TQ_BR2[1],30],[-200,8],TQ_RAMP[0][1],GT.w],5);
  praRoad(B,I,[GT.s,TQ_RAMP[2][1],[160,45],[110,150],[30,tqAurZ(30)]],5);
  praRoad(B,I,TQ_ROUTES.ciminia.slice(0,-1).concat([S.ciminia]),5);praRoad(B,I,TQ_ROUTES.lunae.slice(0,-1).concat([S.lunae]),4.5);praRoad(B,I,TQ_ROUTES.aemilia.slice(2,-1).concat([S.aemilia]),4.5);
  praRoad(B,I,[[TQ_GRV.x,tqAurZ(TQ_GRV.x)],[TQ_GRV.x,TQ_GRV.z-TQ_GRV.hz]],4.5);praRoad(B,I,[[C.san[0],tqAurZ(C.san[0])],[C.san[0],C.san[1]-13]],3.5);
  // los caminos tallados quedan libres (sin rocas sueltas ni árboles encima)
  for(const[g,e]of TQ_RAMP){const dx=e[0]-g[0],dz=e[1]-g[1];footprints.push({x:X((g[0]+e[0])/2),z:Z((g[1]+e[1])/2),w:26,d:Math.hypot(dx,dz)+10,a:Math.atan2(dx,dz),noFlat:true});}
  // --- la muralla etrusca en el borde de la meseta, con cuatro puertas
  tqWalls(B,I,TQ_WALL,Object.values(GT),6.5,2.8,'ttuf');
  // --- las calles mayores y el foro
  praRoad(B,I,[[GT.w[0]+6,-170],[GT.e[0]-6,-170]],6);praRoad(B,I,[[100,GT.n[1]+6],[100,-178]],5);praRoad(B,I,[[190,-162],[GT.s[0],GT.s[1]-6]],5);
  {const[fx,fz,hx,hz]=C.fo;B.bx('trav',X(fx),y0+0.08,Z(fz),hx*2,0.16,hz*2);
   for(const s of[-1,1]){const px=fx+s*(hx-3);const n=8;for(let i=0;i<=n;i++)try{addColumn(X(px-s*2.4),y0,Z(fz-hz+i*hz*2/n),0.3,5,0,'tuscan');}catch(e){}
     B.bx('tile',X(px),y0+5.3,Z(fz),6,0.4,hz*2);B.bx('pla',X(px+s*3),y0+2.7,Z(fz),0.8,5.4,hz*2);addSeg(X(px+s*3),Z(fz-hz),X(px+s*3),Z(fz+hz),0.5);
     for(let i=0;i<6;i++)B.bx('dark',X(px+s*2.58),y0+1.2,Z(fz-hz+3+i*5.4),0.06,2.4,1.8);ostOcc(px,fz,7,hz*2);}
   for(const i of[0,1]){const bx=fx-10+i*20,bz=fz+6;B.bx('trav',X(bx),y0+0.8,Z(bz),1.6,1.6,1.6);addBox(X(bx),Z(bz),1.6,1.6,0);try{statue(X(bx),y0+1.6,Z(bz),Math.PI,1,i?'bronze':'marble');}catch(e){}}
   ostOcc(fx,fz,hx*2,hz*2);}
  {const[tx,tz]=C.tp;try{romanTemple({x:X(tx),z:Z(tz),rot:0,W:11,L:18,pod:2.6,colD:0.8,colH:7,nW:4,deep:2,order:'tuscan',name:'Templo del foro de Tarquinii'});}catch(e){TQ80.err='templo: '+String(e.message||e).slice(0,80);}footprints.push({x:X(tx),z:Z(tz),r:11});ostOcc(tx,tz,15,24);}
  {const[bx,bz]=C.ba;B.bx('pla',X(bx),y0+3.6,Z(bz),34,7.2,15);B.bx('tile',X(bx),y0+7.5,Z(bz),35,0.6,16);for(let i=0;i<7;i++)B.bx('dark',X(bx-15+i*5),y0+1.6,Z(bz-7.53),2,3.2,0.08);
   B.bx('trav',X(bx),y0+0.25,Z(bz-8.6),34,0.5,2);addBox(X(bx),Z(bz),34,15,0);footprints.push({x:X(bx),z:Z(bz),w:34,d:15,a:0});ostOcc(bx,bz,36,19);}
  // --- el gran templo etrusco sobre su plataforma de tufo (la «Ara della Regina»), mirando al este, y los elogios de los Espurinna
  {const[ax,az]=C.ara,gy=ostGY(X(ax),Z(az),36,30),top=gy+3.2;B.bx('ttuf',X(ax),gy+1.1,Z(az),36,4.4,30);addPlat(X(ax),Z(az),36,30,0,top);
   for(const[x1,z1,x2,z2]of[[-18,-15,18,-15],[-18,15,18,15],[-18,-15,-18,15],[18,-15,18,-5.2],[18,5.2,18,15]])addSeg(X(ax+x1),Z(az+z1),X(ax+x2),Z(az+z2),0.6);
   try{const sg=grp(X(ax),gy,Z(az),Math.PI/2);stairs(sg,{x:X(ax),z:Z(az)},0,18,10,top-gy,gy,Math.PI/2,TUFA);}catch(e){}
   try{romanTemple({x:X(ax-2),z:Z(az),rot:Math.PI/2,W:20,L:26,pod:2,colD:1.2,colH:7,nW:4,deep:2,order:'tuscan',gy:top,roofMat:M.tile,name:'Gran templo de Tarquinii'});}catch(e){TQ80.err='ara: '+String(e.message||e).slice(0,80);}
   // los caballos alados de terracota, en el frontón
   for(const s of[-1,1]){B.bx('terr',X(ax+12.4),top+13.2,Z(az+s*2.6),0.5,1.6,2.4);B.bx('terr',X(ax+12.4),top+14.3,Z(az+s*1.4),0.4,1,0.6);B.bx('terr',X(ax+12.4),top+13.9,Z(az+s*3.6),0.12,1.2,1.6);}
   footprints.push({x:X(ax),z:Z(az),w:36,d:30,a:0});ostOcc(ax+4,az,46,34);
   for(let i=0;i<3;i++){const ex=ax-26,ez=az+8-i*8;B.bx('trav',X(ex),y0+0.9,Z(ez),2.2,1.8,1.4);addBox(X(ex),Z(ez),2.2,1.4,0);try{statue(X(ex),y0+1.8,Z(ez),-Math.PI/2,1,'marble');}catch(e){}}ostOcc(ax-26,az,6,22);}
  // --- calles secundarias y casas
  const inT=(x,z)=>tqIn(x,z,6);
  for(const x of[30,60,160,220,270])tqStreet(B,I,[x,-262],[x,-82],4,inT);
  for(const z of[-230,-130,-110])tqStreet(B,I,[-40,z],[310,z],4,inT);
  for(let gx=-34;gx<=300;gx+=15)for(let gz=-258;gz<=-86;gz+=14)for(const sc of[1,0.7]){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=(11+rnd()*4)*sc,d=(10+rnd()*4)*sc;if(sc===1&&rnd()<0.25)break;
    let ok=true;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])if(!tqIn(lx+a*w/2,lz+b*d/2,6)){ok=false;break;}if(!ok||!ostFree(lx,lz,w,d,2))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
    if(rnd()<0.4)ostDomus(B,I,lx,lz,w,d,ostRoadD(lx,lz)<8);else ostInsula(B,I,lx,lz,w,d,1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);TQ80.lots++;break;}
  // en los huecos de la meseta, huertos (la ciudad romana ya no llena la etrusca)
  for(let gx=-30;gx<=300;gx+=12)for(let gz=-256;gz<=-88;gz+=12){if(!tqIn(gx,gz,8)||!ostFree(gx,gz,10,10,1)||ostRoadD(gx,gz)<6)continue;if(rnd()<0.5)continue;
    B.bx(rnd()<0.5?'grn':'field',X(gx),G(gx,gz)+0.07,Z(gz),10,0.14,10);ostOcc(gx,gz,10,10);}
  // --- la necrópolis de Monterozzi: la tumba pintada y decenas de túmulos a lo largo de la colina
  try{tqTomb(B,I,C.tomb[0],C.tomb[1]);}catch(e){TQ80.err='tumba: '+String(e.message||e).slice(0,80);}
  praRoad(B,I,[[TQ_RIDGE[0][0]+10,TQ_RIDGE[0][1]-12],[C.tomb[0],C.tomb[1]+16],[TQ_RIDGE[1][0]-10,TQ_RIDGE[1][1]-10]],3);
  {const HS=new THREE.SphereGeometry(1,16,7,0,TAU,0,Math.PI/2),list=[];
   for(let k=0;k<160&&TQ80.tum<56;k++){const t=rnd(),off=(rnd()-0.5)*110,ax=lerp(TQ_RIDGE[0][0],TQ_RIDGE[1][0],t),az=lerp(TQ_RIDGE[0][1],TQ_RIDGE[1][1],t),lx=ax+off*0.09,lz=az+off,r=4+rnd()*rnd()*9;
     if(!ostFree(lx,lz,r*2,r*2,2)||ostRoadD(lx,lz)<r+2)continue;const gy=ostGY(X(lx),Z(lz),r*1.6,r*1.6);
     B.cy('ttuf',X(lx),gy+0.3,Z(lz),r,1.6+r*0.08);list.push([HS,ostM(X(lx),gy+1.1,Z(lz),r*0.97,r*0.42,r*0.97)]);addCirc(X(lx),Z(lz),r);
     if(rnd()<0.55){const fz=lz+r+1.2;B.bx('dark',X(lx),gy+0.7,Z(lz+r+0.05),1,1.6,0.1);B.bx('ttuf',X(lx),gy+1.75,Z(lz+r+0.1),2,0.5,0.4);B.bx('ttuf',X(lx-1),gy+0.7,Z(lz+r+0.1),0.5,1.6,0.4);B.bx('ttuf',X(lx+1),gy+0.7,Z(lz+r+0.1),0.5,1.6,0.4);
       if(rnd()<0.5){B.cy('nenf',X(lx+2.6),G(lx+2.6,fz)+0.5,Z(fz),0.25,1);B.co('nenf',X(lx+2.6),G(lx+2.6,fz)+1.15,Z(fz),0.25,0.3);}}
     ostOcc(lx,lz,r*2+2,r*2+2);TQ80.tum++;}
   if(list.length){const m=new THREE.Mesh(mergeGeos(list),lam('#7d8a52'));m.castShadow=true;m.receiveShadow=true;m.userData.ost80=1;scene.add(m);OST80.mesh++;}}
  // --- Graviscas: murallas, calles, casas, almacenes y un templo; el muelle en el río; barcos y barcas
  {const g=TQ_GRV,P=[[g.x-g.hx,g.z-g.hz],[g.x+g.hx,g.z-g.hz],[g.x+g.hx,g.z+g.hz],[g.x-g.hx,g.z+g.hz]];
   tqWalls(B,I,P,[[g.x,g.z-g.hz],[g.x-g.hx,g.z+8],[g.x,g.z+g.hz]],4.5,2,'tuf');
   const inG=(x,z)=>Math.abs(x-g.x)<g.hx-5&&Math.abs(z-g.z)<g.hz-5;
   praRoad(B,I,[[g.x,g.z-g.hz+4],[g.x,g.z+g.hz-4]],4.5);praRoad(B,I,[[g.x-g.hx+4,g.z+8],[g.x+g.hx-6,g.z+8]],4);praRoad(B,I,[[g.x-g.hx-2,g.z+8],[C.qy[0]+3,g.z+8]],4);
   try{romanTemple({x:X(g.x+24),z:Z(g.z-8),rot:0,W:9,L:13,pod:2,colD:0.6,colH:5.5,nW:4,deep:2,name:'Templo de Graviscas'});}catch(e){}ostOcc(g.x+24,g.z-8,12,18);
   try{ostCourt(B,I,g.x-24,g.z+17,28,12,5,5,{gate:-1});}catch(e){TQ80.err='almacenes: '+String(e.message||e).slice(0,80);}ostOcc(g.x-24,g.z+17,30,14);
   for(let gx=g.x-g.hx+8;gx<=g.x+g.hx-8;gx+=11)for(let gz=g.z-g.hz+7;gz<=g.z+g.hz-6;gz+=10){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=8+rnd()*2,d=7+rnd()*2;
     if(!inG(lx-w/2,lz-d/2)||!inG(lx+w/2,lz+d/2)||!ostFree(lx,lz,w,d,1.4)||ostRoadD(lx,lz)<Math.max(w,d)/2+1)continue;if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
     ostInsula(B,I,lx,lz,w,d,1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);TQ80.lots++;}
   ostOcc(g.x,g.z,g.hx*2+6,g.hz*2+6);}
  {const[qx,q0,q1]=C.qy,L=q1-q0,mz=(q0+q1)/2,gy=Math.max(1.2,G(qx+4,mz));B.bx('quay',X(qx),gy-0.6,Z(mz),6,3,L);addPlat(X(qx),Z(mz),6,L,0,gy+0.9);
   for(let k=0;k<5;k++)B.cy('trav',X(qx-2.4),gy+1.3,Z(q0+4+k*L/5),0.3,0.8);ostOcc(qx,mz,8,L);
   for(let k=0;k<2;k++){const bz=q0+12+k*20,wl=tqBed(bz)-0.65;try{ostBarge(B,X(qx-12),Z(bz),wl,0.05*(k-0.5));}catch(e){}
     for(let j=0;j<4;j++){const ax=X(qx+1+(j%2)*1.1),az=Z(bz+(j-1.5)*1.3);B.cy('terr',ax,gy+0.9+0.5,az,0.3,1);B.co('terr',ax,gy+0.9+1.2,az,0.3,0.4);}}}
  try{makeShip(X(-170),Z(375),1.2);makeShip(X(-60),Z(392),2.4);makeShip(X(140),Z(386),0.3);}catch(e){TQ80.err='barcos: '+String(e.message||e).slice(0,80);}
  // la playa: barcas varadas y redes
  for(let i=0;i<6;i++){const lx=20+i*19+(rnd()-0.5)*6,cl=tqCoast(lx),lz=cl-6-rnd()*5,y=Math.max(0.3,G(lx,lz)),ry=Math.PI/2+(rnd()-0.5)*0.5;
    B.bx('wood',X(lx),y+0.35,Z(lz),1.7,0.7,5.6,ry);B.bx('dark',X(lx),y+0.66,Z(lz),1.3,0.08,5,ry);addBox(X(lx),Z(lz),1.8,5.8,ry);
    if(i%2===0){const nz=lz-9;for(const s of[-1,1])B.cy('wood',X(lx+s*3),G(lx+s*3,nz)+1.1,Z(nz),0.08,2.2);B.bx('wood',X(lx),G(lx,nz)+2.15,Z(nz),6,0.06,0.06);B.bx('net',X(lx),G(lx,nz)+1.5,Z(nz),5.6,1.2,0.04);}}
  // --- el viejo santuario de los mercaderes griegos, con el ancla de Sóstrato
  {const[sx,sz]=C.san,gy=ostGY(X(sx),Z(sz),30,24);for(const[x1,z1,x2,z2]of[[-15,-12,-2,-12],[2,-12,15,-12],[15,-12,15,12],[15,12,-15,12],[-15,12,-15,-12]]){const ax=X(sx+x1),az=Z(sz+z1),bx=X(sx+x2),bz=Z(sz+z2),L=Math.hypot(bx-ax,bz-az);
     B.bx('tuf',(ax+bx)/2,gy+0.6,(az+bz)/2,0.8,1.2,L,Math.atan2(bx-ax,bz-az));addSeg(ax,az,bx,bz,0.4);}
   B.bx('tuf',X(sx+6),gy+1.6,Z(sz+3),7,3.2,6);B.bx('tile',X(sx+6),gy+3.5,Z(sz+3),7.6,0.6,6.8);B.bx('dark',X(sx+6),gy+1.2,Z(sz-0.05),1.4,2.4,0.08);addBox(X(sx+6),Z(sz+3),7,6,0);
   B.bx('trav',X(sx-5),gy+0.5,Z(sz-2),2.4,1,1.6);addBox(X(sx-5),Z(sz-2),2.4,1.6,0);
   // el ancla: un cepo de piedra largo, de pie sobre una base, con letras griegas
   B.bx('trav',X(sx-6),gy+0.3,Z(sz+5),2.2,0.6,1.2);B.bx('nenf',X(sx-6),gy+1.7,Z(sz+5),0.5,2.4,0.5);B.bx('dark',X(sx-6),gy+1.8,Z(sz+5.26),0.3,1.8,0.02);addBox(X(sx-6),Z(sz+5),2.2,1.2,0);
   for(let i=0;i<5;i++){B.cy('terr',X(sx+2+i*1.3),gy+0.25,Z(sz+9),0.25,0.5);}
   ostOcc(sx,sz,32,26);}
  // --- la posada y el miliario de la Aurelia
  {const[nx,nz]=C.inn;try{natInn(X(nx),Z(nz),0,true);}catch(e){TQ80.err='posada: '+String(e.message||e).slice(0,80);}ostOcc(nx,nz,16,14);try{natMile(X(42),Z(tqAurZ(42)-5));}catch(e){}}
  // --- el lino: balsas junto al río y bastidores donde se seca
  for(let i=0;i<3;i++){const px=-222,pz=138+i*14,gy=G(px,pz);B.bx('wat',X(px),gy-0.15,Z(pz),10,0.4,9);B.bx('tuf',X(px),gy+0.1,Z(pz-4.7),10.6,0.4,0.6);B.bx('tuf',X(px),gy+0.1,Z(pz+4.7),10.6,0.4,0.6);addBox(X(px),Z(pz),10,9,0);ostOcc(px,pz,12,11);}
  for(let i=0;i<4;i++){const px=-196,pz=134+i*10,gy=G(px,pz);for(const s of[-1,1])B.cy('wood',X(px+s*3.5),gy+0.9,Z(pz),0.08,1.8);B.bx('wood',X(px),gy+1.7,Z(pz),7.4,0.08,0.08);
    for(let k=0;k<6;k++)B.bx('hay',X(px-2.8+k*1.1),gy+1.15,Z(pz),0.35,1.1,0.35);ostOcc(px,pz,9,3);}
  // --- el campo de Tages: un arado con dos bueyes, y un mojón
  {const px=232,pz=168,gy=G(px,pz);B.bx('wood',X(px),gy+0.5,Z(pz+2),0.2,0.2,4,0.2);B.bx('wood',X(px+0.4),gy+0.3,Z(pz+4),0.3,0.5,1.2,0.2);B.bx('wood',X(px+0.2),gy+0.9,Z(pz+4.3),0.12,1,0.12,0.2);
   for(const s of[-1,1]){try{const g=grp(X(px+s*0.9-0.4),gy,Z(pz-1),Math.PI+0.2);oxGeo(g,'#d8ccb4');addCirc(X(px+s*0.9-0.4),Z(pz-1),1.2);}catch(e){}}
   B.bx('trav',X(px-14),gy+0.4,Z(pz+6),0.5,0.8,0.5);ostOcc(px,pz,10,12);
   for(let r=0;r<6;r++)B.bx('dark',X(px+r*2-5),G(px+r*2-5,pz+16)+0.06,Z(pz+16),0.6,0.1,22);}
  // --- los campos de la llanura: trigo, lino, viñas y olivos
  for(let cx=-200;cx<460;cx+=40)for(let cz=100;cz<320;cz+=40){const kind=rnd();if(kind<0.12)continue;const cl=tqCoast(cx+20);
    for(let px=cx+2;px<cx+38;px+=9)for(let pz=cz+2;pz<cz+38;pz+=9){const lx=px+4,lz=pz+4;if(lz>cl-30||!ostFree(lx,lz,9,9,0)||ostRoadD(lx,lz)<5||tqLineD(lx,lz,TQ_RIV)<30)continue;
      const y=G(lx,lz);if(y>16)continue;
      if(kind<0.4)B.bx('field',X(lx),y+0.08,Z(lz),8.6,0.2,8.6);else if(kind<0.6)B.bx((cx/40+cz/40)%2?'flax':'flax2',X(lx),y+0.1,Z(lz),8.6,0.24,8.6);
      else if(kind<0.8){for(let r=0;r<3;r++)B.bx('vine',X(lx-2.8+r*2.8),y+0.6,Z(lz),0.5,1.1,8);}
      else if((px+pz)%2===0){B.cy('wood',X(lx),y+0.8,Z(lz),0.22,1.6);B.co('oliv',X(lx),y+2.4,Z(lz),1.9,2.2);B.co('oliv',X(lx+0.6),y+2,Z(lz-0.4),1.5,1.6);addCirc(X(lx),Z(lz),0.4);}}
    tqRes(I,cx+20,cz+20,40,40);}
  // campos al norte de la meseta
  for(let cx=-200;cx<420;cx+=40)for(let cz=-460;cz<-310;cz+=40){if(rnd()<0.35)continue;const k=rnd();
    for(let px=cx+2;px<cx+38;px+=9)for(let pz=cz+2;pz<cz+38;pz+=9){const lx=px+4,lz=pz+4;if(!ostFree(lx,lz,9,9,0)||ostRoadD(lx,lz)<5||tqLineD(lx,lz,TQ_RIV)<30||tqPolyD(lx,lz)<40)continue;
      const y=G(lx,lz);B.bx(k<0.5?'field':k<0.8?'grn':'hay',X(lx),y+0.08,Z(lz),8.6,0.2,8.6);}}
  tqRes(I,135,-172,360,195);tqRes(I,30,57,500,150);tqRes(I,TQ_GRV.x,TQ_GRV.z,100,60);tqRes(I,C.san[0],C.san[1],34,28);tqRes(I,-210,152,40,50);
  B.flush();
  TQ80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;OST80.tombs=c0.tombs;
  try{romaArrive(I,'Tarquinii');}catch(e){}
  NPC_POS.spurinna=[X(156),Z(-162),Math.PI];
  try{romaVillagers(I,X(120),Z(-170),6,['Mi familia es etrusca desde antes de Roma. Todavía leemos los libros del rayo.','En las tumbas de los antepasados hay banquetes pintados que nunca se acaban.','Pocos hablan ya etrusco. Los viejos, y los harúspices.','Graviscas, el puerto, da fiebres en verano; aquí arriba se respira mejor.','Del lino de nuestra llanura se hacen velas para los barcos.','Por la Aurelia se llega a Roma en dos días.']);}catch(e){}
  tq80Steles(I);}

function tq80Steles(I){const Gv=TQ_GRV;
  tqSt(I,'tarquinios','La ciudad de los Tarquinios','TARQVINII','De aquí salió Lucumón, hijo de Demarato, un noble de Corinto que se había refugiado en Tarquinii con artesanos griegos. Con su mujer, Tanaquil, se fue a Roma y allí llegó a ser el rey Tarquinio Prisco. Su familia dio a Roma también su último rey, Tarquinio el Soberbio. Tarquinii fue una de las grandes ciudades de la liga etrusca; hoy es un municipio romano tranquilo, en lo alto de la misma meseta.',62,-160,I,R_(['Livio I 34','Dionisio de Halicarnaso III 46-48','Plinio XXXV 152 (los artesanos de Demarato)'],[]));
  tqSt(I,'tar_foro','El foro','FORVM','El foro de Tarquinii está en lo alto de la meseta, donde estuvo el centro de la ciudad etrusca. Desde que todos los italianos son ciudadanos romanos, en el 89 a.C., Tarquinii es un municipio: sus magistrados se reúnen en la curia y juzgan en la basílica. En las inscripciones conviven los nombres latinos y los viejos nombres etruscos de las familias.',112,-168,I,R_([],['M. Torelli, Etruria (Guide archeologiche Laterza)'],['El sitio, la forma y los edificios del foro son supuestos.']));
  tqSt(I,'haruspices','Los harúspices','HARVSPICES','Los etruscos son los maestros de la «disciplina etrusca»: saben leer la voluntad de los dioses en el hígado de los animales sacrificados y en los rayos. Roma sigue consultando a sus harúspices, y el emperador Claudio, que escribió veinte libros de historia etrusca, reorganizó su colegio de sesenta. El harúspice Espurinna, de una familia de aquí, avisó a César de los idus de marzo.',150,-152,I,R_(['Cicerón, Sobre la adivinación I 92 y II 50','Suetonio, César 81 y Claudio 42','Tácito, Anales XI 15'],[]));
  tqSt(I,'lengua_etrusca','Una lengua que se apaga','RASNA','Los etruscos se llaman a sí mismos rasna. Su lengua no se parece al latín ni al griego, aunque la escriben con un alfabeto tomado de los griegos, de derecha a izquierda. Hace siglos, dice Livio, los niños romanos nobles aprendían etrusco como ahora aprenden griego. Hoy casi nadie lo habla: solo los viejos de algunas familias y los harúspices, que leen sus libros sagrados en la lengua antigua. Los historiadores modernos podrán leer sus inscripciones, pero entenderán muy poco.',84,-188,I,R_(['Livio IX 36','Dionisio de Halicarnaso I 30'],['G. Bonfante y L. Bonfante, The Etruscan Language (2002)']));
  tqSt(I,'ara_regina','El gran templo','TEMPLVM','Un templo etrusco de los antiguos, con un podio enorme, columnas toscanas muy separadas y un tejado de madera adornado con terracotas pintadas, entre ellas una pareja de caballos alados. Mucho más tarde, en la Edad Media, la gente llamará a sus ruinas «el altar de la reina».',TQ_C.ara[0]+34,TQ_C.ara[1]+14,I,R_(['Vitruvio IV 7 (el templo toscano)'],['M. Bonghi Jovino, Tarquinia: Ara della Regina']));
  tqSt(I,'tar_elogia','Los elogios de los Espurinna','ELOGIA','Junto al gran templo, la familia Espurinna ha puesto hace pocos años unas inscripciones en latín que cuentan la historia de sus antepasados etruscos de hace siglos. Uno, Velthur, fue el primer etrusco que llevó un ejército al otro lado del mar, hasta Sicilia; otro, Aulo, expulsó a un rey de Caere y ayudó a Arretium en una revuelta. Así recuerdan las viejas familias que fueron grandes antes que Roma.',TQ_C.ara[0]-30,TQ_C.ara[1]+20,I,R_([],['M. Torelli, Elogia Tarquiniensia (1975)'],['Las estatuas y los pedestales son supuestos; las inscripciones se encontraron rotas junto al templo.']));
  tqSt(I,'tar_murallas','Las murallas','MOENIA','En el siglo IV a.C., Tarquinii se rodeó de una muralla de bloques de tufo de unos ocho kilómetros que sigue el borde de la meseta, donde la roca cae a pico sobre los valles. A las puertas se sube por caminos tallados en la piedra blanda. Dentro caben la ciudad, sus huertos y sus templos.',-22,-158,I,R_([],['M. Torelli, Etruria (Guide archeologiche Laterza)'],['La muralla del mapa es mucho más corta que la real.']));
  tqSt(I,'doce_pueblos','Los doce pueblos','FANVM VOLTVMNAE','Las grandes ciudades etruscas, como Tarquinii, Veyes, Caere, Volsinii, Vulci o Clusium, formaban una liga de doce pueblos. Cada año sus jefes se reunían en el santuario de Voltumna, cerca de Volsinii, para celebrar fiestas y juegos y, a veces, decidir la guerra. Roma las fue venciendo una a una: Veyes cayó en el 396 a.C., tras diez años de asedio. En tiempos de Augusto, Etruria pasó a ser la séptima región de Italia.',112,-244,I,R_(['Livio IV 23, V 1 y V 21','Plinio III 50-52'],[]));
  tqSt(I,'etr_monterozzi','La colina de los muertos','MONTEROZZI','Esta colina larga, frente a la ciudad y separada de ella por un valle, es la ciudad de los muertos. Desde hace casi mil años, los de Tarquinii excavan aquí sus tumbas: miles de cámaras talladas en la roca blanda, cada una bajo un túmulo de tierra con un anillo de piedra. Se baja a ellas por un pasillo o una escalera, y una puerta de piedra las cierra. Junto a algunas hay pequeños cipos de piedra con el nombre de la familia.',-40,52,I,R_(['Livio V 1 y IX 36','Plinio XXXV 154'],['S. Steingräber, Abundance of Life: Etruscan Wall Painting (2006)']));
  tqSt(I,'tumbas_pintadas','Las tumbas pintadas','TVMBA PICTA','Entra en esta tumba: los etruscos de Tarquinii pintan las paredes de algunas cámaras con banquetes, músicos, bailarines, juegos y escenas del mar, y en el techo, cuadros rojos y blancos como si fuera una tienda. Al fondo, dos leopardos guardan el banquete, y en el banco descansa el antepasado en su sarcófago, recostado como en una cena. Los antepasados siguen de fiesta para siempre. Nota de hoy: se conocen unas doscientas tumbas pintadas, como las de los Leopardos, de la Caza y la Pesca o de las Leonas.',TQ_C.tomb[0]+6,TQ_C.tomb[1]+16,I,R_([],['S. Steingräber, Abundance of Life (2006)'],['La tumba es una mezcla de pinturas de varias tumbas, y la mayoría son siglos más antiguas que el año 80.']));
  tqSt(I,'mujeres_etruscas','Las mujeres etruscas','TANAQVIL','A los griegos les escandalizaba que las mujeres etruscas comieran recostadas junto a sus maridos en los banquetes, como se ve en las pinturas de las tumbas, y que asistieran a los juegos. Tenían su propio nombre, no solo el de la familia, y a menudo aparecen en las inscripciones de los sepulcros. Livio cuenta que fue Tanaquil, la esposa etrusca de Tarquinio Prisco, quien sabía leer los presagios y quien hizo rey a su marido, y después a Servio Tulio.',110,40,I,R_(['Livio I 34 y 39-41','Teopompo, en Ateneo XII 517'],[]));
  tqSt(I,'tar_tages','El niño del surco','TAGES','Cuentan que un campesino araba un campo de Tarquinii y hundió el arado más de lo normal. Del surco salió de pronto Tages, un niño con la sabiduría de un anciano, y habló al labrador. Este gritó, acudieron los etruscos, y Tages les enseñó la disciplina: cómo leer las entrañas y los rayos. Lo que dijo se escribió en los libros de Tages. Cicerón, que no se lo cree, pregunta quién puede ser tan simple como para pensar que un dios sale arando.',212,182,I,R_(['Cicerón, Sobre la adivinación II 50-51','Ovidio, Metamorfosis XV 553-559'],[]));
  tqSt(I,'tar_lino','El lino de Tarquinii','LINVM','En esta llanura se cultiva lino. Se arranca en verano, se deja pudrir en balsas de agua para que se suelte la fibra, se seca, se golpea y se peina, y luego se hila y se teje. Cuando Escipión preparó su flota para ir a África, en el 205 a.C., cada ciudad de Etruria dio lo que tenía: Tarquinii regaló el lino para las velas.',-180,166,I,R_(['Livio XXVIII 45','Plinio XIX 16-18 (cómo se trabaja el lino)'],[]));
  tqSt(I,'tar_marta','El río Marta','FLVMEN','Este río sale del gran lago de Volsinii, entre los montes, y baja hasta el mar junto a Graviscas. Aquí lo cruza el camino del oeste por un puente de piedra. En sus orillas se remoja el lino y abrevan los bueyes. Nota: los mapas romanos posteriores lo llamarán Martha; hoy se llama Marta.',TQ_BR2[1]+12,46,I,R_([],['Tabula Peutingeriana (Martha)'],['El puente es supuesto.']));
  tqSt(I,'tar_aurelia','La Vía Aurelia','VIA AVRELIA','La Vía Aurelia sale de Roma y sigue la costa del mar Tirreno: Alsium, Pyrgi, Castrum Novum, Graviscas, Cosa… hasta Pisae, y más allá hacia Luna y la Galia. Por ella viajan magistrados, soldados y mercaderes. Para el viajero de a pie, Roma está a unas sesenta millas, dos o tres días.',60,tqAurZ(60)+12,I,R_(['Estrabón V 2, 8','Itinerario de Antonino 291-292'],[]));
  tqSt(I,'tar_graviscas','Graviscas, el puerto','GRAVISCAE','Es el puerto de Tarquinii, junto a la boca del Marta. Roma fundó aquí una colonia en el 181 a.C. Catón decía que el nombre venía del «aire pesado» (gravis aer) de las lagunas, y Virgilio la llama «la malsana Graviscas»: en verano dan fiebres. Desde aquí salen el trigo, el lino y la madera de la región, y llegan vino, aceite y cerámica.',Gv.x+12,Gv.z-Gv.hz+12,I,R_(['Livio XL 29','Virgilio, Eneida X 184','Catón, Orígenes (en Servio, comentario a Eneida X 184)'],['M. Torelli, Gravisca']));
  tqSt(I,'tar_sostrato','El ancla de Sóstrato','SOSTRATOS','Este viejo santuario lo levantaron los mercaderes griegos que comerciaban con Tarquinii, para Hera, Afrodita y Deméter. Hace casi seiscientos años, un mercader de Egina llamado Sóstrato dejó aquí un ancla de piedra con una inscripción en griego: «Soy de Apolo de Egina. Me hizo Sóstrato». Heródoto habla de Sóstrato de Egina, el mercader griego que más ganó de todos. Quizá sea el mismo.',TQ_C.san[0]+12,TQ_C.san[1]+16,I,R_(['Heródoto IV 152'],['M. Torelli, Il santuario greco di Gravisca (1977)'],['En el año 80 el santuario estaba abandonado, y el ancla, probablemente enterrada; aquí se ve.']));}

// ---------------------------------------------------------------- cuatro personajes inventados (Aulo Espurinna, el harúspice, ya estaba)
const TQ_NPC={
 ram:{at:['tumbas_pintadas'],dx:4,dz:2,ic:'🏺',name:'Ramta, de los Velcha',sub:'trae ofrendas a la tumba de su familia',look:{female:true,veil:true,chiton:'#7a3a2a',himation:'#3a2a20',hair:'#8d8a85'},
  hi:'«Vengo a traer pan, vino y flores a los míos. Hoy hace años que murió mi abuela».',
  t:[['¿Qué hay dentro de las tumbas?','Una sala como una casa: bancos de piedra, a veces un techo tallado como si tuviera vigas, y en algunas, las paredes pintadas. Los antepasados descansan en sarcófagos de piedra con su figura encima, recostada como en un banquete, con una copa en la mano y su nombre escrito. Les dejamos vasos, espejos y joyas: lo que usaban en vida.'],
     ['¿Sabes hablar etrusco?','Un poco, lo que me enseñó mi abuela. «Avil» es «año»; «clan», «hijo»; «sec», «hija»; «puia», «esposa»; «suthi», «tumba». Mis nietos ya solo hablan latín. Y llevo mi propio nombre, Ramta, no solo el de mi familia: así ha sido siempre entre las mujeres etruscas.']],src:'Vocabulario: G. y L. Bonfante, The Etruscan Language (2002). Nombre inventado; los Velcha son una familia de Tarquinii conocida por la tumba del Orco.'},
 lin:{at:['tar_lino'],dx:-4,dz:3,ic:'🧵',name:'Larcia, tejedora de lino',sub:'saca el lino de las balsas',look:{female:true,chiton:'#d8cfb8',himation:'#6a7a8a',hair:'#3a2618'},
  hi:'«Cuidado con las balsas: huelen fatal, pero así se saca el lino».',
  t:[['¿Por qué huele tan mal?','Porque el lino se pudre en el agua unos días: así se despega la fibra del tallo. Luego lo secamos al sol, lo golpeamos con mazas y lo peinamos con cardas de púas. Lo que queda parece pelo rubio, y eso se hila.'],
     ['¿Para qué sirve el lino?','Para túnicas frescas en verano, servilletas, toallas, redes de pesca y, sobre todo, velas de barco. Y los harúspices tienen libros escritos sobre lino: en Etruria, los libros sagrados son de tela.']],src:'Plinio XIX 16-18; el libro de lino etrusco de Zagreb (Liber linteus). Nombre inventado.'},
 ara:{at:['tar_tages'],dx:4,dz:-3,ic:'🌾',name:'Arnth, labrador',sub:'ara con sus bueyes',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#4a3626',beard:true},
  hi:'«Aquí mismo, dicen, salió Tages del surco. Yo aro con cuidado, por si acaso».',
  t:[['¿Crees en Tages?','Mi abuelo enseñaba el sitio exacto, y su abuelo también. Si no lo creo, al menos le dejo una torta en la linde cada primavera. Los harúspices dicen que todo lo que saben lo dijo él aquel día.'],
     ['¿Qué siembras?','Trigo, escanda y lino. Para las lindes, los etruscos tenemos reglas sagradas: la ninfa Vegoia enseñó que quien mueve un mojón para quitarle tierra al vecino ofende a los dioses, y que su campo se llenará de tormentas y de malas hierbas.']],src:'Cicerón, Sobre la adivinación II 50-51; la profecía de Vegoia (en los agrimensores romanos). Nombre inventado.'},
 mar:{at:['tar_graviscas'],dx:-4,dz:3,ic:'⚓',name:'Tito, marinero de Graviscas',sub:'repara una vela en el puerto',look:{short:true,noHimation:true,chiton:'#6a7a8a',hair:'#2a1e14',beard:true},
  hi:'«¿Buscas barco? Hoy no sale nadie: sopla el viento de África».',
  t:[['¿Qué carga sale de aquí?','Trigo, lino, madera de los montes y pescado salado. Llegan ánforas de vino de Hispania, aceite y cerámica roja de Arretium y de la Galia. Los barcos grandes fondean fuera; nosotros llevamos la carga en barcazas por el río.'],
     ['¿Es verdad que el aire es malo?','En verano, junto a las lagunas, sí: dan fiebres. Por eso los ricos viven arriba, en Tarquinii, y bajan solo a negociar. Los marineros nos acostumbramos… o nos vamos en cuanto llega agosto.']],src:'Escena verosímil; nombre inventado.'}};
const TQ_P={};
QJ.h.trq=function(arg){const D=TQ_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['tq80',()=>{if(!TQ80.on||!qjRO()||HJ_OFF)return;for(const k in TQ_NPC){const D=TQ_NPC[k];if(TQ_P[k])continue;TQ_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:trq:'+k,D.name,D.sub);if(TQ_P[k])TQ80.npc++;}}]);

function tq80Report(){if(!TQ80.on)return 'Tarquinii del 80: apagada (?tq80=0)';if(MODE!=='roma')return 'Tarquinii del 80: solo en el modo Roma';
  return 'Tarquinii del 80: '+(TQ80.built?'construida':'sin construir')+' · '+TQ80.lots+' casas · '+TQ80.tum+' túmulos · '+TQ80.steles+' estelas · '+TQ80.npc+'/4 personajes · '+TQ80.mesh+' mallas'+(TQ80.err?' · error: '+TQ80.err:'');}
