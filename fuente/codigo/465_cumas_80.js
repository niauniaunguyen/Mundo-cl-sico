// ============================================================ CUMAS Y BAYAS EN EL AÑO 80 d.C. (20/12)  ·  ?cum80=0 vuelve al mapa anterior
// Antes el mapa estaba tierra adentro, sin mar: Cumas, el Averno y Bayas en una llanura con un monte en medio. Ahora, la geografía real comprimida:
// la costa al oeste, con la acrópolis de Cumas sobre el mar (templos de Apolo y de Júpiter, la galería de la Sibila); la ciudad baja con el foro,
// el Capitolio y el anfiteatro; el monte Grillo con la boca del túnel de Cocceyo; el cráter del Averno con su canal hasta el lago Lucrino
// (el antiguo Puerto Julio, criaderos de ostras); el dique de la Vía Herculánea; y al sur la península de Bayas (terrazas de las termas, la gran
// cúpula llamada «templo de Mercurio», villas con viveros de peces) y la punta de Miseno con la flota.
// Lo que NO sale porque es posterior al 80: la Vía Domiciana y el Arco Felice (95 d.C.), los «templos» de Venus y de Diana de Bayas y el del Averno
// (termas del siglo II), las termas del foro de Cumas.
// Licencias: distancias comprimidas (más o menos a una octava parte); el túnel de Cocceyo se ve por sus dos bocas, pero se cruza por el camino de fuera.
// Fuentes: Estrabón V 4, 4-6; Virgilio, Eneida VI 1-263 y Geórgicas II 161-164; Livio II 21; Dionisio de Halicarnaso IV 62; Suetonio, Augusto 16 y 31;
//   Séneca, Cartas 51 y 56; Plinio, Historia natural IX 168-169 y XXXI 4-5; Plinio el Joven, Cartas VI 16 y 20; Pausanias X 12, 8;
//   P. Caputo, Cuma e il suo parco archeologico; F. Yegül, Bathing in the Roman World (2010); J. D'Arms, Romans on the Bay of Naples (1970).
const CUM80={on:!/[?&]cum80=0/.test(location.search),built:false,lots:0,dom:0,ins:0,steles:0,npc:0,mesh:0,err:null,I:null};
// lugares (coordenadas locales: x al este, z al sur)
const CUM_L={av:[60,-60],lu:[40,182,115,36],city:[-215,-140],acL:[-345,-135],acT:[-388,-165],bay:-195,dyke:248,arr:[400,0]};
// caminos (también los usa el bosque del Averno de 125 para no poner árboles encima)
const CUM_R={
 east:[[524,18],[400,0],[300,60],[200,110],[150,128],[74,128]],
 west:[[46,128],[30,120],[-40,60],[-150,12],[-220,-26]],
 canal:[[30,120],[44,60],[46,-4],[30,-22],[8,-62]],
 herc:[[300,62],[250,180],[180,233],[60,233],[-80,233],[-150,236],[-205,262],[-210,320],[-212,400],[-225,450],[-262,478]],
 lnk:[[-40,60],[-90,170],[-150,236]],
 north:[[-220,-252],[-225,-400],[-230,-540]]};
