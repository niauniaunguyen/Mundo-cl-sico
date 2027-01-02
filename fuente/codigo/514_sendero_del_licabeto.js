// ============================================================ EL SENDERO DEL LICABETO (v538): UN CAMINO PARA CORRER, SALTAR Y ESQUIVAR
// Primer camino de aventura del modo Atenas (prototipo): de la puerta este, por el pie del Licabeto, hasta un mirador cerca de la cumbre.
// Cada tramo tiene un solo peligro, y siempre se ve venir: (1) muretes y un tronco, (2) un vado con piedras, (3) los perros del rebaño,
// (4) piedras que ruedan desde donde pisan las cabras, (5) un desprendimiento, (6) dos atajos y un barranco que se salta.
// Correr sin tropezar da «ritmo» (hasta un 25 % más deprisa); caerse lo corta. Nadie se hace daño: se pierde tiempo y tomillo.
// Dos maneras de hacerlo: «corriendo» (con todo, con reloj y medalla) y «a tu ritmo» (los perros no persiguen, las piedras no te tiran).
// El suelo: desde el último paso de la construcción (para no mover casas ni árboles) terrainH lleva un rellano a lo largo del sendero
// (lkbH), la malla cercana baja un poco debajo y encima va una tira propia, fina. Obstáculos y piedras del vado son plataformas (addPlat).
// ?lkb=0 lo apaga. Prefijo lkb, objeto LKB; partida en state.lkb. Prueba: lkbBot(modo) lo recorre solo; lkbReport().
const LKB={on:MODE==='atenas'&&!/[?&](lkb|nuevo)=0/.test(location.search),err:'',P:null,L:0,flat:false,G:new Map(),K:{},ob:[],fl:[],act:null,S:null,rk:[],dg:[],W:2.7,B:4.6,C:[452,-958],hud:null,hk:'',bot:null,fin:0};
function lkbErr(w,e){const m=w+': '+String(e&&e.message||e).slice(0,160);if(!LKB.err)LKB.err=m;console.warn('sendero',w,e);}
function lkbZ(){if(!state.lkb||typeof state.lkb!=='object')state.lkb={n:0,best:0,med:0};return state.lkb;}

// ---------------------------------------------------------------- el trazado
const LKB_PIE=[[398,-629],[470,-642],[540,-668],[586,-692],[622,-742],[648,-812],[655,-890],[640,-962],[610,-1026],[586,-1058]];
const LKB_RIO=[[627,-812],[613,-772],[601,-732],[590,-702],[578,-672],[560,-642],[541,-613]];
function lkbRuta(){const T=terrainH,Q=[],C=LKB.C;   // [x, z, brazo]
  for(let i=0;i<LKB_PIE.length-1;i++){const p0=LKB_PIE[Math.max(0,i-1)],p1=LKB_PIE[i],p2=LKB_PIE[i+1],p3=LKB_PIE[Math.min(LKB_PIE.length-1,i+2)];
    for(let k=0;k<16;k++){const t=k/16,f=j=>0.5*(2*p1[j]+(p2[j]-p0[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t*t+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*t*t*t);Q.push([f(0),f(1),0]);}}
  const h0=T(586,-1058),a0=Math.atan2(-1058-C[1],586-C[0]);
  // la subida: tres brazos alrededor del monte; en cada ángulo, el radio donde el monte tiene ya la altura que toca (así casi no hay que excavar)
  const arm=(a,b,ha,hb,id)=>{const n=Math.ceil(Math.abs(b-a)/0.03),R=[];for(let i=0;i<=n;i++){const t=i/n,an=a+(b-a)*t,h=ha+(hb-ha)*t;let r=8;while(r<230&&T(C[0]+Math.cos(an)*r,C[1]+Math.sin(an)*r)>h)r+=0.5;R.push(r);}
    for(let q=0;q<3;q++)for(let i=1;i<n;i++)R[i]=(R[i-1]+2*R[i]+R[i+1])/4;
    for(let i=1;i<=n;i++){const an=a+(b-a)*i/n;Q.push([C[0]+Math.cos(an)*R[i],C[1]+Math.sin(an)*R[i],id]);}};
  arm(a0,-2.2,h0,114,0);arm(-2.2,-0.95,114,152,1);arm(-0.95,-4.15,152,204,2);
  // puntos cada 1,5 m, con la altura suavizada
  const P=[];let s=0,next=0;for(let i=0;i<Q.length-1;i++){const a=Q[i],b=Q[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]);while(next<=s+d){const t=(next-s)/(d||1);P.push({x:a[0]+(b[0]-a[0])*t,z:a[1]+(b[1]-a[1])*t,a:b[2],s:next,h:0,w:1});next+=1.5;}s+=d;}
  const H=P.map(p=>T(p.x,p.z)),n=P.length;for(let i=0;i<n;i++){let t=0,c=0;for(let j=-6;j<=6;j++){const k=clamp(i+j,0,n-1);t+=H[k];c++;}P[i].h=t/c;}
  LKB.P=P;LKB.L=P[n-1].s;LKB.P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],l=Math.hypot(b.x-a.x,b.z-a.z)||1;p.dx=(b.x-a.x)/l;p.dz=(b.z-a.z)/l;});
  const K=LKB.K,first=(id)=>P.find(p=>p.a===id).s;let best=1e9;for(const p of P)for(let i=0;i<LKB_RIO.length-1;i++){const q=LKB_RIO[i],r=LKB_RIO[i+1],vx=r[0]-q[0],vz=r[1]-q[1],t=clamp(((p.x-q[0])*vx+(p.z-q[1])*vz)/(vx*vx+vz*vz),0,1),d=Math.hypot(p.x-q[0]-vx*t,p.z-q[1]-vz*t);if(d<best){best=d;K.vado=p.s;}}
  K.pie=P.reduce((m,p)=>Math.hypot(p.x-586,p.z+1058)<Math.hypot(P[m].x-586,P[m].z+1058)?P.indexOf(p):m,0)*1.5;K.b=first(1);K.c=first(2);K.fin=LKB.L-5;
  K.perros=K.vado+72;K.salvo=K.pie-6;K.ruedan=[26,50,74,98,120].map(d=>K.pie+d).filter(s=>s<K.b-66);K.alud=K.b-52;K.barr=(K.b+K.c)/2+8;K.barrs=[K.barr,K.c+128];K.ruedan.push(K.c+88,K.c+106);
  for(const p of P){const d=Math.abs(p.s-K.vado);p.w=d<9?0:d<16?(d-9)/7:1;}   // en el vado manda el cauce
  P.forEach((p,i)=>{for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++){const k=(Math.floor(p.x/8)+u)*4096+Math.floor(p.z/8)+v+2048;let a=LKB.G.get(k);if(!a)LKB.G.set(k,a=[]);if(!a.includes(i))a.push(i);}});}
const lkbCell=(x,z)=>LKB.G.get(Math.floor(x/8)*4096+Math.floor(z/8)+2048);
const _lkbD=[0,0,0],_lkbI=[0,0,0];
// lo más cercano de cada brazo del sendero (d en metros), o false si está lejos
function lkbNear(x,z){const A=lkbCell(x,z);if(!A)return false;_lkbD[0]=_lkbD[1]=_lkbD[2]=99;const P=LKB.P;for(const i of A){const p=P[i],d=(p.x-x)*(p.x-x)+(p.z-z)*(p.z-z);if(d<_lkbD[p.a]*_lkbD[p.a]){_lkbD[p.a]=Math.sqrt(d);_lkbI[p.a]=i;}}return true;}
function lkbDist(x,z){return LKB.P&&lkbNear(x,z)?Math.min(_lkbD[0],_lkbD[1],_lkbD[2]):99;}
function lkbH(x,z,h){if(x<300||x>690||z>-590||z<-1160||!lkbNear(x,z))return h;const P=LKB.P,R=LKB.W+LKB.B;let W=0,T=0,M=0;
  for(let a=0;a<3;a++){if(_lkbD[a]>=R+0.8)continue;const p=P[_lkbI[a]],u=(x-p.x)*p.dx+(z-p.z)*p.dz,q=P[clamp(_lkbI[a]+(u>0?1:-1),0,P.length-1)],k=clamp(Math.abs(u)/1.5,0,1),lat=Math.abs((x-p.x)*p.dz-(z-p.z)*p.dx),d=(_lkbI[a]===0||_lkbI[a]===P.length-1)?_lkbD[a]:Math.min(lat,_lkbD[a]);
    let w=d<LKB.W?1:1-sstep((d-LKB.W)/LKB.B);if(d>=R)w=0;w*=p.w+(q.w-p.w)*k;if(w<=0)continue;let t=p.h+(q.h-p.h)*k;
    const s=p.s+(u>0?1:-1)*1.5*k;for(const g of LKB.K.barrs){const b=Math.abs(s-g);if(b<3.4)t-=2.5*sstep(clamp((3.4-b)/0.9,0,1));}   // el barranco
    W+=w*w;T+=w*w*t;M=Math.max(M,w);}
  return W?h+(T/W-h)*M:h;}
