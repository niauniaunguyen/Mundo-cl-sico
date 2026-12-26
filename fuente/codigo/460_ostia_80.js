// ============================================================ OSTIA EN EL AÑO 80 d.C. (19/12)  ·  ?ost80=0 vuelve a la Ostia anterior
// Sustituye las casas genéricas, el templo genérico «de Vulcano» y los dos teatros que había (109 y 317) por la ciudad del año 80
// en su sitio relativo real: el río al norte, el mar al oeste, el decumano de la Puerta Romana a la Puerta Marina y el foro en el centro.
// Las distancias están comprimidas (más o menos 0,4-0,6 de las reales) para que quepa en el mapa; las proporciones y el orden sí son los reales.
// Lo que NO sale porque es posterior al 80: el Capitolio, las termas de Neptuno, del Foro y Marcianas, el cuartel de los vigiles,
// los Horrea Epagathiana, los mitreos, la Casa di Diana, la Isola Sacra y el puerto de Trajano.
// Fuentes: Estrabón V 3, 5; Suetonio, Claudio 20, 24 y 25; CIL XIV 375 (Gamala); R. Meiggs, Roman Ostia (1973); Parco Archeologico di Ostia Antica.
// Coordenadas: locales al mapa de Ostia (x hacia el este, z hacia el sur; el Tíber corre hacia z ≈ -185 / -260).
const OST80={on:!/[?&]ost80=0/.test(location.search),built:false,lots:0,dom:0,ins:0,tombs:0,steles:0,npc:0,mesh:0,err:null,occ:[],roads:[]};
// el eje del Tíber (el mismo que dibuja 283_ostia_portus.js), para no construir dentro del agua
const OST_RIV=[[560,-312],[440,-282],[320,-258],[200,-232],[90,-205],[-20,-186],[-120,-174],[-230,-178]];
function ostRZ(lx){const P=OST_RIV;if(lx>=P[0][0])return P[0][1];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];if(lx<=a[0]&&lx>=b[0])return a[1]+(b[1]-a[1])*(a[0]-lx)/(a[0]-b[0]);}return P[P.length-1][1];}
// el suelo de la ciudad: llano (la Ostia real está a 2-3 m sobre el mar); los resaltes de 3-6 m del relieve genérico se allanan
if(OST80.on){const f=islandBase;islandBase=function(I,x,z){const h=f(I,x,z);if(I.id!=='ostia'||MODE!=='roma')return h;const lx=x-I.x,lz=z-I.z;
  if(lx<-150||lx>530||lz>165||lz<-330)return h;const top=ostRZ(lx)+20;if(lz<top-10||h<1.2)return h;
  const s=v=>v<=0?0:v>=1?1:v*v*(3-2*v),w=s((lx+150)/30)*s((530-lx)/30)*s((165-lz)/30)*s((lz-(top-10))/14);return w<=0?h:h+(2.2-h)*w;};}
// el «pueblo» y el «sitio» genéricos fijaban el suelo a 4 m (un escalón en medio del foro): aquí, a la altura de la ciudad
if(OST80.on){const f=defineSimple;defineSimple=function(I,o){const r=f.apply(this,arguments);if(I.id==='ostia'&&MODE==='roma'){if(I.town)I.town.h=2.2;if(I.site)I.site.h=2.2;}return r;};}

// ---------------------------------------------------------------- piezas fundidas: una malla por color para toda la ciudad
const OSTC={tuf:'#c6aa7e',brk:'#b0603c',pla:'#e1d4bb',tile:'#a8523a',dark:'#2a2119',wood:'#6a4a30',pave:'#d6cdb8',bas:'#66625b',mar:'#e8e3d8',sea:'#bfd0cf',dyke:'#9c8a68',salt:'#f2efe6',wat:'#33454a',quay:'#a89c86'};
const OSTG={};
function ostGeo(){if(!OSTG.box){OSTG.box=new THREE.BoxGeometry(1,1,1);OSTG.cyl=new THREE.CylinderGeometry(1,1,1,10);OSTG.cone=new THREE.ConeGeometry(1,1,10);}return OSTG;}
function ostM(x,y,z,sx,sy,sz,ry,rx){const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,0,'YXZ'));return new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),q,new THREE.Vector3(sx,sy,sz));}
function ostBuilder(){const L={};return{
  bx(c,x,y,z,w,h,d,ry,rx){(L[c]=L[c]||[]).push([ostGeo().box,ostM(x,y,z,w,h,d,ry,rx)]);},
  cy(c,x,y,z,r,h){(L[c]=L[c]||[]).push([ostGeo().cyl,ostM(x,y,z,r,h,r)]);},
  co(c,x,y,z,r,h){(L[c]=L[c]||[]).push([ostGeo().cone,ostM(x,y,z,r,h,r)]);},
  flush(){for(const c in L){if(!L[c].length)continue;const m=new THREE.Mesh(mergeGeos(L[c]),lam(OSTC[c]||c));m.castShadow=c!=='pave'&&c!=='bas'&&c!=='sea';m.receiveShadow=true;m.userData.ost80=1;scene.add(m);OST80.mesh++;L[c]=[];}}};}
function ostGY(x,z,w,d){let m=1e9;for(const[a,b]of[[0,0],[-w/2,-d/2],[w/2,-d/2],[-w/2,d/2],[w/2,d/2]])m=Math.min(m,terrainH(x+a,z+b));return m;}
// lo ocupado (en coordenadas locales), para que el barrio de casas no pise monumentos ni calles
function ostOcc(lx,lz,w,d){OST80.occ.push([lx-w/2,lz-d/2,lx+w/2,lz+d/2]);}
function ostFree(lx,lz,w,d,m){for(const o of OST80.occ)if(lx+w/2+m>o[0]&&lx-w/2-m<o[2]&&lz+d/2+m>o[1]&&lz-d/2-m<o[3])return false;return true;}
function ostSegD(px,pz,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((px-a[0])*dx+(pz-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(a[0]+dx*t-px,a[1]+dz*t-pz);}
function ostRoadD(px,pz){let m=1e9;for(const r of OST80.roads)for(let i=0;i<r.p.length-1;i++)m=Math.min(m,ostSegD(px,pz,r.p[i],r.p[i+1])-r.w/2);return m;}
function ostInPoly(x,z,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}

// ---------------------------------------------------------------- calles enlosadas (basalto) y plazas
function ostRoad(B,I,pts,w){OST80.roads.push({p:pts,w});for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),mx=I.x+(a[0]+b[0])/2,mz=I.z+(a[1]+b[1])/2;
    const y=Math.max(terrainH(I.x+a[0],I.z+a[1]),terrainH(mx,mz),terrainH(I.x+b[0],I.z+b[1]))+0.05;B.bx('bas',mx,y-0.1,mz,w,0.3,L+w*0.5,Math.atan2(dx,dz));}}
