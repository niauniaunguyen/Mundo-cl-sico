// ============================================================ LAS HORCAS CAUDINAS EN EL AÑO 80 d.C. (21/12)  ·  ?cau80=0 vuelve al mapa anterior
// Las Horcas Caudinas son un destino de naturaleza (093): el robledal (123), la fauna (124), los oficios (132), el yugo, el altar, la
// posada, el miliario y unas tumbas; encima (317) otro yugo. Se conserva lo de 093 y se rehace el resto:
//  · el relieve que describe Livio: un llano con hierba y agua, cerrado por montes boscosos, con dos pasos estrechos: el de poniente
//    (hacia Capua y la Campania) y el del norte (hacia Beneventum y el Samnio);
//  · la Vía Apia empedrada que lo cruza, con sus miliarios; Caudium, el pueblo del camino, con su posta, su templo, su fuente y sus
//    tumbas; la villa de Cocceyo en la ladera, donde se alojó Horacio;
//  · los olivos del monte Taburno, los campos de trigo y una era, el arroyo que muere en un cañaveral y un viejo fortín samnita.
// Licencias: las distancias, reducidas; el pueblo de Caudium, más cerca del valle; los dos pasos se dibujan con la idea de Livio,
//   aunque el lugar exacto se discute.
// Fuentes: Livio IX 1-15; Apiano, Samnítica 4; Horacio, Sátiras I 5, 45-76; Virgilio, Geórgicas II 38 y Eneida XII 715;
//   Suetonio, Augusto 49; Estrabón V 4, 10 y VI 3, 7.
const CAU80={on:!/[?&]cau80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null,cache:{}};
const CAU_C={vc:[-4,-170,40,58],vi:[150,-225,22,16],fa:[-60,150,14,12],th:[-20,128,9,9],mz:[-205,62],ft:[-150,-315]};
const CAU_APPIA=[[-550,128],[-500,70],[-460,0],[-400,8],[-317,30],[-235,20],[-120,-10],[-20,-90],[12,-245],[20,-330],[30,-430],[38,-550]];
const CAU_GORGES=[{p:[[-235,20],[-317,30],[-400,8],[-460,0]],h:[null,9,12,14]},{p:[[-460,0],[-500,70],[-550,128]],h:[14,20,'e']},
  {p:[[-460,0],[-500,-70],[-550,-128]],h:[14,20,'e']},{p:[[12,-245],[20,-330],[30,-430],[38,-550]],h:[null,16,22,'e']}];
const CAU_STREAM=[[230,120],[150,70],[60,92],[-30,70],[-110,62],[-180,58]];
const CAU_ROUTES={samnium:[[-20,-90],[12,-245],[20,-330],[30,-430],[38,-550]],capua:[[-235,20],[-317,30],[-400,8],[-460,0],[-500,70],[-550,128]],
  campania:[[-235,20],[-317,30],[-400,8],[-460,0],[-500,-70],[-550,-128]]};
function cauInit(){if(!CAU80.I)CAU80.I=ISLANDS.find(i=>i.id==='caudium');return CAU80.I;}
function cauPlain(lx,lz){return 11+0.018*lx+1.4*(fbm(lx*0.012+2.3,lz*0.012-1.1)-0.5);}
function cauE(lx,lz){return Math.hypot((lx+10)/245,(lz+10)/235);}
// el relieve del llano y los montes, sin los pasos
function cauBase(lx,lz){const e=cauE(lx,lz),p=cauPlain(lx,lz);let v=p;
  if(e>0.96){const ridge=78+80*fbm(lx*0.006+3.1,lz*0.006+7.3);v=lerp(p,ridge,tibSS(Math.min(1,(e-0.96)/0.4)));}
  const dm=Math.hypot(lx-CAU_C.mz[0],lz-CAU_C.mz[1]);if(dm<34)v=lerp(p-1.6,v,tibSS(Math.max(0,(dm-14)/20)));   // el cañaveral donde muere el arroyo
  for(const k of['vc','vi','fa','th']){const[cx,cz,hx,hz]=CAU_C[k],d=tibRR(lx,lz,cx,cz,hx,hz,4);if(d<18){const c=k==='vi'?cauBaseRaw(cx,cz):cauPlain(cx,cz);v=lerp(c,v,tibSS(Math.max(0,d)/18));}}
  return v;}