if(LKB.on){const f=terrainH;terrainH=function(x,z){const h=f(x,z);return LKB.flat?lkbH(x,z,h):h;};
  const g=isFree;isFree=function(x,z,r){return LKB.nf&&x<700&&x>300&&z<-590&&z>-1160&&lkbDist(x,z)<8.5?false:g(x,z,r);};   // solo mientras 206 reparte las rocas de las laderas: ninguna encima del sendero
  const q=roadDist;roadDist=function(x,z){const r=q(x,z);if(!LKB.flat||x>700||x<300||z>-590||z<-1160)return r;const d=lkbDist(x,z);return d<20?Math.min(r,Math.max(0,d-1.6)):r;};   // la hierba y las matas de alrededor no crecen en el sendero
  const k=rkCliffs;rkCliffs=function(){LKB.nf=LKB.flat;try{return k.apply(this,arguments);}finally{LKB.nf=false;}};}

// ---------------------------------------------------------------- la construcción
const lkbRnd=(()=>{let r=mulberry32(538);return ()=>r();})();
function lkbAt(s,lat){const P=LKB.P,i=clamp(Math.round(s/1.5),0,P.length-1),p=P[i],o=s-p.s;return[p.x+p.dx*o-p.dz*(lat||0),p.z+p.dz*o+p.dx*(lat||0),p];}   // lat > 0: a la derecha de la marcha
function lkbUp(s){const[x,z,p]=lkbAt(s,0);return((LKB.C[0]-x)*-p.dz+(LKB.C[1]-z)*p.dx)>0?1:-1;}   // hacia qué lado queda el monte
function lkbGeoRoca(n,j){const g=new THREE.IcosahedronGeometry(1,n),p=g.attributes.position,m=new Map();for(let i=0;i<p.count;i++){const k=p.getX(i).toFixed(2)+p.getY(i).toFixed(2)+p.getZ(i).toFixed(2);if(!m.has(k))m.set(k,1-j+lkbRnd()*j*1.6);const q=m.get(k);p.setXYZ(i,p.getX(i)*q,p.getY(i)*q,p.getZ(i)*q);}g.computeVertexNormals();return g;}
function lkbGeoBloque(){const b=new THREE.BoxGeometry(1,1,1,2,2,2).toNonIndexed(),p=b.attributes.position,m=new Map();for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=x+','+y+','+z;if(!m.has(k)){const e=(Math.abs(x)>0.4?1:0)+(Math.abs(y)>0.4?1:0)+(Math.abs(z)>0.4?1:0),q=e===3?0.84:e===2?0.93:1;m.set(k,[x*q*(0.97+lkbRnd()*0.1),y>0.4?0.5-(e===3?0.05:0):y*q,z*q*(0.97+lkbRnd()*0.1)]);}const v=m.get(k);p.setXYZ(i,v[0],v[1],v[2]);}b.computeVertexNormals();return b;}
const LKB_I={roca:[],bloque:[]};
const _lkbO=new THREE.Object3D();
function lkbPon(k,x,y,z,sx,sy,sz,ry,rx,rz,t){LKB_I[k].push([x,y,z,sx,sy,sz,ry||0,rx||0,rz||0,t===undefined?0.9+lkbRnd()*0.2:t]);}
function lkbInst(geo,L,col){const im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:'#ffffff'}),L.length),c=new THREE.Color();L.forEach((q,i)=>{_lkbO.position.set(q[0],q[1],q[2]);_lkbO.rotation.set(q[7],q[6],q[8]);_lkbO.scale.set(q[3],q[4],q[5]);_lkbO.updateMatrix();im.setMatrixAt(i,_lkbO.matrix);im.setColorAt(i,c.set(col).multiplyScalar(q[9]));});
  im.frustumCulled=false;im.castShadow=im.receiveShadow=true;Object.assign(im.userData,{noMerge:1,noInst:1,keep:1,noCol:1,lkb:1});scene.add(im);LKB.M.push(im);return im;}
// una plataforma de roca: lo que se pisa (addPlat) y lo que se ve (un bloque irregular)
function lkbRoca(s,lat,w,d,top,tint,giro){const[x,z,p]=lkbAt(s,lat),a=Math.atan2(-p.dz,p.dx);addPlat(x,z,d,w,a,top);const g=terrainH(x,z),h=Math.max(1.2,top-g+1.4);lkbPon('bloque',x,top-h/2,z,d*(giro?1.16:1.06),h,w*(giro?1.12:1.06),a+(giro?(lkbRnd()-0.5)*0.34:0),0,0,tint);return{s,lat,x,z,top,g};}
function lkbMuro(s,lat,w,h,tronco){const[x,z,p]=lkbAt(s,lat),a=Math.atan2(-p.dz,p.dx);let g=-1e9;for(let i=-2;i<=2;i++){const q=lkbAt(s,lat+i*w/4);g=Math.max(g,terrainH(q[0],q[1]));}addPlat(x,z,0.75,w,a,g+h);
  if(tronco)LKB.tr.push([x,g+h-0.36,z,a,w]);
  else for(let r=0;r<2;r++)for(let i=0,n=Math.round(w/0.85);i<n;i++){const u=-w/2+(i+0.5+(r?0.3:0)*(i<n-1?1:0))*w/n,q=lkbAt(s,lat+u),b=terrainH(q[0],q[1]),t0=r?g+h:g+h*0.52,hh=r?h*0.55:Math.max(0.5,g+h*0.52-b+0.25);lkbPon('bloque',q[0],t0-hh/2,q[1],0.72+lkbRnd()*0.1,hh,w/n*1.05,a+(lkbRnd()-0.5)*0.12);}
  LKB.ob.push({s,lat,w,top:g+h,k:tronco?'tronco':'muro'});}
