// ============================================================ REGIUM EN EL AÑO 80 d.C. (20/12)  ·  ?reg80=0 vuelve al mapa anterior
// Regium era un destino sencillo (012, SIMPLE_RO.regium) con un templo romano, unas casas y un monte, y encima (316) una muralla
// cuadrada, un teatro, un foro y un espigón. Ahora:
//  · la ciudad en terrazas que suben desde el estrecho hacia los montes, con la muralla griega y sus puertas;
//  · abajo, junto al mar: el puerto con su espigón y la plaza de la llegada, el foro con su templo y los baños que el emperador Tito
//    está reconstruyendo tras los terremotos; en la ladera, el teatro mirando al estrecho; arriba, el gimnasio y el viejo templo griego;
//  · fuera: el río Apsias con la higuera y la vid del oráculo, el camino de Capua (la vía «Popilia») hacia el norte, las tumbas,
//    la columna del estrecho, la atalaya de los pescadores de pez espada y, al otro lado del agua, la costa de Sicilia.
// Licencias: todo, reducido a algo más de un tercio; Sicilia y la columna, mucho más cerca; el foro y los templos, de sitio supuesto.
// Fuentes: Estrabón I 2, 15-16, III 5, 5 y VI 1, 2-9; Diodoro VIII 23 y XIV 106-112; Tucídides VI 4 y VI 44; Plinio III 86 y XXXIV 59;
//   Pausanias VI 6, 4; Pólux V 75 (Aristóteles); Hechos de los Apóstoles 28, 13; CIL X 6 (los baños de Tito); CIL I² 638 (Polla);
//   Museo Arqueológico Nacional de Reggio Calabria.
const REG80={on:!/[?&]reg80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null,res:[],wet:[],npcPos:null};
const REG_WALL=[[-262,-190],[-60,-215],[100,-200],[170,-120],[175,40],[120,150],[-40,170],[-262,160]];
const REG_C={fo:[-172,-36,24,16],te:[-172,-66],ba:[-224,96],th:[-92,72],gy:[4,-84],gt:[122,-40],arr:[-238,30],
  gates:{nor:[20,-209],sur:[-100,166],mar:[-262,-50],lle:[-262,30]},col:[-262,-440],ata:[-266,-338]};
const REG_APS=[[480,172],[300,190],[100,206],[-100,200],[-300,206]];
const REG_ANN=[[480,-262],[200,-240],[0,-252],[-300,-246]];
function regInit(){if(!REG80.I)REG80.I=ISLANDS.find(i=>i.id==='regium');return REG80.I;}
function regSS(t){return tibSS(Math.max(0,Math.min(1,t)));}
function regShoreX(lz){return -278+6*Math.sin(lz*0.013);}
function regWD(lx,lz){return Math.min(lx-regShoreX(lz),paeLineD(lx,lz,REG_APS)-5,paeLineD(lx,lz,REG_ANN)-4);}   // distancia al agua (negativa dentro)
function regPolyD(lx,lz){const P=REG_WALL;let inside=false,m=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];
  if((a[1]>lz)!==(b[1]>lz)&&lx<(b[0]-a[0])*(lz-a[1])/(b[1]-a[1])+a[0])inside=!inside;const t=paeSegT(lx,lz,a,b);m=Math.min(m,Math.hypot(lx-(a[0]+(b[0]-a[0])*t),lz-(a[1]+(b[1]-a[1])*t)));}
  return inside?-m:m;}
function regIn(lx,lz,w){return regPolyD(lx,lz)<-(w||6);}
function regRaw(lx,lz){
  // las terrazas: la marina, la ciudad baja, la ciudad alta y la acrópolis; detrás, los montes (el Aspromonte)
  let b=2.2+5*regSS((lx+270)/120)+9*regSS((lx+95)/55)+10*regSS((lx-65)/40)+0.12*Math.max(0,lx-190)+(fbm(lx*0.012+3.3,lz*0.012-1.9)-0.45)*2.2;
  const da=paeLineD(lx,lz,REG_APS),dn=paeLineD(lx,lz,REG_ANN);
  if(da<26)b=Math.min(b,da<5?lerp(-1.6,-0.3,da/5):lerp(0.9,b,regSS((da-5)/21)));
  if(dn<20)b=Math.min(b,dn<4?lerp(-1.2,-0.3,dn/4):lerp(0.9,b,regSS((dn-4)/16)));
  const wd=lx-regShoreX(lz);
  if(wd<0){let s=lerp(0.6,-6,regSS(-wd/16));if(lx<-442){const r=regSS((-442-lx)/30)*(18+10*Math.sin(lz*0.011)+(fbm(lx*0.02,lz*0.02)-0.5)*8);s=Math.max(s,lerp(-6,0,regSS((-442-lx)/8))+r);}return s;}   // al otro lado, la costa de Sicilia
  return lerp(0.9,b,regSS(wd/22));}
