// ============================================================ POMPEYA EN EL AÑO 80 d.C. (20/12)  ·  ?pom80=0 vuelve al mapa anterior
// Un año después de la erupción no hay ciudad que visitar: hay una llanura de pómez y ceniza de cuatro a seis metros de espesor.
// Antes el mapa era una llanura gris con un monte humeante al nordeste (el Vesubio está al noroeste de Pompeya), unas cuarenta piezas de
// tejado sueltas y unas casas genéricas. Ahora:
//  · el Vesubio al noroeste, más bajo y con la cima rota, humeando; la ladera baja hacia el sureste, donde estaba la ciudad;
//  · lo que asoma de Pompeya: las cabezas de los muros de las casas, las torres de la muralla, la parte alta del teatro y el borde del
//    anfiteatro, las columnas del templo de Júpiter y las tumbas más altas de la puerta de Herculano;
//  · un gran hueco excavado junto al foro, donde los que volvieron han bajado hasta la calle (allí están los grafitos de 324);
//  · pozos de saqueo (438), un campamento de los curadores que mandó Tito, el Sarno atascado de pómez, el mar al suroeste
//    y, al sur, la colina de Estabias con sus villas medio enterradas.
// Licencias: distancias comprimidas (a una cuarta o quinta parte); el Vesubio, mucho más cerca.
// Fuentes: Plinio el Joven, Cartas VI 16 y 20; Suetonio, Tito 8, 3-4; Dion Casio LXVI 21-24; Estrabón V 4, 8; Séneca, Cuestiones naturales VI 1;
//   Tácito, Anales XIV 17 y XV 22; Plinio, Historia natural XXXVI 154; M. Beard, Pompeya (2008); S. L. Tuck, «The Tiber and Beyond» (2019).
const POM80={on:!/[?&]pom80=0/.test(location.search),built:false,stubs:0,steles:0,npc:0,mesh:0,err:null,I:null};
const POM_C={rx:170,rz:105,y:22,pit:[-48,13,32,34,17],ves:[-330,-380]};
function pomInit(){if(!POM80.I){const I=POM80.I=ISLANDS.find(i=>i.id==='pompeii');if(I)try{GR_URB.push([I.x-620,I.z-620,I.x+620,I.z+620]);}catch(e){}}return POM80.I;}   // sin briznas verdes en todo el mapa: es ceniza
function pomShape(lx,lz,h0){
  // la ladera del Vesubio baja suave hacia el sureste: el relieve de antes, más tendido
  let h=8+(h0-10)*0.55;
  // el Vesubio, con la cima rota y un cráter que humea
  {const[vx,vz]=POM_C.ves,r=Math.hypot(lx-vx,lz-vz);if(r<300){const c=r<40?118-26*(1-r/40):lerp(118,h,Math.pow(Math.min(1,(r-40)/260),0.75));h=Math.max(h,c);}}
  // la ciudad enterrada: un llano de ceniza algo abombado sobre el espolón de lava donde estaba
  {const e=Math.hypot(lx/POM_C.rx,lz/POM_C.rz);if(e<1.4)h=lerp(POM_C.y+2*(1-Math.min(1,e)),h,tibSS(Math.max(0,(e-0.9)/0.5)));}
  // el hueco excavado junto al foro, con una rampa al este
  {const[px,pz,hx,hz,fl]=POM_C.pit,d=tibRR(lx,lz,px,pz,hx,hz,4);if(d<4)h=lerp(fl,h,tibSS(Math.max(0,d)/4));
   if(Math.abs(lz-pz)<4&&lx>px+hx-2&&lx<px+hx+16){const t=(lx-(px+hx-2))/18;h=Math.min(h,lerp(fl,POM_C.y+1.5,t));}}
  // la colina de Estabias, al sur, con su borde sobre la llanura
  {const d=tibRR(lx,lz,-180,450,90,60,20);if(d<30)h=Math.max(h,lerp(30,h,tibSS(Math.max(0,d)/30)));}
  if(lz>380&&lx>-60){const k=tibSS(Math.min(1,(lz-380)/150));h=Math.max(h,6+50*k);}
  // el Sarno, atascado de pómez, con una charca donde se ha embalsado
  {const zr=262+18*Math.sin(lx*0.012),a=Math.abs(lz-zr);if(a<14)h=Math.min(h,a<6?-1.5:lerp(-1.5,h,(a-6)/8));}
  {const e=Math.hypot((lx-110)/55,(lz-235)/24);if(e<1.2)h=Math.min(h,lerp(-1.2,h,tibSS(Math.max(0,(e-0.8)/0.4))));}
  // el mar al suroeste
  {const v=-0.59*lx+0.81*lz-541;if(v>-30)h=Math.min(h,lerp(h,-6,tibSS(Math.min(1,(v+30)/40))));}
  return h;}