function lkbFlor(s,lat,dy,alto){const[x,z]=lkbAt(s,lat),y=(alto!==undefined?alto:floorAt(x,z))+(dy||0);LKB.fl.push({x,y,z,s});}
function lkbFila(s0,n,paso,lat,dy){for(let i=0;i<n;i++)lkbFlor(s0+i*paso,typeof lat==='function'?lat(i/(n-1)):lat||0,typeof dy==='function'?dy(i/(n-1)):dy||0);}
function lkbBuild(){LKB.M=[];LKB.tr=[];lkbRuta();const K=LKB.K,P=LKB.P;
  LKB.rio=addRiver(LKB_RIO,7.4,{dep:0.95,name:'Un arroyo del Licabeto'});LKB.flat=true;
  // la malla del suelo: alturas nuevas, y un poco hundida bajo la tira del sendero
  const TI=terrainInner,pos=TI.geometry.attributes.position,col=TI.geometry.attributes.color,near=new Map();
  for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);if(x<340||x>700||z<-1160||z>-560)continue;near.set(Math.round(x/5)*4096+Math.round(z/5),i);const h=displayH(x,z),d=lkbDist(x,z),y=d<8.2?h-3:d<10.2?h-1.6:h;if(Math.abs(y-pos.getY(i))>0.01)pos.setY(i,y);}
  pos.needsUpdate=true;TI.geometry.computeVertexNormals();
  // la tira
  const O=[-14.5,-11,-8.6,-6.8,-5.2,-3.8,-2.6,-1.2,0,1.2,2.6,3.8,5.2,6.8,8.6,11,14.5],c=new THREE.Color(),c2=new THREE.Color(),TR=60;
  for(let i0=0;i0<P.length-1;i0+=TR){const i1=Math.min(P.length-1,i0+TR),v=[],cc=[],idx=[];
    for(let i=i0;i<=i1;i++)O.forEach((o,j)=>{const[x,z]=lkbAt(P[i].s,o),h=terrainH(x,z),e=Math.abs(o)>12?0.4:0;v.push(x,h-e+(P[i].a*0.012),z);
      const k=near.get(Math.round(x/5)*4096+Math.round(z/5));if(k!==undefined)c.setRGB(col.getX(k),col.getY(k),col.getZ(k));else c.copy(GRASS_C);
      const sl=Math.hypot(terrainH(x+1,z)-terrainH(x-1,z),terrainH(x,z+1)-terrainH(x,z-1))/2;c.lerp(ROCK_C,clamp((sl-0.7)*0.9,0,0.75));
      const w=clamp(1.15-Math.abs(o)/3.1,0,1)*P[i].w;c2.copy(ROAD_C).multiplyScalar(1.04+hash(x*1.3,z*1.7)*0.14);c.lerp(c2,w);cc.push(c.r,c.g,c.b);
      if(i<i1&&j<O.length-1){const a=(i-i0)*O.length+j,b=a+O.length;idx.push(a,a+1,b,a+1,b+1,b);}});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));g.setIndex(idx);g.computeVertexNormals();if(g.attributes.normal.getY(8)<0){g.setIndex(idx.map((q,k)=>idx[k-k%3+[0,2,1][k%3]]));g.computeVertexNormals();}
    const m=new THREE.Mesh(g,TI.material);m.receiveShadow=true;Object.assign(m.userData,{drape:true,noMerge:1,keep:1,noCol:1,lkb:1});scene.add(m);LKB.M.push(m);}
  // fuera lo que estorba: árboles, matas y piedras (y sus colisiones) en el sendero y en el arroyo
  const enRio=(x,z)=>riverWater(x,z)!==null&&x>520&&x<640&&z<-600&&z>-830,M4=new THREE.Matrix4(),v3=new THREE.Vector3(),Z=new THREE.Matrix4().makeScale(0,0,0);let nq=0;
  scene.traverse(o=>{if(!o.isInstancedMesh||o.userData.lkb)return;let ch=false;for(let i=0;i<o.count;i++){o.getMatrixAt(i,M4);v3.setFromMatrixPosition(M4);if(v3.x<340||v3.x>690||v3.z<-1160||v3.z>-590)continue;if(lkbDist(v3.x,v3.z)<5.6||enRio(v3.x,v3.z)){o.setMatrixAt(i,Z);ch=true;nq++;}else if(LKB.flat&&lkbDist(v3.x,v3.z)<9){v3.y=terrainH(v3.x,v3.z);M4.setPosition(v3);o.setMatrixAt(i,M4);ch=true;}}if(ch)o.instanceMatrix.needsUpdate=true;});
  for(const[k,a]of cgrid){const b=a.filter(o=>{const x=o.s?(o.x1+o.x2)/2:o.x,z=o.s?(o.z1+o.z2)/2:o.z;return!(x>390&&x<690&&z<-590&&z>-1160&&(lkbDist(x,z)<4.6||enRio(x,z)));});if(b.length!==a.length)cgrid.set(k,b);}
  LKB.nq=nq;
  // (1) muretes y tronco: por el lado queda un hueco para quien no quiera saltar
  lkbMuro(46,-0.9,6.2,0.72);lkbMuro(84,1,6.2,0.72);lkbMuro(126,-0.8,6.6,0.78,true);
  // (2) el vado: piedras para pasar de salto en salto; por el agua también se pasa, despacio
  {const y=(()=>{let w=null;for(let d=-4;d<=4;d+=0.5){const q=lkbAt(K.vado+d,0),v=riverWater(q[0],q[1]);if(v!==null)w=w===null?v:Math.max(w,v);}return w===null?LKB.P[Math.round(K.vado/1.5)].h-0.5:w;})();LKB.agua=y;[-4.4,-1.5,1.6,4.6].forEach((d,i)=>{lkbRoca(K.vado+d,[0.5,-0.7,0.6,-0.3][i],1.7,1.55,y+0.24,0.82);lkbFlor(K.vado+d,[0.5,-0.7,0.6,-0.3][i],0.45,y+0.24);});}
  // (3) el tramo de los perros: peñas a las que subirse y dos obstáculos en plena carrera
  LKB.ref=[[34,5.4],[82,-5.6],[132,5.2],[178,-5]].filter(q=>K.perros+q[0]<K.salvo).map(([d,l])=>{const q=lkbAt(K.perros+d,l),r=lkbRoca(K.perros+d,l,3.4,3.4,terrainH(q[0],q[1])+1.65,0.95);lkbFlor(K.perros+d,l,0.35,r.top);return r;});
  lkbMuro(K.perros+58,0.6,6.4,0.74);lkbMuro(K.perros+108,-0.8,6.6,0.78,true);if(K.perros+156<K.salvo)lkbMuro(K.perros+156,0.8,6.2,0.72);
  // (4) las piedras que ruedan: al otro lado de cada paso, una peña de adorno
  for(const s of K.ruedan){const u=lkbUp(s),[x,z]=lkbAt(s,-u*7.5);lkbPon('roca',x,terrainH(x,z)+0.1,z,1.1,0.8,1.2,s);LKB.rk.push({s,u,t:-1,per:3.6,m:null,mk:null});}
  // (5) el desprendimiento: por encima, saltando, o por abajo, despacio
  {const u=lkbUp(K.alud),h=s=>LKB.P[Math.round(s/1.5)].h;[[0,0.9],[2.6,1.8],[5.2,2.3],[7.8,1.3]].forEach(([d,t],i)=>{for(const l of[u*3.6,u*0.6,-u*2.3])lkbRoca(K.alud+d,l,3.1,2.7,h(K.alud+d)+t-(l===u*0.6?0:0.04+lkbRnd()*0.16),0.8+lkbRnd()*0.26,1);if(i<4)lkbFlor(K.alud+d,u*0.6,0.4,h(K.alud+d)+t);});
    for(let i=0;i<34;i++){const l=i<20?-u*(3.6+lkbRnd()*4):(lkbRnd()-0.5)*7,s=i<20?K.alud-3+lkbRnd()*14:K.alud-1.9-lkbRnd()*1.6,[x,z]=lkbAt(s,l),r=(i<20?0.3:0.16)+lkbRnd()*0.4;lkbPon('roca',x,terrainH(x,z)+r*0.3,z,r,r*0.8,r,lkbRnd()*6);}LKB.ob.push({s:K.alud,lat:u*0.6,w:9,k:'alud'},{s:K.alud+2.6,lat:u*0.6,w:9,k:'alud'});}
  // (6) los atajos, unos metros antes de cada recodo: escalones de peña de un brazo al siguiente
  LKB.at=[];for(const s0 of[K.b-24,K.c-20]){const u=lkbUp(s0),a=lkbAt(s0,0),ia=a[2].a;let q=null,bd=1e9;for(const p of P)if(p.a===ia+1){const d=Math.hypot(p.x-a[0],p.z-a[1]);if(d<bd){bd=d;q=p;}}
    const h0=a[2].h,dh=q.h-h0,n=Math.max(1,Math.ceil(dh/1.45)-1),L=[];for(let k=1;k<=n;k++){const t=(1.6+(bd-2.6)*k/(n+0.4))/bd,x=a[0]+(q.x-a[0])*t,z=a[1]+(q.z-a[1])*t,top=h0+dh*k/(n+1),an=Math.atan2(-(q.z-a[1]),q.x-a[0]);addPlat(x,z,(bd-1.6)/(n+0.4)+0.5,3,an,top);const g=Math.min(terrainH(x,z),top-1),hh=top-g+1;lkbPon('bloque',x,top-hh/2,z,(bd-1.6)/(n+0.4)+0.6,hh,3.1,an,0,0,1.02);LKB.fl.push({x,y:top+0.4,z,s:s0+k});L.push([x,z,top]);}LKB.at.push({s0,s1:q.s,L,dh,bd,to:[q.x,q.z],u});}
  // (7) la última cuesta: de todo un poco y más seguido
  lkbMuro(K.c+44,0,6.4,0.74);lkbMuro(K.c+62,0,6.4,0.78,true);{const s=K.c+168,h=LKB.P[Math.round(s/1.5)].h;[[0,0.3],[2.8,1.25],[5.6,2.2]].forEach(([d,t])=>{for(const l of[-3,0,3])lkbRoca(s+d,l,3.2,2.9,h+t-(l?0.06+lkbRnd()*0.12:0),0.8+lkbRnd()*0.26,1);lkbFlor(s+d,0,0.4,h+t);});LKB.ob.push({s,lat:0,w:9,k:'peña'},{s:s+2.8,lat:0,w:9,k:'peña'});}lkbMuro(K.c+196,0,6.2,0.72);
  // el tomillo: marca por dónde se va deprisa
  lkbFila(16,5,3.2,0);lkbFila(43,3,3,-0.9,t=>0.35+Math.sin(t*Math.PI)*0.75);lkbFila(98,5,3.2,t=>Math.sin(t*3)*1.6);lkbFila(123,3,3,-0.8,t=>0.35+Math.sin(t*Math.PI)*0.75);
  lkbFila(K.perros+14,5,3.4,t=>t*2-1);lkbFila(K.perros+105,3,3,-0.8,t=>0.35+Math.sin(t*Math.PI)*0.75);for(let i=0;i<K.ruedan.length-3;i++)lkbFila(K.ruedan[i]+9,3,3,0);
  for(const b of K.barrs)for(let i=0;i<4;i++)lkbFlor(b-3.6+i*2.4,0,0.4+Math.sin(i/3*Math.PI)*0.8,LKB.P[Math.round(b/1.5)].h);lkbFila(K.c+18,5,3.2,0);lkbFila(K.c+142,4,3.2,t=>Math.sin(t*3)*1.4);
  // la llegada: el montón de piedras de Hermes
  {const[x,z,p]=lkbAt(LKB.L-1.5,0);LKB.meta=[x,z,p.h];for(let i=0;i<26;i++){const r=0.95*(1-i/30),a=i*2.4;lkbPon('roca',x+Math.cos(a)*r,p.h+0.1+i*0.036,z+Math.sin(a)*r,0.26,0.17,0.24,a);}}
  lkbInst(lkbGeoRoca(1,0.22),LKB_I.roca,'#b3aa98');lkbInst(lkbGeoBloque(),LKB_I.bloque,'#b8ae9a');
  {const g=new THREE.CylinderGeometry(0.33,0.4,1,9),m=new THREE.MeshLambertMaterial({color:'#7a6248'});for(const[x,y,z,a,w]of LKB.tr){const t=new THREE.Mesh(g,m);t.position.set(x,y,z);t.rotation.set(Math.PI/2,0,-a,'YXZ');t.rotation.set(Math.PI/2,a,0,'YXZ');t.scale.y=w+0.8;t.castShadow=true;Object.assign(t.userData,{noMerge:1,noInst:1,keep:1,noCol:1});scene.add(t);LKB.M.push(t);}}
  // las matas de tomillo: tallo verde y cinco cabezuelas moradas, sin sombras (que se vean también con poca luz)
  {const pz=[],cz=[],add=(g,x,y,z,s,k)=>{g=g.index?g.toNonIndexed():g;const p=g.attributes.position;c.set(k);for(let i=0;i<p.count;i++){pz.push(p.getX(i)*s+x,p.getY(i)*s+y,p.getZ(i)*s+z);const q=0.82+0.18*(p.getY(i)>0?1:0);cz.push(c.r*q,c.g*q,c.b*q);}};
   add(new THREE.ConeGeometry(0.6,1.4,5),0,0,0,0.22,'#7f9a4a');[[0,0.3,0],[0.16,0.2,0.05],[-0.14,0.22,0.09],[0.03,0.18,-0.16],[-0.06,0.14,0.17]].forEach(q=>add(new THREE.OctahedronGeometry(1,0),q[0],q[1],q[2],0.115,'#c98af2'));
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pz,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cz,3));const im=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({vertexColors:true}),LKB.fl.length);im.frustumCulled=false;Object.assign(im.userData,{noMerge:1,noInst:1,keep:1,noCol:1,lkb:1});scene.add(im);LKB.FI=im;LKB.M.push(im);lkbFlores();}
  // las piedras que ruedan y su marca en el suelo
  {const g=lkbGeoRoca(1,0.16),m=new THREE.MeshLambertMaterial({color:'#a89e8a'}),gm=new THREE.CircleGeometry(1.5,20);gm.rotateX(-Math.PI/2);for(const r of LKB.rk){r.m=new THREE.Mesh(g,m);r.m.scale.setScalar(0.95);r.m.castShadow=true;r.mk=new THREE.Mesh(gm,new THREE.MeshBasicMaterial({color:'#3a1408',transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));for(const q of[r.m,r.mk]){q.visible=false;Object.assign(q.userData,{noMerge:1,noInst:1,keep:1,noCol:1,chunk:1});scene.add(q);}}}}
