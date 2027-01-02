// ============================================================ MUTINA (AEMILIA) EN EL AÑO 80 d.C. (23/12)  ·  ?mut80=0 vuelve al mapa anterior
// Aemilia es una región principal (027/028): había una muralla cuadrada de ladrillo, un foro, un templo, casas genéricas y los campos
// en cuadros pintados encima (028); otro foro y otra estela (317). Ahora:
//  · la llanura entre dos ríos que bajan de los Apeninos al Po: el Gabelo (Secchia) al oeste y el Escultena (Panaro) al este;
//  · la Vía Emilia, recta, cruza el mapa de oeste a este y es la calle mayor de Mutina; puentes sobre los dos ríos;
//  · la ciudad en cuadrícula con muralla de ladrillo y cuatro puertas, el foro con su templo y la basílica, casas y tiendas;
//  · fuera: tumbas a los lados de la vía, junto a la puerta de poniente; un alfar con hornos (Plinio nombra a Mutina entre los
//    centros alfareros); un palomar en una granja; ovejas de lana blanca en los pastos del norte; un encinar con cerdos;
//  · al sur, las primeras colinas de los Apeninos con las «salsas»: pequeños volcanes de barro frío (Plinio cuenta que en el campo
//    de Mutina sale fuego de la tierra en días fijos);
//  · el campo dividido en centurias (los cuadros de la centuriación, ya pintados en 028) se dibuja ahora en el color del suelo.
// Licencias: todo, reducido; los ríos están más cerca de la ciudad de lo que estaban; las salsas (Nirano) están a unos 15 km; el
//   trazado de calles, la posición del foro y de la basílica son aproximados: Mutina está enterrada bajo metros de aluvión.
// Fuentes: Livio XXXIX 55; Polibio II 15; Estrabón V 1, 12; Plinio II 199, II 240, III 115-118, X 110, XXXV 161; Columela VII 2, 3;
//   Cicerón, Filípicas; Frontino, Estratagemas III 13, 7-8 (escribe después del 80); Museo Civico di Modena, Mutina splendidissima (2017).
const MUT80={on:!/[?&]mut80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null};
const MUT_W={x0:-110,x1:110,z0:-100,z1:90,y:5};
const MUT_G={w:[-110,0],e:[110,0],n:[0,-100],s:[0,90]};
const MUT_SEC=[[-300,-560],[-325,-330],[-318,-150],[-335,0],[-326,160],[-342,330],[-330,560]];   // el Gabelo (Secchia)   // de norte a sur; el río corre al revés (se invierte al construirlo)
const MUT_SCU=[[310,-560],[330,-320],[322,-140],[338,0],[330,170],[350,340],[336,560]];         // el Escultena (Panaro)
const MUT_C={fo:[0,-38],bas:[0,-12],kiln:[190,-70],tomb:[-200,0],dove:[190,170],sheep:[-170,-330],oak:[200,-330],salse:[-200,440],hut:[-150,-300]};
const MUT_BR={w:[[-353,0],[-317,0]],e:[[320,0],[356,0]]};
function mutInit(){if(!MUT80.I)MUT80.I=ISLANDS.find(i=>i.id==='aemilia');return MUT80.I;}
function mutShape(lx,lz,r){let v=r;const W=MUT_W;
  // las primeras colinas de los Apeninos, al sur
  if(lz>300)v+=55*tibSS(Math.min(1,(lz-300)/230))*(0.8+0.2*Math.sin(lx/70));
  // la ciudad y su entorno, en un rellano llano
  {const d=tibRR(lx,lz,(W.x0+W.x1)/2,(W.z0+W.z1)/2,(W.x1-W.x0)/2+16,(W.z1-W.z0)/2+16,10);if(d<40)v=lerp(W.y,v,tibSS(Math.max(0,d)/40));}
  return v;}
if(MUT80.on){const f=sqm0;SQM['aemilia']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='aemilia'||MODE!=='roma')return r;const I=mutInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=560)return r;const v=mutShape(lx,lz,r);return m>500?lerp(v,r,tibSS((m-500)/60)):v;};}
const MUT_EAR=new THREE.Color('#a8957a'),MUT_MUD=new THREE.Color('#8e8a80'),MUT_LIM=new THREE.Color('#9c8a62'),MUT_CROP=[new THREE.Color('#b8a865'),new THREE.Color('#8f9a52'),new THREE.Color('#a8a070'),new THREE.Color('#c2b27a')];
function mutCol(lx,lz,h,c){const W=MUT_W,C=MUT_C;{const d=tibRR(lx,lz,(W.x0+W.x1)/2,(W.z0+W.z1)/2,(W.x1-W.x0)/2,(W.z1-W.z0)/2,4);if(d<6){c.lerp(MUT_EAR,0.7*(1-tibSS(Math.max(0,d)/6)));return;}}
  {const[sx,sz]=C.salse,d=Math.hypot((lx-sx)/1.4,lz-sz);if(d<60){c.lerp(MUT_MUD,0.85*(1-tibSS(Math.max(0,d-30)/30)));return;}}
  if(lz>330)return;
  // las centurias: cuadros de 71 m (la centuria de 710 m, a escala), con los caminos de linde más claros
  const g=71,u=((lx%g)+g)%g,w=((lz%g)+g)%g;if(u<2.2||w<2.2){c.lerp(MUT_LIM,0.55);return;}
  const k=Math.abs((Math.floor(lx/g)*7+Math.floor(lz/g)*13))%4;c.lerp(MUT_CROP[k],0.35);}