function cumSegD(px,pz,P){let d=1e9;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((px-a[0])*dx+(pz-a[1])*dz)/L2));d=Math.min(d,Math.hypot(px-a[0]-t*dx,pz-a[1]-t*dz));}return d;}
// el bosque del Averno (125) no planta en los caminos ni en la orilla
function cumSkip(x,z){if(!CUM80.on||!CUM80.I)return false;const lx=x-CUM80.I.x,lz=z-CUM80.I.z;if(Math.hypot(lx-60,lz+60)<62)return true;for(const k of['canal','west','east'])if(cumSegD(lx,lz,CUM_R[k])<6)return true;return Math.abs(lx-60)<12&&lz>-20&&lz<150;}
function cumShape(lx,lz,h0){
  let h=4+3*(fbm(lx*0.012+3,lz*0.012-5)-0.5)*2;
  // la ciudad baja de Cumas y el anfiteatro, en llano
  {const d=tibRR(lx,lz,-215,-95,105,155,20);if(d<25)h=lerp(8,h,tibSS(Math.max(0,d)/25));}
  // la acrópolis: un monte junto al mar con dos terrazas, y la pared donde se abre la galería de la Sibila
  {const d=tibRR(lx,lz,-372,-150,40,45,12);if(d<25)h=Math.max(h,lerp(18,h,tibSS(Math.max(0,d)/25)));}
  {const d=tibRR(lx,lz,-345,-135,18,22,4);if(d<6)h=Math.max(h,lerp(28,h,tibSS(Math.max(0,d)/6)));}
  {const d=tibRR(lx,lz,-388,-165,24,24,4);if(d<6)h=Math.max(h,lerp(40,h,tibSS(Math.max(0,d)/6)));}
  {const d=tibRR(lx,lz,-365,-65,25,30,3);if(d<3)h=lerp(8,h,tibSS(Math.max(0,d)/3));}
  for(const[a,b,y0,y1]of[[[-300,-60],[-327,-118],8,28],[[-338,-155],[-366,-178],28,40]]){const dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz,t=Math.max(0,Math.min(1,((lx-a[0])*dx+(lz-a[1])*dz)/L2)),d=Math.hypot(lx-a[0]-t*dx,lz-a[1]-t*dz);if(d<8)h=lerp(lerp(y0,y1,t),h,tibSS(Math.max(0,d-4)/4));}
  // el monte Grillo, entre Cumas y el Averno
  {const k=tibSS(Math.max(0,Math.min(1,(-80-lz)/40)))*tibSS(Math.max(0,Math.min(1,(lz+360)/40)));h=Math.max(h,8+22*k*(1-tibSS(Math.min(1,Math.abs(lx+55)/45))));}
  // el cráter del Averno, abierto hacia el sur, con el lago dentro
  {const r=Math.hypot(lx-60,lz+60),s=Math.max(0,Math.min(1,(lz+60)/Math.max(r,1))),rim=4+28*(1-0.85*Math.pow(s,1.3));
   if(r<150){let c;if(r<48)c=-4;else if(r<56)c=lerp(-4,1.6,(r-48)/8);else if(r<85)c=lerp(1.6,rim,tibSS((r-56)/29));else c=lerp(rim,h,tibSS((r-85)/65));h=r<85?c:Math.max(h,c);}}
  // la península de Bayas y Miseno: una loma al oeste, las terrazas de las termas y un rellano para el palacio
  if(lz>150){const k=tibSS(Math.min(1,(lz-150)/80));h=Math.max(h,4+38*k*(1-tibSS(Math.min(1,Math.abs(lx+330)/115))));}
  {const d=Math.hypot(lx+330,lz-495);if(d<120)h=Math.max(h,lerp(52,h,tibSS(d/120)));}
  {const d=tibRR(lx,lz,-335,320,25,30,5);if(d<15)h=lerp(36,h,tibSS(Math.max(0,d)/15));}
  if(lx>-300&&lx<-216&&lz>266&&lz<394){const e=Math.min(lz-266,394-lz,lx+300,-216-lx),tw=lx<-272?24:lx<-248?16:lx<-222?8:3;h=lerp(h,tw,tibSS(Math.min(1,e/4)));}
  // agua: el lago Lucrino, el canal del Averno, el mar al oeste y la bahía de Bayas al sureste
  {const e=Math.hypot((lx-40)/115,(lz-182)/36);if(e<1.15)h=Math.min(h,lerp(-2.5,2,tibSS(Math.max(0,(e-0.88)/0.27))));}
  if(lz>-16&&lz<152){const a=Math.abs(lx-60);if(a<10)h=Math.min(h,a<6?-3:1.5);}
  {const xc=-425+12*Math.sin(lz*0.011),d=lx-xc;if(d<30)h=Math.min(h,lerp(-6,h,tibSS(Math.max(0,d+8)/38)));}
  {const xe=CUM_L.bay+9*Math.sin(lz*0.03),d=Math.max(CUM_L.dyke+5*Math.sin(lx*0.02)-lz,xe-lx);if(d<20)h=Math.min(h,lerp(-6,h,tibSS(Math.max(0,d+6)/26)));}
  // junto al borde del mapa, en tierra, el relieve de antes (los montes que lo cierran)
  const m=Math.max(Math.abs(lx),Math.abs(lz));if(m>515&&h>0&&h0>h)h=lerp(h,h0,tibSS(Math.min(1,(m-515)/45)));
  return h;}
