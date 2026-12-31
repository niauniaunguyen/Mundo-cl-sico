// ============================================================ PRENESTE EN EL AÑO 80 d.C. (20/12)  ·  ?pra80=0 vuelve a la Preneste anterior
// Sustituye las casas genéricas, el monte redondo y los dos santuarios superpuestos que había (109 y 315, cada uno con su templo redondo)
// por la ciudad real: una ladera orientada al sur con la ciudad baja y su foro, el gran santuario de la Fortuna Primigenia que sube en
// terrazas (terraza inferior, las dos rampas, la de los hemiciclos con el pozo de las suertes, la de los arcos con semicolumnas, la gran
// plaza de la Cortina, el graderío y el templo redondo en lo alto), las murallas de piedra poligonal y las dos murallas largas que suben
// a la ciudadela en la cumbre. Abajo, la llanura con la Via Praenestina, tumbas, nogales y rosales, y una villa.
// Licencias: distancias y alturas comprimidas (la mitad o menos); el santuario simplificado a seis niveles.
// Fuentes: Cicerón, Sobre la adivinación II 85-87; Estrabón V 3, 11; Suetonio, Augusto 72 y Gramáticos 17; Plinio, Historia natural
//   XXI 16 y XXXVI 189; Catón, Agricultura 8, 2; Horacio, Odas III 4, 22-23 y Epístolas I 2, 1-2; Plauto, Truculento 691;
//   F. Fasolo y G. Gullini, Il santuario della Fortuna Primigenia (1953); F. Coarelli, I santuari del Lazio in età repubblicana (1987) y Lazio (Laterza).
// Usa los constructores de 460 (ostBuilder, ostInsula, ostDomus, ostWalls, ostTomb…) y las funciones de forma de 461 (tibRR, tibSS).
const PRA80={on:!/[?&]pra80=0/.test(location.search),built:false,lots:0,dom:0,ins:0,steles:0,npc:0,mesh:0,err:null,I:null};
const PRA_REF=30;   // la llanura al pie de Preneste (el juego da a cada destino de Italia su altitud aproximada)
const PRA_LV={A:PRA_REF+18,B:PRA_REF+34,C:PRA_REF+50,T1:PRA_REF+24,T3:PRA_REF+36,T4:PRA_REF+42,TOP:PRA_REF+62,ARX:PRA_REF+141};
// rampas y escaleras: [a, b, altura en a, altura en b, anchura]
const PRA_RAMPS=(()=>{const L=PRA_LV,R=PRA_REF;return[
  [[-300,150],[-190,118],R,R+12.5,7],[[-190,118],[-150,104],R+12.5,L.A,7],   // la Via Praenestina sube a la puerta del oeste
  [[255,84],[390,84],L.A,R,7],                                             // la salida del este, hacia el Samnio
  [[-56,52],[-56,32],L.A,L.T1,6],[[56,52],[56,32],L.A,L.T1,6],             // del foro a la terraza inferior, por los dos lados
  [[0,4],[0,-14],L.T3,L.T4,6],[[0,-14],[0,-36],L.T4,L.C,7],               // la escalera del eje
  [[-34,-68],[-34,-100],L.C,L.TOP,5],[[34,-68],[34,-100],L.C,L.TOP,5],     // las escaleras a los lados del graderío
  [[-120,62],[-172,24],L.A,L.B,6],[[120,62],[172,24],L.A,L.B,6],           // calles en cuesta de la ciudad
  [[-172,2],[-120,-40],L.B,L.C,6],[[172,2],[120,-40],L.B,L.C,6]];})();
