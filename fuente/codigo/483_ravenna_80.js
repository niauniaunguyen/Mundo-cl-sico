// ============================================================ RÁVENA EN EL AÑO 80 d.C. (22/12)  ·  ?rv80=0 vuelve al mapa anterior
// Había (109) 30 casas genéricas, un «lago» con seis barcazas, treinta postes sueltos y dos estelas; encima (315) dos escolleras, cuatro barcos,
// una torre, un cuartel de la flota y otra estela. Ahora:
//  · la ciudad, pequeña y amurallada, en una isla entre lagunas: casas de madera, muchas sobre pilotes, dos canales que la cruzan con puentes
//    de tablas, un foro con su templo, una cisterna y un aguador en barca;
//  · la Porta Aurea, la puerta de mármol que Claudio dedicó en el año 43, en la muralla del oeste;
//  · la Fosa Augusta, que baja del Po por el este de la ciudad hasta el puerto, con un depósito de troncos de alerce traídos por el río;
//  · Classe, el puerto de la flota: la dársena con sus barcos, las atarazanas (los cobertizos donde se guardan y reparan las naves), el
//    cuartel de los marineros, la cordelería, el canal de salida con sus escolleras y el faro;
//  · las tumbas de los marineros, con barcos en sus lápidas, junto a la Vía Popilia; huertos de espárragos; dunas y pinar.
// Licencias: todo, reducido y más junto (Classe está a unos 4 km de la ciudad); el trazado de la muralla y de los canales es aproximado; el foro,
//   su templo y la posada son supuestos; el faro de Rávena lo menciona Plinio, pero no se sabe cómo era.
// Fuentes: Estrabón V 1, 7 y 11; Plinio III 115 y 119, XIX 54 y XXXVI 83; Vitruvio II 9, 16; Suetonio, Augusto 49; Tácito, Anales IV 5 e
//   Historias III 6 y 12; Marcial III 56-57; CIL XI 6 y 7 (la puerta de Claudio); A. Augenti (ed.), Classe (2011).
const RV80={on:!/[?&]rv80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,ships:0,err:null,I:null};
const RV_WALL=[[-270,-110],[-70,-110],[-70,70],[-270,70],[-270,-110]];
const RV_G={aur:[-270,30],e:[-70,30],n:[-120,-110],s:[-120,70]};
const RV_FOSSA=[[-18,-560],[-34,-300],[-40,-110],[-40,70],[-30,150],[20,215],[45,240]];
const RV_CAN=[[[-40,-25],[-120,-25],[-280,-25],[-330,-25]],[[-170,-160],[-170,-25],[-170,70],[-175,200]]];
const RV_LAG={c:[-170,-262],rx:108,rz:70};
const RV_BAS={c:[95,250],rx:80,rz:52};
const RV_CH=[[160,250],[320,250]];
const RV_C={fo:[-222,-62,40,30],cis:[-205,8],water:[-110,-31],inn:[-352,-12],timber:[-8,-170],sheds:[8,250],castra:[-70,310],rope:[95,335],pharos:[268,226],necro:[-112,430],aspar:[-410,150],pines:[160,-120]};
const RV_ROUTES={rubico:[[-317,30],[-300,90],[-200,110],[-118,130],[-115,300],[-112,524]],padus:[[-317,30],[-312,-120],[-312,-370],[-150,-430],[-52,-450],[-18,-524]]};
const RV_STREETS=[[[-270,30],[-70,30]],[[-120,-110],[-120,70]],[[-270,-75],[-70,-75]],[[-230,-110],[-230,70]],[[-70,30],[-40,30],[60,30],[200,10]],[[-120,70],[-118,130]],[[-120,-110],[-60,-190],[-48,-300]]];
function rvInit(){if(!RV80.I)RV80.I=ISLANDS.find(i=>i.id==='ravenna');return RV80.I;}
const rvCoast=z=>255+9*Math.sin(z/55)+5*Math.sin(z/21);
function rvQ(lx,lz,L){return Math.hypot((lx-L.c[0])/L.rx,(lz-L.c[1])/L.rz);}
function rvShape(lx,lz,r){let v=2.5+0.3*Math.sin(lx/41)*Math.sin(lz/33);
  {const d=tibRR(lx,lz,-170,-20,105,95,6);if(d<20)v=lerp(2.9,v,tibSS(Math.max(0,d)/20));}   // la ciudad, en su isla un poco más alta
  {const q=rvQ(lx,lz,RV_LAG);if(q<1.2)v=lerp(-1.5,v,tibSS((q-0.86)/0.34));}
  {const q=rvQ(lx,lz,RV_BAS);if(q<1.15)v=lerp(-4,v,tibSS((q-0.9)/0.25));}
  {const d=ostSegD(lx,lz,RV_CH[0],RV_CH[1]);if(d<24)v=Math.min(v,lerp(-4,v,tibSS(Math.max(0,d-14)/10)));}
  {const c=rvCoast(lz),d=lx-c;if(d>-45){let s;if(d<-12)s=2.5+3.4*Math.sin(Math.PI*(d+45)/33);else if(d<4)s=lerp(2.5,0.9,(d+12)/16);else s=lerp(0.9,-6,tibSS((d-4)/30));
    const dc=ostSegD(lx,lz,RV_CH[0],RV_CH[1]);v=dc<24?Math.min(v,s):s;}}
  return v;}