if(POM80.on){const f=sqm0;SQM['pompeii']=function(k,x,z,h){const r=f(k,x,z,h);if(k==='pompeii'&&MODE==='roma'){const I=pomInit();if(I)return pomShape(x-I.x,z-I.z,r);}return r;};}
if(POM80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.pompeii){const o=SIMPLE_RO.pompeii;o.blobs=[];o.tx=-200;o.tz=60;o.tr=22;o.houses=-1;
  const ash=new THREE.Color('#9c8780'),pum=new THREE.Color('#bea69c');   // grises sin verde: el sombreador del terreno pinta hierba donde g > 0,93·r
  o.tint=function(x,z,h,c){const I=pomInit(),lx=I?x-I.x:0,lz=I?z-I.z:0;if(h<0.5)return;const k=lz>380&&lx>-60?0.75:1;c.lerp(hash(x*0.13,z*0.11)>0.5?ash:pum,k);};}
try{for(const L of[typeof ROMA_DESTS!=='undefined'?ROMA_DESTS:[],typeof ISLANDS!=='undefined'?ISLANDS:[]])for(const d of L)if(d.id==='pompeii'&&POM80.on){d.desert=true;d.green=false;}}catch(e){}   // tierra yerma: ni árboles verdes ni hierba
Object.assign(OSTC,{ash:'#7c776f',char:'#2e2925',red:'#9a3b2a',ochre:'#b98a42',canvas:'#cfc2a4'});

function pomSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);POM80.steles++;}catch(e){POM80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function pomTrack(B,I,pts,w){for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/6)),ry=Math.atan2(b[0]-a[0],b[1]-a[1]);
  for(let k=0;k<n;k++){const u0=k/n,u1=(k+1)/n,x0=I.x+a[0]+(b[0]-a[0])*u0,z0=I.z+a[1]+(b[1]-a[1])*u0,x1=I.x+a[0]+(b[0]-a[0])*u1,z1=I.z+a[1]+(b[1]-a[1])*u1,y0=terrainH(x0,z0),y1=terrainH(x1,z1);
    B.bx('dirt',(x0+x1)/2,(y0+y1)/2+0.02,(z0+z1)/2,w,0.12,Math.hypot(L/n,y1-y0)+0.2,ry,-Math.atan2(y1-y0,L/n));}}}