const _lkbM=new THREE.Matrix4();
function lkbFlores(){const S=LKB.S;LKB.fl.forEach((f,i)=>{if(S&&S.fl[i])_lkbM.makeScale(0,0,0);else{_lkbM.makeRotationY(i*1.7);_lkbM.setPosition(f.x,f.y+0.35,f.z);}LKB.FI.setMatrixAt(i,_lkbM);});LKB.FI.instanceMatrix.needsUpdate=true;}

// ---------------------------------------------------------------- la gente, los perros y las cabras (al empezar la partida)
const LKB_LOOK={licas:{short:true,noHimation:true,chiton:'#8a6a44',hair:'#3a2618',beard:true,staff:true},mosco:{short:true,noHimation:true,chiton:'#a07a4a',hair:'#4a3020'}};
function lkbSetup(){if(!LKB.P)return;const K=LKB.K,p=lkbAt(3,-3.4);LKB.N=qjPerson([p[0],p[1]],LKB_LOOK.licas,'qj:lkb:licas','Licas','cabrero del Licabeto');
  const q=lkbAt(LKB.L-7,lkbUp(LKB.L-7)*2.2);LKB.N2=qjPerson([q[0],q[1]],LKB_LOOK.mosco,'qj:lkb:mosco','Mosco','el hermano pequeño de Licas');
  const F=(x,z,o)=>{try{const f=faunaAdd('goat',x,z,Object.assign({r:7,spd:0.6},o));return f;}catch(e){return null;}};
  LKB.reb=lkbAt(K.perros+6,17);for(let i=0;i<7;i++)F(LKB.reb[0]+Math.cos(i*2.1)*6,LKB.reb[1]+Math.sin(i*2.1)*7);
  for(const s of K.ruedan){const q=lkbAt(s-2,lkbUp(s)*15.5);F(q[0],q[1],{beh:'still',a:Math.atan2(lkbAt(s,0)[0]-q[0],lkbAt(s,0)[1]-q[1])});}
  for(let i=0;i<3;i++){const q=lkbAt(LKB.L-16-i*5,lkbUp(LKB.L-16)*(4+i));F(q[0],q[1],{beh:'still'});}
  ['Fílax','Bremón'].forEach((n,i)=>{const A=animal('moloss',{c:{coat:i?'#4a3a2c':'#8a6a48'}});if(!A||!A.body)return;const q=lkbAt(K.perros+(i?14:-3),10+i*2.5);A.g.userData.noMerge=1;A.g.userData.noSeal=1;LKB.dg.push({A,n,hx:q[0],hz:q[1],x:q[0],z:q[1],a:Math.PI/2,v:0,st:'guarda',t:0,ph:i*2,bt:0});lkbPerroPon(LKB.dg[i],0);});}
function lkbPerroPon(D,dt){const g=D.A.g;g.position.set(D.x,floorAt(D.x,D.z),D.z);g.rotation.y+=wrapA(D.a-g.rotation.y)*Math.min(1,dt?dt*9:1);D.ph+=D.v*dt*2.6;const s=Math.sin(D.ph)*Math.min(0.8,D.v*0.12),L=D.A.legs;if(L.length===4){L[0].rotation.x=s;L[1].rotation.x=s*0.8;L[2].rotation.x=-s;L[3].rotation.x=-s*0.8;}
  if(D.A.tail)D.A.tail.rotation.y=Math.sin(performance.now()/90)*(D.st==='calma'?0.5:0.12);if(D.A.head)D.A.head.rotation.x=D.st==='come'?0.8:0;}
function lkbVa(D,x,z,v,dt,stop){const dx=x-D.x,dz=z-D.z,d=Math.hypot(dx,dz);if(d<(stop||0.4)){D.v=Math.max(0,D.v-dt*22);if(d>0.1)D.a=Math.atan2(dx,dz);return d;}D.v+=clamp(v-D.v,-20*dt,9*dt);D.a=Math.atan2(dx,dz);const q={x:D.x+dx/d*Math.min(d,D.v*dt),z:D.z+dz/d*Math.min(d,D.v*dt)};resolve(q,0.4);
  for(const r of LKB.ref){const ex=q.x-r.x,ez=q.z-r.z,e=Math.hypot(ex,ez);if(e<2.5){q.x=r.x+ex/(e||1)*2.5;q.z=r.z+ez/(e||1)*2.5;}}D.x=q.x;D.z=q.z;return d;}   // los perros no suben a las peñas
