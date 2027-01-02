// ============================================================ TÍBUR EN EL AÑO 80 d.C. (20/12)  ·  ?tib80=0 vuelve al Tíbur anterior
// Sustituye las casas genéricas, el río recto de norte a sur y los dos templos redondos que había (109 y 315) por la ciudad real:
// una meseta sobre la llanura de Roma, el Anio que llega del este por el norte de la ciudad y cae en cascada a una garganta,
// la acrópolis con el templo redondo y el rectangular sobre la cascada, el foro, el gran santuario de Hércules Vencedor sobre arcos
// al borde de la meseta (con la Via Tiburtina pasando bajo él, la via tecta), y en la llanura el puente Lucano, el mausoleo de los Plaucios,
// las canteras de travertino y las aguas Albulas. Distancias comprimidas (más o menos a la mitad).
// Lo que NO sale porque es posterior al 80: la villa de Adriano (desde hacia el 118) y el anfiteatro de Bleso (época de Adriano).
// Fuentes: Estrabón V 3, 11; Horacio, Odas I 7 y II 6; Suetonio, Augusto 72; Estacio, Silvas I 3; Lactancio, Instituciones I 6, 12 (Varrón);
//   F. Coarelli, Lazio (Guide archeologiche Laterza); Istituto VILLÆ (fichas del santuario, la mensa ponderaria y el mausoleo).
// Usa los constructores de 460 (ostBuilder, ostInsula, ostDomus, ostCourt, ostRoad, ostWalls…).
const TIB80={on:!/[?&]tib80=0/.test(location.search),built:false,lots:0,dom:0,ins:0,steles:0,npc:0,mesh:0,err:null,I:null};
const TIB_REF=180;   // el juego da a cada destino de Italia su altitud real aproximada: la llanura de Tíbur queda hacia los 180 m
const TIB_PL=TIB_REF+34;   // la meseta de la ciudad, unos 34 m sobre la llanura (en la realidad, más de cien: aquí, comprimido)
const TIB_GORGE=[[212,-174],[150,-185],[60,-192],[-40,-188],[-110,-175],[-170,-120]];
const TIB_RIV=[[540,-160],[430,-164],[330,-168],[250,-170],[222,-172],[205,-176],[150,-185],[60,-192],[-40,-188],[-110,-175],[-170,-120],[-230,-20],[-280,90],[-330,200],[-370,300]];
function tibSS(v){return v<=0?0:v>=1?1:v*v*(3-2*v);}
function tibRR(lx,lz,cx,cz,hx,hz,r){const qx=Math.abs(lx-cx)-hx+r,qz=Math.abs(lz-cz)-hz+r;return Math.hypot(Math.max(qx,0),Math.max(qz,0))+Math.min(Math.max(qx,qz),0)-r;}   // distancia con signo a un rectángulo redondeado
function tibPolyD(lx,lz,P){let m=1e9;for(let i=0;i<P.length-1;i++)m=Math.min(m,ostSegD(lx,lz,P[i],P[i+1]));return m;}
function tibShape(lx,lz,h){if(Math.max(Math.abs(lx),Math.abs(lz))>600)return h;   // todo el cuadrado del mapa; más allá, los montes del borde (sqMount)
  const hp=TIB_REF+(h-TIB_REF)*0.2;let hh=hp;
  const sd=tibRR(lx,lz,95,-15,155,135,40);hh=Math.max(hh,sd<0?TIB_PL:TIB_PL-(TIB_PL-hp)*tibSS(sd/45));   // la meseta de la ciudad
  const st=tibRR(lx,lz,-55.5,85,54.5,42,2);if(st<3)hh=Math.max(hh,st<0?TIB_PL:TIB_PL-(TIB_PL-hp)*tibSS(st/3));   // la terraza del santuario de Hércules, sobre arcos
  if(lx>200)hh=Math.max(hh,TIB_PL+Math.max(0,lx-250)*0.06-(TIB_PL-hp)*(1-tibSS((lx-200)/60)));   // los montes del este, hacia la Sabina
  if(lz<-190)hh=Math.max(hh,hp+(TIB_REF+50-hp)*tibSS((-190-lz)/40));   // el monte Catilo, al norte de la garganta
  {const d=ostSegD(lx,lz,[600,-158],[218,-172]);if(d<30)hh=lerp(hh,Math.min(hh,TIB_PL),1-tibSS((d-14)/16));}   // el cauce alto del Anio, al nivel de la meseta
  {const d=tibPolyD(lx,lz,TIB_GORGE);if(d<40){const w=1-tibSS((d-12)/26);hh=Math.min(hh,lerp(hh,TIB_REF+4.5,w));}}   // la garganta bajo la cascada
  {const d=ostSegD(lx,lz,[-165,142],[-6,138]);if(d<13){const t=Math.max(0,Math.min(1,(lx+165)/159)),rh=lerp(hp,TIB_PL,t),w=1-tibSS((d-5)/8);hh=lerp(hh,rh,w);}}   // la rampa de la Via Tiburtina
  return hh;}
