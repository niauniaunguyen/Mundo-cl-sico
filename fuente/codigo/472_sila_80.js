// ============================================================ LA SILA EN EL AÑO 80 d.C. (21/12)  ·  ?sil80=0 vuelve al mapa anterior
// La Sila es un destino de naturaleza (093): el bosque (123, 125), la fauna (124), los oficios (132), el carbonero (098), cuatro hornos
// y el altar de Silvano, y encima (317) tres conos de pez y unos troncos. Se conserva todo eso y se añade el trabajo del bosque tal
// como lo describe Dionisio de Halicarnaso:
//  · un arroyo de montaña (el alto Neto) con troncos que bajan por el agua;
//  · la fábrica de pez de la compañía de publicanos: hornos cerrados con su canal, calderas, leña, tinajas, chozas y la casa del capataz,
//    y junto a ella pinos sangrados para la resina;
//  · el campamento de los leñadores: troncos apilados, el foso de aserrar, el cobertizo de los remos y las pértigas, y una yunta de
//    bueyes arrastrando un tronco para mástil;
//  · el almacén de la compañía junto al camino, con mulas cargadas; el campamento de verano de los pastores; un grupo de pinos enormes.
// Licencias: los troncos por el arroyo son una suposición (Dionisio solo dice que se llevan a los puertos); las distancias, reducidas.
// Fuentes: Dionisio de Halicarnaso, Antigüedades romanas XX 15; Estrabón VI 1, 4, 9 y 13; Plinio XIV 127 y XVI 52-60; Cicerón, Bruto
//   85-88; Gelio X 3, 19; Diodoro XVI 15; Ovidio, Metamorfosis XV 315; Parque Nacional de la Sila.
const SIL80={on:!/[?&]sil80=0/.test(location.search),built:false,steles:0,npc:0,mesh:0,err:null,I:null,cache:{}};
const SIL_C={pw:[-120,-200,48,34],lc:[166,-128,36,28],sc:[-280,-380,32,26],st:[-262,34,22,16],gp:[-60,-430,22,22]};
const SIL_RIV=[[210,420],[225,200],[220,0],[235,-200],[220,-400],[210,-600]],SIL_RIVH=[40,36,30,22,14,6];
function silInit(){if(!SIL80.I)SIL80.I=ISLANDS.find(i=>i.id==='sila');return SIL80.I;}
function silSS(t){return tibSS(Math.max(0,Math.min(1,t)));}
// el arroyo: distancia al cauce y altura del lecho en ese punto
function silRiv(lx,lz){let best=1e9,bh=0;for(let i=0;i<SIL_RIV.length-1;i++){const a=SIL_RIV[i],b=SIL_RIV[i+1],t=paeSegT(lx,lz,a,b),d=Math.hypot(lx-a[0]-(b[0]-a[0])*t,lz-a[1]-(b[1]-a[1])*t);
  if(d<best){best=d;bh=lerp(SIL_RIVH[i],SIL_RIVH[i+1],t);}}return[best,bh];}
if(SIL80.on){const f=sqm0;SQM['sila']=function(k,x,z,h){let r=f(k,x,z,h);if(k!=='sila'||MODE!=='roma')return r;const I=silInit();if(!I)return r;const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));
  if(m>=575)return r;let v=r;
  // las explanadas de los campamentos, al nivel de su centro
  for(const key in SIL_C){const[cx,cz,hx,hz]=SIL_C[key],d=tibRR(lx,lz,cx,cz,hx,hz,4);if(d<16){let c=SIL80.cache[key];if(c===undefined)c=SIL80.cache[key]=f(k,I.x+cx,I.z+cz,h);v=lerp(c,v,silSS(d/16));}}
  // el cauce del arroyo
  const[d,hb]=silRiv(lx,lz);if(d<26&&v>hb)v=d<4?hb-0.8:lerp(hb,v,silSS((d-4)/22));
  return m>515?lerp(v,r,silSS((m-515)/60)):v;};}