function lkbPerros(dt){const S=LKB.S,K=LKB.K,P=player,alto=P.feet-terrainH(P.x,P.z)>1.1;let caza=0,dm=99;
  for(const D of LKB.dg){D.t+=dt;D.bt-=dt;const d=Math.hypot(P.x-D.x,P.z-D.z);
    if(D.st==='guarda'){lkbVa(D,D.hx,D.hz,3.5,dt,0.6);if(d<30)D.a=Math.atan2(P.x-D.x,P.z-D.z);
      if(S&&!S.calma&&d<32&&S.s>K.perros-14&&S.s<K.salvo&&!S.fin){if(S.soft){if(!S.av){S.av=1;sfxBark(2);lkbSay('Los perros del rebaño te ladran, pero Licas los tiene llamados. Pasa tranquilo.');}}
        else if(S.s>K.perros+2||GF6.sit){D.st='avisa';D.t=0;if(!S.av){S.av=1;sfxBark(3);lkbSay('¡Los perros del rebaño! Corre, súbete a una peña… o acuérdate de Odiseo.');}}}}
    else if(D.st==='avisa'){D.v=0;D.a=Math.atan2(P.x-D.x,P.z-D.z);if(D.t>0.9)D.st='caza';}
    else if(D.st==='caza'){if(!S||S.s>=K.salvo||S.fin){D.st='guarda';if(S&&!S.esc&&!S.fin){S.esc=1;S.R=Math.min(1,S.R+0.2);S.fl2+=5;sfxLyre(392,[0,4,7],0.05,0.09);lkbSay('Los perros se paran: hasta aquí llega su rebaño. +5 de tomillo.');}continue;}
      caza++;dm=Math.min(dm,d);if(D.bt<0){D.bt=1.1+Math.random();if(d<40)sfxBark(1);}
      if(S.pan){D.st='pan';continue;}
      if(GF6.sit){lkbVa(D,P.x,P.z,5,dt,3.1);S.sit+=dt/LKB.dg.length;if(S.sit>2.6)lkbCalma();continue;}
      S.sit=0;if(alto){lkbVa(D,P.x,P.z,9,dt,3.2);S.alto+=dt/LKB.dg.length;if(S.alto>4.5){S.alto=0;S.esc=1;lkbTodos('guarda');S.calma=1;lkbSay('Licas silba desde abajo y los perros se dan la vuelta. Ya puedes bajar.');sfxWhistle();}continue;}
      S.alto=0;lkbVa(D,P.x,P.z,d>19?14.2:11.7,dt,0.6);if(d<1.5&&S.inm<=0){S.pill++;lkbCae('Los perros te tiran al suelo, te lamen la cara y te quitan medio manojo de tomillo.',Math.ceil(S.n*0.4));S.calma=1;lkbTodos('guarda');sfxWhistle();}}
    else if(D.st==='pan'){const q=S&&S.pan;if(!q||D.t>30){D.st='guarda';continue;}const e=lkbVa(D,q[0],q[1],10,dt,0.9);if(e<1.3){D.st='come';D.t=0;}}
    else if(D.st==='come'){D.v=0;if(D.t>9){D.st='guarda';if(S)S.calma=1;}}
    else if(D.st==='calma'){lkbVa(D,P.x,P.z,3,dt,2.6);if(D.t>5)D.st='guarda';}
    if(D.x!==D.lx||D.z!==D.lz||D.t<20)lkbPerroPon(D,dt);D.lx=D.x;D.lz=D.z;}
  if(S){S.caza=caza;S.dm=dm;}}
function lkbTodos(st){for(const D of LKB.dg){D.st=st;D.t=0;}}
function lkbCalma(){const S=LKB.S,z=lkbZ();S.calma=1;S.odi=1;S.fl2+=8;lkbTodos('calma');sfxLyre(330,[0,3,7,12],0.06,0.14);const nuevo=!z.odi;z.odi=1;if(nuevo){qAdd('so',1,'Como Odiseo ante los perros de Eumeo');}save();
  lkbSay('Te quedas en el suelo, sin mirarlos. Los perros frenan, te huelen y mueven la cola. Es lo que hizo Odiseo al llegar a la choza de Eumeo. +8 de tomillo.',6500);}

// ---------------------------------------------------------------- la carrera
function lkbSay(t,ms){const S=LKB.S;if(!S)return;S.msg=t;S.msgT=performance.now()+(ms||4600);}
function lkbHud(){const S=LKB.S;let d=LKB.hud;document.body.classList.toggle('lkbOn',!!S&&!S.fin);if(!S||S.fin){if(d)d.remove();LKB.hud=null;LKB.hk='';return;}
  if(!d){d=document.createElement('div');d.id='lkbHud';d.innerHTML='<div class="a"><span class="t"></span><span class="f"></span><span class="r" title="Ritmo"><i></i></span></div><div class="m" aria-live="polite"></div><div class="b"></div>';document.body.appendChild(d);LKB.hud=d;}
  d.hidden=ui!=='play';const q=s=>d.querySelector(s),T=S.soft?'A tu ritmo':lkbT(S.t);q('.t').textContent=T;q('.f').textContent='✿ '+(S.n+S.fl2);q('.r i').style.width=Math.round(S.R*100)+'%';q('.r').classList.toggle('on',S.R>0.75);
  const now=performance.now(),m=S.msg&&now<S.msgT?S.msg:S.caza?'🐕 Perros a '+Math.round(S.dm)+' m':'';if(q('.m').textContent!==m)q('.m').textContent=m;
  const B=[];if(S.caza&&!GF6.sit)B.push(['1','Sentarte y quedarte quieto',lkbSienta]);if(S.caza&&S.pane)B.push(['2','Tirarles el pan',lkbPan]);if(S.off>16)B.push(['3','Volver al sendero',lkbVuelve]);
  const k=B.map(b=>b[0]).join();if(k!==LKB.hk){LKB.hk=k;const w=q('.b');w.innerHTML='';for(const[n,t,f]of B){const b=document.createElement('button');b.type='button';b.innerHTML='<kbd>'+n+'</kbd> '+t;b.onclick=e=>{e.preventDefault();b.blur();f();};w.appendChild(b);}}}
const lkbT=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')+'.'+Math.floor(t*10%10);
function lkbSienta(){const S=LKB.S;if(!S||!S.caza||!player.grounded)return;keys.w=false;gf6Sit();}
function lkbPan(){const S=LKB.S;if(!S||!S.caza||!S.pane)return;S.pane=0;const fx=-Math.sin(player.yaw),fz=-Math.cos(player.yaw);S.pan=[player.x-fz*3.5-fx*2,player.z+fx*3.5-fz*2];sfxTok();S.esc=1;lkbSay('Les tiras el pan de Mosco. Mientras comen, sigue corriendo.');}
function lkbVuelve(){const S=LKB.S;if(!S)return;swFade(()=>lkbLleva(Math.max(2,S.s-4)));S.off=0;}
function lkbLleva(s){const[x,z,p]=lkbAt(s,0);try{if(MOUNT.riding)dismount();if(FLY.on)FLY.on=false;}catch(e){}player.x=x;player.z=z;player.feet=floorAt(x,z);player.vy=0;player.camY=0;player.yaw=Math.atan2(-p.dx,-p.dz);player.pitch=-0.1;GF.vx=GF.vz=0;player.grounded=true;}
function lkbCae(t,n){const S=LKB.S;if(!S||S.inm>0)return;S.inm=2.4;S.aton=0.85;S.R=0;S.cad=0;S.caidas++;n=Math.min(S.n,n);S.n-=n;GF.vx*=-0.35;GF.vz*=-0.35;GF.dipV=Math.max(GF.dipV,GF.reduced?0.05:0.32);gf6Buzz(60,0.8);try{sfxLand(9);gf6Dust(6,'#cdb791',1.2,0);}catch(e){}
  for(let i=0;i<n;i++)pfx(player.x,player.feet+0.8,player.z,{col:'#c98af2',life:0.9,s:0.2,grow:0.6,a:0.9,vy:2.2,vx:(Math.random()-0.5)*4,vz:(Math.random()-0.5)*4});lkbSay(t+(n?' −'+n+' de tomillo.':''));}
function lkbIr(){if(!LKB.P)return;swFade(()=>{lkbLleva(-0);const[x,z]=lkbAt(1,-1);player.x=x;player.z=z;player.feet=floorAt(x,z);player.yaw=Math.atan2(-(LKB.N.o.x-x),-(LKB.N.o.z-z));});}
function lkbStart(soft,bot){if(!LKB.on||!LKB.P)return;if(LKB.S)lkbStop();const z=lkbZ();LKB.S={soft:!!soft,s:0,t:0,go:false,cnt:bot?0:3,n:0,fl2:0,fl:new Uint8Array(LKB.fl.length),R:0,cad:0,cadT:0,inm:0,aton:0,off:0,offT:0,caidas:0,pill:0,pane:1,pan:null,sit:0,alto:0,caza:0,dm:99,rec:[],recT:0,air:null,v3:AVATAR.view3,msg:'',msgT:0};
  z.soft=soft?1:0;AVATAR.view3=true;lkbTodos('guarda');for(const D of LKB.dg){D.x=D.hx;D.z=D.hz;D.v=0;}lkbLleva(1.5);lkbFlores();
  if(!soft&&z.p&&z.p.length>8){const m=new THREE.SpriteMaterial({map:dustTex(),color:'#bfe0ff',transparent:true,opacity:0.6,depthWrite:false,blending:THREE.AdditiveBlending});LKB.gh=new THREE.Sprite(m);LKB.gh.scale.set(0.9,1.9,1);scene.add(LKB.gh);}
  lkbSay(soft?'Sube a tu ritmo: el tomillo marca el sendero.':isTouch?'Corre y salta. El tomillo marca por dónde se va deprisa.':'Mayús para correr, Espacio para saltar. El tomillo marca por dónde se va deprisa.',6000);try{nlog('sendero_empieza',soft?'tranquilo':'corriendo');}catch(e){}}
