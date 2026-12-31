// ============================================================ TARENTO EN EL AÑO 80 d.C. (20/12)  ·  ?tar80=0 vuelve al mapa anterior
// Tarento era un destino sencillo (109) con un templo dórico, cuarenta casas, unos montones de conchas, y encima (316) una muralla
// cuadrada, un teatro, un estanque y un anfiteatro de fecha dudosa. Ahora, como lo describe Estrabón:
//  · los dos mares: al sur el mar abierto (el Mar Grande); al norte la gran laguna del puerto (el Mar Piccolo), con sus dos senos,
//    unida al mar por un canal estrecho con un puente, y el río Galeso, que desemboca en ella;
//  · la acrópolis, en la lengua de tierra entre el canal y la ciudad, con el viejo templo dórico; una muralla la separa de la ciudad;
//  · al lado, la parte habitada: el ágora espaciosa con el Zeus de bronce de Lisipo, el gimnasio, el teatro sobre el mar, el puerto
//    en la laguna y el taller de púrpura con sus montones de conchas;
//  · al este, dentro de la gran muralla griega, las tumbas (los tarentinos enterraban dentro de la ciudad) entre huertos;
//  · fuera, los rebaños de ovejas «con abrigo» junto al Galeso.
// Licencias: todo, reducido más o menos a un tercio; el Mar Piccolo, más pequeño; la acrópolis, más larga y ancha que la isla de hoy.
// Fuentes: Estrabón VI 3, 1-4; Polibio VIII 24-34; Livio XXV 7-11 y XXVII 15-16; Plinio XXXIV 40; Pausanias X 10, 6-8 y X 13, 10;
//   Horacio, Odas II 6 y Epístolas II 1, 207; Varrón, Agricultura II 2, 18; Veleyo I 15, 4; Tácito, Anales XIV 27; Apiano, Guerras
//   civiles V 93-95; Plutarco, Antonio 35; Gelio X 12, 9; Cicerón, Bruto 72; E. Lippolis, Taranto romana; Museo MArTA (Taranto).
const TAR80={on:!/[?&]tar80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null,res:[],wet:[],npcPos:null};
const TAR_C={ch:[-400,12],ag:[-30,-20,45,32],zeus:[-30,-14],tem:[-200,-100],gym:[70,-95],the:[100,140,38],wall:380,acro:-150,pl:-40,dye:[160,-205],gal:[[330,-500],[312,-445],[300,-382]]};
const TAR_MP=[[-135,-245,255,95,60],[130,-268,16,18,6],[270,-300,140,80,60]];   // el Mar Piccolo: los dos senos y el estrecho entre ellos
function tarInit(){if(!TAR80.I)TAR80.I=ISLANDS.find(i=>i.id==='tarentum');return TAR80.I;}
function tarZS(lx){if(lx<-420)return lerp(70,180,tibSS(Math.min(1,(-420-lx)/80)));if(lx<-150)return 70;return lerp(70,215,tibSS(Math.min(1,(lx+150)/120)))+5*Math.sin(lx*0.02);}   // la orilla del mar abierto
function tarSegD(px,pz,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz,t=L2?Math.max(0,Math.min(1,((px-a[0])*dx+(pz-a[1])*dz)/L2)):0;return Math.hypot(px-a[0]-dx*t,pz-a[1]-dz*t);}
function tarMPD(lx,lz){let d=1e9;for(const[cx,cz,hx,hz,r]of TAR_MP)d=Math.min(d,tibRR(lx,lz,cx,cz,hx,hz,r));return d;}
function tarWD(lx,lz){const[cx,w]=TAR_C.ch;return Math.min(tarZS(lx)-lz,tarMPD(lx,lz),tibRR(lx,lz,cx,-80,w,165,2));}   // distancia al agua (negativa dentro)
function tarCity(lx,lz){return lx>-388&&lx<TAR_C.wall&&lz>-232&&lz<tarZS(lx)-4&&tarMPD(lx,lz)>4;}
function tarRaw(lx,lz){
  // llano de caliza, que sube un poco hacia el norte, al otro lado de la laguna; la ciudad, sobre una terraza junto al mar
  let b=7+0.03*Math.max(0,-lz-380)+(fbm(lx*0.01-1.3,lz*0.01+2.9)-0.45)*3;
  if(lx>-392&&lx<TAR_C.wall+30&&lz>-240)b=lerp(b,lx<TAR_C.acro?12:10.5,0.85);
  {let a=1e9;const G=TAR_C.gal;for(let i=0;i<G.length-1;i++)a=Math.min(a,tarSegD(lx,lz,G[i],G[i+1]));if(a<22)b=Math.min(b,a<3.5?-1.2:a<6?lerp(-1.2,2,(a-3.5)/2.5):lerp(2,b,tibSS((a-6)/16)));}   // el Galeso
  const wd=tarWD(lx,lz);if(wd<0)return lerp(0.8,-5,tibSS(Math.min(1,-wd/5)));
  return lerp(1.2,b,tibSS(Math.min(1,wd/18)));}
