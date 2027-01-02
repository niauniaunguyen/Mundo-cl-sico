// ============================================================ EL DELTA DEL PO EN EL AÑO 80 d.C. (22/12)  ·  ?po80=0 vuelve al mapa anterior
// El delta del Po es un destino de naturaleza (093): el bosque (123), la fauna (124), los oficios (132), las Helíades, un río ancho
// que cruzaba el mapa de lado a lado, un brazo, chopos, cañas y una estela; encima (316) otros tres ríos, dos estanques, unas ruinas
// y otra estela sobre Spina. Los ríos se pisaban. Se conservan el bosque, la fauna, los oficios y las Helíades, y se rehace el resto:
//  · una llanura apenas por encima del agua; al este el Adriático, con playa, dunas y un pinar; el brazo principal del Po y el brazo
//    de Spina, que desembocan en el mar; dos lagunas («valles») entre las dunas y la tierra;
//  · la Fosa Augusta, el canal recto que lleva a Rávena, con su camino de sirga, una barcaza remolcada por mulas y, en la cabecera,
//    un embarcadero con barcazas y una posada con las grandes cubas de vino de las que habla Estrabón;
//  · en las lagunas, chozas de pescadores sobre pilotes con pasarelas, barcas planas, redes y cercados de cañas para las anguilas;
//  · Spina, ya un pueblo pequeño, en su brazo; detrás, los túmulos bajos de su vieja necrópolis en un cordón de arena;
//  · la barca de paso en el río grande, con su cuerda tendida de orilla a orilla;
//  · en la orilla del río grande, los pescadores sacan un pez enorme tirando con bueyes (Plinio IX 44);
//  · los chopos de las Helíades; viñas subidas a los árboles; cerdos bajo los robles.
// Licencias: todo, reducido; el delta real tiene más brazos y cambia de forma; Rávena y Hatria quedan fuera del mapa; la posada, el
//   pueblo de Spina y las chozas son supuestos; el pinar de la costa está documentado más tarde, pero es verosímil.
// Fuentes: Estrabón V 1, 5-12; Plinio III 115-121, IX 44, XIV 12, XXXVII 31-32 y 44; Virgilio, Geórgicas I 481-483 y IV 371-373;
//   Ovidio, Metamorfosis II 319-366; Polibio II 15.
const PO80={on:!/[?&]po80=0/.test(location.search),built:false,steles:0,npc:0,mesh:0,huts:0,err:null,I:null};
const PO_MAIN=[[-560,-230],[-420,-200],[-280,-150],[-140,-110],[20,-95],[160,-85],[300,-70],[460,-60]];
const PO_SPI=[[-140,-110],[-60,-50],[20,10],[100,70],[200,130],[300,180],[460,210]];
const PO_FOSSA=[[-30,-30],[-28,150],[-24,350],[-19,560]];
const PO_LAG=[{c:[150,-235],rx:115,rz:60},{c:[165,345],rx:105,rz:62}];
const PO_C={quay:[-40,25],inn:[-75,70],spina:[70,135],necro:[175,245],ferry:[-250,-148],ox:[80,-66],poplars:[-205,-92],vines:[-420,150],pigs:[-430,330],tow:[-26,230]};
const PO_ROUTES={aemilia:[[-331,30],[-440,-60],[-549,-134]],venetia:[[-331,30],[-450,90],[-549,134]],ravenna:[[-331,30],[-200,38],[-45,40],[-42,200],[-38,400],[-19,549]]};
const PO_PATHS=[[[-331,30],[-262,-118]],[[-45,40],[60,105]],[[60,105],[150,150],[230,230]]];
function poInit(){if(!PO80.I)PO80.I=ISLANDS.find(i=>i.id==='padus');return PO80.I;}
const poCoast=z=>300+12*Math.sin(z/60)+6*Math.sin(z/23);
function poLagQ(lx,lz,L){const dx=(lx-L.c[0])/L.rx,dz=(lz-L.c[1])/L.rz;return Math.hypot(dx,dz);}
function poShape(lx,lz,r){let v=2.4+0.35*Math.sin(lx/37)*Math.sin(lz/29);
  // cordones de arena algo más altos (los «dossi»): el de Spina y su necrópolis
  {const d=ostSegD(lx,lz,[40,110],[240,250]);if(d<40)v+=1.6*(1-tibSS(d/40));}
  // las lagunas
  for(const L of PO_LAG){const q=poLagQ(lx,lz,L);if(q<1.2)v=lerp(-1.4,v,tibSS((q-0.88)/0.32));}
  // la costa: dunas, playa y mar
  {const c=poCoast(lz),d=lx-c;if(d>-45){if(d<-12)v=Math.max(v,2.4+3.8*Math.sin(Math.PI*(d+45)/33));else if(d<4)v=lerp(2.4,0.9,(d+12)/16);else v=lerp(0.9,-5,tibSS((d-4)/30));}}
  return v;}