// ---------------------------------------------------------------- casas: insula de varios pisos y domus de atrio
function ostInsula(B,I,lx,lz,w,d,nf,shop,bal){const x=I.x+lx,z=I.z+lz,gy=ostGY(x,z,w,d),fh=3.2,h=0.6+nf*fh;
  B.bx('tuf',x,gy+h/2-0.6,z,w,h+1.2,d);
  for(let f=1;f<=nf;f++)B.bx('brk',x,gy+f*fh+0.3,z,w+0.16,0.3,d+0.16);   // las hiladas de ladrillo que atan el opus reticulatum
  for(const sx of[-1,1])for(const sz of[-1,1])B.bx('brk',x+sx*(w/2-0.3),gy+h/2-0.6,z+sz*(d/2-0.3),0.72,h+1.2,0.72);
  ostRoof(B,x,gy+h,z,w,d,'tuf');
  for(const[ax,len,other]of[[0,w,d],[1,d,w]])for(const s of[-1,1]){const n=Math.max(1,Math.floor(len/3.6));for(let i=0;i<n;i++){const u=-len/2+(i+0.5)*len/n;
      const at=(du,y,ww,hh)=>ax?B.bx('dark',x+s*(other/2+0.04),y,z+du,0.12,hh,ww):B.bx('dark',x+du,y,z+s*(other/2+0.04),ww,hh,0.12);
      if(shop)at(u,gy+1.4,2.3,2.8);else if(i%3===1)at(u,gy+1.25,1.3,2.5);else at(u,gy+1.9,0.8,0.9);
      for(let f=1;f<nf;f++)at(u,gy+f*fh+1.7,0.85,1.1);}}
  if(bal){B.bx('wood',x,gy+fh+0.15,z+d/2+0.6,w*0.72,0.22,1.2);B.bx('wood',x,gy+fh+0.7,z+d/2+1.15,w*0.72,0.9,0.08);for(const s of[-1,1])B.bx('wood',x+s*w*0.34,gy+fh/2,z+d/2+1.1,0.18,fh,0.18);}
  addBox(x,z,w,d,0);footprints.push({x,z,w,d,a:0});OST80.ins++;}
function ostRoof(B,x,y,z,w,d,fill){const th=0.36,along=w>=d,len=(along?w:d)+0.5,ac=along?d:w,rise=ac/2*Math.tan(th);
  for(const s of[-1,1]){const p=s*ac/4;if(along)B.bx('tile',x,y+rise/2+0.12,z+p,len,0.22,(ac/2+0.35)/Math.cos(th),0,s*th);else B.bx('tile',x+p,y+rise/2+0.12,z,len,0.22,(ac/2+0.35)/Math.cos(th),Math.PI/2,s*th);}
  if(along)B.bx(fill,x,y+rise*0.3,z,w-0.1,rise*0.6,ac*0.5);else B.bx(fill,x,y+rise*0.3,z,ac*0.5,rise*0.6,d-0.1);}
function ostDomus(B,I,lx,lz,w,d,shop){const x=I.x+lx,z=I.z+lz,gy=ostGY(x,z,w,d),h=4.8,c=Math.min(w,d)*0.32;
  B.bx('pla',x,gy+h/2-0.6,z,w,h+1.2,d);B.bx('brk',x,gy+0.35,z,w+0.12,0.7,d+0.12);
  const y=gy+h+0.15;B.bx('tile',x,y,z-(c/2+(d-c)/4),w+0.6,0.35,(d-c)/2+0.3);B.bx('tile',x,y,z+(c/2+(d-c)/4),w+0.6,0.35,(d-c)/2+0.3);
  B.bx('tile',x-(c/2+(w-c)/4),y,z,(w-c)/2+0.3,0.35,c);B.bx('tile',x+(c/2+(w-c)/4),y,z,(w-c)/2+0.3,0.35,c);B.bx('wat',x,gy+h+0.04,z,c,0.1,c);   // el compluvio abierto sobre el impluvio
  B.bx('dark',x,gy+1.3,z+d/2+0.04,1.6,2.6,0.12);if(shop)for(const s of[-1,1])B.bx('dark',x+s*w*0.3,gy+1.4,z+d/2+0.04,2.3,2.8,0.12);
  for(const s of[-1,1])B.bx('dark',x+s*(w/2+0.04),gy+2.6,z,0.12,0.7,0.6);
  addBox(x,z,w,d,0);footprints.push({x,z,w,d,a:0});OST80.dom++;}
// edificio con patio (almacenes): cuatro alas de habitaciones alrededor de un patio, con una sola entrada
function ostCourt(B,I,lx,lz,w,d,h,dep,o){o=o||{};const x=I.x+lx,z=I.z+lz,gy=ostGY(x,z,w,d),gw=5,col=o.col||'tuf',gs=o.gate||1;   // gs: 1 = entrada al sur (+z), -1 = al norte
  const wing=(cx,cz,ww,dd)=>{B.bx(col,cx,gy+h/2-0.6,cz,ww,h+1.2,dd);B.bx('tile',cx,gy+h+0.2,cz,ww+0.4,0.4,dd+0.4);addBox(cx,cz,ww,dd,0);footprints.push({x:cx,z:cz,w:ww,d:dd,a:0});};
  wing(x,z-gs*(d/2-dep/2),w,dep);const sw=(w-gw)/2;for(const s of[-1,1])wing(x+s*(gw/2+sw/2),z+gs*(d/2-dep/2),sw,dep);
  for(const s of[-1,1])wing(x+s*(w/2-dep/2),z,dep,d-2*dep);
  B.bx('brk',x,gy+h-0.6,z+gs*(d/2+0.15),gw+1.6,1.6,dep*0.4+0.6);for(const s of[-1,1])B.bx('brk',x+s*(gw/2+0.4),gy+h/2-0.6,z+gs*(d/2+0.1),0.8,h+1.2,0.6);   // portada de ladrillo
  B.bx('pave',x,gy+0.05,z,w-2*dep,0.1,d-2*dep);
  const iw=w-2*dep,id=d-2*dep;for(const[ax,len,off]of[[0,iw,id/2],[1,id,iw/2]])for(const s of[-1,1]){const n=Math.floor(len/3.4);for(let i=0;i<n;i++){const u=-len/2+(i+0.5)*len/n;if(!ax&&s===gs&&Math.abs(u)<gw/2+1)continue;
      if(ax)B.bx('dark',x+s*(off+0.04),gy+1.2,z+u,0.12,2.3,1.2);else B.bx('dark',x+u,gy+1.2,z+s*(off+0.04),1.2,2.3,0.12);}}
  if(o.peri){const n=Math.max(3,Math.round(iw/4)),m=Math.max(3,Math.round(id/4));for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){if(i>0&&i<n&&j>0&&j<m)continue;
      const px=x-iw/2+2.4+i*(iw-4.8)/n,pz=z-id/2+2.4+j*(id-4.8)/m;try{addColumn(px,gy,pz,0.3,h*0.62,0,'doric');}catch(e){}}}
  ostOcc(lx,lz,w,d);return gy;}