function mutPre(){if(!MUT80.on||MODE!=='roma')return;const I=mutInit();if(!I)return;try{
  const old=[I.town].filter(Boolean);I.pads=(I.pads||[]).filter(p=>!old.includes(p));
  I.town={x:I.x,z:I.z-5,r:40,h:MUT_W.y,house:true};
  I.tint=(x,z,h,c)=>mutCol(x-I.x,z-I.z,h,c);const W=MUT_W;GR_URB.push([I.x+W.x0,I.z+W.z0,I.x+W.x1,I.z+W.z1]);}catch(e){MUT80.err='pre: '+String(e.message||e).slice(0,80);}}
if(MUT80.on&&typeof defineRomaDests==='function'){const f=defineRomaDests;defineRomaDests=function(){const r=f.apply(this,arguments);mutPre();return r;};}
if(MUT80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='aemilia'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z;if(Math.abs(lx)>570||Math.abs(lz)>570)continue;c.setRGB(A.getX(i),A.getY(i),A.getZ(i));mutCol(lx,lz,P.getY(i),c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){MUT80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
// los caminos hacia cada salida: por la Vía Emilia (con sus puentes) hasta pasar el río del lado que toca, y de allí a la salida
function mutRoute(s){const[sx,sz]=s;if(Math.abs(sx)>=Math.abs(sz)||Math.abs(sx)>360){const sd=sx<0?-1:1;return [[sd*110,0],[sd*230,0],[sd*400,0],[sd*470,0],[sx,sz]];}
  const sd=sz<0?-1:1;return [[0,sd*(sd<0?100:90)],[0,sd*200],[sx*0.5,sd*380],[sx,sz]];}
const MUT_S={liguria:[-574,140],mediolanum:[-574,-60],transpadana:[-574,-260],padus:[574,-260],rubico:[574,120],etruria:[120,574]};
function mutSlots(I){const S=Object.assign({},MUT_S);try{const E=edgeSlots('aemilia');for(const k in E)S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}return S;}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!MUT80.on||!I||I.id!=='aemilia'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;const S=mutSlots(I);let best=null,bd=1e9;for(const k in S){const d=Math.hypot(S[k][0]-ex,S[k][1]-ez);if(d<bd){bd=d;best=mutRoute(S[k]);}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
if(MUT80.on&&typeof MF!=='undefined'&&MF.aemilia)MF.aemilia.build=function(){};
Object.assign(OSTC,{wood:OSTC.wood||'#6a4a30',bark:OSTC.bark||'#5a4632',terr:OSTC.terr||'#b8643a',coal:OSTC.coal||'#2a2622',istr:OSTC.istr||'#e6e0d0',trav:OSTC.trav||'#e3dccb',
  mbrick:'#a85a3a',mclay:'#b8703f',mpot:'#c0663a',mmud:'#7d7a72',mpig:'#c9a08c',mstone:'#cfc6b4',mlim:'#8c7650',mthatch:'#a8925a',mwhite:'#ece6d6'});
function mutSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);MUT80.steles++;}catch(e){MUT80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}

function mut80(I){if(!MUT80.on||MUT80.built||!I||I.id!=='aemilia'||MODE!=='roma')return;MUT80.built=true;MUT80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,G=(lx,lz)=>terrainH(X(lx),Z(lz)),C=MUT_C,W=MUT_W,y=W.y;const c0={mesh:OST80.mesh,ins:OST80.ins,dom:OST80.dom};
  let seed=499080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const SPH=new THREE.SphereGeometry(1,8,6),CONE=new THREE.ConeGeometry(1,1,9),crowns=[],domes=[],cones=[];
  const S=mutSlots(I);
  try{addRiver(MUT_SEC.slice().reverse().map(p=>[X(p[0]),Z(p[1])]),20,{dep:2.2,name:'El Gabelo'});}catch(e){MUT80.err='río: '+String(e.message||e).slice(0,60);}
  try{addRiver(MUT_SCU.slice().reverse().map(p=>[X(p[0]),Z(p[1])]),20,{dep:2.2,name:'El Escultena'});}catch(e){}
  // --- la Vía Emilia, de punta a punta, y los caminos a cada salida
  praRoad(B,I,[[-560,0],[-353,0]],7);praRoad(B,I,[[-317,0],[320,0]],7);praRoad(B,I,[[356,0],[560,0]],7);
  for(const k in S){const q=mutRoute(S[k]);if(Math.abs(S[k][0])>=Math.abs(S[k][1])||Math.abs(S[k][0])>360)praRoad(B,I,q.slice(3),5.5);else praRoad(B,I,q,5.5);}
  for(const s of[[[-110,-45],[110,-45]],[[-110,45],[110,45]],[[-55,-100],[-55,90]],[[55,-100],[55,90]],[[0,-100],[0,90]]])praRoad(B,I,s,4.5);
  // --- los puentes sobre los dos ríos
  for(const k of['w','e']){const[a,b]=MUT_BR[k];try{ascBridge(B,I,a,b,Math.max(G(a[0],a[1]),G(b[0],b[1]))+2.4,[[12,6],[24,6]],8);}catch(e){MUT80.err='puente: '+String(e.message||e).slice(0,60);}}
  // --- la muralla de ladrillo, con torres cuadradas
  try{ostWalls(B,I,[[W.x0,W.z0],[W.x1,W.z0],[W.x1,W.z1],[W.x0,W.z1],[W.x0,W.z0]],Object.values(MUT_G).map(g=>({x:g[0],z:g[1]})));}catch(e){MUT80.err='muralla: '+String(e.message||e).slice(0,60);}
  {const tw=(lx,lz)=>{if(Object.values(MUT_G).some(g=>Math.hypot(g[0]-lx,g[1]-lz)<14))return;B.bx('mbrick',X(lx),y+4.5,Z(lz),5,9,5);addBox(X(lx),Z(lz),5,5,0);};
   for(let x=W.x0;x<=W.x1;x+=44){tw(x,W.z0);tw(x,W.z1);}for(let z=W.z0+38;z<W.z1;z+=38){tw(W.x0,z);tw(W.x1,z);}}
  for(let x=W.x0;x<=W.x1;x+=6){ostOcc(x,W.z0,8,8);ostOcc(x,W.z1,8,8);}for(let z=W.z0;z<=W.z1;z+=6){ostOcc(W.x0,z,8,8);ostOcc(W.x1,z,8,8);}
  for(const k in MUT_G){const[gx,gz]=MUT_G[k],rot=(k==='w'||k==='e')?Math.PI/2:0;try{arch({x:X(gx),z:Z(gz),rot,W:6,D:6,H:7,name:{w:'Puerta de poniente',e:'Puerta de levante',n:'Puerta del norte',s:'Puerta del sur'}[k]});}catch(e){}}
  // --- el foro, con el templo al norte y la basílica al sur, sobre la Vía Emilia
  {const[fx,fz]=C.fo,hx=26,hz=20;B.bx('istr',X(fx),y+0.08,Z(fz),hx*2,0.16,hz*2);
   for(const s of[-1,1]){for(let k=0;k<7;k++)try{addColumn(X(fx+s*(hx-2.5)),y,Z(fz-hz+5+k*(hz*2-10)/6),0.32,5.2,0,'tuscan');}catch(e){}B.bx('terr',X(fx+s*(hx-1.5)),y+5.6,Z(fz),4.8,0.35,hz*2-4);addSeg(X(fx+s*hx),Z(fz-hz+3),X(fx+s*hx),Z(fz+hz-3),0.4);}
   try{romanTemple({x:X(fx),z:Z(fz-hz-14),rot:0,W:13,L:22,pod:3,colD:0.85,colH:8,nW:6,deep:2,name:'Templo del foro de Mutina'});}catch(e){MUT80.err='templo: '+String(e.message||e).slice(0,60);}
   ostOcc(fx,fz-8,hx*2+4,hz*2+30);}
  {const[bx,bz]=C.bas;B.bx('mstone',X(bx),y+4,Z(bz-8),44,8,12);B.bx('terr',X(bx),y+8.6,Z(bz-8),46,0.5,14);for(let k=0;k<9;k++)try{addColumn(X(bx-20+k*5),y,Z(bz-1.4),0.32,6,0,'tuscan');}catch(e){}
   addBox(X(bx),Z(bz-8),44,12,0);ostOcc(bx,bz-6,48,16);}
  // --- casas por manzanas
  {const xs=[-110,-55,0,55,110],zs=[-100,-45,0,45,90];
   for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){const bx0=xs[i]+4,bx1=xs[i+1]-4,bz0=zs[j]+5,bz1=zs[j+1]-4;
     for(let gx=bx0;gx<bx1-8;gx+=13)for(let gz=bz0;gz<bz1-8;gz+=13){const w=Math.min(12,bx1-gx-1),d=Math.min(12,bz1-gz-1);if(w<9||d<8)continue;const lx=gx+w/2,lz=gz+d/2;
       if(!ostFree(lx,lz,w,d,1))continue;if(rnd()<0.1)continue;
       if(rnd()<0.4)ostDomus(B,I,lx,lz,w,d,ostRoadD(lx,lz)<8);else ostInsula(B,I,lx,lz,w,d,rnd()<0.25?2:1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);MUT80.lots++;}}}
  // --- un miliario en la Vía Emilia y las tumbas a los lados, fuera de la puerta de poniente
  {B.cy('mstone',X(-130),G(-130,6)+1,Z(6),0.4,2);addCirc(X(-130),Z(6),0.5);
   for(let k=0;k<14;k++){const lx=C.tomb[0]+60-k*11,sd=k%2?1:-1,lz=sd*(9+(k%3)*2),gy=G(lx,lz);if(ostRoadD(lx,lz)<4)continue;
     if(k%3===0){B.bx('mstone',X(lx),gy+1.4,Z(lz),3.4,2.8,3.4);B.bx('mstone',X(lx),gy+3.1,Z(lz),2.4,0.6,2.4);addBox(X(lx),Z(lz),3.4,3.4,0);}            // un recinto con un altar
     else if(k%3===1){B.bx('mwhite',X(lx),gy+1,Z(lz),0.9,2,0.25,Math.PI/2);addBox(X(lx),Z(lz),0.9,0.3,Math.PI/2);}                                    // una estela con el retrato y el nombre
     else{B.bx('mstone',X(lx),gy+0.6,Z(lz),2.4,1.2,1.2);B.bx('mstone',X(lx),gy+1.35,Z(lz),2.5,0.3,1.3);addBox(X(lx),Z(lz),2.4,1.2,0);}}}               // un sarcófago
  // --- el alfar: hornos redondos de ladrillo, un cobertizo con vasijas secándose y pilas de piezas cocidas
  {const[kx,kz]=C.kiln;for(let k=0;k<3;k++){const lx=kx-14+k*14,lz=kz,gy=G(lx,lz);B.cy('mbrick',X(lx),gy+1.2,Z(lz),2.6,2.4);domes.push([SPH,ostM(X(lx),gy+2.4,Z(lz),2.6,1.8,2.6)]);B.bx('coal',X(lx),gy+0.6,Z(lz+2.5),1,1,0.4);addCirc(X(lx),Z(lz),2.7);}
   {const lx=kx,lz=kz+16,gy=G(lx,lz);B.bx('mthatch',X(lx),gy+3.2,Z(lz),20,0.3,8,0,0.12);for(const s of[-1,1])for(const f of[-1,1])B.cy('wood',X(lx+s*9),gy+1.5,Z(lz+f*3.5),0.15,3);
    for(let k=0;k<16;k++){const px=lx-8+(k%8)*2.2,pz=lz-2+Math.floor(k/8)*3;B.cy(k%3?'mclay':'mpot',X(px),gy+0.35,Z(pz),0.3,0.7);}addBox(X(lx),Z(lz),20,8,0);}
   for(let k=0;k<4;k++){const lx=kx+24,lz=kz-6+k*4,gy=G(lx,lz);for(let h=0;h<3;h++)B.cy('mpot',X(lx),gy+0.3+h*0.55,Z(lz),0.8-h*0.15,0.5);addCirc(X(lx),Z(lz),0.9);}
   ostOcc(kx,kz+6,60,36);}
  // --- la granja del palomar: casa, una torre-palomar con agujeros y un pozo
  {const[dx,dz]=C.dove,gy=G(dx,dz);B.bx('mwhite',X(dx),gy+2,Z(dz),12,4,8);B.bx('terr',X(dx),gy+4.3,Z(dz),13,0.4,9,0,0.15);addBox(X(dx),Z(dz),12,8,0);
   B.bx('mwhite',X(dx+12),gy+4,Z(dz),4,8,4);B.bx('terr',X(dx+12),gy+8.3,Z(dz),4.6,0.4,4.6);addBox(X(dx+12),Z(dz),4,4,0);
   for(let r=0;r<3;r++)for(let k=0;k<3;k++)for(const s of[-1,1])B.bx('coal',X(dx+12-1.2+k*1.2),gy+5+r*1,Z(dz+s*2.02),0.4,0.35,0.04);
   B.cy('mstone',X(dx+4),gy+0.4,Z(dz+9),0.9,0.8);addCirc(X(dx+4),Z(dz+9),1);ostOcc(dx+4,dz,30,22);}
  // --- los pastos del norte: ovejas de lana blanca, una choza y un abrevadero
  {const[hx,hz]=C.hut,gy=G(hx,hz);B.bx('wood',X(hx),gy+1.2,Z(hz),5,2.4,4);B.bx('mthatch',X(hx),gy+2.7,Z(hz),5.6,0.3,4.6,0,0.2);addBox(X(hx),Z(hz),5,4,0);
   B.bx('wood',X(hx+8),gy+0.35,Z(hz+4),5,0.7,1);
   for(let k=0;k<12;k++){const[sx,sz]=C.sheep,lx=sx-25+rnd()*50,lz=sz-20+rnd()*40;if(ostRoadD(lx,lz)<4)continue;try{const g=grp(X(lx),G(lx,lz),Z(lz),rnd()*6.28);sheep(g,0,0);MUT80.sheep=(MUT80.sheep||0)+1;}catch(e){MUT80.err='ovejas: '+String(e.message||e).slice(0,60);}}}
  // --- el encinar, donde se crían los cerdos con bellotas
  {const[ox,oz]=C.oak;for(let k=0;k<26;k++){const lx=ox-60+rnd()*120,lz=oz-45+rnd()*90;if(ostRoadD(lx,lz)<5||!ostFree(lx,lz,4,4,1))continue;const g=G(lx,lz),s=1+rnd()*0.4;
     B.cy('bark',X(lx),g+1.8*s,Z(lz),0.5*s,3.6*s);crowns.push([SPH,ostM(X(lx),g+5*s,Z(lz),4*s,2.8*s,4*s)]);addCirc(X(lx),Z(lz),0.6*s);}
   for(let k=0;k<9;k++){const lx=ox-30+rnd()*60,lz=oz-25+rnd()*50,g=G(lx,lz),a=rnd()*6.28,ca=Math.cos(a),sa=Math.sin(a);
     B.bx('mpig',X(lx),g+0.45,Z(lz),0.5,0.45,0.95,a);B.bx('mpig',X(lx+sa*0.6),g+0.5,Z(lz+ca*0.6),0.32,0.3,0.35,a);for(const q of[-1,1])for(const f of[-1,1])B.bx('mpig',X(lx+ca*q*0.17+sa*f*0.3),g+0.12,Z(lz-sa*q*0.17+ca*f*0.3),0.1,0.24,0.1,a);}}
  // --- las salsas: conos de barro gris en las colinas del sur
  {const[sx,sz]=C.salse;for(let k=0;k<9;k++){const lx=sx-40+rnd()*80,lz=sz-22+rnd()*44,g=G(lx,lz),h=1.2+rnd()*2.4,r=1.5+rnd()*2.5;cones.push([CONE,ostM(X(lx),g+h/2-0.2,Z(lz),r,h,r)]);addCirc(X(lx),Z(lz),r*0.6);}}
  // --- los lindes de las centurias: caminos de tierra cada 71 m (los cardines y decumanos), sin entrar en la ciudad, los ríos ni la vía
  {const g=71,riv=(lx,lz)=>{for(const R of[MUT_SEC,MUT_SCU])for(let i=0;i<R.length-1;i++)if(ostSegD(lx,lz,R[i],R[i+1])<18)return true;return false;};
   const seg=(ax,az,bx,bz)=>{const mx=(ax+bx)/2,mz=(az+bz)/2;if(Math.abs(mx)<150&&mz>-150&&mz<140)return;if(riv(mx,mz)||riv(ax,az)||riv(bx,bz))return;
     const L=Math.hypot(bx-ax,bz-az),n=Math.ceil(L/12),ry=Math.atan2(bx-ax,bz-az);
     for(let k=0;k<n;k++){const x0=X(ax+(bx-ax)*k/n),z0=Z(az+(bz-az)*k/n),x1=X(ax+(bx-ax)*(k+1)/n),z1=Z(az+(bz-az)*(k+1)/n),y0=terrainH(x0,z0),y1=terrainH(x1,z1);
       B.bx('mlim',(x0+x1)/2,(y0+y1)/2-0.04,(z0+z1)/2,2.6,0.3,L/n+0.3,ry,-Math.atan2(y1-y0,L/n));}MUT80.lim++;};
   MUT80.lim=0;for(let i=-7;i<=7;i++){const x=i*g;if(Math.abs(x)>540)continue;for(let j=-8;j<4;j++)seg(x,j*g,x,(j+1)*g);}
   for(let j=-7;j<=4;j++){const z=j*g;if(j===0||z>300)continue;for(let i=-8;i<8;i++)seg(i*g,z,(i+1)*g,z);}}
  // --- árboles sueltos en las lindes de los campos
  for(let k=0;k<60;k++){const gx=Math.round((rnd()-0.5)*14),gz=Math.round((rnd()-0.5)*12),lx=gx*71+(rnd()-0.5)*40,lz=gz*71+1;if(Math.abs(lx)>540||lz>320||lz<-540)continue;
    if(lx>-150&&lx<150&&lz>-140&&lz<130)continue;if(ostRoadD(lx,lz)<6||!ostFree(lx,lz,4,4,1))continue;const g=G(lx,lz);if(g<0.5)continue;const s=0.8+rnd()*0.5;
    B.cy('bark',X(lx),g+1.6*s,Z(lz),0.35*s,3.2*s);crowns.push([SPH,ostM(X(lx),g+4.4*s,Z(lz),2.8*s,2.6*s,2.8*s)]);addCirc(X(lx),Z(lz),0.5*s);}
  try{const add=(L,col)=>{if(!L.length)return;const m=new THREE.Mesh(mergeGeos(L),lam(col));m.userData.ost80=1;scene.add(m);OST80.mesh++;};add(crowns,'#4f6b33');add(domes,'#a85a3a');add(cones,'#7d7a72');}catch(e){MUT80.err='árboles: '+String(e.message||e).slice(0,60);}
  B.flush();MUT80.mesh=OST80.mesh-c0.mesh;OST80.mesh=c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;
  try{if(I.arrive){I.arrive.x=X(-124);I.arrive.z=Z(-12);}}catch(e){}   // la llegada genérica caía junto al Gabelo: ahora, ante la puerta de poniente
  try{romaArrive(I,'Mutina');}catch(e){}NPC_POS.agrimensor=[X(150),Z(120),Math.PI];
  try{romaVillagers(I,X(C.fo[0]),Z(C.fo[1]+30),5,['Desde que trazaron los campos en cuadros, cada uno sabe dónde termina lo suyo.','La lana de Mutina es blanquísima.','Por la Emilia pasan legiones hacia el Rin y el Danubio.','Mi abuelo recibió su lote de tierra al licenciarse de la legión.','En las colinas hay barro que hierve frío y huele a aceite de piedra.']);}catch(e){}
  mut80Steles(I);}