function cumInitI(){const I=CUM80.I=ISLANDS.find(i=>i.id==='cumae');if(!I)return I;const ear=new THREE.Color('#b59d74'),f0=I.tint;
  I.tint=function(x,z,h,c){if(f0)f0(x,z,h,c);const d=tibRR(x-I.x,z-I.z,-220,-140,110,110,6);if(d<8)c.lerp(ear,0.75*(1-tibSS(Math.max(0,d)/8)));};   // suelo de tierra pisada dentro de la muralla
  try{GR_URB.push([I.x-330,I.z-250,I.x-110,I.z-30]);}catch(e){}return I;}
if(CUM80.on){const f=sqm0;SQM['cumae']=function(k,x,z,h){const r=f(k,x,z,h);if(k==='cumae'&&MODE==='roma'){const I=CUM80.I||cumInitI();if(I)return cumShape(x-I.x,z-I.z,r);}return r;};}
if(CUM80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.cumae){const o=SIMPLE_RO.cumae;o.blobs=[];o.tx=-205;o.tz=-130;o.tr=24;o.site=[-205,-112,10];o.houses=-1;o.temple=null;o.rtemple=null;o.arr=CUM_L.arr;}

function cumSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);CUM80.steles++;}catch(e){CUM80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function cumDome(x,y,z,r,hd){const m=new THREE.Mesh(new THREE.SphereGeometry(r,26,10,0,TAU,0,Math.PI/2),lam('#d8ccb0'));m.position.set(x,y+hd,z);m.castShadow=true;scene.add(m);return m;}
function cum80(I){if(!CUM80.on||CUM80.built||!I||I.id!=='cumae'||MODE!=='roma')return;CUM80.built=true;CUM80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,R=CUM_R;const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh,tombs:OST80.tombs};let seed=865080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  try{const G=edgeSlots('cumae');if(G.campania)R.east[0]=[G.campania.x-I.x,G.campania.z-I.z];}catch(e){}
  // --- caminos y el puente sobre el canal del Averno
  for(const k in R)praRoad(B,I,R[k],k==='north'||k==='lnk'?4:6);
  {const gy=2.6;B.bx('tuf',X(60),gy-0.35,Z(128),28,0.7,7);for(const s of[-1,1])B.bx('tuf',X(60),gy+0.5,Z(128+s*3.3),28,1,0.5);for(const dx of[-9,9])B.bx('tuf',X(60+dx),gy-2.6,Z(128),2.2,4.6,6.4);addPlat(X(60),Z(128),28,6.4,0,gy);ostOcc(60,128,30,8);}
  // --- la ciudad baja: muralla, foro, Capitolio, calles y casas
  ostWalls(B,I,[[-400,-30],[-110,-30],[-110,-250],[-400,-250]],[{x:-220,z:-30},{x:-110,z:-140},{x:-220,z:-250}]);
  for(let x=-400;x<=-110;x+=6){ostOcc(x,-30,6,6);ostOcc(x,-250,6,6);}for(let z=-250;z<=-30;z+=6)ostOcc(-110,z,6,6);
  for(const P of[[[-110,-140],[-168,-140]],[[-220,-30],[-220,-108]],[[-220,-250],[-220,-152]],[[-300,-200],[-114,-200]],[[-300,-80],[-114,-80]],[[-270,-246],[-270,-34]],[[-160,-246],[-160,-152]],[[-160,-108],[-160,-34]]])praRoad(B,I,P,4);
  B.bx('pave',X(-205),8.08,Z(-130),70,0.16,40);for(const s of[-1,1])for(let i=0;i<=13;i++)try{addColumn(X(-240+i*5.4),8,Z(-130+s*19),0.32,5,0,'doric');}catch(e){}
  romanTemple({x:X(-252),z:Z(-130),rot:Math.PI/2,W:16,L:28,pod:3,colD:0.9,colH:9,nW:6,deep:2,name:'Capitolio de Cumas'});
  ostInsula(B,I,-200,-102,40,10,1,true,false);romanTemple({x:X(-160),z:Z(-130),rot:-Math.PI/2,W:10,L:15,pod:1.6,colD:0.6,colH:6,nW:4,deep:1,name:'Templo del foro'});
  ostOcc(-205,-130,74,44);ostOcc(-252,-130,32,20);ostOcc(-200,-102,42,12);ostOcc(-160,-130,18,12);
  try{amphi(X(-280),Z(28),0,36,28,10,'Anfiteatro de Cumas');}catch(e){CUM80.err='anfiteatro: '+String(e.message||e).slice(0,80);}footprints.push({x:X(-280),z:Z(28),r:38});ostOcc(-280,28,76,60);
  for(let gx=-296;gx<=-116;gx+=15)for(let gz=-244;gz<=-36;gz+=14){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=10+rnd()*4,d=9+rnd()*4;if(rnd()<0.08)continue;
    if(!ostFree(lx,lz,w,d,2)||ostRoadD(lx,lz)<Math.max(w,d)/2+1.5)continue;let mn=1e9,mx=-1e9;for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1],[0,0]]){const t=terrainH(X(lx+a*w/2),Z(lz+b*d/2));mn=Math.min(mn,t);mx=Math.max(mx,t);}if(mx-mn>1.2)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
    if(rnd()<0.4)ostDomus(B,I,lx,lz,w,d,rnd()<0.3);else ostInsula(B,I,lx,lz,w,d,rnd()<0.5?2:1,ostRoadD(lx,lz)<8,false);ostOcc(lx,lz,w,d);CUM80.lots++;}
  for(let i=0;i<10;i++){const t=(i+0.5)/10,ax=-40,az=60,bx=-150,bz=12,s2=i%2?1:-1,L=Math.hypot(bx-ax,bz-az),nx=-(bz-az)/L,nz=(bx-ax)/L;const lx=ax+(bx-ax)*t+nx*s2*11,lz=az+(bz-az)*t+nz*s2*11;if(ostFree(lx,lz,6,6,1))ostTomb(B,I,lx,lz,i%3,s2>0?1:-1);}   // tumbas junto al camino que sale hacia el Lucrino
  for(let i=0;i<6;i++)ostTomb(B,I,-212+(i%2?8:-8),-262-i*16,(i+1)%3,i%2?-1:1);
  // --- la acrópolis: Apolo en la terraza baja, Júpiter arriba, la galería de la Sibila al pie
  romanTemple({x:X(-345),z:Z(-135),rot:Math.PI/2,W:13,L:24,pod:2.4,colD:0.8,colH:8,nW:6,deep:2,name:'Templo de Apolo'});
  romanTemple({x:X(-390),z:Z(-165),rot:Math.PI/2,W:15,L:28,pod:2.8,colD:0.9,colH:9,nW:6,deep:2,name:'Templo de Júpiter'});
  praStairs(B,I,[-300,-60],[-327,-118],5);praStairs(B,I,[-338,-155],[-366,-178],4);
  {const z0=Z(-95.5),y=8;B.bx('tuf',X(-365),y+6,z0-1.5,50,12,3);for(let i=0;i<6;i++){B.bx('dark',X(-385+i*6.5),y+2.2,z0+0.05,1.4,3.6,0.1);B.bx('dark',X(-385+i*6.5),y+4.2,z0+0.05,0.8,0.6,0.1);}
   B.bx('dark',X(-342.5),y+2.6,z0+0.05,2.6,5.2,0.1);B.bx('dark',X(-342.5),y+5.6,z0+0.05,1.4,1,0.1);addBox(X(-365),z0-1.5,50,3,0);
   try{egxObj(X(-342.5),Z(-92),undefined,'r3:sibila','La boca de la cueva','sale un aire frío',3);}catch(e){}}
  // --- las dos bocas del túnel de Cocceyo (Cumas ↔ Averno)
  for(const[lx,lz,a]of[[-99,-150,-Math.PI/2],[6,-72,Math.PI/2]]){const x=X(lx),z=Z(lz),gy=terrainH(x,z),ca=Math.cos(a),sa=Math.sin(a);
    B.bx('tuf',x,gy+4,z,a?2.4:9,8,a?9:2.4);B.bx('dark',x+sa*1.25,gy+2.4,z+ca*1.25,a?0.1:3.6,4.8,a?3.6:0.1);B.bx('tuf',x,gy+8.4,z,a?3:10,0.8,a?10:3);addBox(x,z,a?2.4:9,a?9:2.4,0);}
  // --- el Averno: casas del antiguo arsenal en la orilla sur y barcas
  for(let i=0;i<3;i++){const lx=88+i*11,lz=-12+i*-3,x=X(lx),z=Z(lz),gy=terrainH(x,z);B.bx('tuf',x,gy+2.5,z,8,5,16);ostRoof(B,x,gy+5,z,8,16,'tuf');addBox(x,z,8,16,0);ostOcc(lx,lz,9,17);}
  for(const[lx,lz,a]of[[40,-58,0.4],[70,-40,2],[82,-75,1]])try{ostBarge(B,X(lx),Z(lz),0,a);}catch(e){}
  // --- el Lucrino: criaderos de ostras, muelles del Puerto Julio y villas en la orilla norte
  for(let i=0;i<6;i++)for(let j=0;j<3;j++){const x=X(-40+i*12),z=Z(168+j*10);for(const dx of[-4,4])B.cy('wood',x+dx,-0.4,z,0.12,3.2);B.bx('wood',x,0.7,z,8.4,0.08,0.08);}
  for(const lx of[118,140])B.bx('quay',X(lx),0.4,Z(190),4,1.4,30);
  for(const[lx,lz]of[[-30,132],[110,140],[175,165]]){if(!ostFree(lx,lz,22,14,3))continue;ostDomus(B,I,lx,lz,20,13,false);for(let i=0;i<6;i++)try{addColumn(X(lx-9+i*3.6),terrainH(X(lx),Z(lz+9)),Z(lz+9),0.25,3.6,0,'doric');}catch(e){}ostOcc(lx,lz,22,20);}
  // --- Bayas: las terrazas de las termas con la gran cúpula, el palacio arriba, villas y viveros en el mar
  for(const[xw,y0,y1]of[[-272,16,24],[-248,8,16],[-222,3,8]]){B.bx('tuf',X(xw),(y0+y1)/2-0.5,Z(330),1.6,y1-y0+1.6,124);for(let i=0;i<12;i++)B.bx('dark',X(xw+0.85),y0+1.8,Z(276+i*10),0.1,2.8,2.4);addSeg(X(xw),Z(268),X(xw),Z(392),0.8);}
  {const x=X(-235),z=Z(330),gy=8;B.cy('tuf',x,gy+3.5,z,10.9,7);cumDome(x,gy,z,10.9,7);B.cy('dark',x,gy+7+10.75,z,1.6,0.3);addCirc(x,z,11.2);footprints.push({x,z,r:11});ostOcc(-235,330,24,24);}
  ostCourt(B,I,-260,365,20,34,5,6,{gate:-1});ostOcc(-260,365,22,36);ostPorticus(B,I,-286,320,24,56,6,1);ostOcc(-286,320,26,58);
  for(let i=0;i<8;i++)try{addColumn(X(-246.5),16,Z(290+i*4.5),0.3,5,0,'corinthian');}catch(e){}
  ostCourt(B,I,-335,320,44,52,6,8,{gate:1});ostOcc(-335,320,46,54);
  for(const[lx,lz]of[[-228,420],[-240,452],[-210,295]]){if(!ostFree(lx,lz,18,14,3))continue;ostDomus(B,I,lx,lz,18,13,false);ostOcc(lx,lz,18,14);}
  for(const[lx,lz]of[[-180,300],[-180,420]]){const x=X(lx),z=Z(lz);for(const[dx,dz,w,d]of[[0,-10,24,1.2],[0,10,24,1.2],[12,0,1.2,20],[0,0,1,20]])B.bx('quay',x+dx,0.25,z+dz,w,1.1,d);B.bx('quay',X(lx-12),0.3,z,6,1.2,3);}
  // --- Miseno: la flota en la bahía
  for(const[lx,lz,a]of[[-150,470,0.3],[-120,500,0.5],[-160,510,0.2],[-95,465,0.6]])try{makeShip(X(lx),Z(lz),a);}catch(e){}
  B.flush();
  CUM80.ins=OST80.ins-c0.ins;CUM80.dom=OST80.dom-c0.dom;CUM80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;OST80.tombs=c0.tombs;
  cum80Steles(I);}