// pórtico de columnas alrededor de una plaza (la plaza detrás del teatro)
function ostPorticus(B,I,lx,lz,w,d,h,gs){const x=I.x+lx,z=I.z+lz,gy=ostGY(x,z,w,d),dep=6.5,gw=8;
  for(const[ax,len,off]of[[0,w,d/2],[1,d,w/2]])for(const s of[-1,1]){
    const seg=(u0,u1)=>{const L=u1-u0,c=(u0+u1)/2;if(L<0.5)return;if(ax){B.bx('tuf',x+s*off,gy+h/2-0.6,z+c,0.8,h+1.2,L);addSeg(x+s*off,z+u0,x+s*off,z+u1,0.4);}else{B.bx('tuf',x+c,gy+h/2-0.6,z+s*off,L,h+1.2,0.8);addSeg(x+u0,z+s*off,x+u1,z+s*off,0.4);}};
    if(!ax&&s===gs){seg(-len/2,-gw/2);seg(gw/2,len/2);}else seg(-len/2,len/2);
    // tejado del pórtico y oficinas (stationes) contra el muro del fondo
    if(ax)B.bx('tile',x+s*(off-dep/2),gy+h+0.1,z,dep+0.6,0.3,len);else B.bx('tile',x,gy+h+0.1,z+s*(off-dep/2),len,0.3,dep+0.6);
    const n=Math.floor(len/4.2);for(let i=1;i<n;i++){const u=-len/2+i*len/n;if(!ax&&s===gs&&Math.abs(u)<gw/2+2)continue;if(ax)B.bx('tuf',x+s*(off-1.6),gy+h*0.4,z+u,3.2,h*0.8,0.3);else B.bx('tuf',x+u,gy+h*0.4,z+s*(off-1.6),0.3,h*0.8,3.2);}
    const nc=Math.floor(len/4);for(let i=0;i<=nc;i++){const u=-len/2+dep+i*(len-2*dep)/nc;try{if(ax)addColumn(x+s*(off-dep),gy,z+u,0.34,h-0.2,0,'doric');else addColumn(x+u,gy,z+s*(off-dep),0.34,h-0.2,0,'doric');}catch(e){}}}
  ostOcc(lx,lz,w,d);return gy;}
// las murallas republicanas: sillares de toba, torres cuadradas, tres puertas con arco
// una puerta puede caer justo en una esquina: entonces se cortan los dos tramos y no se pone la torre de esquina (antes la puerta se perdía: Paestum quedó cerrada)
function ostWalls(B,I,P,gates){const h=7,th=2.4,gap=5,arc=new Set();
  for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L,cuts=[];
    for(const g of gates){const t=((g.x-a[0])*ux+(g.z-a[1])*uz);if(ostSegD(g.x,g.z,a,b)<3)cuts.push([Math.max(0,t-gap),Math.min(L,t+gap),g,t]);}cuts.sort((p,q)=>p[0]-q[0]);
    const spans=[];let t0=0;for(const c of cuts){spans.push([t0,c[0]]);t0=c[1];}spans.push([t0,L]);
    for(const[s0,s1]of spans){if(s1-s0<0.2)continue;const n=Math.max(1,Math.ceil((s1-s0)/18));for(let k=0;k<n;k++){const p0=s0+(s1-s0)*k/n,p1=s0+(s1-s0)*(k+1)/n,ax=I.x+a[0]+ux*p0,az=I.z+a[1]+uz*p0,bx=I.x+a[0]+ux*p1,bz=I.z+a[1]+uz*p1,mx=(ax+bx)/2,mz=(az+bz)/2;
        const gy=Math.min(terrainH(ax,az),terrainH(bx,bz),terrainH(mx,mz)),ry=Math.atan2(ux,uz);B.bx('tuf',mx,gy+h/2-1,mz,th,h+2,p1-p0+0.2,ry);B.bx('tuf',mx,gy+h+0.2,mz,th+0.5,0.4,p1-p0+0.2,ry);addSeg(ax,az,bx,bz,th/2);}}
    for(const c of cuts){const g=c[2],gx=I.x+g.x,gz=I.z+g.z,gy=terrainH(gx,gz),ry=Math.atan2(ux,uz);for(const s of[-1,1]){if(s<0?c[3]<3:c[3]>L-3)continue;const tx=gx+ux*s*(gap+3),tz=gz+uz*s*(gap+3);B.bx('tuf',tx,gy+(h+3)/2-1,tz,7,h+5,6,ry);addCirc(tx,tz,3.6);}
      if(!arc.has(g)){arc.add(g);B.bx('tuf',gx,gy+h-0.2,gz,th+0.6,2.6,gap*2+0.4,ry);}}   // el arco de la puerta (se pasa por debajo)
    if(i>0&&!gates.some(g=>Math.hypot(g.x-a[0],g.z-a[1])<6)){const tx=I.x+a[0],tz=I.z+a[1],gy=terrainH(tx,tz);B.bx('tuf',tx,gy+(h+2)/2-1,tz,6,h+4,6,Math.atan2(ux,uz));addCirc(tx,tz,3.4);}}}
// tumbas de la necrópolis: columbarios de ladrillo, altares y tambores
function ostTomb(B,I,lx,lz,kind,face){const x=I.x+lx,z=I.z+lz,gy=terrainH(x,z);
  if(kind===0){B.bx('brk',x,gy+2.0,z,5,5,4.6);ostRoof(B,x,gy+4.5,z,5,4.6,'brk');B.bx('mar',x,gy+3.3,z+face*2.34,1.6,0.8,0.1);B.bx('dark',x,gy+1.1,z+face*2.34,1,2,0.1);addBox(x,z,5,4.6,0);ostOcc(lx,lz,5,4.6);}
  else if(kind===1){B.bx('mar',x,gy+0.6,z,2.6,1.4,2.6);B.bx('mar',x,gy+2.0,z,1.8,1.6,1.8);B.bx('mar',x,gy+2.95,z,2.2,0.3,2.2);addBox(x,z,2.6,2.6,0);ostOcc(lx,lz,2.6,2.6);}
  else{B.cy('tuf',x,gy+1.4,z,2.6,3.6);B.cy('mar',x,gy+3.3,z,2.75,0.3);B.co('pla',x,gy+4.1,z,2.4,1.3);addCirc(x,z,2.6);ostOcc(lx,lz,5.2,5.2);}
  footprints.push({x,z,r:3});OST80.tombs++;}
