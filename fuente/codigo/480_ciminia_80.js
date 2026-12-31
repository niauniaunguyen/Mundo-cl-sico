// ============================================================ EL BOSQUE CIMINIO EN EL AÑO 80 d.C. (21/12)  ·  ?ci80=0 vuelve al mapa anterior
// La «Silva Ciminia» es un destino de naturaleza (093): el bosque de robles y hayas (123, 125), la fauna (124), los oficios (132),
// el carbonero (098), Fauno, un altar y dos estelas; encima (317) un estanque y un templete. Se conservan el bosque, la fauna,
// los oficios, el carbonero y Fauno, y se rehace el resto:
//  · el lago Ciminio en el fondo de una gran cubeta redonda entre montes de bosque, con un monte cónico pegado a la orilla norte;
//    en la orilla, un embarcadero, barcas, nasas y cañaverales;
//  · el bosque sagrado de Silvano, con robles viejos, un altar y un templete rústico (allí está Fauno);
//  · al noroeste, un barranco con tumbas etruscas talladas en la roca: fachadas como casas y como templos, con su «puerta falsa»;
//  · fuera de la cubeta: piaras de cerdos bajo los robles, un aprisco de pastores, las carboneras y un campamento de leñadores;
//  · los caminos: la Vía Cassia hacia Sutrium (al sur) y hacia el norte de Etruria, y un camino que baja al lago.
// Licencias: todo, reducido; el barranco de tumbas está más cerca del lago que los de verdad (Castel d'Asso, Norchia); el
//   bosque sagrado y su templete son supuestos.
// Fuentes: Livio VI 9, IX 32-39; Virgilio, Eneida VII 695-697; Servio, comentario a la Eneida VII 697; Catón, De agri cultura 139;
//   Polibio XII 4; Estrabón V 2, 6; Plinio XVI 188-190 y XVII 147-150; Cicerón, En defensa de Cecina 20.
const CI80={on:!/[?&]ci80=0/.test(location.search),built:false,steles:0,npc:0,mesh:0,fac:0,err:null,I:null};
const CI_L={x:110,z:90,rx:120,rz:95};
const CI_GO=[[-470,-262],[-90,-205]];   // el barranco de las tumbas
const CI_RAMP=[[-335,-130],[-310,-230]];
const CI_C={jetty:[-12,86],grove:[15,186],pigs:[-200,-40],fold:[-250,240],camp:[-210,340]};
const CI_ROUTES={atenas:[[-300,40],[-260,200],[-170,380],[-103,524]],etruria:[[-330,20],[-420,-60],[-524,-115]]};
const CI_LAKEROAD=[[-300,35],[-200,55],[-110,70],[-24,82]];
function ciInit(){if(!CI80.I)CI80.I=ISLANDS.find(i=>i.id==='ciminia');return CI80.I;}
function ciQ(lx,lz){return Math.hypot((lx-CI_L.x)/CI_L.rx,(lz-CI_L.z)/CI_L.rz);}
function ciGoT(lx,lz){return paeSegT(lx,lz,CI_GO[0],CI_GO[1]);}
function ciGoFl(t){return lerp(30,55,t);}
function ciShape(lx,lz,r){let v=r;const q=ciQ(lx,lz);
  // la cubeta del lago: el agua a la altura del mar del juego; las laderas suben hasta el borde, con un collado al oeste
  if(q<3){const ang=Math.atan2(lz-CI_L.z,lx-CI_L.x),dw=Math.abs(Math.atan2(Math.sin(ang-Math.PI),Math.cos(ang-Math.PI)));
    const rim=72-28*(1-tibSS(Math.min(1,dw/0.4)));let c;
    if(q<0.86)c=-6;else if(q<1)c=lerp(-6,1.6,tibSS((q-0.86)/0.14));else if(q<2.2)c=lerp(1.6,rim,tibSS((q-1)/1.2));else c=rim;
    c+=(fbm(lx*0.02+4,lz*0.02-2)-0.5)*5*Math.min(1,Math.max(0,q-1.05));
    v=q<2.2?c:lerp(c,r,tibSS((q-2.2)/0.8));}
  // el monte cónico de la orilla norte
  {const d=Math.hypot(lx-150,lz+30);if(d<85)v=Math.max(v,-8+82*tibSS(1-d/85));}
  // el barranco de las tumbas, con paredes de tufo casi verticales
  {const t=ciGoT(lx,lz),px=lerp(CI_GO[0][0],CI_GO[1][0],t),pz=lerp(CI_GO[0][1],CI_GO[1][1],t),d=Math.hypot(lx-px,lz-pz);
   if(d<44){const fl=ciGoFl(t),tg=d<27?fl:lerp(fl,v,Math.pow(tibSS((d-27)/17),0.4));v=Math.min(v,tg);}}
  // el bosque sagrado, en un rellano junto al lago
  {const d=tibRR(lx,lz,CI_C.grove[0],CI_C.grove[1],20,17,4);if(d<22)v=lerp(10,v,tibSS(Math.max(0,d)/22));}
  // la bajada al barranco
  {const[a,b]=CI_RAMP,t=paeSegT(lx,lz,a,b),px=lerp(a[0],b[0],t),pz=lerp(a[1],b[1],t),d=Math.hypot(lx-px,lz-pz);
   if(d<13){const fl=ciGoFl(ciGoT(b[0],b[1])),tg=lerp(72,fl,tibSS(t)),w=1-tibSS(Math.max(0,d-4.5)/8.5);v=lerp(v,tg,w);}}
  return v;}
