// ============================================================ LAS CANTERAS DE LUNA EN EL AÑO 80 d.C. (22/12)  ·  ?lu80=0 vuelve al mapa anterior
// Las canteras de Luna son un destino de naturaleza (093): el bosque (123), la fauna (124), los oficios (132), la oréade, unos
// bloques sueltos y una estela; encima (317) dos canteras pequeñas, unos bloques y otra estela (que hablaba de la columna de
// Trajano como si ya existiera). Se conservan el bosque, la fauna, los oficios y la oréade, y se rehace el resto:
//  · tres canteras talladas en las laderas del norte, con sus frentes blancos verticales, las marcas del pico, bloques a
//    medio sacar y cuñas; debajo, las escombreras de lascas blancas que hacen parecer nevado el monte;
//  · una rampa de bajada con traviesas, y un trineo con un bloque frenado con cuerdas;
//  · en el valle, el taller: bloques escuadrados con sus marcas, fustes de columna de una pieza, un capitel a medio tallar,
//    la sierra de arena y agua, una grúa de madera, carros de bueyes, chozas de los canteros y un altar de Hércules;
//  · en la ladera del este, una majada de pastores donde se hacen los grandes quesos de Luna; en el valle, viñas y castaños;
//  · los caminos: hacia el puerto de Luna (al sur) y hacia Liguria (al oeste).
// Licencias: todo, reducido; el puerto y la colonia de Luna quedan fuera del mapa; las canteras siguen las de Carrara, pero
//   sus sitios son supuestos; el uso de la rampa con trineos en época romana es probable, no seguro.
// Fuentes: Estrabón V 2, 5; Plinio III 50, XI 241, XIV 68 y XXXVI 14, 48 y 51-53; Livio XL 38-41 y XLI 13; Persio VI 6-9;
//   Suetonio, Augusto 28 y Tiberio 49; E. Dolci, Carrara: cave antiche (1980).
const LU80={on:!/[?&]lu80=0/.test(location.search),built:false,steles:0,npc:0,mesh:0,blk:0,err:null,I:null,fl:{}};
// las canteras: centro, ancho (a lo largo de la ladera), fondo (hacia el monte)
const LU_Q=[{k:'a',c:[-60,-250],w:52,d:30},{k:'b',c:[135,-292],w:42,d:26},{k:'c',c:[-245,-300],w:38,d:24}];
const LU_C={yard:[0,-95,46,30],shrine:[58,-62],sheep:[255,-70],vines:[60,170],camp:[-90,-55]};
const LU_ROUTES={etruria:[[-10,-62],[-50,100],[-120,300],[-150,524]],liguria:[[-330,40],[-430,80],[-524,101]]};
const LU_YROAD=[[-300,25],[-200,-20],[-110,-70],[-46,-92]];
function luInit(){if(!LU80.I)LU80.I=ISLANDS.find(i=>i.id==='lunae');return LU80.I;}
// los montes de mármol (los Alpes Apuanos): una sierra empinada al norte, con crestas
function luRidge(lx,lz,r){const rz=-lz;if(rz<120)return r;const e=tibSS((rz-120)/230);return Math.max(r,22+165*e+28*Math.sin(lx/64+1.3)*e+14*Math.sin(lx/23)*e*e);}
function luShape(lx,lz,r,f,k,I,h){let v=luRidge(lx,lz,r);
  // el patio del taller, llano
  {const[cx,cz,hx,hz]=LU_C.yard;if(LU80.fl.y==null)LU80.fl.y=f(k,I.x+cx,I.z+cz,h)+0.5;const d=tibRR(lx,lz,cx,cz,hx,hz,4);if(d<24)v=lerp(LU80.fl.y,v,tibSS(Math.max(0,d)/24));}
  // las canteras: el suelo, cortado en la ladera a la altura del borde de delante
  for(const q of LU_Q){const[cx,cz]=q.c;if(Math.abs(lx-cx)>q.w/2+30||Math.abs(lz-cz)>q.d/2+30)continue;
    if(LU80.fl[q.k]==null)LU80.fl[q.k]=luRidge(cx,cz+q.d/2,f(k,I.x+cx,I.z+cz+q.d/2,h))+0.4;const fl=LU80.fl[q.k],d=tibRR(lx,lz,cx,cz,q.w/2,q.d/2,2);
    if(d<0)v=Math.min(v,fl);else if(d<10&&lz>cz)v=lerp(fl,v,tibSS(d/10));else if(d<6)v=Math.min(v,lerp(fl,v,tibSS(d/6)));}
  return v;}
if(LU80.on){const f=sqm0;SQM['lunae']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='lunae'||MODE!=='roma')return r;const I=luInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=550)return r;const v=luShape(lx,lz,r,f,k,I,h);return m>490?lerp(v,r,tibSS((m-490)/60)):v;};}
// las escombreras: lascas blancas que bajan por la ladera desde cada cantera
const LU_WHITE=new THREE.Color('#ecebe6'),LU_ROCK=new THREE.Color('#d4d4cc');
function luDebris(lx,lz){let w=0;for(const q of LU_Q){const[cx,cz]=q.c,dz=lz-(cz+q.d/2);if(dz<-q.d||dz>95)continue;const half=q.w/2+dz*0.35,dx=Math.abs(lx-cx);
  if(dz<0){if(dx<q.w/2+4)w=Math.max(w,0.9);continue;}if(dx<half)w=Math.max(w,0.92*(1-tibSS(dz/95))*(1-tibSS(Math.max(0,dx-half*0.6)/(half*0.4+1))));}return w;}