function mut80Steles(I){const C=MUT_C;
  mutSt(I,'via_emilia','La Vía Emilia','VIA AEMILIA','El cónsul Marco Emilio Lépido la trazó en el 187 a.C., recta como una regla, desde Ariminum hasta Placentia, a orillas del Po: unos 260 kilómetros. A lo largo de ella se fundaron colonias cada pocas jornadas: Bononia, Mutina, Parma, Regium. Toda la región ha tomado su nombre, y la vía es la calle mayor de Mutina.',-150,12,I,R_(['Livio XXXIX 2','Estrabón V 1, 11'],[]));
  mutSt(I,'mut_fundacion','La colonia','COLONIA MVTINA','En el 183 a.C. llegaron aquí dos mil colonos, ciudadanos romanos, con sus familias. A cada uno le tocaron cinco yugadas de tierra, poco más de una hectárea; en Parma, que se fundó el mismo año, ocho. Antes, esta llanura era de los boyos, un pueblo galo.',C.fo[0]+34,C.fo[1]+26,I,R_(['Livio XXXIX 55'],['Museo Civico di Modena, Mutina splendidissima (2017)']));
  mutSt(I,'centuriacion','Los campos en cuadrícula','CENTVRIATIO','Cuando se funda una colonia, los agrimensores dividen el campo con la groma en grandes cuadrados de veinte actus, unos 710 metros de lado, separados por caminos rectos: los cardines y los decumanos. Cada cuadrado se reparte entre cien lotes. Dos mil años después, desde el aire, se seguirán viendo estos cuadros en la llanura del Po. Aquí, para que quepan, los cuadros son diez veces más pequeños.',150,108,I,R_(['Frontino, Sobre los agrimensores'],['O. A. W. Dilke, The Roman Land Surveyors'],['Las centurias del juego están a escala reducida.']));
  mutSt(I,'mut_rios','Entre dos ríos','GABELLVS · SCVLTENNA','Mutina está entre dos ríos que bajan de los Apeninos al Po: el Gabelo al oeste y el Escultena al este. Traen agua para los campos, pero también crecidas y barro. Con los siglos, el barro irá enterrando la ciudad romana: la Mutina que pisas estará un día varios metros bajo tierra.',-300,24,I,R_(['Plinio III 118','Livio XLI 12'],['Museo Civico di Modena, Mutina splendidissima (2017)'],['Los ríos están más cerca de la ciudad que en la realidad.']));
  mutSt(I,'guerra_mutina','La guerra de Mutina','BELLVM MVTINENSE','En el 43 a.C., tras el asesinato de César, Marco Antonio sitió aquí a Décimo Bruto. El Senado, empujado por los discursos de Cicerón, envió contra él a los dos cónsules, Hircio y Pansa, y al joven Octaviano. Antonio fue derrotado, pero los dos cónsules murieron, y Octaviano se quedó con sus ejércitos: fue el primer paso hacia su poder.',C.fo[0]-34,C.fo[1]+26,I,R_(['Cicerón, Filípicas','Apiano, Guerras civiles III'],[]));
  mutSt(I,'mut_palomas','Palomas mensajeras','COLVMBAE','Durante el asedio del 43 a.C., Décimo Bruto, encerrado en la ciudad, ataba cartas a las patas de palomas y las soltaba hacia el campamento de los cónsules. Plinio, que lo cuenta, se pregunta de qué le servían a Antonio el foso y la empalizada si el mensaje viajaba por el cielo. Frontino también lo contará.',C.dove[0]-10,C.dove[1]-12,I,R_(['Plinio X 110','Frontino, Estratagemas III 13, 7-8'],[]));
  mutSt(I,'lana_mutina','La lana de Mutina','LANA','Mutina vive del campo y del ganado. Columela dice que las lanas más apreciadas de la Galia Cisalpina son las de Altino y las de las ovejas que pastan en los campos pobres de Parma y Mutina: blancas y finas. Se venden en Roma y se tejen en toda Italia.',C.hut[0]+14,C.hut[1]+10,I,R_(['Columela VII 2, 3'],[]));
  mutSt(I,'mut_alfar','El alfar','FIGLINAE','Plinio nombra a Mutina entre los lugares de Italia famosos por su cerámica. Aquí se cuecen platos y copas de mesa, ánforas, ladrillos y tejas: el barro de la llanura es bueno y abundante. Los alfareros marcan sus piezas con un sello con su nombre.',C.kiln[0]-24,C.kiln[1]+6,I,R_(['Plinio XXXV 161'],['Museo Civico di Modena, Mutina splendidissima (2017)']));
  mutSt(I,'mut_cerdos','Bellotas y cerdos','GLANS','En los encinares de la llanura del Po se crían tantos cerdos con bellotas que, según Polibio, de aquí sale gran parte de la carne que se come en Italia y en los campamentos. Estrabón dirá que la región alimenta a Roma de cerdos.',C.oak[0]-70,C.oak[1]+30,I,R_(['Polibio II 15','Estrabón V 1, 12'],[]));
  mutSt(I,'mut_salsas','El fuego del campo de Mutina','SALSAE','En las colinas del sur, la tierra hierve: pequeños volcanes de barro frío escupen lodo gris y burbujas que huelen a aceite de piedra. Plinio cuenta que en el campo de Mutina sale fuego de la tierra en días fijos, los de la fiesta de Vulcano. Es gas que arde.',C.salse[0]+56,C.salse[1]-20,I,R_(['Plinio II 240'],[],['Las salsas de Nirano están a unos 15 km de Módena.']));
  mutSt(I,'mut_montes','Dos montes que chocaron','PRODIGIVM','Plinio cuenta un prodigio ocurrido en el campo de Mutina en el 91 a.C.: dos montes se juntaron con gran estruendo, se apartaron y volvieron a chocar, mientras echaban llamas y humo, ante una multitud de caballeros romanos que miraban desde la Vía Emilia. Seguramente fue un gran deslizamiento de tierra.',C.salse[0]+110,C.salse[1]-60,I,R_(['Plinio II 199'],[]));
  mutSt(I,'mut_tumbas','Las tumbas de la vía','SEPVLCRA','Los muertos no pueden enterrarse dentro de la ciudad: por eso las tumbas se alinean a los lados de la Vía Emilia, al salir por las puertas. Recintos con altar, estelas con el retrato y el nombre del difunto, sarcófagos. Las inscripciones hablan al que pasa: «Tú que caminas, detente y lee».',C.tomb[0]-20,C.tomb[1]+20,I,R_(['Ley de las XII Tablas X 1'],['Museo Lapidario Estense, Módena']));
  mutSt(I,'mut_ciudades','Las ciudades de la Emilia','REGIO VIII','Esta es la octava región de Italia. Plinio enumera sus ciudades a lo largo de la vía: Bononia, Forum Corneli, Faventia, Regium Lepidi, Parma, Placentia y la propia Mutina, a la que Cicerón llamará «colonia firmísima y espléndida».',260,14,I,R_(['Plinio III 115-116','Cicerón, Filípicas V'],[]));}