function tarShape(lx,lz){let h=tarRaw(lx,lz);const C=TAR_C;
  for(const[cx,cz,hx,hz]of[[C.ag[0],C.ag[1],C.ag[2],C.ag[3]],[C.tem[0],C.tem[1],14,26],[C.gym[0],C.gym[1],30,24],[C.the[0],C.the[1]-14,C.the[2]+4,30]]){const d=tibRR(lx,lz,cx,cz,hx,hz,3);if(d<8)h=lerp(tarRaw(cx,cz),h,tibSS(Math.max(0,d)/8));}
  return h;}
if(TAR80.on){const f=sqm0;SQM['tarentum']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='tarentum'||MODE!=='roma')return r;const I=tarInit();if(!I)return r;const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));
  if(m>=550)return r;const v=tarShape(lx,lz);return m>490?lerp(v,r,tibSS((m-490)/60)):v;};}
// el destino sencillo de 109: fuera los montes, el templo y las casas genéricas (se construyen aquí); el ágora y el templo, en su sitio
if(TAR80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.tarentum){const o=SIMPLE_RO.tarentum;o.blobs=[];o.tx=TAR_C.ag[0];o.tz=TAR_C.ag[1];o.tr=30;o.site=[TAR_C.tem[0],TAR_C.tem[1],20];o.houses=-1;o.temple=null;o.steles=[];}
const TAR_EAR=new THREE.Color('#b8a27a');
function tarCol(lx,lz,h,c){if(h<0.5||lx<-392||lx>165||lz<-240)return;if(tarCity(lx,lz))c.lerp(TAR_EAR,0.65);}
if(TAR80.on){const f=defineSimple;defineSimple=function(I,o){const r=f.apply(this,arguments);try{if(I.id==='tarentum'&&MODE==='roma'){I.tint=(x,z,h,c)=>tarCol(x-I.x,z-I.z,h,c);if(I.arrive)I.arrive.h=Math.max(1.6,tarShape(I.arrive.x-I.x,I.arrive.z-I.z));
  GR_URB.push([I.x-390,I.z-232,I.x+160,I.z+200]);}}catch(e){TAR80.err='def: '+String(e.message||e).slice(0,80);}return r;};}