function pom80(I){if(!POM80.on||POM80.built||!I||I.id!=='pompeii'||MODE!=='roma')return;POM80.built=true;POM80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,Y=POM_C.y,[px,pz,phx,phz,pfl]=POM_C.pit;const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh,tombs:OST80.tombs};let seed=866080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const G=(lx,lz)=>terrainH(X(lx),Z(lz));
  // --- sendas nuevas sobre la ceniza: desde Neápolis, al campamento, al hueco y hacia Nuceria
  let gw=[-540,122];try{const S=edgeSlots('pompeii');if(S.campania)gw=[S.campania.x-I.x,S.campania.z-I.z];}catch(e){}
  pomTrack(B,I,[gw,[-420,90],[-317,30],[-250,50],[-200,60],[-120,30],[px+phx+16,pz]],3.5);pomTrack(B,I,[[px+phx+16,pz],[40,10],[120,-40],[300,0],[540,40]],3);
  pomTrack(B,I,[[-200,60],[-200,200],[-180,380]],2.5);
  // --- el hueco: paredes de casas cortadas, una fachada roja con su puerta, la calle de lava, escaleras de mano y montones de pómez
  {const x0=X(px),z0=Z(pz);B.bx('bas',x0,pfl+0.05,z0,phx*2-6,0.1,7);
   for(const[dz,col]of[[-phz+2.5,'red'],[phz-2.5,'pla']]){B.bx(col,x0,pfl+(Y-pfl)/2,z0+dz,phx*2-4,Y-pfl+0.4,1.2);for(let i=0;i<6;i++){const xx=x0-phx+8+i*(phx*2-14)/5;B.bx('char',xx,pfl+1.4,z0+dz+(dz<0?0.65:-0.65),1.6,2.8,0.1);}}
   B.bx('tuf',x0-phx+2.5,pfl+(Y-pfl)/2,z0,1.2,Y-pfl+0.4,phz*2-4);addSeg(x0-phx+2.5,z0-phz+2,x0-phx+2.5,z0+phz-2,0.6);addSeg(x0-phx+2,z0-phz+2.5,x0+phx-2,z0-phz+2.5,0.6);addSeg(x0-phx+2,z0+phz-2.5,x0+phx-2,z0+phz-2.5,0.6);
   for(const[dx,dz]of[[-14,-10],[10,22],[-22,24]]){B.bx('wood',X(px+dx),pfl+2.6,Z(pz+dz),0.12,5.2,0.12);B.bx('wood',X(px+dx+0.8),pfl+2.6,Z(pz+dz),0.12,5.2,0.12);for(let k=0;k<9;k++)B.bx('wood',X(px+dx+0.4),pfl+0.5+k*0.55,Z(pz+dz),0.9,0.07,0.07);}
   for(let i=0;i<5;i++){const a=i*1.3,x=X(px+(i%2?1:-1)*(phx+9)),z=Z(pz-phz+8+i*13);B.co('ash',x,G(px+(i%2?1:-1)*(phx+9),pz-phz+8+i*13)+1,z,3.5+rnd()*2,2.2);}
   {const hx=px+phx+12,hz=pz+6,hy=G(hx,hz);B.bx('char',X(hx),hy+0.04,Z(hz),1.7,0.12,1.7);for(const s of[-1,1]){B.bx('wood',X(hx+s*0.95),hy+0.12,Z(hz),0.2,0.3,2.1);B.bx('wood',X(hx),hy+0.12,Z(hz+s*0.95),2.1,0.3,0.2);B.bx('wood',X(hx+s*0.3),hy+0.7,Z(hz-0.6),0.1,1.4,0.1);}
    for(let k=0;k<3;k++)B.bx('wood',X(hx),hy+0.45+k*0.38,Z(hz-0.6),0.6,0.07,0.07);B.co('ash',X(hx+3),hy+0.5,Z(hz-1.5),1.6,1.1);}   // la boca del pozo, con su escalera y la ceniza sacada
   try{egxObj(X(px+phx+12),Z(pz+6),undefined,'r3:tunel','Un pozo en la ceniza','alguien ha cavado hasta un tejado',3);}catch(e){}}
  // --- el templo de Júpiter: el frente del podio en el borde del hueco y las columnas que asoman
  {const tz=pz-phz-8;B.bx('tuf',X(px),pfl+(Y-pfl)/2,Z(pz-phz+1),18,Y-pfl,1.6);for(let i=0;i<6;i++)try{addColumn(X(px-7.5+i*3),Y-1,Z(tz),0.55,3.4+(i%3)*0.8,0,'corinthian',false);}catch(e){}
   for(let i=0;i<4;i++)try{addColumn(X(px-7.5+i*5),Y-1,Z(tz-12),0.55,2.2+(i%2),0,'corinthian',false);}catch(e){}}
  // --- el teatro grande: la parte alta de la gradería y el muro de la escena
  {const cx=40,cz=50,R1=30;for(let a=-1.35;a<=1.35;a+=0.18){const x=X(cx+Math.sin(a)*R1),z=Z(cz-Math.cos(a)*R1);B.bx('tuf',x,Y+0.6,z,5.6,1.8,2.4,a);B.bx('tuf',X(cx+Math.sin(a)*(R1-3)),Y+0.1,Z(cz-Math.cos(a)*(R1-3)),5,0.6,2.4,a);}
   B.bx('tuf',X(cx),Y+1.2,Z(cz+4),44,2.8,2);for(let i=0;i<7;i++)B.bx('char',X(cx-15+i*5),Y+1.4,Z(cz+5.05),1.2,1.6,0.1);addBox(X(cx),Z(cz+4),44,2,0);}
  // --- el anfiteatro: el borde de arcos que asoma
  {const cx=125,cz=35,rx=32,rz=24;for(let k=0;k<40;k++){const a=k/40*TAU,x=X(cx+Math.cos(a)*rx),z=Z(cz+Math.sin(a)*rz),ry=-a+Math.PI/2;B.bx('tuf',x,Y+1.3,z,5.4,3,1.6,ry);if(k%2)B.bx('char',x+Math.cos(a)*0.85,Y+1.1,z+Math.sin(a)*0.85,1.4,1.8,0.1,ry);}
   for(let k=0;k<40;k+=2){const a=k/40*TAU;addCirc(X(cx+Math.cos(a)*rx),Z(cz+Math.sin(a)*rz),2.2);}}
  // --- las torres de la muralla y las puertas
  for(let k=0;k<14;k++){const a=k/14*TAU+0.2,x=X(Math.cos(a)*(POM_C.rx-8)),z=Z(Math.sin(a)*(POM_C.rz-6));if(Math.hypot(Math.cos(a)*(POM_C.rx-8)-px,Math.sin(a)*(POM_C.rz-6)-pz)<45)continue;B.bx('tuf',x,G(x-I.x,z-I.z)+1.6,z,7,3.6,7,a);B.bx('char',x,G(x-I.x,z-I.z)+2.2,z,7.1,0.9,1,a);addBox(x,z,7,7,a);}
  // --- las cabezas de los muros de las casas, en manzanas, y alguna viga quemada
  for(let gx=-150;gx<=150;gx+=20)for(let gz=-90;gz<=90;gz+=17){const lx=gx+(rnd()-0.5)*4,lz=gz+(rnd()-0.5)*4;if(Math.hypot(lx/(POM_C.rx-14),lz/(POM_C.rz-10))>1)continue;
    if(tibRR(lx,lz,px,pz,phx+12,phz+18,2)<0||Math.hypot(lx-40,lz-50)<36||Math.hypot((lx-125)/38,(lz-35)/30)<1)continue;
    for(let s=0;s<3;s++){const ax=rnd()<0.5,len=5+rnd()*11,hh=0.25+Math.pow(rnd(),2)*2,ox=lx+(rnd()-0.5)*12,oz=lz+(rnd()-0.5)*10,col=rnd()<0.2?'red':rnd()<0.5?'pla':'tuf',gy=G(ox,oz);
      B.bx(col,X(ox),gy+hh/2-0.15,Z(oz),ax?len:0.55,hh+0.3,ax?0.55:len);if(hh>0.9)addBox(X(ox),Z(oz),ax?len:0.55,ax?0.55:len,0);POM80.stubs++;}
    if(rnd()<0.25){const ox=lx+(rnd()-0.5)*8,oz=lz+(rnd()-0.5)*8;B.bx('char',X(ox),G(ox,oz)+0.4,Z(oz),0.3,0.3,4+rnd()*3,rnd()*3,0.35);}}
  // --- las tumbas más altas de la puerta de Herculano, junto al camino que salía al noroeste
  for(let i=0;i<7;i++){const t=i/6,lx=-150-t*80+(i%2?7:-7),lz=-60-t*50+(i%2?-5:5),x=X(lx),z=Z(lz),gy=G(lx,lz),h=0.8+rnd()*2.2;B.bx(i%3?'mar':'pla',x,gy+h/2-0.2,z,3.4,h+0.4,3.4);if(i%3===0)B.cy('mar',x,gy+h+0.5,z,1.3,1);addBox(x,z,3.4,3.4,0);}
  // --- árboles muertos y cepas asomando en la ceniza
  for(let i=0;i<70;i++){const lx=(rnd()-0.5)*980,lz=(rnd()-0.5)*700-60;if(Math.hypot(lx/POM_C.rx,lz/POM_C.rz)<1.1)continue;const gy=G(lx,lz);if(gy<1)continue;const h=1+rnd()*4;B.cy('char',X(lx),gy+h/2,Z(lz),0.12+rnd()*0.15,h);if(rnd()<0.5)B.bx('char',X(lx)+0.6,gy+h*0.7,Z(lz),1.4,0.12,0.12,rnd()*3,0.5);}
  // --- el campamento de los curadores de Campania: tiendas, una mesa con tablillas, una groma y el tablón con los nombres
  {const cx=-200,cz=60;for(const[dx,dz]of[[-10,-6],[8,-8],[-6,10]]){const x=X(cx+dx),z=Z(cz+dz),gy=G(cx+dx,cz+dz);B.co('canvas',x,gy+1.5,z,3,3);B.cy('wood',x,gy+1.7,z,0.06,3.4);addCirc(x,z,2.8);}
   {const x=X(cx+2),z=Z(cz+4),gy=G(cx+2,cz+4);B.bx('wood',x,gy+0.8,z,3,0.1,1.2);for(const[a,b]of[[-1.3,-0.5],[1.3,-0.5],[-1.3,0.5],[1.3,0.5]])B.bx('wood',x+a,gy+0.4,z+b,0.1,0.8,0.1);for(let k=0;k<5;k++)B.bx('ochre',x-1+k*0.5,gy+0.88,z,0.35,0.05,0.25);addBox(x,z,3,1.2,0);}
   {const x=X(cx+14),z=Z(cz+6),gy=G(cx+14,cz+6);B.bx('wood',x,gy+1.2,z,0.1,2.4,0.1);B.bx('wood',x,gy+2.4,z,1.6,0.06,0.06);B.bx('wood',x,gy+2.4,z,0.06,0.06,1.6);for(const[a,b]of[[0.8,0],[-0.8,0],[0,0.8],[0,-0.8]])B.bx('char',x+a,gy+1.9,z+b,0.03,1,0.03);}
   {const x=X(cx-16),z=Z(cz+2),gy=G(cx-16,cz+2);B.bx('pla',x,gy+1.6,z,0.2,1.8,3.6);for(const s of[-1.6,1.6])B.bx('wood',x,gy+1,z+s,0.15,2,0.15);for(let k=0;k<8;k++)B.bx('char',x+0.11,gy+2.2-(k>>1)*0.3,z-1+(k&1)*1.6-0.4,0.02,0.08,1);addBox(x,z,0.3,3.6,0);}
   for(let k=0;k<2;k++){const x=X(cx+20+k*6),z=Z(cz-12),gy=G(cx+20+k*6,cz-12);B.bx('wood',x,gy+0.9,z,1.8,0.5,3.2);for(const s of[-1,1])B.cy('wood',x+s*1,gy+0.55,z+0.8,0.55,0.15);addBox(x,z,1.8,3.2,0);}}
  // --- Estabias: las villas medio enterradas en el borde de la colina
  for(const[lx,lz,w,d]of[[-210,405,30,16],[-150,410,24,14]]){const x=X(lx),z=Z(lz),gy=G(lx,lz);B.bx('pla',x,gy+1,z,w,2.4,d);ostRoof(B,x,gy+2.2,z,w,d,'tile');for(let i=0;i<Math.floor(w/4);i++)try{addColumn(x-w/2+2+i*4,gy,z+d/2+2,0.28,1.8,0,'doric',false);}catch(e){}addBox(x,z,w,d,0);}
  // --- el humo del Vesubio
  try{const[vx,vz]=POM_C.ves;isl3Smoke(X(vx),G(vx,vz)+14,Z(vz),12,45);}catch(e){}
  B.flush();
  POM80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;OST80.tombs=c0.tombs;
  pom80Steles(I);}