function praPlat(lx,lz,x0,x1,z0,z1,lv,f,hh){const d=tibRR(lx,lz,(x0+x1)/2,(z0+z1)/2,(x1-x0)/2,(z1-z0)/2,0.5);if(d>=f)return hh;return Math.max(hh,d<0?lv:lv-(lv-PRA_REF)*tibSS(d/f));}
function praShape(lx,lz,h){if(Math.max(Math.abs(lx),Math.abs(lz))>600)return h;
  const L=PRA_LV,R=PRA_REF,hp=R+(h-R)*0.25;let hh=hp;
  if(lz<-118){const lat=1-0.5*tibSS((Math.abs(lx)-300)/250);hh=Math.max(hh,hp+(L.C+(-118-lz)*0.33-hp)*lat);}   // la ladera del monte, que sube hasta la ciudadela
  {const d=Math.hypot(lx-40,lz+385)-34;hh=d<0?Math.max(hh,L.ARX):d<12?Math.max(hh,lerp(L.ARX,hh,tibSS(d/12))):hh;}   // la cumbre de la ciudadela
  hh=praPlat(lx,lz,-262,262,42,116,L.A,4,hh);   // la ciudad baja, con el foro
  hh=praPlat(lx,lz,-262,-64,-30,42,L.B,3,hh);hh=praPlat(lx,lz,64,262,-30,42,L.B,3,hh);   // barrios de la ladera
  hh=praPlat(lx,lz,-64,64,24,42,L.T1,3,hh);   // terraza inferior del santuario
  if(Math.abs(lx)<64+3&&lz>10-3&&lz<24+3){const lv=L.T1+12*(1-Math.min(1,Math.abs(lx)/64));hh=praPlat(lx,lz,-64,64,10,24,lv,3,hh);}   // las dos rampas, que suben de los extremos al centro
  hh=praPlat(lx,lz,-64,64,-8,10,L.T3,3,hh);hh=praPlat(lx,lz,-64,64,-24,-8,L.T4,3,hh);   // terraza de los hemiciclos y terraza de los arcos
  hh=praPlat(lx,lz,-262,262,-80,-24,L.C,3,hh);hh=praPlat(lx,lz,-262,-70,-118,-80,L.C,3,hh);hh=praPlat(lx,lz,70,262,-118,-80,L.C,3,hh);   // la Cortina y los barrios altos
  if(!(Math.hypot(lx,lz+80)<28&&lz<-79))hh=praPlat(lx,lz,-70,70,-130,-80,L.TOP,3,hh);else hh=Math.max(hh,L.C);   // lo alto, con el templo redondo (el hueco es el graderío)
  for(const[a,b,ha,hb,w]of PRA_RAMPS){const d=ostSegD(lx,lz,a,b);if(d<w/2+6){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((lx-a[0])*dx+(lz-a[1])*dz)/(dx*dx+dz*dz))),rh=lerp(ha,hb,t),wt=1-tibSS((d-w/2)/6);hh=lerp(hh,rh,wt);}}
  return hh;}
if(PRA80.on){const f=sqm0;SQM['praeneste']=function(k,x,z,h){if(k==='praeneste'&&MODE==='roma'){const I=PRA80.I||(PRA80.I=ISLANDS.find(i=>i.id==='praeneste'));if(I)h=praShape(x-I.x,z-I.z,h);}return f(k,x,z,h);};}
if(PRA80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.praeneste){const o=SIMPLE_RO.praeneste;o.blobs=[];o.tx=0;o.tz=74;o.tr=22;o.site=[0,-50,14];o.houses=-1;o.arr=[-380,160];}
Object.assign(OSTC,{pol:'#b7b0a0',lim:'#dcd4c2',leaf:'#56763c',rose:'#c4688a',mos:'#3e8686'});

function praSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);PRA80.steles++;}catch(e){PRA80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
// huecos en los pretiles por donde se pasa a pie llano: el pie de las dos rampas cubiertas y su final, en el centro
const PRA_OPEN=[[-58,24,6],[58,24,6],[0,10,6]];
function praOnRamp(lx,lz,m){for(const[a,b,,,w]of PRA_RAMPS)if(ostSegD(lx,lz,a,b)<w/2+m)return true;return false;}
// calzada que sigue el relieve, en trozos inclinados
function praRoad(B,I,pts,w){OST80.roads.push({p:pts,w});for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/6)),ry=Math.atan2(b[0]-a[0],b[1]-a[1]);
    for(let k=0;k<n;k++){const u0=k/n,u1=(k+1)/n,x0=I.x+a[0]+(b[0]-a[0])*u0,z0=I.z+a[1]+(b[1]-a[1])*u0,x1=I.x+a[0]+(b[0]-a[0])*u1,z1=I.z+a[1]+(b[1]-a[1])*u1,y0=terrainH(x0,z0),y1=terrainH(x1,z1),l=Math.hypot(L/n,y1-y0);
      B.bx('bas',(x0+x1)/2,(y0+y1)/2-0.02,(z0+z1)/2,w,0.3,l+0.3,ry,-Math.atan2(y1-y0,L/n));}}}
// muro de contención: arriba, el nivel más alto de los dos lados más un pretil; abajo, el más bajo; con huecos donde pasa una rampa
function praFace(B,I,ax,az,bx,bz,par,col,th,deco){const L=Math.hypot(bx-ax,bz-az),n=Math.ceil(L/6),ry=Math.atan2(bx-ax,bz-az),nx=(bz-az)/L,nz=-(bx-ax)/L;
  for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n,tm=(t0+t1)/2,px=ax+(bx-ax)*tm,pz=az+(bz-az)*tm;if(praOnRamp(px,pz,1.5)||PRA_OPEN.some(o=>Math.hypot(px-o[0],pz-o[1])<o[2]))continue;
    const h1=terrainH(I.x+px+nx*7,I.z+pz+nz*7),h2=terrainH(I.x+px-nx*7,I.z+pz-nz*7),top=Math.max(h1,h2)+par,bot=Math.min(h1,h2)-1;if(top-bot<2)continue;
    B.bx(col,I.x+px,(top+bot)/2,I.z+pz,th,top-bot,L/n+0.1,ry);
    if(deco&&top-bot>5){const s=h1<h2?1:-1,fx=I.x+px+nx*s*(th/2+0.06),fz=I.z+pz+nz*s*(th/2+0.06),lo=Math.min(h1,h2);B.bx('dark',fx,lo+2.4,fz,0.12,3.4,L/n*0.5,ry);
      if(deco===2){for(const e of[-0.5,0.5])B.bx('lim',fx+nx*s*0.25+(bx-ax)/L*e*L/n,lo+(top-par-lo)/2,fz+nz*s*0.25+(bz-az)/L*e*L/n,0.6,top-par-lo,0.6,ry);}}
    addBox(I.x+px,I.z+pz,th,L/n,ry);}}   /* antes, un segmento de extremos redondos (th/2 = 2-3 m) que tapaba los huecos de las escaleras */