// barcaza del río (navis caudicaria): casco plano, mástil para la sirga y una cabina
function ostBarge(B,x,z,y,ry){B.bx('wood',x,y+0.35,z,3.6,1.1,13,ry);B.bx('dark',x,y+0.95,z,3.0,0.12,12,ry);B.bx('wood',x+Math.sin(ry)*-4.5,y+1.5,z+Math.cos(ry)*-4.5,2.4,1.4,2.4,ry);B.bx('wood',x+Math.sin(ry)*3,y+4,z+Math.cos(ry)*3,0.25,7,0.25,ry);
  for(let i=0;i<4;i++)B.bx('#c8b48a',x+Math.sin(ry)*(-1+i*1.4),y+1.25,z+Math.cos(ry)*(-1+i*1.4),1.4,0.6,1.1,ry);}   // sacos de grano

function ostSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);OST80.steles++;}catch(e){OST80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
const OST_SRC={me:'R. Meiggs, Roman Ostia (2.ª ed., Oxford, 1973)',pa:'Parco Archeologico di Ostia Antica (fichas de los monumentos)',es:'Estrabón V 3, 5',sc:'Suetonio, Claudio 20, 24 y 25'};

// ---------------------------------------------------------------- la ciudad
function ost80(I){if(!OST80.on||OST80.built||!I||I.id!=='ostia')return;OST80.built=true;OST80.occ.length=0;OST80.roads.length=0;const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz;
  let seed=860080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  // --- calles: el decumano (con su prolongación entre las tumbas, la Via Ostiensis), el cardo y la Via della Foce
  const DZ=-88;
  ostRoad(B,I,[[-150,DZ],[-115,DZ],[60,DZ]],8);ostRoad(B,I,[[100,DZ],[345,DZ],[500,DZ-6]],8);
  ostRoad(B,I,[[80,-180],[80,-154]],7);ostRoad(B,I,[[80,-34],[96,0],[135,44],[160,140]],7);
  ostRoad(B,I,[[56,-96],[-20,-120],[-80,-150],[-112,-158]],6);
  ostRoad(B,I,[[-118,58],[-128,20],[-128,-60],[-122,-88]],5);   // de la llegada a la Puerta Marina, junto a la playa
  ostRoad(B,I,[[160,DZ],[160,-26],[300,-26]],5);ostRoad(B,I,[[-20,DZ],[-20,20]],5);ostRoad(B,I,[[250,DZ],[250,-30]],5);ostRoad(B,I,[[-60,-32],[60,-32]],5);ostRoad(B,I,[[-60,-32],[-60,25]],5);   // calles secundarias
  // --- el foro sobre el viejo castrum
  {const gy=terrainH(X(80),Z(-95));B.bx('pave',X(80),gy+0.08,Z(-95),32,0.16,58);ostOcc(80,-95,46,62);
   for(const s of[-1,1]){const cx=80+s*16;for(let i=0;i<=13;i++){const lz=-122+i*4;try{addColumn(X(cx),gy,Z(lz),0.34,5.2,0,'doric');}catch(e){}}
     B.bx('tile',X(80+s*19.5),gy+5.4,Z(-96),7.4,0.3,56);for(const[a,b]of[[-124,-93],[-83,-68]]){B.bx('tuf',X(80+s*23),gy+2.6,Z((a+b)/2),0.8,6.4,b-a);addSeg(X(80+s*23),Z(a),X(80+s*23),Z(b),0.4);}
     for(let k=0;k<8;k++){const lz=-120+k*6.5;if(Math.abs(lz-DZ)<6)continue;B.bx('dark',X(80+s*22.55),gy+1.3,Z(lz),0.12,2.4,1.6);}}   // tiendas y oficinas bajo los pórticos
   // restos del castrum (siglo IV-III a.C.): para el año 80 ya casi no se ven, tapados por casas y calles
   for(const[ax,az,bx,bz]of[[22,-133,44,-133],[22,-133,22,-113],[138,-57,116,-57],[138,-57,138,-77],[22,-57,22,-66],[138,-133,138,-124]]){const L=Math.hypot(bx-ax,bz-az),mx=X((ax+bx)/2),mz=Z((az+bz)/2);B.bx('tuf',mx,terrainH(mx,mz)+0.9,mz,ax===bx?1.8:L,2.4,ax===bx?L:1.8);addSeg(X(ax),Z(az),X(bx),Z(bz),0.9);}
   romanTemple({x:X(80),z:Z(-52),rot:Math.PI,W:14,L:24,pod:3.5,colD:0.9,colH:9,nW:6,deep:3,pseudo:true,name:'Templo de Roma y Augusto',podMat:lam(OSTC.mar)});footprints.push({x:X(80),z:Z(-52),r:15});ostOcc(80,-52,16,30);
   romanTemple({x:X(80),z:Z(-140),rot:0,W:11,L:18,pod:3,colD:0.8,colH:7,nW:4,deep:2,name:'Templo del norte del foro'});footprints.push({x:X(80),z:Z(-140),r:11});ostOcc(80,-140,14,24);}
  // --- teatro de Agripa, con la plaza porticada detrás de la escena
  try{theatre({x:X(210),z:Z(-118),R0:8,R1:26,H:11,rot:Math.PI,name:'Teatro de Agripa',noPlays:true});}catch(e){OST80.err='teatro: '+String(e.message||e).slice(0,80);}
  footprints.push({x:X(210),z:Z(-118),r:28});ostOcc(210,-112,56,40);ostOcc(210,-128,46,16);
  ostPorticus(B,I,210,-163,70,38,6,1);
  // --- almacenes: Grandi Horrea (Claudio) hacia el río; Horrea de Hortensio (hacia el 25-50) frente al teatro
  ostCourt(B,I,140,-150,34,40,7,7,{gate:1});
  ostCourt(B,I,215,-55,42,40,6.5,7,{gate:-1,peri:true});
  // --- los cuatro templetes, sobre un podio común que da al decumano
  {const gy=terrainH(X(154),Z(-106));B.bx('tuf',X(154),gy+0.1,Z(-106),50,1.4,14);ostOcc(154,-106,52,16);
   for(let i=0;i<4;i++){const lx=136+i*12;romanTemple({x:X(lx),z:Z(-107),rot:0,W:7,L:11,pod:2,colD:0.5,colH:4.6,nW:4,deep:1,gy:gy+0.8,name:['Templete de Venus (?)','Templete de Fortuna (?)','Templete de Ceres (?)','Templete de Spes (?)'][i]});footprints.push({x:X(lx),z:Z(-107),r:6});}}
  // --- área sacra republicana junto a la Via della Foce: templo de Hércules y templo tetrástilo
  romanTemple({x:X(-12),z:Z(-143),rot:0,W:10,L:18,pod:3,colD:0.7,colH:7,nW:4,deep:2,name:'Templo de Hércules'});footprints.push({x:X(-12),z:Z(-143),r:11});ostOcc(-12,-143,13,24);
  romanTemple({x:X(16),z:Z(-148),rot:0,W:8,L:13,pod:2.4,colD:0.6,colH:5.5,nW:4,deep:1,name:'Templo tetrástilo'});footprints.push({x:X(16),z:Z(-148),r:8});ostOcc(16,-148,11,18);
  {const x=X(4),z=Z(-128),gy=terrainH(x,z);B.bx('mar',x,gy+1,z,2.4,2,0.5);B.bx('dark',x,gy+1.2,z+0.27,1.9,1.3,0.06);addBox(x,z,2.4,0.5,0);ostOcc(4,-128,4,3);}   // el relieve del arúspice
  // --- muelle del río con barcazas
  {const pts=[];for(let lx=-95;lx<=175;lx+=15){if(lx>25&&lx<55)continue;pts.push(lx);}let wl=null;try{const r=CARVE.rivers.find(q=>q.name==='El Tíber');if(r)wl=r;}catch(e){}
   for(const lx of pts){const z0=ostRZ(lx)+16.5,x=X(lx+7.5),z=Z(z0),gy=terrainH(x,z+4);B.bx('quay',x,gy-1.2,z,15.2,3.4,3.2);addSeg(x-7.6,z-1.4,x+7.6,z-1.4,0.4);}
   const lvl=lx=>{if(!wl)return terrainH(X(lx),Z(ostRZ(lx)))+1.2;let bi=0,bd=1e9;wl.pts.forEach((p,i)=>{const d=Math.hypot(p[0]-X(lx),p[1]-Z(ostRZ(lx)));if(d<bd){bd=d;bi=i;}});return wl.L[bi]-0.1;};
   for(const[lx,dz]of[[-60,8],[100,7],[150,9]]){const a=Math.atan2(OST_RIV[3][0]-OST_RIV[5][0],OST_RIV[3][1]-OST_RIV[5][1]);ostBarge(B,X(lx),Z(ostRZ(lx)+dz),lvl(lx),a);}
   ostOcc(40,-170,300,14);}
  // --- murallas de 63-58 a.C. y sus tres puertas
  const WP=[[-115,-150],[-115,30],[60,50],[200,40],[345,10],[345,-236]];
  const G={marina:{x:-115,z:DZ},laur:{x:135,z:44.6},romana:{x:345,z:DZ}};
  ostWalls(B,I,WP,[G.marina,G.laur,G.romana]);for(let i=0;i<WP.length-1;i++){const a=WP[i],b=WP[i+1];const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/6);for(let k=0;k<=n;k++)ostOcc(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,6,6);}
  // --- pequeños edificios de la ciudad
  ostInsula(B,I,-40,-62,20,15,1,false,false);B.cy('tuf',X(-40),terrainH(X(-40),Z(-53))+2,Z(-53.5),4.2,5.2);addCirc(X(-40),Z(-53.5),4.2);ostOcc(-40,-60,22,22);   // termas pequeñas (con su sala redonda)
  ostInsula(B,I,6,-75,13,10,1,true,false);for(const s of[-1,1]){const x=X(6+s*3.2),z=Z(-68),gy=terrainH(x,z);B.co('tuf',x,gy+0.9,z,0.8,1.8);B.cy('tuf',x,gy+2.3,z,0.55,1.2);addCirc(x,z,0.9);}ostOcc(6,-73,16,16);   // panadería: molinos de reloj de arena
  ostInsula(B,I,172,-70,11,9,1,false,false);ostOcc(172,-70,13,11);   // puesto de la cohorte contra incendios
  {const x=X(326),z=Z(-66),gy=terrainH(x,z);B.bx('brk',x,gy+2.4,z,8,4.8,6);B.bx('wat',x,gy+4.85,z,6.6,0.1,4.6);addBox(x,z,8,6,0);ostOcc(326,-66,10,8);}   // castellum aquae
  // --- fuera de la Puerta Marina: la Bona Dea, la sinagoga y la tumba de Cartilio Poplícola
  {const x=X(-140),z=Z(-42),gy=terrainH(x,z);for(const[dx,dz,w,d]of[[0,-8,18,0.6],[0,8,18,0.6],[-9,0,0.6,16],[9,-5,0.6,6],[9,5,0.6,6]]){B.bx('tuf',x+dx,gy+1.2,z+dz,w,2.8,d);addBox(x+dx,z+dz,w,d,0);}
   romanTemple({x:x-3,z,rot:Math.PI/2,W:6,L:9,pod:1.6,colD:0.45,colH:4,nW:4,deep:1,name:'Templo de la Bona Dea'});footprints.push({x,z,r:10});ostOcc(-140,-42,20,18);}
  ostInsula(B,I,-142,6,10,15,1,false,false);ostOcc(-142,6,12,17);
  {const x=X(-134),z=Z(-104),gy=terrainH(x,z);B.bx('tuf',x,gy+3,z,6,6,9);B.bx('mar',x,gy+5.4,z,6.3,1,9.3);B.bx('mar',x+3.1,gy+4.2,z,0.1,1,7);addBox(x,z,6,9,0);ostOcc(-134,-104,8,11);}
  // --- necrópolis de la Via Ostiensis y de la Via Laurentina
  {let k=0;for(let lx=365;lx<=480;lx+=10.5)for(const s of[-1,1]){if(rnd()<0.2)continue;ostTomb(B,I,lx+rnd()*3,DZ-3*(lx-345)/155+s*(9+rnd()*3),k++%3,-s);}}
  {let k=0;for(let t=0.08;t<=1;t+=0.12)for(const s of[-1,1]){if(rnd()<0.25)continue;const lx=135+25*t+s*(8+rnd()*2),lz=44+96*t;ostTomb(B,I,lx,lz,(k++)%3,1);}}
  // --- salinas al este, hacia la laguna
  {for(let i=0;i<3;i++)for(let j=0;j<3;j++){const lx=395+i*24,lz=55+j*22,x=X(lx),z=Z(lz),gy=terrainH(x,z);B.bx('sea',x,gy+0.05,z,21,0.1,19);for(const[dx,dz,w,d]of[[0,-10,23,1.2],[0,10,23,1.2],[-11,0,1.2,21],[11,0,1.2,21]])B.bx('dyke',x+dx,gy+0.25,z+dz,w,0.5,d);}
   for(let k=0;k<5;k++){const x=X(380+k*4),z=Z(46+k*3),gy=terrainH(x,z);B.co('salt',x,gy+0.9,z,1.6,1.8);}ostOcc(420,77,80,70);}
  // --- el barrio: domus de atrio, insulae de dos o tres pisos con tiendas en la calle, huertos entre medias
  const poly=[...WP,[200,-212],[90,-186],[-20,-168],[-115,-156]];
  for(let gx=-104;gx<=338;gx+=19)for(let gz=-178;gz<=40;gz+=18)for(const sc of[1,0.68]){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=(12+rnd()*4)*sc,d=(11+rnd()*4)*sc;if(sc===1&&rnd()<0.08)break;
    let ok=true;for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])if(!ostInPoly(lx+a*w/2,lz+b*d/2,poly)){ok=false;break;}if(!ok)continue;
    if(lz-d/2<ostRZ(lx)+24||!ostFree(lx,lz,w,d,2.5))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.6)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;const h0=terrainH(X(lx),Z(lz));if(h0<1.5||h0>4.5)continue;
    const main=Math.abs(lz-DZ)<26||ostRoadD(lx,lz)<12,r=rnd();
    if(!main&&r<0.32)ostDomus(B,I,lx,lz,w,d,rnd()<0.4);else ostInsula(B,I,lx,lz,w,d,main?(rnd()<0.45?3:2):(rnd()<0.7?2:1),main||rnd()<0.3,rnd()<0.3);
    ostOcc(lx,lz,w,d);OST80.lots++;break;}
  B.flush();
  ost80Steles(I,G);}