function cum80Steles(I){const cp='P. Caputo, Cuma e il suo parco archeologico',ye='F. Yegül, Bathing in the Roman World (2010)',da='J. D\'Arms, Romans on the Bay of Naples (1970)';
  cumSt(I,'cum_escala','Los Campos Flégreos','CAMPI PHLEGRAEI','Esta costa es tierra de volcanes: cráteres, aguas calientes y humo que sale del suelo. Por eso los griegos la llamaron «los campos ardientes». En el juego está acortada: lo que aquí son pocos pasos, en realidad son kilómetros. Al oeste, Cumas; en medio, el Averno y el Lucrino; al sur, Bayas y la punta de Miseno.',380,22,I,R_(['Estrabón V 4, 4-6'],[da],['Distancias comprimidas a una octava parte, más o menos.']));
  cumSt(I,'cum_acropolis','La colonia más antigua','CVMAE','Cumas es la colonia griega más antigua de Italia: la fundaron gentes de Calcis y de Eretria hace más de ocho siglos, sobre este monte junto al mar. Ahora es una ciudad romana tranquila, a la sombra de su vecina Puteoli. Tarquinio el Soberbio, el último rey de Roma, vino aquí desterrado y aquí murió.',-296,-62,I,R_(['Estrabón V 4, 4','Livio II 21, 5'],[cp]));
  cumSt(I,'cum_apolo','El templo de Apolo','APOLLO','Virgilio cuenta que Dédalo, huyendo de Creta con sus alas, se posó en Cumas y le construyó a Apolo un templo con puertas de bronce, donde esculpió la historia del Minotauro y del laberinto. Augusto mandó renovar el templo.',-326,-122,I,R_(['Virgilio, Eneida VI 14-33'],[cp],['Forma del templo, aproximada.']));
  cumSt(I,'cum_jupiter','La terraza de arriba','IVPPITER','En lo más alto de la acrópolis está el templo más grande, que hoy llamamos de Júpiter. Desde aquí se ve el mar hasta las islas de Ischia y Prócida.',-364,-150,I,R_([],[cp],['Dedicación insegura.']));
  cumSt(I,'cum_antro','La galería de la Sibila','ANTRVM','Una galería larga de sección trapezoidal, tallada en la roca, con aberturas laterales hacia el mar. Los de Cumas la enseñan como la cueva de la Sibila, la profetisa de Apolo, «con cien bocas y cien voces», como dice Virgilio. Los arqueólogos discuten todavía si fue eso o una obra de defensa.',-336,-86,I,R_(['Virgilio, Eneida VI 42-44'],[cp]));
  cumSt(I,'cum_libros','Los libros sibilinos','LIBRI SIBYLLINI','Cuentan que una anciana ofreció al rey Tarquinio nueve libros de profecías por un precio enorme. Él se rio; ella quemó tres y pidió lo mismo por los seis que quedaban. Volvió a reírse, ella quemó otros tres, y el rey acabó pagando el precio entero por los tres últimos. Hoy se guardan en Roma, en el templo de Apolo del Palatino, y solo los consultan quince sacerdotes cuando lo manda el Senado.',-318,-100,I,R_(['Dionisio de Halicarnaso IV 62','Suetonio, Augusto 31'],[cp]));
  cumSt(I,'cum_foro','El foro de Cumas','FORVM','El foro, con pórticos de columnas, tiene al fondo el Capitolio, el templo de Júpiter, Juno y Minerva, y al otro lado un templo más pequeño. Aquí se reúnen los decuriones de la ciudad.',-182,-112,I,R_([],[cp],['Disposición aproximada.']));
  cumSt(I,'cum_anfiteatro','El anfiteatro','AMPHITHEATRVM','Uno de los anfiteatros más antiguos de Italia, de hace casi dos siglos, cuando aún no se construían en Roma. Está fuera de la muralla, junto al camino.',-238,58,I,R_([],[cp],['Tamaño aproximado.']));
  cumSt(I,'cum_cocceio','El túnel de Cocceyo','CRYPTA','Un túnel de casi un kilómetro atraviesa el monte Grillo, del Averno a Cumas, tan ancho que pasan dos carros. Lo abrió el arquitecto Lucio Cocceyo para Agripa, con pozos de luz desde arriba. En el juego se ven sus dos bocas, pero se pasa por el camino de fuera.',-90,-160,I,R_(['Estrabón V 4, 5'],[cp],['El túnel no se puede recorrer en el juego.']));
  cumSt(I,'averno','El lago Averno','AVERNVS','Un lago redondo y oscuro dentro de un cráter. Su nombre griego, áornos, quiere decir «sin pájaros»: decían que los vapores mataban a los que volaban por encima, y que por aquí se bajaba a los Infiernos. Agripa taló buena parte del bosque sagrado y unió el lago al Lucrino y al mar con un canal para hacer un puerto de guerra, el Puerto Julio. Pero se llenaba de arena, y la flota se fue pronto a Miseno.',3,-47,I,R_(['Estrabón V 4, 5','Virgilio, Geórgicas II 161-164','Suetonio, Augusto 16'],[da]));
  cumSt(I,'cum_lucrino','Las ostras del Lucrino','LACVS LVCRINVS','En este lago poco profundo se crían las ostras más famosas de Italia. El primero que hizo criaderos fue Sergio Orata, hace casi dos siglos: colgaba las ostras de cuerdas entre postes, y se hizo rico. También inventó los baños con suelo caliente.',-6,143,I,R_(['Plinio, Historia natural IX 168-169'],[da]));
  cumSt(I,'cum_herculanea','La Vía Herculánea','VIA HERCVLANEA','Una franja estrecha de tierra separa el Lucrino del mar, y por encima pasa el camino. Decían que la había hecho Hércules cuando volvía de Hispania con los bueyes de Gerión. Agripa la reforzó y le abrió un paso para los barcos.',100,226,I,R_(['Estrabón V 4, 6'],[da]));
  cumSt(I,'cum_bayas','Las aguas de Bayas','BAIAE','En Bayas el agua sale caliente de la tierra, con olor a azufre, y hay salas de vapor excavadas en la roca. Vienen enfermos y, sobre todo, ricos de Roma, que tienen villas en la costa. Séneca la llamó «la posada de los vicios»: fiestas en barca y canciones toda la noche.',-206,300,I,R_(['Plinio, Historia natural XXXI 4-5','Séneca, Cartas 51'],[ye]));
  cumSt(I,'cum_mercurio','La gran cúpula','THOLVS','Esta sala redonda, con una cúpula de más de veinte metros de ancho y un agujero en lo alto para la luz, es una de las mayores que existen: es más antigua que el Panteón que reconstruirá Adriano. Hoy la llaman «templo de Mercurio», pero era una piscina de las termas.',-210,340,I,R_([],[ye],['El nombre de «templo» es moderno.']));
  cumSt(I,'cum_viveros','Peces y villas','PISCINAE','Delante de las villas, en el mar, hay viveros de peces cerrados con muros: los dueños crían morenas, lubinas y mújoles, y algunos les ponen nombre. Cicerón se burlaba de los ricos que se preocupaban más de sus peces que de la república.',-205,420,I,R_(['Cicerón, Cartas a Ático II 1, 7'],[da]));
  cumSt(I,'cum_miseno','La flota de Miseno','CLASSIS MISENENSIS','En el puerto de Miseno está la gran flota de guerra de Italia. Su comandante era Plinio el Viejo, el sabio de la Historia natural: el año pasado, cuando estalló el Vesubio, salió con sus barcos a ayudar a la gente de la costa y no volvió. Su sobrino, Plinio el Joven, lo vio todo desde aquí. Virgilio dice que el cabo lleva el nombre de Miseno, el trompetero de Eneas.',-252,470,I,R_(['Plinio el Joven, Cartas VI 16 y VI 20','Virgilio, Eneida VI 234-235'],[da]));}

