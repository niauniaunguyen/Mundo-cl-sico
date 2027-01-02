// ============================================================ NEÁPOLIS EN EL AÑO 80 d.C. (20/12)  ·  ?nea80=0 vuelve al mapa anterior
// El mapa de «Latium et Campania · Neápolis» tenía un teatro, un templo y unas casas genéricas junto al puerto, el Vesubio a unos
// cuatrocientos metros de la ciudad y, a su lado, una Pompeya de piezas sueltas (Pompeya ya tiene su propio mapa). Ahora:
//  · la ciudad griega con su plano en cuadrícula: tres plateias de este a oeste, dieciséis callejones (stenopói) y la muralla de toba;
//  · el ágora con pórticos y el macellum; al norte de la plateia del medio, el templo de los Dioscuros, el odeón y el teatro;
//  · unas termas, el puerto en su ensenada al suroeste (donde hoy está la Piazza Municipio), los Sebastá junto al mar;
//  · Pizzofalcone (la vieja Parténope) y el islote de Megaride con la villa de Lúculo; al oeste, la colina de Posilipo con la Crypta
//    Neapolitana, el túnel hacia Puteoli, y la tumba de Virgilio a su entrada;
//  · al norte, las tumbas excavadas en la colina; al este, el Sebeto entre pantanos y los arcos del acueducto de Serino;
//  · el Vesubio, lejos al sureste, humeando.
// Licencias: la ciudad, reducida a algo más de la mitad (menos callejones); el Vesubio y Posilipo, mucho más cerca.
// Fuentes: Estrabón V 4, 7; Livio VIII 22-26 y XXIII 1, 14-15; Veleyo Patérculo I 4 y II 33; Estacio, Silvas III 5; Tácito, Anales XV 33-34;
//   Suetonio, Augusto 98, Claudio 11, Nerón 20 y Tito 8; Séneca, Cartas 57 y 77; Plinio, Historia natural IX 170; IG XIV 714 y 729;
//   M. Napoli, Napoli greco-romana (1959); E. Greco y otros, Napoli antica (1985); excavaciones del metro de Nápoles.
const NEA80={on:!/[?&]nea80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null,res:[]};
const NEA_C={x0:-306,x1:306,z0:-270,z1:110,pl:[-170,-60,50],ag:[18,-5,54,52],tem:[18,-88],ode:[52,-100],the:[106,-80,36],mac:[55,25],bat:[162,80],
  har:[-200,150,70,34],piz:[-420,150],meg:[-405,282],cry:-128,ves:[600,430,200,115],camp:[350,-120]};
const NEA_ST=[];for(let i=0;i<=16;i++)NEA_ST.push(-288+36*i);
function neaHC(lz){return 8+(110-lz)*0.04;}                       // la ciudad, en una meseta de toba que baja suave hacia el mar
function neaRX(lz){return 430+15*Math.sin(lz*0.01);}             // el Sebeto
function neaZS(lx){return lx<350?188+6*Math.sin(lx*0.02):188+6*Math.sin(7)+(lx-350)*0.27;}   // la orilla
function neaInit(){if(!NEA80.I)NEA80.I=ISLANDS.find(i=>i.id==='campania');return NEA80.I;}
function neaShape(lx,lz,h0){const C=NEA_C;
  // el llano de alrededor: sube poco a poco hacia el norte
  let h=4+0.035*Math.max(0,-lz)+(fbm(lx*0.011+3.1,lz*0.011-1.7)-0.45)*3;
  // Capodimonte, al norte, con un valle para el camino de Capua y un corte en la toba donde están las tumbas
  if(lz<-320){const v=tibSS(Math.min(1,Math.max(0,(Math.abs(lx)-18)/40)));h+=(-320-lz)*(0.04+0.2*v);
    if(lx>-175&&lx<-35){const k=tibSS(Math.min(1,Math.max(0,(-331-lz)/3)))*tibSS(Math.min(1,Math.min(lx+175,-35-lx)/10));h+=13*k;}}
  // Posilipo, al oeste, y la Crypta Neapolitana que lo atraviesa
  // (un corte estrecho para el túnel no sobrevive: 185 suaviza las pendientes; el camino pasa por un collado, como la vieja via per colles)
  if(lx<-470){const fz=tibSS(Math.min(1,Math.max(0,(60-lz)/50))),sd=0.42+0.58*tibSS(Math.min(1,Math.abs(lz+172)/70)),r=10+50*tibSS(Math.min(1,(-470-lx)/80))*fz*sd;h=Math.max(h,r);}
  // la meseta de la ciudad, con su muralla
  {const d=tibRR(lx,lz,0,-80,306,190,4),hc=neaHC(Math.max(-270,Math.min(110,lz)));if(d<35)h=lerp(hc,h,tibSS(Math.max(0,d)/35));}
  // allanados: el ágora, el templo, el odeón y el teatro
  for(const[cx,cz,hx,hz]of[[C.ag[0],C.ag[1],C.ag[2],C.ag[3]],[C.tem[0],C.tem[1],9,14],[C.ode[0],C.ode[1],15,20],[C.the[0],C.the[1]-14,40,32],[C.bat[0],C.bat[1],17,22],[C.mac[0],C.mac[1],16,16]]){
    const d=tibRR(lx,lz,cx,cz,hx,hz,3);if(d<8)h=lerp(neaHC(cz),h,tibSS(Math.max(0,d)/8));}
  // Pizzofalcone (la vieja Parténope), con la cima llana, y el islote de Megaride
  {const[px,pz]=C.piz,d=Math.hypot(lx-px,lz-pz);if(d<80)h=Math.max(h,d<28?36:lerp(36,h,tibSS((d-28)/52)));}
  // el Sebeto y sus pantanos
  {const a=Math.abs(lx-neaRX(lz));if(a<34)h=Math.min(h,a<5?-1.5:a<9?lerp(-1.5,2.2,(a-5)/4):lerp(2.2,h,tibSS((a-9)/25)));}
  // el mar, el puerto y el islote
  {const zs=neaZS(lx)+(Math.abs(lx-C.piz[0])<75?47*tibSS(1-Math.abs(lx-C.piz[0])/75):0),v=lz-zs;if(v>-14)h=Math.min(h,v<0?lerp(h,1.3,tibSS((v+14)/14)):lerp(1.3,-6,tibSS(Math.min(1,v/16))));}
  {const[hx0,hz0,hhx,hhz]=C.har,d=tibRR(lx,lz,hx0,hz0+12,hhx,hhz+12,8);if(d<6)h=Math.min(h,d<0?-3:lerp(-3,h,d/6));}
  {const[mx,mz]=C.meg,d=Math.hypot(lx-mx,lz-mz);if(d<30)h=Math.max(h,d<15?6:lerp(6,-6,(d-15)/15));}
  return h;}