if(TIB80.on){const f=sqm0;SQM['tibur']=function(k,x,z,h){if(k==='tibur'&&MODE==='roma'){const I=TIB80.I||(TIB80.I=ISLANDS.find(i=>i.id==='tibur'));if(I)h=tibShape(x-I.x,z-I.z,h);}return f(k,x,z,h);};}
if(TIB80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.tibur){const o=SIMPLE_RO.tibur;o.blobs=[];o.tx=95;o.tz=-15;o.tr=30;o.site=[195,-125,12];o.houses=-1;o.arr=[-360,10];}   // sin casas genéricas ni montes genéricos (el río de antes y el templo redondo duplicado se apagan en 109 y 315)
OSTC.tra='#e3dccb';   // travertino

function tibSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);TIB80.steles++;}catch(e){TIB80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function tib80(I){if(!TIB80.on||TIB80.built||!I||I.id!=='tibur'||MODE!=='roma')return;TIB80.built=true;OST80.occ.length=0;OST80.roads.length=0;const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,PL=TIB_PL;
  const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh};let seed=861080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  // --- el Anio, con la cascada
  try{addRiver(TIB_RIV.map(p=>[X(p[0]),Z(p[1])]),16,{name:'El Anio'});}catch(e){TIB80.err='río: '+String(e.message||e).slice(0,80);}
  {const fm=new THREE.MeshLambertMaterial({color:'#eef6f6',transparent:true,opacity:0.78,side:THREE.DoubleSide,depthWrite:false});
   const GL=terrainH(X(222),Z(-178))+1.2;for(const[dx,w,h0,h1,o]of[[236,19,GL,PL+0.4,0.78],[234,13,GL,PL-6,0.55],[238,8,GL+7,PL+0.8,0.6]]){const x=X(dx),z=Z(-174),m=new THREE.Mesh(new THREE.PlaneGeometry(w,h1-h0),fm.clone());m.material.opacity=o;m.position.set(x,(h0+h1)/2,z);m.rotation.y=-Math.PI/2+0.06;m.userData.noCull=true;scene.add(m);}
   const foam=new THREE.Mesh(new THREE.CircleGeometry(13,20),new THREE.MeshLambertMaterial({color:'#f4f8f8',transparent:true,opacity:0.7,depthWrite:false}));foam.rotation.x=-Math.PI/2;foam.position.set(X(226),GL+0.4,Z(-175));scene.add(foam);}
  // --- calles
  ostRoad(B,I,[[-360,10],[-300,12],[-262,14]],6);ostRoad(B,I,[[-228,16],[-195,80],[-165,142]],6);
  ostRoad(B,I,[[-6,138],[20,95],[60,30],[95,4]],6);ostRoad(B,I,[[116,-34],[150,-100],[200,-120]],5);ostRoad(B,I,[[109,-20],[250,-30],[440,-52]],6);
  ostRoad(B,I,[[-48,40],[20,38],[60,30]],5);ostRoad(B,I,[[20,95],[200,92]],5);ostRoad(B,I,[[30,-80],[30,0],[60,30]],4);ostRoad(B,I,[[150,-100],[150,60],[200,92]],4);
  // --- la via tecta: la calzada sube por la rampa y pasa cubierta junto a la terraza del santuario
  {const seg=10;for(let x0=-95;x0<-8;x0+=seg){const x1=Math.min(-8,x0+seg),ya=terrainH(X(x0),Z(140)),yb=terrainH(X(x1),Z(140)),L=Math.hypot(x1-x0,yb-ya),rx=-Math.atan2(yb-ya,x1-x0),xm=X((x0+x1)/2),ym=(ya+yb)/2;
     for(const s of[-1,1]){B.bx('tuf',xm,ym+2.6,Z(140+s*5),1.2,6.4,L+0.2,Math.PI/2,rx);addSeg(X(x0),Z(140+s*5),X(x1),Z(140+s*5),0.6);}B.bx('tuf',xm,ym+6.2,Z(140),11.4,0.9,L+0.2,Math.PI/2,rx);
     for(let k=0;k<2;k++)B.bx('dark',X(x0+2.5+k*5),terrainH(X(x0+2.5+k*5),Z(140))+2.4,Z(145.65),1.8,2.8,0.12);}
   ostOcc(-50,140,94,14);}
  // --- el santuario de Hércules Vencedor: terraza sobre arcos, pórticos de dos pisos en tres lados, teatro y templo
  {const x0=-95,x1=-1,z0=45,z1=113,top=PL;
   const facade=(ax,az,bx,bz,nx,nz)=>{const L=Math.hypot(bx-ax,bz-az),n=Math.ceil(L/7);for(let k=0;k<n;k++){const t=(k+0.5)/n,px=ax+(bx-ax)*t,pz=az+(bz-az)*t,gb=terrainH(X(px+nx*14),Z(pz+nz*14)),hgt=top+1.2-gb+1,ry=Math.atan2(bx-ax,bz-az);
       B.bx('tuf',X(px),gb+hgt/2-1,Z(pz),14,hgt,L/n+0.1,ry);for(let r=0;r<2;r++){const y=gb+2.4+r*(Math.max(4,(top-gb)/2));if(y+2<top)B.bx('dark',X(px+nx*7.05),y,Z(pz+nz*7.05),0.12,3.6,L/n*0.55,ry);}}};
   facade(-103,43,-103,128,-1,0);facade(-110,121,x1,121,0,1);   // la fachada de arcos: un macizo grueso que tapa el borde suave del relieve
   addSeg(X(x0+4),Z(z0),X(x0+4),Z(z1),0.5);addSeg(X(x0),Z(z1-4),X(x1),Z(z1-4),0.5);
   B.bx('pave',X((x0+x1)/2),top+0.06,Z((z0+z1)/2),x1-x0,0.12,z1-z0);
   const por=(ax,az,bx,bz,ix,iz,gap)=>{const L=Math.hypot(bx-ax,bz-az),ry=Math.atan2(bx-ax,bz-az),mx=(ax+bx)/2,mz=(az+bz)/2;
     const seg2=(u0,u1)=>{const c=(u0+u1)/2,l=u1-u0;if(l<0.5)return;const px=ax+(bx-ax)*c/L,pz=az+(bz-az)*c/L;B.bx('tuf',X(px),top+5.2,Z(pz),0.9,10.4,l,ry);addSeg(X(ax+(bx-ax)*u0/L),Z(az+(bz-az)*u0/L),X(ax+(bx-ax)*u1/L),Z(az+(bz-az)*u1/L),0.45);};
     if(gap){seg2(0,L/2-4);seg2(L/2+4,L);}else seg2(0,L);
     B.bx('tile',X(mx+ix*3.2),top+5.3,Z(mz+iz*3.2),Math.abs(ix)?6.8:L,0.35,Math.abs(iz)?6.8:L);B.bx('tile',X(mx+ix*3.2),top+10.3,Z(mz+iz*3.2),Math.abs(ix)?7:L,0.4,Math.abs(iz)?7:L);
     const n=Math.floor(L/4.4);for(let i=0;i<=n;i++){const u=i/n,px=ax+(bx-ax)*u+ix*6.2,pz=az+(bz-az)*u+iz*6.2;try{addColumn(X(px),top,Z(pz),0.36,5.1,0,'doric');addColumn(X(px),top+5.5,Z(pz),0.3,4.6,0,'ionic',true);}catch(e){}}};
   por(x0+1,z0+0.5,x1,z0+0.5,0,1,true);por(x0+1,z1-0.5,x1,z1-0.5,0,-1,false);por(x1-0.5,z0,x1-0.5,z1,-1,0,false);
   try{theatre({x:X(-62),z:Z(80),R0:6,R1:18,H:8,rot:-Math.PI/2,name:'Teatro del santuario de Hércules',noPlays:true});}catch(e){TIB80.err='teatro: '+String(e.message||e).slice(0,80);}footprints.push({x:X(-62),z:Z(80),r:19});
   romanTemple({x:X(-23),z:Z(80),rot:-Math.PI/2,W:18,L:27,pod:4.5,colD:1.1,colH:11,nW:8,deep:3,peri:true,name:'Templo de Hércules Vencedor'});footprints.push({x:X(-23),z:Z(80),r:16});
   ostOcc(-55,85,110,86);}
  // --- la acrópolis sobre la cascada: el templo redondo y el templo rectangular jónico
  roundTemple({x:X(220),z:Z(-140),r:7.1,colD:0.7,colH:8,n:18,pod:2.4,rot:0,name:'Templo redondo (¿de Vesta o de la Sibila?)'});footprints.push({x:X(220),z:Z(-140),r:9});
  romanTemple({x:X(198),z:Z(-133),rot:0,W:9,L:15,pod:2.6,colD:0.6,colH:6,nW:4,deep:1,order:'ionic',name:'Templo rectangular de la acrópolis'});footprints.push({x:X(198),z:Z(-133),r:9});
  ostOcc(210,-136,42,26);
  // --- el foro, con su basílica, el pesaje público (mensa ponderaria) y la capilla del culto imperial (Augusteum)
  {const gy=terrainH(X(95),Z(-20));B.bx('pave',X(95),gy+0.08,Z(-20),28,0.16,44);
   for(const s of[-1,1])for(let i=0;i<=10;i++)try{addColumn(X(95+s*14),gy,Z(-41+i*4.2),0.32,4.8,0,'doric');}catch(e){}
   ostInsula(B,I,95,-50,40,13,1,false,false);for(let i=0;i<9;i++)try{addColumn(X(77+i*4.5),gy,Z(-42.8),0.4,6,0,'corinthian');}catch(e){}   // la basílica, al norte de la plaza
   ostInsula(B,I,118,8,9,7,1,true,false);{const x=X(118),z=Z(13.2);for(const dx of[-2.2,0,2.2])B.bx('mar',x+dx,gy+0.9,z,1.8,0.25,1.2);for(const dx of[-2.2,0,2.2])B.bx('mar',x+dx,gy+0.4,z,0.4,0.8,0.4);}   // mensa ponderaria: mesas de mármol con huecos de medida
   romanTemple({x:X(74),z:Z(8),rot:0,W:5,L:7.5,pod:1.4,colD:0.4,colH:3.6,nW:4,deep:1,name:'Augusteum'});footprints.push({x:X(74),z:Z(8),r:5});
   ostOcc(95,-26,46,70);ostOcc(118,9,12,12);ostOcc(74,8,8,12);}
  // --- la muralla del lado abierto (el este), con la puerta de la Via Valeria; los demás lados los defienden los precipicios
  ostWalls(B,I,[[250,-146],[250,116]],[{x:250,z:-30}]);for(let z=-146;z<=116;z+=6)ostOcc(250,z,6,6);
  // --- la llanura: puente Lucano, mausoleo de los Plaucios, canteras de travertino, aguas Albulas, acueducto
  {const x=X(-245),z=Z(15),gy=Math.max(terrainH(X(-262),Z(14)),terrainH(X(-228),Z(16)));B.bx('tra',x,gy+0.55,z,36,1.1,7);
   for(const k of[-1,0,1]){const px=x+k*11,pz=z+k*0.6;B.bx('tra',px,gy-2.5,pz,2.6,6,6.6);}B.bx('tra',x,gy+1.4,z-3.3,36,0.8,0.5);B.bx('tra',x,gy+1.4,z+3.3,36,0.8,0.5);
   addPlat(x,z,36,6.4,0,gy+1.1);ostOcc(-245,15,38,10);}
  {const x=X(-222),z=Z(40),gy=terrainH(x,z);B.bx('tra',x,gy+1.5,z,22,3,22);B.cy('tra',x,gy+3+5,z,9.5,10);B.cy('tra',x,gy+13.3,z,9.9,0.6);B.cy('tile',x,gy+14.6,z,7,2);B.bx('mar',x,gy+6,z-9.6,6,3,0.3);addBox(x,z,22,22,0);ostOcc(-222,40,24,24);footprints.push({x,z,r:12});}
  try{mfQuarry(I,-320,-170,52,34);}catch(e){}ostOcc(-320,-170,56,38);
  {for(let i=0;i<14;i++){const x=X(-300+(i%5)*5.5-10),z=Z(-140+Math.floor(i/5)*4),gy=terrainH(x,z);B.bx('tra',x,gy+0.8+(i%3===0?1.6:0),z,4.4,1.6,2.8,(i%2)*0.1);}
   const cx=X(-286),cz=Z(-128),gy=terrainH(cx,cz);B.bx('wood',cx,gy+1.3,cz,2.4,0.4,4.4);B.bx('tra',cx,gy+2.2,cz,2,1.4,2.6);for(const s of[-1,1])B.cy('wood',cx+s*1.35,gy+0.75,cz,0.75,0.25);addBox(cx,cz,2.4,4.4,0);ostOcc(-293,-136,34,16);}
  {const x=X(-335),z=Z(-75),gy=terrainH(x,z),m=new THREE.Mesh(new THREE.CircleGeometry(13,24),lam('#a9d6cf'));m.rotation.x=-Math.PI/2;m.position.set(x,gy+0.12,z);scene.add(m);
   for(let k=0;k<16;k++){const a=k/16*TAU;B.bx('tra',x+Math.cos(a)*13.6,gy+0.3,z+Math.sin(a)*13.6,5.4,0.6,1.1,-a+Math.PI/2);}addCirc(x,z,13);ostOcc(-335,-75,30,30);}
  {const A=[60,232],Bp=[-238,252],L=Math.hypot(Bp[0]-A[0],Bp[1]-A[1]),n=Math.floor(L/6.5);let top=0;for(let i=0;i<=n;i++){const t=i/n;top=Math.max(top,terrainH(X(A[0]+(Bp[0]-A[0])*t),Z(A[1]+(Bp[1]-A[1])*t)));}top+=10;
   const ry=Math.atan2(Bp[0]-A[0],Bp[1]-A[1]);for(let i=0;i<=n;i++){const t=i/n,px=X(A[0]+(Bp[0]-A[0])*t),pz=Z(A[1]+(Bp[1]-A[1])*t),gy=terrainH(px,pz);B.bx('tuf',px,(gy+top-2)/2-1,pz,2.4,top-2-gy+2,2.6,ry);addCirc(px,pz,1.4);}
   for(let i=0;i<n;i++){const t=(i+0.5)/n;B.bx('tuf',X(A[0]+(Bp[0]-A[0])*t),top-1,Z(A[1]+(Bp[1]-A[1])*t),2.4,2,L/n+0.2,ry);B.bx('brk',X(A[0]+(Bp[0]-A[0])*t),top+0.6,Z(A[1]+(Bp[1]-A[1])*t),2.8,1.2,L/n+0.2,ry);}}
  // --- al otro lado de la garganta: la villa que la tradición atribuye a Quintilio Varo, sobre su terraza
  {const lx=30,lz=-268,x=X(lx),z=Z(lz),gy=ostGY(x,z,52,30);B.bx('tuf',x,gy+1.5,z,52,5,30);for(let i=0;i<8;i++)B.bx('dark',x-22+i*6.3,gy+1.6,z+15.04,2.2,2.6,0.12);
   const T=gy+4;ostDomus(B,I,lx+6,lz-4,26,16,false);for(let i=0;i<9;i++)try{addColumn(x-24+i*6,T,z+12,0.32,4.2,0,'doric');}catch(e){}B.bx('tile',x,T+4.4,z+11,52,0.3,4);
   addPlat(x,z,52,30,0,T);ostOcc(lx,lz,54,32);}
  // --- el barrio: casas de atrio (muchas, en una ciudad de veraneo de ricos) e insulae bajas
  for(let gx=-50;gx<=240;gx+=19)for(let gz=-140;gz<=112;gz+=18)for(const sc of[1,0.7]){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=(12+rnd()*5)*sc,d=(11+rnd()*5)*sc;if(sc===1&&rnd()<0.1)break;
    if(tibRR(lx,lz,95,-15,155,135,40)>-Math.max(w,d)/2-6)continue;if(!ostFree(lx,lz,w,d,2.5))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.6)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;const h0=terrainH(X(lx),Z(lz));if(Math.abs(h0-PL)>2.5)continue;
    if(rnd()<0.45)ostDomus(B,I,lx,lz,w,d,rnd()<0.3);else ostInsula(B,I,lx,lz,w,d,rnd()<0.6?2:1,ostRoadD(lx,lz)<10,rnd()<0.25);ostOcc(lx,lz,w,d);TIB80.lots++;break;}
  B.flush();
  TIB80.ins=OST80.ins-c0.ins;TIB80.dom=OST80.dom-c0.dom;TIB80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;
  tib80Steles(I);}