function cauBaseRaw(lx,lz){const e=cauE(lx,lz),p=cauPlain(lx,lz);return e>0.96?lerp(p,78+80*fbm(lx*0.006+3.1,lz*0.006+7.3),tibSS(Math.min(1,(e-0.96)/0.4))):p;}
// los pasos: un suelo estrecho y paredes empinadas
function cauGorge(lx,lz,v,edge){for(const G of CAU_GORGES){const P=G.p;let best=1e9,fh=0;
    for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],t=paeSegT(lx,lz,a,b),d=Math.hypot(lx-a[0]-(b[0]-a[0])*t,lz-a[1]-(b[1]-a[1])*t);
      if(d<best){best=d;const ha=G.h[i]===null?cauPlain(a[0],a[1]):G.h[i]==='e'?edge(a):G.h[i],hb=G.h[i+1]===null?cauPlain(b[0],b[1]):G.h[i+1]==='e'?edge(b):G.h[i+1];fh=lerp(ha,hb,t);}}
    if(best<10)v=fh;else v=Math.min(v,fh+(best-10)*1.25);}
  return v;}
if(CAU80.on){const f=sqm0;SQM['caudium']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='caudium'||MODE!=='roma')return r;const I=cauInit();if(!I)return r;const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));
  if(m>=550)return r;const edge=p=>{const key=p[0]+','+p[1];let c=CAU80.cache[key];if(c===undefined)c=CAU80.cache[key]=f(k,I.x+p[0],I.z+p[1],h);return c;};
  let v=cauBase(lx,lz);if(m>490)v=lerp(v,r,tibSS((m-490)/60));return cauGorge(lx,lz,v,edge);};}
