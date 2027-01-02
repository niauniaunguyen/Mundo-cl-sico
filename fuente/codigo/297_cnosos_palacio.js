// ============================================================ CNOSOS: EL PALACIO COMPLETO DEL SUEÑO (29/11)
// El sueño de Cnosos (038) tenía un patio de 25 × 50 m y bloques macizos por alas. Aquí, a partir de la lámina «Cnoso en tiempos
// del legendario rey Minos (hacia 1600 a.C.)» que nos pasó la persona que juega (un libro de divulgación), del plano de Evans
// (The Palace of Minos, 1921-1935) y de lo que hoy se ve en el yacimiento, el palacio con sus diecisiete partes:
//   1 la entrada sur: una gran escalinata que sube hasta el extremo oeste de la fachada de columnas;
//   2 el corredor de la Procesión, con dos franjas de pintura de portadores de ofrendas (se han contado cerca de 500 figuras);
//   3 el corredor del Príncipe de los lirios, con su relieve pintado;
//   4 el patio central, de unos 50 × 28 m;
//   5 la sala del trono (la de 038, con su trono de yeso y sus grifos), con su antesala de puertas dobles hacia el patio;
//   6 el santuario: la fachada tripartita de cinco columnas, las criptas de pilares y las fosas donde se guardaban los objetos de culto;
//   8 los almacenes del oeste: 18 salas largas y estrechas con tinajas (pithoi), a lo largo del corredor largo;
//   9 los apartamentos reales con la gran escalinata, que da luz a cinco pisos desde un patio de luces;
//  10 el mégaron del rey (sala de las Dobles Hachas): puertas en tres lados (polythyra) y un trono de madera con baldaquino;
//  11 los talleres: alfareros, canteros que tallan vasos de piedra, orfebres;
//  12 los apartamentos de la reina: el fresco de los delfines, el baño con su bañera y el retrete con desagüe;
//  13 la entrada norte, con el relieve del toro, por donde llegaban la vía real y los del puerto;
//  14 la vía real: 4 m, con una calzada central elevada y enlosada y dos caminos a los lados;
//  15 el área teatral: gradas en dos lados, donde se celebraban ceremonias;
//  16 la sala hipóstila (de pilares), junto a la entrada norte;
//  17 los barrios de casas grandes con terrazas (la Pequeña Villa, la Casa del Sur, la Villa Real).
//   Además: el patio oeste con sus calzadas y las tres fosas redondas (kouloures), los cuernos de consagración sobre los terrados y las
//   columnas de madera que se estrechan hacia abajo, rojas con capitel negro.
// El número 7 de la lámina, el templo griego, es posterior: no está en el sueño del 1600 a.C., sino junto a las ruinas del 386 a.C.
// No se toca lo que usan las misiones: el laberinto del mito al norte, Ariadna, el Minotauro, la sala del trono y las estelas de 038.
const KP={built:false,B:new Map(),g:null,ppl:[]};
function kpM(k){const T=(c,t,s)=>{const m=new THREE.MeshLambertMaterial({color:c});try{triplanar(m,PTEX[t],s);}catch(e){}return m;};KP.mats=KP.mats||{};if(KP.mats[k])return KP.mats[k];
  const D={yeso:()=>T('#e8decb','marble',3),sillar:()=>T('#d8c8a8','stone',2.2),estuco:()=>lam('#e9dcc0'),ocre:()=>lam('#d8b483'),rojo:()=>lam('#9a2f22'),negro:()=>lam('#1f1a16'),viga:()=>lam('#6a3a24'),
    losa:()=>T('#d9cdb2','stone',2.6),camino:()=>T('#b8a888','gravel',3),tierra:()=>T('#b89a6a','ground',5),hierba:()=>T('#6a7a40','grass',3),agua:()=>new THREE.MeshPhongMaterial({color:'#3a7891',shininess:80}),
    tinaja:()=>lam('#b07a4a'),azul:()=>lam('#4a7aa0')};return KP.mats[k]=(D[k]||(()=>lam(k)))();}