function regShape(lx,lz){let h=regRaw(lx,lz);const C=REG_C;
  for(const[cx,cz,hx,hz]of[[C.fo[0],C.fo[1],C.fo[2]+3,C.fo[3]+3],[C.te[0],C.te[1],10,14],[C.ba[0],C.ba[1],18,13],[C.gy[0],C.gy[1],28,21],[C.gt[0],C.gt[1],21,12],[C.arr[0],C.arr[1],16,16]]){
    const d=tibRR(lx,lz,cx,cz,hx,hz,3);if(d<8)h=lerp(regRaw(cx,cz),h,regSS(Math.max(0,d)/8));}
  return h;}
if(REG80.on){const f=sqm0;SQM['regium']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='regium'||MODE!=='roma')return r;const I=regInit();if(!I)return r;const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));
  if(m>=550)return r;const v=regShape(lx,lz);return m>490?lerp(v,r,regSS((m-490)/60)):v;};}
// el destino sencillo de 012: fuera el monte, el templo y las casas genéricas; la llegada, en la plaza del puerto (antes caía en la playa)
if(REG80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.regium){const o=SIMPLE_RO.regium;o.blobs=[];o.tx=REG_C.fo[0];o.tz=REG_C.fo[1];o.tr=24;o.site=[REG_C.gt[0],REG_C.gt[1],20];o.rtemple=null;o.houses=-1;o.steles=[];o.arr=REG_C.arr.slice();}
const REG_EAR=new THREE.Color('#b9a57e');
function regCol(lx,lz,h,c){if(h<0.5)return;const d=regPolyD(lx,lz);if(d<8)c.lerp(REG_EAR,0.62*(1-regSS(Math.max(0,d)/8)));}
if(REG80.on){const f=defineSimple;defineSimple=function(I,o){const r=f.apply(this,arguments);try{if(I.id==='regium'&&MODE==='roma'){I.tint=(x,z,h,c)=>regCol(x-I.x,z-I.z,h,c);if(I.arrive)I.arrive.h=Math.max(1.6,regShape(I.arrive.x-I.x,I.arrive.z-I.z));
  GR_URB.push([I.x-262,I.z-215,I.x+175,I.z+170]);}}catch(e){REG80.err='def: '+String(e.message||e).slice(0,80);}return r;};}
if(REG80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='regium'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z,h=P.getY(i);if(h<0.5||lx<-270||lx>185||lz<-225||lz>180)continue;c.setRGB(A.getX(i),A.getY(i),A.getZ(i));regCol(lx,lz,h,c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){REG80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
// Melanto, el barquero (022), se coloca en el muelle después de levantar el mapa
if(REG80.on){const f=buildSimple;buildSimple=function(I,o){const r=f.apply(this,arguments);if(I&&I.id==='regium'&&REG80.npcPos)NPC_POS.melanto=REG80.npcPos;return r;};}
// el camino de tierra de la salida (al Brucio y Capua) entra por la puerta norte
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!REG80.on||!I||I.id!=='regium'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z,R=[[REG_C.gates.nor[0],REG_C.gates.nor[1]-8],[40,-300],[ex,ez]],P=[];
  for(let i=0;i<R.length-1;i++){const a=R[i],b=R[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(Math.max(1.6,regShape(p[0]-I.x,p[1]-I.z)));}};}
// el mapa fiel viejo (muralla cuadrada, teatro, foro y espigón) cede su sitio
if(REG80.on&&typeof MF!=='undefined'&&MF.regium)MF.regium.build=function(I){reg80(I);};

function regSt(I,id,name,gr,text,lx,lz,src){try{if(regWD(lx,lz)<5)lx+=10;mfStele(id,name,gr,text,lx,lz,I,src);REG80.steles++;if(terrainH(I.x+lx,I.z+lz)<0.6)REG80.wet.push(id);}catch(e){REG80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function regRes(I,lx,lz,w,d){REG80.res.push({x:I.x+lx,z:I.z+lz,w,d,a:0,reserve:true,noFlat:true});}
if(REG80.on){const f=destTrees;destTrees=function(I,n,k){if(!I||I.id!=='regium'||MODE!=='roma'||!REG80.res.length)return f.apply(this,arguments);const n0=footprints.length;footprints.push(...REG80.res);
  try{return f.apply(this,arguments);}finally{footprints.splice(n0,REG80.res.length);}};}
function regStreet(B,I,a,b,w){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/3);let run=null;
  for(let k=0;k<=n;k++){const x=lerp(a[0],b[0],k/n),z=lerp(a[1],b[1],k/n),ok=regIn(x,z,5)&&ostFree(x,z,1,1,1.5);if(ok){if(!run)run=[[x,z],[x,z]];else run[1]=[x,z];}
    if((!ok||k===n)&&run){if(Math.hypot(run[1][0]-run[0][0],run[1][1]-run[0][1])>10)praRoad(B,I,run,w);run=null;}}}
function regFlat(lx,lz,w,d,t){let a=1e9,b=-1e9;for(const[p,q]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]]){const h=regShape(lx+p*w/2,lz+q*d/2);a=Math.min(a,h);b=Math.max(b,h);}return b-a<(t||2.2);}