function tib80Steles(I){const me='F. Coarelli, Lazio (Guide archeologiche Laterza)',vi='Istituto VILLÆ (fichas de los monumentos de Tívoli)',es='Estrabón V 3, 11';
  tibSt(I,'tib_escala','Tíbur en el año 80','TIBVR SVPERBVM','Tíbur, «la soberbia», es una ciudad más antigua que Roma, sobre una meseta al borde de la llanura, donde el Anio sale de los montes y cae en cascada. Los romanos ricos tienen aquí villas de verano por el aire fresco y el agua. Para que quepa en el juego, las distancias están acortadas a la mitad, más o menos, y el precipicio es más bajo. Lo que no verás porque aún no existe: la villa del emperador Adriano (se empezará hacia el 118) y el anfiteatro de Bleso (de la misma época).',-330,30,I,R_(['Virgilio, Eneida VII 630 (Tibur Superbum)'],[me,vi],['Distancias y alturas comprimidas.']));
  tibSt(I,'tib_hercules','El santuario de Hércules Vencedor','HERCVLES VICTOR','El santuario más grande de Tíbur, de finales del siglo II y comienzos del I a.C.: una terraza de unos 188 por 141 metros apoyada sobre arcos al borde de la meseta, con pórticos de dos pisos en tres lados, un teatro y, detrás, el templo de Hércules Vencedor con ocho columnas en la fachada. Los comerciantes de ganado y de mercancías pagan aquí la décima parte de sus ganancias al dios. Suetonio cuenta que Augusto juzgaba muchas veces bajo estos pórticos.',-40,40,I,R_(['Suetonio, Augusto 72, 2',es],[me,vi],['Las medidas y el número de columnas del juego son aproximados y están comprimidos.']));
  tibSt(I,'tib_via_tecta','La via tecta','VIA TECTA','La Via Tiburtina, que sube de Roma, atraviesa el santuario por una galería cubierta, la «calle techada»: la terraza del templo se construyó encima del camino. En la Edad Media la llamarán «la puerta oscura». En el juego la galería va junto a la terraza, no por debajo.',-112,153,I,R_([],[vi,me],['Licencia: en la realidad la galería pasa bajo la terraza; el relieve del juego no permite túneles.']));
  tibSt(I,'tib_acropolis','Sobre la cascada','ARX','En la acrópolis, al borde del precipicio, hay dos templos: uno redondo, de columnas corintias, de comienzos del siglo I a.C., y otro rectangular con cuatro columnas jónicas, algo más antiguo. No se sabe a quién estaban dedicados: se habla de Vesta, de la Sibila Albunea, profetisa de Tíbur, y de Tiburno, el fundador. Varrón contaba que en el Anio se encontró una estatua de la Sibila con un libro en la mano.',196,-114,I,R_(['Lactancio, Instituciones divinas I 6, 12 (citando a Varrón)','Horacio, Odas I 7, 12-14'],[me,'tibursuperbum.it (templos de la acrópolis)'],['Las dedicaciones son hipotéticas; las fechas, discutidas.']));
  tibSt(I,'tib_cascada','La cascada del Anio','PRAECEPS ANIO','El Anio llega de los montes de los sabinos y, al pie de la ciudad, se despeña en una garganta llena de espuma y de ruido. Horacio canta «el Anio que cae de cabeza y el bosque de Tiburno, y los huertos regados por arroyos que corren». La cascada que se ve hoy no es la antigua: en 1835 el río se desvió por un túnel tras una gran riada.',236,-150,I,R_(['Horacio, Odas I 7, 13-14','Estacio, Silvas I 3, 20-23'],[me],['La forma de la cascada es aproximada.']));
  tibSt(I,'tib_foro','El foro','FORVM','El foro de Tíbur estaba donde hoy está la catedral. Se conoce poco: una basílica, la sala donde se pesaba en público y una capilla del culto al emperador. Aquí se reúnen los decuriones, el consejo de la ciudad.',110,-30,I,R_([],[me,vi],['El trazado de la plaza es una reconstrucción hipotética.']));
  tibSt(I,'tib_mensa','La mensa ponderaria','MENSA PONDERARIA','Una sala del foro con mesas de mármol que tienen huecos de distintos tamaños: son las medidas oficiales de la ciudad. Si dudas de que el vendedor te ha dado un modio entero de trigo, aquí lo compruebas. Al lado, una pequeña capilla dedicada al culto de Augusto, el Augusteum. Las dos son probablemente de época de Augusto.',126,20,I,R_([],[vi],['Fecha: probablemente augustea.']));
  tibSt(I,'tib_valeria','La Puerta de la Via Valeria','VIA VALERIA','Por esta puerta sale la Via Valeria, que sigue el valle del Anio hacia los montes de los sabinos, de los ecuos y de los marsos. Los otros lados de la ciudad no necesitan muralla: los defienden los precipicios.',238,-44,I,R_([es],[me]));
  tibSt(I,'tib_ponte','El puente Lucano','PONS LVCANVS','El puente de piedra por el que la Via Tiburtina cruza el Anio en la llanura, de camino a Roma. Junto a él se levanta el gran mausoleo redondo de una familia noble, los Plaucios.',-262,0,I,R_([],[vi,me],['Puente romano; la forma de sus arcos es aproximada.']));
  tibSt(I,'tib_plaucios','El mausoleo de los Plaucios','PLAVTII','Una tumba redonda de travertino, de época de Augusto, para Marco Plaucio Silvano, cónsul en el año 2 a.C., su mujer Lartia y su hijo. La familia sigue enterrando aquí a los suyos: una de las inscripciones, la de Tiberio Plaucio Silvano Eliano, que gobernó Mesia junto al Danubio, se grabó hace muy pocos años.',-205,55,I,R_(['CIL XIV 3605-3608'],[vi],['La torre que se ve hoy encima es medieval: no sale.']));
  tibSt(I,'tib_canteras','Las canteras de travertino','LAPIS TIBVRTINVS','En la llanura, camino de Roma, se corta el travertino, la piedra blanca de Tíbur. Estrabón cuenta que la piedra llega a Roma en barcas por el Anio. Con ella se ha hecho el gran anfiteatro de los Flavios, que Tito acaba de inaugurar este año.',-292,-150,I,R_([es],[me]));
  tibSt(I,'tib_albulas','Las aguas Albulas','AQVAE ALBVLAE','Unos manantiales de agua fría que huele a azufre, en la llanura: los romanos se bañan en ella y la beben para curarse. Estrabón cuenta que muchos enfermos vienen a tomarla.',-312,-56,I,R_([es],[me],['Lago muy acercado a la ciudad.']));
  tibSt(I,'tib_acueductos','Los acueductos','AQVAE','Por el valle del Anio pasan cuatro acueductos que llevan agua a Roma: el Anio Viejo (272 a.C.), el Marcio (144 a.C.), y el Claudio y el Anio Nuevo, que terminó Claudio en el 52. Casi siempre van bajo tierra; donde cruzan un valle, sobre arcos como estos.',40,214,I,R_(['Frontino, Sobre los acueductos 4-15'],[me],['Tramo de arcos representativo: el recorrido real es otro.']));
  tibSt(I,'tib_varo','Las villas','VILLAE','Al otro lado de la garganta, sobre una terraza, una villa que la tradición atribuye a Quintilio Varo, el general de Augusto. Toda la ladera está llena de villas de ricos: Estacio describirá dentro de unos años la de Manilio Vopisco, a los dos lados del río. Horacio quería envejecer aquí.',60,-246,I,R_(['Horacio, Odas II 6, 5-8','Estacio, Silvas I 3'],[me],['La atribución a Varo es tradicional, no segura.']));
  tibSt(I,'tib_casas','Las casas de Tíbur','DOMVS','Casas de atrio de familias acomodadas y casas de vecinos más modestas, de dos pisos, con tiendas a la calle. Los huertos y frutales de Tíbur, regados por acequias, son famosos.',60,60,I,R_(['Horacio, Odas I 7, 14'],[me],['Edificios genéricos; número aproximado.']));}