const KPG={box:new THREE.BoxGeometry(1,1,1),col:new THREE.CylinderGeometry(0.42,0.3,1,12),cap:new THREE.CylinderGeometry(0.62,0.48,1,12),cyl:new THREE.CylinderGeometry(0.5,0.5,1,16)};
function kpPut(geo,mat,x,y,z,sx,sy,sz,ry){const m=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),ry||0),new THREE.Vector3(sx,sy,sz));let L=KP.B.get(mat);if(!L)KP.B.set(mat,L=[]);L.push([geo,m]);}
// caja (x0..x1, z0..z1, de y0 a y1) y su colisión
function kpB(x0,x1,z0,z1,y0,y1,mat,col){kpPut(KPG.box,kpM(mat),(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0);if(col)addBox(KNOS.x+(x0+x1)/2,KNOS.z+(z0+z1)/2,x1-x0,z1-z0,0,0.2);}
// columna minoica: fuste rojo que se estrecha hacia abajo, capitel negro
function kpCol(x,z,h,y0){y0=y0||0;kpPut(KPG.col,kpM('rojo'),x,y0+h/2,z,1,h,1);kpPut(KPG.cap,kpM('negro'),x,y0+h+0.21,z,1,0.42,1);kpPut(KPG.box,kpM('negro'),x,y0+h+0.5,z,1.3,0.16,1.3);addCirc(KNOS.x+x,KNOS.z+z,0.5);}
// edificio de dos plantas: muros de estuco sobre zócalo de sillar, franja de vigas rojas, terrado con parapeto y cuernos de consagración
function kpHouse(x0,x1,z0,z1,h,opt){opt=opt||{};kpB(x0,x1,z0,z1,0,1.2,'sillar',true);kpB(x0+0.05,x1-0.05,z0+0.05,z1-0.05,1.2,h,opt.mat||'estuco');kpB(x0-0.08,x1+0.08,z0-0.08,z1+0.08,h*0.52,h*0.52+0.3,'viga');
  kpB(x0-0.1,x1+0.1,z0-0.1,z1+0.1,h,h+0.35,'ocre');kpB(x0,x1,z0,z0+0.3,h+0.35,h+0.9,'estuco');kpB(x0,x1,z1-0.3,z1,h+0.35,h+0.9,'estuco');
  if(opt.horns)for(let x=x0+2;x<x1-1;x+=4)kpHorns(x,h+0.9,opt.horns>0?z1-0.15:z0+0.15);
  // ventanas oscuras en las dos plantas
  const win=(x,z,ry)=>kpPut(KPG.box,kpM('negro'),x,h*0.75,z,ry?0.12:1,1.1,ry?1:0.12);if(!opt.nowin){for(let x=x0+2;x<x1-1;x+=3.5){win(x,z0-0.02);win(x,z1+0.02);}}}
function kpHorns(x,y,z){kpPut(KPG.box,kpM('yeso'),x,y+0.18,z,1.4,0.36,0.4);for(const s of[-1,1])kpPut(KPG.box,kpM('yeso'),x+s*0.55,y+0.75,z,0.22,0.8,0.3);}
function kpFlush(){for(const[mat,L]of KP.B){let nv=0;const parts=L.map(([g0,m])=>{const g=(g0.index?g0.toNonIndexed():g0.clone()).applyMatrix4(m);nv+=g.attributes.position.count;return g;});
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3);let o=0;for(const g of parts){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count;g.dispose();}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.computeBoundingSphere();const me=new THREE.Mesh(G,mat);me.castShadow=me.receiveShadow=true;KP.g.add(me);}KP.B.clear();}
function kpTex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;}
function kpPanel(tex,w,h,x,y,z,ry){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:tex}));m.position.set(x,y,z);m.rotation.y=ry||0;KP.g.add(m);return m;}
// pinturas (sencillas, a partir de los frescos conocidos)
function kpProcesion(){return kpTex(1024,256,(x,w,h)=>{x.fillStyle='#e8d8b8';x.fillRect(0,0,w,h);for(const y0 of[8,132]){x.fillStyle='#4a7aa0';x.fillRect(0,y0,w,8);
  for(let i=0;i<14;i++){const cx=30+i*72,col=i%3?'#9a4a2a':'#c86a3a';x.fillStyle=col;x.beginPath();x.arc(cx,y0+28,9,0,TAU);x.fill();x.fillRect(cx-6,y0+37,12,40);x.fillStyle='#2a3a6a';x.fillRect(cx-9,y0+70,18,14);
    x.fillStyle=col;x.fillRect(cx-6,y0+84,5,28);x.fillRect(cx+1,y0+84,5,28);x.fillStyle=i%2?'#d8b040':'#8a8a9a';x.beginPath();x.ellipse(cx+12,y0+38,7,10,0,0,TAU);x.fill();}}});}