function lkbStop(q){const S=LKB.S;if(!S)return;LKB.S=null;AVATAR.view3=S.v3;if(GF6.sit)gf6Stand();lkbHud();lkbFlores();if(LKB.gh){scene.remove(LKB.gh);LKB.gh.material.dispose();LKB.gh=null;}for(const r of LKB.rk){r.m.visible=r.mk.visible=false;r.t=-1;}lkbTodos('guarda');LKB.bot=null;if(q)toast('<span class="label">El sendero del Licabeto</span><br>Lo dejas para otro momento. Licas está junto a la puerta este.');}
// por dónde vas: solo cuenta avanzar por el sendero (o por un atajo); campo a través no
function lkbDonde(S){const P=LKB.P,i0=Math.max(0,Math.round(S.s/1.5)-24),i1=Math.min(P.length-1,Math.round(S.s/1.5)+44);let b=1e9,bi=i0;for(let i=i0;i<=i1;i++){const d=(P[i].x-player.x)**2+(P[i].z-player.z)**2;if(d<b){b=d;bi=i;}}S.off=Math.sqrt(b);S.i=bi;if(S.off<7.5&&P[bi].s>S.s)S.s=P[bi].s;}
function lkbPiedras(dt){const S=LKB.S,K=LKB.K;if(!S)return;LKB.rk.forEach((r,k)=>{const cerca=S.s>r.s-70&&S.s<r.s+22;if(!cerca||false){if(r.m.visible||r.mk.visible){r.m.visible=r.mk.visible=false;}r.t=-1;return;}
    if(r.t<0)r.t=(k*1.25)%r.per;r.t+=dt;if(r.t>=r.per){r.t-=r.per;r.hit=0;}
    // 0-1,3 s: aviso (polvo arriba y la marca que crece en el suelo); 1,3-3,1 s: la piedra cruza, a botes
    const[x0,z0]=lkbAt(r.s,0);if(r.t<1.3){const e=r.t/1.3;r.m.visible=false;r.mk.visible=true;r.mk.position.set(x0,floorAt(x0,z0)+0.07,z0);r.mk.scale.setScalar(0.45+0.75*e);r.mk.material.opacity=0.2+0.45*e;
      if(!r.av){r.av=1;const[x,z]=lkbAt(r.s,r.u*14);if(Math.hypot(player.x-x,player.z-z)<45){sfxTok();for(let i=0;i<3;i++)pfx(x+(Math.random()-0.5)*2,terrainH(x,z)+0.4,z+(Math.random()-0.5)*2,{col:'#d8c8a4',life:1.1,s:0.5,grow:3,a:0.6,vy:0.8});}}return;}
    r.av=0;const e=(r.t-1.3)/1.8;if(e>1){r.m.visible=r.mk.visible=false;return;}const l=14-e*32,[x,z]=lkbAt(r.s,r.u*l),y=terrainH(x,z)+0.75+Math.abs(Math.sin(e*Math.PI*3.5+0.6))*0.8*(l>-3?1:0.6);r.m.visible=true;r.m.position.set(x,y,z);r.m.rotation.set(e*14,r.s,e*5);r.mk.material.opacity=Math.max(0,0.65-Math.max(0,0.35-l/14)*2);
    if(Math.abs(l)<0.8&&!r.gn){r.gn=1;if(aOK())gfNoise(AUD.ctx.currentTime,'lowpass',240,0.8,0.09,0.01,0.22);pfx(x,terrainH(x,z)+0.2,z,{col:'#d8c8a4',life:0.7,s:0.4,grow:3,a:0.5,vy:0.6});}if(l<-4)r.gn=0;
    if(!S.soft&&!r.hit&&S.inm<=0&&Math.hypot(player.x-x,player.z-z)<1.45&&player.feet<y+0.55){r.hit=1;lkbCae('Una piedra te barre los pies. Mira la marca del suelo: avisa antes de cruzar.',3);}});}
function lkbTick(dt){const S=LKB.S,K=LKB.K;if(!S)return;if(ui!=='play'){if(LKB.hud)LKB.hud.hidden=true;return;}
  if(MOUNT.riding||FLY.on||BOAT.on){lkbStop(true);return;}
  if(S.cnt>0){const a=Math.ceil(S.cnt);S.cnt-=dt;if(!S.soft){keys.w=keys.w;GF.vx=GF.vz=0;const[x,z]=lkbAt(1.5,0);player.x=x;player.z=z;if(a!==S.ca){S.ca=a;sfxTap();}}else S.cnt=0;if(S.cnt<=0){sfxLyre(392,[0,7],0.06,0.1);if(!S.soft)lkbSay('¡Ya!',900);}else{lkbHud();LKB.hud.querySelector('.m').textContent=S.msg;LKB.hud.querySelector('.t').textContent=String(a);return;}}
  S.t+=dt;S.inm-=dt;S.aton-=dt;AGL.st=1;AGL.ex=false;   // en el sendero no falta el aliento: lo que se pierde es el ritmo
  lkbDonde(S);const v=Math.hypot(GF.vx,GF.vz);
  // el ritmo
  if(S.aton>0||GF6.sit)S.R=Math.max(0,S.R-dt);else if(v>7&&S.off<6)S.R=Math.min(1,S.R+dt*0.055);else if(v<3.5)S.R=Math.max(0,S.R-dt*0.4);else S.R=Math.max(0,S.R-dt*0.1);
  // saltos limpios: pasar por encima de un obstáculo sin pararse
  {const o=LKB.ob.find(o=>Math.abs(o.s-LKB.P[S.i].s)<1.4);if(o&&!player.grounded&&v>5)S.air=o;if(S.air&&player.grounded&&LKB.P[S.i].s>S.air.s+0.6){if(v>5&&!(S.lim||(S.lim={}))[S.air.s]){S.lim[S.air.s]=1;S.R=Math.min(1,S.R+0.14);S.cad++;sfxLyre(262,[[0,2,4,7,9,12,14,16][Math.min(7,S.cad)]],0.07,0.1);gf6Dust(3,'#cdb791',0.7,0.2);if(S.cad===3)lkbSay('¡Buen ritmo! Sin tropezar corres más.',2200);}S.air=null;}}
  // el vado
  {const w=riverWater(player.x,player.z);if(w!==null&&player.feet<w-0.15&&Math.abs(S.s-K.vado)<14){if(!S.moj){S.moj=1;S.R*=0.3;S.cad=0;sfxSplash(false);lkbSay('Al agua: por aquí se pasa, pero despacio.',2600);}}else if(w===null)S.moj=0;}
  // al fondo de un barranco: se sale trepando, sin ritmo
  {const q=LKB.P[S.i],b=K.barrs.some(g=>Math.abs(q.s-g)<4)&&S.off<6&&player.feet<q.h-1.2;if(b&&!S.bz){S.R*=0.25;S.cad=0;S.aton=0.3;lkbSay('Al barranco. Trepa y sigue.',2200);}S.bz=b;}
  // tomillo
  LKB.fl.forEach((f,i)=>{if(S.fl[i])return;const dx=f.x-player.x,dz=f.z-player.z;if(dx*dx+dz*dz<2.1&&Math.abs(f.y-player.feet-0.3)<1.7){S.fl[i]=1;S.n++;S.R=Math.min(1,S.R+0.025);_lkbM.makeScale(0,0,0);LKB.FI.setMatrixAt(i,_lkbM);LKB.FI.instanceMatrix.needsUpdate=true;S.cadT=performance.now()-S.fT<900?Math.min(9,S.cadT+1):0;S.fT=performance.now();sfxLyre(523,[[0,2,4,7,9,12,14,16,19,21][S.cadT]],0.035,0.08);pfx(f.x,f.y+0.4,f.z,{col:'#c98af2',life:0.45,s:0.25,grow:1.6,a:0.8,vy:1});}});
  // atajos
  LKB.at.forEach((a,i)=>{if(!(S.at||(S.at={}))[i]&&S.s>a.s0-14&&S.s<a.s0){S.at[i]=1;lkbSay('Unos escalones de roca suben al recodo de arriba. Es más corto… si no te caes.',3400);}});
  if(!S.barA&&S.s>K.barr-18&&S.s<K.barr){S.barA=1;lkbSay('El agua se ha llevado el sendero. ¡Salta!',2000);}
  if(!S.rA&&S.s>K.ruedan[0]-22&&S.s<K.ruedan[0]){S.rA=1;lkbSay('Las cabras de arriba sueltan piedras. La marca del suelo dice dónde y cuándo.',4200);}
  if(!S.alA&&S.s>K.alud-20&&S.s<K.alud){S.alA=1;lkbSay('Un desprendimiento. Por encima, a saltos; por abajo, rodeando.',3000);}
  if(!S.vaA&&S.s>K.vado-24&&S.s<K.vado-4){S.vaA=1;lkbSay('El vado: de piedra en piedra.',2000);}
  if(S.off>16){S.offT+=dt;if(S.offT>3&&S.offT<3.2)lkbSay('Te has salido del sendero.',3000);}else S.offT=0;
  if(S.R>0.6&&player.grounded&&v>9&&Math.random()<dt*14)gf6Dust(1,'#cdb791',0.4,0.5);
  lkbPiedras(dt);
  // la sombra: tu mejor subida
  S.recT-=dt;if(!S.soft&&S.recT<=0&&S.rec.length<900){S.recT+=0.5;S.rec.push([Math.round(player.x*10)/10,Math.round(player.z*10)/10]);}
  if(LKB.gh){const p=lkbZ().p,i=Math.floor(S.t/0.5),k=S.t/0.5-i;if(i<p.length-1){const x=lerp(p[i][0],p[i+1][0],k),z=lerp(p[i][1],p[i+1][1],k);LKB.gh.position.set(x,floorAt(x,z)+0.95,z);LKB.gh.visible=true;}else LKB.gh.visible=false;}
  if(S.s>=K.fin){lkbFin();return;}
  lkbHud();}