function praStairs(B,I,a,b,w){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=Math.atan2(b[0]-a[0],b[1]-a[1]),n=Math.max(2,Math.round(L/1.6));
  for(let k=0;k<n;k++){const t=(k+0.5)/n,x=I.x+a[0]+(b[0]-a[0])*t,z=I.z+a[1]+(b[1]-a[1])*t,y=terrainH(x,z);B.bx('lim',x,y-0.25,z,w,0.7,L/n+0.05,ry);}
  for(const s of[-1,1]){const ox=Math.cos(ry)*s*(w/2+0.4),oz=-Math.sin(ry)*s*(w/2+0.4);for(let k=0;k<n;k++){const t=(k+0.5)/n,x=I.x+a[0]+(b[0]-a[0])*t+ox,z=I.z+a[1]+(b[1]-a[1])*t+oz,y=terrainH(x-ox,z-oz);B.bx('lim',x,y+0.5,z,0.8,1.2,L/n+0.05,ry);}}}
function praPor(B,I,ax,az,bx,bz,ix,iz,top,two){const L=Math.hypot(bx-ax,bz-az),ry=Math.atan2(bx-ax,bz-az),mx=(ax+bx)/2,mz=(az+bz)/2;
  B.bx('lim',I.x+mx,top+3.4,I.z+mz,0.9,6.8,L,ry);addSeg(I.x+ax,I.z+az,I.x+bx,I.z+bz,0.45);
  B.bx('tile',I.x+mx+ix*3.4,top+5.6,I.z+mz+iz*3.4,Math.abs(ix)?7.4:L,0.35,Math.abs(iz)?7.4:L);
  const n=Math.floor(L/4.2);for(let i=0;i<=n;i++){const u=i/n;for(const r of two?[3.4,6.6]:[6.6])try{addColumn(I.x+ax+(bx-ax)*u+ix*r,top,I.z+az+(bz-az)*u+iz*r,0.32,5.3,0,r<4?'ionic':'corinthian');}catch(e){}}}