function pom80Steles(I){const mb='M. Beard, Pompeya. Historia y leyenda de una ciudad romana (2008)',tu='S. L. Tuck, «The Tiber and Beyond» (2019)';
  pomSt(I,'pom_escala','La llanura gris','POMPEII','Donde estaba Pompeya hay ahora una llanura de piedra pómez y ceniza, de cuatro a seis metros de espesor. Solo asoman las cabezas de los muros, las torres y lo más alto del teatro y del anfiteatro. En el juego todo está más cerca: el Vesubio, por ejemplo, está en realidad a unos diez kilómetros.',-290,62,I,R_(['Plinio el Joven, Cartas VI 16 y 20'],[mb],['Distancias comprimidas; el Vesubio, mucho más cerca.']));
  pomSt(I,'pom_vesubio','El Vesubio','VESVVIVS','Antes de la erupción era un monte verde, con viñas hasta muy arriba. Estrabón, el geógrafo, ya se fijó en que su cima era de piedra quemada, como si hubiera ardido, pero nadie sabía que era un volcán. Ahora es más bajo: la cima saltó por los aires y todavía humea.',-300,-150,I,R_(['Estrabón V 4, 8'],[mb],['Forma del monte, aproximada.']));
  pomSt(I,'pom_hueco','El hueco del foro','CVNICVLVS','Aquí han cavado hasta el suelo de la calle. Unos son pompeyanos que vuelven a buscar lo suyo: el dinero escondido, las estatuas de casa, el mármol. Otros vienen a saquear. Mira las paredes: todavía se leen los carteles y los grafitos que la gente pintaba y rayaba.',-50,10,I,R_(['Suetonio, Tito 8, 4'],[mb]));
  pomSt(I,'pom_jupiter','El templo de Júpiter','CAPITOLIVM','Al fondo del foro estaba el templo de Júpiter, Juno y Minerva, con el Vesubio detrás. El terremoto de hace diecisiete años lo dañó, y todavía lo estaban arreglando cuando llegó la erupción. Ahora solo asoman las columnas.',-30,-50,I,R_(['Séneca, Cuestiones naturales VI 1'],[mb],['Altura de lo que asoma, aproximada.']));
  pomSt(I,'pom_terremoto','El terremoto del 62','TERRAEMOTVS','Diecisiete años antes de la erupción, un terremoto sacudió la Campania. En Pompeya se cayeron casas y templos, y muchos aún estaban en obras en el 79: andamios, columnas a medio tallar, mosaicos sin acabar. Nadie pensó que era un aviso del volcán.',8,-64,I,R_(['Séneca, Cuestiones naturales VI 1','Tácito, Anales XV 22'],[mb]));
  pomSt(I,'pom_teatro','El teatro','THEATRVM','Esta curva de piedra es la parte de arriba de la gradería del teatro grande, donde cabían unas cinco mil personas. Al lado había otro teatro cubierto, más pequeño, para la música y los recitales.',40,88,I,R_([],[mb]));
  pomSt(I,'pom_anfiteatro','El anfiteatro','AMPHITHEATRVM','El anfiteatro de Pompeya es el más antiguo que se conoce, de hace ciento cincuenta años. En el 59 los de Pompeya y los de la vecina Nuceria se pelearon durante unos juegos, y el Senado prohibió los espectáculos en Pompeya durante diez años.',125,-2,I,R_(['Tácito, Anales XIV 17'],[mb]));
  pomSt(I,'pom_muralla','Las torres','MVRVS','Pompeya era una ciudad osca que se alió con Roma. Cuando se rebeló, en el 89 a.C., Sila la sitió, y pocos años después llegaron colonos romanos: desde entonces se llamaba colonia Cornelia Veneria Pompeianorum. Las torres de la muralla son lo que mejor se ve ahora.',-165,-10,I,R_([],[mb]));
  pomSt(I,'pom_tumbas','Las tumbas de la puerta de Herculano','SEPVLCRA','A la salida de la ciudad, junto al camino de Herculano, estaban las tumbas de las familias ricas, con bancos para descansar y letreros con sus nombres. Asoman las más altas.',-200,-100,I,R_([],[mb]));
  pomSt(I,'pom_sarno','El Sarno','SARNVS','Por este río subían y bajaban barcas con las mercancías de Nola, Nuceria y Acerras: Pompeya era su puerto. Ahora está atascado de pómez y se ha encharcado. La costa también ha cambiado: el mar está más lejos que antes.',60,232,I,R_(['Estrabón V 4, 8'],[mb]));
  pomSt(I,'pom_estabias','Estabias','STABIAE','En esta colina había villas con vistas a la bahía. En su playa pasó la última noche Plinio el Viejo, que había cruzado el golfo con sus barcos para ayudar. Las villas están medio enterradas, como Pompeya.',-180,385,I,R_(['Plinio el Joven, Cartas VI 16'],[mb],['La colina real está a unos cuatro kilómetros.']));
  pomSt(I,'pom_herculano','Herculano y Oplontis','HERCVLANEVM','Al otro lado del Vesubio, junto al mar, Herculano quedó bajo una capa mucho más gruesa, de más de veinte metros, que se endureció como piedra: allí no se puede cavar. También desaparecieron las villas de Oplontis, entre ellas una que fue de la familia de Popea, la esposa de Nerón.',-420,-40,I,R_([],[mb],['Herculano y Oplontis no están en el mapa.']));
  pomSt(I,'pom_curatores','Los curadores de Campania','CVRATORES','El emperador Tito sorteó a dos antiguos cónsules para que se ocuparan de la Campania: miden lo que era de cada uno, buscan a los herederos y reparten ayuda. Los bienes de los muertos sin herederos se usan para reconstruir. Tito vino en persona después de la erupción, y esta primavera ha vuelto.',-222,82,I,R_(['Suetonio, Tito 8, 3-4','Dion Casio LXVI 24'],[tu]));
  pomSt(I,'pompeya','Pompeya, sepultada','POMPEII','Bajo esta llanura gris está Pompeya, una ciudad de unos diez o doce mil habitantes, enterrada por cuatro a seis metros de piedra pómez y ceniza. Tito ha mandado que los bienes de los muertos que no tienen herederos se usen para reconstruir las ciudades dañadas, y este año ha vuelto a la Campania.',-250,40,I,R_(['Suetonio, Tito 8, 3-4','Dion Casio LXVI 24, 1'],[mb]));   // antes estaba en el mapa de Neápolis (misiones 305 y clase 416 la buscan por su id)
  pomSt(I,'pom_fecha','¿Cuándo fue?','QVANDO','Plinio el Joven escribió que la erupción empezó «nueve días antes de las calendas de septiembre», el 24 de agosto. Pero en el siglo XXI se encontró en una pared de Pompeya una fecha escrita con carbón, de mediados de octubre, y frutas de otoño en las casas: quizá fue en otoño.',-178,82,I,R_(['Plinio el Joven, Cartas VI 16, 4'],[mb],['La inscripción de octubre es un hallazgo de 2018: aquí se cuenta como una nota de hoy.']));}