const LKB_ORO=125,LKB_PLATA=170,LKB_MED=['','de bronce','de plata','de oro'];
function lkbFin(){const S=LKB.S,z=lkbZ();S.fin=1;lkbHud();const t=S.t,med=S.soft?0:t<=LKB_ORO?3:t<=LKB_PLATA?2:1,rec=!S.soft&&(!z.best||t<z.best),n=S.n+S.fl2,up=Math.max(0,med-(z.med||0)),primera=!z.n;z.n=(z.n||0)+1;z.med=Math.max(z.med||0,med);z.fl=Math.max(z.fl||0,n);if(rec){z.best=Math.round(t*10)/10;z.p=S.rec.slice(0,900);}LKB.fin++;save();try{nlog('sendero_termina',(S.soft?'tranquilo':lkbT(t))+' · tomillo '+n+' · caídas '+S.caidas);}catch(e){}
  sfxLyre(330,[0,4,7,12,16],0.07,0.13);const pan=S.pane,caz=S.pill,odi=S.odi,soft=S.soft,bot=LKB.bot;LKB.ult={t,med,n,tot:LKB.fl.length,caidas:S.caidas,pill:S.pill,pane:S.pane,odi:!!odi};
  const M=miAct&&miAct(),mine=M&&M.id==='lkb_sendero'&&miStep()&&miStep().k==='lkb';lkbStop();if(bot){if(mine)setTimeout(miNext,250);return;}
  let h='<p>«'+(pan?'¡Pan! Llevo aquí arriba desde ayer.':'¿Y el pan? Ya me contarán los perros a qué sabía.')+' Siéntate: desde aquí se ve toda la ciudad».</p>';
  h+='<p><b>'+(soft?'Has subido a tu ritmo.':'Tiempo: '+lkbT(t)+' · corona '+LKB_MED[med]+(rec&&!primera?' · ¡tu mejor subida!':''))+'</b><br>Tomillo: '+n+' · caídas: '+S.caidas+(soft?'':med<3?' · para la corona '+LKB_MED[med+1]+': '+lkbT(med===2?LKB_ORO:LKB_PLATA):'')+'</p>';
  h+=odi?'<p><b>Sabías algo de Homero.</b> Al llegar a la choza del porquero Eumeo, los perros se lanzan sobre Odiseo. Él se sienta y suelta el bastón. Aun así lo salva Eumeo, que los echa a gritos y a pedradas.</p>'+hjSrc('Homero, Odisea XIV 29-38.')
    :caz?'<p>Mosco se ríe: «¿Corriste delante de los perros? Pregúntale a mi hermano por Odiseo y los perros de Eumeo».</p>'
    :'<p>Mosco te enseña un montón de piedras: «Es de Hermes. Quien pasa deja la suya». Dejas una. En la <i>Odisea</i>, Eumeo dice que ha visto un barco desde «la colina de Hermes», encima de la ciudad.</p>'+hjSrc('Homero, Odisea XVI 471-473.');
  const B=[];if(mine)B.push(['Entregar el encargo',()=>{closeDialog();setTimeout(miNext,250);}]);B.push([soft?'Bajar y probar corriendo':'Otra vez, con mi sombra delante',()=>{closeDialog();swFade(()=>lkbStart(false));}],['Quedarme a mirar',()=>closeDialog()]);
  vmS('⛰','El mirador del Licabeto','Mosco, el hermano pequeño de Licas',h,B);if(up)qAdd('ar',up,'El sendero del Licabeto');}

// ---------------------------------------------------------------- el bot de prueba: corre por el centro y salta los obstáculos
function lkbBotTick(){const S=LKB.S,B=LKB.bot;if(!S||!B)return;if(B==='sienta'&&S.caza){keys.w=keys.run=false;if(!GF6.sit&&player.grounded)lkbSienta();return;}if(GF6.sit)gf6Stand();const P=LKB.P,K=LKB.K;let ob=null;const s=P[S.i||0].s;
  let lat=0;const o=LKB.ob.find(o=>o.s>s-0.5&&o.s<s+9);if(o)lat=o.lat;let T=lkbAt(Math.min(LKB.L,s+5),lat);const vst=[[-4.4,0.5],[-1.5,-0.7],[1.6,0.6],[4.6,-0.3]].find(q=>K.vado+q[0]>s+0.7);if(Math.abs(s-K.vado)<8&&vst)T=lkbAt(K.vado+vst[0],vst[1]);
  player.yaw=Math.atan2(-(T[0]-player.x),-(T[1]-player.z));keys.w=true;keys.run=true;if(S.aton>0)return;
  for(const r of LKB.rk)if(r.s>s&&r.s<s+7&&r.t>0.55&&r.t<2.6&&!S.soft&&B!=='torpe'){keys.w=false;GF.vx*=0.8;GF.vz*=0.8;}
  const v=Math.hypot(GF.vx,GF.vz);if(player.grounded){for(const o of LKB.ob)if(o.s-s>0.6&&o.s-s<Math.max(1.4,v*0.24))ob=o;for(const b of K.barrs)if(b-3.4-s>0&&b-3.4-s<2)ob=1;if(Math.abs(s-K.vado)<7.5)ob=1;if(v<1&&S.t>1&&keys.w&&S.t-(S.jt||0)>0.5)ob=1;if(ob){S.jt=S.t;jump();}}
  else if(player.vy<0&&player.jumps<2&&K.barrs.some(b=>b>s&&b-s<2.5))jump();
  if(B==='pan'&&S.caza&&S.pane)lkbPan();if(B==='torpe'&&S.caza)keys.run=false;}
function lkbBot(k,soft){lkbStart(soft,true);LKB.bot=k||'corre';}