if(TAR80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='tarentum'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z,h=P.getY(i);if(h<0.5||lx<-392||lx>165||lz<-240||lz>220)continue;c.setRGB(A.getX(i),A.getY(i),A.getZ(i));tarCol(lx,lz,h,c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){TAR80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
// el purpurario (109) se coloca después de levantar el mapa: buildSimple lo pondría en la llegada
if(TAR80.on){const f=buildSimple;buildSimple=function(I,o){const r=f.apply(this,arguments);if(I&&I.id==='tarentum'&&TAR80.npcPos)NPC_POS.purpurarius=TAR80.npcPos;return r;};}
// los caminos de tierra de las salidas: el de Lucania y Metaponto entra por el puente del canal; la Vía Apia sale por la puerta del este
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!TAR80.on||!I||I.id!=='tarentum'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z,R=ex<0?[[TAR_C.ch[0]-20,TAR_C.pl],[-470,-20],[ex,ez]]:[[TAR_C.wall+8,TAR_C.pl],[440,-60],[ex,ez]],P=[];
  for(let i=0;i<R.length-1;i++){const a=R[i],b=R[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(Math.max(1.6,tarShape(p[0]-I.x,p[1]-I.z)));}};}
// el mapa fiel viejo (muralla cuadrada, estanque y anfiteatro) cede su sitio
if(TAR80.on&&typeof MF!=='undefined'&&MF.tarentum)MF.tarentum.build=function(I){tar80(I);};

function tarBank(lx,lz,m){const cx=-40,cz=-40,L=Math.hypot(cx-lx,cz-lz)||1,ux=(cx-lx)/L,uz=(cz-lz)/L;for(let t=0;t<260;t++){const x=lx+ux*t,z=lz+uz*t;if(tarWD(x,z)>(m||3))return[x,z,ux,uz];}return[lx,lz,ux,uz];}
function tarSt(I,id,name,gr,text,lx,lz,src){try{if(tarWD(lx,lz)<5){const b=tarBank(lx,lz,6);lx=b[0];lz=b[1];}mfStele(id,name,gr,text,lx,lz,I,src);TAR80.steles++;if(terrainH(I.x+lx,I.z+lz)<1)TAR80.wet.push(id);}catch(e){TAR80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function tarRes(I,lx,lz,w,d){TAR80.res.push({x:I.x+lx,z:I.z+lz,w,d,a:0,reserve:true,noFlat:true});}
if(TAR80.on){const f=destTrees;destTrees=function(I,n,k){if(!I||I.id!=='tarentum'||MODE!=='roma'||!TAR80.res.length)return f.apply(this,arguments);const n0=footprints.length;footprints.push(...TAR80.res);
  try{return f.apply(this,arguments);}finally{footprints.splice(n0,TAR80.res.length);}};}
function tarStreet(B,I,a,b,w){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/3);let run=null;
  for(let k=0;k<=n;k++){const x=lerp(a[0],b[0],k/n),z=lerp(a[1],b[1],k/n),ok=tarCity(x,z)&&tarWD(x,z)>7;if(ok){if(!run)run=[[x,z],[x,z]];else run[1]=[x,z];}
    if((!ok||k===n)&&run){if(Math.hypot(run[1][0]-run[0][0],run[1][1]-run[0][1])>10)praRoad(B,I,run,w);run=null;}}}
// un naiskos: la tumba en forma de templete, con dos columnas y frontón, típica de Tarento
function tarNaiskos(B,I,lx,lz,ry){const x=I.x+lx,z=I.z+lz,gy=terrainH(x,z),c=Math.cos(ry),s=Math.sin(ry);B.bx('pla',x,gy+0.5,z,3.6,1,3.2,ry);B.bx('pla',x-s*1.1,gy+2.2,z-c*1.1,3.4,2.6,0.4,ry);
  for(const k of[-1.3,1.3])B.cy('mar',x+c*k+s*1.1,gy+2.2,z-s*k+c*1.1,0.17,2.4);B.bx('pla',x,gy+3.6,z,3.8,0.4,3.4,ry);B.co('pla',x,gy+4.25,z,2.4,0.9);addBox(x,z,3.6,3.2,ry);ostOcc(lx,lz,4.5,4.5);footprints.push({x,z,r:2.6});OST80.tombs++;}

function tar80(I){if(!TAR80.on||TAR80.built||!I||I.id!=='tarentum'||MODE!=='roma')return;TAR80.built=true;TAR80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,C=TAR_C,G=(lx,lz)=>terrainH(X(lx),Z(lz));const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh,tombs:OST80.tombs};
  let seed=869080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={lucania:[-524,-8],apulia:[524,-84]};try{const E=edgeSlots('tarentum');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  // --- lo ya ocupado: la llegada, el muelle de los barcos (109) y los caminos de tierra
  if(I.arrive)ostOcc(I.arrive.x-I.x,I.arrive.z-I.z,30,30);
  try{const p=PIERS.tarentum;if(p)ostOcc(p.sx-I.x,p.sz-I.z+10,16,40);}catch(e){}
  for(const p of I.pads)if(p.road)ostOcc(p.x-I.x,p.z-I.z,8,8);
  // --- los caminos: a Metaponto y Lucania por el puente del canal; la Vía Apia, hacia Brundisium, por la puerta del este
  praRoad(B,I,[[C.ch[0]-16,C.pl],[-470,-20],[S.lucania[0],S.lucania[1]]],5);praRoad(B,I,[[C.wall+4,C.pl],[440,-60],[S.apulia[0],S.apulia[1]]],5);
  // --- el puente sobre el canal
  {const[cx,w]=C.ch,y=Math.max(G(cx-w-4,C.pl),G(cx+w+4,C.pl))+0.2;B.bx('wood',X(cx),y-0.5,Z(C.pl),w*2+12,1,7);for(const s of[-1,1])B.bx('wood',X(cx),y+0.5,Z(C.pl+s*3.3),w*2+12,1,0.3);
   for(let k=-2;k<=2;k++){B.bx('tuf',X(cx+k*w*0.45),y-3,Z(C.pl),1.6,5.5,6);}addPlat(X(cx),Z(C.pl),w*2+12,7,0,y);for(const s of[-1,1])addSeg(X(cx-w-6),Z(C.pl+s*3.4),X(cx+w+6),Z(C.pl+s*3.4),0.3);}
  // --- la calle mayor, de la acrópolis a la puerta del este, y las calles de la ciudad habitada
  praRoad(B,I,[[C.ch[0]+14,C.pl],[C.wall-2,C.pl]],6);
  for(const z of[-120,40,95,150])tarStreet(B,I,[-385,z],[165,z],4);for(let x=-360;x<=150;x+=40)tarStreet(B,I,[x,-232],[x,220],4);
  // --- la muralla grande del este, la de la acrópolis y la torre de la boca
  ostWalls(B,I,[[C.wall,-218],[C.wall+4,-100],[C.wall,C.pl+40],[C.wall,180],[C.wall-6,206]],[{x:C.wall+2,z:C.pl}]);for(let z=-218;z<=206;z+=6)ostOcc(C.wall,z,8,6);
  ostWalls(B,I,[[C.acro,-147],[C.acro,66]],[{x:C.acro,z:C.pl}]);for(let z=-147;z<=66;z+=6)ostOcc(C.acro,z,8,6);
  // --- la acrópolis: el templo dórico antiguo y unas pocas ofrendas viejas
  {const[tx,tz]=C.tem;try{temple({name:'Templo dórico de la acrópolis',x:X(tx),z:Z(tz),rot:Math.PI/2,W:18,L:38,nW:6,nL:13,colD:1.6,colH:7.6,gy:tarRaw(tx,tz),roofMat:M.tile,cella:{w:10,l:22,door:2.8}});}catch(e){TAR80.err='templo: '+String(e.message||e).slice(0,80);}
   footprints.push({x:X(tx),z:Z(tz),r:22});ostOcc(tx,tz,44,26);
   for(const[dx,dz]of[[-30,18],[-36,26],[-24,30]]){const x=X(tx+dx),z=Z(tz+dz),y=G(tx+dx,tz+dz);B.bx('mar',x,y+0.7,z,1.6,1.4,1.6);B.cy('brz',x,y+2.4,z,0.35,2);addBox(x,z,1.6,1.6,0);ostOcc(tx+dx,tz+dz,4,4);}}
  // --- el ágora espaciosa, con pórticos y, en medio, el Zeus de bronce de Lisipo (unos dieciocho metros)
  {const[ax,az,hx,hz]=C.ag,y=tarRaw(ax,az);B.bx('pave',X(ax),y+0.08,Z(az),hx*2,0.16,hz*2);ostOcc(ax,az,hx*2+2,hz*2+2);
   B.bx('pla',X(ax),y+3,Z(az-hz+2),hx*2-6,6,1);addSeg(X(ax-hx+3),Z(az-hz+2),X(ax+hx-3),Z(az-hz+2),0.6);B.bx('tile',X(ax),y+6.2,Z(az-hz+5.5),hx*2-6,0.4,7.5);
   for(let i=0;i<18;i++)try{addColumn(X(ax-hx+5+i*(hx*2-10)/17),y,Z(az-hz+9),0.32,5.8,0,'doric');}catch(e){}
   for(const s of[-1,1]){B.bx('pla',X(ax+s*(hx-2)),y+3,Z(az+3),1,6,hz*2-12);addSeg(X(ax+s*(hx-2)),Z(az-hz+8),X(ax+s*(hx-2)),Z(az+hz-2),0.6);B.bx('tile',X(ax+s*(hx-5.5)),y+6.2,Z(az+3),7.5,0.4,hz*2-12);
     for(let i=0;i<10;i++)try{addColumn(X(ax+s*(hx-9)),y,Z(az-hz+12+i*(hz*2-16)/9),0.32,5.8,0,'doric');}catch(e){}}
   const[zx,zz]=C.zeus,x=X(zx),z=Z(zz);B.bx('mar',x,y+2,z,7,4,7);B.bx('mar',x,y+4.2,z,7.6,0.4,7.6);
   for(const s of[-1,1])B.cy('brz',x+s*1.1,y+8.6,z,0.75,8.4);B.cy('brz',x,y+15.6,z,1.9,6.2);B.cy('brz',x,y+19.6,z,1.2,2);B.cy('brz',x,y+21.2,z,0.75,1.4);B.co('dark',x,y+22.4,z,0.85,1.3);
   B.bx('brz',x+2.4,y+17.4,z,0.7,4.6,0.7);B.bx('brz',x-2.2,y+15.6,z,0.7,4.2,0.7);B.cy('brz',x-2.9,y+13.4,z,0.14,17);addBox(x,z,7,7,0);
   for(let i=0;i<5;i++){const sx=X(ax-25+i*9),sz=Z(az+18);B.bx('wood',sx,y+0.9,sz,4,0.15,2);for(const dx of[-1.7,1.7])B.bx('wood',sx+dx,y+0.45,sz,0.15,0.9,1.8);B.bx('canvas',sx,y+2.6,sz-0.9,4.4,0.12,1.4);
     for(const dx of[-1.9,1.9])B.bx('wood',sx+dx,y+1.3,sz-0.9,0.12,2.6,0.12);for(let k=0;k<3;k++)B.bx(k%2?'field':'purp',sx-1.2+k*1.2,y+1.2,sz,0.9,0.5,0.9);addBox(sx,sz,4,2,0);}}
  // --- el gimnasio: un gran patio con pórticos y la pista cubierta
  {const[gx,gz]=C.gym;try{ostCourt(B,I,gx,gz,56,44,5,6,{gate:1});}catch(e){TAR80.err='gimnasio: '+String(e.message||e).slice(0,80);}ostOcc(gx,gz,58,46);
   const y=tarRaw(gx,gz);B.bx('pla',X(gx),y+2.6,Z(gz-36),70,5.2,8);ostRoof(B,X(gx),y+5.2,Z(gz-36),70,8,'tile');addBox(X(gx),Z(gz-36),70,8,0);ostOcc(gx,gz-36,72,10);}
  // --- el teatro, de cara al mar abierto
  {const[cx,cz,R1]=C.the;try{theatre({x:X(cx),z:Z(cz),R0:9,R1,H:14,rot:0,name:'Teatro de Tarento',noPlays:true});}catch(e){TAR80.err='teatro: '+String(e.message||e).slice(0,80);}footprints.push({x:X(cx),z:Z(cz),r:R1+1});ostOcc(cx,cz-12,R1*2+4,R1+30);}
  // --- el puerto en la laguna: muelles, almacenes, barcos y barcas
  {const z0=-150;for(let x=-370;x<=110;x+=8){if(tarMPD(x,z0+4)<1)continue;const q=tarBank(x,z0-8,0.5);if(Math.abs(q[1]-z0)>14)continue;B.bx('quay',X(x),-0.1,Z(q[1]-1),8.3,3.6,5,0);ostOcc(x,q[1]+1,8,8);if(((x/8)|0)%2)B.cy('dark',X(x),1.95,Z(q[1]-0.5),0.22,0.6);}
   for(const[hx,hz]of[[-300,-130],[-100,-130],[40,-130]])if(ostFree(hx,hz,28,12,1)){ostInsula(B,I,hx,hz,28,12,1,false,false);ostOcc(hx,hz,28,12);}
   try{makeShip(X(-250),Z(-190),Math.PI/2);makeShip(X(-60),Z(-200),-Math.PI/2+0.2);makeShip(X(60),Z(-240),0.4);makeShip(X(-395),Z(-120),0);}catch(e){TAR80.err='barcos: '+String(e.message||e).slice(0,80);}
   for(const[bx,bz,ry]of[[-180,-170,1.6],[-20,-168,1.5],[20,-300,0.3],[250,-260,1.2]])ostBarge(B,X(bx),Z(bz),0,ry);
   // redes de pescadores tendidas en estacas
   for(let k=0;k<4;k++){const lx=-140+k*30,lz=-182;for(const d of[-6,6])B.cy('wood',X(lx+d),0.6,Z(lz),0.12,2.6);B.bx('char',X(lx),1.2,Z(lz),12,1.4,0.08);}}
  // --- el taller de púrpura: tinas, conchas machacadas y lana teñida secándose
  {const[dx,dz]=C.dye,y=G(dx,dz);for(let i=0;i<3;i++){const x=X(dx-8+i*8),z=Z(dz+12);B.cy('brk',x,y+0.6,z,1.6,1.2);B.cy('purp',x,y+1.15,z,1.35,0.1);addCirc(x,z,1.7);}
   for(let k=0;k<7;k++){const x=X(dx+18+rnd()*28),z=Z(dz+rnd()*24),r=3+rnd()*4;B.co('shell',x,G(dx,dz)+r*0.3,z,r,r*0.7);addCirc(x,z,r*0.7);}
   for(let i=0;i<4;i++){const x=X(dx-14),z=Z(dz+i*4);for(const s of[-1,1])B.cy('wood',x+s*3,y+1.2,z,0.1,2.4);B.bx(i%2?'purp':'viol',x,y+1.6,z,5.6,1.4,0.06);}
   ostInsula(B,I,dx-6,dz+26,16,10,1,false,false);try{egxObj(X(dx+32),Z(dz+12),undefined,'r3:murex','Montones de conchas','de las que se saca la púrpura',6);}catch(e){}ostOcc(dx+6,dz+14,60,40);TAR80.npcPos=[X(dx-2),Z(dz+20),Math.PI];}
  // --- las tumbas dentro de la muralla, al este, entre huertos: templetes (naískoi) y tumbas de cámara
  for(let i=0;i<70;i++){const lx=175+rnd()*190,lz=-200+rnd()*380;if(!tarCity(lx,lz)||tarWD(lx,lz)<8||Math.abs(lz-C.pl)<8)continue;if(!ostFree(lx,lz,5,5,2))continue;
    if(rnd()<0.45)tarNaiskos(B,I,lx,lz,rnd()<0.5?0:Math.PI/2);else ostTomb(B,I,lx,lz,(rnd()*3)|0,rnd()<0.5?1:-1);}
  // --- fuera, junto al Galeso: un rebaño de ovejas «con abrigo»
  try{const fx=280,fz=-455,fl=grp(X(fx),G(fx,fz),Z(fz),0);for(let i=0;i<12;i++)sheep(fl,rr(-14,14),rr(-10,10));
    for(let i=0;i<6;i++){const s=fl.children[fl.children.length-1-i];if(s)s.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHexString()==='ece6d6')o.material=lam('#8a6a48');});}}catch(e){}
  // --- las casas: la parte habitada, de la acrópolis al ágora y al teatro
  for(let gx=-385;gx<=160;gx+=15)for(let gz=-225;gz<=210;gz+=14)for(const sc of[1,0.7]){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=(11+rnd()*4)*sc,d=(10+rnd()*4)*sc;if(sc===1&&rnd()<0.1)break;
    let ok=true;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]]){const px=lx+a*w/2,pz=lz+b*d/2;if(!tarCity(px,pz)||tarWD(px,pz)<6){ok=false;break;}}if(!ok||!ostFree(lx,lz,w,d,2))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
    if(rnd()<0.35)ostDomus(B,I,lx,lz,w,d,rnd()<0.35);else ostInsula(B,I,lx,lz,w,d,rnd()<0.5?2:1,ostRoadD(lx,lz)<8,rnd()<0.2);ostOcc(lx,lz,w,d);TAR80.lots++;break;}
  tarRes(I,-115,-10,550,430);tarRes(I,C.dye[0]+10,C.dye[1]+15,70,50);
  B.flush();
  TAR80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;OST80.tombs=c0.tombs;
  try{romaVillagers(I,X(-40),Z(20),6,['¿Has visto el Zeus del ágora? Dicen que se mueve si lo empujas con la mano, pero ningún viento lo tumba.','Aquí todavía se habla griego en casa y en el gimnasio.','Mi padre llegó con los veteranos que mandó Nerón. Muchos se volvieron a sus tierras; nosotros nos quedamos.','Esta lana teñida con nuestra púrpura parece violetas, decía Horacio.','Desde el teatro se ve el mar abierto: las tardes de verano son lo mejor de Tarento.']);}catch(e){}
  tar80Steles(I);}