if(CI80.on){const f=sqm0;SQM['ciminia']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='ciminia'||MODE!=='roma')return r;const I=ciInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=550)return r;const v=ciShape(lx,lz,r);return m>490?lerp(v,r,tibSS((m-490)/60)):v;};}
// cambios en la definición del destino (093)
if(CI80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.ciminia){const o=SIMPLE_RO.ciminia;
  o.steles=[];o.houses=1;o.spread=4;o.tx=-240;o.tz=352;o.tr=18;o.lake=[CI_L.x,CI_L.z,CI_L.rx*0.9,CI_L.rz*0.9];
  if(typeof NAT_NY!=='undefined'&&NAT_NY.ciminia){NAT_NY.ciminia.dx=CI_C.grove[0]+8;NAT_NY.ciminia.dz=CI_C.grove[1]+10;}
  // el «extra» de 093 hacía el bosque y un altar: se calla el altar, se reserva sitio y se deja el bosque
  const ex=o.extra;o.extra=function(I){if(MODE!=='roma'||!I||I.id!=='ciminia')return ex?ex.apply(this,arguments):undefined;
    const R=[],rs=(x,z,w,d)=>R.push({x:I.x+x,z:I.z+z,w,d,a:0,reserve:true,noFlat:true});
    for(let x=-30;x<=260;x+=20)for(let z=-20;z<=200;z+=20)if(ciQ(x,z)<1.12)rs(x,z,22,22);
    rs(CI_C.grove[0],CI_C.grove[1],44,36);rs(CI_C.pigs[0],CI_C.pigs[1],50,40);rs(CI_C.fold[0],CI_C.fold[1],60,50);rs(CI_C.camp[0],CI_C.camp[1],60,50);
    {const[a,b]=CI_GO,L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<L;t+=10)rs(lerp(a[0],b[0],t/L),lerp(a[1],b[1],t/L),54,54);}
    for(const q of[...Object.values(CI_ROUTES),CI_LAKEROAD,CI_RAMP])for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<L;t+=8)rs(lerp(a[0],b[0],t/L),lerp(a[1],b[1],t/L),12,12);}
    const s1=natAltar;natAltar=()=>{};const n0=footprints.length;footprints.push(...R);
    try{if(ex)ex.apply(this,arguments);}finally{natAltar=s1;footprints.splice(n0,R.length);}
    try{ci80(I);}catch(e){CI80.err='mapa: '+String(e.message||e).slice(0,80);}};}