function kpPrincipe(){return kpTex(256,512,(x,w,h)=>{x.fillStyle='#c84a30';x.fillRect(0,0,w,h);x.fillStyle='#b8603a';x.beginPath();x.arc(128,110,26,0,TAU);x.fill();x.fillRect(110,135,36,140);x.fillStyle='#f2ecdf';x.fillRect(104,270,48,40);
  x.fillStyle='#b8603a';x.fillRect(110,310,14,150);x.fillRect(132,310,14,150);x.strokeStyle='#f2ecdf';x.lineWidth=5;for(let i=0;i<5;i++){x.beginPath();x.moveTo(128,84);x.quadraticCurveTo(100+i*14,30,90+i*20,20);x.stroke();}
  x.fillStyle='#f2ecdf';for(let i=0;i<6;i++){x.beginPath();x.arc(40+(i%2)*170,200+i*50,10,0,TAU);x.fill();}});}
function kpDelfines(){return kpTex(512,256,(x,w,h)=>{x.fillStyle='#d8e4ec';x.fillRect(0,0,w,h);for(let i=0;i<5;i++){const cx=60+i*95,cy=90+(i%2)*80;x.fillStyle='#3a6a9a';x.beginPath();x.ellipse(cx,cy,42,14,(i%2?0.2:-0.2),0,TAU);x.fill();
  x.fillStyle='#e8c060';x.beginPath();x.ellipse(cx+6,cy+4,30,5,(i%2?0.2:-0.2),0,TAU);x.fill();x.fillStyle='#3a6a9a';x.beginPath();x.moveTo(cx-40,cy);x.lineTo(cx-58,cy-12);x.lineTo(cx-58,cy+12);x.fill();}
  x.fillStyle='#e8a040';for(let i=0;i<30;i++){x.beginPath();x.arc(Math.random()*w,Math.random()*h,3,0,TAU);x.fill();}});}
function kpToroNorte(){return kpTex(512,256,(x,w,h)=>{x.fillStyle='#5f8fb0';x.fillRect(0,0,w,h);x.fillStyle='#e8dccb';x.beginPath();x.ellipse(250,140,150,60,0,0,TAU);x.fill();x.fillStyle='#3a2a20';for(const[a,b]of[[200,120],[300,150]]){x.beginPath();x.ellipse(a,b,30,18,0,0,TAU);x.fill();}
  x.fillStyle='#e8dccb';x.beginPath();x.ellipse(410,100,40,30,-0.5,0,TAU);x.fill();x.strokeStyle='#e8dccb';x.lineWidth=8;x.beginPath();x.moveTo(420,75);x.quadraticCurveTo(450,20,480,40);x.stroke();for(const lx of[150,190,300,340])x.fillRect(lx,190,14,50);
  x.fillStyle='#4a8a4a';for(let i=0;i<4;i++){x.beginPath();x.ellipse(60+i*30,230,10,24,0.3,0,TAU);x.fill();}});}