// ---------------------------------------------------------------- estelas (con sus fuentes) y sitios con nombre
function ost80Steles(I,G){const S=OST_SRC,DZ=-88;
  ostSt(I,'ost_escala','Ostia en el año 80','OSTIA · A. DCCCXXXIII','Ostia tiene ya casi cuatrocientos años: nació como un campamento junto a la boca del Tíber para vigilar la costa y las salinas. Ahora es el puerto de Roma, una ciudad de comerciantes, barqueros y almacenes, con un foro, un teatro y templos. Para que quepa en el juego, las distancias están acortadas a la mitad, más o menos; el orden de los edificios y su tamaño relativo son los reales. No sabemos cuánta gente vivía aquí: las cifras que se dan son cálculos.',-104,40,I,R_([S.es],[S.me,S.pa],['Distancias comprimidas a 0,4-0,6 de las reales. No hay cifra antigua de habitantes.']));
  ostSt(I,'ost_foro','El foro','FORVM','La plaza mayor de Ostia, enlosada y rodeada de pórticos con tiendas y oficinas. Ocupa el centro del viejo campamento, donde se cruzan las dos calles principales: el decumano, que va de la Puerta Romana al mar, y el cardo, que baja del río a la Puerta Laurentina. Aquí se reúnen los decuriones, el consejo de la ciudad, y se eligen cada año los dos duunviros que la gobiernan.',96,-108,I,R_([],[S.me,S.pa],['La basílica y la curia del lado oeste son de finales del siglo I o del II: no salen.']));
  ostSt(I,'ost_roma_augusto','El templo de Roma y Augusto','ROMAE ET AVGVSTO','Templo del tiempo de Tiberio, revestido entero de mármol de Luni, en el extremo sur del foro. En el frontón y en el interior estaba la diosa Roma: la estatua que se conserva la muestra con casco y un pie sobre el globo del mundo. Aquí se rinde culto al emperador divinizado junto a la ciudad que gobierna.',96,-56,I,R_([],[S.me,S.pa],['El número de columnas del juego es aproximado.']));
  ostSt(I,'ost_templo_norte','El templo del norte del foro','TEMPLVM','En el extremo norte del foro se levantará, unos cincuenta años después, bajo Adriano, el gran Capitolio de ladrillo que se ve hoy. Debajo se han encontrado restos de construcciones anteriores, pero no sabemos bien qué había en el año 80. El juego pone aquí un templo modesto y no le da dios: sería inventarlo.',64,-150,I,R_([],[S.me],['Templo hipotético: dedicación y forma desconocidas. El Capitolio es de hacia el 120 y no sale.']));
  ostSt(I,'ost_vulcano','Vulcano, el dios de Ostia','PONTIFEX VOLCANI','El dios principal de la ciudad es Vulcano. Su sacerdote, el pontífice de Vulcano, es el cargo más alto de Ostia: lo ocupa un ciudadano rico de por vida y vigila todos los templos de la ciudad. Su templo tuvo que ser importante, pero nadie sabe dónde estaba. Por eso en el juego no hay ninguno: preferimos un hueco a un templo inventado.',64,-80,I,R_(['CIL XIV 375 (P. Lucilio Gamala)'],[S.me],['El juego tenía antes un «templo de Vulcano» genérico: se ha quitado porque su sitio es desconocido.']));
  ostSt(I,'ost_castrum','El viejo campamento','CASTRVM','Estos trozos de muro de toba son lo que queda del primer Ostia: un campamento rectangular de unos 194 por 126 metros, de hace tres o cuatro siglos, con sus dos calles cruzadas. Hace mucho que la ciudad lo desbordó; sus muros quedaron dentro de casas y talleres, y el foro ocupa su centro.',30,-128,I,R_([],[S.me,S.pa],['La fecha del castrum se discute (siglo IV o comienzos del III a.C.). Aquí se ve más pequeño por la escala del juego.']));
  ostSt(I,'ost_teatro','El teatro de Agripa','THEATRVM','El teatro lo mandó construir Agripa, el yerno de Augusto, hacia el 18-12 a.C. Es más pequeño que el que se ve hoy: lo agrandaron a finales del siglo II. Se apoya en arcos de ladrillo y toba y da la espalda curva al decumano; detrás de la escena hay una gran plaza con pórticos.',184,-92,I,R_([],[S.me,S.pa],['El aforo del teatro de Agripa no se conoce con seguridad; se suele calcular en unos 3.000 asientos.']));
  ostSt(I,'ostia_corporaciones','La plaza detrás del teatro','PORTICVS POST SCAENAM','Una plaza rodeada de pórticos, abierta detrás de la escena del teatro: aquí se pasea en los descansos de las funciones y se hacen negocios. Bajo los pórticos tienen sus oficinas los navieros y comerciantes. Lo que ves en tu tiempo no está aún: los famosos mosaicos del suelo con el nombre de cada ciudad (Cartago, Narbona, Alejandría…) son de un siglo después, y el templo del centro es probablemente posterior.',210,-152,I,R_([],[S.me,S.pa],['Anacronismo evitado: mosaicos de hacia el 190-200; templo central de época de Domiciano o posterior.']));
  ostSt(I,'ost_grandi_horrea','Los Grandes Almacenes','HORREA','Almacenes de grano levantados en tiempos de Claudio, entre el teatro y el río, para el trigo que llega de Egipto y de África. Muchas habitaciones estrechas alrededor de un patio, con muros gruesos y una sola entrada vigilada. Desde aquí el grano se carga en barcazas hacia Roma.',122,-125,I,R_([],[S.me,S.pa],['Se reconstruyeron después con ladrillo; aquí se ven en toba, como serían en el 80.']));
  ostSt(I,'ost_hortensio','Los almacenes de Hortensio','HORREA HORTENSIANA','Almacenes con un patio de columnas, frente al teatro, del tiempo de Tiberio o de Claudio (hacia el 25-50). Llevan el nombre de su dueño o constructor. En el patio se pesa y se reparte la mercancía.',238,-80,I,R_([],[S.me,S.pa],['Nombre moderno tomado de una inscripción; su fecha exacta se discute.']));
  ostSt(I,'ost_annona','El trigo de Roma','ANNONA','Roma come trigo de Egipto, de África y de Sicilia, y casi todo pasa por aquí. Claudio quitó a los cuestores el cargo de Ostia y desde entonces vigila el abastecimiento un procurador del emperador. Los medidores de grano (mensores) comprueban cada carga con su modio, el recipiente de medir.',160,-128,I,R_([S.sc+' (Claud. 24, 2)'],[S.me]));
  ostSt(I,'ost_area_sacra','El templo de Hércules','HERCVLES','Hércules es muy venerado en Ostia, protector de los comerciantes. Su templo, junto con otros más pequeños, ocupa desde hace siglo y medio esta zona sagrada junto a la calle que lleva a la desembocadura. Aquí se consulta al dios por suertes: se sacan tablillas escritas que dan la respuesta.',-28,-128,I,R_([],[S.me,S.pa],['Los templos de esta área son republicanos (finales del siglo II y comienzos del I a.C.).']));
  ostSt(I,'ost_relieve','El relieve del arúspice','HARVSPEX','Un relieve de mármol, de hacia el 80 a.C., cuenta un milagro: unos pescadores sacan en su red una estatua de Hércules del mar, y el dios, por medio de una suerte, da un oráculo. Lo dedicó un arúspice, un adivino que leía las entrañas de los animales sacrificados.',4,-124,I,R_([],[S.pa,S.me],['El original está en el museo de Ostia.']));
  ostSt(I,'ost_tempietti','Los cuatro templetes','QVATTVOR AEDICVLAE','Cuatro templos pequeños sobre un mismo podio, de época republicana. Una inscripción de P. Lucilio Gamala dice que este rico ostiense pagó templos de Venus, de Fortuna, de Ceres y de la Esperanza (Spes): quizá sean estos cuatro, pero no es seguro.',154,-96,I,R_(['CIL XIV 375'],[S.me,S.pa],['La identificación de los cuatro dioses con estos cuatro templos es hipotética; por eso los nombres llevan interrogación.']));
  ostSt(I,'ost_murallas','Las murallas y la Puerta Romana','PORTA ROMANA','Las murallas de sillares de toba se levantaron entre el 63 y el 58 a.C., después de que unos piratas saquearan el puerto: según Cicerón, la flota romana fue destruida aquí mismo. Tienen tres puertas: la Romana, de donde sale la Via Ostiensis hacia Roma; la Laurentina, al sur; y la Marina, hacia la playa.',333,-100,I,R_(['Cicerón, Sobre el mando de Pompeyo 33'],[S.me,S.pa],['La fecha exacta (Cicerón o Clodio) se discute.']));
  ostSt(I,'ost_porta_marina','La Puerta Marina','PORTA MARINA','Por aquí se sale a la playa. El mar llegaba entonces mucho más cerca que hoy: la costa ha avanzado varios kilómetros desde la Antigüedad con la arena del Tíber.',-104,-100,I,R_([],[S.me]));
  ostSt(I,'ost_cartilio','La tumba de Cartilio Poplícola','C CARTILIVS POPLICOLA','Junto a la Puerta Marina, la tumba de Gayo Cartilio Poplícola, de tiempos de Augusto. Fue ocho veces duunviro de Ostia, y en su friso aparece una nave de guerra: quizá recuerda que defendió la ciudad de un ataque desde el mar.',-126,-116,I,R_([],[S.me,S.pa],['Tumba real; la forma del juego es aproximada.']));
  ostSt(I,'ost_bona_dea','El templo de la Bona Dea','BONA DEA','Un templo pequeño dentro de un recinto cerrado, fuera de la Puerta Marina. La Buena Diosa es una diosa de las mujeres: en sus fiestas los hombres no pueden entrar, ni siquiera nombrar a la diosa.',-124,-30,I,R_([],[S.me,S.pa],['Fecha: finales de la República o época de Augusto.']));
  ostSt(I,'ost_sinagoga','La sinagoga','SYNAGOGA','Junto a la antigua costa, una casa de reunión de la comunidad judía de Ostia: comerciantes y marineros llegados del Oriente. Se discute si este edificio ya era sinagoga en el siglo I o si lo fue más tarde.',-126,14,I,R_([],[S.pa],['Fecha discutida: hay quien data la primera sinagoga a mediados o finales del siglo I y quien la retrasa al IV.']));
  ostSt(I,'ost_termas','Unas termas pequeñas','BALNEVM','Baños de barrio, con su sala caliente redonda. Las grandes termas que se ven hoy en Ostia (las de Neptuno, las del Foro) son posteriores: en el año 80 la ciudad tiene baños más modestos.',-22,-70,I,R_([],[S.me],['Edificio genérico: hay restos de baños anteriores a los grandes del siglo II, mal conocidos.']));
  ostSt(I,'ost_panaderia','La panadería','PISTRINVM','Molinos de piedra con forma de reloj de arena: un burro con los ojos tapados da vueltas para moler el grano, y en el horno se cuece el pan. Ostia muele y cuece parte del trigo que llega por mar.',20,-66,I,R_([],[S.me],['Panadería genérica en la calle; las conservadas en Ostia son algo posteriores.']));
  ostSt(I,'ost_vigiles','Los guardias del fuego','COHORS','Claudio puso una cohorte en Ostia y otra en Puteoli para apagar incendios: un fuego en los almacenes dejaría a Roma sin pan. No sabemos dónde estaba su puesto: el gran cuartel de los vigiles que se ve hoy es de unos cuarenta años después.',186,-70,I,R_([S.sc+' (Claud. 25, 2)'],[S.me],['Sitio del puesto inventado; el cuartel (caserma dei vigili) es de época de Adriano y no sale.']));
  ostSt(I,'ost_acueducto','El agua de Ostia','CASTELLVM AQVAE','Un depósito reparte por cañerías de plomo el agua del acueducto, que llega desde el interior. Probablemente se construyó en la primera mitad del siglo I; antes, la ciudad bebía de pozos.',314,-60,I,R_([],[S.me],['La fecha del acueducto se discute.']));
  ostSt(I,'ost_necropolis','Las tumbas de la Via Ostiensis','VIA OSTIENSIS','Las leyes prohíben enterrar dentro de la ciudad, así que las tumbas se alinean a los lados del camino de Roma. Los columbarios guardan en nichos las urnas con las cenizas de muchas familias, de libertos y de esclavos.',372,-74,I,R_(['Ley de las XII Tablas X 1'],[S.me,S.pa]));
  ostSt(I,'ost_laurentina','Las tumbas de la Via Laurentina','VIA LAVRENTINA','Otra necrópolis junto al camino que sale hacia el sur, hacia Laurento: columbarios de ladrillo y altares de mármol de los siglos I a.C. y I d.C.',150,70,I,R_([],[S.me,S.pa]));
  ostSt(I,'ost_salinas','Las salinas','SALINAE','Al este, en la laguna, se saca la sal dejando evaporar el agua en balsas. La sal fue la primera riqueza de Ostia: el camino que la llevaba hacia el interior se llamaba la Via Salaria. Aquí las balsas están mucho más cerca de la ciudad que en la realidad.',384,40,I,R_([],[S.me],['Distancia muy comprimida.']));
  ostSt(I,'ost_muelle','Las barcazas del Tíber','NAVES CAVDICARIAE','Los barcos de alta mar no pueden subir el río: la carga se pasa a barcazas planas, las naves caudicarias, que remontan los unos 35 kilómetros hasta Roma tiradas desde la orilla por hombres (helciarios) y por yuntas de bueyes. Los barqueros forman corporaciones: los codicarios, los lenuncularios de las barcas pequeñas, los buceadores que recuperan la carga caída al agua…',70,-176,I,R_([],[S.me],['Las inscripciones de estas corporaciones son sobre todo del siglo II.']));
  ostSt(I,'ost_casas','Las casas de Ostia','INSVLAE ET DOMVS','En el año 80 las casas de Ostia son de toba en forma de red (opus reticulatum) con hiladas de ladrillo; tienen uno, dos o tres pisos, con tiendas abiertas a la calle. Algunas familias ricas viven en casas de atrio. Las grandes insulae de ladrillo de cuatro y cinco pisos que se ven hoy son del siglo II.',-6,-40,I,R_([],[S.me,S.pa],['Los edificios del barrio son genéricos y su número aproximado; la técnica y la altura corresponden al siglo I.']));}