// ---------------------------------------------------------------- cuatro personajes inventados
const CUM_NPC={
 ost:{at:['cum_lucrino','cum_herculanea'],dx:-5,dz:-4,ic:'🦪',name:'Sexto, ostrero',sub:'cría ostras en el Lucrino',look:{short:true,noHimation:true,chiton:'#7a6a50',hair:'#3a2a1e',beard:true},
  hi:'«¿Ves esas cuerdas entre los postes? Ahí cuelgan las ostras, y en dos años están gordas. Las del Lucrino se comen en las mejores mesas de Roma».',
  t:[['¿Cómo se crían?','Se recogen las crías en el mar, se atan a cuerdas y se cuelgan en el agua tranquila del lago, que es poco salada. Lo inventó Sergio Orata hace casi dos siglos; yo solo repito lo que hacía mi abuelo.'],
     ['¿Cómo llegan a Roma?','Vivas, en barriles con agua de mar, por barco hasta Ostia. Si el viaje se alarga, se mueren y no valen nada. Es un negocio de prisas.']],src:'Plinio, Historia natural IX 168-169. Nombre inventado.'},
 bal:{at:['cum_bayas','cum_mercurio'],dx:6,dz:4,ic:'♨️',name:'Filis, bañera',sub:'trabaja en las termas de Bayas',look:{female:true,chiton:'#e8dcc4',himation:'#4a6a7a',hair:'#2b1d14'},
  hi:'«Bienvenida a Bayas. El agua sale de la montaña tan caliente que hay que mezclarla con fría. Y en las salas de vapor se suda hasta lo que uno no sabía que tenía».',
  t:[['¿Por qué viene tanta gente?','Unos por la salud: el agua de azufre es buena para los huesos y la piel, dicen los médicos. Otros, para que los vean. En verano, media Roma rica está aquí.'],
     ['¿Es verdad que es un sitio de vicio?','Séneca escribió que sí, y que un sabio no debería pasar aquí ni un día. Pero él también vivió encima de unas termas, y se quejaba del ruido.']],src:'Plinio, Historia natural XXXI 4-5; Séneca, Cartas 51 y 56. Nombre inventado.'},
 nau:{at:['cum_miseno','cum_viveros'],dx:-5,dz:5,ic:'⚓',name:'Tiberio Julio Dasio, marinero',sub:'de la flota de Miseno, nacido en Dalmacia',look:{short:true,noHimation:true,chiton:'#5a6a7a',hair:'#1f1812'},
  hi:'«Veintiséis años de servicio y me darán la ciudadanía romana. Ya llevo diecinueve remando y aprendiendo a navegar en esta flota».',
  t:[['¿Qué hace la flota?','Vigilar el mar de piratas, llevar al emperador y a sus mensajeros, y a veces mover el toldo del anfiteatro de Roma: allí hay marineros nuestros para eso.'],
     ['¿Estabas aquí cuando el Vesubio?','Sí. Plinio, nuestro comandante, mandó sacar las naves grandes para rescatar a la gente de la costa. Remamos entre la ceniza. Él no volvió; muchos de los que sacamos sí. Lo recordamos cada día.']],src:'Plinio el Joven, Cartas VI 16; diplomas militares de la flota de Miseno. Nombre inventado.'},
 sib:{at:['cum_antro','cum_libros'],dx:5,dz:3,ic:'🕯️',name:'Ática, guía de la gruta',sub:'enseña la cueva a los viajeros',look:{female:true,chiton:'#d4c8b0',himation:'#5a4a6a',hair:'#8a8a80'},
  hi:'«Pasa, pasa: aquí profetizaba la Sibila. Escucha el aire por las aberturas: ¿no parecen voces?».',
  t:[['¿Sigue habiendo Sibila?','No. Fue hace mucho. Dicen que vivió mil años porque Apolo le concedió tantos como granos de arena tenía en la mano, pero se olvidó de pedir la juventud. Hoy solo quedan la cueva y las historias.'],
     ['¿Qué pasó con sus profecías?','Se escribieron en libros que acabaron en Roma. Ahora están en el templo de Apolo del Palatino, y solo los leen unos sacerdotes cuando hay un prodigio o una desgracia y el Senado quiere saber qué hacer.']],src:'Ovidio, Metamorfosis XIV 130-153; Suetonio, Augusto 31. Nombre inventado.'}};
const CUM_P={};
QJ.h.cum=function(arg){const D=CUM_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['cum80',()=>{if(!CUM80.on||!qjRO()||HJ_OFF)return;for(const k in CUM_NPC){const D=CUM_NPC[k];if(CUM_P[k])continue;CUM_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:cum:'+k,D.name,D.sub);if(CUM_P[k])CUM80.npc++;}}]);

function cum80Report(){if(!CUM80.on)return 'Cumas y Bayas del 80: apagadas (?cum80=0)';if(MODE!=='roma')return 'Cumas y Bayas del 80: solo en el modo Roma';
  return 'Cumas y Bayas del 80: '+(CUM80.built?'construidas':'sin construir')+' · '+CUM80.lots+' casas ('+CUM80.ins+' insulae y edificios, '+CUM80.dom+' domus) · '+CUM80.steles+' estelas · '+CUM80.npc+'/4 personajes · '+CUM80.mesh+' mallas'+(CUM80.err?' · error: '+CUM80.err:'');}