function tar80Steles(I){const lp='E. Lippolis, Taranto romana',C=TAR_C;
  tarSt(I,'tar_mares','La ciudad entre dos mares','TARENTVM','Tarento está en una lengua de tierra entre el mar abierto y una gran laguna, el Mar Piccolo, que es su puerto. Estrabón dice que la laguna tiene cien estadios de vuelta, unos dieciocho kilómetros, y que se cierra con un puente en la boca. Fue la ciudad más rica y poderosa de la Magna Grecia, con una flota que daba miedo a sus vecinos.',-300,-40,I,R_(['Estrabón VI 3, 1'],[lp],['El Mar Piccolo es mucho más pequeño que el de verdad.']));
  tarSt(I,'tarento_esparta','La colonia de Esparta','TARAS','Tarento la fundaron, hace casi ocho siglos, unos espartanos llamados partenios, «hijos de las doncellas», que no tenían sitio en Esparta. Los guiaba Falanto. Desde entonces los tarentinos están orgullosos de su origen espartano, aunque viven con mucho más lujo que los espartanos.',-330,10,I,R_(['Estrabón VI 3, 2-3','Pausanias X 10, 6-8'],[lp]));
  tarSt(I,'tar_delfin','El chico del delfín','ΤΑΡΑΣ','En las monedas de Tarento hay un muchacho montado en un delfín: es Taras, hijo de Poseidón, que dio nombre a la ciudad (otros dicen que es Falanto, el fundador, salvado por un delfín en un naufragio). Un oráculo había dicho a Falanto que conquistaría una ciudad cuando sintiera lluvia con el cielo despejado. Un día su mujer, que se llamaba Etra, «cielo claro», lloró sobre su cabeza, y él entendió el oráculo.',-370,-60,I,R_(['Pausanias X 10, 6-8 y X 13, 10'],['Monedas de Tarento (Museo MArTA)']));
  tarSt(I,'tar_templo','El templo de la acrópolis','ΑΚΡΟΠΟΛΙΣ','Este templo dórico tiene más de seis siglos y medio: de los más antiguos de la Magna Grecia: tiene columnas gruesas y muy juntas. No se sabe seguro de qué dios era; quizá de Poseidón, el padre de Taras. Estrabón cuenta que en la acrópolis quedan pocas ofrendas viejas, porque las demás se las llevaron los cartagineses y los romanos. Nota de hoy: dos de sus columnas siguen en pie en la Piazza Castello de Taranto.',-226,-70,I,R_(['Estrabón VI 3, 1'],['Templo dórico de Piazza Castello (Taranto)'],['El dios del templo es una suposición.']));
  tarSt(I,'tarento_zeus','El Zeus de Lisipo','IVPPITER','En el ágora está el Zeus de bronce de Lisipo, de cuarenta codos, casi dieciocho metros: el más grande después del Coloso de Rodas, dice Estrabón. Plinio cuenta que se mueve si lo empujas con la mano, pero que ningún viento lo derriba. Cuando Fabio Máximo tomó Tarento en el 209 a.C., se llevó a Roma el Heracles del mismo escultor, pero dejó el Zeus, que no se podía mover.',-30,8,I,R_(['Estrabón VI 3, 1','Plinio XXXIV 40'],[],['La forma de la estatua es una suposición: no se conserva.']));
  tarSt(I,'tar_gimnasio','El gimnasio','ΓΥΜΝΑΣΙΟΝ','Estrabón dice que Tarento tiene un gimnasio muy hermoso. Aquí los jóvenes corren, luchan y lanzan el disco, y también escuchan a los maestros. De aquí era Ico, campeón de pentatlón en Olimpia, famoso porque mientras se entrenaba comía poco y llevaba una vida muy sobria: Platón lo pone como ejemplo.',70,-62,I,R_(['Estrabón VI 3, 1','Platón, Leyes VIII 839e-840a'],[lp]));
  tarSt(I,'tar_teatro','El teatro sobre el mar','ΘΕΑΤΡΟΝ','En el teatro de Tarento se reunía la asamblea. En el 282 a.C., cuando llegó un embajador romano a quejarse, los tarentinos se rieron de su mal griego y de su toga. El embajador se marchó ofendido, y empezó una guerra en la que Tarento llamó en su ayuda al rey Pirro del Epiro. Al final Tarento quedó como aliada de Roma.',100,92,I,R_(['Dion Casio, fragmento 39','Apiano, Historia samnita 7','Floro I 18'],[],['El sitio del teatro, aproximado.']));
  tarSt(I,'tar_tumbas','Tumbas dentro de la ciudad','ΝΑΪΣΚΟΙ','Los tarentinos entierran a sus muertos dentro de la muralla. Polibio lo explica: un oráculo les dijo que les iría mejor si vivían «con la mayoría», y ellos entendieron que la mayoría son los muertos. Por eso aquí, entre los huertos, hay tumbas con forma de pequeños templos, los naískoi, decoradas con relieves.',200,-20,I,R_(['Polibio VIII 28'],['Museo Arqueológico Nacional de Taranto (MArTA)']));
  tarSt(I,'tar_barcos','Barcos por la calle','NAVES','En el 212 a.C., Aníbal entró en Tarento, pero los romanos aguantaron en la acrópolis, que cerraba la boca de la laguna, y la flota tarentina quedó encerrada dentro. Aníbal mandó poner los barcos sobre carros y arrastrarlos por la calle mayor, a través de la ciudad, hasta el mar abierto. Polibio y Livio lo cuentan.',-120,-28,I,R_(['Polibio VIII 34','Livio XXV 11, 16-19'],[]));
  tarSt(I,'tar_arquitas','Arquitas','ΑΡΧΥΤΑΣ','Arquitas, filósofo pitagórico, matemático y músico, gobernó Tarento hace más de cuatro siglos y nunca perdió una batalla. Era amigo de Platón y le ayudó a salir de Siracusa cuando el tirano no le dejaba marchar. Se contaba que construyó una paloma de madera que volaba sola, movida por aire.',-60,-44,I,R_(['Platón, Carta VII 350a','Gelio X 12, 9','Diógenes Laercio VIII 79-83'],[]));
  tarSt(I,'tar_livio','Livio Andronico','ANDRONICVS','Livio Andronico era un griego de Tarento que llegó a Roma hace unos tres siglos y medio, cuando Roma tomó la ciudad. Fue maestro, y en el 240 a.C. presentó en Roma la primera obra de teatro en latín. Además tradujo la Odisea al latín, para que los niños romanos la aprendieran en la escuela. Con él empieza la literatura latina.',-90,14,I,R_(['Cicerón, Bruto 72','Gelio XVII 21, 42','Horacio, Epístolas II 1, 69-71'],[]));
  tarSt(I,'tar_aristoxeno','Aristóxeno, el de la música','ΑΡΙΣΤΟΞΕΝΟΣ','Aristóxeno de Tarento, discípulo de Aristóteles, escribió los libros de teoría de la música más importantes de los griegos: cómo se forman las escalas y los intervalos, y por qué hay que juzgar la música con el oído y no solo con números, como hacían los pitagóricos.',30,-60,I,R_(['Aristóxeno, Elementos de armonía'],['A. Barker, Greek Musical Writings II (1989)']));
  tarSt(I,'tar_puerto','El puerto en la laguna','ΛΙΜΗΝ','La laguna es un puerto enorme y tranquilo, protegido de las tormentas. Aquí atracan los barcos que vienen de Grecia, de Sicilia y de Oriente. En el agua de la laguna se crían peces y conchas, y por la noche salen los pescadores con sus redes.',-160,-140,I,R_(['Estrabón VI 3, 1'],[lp]));
  tarSt(I,'tar_purpura','La púrpura de Tarento','PVRPVRA','Con los múrices, unos caracoles de mar, se hace la púrpura: se machacan, se dejan pudrir en tinas y el jugo tiñe la lana de rojo violeta. Por eso huele tan mal aquí. Horacio habla de «la lana que imita a las violetas con el tinte de Tarento». Nota de hoy: en Taranto, junto al Mar Piccolo, había una colina hecha solo de conchas rotas.',C.dye[0]-20,C.dye[1]+34,I,R_(['Horacio, Epístolas II 1, 207','Plinio IX 125-141'],[lp]));
  tarSt(I,'tar_galeso','Las ovejas con abrigo','GALAESVS','Junto al río Galeso pastan las ovejas más famosas de Italia, de lana muy fina. Para que la lana no se ensucie ni se estropee, los pastores las visten con mantas de piel: son las «ovejas con abrigo» de las que hablan Varrón y Horacio.',300,-420,I,R_(['Varrón, Agricultura II 2, 18','Horacio, Odas II 6, 10-12','Columela VII 4'],[]));
  tarSt(I,'tar_horacio','El rincón que sonríe','ANGVLVS','Horacio escribió que, si no podía vivir en Tíbur, querría acabar sus días aquí, junto al Galeso: «este rincón de la tierra me sonríe más que ninguno». Alababa la miel de Tarento, tan buena como la del Himeto; sus aceitunas, sus viñas y su primavera larga, con inviernos templados.',140,40,I,R_(['Horacio, Odas II 6'],[]));
  tarSt(I,'tar_pacto','El acuerdo de Tarento','FOEDVS','En el 37 a.C., Marco Antonio llegó aquí con trescientos barcos, y Octaviano vino a encontrarse con él. Estaban a punto de romper. Octavia, hermana de uno y mujer del otro, habló con los dos y consiguió que se pusieran de acuerdo: alargaron cinco años su poder compartido y se cambiaron barcos por soldados.',-60,60,I,R_(['Apiano, Guerras civiles V 93-95','Plutarco, Antonio 35'],[]));
  tarSt(I,'tar_colonia','Colonos romanos','NEPTVNIA','En el 122 a.C., Cayo Graco mandó colonos romanos a Tarento, a una colonia llamada Neptunia. Hace veinte años, Nerón envió aquí a veteranos del ejército para repoblar la ciudad; pero, cuenta Tácito, muchos no se acostumbraron y se volvieron a las provincias donde habían servido. La ciudad sigue siendo medio griega.',300,-40,I,R_(['Veleyo Patérculo I 15, 4','Tácito, Anales XIV 27'],[lp]));
  tarSt(I,'tar_muralla','La muralla grande','ΤΕΙΧΟΣ','Esta muralla de bloques encierra mucho más terreno del que necesita hoy la ciudad: es de los tiempos en que Tarento era enorme. Estrabón cuenta que la mayor parte de lo que hay dentro está despoblado, y que la gente vive junto a la boca del puerto, cerca de la acrópolis.',C.wall-14,C.pl+16,I,R_(['Estrabón VI 3, 1'],[lp],['La muralla de verdad está mucho más lejos de la acrópolis.']));}