// ---------------------------------------------------------------- enganches
if(LKB.on){
  {const f=bwSteps;bwSteps=function(){const L=f.apply(this,arguments);if(MODE!=='atenas'){LKB.on=false;return L;}L.push(['senderoLicabeto',()=>{try{lkbBuild();}catch(e){lkbErr('construir',e);LKB.flat=false;LKB.P=null;}}]);return L;};}
  {const f=v2Spd;v2Spd=function(){let k=f.apply(this,arguments);const S=LKB.S;if(S&&!S.fin){k*=1+0.25*S.R;if(S.aton>0)k*=0.12;else if(S.bz)k*=0.4;if(S.off>5.5&&S.s>LKB.K.pie&&GF6.slope>0.3&&player.feet-terrainH(player.x,player.z)<0.4)k*=0.42;}return k;};}   // monte a través, cuesta arriba, se va mucho más despacio
  gfHook('514_sendero_del_licabeto',function(dt){if(!LKB.P||!state)return;try{if(LKB.bot)lkbBotTick();lkbTick(dt);if(LKB.S||Math.hypot(player.x-640,player.z+850)<160)if(ui==='play')lkbPerros(dt);}catch(e){lkbErr('marcha',e);lkbStop();}});
  slowTick(()=>{if(!LKB.P||!state)return;if(ui!=='play'||LKB.S)return;const z=lkbZ(),d=Math.hypot(player.x-LKB.N.o.x,player.z-LKB.N.o.z);if(LKB.bk&&(d<8||d>330)){qjBeaconOff('lkb');LKB.bk=0;}if(!z.h&&!z.n&&d<230){z.h=1;if(d>8){qjBeacon('lkb',LKB.N.o.x,LKB.N.o.z,'#ffd27a');LKB.bk=1;}toast('<span class="label">Un sendero para correr</span><br>Junto a la puerta este, un cabrero busca a alguien rápido que suba al Licabeto. Busca la luz.');save();}},900,'sendero');
  tecla('sendero',63,'keydown',e=>{const S=LKB.S;if(!S||ui!=='play'||e.repeat)return;const f=e.code==='Digit1'&&S.caza?lkbSienta:e.code==='Digit2'&&S.caza&&S.pane?lkbPan:e.code==='Digit3'&&S.off>16?lkbVuelve:null;if(f){e.preventDefault();e.stopImmediatePropagation();f();}},true);
  miDef({id:'lkb_sendero',mode:'atenas',cat:'Caminos',t:'El pan de Mosco',sub:'Sube corriendo al Licabeto: muretes, un vado, perros y piedras que ruedan.',glyph:'⛰',who:'Licas, cabrero del Licabeto',
    intro:'«Mi hermano está arriba con las cabras y se ha dejado el pan. Yo no puedo soltar el rebaño de abajo. ¿Se lo subes tú? El sendero está hecho una pena: hay que correr, saltar y mirar arriba».',
    steps:[{k:'go',at:()=>LKB.N?[LKB.N.o.x,LKB.N.o.z]:null,r:12,txt:'Ve con Licas, fuera de la puerta este (la de Diocares).'},{k:'lkb',txt:'Sube por el sendero del Licabeto. Habla con Licas para salir.'}],
    end:'Mosco tiene su pan. Y tú, una vista de Atenas que pocos atenienses se molestan en subir a ver.',src:'Jenofonte, Económico XIX 6; Homero, Odisea IX 480-542 y XIV 29-38.',rew:{q:[['ar',2]],c:4}});
  MI_OV.lkb=()=>lkbHabla();
  QJ.h.lkb=a=>{if(LKB.S&&a==='licas')return;if(a==='licas')lkbHabla();else vmS('🐐','Mosco','el hermano pequeño de Licas','<p>'+(lkbZ().n?'«El tomillo de aquí sabe a monte. Hay quien no come otra cosa».':'«¿Traes pan? Pregunta a mi hermano Licas, abajo, junto a la puerta».')+'</p>'+(lkbZ().n?hjSrc('El tomillo, comida de pobres: Aristófanes, Pluto 253.'):''),[vmBye]);};
  QJ_SETUP.push(['lkb',()=>{try{lkbSetup();}catch(e){lkbErr('gente',e);}}]);
  // en plena carrera no se abren los encuentros del camino (211) ni la pregunta del pedagogo (092): esperan
  {const f=jmEvTick;jmEvTick=function(){if(LKB.S)return;return f.apply(this,arguments);};}
  {const f=mtPathAsk;mtPathAsk=function(){if(LKB.S){setTimeout(()=>mtPathAsk(),12000);return;}return f.apply(this,arguments);};}
  {const f=gmRight;gmRight=function(d){const r=f.apply(this,arguments);try{if(!GM.page&&LKB.N){const g=d.querySelector('.gr .grid');if(g&&!g.querySelector('.lkbM')){const b=document.createElement('button');b.className='lkbM';b.innerHTML=(typeof gmIc==='function'?gmIc('horse'):'')+'<span class="t">'+(LKB.S?'Dejar el sendero':'Sendero del Licabeto')+'</span><span class="k">correr, saltar y esquivar</span>';b.onclick=()=>{gmClose();if(LKB.S)lkbStop(true);else lkbIr();};g.appendChild(b);}}}catch(e){lkbErr('menú',e);}return r;};}
  const s=document.createElement('style');s.textContent='body.lkbOn #cuzCard,body.lkbOn #zone{display:none!important}#lkbHud{position:fixed;left:50%;top:56px;transform:translateX(-50%);z-index:24;display:flex;flex-direction:column;align-items:center;gap:7px;pointer-events:none;color:#f6ead6;font:1rem/1.35 Alegreya,Georgia,serif;width:min(560px,94vw)}#lkbHud[hidden]{display:none}#lkbHud .a{display:flex;align-items:center;gap:14px;background:rgba(20,14,10,.82);border:1px solid #8a5a3a;border-radius:999px;padding:6px 18px}#lkbHud .t{font-size:1.35rem;font-variant-numeric:tabular-nums;min-width:4.2em;text-align:center}#lkbHud .f{color:#dcb4f8}#lkbHud .r{display:block;width:110px;height:9px;border-radius:5px;background:rgba(255,255,255,.14);overflow:hidden}#lkbHud .r i{display:block;height:100%;width:0;background:#e0b070;border-radius:5px}#lkbHud .r.on i{background:#ffd870;box-shadow:0 0 9px #ffd870}#lkbHud .m:not(:empty){background:rgba(20,14,10,.82);border-radius:8px;padding:5px 13px;text-align:center}#lkbHud .b{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;pointer-events:auto}#lkbHud button{font:inherit;padding:7px 13px;border-radius:7px;border:1px solid #b5723f;background:rgba(58,37,25,.94);color:#f6ead6;cursor:pointer;touch-action:manipulation}#lkbHud kbd{border:1px solid #c9a67a;border-radius:4px;padding:0 6px;font:inherit;font-size:.85em}';document.head.appendChild(s);}
function lkbHabla(){const z=lkbZ(),M=miAct&&miAct(),mine=M&&M.id==='lkb_sendero',lib=!M&&!miz().done.lkb_sendero;const go=soft=>()=>{closeDialog();if(lib){const q=miz();q.act='lkb_sendero';q.st=1;q.got={};q.notes=[];q.c0=0;miBeacon(null);save();}else if(mine&&miz().st<1){miz().st=1;miBeacon(null);save();}swFade(()=>lkbStart(soft));};   // si no llevas otra misión, esta queda empezada
  const odi=()=>vmS('🐐','Licas','cabrero del Licabeto','<p>«Son Fílax y Bremón, y no son malos: guardan. Al que corre, lo persiguen. Mi abuelo decía que con los perros de un rebaño hay que hacer lo que hizo Odiseo al llegar a la choza de su porquero. ¿No te sabes ese canto? Pues ya te acordarás por el camino».</p>'+hjSrc('Nombres de perro que recomienda Jenofonte, Cinegético VII 5.'),[['Salir corriendo',go(false)],['Subir a mi ritmo',go(true)],vmBye]);
  const roc=()=>vmS('🐐','Licas','cabrero del Licabeto','<p>«Dicen que Atenea traía este monte en brazos para defender su Acrópolis. Llegó una corneja con una mala noticia, y la diosa se enfadó y lo soltó aquí. Por eso hay tanta piedra suelta. Tú mira el suelo: cuando una va a caer, se ve la marca. No como al pobre Odiseo, que el Cíclope le tiró dos peñascos al barco: uno le cayó delante y otro detrás».</p>'+hjSrc('La historia de Atenea la escribirá más tarde Ameleságoras (en Antígono de Caristo, Historias admirables 12). El Cíclope: Homero, Odisea IX 480-486 y 537-542.'),[['Salir corriendo',go(false)],['Subir a mi ritmo',go(true)],vmBye]);
  vmS('🐐','Licas','cabrero del Licabeto','<p>'+(z.n?'«¿Otra vez arriba? Mosco siempre tiene hambre».':'«Mi hermano Mosco está arriba con las cabras y se ha dejado el pan. ¿Se lo subes tú? El sendero está hecho una pena: hay que correr, saltar y mirar arriba».')+'</p>'+(z.best?'<p class="sub">Tu mejor subida: '+lkbT(z.best)+' · corona '+LKB_MED[z.med]+'</p>':'<p class="sub">Son unos dos minutos. Corriendo hay reloj, perros y piedras. A tu ritmo nadie te persigue ni te tira.</p>'),
    [['Salir corriendo',go(false)],['Subir a mi ritmo, sin prisas',go(true)],['¿Y los perros?',odi],['¿Por qué caen piedras?',roc],vmBye]);}
function lkbReport(){if(!LKB.on)return'Sendero del Licabeto: apagado (?lkb=0) o no es Atenas';const z=(state&&state.lkb)||{};return'Sendero del Licabeto: '+Math.round(LKB.L)+' m · '+LKB.fl.length+' de tomillo · '+LKB.ob.length+' obstáculos · '+(LKB.S?'en marcha ('+Math.round(LKB.S.s)+' m)':'parado')+' · mejor '+(z.best?lkbT(z.best):'-')+' · subidas '+(z.n||0)+(LKB.err?' · error: '+LKB.err:'');}