function reg80(I){if(!REG80.on||REG80.built||!I||I.id!=='regium'||MODE!=='roma')return;REG80.built=true;REG80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,C=REG_C,G=(lx,lz)=>terrainH(X(lx),Z(lz)),GT=C.gates;const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh,tombs:OST80.tombs};
  let seed=871080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={sila:[141,-524]};try{const E=edgeSlots('regium');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  ostOcc(C.arr[0],C.arr[1],32,32);
  for(const p of I.pads)if(p.road)ostOcc(p.x-I.x,p.z-I.z,8,8);
  // --- los caminos: al norte, el de Capua (la vía «Popilia»), con su puente; al sur, hacia Leucopetra y Locros, con el puente del Apsias
  praRoad(B,I,[[GT.nor[0],GT.nor[1]-6],[40,-300],S.sila],5);praRoad(B,I,[[GT.sur[0],GT.sur[1]+6],[-120,260],[-150,420],[-160,540]],4);
  paeBridge(B,I,28,-250,0.23,-0.98,14);paeBridge(B,I,-107,201,-0.22,0.98,16);
  // --- la muralla griega, con la puerta norte, la del sur y las dos del mar
  ostWalls(B,I,REG_WALL.concat([REG_WALL[0]]),Object.values(GT).map(g=>({x:g[0],z:g[1]})));
  for(let i=0;i<REG_WALL.length;i++){const a=REG_WALL[i],b=REG_WALL[(i+1)%REG_WALL.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<L;t+=6)ostOcc(lerp(a[0],b[0],t/L),lerp(a[1],b[1],t/L),7,7);}
  // --- el puerto: muelles a lo largo de la marina, el espigón, barcos y barcas
  for(let z=-132;z<=-8;z+=8){const x=regShoreX(z)-1;B.bx('quay',X(x),-0.1,Z(z),8,3.6,8.3);if(((z/8)|0)%2)B.cy('dark',X(x-3),1.95,Z(z),0.22,0.6);ostOcc(x,z,9,9);}
  {const z=-136;B.bx('quay',X(-312),-0.4,Z(z),60,4.2,7);addPlat(X(-312),Z(z),60,7,0,1.7);for(const s of[-1,1])addSeg(X(-342),Z(z+s*3.5),X(-284),Z(z+s*3.5),0.4);B.cy('tuf',X(-342),2.8,Z(z),1.4,2.4);}
  try{makeShip(X(-318),Z(-96),0.2);makeShip(X(-326),Z(-40),Math.PI-0.3);makeShip(X(-360),Z(-180),1.3);}catch(e){REG80.err='barcos: '+String(e.message||e).slice(0,80);}
  for(const[bx,bz,ry]of[[-292,-70,0.1],[-294,-118,-0.2],[-290,60,0.3]])ostBarge(B,X(bx),Z(bz),0,ry);
  for(const[ax,az]of[[-248,-100],[-248,-70]]){ostInsula(B,I,ax,az,12,22,1,false,false);ostOcc(ax,az,12,22);}
  REG80.npcPos=[X(regShoreX(-60)+6),Z(-60),-Math.PI/2];
  // --- la plaza de la llegada
  {const[ax,az]=C.arr,y=regRaw(ax,az);B.bx('pave',X(ax),y+0.06,Z(az),26,0.12,26);}
  // --- el foro de la ciudad baja con su templo
  {const[fx,fz,hx,hz]=C.fo,y=regRaw(fx,fz);B.bx('pave',X(fx),y+0.08,Z(fz),hx*2,0.16,hz*2);ostOcc(fx,fz,hx*2+2,hz*2+2);
   for(const s of[-1,1]){const px=fx+s*(hx-3);B.bx('pla',X(px+s*3),y+3,Z(fz),1,6,hz*2-4);addSeg(X(px+s*3),Z(fz-hz+2),X(px+s*3),Z(fz+hz-2),0.6);B.bx('tile',X(px+s*0.5),y+6.2,Z(fz),6.5,0.4,hz*2-4);
     for(let i=0;i<5;i++)try{addColumn(X(px-s*1.5),y,Z(fz-hz+3+i*(hz*2-6)/4),0.3,5.8,0,'doric');}catch(e){}}
   for(let i=0;i<3;i++){const sx=X(fx-8+i*8),sz=Z(fz+6);B.bx('wood',sx,y+0.9,sz,4,0.15,2);for(const dx of[-1.7,1.7])B.bx('wood',sx+dx,y+0.45,sz,0.15,0.9,1.8);B.bx('canvas',sx,y+2.6,sz-0.9,4.4,0.12,1.4);
     for(let k=0;k<3;k++)B.bx(k%2?'field':'brz',sx-1.2+k*1.2,y+1.2,sz,0.9,0.5,0.9);addBox(sx,sz,4,2,0);}
   try{statue(X(fx+8),y+1.6,Z(fz-4),0,1,'marble');B.bx('pla',X(fx+8),y+0.8,Z(fz-4),1.8,1.6,1.8);addBox(X(fx+8),Z(fz-4),1.8,1.8,0);}catch(e){}}
  {const[tx,tz]=C.te;try{romanTemple({x:X(tx),z:Z(tz),rot:0,W:13,L:22,pod:3,colD:0.85,colH:8,nW:4,deep:2,name:'Templo del foro de Regium'});}catch(e){REG80.err='templo: '+String(e.message||e).slice(0,80);}footprints.push({x:X(tx),z:Z(tz),r:13});ostOcc(tx,tz,16,26);}
  // --- los baños junto al mar, en obras: andamios y piedras, porque los terremotos los derribaron
  {const[bx,bz]=C.ba,y=regRaw(bx,bz);B.bx('brk',X(bx),y+3,Z(bz),30,6,20);ostRoof(B,X(bx+4),y+6,Z(bz),22,20,'brk');B.cy('brk',X(bx-11),y+7,Z(bz-4),4.2,2.4);B.co('tile',X(bx-11),y+9.2,Z(bz-4),4.6,2.2);
   B.bx('dark',X(bx),y+1.4,Z(bz-10.02),2.4,2.8,0.1);for(let k=0;k<4;k++)B.bx('dark',X(bx-12+k*8),y+3.8,Z(bz+10.02),1.6,1.6,0.1);
   for(let k=0;k<5;k++){const px=bx+2+k*3.4;B.cy('wood',X(px),y+4,Z(bz+11.4),0.12,8);B.cy('wood',X(px),y+4,Z(bz+13),0.12,8);}
   for(const hh of[2.8,5.6])B.bx('wood',X(bx+8.8),y+hh,Z(bz+12.2),14,0.15,2);
   for(let k=0;k<6;k++)B.bx('tuf',X(bx-6+k*2.2+(k%2)*0.4),y+0.4,Z(bz+16+(k%3)),1.6,0.8,1);B.bx('tuf',X(bx-2),y+0.4,Z(bz+19),3,0.8,1.2);
   addBox(X(bx),Z(bz),30,20,0);addBox(X(bx+8.8),Z(bz+12.2),16,3,0);ostOcc(bx,bz+4,34,32);}
  // --- el teatro en la ladera, mirando al estrecho
  {const[tx,tz]=C.th;try{theatre({x:X(tx),z:Z(tz),rot:-Math.PI/2,R0:7,R1:26,H:11,name:'Teatro de Regium',noPlays:true});}catch(e){REG80.err='teatro: '+String(e.message||e).slice(0,80);}ostOcc(tx+6,tz,46,58);footprints.push({x:X(tx),z:Z(tz),r:26});}
  // --- el gimnasio de la ciudad alta
  {const[gx,gz]=C.gy;try{ostCourt(B,I,gx,gz,52,38,4.5,6,{gate:1});}catch(e){REG80.err='gimnasio: '+String(e.message||e).slice(0,80);}ostOcc(gx,gz,54,40);
   const y=regRaw(gx,gz);B.bx('pave',X(gx),y+0.05,Z(gz),30,0.1,18);}
  // --- el viejo templo griego de la acrópolis
  {const[tx,tz]=C.gt;try{temple({name:'Templo griego de la acrópolis',x:X(tx),z:Z(tz),rot:Math.PI/2,W:16,L:34,nW:6,nL:13,colD:1.3,colH:6.4,gy:G(tx,tz)-0.1,roofMat:M.tile,cella:{w:9,l:20,door:2.6}});}catch(e){REG80.err='templo griego: '+String(e.message||e).slice(0,80);}
   footprints.push({x:X(tx),z:Z(tz),r:19});ostOcc(tx,tz,40,22);paeAltar(B,I,tx+26,tz,3,8);}
  // --- las calles: dos a lo largo de las terrazas y varias que suben desde el mar
  for(const x of[-205,-130,-20,60,140])regStreet(B,I,[x,-212],[x,166],4);
  for(const z of[-160,-120,-8,30,110,140])regStreet(B,I,[-262,z],[175,z],4);
  praRoad(B,I,[[GT.lle[0]+4,C.arr[1]],[C.arr[0]-12,C.arr[1]]],5);
  // --- las casas, solo donde el suelo no es muy empinado
  for(const[step,sz0,sz1]of[[15,11,15],[11,7,10]])for(let gx=-258;gx<=172;gx+=step)for(let gz=-210;gz<=165;gz+=step-1){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=sz0+rnd()*(sz1-sz0),d=sz0+rnd()*(sz1-sz0);
    let ok=true;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])if(!regIn(lx+a*w/2,lz+b*d/2,5)){ok=false;break;}if(!ok||!regFlat(lx,lz,w,d)||!ostFree(lx,lz,w,d,step>12?2:1.6))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4)continue;
    if(step>12&&rnd()<0.35)ostDomus(B,I,lx,lz,w,d,rnd()<0.3);else ostInsula(B,I,lx,lz,w,d,step>12&&rnd()<0.4?2:1,ostRoadD(lx,lz)<8,false);ostOcc(lx,lz,w,d);REG80.lots++;}
  regRes(I,-40,-20,450,400);
  // --- fuera de la puerta norte: tumbas junto al camino
  for(let i=0;i<5;i++)for(const s of[-1,1])if((i+(s>0?1:0))%2===0||i<2){const t=(i+0.6)/6,lx=lerp(20,36,t)+s*11,lz=lerp(-222,-290,t);if(Math.abs(lz+250)>9)ostTomb(B,I,lx,lz,(i+(s>0?1:2))%3,s);}
  regRes(I,28,-262,40,90);
  // --- la desembocadura del Apsias: la higuera y la vid del oráculo
  {const lx=-262,lz=224,y=G(lx,lz);B.cy('wood',X(lx),y+1.6,Z(lz),0.35,3.2);for(let k=0;k<5;k++){const a=k*1.3;B.bx('leaf',X(lx+Math.cos(a)*1.6),y+3.6+(k%2)*0.6,Z(lz+Math.sin(a)*1.6),2.6,1.6,2.6,a);}
   for(let k=0;k<8;k++){const a=k*0.9;B.cy('purp',X(lx+Math.cos(a)*0.5),y+0.5+k*0.42,Z(lz+Math.sin(a)*0.5),0.08,0.5);}for(let k=0;k<4;k++)B.cy('purp',X(lx+(k-1.5)*0.9),y+3.1,Z(lz+1.3),0.18,0.4);
   addCirc(X(lx),Z(lz),0.8);ostOcc(lx,lz,6,6);regRes(I,lx,lz,14,14);}
  // --- la columna del estrecho, al norte, junto al agua
  {const[cx,cz]=C.col,y=G(cx,cz);B.bx('tuf',X(cx),y+0.8,Z(cz),4,1.6,4);B.cy('pla',X(cx),y+7.6,Z(cz),1,12);B.bx('pla',X(cx),y+13.9,Z(cz),2.4,0.6,2.4);B.cy('brz',X(cx),y+14.9,Z(cz),0.7,1.4);addCirc(X(cx),Z(cz),2);regRes(I,cx,cz,14,14);}
  // --- la atalaya de los pescadores de pez espada: un mástil con su vigía y dos barcas ligeras
  {const[ax,az]=C.ata,y=G(ax,az);B.cy('wood',X(ax),y+5,Z(az),0.22,10);B.bx('wood',X(ax),y+9.4,Z(az),1.6,0.15,1.6);for(let k=0;k<8;k++)B.bx('wood',X(ax+0.5),y+0.8+k*1.1,Z(az),0.6,0.08,0.08);
   try{const p=makePerson({short:true,noHimation:true,chiton:'#a89878',hair:'#2f241a',beard:true});p.position.set(X(ax),y+9.5,Z(az));p.rotation.y=-Math.PI/2;scene.add(p);}catch(e){}
   addCirc(X(ax),Z(az),0.6);for(const[bx,bz,ry]of[[-300,-330,0.3],[-310,-352,-0.4]]){B.bx('wood',X(bx),0.3,Z(bz),2,0.8,7,ry);B.cy('wood',X(bx+Math.sin(ry)*2),1.6,Z(bz+Math.cos(ry)*2),0.08,2.6);}regRes(I,ax,az,14,14);}
  // --- cabras en los montes de detrás
  try{for(const[fx,fz,n]of[[300,-120,10],[280,120,8]]){const fl=grp(X(fx),G(fx,fz),Z(fz),0);for(let i=0;i<n;i++)sheep(fl,rr(-14,14),rr(-10,10));}}catch(e){}
  B.flush();
  REG80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;OST80.tombs=c0.tombs;
  try{romaVillagers(I,X(-150),Z(10),6,['Con viento del sur, mañana salen tres naves de trigo hacia Puteoli.','Anoche tembló otra vez la tierra. Poco, pero tembló.','Aquí, en casa, seguimos hablando griego.','Desde el gimnasio se ve el humo del Etna los días claros.','Las cigarras de nuestra orilla del Hálex no cantan. Las de Locros, sí.']);}catch(e){}
  reg80Steles(I);}