function luCol(lx,lz,h,c){if(lz>-110)return;let w=luDebris(lx,lz);const hw=0.7*tibSS((h-105)/70);if(hw>w){c.lerp(LU_ROCK,hw);return;}if(w>0)c.lerp(LU_WHITE,w);}
if(LU80.on){const f=buildIslandMesh;buildIslandMesh=function(I){const r=f.apply(this,arguments);try{if(I&&I.id==='lunae'&&MODE==='roma'&&I.mesh){const g=I.mesh.geometry,P=g.attributes.position,A=g.attributes.color,c=new THREE.Color();
  for(let i=0;i<P.count;i++){const lx=P.getX(i)-I.x,lz=P.getZ(i)-I.z;if(lz>-120)continue;const y=P.getY(i);let w=luDebris(lx,lz);w=Math.max(w,0.7*tibSS((y-105)/70));if(w<=0)continue;
    c.setRGB(A.getX(i),A.getY(i),A.getZ(i));c.lerp(w>0.75&&y>105?LU_ROCK:LU_WHITE,w);A.setXYZ(i,c.r,c.g,c.b);}A.needsUpdate=true;}}catch(e){LU80.err='color: '+String(e.message||e).slice(0,80);}return r;};}
// cambios en la definición del destino (093)
if(LU80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.lunae){const o=SIMPLE_RO.lunae;
  o.steles=[];o.houses=4;o.spread=26;o.tx=LU_C.camp[0];o.tz=LU_C.camp[1];o.tr=26;
  if(typeof NAT_NY!=='undefined'&&NAT_NY.lunae){NAT_NY.lunae.dx=LU_Q[0].c[0]+34;NAT_NY.lunae.dz=LU_Q[0].c[1]+34;}
  // el «extra» de 093 hacía el bosque y unos bloques sueltos: se callan los bloques, se reserva sitio y se deja el bosque
  const ex=o.extra;o.extra=function(I){if(MODE!=='roma'||!I||I.id!=='lunae')return ex?ex.apply(this,arguments):undefined;
    const R=[],rs=(x,z,w,d)=>R.push({x:I.x+x,z:I.z+z,w,d,a:0,reserve:true,noFlat:true});
    {const[cx,cz,hx,hz]=LU_C.yard;rs(cx,cz,hx*2+20,hz*2+20);}rs(LU_C.shrine[0],LU_C.shrine[1],20,20);rs(LU_C.sheep[0],LU_C.sheep[1],60,50);rs(LU_C.vines[0],LU_C.vines[1],160,120);
    for(const q of LU_Q){rs(q.c[0],q.c[1]+30,q.w+40,q.d+90);}
    for(const q of[...Object.values(LU_ROUTES),LU_YROAD])for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<L;t+=8)rs(lerp(a[0],b[0],t/L),lerp(a[1],b[1],t/L),12,12);}
    const s1=natBlocks;natBlocks=()=>{};const n0=footprints.length;footprints.push(...R);
    try{if(ex)ex.apply(this,arguments);}finally{natBlocks=s1;footprints.splice(n0,R.length);}
    try{lu80(I);}catch(e){LU80.err='mapa: '+String(e.message||e).slice(0,80);}};}