if(CI80.on){const f=defineSimple;defineSimple=function(I,o){const r=f.apply(this,arguments);try{if(I.id==='ciminia'&&MODE==='roma'&&I.arrive){const a=I.arrive;a.h=islandBase(I,a.x,a.z);}}catch(e){CI80.err='def: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!CI80.on||!I||I.id!=='ciminia'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in CI_ROUTES){const q=CI_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
if(CI80.on&&typeof MF!=='undefined'&&MF.ciminia)MF.ciminia.build=function(){};
Object.assign(OSTC,{trav:OSTC.trav||'#e3dccb',bark:OSTC.bark||'#5a4632',reed:OSTC.reed||'#9a9a5a',hay:OSTC.hay||'#c8b46a',net:OSTC.net||'#b3a684',
  peper:'#8e8170',tufc:'#c09a64',cliff:'#9a7e56',pig:'#4a3a34',oak:'#4f6a34',oak2:'#5d7a3c',log:'#8a6a48',coal:'#2a2622',wool:'#ece6d6'});

function ciSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);CI80.steles++;}catch(e){CI80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
// una fachada de tumba tallada en la pared del barranco: «casa» (dado con cornisa) o «templo» (columnas y frontón)
function ciFacade(B,I,t,side,kind,rnd){const[a,b]=CI_GO,ux=(b[0]-a[0]),uz=(b[1]-a[1]),L=Math.hypot(ux,uz),u=[ux/L,uz/L],n=[u[1]*side,-u[0]*side];   // n: hacia la pared
  const px=lerp(a[0],b[0],t),pz=lerp(a[1],b[1],t),W=kind==='t'?9:6.5+rnd()*2,D=5,H=kind==='t'?6:5.5+rnd()*2.5,ry=-Math.atan2(u[1],u[0])+(side<0?Math.PI:0);
  const fx=px+n[0]*24.6,fz=pz+n[1]*24.6,X=I.x+fx,Z=I.z+fz,gy=ciGoFl(t)-0.2,cx=X+n[0]*D/2,cz=Z+n[1]*D/2,o=(k)=>[X-n[0]*k,Z-n[1]*k];
  if(kind==='t'){B.bx('peper',cx,gy+1,cz,W+1,2,D+1,ry);   // el podio
    for(let i=0;i<4;i++){const s=-W/2+1+i*(W-2)/3,[qx,qz]=[X+u[0]*s-n[0]*0.4,Z+u[1]*s-n[1]*0.4];B.cy('peper',qx,gy+2+H/2,qz,0.42,H);}
    B.bx('tufc',cx,gy+2+H/2,cz+0,W-0.4,H,D,ry);B.bx('peper',cx,gy+2.4+H,cz,W+0.6,0.8,D+0.6,ry);
    for(let k=0;k<4;k++)B.bx('peper',cx,gy+3.2+H+k*0.55,cz,W+0.4-k*(W/4.2),0.55,D+0.2,ry);   // el frontón, en escalones
    const[dx,dz]=o(0.05);B.bx('coal',dx,gy+2+H*0.45,dz,1.4,2.6,0.1,ry);}
  else{B.bx('tufc',cx,gy+H/2,cz,W,H,D,ry);B.bx('peper',cx,gy+H+0.35,cz,W+0.8,0.7,D+0.8,ry);B.bx('peper',cx,gy+H+0.95,cz,W+0.3,0.5,D+0.3,ry);
    // la puerta falsa: un marco que se estrecha hacia arriba, en relieve
    const[dx,dz]=o(0.12);B.bx('peper',dx,gy+H*0.62,dz,1.6,2.4,0.25,ry);B.bx('peper',dx,gy+H*0.62+1.3,dz,2.2,0.25,0.3,ry);}
  // la puerta de verdad, al pie, y unos escalones que bajan a la cámara
  {const[dx,dz]=o(0.03);B.bx('coal',dx,gy+0.6,dz,1.2,1.5,0.08,ry);const[sx,sz]=o(1.6);for(let k=0;k<3;k++)B.bx('peper',sx-n[0]*k*0.7,gy-0.1-k*0.12+0.05,sz-n[1]*k*0.7,1.6,0.2,0.7,ry);}
  addBox(cx,cz,W+1,D+1,ry);footprints.push({x:cx,z:cz,r:Math.max(W,D)/2+6,noFlat:true});CI80.fac++;}

function ci80(I){if(!CI80.on||CI80.built||!I||I.id!=='ciminia'||MODE!=='roma')return;CI80.built=true;CI80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,G=(lx,lz)=>terrainH(X(lx),Z(lz)),C=CI_C;const c0={mesh:OST80.mesh};
  let seed=480080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={atenas:[-103,524],etruria:[-524,-115]};try{const E=edgeSlots('ciminia');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  const SPH=new THREE.SphereGeometry(1,10,7),crowns=[];
  const oak=(lx,lz,s)=>{const gy=G(lx,lz);B.cy('bark',X(lx),gy+2.2*s,Z(lz),0.55*s,4.4*s);for(let k=0;k<3;k++){const a=k*2.1+rnd(),r=1.6*s;crowns.push([SPH,ostM(X(lx+Math.cos(a)*r*0.8),gy+(5.8+rnd()*1.2)*s,Z(lz+Math.sin(a)*r*0.8),2.2*s,1.7*s,2.2*s)]);}addCirc(X(lx),Z(lz),0.6*s);};
  // --- los caminos
  praRoad(B,I,CI_ROUTES.atenas.slice(0,-1).concat([S.atenas]),5);praRoad(B,I,CI_ROUTES.etruria.slice(0,-1).concat([S.etruria]),5);
  praRoad(B,I,CI_LAKEROAD,3.5);praRoad(B,I,[[-305,10],[-335,-120]].concat(CI_RAMP.slice(1)),3);
  // --- el lago: embarcadero, barcas, nasas, una cabaña de pescadores y cañaverales en la orilla
  {const[jx,jz]=C.jetty;B.bx('wood',X(jx+8),0.55,Z(jz),16,0.25,2.4);addPlat(X(jx+8),Z(jz),16,2.4,0,0.7);for(let k=0;k<5;k++)for(const s of[-1,1])B.cy('wood',X(jx+1+k*3.6),-0.6,Z(jz+s*1.1),0.12,2.4);
   for(const[bx,bz,ry]of[[jx+10,jz+3.2,1.5],[jx+14,jz-3.4,1.7],[jx+40,jz+30,0.6],[jx+70,jz-10,2.2]]){B.bx('wood',X(bx),0.18,Z(bz),1.5,0.55,5.4,ry);B.bx('coal',X(bx),0.44,Z(bz),1.1,0.06,4.8,ry);}
   for(let k=0;k<6;k++){const lx=jx-3-k*1.1,lz=jz+6+(k%2)*1.2,gy=G(lx,lz);B.cy('hay',X(lx),gy+0.35,Z(lz),0.35,0.7);B.co('hay',X(lx),gy+0.8,Z(lz),0.35,0.3);}
   {const hx=jx-16,hz=jz+14,gy=G(hx,hz);B.bx('log',X(hx),gy+1.3,Z(hz),5,2.6,4);B.bx('hay',X(hx),gy+3,Z(hz),5.8,0.9,4.8);B.bx('coal',X(hx),gy+0.9,Z(hz-2.02),1,1.8,0.06);addBox(X(hx),Z(hz),5,4,0);
    for(const s of[-1,1])B.cy('wood',X(hx+6+s*2.6),gy+1,Z(hz),0.07,2);B.bx('net',X(hx+6),gy+1.4,Z(hz),5,1.2,0.04);}
   let nr=0;for(let k=0;k<400&&nr<160;k++){const a=rnd()*TAU,qq=0.97+rnd()*0.08,lx=CI_L.x+Math.cos(a)*CI_L.rx*qq,lz=CI_L.z+Math.sin(a)*CI_L.rz*qq;if(Math.sin(a)<-0.2&&Math.cos(a)>-0.3)continue;
     if(Math.hypot(lx-jx,lz-jz)<22)continue;const gy=Math.max(-0.3,G(lx,lz));for(let j=0;j<3;j++)B.bx('reed',X(lx+rnd()*1.5),gy+0.9,Z(lz+rnd()*1.5),0.08,1.8+rnd(),0.08);nr++;}}
  // --- el bosque sagrado: un corro de robles viejos, el altar de Silvano y un templete rústico de madera
  {const[gx,gz]=C.grove,gy=G(gx,gz);for(let i=0;i<9;i++){const a=i/9*TAU+0.2,r=15+rnd()*3;oak(gx+Math.cos(a)*r,gz+Math.sin(a)*r*0.85,1.25+rnd()*0.3);}
   B.bx('trav',X(gx),gy+0.55,Z(gz),1.6,1.1,1.1);B.bx('trav',X(gx),gy+1.15,Z(gz),1.9,0.15,1.4);addBox(X(gx),Z(gz),1.6,1.1,0);
   const sx=gx,sz=gz-7;B.bx('trav',X(sx),gy+0.3,Z(sz),4,0.6,3.4);for(const[a,b]of[[-1.6,-1.3],[1.6,-1.3],[-1.6,1.3],[1.6,1.3]])B.cy('wood',X(sx+a),gy+1.9,Z(sz+b),0.16,2.6);
   B.bx('wood',X(sx),gy+3.3,Z(sz),4.4,0.3,3.8);B.bx('hay',X(sx),gy+3.75,Z(sz),4.2,0.6,3.6);B.cy('log',X(sx),gy+1.3,Z(sz-0.6),0.3,1.6);B.bx('oak2',X(sx+0.35),gy+1.9,Z(sz-0.6),0.08,0.9,0.5);addBox(X(sx),Z(sz),4,3.4,0);
   for(let k=0;k<5;k++)B.cy('terr',X(gx-1.4+k*0.7),gy+0.15,Z(gz+1.2),0.15,0.3);
   // en las ramas cuelgan exvotos de barro y cintas
   for(let k=0;k<8;k++){const a=k/8*TAU,r=12.5;B.bx(k%2?'terr':'wool',X(gx+Math.cos(a)*r),gy+4.2,Z(gz+Math.sin(a)*r*0.85),0.3,0.5,0.06);}}
  // --- el barranco de las tumbas: fachadas en la pared norte, unas pocas en la sur, y el arroyo en el fondo
  try{addRiver(CI_GO.map(p=>[X(p[0]),Z(p[1])]).reverse(),5,{dep:1.2,name:'El arroyo de las tumbas',color:'#5f7a6a'});}catch(e){CI80.err='arroyo: '+String(e.message||e).slice(0,80);}
  {const kinds=['c','c','t','c','c','t','c','c','c','t','c'];for(let i=0;i<kinds.length;i++){const t=0.22+i*0.062;try{ciFacade(B,I,t,1,kinds[i],rnd);}catch(e){CI80.err='fachada: '+String(e.message||e).slice(0,80);}}
   for(const t of[0.3,0.56,0.7])try{ciFacade(B,I,t,-1,'c',rnd);}catch(e){}}
  // las paredes de tufo del barranco, casi verticales (la malla del terreno no puede hacer un cortado tan brusco)
  {const[a,b]=CI_GO,L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],ry=-Math.atan2(u[1],u[0]),n=Math.ceil(L/9);
   for(const side of[1,-1]){const nn=[u[1]*side,-u[0]*side];for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n,tm=(t0+t1)/2;if(tm<0.12)continue;if(side<0&&Math.abs(tm-ciGoT(CI_RAMP[1][0],CI_RAMP[1][1]))<0.04)continue;   // el hueco por donde baja el camino
     const px=lerp(a[0],b[0],tm),pz=lerp(a[1],b[1],tm),fl=ciGoFl(tm),top=Math.max(G(px+nn[0]*46,pz+nn[1]*46),G(px+nn[0]*40,pz+nn[1]*40),fl+6)+0.6,h=top-fl+1.5;
     B.bx('cliff',X(px+nn[0]*28),fl-1.5+h/2,Z(pz+nn[1]*28),L/n+0.6,h,6,ry);
     const ax=lerp(a[0],b[0],t0)+nn[0]*25,az=lerp(a[1],b[1],t0)+nn[1]*25,bx=lerp(a[0],b[0],t1)+nn[0]*25,bz=lerp(a[1],b[1],t1)+nn[1]*25;addSeg(X(ax),Z(az),X(bx),Z(bz),0.3);}}}
  // --- las piaras de cerdos bajo los robles
  {const[px,pz]=C.pigs;for(let i=0;i<7;i++){const a=rnd()*TAU,r=8+rnd()*14;oak(px+Math.cos(a)*r*1.4,pz+Math.sin(a)*r,1+rnd()*0.4);}
   for(let i=0;i<12;i++){const lx=px+(rnd()-0.5)*30,lz=pz+(rnd()-0.5)*22,gy=G(lx,lz),ry=rnd()*TAU,ux=Math.sin(ry),uz=Math.cos(ry);
     B.bx('pig',X(lx),gy+0.45,Z(lz),0.55,0.5,1.1,ry);B.bx('pig',X(lx+ux*0.62),gy+0.5,Z(lz+uz*0.62),0.38,0.36,0.34,ry);for(const s of[-1,1])for(const f of[-1,1])B.bx('pig',X(lx+ux*f*0.35+uz*s*0.18),gy+0.12,Z(lz+uz*f*0.35-ux*s*0.18),0.1,0.24,0.1,ry);addCirc(X(lx),Z(lz),0.5);}}
  // --- el aprisco de los pastores: un cercado de ramas, una choza y las ovejas
  {const[fx,fz]=C.fold,gy=G(fx,fz);for(let i=0;i<24;i++){const a=i/24*TAU,r=11;B.cy('wood',X(fx+Math.cos(a)*r),G(fx+Math.cos(a)*r,fz+Math.sin(a)*r)+0.6,Z(fz+Math.sin(a)*r),0.08,1.2);}
   for(let i=0;i<24;i++){if(i===5)continue;const a0=i/24*TAU,a1=(i+1)/24*TAU,r=11;addSeg(X(fx+Math.cos(a0)*r),Z(fz+Math.sin(a0)*r),X(fx+Math.cos(a1)*r),Z(fz+Math.sin(a1)*r),0.2);}
   for(let i=0;i<8;i++){const a=i/8*TAU+0.1;B.bx('log',X(fx+Math.cos(a)*11),G(fx+Math.cos(a)*11,fz+Math.sin(a)*11)+0.9,Z(fz+Math.sin(a)*11),0.12,0.12,8.6,a);}
   {const hx=fx+18,hz=fz-4,hy=G(hx,hz);B.cy('log',X(hx),hy+1,Z(hz),2.4,2);B.co('hay',X(hx),hy+3.1,Z(hz),2.9,2.6);B.bx('coal',X(hx-2.38),hy+0.8,Z(hz),0.06,1.6,1);addCirc(X(hx),Z(hz),2.4);}
   try{const g=grp(X(fx),gy,Z(fz),0);for(let i=0;i<14;i++)sheep(g,(rnd()-0.5)*14,(rnd()-0.5)*14);for(let i=0;i<6;i++)sheep(g,22+rnd()*12,8+rnd()*10);}catch(e){CI80.err='ovejas: '+String(e.message||e).slice(0,80);}}
  // --- las carboneras (además de la de 098) con sacos de carbón
  for(const[kx,kz]of[[-198,128],[-246,138]]){try{natKiln(X(kx),Z(kz));}catch(e){}for(let k=0;k<3;k++){const sx=kx+4+k*0.9,sz=kz+3;B.cy('coal',X(sx),G(sx,sz)+0.4,Z(sz),0.38,0.8);}}
  // --- el campamento de leñadores: troncos apilados, un carro con bueyes, un banco de serrar y una choza
  {const[cx,cz]=C.camp,gy=G(cx,cz);for(let r=0;r<3;r++)for(let k=0;k<5-r;k++)B.bx('log',X(cx-6+k*0.9+r*0.45),gy+0.4+r*0.75,Z(cz),0.75,0.75,6);   // los troncos tumbados
   for(let r=0;r<3;r++)for(let k=0;k<6-r;k++)B.bx('log',X(cx+6),gy+0.4+r*0.78,Z(cz-3+k*0.85+r*0.42),7,0.75,0.75);
   B.bx('wood',X(cx-2),gy+0.9,Z(cz+9),3,0.5,6);for(const s of[-1,1])for(const f of[-1,1])B.cy('coal',X(cx-2+s*1.6),gy+0.6,Z(cz+9+f*2),0.6,0.15);
   for(let r=0;r<2;r++)B.bx('log',X(cx-2),gy+1.5+r*0.6,Z(cz+9),0.6,0.6,5.5);
   for(const s of[-1,1]){try{const g=grp(X(cx-2+s*0.9),gy,Z(cz+14.5),0);oxGeo(g,'#d8ccb4');addCirc(X(cx-2+s*0.9),Z(cz+14.5),1.2);}catch(e){}}
   B.bx('wood',X(cx+14),gy+0.8,Z(cz+6),6,0.2,1.2);for(const s of[-1,1])B.bx('wood',X(cx+14+s*2.4),gy+0.4,Z(cz+6),0.2,0.8,1);B.bx('log',X(cx+14),gy+1.2,Z(cz+6),6,0.6,0.6);
   for(let k=0;k<6;k++)B.cy('log',X(cx+9+k*0.5),gy+0.1,Z(cz-10),0.25,0.2);
   addBox(X(cx-4),Z(cz),6,7,0);addBox(X(cx+6),Z(cz),7,6,0);addBox(X(cx-2),Z(cz+9),3,6,0);}
  // robles, hayas y castaños en las laderas del cráter (el bosque de 123 deja las pendientes casi peladas)
  {let k=0;for(let i=0;i<1400&&k<260;i++){const a=rnd()*TAU,qq=1.15+rnd()*1.3,lx=CI_L.x+Math.cos(a)*CI_L.rx*qq,lz=CI_L.z+Math.sin(a)*CI_L.rz*qq;
     if(Math.max(Math.abs(lx),Math.abs(lz))>470||Math.hypot(lx-150,lz+30)<30)continue;let rd=1e9;for(const q of[CI_LAKEROAD])for(let j=0;j<q.length-1;j++)rd=Math.min(rd,ostSegD(lx,lz,q[j],q[j+1]));if(rd<8)continue;
     if(tibRR(lx,lz,C.grove[0],C.grove[1],24,20,4)<4||Math.hypot(lx-C.jetty[0],lz-C.jetty[1])<30)continue;const gy=G(lx,lz),s=0.8+rnd()*0.6;
     B.cy('bark',X(lx),gy+2*s,Z(lz),0.35*s,4*s);crowns.push([SPH,ostM(X(lx),gy+(4.8+rnd())*s,Z(lz),(2.3+rnd()*0.6)*s,(2.6+rnd()*0.8)*s,(2.3+rnd()*0.6)*s)]);k++;}}
  if(crowns.length){const m=new THREE.Mesh(mergeGeos(crowns),lam('#4f6a34'));m.castShadow=true;m.receiveShadow=true;m.userData.ost80=1;scene.add(m);OST80.mesh++;}
  B.flush();CI80.mesh=OST80.mesh-c0.mesh;OST80.mesh=c0.mesh;
  ci80Steles(I);}

function ci80Steles(I){const C=CI_C;
  ciSt(I,'ciminia_livio','El bosque que nadie cruzaba','SILVA CIMINIA','Livio cuenta que en el 310 a.C. el bosque Ciminio era más impenetrable y temible que los de Germania: ningún mercader lo había atravesado. Cuando el cónsul Quinto Fabio decidió cruzarlo con su ejército, el Senado le mandó mensajeros para prohibírselo, pero llegaron tarde. Hoy el bosque sigue espeso, pero lo cruzan caminos, leñadores y carboneros.',-276,4,I,R_(['Livio IX 36-38'],[]));
  ciSt(I,'ci_caminos','Dos caminos','VIA CASSIA','La Vía Cassia sale de Roma hacia el norte, rodea estos montes por el oeste, pasa por Sutrium y Forum Cassii y sigue hacia Volsinii, Clusium y Arretium. Un camino más corto, la Vía Cimina, sube por el bosque y pasa junto al lago. Hoy nadie teme cruzarlo, salvo de noche, por los lobos.',-334,58,I,R_([],[],['El trazado de los caminos es supuesto.']));
  ciSt(I,'ci_fabio','El pastor que no era pastor','PASTOR','Antes de entrar en el bosque, el cónsul Fabio mandó por delante a su hermano, que se había criado en Caere y hablaba etrusco. Se vistió de pastor y, con un solo esclavo, cruzó el bosque sin que nadie sospechara, hasta llegar a los umbros de Camerinum, que se hicieron amigos de Roma. Livio dice que lo protegió sobre todo que nadie podía creer que un extranjero se atreviera a entrar en el Ciminio.',C.fold[0]-14,C.fold[1]-16,I,R_(['Livio IX 36'],[]));
  ciSt(I,'lago_vico','El lago Ciminio','LACVS CIMINIVS','Cuentan que Hércules, de paso por aquí, clavó su maza en el suelo y retó a los del lugar a arrancarla. Nadie pudo. La arrancó él, y del agujero brotó tanta agua que se formó el lago. Los pescadores dicen que en el centro no tiene fondo.',-26,66,I,R_(['Servio, comentario a la Eneida VII 697'],[]));
  ciSt(I,'ci_cubeta','Un lago redondo entre montes','LACVS','El lago llena el fondo de una gran cubeta redonda, rodeada de montes de bosque; al norte se levanta otro monte, pegado a la orilla como una isla. Las piedras de aquí son oscuras y porosas, y la tierra, muy fértil. Nota de hoy: es el cráter de un volcán apagado, como los lagos de Bolsena, Bracciano y Nemi. Hoy se llama lago de Vico.',-34,42,I,R_(['Estrabón V 2, 9 (los lagos de Etruria)'],[],['La cubeta está muy reducida.']));
  ciSt(I,'ci_virgilio','El monte y el lago en Virgilio','CIMINVS','Cuando Virgilio enumera en la Eneida a los pueblos de Italia que se unen a Mesapo, nombra a los que viven en las alturas del Soracte, «el monte Ciminio con su lago» y las arboledas de Capena. Para los romanos este es un rincón antiguo y algo misterioso de Etruria.',226,206,I,R_(['Virgilio, Eneida VII 695-697'],[]));
  ciSt(I,'ci_pesca','Pescadores del lago','PISCATORES','En el lago se pescan tencas, lucios, anguilas y percas. Los pescadores salen en barcas pequeñas de tablas, ponen nasas de mimbre por la noche y echan redes, y venden el pescado en Sutrium y en las posadas de la Vía Cassia.',C.jetty[0]-6,C.jetty[1]+24,I,R_([],[],['Escena verosímil.']));
  ciSt(I,'ci_lucus','El bosque sagrado','LVCVS','Algunos bosques pertenecen a un dios y no se pueden talar. Si hay que aclarar uno, Catón enseña a hacer antes una ofrenda y a rezar: «Seas dios o diosa, a quien está consagrado este bosque…». Aquí, entre robles viejos, hay un altar a Silvano, el dios de los bosques y de los linderos; de las ramas cuelgan exvotos de barro y cintas.',C.grove[0]+4,C.grove[1]+22,I,R_(['Catón, De agri cultura 139','Plinio XII 3 (los árboles fueron los primeros templos)'],[],['El bosque sagrado y su templete son supuestos.']));
  ciSt(I,'ci_axia','Las tumbas de la roca','AXIA','En este barranco, los etruscos de los pueblos vecinos tallaron sus tumbas en la pared de tufo hace tres o cuatro siglos: fachadas como casas o como templos, una junto a otra, mirando al arroyo. Cerca está el castillo de Axia, que Cicerón nombra en un discurso. Nota de hoy: tumbas así se ven en Castel d\'Asso y en Norchia, al oeste de Viterbo.',-300,-220,I,R_(['Cicerón, En defensa de Cecina 20'],['S. Steingräber, Città e necropoli dell\'Etruria'],['El barranco está más cerca del lago que los de verdad.']));
  ciSt(I,'ci_fachadas','Una puerta que no se abre','FALSA IANVA','Mira la fachada: arriba hay una puerta tallada que no se abre, la «puerta falsa», por donde se creía que pasaban los muertos. La de verdad está abajo, al pie de la roca: unos escalones bajan a la cámara, con bancos de piedra para los difuntos. Arriba, en la terraza, la familia se reunía en banquetes para honrar a los suyos. Algunas fachadas imitan templos, con columnas y frontón.',-196,-214,I,R_([],['G. Colonna, Norchia I (1978)']));
  ciSt(I,'ci_cerdos','Los cerdos del bosque','SVES','Bajo los robles, las piaras engordan en otoño con las bellotas. Polibio se asombraba de que en Etruria los porqueros no vayan detrás de los cerdos, sino delante, y los llamen con un cuerno: cada piara conoce el sonido del suyo y acude. De estos bosques salen jamones, tocino y salchichas para Roma.',C.pigs[0]+22,C.pigs[1]+18,I,R_(['Polibio XII 4','Varrón, Res rusticas II 4'],[]));
  ciSt(I,'ci_carbon','Los carboneros','CARBONARII','En los claros, los carboneros apilan la leña en un montón redondo, lo cubren de tierra y lo queman despacio durante días, sin llama, vigilándolo de noche. El carbón va a las herrerías, a las cocinas y a los baños de las ciudades. Más al norte, en Populonia, el hierro de la isla de Elba se funde con carbón de los bosques de Etruria.',-214,116,I,R_(['Estrabón V 2, 6','Plinio XVI 23'],[]));
  ciSt(I,'ci_madera','Madera para Roma','MATERIA','Los leñadores cortan robles, hayas y castaños en invierno, cuando el árbol tiene menos savia, como aconsejan los agrónomos. Los troncos bajan en carros de bueyes hasta los ríos, y por el Tíber llegan a Roma para vigas, barcos y andamios. Los castaños se cortan y vuelven a brotar de la cepa: dan rodrigones para las viñas.',C.camp[0]+20,C.camp[1]-10,I,R_(['Plinio XVI 188-190 y XVII 147-150','Catón, De agri cultura 17'],[]));
  ciSt(I,'ci_sutrium','Las puertas de Etruria','SVTRIVM','Al sur, en el camino de Roma, están Sutrium y Nepete, dos colonias latinas en lo alto de unas rocas. Livio las llama «los cerrojos y las puertas de Etruria»: quien las tenía, tenía el paso. Por eso, en el 310 a.C., los etruscos sitiaban Sutrium cuando Fabio decidió cruzar el bosque por detrás de ellos.',-150,418,I,R_(['Livio VI 9 y IX 32-36'],[]));}

// ---------------------------------------------------------------- cuatro personajes inventados (Fauno, el leñador y el carbonero ya estaban)
const CI_NPC={
 por:{at:['ci_cerdos'],dx:4,dz:3,ic:'📯',name:'Larth, porquero',sub:'guarda una piara bajo los robles',look:{short:true,noHimation:true,chiton:'#6a5a40',hair:'#3a2a1e',beard:true},
  hi:'«¡Escucha!». Toca un cuerno corto, y una docena de cerdos negros sale trotando de entre los árboles.',
  t:[['¿Para qué el cuerno?','Mis cerdos conocen mi cuerno y no el de otro. Si dos piaras se mezclan en el bosque, cada porquero toca el suyo y los cerdos se separan solos. Los griegos que pasan por aquí no se lo creen hasta que lo ven.'],
     ['¿Qué comen?','Bellotas y castañas en otoño, raíces y hierba el resto del año. En invierno, cuando están gordos, los vendo a los carniceros de Roma: jamones, tocino y salchichas, que se ahúman para que duren.']],src:'Polibio XII 4; Varrón, Res rusticas II 4. Nombre inventado.'},
 pes:{at:['ci_pesca'],dx:-4,dz:3,ic:'🎣',name:'Velia, pescadora',sub:'saca las nasas del lago',look:{female:true,chiton:'#7a8a7a',himation:'#5a4a3a',hair:'#2a1e14'},
  hi:'«Esta noche han entrado tres anguilas y una tenca gorda. ¿Quieres verlas?».',
  t:[['¿Qué pescas?','Tencas y anguilas en el fondo, con nasas de mimbre que dejo de noche; lucios entre las cañas, que muerden el anzuelo con un pececillo; percas en verano. Lo vendo en las posadas del camino.'],
     ['¿Es verdad que el lago no tiene fondo?','Eso dicen los viejos, por lo de Hércules. Yo he tocado fondo con la pértiga cerca de la orilla, pero en el centro es muy hondo, y el agua está fría incluso en agosto.']],src:'Escena verosímil; nombre inventado.'},
 pas:{at:['ci_fabio'],dx:4,dz:-3,ic:'🐑',name:'Gayo, pastor',sub:'vigila el rebaño junto al aprisco',look:{short:true,chiton:'#c8b890',himation:'#5a4a34',hair:'#4a3626',beard:true},
  hi:'«Mis ovejas pasan el verano aquí arriba. En invierno bajamos a la costa».',
  t:[['¿Bajáis a la costa?','Cada otoño, con los primeros fríos, bajamos el rebaño a los pastos de la costa, donde no nieva; en primavera volvemos al monte, donde la hierba está verde todo el verano. Son varios días de camino por las cañadas.'],
     ['¿Conoces la historia del falso pastor?','Mi abuelo la contaba: un romano que hablaba etrusco se vistió como nosotros y cruzó el bosque sin que nadie lo notara. ¡Claro que no lo notaron! Con un manto de pastor y oliendo a oveja, nadie te mira dos veces.']],src:'Varrón, Res rusticas II 1-2 (la trashumancia); Livio IX 36. Nombre inventado.'},
 sac:{at:['ci_lucus'],dx:-4,dz:-3,ic:'🌳',name:'Aruns, guardián del bosque',sub:'cuida el altar de Silvano',look:{chiton:'#e8e0cc',himation:'#6a5a3a',hair:'#8d8a85',beard:true,beardC:'#9a968e'},
  hi:'«Pasa, pero no rompas ninguna rama: estos robles son del dios».',
  t:[['¿Por qué no se pueden talar?','Porque el bosque es de Silvano. Si alguien necesita aclarar un bosque sagrado, antes hace una ofrenda y reza la oración de los antiguos, pidiendo perdón al dios o a la diosa a quien pertenece. Si no, la desgracia cae sobre su casa.'],
     ['¿Quién es Silvano?','El dios de los bosques y de los linderos de los campos. Lo pintan como un viejo con una rama de pino y una hoz de podar. Le dejamos leche, frutas y espigas, y los que vuelven sanos de un viaje cuelgan una cinta en las ramas.']],src:'Catón, De agri cultura 139; Virgilio, Geórgicas II 493-494. Nombre inventado.'}};
const CI_P={};
QJ.h.ci=function(arg){const D=CI_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['ci80',()=>{if(!CI80.on||!qjRO()||HJ_OFF)return;for(const k in CI_NPC){const D=CI_NPC[k];if(CI_P[k])continue;CI_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:ci:'+k,D.name,D.sub);if(CI_P[k])CI80.npc++;}}]);

function ci80Report(){if(!CI80.on)return 'Bosque Ciminio del 80: apagado (?ci80=0)';if(MODE!=='roma')return 'Bosque Ciminio del 80: solo en el modo Roma';
  return 'Bosque Ciminio del 80: '+(CI80.built?'construido':'sin construir')+' · '+CI80.fac+' fachadas · '+CI80.steles+' estelas · '+CI80.npc+'/4 personajes · '+CI80.mesh+' mallas'+(CI80.err?' · error: '+CI80.err:'');}