function reg80Steles(I){const C=REG_C;
  regSt(I,'regium_estrecho','El estrecho de Sicilia','FRETVM SICVLVM','Regium vigila el estrecho que separa Italia de Sicilia, que en su parte más angosta mide menos de tres kilómetros. Los marineros temen sus corrientes, que cambian de sentido varias veces al día, y sus remolinos: aquí sitúa la Odisea a Escila, el monstruo de la roca, y a Caribdis, el remolino que se traga los barcos. Por aquí pasan las naves del trigo de Alejandría camino de Puteoli.',-246,-20,I,R_(['Homero, Odisea XII 73-110','Tucídides IV 24','Plinio III 86'],[],['Sicilia está mucho más cerca de lo que está en realidad.']));
  regSt(I,'reg_fundacion','La higuera y la vid','APSIAS','Cuenta Diodoro que los de Calcis, en Eubea, preguntaron al oráculo de Delfos dónde fundar su ciudad, y Apolo les respondió: «Donde el Apsias, el más sagrado de los ríos, se arroja al mar, allí encontrarás a la hembra abrazada al macho». Al llegar aquí vieron una vid enroscada en una higuera salvaje, y entendieron. Era hacia el 720 a.C.; con ellos vinieron también mesenios del Peloponeso.',-248,234,I,R_(['Diodoro VIII 23, 2','Estrabón VI 1, 6'],[],['La higuera y la vid son una evocación.']));
  regSt(I,'reg_nombre','Por qué se llama Regium','RHEGION','Los griegos decían que «Rhegion» viene de un verbo que significa «romper»: hace muchísimo tiempo, un terremoto habría separado Sicilia de Italia y abierto el estrecho. Otros dicen que viene del latín «regium», «regio». Lo cierto es que aquí la tierra tiembla a menudo, y que Sicilia, desde la orilla, parece al alcance de la mano.',-150,-14,I,R_(['Estrabón VI 1, 6','Plinio III 86'],[]));
  regSt(I,'reg_anaxilas','La liebre y el carro de mulas','ANAXILAS','Anaxilas, que gobernó Regium como tirano hacia el 490 a.C., ganó en Olimpia la carrera de carros tirados por mulas, y mandó grabar el carro en sus monedas. En el otro lado puso una liebre, porque, según se cuenta, fue él quien llevó las liebres a Sicilia. También se adueñó de Zancle, al otro lado del estrecho, y la llamó Messana, por Mesenia, la tierra de sus antepasados.',-190,-14,I,R_(['Pólux V 75 (cita a Aristóteles)','Tucídides VI 4','Heródoto VII 165'],['Museo Arqueológico Nacional de Reggio Calabria']));
  regSt(I,'reg_dionisio','La ciudad que volvió a levantarse','DIONYSIVS','En el 387 a.C., Dionisio, el tirano de Siracusa, tomó Regium tras un largo asedio, la arrasó y vendió como esclavos a muchos de sus habitantes. Pero la ciudad se levantó otra vez. Siglos después fue aliada fiel de Roma, también cuando Aníbal recorría el sur de Italia.',30,-232,I,R_(['Diodoro XIV 106-112','Livio XXIV 1'],[]));
  regSt(I,'reg_iulium','Regium Iulium','REGIVM IVLIVM','Después de la guerra contra Sexto Pompeyo, que tuvo su flota en Sicilia, la ciudad se había quedado con poca gente. Augusto mandó a vivir aquí a hombres de su flota, y desde entonces se llama Regium Iulium. Es un municipio romano, pero en las calles se oye sobre todo griego.',-150,-60,I,R_(['Estrabón VI 1, 6'],[]));
  regSt(I,'reg_termas','Los baños en obras','THERMAE','Una inscripción de estos años cuenta que el emperador Tito manda reconstruir los baños de Regium, derribados por los terremotos. Por eso ves andamios y piedras apiladas. En esta costa la tierra tiembla a menudo. Nota de hoy: en el paseo marítimo de Reggio se ven todavía restos de unos baños romanos y de la muralla griega.',-206,118,I,R_(['Inscripción de Regium (CIL X 6)'],['Área arqueológica del paseo Falcomatà (Reggio Calabria)'],['La forma de los baños es una reconstrucción.']));
  regSt(I,'reg_pablo','Un día en Regium','PAVLVS','Hace unos veinte años hizo escala aquí una nave de Alejandría que había pasado el invierno en Malta. Llevaba presos a Roma; uno de ellos era Pablo de Tarso, del que hablan los cristianos. Los Hechos de los Apóstoles cuentan: «De allí, costeando, llegamos a Regium; al día siguiente sopló el viento del sur y en dos días llegamos a Puteoli».',-246,-90,I,R_(['Hechos de los Apóstoles 28, 11-13'],[]));
  regSt(I,'reg_teatro','El teatro','THEATRVM','El teatro está en la ladera, de manera que el público ve detrás de la escena el estrecho y la costa de Sicilia. Aquí se representan comedias y mimos, y se celebran concursos de música, porque Regium siempre ha sido ciudad de músicos y poetas.',-120,98,I,R_([],[],['El sitio del teatro es supuesto.']));
  regSt(I,'reg_gimnasio','Una ciudad griega','GYMNASION','Estrabón dice que, de todas las ciudades griegas del sur de Italia, solo Tarento, Neápolis y Regium siguen siendo de verdad griegas. Aquí los jóvenes se ejercitan en el gimnasio como en Grecia, y las inscripciones públicas, de magistrados y de vencedores, se escriben en griego, aunque la ciudad sea romana.',4,-52,I,R_(['Estrabón VI 1, 2'],['Inscripciones griegas de Regium (IG XIV)']));
  regSt(I,'reg_poetas','Poetas y sabios de Regium','IBYKOS','De Regium era Íbico, el poeta de los amores, que vivió en la corte de Polícrates de Samos hace más de seiscientos años. Y de aquí era Teágenes, el primero que, según se dice, explicó los dioses de Homero como imágenes de otras cosas: Apolo, el fuego; Poseidón, el agua.',40,-110,I,R_(['Suda, «Íbico»','Escolios a la Ilíada XX 67 (Teágenes)'],[]));
  regSt(I,'reg_templo','El templo griego','NAOS','En lo alto de la ciudad está el templo griego más antiguo, de piedra, con columnas dóricas. No se sabe con seguridad a quién estaba dedicado: quizá a Apolo, que mandó fundar la ciudad, o a Artemis, muy venerada aquí. Nota de hoy: de los templos de Regium se conservan pocos restos.',94,-60,I,R_([],['Museo Arqueológico Nacional de Reggio Calabria'],['El templo es una reconstrucción de sitio y forma supuestos.']));
  regSt(I,'reg_pitagoras','Pitágoras, el escultor','PYTHAGORAS','Pitágoras de Regium fue uno de los grandes escultores de bronce griegos, hace más de quinientos años. Plinio cuenta que fue el primero en marcar los tendones y las venas de las estatuas y en cuidar el pelo. Nota de hoy: en 1972 se sacaron del mar, cerca de Riace, dos grandes guerreros de bronce griegos; están en el museo de Reggio, y algunos estudiosos piensan que uno podría ser de su taller.',150,-12,I,R_(['Plinio XXXIV 59','Diógenes Laercio VIII 47'],['Museo Arqueológico Nacional de Reggio Calabria'],['Nota de hoy: el autor de los bronces de Riace es desconocido.']));
  regSt(I,'reg_cigarras','Las cigarras mudas','CICADAE','Al sur, el río Hálex separa las tierras de Regium de las de Locros. Estrabón cuenta que las cigarras de la orilla de Locros cantan y las de la orilla de Regium no. Él pensaba que era porque la orilla de Regium tiene tanta sombra que las cigarras tienen las alas siempre húmedas. Pausanias cuenta además que un citarista de Locros ganó en Delfos porque, cuando se le rompió una cuerda, una cigarra se posó en su cítara y cantó la nota que faltaba.',-140,400,I,R_(['Estrabón VI 1, 9','Pausanias VI 6, 4'],[],['El Hálex está en realidad mucho más al sur.']));
  regSt(I,'reg_pez_espada','La pesca del pez espada','GALEOTAE','Polibio describe cómo se pesca aquí el pez espada: un vigía, subido a lo alto, avisa cuando lo ve nadar, y una barca ligera, con dos remeros y un pescador de pie en la proa, se acerca para arponearlo. Es una pesca difícil, porque el pez es grande y fuerte y a veces rompe la barca.',-252,-322,I,R_(['Estrabón I 2, 15-16 (cita a Polibio)'],[]));
  regSt(I,'reg_columna','La columna del estrecho','COLVMNA RHEGINA','En la orilla, donde el estrecho es más angosto, los de Regium levantaron una columna, una especie de torrecilla, que sirve de señal a los marineros. Desde aquí se cuentan las distancias de la costa. Al norte está el promontorio de Escila, con su roca.',-246,-428,I,R_(['Estrabón III 5, 5 y VI 1, 5','Plinio III 73'],[],['La columna está mucho más cerca de la ciudad de lo que estaba; su forma es supuesta.']));
  regSt(I,'reg_popilia','El camino de Capua','VIA POPILIA','Por la puerta norte sale el camino que lleva a Capua, donde enlaza con la Vía Apia hacia Roma. Lo construyó un magistrado romano hacia el 130 a.C. Nota de hoy: en Polla, cerca de Salerno, se conserva una lápida suya que dice: «Hice el camino de Regium a Capua... trescientas veintiuna millas». No se sabe con seguridad si fue Popilio o Annio, y por eso unos la llaman Vía Popilia y otros Vía Annia.',44,-300,I,R_(['Inscripción de Polla (CIL I² 638)'],[]));
  regSt(I,'reg_mesana','Al otro lado: Messana','MESSANA','Enfrente, en Sicilia, está Messana, con su puerto en forma de hoz: por eso su primer nombre fue Zancle, que en la lengua de los sículos quiere decir «hoz». Las dos ciudades se miran desde siempre a través del estrecho, a veces como amigas y a veces como rivales. Más allá, en los días claros, se ve el Etna.',-264,-206,I,R_(['Tucídides VI 4','Estrabón VI 2, 3'],[],['La costa de Sicilia está mucho más cerca.']));
  regSt(I,'reg_murallas','La muralla','MOENIA','La muralla de Regium la levantaron los griegos con grandes bloques de piedra, y se ha rehecho muchas veces, después de cada guerra y de cada terremoto. Baja desde las colinas hasta el mar y lo bordea. Nota de hoy: aún se ven tramos en el paseo marítimo de Reggio.',-250,140,I,R_([],['Área arqueológica del paseo Falcomatà (Reggio Calabria)']));}