// ---------------------------------------------------------------- cuatro personajes inventados (el agrimensor Lucio Nonio, de 022, ya estaba)
const MUT_NPC={
 alf:{at:['mut_alfar'],dx:4,dz:3,ic:'🏺',name:'Primigenia, alfarera',sub:'aprieta el sello en un plato fresco',look:{female:true,chiton:'#8a6a4a',himation:'#6a4a32',hair:'#2a1a12',veil:true},
  hi:'«Cuidado, que está tierno. Mira el sello: PRIMIGENIA. Así sabrán en Roma de quién es».',
  t:[['¿Cómo se hace un plato así?','Se tornea, se deja secar al aire, se baña en un barro muy fino que al cocer se pone rojo y brillante, y al horno. Hay que cargar el horno con cuidado, todo apilado, y vigilar el fuego día y noche.'],
     ['¿Adónde va lo que hacéis?','Los platos buenos, a las casas de toda la Emilia; las ánforas, con vino y otras cosas, bajan por el Po. Y los ladrillos y tejas, para las casas de aquí: ¡la ciudad entera es de ladrillo!']],src:'Plinio XXXV 161. Escena verosímil; nombre inventado.'},
 pas:{at:['lana_mutina'],dx:-4,dz:3,ic:'🐑',name:'Ursulo, pastor',sub:'cuenta sus ovejas',look:{short:true,noHimation:true,chiton:'#9a8a6a',hair:'#4a3a22',beard:true},
  hi:'«Once, doce... Bien, ninguna se ha ido al río. Estas son de lana blanca: la mejor».',
  t:[['¿Por qué es tan buena la lana de aquí?','Dicen que por los pastos pobres: la oveja come poco y fino, y la lana sale suave. Y las cuidamos: se las lleva a pastar con el rocío ya seco y se las encierra de noche en el redil.'],
     ['¿Cuándo se esquila?','En primavera, cuando empieza el calor. Después se lava, se carda y se hila. Mi mujer hila en casa; lo demás lo compra un comerciante para Roma.']],src:'Columela VII 2, 3. Nombre inventado.'},
 por:{at:['mut_cerdos'],dx:4,dz:-3,ic:'🌰',name:'Gavio, porquero',sub:'vigila los cerdos bajo las encinas',look:{short:true,noHimation:true,chiton:'#6a5a3a',hair:'#3a2a1a'},
  hi:'«En otoño caen las bellotas y los cerdos se ponen gordos. Toca el cuerno y vienen todos».',
  t:[['¿Cuántos cerdos tienes?','Esta piara, unos cuarenta. Los grandes señores tienen miles. Se les enseña a venir al sonido del cuerno, así no se pierden en el bosque.'],
     ['¿Y luego?','Se salan los jamones y se hacen embutidos. Mucho va a Roma y a los campamentos del Rin. Un buen jamón aguanta un año entero.']],src:'Polibio II 15; Estrabón V 1, 12. Nombre inventado.'},
 pal:{at:['mut_palomas'],dx:-4,dz:-3,ic:'🕊',name:'Antistia, la del palomar',sub:'echa grano a las palomas',look:{female:true,chiton:'#7a8a6a',himation:'#5a6a4a',hair:'#3a2a1a'},
  hi:'«¡Mira cómo vuelven todas a la torre! Una paloma siempre vuelve a casa».',
  t:[['¿Para qué tienes tantas?','Para comer, y por el estiércol, que es el mejor abono para el huerto. Pero también se usan para llevar mensajes: la llevas lejos en una jaula y, cuando la sueltas, vuela derecha a su palomar.'],
     ['¿Es verdad lo del asedio?','Mi bisabuelo lo contaba: que desde la ciudad soltaban palomas con cartas en las patas y que nadie podía pararlas. Desde entonces, en Mutina todo el mundo tiene un palomar.']],src:'Plinio X 110; Varrón, Sobre el campo III 7. Nombre inventado.'}};
const MUT_P={};
QJ.h.mut=function(arg){const D=MUT_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['mut80',()=>{if(!MUT80.on||!qjRO()||HJ_OFF)return;for(const k in MUT_NPC){const D=MUT_NPC[k];if(MUT_P[k])continue;MUT_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:mut:'+k,D.name,D.sub);if(MUT_P[k])MUT80.npc++;}}]);

function mut80Report(){if(!MUT80.on)return 'Mutina del 80: apagada (?mut80=0)';if(MODE!=='roma')return 'Mutina del 80: solo en el modo Roma';
  return 'Mutina del 80: '+(MUT80.built?'construida':'sin construir')+' · '+MUT80.lots+' casas · '+MUT80.steles+' estelas · '+MUT80.npc+'/4 personajes · '+(MUT80.sheep||0)+' ovejas · '+(MUT80.lim||0)+' tramos de linde · '+(CARVE.rivers.filter(r=>/Gabelo|Escultena/.test(r.name)).map(r=>r.name+' '+r.pts.length+' puntos').join(', ')||'sin ríos')+' · '+MUT80.mesh+' mallas'+(MUT80.err?' · error: '+MUT80.err:'');}