function pra80(I){if(!PRA80.on||PRA80.built||!I||I.id!=='praeneste'||MODE!=='roma')return;PRA80.built=true;OST80.occ.length=0;OST80.roads.length=0;const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,L=PRA_LV;
  const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh,tombs:OST80.tombs};let seed=862080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  // --- calles y caminos
  praRoad(B,I,[[-560,172],[-380,160],[-300,150],[-190,118],[-150,104],[-60,94],[60,94],[180,88],[255,84],[390,84],[560,84]],6);
  for(const r of PRA_RAMPS.slice(9))praRoad(B,I,[r[0],r[1]],5);
  praRoad(B,I,[[-120,62],[-60,62]],5);praRoad(B,I,[[120,62],[60,62]],5);praRoad(B,I,[[-172,24],[-172,2]],5);praRoad(B,I,[[172,24],[172,2]],5);
  praRoad(B,I,[[-120,-40],[-64,-44]],5);praRoad(B,I,[[120,-40],[64,-44]],5);praRoad(B,I,[[-172,10],[-245,10]],4);praRoad(B,I,[[172,10],[245,10]],4);
  praRoad(B,I,[[-150,104],[-150,64],[-120,62]],4);praRoad(B,I,[[180,88],[150,64],[120,62]],4);
  praRoad(B,I,[[0,-130],[-30,-170],[60,-250],[-10,-310],[40,-348]],4);   // el camino a la ciudadela
  {let g=null;try{g=edgeSlots('praeneste').tibur;}catch(e){}if(g){let gx=g.x-I.x,gz=g.z-I.z;if(Math.abs(gx)<700&&Math.abs(gz)<700)praRoad(B,I,[[gx,gz],[gx*0.6+16,gz*0.5-200],[10,-405]],4);}}   // hacia Tíbur, por el monte
  // --- murallas de la ciudad (piedra poligonal) y puertas
  praFace(B,I,-263,117,263,117,2.5,'pol',4);praFace(B,I,-263,-118,-263,117,2.5,'pol',4);praFace(B,I,263,-118,263,117,2.5,'pol',4);
  for(const[gx,gz,ry]of[[-190,117,0],[263,84,Math.PI/2]])for(const s of[-1,1]){const tx=X(gx+(ry?0:s*7.5)),tz=Z(gz+(ry?s*7.5:0)),gy=Math.min(terrainH(tx,tz),terrainH(tx,tz+8),terrainH(tx-8,tz));B.bx('pol',tx,gy+6,tz,6,14,6);addCirc(tx,tz,3.4);}
  ostWalls(B,I,[[-263,-118],[-150,-200],[-40,-300],[10,-368]],[]);ostWalls(B,I,[[263,-118],[170,-210],[100,-300],[70,-368]],[]);   // las murallas largas que suben a la ciudadela
  {const P=[];for(let k=0;k<=10;k++){const a=Math.PI/2+k/10*TAU;P.push([40+Math.cos(a)*31,-385+Math.sin(a)*31]);}ostWalls(B,I,P,[{x:40,z:-354}]);   // la ciudadela
   romanTemple({x:X(40),z:Z(-394),rot:0,W:8,L:13,pod:2,colD:0.6,colH:5.5,nW:4,deep:1,name:'Templo de la ciudadela'});footprints.push({x:X(40),z:Z(-394),r:8});
   for(let i=0;i<3;i++)ostDomus(B,I,22+i*16,-372,11,9,false);}
  // --- el santuario de la Fortuna Primigenia
  praFace(B,I,-64,42,64,42,1.2,'pol',6);praFace(B,I,-262,42,-64,42,1.2,'pol',5);praFace(B,I,64,42,262,42,1.2,'pol',5);   // muro poligonal sobre la ciudad baja
  praFace(B,I,-64,24,64,24,1.2,'lim',5,1);praFace(B,I,-64,10,64,10,1.2,'lim',5);   // delante y detrás de las rampas
  praFace(B,I,-64,-8,64,-8,1.2,'lim',5);praFace(B,I,-64,-24,64,-24,1.2,'lim',5,2);   // la terraza de los hemiciclos y la de los arcos con semicolumnas
  for(const s of[-1,1]){praFace(B,I,s*64,-24,s*64,42,1.2,'lim',5);praFace(B,I,s*70,-130,s*70,-80,1.2,'lim',5);praFace(B,I,s*28,-80,s*70,-80,1.2,'lim',5);}
  praFace(B,I,-64,-24,-262,-24,1.2,'pol',5);praFace(B,I,64,-24,262,-24,1.2,'pol',5);praFace(B,I,-70,-130,70,-130,1.2,'lim',4);
  praStairs(B,I,[0,4],[0,-14],6);praStairs(B,I,[0,-14],[0,-36],7);for(const s of[-1,1]){praStairs(B,I,[s*56,52],[s*56,32],6);praStairs(B,I,[s*34,-68],[s*34,-100],5);}
  // las rampas cubiertas: columnas por fuera y tejado que sube con ellas
  for(const s of[-1,1]){const n=11;for(let i=0;i<=n;i++){const lx=s*(6+i*5.4),y=terrainH(X(lx),Z(17));try{addColumn(X(lx),y,Z(22.6),0.3,4.6,0,'doric',true);}catch(e){}
     if(i<n){const lx2=s*(6+(i+1)*5.4),y2=terrainH(X(lx2),Z(17));B.bx('tile',X((lx+lx2)/2),(y+y2)/2+4.9,Z(17.5),5.6,0.3,11,Math.PI/2,s*Math.atan2(y-y2,5.4));}}}
  // los hemiciclos, y el pozo de las suertes junto al del este
  for(const s of[-1,1]){const cx=s*30,cz=-6;for(let k=0;k<=10;k++){const a=Math.PI+k/10*Math.PI;try{addColumn(X(cx+Math.cos(a)*9),L.T3,Z(cz+Math.sin(a)*9),0.3,5.4,0,'ionic');}catch(e){}}
    for(let k=0;k<10;k++){const a=Math.PI+(k+0.5)/10*Math.PI;B.bx('lim',X(cx+Math.cos(a)*11.4),L.T3+3.2,Z(cz+Math.sin(a)*11.4),3.2,6.4,0.8,-a+Math.PI/2);B.bx('tile',X(cx+Math.cos(a)*10.2),L.T3+5.8,Z(cz+Math.sin(a)*10.2),3,0.3,2.6,-a+Math.PI/2);}
    B.bx('pave',X(cx),L.T3+0.08,Z(cz+1),20,0.12,10);}
  {const x=X(18),z=Z(3),y=L.T3;B.cy('lim',x,y+0.5,z,1.3,1);B.cy('dark',x,y+1.02,z,0.9,0.06);for(let k=0;k<6;k++){const a=k/6*TAU;try{addColumn(x+Math.cos(a)*2.6,y,z+Math.sin(a)*2.6,0.18,3,0,'ionic',true);}catch(e){}}B.cy('lim',x,y+3.2,z,3,0.35);B.co('tile',x,y+4,z,3.1,1.4);addCirc(x,z,1.6);}
  // la Cortina: una gran plaza con pórticos dobles a los lados
  B.bx('pave',X(0),L.C+0.07,Z(-52),116,0.14,52);for(const s of[-1,1])praPor(B,I,s*61,-78,s*61,-26,-s,0,L.C,true);
  // el graderío y, en lo alto, el templo redondo de la Fortuna
  try{theatre({x:X(0),z:Z(-80),R0:8,R1:27,H:12,rot:0,name:'Graderío del santuario de la Fortuna',noPlays:true,noScene:true});}catch(e){PRA80.err='graderío: '+String(e.message||e).slice(0,80);}footprints.push({x:X(0),z:Z(-92),r:28});
  roundTemple({x:X(0),z:Z(-116),r:6.5,colD:0.62,colH:7,n:14,pod:1.8,rot:0,name:'Templo redondo de la Fortuna Primigenia'});footprints.push({x:X(0),z:Z(-116),r:9});
  B.bx('pave',X(0),L.TOP+0.07,Z(-118),130,0.14,22);
  ostOcc(0,-40,140,186);ostOcc(0,46,130,16);
  // --- el foro de la ciudad baja
  {const gy=L.A;B.bx('pave',X(0),gy+0.08,Z(74),74,0.16,34);
   ostInsula(B,I,0,50,56,12,1,false,false);for(let i=0;i<13;i++)try{addColumn(X(-27+i*4.5),gy,Z(56.6),0.36,6,0,'corinthian');}catch(e){}   // la basílica
   {const x=X(-41),z=Z(50);B.bx('lim',x,gy+3.5,z,16,7,12);B.cy('lim',x,gy+3,z-6.5,5,6);B.bx('dark',x,gy+2.2,z+6.05,4,4.4,0.12);B.bx('mos',x,gy+0.2,z+8,10,0.1,3);ostRoof(B,x,gy+7,z,16,12,'tile');addBox(x,z,16,12,0);}   // la sala del ábside (el mosaico del Nilo)
   {const x=X(41),z=Z(46);B.bx('pol',x,gy+3.6,z,16,7.2,8);B.bx('dark',x,gy+2.5,z+4.05,6,5,0.12);B.bx('mos',x,gy+0.15,z+6,8,0.1,3);addBox(x,z,16,8,0);}   // el antro de las suertes, excavado en la roca
   {const cx=X(-22),cz=Z(64);for(let k=0;k<9;k++){const a=Math.PI+(k+0.5)/9*Math.PI;B.bx('mar',cx+Math.cos(a)*4.6,gy+1.6,cz+Math.sin(a)*4.6,1.7,3.2,0.5,-a+Math.PI/2);}B.bx('mar',cx,gy+0.7,cz-1,1.4,1.4,1.4);B.cy('pla',cx,gy+2.3,cz-1,0.38,1.9);B.co('pla',cx,gy+3.5,cz-1,0.3,0.5);}   // el hemiciclo de los fastos y la estatua de Verrio Flaco
   romanTemple({x:X(-12),z:Z(106),rot:Math.PI,W:10,L:16,pod:2.4,colD:0.7,colH:7,nW:4,deep:2,name:'Templo del foro (dedicación desconocida)'});footprints.push({x:X(-12),z:Z(106),r:10});
   ostInsula(B,I,16,106,10,7,1,false,false);B.bx('mar',X(16),gy+3,Z(102.45),5,0.7,0.12);   // el erario
   ostOcc(0,74,76,36);ostOcc(0,50,100,14);ostOcc(-12,106,14,20);ostOcc(16,106,12,10);ostOcc(-22,62,12,8);}
  // --- la llanura: tumbas junto a la Via Praenestina, nogales, rosales y una villa
  for(let i=0;i<9;i++){const lx=-500+i*18,lz=180-i*1.2+(i%2?10:-0)+(i%2?0:-14);ostTomb(B,I,lx,lz+(i%2?6:0),i%3,i%2?-1:1);}
  for(let i=0;i<42;i++){const lx=130+(i%7)*17+(rnd()-0.5)*4,lz=150+Math.floor(i/7)*16+(rnd()-0.5)*4,x=X(lx),z=Z(lz),gy=terrainH(x,z);if(praOnRamp(lx,lz,4))continue;B.cy('wood',x,gy+1.4,z,0.32,2.8);B.cy('leaf',x,gy+4.4,z,3.1,3.4);B.co('leaf',x,gy+6.7,z,2.6,1.4);addCirc(x,z,0.5);}
  for(let r=0;r<8;r++){const x=X(-20+r*5),z=Z(170),gy=terrainH(x,z);B.bx('rose',x,gy+0.45,z,1.6,0.9,38);B.bx('leaf',x,gy+0.2,z,1.9,0.4,38.4);}ostOcc(-2,170,44,42);
  {const lx=380,lz=-40,x=X(lx),z=Z(lz),gy=ostGY(x,z,46,28);B.bx('pol',x,gy+1.5,z,46,5,28);for(let i=0;i<7;i++)B.bx('dark',x-19+i*6.3,gy+1.6,z+14.04,2.2,2.6,0.12);
   const T=gy+4;ostDomus(B,I,lx+4,lz-4,24,15,false);for(let i=0;i<8;i++)try{addColumn(x-21+i*6,T,z+10.5,0.32,4.2,0,'doric');}catch(e){}B.bx('tile',x,T+4.4,z+10,46,0.3,4);addPlat(x,z,46,28,0,T);ostOcc(lx,lz,48,30);}
  // --- las casas de la ladera: en terrazas, cada una sobre suelo llano
  for(let gx=-252;gx<=252;gx+=17)for(let gz=-112;gz<=110;gz+=16)for(const sc of[1,0.7]){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=(11+rnd()*5)*sc,d=(10+rnd()*5)*sc;if(sc===1&&rnd()<0.08)break;
    if(Math.abs(lx)+w/2>257||lz-d/2<-116||lz+d/2>113)continue;if(!ostFree(lx,lz,w,d,2.5))continue;if(praOnRamp(lx,lz,Math.max(w,d)/2+2))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.6)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
    let lo=1e9,hi=-1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]]){const h=terrainH(X(lx+a*(w/2+2)),Z(lz+b*(d/2+2)));lo=Math.min(lo,h);hi=Math.max(hi,h);}if(hi-lo>1.2)continue;
    if(rnd()<0.42)ostDomus(B,I,lx,lz,w,d,rnd()<0.3);else ostInsula(B,I,lx,lz,w,d,rnd()<0.55?2:1,ostRoadD(lx,lz)<10,rnd()<0.25);ostOcc(lx,lz,w,d);PRA80.lots++;break;}
  B.flush();
  PRA80.ins=OST80.ins-c0.ins;PRA80.dom=OST80.dom-c0.dom;PRA80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;OST80.tombs=c0.tombs;
  pra80Steles(I);}