// ---------------------------------------------------------------- cuatro personajes inventados
const POM_NPC={
 cur:{at:['pom_curatores','pom_fecha'],dx:-4,dz:5,ic:'📜',name:'Lucio Cecilio, escribano',sub:'trabaja para los curadores',look:{chiton:'#e6dcc6',himation:'#6a5a7a',hair:'#3a2a1e'},
  hi:'«¿Vienes a reclamar una casa? Dime tu nombre, el de tu padre y en qué calle vivíais. Aquí lo apuntamos todo en tablillas».',
  t:[['¿Cómo sabéis qué era de cada uno?','Por los registros del censo que se salvaron en Nuceria y en Neápolis, por los testigos y por lo que se ve al cavar: los agrimensores marcan dónde estaban las casas con la groma, esa cruz con plomadas.'],
     ['¿Y si no queda nadie de la familia?','Entonces lo suyo pasa al fisco, y el emperador ha mandado que se use para ayudar a las ciudades que acogen a los que huyeron. Es trabajo triste, pero útil.']],src:'Suetonio, Tito 8, 3-4. Nombre inventado.'},
 pum:{at:['pom_escala','pom_vesubio'],dx:5,dz:4,ic:'🪨',name:'Nerea, recoge piedra pómez',sub:'la vende en Neápolis',look:{female:true,short:true,noHimation:true,chiton:'#c8bca4',hair:'#2b1d14'},
  hi:'«Mira qué ligera: flota en el agua. Ahora hay pómez para mil años».',
  t:[['¿Para qué sirve?','Los escribas la usan para alisar el papiro y los pergaminos; en las termas, para frotarse los pies; los broncistas, para pulir. Plinio la menciona en su Historia natural.'],
     ['¿No te da miedo estar aquí?','Un poco, cuando tiembla. Pero el monte ya está tranquilo, solo humea. Y mi familia necesita las monedas.']],src:'Plinio, Historia natural XXXVI 154. Nombre inventado.'},
 vit:{at:['pom_sarno','pom_anfiteatro'],dx:-5,dz:-4,ic:'🍇',name:'Calpurnia, viñadora de Nuceria',sub:'busca sus cepas',look:{female:true,chiton:'#8a7a5a',himation:'#5a6a4a',hair:'#4a3626'},
  hi:'«Aquí tenía la viña: vino de la ladera del Vesubio, de lo mejor de Campania. Ahora solo asoman los palos».',
  t:[['¿Volverás a plantar?','Sí. Los viejos dicen que la tierra de volcán es muy buena, y Estrabón escribió que por eso las laderas del Vesubio son tan fértiles. Tardará años, pero las viñas volverán.'],
     ['¿Dónde vive tu familia ahora?','En Nuceria, que se salvó porque está más lejos y el viento soplaba hacia el otro lado. Acogemos a unos primos de Pompeya en casa.']],src:'Estrabón V 4, 8. Nombre inventado.'},
 bar:{at:['pom_estabias','pom_sarno'],dx:5,dz:-4,ic:'⛵',name:'Marco, barquero de Surrento',sub:'lleva gente y cosas por la bahía',look:{short:true,noHimation:true,chiton:'#5a6a7a',hair:'#1f1812',beard:true},
  hi:'«Aquel día sacamos a quien pudimos de las playas. El mar se retiraba y volvía, y caían piedras en las barcas».',
  t:[['¿Qué viste?','Una nube como un pino, altísima, que se volvió oscura. Plinio, el almirante, venía de Miseno con sus barcos grandes: una tal Rectina, que vivía al pie del monte, le había mandado un mensaje pidiendo ayuda.'],
     ['¿Y ahora?','Ahora llevo a los que vuelven a cavar, y les traigo herramientas y comida. Mientras haya gente aquí, habrá trabajo para las barcas.']],src:'Plinio el Joven, Cartas VI 16 y 20. Nombre inventado.'}};
const POM_P={};
QJ.h.pom=function(arg){const D=POM_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['pom80',()=>{if(!POM80.on||!qjRO()||HJ_OFF)return;for(const k in POM_NPC){const D=POM_NPC[k];if(POM_P[k])continue;POM_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:pom:'+k,D.name,D.sub);if(POM_P[k])POM80.npc++;}}]);

function pom80Report(){if(!POM80.on)return 'Pompeya del 80: apagada (?pom80=0)';if(MODE!=='roma')return 'Pompeya del 80: solo en el modo Roma';
  return 'Pompeya del 80: '+(POM80.built?'construida':'sin construir')+' · '+POM80.stubs+' cabezas de muro · '+POM80.steles+' estelas · '+POM80.npc+'/4 personajes · '+POM80.mesh+' mallas'+(POM80.err?' · error: '+POM80.err:'');}
// los biomas (222) repasan el color del suelo y vuelven a meter hierba a manchas: Pompeya queda fuera, toda ella bajo la ceniza
if(POM80.on&&typeof bioOf==='function'){const f=bioOf;bioOf=function(I){if(I&&I.id==='pompeii'&&MODE==='roma')return null;return f.apply(this,arguments);};}