Object.assign(OSTC,{purp:'#6e2346',viol:'#7a4a8a',shell:'#d8cfc0'});
// ---------------------------------------------------------------- cuatro personajes inventados
const TAR_NPC={
 pes:{at:['tar_puerto','tar_barcos'],dx:-4,dz:4,ic:'🎣',name:'Nicón, pescador',sub:'pesca en la laguna',look:{short:true,noHimation:true,chiton:'#b8a888',hair:'#2a1e14',beard:true},
  hi:'«La laguna da de comer a media ciudad. Hay agua dulce que sale del fondo, y los peces engordan».',
  t:[['¿Qué pescáis?','Mújoles, doradas, lubinas… y conchas: los múrices para la púrpura, que se pagan bien, y otras para comer. Salimos de noche con antorchas y redes.'],
     ['¿Hablas griego?','En casa, en el puerto y en el templo, griego. Con los recaudadores y los soldados, latín. Mi abuelo decía que Tarento es griega aunque lleve dos siglos con los romanos.']],src:'Estrabón VI 3, 1. Nombre inventado.'},
 tej:{at:['tar_purpura','tar_galeso'],dx:5,dz:3,ic:'🧶',name:'Filenis, tejedora',sub:'teje mantos de lana tarentina',look:{female:true,chiton:'#d8cbb0',himation:'#7a4a8a',hair:'#3b2a1d'},
  hi:'«Toca esta lana: suave como el plumón. Es de las ovejas del Galeso».',
  t:[['¿Por qué es tan buena?','Porque las ovejas llevan abrigo de piel todo el año: la lana no se ensucia ni se rompe en las zarzas. La lavamos, la peinamos, la hilamos y luego, si el cliente paga, la teñimos con púrpura.'],
     ['¿Quién compra tus mantos?','Los ricos de Roma y de Campania. Con la mejor púrpura, teñida dos veces, una libra de lana llega a costar mil denarios, dice Plinio; los mantos sin teñir los compran los de aquí.']],src:'Varrón, Agricultura II 2, 18; Plinio IX 137. Nombre inventado.'},
 mus:{at:['tar_aristoxeno','tar_gimnasio'],dx:-5,dz:-3,ic:'🎼',name:'Eudemo, maestro de música',sub:'enseña lira a los muchachos',look:{chiton:'#efe6d4',himation:'#5a6a3a',hair:'#8a8a8a',beard:true},
  hi:'«Escucha: do, re… bueno, nosotros no lo llamamos así. Pero la escala es la misma».',
  t:[['¿Qué enseñas?','A tocar la lira y a cantar, como se hace desde hace siglos. Y teoría, con los libros de Aristóxeno, que era de aquí: el oído manda, decía, no las cuentas de los pitagóricos.'],
     ['¿Es verdad que Arquitas era músico?','Músico, matemático y general. Explicó que los sonidos agudos son movimientos más rápidos del aire, y los graves, más lentos. Todavía lo enseñamos así.']],src:'Arquitas, fragmento 1 (Porfirio); Aristóxeno, Elementos de armonía. Nombre inventado.'},
 vet:{at:['tar_colonia','tar_muralla'],dx:5,dz:-4,ic:'🛡️',name:'Quinto Sertorio, hijo de veterano',sub:'cultiva un huerto junto a las tumbas',look:{short:true,noHimation:true,chiton:'#c9b48b',hair:'#4a3626'},
  hi:'«Mi padre sirvió veinticinco años en el ejército. Nerón le dio tierra aquí».',
  t:[['¿Por qué se fueron tantos veteranos?','No conocían a nadie. Se habían casado en las provincias, tenían allí a sus hijos y a sus amigos. Muchos vendieron la tierra y se volvieron. Mi padre se casó con una tarentina, y aquí seguimos.'],
     ['¿Qué cultivas?','Olivos, higueras y hortalizas, entre las tumbas viejas: dentro de la muralla hay más huertos y tumbas que casas. Los griegos de aquí entierran a sus muertos dentro de la ciudad; a mí me pareció raro al principio.']],src:'Tácito, Anales XIV 27; Polibio VIII 28. Nombre inventado.'}};
const TAR_P={};
QJ.h.tar=function(arg){const D=TAR_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['tar80',()=>{if(!TAR80.on||!qjRO()||HJ_OFF)return;for(const k in TAR_NPC){const D=TAR_NPC[k];if(TAR_P[k])continue;TAR_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:tar:'+k,D.name,D.sub);if(TAR_P[k])TAR80.npc++;}}]);

function tar80Report(){if(!TAR80.on)return 'Tarento del 80: apagada (?tar80=0)';if(MODE!=='roma')return 'Tarento del 80: solo en el modo Roma';
  return 'Tarento del 80: '+(TAR80.built?'construida':'sin construir')+' · '+TAR80.lots+' casas · '+TAR80.steles+' estelas · '+TAR80.npc+'/4 personajes · '+TAR80.mesh+' mallas'+(TAR80.wet.length?' · en el agua: '+TAR80.wet.join(','):'')+(TAR80.err?' · error: '+TAR80.err:'');}