if(RV80.on){const f=sqm0;SQM['ravenna']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='ravenna'||MODE!=='roma')return r;const I=rvInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=550)return r;const v=rvShape(lx,lz,r);if(lx>rvCoast(lz)-10)return Math.min(v,lerp(v,r,tibSS((m-490)/60)));return m>490?lerp(v,r,tibSS((m-490)/60)):v;};}
const RV_EAR=new THREE.Color('#a89474'),RV_SAND=new THREE.Color('#d8c99a'),RV_MUD=new THREE.Color('#8a8a62');
function rvCol(lx,lz,h,c){const d=lx-rvCoast(lz);if(d>-48){c.lerp(RV_SAND,tibSS((d+48)/14)*0.9);return;}
  {const dd=tibRR(lx,lz,-170,-20,100,90,4);if(dd<6){c.lerp(RV_EAR,0.7*(1-tibSS(Math.max(0,dd)/6)));return;}}
  for(const L of[RV_LAG,RV_BAS]){const q=rvQ(lx,lz,L);if(q<1.25)c.lerp(L===RV_BAS?RV_SAND:RV_MUD,0.7*(1-tibSS((q-1)/0.25)));}}
if(RV80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='ravenna'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z;if(Math.abs(lx)>560||Math.abs(lz)>560)continue;c.setRGB(A.getX(i),A.getY(i),A.getZ(i));rvCol(lx,lz,P.getY(i),c);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){RV80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
// cambios en la definición del destino (109)
if(RV80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.ravenna){const o=SIMPLE_RO.ravenna;
  o.steles=[];o.houses=-1;o.blobs=[];delete o.lake;o.tx=-170;o.tz=-20;o.tr=30;o.rtemple=null;
  const ex=o.extra;o.extra=function(I){if(MODE!=='roma'||!I||I.id!=='ravenna')return ex?ex.apply(this,arguments):undefined;try{r3Sea(I,'Rávena');}catch(e){}try{rv80(I);}catch(e){RV80.err='mapa: '+String(e.message||e).slice(0,80);}};}
if(RV80.on){const f=defineSimple;defineSimple=function(I,o){const r=f.apply(this,arguments);try{if(I.id==='ravenna'&&MODE==='roma'){if(I.arrive){const a=I.arrive;a.h=islandBase(I,a.x,a.z);}const t0=I.tint;I.tint=(x,z,h,c)=>{if(t0)t0(x,z,h,c);rvCol(x-I.x,z-I.z,h,c);};
  GR_URB.push([I.x-270,I.z-110,I.x-70,I.z+70]);}}catch(e){RV80.err='def: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!RV80.on||!I||I.id!=='ravenna'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in RV_ROUTES){const q=RV_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
if(RV80.on&&typeof MF!=='undefined'&&MF.ravenna)MF.ravenna.build=function(){};
Object.assign(OSTC,{trav:OSTC.trav||'#e3dccb',wood:OSTC.wood||'#6a4a30',log:OSTC.log||'#8a6a48',hay:OSTC.hay||'#c8b46a',coal:OSTC.coal||'#2a2622',bark:OSTC.bark||'#5a4632',
  reed:OSTC.reed||'#9a9a5a',net:OSTC.net||'#b3a684',rope:OSTC.rope||'#a8946a',terr:OSTC.terr||'#b8643a',pile:OSTC.pile||'#4e3e2c',vine:OSTC.vine||'#56703a',
  timb:'#8a6a4a',timb2:'#a08060',rtile:'#9a4a32',pmarb:'#efebe2',fire:'#ffb040',aspa:'#7a9a4a',larch:'#b08a5a',stuc:'#d8ccb4'});

function rvSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);RV80.steles++;}catch(e){RV80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function rvCanD(lx,lz){let d=1e9;for(let i=0;i<RV_FOSSA.length-1;i++)d=Math.min(d,ostSegD(lx,lz,RV_FOSSA[i],RV_FOSSA[i+1])-5);for(const q of RV_CAN)for(let i=0;i<q.length-1;i++)d=Math.min(d,ostSegD(lx,lz,q[i],q[i+1])-3);return d;}
// una casa de madera, con tejado a dos aguas; si está junto al agua, sobre pilotes
function rvHouse(B,I,lx,lz,w,d,fl,piles){const X=v=>I.x+v,Z=v=>I.z+v,gy=terrainH(X(lx),Z(lz)),y0=piles?gy+0.9:gy,h=fl*3;
  if(piles){for(const a of[-1,1])for(const b of[-1,1])B.cy('pile',X(lx+a*(w/2-0.3)),gy,Z(lz+b*(d/2-0.3)),0.16,2);B.bx('wood',X(lx),y0-0.1,Z(lz),w+0.4,0.2,d+0.4);}
  B.bx(fl>1?'timb2':'timb',X(lx),y0+h/2,Z(lz),w,h,d);for(const s of[-1,1])B.bx('wood',X(lx+s*(w/2+0.02)),y0+h/2,Z(lz),0.12,h,d+0.05);
  const a=0.5,hl=(d/2)/Math.cos(a)+0.4,yr=y0+h+(d/4)*Math.tan(a);B.bx('rtile',X(lx),yr,Z(lz+d/4),w+0.6,0.22,hl,0,a);B.bx('rtile',X(lx),yr,Z(lz-d/4),w+0.6,0.22,hl,0,-a);
  B.bx('timb',X(lx),y0+h+(d/2)*Math.tan(a)*0.5,Z(lz),w-0.1,(d/2)*Math.tan(a),d*0.45);
  B.bx('coal',X(lx),y0+1,Z(lz+d/2+0.02),1,2,0.05);addBox(X(lx),Z(lz),w,d,0);RV80.lots++;}

function rv80(I){if(!RV80.on||RV80.built||!I||I.id!=='ravenna'||MODE!=='roma')return;RV80.built=true;RV80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,G=(lx,lz)=>terrainH(X(lx),Z(lz)),C=RV_C;const c0={mesh:OST80.mesh,ins:OST80.ins,dom:OST80.dom};
  let seed=483080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const SPH=new THREE.SphereGeometry(1,10,7),pines=[];
  const S={rubico:[-112,524],padus:[-18,-524]};try{const E=edgeSlots('ravenna');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  const W=q=>q.map(p=>[X(p[0]),Z(p[1])]);
  // --- el canal grande y los dos canales de la ciudad
  try{addRiver(W(RV_FOSSA),10,{dep:1.7,name:'La Fosa Augusta'});}catch(e){RV80.err='canal: '+String(e.message||e).slice(0,60);}
  RV_CAN.forEach((q,i)=>{try{addRiver(W(q),6,{dep:1.4,name:i?'El canal del Padenna':'El canal de la ciudad'});}catch(e){}});
  // --- caminos y calles
  for(const k in RV_ROUTES)praRoad(B,I,RV_ROUTES[k].slice(0,-1).concat([S[k]]),5);
  for(const s of RV_STREETS)praRoad(B,I,s,4.5);
  // --- puentes de tablas donde las calles cruzan el agua
  const bridge=(cx,cz,len,ry)=>{const y=3.1;B.bx('wood',X(cx),y,Z(cz),5,0.3,len,ry);addPlat(X(cx),Z(cz),5,len,ry,y+0.15);for(const s of[-1,1])B.bx('wood',X(cx+Math.cos(ry)*s*2.4),y+0.6,Z(cz-Math.sin(ry)*s*2.4),0.12,0.9,len,ry);
    for(const s of[-1,1])for(const t of[-1,1])B.cy('pile',X(cx+Math.cos(ry)*s*2.2+Math.sin(ry)*t*len*0.3),0,Z(cz-Math.sin(ry)*s*2.2+Math.cos(ry)*t*len*0.3),0.18,3.4);};
  bridge(-170,30,12,0);bridge(-170,-75,12,0);bridge(-120,-25,10,Math.PI/2);bridge(-230,-25,10,Math.PI/2);bridge(-40,30,16,Math.PI/2);bridge(-172,110,12,Math.PI/2);
  // --- la muralla con sus puertas; la Porta Aurea de Claudio, de mármol, con dos arcos y dos torres redondas
  try{ostWalls(B,I,RV_WALL,Object.values(RV_G).map(g=>({x:g[0],z:g[1]})));}catch(e){RV80.err='muralla: '+String(e.message||e).slice(0,60);}
  for(let x=-270;x<=-70;x+=6){ostOcc(x,-110,6,6);ostOcc(x,70,6,6);}for(let z=-110;z<=70;z+=6){ostOcc(-270,z,6,6);ostOcc(-70,z,6,6);}
  {const[gx,gz]=RV_G.aur,y=G(gx-3,gz);for(const s of[-1,1]){B.cy('stuc',X(gx-1),y+5.5,Z(gz+s*10),4,11);B.co('rtile',X(gx-1),y+12,Z(gz+s*10),4.3,2);addCirc(X(gx-1),Z(gz+s*10),4);}
   const fx=gx-4.6;B.bx('pmarb',X(fx),y+5,Z(gz),1.4,10,15);for(const z of[-5.5,0,5.5])B.bx('pmarb',X(fx-0.8),y+3.6,Z(gz+z),0.6,7.2,1.2);B.bx('pmarb',X(fx-0.9),y+8.6,Z(gz),0.8,1.6,15.6);
   for(const z of[-2.75,2.75])B.bx('coal',X(fx-0.72),y+2.6,Z(gz+z),0.05,5.2,3.6);B.bx('trav',X(fx-1.32),y+8.6,Z(gz),0.05,1,10);
   footprints.push({x:X(fx),z:Z(gz),w:2,d:16,a:0,noFlat:true});}
  // --- el foro, con su templo, pórticos de madera y la cisterna con el brocal
  {const[fx,fz,hx,hz]=C.fo,y=G(fx,fz);B.bx('trav',X(fx),y+0.06,Z(fz),hx*2,0.12,hz*2);
   try{romanTemple({x:X(fx),z:Z(fz-hz+9),rot:0,W:12,L:18,pod:2.6,colD:0.75,colH:7,nW:4,deep:2,name:'Templo del foro de Rávena'});}catch(e){RV80.err='templo: '+String(e.message||e).slice(0,60);}
   for(const s of[-1,1]){B.bx('rtile',X(fx+s*(hx-3)),y+4.2,Z(fz+4),6.4,0.3,hz*2-10);for(let k=0;k<6;k++)B.cy('wood',X(fx+s*(hx-5.6)),y+2.05,Z(fz-hz+8+k*(hz*2-12)/5),0.22,4.1);addSeg(X(fx+s*hx),Z(fz-hz+6),X(fx+s*hx),Z(fz+hz),0.4);}
   ostOcc(fx,fz,hx*2+6,hz*2+6);}
  {const[cx,cz]=C.cis,y=G(cx,cz);B.bx('trav',X(cx),y+0.2,Z(cz),7,0.4,5);B.cy('trav',X(cx),y+0.8,Z(cz),0.8,0.9);for(const s of[-1,1])B.cy('wood',X(cx+s*1.2),y+1.8,Z(cz),0.1,2.6);B.bx('wood',X(cx),y+3.1,Z(cz),2.8,0.15,0.15);B.cy('wood',X(cx),y+2.9,Z(cz),0.25,0.3);B.bx('rope',X(cx),y+2.1,Z(cz),0.04,1.6,0.04);
   addBox(X(cx),Z(cz),2,2,0);ostOcc(cx,cz,9,7);}
  // --- el aguador: una barca cargada de ánforas de agua dulce, amarrada en el canal
  {const[wx,wz]=C.water;B.bx('wood',X(wx),1.2,Z(wz),5.4,0.5,1.6);B.bx('coal',X(wx),1.46,Z(wz),4.8,0.05,1.1);for(let k=0;k<6;k++){const ax=wx-2+k*0.8;B.cy('terr',X(ax),1.85,Z(wz+(k%2?0.3:-0.3)),0.22,0.7);B.cy('terr',X(ax),2.3,Z(wz+(k%2?0.3:-0.3)),0.07,0.3);}
   B.cy('pile',X(wx+3.2),1.2,Z(wz+1.2),0.12,2.4);}
  // --- las casas: de madera, en lotes entre calles y canales; las que tocan el agua, sobre pilotes
  {for(let gx=-262;gx<-76;gx+=13)for(let gz=-102;gz<64;gz+=12){for(let t=0;t<2;t++){const w=7+rnd()*4,d=6+rnd()*3,lx=gx+rnd()*4,lz=gz+rnd()*3;
      if(!ostFree(lx,lz,w+2,d+2,1)||ostRoadD(lx,lz)<Math.max(w,d)/2+1.6)continue;const cd=rvCanD(lx,lz);if(cd<Math.max(w,d)/2+0.8)continue;
      const piles=cd<Math.max(w,d)/2+5;rvHouse(B,I,lx,lz,w,d,rnd()<0.3?2:1,piles);ostOcc(lx,lz,w+1,d+1);break;}}}
  // casas sobre pilotes también fuera de la muralla, junto a la Fosa
  for(let k=0;k<10;k++){const lz=-300+k*22,lx=-56-(k%2)*4;if(Math.abs(lz+110)<14||ostRoadD(lx,lz)<6)continue;rvHouse(B,I,lx,lz,7,6,1,true);ostOcc(lx,lz,8,7);}
  // --- la posada (Marcial), fuera de la puerta
  try{natInn(X(C.inn[0]),Z(C.inn[1]),0,true);}catch(e){}
  // --- el depósito de troncos de alerce (Vitruvio II 9, 16) junto a la Fosa, y una balsa de troncos en el agua
  {const[tx,tz]=C.timber;for(let r=0;r<4;r++)for(let k=0;k<6-r;k++){const y=G(tx,tz)+0.5+r*0.9;B.bx('larch',X(tx+r*0.45+k*0.95-2),y,Z(tz),0.9,0.9,11);}
   for(let r=0;r<3;r++)for(let k=0;k<5-r;k++){const y=G(tx,tz+16)+0.5+r*0.9;B.bx('larch',X(tx+r*0.45+k*0.95-2),y,Z(tz+16),0.9,0.9,11);}
   addBox(X(tx),Z(tz+8),7,28,0);for(let k=0;k<7;k++)B.bx('larch',X(-34),0.55,Z(tz-20+k*1.02),0.95,0.6,14,Math.PI/2);B.bx('wood',X(-34),0.95,Z(tz-17),0.3,0.3,7);}
  // --- Classe: la dársena, las atarazanas, los barcos, la cordelería, el canal de salida, las escolleras y el faro
  {const[bx,bz]=RV_BAS.c;
   // las atarazanas: cobertizos largos con el suelo en rampa hacia el agua, uno con un casco a medio hacer
   for(let k=0;k<6;k++){const sz=bz-40+k*16,sx=C.sheds[0];for(const s of[-1,1])for(let t=0;t<5;t++)B.cy('wood',X(sx-14+t*6),G(sx-14+t*6,sz+s*6.5)+2.5,Z(sz+s*6.5),0.3,5);
     B.bx('rtile',X(sx-2),6,Z(sz+3.5),28,0.25,7.6,0,0.38);B.bx('rtile',X(sx-2),6,Z(sz-3.5),28,0.25,7.6,0,-0.38);B.bx('wood',X(sx-2),1.4,Z(sz),30,0.25,2,0,0);
     if(k%2===0){B.bx('wood',X(sx-4),2.4,Z(sz),20,1.6,3.6);B.bx('coal',X(sx-4),3.25,Z(sz),18,0.06,2.8);if(k===2)for(let r=0;r<8;r++)B.bx('wood',X(sx-12+r*2.4),3.4,Z(sz),0.18,1.8,4.2);}
     addSeg(X(sx-16),Z(sz+7),X(sx+12),Z(sz+7),0.4);}
   // los barcos de la flota en la dársena
   for(const[lx,lz,a]of[[70,232,Math.PI/2],[110,260,Math.PI/2+0.2],[130,232,-Math.PI/2],[90,278,Math.PI/2-0.15]]){try{if(makeShip(X(lx),Z(lz),a))RV80.ships++;}catch(e){}}
   // muelle de piedra en la orilla norte
   B.bx('trav',X(bx+10),1.4,Z(bz-RV_BAS.rz+2),90,1.4,6);addPlat(X(bx+10),Z(bz-RV_BAS.rz+2),90,6,0,2.1);for(let k=0;k<8;k++)B.cy('trav',X(bx-30+k*12),2.5,Z(bz-RV_BAS.rz+4.4),0.3,0.8);
   // la cordelería: un cobertizo larguísimo y estrecho
   {const[rx,rz]=C.rope,y=G(rx,rz);for(let k=0;k<12;k++)for(const s of[-1,1])B.cy('wood',X(rx-33+k*6),y+1.5,Z(rz+s*2.6),0.16,3);B.bx('hay',X(rx),y+3.2,Z(rz),72,0.3,6.4);
    for(let k=0;k<4;k++)B.bx('rope',X(rx),y+1+k*0.25,Z(rz-1+k*0.6),68,0.06,0.06);for(const s of[-1,1])B.bx('wood',X(rx+s*35),y+1.1,Z(rz),0.6,2.2,4);addBox(X(rx),Z(rz),72,6,0);}
   // las escolleras del canal de salida y el faro en la punta de la del norte
   for(const s of[-1,1]){const z=250+s*20;B.bx('trav',X(rvCoast(z)+20),0.9,Z(z),60,1.8,6);addPlat(X(rvCoast(z)+20),Z(z),60,6,0,1.8);}
   {const[px,pz]=C.pharos,y=1.8;B.bx('trav',X(px),y+5,Z(pz),11,10,11);B.bx('trav',X(px),y+13,Z(pz),8,6,8);B.cy('trav',X(px),y+19,Z(pz),2.8,6);B.cy('fire',X(px),y+22.6,Z(pz),1.4,1.2);
    for(const s of[-1,1])B.bx('coal',X(px+s*5.52),y+2,Z(pz),0.05,3,1.4);addBox(X(px),Z(pz),11,11,0);}}
  // --- el cuartel de los marineros
  try{rCastra(I,C.castra[0],C.castra[1],70,52,'Cuartel de la flota de Rávena');}catch(e){RV80.err='cuartel: '+String(e.message||e).slice(0,60);}ostOcc(C.castra[0],C.castra[1],74,56);
  // --- las tumbas de los marineros, junto a la Vía Popilia: lápidas con un barco grabado
  {const[nx,nz]=C.necro;for(let k=0;k<16;k++){const s=k%2?1:-1,lz=nz-60+Math.floor(k/2)*15,lx=nx+s*(9+rnd()*3),gy=G(lx,lz);
     if(k%4===0){try{ostTomb(B,I,lx,lz,k%3,-s);}catch(e){}continue;}
     const fz=-s,ry=s>0?-Math.PI/2:Math.PI/2;B.bx('trav',X(lx),gy+1,Z(lz),0.35,2,1.1,0);B.bx('trav',X(lx),gy+2.15,Z(lz),0.4,0.3,1.3,0);
     B.bx('coal',X(lx-s*0.19),gy+1.25,Z(lz),0.02,0.22,0.8);B.bx('coal',X(lx-s*0.19),gy+1.45,Z(lz+0.05),0.02,0.35,0.04);B.bx('coal',X(lx-s*0.19),gy+1.75,Z(lz),0.02,0.06,0.9);addBox(X(lx),Z(lz),0.6,1.2,0);}}
  // --- huertos de espárragos (Plinio XIX 54), con zanjas y un cercado de cañas
  {const[ax,az]=C.aspar;for(let r=0;r<10;r++){const z=az-40+r*8,y=G(ax,z);B.bx('aspa',X(ax),y+0.25,Z(z),70,0.5,2.2);B.bx('coal',X(ax),y-0.02,Z(z+4),70,0.06,0.7);}
   for(let k=0;k<30;k++){const t=k/30*4;let x,z;if(t<1){x=ax-36+72*t;z=az-46;}else if(t<2){x=ax+36;z=az-46+92*(t-1);}else if(t<3){x=ax+36-72*(t-2);z=az+46;}else{x=ax-36;z=az+46-92*(t-3);}B.cy('reed',X(x),G(x,z)+0.7,Z(z),0.06,1.4);}
   {const hx=ax+44,hz=az-30,y=G(hx,hz);B.bx('timb',X(hx),y+1.3,Z(hz),5,2.6,4);B.bx('hay',X(hx),y+3,Z(hz),5.8,0.8,4.8);addBox(X(hx),Z(hz),5,4,0);}}
  // --- las dunas y el pinar, al norte de la dársena
  {let k=0;for(let i=0;i<1400&&k<220;i++){const lz=-540+rnd()*720,lx=rvCoast(lz)-20-rnd()*110;if(lx<20)continue;if(rvCanD(lx,lz)<8||ostRoadD(lx,lz)<6)continue;if(rvQ(lx,lz,RV_BAS)<1.25)continue;
     const gy=G(lx,lz),s=0.85+rnd()*0.5;B.cy('bark',X(lx),gy+3.5*s,Z(lz),0.3*s,7*s);pines.push([SPH,ostM(X(lx),gy+7.6*s,Z(lz),(3+rnd())*s,1.2*s,(3+rnd())*s)]);addCirc(X(lx),Z(lz),0.4);k++;}}
  // --- cañas en la laguna del norte, con barcas
  {const L=RV_LAG;for(let k=0;k<150;k++){const a=rnd()*TAU,qq=0.95+rnd()*0.12,lx=L.c[0]+Math.cos(a)*L.rx*qq,lz=L.c[1]+Math.sin(a)*L.rz*qq;if(Math.abs(lx+170)<8)continue;const gy=Math.max(-0.2,G(lx,lz));for(let j=0;j<3;j++)B.bx('reed',X(lx+rnd()*1.5),gy+0.9,Z(lz+rnd()*1.5),0.08,1.8+rnd(),0.08);}
   for(let k=0;k<4;k++){const lx=L.c[0]-60+k*36,lz=L.c[1]+(k%2?14:-12);B.bx('wood',X(lx),0.15,Z(lz),1.4,0.4,5,k);B.bx('coal',X(lx),0.37,Z(lz),1,0.05,4.4,k);}}
  if(pines.length){const m=new THREE.Mesh(mergeGeos(pines),lam('#3f5a30'));m.castShadow=true;m.receiveShadow=true;m.userData.ost80=1;scene.add(m);OST80.mesh++;}
  B.flush();RV80.mesh=OST80.mesh-c0.mesh;OST80.mesh=c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;
  rv80Steles(I);}

function rv80Steles(I){const C=RV_C;
  rvSt(I,'ravenna_agua','Una ciudad sobre el agua','RAVENNA','Estrabón cuenta que Rávena, la ciudad más grande de las marismas, está hecha toda de madera y atravesada por el agua: se va de un sitio a otro por puentes y en barca. Con la marea entra el mar en los canales y se lleva la suciedad, y por eso, aunque esté entre lagunas, el aire es sano.',-300,22,I,R_(['Estrabón V 1, 7'],[]));
  rvSt(I,'rav_porta','La Porta Aurea','PORTA AVREA','El emperador Claudio dedicó esta puerta de mármol en el año 43, con dos arcos entre dos torres. Su inscripción da su nombre y sus títulos. Por ella sale el camino hacia Ariminum.',RV_G.aur[0]-14,RV_G.aur[1]+16,I,R_(['CIL XI 6 y 7'],[],['La forma exacta de la puerta es supuesta.']));
  rvSt(I,'rav_foro','El foro','FORVM','En el foro de esta ciudad pequeña hay un templo, pórticos de madera para el mercado y una cisterna. Aquí se reúnen los magistrados de la ciudad, se juzgan pleitos y se cierran los negocios de la madera, el vino y el pescado.',C.fo[0]+24,C.fo[1]+18,I,R_([],[],['El foro y su templo son supuestos.']));
  rvSt(I,'rav_cisterna','Más cara el agua que el vino','CISTERNA','En Rávena el agua de los pozos es salobre, y el agua dulce se recoge de la lluvia en cisternas o se trae en barca. El poeta Marcial bromeará con que aquí prefiere tener una cisterna que una viña, porque el agua se vende más cara. Y se quejará de un posadero que le vendió vino puro cuando él había pedido agua para mezclar. Dentro de unos treinta años, el emperador Trajano traerá por fin el agua con un acueducto.',C.cis[0]+8,C.cis[1]+6,I,R_(['Marcial III 56-57'],[]));
  rvSt(I,'ravenna_flota','La flota del Adriático','CLASSIS RAVENNAS','Augusto repartió la flota de guerra de Italia en dos puertos: Miseno, junto a Neápolis, vigila el mar de abajo, y Rávena el de arriba. Desde aquí, sus barcos patrullan el Adriático hasta Dalmacia y Grecia y llevan a los gobernadores y a los correos del emperador.',C.sheds[0]-26,C.sheds[1]-56,I,R_(['Suetonio, Augusto 49','Tácito, Anales IV 5'],[]));
  rvSt(I,'rav_classe','El puerto de Classe','CLASSIS','El puerto de la flota está en una dársena unida al mar por un canal, a unos kilómetros de la ciudad: por eso el barrio se llama Classe, «la flota». La Fosa Augusta lo une con el Po.',C.rope[0]-46,C.rope[1]-18,I,R_(['Plinio III 119'],['A. Augenti (ed.), Classe (2011)']));
  rvSt(I,'rav_atarazanas','Las atarazanas','NAVALIA','En estos cobertizos largos, con el suelo en rampa hacia el agua, se sacan los barcos para secarlos, calafatearlos y repararlos durante el invierno, cuando no se navega. También se construyen naves nuevas: aquí trabajan carpinteros de ribera, calafates y herreros.',C.sheds[0]-20,C.sheds[1]+56,I,R_([],['A. Augenti (ed.), Classe (2011)'],['La forma de las atarazanas es supuesta.']));
  rvSt(I,'rav_marineros','Los marineros de la flota','CLASSIARII','Los marineros de la flota no suelen ser ciudadanos romanos: muchos vienen de Dalmacia, de Panonia o de Egipto. Sirven veintiséis años, y al licenciarse reciben la ciudadanía romana, para ellos y sus hijos, en una tablilla de bronce que guardan como un tesoro.',C.castra[0]+44,C.castra[1]-30,I,R_([],['A. Augenti (ed.), Classe (2011)']));
  rvSt(I,'rav_tumbas','Barcos en las lápidas','DIS MANIBVS','En las lápidas de los marineros se graba a menudo un barco, el nombre de la nave en la que sirvieron (la Concordia, la Minerva, el Neptuno...), sus años de servicio y quién les puso la lápida: un compañero, una esposa, un hijo.',C.necro[0]+16,C.necro[1]-70,I,R_([],['Lápidas de marineros del Museo Nacional de Rávena']));
  rvSt(I,'rav_faro','El faro','PHARVS','Plinio cuenta que a la entrada del puerto de Rávena hay un faro, como el de Alejandría y el de Ostia. Avisa de un peligro: de lejos, su fuego encendido parece una estrella, y un piloto despistado puede confundirse.',C.pharos[0]-20,C.pharos[1]-12,I,R_(['Plinio XXXVI 83'],[],['No se sabe cómo era el faro de Rávena.']));
  rvSt(I,'rav_fossa','La Fosa Augusta','FOSSA AVGVSTA','Augusto mandó abrir este canal para unir el Po con Rávena y con el puerto. Por él bajan las barcas de la llanura con trigo, vino y madera, y llegan hasta la flota sin salir al mar abierto.',-52,-210,I,R_(['Plinio III 119'],[]));
  rvSt(I,'rav_alerce','La madera del norte','LARIX','Vitruvio dice que el alerce de los Alpes se baja por el Po y se vende en Rávena y en las ciudades de la costa. Es una madera tan llena de resina que casi no arde y no se pudre en el agua, perfecta para pilotes y barcos.',C.timber[0]+14,C.timber[1]+8,I,R_(['Vitruvio II 9, 16'],[]));
  rvSt(I,'rav_esparragos','Los espárragos de Rávena','ASPARAGVS','Plinio cuenta que en Rávena crecen unos espárragos tan gordos que tres pesan una libra. Se cultivan en estos huertos de tierra arenosa, entre las zanjas que sacan el agua.',C.aspar[0]+40,C.aspar[1]+52,I,R_(['Plinio XIX 54'],[]));
  rvSt(I,'rav_vespasiano','La flota y el año de los cuatro emperadores','ANNO LXIX','En el año 69, cuando Roma tuvo cuatro emperadores, la flota de Rávena se pasó al bando de Vespasiano, el padre del actual emperador Tito. Tácito lo contará en sus Historias. Desde entonces, la flota se precia de haber ayudado a la nueva dinastía.',C.castra[0]-44,C.castra[1]+10,I,R_(['Tácito, Historias III 12'],[]));
  rvSt(I,'rav_vides','Vides que viven poco','VINEAE','Estrabón se asombra de que en estas marismas las vides crezcan deprisa y den mucho fruto, pero se mueren a los cuatro o cinco años. Aun así, el vino es abundante y barato, y por eso el agua dulce parece un lujo.',C.aspar[0]-10,C.aspar[1]-56,I,R_(['Estrabón V 1, 7'],[]));}

// ---------------------------------------------------------------- cuatro personajes inventados (el marinero de 109 ya estaba)
const RV_NPC={
 car:{at:['rav_atarazanas'],dx:4,dz:3,ic:'🪚',name:'Dasio, carpintero de ribera',sub:'ajusta una cuaderna',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#3a2a1c',beard:true},
  hi:'«Primero se monta el casco, tabla a tabla, encajadas con espigas. Luego se meten dentro las cuadernas. Al revés que en otros sitios».',
  t:[['¿De dónde eres?','De Dalmacia, al otro lado del mar. Allí aprendí el oficio de mi padre. Aquí trabajo para la flota: en invierno hay mucho que reparar, porque los barcos pasan los meses malos en las atarazanas.'],
     ['¿Qué madera usáis?','Roble para la quilla y las cuadernas, pino y abeto para las tablas, y alerce para lo que va siempre en el agua. Para tapar las juntas, estopa y pez. Un barco bien calafateado aguanta veinte años.']],src:'A. Augenti (ed.), Classe (2011). Nombre inventado (Dasio es un nombre dálmata).'},
 mar:{at:['rav_marineros'],dx:-4,dz:3,ic:'⚓',name:'Batón, marinero',sub:'escribe una carta a su familia',look:{short:true,noHimation:true,chiton:'#8a9aaa',hair:'#2a1e14'},
  hi:'«Le escribo a mi madre, en Panonia. Le digo que como bien y que no se preocupe».',
  t:[['¿Cuánto tiempo sirves?','Veintiséis años. Llevo once. Cuando me licencie seré ciudadano romano, y mis hijos también. Me darán una tablilla de bronce que lo dice, y quizá unas tierras. Mientras, remo, izo velas y aprendo a nadar mejor.'],
     ['¿Qué hacéis en la flota?','Sobre todo, navegar: llevar a los gobernadores a sus provincias, el correo del emperador, perseguir piratas en Dalmacia. En invierno, cuando no se navega, reparamos los barcos y hacemos guardia en el puerto.']],src:'Escena verosímil; nombre inventado (Batón es un nombre panonio).'},
 agu:{at:['rav_cisterna'],dx:4,dz:-3,ic:'💧',name:'Félix, aguador',sub:'vende agua dulce desde su barca',look:{short:true,noHimation:true,chiton:'#a89a80',hair:'#5a4632'},
  hi:'«¡Agua dulce, agua de lluvia limpia! Más barata que la de la posada, y más honrada».',
  t:[['¿Por qué se vende el agua?','Porque aquí los pozos dan agua salada o salobre: estamos casi en el mar. El agua buena se recoge de los tejados en cisternas, o se trae de tierra adentro en barca. Yo la vendo por ánforas a quien no tiene cisterna.'],
     ['¿Es verdad que el vino es más barato?','A veces, sí. El vino sobra en esta tierra y el agua falta. Un poeta se quejó de que un posadero le cobró más por el agua que por el vino. Yo no hago eso: mi agua cuesta lo que cuesta.']],src:'Marcial III 56-57; Estrabón V 1, 7. Nombre inventado.'},
 hor:{at:['rav_esparragos'],dx:-4,dz:-3,ic:'🌱',name:'Prima, hortelana',sub:'corta espárragos',look:{female:true,chiton:'#b8a888',himation:'#6a5a3a',hair:'#3a2618',veil:true},
  hi:'«Estos van a Roma: los cocineros de los ricos los pagan bien».',
  t:[['¿Por qué crecen tan gordos aquí?','La tierra es arenosa, se calienta pronto en primavera y el agua está cerca. Los abonamos con estiércol y los cubrimos para que salgan blancos y tiernos. Plinio dice que tres pesan una libra, y no exagera mucho.'],
     ['¿Cómo llegan a Roma?','En barca por la Fosa y luego en barco, o por el camino si hace falta deprisa. Los atamos en manojos y los mojamos para que no se sequen. En Roma se comen con aceite y sal, o en tortilla.']],src:'Plinio XIX 54 y 145-151; Columela XI 3. Nombre inventado.'}};
const RV_P={};
QJ.h.rv=function(arg){const D=RV_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['rv80',()=>{if(!RV80.on||!qjRO()||HJ_OFF)return;for(const k in RV_NPC){const D=RV_NPC[k];if(RV_P[k])continue;RV_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:rv:'+k,D.name,D.sub);if(RV_P[k])RV80.npc++;}}]);

function rv80Report(){if(!RV80.on)return 'Rávena del 80: apagada (?rv80=0)';if(MODE!=='roma')return 'Rávena del 80: solo en el modo Roma';
  return 'Rávena del 80: '+(RV80.built?'construida':'sin construir')+' · '+RV80.lots+' casas · '+RV80.ships+' barcos · '+RV80.steles+' estelas · '+RV80.npc+'/4 personajes · '+RV80.mesh+' mallas'+(RV80.err?' · error: '+RV80.err:'');}