// ---------------------------------------------------------------- cuatro personajes inventados
const REG_NPC={
 pes:{at:['reg_pez_espada','reg_columna'],dx:5,dz:3,ic:'🐟',name:'Glauco, pescador',sub:'arponero del pez espada',look:{short:true,noHimation:true,chiton:'#8a7a62',hair:'#2a1e14',beard:true},
  hi:'«¿Ves a mi primo allá arriba, en el mástil? Cuando grite, salimos. Hasta entonces, a remendar redes».',
  t:[['¿Cómo sabe el vigía dónde está el pez?','Porque el pez espada nada cerca de la superficie y se ve su sombra y la aleta. Sube por el estrecho en primavera y verano. El vigía grita hacia dónde va, y los remeros reman sin hacer ruido.'],
     ['¿Es peligroso?','Un poco. El pez es grande y fuerte, y cuando se ve herido tira de la cuerda y puede arrastrar la barca o romperla con su espada. Por eso se le deja cansarse antes de subirlo. Luego se vende en el mercado, salado o fresco.']],src:'Estrabón I 2, 15-16 (Polibio). Nombre inventado.'},
 obr:{at:['reg_termas','regium_estrecho'],dx:-4,dz:4,ic:'🧱',name:'Herón, maestro de obras',sub:'reconstruye los baños',look:{short:true,noHimation:true,chiton:'#b8a47a',hair:'#4a3626',beard:true},
  hi:'«Cuidado con las piedras. El emperador paga y nosotros levantamos. Otra vez».',
  t:[['¿Qué pasó con los baños?','La tierra tembló, como tiembla aquí cada pocos años, y se agrietaron las bóvedas y se cayó un muro. El emperador Tito ha mandado dinero para rehacerlos. Su nombre irá en una lápida a la entrada, para que todos lo sepan.'],
     ['¿Cómo se construye para que no se caiga?','Paredes gruesas, buen mortero con arena volcánica y bóvedas no muy anchas. Aun así, cuando la tierra se mueve de verdad, no hay muro seguro. Mi padre decía que en esta orilla se construye para el día de hoy y se reza por el de mañana.']],src:'Inscripción de Regium (CIL X 6). Nombre inventado.'},
 gra:{at:['reg_gimnasio','reg_poetas'],dx:4,dz:-4,ic:'📜',name:'Teano, maestra',sub:'enseña a leer a Homero',look:{female:true,chiton:'#e6dcc8',himation:'#6a5a7a',hair:'#3b2a1d',veil:true},
  hi:'«Los niños leen la Ilíada en griego y luego aprenden a escribirla en latín. Al revés, nunca».',
  t:[['¿Por qué Homero?','Porque en Homero está todo: los dioses, la guerra, el mar, cómo hablar en una asamblea, cómo tratar a un huésped. Los niños se lo aprenden de memoria. Y aquí, en el estrecho, les señalo dónde pasó Ulises entre Escila y Caribdis.'],
     ['¿Es verdad que los dioses de Homero son otra cosa?','Eso decía Teágenes, que era de aquí: que cuando Homero cuenta que los dioses luchan, en realidad habla de los elementos, del fuego contra el agua. Yo se lo explico a los mayores. A los pequeños les cuento la historia tal cual, que les gusta más.']],src:'Escolios a la Ilíada XX 67 (Teágenes). Nombre inventado.'},
 hor:{at:['reg_fundacion','reg_murallas'],dx:-5,dz:-3,ic:'🍇',name:'Lisis, hortelano',sub:'cultiva higos y uvas junto al Apsias',look:{short:true,noHimation:true,chiton:'#9a8a62',hair:'#d8d4cc',beard:true},
  hi:'«Esta higuera es hija de la hija de la hija de aquella. O eso dice mi familia».',
  t:[['¿Qué tiene de especial esta higuera?','Que con una vid enroscada es la señal que el oráculo dio a los fundadores. La gente viene a verla y a tocarla para tener suerte. Yo la cuido y vendo los higos, que tienen fama de traer buena fortuna.'],
     ['¿Qué se cultiva aquí?','En la orilla del río, huertos: higos, uvas, coles, cebollas. En las laderas, olivos y viñas. Y más arriba, en los montes, los pinos del Sila, de los que sacan la pez para los barcos.']],src:'Diodoro VIII 23. Nombre inventado.'}};
const REG_P={};
QJ.h.reg=function(arg){const D=REG_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['reg80',()=>{if(!REG80.on||!qjRO()||HJ_OFF)return;for(const k in REG_NPC){const D=REG_NPC[k];if(REG_P[k])continue;REG_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:reg:'+k,D.name,D.sub);if(REG_P[k])REG80.npc++;}}]);

function reg80Report(){if(!REG80.on)return 'Regium del 80: apagada (?reg80=0)';if(MODE!=='roma')return 'Regium del 80: solo en el modo Roma';
  return 'Regium del 80: '+(REG80.built?'construida':'sin construir')+' · '+REG80.lots+' casas · '+REG80.steles+' estelas · '+REG80.npc+'/4 personajes · '+REG80.mesh+' mallas'+(REG80.wet.length?' · en el agua: '+REG80.wet.join(','):'')+(REG80.err?' · error: '+REG80.err:'');}