if(LU80.on){const f=defineSimple;defineSimple=function(I,o){const r=f.apply(this,arguments);try{if(I.id==='lunae'&&MODE==='roma'){if(I.arrive){const a=I.arrive;a.h=islandBase(I,a.x,a.z);}const t0=I.tint;I.tint=(x,z,h,c)=>{if(t0)t0(x,z,h,c);luCol(x-I.x,z-I.z,h,c);};
    for(const q of LU_Q)GR_URB.push([I.x+q.c[0]-q.w/2-4,I.z+q.c[1]-q.d/2-4,I.x+q.c[0]+q.w/2+4,I.z+q.c[1]+q.d/2+30]);{const[cx,cz,hx,hz]=LU_C.yard;GR_URB.push([I.x+cx-hx,I.z+cz-hz,I.x+cx+hx,I.z+cz+hz]);}}}catch(e){LU80.err='def: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!LU80.on||!I||I.id!=='lunae'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in LU_ROUTES){const q=LU_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
// sin rocas sueltas (206) ni árboles en la rampa, en las canteras ni en el patio
function luBusy(lx,lz){const q=LU_Q[0],a=[q.c[0],q.c[1]+q.d/2],b=[LU_C.yard[0]-30,LU_C.yard[1]-LU_C.yard[3]];if(ostSegD(lx,lz,a,b)<8)return true;
  for(const k of LU_Q)if(Math.abs(lx-k.c[0])<k.w/2+6&&lz>k.c[1]-k.d/2-6&&lz<k.c[1]+k.d/2+4)return true;const[cx,cz,hx,hz]=LU_C.yard;return Math.abs(lx-cx)<hx+6&&Math.abs(lz-cz)<hz+6;}
if(LU80.on&&typeof isFree==='function'){const f=isFree;isFree=function(x,z,r){if(MODE==='roma'&&LU80.built&&LU80.I){const I=LU80.I,lx=x-I.x,lz=z-I.z;if(Math.abs(lx)<500&&Math.abs(lz)<500&&luBusy(lx,lz))return false;}return f.apply(this,arguments);};}
if(LU80.on&&typeof MF!=='undefined'&&MF.lunae)MF.lunae.build=function(){};
Object.assign(OSTC,{trav:OSTC.trav||'#e3dccb',wood:OSTC.wood||'#6a4a30',log:OSTC.log||'#8a6a48',hay:OSTC.hay||'#c8b46a',coal:OSTC.coal||'#2a2622',bark:OSTC.bark||'#5a4632',vine:OSTC.vine||'#56703a',
  marb:'#f2f0ea',marb2:'#e4e2dc',bard:'#9aa2a8',mark:'#c9c6bd',rope:'#a8946a',chees:'#e8d9a8',sand:'#d8c79a',iron:'#4a4a4e',terr:OSTC.terr||'#b8643a'});

function luSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);LU80.steles++;}catch(e){LU80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
// un bloque de mármol escuadrado, con su marca pintada o grabada en una cara
function luBlock(B,x,y,z,w,h,d,ry,mark){B.bx(Math.random()<0.15?'marb2':'marb',x,y+h/2,z,w,h,d,ry);if(mark)B.bx('coal',x+Math.sin(ry)*(d/2+0.01),y+h*0.6,z+Math.cos(ry)*(d/2+0.01),w*0.4,0.18,0.02,ry);addBox(x,z,w,d,ry);LU80.blk++;}

function lu80(I){if(!LU80.on||LU80.built||!I||I.id!=='lunae'||MODE!=='roma')return;LU80.built=true;LU80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,G=(lx,lz)=>terrainH(X(lx),Z(lz)),C=LU_C;const c0={mesh:OST80.mesh,ins:OST80.ins,dom:OST80.dom};
  let seed=481080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={etruria:[-150,524],liguria:[-524,101]};try{const E=edgeSlots('lunae');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  // --- los caminos
  praRoad(B,I,LU_ROUTES.etruria.slice(0,-1).concat([S.etruria]),5.5);praRoad(B,I,LU_ROUTES.liguria.slice(0,-1).concat([S.liguria]),4.5);praRoad(B,I,LU_YROAD,4);
  // --- las canteras: el frente vertical de mármol en el fondo y a los lados, con las rayas del pico; bloques a medio sacar; cuñas
  for(const q of LU_Q){const[cx,cz]=q.c,fl=LU80.fl[q.k]!=null?LU80.fl[q.k]:G(cx,cz+q.d/2),W=q.w,D=q.d;
    const back=Math.max(G(cx,cz-D/2-18),G(cx-W/4,cz-D/2-14),G(cx+W/4,cz-D/2-14),fl+10)+0.5;
    // el frente del fondo, en escalones (las bancadas)
    const nb=Math.max(2,Math.round((back-fl)/7));for(let s=0;s<nb;s++){const y0=fl+(back-fl)*s/nb,y1=fl+(back-fl)*(s+1)/nb,zz=cz-D/2-2-s*3.2;
      B.bx('marb',X(cx),(y0+y1)/2-0.5+(s?0:0),Z(zz),W+6,(y1-y0)+(s?1:2),4+s*0.2);for(let k=0;k<5;k++)B.bx('mark',X(cx-W/2+3+k*(W-6)/4),y0+1.5,Z(zz+2.02),0.12,(y1-y0)*0.8,0.04);
      B.bx('marb2',X(cx),y1+0.05,Z(zz+1.6),W+6,0.1,0.8);}
    addSeg(X(cx-W/2),Z(cz-D/2),X(cx+W/2),Z(cz-D/2),0.4);
    // los frentes de los lados
    for(const s of[-1,1]){const sx=cx+s*(W/2+2),top=Math.max(G(sx+s*10,cz),fl+6)+0.4;B.bx('marb',X(sx),(fl+top)/2-0.5,Z(cz-2),4,top-fl+1,D+4);addSeg(X(cx+s*W/2),Z(cz-D/2),X(cx+s*W/2),Z(cz+D/2-6),0.4);}
    // bloques a medio sacar: un canal alrededor y una fila de cuñas en la base
    for(let i=0;i<3;i++){const bx=cx-W/3+i*W/3,bz=cz-D/2+3.4;B.bx('marb',X(bx),fl+1.4,Z(bz),6,2.8,3.6);B.bx('coal',X(bx),fl+0.05,Z(bz+1.85),6.4,0.1,0.3);
      for(let k=0;k<6;k++){B.bx('iron',X(bx-2.6+k*1.05),fl+0.35,Z(bz+1.82),0.18,0.5,0.12);}}
    // bloques sueltos, lascas y herramientas en el suelo de la cantera
    for(let i=0;i<5;i++){const bx=cx+(rnd()-0.5)*(W-10),bz=cz+(rnd()-0.2)*(D-12)*0.7;luBlock(B,X(bx),fl,Z(bz),2+rnd()*2.4,1.2+rnd()*1.2,1.6+rnd()*1.6,rnd()*0.4,i%2===0);}
    for(let i=0;i<30;i++){const bx=cx+(rnd()-0.5)*W,bz=cz+(rnd()-0.5)*D;B.bx('marb2',X(bx),fl+0.12,Z(bz),0.4+rnd()*0.8,0.25,0.3+rnd()*0.7,rnd()*3);}
    {const tx=cx+W/2-6,tz=cz+D/2-6;B.bx('wood',X(tx),fl+0.5,Z(tz),2,1,1.2);for(let k=0;k<3;k++)B.bx('iron',X(tx-0.6+k*0.6),fl+1.05,Z(tz),0.15,0.1,0.9);
     B.cy('wood',X(tx+2),fl+0.45,Z(tz),0.35,0.9);}
    // la escombrera: lascas y bloques desechados que bajan por la ladera
    for(let i=0;i<70;i++){const dz=rnd()*85,half=W/2+dz*0.3,lx=cx+(rnd()-0.5)*half*1.6,lz=cz+D/2+3+dz;const y=G(lx,lz);if(Math.abs(lx-cx)<3.5&&q.k==='a')continue;
      const s=0.3+rnd()*(dz<30?1.6:0.9);B.bx(rnd()<0.2?'marb2':'marb',X(lx),y+s*0.3,Z(lz),s,s*0.7,s*0.9,rnd()*3);}
    footprints.push({x:X(cx),z:Z(cz),w:W+6,d:D+6,a:0,noFlat:true});}
  // --- la rampa de bajada desde la cantera grande: traviesas de madera, postes para las cuerdas y un trineo con un bloque
  {const q=LU_Q[0],a=[q.c[0],q.c[1]+q.d/2+1],b=[C.yard[0]-30,C.yard[1]-C.yard[3]+2],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,ry=Math.atan2(ux,uz);
   for(let s=1;s<L;s+=2.2){const x=a[0]+ux*s,z=a[1]+uz*s,y=G(x,z);B.bx('log',X(x),y+0.1,Z(z),4.4,0.22,0.35,ry);}
   for(let s=6;s<L;s+=14)for(const sd of[-1,1]){const x=a[0]+ux*s+uz*sd*3.4,z=a[1]+uz*s-ux*sd*3.4,y=G(x,z);B.cy('wood',X(x),y+0.7,Z(z),0.2,1.4);}
   {const s=L*0.35,x=a[0]+ux*s,z=a[1]+uz*s,y=G(x,z),yb=G(x+ux*3,z+uz*3);const slope=Math.atan2(y-yb,3);
    B.bx('wood',X(x),y+0.4,Z(z),2.6,0.3,4.4,ry,slope);for(const sd of[-1,1])B.bx('wood',X(x+uz*sd*1.2),y+0.2,Z(z-ux*sd*1.2),0.3,0.3,4.8,ry,slope);
    B.bx('marb',X(x),y+1.5,Z(z),2.2,1.8,3,ry,slope);
    for(const sd of[-1,1]){const px=x-ux*9+uz*sd*3.4,pz=z-uz*9-ux*sd*3.4,py=G(px,pz);B.cy('wood',X(px),py+0.8,Z(pz),0.28,1.6);
      const mx=(x+px)/2,mz=(z+pz)/2,my=(y+1.2+py+1.2)/2,len=Math.hypot(px-x,pz-z);B.bx('rope',X(mx),my,Z(mz),0.07,0.07,len,Math.atan2(px-x,pz-z),Math.atan2(y-py,len));}
    addBox(X(x),Z(z),2.6,4.4,ry);}}
  {const q=LU_Q[0],a=[q.c[0],q.c[1]+q.d/2],b=[C.yard[0]-30,C.yard[1]-C.yard[3]];for(let t=0;t<=1;t+=0.1)footprints.push({x:X(lerp(a[0],b[0],t)),z:Z(lerp(a[1],b[1],t)),r:9,noFlat:true});}
  for(const q of LU_Q)for(let dz=10;dz<90;dz+=14)footprints.push({x:X(q.c[0]),z:Z(q.c[1]+q.d/2+dz),w:q.w+dz*0.6,d:14,a:0,noFlat:true});
  // --- el taller del valle
  {const[yx,yz,hx,hz]=C.yard,y0=LU80.fl.y!=null?LU80.fl.y:G(yx,yz);
   // bloques escuadrados en filas, con sus marcas
   for(let r=0;r<3;r++)for(let k=0;k<6;k++){const bx=yx-hx+6+k*6.4,bz=yz-hz+5+r*5.5;if(rnd()<0.15)continue;const w=3.2+rnd()*1.6,h=1.6+rnd()*1.2,d=2.4+rnd()*1.2;luBlock(B,X(bx),y0,Z(bz),w,h,d,0,true);
     if(rnd()<0.3)luBlock(B,X(bx),y0+h,Z(bz),w*0.8,1.1,d*0.8,0.05,false);}
   // fustes de columna de una sola pieza, desbastados aquí para que pesen menos, sobre calzos
   for(let k=0;k<4;k++){const cz=yz+4+k*3.4,cx=yx+14,len=7+k*0.8;B.bx('wood',X(cx-len/2+1),y0+0.2,Z(cz),0.4,0.4,1.6);B.bx('wood',X(cx+len/2-1),y0+0.2,Z(cz),0.4,0.4,1.6);
     for(let s=0;s<6;s++){const ox=cx-len/2+len*(s+0.5)/6;B.bx('marb',X(ox),y0+1.25,Z(cz),len/6+0.05,1.3,1.3,0);B.bx('marb',X(ox),y0+1.25,Z(cz),len/6+0.05,1.6,0.8,0);B.bx('marb',X(ox),y0+1.25,Z(cz),len/6+0.05,0.8,1.6,0);}
     addBox(X(cx),Z(cz),len,1.6,0);}
   // un capitel a medio tallar y un tambor redondo
   {const px=yx+30,pz=yz-6;B.bx('marb',X(px),y0+0.6,Z(pz),2.4,1.2,2.4);B.cy('marb',X(px),y0+1.6,Z(pz),0.95,0.8);B.bx('marb2',X(px),y0+2.15,Z(pz),2.6,0.4,2.6);addBox(X(px),Z(pz),2.4,2.4,0);
    B.cy('marb',X(px+4),y0+0.6,Z(pz+1),0.9,1.2);addCirc(X(px+4),Z(pz+1),0.9);}
   // la sierra de arena y agua: un bastidor que dos hombres mueven sobre el bloque; al lado, la arena y la tinaja de agua
   {const sx=yx+30,sz=yz+12;luBlock(B,X(sx),y0,Z(sz),4,2,2.4,0,false);B.bx('coal',X(sx),y0+1.2,Z(sz),4.1,1.6,0.06);
    for(const s of[-1,1])B.cy('wood',X(sx+s*2.8),y0+1.6,Z(sz),0.12,3.2);B.bx('wood',X(sx),y0+3.15,Z(sz),6,0.16,0.16);B.bx('iron',X(sx),y0+2.05,Z(sz),5.8,0.3,0.04);
    B.co('sand',X(sx-4.4),y0+0.4,Z(sz+2.4),1.3,0.8);B.cy('terr',X(sx+4),y0+0.6,Z(sz+2.2),0.55,1.2);}
   // la grúa: un mástil sujeto por vientos con una pluma inclinada; el torno de palancas al pie; el bloque espera en el suelo sobre rodillos
   {const gx=yx-18,gz=yz+14;B.cy('wood',X(gx),y0+4.5,Z(gz),0.22,9);
    const L=8,ang=0.75,bx=gx,bz=gz+Math.sin(ang)*L/2,by=y0+1.2+Math.cos(ang)*L/2;B.bx('wood',X(bx),by,Z(bz),0.26,L,0.26,0,ang);
    const tx=gx,tz=gz+Math.sin(ang)*L,ty=y0+1.2+Math.cos(ang)*L;B.cy('iron',X(tx),ty,Z(tz),0.18,0.3);
    B.bx('rope',X(tx),(ty+y0+1.9)/2,Z(tz),0.05,ty-y0-1.9,0.05);B.bx('rope',X(gx),(ty+y0+9)/2,Z((gz+tz)/2),0.05,0.05,Math.hypot(tz-gz,9-(ty-y0)),0,Math.atan2(9-(ty-y0),tz-gz));
    for(const a of[2.2,3.6,5]){const sx=gx+Math.cos(a+1.6)*8,sz=gz-Math.abs(Math.sin(a+1.6))*8;B.cy('wood',X(sx),y0+0.4,Z(sz),0.12,0.8);
      const len=Math.hypot(sx-gx,sz-gz,9);B.bx('rope',X((sx+gx)/2),y0+4.6,Z((sz+gz)/2),0.04,0.04,len,Math.atan2(sx-gx,sz-gz),-Math.atan2(9,Math.hypot(sx-gx,sz-gz)));}
    for(let k=0;k<3;k++)B.bx('log',X(tx-1.2+k*1.2),y0+0.2,Z(tz),0.35,0.35,3);luBlock(B,X(tx),y0+0.4,Z(tz),2.4,1.4,1.8,0,true);B.bx('rope',X(tx),y0+1.85,Z(tz),2.5,0.06,0.06);
    {const wx=gx,wz=gz-2.2;for(const s2 of[-1,1])B.bx('wood',X(wx+s2*1.1),y0+0.6,Z(wz),0.25,1.2,0.6);B.bx('log',X(wx),y0+1.05,Z(wz),2.2,0.45,0.45);
     B.bx('wood',X(wx-1.35),y0+1.05,Z(wz),0.12,0.12,2.4);B.bx('wood',X(wx-1.35),y0+1.05,Z(wz),0.12,2.4,0.12);}
    addCirc(X(gx),Z(gz),0.5);addBox(X(tx),Z(tz),3,3,0);}
   // los carros de bueyes cargados, listos para bajar al puerto
   for(let i=0;i<2;i++){const cx=yx-hx+8+i*16,cz=yz+hz-4;B.bx('wood',X(cx),y0+1,Z(cz),2.6,0.3,5.4);for(const s of[-1,1])for(const f of[-1,1])B.cy('wood',X(cx+s*1.4),y0+0.6,Z(cz+f*1.8),0.6,0.2);
     luBlock(B,X(cx),y0+1.15,Z(cz),2,1.5,3.6,0,true);for(const s of[-1,1]){try{const g=grp(X(cx+s*0.9),y0,Z(cz+5.4),0);oxGeo(g,i?'#8a6a4a':'#d8ccb4');}catch(e){}}addBox(X(cx),Z(cz+2),2.8,10,0);}
   // un cobertizo para las herramientas, la fragua y la piedra de afilar
   {const fx=yx-hx+6,fz=yz-hz+4;for(const[a,b]of[[-3,-2],[3,-2],[-3,2],[3,2]])B.cy('wood',X(fx+a+30),y0+1.4,Z(fz+b),0.14,2.8);B.bx('hay',X(fx+30),y0+3,Z(fz),7,0.4,5);
    B.bx('trav',X(fx+30),y0+0.5,Z(fz),1.6,1,1.4);B.bx('coal',X(fx+30),y0+1.05,Z(fz),1.2,0.1,1);B.cy('trav',X(fx+32),y0+0.6,Z(fz+1),0.5,0.2);addBox(X(fx+30),Z(fz),2,2,0);}
   ostOcc(yx,yz,hx*2,hz*2);}
  // --- el altar de Hércules, protector de los canteros
  {const[ax,az]=C.shrine,gy=G(ax,az);B.bx('marb',X(ax),gy+0.5,Z(az),3,1,2.4);B.bx('marb',X(ax),gy+1.5,Z(az-0.6),1.4,1.4,0.9);B.bx('marb2',X(ax),gy+2.3,Z(az-0.6),1.8,0.25,1.2);
   B.bx('marb',X(ax),gy+3.1,Z(az-1.6),1.6,3.2,0.5);try{statue(X(ax),gy+1,Z(az-1.2),0,0.6,'marble');}catch(e){}addBox(X(ax),Z(az),3,2.4,0);
   for(let k=0;k<4;k++)B.cy('terr',X(ax-1+k*0.7),gy+1.1,Z(az+0.6),0.12,0.2);}
  // --- la majada de los pastores: choza, cercado, ovejas y cabras, la prensa y los grandes quesos de Luna
  {const[sx,sz]=C.sheep,gy=G(sx,sz);B.cy('log',X(sx),gy+1.1,Z(sz),2.6,2.2);B.co('hay',X(sx),gy+3.3,Z(sz),3.1,2.6);B.bx('coal',X(sx),gy+0.9,Z(sz+2.58),1,1.8,0.06);addCirc(X(sx),Z(sz),2.6);
   for(let k=0;k<3;k++){const cx=sx+5+k*1.9,cz=sz+3;B.cy('chees',X(cx),G(cx,cz)+0.35,Z(cz),0.8,0.7);}
   {const px=sx-5,pz=sz+3,py=G(px,pz);B.bx('wood',X(px),py+0.5,Z(pz),1.8,1,1.8);B.cy('chees',X(px),py+1.3,Z(pz),0.7,0.6);B.bx('trav',X(px),py+1.8,Z(pz),1.2,0.4,1.2);for(const s of[-1,1])B.cy('wood',X(px+s*1.1),py+1.4,Z(pz),0.1,2.8);B.bx('wood',X(px),py+2.7,Z(pz),2.6,0.2,0.2);addBox(X(px),Z(pz),1.8,1.8,0);}
   for(let i=0;i<20;i++){const a=i/20*TAU,r=12;const x=sx+18+Math.cos(a)*r,z=sz-6+Math.sin(a)*r;B.cy('wood',X(x),G(x,z)+0.6,Z(z),0.08,1.2);}
   try{const g=grp(X(sx+18),G(sx+18,sz-6),Z(sz-6),0);for(let i=0;i<12;i++)sheep(g,(rnd()-0.5)*14,(rnd()-0.5)*14);}catch(e){LU80.err='ovejas: '+String(e.message||e).slice(0,80);}}
  // --- viñas en el valle y castaños
  {const[vx,vz]=C.vines;for(let r=0;r<10;r++)for(let k=0;k<6;k++){const lx=vx-60+k*20,lz=vz-45+r*9;if(ostRoadD(lx,lz)<4)continue;const y=G(lx,lz);B.bx('vine',X(lx),y+0.6,Z(lz),16,1.1,0.5);}
   for(let i=0;i<14;i++){const lx=vx+80+(rnd()-0.5)*60,lz=vz+(rnd()-0.5)*90,y=G(lx,lz),s=1+rnd()*0.4;B.cy('bark',X(lx),y+2*s,Z(lz),0.4*s,4*s);B.co('vine',X(lx),y+5.6*s,Z(lz),3*s,4.4*s);addCirc(X(lx),Z(lz),0.5);}}
  B.flush();LU80.mesh=OST80.mesh-c0.mesh;OST80.mesh=c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;
  lu80Steles(I);}

function lu80Steles(I){const C=LU_C,Q=LU_Q;
  luSt(I,'marmor_lunense','El mármol de Luna','MARMOR LVNENSE','Estos montes son de mármol blanco y gris azulado, en bancos tan grandes que se sacan columnas de una sola pieza. Estrabón cuenta que la mayor parte de los edificios hermosos de Roma están hechos con él, y que se bajan al puerto de Luna y llegan por mar. Augusto presumía de haber encontrado una Roma de ladrillo y dejarla de mármol.',-308,22,I,R_(['Estrabón V 2, 5','Suetonio, Augusto 28'],[]));
  luSt(I,'lun_marmol','Montañas de mármol','MARMOR','Plinio cuenta que fue Mamurra, el jefe de los ingenieros de César, el primero en Roma que revistió de mármol todas las paredes de su casa, con mármol de Luna y de Caristo. Desde entonces se usa para casi todo: templos, foros, estatuas, el teatro de Marcelo. Dentro de unos treinta años, el emperador Trajano levantará en Roma una columna enorme hecha con bloques de estas canteras. Nota de hoy: es el mármol de Carrara.',C.yard[0]+6,C.yard[1]+C.yard[3]+10,I,R_(['Plinio XXXVI 48','Estrabón V 2, 5'],['E. Dolci, Carrara: cave antiche (1980)']));
  luSt(I,'lun_cantera','Cómo se saca un bloque','LAPICIDINAE','Los canteros no vuelan la roca: la cortan. Con picos abren un canal estrecho alrededor del bloque; las rayas inclinadas de cada golpe quedan en la pared. Luego meten una fila de cuñas en la base y las golpean con mazas hasta que el bloque se despega por debajo. Así la cantera va bajando en escalones, que se llaman bancadas.',Q[0].c[0]+18,Q[0].c[1]+Q[0].d/2+4,I,R_([],['E. Dolci, Carrara: cave antiche (1980)']));
  luSt(I,'lun_escombreras','El monte nevado','RVDERA','Por cada bloque bueno sale mucha piedra que no sirve: lascas, trozos con vetas, bloques rotos. Se tiran ladera abajo y forman grandes lenguas blancas que, desde el mar, hacen parecer que los montes están nevados en pleno verano.',Q[1].c[0]-24,Q[1].c[1]+Q[1].d/2+20,I,R_([],[],['Escena verosímil.']));
  luSt(I,'lun_rampa','La bajada','VIA LAPIDARIA','Bajar un bloque de varias toneladas por una ladera tan empinada es lo más peligroso del oficio. Se carga en un trineo de madera que se desliza sobre traviesas engrasadas, y se frena con cuerdas atadas a postes clavados en el suelo, que se van soltando poco a poco. Si una cuerda se rompe, todo el mundo debe apartarse.',(Q[0].c[0]+C.yard[0]-30)/2+8,(Q[0].c[1]+Q[0].d/2+C.yard[1]-C.yard[3])/2,I,R_([],['E. Dolci, Carrara: cave antiche (1980)'],['El uso de la rampa con trineos en época romana es probable, no seguro.']));
  luSt(I,'lun_taller','El taller','OFFICINA','En el patio se escuadran los bloques y se desbastan las columnas, para que pesen menos en el viaje. En cada bloque se pinta o se graba una marca: el número, el taller y a veces el año. En Roma, junto al Tíber, los bloques esperan meses o años en el depósito de mármoles hasta que un constructor los compra.',C.yard[0]-20,C.yard[1]+2,I,R_([],['M. Bruno, I marmi di Luni'],['La forma del taller es supuesta.']));
  luSt(I,'lun_sierra','Una sierra sin dientes','SERRA','Las placas para revestir paredes se cortan con una sierra de hierro sin dientes: dos hombres la mueven adelante y atrás mientras echan arena y agua en el corte; es la arena la que corta. Plinio dice que la mejor arena viene de Etiopía y de la India, y que la arena gruesa deja las placas más ásperas y hace falta más trabajo para pulirlas.',C.yard[0]+38,C.yard[1]+16,I,R_(['Plinio XXXVI 51-53'],[]));
  luSt(I,'lun_hercules','El altar de Hércules','HERCVLES','Los canteros piden protección a Hércules, el héroe más fuerte, que también trabajó con sus manos. Le dejan pequeñas ofrendas antes de una bajada difícil, y le dan gracias cuando un bloque grande llega entero al valle.',C.shrine[0]+6,C.shrine[1]+5,I,R_([],[],['El altar es supuesto; en Carrara se conserva un relieve con Hércules en la pared de una cantera, de época posterior.']));
  luSt(I,'lun_emperador','Las canteras del emperador','RATIO MARMORVM','Desde Tiberio, muchas canteras y minas del Imperio pertenecen al emperador. Las de Luna las administran sus libertos y esclavos, que llevan la cuenta de cada bloque. Aquí trabajan canteros libres, esclavos y algunos condenados, unos al lado de otros.',Q[2].c[0]+20,Q[2].c[1]+Q[2].d/2+10,I,R_(['Suetonio, Tiberio 49'],['M. Bruno, I marmi di Luni']));
  luSt(I,'lun_apuanos','Los ligures de los montes','APVANI','Estos montes eran de los ligures apuanos, que bajaban a saquear las tierras de Pisa y de Luna. En el 180 a.C., Roma los obligó a dejar sus montañas: unos cuarenta mil, con sus mujeres y sus hijos, fueron llevados al Samnio, donde recibieron tierras. Allí sus descendientes todavía se llaman ligures.',-200,-30,I,R_(['Livio XL 38 y 41','Plinio III 105'],[]));
  luSt(I,'lun_queso','Los quesos de Luna','CASEVS LVNENSIS','En las majadas del monte se hace con leche de oveja y de cabra un queso famoso en Roma. Plinio dice que los de Luna llaman la atención por su tamaño: algunos se prensan de mil libras, más de trescientos kilos. Se llevan al puerto y se venden en los mercados de la ciudad.',C.sheep[0]+6,C.sheep[1]+14,I,R_(['Plinio XI 241'],[]));
  luSt(I,'lun_vino','El vino de Luna','VINVM LVNENSE','En las laderas soleadas del valle se cultivan viñas. Plinio dice que, de todos los vinos de Etruria, el de Luna es el mejor.',C.vines[0]-70,C.vines[1]-50,I,R_(['Plinio XIV 68'],[]));
  luSt(I,'lun_puerto','El puerto de Luna','PORTVS LVNAE','Por este camino se baja a Luna, colonia romana desde el 177 a.C., junto al mar. Su puerto, dice Estrabón, es de los más grandes y hermosos que hay: una bahía rodeada de montes. El poeta Persio, que pasaba aquí los inviernos, recordaba el verso de Ennio: «Vale la pena, ciudadanos, conocer el puerto de Luna». De allí salen los barcos cargados de mármol hacia Ostia.',-60,150,I,R_(['Estrabón V 2, 5','Persio VI 6-9','Livio XLI 13'],[]));}

// ---------------------------------------------------------------- cuatro personajes inventados (el cantero de 093 y la oréade ya estaban)
const LU_NPC={
 can:{at:['lun_cantera'],dx:4,dz:3,ic:'⛏️',name:'Lucio, maestro cantero',sub:'marca dónde abrir el siguiente bloque',look:{short:true,noHimation:true,chiton:'#d8d0c0',hair:'#6a5a4a',beard:true},
  hi:'«Mira estas rayas en la pared: cada una es un golpe de pico. Llevo treinta años dando golpes».',
  t:[['¿Cómo eliges dónde cortar?','Primero miro la piedra. Hay que seguir el banco, que es como la veta de la madera, y evitar las grietas y las manchas. Un bloque con un pelo dentro se rompe en el viaje o en manos del escultor. Por eso cortamos mucho más de lo que llega a Roma.'],
     ['¿Es peligroso?','Mucho. Las lascas saltan a los ojos, el polvo se mete en el pecho y, cuando un bloque se suelta, nadie debe estar debajo. Lo peor es la bajada. Por eso, antes de cada bajada grande, dejamos algo en el altar de Hércules.']],src:'E. Dolci, Carrara: cave antiche (1980). Nombre inventado.'},
 ser:{at:['lun_sierra'],dx:-4,dz:3,ic:'🪚',name:'Tercio, aserrador',sub:'corta placas con arena y agua',look:{short:true,noHimation:true,chiton:'#a89a80',hair:'#2a1e14'},
  hi:'«Echa un poco de arena en el corte, por favor. Así, despacio».',
  t:[['¿Cómo corta una sierra sin dientes?','La sierra solo empuja la arena; es la arena la que muerde el mármol, grano a grano. El agua se lleva el polvo y enfría el hierro. Cortamos el ancho de un dedo cada hora, más o menos, y si la arena es mala, menos.'],
     ['¿Para qué son las placas?','Para revestir paredes y suelos. En Roma no hay casa rica sin mármol: se pone una placa fina sobre el ladrillo y parece toda de piedra. Plinio se queja de que antes los montes eran para separar pueblos, y ahora los cortamos en láminas.']],src:'Plinio XXXVI 1-3 y 51-53. Nombre inventado.'},
 que:{at:['lun_queso'],dx:4,dz:-3,ic:'🧀',name:'Aulina, quesera',sub:'vuelve los quesos en la majada',look:{female:true,chiton:'#d8cfb8',himation:'#7a6a4a',hair:'#3a2618',veil:true},
  hi:'«Ayúdame a girar este queso, que yo sola no puedo».',
  t:[['¿Tan grandes son?','Los más grandes, sí: hacen falta cuatro hombres para levantarlos. Se cuaja la leche de muchas ovejas y cabras de varios días, se prensa en un molde de madera con piedras encima y se sala por fuera durante semanas. Cuanto más grande, más tiempo aguanta.'],
     ['¿Adónde los lleváis?','Bajan en mula hasta el puerto de Luna, y de allí en barco a Roma, junto con el mármol. En los mercados se venden por trozos: nadie compra uno entero, salvo para un banquete enorme.']],src:'Plinio XI 241; Columela VII 8. Nombre inventado.'},
 car:{at:['lun_taller'],dx:-4,dz:-3,ic:'🐂',name:'Primo, boyero',sub:'engancha los bueyes al carro',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#4a3626',beard:true},
  hi:'«Este bloque pesa como cuarenta bueyes. Por suerte, solo tengo que tirar de él cuesta abajo».',
  t:[['¿Adónde lo llevas?','Al puerto de Luna, a medio día de camino. Allí lo suben a un barco de los que solo llevan piedra, de casco ancho y fuerte. El barco va a Ostia y, por el Tíber, el bloque llega al depósito de mármoles de Roma.'],
     ['¿Cuántos bueyes hacen falta?','Para un bloque como este, dos parejas bastan en el llano. Para una columna grande hacen falta diez o doce parejas y un carro reforzado, y en las cuestas hay que frenar con cuerdas, como en la rampa de la cantera.']],src:'Escena verosímil; nombre inventado.'}};
const LU_P={};
QJ.h.lu=function(arg){const D=LU_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['lu80',()=>{if(!LU80.on||!qjRO()||HJ_OFF)return;for(const k in LU_NPC){const D=LU_NPC[k];if(LU_P[k])continue;LU_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:lu:'+k,D.name,D.sub);if(LU_P[k])LU80.npc++;}}]);

function lu80Report(){if(!LU80.on)return 'Canteras de Luna del 80: apagadas (?lu80=0)';if(MODE!=='roma')return 'Canteras de Luna del 80: solo en el modo Roma';
  return 'Canteras de Luna del 80: '+(LU80.built?'construidas':'sin construir')+' · '+LU80.blk+' bloques · '+LU80.steles+' estelas · '+LU80.npc+'/4 personajes · '+LU80.mesh+' mallas'+(LU80.err?' · error: '+LU80.err:'');}