if(PO80.on){const f=sqm0;SQM['padus']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='padus'||MODE!=='roma')return r;const I=poInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=550)return r;const v=poShape(lx,lz,r);if(lx>poCoast(lz))return v;return m>490?lerp(v,r,tibSS((m-490)/60)):v;};}
// color: arena en playa y dunas, barro claro en la orilla de las lagunas
const PO_SAND=new THREE.Color('#d8c99a'),PO_MUD=new THREE.Color('#8a8a62');
function poCol(lx,lz,h,c){const d=lx-poCoast(lz);if(d>-48){c.lerp(PO_SAND,tibSS((d+48)/14)*0.9);return;}for(const L of PO_LAG){const q=poLagQ(lx,lz,L);if(q<1.25)c.lerp(PO_MUD,0.75*(1-tibSS((q-1)/0.25)));}
  {const dd=ostSegD(lx,lz,[40,110],[240,250]);if(dd<34)c.lerp(PO_SAND,0.35*(1-tibSS(dd/34)));}}
if(PO80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='padus'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z;if(Math.abs(lx)>560||Math.abs(lz)>560)continue;c.setRGB(A.getX(i),A.getY(i),A.getZ(i));poCol(lx,lz,P.getY(i),c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){PO80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
// cambios en la definición del destino (093)
if(PO80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.padus){const o=SIMPLE_RO.padus;
  o.steles=[];o.houses=9;o.spread=30;o.tx=PO_C.spina[0];o.tz=PO_C.spina[1]+12;o.tr=34;o.blobs=[];
  if(typeof NAT_NY!=='undefined'&&NAT_NY.padus){NAT_NY.padus.dx=PO_C.poplars[0]+10;NAT_NY.padus.dz=PO_C.poplars[1]+14;}
  // el «extra» de 093 hacía los ríos, chopos y cañas: se rehace entero aquí
  const ex=o.extra;o.extra=function(I){if(MODE!=='roma'||!I||I.id!=='padus')return ex?ex.apply(this,arguments):undefined;try{po80(I);}catch(e){PO80.err='mapa: '+String(e.message||e).slice(0,80);}};}
if(PO80.on){const f=defineSimple;defineSimple=function(I,o){const r=f.apply(this,arguments);try{if(I.id==='padus'&&MODE==='roma'){if(I.arrive){const a=I.arrive;a.h=islandBase(I,a.x,a.z);}const t0=I.tint;I.tint=(x,z,h,c)=>{if(t0)t0(x,z,h,c);poCol(x-I.x,z-I.z,h,c);};}}catch(e){PO80.err='def: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!PO80.on||!I||I.id!=='padus'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in PO_ROUTES){const q=PO_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
if(PO80.on&&typeof MF!=='undefined'&&MF.padus)MF.padus.build=function(){};
Object.assign(OSTC,{trav:OSTC.trav||'#e3dccb',wood:OSTC.wood||'#6a4a30',log:OSTC.log||'#8a6a48',hay:OSTC.hay||'#c8b46a',coal:OSTC.coal||'#2a2622',bark:OSTC.bark||'#5a4632',
  vine:OSTC.vine||'#56703a',reed:OSTC.reed||'#9a9a5a',net:OSTC.net||'#b3a684',rope:OSTC.rope||'#a8946a',terr:OSTC.terr||'#b8643a',cask:'#7a5636',hoop:'#3e3a36',popb:'#c8c2b0',fish:'#8a9098',pile:'#4e3e2c'});

function poSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);PO80.steles++;}catch(e){PO80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function poRivD(lx,lz){let d=1e9;for(const[q,w]of[[PO_MAIN,20],[PO_SPI,11],[PO_FOSSA,5]])for(let i=0;i<q.length-1;i++)d=Math.min(d,ostSegD(lx,lz,q[i],q[i+1])-w);return d;}
function poWet(lx,lz){if(lx>poCoast(lz)-14)return true;for(const L of PO_LAG)if(poLagQ(lx,lz,L)<1.02)return true;return poRivD(lx,lz)<3;}

function po80(I){if(!PO80.on||PO80.built||!I||I.id!=='padus'||MODE!=='roma')return;PO80.built=true;PO80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,G=(lx,lz)=>terrainH(X(lx),Z(lz)),C=PO_C;const c0={mesh:OST80.mesh,ins:OST80.ins,dom:OST80.dom};
  let seed=482080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const SPH=new THREE.SphereGeometry(1,10,7),crowns=[],pines=[],pops=[];
  const S={aemilia:[-549,-134],venetia:[-549,134],ravenna:[-19,549]};try{const E=edgeSlots('padus');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  // --- los ríos y el canal
  const W=q=>q.map(p=>[X(p[0]),Z(p[1])]);
  try{addRiver(W(PO_MAIN),40,{dep:2.6,name:'El Po'});}catch(e){PO80.err='río: '+String(e.message||e).slice(0,60);}
  try{addRiver(W(PO_SPI),22,{dep:2.1,name:'El brazo de Spina'});}catch(e){}
  try{addRiver(W(PO_FOSSA),10,{dep:1.6,name:'La Fosa Augusta'});}catch(e){}
  // --- los caminos
  for(const k in PO_ROUTES)praRoad(B,I,PO_ROUTES[k].slice(0,-1).concat([S[k]]),k==='ravenna'?5:4);
  for(const p of PO_PATHS)praRoad(B,I,p,2.6);
  // --- la Fosa Augusta: orillas con estacas y tablones; la cabecera con embarcadero y barcazas; la posada y las cubas
  for(let z=-10;z<540;z+=6)for(const s of[-1,1]){const x=lerp(-30,-19,(z+30)/590)+s*5.6;B.cy('pile',X(x),0.6,Z(z),0.12,1.6);}
  for(let z=-10;z<540;z+=24)for(const s of[-1,1]){const x=lerp(-30,-19,(z+30)/590)+s*5.4;B.bx('pile',X(x),0.9,Z(z+12),0.12,0.35,24);}
  {const[qx,qz]=C.quay;B.bx('wood',X(qx+6),1.2,Z(qz),4,0.25,26);addPlat(X(qx+6),Z(qz),4,26,0,1.35);for(let k=0;k<7;k++)B.cy('pile',X(qx+7.6),0.4,Z(qz-12+k*4),0.15,2.2);
   try{ostBarge(B,X(qx+10.5),Z(qz-5),0.15,0);ostBarge(B,X(qx+10.5),Z(qz+9),0.15,0);}catch(e){}
   for(let k=0;k<8;k++){const ax=qx+2+(k%2)*1.1,az=qz-8+k*1.6;const gy=G(ax,az);B.co('terr',X(ax),gy+0.2,Z(az),0.12,0.4);B.cy('terr',X(ax),gy+0.65,Z(az),0.26,0.6);B.cy('terr',X(ax),gy+1.1,Z(az),0.08,0.35);}
   for(let k=0;k<4;k++)B.bx('hay',X(qx+1.5),G(qx,qz)+0.4+k*0.5,Z(qz+8),1.6,0.5,1);addBox(X(qx+1.6),Z(qz+8),1.6,1,0);}
  try{natInn(X(C.inn[0]),Z(C.inn[1]),0,true);}catch(e){}
  {const[ix,iz]=C.inn;for(let k=0;k<5;k++){const cx=ix+14,cz=iz-6+k*3.2,y=G(cx,cz);B.cy('cask',X(cx),y+1.5,Z(cz),1.35,3);B.cy('hoop',X(cx),y+0.4,Z(cz),1.4,0.15);B.cy('hoop',X(cx),y+2.6,Z(cz),1.4,0.15);addCirc(X(cx),Z(cz),1.35);}
   {const cx=ix+20,cz=iz+2,y=G(cx,cz);B.bx('wood',X(cx),y+0.6,Z(cz),2.4,1.2,4.8);for(const s of[-1,1])for(const f of[-1,1])B.cy('wood',X(cx+s*1.3),y+0.6,Z(cz+f*1.6),0.6,0.2);B.cy('cask',X(cx),y+1.9,Z(cz),0.9,3.6);addBox(X(cx),Z(cz),2.6,5,0);}}
  // --- la barcaza remolcada por la sirga: dos mulas en el camino, la cuerda y el hombre del timón
  {const[tx,tz]=C.tow;try{ostBarge(B,X(tx),Z(tz),0.15,0);}catch(e){B.bx('wood',X(tx),0.5,Z(tz),3,0.8,12);}
   const mx=-40,mz=tz-34,my=G(mx,mz);for(let k=0;k<2;k++){try{const g=grp(X(mx),my,Z(mz-k*3.2),Math.PI);oxGeo(g,k?'#6a5a4a':'#7a6a5a');}catch(e){}}
   const ax=tx,az=tz-5,ay=3.8,bx=mx,bz=mz+1.6,by=my+1.2,len=Math.hypot(bx-ax,bz-az);B.bx('rope',X((ax+bx)/2),(ay+by)/2,Z((az+bz)/2),0.05,0.05,len,Math.atan2(bx-ax,bz-az),Math.atan2(ay-by,len));
   B.cy('wood',X(tx),2.2,Z(tz-5),0.1,3.4);}
  // --- la barca de paso del río grande: la cuerda de orilla a orilla, la balsa y los dos embarcaderos
  {const[fx,fz]=C.ferry;for(const s of[-1,1]){const z=fz+s*27,y=G(fx,z);B.cy('pile',X(fx-3),y+1.5,Z(z),0.25,3);B.cy('pile',X(fx+3),y+1.5,Z(z),0.25,3);B.bx('wood',X(fx),y+0.4,Z(z-s*3),5,0.25,7);addPlat(X(fx),Z(z-s*3),5,7,0,y+0.55);}
   B.bx('rope',X(fx-3),2.9,Z(fz),0.05,0.05,54);B.bx('wood',X(fx),0.35,Z(fz+6),5,0.4,8);for(const s of[-1,1])B.bx('wood',X(fx+s*2.4),0.85,Z(fz+6),0.12,0.6,8);B.cy('wood',X(fx-3),1.6,Z(fz+6),0.08,2.6);}
  // --- el pez enorme del Po (Plinio IX 44): en la orilla, una pareja de bueyes tira de la cuerda; los pescadores la guían
  {const[ox,oz]=C.ox,oy=G(ox,oz+8);try{const g=grp(X(ox),oy,Z(oz+10),0);oxGeo(g,'#d8ccb4');}catch(e){}try{const g=grp(X(ox+1.6),oy,Z(oz+10),0);oxGeo(g,'#c8b89a');}catch(e){}
   B.bx('wood',X(ox+0.8),oy+1.4,Z(oz+9),3,0.2,0.2);B.bx('rope',X(ox+0.8),oy+0.9,Z(oz-1),0.06,0.06,20,0,0.06);for(const s of[-1,1])B.cy('pile',X(ox+s*3),oy+0.6,Z(oz+2),0.14,1.2);
   {const y=0.25;B.bx('fish',X(ox+0.8),y,Z(oz-12),1.2,0.6,4.8);B.co('fish',X(ox+0.8),y,Z(oz-15),0.5,1.4);}
   for(let k=0;k<3;k++){const x=ox-6-k*1.4,z=oz+2,y=G(x,z);B.bx('net',X(x),y+0.3,Z(z),1.2,0.6,1.2);}}
  // --- las lagunas: chozas de pescadores sobre pilotes con pasarelas, barcas planas, redes y cercados de cañas para las anguilas
  const hut=(lx,lz,ry)=>{const y0=0.9;for(const[a,b]of[[-2.4,-2],[2.4,-2],[-2.4,2],[2.4,2]]){const px=lx+a*Math.cos(ry)+b*Math.sin(ry),pz=lz-a*Math.sin(ry)+b*Math.cos(ry);B.cy('pile',X(px),y0-1,Z(pz),0.14,3);}
    B.bx('wood',X(lx),y0+0.5,Z(lz),5.4,0.2,4.6,ry);B.bx('reed',X(lx),y0+1.75,Z(lz),5,2.3,4.2,ry);B.bx('hay',X(lx),y0+3.3,Z(lz),5.8,0.9,4.8,ry);B.bx('hay',X(lx),y0+3.9,Z(lz),3.4,0.5,4.8,ry);
    B.bx('coal',X(lx+Math.sin(ry)*2.12),y0+1.5,Z(lz+Math.cos(ry)*2.12),0.9,1.7,0.05,ry);addPlat(X(lx),Z(lz),5.4,4.6,ry,y0+0.6);addBox(X(lx),Z(lz),5,4.2,ry);PO80.huts++;};
  const boat=(lx,lz,ry)=>{B.bx('wood',X(lx),0.15,Z(lz),1.4,0.4,5,ry);B.bx('coal',X(lx),0.37,Z(lz),1,0.05,4.4,ry);};
  PO_LAG.forEach((L,li)=>{const[cx,cz]=L.c;
    // chozas en un cordón de arena dentro de la laguna, unidas a la orilla por una pasarela
    const hs=li?[[cx-30,cz-6,0.2],[cx-16,cz+10,-0.3],[cx+20,cz-14,0.1]]:[[cx-24,cz+12,0.1],[cx+6,cz-4,-0.2],[cx+30,cz+16,0.3]];
    for(const[hx,hz,ry]of hs){hut(hx,hz,ry);boat(hx+4,hz+5,ry+1.3);for(const s of[-1,1])B.cy('wood',X(hx-5),1.2,Z(hz+s*1.4),0.06,2.4);B.bx('net',X(hx-5),1.6,Z(hz),0.04,1,2.8);}
    {const[hx,hz]=hs[0],ex=cx-L.rx*1.08,ez=hz,L2=hx-2.6-ex;for(let s=0;s<L2;s+=2.4){B.cy('pile',X(ex+s),0.2,Z(ez-1),0.1,1.8);B.cy('pile',X(ex+s),0.2,Z(ez+1),0.1,1.8);}
     B.bx('wood',X(ex+L2/2),1.12,Z(ez),L2,0.15,1.8);addPlat(X(ex+L2/2),Z(ez),L2,1.8,0,1.2);}
    for(let i=1;i<hs.length;i++){const a=hs[i-1],b=hs[i],len=Math.hypot(b[0]-a[0],b[1]-a[1])-5,ry=Math.atan2(b[0]-a[0],b[1]-a[1]);const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;
      B.bx('wood',X(mx),1.12,Z(mz),1.6,0.15,len,ry);addPlat(X(mx),Z(mz),1.6,len,ry,1.2);for(let s=-len/2;s<len/2;s+=2.4)B.cy('pile',X(mx+Math.sin(ry)*s),0.2,Z(mz+Math.cos(ry)*s),0.1,1.8);}
    // cercados de cañas en V que llevan a las anguilas hacia las nasas
    for(let k=0;k<3;k++){const vx=cx+(k-1)*40,vz=cz+(li?-30:30),sg=li?1:-1;for(let s=0;s<16;s+=0.5)for(const d of[-1,1])B.cy('reed',X(vx+d*s*0.9),0.6,Z(vz+sg*s),0.05,1.8);B.cy('hay',X(vx),0.4,Z(vz+sg*17),0.5,1);}
    for(let k=0;k<4;k++)boat(cx+(rnd()-0.5)*L.rx,cz+(rnd()-0.5)*L.rz*0.6,rnd()*3);
    // cañas en la orilla
    for(let k=0;k<160;k++){const a=rnd()*TAU,qq=0.95+rnd()*0.12,lx=cx+Math.cos(a)*L.rx*qq,lz=cz+Math.sin(a)*L.rz*qq;if(Math.abs(lz-hs[0][1])<4&&lx<hs[0][0])continue;const gy=Math.max(-0.2,G(lx,lz));for(let j=0;j<3;j++)B.bx('reed',X(lx+rnd()*1.5),gy+0.9,Z(lz+rnd()*1.5),0.08,1.8+rnd(),0.08);}});
  // --- cañas a lo largo de los ríos
  for(const[q,w]of[[PO_MAIN,21],[PO_SPI,12]])for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;
    for(let t=0;t<L;t+=7){if(rnd()<0.45)continue;const s=rnd()<0.5?1:-1,lx=a[0]+ux*t+uz*s*(w+rnd()*2),lz=a[1]+uz*t-ux*s*(w+rnd()*2);if(lx>poCoast(lz)-20)continue;
      if(Math.hypot(lx-C.ferry[0],lz-C.ferry[1])<34||Math.hypot(lx-C.ox[0],lz-C.ox[1])<16||Math.hypot(lx-C.quay[0],lz-C.quay[1])<30)continue;const gy=G(lx,lz);for(let j=0;j<4;j++)B.bx('reed',X(lx+rnd()*2),gy+0.9,Z(lz+rnd()*2),0.08,1.8+rnd(),0.08);}}
  // --- Spina: el puerto del brazo y la vieja necrópolis en el cordón de arena
  {const[sx,sz]=C.spina;B.bx('wood',X(sx-6),1.1,Z(sz-62),14,0.25,3);addPlat(X(sx-6),Z(sz-62),14,3,0,1.25);for(let k=0;k<5;k++)B.cy('pile',X(sx-12+k*3),0.3,Z(sz-63.3),0.12,1.8);boat(sx-4,sz-67,1.6);boat(sx+4,sz-68,1.4);
   const[nx,nz]=C.necro;for(let k=0;k<12;k++){const tx=nx+(rnd()-0.5)*60,tz=nz+(rnd()-0.5)*40,y=G(tx,tz),r=2+rnd()*2.4;crowns.push([SPH,ostM(X(tx),y-0.4,Z(tz),r,1+rnd()*0.6,r)]);if(rnd()<0.6)B.bx('trav',X(tx),y+0.9,Z(tz+r+0.4),0.35,1.2,0.3);addCirc(X(tx),Z(tz),r*0.8);}}
  // --- los chopos de las Helíades, en fila junto al río
  for(let k=0;k<22;k++){const lx=C.poplars[0]-40+k*4+(rnd()-0.5)*1.5,lz=C.poplars[1]+(k%2)*4+(rnd()-0.5),gy=G(lx,lz),s=0.9+rnd()*0.3;
    B.cy('popb',X(lx),gy+3*s,Z(lz),0.28*s,6*s);pops.push([SPH,ostM(X(lx),gy+(8+rnd())*s,Z(lz),1.5*s,5.2*s,1.5*s)]);addCirc(X(lx),Z(lz),0.4);}
  // --- el pinar de las dunas
  {let k=0;for(let i=0;i<1600&&k<230;i++){const lz=-540+rnd()*1080,lx=poCoast(lz)-20-rnd()*80;if(poWet(lx,lz)||poRivD(lx,lz)<10)continue;
     let rd=1e9;for(const q of Object.values(PO_ROUTES).concat(PO_PATHS))for(let j=0;j<q.length-1;j++)rd=Math.min(rd,ostSegD(lx,lz,q[j],q[j+1]));if(rd<6)continue;
     if(Math.hypot(lx-C.necro[0],lz-C.necro[1])<40)continue;const gy=G(lx,lz),s=0.85+rnd()*0.5;B.cy('bark',X(lx),gy+3.5*s,Z(lz),0.3*s,7*s);pines.push([SPH,ostM(X(lx),gy+7.6*s,Z(lz),(3+rnd())*s,1.2*s,(3+rnd())*s)]);addCirc(X(lx),Z(lz),0.4);k++;}}
  // --- viñas subidas a los árboles (olmos) en el oeste, con zanjas de drenaje
  {const[vx,vz]=C.vines;for(let r=0;r<6;r++)for(let k=0;k<8;k++){const lx=vx-50+k*14,lz=vz-40+r*16;if(poRivD(lx,lz)<6)continue;let rd=1e9;for(const q of Object.values(PO_ROUTES))for(let j=0;j<q.length-1;j++)rd=Math.min(rd,ostSegD(lx,lz,q[j],q[j+1]));if(rd<6)continue;
     const gy=G(lx,lz);B.cy('bark',X(lx),gy+2.2,Z(lz),0.22,4.4);crowns.push([SPH,ostM(X(lx),gy+5,Z(lz),1.8,1.6,1.8)]);if(k<7)B.bx('vine',X(lx+7),gy+3.2,Z(lz),12,0.5,0.5);addCirc(X(lx),Z(lz),0.3);}
   for(let r=0;r<7;r++)B.bx('coal',X(vx+6),G(vx,vz)-0.05+0.02,Z(vz-48+r*16),110,0.06,1);}
  // --- cerdos bajo los robles (Estrabón V 1, 12)
  {const[px,pz]=C.pigs;for(let i=0;i<10;i++){const a=i/10*TAU,r=24+rnd()*14,lx=px+Math.cos(a)*r,lz=pz+Math.sin(a)*r,gy=G(lx,lz),s=1.1+rnd()*0.3;B.cy('bark',X(lx),gy+2*s,Z(lz),0.5*s,4*s);crowns.push([SPH,ostM(X(lx),gy+5.4*s,Z(lz),3.4*s,2.4*s,3.4*s)]);addCirc(X(lx),Z(lz),0.6*s);}
   for(let i=0;i<14;i++){const lx=px+(rnd()-0.5)*40,lz=pz+(rnd()-0.5)*40,gy=G(lx,lz),ry=rnd()*TAU;B.bx('coal',X(lx),gy+0.45,Z(lz),0.55,0.55,1.1,ry);B.bx('coal',X(lx+Math.sin(ry)*0.65),gy+0.5,Z(lz+Math.cos(ry)*0.65),0.4,0.4,0.4,ry);}}
  for(const[L,col]of[[crowns,'#4f6a34'],[pines,'#3f5a30'],[pops,'#6a8a3a']])if(L.length){const m=new THREE.Mesh(mergeGeos(L),lam(col));m.castShadow=true;m.receiveShadow=true;m.userData.ost80=1;scene.add(m);OST80.mesh++;}
  B.flush();PO80.mesh=OST80.mesh-c0.mesh;OST80.mesh=c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;
  po80Steles(I);}

function po80Steles(I){const C=PO_C;
  poSt(I,'faeton','Faetonte y las Helíades','ERIDANVS','Faetonte, hijo del Sol, perdió el control del carro de su padre y Júpiter lo derribó con un rayo: cayó en el Erídano, que es el Po. Sus hermanas, las Helíades, lo lloraron tanto en la orilla que se convirtieron en chopos, y sus lágrimas, endurecidas por el sol, en ámbar. Plinio se burla de esta historia: el ámbar no viene de aquí, sino de las costas del norte.',C.poplars[0]+30,C.poplars[1]+12,I,R_(['Ovidio, Metamorfosis II 319-366','Plinio XXXVII 31-32'],[]));
  poSt(I,'po_rey','El rey de los ríos','FLVVIORVM REX','Virgilio llama al Po «el rey de los ríos»: en una crecida, dice, arrancó bosques enteros y arrastró los establos con el ganado. Y no hay río más violento que desemboque en el mar. Por eso la gente del delta levanta diques de tierra y vive en las partes un poco más altas.',-300,0,I,R_(['Virgilio, Geórgicas I 481-483 y IV 371-373'],[]));
  poSt(I,'po_bocas','Las bocas del Po','OSTIA PADI','Plinio dice que el Po recoge treinta ríos de los Alpes y de los Apeninos, y que se reparte en muchos brazos antes de llegar al mar. Entre sus bocas y Altinum hay tantas lagunas que las llaman «los siete mares». El río trae tanto barro que la costa avanza cada año: los puertos antiguos quedan tierra adentro.',C.ox[0]+40,C.ox[1]+12,I,R_(['Plinio III 117-121'],[]));
  poSt(I,'po_fossa','La Fosa Augusta','FOSSA AVGVSTA','Este canal recto lo mandó abrir Augusto para unir el Po con Rávena, donde está la flota del Adriático. Por él bajan barcas con trigo, vino y madera del norte de Italia, y suben las que traen lo que llega por mar. Plinio lo llama la Fosa Augusta, «por la que el Po llega a Rávena».',C.quay[0]-10,C.quay[1]-8,I,R_(['Plinio III 119'],[]));
  poSt(I,'po_sirga','La sirga','HELCIARII','Contra la corriente, o cuando no hay viento, las barcas se remolcan desde la orilla: una cuerda larga va del mástil a una pareja de mulas, o a unos hombres que tiran con una correa al pecho. Por eso los canales tienen un camino a la orilla, el camino de sirga.',C.tow[0]-22,C.tow[1]-24,I,R_([],[],['Escena verosímil.']));
  poSt(I,'po_cubas','Cubas más grandes que casas','CVPAE','Estrabón cuenta que en estas tierras hay tanto vino que se guarda en toneles de madera más grandes que casas, y que su precio bajo y su abundancia ayudan a abastecer Roma. Aquí, en el norte, se usan toneles de madera con aros, más que las ánforas de barro del sur.',C.inn[0]+22,C.inn[1]-12,I,R_(['Estrabón V 1, 12'],[]));
  poSt(I,'po_pez','El pez enorme del Po','ATTILVS','Plinio habla de un pez del Po, el «atilo», tan grande y pesado que a veces pasa de mil libras. Se pesca con un anzuelo atado a una cadena, y para sacarlo del agua hay que tirar con una pareja de bueyes. Hoy lo llamaríamos esturión.',C.ox[0]-10,C.ox[1]+8,I,R_(['Plinio IX 44'],[]));
  poSt(I,'po_lagunas','Vivir en el agua','PALVDES','Estrabón compara estas tierras con el delta del Nilo: todo está lleno de marismas, y algunas ciudades son como islas, rodeadas de agua y unidas por canales y puentes. Los pescadores viven en chozas sobre pilotes y van a todas partes en barcas planas. En las lagunas se crían anguilas y mújoles, que se cierran con cercados de cañas para cogerlos.',PO_LAG[1].c[0]-PO_LAG[1].rx-10,PO_LAG[1].c[1]-18,I,R_(['Estrabón V 1, 5 y 7'],[],['Las chozas son supuestas.']));
  poSt(I,'pad_spina','Spina, la ciudad que se tragó la tierra','SPINA','Aquí estuvo Spina, un gran puerto donde etruscos y griegos comerciaban, tan rico que tenía su propio tesoro en Delfos. El barro del Po la fue dejando lejos del mar, y Estrabón dice que ya es solo un pueblo pequeño, a unos noventa estadios de la costa. En los cordones de arena quedan los túmulos de su vieja necrópolis, llenos de vasos pintados de Atenas.',C.spina[0]+12,C.spina[1]-40,I,R_(['Estrabón V 1, 7 y IX 3, 8','Plinio III 120'],['Museo Archeologico Nazionale di Ferrara (Spina)']));
  poSt(I,'po_ambar','El ámbar de las campesinas','SVCINVM','El ámbar llega desde el mar del Norte, por los caminos que bajan a Aquileia. Plinio dice que las campesinas del otro lado del Po lo llevan en collares, como adorno y porque creen que protege de los males de garganta. En Roma, en cambio, una figurilla de ámbar cuesta más que un esclavo sano.',-300,60,I,R_(['Plinio XXXVII 44 y 49'],[]));
  poSt(I,'po_barca','La barca de paso','TRAIECTVS','Sobre el Po no hay puentes cerca del mar: el río es demasiado ancho y cambia de cauce. Se cruza en una balsa que se mueve agarrada a una cuerda tendida de orilla a orilla. El barquero cobra unas monedas por persona, y algo más por cada animal o carro.',C.ferry[0]+10,C.ferry[1]+36,I,R_([],[],['Escena verosímil.']));
  poSt(I,'po_cerdos','Bellotas para Roma','GLANS','Estrabón dice que los encinares y robledales de la llanura del Po dan tantas bellotas que con los cerdos que se crían aquí se alimenta casi toda Roma. Polibio ya contaba lo mismo dos siglos antes: los cerdos de esta tierra eran tantos que bastaban para los ejércitos.',C.pigs[0]+30,C.pigs[1]-30,I,R_(['Estrabón V 1, 12','Polibio II 15'],[]));
  poSt(I,'po_vides','Vides en los árboles','ARBVSTVM','En la llanura las vides no se dejan bajas como en Grecia: se suben a olmos y álamos plantados en fila, y van de árbol en árbol. Así la uva queda lejos de la humedad del suelo. Entre las filas se siembra trigo, y las zanjas sacan el agua que sobra.',C.vines[0]+10,C.vines[1]-50,I,R_(['Plinio XIV 10-12','Estrabón V 1, 12'],[]));
  poSt(I,'po_pinar','El pinar de la costa','PINETVM','Detrás de las dunas crece un pinar que se extiende hacia Rávena. Su madera y su resina sirven para los barcos de la flota, y las piñas para la cocina.',poCoast(60)-60,60,I,R_([],[],['El pinar está documentado más tarde, pero es verosímil.']));}

// ---------------------------------------------------------------- cuatro personajes inventados (el pescador de 093 y las Helíades ya estaban)
const PO_NPC={
 sir:{at:['po_sirga'],dx:4,dz:3,ic:'🪢',name:'Marco, sirguero',sub:'lleva las mulas por el camino del canal',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#3a2a1c',beard:true},
  hi:'«Despacio, despacio... Si las mulas se asustan, la barca se va contra la orilla».',
  t:[['¿Cuánto se tarda hasta Rávena?','Un día de camino, si no sopla viento en contra. La barca lleva trigo y vino de la llanura para la flota y para la ciudad. A la vuelta trae lo que llega por mar: aceite, garum y a veces algún pasajero que no quiere ir por el camino.'],
     ['¿No sería más fácil ir a vela?','Con buen viento, sí, y entonces descanso yo. Pero en un canal estrecho no se puede bordear, y contra la corriente del río no hay vela que valga. Por eso cada canal tiene su camino de sirga.']],src:'Plinio III 119. Nombre inventado.'},
 pes:{at:['po_lagunas'],dx:-4,dz:3,ic:'🐟',name:'Tercia, pescadora de anguilas',sub:'repara una nasa de mimbre',look:{female:true,chiton:'#7a8a7a',himation:'#5a4a3a',hair:'#2a1e14'},
  hi:'«En otoño las anguilas quieren ir al mar. Nosotros solo les dejamos un camino: el que lleva a la nasa».',
  t:[['¿Cómo funcionan los cercados?','Son cañas clavadas en el fondo, en forma de V. Los peces nadan a lo largo y llegan a la punta, donde está la nasa. Entran y ya no saben salir. Por la mañana, las vacío desde la barca.'],
     ['¿Vivís siempre aquí, en el agua?','Todo el año. La choza está sobre pilotes para que no entre el agua cuando sube. Vamos a todas partes en barca: al pueblo, al mercado, a ver a mi hermana. Mis hijos aprendieron a remar antes que a correr.']],src:'Estrabón V 1, 5 y 7. Nombre inventado.'},
 spi:{at:['pad_spina'],dx:4,dz:-3,ic:'🏺',name:'Nicón, campesino de Spina',sub:'enseña un trozo de vaso pintado',look:{short:true,noHimation:true,chiton:'#a89a80',hair:'#d8d0c0',beard:true},
  hi:'«Mira lo que ha salido al arar: un trozo de vaso con figuras rojas. Mi abuelo decía que venían de Atenas».',
  t:[['¿Spina era grande?','Dicen que era de las más ricas del Adriático, cuando el mar llegaba hasta aquí. Los griegos traían vasos pintados y aceite, y se llevaban trigo, ganado y el ámbar que bajaba del norte. Ahora el mar está lejos, y somos cuatro casas de pescadores y campesinos.'],
     ['¿Y los túmulos?','Son tumbas muy antiguas, en el cordón de arena. Las respetamos: son de los que vivieron aquí antes. Este trozo no salió de ellas, sino del campo. Lo guardaré en casa, junto al fuego.']],src:'Estrabón V 1, 7. Nombre inventado.'},
 amb:{at:['po_ambar'],dx:-4,dz:-3,ic:'🟠',name:'Secunda, buhonera',sub:'vende cuentas de ámbar',look:{female:true,chiton:'#c8a870',himation:'#6a4a3a',hair:'#5a3a22',veil:true},
  hi:'«Ámbar del mar del Norte, cuentas pulidas. Mira cómo se ve la luz a través».',
  t:[['¿De dónde viene?','De muy lejos, de las costas del norte, donde el mar lo echa a la playa. Lo traen por los caminos hasta Aquileia, y allí lo pulen y lo tallan. Yo lo compro en cuentas y lo vendo por los pueblos. Frótalo con la mano y verás cómo atrae las pajitas.'],
     ['¿Es verdad que son lágrimas de las Helíades?','Eso dicen los poetas, y a la gente le gusta oírlo. Plinio no se lo cree: dice que es resina de unos pinos que se endurece. Las campesinas lo llevan en collares, y dicen que es bueno para la garganta.']],src:'Plinio XXXVII 30-46. Nombre inventado.'}};
const PO_P={};
QJ.h.po=function(arg){const D=PO_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['po80',()=>{if(!PO80.on||!qjRO()||HJ_OFF)return;for(const k in PO_NPC){const D=PO_NPC[k];if(PO_P[k])continue;PO_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:po:'+k,D.name,D.sub);if(PO_P[k])PO80.npc++;}}]);

function po80Report(){if(!PO80.on)return 'Delta del Po del 80: apagado (?po80=0)';if(MODE!=='roma')return 'Delta del Po del 80: solo en el modo Roma';
  return 'Delta del Po del 80: '+(PO80.built?'construido':'sin construir')+' · '+PO80.huts+' chozas · '+PO80.steles+' estelas · '+PO80.npc+'/4 personajes · '+PO80.mesh+' mallas'+(PO80.err?' · error: '+PO80.err:'');}