// los campamentos se reservan antes de plantar el bosque (093 lo planta en su «extra», y el mapa fiel de 317 se construía después)
if(SIL80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.sila){const o=SIMPLE_RO.sila,ex=o.extra;o.extra=function(I){if(MODE!=='roma'||!I||I.id!=='sila')return ex?ex.apply(this,arguments):undefined;
  const R=[];for(const key in SIL_C){const[cx,cz,hx,hz]=SIL_C[key];R.push({x:I.x+cx,z:I.z+cz,w:hx*2+10,d:hz*2+10,a:0,reserve:true,noFlat:true});}
  for(let z=-480;z<=480;z+=8){const x=SIL_RIV.reduce((p,q,i,A)=>{if(i===0)return p;const a=A[i-1];return(z<=a[1]&&z>=q[1])?lerp(a[0],q[0],(z-a[1])/(q[1]-a[1])):p;},null);if(x!==null)R.push({x:I.x+x,z:I.z+z,w:16,d:10,a:0,reserve:true,noFlat:true});}
  R.push({x:I.x+205,z:I.z-250,w:30,d:60,a:0,reserve:true,noFlat:true});
  const n0=footprints.length;footprints.push(...R);try{if(ex)ex.apply(this,arguments);}finally{footprints.splice(n0,R.length);}
  try{sil80(I);}catch(e){SIL80.err='mapa: '+String(e.message||e).slice(0,80);}};}
if(SIL80.on&&typeof MF!=='undefined'&&MF.sila)MF.sila.build=function(){};
Object.assign(OSTC,{bark:'#5a4632',pinec:'#2f4a2e',strm:'#4a6a70',thatch:'#9a8458',char:OSTC.char||'#2a2420',pitch:'#1a1612'});

function silSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);SIL80.steles++;}catch(e){SIL80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function silHut(B,x,z,r){const y=terrainH(x,z);B.cy('wood',x,y+1.1,z,r,2.2);B.co('thatch',x,y+3.2,z,r+0.4,2.4);B.bx('dark',x,y+0.9,z+r-0.02,0.9,1.8,0.1);addCirc(x,z,r);}
function silPine(B,x,z,r,h,tap){const y=terrainH(x,z);B.cy('bark',x,y+h/2,z,r,h);B.co('pinec',x,y+h*0.78,z,r*6.5,h*0.35);B.co('pinec',x,y+h*0.95,z,r*4.6,h*0.25);addCirc(x,z,r+0.2);
  if(tap){B.bx('field',x,y+1.4,z+r+0.01,r*1.1,1.2,0.06);B.cy('brk',x,y+0.65,z+r+0.35,0.22,0.35);}}

function sil80(I){if(!SIL80.on||SIL80.built||!I||I.id!=='sila'||MODE!=='roma')return;SIL80.built=true;SIL80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,C=SIL_C,G=(lx,lz)=>terrainH(X(lx),Z(lz)),logs=[],m0=OST80.mesh;
  const log=(lx,lz,y,r,L,ry)=>logs.push([ostGeo().cyl,ostM(X(lx),y,Z(lz),r,L,r,ry,Math.PI/2)]);
  let seed=872080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  // --- el arroyo (el alto Neto): el agua y unos troncos que bajan flotando
  for(let i=0;i<SIL_RIV.length-1;i++){const a=SIL_RIV[i],b=SIL_RIV[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=Math.atan2(b[0]-a[0],b[1]-a[1]);
    for(let t=0;t<L;t+=4){const lx=a[0]+(b[0]-a[0])*t/L,lz=a[1]+(b[1]-a[1])*t/L;if(Math.abs(lz)>500)continue;const hb=lerp(SIL_RIVH[i],SIL_RIVH[i+1],t/L);B.bx('strm',X(lx),hb-0.42,Z(lz),8.6,0.3,4.8,ry);}}
  for(let k=0;k<7;k++){const lz=-262-k*13,[,hb]=silRiv(230,lz),x=lerp(235,220,(lz+200)/-200)+(rnd()-0.5)*3;log(x,lz,hb-0.1,0.42,9,(rnd()-0.5)*0.5);}
  // --- la fábrica de pez de la compañía
  {const[px,pz]=C.pw,y=G(px,pz);
   for(let i=0;i<5;i++){const kx=px-32+i*14,kz=pz-8,ky=G(kx,kz);B.cy('tuf',X(kx),ky+1.4,Z(kz),3.2,2.8);B.co('char',X(kx),ky+3.6,Z(kz),3.3,1.8);B.bx('dark',X(kx),ky+0.7,Z(kz+3.2),1,1.2,0.2);
     B.bx('pitch',X(kx),ky+0.12,Z(kz+5.2),0.5,0.24,4,0);B.cy('pitch',X(kx),ky+0.45,Z(kz+7.6),0.9,0.9);addCirc(X(kx),Z(kz),3.3);addCirc(X(kx),Z(kz+7.6),0.9);}
   // leña de pino rajada, en pilas
   for(let i=0;i<4;i++){const wx=px-30+i*18,wz=pz-26;for(let k=0;k<12;k++)log(wx-3+(k%4)*1.6,wz,G(wx,wz)+0.4+Math.floor(k/4)*0.75,0.38,4,Math.PI/2);addBox(X(wx),Z(wz),7,4,0);}
   // calderas al fuego y tinajas de pez
   for(let i=0;i<3;i++){const cx=px-14+i*14,cz=pz+14,cy=G(cx,cz);B.cy('char',X(cx),cy+0.15,Z(cz),1.6,0.3);for(let k=0;k<3;k++){const a=k*2.1;B.bx('tuf',X(cx+Math.cos(a)*1.1),cy+0.5,Z(cz+Math.sin(a)*1.1),0.5,1,0.5);}B.cy('pitch',X(cx),cy+1.3,Z(cz),1.1,1.0);addCirc(X(cx),Z(cz),1.6);}
   for(let i=0;i<24;i++){const jx=px+12+(i%8)*1.6,jz=pz+24+Math.floor(i/8)*1.8,jy=G(jx,jz);B.cy('brk',X(jx),jy+0.6,Z(jz),0.45,1.2);B.co('pitch',X(jx),jy+1.35,Z(jz),0.35,0.3);}addBox(X(px+17.6),Z(pz+25.8),14,6,0);
   // las chozas de los trabajadores y la casa del capataz
   for(const[hx,hz]of[[px-36,pz+22],[px-28,pz+28],[px-40,pz+30]])silHut(B,X(hx),Z(hz),2.4);
   try{ostDomus(B,I,px+36,pz-20,12,10,false);}catch(e){}
   // pinos sangrados alrededor
   for(let i=0;i<10;i++){const a=i/10*Math.PI*2,tx=px+60+Math.cos(a)*12,tz=pz-10+Math.sin(a)*14;silPine(B,X(tx),Z(tz),0.45,15+rnd()*4,true);}}
  // --- el campamento de los leñadores
  {const[lx0,lz0]=C.lc;
   for(let s=0;s<3;s++){const sx=lx0-20+s*14,sz=lz0-14,sy=G(sx,sz);for(let k=0;k<9;k++)log(sx,sz-4+(k%3)*1.5,sy+0.6+Math.floor(k/3)*1.2,0.65,11,0);addBox(X(sx),Z(sz),12,5,0);}
   // el foso de aserrar: el tronco sobre el foso, un aserrador arriba y otro abajo
   {const fx=lx0+14,fz=lz0+2,fy=G(fx,fz);B.bx('dark',X(fx),fy+0.02,Z(fz),2,0.05,8);for(const dz of[-3.4,3.4])B.bx('wood',X(fx),fy+0.5,Z(fz+dz),3,1,0.4);B.bx('wood',X(fx),fy+1.25,Z(fz),0.9,0.7,9);B.bx('brz',X(fx),fy+1.4,Z(fz+1),0.04,2.6,0.25);addBox(X(fx),Z(fz),3,9,0);
    try{const p=makePerson({short:true,noHimation:true,chiton:'#8a7a62',hair:'#2f241a',beard:true});p.position.set(X(fx),fy+1.6,Z(fz+1.6));p.rotation.y=Math.PI;scene.add(p);
        const q=makePerson({short:true,noHimation:true,chiton:'#7a6a52',hair:'#1a1410'});q.position.set(X(fx),fy-0.9,Z(fz+0.4));scene.add(q);}catch(e){}}
   // el cobertizo de los remos y las pértigas
   {const ox=lx0-14,oz=lz0+16,oy=G(ox,oz);for(const[a,b]of[[-6,-3],[6,-3],[-6,3],[6,3]])B.cy('wood',X(ox+a),oy+1.6,Z(oz+b),0.15,3.2);B.bx('thatch',X(ox),oy+3.3,Z(oz),13.5,0.3,7.5);
    B.bx('wood',X(ox),oy+0.8,Z(oz),8,0.15,2);for(let k=0;k<9;k++)B.bx('wood',X(ox-4+k),oy+1.7,Z(oz+2.6),0.12,3.4,0.3,0,0.25);for(let k=0;k<6;k++)B.bx('wood',X(ox-5+k*2),oy+0.3+k*0.02,Z(oz-2),0.18,0.18,6);addBox(X(ox),Z(oz),13,7,0);}
   for(const[hx,hz]of[[lx0+24,lz0+18],[lx0+30,lz0+10]])silHut(B,X(hx),Z(hz),2.2);
   // tocones donde se ha talado
   for(let i=0;i<14;i++){const tx=lx0-40+rnd()*80,tz=lz0-60+rnd()*25,ty=G(tx,tz);B.cy('bark',X(tx),ty+0.35,Z(tz),0.5+rnd()*0.3,0.7);}}
  // --- la yunta: dos bueyes arrastran un tronco para mástil hacia el arroyo
  {const bx=200,bz=-236,by=G(bx,bz);try{for(const s of[-1,1]){const g=grp(X(bx+s*0.8),by,Z(bz),Math.PI);oxGeo(g,s<0?'#8a6a4a':'#b09a78');}
     B.bx('wood',X(bx),by+1.55,Z(bz+0.6),2.4,0.2,0.25);B.bx('wood',X(bx),by+0.9,Z(bz+6),0.15,0.15,10);addBox(X(bx),Z(bz),2.6,3,0);}catch(e){SIL80.err='bueyes: '+String(e.message||e).slice(0,80);}
   log(bx,bz+17,G(bx,bz+17)+0.6,0.6,22,0);addBox(X(bx),Z(bz+17),1.4,22,0);
   try{const p=makePerson({short:true,noHimation:true,chiton:'#9a8a62',hair:'#3a2a1e',beard:true,staff:true});p.position.set(X(bx+2.2),by,Z(bz-1));p.rotation.y=Math.PI;scene.add(p);}catch(e){}}
  // --- el almacén de la compañía junto al camino, con mulas cargadas de odres de pez
  {const[sx,sz]=C.st;try{ostInsula(B,I,sx,sz,20,10,1,false,false);}catch(e){}const y=G(sx,sz+9);for(let i=0;i<10;i++){B.cy('brk',X(sx-8+i*1.6),y+0.6,Z(sz+9),0.45,1.2);B.co('pitch',X(sx-8+i*1.6),y+1.35,Z(sz+9),0.35,0.3);}addBox(X(sx),Z(sz+9),16,1.2,0);
   for(let i=0;i<3;i++)try{donkey(X(sx+14+i*3),Z(sz+14),Math.PI/2);}catch(e){}
   B.bx('wood',X(sx-4),y+0.9,Z(sz+13),3,0.15,1.4);B.bx('pla',X(sx-4.5),y+1,Z(sz+13),0.8,0.05,0.6);addBox(X(sx-4),Z(sz+13),3,1.4,0);}
  // --- el campamento de verano de los pastores
  {const[cx,cz]=C.sc,y=G(cx,cz);for(const[hx,hz]of[[cx-8,cz-6],[cx+4,cz-10],[cx+12,cz+2]])silHut(B,X(hx),Z(hz),2.6);
   for(let i=0;i<36;i++){const a=i/36*Math.PI*2,px=cx-10+Math.cos(a)*11,pz=cz+12+Math.sin(a)*8;B.cy('wood',X(px),G(px,pz)+0.7,Z(pz),0.1,1.4);}
   try{const fl=grp(X(cx-10),G(cx-10,cz+12),Z(cz+12),0);for(let i=0;i<14;i++)sheep(fl,rr(-8,8),rr(-5,5));}catch(e){}
   B.bx('wood',X(cx+6),y+1.1,Z(cz+8),3,0.12,1);for(let k=0;k<5;k++)B.cy('pla',X(cx+4.9+k*0.55),y+1.32,Z(cz+8),0.22,0.3);B.cy('char',X(cx),y+0.1,Z(cz+3),0.8,0.2);addBox(X(cx+6),Z(cz+8),3,1,0);}
  // --- los pinos enormes
  {const[gx,gz]=C.gp;for(let i=0;i<7;i++){const a=i*0.9,r=4+i*2.2;silPine(B,X(gx+Math.cos(a)*r),Z(gz+Math.sin(a)*r),0.9+rnd()*0.3,34+rnd()*10,false);}}
  // --- las sendas
  try{praRoad(B,I,[[-60,0],[-90,-110],[C.pw[0],C.pw[1]+30]],3);praRoad(B,I,[[60,-20],[120,-80],[C.lc[0]-20,C.lc[1]]],3);praRoad(B,I,[[C.lc[0]+10,C.lc[1]-30],[200,-220],[205,-330]],3);
      praRoad(B,I,[[C.st[0]+6,C.st[1]-10],[-200,-90],[C.pw[0]-30,C.pw[1]+20]],3);praRoad(B,I,[[C.pw[0]-40,C.pw[1]-30],[-230,-300],[C.sc[0]+10,C.sc[1]+20]],3);}catch(e){}
  B.flush();
  if(logs.length){const m=new THREE.Mesh(mergeGeos(logs),lam('#6e5236'));m.castShadow=true;m.receiveShadow=true;scene.add(m);OST80.mesh++;}
  SIL80.mesh=OST80.mesh-m0;OST80.mesh=m0;
  sil80Steles(I);}

function sil80Steles(I){const C=SIL_C;
  silSt(I,'sil_pez','La compañía de la pez','SOCIETAS PICARIA','Según Dionisio de Halicarnaso, cuando los brucios se sometieron a Roma entregaron la mitad de la Sila, y desde entonces la pez del bosque es del Estado: se arrienda a compañías de publicanos, que pagan una buena suma y se quedan con la ganancia. Cicerón cuenta que, hace más de doscientos años, unas muertes en la fábrica de pez de la Sila acabaron en un juicio famoso en Roma, en el que los publicanos tuvieron que defenderse ante los cónsules.',C.st[0]+4,C.st[1]+26,I,R_(['Dionisio de Halicarnaso XX 15','Cicerón, Bruto 85-88'],[]));
  silSt(I,'sil_hornos','Cómo se hace la pez','PIX','Plinio lo explica: se corta en trozos la madera de pino más resinosa, se mete en hornos cerrados y se pone fuego alrededor. Con el calor, la madera suda: primero sale un líquido claro como el agua, que corre por un canal; luego otro más espeso, que es la pez. Se cuece otra vez en calderas para espesarla. La pez brucia es la mejor de Italia para recubrir por dentro las tinajas de vino.',C.pw[0]-6,C.pw[1]+4,I,R_(['Plinio XVI 52-53 y XIV 127'],[],['La forma de los hornos es una reconstrucción.']));
  silSt(I,'sil_resina','Los pinos sangrados','RESINA','A los pinos vivos se les hace un corte en la corteza, y la resina va cayendo poco a poco en un cuenco de barro. Se recoge cada pocos días. Un pino sangrado con cuidado da resina durante años; si se le hiere demasiado, se seca. Plinio dice que el árbol tiene que «llorar» y que no hay que abrirle más de una herida a la vez.',C.pw[0]+48,C.pw[1]+12,I,R_(['Plinio XVI 56-60'],[]));
  silSt(I,'sil_dionisio','El bosque inmenso','SILVA SILA','Dionisio de Halicarnaso dice que la Sila se extiende setecientos estadios, unos ciento treinta kilómetros, llena de abetos, pinos, hayas y robles, y regada por muchos arroyos. Los árboles que crecen cerca del mar y de los ríos se cortan enteros y se llevan a los puertos: bastan para los barcos y las casas de toda Italia.',C.lc[0]-4,C.lc[1]-36,I,R_(['Dionisio de Halicarnaso XX 15','Estrabón VI 1, 9'],[]));
  silSt(I,'sil_remos','Remos, pértigas y cuencos','REMI','Los árboles que están lejos del agua no se pueden arrastrar enteros. Según Dionisio, se cortan allí mismo y se hacen con ellos remos, pértigas y objetos para la casa, que los hombres bajan a hombros. En este cobertizo se desbastan los remos: un remo de galera tiene que ser largo, recto y sin nudos.',C.lc[0]-28,C.lc[1]+26,I,R_(['Dionisio de Halicarnaso XX 15'],[]));
  silSt(I,'sil_mastiles','Un tronco para mástil','MALVS','Los pinos de la Sila crecen rectos y muy altos: de un solo tronco sale el mástil de una nave. Para moverlo se le atan cadenas y lo arrastran yuntas de bueyes hasta el agua o hasta el camino. Es un trabajo lento: un tronco así pesa más que muchos bueyes juntos.',188,-262,I,R_(['Dionisio de Halicarnaso XX 15'],[],['Cómo se arrastraban aquí los troncos no está descrito; esto es una suposición.']));
  silSt(I,'sil_rio','El arroyo','FLVMEN','De la Sila nacen muchos ríos: el Neto baja hacia Crotona y el Crati, hacia Turios. En primavera, con el deshielo, llevan mucha agua, y es posible que los leñadores aprovecharan la corriente para bajar los troncos. Nota de hoy: los grandes lagos de la Sila, como el Arvo, el Ampollino o el Cecita, son pantanos hechos en el siglo XX.',204,-40,I,R_([],['Parque Nacional de la Sila'],['Los troncos que bajan por el agua son una suposición.']));
  silSt(I,'sil_crati','El río que vuelve rubio el pelo','CRATHIS','Del otro lado de la Sila baja el Crati, que pasaba junto a la vieja Síbaris. Estrabón y Ovidio cuentan que quien se baña en sus aguas acaba con el pelo rubio o blanco, y que cura algunas enfermedades. Las mujeres de los alrededores, dicen, se lavan el pelo en él.',200,150,I,R_(['Estrabón VI 1, 13','Ovidio, Metamorfosis XV 315'],[]));
  silSt(I,'sil_brucios','Los brucios','BRVTTII','Estrabón cuenta que los brucios eran al principio pastores de los lucanos, que se rebelaron y se hicieron independientes; por eso los lucanos los llamaron «brucios», que en su lengua quiere decir «rebeldes». Todavía hoy, en verano, los pastores suben con los rebaños a estos pastos altos, donde la hierba está fresca, y hacen queso en las chozas.',C.sc[0]+20,C.sc[1]+28,I,R_(['Estrabón VI 1, 4','Diodoro XVI 15'],[]));
  silSt(I,'sil_anibal','Después de Aníbal','BRVTTIANI','Los brucios se pasaron a Aníbal, que se quedó años en estas montañas. Cuando se fue, Roma los castigó: durante mucho tiempo no pudieron servir como soldados y tuvieron que trabajar como criados y mensajeros de los magistrados romanos. Gelio dice que por eso a esos criados se les llamaba «brucianos».',40,34,I,R_(['Gelio X 3, 19','Estrabón V 4, 13'],[]));
  silSt(I,'sil_gigantes','Los pinos gigantes','PINVS','El pino de la Sila (el pino laricio) es alto, recto y muy resinoso: el árbol que buscan los carpinteros de barcos y los que hacen pez. Nota de hoy: en Fallistro, en la Sila, se conservan unos sesenta pinos laricios de unos 350 años y más de 40 metros de alto, los «Gigantes de la Sila».',C.gp[0]+20,C.gp[1]+30,I,R_([],['Reserva Gigantes de la Sila (Fallistro)']));
  silSt(I,'sil_meseta','La meseta','MONTES','La Sila es una meseta alta, de más de mil metros, con praderas y bosques. En invierno se cubre de nieve, y casi nadie vive aquí todo el año: los pastores y los leñadores suben en verano. En el bosque viven lobos, osos, jabalíes y corzos. Nota de hoy: es Parque Nacional, y el lobo sigue viviendo en sus bosques.',-150,150,I,R_([],['Parque Nacional de la Sila']));}

// ---------------------------------------------------------------- cuatro personajes inventados
const SIL_NPC={
 age:{at:['sil_pez','sil_hornos'],dx:5,dz:3,ic:'🧾',name:'Filón, agente',sub:'lleva las cuentas de la compañía de la pez',look:{chiton:'#d8ccb0',himation:'#6a5a4a',hair:'#3a2a1e'},
  hi:'«Ciento doce tinajas esta semana. Si llueve, menos. Los publicanos de Roma quieren más».',
  t:[['¿De quién es todo esto?','El bosque es del pueblo romano. La compañía paga al Estado por explotarlo cinco años, y luego se vuelve a subastar. Yo soy un liberto de uno de los socios: cuento las tinajas, pago a los hombres y mando la pez a los puertos.'],
     ['¿Quién compra la pez?','Los astilleros, para calafatear los barcos; los alfareros y los vinateros, para recubrir por dentro las ánforas y las tinajas, que si no el vino se escapa por el barro. La de aquí se vende cara: «pez brucia» es como decir «la buena».']],src:'Dionisio de Halicarnaso XX 15; Plinio XIV 127. Nombre inventado.'},
 boy:{at:['sil_mastiles','sil_rio'],dx:-4,dz:4,ic:'🐂',name:'Cayo, boyero',sub:'arrastra troncos con su yunta',look:{short:true,noHimation:true,chiton:'#9a8a62',hair:'#3a2a1e',beard:true},
  hi:'«Despacio, Rubio, despacio... Con un tronco así, si los bueyes corren, se rompe todo».',
  t:[['¿Adónde llevas el tronco?','Al arroyo, y de allí, cuando hay agua, baja hasta donde puedan cargarlo en carros o en barcas. Este es para un mástil: lo han medido y no tiene ni un nudo. En el puerto lo pagan muy bien.'],
     ['¿Cómo cuidas a los bueyes?','Como a mi familia. Les doy hojas y heno, los dejo descansar en lo más caluroso del día y les hablo por su nombre. Un buey bien tratado trabaja diez años; uno maltratado se te muere en dos.']],src:'Dionisio de Halicarnaso XX 15; Columela VI 2. Nombre inventado.'},
 rem:{at:['sil_remos','sil_dionisio'],dx:4,dz:-4,ic:'🪓',name:'Dasio, carpintero',sub:'desbasta remos',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#2a1e14',beard:true},
  hi:'«¿Ves esta veta? Recta de punta a punta. Este será un buen remo».',
  t:[['¿Cómo se hace un remo?','Se escoge un abeto joven y recto, se raja a lo largo y se desbasta con el hacha y la azuela hasta dejar la pala y el mango. Luego se seca a la sombra, para que no se tuerza. Una galera necesita muchos, y se rompen a menudo.'],
     ['¿Siempre has sido carpintero?','Mi padre era leñador y mi abuelo también. Yo aprendí el oficio en el puerto de Crotona, haciendo remos para las barcas. Ahora subo en verano y trabajo aquí, junto al bosque: es mejor llevar remos que llevar troncos.']],src:'Dionisio de Halicarnaso XX 15; Teofrasto, Historia de las plantas V 1, 6-7. Nombre inventado.'},
 pas:{at:['sil_brucios','sil_meseta'],dx:-5,dz:-3,ic:'🧀',name:'Opia, pastora',sub:'hace queso en los pastos de verano',look:{female:true,chiton:'#b8a888',himation:'#5a4a3a',hair:'#2a1e14',veil:true},
  hi:'«Prueba este queso. Leche de oveja, cuajo de cabrito y sal. Y aire de la Sila, que es lo que lo hace bueno».',
  t:[['¿Vives aquí todo el año?','No, solo en verano. En otoño bajamos con las ovejas a la costa, que allí no nieva, y volvemos en primavera. En la choza dormimos mi marido, mis dos hijos y yo, y los perros fuera, por los lobos.'],
     ['¿Qué haces con tanto queso?','Lo secamos en esas tablas y lo bajamos en otoño para venderlo en Consentia y en Crotona. Lo que sobra lo guardamos para el invierno. Con la lana hacemos mantas, y la que sobra también se vende.']],src:'Varrón, Agricultura II 11; Columela VII 8. Nombre inventado (Opia es un nombre osco).'}};
const SIL_P={};
QJ.h.sil=function(arg){const D=SIL_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['sil80',()=>{if(!SIL80.on||!qjRO()||HJ_OFF)return;for(const k in SIL_NPC){const D=SIL_NPC[k];if(SIL_P[k])continue;SIL_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:sil:'+k,D.name,D.sub);if(SIL_P[k])SIL80.npc++;}}]);

function sil80Report(){if(!SIL80.on)return 'La Sila del 80: apagada (?sil80=0)';if(MODE!=='roma')return 'La Sila del 80: solo en el modo Roma';
  return 'La Sila del 80: '+(SIL80.built?'construida':'sin construir')+' · '+SIL80.steles+' estelas · '+SIL80.npc+'/4 personajes · '+SIL80.mesh+' mallas'+(SIL80.err?' · error: '+SIL80.err:'');}