function neaVes(lx,lz){const[vx,vz,R,T]=NEA_C.ves,r=Math.hypot(lx-vx,lz-vz);if(r>=R)return -99;if(r<50)return T-25*(1-r/50);return lerp(T,0,Math.pow((r-50)/(R-50),0.8));}
if(NEA80.on){const f=sqm0;SQM['campania']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='campania'||MODE!=='roma')return r;const I=neaInit();if(!I)return r;const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));
  let v=m<650?neaShape(lx,lz,h):r;   // el Vesubio, en la esquina sureste: más allá del borde empieza el mapa de Pompeya
if(m>590)v=lerp(v,Math.max(v,r),tibSS(Math.min(1,(m-590)/60)));return Math.max(v,neaVes(lx,lz));};}
// colores: tierra pisada dentro de la muralla y ceniza gris en el Vesubio (también después de los biomas de 222, que repintan el suelo)
const NEA_EAR=new THREE.Color('#b59d74'),NEA_ASH=new THREE.Color('#9c8780');
function neaCol(lx,lz,h,c){if(h<0.5)return;const d=tibRR(lx,lz,0,-80,306,190,4);if(d<8)c.lerp(NEA_EAR,0.7*(1-tibSS(Math.max(0,d)/8)));
  const[vx,vz,R]=NEA_C.ves,r=Math.hypot(lx-vx,lz-vz);if(r<R)c.lerp(NEA_ASH,0.85*tibSS(Math.min(1,(R-r)/90)));}
// antes de hacer el relieve: fuera los allanados viejos (la ciudad junto al puerto, la Pompeya falsa, la tumba) y el Vesubio cercano
function neaPre(){if(!NEA80.on||MODE!=='roma')return;const I=neaInit();if(!I)return;try{
  const old=[I.town,I.pomp,I.tomb];I.pads=I.pads.filter(p=>!old.includes(p));delete I.pomp;I.tomb=null;
  I.blobs=I.blobs.filter(b=>!(Math.abs(b.x-(I.x+250))<1&&Math.abs(b.z-(I.z-170))<1));
  I.town={x:I.x+NEA_C.ag[0],z:I.z+NEA_C.ag[1],r:40,h:neaHC(NEA_C.ag[1]),house:true};
  I.tint=(x,z,h,c)=>neaCol(x-I.x,z-I.z,h,c);
  GR_URB.push([I.x+NEA_C.x0,I.z+NEA_C.z0,I.x+NEA_C.x1,I.z+NEA_C.z1]);}catch(e){NEA80.err='pre: '+String(e.message||e).slice(0,80);}}
if(NEA80.on&&typeof defineRomaDests==='function'){const f=defineRomaDests;defineRomaDests=function(){const r=f.apply(this,arguments);neaPre();return r;};}
if(NEA80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='campania'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z,h=P.getY(i);if(h<0.5)continue;const d=tibRR(lx,lz,0,-80,306,190,4),[vx,vz,R]=NEA_C.ves;if(d>8&&Math.hypot(lx-vx,lz-vz)>R)continue;
    c.setRGB(A.getX(i),A.getY(i),A.getZ(i));neaCol(lx,lz,h,c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){NEA80.err='color: '+String(e.message||e).slice(0,80);}return r;};}

function neaSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);NEA80.steles++;}catch(e){NEA80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function neaRes(I,lx,lz,w,d){NEA80.res.push({x:I.x+lx,z:I.z+lz,w,d,a:0,reserve:true,noFlat:true});}   // zonas sin árboles: destTrees mira las huellas, así que se ponen solo mientras planta los de este mapa
if(NEA80.on){const f=destTrees;destTrees=function(I,n,k){if(!I||I.id!=='campania'||MODE!=='roma'||!NEA80.res.length)return f.apply(this,arguments);const n0=footprints.length;footprints.push(...NEA80.res);
  try{return f.apply(this,arguments);}finally{footprints.splice(n0,NEA80.res.length);}};}
function neaBridge(B,I,lx,lz,len,wid,ry){const x=I.x+lx,z=I.z+lz,top=Math.max(terrainH(x+Math.sin(ry)*len/2,z+Math.cos(ry)*len/2),terrainH(x-Math.sin(ry)*len/2,z-Math.cos(ry)*len/2))+0.15;
  B.bx('tuf',x,top-0.6,z,wid,1.2,len,ry);for(const s of[-1,1])B.bx('tuf',x+Math.cos(ry)*s*(wid/2-0.3),top+0.5,z-Math.sin(ry)*s*(wid/2-0.3),0.5,1,len,ry);
  B.bx('tuf',x,top-3.5,z,wid-1,5,2.4,ry);try{addPlat(x,z,Math.abs(Math.cos(ry))>0.5?wid:len,Math.abs(Math.cos(ry))>0.5?len:wid,0,top);}catch(e){}}

function nea80(I){if(!NEA80.on||NEA80.built||!I||I.id!=='campania'||MODE!=='roma')return;NEA80.built=true;NEA80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,C=NEA_C,G=(lx,lz)=>terrainH(X(lx),Z(lz));const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh,tombs:OST80.tombs};
  let seed=867080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  // --- caminos de fuera: a Puteoli y Cumas por el túnel, a la costa de Posilipo, a Capua, a Pompeya, a Caudio y a Lucania
  const S={cumae:[-624,-152],nemi:[-624,152],capua:[0,-624],pompeii:[624,0],caudium:[624,-227],lucania:[624,227]};
  try{const E=edgeSlots('campania');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  const rw=neaRX(-40),rs=neaRX(182);
  praRoad(B,I,[[C.x0,-60],[-360,-70],[-440,-140],[-480,-172],[-570,-172],[S.cumae[0],S.cumae[1]]],5);praRoad(B,I,[[-440,-140],[-470,C.cry]],3.5);
  praRoad(B,I,[[-374,30],[-345,-20],[-352,-66]],4);praRoad(B,I,[[-374,30],[-300,92],[-250,113],[-180,113],[-180,C.z1]],4);
  praRoad(B,I,[[-374,30],[-450,70],[-530,118],[S.nemi[0],S.nemi[1]]],4);
  praRoad(B,I,[[0,C.z0],[0,-330],[S.capua[0],S.capua[1]]],5);
  praRoad(B,I,[[C.x1,-60],[380,-50],[rw-12,-42]],5);praRoad(B,I,[[rw+12,-38],[470,-30],[S.pompeii[0],S.pompeii[1]]],5);praRoad(B,I,[[470,-30],[540,-130],[S.caudium[0],S.caudium[1]]],4);
  praRoad(B,I,[[108,C.z1],[140,150],[300,166],[rs-12,180]],4);praRoad(B,I,[[rs+12,184],[520,212],[S.lucania[0],S.lucania[1]]],4);
  neaBridge(B,I,rw,-40,26,7,Math.PI/2);neaBridge(B,I,rs,182,26,6,Math.PI/2);
  // --- las calles: tres plateias y los callejones (no cruzan el ágora ni el teatro)
  for(const z of C.pl)praRoad(B,I,[[C.x0+2,z],[C.x1-2,z]],6);
  const bands=[[C.z0+3,C.pl[0]-3],[C.pl[0]+3,C.pl[1]-3],[C.pl[1]+3,C.pl[2]-3],[C.pl[2]+3,C.z1-3]];
  for(const x of NEA_ST)bands.forEach(([a,b],k)=>{if(k===2&&(x===0||x===36))return;if(k===1&&(x===72||x===108))return;praRoad(B,I,[[x,a],[x,b]],3.5);});
  // --- la muralla de toba, con cinco puertas
  ostWalls(B,I,[[-300,C.z0],[300,C.z0],[306,-150],[306,40],[300,C.z1],[-300,C.z1],[-306,40],[-306,-150],[-300,C.z0]],[{x:C.x0,z:-60},{x:C.x1,z:-60},{x:0,z:C.z0},{x:-180,z:C.z1},{x:108,z:C.z1}]);
  for(let x=-300;x<=300;x+=6){ostOcc(x,C.z0,6,8);ostOcc(x,C.z1,6,8);}for(let z=C.z0;z<=C.z1;z+=6){ostOcc(C.x0,z,8,6);ostOcc(C.x1,z,8,6);}
  // --- el ágora: el suelo enlosado, un pórtico al norte con tiendas, puestos y una fuente; el macellum en la esquina
  {const[ax,az,hx,hz]=C.ag,y=neaHC(az);B.bx('pave',X(ax),y+0.08,Z(az),hx*2-2,0.16,hz*2-2);ostOcc(ax,az,hx*2,hz*2);
   B.bx('pla',X(ax),y+3,Z(az-hz+3),hx*2-8,6,1);addSeg(X(ax-hx+4),Z(az-hz+3),X(ax+hx-4),Z(az-hz+3),0.6);B.bx('tile',X(ax),y+6.2,Z(az-hz+6.5),hx*2-8,0.4,8);
   for(let i=0;i<22;i++){const x=ax-hx+6+i*(hx*2-12)/21;try{addColumn(X(x),y,Z(az-hz+10),0.32,5.9,0,'doric');}catch(e){}if(i%3===1)B.bx('dark',X(x),y+1.2,Z(az-hz+3.55),1.4,2.4,0.1);}
   B.bx('pla',X(ax-hx+3),y+3,Z(az+4),1,6,hz*2-30);addSeg(X(ax-hx+3),Z(az-hz+18),X(ax-hx+3),Z(az+hz-10),0.6);B.bx('tile',X(ax-hx+6.5),y+6.2,Z(az+4),8,0.4,hz*2-30);
   for(let i=0;i<14;i++)try{addColumn(X(ax-hx+10),y,Z(az-hz+20+i*(hz*2-34)/13),0.32,5.9,0,'doric');}catch(e){}
   {const x=X(ax-6),z=Z(az+6);B.cy('mar',x,y+0.4,z,3.2,0.8);B.cy('wat',x,y+0.75,z,2.8,0.1);B.cy('mar',x,y+1.3,z,0.4,1.6);addCirc(x,z,3.3);}
   for(let i=0;i<6;i++){const sx=X(ax-30+i*9),sz=Z(az+30);B.bx('wood',sx,y+0.9,sz,4,0.15,2);for(const dx of[-1.7,1.7])B.bx('wood',sx+dx,y+0.45,sz,0.15,0.9,1.8);B.bx('canvas',sx,y+2.6,sz-0.9,4.4,0.12,1.4);for(const dx of[-1.9,1.9])B.bx('wood',sx+dx,y+1.3,sz-0.9,0.12,2.6,0.12);
     for(let k=0;k<3;k++)B.bx(k%2?'field':'brz',sx-1.2+k*1.2,y+1.2,sz,0.9,0.5,0.9);addBox(sx,sz,4,2,0);}
   const[mx,mz]=C.mac;ostCourt(B,I,mx,mz,28,28,4,5,{gate:-1});const tx=X(mx),tz=Z(mz);B.cy('mar',tx,y+0.4,tz,4.2,0.8);for(let k=0;k<8;k++){const a=k/8*TAU;try{addColumn(tx+Math.cos(a)*3.4,y+0.8,tz+Math.sin(a)*3.4,0.22,3.4,0,'ionic');}catch(e){}}
   B.cy('mar',tx,y+4.4,tz,4,0.5);B.co('tile',tx,y+5.6,tz,4.2,2);}
  // --- el templo de los Dioscuros, el odeón y el teatro, al norte de la plateia del medio
  {const[tx,tz]=C.tem;try{romanTemple({x:X(tx),z:Z(tz),rot:0,W:14,L:22,pod:3,colD:0.9,colH:9,nW:6,deep:2,name:'Templo de los Dioscuros'});}catch(e){NEA80.err='templo: '+String(e.message||e).slice(0,80);}footprints.push({x:X(tx),z:Z(tz),r:13});ostOcc(tx,tz,30,28);}
  {const[ox,oz]=C.ode,y=neaHC(oz);B.bx('pla',X(ox),y+3.6,Z(oz),26,7.2,36);ostRoof(B,X(ox),y+7.2,Z(oz),26,36,'tile');B.bx('dark',X(ox),y+1.6,Z(oz+18.05),3,3.2,0.1);for(const s of[-1,1])B.bx('dark',X(ox+s*8),y+4.5,Z(oz+18.05),1.4,2,0.1);addBox(X(ox),Z(oz),26,36,0);ostOcc(ox,oz,28,38);}
  {const[cx,cz,R1]=C.the;try{theatre({x:X(cx),z:Z(cz),R0:9,R1,H:14,rot:0,name:'Teatro de Neápolis',noPlays:true});}catch(e){NEA80.err='teatro: '+String(e.message||e).slice(0,80);}footprints.push({x:X(cx),z:Z(cz),r:R1+1});ostOcc(cx,cz-12,R1*2+4,R1+30);}
  // --- unas termas de ladrillo
  {const[bx,bz]=C.bat;ostInsula(B,I,bx,bz,30,40,1,false,false);const y=neaHC(bz);B.cy('brk',X(bx),y+5.2,Z(bz-6),6,1.4);B.co('tile',X(bx),y+6.6,Z(bz-6),6.4,2.4);ostOcc(bx,bz,32,42);}
  // --- el puerto: muelles, almacenes, barcos y barcas
  {const[hx0,hz0,hhx]=C.har;B.bx('quay',X(hx0),0.9,Z(hz0-32),hhx*2+10,2.4,5);addPlat(X(hx0),Z(hz0-32),hhx*2+10,5,0,2.1);
   for(const s of[-1,1]){B.bx('quay',X(hx0+s*(hhx+4)),0.9,Z(hz0+10),6,2.4,60);addPlat(X(hx0+s*(hhx+4)),Z(hz0+10),6,60,0,2.1);}
   for(let i=0;i<9;i++)B.cy('wood',X(hx0-hhx+10+i*16),2.4,Z(hz0-29),0.25,1);
   ostInsula(B,I,-305,140,22,34,2,false,false);ostOcc(-305,140,24,36);ostInsula(B,I,-104,145,20,40,2,false,false);ostOcc(-104,145,22,42);
   try{makeShip(X(hx0-25),Z(hz0+8),Math.PI/2);makeShip(X(hx0+30),Z(hz0+16),-Math.PI/2);makeShip(X(-40),Z(250),0.3);}catch(e){NEA80.err='barcos: '+String(e.message||e).slice(0,80);}
   for(const[dx,dz,ry]of[[-50,-18,0.2],[45,-14,-0.1],[0,-20,0]])ostBarge(B,X(hx0+dx),Z(hz0+dz),0,ry);neaRes(I,hx0,hz0-10,hhx*2+80,70);}
  // --- los Sebastá: el templo de Augusto junto al mar y el pórtico con las listas de ganadores
  {try{romanTemple({x:X(240),z:Z(140),rot:Math.PI,W:12,L:18,pod:2.4,colD:0.7,colH:7,nW:4,deep:2,name:'Templo de los Sebastá'});}catch(e){}footprints.push({x:X(240),z:Z(140),r:11});
   const y=G(205,145);B.bx('pla',X(205),y+2.6,Z(145),1,5.2,40);addSeg(X(205),Z(125),X(205),Z(165),0.6);B.bx('tile',X(208.5),y+5.4,Z(145),8,0.4,40);for(let i=0;i<9;i++)try{addColumn(X(212),y,Z(127+i*4.5),0.28,5,0,'ionic');}catch(e){}
   for(let i=0;i<8;i++){B.bx('mar',X(205.6),y+2.4,Z(128+i*4.8),0.1,2.4,3.6);for(let k=0;k<6;k++)B.bx('char',X(205.66),y+3.3-k*0.32,Z(128+i*4.8),0.02,0.06,3);}neaRes(I,228,145,60,44);}
  // --- Pizzofalcone: casas en la cima de la vieja Parténope
  for(const[dx,dz,w,d]of[[-10,-8,16,14],[12,6,14,12],[-6,14,12,10]]){const lx=C.piz[0]+dx,lz=C.piz[1]+dz;ostDomus(B,I,lx,lz,w,d,false);ostOcc(lx,lz,w,d);}neaRes(I,C.piz[0],C.piz[1],60,50);
  // --- Megaride: la villa de Lúculo con su pórtico y su vivero de peces
  {const[mx,mz]=C.meg;ostDomus(B,I,mx,mz-2,18,14,false);for(let i=0;i<6;i++)try{addColumn(X(mx-8+i*3.2),6,Z(mz+7),0.25,3,0,'doric');}catch(e){}B.bx('wat',X(mx+15),0.2,Z(mz+10),10,0.3,7);
   for(const s of[-1,1])B.bx('tuf',X(mx+15),0.7,Z(mz+10+s*3.8),11,1.2,0.6);neaRes(I,mx,mz,30,30);}
  // --- la Crypta Neapolitana: la boca del túnel y la bóveda que lo cubre; al lado, la tumba de Virgilio
  {const z=Z(C.cry),gy=G(-472,C.cry);let px=-472;while(px>-560&&G(px-3,C.cry)<gy+9)px-=1;NEA80.cry=px;const fy=G(px,C.cry);
   B.bx('tuf',X(px+0.5),fy+6,z,3,14,16);B.bx('tuf',X(px+2.2),fy+12.6,z,1,1,16.4);B.bx('dark',X(px+2.05),fy+4.2,z,0.1,8.4,6.4);for(const s of[-1,1])B.bx('tuf',X(px+2.3),fy+4,z+s*3.6,0.6,8,0.9);addBox(X(px+0.5),z,3,16,0);
   const vx=X(-466),vz=Z(-110),vy=G(-466,-110);B.bx('tuf',vx,vy+2.2,vz,6,4.4,6);B.cy('tuf',vx,vy+4.8,vz,2.6,1.2);B.co('pla',vx,vy+5.9,vz,2.8,1.2);B.bx('dark',vx+3.05,vy+1.2,vz,0.1,2,1);addBox(vx,vz,6,6,0);neaRes(I,-475,-140,40,70);}
  // --- las tumbas del norte: fachadas talladas en la toba de la colina y tumbas junto al camino de Capua
  for(let i=0;i<6;i++){const lx=-160+i*20,lz=-332,x=X(lx),z=Z(lz),gy=G(lx,lz+6);B.bx('tuf',x,gy+3,z,7,6,1.2);B.bx('tuf',x,gy+6.4,z+0.2,7.6,0.8,1.6);B.bx('tuf',x,gy+7.2,z+0.3,4,0.8,1.2);B.bx('dark',x,gy+1.4,z+0.62,1.4,2.8,0.1);for(const s of[-1,1])B.bx('pla',x+s*2.6,gy+3,z+0.65,0.5,5,0.1);addBox(x,z,7,1.2,0);}
  neaRes(I,-100,-320,150,30);
  for(let i=0;i<12;i++){const lz=-300-i*22,lx=i%2?11:-11;ostTomb(B,I,lx,lz,i%3,0);}
  // --- el acueducto de Serino: arcos que llegan del nordeste y cruzan el Sebeto
  {const A=[S.caudium[0]-20,-330],Bp=[C.x1,C.z0+8],L=Math.hypot(Bp[0]-A[0],Bp[1]-A[1]),ry=Math.atan2(Bp[0]-A[0],Bp[1]-A[1]),n=Math.floor(L/7);
   for(let k=0;k<=n;k++){const t=k/n,lx=A[0]+(Bp[0]-A[0])*t,lz=A[1]+(Bp[1]-A[1])*t,y=lerp(27,25,t),gy=G(lx,lz);if(y-gy<1.5)continue;const x=X(lx),z=Z(lz);
     B.bx('brk',x,(gy+y)/2-0.5,z,1.8,y-gy+1,2.2,ry);B.bx('brk',x,y+0.8,z,2.4,1.6,7.2,ry);if(y-gy>5)B.bx('brk',x,y-1.2,z,2.2,1.4,4.8,ry);addBox(x,z,1.8,2.2,ry);}}
  // --- el humo del Vesubio, lejos, al sureste
  try{const[vx,vz,,T]=C.ves;isl3Smoke(X(vx),T-12,Z(vz),10,50);}catch(e){}
  neaRes(I,C.ves[0],C.ves[1],C.ves[2]*2,C.ves[2]*2);   // sin árboles en las laderas cubiertas de ceniza
  // --- las casas: manzanas apretadas entre los callejones
  for(let gx=C.x0+10;gx<=C.x1-10;gx+=15)for(let gz=C.z0+10;gz<=C.z1-10;gz+=14)for(const sc of[1,0.7]){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=(11+rnd()*4)*sc,d=(10+rnd()*4)*sc;if(sc===1&&rnd()<0.08)break;
    if(lx-w/2<C.x0+5||lx+w/2>C.x1-5||lz-d/2<C.z0+5||lz+d/2>C.z1-5)continue;if(!ostFree(lx,lz,w,d,2))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
    if(rnd()<0.4)ostDomus(B,I,lx,lz,w,d,rnd()<0.35);else ostInsula(B,I,lx,lz,w,d,rnd()<0.6?2:1,ostRoadD(lx,lz)<8,rnd()<0.25);ostOcc(lx,lz,w,d);NEA80.lots++;break;}
  neaRes(I,0,-80,C.x1*2+20,C.z1-C.z0+20);
  B.flush();
  NEA80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;OST80.tombs=c0.tombs;
  try{romaArrive(I,'Neápolis');}catch(e){}NPC_POS.numerio=[X(30),Z(12),0];
  try{romaVillagers(I,X(10),Z(14),6,['Aquí hablamos griego en casa y latín en el foro.','Han llegado familias de Herculano sin nada. El emperador manda dinero, pero no basta.','Mi primo vivía en Herculano. Ahora duerme en mi casa, con sus hijos.','¿Vas a Puteoli? Por el túnel, con una lámpara: dentro no se ve nada.','Este año, en los Sebastá, corre mi sobrino.']);}catch(e){}
  nea80Steles(I);}

function nea80Steles(I){const mn='M. Napoli, Napoli greco-romana (1959)',ng='E. Greco y otros, Napoli antica (1985)';
  neaSt(I,'neapolis','Neápolis, la «ciudad nueva»','ΝΕΑΠΟΛΙΣ','La fundaron los griegos de Cumas hace unos cinco siglos y medio, junto a un poblado más antiguo, Parténope, que desde entonces llaman Palépolis, la «ciudad vieja». Es aliada de Roma desde hace más de cuatro siglos y sigue siendo griega: en la calle se oye griego, las inscripciones públicas se escriben en griego y muchos romanos vienen aquí a estudiar y a vivir «a la griega».',-10,-24,I,R_(['Livio VIII 22-26','Estrabón V 4, 7','Veleyo Patérculo I 4, 2'],[mn,ng],['La ciudad, reducida a algo más de la mitad: tiene menos callejones de los que tenía.']));
  neaSt(I,'nea_plateias','Tres calles y muchos callejones','ΠΛΑΤΕΙΑΙ','La ciudad se trazó de una vez, como un tablero: tres calles largas de este a oeste, las plateias, cortadas en ángulo recto por una veintena de callejones estrechos, los stenopói. Entre ellos quedan manzanas largas y estrechas, de unos treinta y cinco metros de ancho. Nota de hoy: el plano sigue casi igual en el centro de Nápoles; la calle que llaman Spaccanapoli es la plateia de abajo.',-282,-52,I,R_([],[ng,mn],['Aquí hay dieciséis callejones y las manzanas son más cortas.']));
  neaSt(I,'nea_dioscuros','El templo de los Dioscuros','ΔΙΟΣΚΟΥΡΟΙΣ','Este templo de columnas corintias es de Cástor y Pólux, los gemelos que protegen a los marinos. Su inscripción, en griego, dice que lo empezó Tiberio Julio Tarso y que lo terminó Pelagón, un liberto de Augusto, con su propio dinero. Nota de hoy: la fachada, con su inscripción, siguió en pie hasta 1688 delante de la iglesia de San Paolo Maggiore; quedan dos columnas.',2,-50,I,R_(['IG XIV 714 (inscripción del templo)'],[mn]));
  neaSt(I,'nea_teatro','Un teatro descubierto y otro cubierto','ΘΕΑΤΡΟΝ','El poeta Estacio, que nació aquí, presumía de la «doble mole del teatro descubierto y del cubierto»: junto al teatro grande está el odeón, con techo, para la música y los recitales. En el teatro grande cantó Nerón en público por primera vez, en el 64. Durante la función tembló la tierra, y el edificio se vino abajo cuando el público acababa de salir: nadie se hizo daño.',80,-50,I,R_(['Estacio, Silvas III 5, 91','Tácito, Anales XV 33-34','Suetonio, Nerón 20'],[mn]));
  neaSt(I,'nea_agora','El ágora','ΑΓΟΡΑ','Como en cualquier ciudad griega, aquí está el ágora: tiendas bajo los pórticos, el mercado de la carne y del pescado (el macellum, con su templete redondo en el centro) y gente que discute de negocios y de política. Los ciudadanos están repartidos en fratrías, viejas hermandades griegas con nombres como los Eunóstidas o los Cimeos, que celebran sus propias fiestas y banquetes.',40,8,I,R_(['Estrabón V 4, 7','Inscripciones de las fratrías (IG XIV)'],[mn]));
  neaSt(I,'nea_tito','Tito, magistrado de Neápolis','ΤΙΤΟΣ','El emperador Tito ha sido demarco de Neápolis (el cargo más alto de la ciudad, a la griega) y presidente de sus juegos. Los terremotos que acompañaron a la erupción del Vesubio tiraron edificios aquí, y Tito los está mandando reconstruir. La ciudad acoge además a familias que huyeron de Pompeya y de Herculano.',-22,30,I,R_(['IG XIV 729 (inscripción griega de Tito)','Suetonio, Tito 8, 3-4'],[mn],['La inscripción que cuenta la reconstrucción es del año 81.']));
  neaSt(I,'nea_puerto','El puerto','ΛΙΜΗΝ','En esta ensenada atracan los barcos de Neápolis. Al lado está Puteoli, el gran puerto del trigo, pero aquí también llegan mercancías y pasajeros de todo el Mediterráneo. Nota de hoy: al excavar para el metro de Nápoles, en la Piazza Municipio, aparecieron el fondo de este puerto y varios barcos hundidos de esta época, con sus maderas.',-232,112,I,R_([],['D. Giampaola y otros, excavaciones del metro de Nápoles (Piazza Municipio)'],['Forma y tamaño del puerto, aproximados.']));
  neaSt(I,'nea_muralla','La muralla griega','ΤΕΙΧΟΣ','La muralla es de grandes bloques de toba, la piedra volcánica amarilla de la zona. Cuando Aníbal recorrió la Campania, en el 216 a.C., se acercó a Neápolis, vio sus murallas y siguió su camino. Neápolis fue fiel a Roma durante toda aquella guerra.',18,-286,I,R_(['Livio XXIII 1 y 14-15'],[ng]));
  neaSt(I,'nea_partenope','Parténope','ΠΑΡΘΕΝΟΠΗ','En esta colina estuvo el primer poblado, que se llamaba Parténope, como una de las sirenas. Según el mito, las sirenas cantaban para atraer a los marinos; cuando Ulises pasó de largo, atado al mástil, se hundieron en el mar, y las olas llevaron a Parténope hasta esta playa. Los napolitanos le dedicaron una tumba y, por mandato de un oráculo, una carrera de antorchas.',-420,124,I,R_(['Estrabón V 4, 7','Licofrón, Alejandra 717-721'],[ng]));
  neaSt(I,'nea_megaride','Megaride y la villa de Lúculo','MEGARIS','En el islote de Megaride y en la costa de enfrente tuvo su villa Lúculo, el general famoso por sus banquetes, hace más de un siglo. Para llenar de agua de mar sus viveros de peces mandó perforar una colina, y Pompeyo lo llamó en broma «el Jerjes con toga», como el rey persa que mandó abrir un canal en el monte Atos.',-398,226,I,R_(['Plinio, Historia natural IX 170','Veleyo Patérculo II 33, 4'],[mn]));
  neaSt(I,'nea_cripta','La Crypta Neapolitana','CRYPTA','Para ir a Puteoli no hace falta subir la colina de Posilipo: se puede pasar por dentro, por un túnel de unos setecientos metros que excavó el arquitecto Lucio Cocceyo en tiempos de Augusto. Caben dos carros que se cruzan, y unas aberturas dejan entrar algo de luz. Séneca se quejaba de que dentro hay tanto polvo y tan poca luz que no se ve nada.',-462,-140,I,R_(['Estrabón V 4, 7','Séneca, Cartas 57, 1-2'],[mn],['Aquí el túnel no se puede recorrer: el camino cruza la colina por arriba, como la vieja via per colles. Posilipo está más cerca de la ciudad.']));
  neaSt(I,'tumba_virgilio','La tumba de Virgilio','MANTVA ME GENVIT','En el camino de Neápolis a Puteoli, a menos de dos millas, está la tumba de Virgilio, que vivió muchos años aquí y escribió aquí las Geórgicas. Su epitafio dice: «Mantua me engendró, los calabreses me arrebataron, ahora me tiene Parténope; canté los pastos, los campos, los caudillos». El poeta Silio Itálico, que ha comprado la tumba, la visita como un templo.',-452,-106,I,R_(['Donato, Vida de Virgilio 36','Virgilio, Geórgicas IV 563-564','Plinio el Joven, Cartas III 7, 8'],[],['Nadie sabe hoy dónde estaba exactamente; la tradición la pone junto a la boca del túnel.']));
  neaSt(I,'cam_puteoli','Al otro lado del túnel: Puteoli','PVTEOLI','Por este túnel se llega a Puteoli, que ha sido durante dos siglos el gran puerto de Roma: allí llegan los barcos del trigo de Alejandría, y su muelle sobre pilares con arcos es famoso. Allí desembarcó el apóstol Pablo hace unos veinte años, camino de Roma. Vespasiano le está construyendo un anfiteatro enorme, de los mayores de Italia.',-458,-160,I,R_(['Estrabón V 4, 6','Séneca, Cartas 77, 1','Hechos 28, 13'],['C. Gialanella, Pozzuoli (Guide archeologiche)'],['Puteoli no está en el mapa.']));
  neaSt(I,'nea_acueducto','El acueducto de Serino','AQVA AVGVSTA','Estos arcos traen agua desde las fuentes de Serino, en los montes, por un canal de casi cien kilómetros: el acueducto de Augusto, que reparte agua a Nola, Acerras, Atella, Neápolis, Puteoli, Cumas y Bayas, y termina en Miseno, en un enorme depósito para la flota.',330,-246,I,R_(['Inscripción de Constantino sobre el acueducto (AE 1939, 151)'],['I. Sgobbo, «L’acquedotto romano della Campania» (1938)'],['Los arcos de verdad, los Ponti Rossi, están más lejos de la muralla.']));
  neaSt(I,'nea_necropolis','Las tumbas de la colina','ΤΑΦΟΙ','Al norte de la muralla, en la toba de la colina, los griegos de Neápolis excavaron tumbas de familia: cámaras bajo tierra con lechos de piedra, pintadas con guirnaldas y adornos, a las que se baja por una escalera. Las más bonitas tienen ya más de tres siglos.',-100,-316,I,R_([],['Hipogeos de los Cristallini (barrio de la Sanità, Nápoles)',ng]));
  neaSt(I,'nea_sebasta','Los Sebastá','ΣΕΒΑΣΤΑ','Cada cuatro años Neápolis celebra los Sebastá, unos juegos en honor de Augusto que quieren ser tan importantes como los de Olimpia: carreras, lucha, carreras de carros y concursos de música y de poesía. Augusto vino a verlos pocos meses antes de morir, y el emperador Claudio presentó aquí una comedia griega de su hermano Germánico, que ganó la corona. Nota de hoy: en este sitio aparecieron un templo y unas losas de mármol con los nombres de los ganadores.',222,122,I,R_(['Estrabón V 4, 7','Suetonio, Augusto 98, 5','Suetonio, Claudio 11, 2'],['E. Miranda De Martino, estudios sobre los catálogos de los Sebastá (2007-2014)'],['El sitio del templo y de las listas, aproximado.']));
  neaSt(I,'nea_sebeto','El Sebeto','SEBETHOS','Este riachuelo, que corre entre pantanos al este de la ciudad, es el Sebeto. Los poetas lo tratan como a un dios: Virgilio habla de una ninfa hija suya, la Sebétide, y en Neápolis hay una capillita dedicada al río.',404,-54,I,R_(['Virgilio, Eneida VII 734','Estacio, Silvas I 2, 263'],[mn]));
  neaSt(I,'vesubio','El Vesubio','VESVVIVS','Hace poco más de un año, a finales del verano o en otoño del 79, este monte cubierto de viñas entró en erupción. Una columna de humo y piedras subió hasta el cielo y nubes de gas ardiente bajaron por las laderas: Pompeya, Herculano, Estabias y Oplontis quedaron sepultadas. Neápolis se salvó porque el viento llevó la ceniza hacia el sureste. Plinio el Viejo, almirante de la flota de Miseno, murió en Estabias cuando acudía a ayudar.',516,196,I,R_(['Plinio el Joven, Cartas VI 16 y 20','Dion Casio LXVI 21-23'],[],['En realidad está a unos doce kilómetros de la ciudad.']));
  neaSt(I,'nea_ocio','La ciudad del descanso','OTIOSA NEAPOLIS','Horacio la llamó «la ociosa Neápolis», y Ovidio dijo que Parténope había «nacido para el descanso». Muchos romanos vienen a pasar aquí sus últimos años o a estudiar con los maestros griegos. El poeta Estacio, cuyo padre enseñaba aquí, la describirá como un lugar de paz segura, sin pleitos ni prisas.',124,136,I,R_(['Horacio, Épodos 5, 43','Ovidio, Metamorfosis XV 711-712','Estacio, Silvas III 5'],[mn]));
  neaSt(I,'nea_termas','Unas termas','THERMAE','Estrabón dice que Neápolis tiene fuentes de agua caliente y baños tan buenos como los de Bayas. En esta manzana hay unas termas pequeñas, de ladrillo, como las que los arqueólogos han encontrado bajo el barrio del Carminiello ai Mannesi.',140,58,I,R_(['Estrabón V 4, 7'],['Excavaciones del Carminiello ai Mannesi (Nápoles)']));}

// ---------------------------------------------------------------- cuatro personajes inventados
const NEA_NPC={
 efe:{at:['nea_sebasta','nea_agora'],dx:-4,dz:5,ic:'🏃',name:'Filón, efebo',sub:'se entrena para los Sebastá',look:{short:true,noHimation:true,chiton:'#e8e0cc',hair:'#3a2a1e'},
  hi:'«¡Khaîre! Perdona, se me escapa el griego. Este año corro el estadio en los juegos».',
  t:[['¿Qué es un efebo?','Un muchacho de dieciocho años que aprende a ser ciudadano: gimnasio, carreras, lucha, y también lecturas y música. En Neápolis seguimos haciéndolo como en Atenas. Estrabón, el geógrafo, se fijó en eso.'],
     ['¿Hablas latín?','Claro: latín en el foro y con los romanos, griego en casa y en el gimnasio. Mi abuelo dice que hace siglos todo era griego y que nos hemos vuelto medio romanos.']],src:'Estrabón V 4, 7. Nombre inventado.'},
 ref:{at:['nea_tito','neapolis'],dx:5,dz:4,ic:'🧺',name:'Vibia, de Herculano',sub:'vive en Neápolis desde la erupción',look:{female:true,chiton:'#b8a888',himation:'#6a5a4a',hair:'#3b2a1d',veil:true},
  hi:'«Llegamos en barca, con lo puesto. Aquí nos han acogido bien».',
  t:[['¿Cómo vivís ahora?','En casa de unos parientes, junto al puerto. El emperador ha mandado ayuda, y en la ciudad reparten pan. Mi marido descarga barcos hasta que podamos empezar de nuevo.'],
     ['¿Volveréis a Herculano?','No se puede: la ciudad está bajo una capa de piedra más alta que una casa. Muchos de Herculano nos quedaremos aquí, y la ciudad nos está haciendo sitio.']],src:'Suetonio, Tito 8, 3-4. Nota de hoy: en Nápoles hay inscripciones de una «región de los herculanenses». Nombre inventado.'},
 pil:{at:['nea_puerto','nea_megaride'],dx:-5,dz:-4,ic:'⚓',name:'Hermón, piloto de Alejandría',sub:'espera viento para seguir a Puteoli',look:{short:true,noHimation:true,chiton:'#d8ccb0',hair:'#1f1812',beard:true},
  hi:'«De Alejandría hasta aquí, unas dos semanas de mar. Con este viento no hay quien entre en Puteoli».',
  t:[['¿Qué traéis?','Trigo de Egipto, sobre todo, para Roma; y papiro, lino y vidrio. Cuando llegan los barcos correo que anuncian la flota del trigo, la gente de Puteoli sale al muelle a verlos: Séneca lo contó en una carta.'],
     ['¿Por qué paráis en Neápolis?','A veces el viento no deja entrar en Puteoli, y aquí esperamos. A los pasajeros les gusta: hay baños, teatro y buena comida.']],src:'Séneca, Cartas 77, 1-2. Nombre inventado.'},
 cit:{at:['nea_teatro','nea_agora'],dx:5,dz:-4,ic:'🎵',name:'Aristón, citaredo',sub:'ensaya para los Sebastá',look:{chiton:'#f0e8d8',himation:'#7a5a8a',hair:'#4a3626'},
  hi:'«Escucha esta cuerda: la humedad del mar la desafina».',
  t:[['¿Qué es un citaredo?','El que canta acompañándose de la cítara, una lira grande de madera. En los Sebastá hay premio para citaredos, flautistas, poetas y heraldos. Ganar aquí da tanta fama como ganar en Grecia.'],
     ['¿Es verdad que Nerón cantó aquí?','Sí, en el teatro grande, hace dieciséis años. Dicen que siguió cantando aunque temblaba la tierra. Y que le gustó tanto el aplauso a ritmo de los marineros de Alejandría que mandó aprenderlo a sus jóvenes.']],src:'Suetonio, Nerón 20; Tácito, Anales XV 33. Nombre inventado.'}};
const NEA_P={};
QJ.h.nea=function(arg){const D=NEA_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['nea80',()=>{if(!NEA80.on||!qjRO()||HJ_OFF)return;for(const k in NEA_NPC){const D=NEA_NPC[k];if(NEA_P[k])continue;NEA_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:nea:'+k,D.name,D.sub);if(NEA_P[k])NEA80.npc++;}}]);

function nea80Report(){if(!NEA80.on)return 'Neápolis del 80: apagada (?nea80=0)';if(MODE!=='roma')return 'Neápolis del 80: solo en el modo Roma';
  return 'Neápolis del 80: '+(NEA80.built?'construida':'sin construir')+' · '+NEA80.lots+' casas · '+NEA80.steles+' estelas · '+NEA80.npc+'/4 personajes · '+NEA80.mesh+' mallas'+(NEA80.err?' · error: '+NEA80.err:'');}