function cauShape(lx,lz){const I=cauInit();return I?terrainH(I.x+lx,I.z+lz):0;}
// la llegada a la altura del paso; el «extra» de 093 se envuelve para reservar sitio antes de plantar el robledal
if(CAU80.on){const f=defineSimple;defineSimple=function(I,o){const r=f.apply(this,arguments);try{if(I.id==='caudium'&&MODE==='roma'){
  const a=I.arrive;if(a){const lx=a.x-I.x,lz=a.z-I.z;a.h=cauGorge(lx,lz,cauBase(lx,lz),p=>cauPlain(p[0],p[1]));}}}catch(e){CAU80.err='def: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!CAU80.on||!I||I.id!=='caudium'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in CAU_ROUTES){const q=CAU_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
if(CAU80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.caudium){const o=SIMPLE_RO.caudium,ex=o.extra;o.extra=function(I){if(MODE!=='roma'||!I||I.id!=='caudium')return ex?ex.apply(this,arguments):undefined;
  const R=[],rs=(x,z,w,d)=>R.push({x:I.x+x,z:I.z+z,w,d,a:0,reserve:true,noFlat:true});
  for(const k of['vc','vi','fa','th']){const[cx,cz,hx,hz]=CAU_C[k];rs(cx,cz,hx*2+12,hz*2+12);}
  rs(CAU_C.mz[0],CAU_C.mz[1],60,50);rs(240,-40,110,230);rs(-40,150,160,80);rs(CAU_C.ft[0],CAU_C.ft[1],60,60);
  for(let i=0;i<CAU_APPIA.length-1;i++){const a=CAU_APPIA[i],b=CAU_APPIA[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<L;t+=8)rs(lerp(a[0],b[0],t/L),lerp(a[1],b[1],t/L),12,12);}
  for(let i=0;i<CAU_STREAM.length-1;i++){const a=CAU_STREAM[i],b=CAU_STREAM[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<L;t+=8)rs(lerp(a[0],b[0],t/L),lerp(a[1],b[1],t/L),14,14);}
  const n0=footprints.length;footprints.push(...R);try{if(ex)ex.apply(this,arguments);}finally{footprints.splice(n0,R.length);}
  try{cau80(I);}catch(e){CAU80.err='mapa: '+String(e.message||e).slice(0,80);}};}
// el yugo de 317 repetía el de 093: se queda solo uno
if(CAU80.on&&typeof MF!=='undefined'&&MF.caudium)MF.caudium.build=function(){};
Object.assign(OSTC,{olv:'#6c7a4a',bark:OSTC.bark||'#5a4632',reed:OSTC.reed||'#9a9a5a',poly:OSTC.poly||'#a8a396',field:OSTC.field||'#b9a865',straw:'#d8c27a',rock:'#8f8a80',oak:'#4e6a34',holm:'#3c5530',canvas:OSTC.canvas||'#cfc2a4'});

function cauSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);CAU80.steles++;}catch(e){CAU80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function cauOlive(B,x,z,s){const y=terrainH(x,z);B.cy('bark',x,y+0.8*s,z,0.22*s,1.6*s);B.cy('olv',x,y+2.1*s,z,1.5*s,1.1*s);B.co('olv',x,y+3.1*s,z,1.2*s,1*s);addCirc(x,z,0.3);}

function cau80(I){if(!CAU80.on||CAU80.built||!I||I.id!=='caudium'||MODE!=='roma')return;CAU80.built=true;CAU80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,C=CAU_C,G=(lx,lz)=>terrainH(X(lx),Z(lz)),m0=OST80.mesh,c0={ins:OST80.ins,dom:OST80.dom,tombs:OST80.tombs};
  let seed=474080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={samnium:[38,-550],capua:[-550,128],campania:[-550,-128]};try{const E=edgeSlots('caudium');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  if(I.arrive)ostOcc(I.arrive.x-I.x,I.arrive.z-I.z,30,30);
  for(const p of I.pads)if(p.r>=20)ostOcc(p.x-I.x,p.z-I.z,p.r*1.4,p.r*1.4);
  // --- la Vía Apia, empedrada, con los ramales a Capua y a la costa; miliarios
  {const A=CAU_APPIA.slice();A[0]=S.capua;A[A.length-1]=S.samnium;praRoad(B,I,A,5.5);praRoad(B,I,[[-460,0],[-500,-70],S.campania],4.5);
   for(const[lx,lz]of[[-150,4],[-40,-80],[16,-290],[26,-400]])try{natMile(X(lx+5),Z(lz));}catch(e){}}
  // --- el arroyo, que se pierde en un cañaveral
  try{riverRibbon(CAU_STREAM.map(p=>[X(p[0]),Z(p[1])]),6);}catch(e){CAU80.err='arroyo: '+String(e.message||e).slice(0,80);}
  {const[mx,mz]=C.mz,y=G(mx,mz);B.cy('wat',X(mx),cauPlain(mx,mz)-1.25,Z(mz),15,0.1);
   for(let i=0;i<70;i++){const t=rnd()*Math.PI*2,r=12+rnd()*16,lx=mx+Math.cos(t)*r,lz=mz+Math.sin(t)*r,yy=G(lx,lz),hh=1.4+rnd()*1;B.cy('reed',X(lx),yy+hh/2,Z(lz),0.06,hh);}ostOcc(mx,mz,60,50);}
  // --- Caudium: el pueblo del camino
  {const[vx,vz,hx,hz]=C.vc;ostOcc(vx,vz,0,0);
   // la posta (mansio): patio cerrado con establo, abrevadero y mulas
   {const px=vx-26,pz=vz-14,y=cauPlain(vx,vz);for(const[a,b]of[[[-12,-10],[12,-10]],[[12,-10],[12,10]],[[12,10],[3,10]],[[-3,10],[-12,10]],[[-12,10],[-12,-10]]]){const x0=px+a[0],z0=pz+a[1],x1=px+b[0],z1=pz+b[1],L=Math.hypot(x1-x0,z1-z0);
      B.bx('pla',X((x0+x1)/2),y+1.4,Z((z0+z1)/2),Math.abs(x1-x0)||0.7,2.8,Math.abs(z1-z0)||0.7);addSeg(X(x0),Z(z0),X(x1),Z(z1),0.4);}
    B.bx('pla',X(px),y+2.5,Z(pz-7),23,5,5);B.bx('tile',X(px),y+5.2,Z(pz-7),24,0.4,6);B.bx('wood',X(px+7),y+2.2,Z(pz+6),9,0.3,7);B.bx('tile',X(px+7),y+2.6,Z(pz+6),10,0.3,8);
    for(const dx of[3,11])for(const dz of[3,9])B.bx('wood',X(px+dx),y+1.1,Z(pz+dz),0.2,2.2,0.2);
    B.bx('pla',X(px-6),y+0.4,Z(pz+3),5,0.8,1.2);B.bx('wat',X(px-6),y+0.82,Z(pz+3),4.6,0.05,0.9);addBox(X(px),Z(pz-7),23,5,0);addBox(X(px-6),Z(pz+3),5,1.2,0);
    try{donkey(X(px+5),Z(pz+5),0.4);donkey(X(px+9),Z(pz+4),-0.3);donkey(X(px-3),Z(pz+5),1.5);}catch(e){}ostOcc(px,pz,26,22);}
   // un templo pequeño y una fuente
   try{romanTemple({x:X(vx+24),z:Z(vz-30),rot:-Math.PI/2,W:9,L:14,pod:2.2,colD:0.6,colH:5,nW:4,deep:1,name:'Templo de Caudium'});}catch(e){}footprints.push({x:X(vx+24),z:Z(vz-30),r:9});ostOcc(vx+24,vz-30,18,12);
   {const fx=vx+8,fz=vz+8,y=G(fx,fz);B.bx('pla',X(fx),y+0.45,Z(fz),3.4,0.9,2);B.bx('wat',X(fx),y+0.86,Z(fz),2.9,0.08,1.5);B.bx('pla',X(fx),y+1.4,Z(fz-1.1),3.4,2.2,0.3);addBox(X(fx),Z(fz),3.4,2.4,0);ostOcc(fx,fz,5,4);}
   // casas y tabernas a los dos lados del camino
   for(let gx=vx-hx;gx<=vx+hx;gx+=12)for(let gz=vz-hz;gz<=vz+hz;gz+=11){if(rnd()<0.25)continue;const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=8+rnd()*4,d=7+rnd()*4;
     if(!ostFree(lx,lz,w,d,2))continue;let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4||ostRoadD(lx,lz)>22)continue;
     if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
     if(rnd()<0.3)ostDomus(B,I,lx,lz,w+2,d+2,ostRoadD(lx,lz)<7);else ostInsula(B,I,lx,lz,w,d,1,ostRoadD(lx,lz)<7,false);ostOcc(lx,lz,w,d);CAU80.lots++;}
   // tumbas a la entrada del pueblo, a los lados de la calzada
   for(const t of[0.55,0.7,0.85])for(const sg of[-1,1]){const lx=-120+100*t+0.62*9*sg,lz=-10-80*t+0.78*9*sg;if(ostFree(lx,lz,6,6,1))ostTomb(B,I,lx,lz,Math.round(t*10+sg)%3,sg);}}
  // --- la villa de Cocceyo, en la ladera sobre el pueblo
  {const[vx,vz,hx,hz]=C.vi,y=G(vx,vz);ostDomus(B,I,vx,vz,hx*2-6,hz*2-6,false);ostOcc(vx,vz,hx*2,hz*2);
   for(let i=0;i<6;i++)try{addColumn(X(vx-hx+5+i*(hx*2-10)/5),y,Z(vz+hz-1.5),0.28,4.2,0,'doric');}catch(e){}B.bx('tile',X(vx),y+4.4,Z(vz+hz-0.5),hx*2-6,0.35,3.6);
   for(let i=0;i<10;i++){const lx=vx-hx+3+i*4.2,lz=vz+hz+6;B.co('olv',X(lx),G(lx,lz)+0.7,Z(lz),0.7,1.4);}
   praRoad(B,I,[[vx-hx-2,vz+4],[90,-205],[42,-196]],3);}
  // --- los olivos del Taburno, en las laderas de levante
  for(let gx=170;gx<=300;gx+=9)for(let gz=-150;gz<=80;gz+=9){const lx=gx+(rnd()-0.5)*3,lz=gz+(rnd()-0.5)*3,e=cauE(lx,lz);if(e<0.98||e>1.32||rnd()<0.12)continue;if(!ostFree(lx,lz,3,3,0.5))continue;cauOlive(B,X(lx),Z(lz),0.9+rnd()*0.3);}
  // --- trigo en el llano, una era y la granja
  {const[tx,tz,hr]=C.th,y=G(tx,tz);B.cy('pla',X(tx),y+0.12,Z(tz),hr,0.24);for(let k=0;k<5;k++)B.co('straw',X(tx-4+k*2),y+0.8,Z(tz+hr+2),0.9,1.4);ostOcc(tx,tz,hr*2+2,hr*2+5);
   try{const g=grp(X(tx+2),y,Z(tz),0.5);oxGeo(g,'#8a7a62');}catch(e){}}
  {const[fx,fz]=C.fa;ostDomus(B,I,fx,fz,16,13,false);ostOcc(fx,fz,18,15);for(let k=0;k<3;k++)B.co('straw',X(fx+12),G(fx+12,fz-4+k*4)+1.2,Z(fz-4+k*4),1.6,2.4);}
  ostOcc(-120,150,16,14);
  for(let i=0;i<7;i++){const fx=-150+i*30,fz=120+(i%2)*28;if(!ostFree(fx,fz,26,20,1))continue;const y=G(fx,fz);B.bx(i%3===1?'straw':'field',X(fx),y+0.1,Z(fz),26,0.2,20);ostOcc(fx,fz,26,20);}
  // --- grandes peñas caídas en las paredes de los pasos
  for(const G2 of[CAU_GORGES[0],CAU_GORGES[3]])for(let i=0;i<G2.p.length-1;i++){const a=G2.p[i],b=G2.p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=6;t<L;t+=14){const nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L,s=rnd()<0.5?-1:1,
    lx=lerp(a[0],b[0],t/L)+nx*s*(11+rnd()*3),lz=lerp(a[1],b[1],t/L)+nz*s*(11+rnd()*3),y=G(lx,lz),sz=1.4+rnd()*2;B.bx('rock',X(lx),y+sz*0.3,Z(lz),sz*1.3,sz,sz,rnd()*3,(rnd()-0.5)*0.7);B.bx('rock',X(lx+sz*0.4),y+sz*0.2,Z(lz+sz*0.3),sz*0.8,sz*0.7,sz*0.9,rnd()*3,(rnd()-0.5)*0.9);}}
  // --- robles y encinas en las laderas: «pasos con bosque», dice Livio
  {const gd=(lx,lz)=>{let m=1e9;for(const G2 of CAU_GORGES)m=Math.min(m,paeLineD(lx,lz,G2.p));return m;};let n=0;
   for(let k=0;k<2600&&n<700;k++){const lx=(rnd()-0.5)*1040,lz=(rnd()-0.5)*1040,e=cauE(lx,lz);if(e<1.02||e>1.9)continue;if(lx>160&&lz>-170&&lz<95&&e<1.35)continue;
     if(gd(lx,lz)<14||Math.hypot(lx-CAU_C.ft[0],lz-CAU_C.ft[1])<32||!ostFree(lx,lz,3,3,0.5))continue;const x=X(lx),z=Z(lz),y=terrainH(x,z),s=0.8+rnd()*0.6,holm=rnd()<0.3;
     B.cy('bark',x,y+1.4*s,z,0.28*s,2.8*s);B.cy(holm?'holm':'oak',x,y+3.6*s,z,2.3*s,1.9*s);B.co(holm?'holm':'oak',x,y+5.1*s,z,1.9*s,1.4*s);addCirc(x,z,0.35*s);n++;}}
  // --- el viejo fortín samnita en un cerro
  {const[cx,cz]=C.ft;for(let t=0;t<Math.PI*2;t+=0.12){if(Math.sin(t*2+0.5)>0.85)continue;const r=22+Math.sin(t*4)*3,lx=cx+Math.cos(t)*r,lz=cz+Math.sin(t)*r,y=G(lx,lz),hh=1+rnd()*1.8;B.bx('poly',X(lx),y+hh/2-0.3,Z(lz),3,hh,2.4,-t);}}
  B.flush();
  CAU80.mesh=OST80.mesh-m0;OST80.mesh=m0;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.tombs=c0.tombs;
  // la posada de 093: el texto se corrige (las ranas y los mosquitos de Horacio eran del Foro de Apio, no de aquí)
  {const p=PLACES.find(q=>q.id==='caupona_caudi');if(p)p.text='Horacio pasó por aquí en su viaje a Brundisium, hacia el 37 a.C. Cuenta que los acogió la villa bien provista de su amigo Cocceyo, «que está por encima de las posadas de Caudio», y que durante la cena dos bufones, Sarmento y Mesio Cicirro, se pelearon a insultos para divertir a todos. En las posadas de camino se come, se duerme y se cambia de mulas; las de aquí tienen fama de buenas.';}
  cau80Steles(I);}

function cau80Steles(I){
  cauSt(I,'cau_appia','La Vía Apia','VIA APPIA','La calzada más antigua de Roma: Apio Claudio la abrió en el 312 a.C. hasta Capua, y más tarde se alargó hasta Beneventum y Brundisium. Cruza este valle por el paso de poniente y sale por el del norte. Cada mil pasos, un miliario de piedra marca la distancia. Por aquí pasan viajeros, mulas de la posta, carros y rebaños.',-262,46,I,R_(['Livio IX 29','Estrabón V 3, 6 y VI 3, 7'],[]));
  cauSt(I,'cau_llano','El llano herboso','CAMPVS HERBIDVS','Livio describe el sitio así: dos pasos altos, estrechos y con bosque, unidos por montes sin interrupción; en medio, un llano bastante amplio, cerrado, con hierba y con agua, por el que pasa el camino. Es justo lo que ves: entrar es fácil; salir, solo por el otro paso.',-160,30,I,R_(['Livio IX 2, 7-8'],[],['El valle está reducido.']));
  cauSt(I,'cau_trampa','La trampa','DOLVS','En el 321 a.C., el general samnita Gayo Poncio hizo correr un rumor: que sus tropas estaban sitiando Luceria, en Apulia, aliada de Roma. Mandó a diez soldados vestidos de pastores para que, si los romanos los apresaban, lo confirmaran. Los cónsules Veturio y Postumio cayeron en el engaño y tomaron el camino más corto hacia Luceria: este valle.',-205,-6,I,R_(['Livio IX 2, 1-6'],[]));
  cauSt(I,'cau_paso','El paso cerrado','SALTVS','Cuando el ejército romano llegó a este segundo paso, lo encontró cerrado con árboles cortados y grandes piedras, y vio a los samnitas en lo alto de los montes. Volvieron atrás, pero el primer paso también estaba ya cerrado. Pasaron la noche sin saber qué hacer, en un campamento improvisado en medio del llano.',2,-262,I,R_(['Livio IX 2, 9-15'],[]));
  cauSt(I,'cau_herennio','El consejo del anciano','HERENNIVS PONTIVS','Poncio no sabía qué hacer con tantos prisioneros y pidió consejo a su padre, Herenio, un anciano sabio. Le dijo: déjalos marchar a todos con honores y tendrás para siempre la amistad de Roma; o, si no, acaba con aquel ejército y Roma tardará mucho en recuperarse. Poncio no siguió ninguno de los dos consejos y eligió un camino intermedio, que fue el peor.',-40,12,I,R_(['Livio IX 3, 4-13'],[]));
  cauSt(I,'cau_yugo','Bajo el yugo','IVGVM','Los romanos tuvieron que salir sin armas y vestidos solo con la túnica, pasando uno a uno, empezando por los cónsules, bajo un yugo hecho con tres lanzas: dos clavadas en el suelo y una atravesada encima. Los samnitas se burlaban de ellos. Los samnitas se quedaron además con seiscientos jinetes como rehenes. En Capua, los romanos recibieron ropa, comida y caballos, pero llegaron a Roma de noche, avergonzados. El yugo que ves es una reconstrucción.',16,50,I,R_(['Livio IX 5-6','Apiano, Samnítica 4'],[],['El yugo es una reconstrucción.']));
  cauSt(I,'cau_pacto','La paz rechazada','SPONSIO','Para salir, los cónsules juraron una paz. En Roma, el Senado no la aceptó: dijo que sin el voto del pueblo no valía. El propio Postumio pidió que lo entregaran a los samnitas para deshacer el juramento, pero Poncio no lo quiso y dijo que Roma se burlaba de los dioses. La guerra siguió, y pocos años después fueron los samnitas quienes pasaron bajo el yugo, en Luceria.',-70,44,I,R_(['Livio IX 8-11 y IX 15'],[]));
  cauSt(I,'cau_donde','¿Dónde fue?','LOCVS','Nota de hoy: nadie sabe con seguridad dónde estuvieron las Horcas Caudinas. Lo más aceptado es este valle, entre Arpaia y Montesarchio, por donde pasa la Vía Apia; otros piensan en un valle cercano, junto a Sant’Agata de’ Goti. La expresión «pasar por las horcas caudinas», sufrir una humillación inevitable, sigue viva en muchas lenguas.',60,36,I,R_([],['E. T. Salmon, Samnium and the Samnites'],['El lugar se discute.']));
  cauSt(I,'cau_caudium','Caudium','CAVDIVM','Caudium es hoy un pueblo pequeño de la Vía Apia, con su posta, sus posadas, sus tiendas y un templo. Sus vecinos descienden de los caudinos, uno de los pueblos del Samnio, como los pentros de Saepinum o los hirpinos de más al este. Son ciudadanos romanos desde hace casi doscientos años.',40,-140,I,R_(['Estrabón V 4, 10'],[],['El pueblo está más cerca del valle que en la realidad.']));
  cauSt(I,'cau_mansio','La posta','MANSIO','Augusto organizó un servicio de correos para el Estado: en las calzadas hay postas donde los mensajeros y los funcionarios con permiso cambian de mulas o de caballos y pueden dormir. Los animales y los forrajes los tienen que poner los pueblos del camino, y es una carga pesada. Un viajero corriente no puede usarla: va en su propia mula o alquila una.',-20,-190,I,R_(['Suetonio, Augusto 49, 3'],[]));
  cauSt(I,'cau_horacio','La villa de Cocceyo','VILLA','Horacio contó su viaje de Roma a Brundisium con sus amigos Mecenas y Virgilio. Aquí los acogió la villa «bien provista» de Cocceyo Nerva, que está por encima de las posadas de Caudio. Al día siguiente siguieron hasta Beneventum, donde el posadero casi quema la cocina asando unos tordos flacos.',112,-206,I,R_(['Horacio, Sátiras I 5, 50-76'],[],['La villa es una reconstrucción.']));
  cauSt(I,'cau_taburno','El monte Taburno','TABVRNVS','El monte que cierra el valle por levante es el Taburno. Virgilio lo nombra dos veces: en las Geórgicas, como monte que vale la pena cubrir de olivos, y en la Eneida, donde dos toros se embisten «en la gran Sila o en la cumbre del Taburno». En sus laderas, los olivares suben hasta donde empieza el bosque.',172,-30,I,R_(['Virgilio, Geórgicas II 38','Virgilio, Eneida XII 715'],[]));
  cauSt(I,'cau_fortin','Un fortín samnita','OPPIDVM','En los cerros alrededor del valle quedan los muros de piedras enormes, sin argamasa, de los viejos refugios de los samnitas. En tiempos de guerra se encerraban en ellos con sus rebaños. Ahora solo los usan los pastores para guardar las cabras.',-150,-282,I,R_([],['E. T. Salmon, Samnium and the Samnites']));
  cauSt(I,'cau_era','La era','AREA','En verano, el trigo segado se trilla en la era: un círculo de suelo duro y limpio donde los bueyes pisan las espigas, o arrastran un trillo, para separar el grano de la paja. Después se avienta con palas cuando sopla el viento: la paja vuela y el grano cae.',-2,124,I,R_(['Varrón, Sobre la agricultura I 51-52','Columela II 20'],[]));}

// ---------------------------------------------------------------- cuatro personajes inventados
const CAU_NPC={
 gui:{at:['cau_yugo','cau_herennio'],dx:4,dz:3,ic:'🪧',name:'Herenio, guía',sub:'cuenta la historia a los viajeros',look:{chiton:'#d8ccb4',himation:'#7a6a50',hair:'#cfc8bc',beard:true},
  hi:'«¿Quieres saber lo que pasó aquí? Por un as te lo cuento todo, y por dos te digo dónde estaba el campamento romano».',
  t:[['¿Por qué te llamas Herenio?','Como el padre de Gayo Poncio, el anciano que le aconsejó. Mi familia dice que descendemos de él; no lo puedo probar, pero a los viajeros romanos les encanta oírlo. Algunos se enfadan, otros se ríen.'],
     ['¿Qué dicen los romanos de esto?','Que fue la peor vergüenza de su historia, y que luego la vengaron. Nosotros los samnitas lo contamos de otra forma: que Poncio pudo acabar con ellos y los dejó vivir. Ahora todos somos ciudadanos romanos y hablamos latín, así que es solo una historia para los que pasan.']],src:'Livio IX 3. Nombre inventado.'},
 mul:{at:['cau_mansio','cau_caudium'],dx:-4,dz:3,ic:'🫏',name:'Gneo, mulero',sub:'cuida las mulas de la posta',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#3b2a1d'},
  hi:'«Si no traes permiso del gobernador, estas mulas no son para ti. Pero en la posada te alquilan una».',
  t:[['¿Quién usa la posta?','Los mensajeros del emperador y los funcionarios con su permiso escrito. Llegan, dejan la mula cansada, cogen una fresca y siguen. Un correo con prisa puede hacer cincuenta millas en un día cambiando de animal en cada posta.'],
     ['¿Quién paga las mulas?','El pueblo. Caudium tiene que tener animales y forraje para la posta, y cuando pasa un séquito grande se llevan todo lo que hay. Los vecinos se quejan, y con razón.']],src:'Suetonio, Augusto 49, 3. Nombre inventado.'},
 cpo:{at:['caupona_caudi','cau_llano'],dx:4,dz:-3,ic:'🍲',name:'Fausta, posadera',sub:'lleva una posada del camino',look:{female:true,chiton:'#a85a3a',himation:'#5a4a3a',hair:'#2a1e14',veil:true},
  hi:'«Pasa y siéntate. Hoy hay lentejas con tocino, pan y vino del Taburno».',
  t:[['¿Quién para en tu posada?','Arrieros, mercaderes, soldados que van o vuelven de Brundisium, y algún señor con su séquito que no ha encontrado sitio en casa de un amigo. Los ricos casi nunca duermen en posadas: se alojan en las villas de sus conocidos.'],
     ['¿Es verdad que las posadas tienen mala fama?','Algunas sí: agua aguada en el vino, camas con chinches y posaderos que roban. La mía no. Aquí cuento la cuenta en voz alta, y al que no le guste, que siga hasta Beneventum.']],src:'Horacio, Sátiras I 5. Nombre inventado.'},
 oli:{at:['cau_taburno','cau_horacio'],dx:-4,dz:-3,ic:'🫒',name:'Vibio, olivarero',sub:'cuida los olivos del Taburno',look:{short:true,noHimation:true,chiton:'#7a8a5a',hair:'#4a3626',beard:true},
  hi:'«Un olivo tarda años en dar fruto y vive más que tus nietos. Por eso los planta el abuelo para el nieto».',
  t:[['¿Cuándo se cogen las aceitunas?','En invierno, cuando maduran. Se recogen a mano o vareando las ramas con cuidado, porque si se rompen las ramas, el árbol da menos al año siguiente. Luego van al molino de piedra y a la prensa.'],
     ['¿Por qué en la ladera y no en el llano?','El olivo quiere sol y tierra que no se encharque. En el llano se pone el trigo, que necesita tierra honda; en la ladera, el olivo y la vid. Arriba, el bosque de robles, para la leña y para los cerdos, que comen bellotas.']],src:'Columela V 8-9; Virgilio, Geórgicas II 38. Nombre inventado.'}};
const CAU_P={};
QJ.h.cau=function(arg){const D=CAU_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['cau80',()=>{if(!CAU80.on||!qjRO()||HJ_OFF)return;for(const k in CAU_NPC){const D=CAU_NPC[k];if(CAU_P[k])continue;CAU_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:cau:'+k,D.name,D.sub);if(CAU_P[k])CAU80.npc++;}}]);

function cau80Report(){if(!CAU80.on)return 'Horcas Caudinas del 80: apagadas (?cau80=0)';if(MODE!=='roma')return 'Horcas Caudinas del 80: solo en el modo Roma';
  return 'Horcas Caudinas del 80: '+(CAU80.built?'construidas':'sin construir')+' · '+CAU80.lots+' casas · '+CAU80.steles+' estelas · '+CAU80.npc+'/4 personajes · '+CAU80.mesh+' mallas'+(CAU80.err?' · error: '+CAU80.err:'');}