// ---------------------------------------------------------------- cuatro personajes inventados (los nombres son inventados; los oficios, no)
const OST_NPC={
 barq:{at:['barca_tiber','ost_muelle'],dx:4,dz:5,ic:'⛵',name:'Primo, el barquero',sub:'lenunculario del paso del río',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#3b2a1e',beard:true},
  hi:'«¿Al otro lado? Te paso por un as. Mi barca es pequeña, un lenunculus, pero conozco el río como mi casa».',
  t:[['¿Qué hay al otro lado?','Al norte está el puerto nuevo de Claudio, con su faro sobre el barco hundido del obelisco. Los barcos grandes amarran allí y la carga baja por el canal o viene a Ostia por mar.'],
     ['¿Tenéis un gremio?','Los barqueros nos juntamos en corporaciones: comemos juntos en las fiestas, pagamos el entierro de los compañeros y tenemos un patrono rico que nos defiende. Las listas grabadas de los nuestros que conocemos son algo posteriores, del siglo II.']],src:'Suetonio, Claudio 20; Meiggs, Roman Ostia, cap. 14.'},
 cod:{at:['ost_muelle','ost_grandi_horrea'],dx:-6,dz:3,ic:'🛶',name:'Félix, el codicario',sub:'patrón de barcaza',look:{short:true,noHimation:true,chiton:'#7a5a3a',hair:'#2a1a12'},
  hi:'«Cargamos el trigo de los almacenes y lo subimos a Roma. Río arriba no hay vela que valga: tiran de nosotros desde la orilla».',
  t:[['¿Cómo subís el río?','Con una cuerda atada al mástil. En la orilla tiran los helciarios, hombres con correas al pecho, y en los tramos largos, yuntas de bueyes. Son unos treinta y cinco kilómetros contra la corriente: varios días de camino.'],
     ['¿Cuánto cargáis?','Cada barcaza lleva lo que cabe sin hundirse en los bancos de arena: sacos de trigo, ánforas de aceite y de vino. Los medidores cuentan cada saco antes de salir y otra vez al llegar a Roma.']],src:'Meiggs, Roman Ostia, cap. 14 (naves caudicariae, helciarii).'},
 vig:{at:['ost_vigiles','ost_hortensio'],dx:3,dz:-3,ic:'🪣',name:'Rufo, el de la cohorte',sub:'guardia contra incendios',look:{short:true,noHimation:true,chiton:'#9a3a2a',hair:'#4a3a2a'},
  hi:'«No soy soldado de batallas: mi trabajo es que no arda Ostia. Un incendio en los almacenes y Roma se queda sin pan».',
  t:[['¿Cómo apagáis un fuego?','Con cadenas de cubos de esparto embreado, bombas de agua, mantas mojadas, hachas para echar abajo lo que arde y vinagre. Por la noche recorremos las calles mirando los hornos y las lámparas.'],
     ['¿Quién os mandó aquí?','El divino Claudio puso una cohorte en Ostia y otra en Puteoli, los dos puertos del trigo. Suetonio lo cuenta en su vida de Claudio.']],src:'Suetonio, Claudio 25, 2; Digesto I 15 (deberes del prefecto de los vigiles).'},
 pont:{at:['ost_vulcano','ost_foro'],dx:-4,dz:4,ic:'🔥',name:'Gneo Sergio, pontífice de Vulcano',sub:'el sacerdote más alto de Ostia',look:Object.assign({},typeof TOGA!=='undefined'?TOGA:{toga:true},{hair:'#d8d0c0'}),
  hi:'«Soy el pontífice de Vulcano: cuido los templos de Ostia y doy permiso para levantar otros nuevos. Es un honor para toda la vida».',
  t:[['¿Dónde está el templo de Vulcano?','(Se ríe.) Tú lo sabrías si vivieras aquí. Pero quien te mande a buscarlo dentro de dos mil años no lo encontrará: nadie ha hallado sus restos. Por eso en tu mapa no hay templo de Vulcano.'],
     ['¿Quién gobierna Ostia?','Cada año se eligen dos duunviros, que juzgan y presiden el consejo de los decuriones, y dos ediles, que cuidan calles y mercados. Los ricos pagan de su bolsa templos, juegos y banquetes: así ganan votos y fama.']],src:'CIL XIV 375; Meiggs, Roman Ostia, cap. 9 (pontifex Volcani, duumviri). Nombre inventado.'}};
const OST_P={};
QJ.h.ost=function(arg){const D=OST_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['ost80',()=>{if(!OST80.on||!qjRO()||HJ_OFF)return;for(const k in OST_NPC){const D=OST_NPC[k];if(OST_P[k])continue;OST_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:ost:'+k,D.name,D.sub);if(OST_P[k])OST80.npc++;}}]);

function ost80Report(){if(!OST80.on)return 'Ostia del 80: apagada (?ost80=0)';if(MODE!=='roma')return 'Ostia del 80: solo en el modo Roma';
  return 'Ostia del 80: '+(OST80.built?'construida':'sin construir')+' · '+OST80.lots+' casas ('+OST80.ins+' insulae y edificios, '+OST80.dom+' domus) · '+OST80.tombs+' tumbas · '+OST80.steles+' estelas · '+OST80.npc+'/4 personajes · '+OST80.mesh+' mallas'+(OST80.err?' · error: '+OST80.err:'');}