function pra80Steles(I){const co='F. Coarelli, I santuari del Lazio in età repubblicana (1987)',fg='F. Fasolo y G. Gullini, Il santuario della Fortuna Primigenia a Palestrina (1953)',la='F. Coarelli, Lazio (Guide archeologiche Laterza)',ci='Cicerón, Sobre la adivinación II 85-87',es='Estrabón V 3, 11';
  praSt(I,'pra_escala','Preneste en el año 80','PRAENESTE','Preneste es una ciudad latina más antigua que Roma, en la ladera de un monte que mira a la llanura. Desde los tiempos de Sila es colonia romana. En verano los romanos suben a ella por el aire fresco: Horacio la llama «la fría Preneste». Para que quepa en el juego, las distancias y las alturas están muy acortadas, y el santuario tiene menos terrazas que el de verdad.',-330,178,I,R_(['Horacio, Odas III 4, 22-23',es],[la],['Distancias y alturas comprimidas; el santuario, simplificado.']));
  praSt(I,'pra_santuario','El santuario de la Fortuna Primigenia','FORTVNA PRIMIGENIA','Toda la ladera es un santuario: terrazas unidas por rampas y escaleras que suben hasta un templo redondo, como un enorme escenario de piedra y hormigón. Es de finales del siglo II a.C. (hay quien lo cree de la época de Sila) y es uno de los mayores de Italia. Estrabón lo cuenta entre las maravillas del Lacio por sus oráculos.',-44,33,I,R_([es],[fg,co],['En el juego hay seis niveles; en la realidad, más.']));
  praSt(I,'pra_rampas','Las dos rampas','CLIVI','Desde los dos extremos de la terraza inferior suben dos rampas cubiertas que se juntan en el centro. El que sube no ve el templo hasta que llega arriba: el camino está pensado para que la diosa aparezca poco a poco.',40,33,I,R_([],[fg,co]));
  praSt(I,'pra_pozo','El pozo de las suertes','SORTES','Junto al hemiciclo del este, un pequeño templete redondo cubre el pozo donde, según la tradición, aparecieron las suertes: tablillas de roble con letras antiguas, encontradas por Numerio Sufustio al partir una roca, como le habían mandado sus sueños. Un niño las mezcla en un cofre de madera de olivo y saca una. Cicerón se burla: ¿qué magistrado o qué hombre importante consulta ya las suertes? Solo aquí siguen de moda.',30,6,I,R_([ci],[fg,co],['La identificación del pozo es una hipótesis de Fasolo y Gullini.']));
  praSt(I,'pra_fornici','La terraza de los arcos','FORNICES','Una fila de arcos enmarcados por semicolumnas sostiene la gran plaza de arriba. Detrás de cada arco hay una sala abovedada para los que vienen a consultar a la diosa y para guardar ofrendas. Es una de las primeras obras grandes hechas con hormigón romano.',-40,-16,I,R_([],[fg,co],['Número de arcos aproximado.']));
  praSt(I,'pra_cortina','La Cortina','AREA','La gran plaza del santuario, con pórticos dobles a los lados. Al fondo, un graderío en semicírculo donde se sientan los fieles en las fiestas, y encima, el templo redondo. Desde aquí se ve toda la llanura hasta Roma y, con buen tiempo, el mar.',-40,-50,I,R_([],[fg,co]));
  praSt(I,'pra_tholos','La Fortuna con los dioses niños','FORTVNA','En el templo redondo de lo alto está la imagen de la diosa. Los de Preneste la llaman primogénita de Júpiter, pero Cicerón cuenta que en el santuario hay una imagen de la Fortuna sentada con Júpiter y Juno niños en el regazo, buscando el pecho, y que las madres la veneran con mucho respeto.',22,-112,I,R_([ci,'Inscripción de Preneste (CIL XIV 2863: «Diovo filea primocenia»)'],[co],['La forma de la estatua de culto es desconocida.']));
  praSt(I,'pra_foro','El foro de la ciudad baja','FORVM','Al pie del santuario está el foro, con la basílica, el erario (el tesoro de la ciudad), un templo y dos salas famosas por sus mosaicos: una con ábside, al oeste, y una gruta, al este. Hay estudiosos que creen que la parte más sagrada del santuario estaba aquí abajo.',30,66,I,R_([],[la,co],['Disposición aproximada.']));
  praSt(I,'pra_fastos','Los fastos de Verrio Flaco','FASTI','Suetonio cuenta que el gramático Verrio Flaco, maestro de los nietos de Augusto, tiene una estatua aquí, en la parte alta del foro, junto al hemiciclo donde hizo grabar en mármol un calendario ordenado por él: cada día del año con sus fiestas y su explicación. Se encontraron trozos en el siglo XVIII.',-12,68,I,R_(['Suetonio, Gramáticos 17'],[la]));
  praSt(I,'pra_nilo','El mosaico del Nilo','NILVS','En el ábside de esta sala hay un mosaico enorme con el Nilo en crecida, desde los montes de Etiopía hasta el delta: cazadores, hipopótamos, cocodrilos, templos, un banquete bajo una pérgola y barcas. Lo hicieron artistas de Alejandría hace casi dos siglos. Plinio dice que Sila mandó hacer un suelo de teselas en el templo de la Fortuna; hay quien piensa que es este o el de los peces de la gruta.',-41,60,I,R_(['Plinio, Historia natural XXXVI 189'],[co,la],['Fecha y relación con Sila, discutidas.']));
  praSt(I,'pra_antro','La gruta de las suertes','ANTRVM','Una gruta natural, agrandada y decorada, en la roca del monte. El suelo tiene un mosaico con peces y animales del mar. Algunos estudiosos creen que aquí, y no arriba, se sacaban las suertes de la Fortuna.',41,56,I,R_([],[co,la],['Su función es discutida.']));
  praSt(I,'pra_templo','El templo del foro y el erario','AERARIVM','En el lado sur del foro hay un templo que mira hacia el santuario (sobre él se construirá la catedral). No se sabe a quién estaba dedicado. A su lado, el erario, la sala donde se guarda el dinero público de la ciudad.',8,98,I,R_([],[la],['Dedicación desconocida.']));
  praSt(I,'pra_murallas','Las murallas poligonales','MOENIA','Preneste está rodeada por murallas de grandes piedras de forma irregular, encajadas sin argamasa: la técnica que los antiguos llamaban ciclópea. Dos murallas largas suben por el monte hasta la ciudadela, en la cumbre. Estrabón cuenta que la ciudad es muy fuerte y que tiene pasos bajo tierra hasta la llanura.',-205,104,I,R_([es],[la]));
  praSt(I,'pra_arx','La ciudadela','ARX','En la cumbre del monte, muy por encima de la ciudad, está la ciudadela, rodeada también de murallas poligonales. Desde aquí se ve todo el Lacio. Estrabón dice que su altura la hace casi imposible de tomar.',40,-345,I,R_([es],[la],['Más cerca y más baja que la real.']));
  praSt(I,'pra_villas','Las villas','VILLAE','En las afueras hay villas de verano de familias de Roma. Augusto venía a descansar a Preneste, y Horacio cuenta en una carta que aquí releyó a Homero, «el que escribió la guerra de Troya», mientras su amigo practicaba oratoria en Roma.',380,-12,I,R_(['Suetonio, Augusto 72, 2','Horacio, Epístolas I 2, 1-2'],[la],['Villa genérica.']));
  praSt(I,'pra_nueces','Nueces y rosas','NVCES PRAENESTINAE','Los campos de Preneste dan unas nueces famosas, que ya Catón recomendaba plantar, y unas rosas que Plinio cuenta entre las mejores de Italia, las que florecen más tarde.',118,150,I,R_(['Catón, Agricultura 8, 2','Plinio, Historia natural XXI 16'],[la]));
  praSt(I,'pra_tumbas','La Via Praenestina','VIA PRAENESTINA','Por esta calzada se va a Roma, a unos 35 kilómetros. A los lados, tumbas de familias de la ciudad. Mucho más antiguas, enterradas desde hace siglos, están las tumbas de los príncipes de Preneste, llenas de oro, que se descubrirán en el siglo XIX.',-470,166,I,R_([],[la],['Tumbas genéricas.']));}