// ======================================================================== el palacio
function kpBuild(){if(KP.built||!KNOS.maze)return;KP.built=true;const X=KNOS.x,Z=KNOS.z,Y=KNOS.y,R0=mulberry32(1600);
  // fuera los bloques esquemáticos de 038 (menos el laberinto, la sala del trono y el fresco del toro del patio)
  const G0=scene.children.find(o=>o.isGroup&&Math.abs(o.position.x-X)<1&&Math.abs(o.position.z-Z)<1&&Math.abs(o.position.y-Y)<1);
  const keep=(x,z)=>(Math.abs(x)<24.5&&z<-26)||(x>-32.5&&x<-18.5&&z>2&&z<14)||(Math.abs(x+13.95)<0.3&&Math.abs(z-36)<7);
  if(G0)for(const c of G0.children){if(c.isMesh&&!keep(c.position.x,c.position.z)&&!(c.geometry.parameters&&c.geometry.parameters.width>=150))c.visible=false;}
  // colisiones viejas: los bloques de las alas y el borde de 150 × 170
  for(let i=Math.floor((X-180)/CELL);i<=Math.floor((X+100)/CELL);i++)for(let j=Math.floor((Z-100)/CELL);j<=Math.floor((Z+150)/CELL);j++){const k=ck(i,j),a=cgrid.get(k);if(!a)continue;
    cgrid.set(k,a.filter(o=>{if(!o.s)return true;const mx=(o.x1+o.x2)/2-X,mz=(o.z1+o.z2)/2-Z;if(Math.abs(mx)<24.5&&mz<-26)return true;if(mx>-32.5&&mx<-18.5&&mz>2&&mz<14)return true;return false;}));}
  KP.g=new THREE.Group();KP.g.position.set(X,Y,Z+0.002);scene.add(KP.g);
  // el suelo: una terraza amplia (el palacio sobre la colina de Kefala) con borde
  addPlat(X-40,Z+30,280,260,0,Y);kpB(-180,100,-100,160,-2,-0.03,'tierra');
  for(const[a,b,c,d]of[[-180,-100,100,-100],[100,-100,100,160],[100,160,-180,160],[-180,160,-180,-100]])addSeg(X+a,Z+b,X+c,Z+d,0.5);
  kpB(-14,14,0,50,0,0.08,'yeso');   // 4 patio central (28 × 50)
  // ---------------- ala oeste
  kpB(-56,-14,-6,50,0,0.06,'losa');
  kpHouse(-31,-14,-6,3,9,{nowin:1});                                 // escalera noroeste y tesoro
  kpB(-19,-14,3,3.5,0,7.2,'estuco',true);kpB(-19,-14,12.5,13,0,7.2,'estuco',true);kpB(-19,-14,3,13,7,7.6,'viga');   // 5 antesala de la sala del trono: pilares y puertas hacia el patio
  for(const zz of[3.5,6.2,8.9,11.6])kpB(-14.5,-14,zz,zz+0.9,0,4.6,'estuco',true);kpB(-14.5,-14,3.5,12.5,4.6,7.2,'estuco');
  kpHouse(-31,-20,14,30,9,{nowin:1});                                // 6 criptas de pilares y tesoro del santuario
  kpB(-20,-14,16,28,0,4.8,'estuco',true);kpB(-20.2,-13.6,15.8,28.2,4.8,5.2,'viga');kpB(-17,-14,19.5,24.5,5.2,8.2,'estuco');kpB(-17.2,-13.8,19.3,24.7,8.2,8.5,'viga');kpHorns(-15.5,8.5,22);
  for(let k=0;k<5;k++)kpCol(-13.4,17.2+k*2.4,3.8,0.1);
  for(let k=0;k<6;k++)kpB(-20,-14,30+k*0.6,30.6+k*0.6,0,0.25+k*0.28,'yeso');   // escalera al piso noble
  kpHouse(-31,-14.05,34,50,9,{nowin:1});
  kpB(-34,-31,-6,50,0,0.1,'losa');   // corredor largo
  // 8 almacenes: 18 salas estrechas de este a oeste, abiertas al corredor largo
  const mag0=-2,magW=2.45;kpB(-52,-34,-6,-4,0,4.6,'sillar',true);
  for(let k=0;k<=18;k++){const z=mag0+k*magW;kpB(-52,-34.5,z,z+0.6,0,4.6,'sillar',true);}kpB(-52,-34,mag0+18*magW+0.6,48,0,4.6,'sillar',true);
  kpB(-52.2,-34,-6,48,4.6,5.1,'viga');
  {const n=18*3,im=new THREE.InstancedMesh(PGEO.jar,kpM('tinaja'),n),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(2.6,2.6,2.6);let i=0;
    for(let k=0;k<18;k++)for(let j=0;j<3;j++){m4.compose(new THREE.Vector3(-49+j*4.5,0,mag0+k*magW+1.5),q,s);im.setMatrixAt(i++,m4);}im.castShadow=true;KP.g.add(im);}
  // fachada oeste: sillares con ortostatos de yeso, a tramos salientes
  for(let k=0;k<7;k++){const z0=-6+k*8,o=k%2?-0.8:0;kpB(-56+o,-52,z0,z0+8,0,1.4,'yeso',true);kpB(-56+o,-52,z0,z0+8,1.4,10,'sillar',true);kpB(-56.2+o,-51.8,z0,z0+8,10,10.4,'ocre');}
  // pórtico oeste (una columna) y 2 corredor de la Procesión
  kpB(-60,-56,40,50,0,0.1,'losa');kpCol(-58,45,4.4,0.1);kpB(-60,-56,40,50,4.5,5,'viga');
  kpB(-56,-18,50,50.5,0,5,'estuco',true);kpB(-56,-18,53.5,54,0,5,'estuco',true);kpB(-56,-18,50,54,5,5.5,'viga');
  const pro=kpProcesion();for(let k=0;k<4;k++)kpPanel(pro,9.4,2.4,-51+k*9.5,2.4,50.55,0);
  // ---------------- el sur: 3 corredor del Príncipe de los lirios, propileo sur y 1 entrada sur
  kpB(-18,-6,50,58,0,0.1,'losa');for(const s of[-1,1])kpCol(-12+s*3,54,4.4,0.1);kpB(-18,-6,50,58,4.5,5,'viga');   // propileo sur
  kpB(-4.5,-4,50,60,0,5,'estuco',true);kpB(4,4.5,50,60,0,5,'estuco',true);kpB(-4.5,4.5,50,60,5,5.4,'viga');
  kpPanel(kpPrincipe(),1.8,3.6,-3.95,2.4,55,Math.PI/2);
  kpHouse(5,40,50,60,8,{horns:-1});
  // la gran escalinata de la entrada sur, de tramos anchos, que sube a una terraza con columnas
  for(let k=0;k<12;k++){const h=0.25*(k+1),z1=104-k*3.2;kpB(-50,-30,z1-3.2,z1,0,h,'sillar');addPlat(X-40,Z+z1-1.6,20,3.2,0,Y+h);}
  kpB(-50,-30,62,66.5,0,3,'losa');addPlat(X-40,Z+64.2,20,4.5,0,Y+3);for(let k=0;k<6;k++)kpCol(-48.5+k*3.6,63.4,4,3);kpB(-50,-30,62,66.5,7.1,7.6,'viga');
  // ---------------- ala este
  kpB(14,60,-6,58,0,0.06,'losa');for(let k=0;k<8;k++)kpCol(15,3+k*6.3,4.8,0.1);kpB(14,16,0,50,5,5.5,'viga');
  // 11 talleres: casitas de una planta con callejas
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x0=20+i*9.5,z0=-5+j*8.6;kpHouse(x0,x0+7,z0,z0+6.2,4.6,{nowin:1});}
  for(let i=0;i<3;i++){const x=24+i*9.5,z=21;kpPut(KPG.cyl,kpM('#8a5a3a'),x,0.5,z,1.6,1,1.6);}
  // gigantes tinajas del este
  kpHouse(48,58,22,32,5,{nowin:1});
  // 9 apartamentos reales: la gran escalinata en su patio de luces (tramos que suben, columnas)
  for(let f=0;f<4;f++){const y=f*3.2;kpB(17,24,26+(f%2?0:6),26+(f%2?6:12),y,y+0.3,'yeso');for(let k=0;k<8;k++)kpB(17,24,26+(f%2?6:0)+k*0.75,26+(f%2?6:0)+(k+1)*0.75,y,y+0.4*(k+1)/2.5,'yeso');kpCol(16.5,32,3,y);kpCol(24.5,32,3,y);}
  kpB(16,17,26,38,0,13,'estuco',true);kpB(24,25,26,38,0,13,'estuco');kpB(16,25,38,38.6,0,13,'estuco',true);
  // 10 el mégaron del rey: muros con pilares y puertas en tres lados, trono de madera con baldaquino
  kpB(26,46,32,46,0,0.08,'yeso');for(let k=0;k<6;k++){kpB(26+k*3.4,27+k*3.4,32,32.6,0,4.2,'estuco');kpB(26+k*3.4,27+k*3.4,45.4,46,0,4.2,'estuco');}for(let k=0;k<4;k++)kpB(45.4,46,32+k*3.6,33+k*3.6,0,4.2,'estuco');
  kpB(26,46,32,46,4.2,4.8,'viga');kpB(26,26.6,32,46,0,4.2,'estuco',true);
  kpB(27,28.2,37.6,40.4,0,1.1,'#6a3a24');kpB(27,27.3,37.6,40.4,1.1,2.6,'#6a3a24');for(const s of[37.4,40.6])kpB(28.6,28.8,s-0.1,s+0.1,0,3,'#6a3a24');kpB(26.8,29,37.2,40.8,3,3.15,'rojo');
  for(let k=0;k<5;k++)kpPut(KPG.box,kpM('negro'),30+k*3,2.4,32.62,0.5,0.05,0.02);
  // 12 los apartamentos de la reina: delfines, baño con bañera, retrete
  kpB(28,42,46,56,0,0.08,'yeso');kpB(28,42,56,56.5,0,4.4,'estuco',true);kpB(41.5,42,46,56,0,4.4,'estuco',true);kpB(28,42,46,56.5,4.4,4.9,'viga');
  kpPanel(kpDelfines(),9,2.6,35,2.6,55.9,Math.PI);
  kpB(42,48,51.6,52,0,4.4,'estuco',true);kpB(47.6,48,46,52,0,4.4,'estuco',true);kpB(42,48,46,52,4.4,4.8,'viga');kpB(42.6,44.6,47,48.4,0,0.6,'#e8d8c8');kpB(46,47.4,50,51.4,0,0.45,'#c8b8a0');kpB(44,47.6,51.2,51.5,0,0.08,'negro');
  // bastión este, escalera hacia el río
  kpB(58,62,32,52,0,3,'sillar',true);for(let k=0;k<6;k++)kpB(62,66,34+k*2.5,36.5+k*2.5,0,2.6-k*0.4,'sillar');
  // ---------------- el norte: 13 entrada norte, 16 sala hipóstila
  kpB(-14,-5,-14,0,0,6,'sillar',true);kpB(5,14,-14,0,0,6,'sillar',true);kpB(-5,5,-14,0,0,0.12,'losa');
  kpPanel(kpToroNorte(),7,3.4,-4.95,3.6,-7,Math.PI/2);
  kpB(-11,11,-24,-14,0,0.1,'losa');for(const xx of[-6,-2,2,6])for(const zz of[-21.5,-16.5])kpB(xx-0.5,xx+0.5,zz-0.5,zz+0.5,0,4.2,'sillar',true);kpB(-11,11,-24,-14,4.2,4.8,'viga');
  kpHouse(14,40,-22,-6,7,{horns:1});kpHouse(-40,-14,-22,-6,7,{horns:1});
  // ---------------- 14 la vía real hacia el oeste, 15 el área teatral, el patio oeste con las kouloures
  kpB(-170,-14,-26.5,-23,0,0.06,'camino');kpB(-170,-14,-25.4,-24.1,0,0.18,'yeso');
  kpB(-100,-56,-24,52,0,0.05,'losa');kpB(-100,-56,10.5,12,0,0.16,'yeso');kpB(-80.5,-79,-24,52,0,0.16,'yeso');
  for(const[x,z]of[[-90,-12],[-90,2],[-70,-2]]){kpPut(KPG.cyl,kpM('sillar'),x,-0.6,z,10,1.3,10);kpPut(KPG.cyl,kpM('negro'),x,0.06,z,9,0.04,9);}
  for(let k=0;k<8;k++){const z=-27-k*1.1;kpB(-98,-62,z-1.1,z,0,0.35*(k+1),'sillar');addPlat(X-80,Z+z-0.55,36,1.1,0,Y+0.35*(k+1));}
  for(let k=0;k<6;k++){const x=-60+k*1.1;kpB(x,x+1.1,-37,-27,0,0.35*(k+1),'sillar');addPlat(X+x+0.55,Z-32,1.1,10,0,Y+0.35*(k+1));}
  kpB(-62,-56,-41,-35,0,3,'sillar',true);
  // ---------------- 17 las casas grandes con terrazas
  kpHouse(-160,-128,-62,-38,10,{horns:1});kpHouse(-150,-128,-16,4,8);kpHouse(-120,-102,-62,-46,7);kpHouse(-78,-56,78,96,9,{horns:-1});kpHouse(-78,-66,96,108,6);
  kpHouse(60,86,-40,-18,9,{horns:1});kpHouse(50,76,70,92,8);kpHouse(70,90,0,20,7);kpHouse(-130,-108,20,40,7);kpHouse(20,40,72,88,6);
  for(const[x,z]of[[-140,-28],[-115,-34],[-95,-36],[-130,10],[40,64],[75,40]]){kpB(x-1,x+1,z-1,z+1,0,0.6,'hierba');}
  // árboles: olivos y cipreses alrededor
  try{const T=[];for(let i=0;i<40;i++){const x=-170+R0()*265,z=-95+R0()*250;if(x>-62&&x<66&&z>-30&&z<66)continue;if(Math.abs(x)<26&&z<-24)continue;T.push({x:X+x,z:Z+z,y:Y,kind:R0()<0.7?'olive':'cypress',k:0.8+R0()*0.4});}treesGLB(T);}catch(e){}
  kpFlush();
  // ---------------- gente del palacio: sacerdotisa, portadores, escribas, artesanos, saltadores de toro
  const P=(cfg,x,z,a)=>{const g=makePerson(Object.assign({noVary:true},cfg));g.position.set(X+x,Y,Z+z);g.rotation.y=a||0;scene.add(g);KP.ppl.push(g);return g;};
  const fem=c=>({female:true,chiton:c||'#c8503a',himation:'#2f5a8a',hair:'#1a120c'}),man=c=>({short:true,noHimation:true,chiton:c||'#d8c8a0',skin:'#a8603a',hair:'#1a120c'});
  P(fem('#d8b040'),-12,22,-Math.PI/2);P(fem(),-10,24,-Math.PI/2);P(man('#e8e0cc'),-6,10,0.4);P(man(),6,30,2);P(man('#c8603a'),2,40,3);P(fem('#3a6a9a'),8,14,-2);
  for(let k=0;k<4;k++)P(man(k%2?'#d8c8a0':'#e8dcc4'),-44+k*7,52,Math.PI/2);P(man(),28,-2,1);P(man('#a07040'),37,6,-1);P(fem('#b03a3a'),33,51,0);P(man('#e8e0cc'),36,40,Math.PI/2);
  // estelas
  const st=(id,n,gr,t,x,z,a)=>place(id,n,gr,t,X+x,Z+z,a||0);
  st('kp_sur','La entrada sur','ΕΙΣΟΔΟΣ','La entrada más solemne del palacio: una escalinata ancha, de tramos cortos, que sube desde el sur hasta una terraza con columnas, en el extremo oeste de la fachada. Por aquí llegaban los que venían del sur de la isla, cruzando el arroyo por un viaducto.',-40,108,Math.PI);
  st('kp_procesion','El corredor de la Procesión','ΠΟΜΠΗ','Las paredes de este corredor estaban pintadas con dos franjas de figuras que caminan en fila llevando ofrendas: jarras, vasos, telas. Se han reconstruido cerca de quinientos personajes. El corredor llevaba desde el pórtico oeste hasta la entrada sur, como la propia procesión.',-36,52,0);
  st('kp_principe','El Príncipe de los lirios','ΚΡΙΝΑ','En este corredor, que sube del sur al patio, estaba el relieve pintado de un joven con una corona de lirios y plumas, entre flores. Evans lo llamó «el príncipe» o «el rey sacerdote»; hoy se discute si las piezas son de una sola figura.',0,61,Math.PI);
  st('kp_santuario','El santuario','ΙΕΡΟΝ','Hacia el patio, una fachada de tres partes, con la central más alta y cinco columnas, coronada por cuernos de consagración. Detrás (no se entra), dos criptas oscuras con un pilar en el centro y la doble hacha grabada en la piedra, y dos fosas en el suelo donde aparecieron las estatuillas de las «diosas de las serpientes».',-11,22,-Math.PI/2);
  st('kp_almacenes','Los almacenes del oeste','ΑΠΟΘΗΚΑΙ','Dieciocho salas largas y estrechas que dan al corredor largo. Dentro, filas de tinajas (pithoi) de más de un metro, para aceite, vino y grano; en el suelo, cajas de piedra con tapa. Las tablillas de lineal B contaban lo que entraba y salía.',-33,20,Math.PI/2);
  st('kp_escalinata','La gran escalinata','ΚΛΙΜΑΞ','Una escalera de anchos tramos que da vueltas alrededor de un patio de luces y llega a varios pisos; por el hueco entra el sol hasta abajo. Es una de las partes mejor conservadas del palacio: Evans encontró los tramos de abajo casi enteros.',20,40,Math.PI);
  st('kp_megaron','El mégaron del rey','ΜΕΓΑΡΟΝ','La sala de las Dobles Hachas: en tres de sus lados, en vez de muro, hay pilares con puertas entre ellos (polythyra) que se podían abrir o cerrar para dejar pasar la luz y el aire. Contra la pared, el sitio de un trono de madera con baldaquino. Con las puertas abiertas, servía de sala de audiencias.',36,47,Math.PI);
  st('kp_reina','Los apartamentos de la reina','ΘΑΛΑΜΟΣ','Tres salas con frescos muy finos: delfines y peces sobre el agua, una sala de baño con una bañera de barro pintado y, al lado, un retrete con desagüe. El palacio tenía canales de piedra y tuberías de barro que llevaban el agua de lluvia y la sucia hacia el río.',35,57,Math.PI);
  st('kp_talleres','Los talleres','ΕΡΓΑΣΤΗΡΙΑ','Aquí trabajaban los alfareros (la cerámica fina de paredes de cáscara de huevo), los canteros que tallaban vasos de piedra dura, los orfebres y los que hacían sellos. Los artesanos del palacio vivían de las raciones que repartía la administración.',30,24,Math.PI);
  st('kp_norte','La entrada norte','ΕΙΣΟΔΟΣ ΒΟΡΕΙΑ','Un pasillo en rampa entre dos bastiones lleva del patio central hacia el norte. En el bastión oeste había un relieve pintado de un toro que embiste entre olivos. Por aquí entraban los que llegaban por la vía real y los que venían del puerto de Amniso.',0,-1,0);
  st('kp_hipostila','La sala hipóstila','ΣΤΟΑ','Una sala de pilares de piedra junto a la entrada norte: quizá un lugar donde se recibía y se registraba lo que llegaba al palacio. Evans la llamó «la aduana».',0,-25,0);
  st('kp_via','La vía real','ΟΔΟΣ','La calle más antigua de Europa que se conserva: unos cuatro metros de ancho, con una calzada central elevada de losas y dos caminos a los lados. Va hacia el oeste, hacia la Pequeña Villa y los barrios de la ciudad.',-120,-31,0);
  st('kp_teatro','El área teatral','ΘΕΑΤΡΟΝ','Gradas de piedra en dos lados de una explanada enlosada, donde llega la vía real. Unas quinientas personas podían mirar ceremonias, bailes o la llegada de visitantes importantes. No es un teatro como los griegos: aquí no hay escena.',-80,-20,Math.PI);
  st('kp_patio_oeste','El patio oeste','ΑΥΛΗ','Un patio enlosado ante la fachada, cruzado por calzadas elevadas. Las tres fosas redondas (kouloures) se han interpretado como silos para el grano o como basureros sagrados; se rellenaron y se enlosaron por encima en el palacio nuevo.',-78,10,Math.PI/2);
  st('kp_casas','Los barrios','ΟΙΚΙΑΙ','Alrededor del palacio, casas grandes de piedra de dos y tres pisos, con terrados planos: la Pequeña Villa, al oeste por la vía real; la Casa del Sur, pegada a la escalinata; la Villa Real, al noreste. Cnosos fue quizá la ciudad más grande del Egeo en su tiempo: se calcula que vivían varios miles de personas.',-120,-24,0);
  try{toast('<span class="label">El palacio de Minos</span><br>Ahora con sus diecisiete partes, de la entrada sur a la vía real. Las estelas explican cada una.');}catch(e){}}
{const f=buildKnossosDream;buildKnossosDream=function(C){const r=f.apply(this,arguments);try{kpBuild();}catch(e){console.warn('Cnosos (palacio)',e);}try{kpTemplo(C);}catch(e){console.warn('Cnosos (templo griego)',e);}return r;};}
// 7 el templo griego, en las ruinas del 386 a.C. (no en el sueño del 1600 a.C., donde no estaba)
function kpTemplo(C){if(KP.temple||MODE!=='atenas')return;const p=C&&C.palace;if(!p)return;KP.temple=true;const x=p.x-22,z=p.z+30,y=p.h,g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
  const mm=lam('#d8d0c0'),B=(w,h,d,px,py,pz,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m||mm);b.position.set(px,py,pz);b.castShadow=b.receiveShadow=true;g.add(b);};
  B(10,0.9,16,0,0.45,0);B(7,5,10,0,3.4,1);for(const s of[-1,1])for(let k=0;k<2;k++){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.38,0.44,5,14),mm);c.position.set(s*(1.2+k*2.4),3.4,-5.6);g.add(c);}
  B(9,0.6,15,0,6.2,0);const r=new THREE.Mesh(new THREE.CylinderGeometry(0.01,6.5,2.2,3,1),lam('#a24d33'));r.rotation.set(0,0,Math.PI/2);r.scale.set(1,1,0.75);r.position.set(0,7.4,0);r.rotation.x=Math.PI/2;g.add(r);
  addBox(x,z+1,7,10,0);place('kp_templo','Un templo griego','ΝΑΟΣ','Sobre una parte de las ruinas, los cnosios de hoy tienen un templo pequeño. Diodoro de Sicilia (V 66,1), en el siglo I a.C., cuenta que en Cnosos se enseñaban los cimientos de la casa de Rea y un bosque de cipreses; en el yacimiento hay restos de cultos griegos sobre el palacio. Que este templo fuera de Rea es una suposición.',x+6,z-8,0);}