// ---------------------------------------------------------------- cuatro personajes inventados
const TIB_NPC={
 aed:{at:['tib_hercules','tib_via_tecta'],dx:6,dz:4,ic:'🏛️',name:'Cneo Turpilio, guardián del templo',sub:'aedituus de Hércules Vencedor',look:{chiton:'#e6dcc6',himation:'#8a6a4a',hair:'#d0c8b8'},
  hi:'«Bienvenido al santuario de Hércules Vencedor. Si traes ganancias de un buen negocio, el dios espera su décima parte».',
  t:[['¿Por qué un teatro en un santuario?','Porque al dios le gustan las fiestas: en sus días hay representaciones y juegos, y el público mira hacia el templo desde las gradas. En Preneste, en Gabios y en otros santuarios del Lacio lo hacen igual.'],
     ['¿Es verdad que Augusto juzgaba aquí?','Muchas veces, bajo estos pórticos. Venía a Tíbur a descansar y aquí atendía pleitos. Lo cuenta Suetonio en su vida de Augusto.']],src:'Suetonio, Augusto 72, 2; Coarelli, Lazio. Nombre inventado.'},
 sib:{at:['tib_acropolis','tib_cascada'],dx:-5,dz:6,ic:'📜',name:'Vibia, guardiana de la acrópolis',sub:'cuida los dos templos',look:{female:true,chiton:'#efe9dc',himation:'#6a5a7a',veil:true,hair:'#3b2a1e'},
  hi:'«Escucha el agua: aquí no hay silencio nunca. Dicen que en este ruido hablaba la Sibila».',
  t:[['¿Quién era la Sibila de Tíbur?','Albunea, una profetisa. Varrón contaba que la sacaron del Anio en forma de estatua, con un libro en la mano. Hay quien dice que este templo redondo es suyo; otros, que es de Vesta.'],
     ['¿Y Tiburno?','El fundador de la ciudad, con sus hermanos Catilo y Coras: vinieron de Grecia, de Argos. El monte de enfrente lleva el nombre de Catilo, y Tiburno tiene su bosque sagrado.']],src:'Lactancio, Instituciones I 6, 12; Horacio, Odas I 7 y II 6; Virgilio, Eneida VII 670-672. Nombre inventado.'},
 car:{at:['tib_ponte','tib_canteras'],dx:5,dz:-5,ic:'🪨',name:'Lucio, carretero de travertino',sub:'lleva piedra a Roma',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#3b2a1e',beard:true},
  hi:'«Si ves el anfiteatro nuevo de Roma, esa piedra blanca la he bajado yo, o mis bueyes».',
  t:[['¿Cómo llega la piedra a Roma?','Los bloques pequeños, en carro por la Via Tiburtina. Los grandes, en barcas por el Anio, que luego entra en el Tíber cerca de Roma. Estrabón ya lo contaba.'],
     ['¿Por qué esta piedra?','El travertino es blanco, fuerte y se corta bien cuando sale de la cantera, todavía húmedo. Con los años se endurece. Para columnas y fachadas no hay otra igual cerca de Roma.']],src:'Estrabón V 3, 11. Nombre inventado.'},
 hor:{at:['tib_casas','tib_foro'],dx:-4,dz:5,ic:'🍐',name:'Sexto, el hortelano',sub:'cultiva frutales junto a las acequias',look:{short:true,noHimation:true,chiton:'#7a8a5a',hair:'#5b4532'},
  hi:'«Peras, manzanas, higos… En Tíbur todo crece, porque el agua del Anio corre por todas partes».',
  t:[['¿Quién vive en esas villas?','Senadores y caballeros de Roma, que vienen en verano huyendo del calor. Horacio, el poeta, decía que querría envejecer aquí. Yo les vendo la fruta, y no regateo poco.'],
     ['¿El agua es vuestra?','El río es de todos, pero los acueductos que bajan a Roma se llevan mucha. Hay inspectores que vigilan que nadie pinche las conducciones para regar: está prohibido.']],src:'Horacio, Odas I 7 y II 6; Frontino, Sobre los acueductos 75-76 y 97. Nombre inventado.'}};
const TIB_P={};
QJ.h.tib=function(arg){const D=TIB_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['tib80',()=>{if(!TIB80.on||!qjRO()||HJ_OFF)return;for(const k in TIB_NPC){const D=TIB_NPC[k];if(TIB_P[k])continue;TIB_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:tib:'+k,D.name,D.sub);if(TIB_P[k])TIB80.npc++;}}]);

function tib80Report(){if(!TIB80.on)return 'Tíbur del 80: apagado (?tib80=0)';if(MODE!=='roma')return 'Tíbur del 80: solo en el modo Roma';
  return 'Tíbur del 80: '+(TIB80.built?'construido':'sin construir')+' · '+TIB80.lots+' casas ('+TIB80.ins+' insulae y edificios, '+TIB80.dom+' domus) · '+TIB80.steles+' estelas · '+TIB80.npc+'/4 personajes · '+TIB80.mesh+' mallas'+(TIB80.err?' · error: '+TIB80.err:'');}