// ---------------------------------------------------------------- cuatro personajes inventados
const PRA_NPC={
 mat:{at:['pra_tholos','pra_cortina'],dx:5,dz:5,ic:'🌹',name:'Aulia, una madre de Roma',sub:'sube a dar gracias a la Fortuna',look:{female:true,chiton:'#e8dcc8',himation:'#7a4a5a',veil:true,hair:'#3b2a1e'},
  hi:'«He subido todas las rampas a pie, como prometí. Mi hijo volvió sano de Alejandría».',
  t:[['¿Por qué las madres veneran a esta Fortuna?','Porque aquí es madre: la imagen la muestra con Júpiter y Juno niños en el regazo. Si cuidó a los dioses cuando eran pequeños, ¿cómo no va a cuidar a los nuestros? Lo cuenta hasta Cicerón, que no creía en nada.'],
     ['¿Consultaste las suertes?','Antes del viaje. El niño sacó una tablilla que decía que esperara. Esperé un mes, y el barco que no tomé tuvo una travesía terrible. Tú dirás si es casualidad.']],src:'Cicerón, Sobre la adivinación II 85-86. Nombre inventado.'},
 gram:{at:['pra_fastos','pra_foro'],dx:-5,dz:4,ic:'📅',name:'Lucio, maestro de escuela',sub:'enseña a leer junto a los fastos',look:{chiton:'#d8ccb4',himation:'#5a5a6a',beard:true,hair:'#6b5a48'},
  hi:'«Traigo a mis alumnos a leer el calendario de Verrio Flaco: es la mejor lección de historia de toda Preneste».',
  t:[['¿Quién era Verrio Flaco?','Un liberto que llegó a maestro de los nietos de Augusto. Escribió un gran libro sobre el significado de las palabras antiguas, y aquí, en su ciudad, grabó en mármol el calendario con la explicación de cada fiesta. Su estatua está ahí mismo.'],
     ['¿Es verdad que aquí se habla raro?','¡Ja! En Roma se burlan de nosotros desde hace siglos. Plauto ponía en sus comedias a un prenestino que decía «conea» en vez de «ciconia», cigüeña. Yo enseño a hablar como en Roma… pero en casa digo «conea».']],src:'Suetonio, Gramáticos 17; Plauto, Truculento 691. Nombre inventado.'},
 nux:{at:['pra_nueces','pra_villas'],dx:5,dz:-4,ic:'🌰',name:'Fabia, vendedora de nueces y rosas',sub:'lleva su cesto al mercado',look:{female:true,chiton:'#b88a5a',himation:'#6a7a4a',hair:'#4b3526'},
  hi:'«¡Nueces de Preneste! Las de cáscara fina, que se abren con los dedos. Y rosas, que aquí florecen cuando en Campania ya se han acabado».',
  t:[['¿Por qué tienen tanta fama?','Catón ya mandaba plantar nueces de Preneste en una buena finca, hace más de dos siglos. Y nuestras rosas son las últimas del año: los ricos de Roma las quieren para los banquetes de otoño.'],
     ['¿Hace frío aquí?','En invierno, sí; por eso los romanos vienen en verano. Horacio decía «la fría Preneste». Mientras Roma se cuece, aquí se duerme con manta.']],src:'Catón, Agricultura 8, 2; Plinio, Historia natural XXI 16; Horacio, Odas III 4, 22-23. Nombre inventado.'},
 mos:{at:['pra_nilo','pra_antro'],dx:-4,dz:5,ic:'🐊',name:'Demetrio, mosaísta',sub:'repara teselas del mosaico del Nilo',look:{short:true,noHimation:true,chiton:'#8a7a6a',hair:'#2b2018',beard:true},
  hi:'«Cuidado dónde pisas: estoy cambiando teselas sueltas del hipopótamo».',
  t:[['¿Qué se ve en el mosaico?','Todo Egipto en un suelo: arriba, los montes de Etiopía con cazadores y fieras con sus nombres en griego; abajo, el delta, con templos, barcas, pescadores y unos soldados que celebran un banquete bajo una pérgola. El Nilo lo inunda todo, como en la crecida.'],
     ['¿Quién lo hizo?','Artistas de Alejandría, hace casi dos siglos. Las teselas son tan pequeñas que parece pintura. Yo solo lo cuido: si se perdiera, nadie sabría ya hacer otro igual.']],src:'Plinio, Historia natural XXXVI 189; Coarelli, I santuari del Lazio. Nombre inventado.'}};
const PRA_P={};
QJ.h.pra=function(arg){const D=PRA_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['pra80',()=>{if(!PRA80.on||!qjRO()||HJ_OFF)return;for(const k in PRA_NPC){const D=PRA_NPC[k];if(PRA_P[k])continue;PRA_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:pra:'+k,D.name,D.sub);if(PRA_P[k])PRA80.npc++;}}]);

function pra80Report(){if(!PRA80.on)return 'Preneste del 80: apagada (?pra80=0)';if(MODE!=='roma')return 'Preneste del 80: solo en el modo Roma';
  return 'Preneste del 80: '+(PRA80.built?'construida':'sin construir')+' · '+PRA80.lots+' casas ('+PRA80.ins+' insulae y edificios, '+PRA80.dom+' domus) · '+PRA80.steles+' estelas · '+PRA80.npc+'/4 personajes · '+PRA80.mesh+' mallas'+(PRA80.err?' · error: '+PRA80.err:'');}
