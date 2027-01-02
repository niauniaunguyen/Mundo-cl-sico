// ============================================================ FIGURAS SENCILLAS PARA LA ACUARELA (31/12)
// Con el estilo acuarela (515), las personas de Blender (269) se dibujan con menos detalle y formas de cuento: la cabeza algo mayor, la ropa como una
// envolvente lisa de su propia silueta con pocos pliegues anchos, y una cabeza lisa propia con la cara pintada encima (ojos, cejas, boca). Todo sale de la malla aligerada de cada tipo
// (mismo esqueleto, mismos pesos), así que andan, hablan y se apoyan igual. El cambio se hace solo mientras se dibuja la imagen: el resto del juego
// (niveles de detalle, atlas, miradas) sigue viendo la figura de siempre, y al volver al dibujo normal no queda nada que deshacer.
//  · los colores son los de cada persona (ropa, piel, pelo; 345), y su cara varía con un número propio (ancho, ojos, cejas, boca, afeitado);
//  · 370 (gente en la gráfica) y 357 (media distancia) usan la misma figura, con otra versión de ~1.000 triángulos para lejos;
//  · hoplita y legionario conservan su malla (casco, coraza): solo cambian la luz y el tamaño de la cabeza.
// Ajustes › «Personas en la acuarela». ?fs=0 (o ?nuevo=0) lo apaga. Prefijo fsn, objeto FSN.
const FSN={geo:{},on:!/[?&](fs|nuevo)=0/.test(location.search),L:[],t:0,n:0,mats:0,err:null,ent:{hoplita:1,legionario:1},HS:1.28,ms:{},act:false,job:null};
try{if(localStorage.getItem('nostos-figuras')==='detalle')FSN.on=false;}catch(e){}
function fsnOn(){return FSN.on&&!FSN.err&&typeof EAQ!=='undefined'&&EAQ.on;}
// ---------- la cabeza (v586; también la de las figuras de piezas, 541): un óvalo liso propio, sin nada de la del modelo. Pelo y barba son la misma superficie, abultada; los ojos, las cejas y la boca
// los pinta el sombreador sobre ella, así no sobresalen de perfil ni asoma la cara de debajo. color.g y color.b: distancia al borde del pelo y de la barba
function fsnTesta(o9){
 const {V,ix,col,pos,lejos,ent,hy0,HH,ks0,cz,fem,viejo,gorro,flavia,bar,lar,calvo,N0,H,hu}=o9,ey=hy0+HH*0.47,my=ey-0.078*ks0,cy=hy0+HH*0.5,ry=HH*0.5,rx=0.103*ks0,rz=0.113*ks0;
 {const ss=(p,q,v)=>{const t=Math.max(0,Math.min(1,(v-p)/(q-p)));return t*t*(3-2*t);};
  const pelo=(a,d)=>calvo?-1:fem?d-(0.60-0.62*ss(0.15,1.0,a)-0.55*ss(1.0,1.5,a)):d-((viejo?0.64:0.50)-0.07*Math.cos(a*6)*(1-ss(0.4,0.9,a))-0.50*ss(0.62,1.05,a)+0.10*ss(1.15,1.35,a)*(1-ss(1.5,1.9,a))-0.62*ss(1.45,2.1,a));
  const barba=(a,d)=>bar?(-0.40+0.34*ss(0.35,0.95,a))-d-1.4*ss(1.1,1.35,a):-1;
  const A=lejos?16:40,B=lejos?10:26,o=pos.length/3;
  for(let b=0;b<=B;b++)for(let a=0;a<=A;a++){const la=(b/B-0.5)*Math.PI,th=a/A*TAU,d=Math.sin(la),c=Math.pow(Math.max(0,Math.cos(la)),0.86),f=Math.cos(th),l=Math.sin(th),an=Math.acos(f),j=Math.max(0,-d),q=pelo(an,d),e=barba(an,d);
   let X=rx*c*l*(1-0.20*j*j),Y=cy+ry*d,Z=cz+rz*c*f*(f>0?1-0.10*j*j:1-0.12*j);let g=(viejo&&!fem?0.006:0.013)*ss(0,0.13,q);if(flavia)g+=0.022*ss(0.06,0.30,q)*(1-ss(0.35,0.75,q))*(1-ss(0.5,1.2,an))*(1-ss(0.80,0.95,d));
   const nx=c*l,nz2=c*f;X+=nx*g;Y+=d*g;Z+=nz2*g;const h=ks0*(0.010+lar*j)*ss(0,0.16,e),v=V(X+nx*h,Y+(d<0?d*h*1.25:0),Z+nz2*h,10,h,0,H);col[v*4+1]=Math.max(0,Math.min(1,0.5+q));col[v*4+2]=Math.max(0,Math.min(1,0.5+e));}
  for(let b=0;b<B;b++)for(let a=0;a<A;a++){if(ent&&(b+1)/B>0.66)continue;const p=o+b*(A+1)+a,q=p+A+1;ix.push(p,p+1,q,p+1,q+1,q);}   /* con casco, sin coronilla */
  const bola=(px,py,pz,a,b,c,cod,gx)=>{const g=new THREE.SphereGeometry(1,lejos?6:12,lejos?5:9),q=g.attributes.position,s=pos.length/3,cr=Math.cos(gx||0),sr=Math.sin(gx||0);for(let i=0;i<q.count;i++){const v=q.getY(i)*b,u=q.getZ(i)*c;V(px+q.getX(i)*a,py+v*cr-u*sr,pz+v*sr+u*cr,cod,0,0,H);}for(const i of g.index.array)ix.push(i+s);g.dispose();};
  if(!lejos)bola(0,ey-0.034*ks0,cz+rz*0.955,0.0125*ks0,0.021*ks0,0.016*ks0,11,-0.25);
  if(!fem&&!ent)for(const l of[-1,1])bola(l*rx*0.985,ey-0.010,cz-0.006,0.012,0.027,0.018,11);
  if(fem&&!calvo&&!ent)bola(0,cy+(flavia?-0.035:0.0),cz-rz-0.030,0.050,0.046,0.042,13);
  if(gorro){const L=[[0.122,0.40],[0.126,0.44],[0.118,0.62],[0.100,0.85],[0.070,1.12],[0.036,1.33],[0.0005,1.40]],M=lejos?10:24,t=pos.length/3;for(const[q,e]of L)for(let b=0;b<=M;b++){const an=b/M*TAU;V(Math.cos(an)*q,cy+ry*e,cz-0.004+Math.sin(an)*q*1.06,12,e,0,H);}for(let a=0;a<L.length-1;a++)for(let b=0;b<M;b++){const p=t+a*(M+1)+b,q=p+M+1;ix.push(p,q,p+1,p+1,q,q+1);}}
  // el cuello, liso, del pecho a la cabeza
  {const M=lejos?8:16,t=pos.length/3,R=[[N0.y-0.10,0.074,N0.z-0.012,0.2],[N0.y-0.045,0.056,N0.z,0.6],[N0.y+0.01,0.048,N0.z+0.006,1],[hy0+0.05,0.047,cz-0.022,1.7]];for(const[yy,q,zz,k]of R)for(let b=0;b<=M;b++){const an=b/M*TAU;V(Math.cos(an)*q*(fem?0.9:1.04),yy,zz+Math.sin(an)*q,11,0,0,hu(k));}for(let a=0;a<R.length-1;a++)for(let b=0;b<M;b++){const p=t+a*(M+1)+b,q=p+M+1;ix.push(p,q,p+1,p+1,q,q+1);}}}
 return {ey,my,cy};}
// normales lisas, también en las costuras
function fsnNorm(F,pos,uv,ix){const N=pos.length/3,key=new Map(),jd=new Int32Array(N),q=new Float32Array(N*3),A=[];for(let i=0;i<N;i++){const k=Math.round(pos[i*3]*1000)+','+Math.round(pos[i*3+1]*1000)+','+Math.round(pos[i*3+2]*1000)+(uv[i*2]>=2?'t':'');let j=key.get(k);if(j===undefined){j=A.length;key.set(k,j);A.push(new THREE.Vector3());}jd[i]=j;}
 const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();for(let t=0;t<ix.length;t+=3){a.fromArray(pos,ix[t]*3);b.fromArray(pos,ix[t+1]*3).sub(a);c.fromArray(pos,ix[t+2]*3).sub(a);b.cross(c);for(let k=0;k<3;k++)A[jd[ix[t+k]]].add(b);}for(const v of A)v.normalize();for(let i=0;i<N;i++)A[jd[i]].toArray(q,i*3);F.setAttribute('normal',new THREE.BufferAttribute(q,3));}
// ---------- geometría (una por tipo y nivel; en trozos: cada «yield» deja seguir a la imagen)
function*fsnHaz(kind,lejos){const me=bp1Mesh(BP1.tpl[kind].scene),S=me.skeleton,nm=S.bones.map(b=>b.name),L0=BP1.low[kind],G=lejos?(pmDec(L0)||L0):L0,nb=nm.length,ent=!!FSN.ent[kind],toga=kind==='togado'||kind==='senex';
 const Pa=G.attributes.position,SI=G.attributes.skinIndex,SW=G.attributes.skinWeight,C0=G.attributes.color,UV=G.attributes.uv,I=G.index.array,n=Pa.count,cs=C0.array instanceof Uint8Array?255:C0.array instanceof Uint16Array?65535:1;
 const id=nm.reduce((o,k,i)=>(o[k]=i,o),{}),ks=L=>{const u=new Uint8Array(nb);for(const k of L)if(id[k]!==undefined)u[id[k]]=1;return u;},w=(i,u)=>{let s=0;for(let k=0;k<4;k++)if(u[SI.array[i*SI.itemSize+k]])s+=SW.array[i*SW.itemSize+k];return s;};
 const sf=SW.array instanceof Float32Array?1:SW.array instanceof Uint8Array?255:65535;
 const x=new Float32Array(n),y=new Float32Array(n),z=new Float32Array(n);for(let i=0;i<n;i++){x[i]=Pa.getX(i);y[i]=Pa.getY(i);z[i]=Pa.getZ(i);}
 const R0=i=>C0.getX(i)/cs,Gc=i=>C0.getY(i)/cs,Bc=i=>C0.getZ(i)/cs;let tinta=false;for(let i=0;i<n&&!tinta;i++)tinta=R0(i)>0.25;
 const K={arm:ks(['upperarmL','forearmL','handL','upperarmR','forearmR','handR']),ext:ks(['head','neck','footL','footR','handL','handR']),hd:ks(['head']),nk:ks(['neck']),up:ks(['neck','chest','clavicleL','clavicleR']),sh:ks(['shinL','shinR','footL','footR'])};
 const tela=new Uint8Array(n),arm=new Float32Array(n),hd=new Float32Array(n);for(let i=0;i<n;i++){arm[i]=w(i,K.arm)/sf;hd[i]=w(i,K.hd)/sf;tela[i]=!ent&&hd[i]<0.3&&(tinta&&!toga?R0(i)>0.25:Bc(i)>0.75&&Gc(i)>0.75&&w(i,K.ext)/sf<0.3)?1:0;}
 const J=k=>new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().copy(S.boneInverses[id[k]]).invert());
 const pos=[],uv=[],col=[],si=[],sw=[],ix=[];const V=(px,py,pz,u,v,r,L)=>{pos.push(px,py,pz);uv.push(u,v);col.push(r,1,1,1);let t=0;for(let k=0;k<4;k++)t+=(L[k]||[0,0])[1];for(let k=0;k<4;k++){const q=L[k]||[0,0];si.push(q[0]);sw.push(q[1]/(t||1));}return pos.length/3-1;};
 const NA=lejos?14:28,NY=lejos?8:16,HS=ent?1.12:FSN.HS,HY=1+(HS-1)*0.9,nk=J('head');let hy0=9,hy1=-9;for(let i=0;i<n;i++)if(hd[i]>0.9&&!(ent&&Gc(i)>0.75&&Bc(i)>0.75)){hy0=Math.min(hy0,y[i]);hy1=Math.max(hy1,y[i]);}
 yield;
 // la ropa que hay: de dónde a dónde llega
 let cw=[];for(let i=0;i<n;i++)if(tela[i]&&arm[i]<0.3&&hd[i]<0.05)cw.push(i);let ys=cw.map(i=>y[i]).sort((a,b)=>a-b);
 for(let k=1;k<ys.length&&ys[k-1]<0.4;k++)if(ys[k]-ys[k-1]>0.12){const c=ys[k]-0.01;cw=cw.filter(i=>y[i]>=c);ys=ys.slice(k);k=0;}   // lo del pie (correas) no es la túnica
 const ropa=!ent&&cw.length>30,y0=ropa?Math.max(ys[Math.floor(ys.length*0.01)],0.105):0,y1=ropa?Math.min(ys[ys.length-1],J('upperarmL').y+0.055):1,corta=ropa&&y0>0.3;
 // lo que se queda: cabeza (mayor), cuello, brazos, pantorrillas y pies
 const mapa=new Int32Array(n).fill(-1),toma=i=>{if(mapa[i]>=0)return mapa[i];const h=hd[i],k=1+(HS-1)*h,L=[];for(let q=0;q<4;q++)L.push([SI.array[i*SI.itemSize+q],SW.array[i*SW.itemSize+q]]);
   const j=V(x[i]*k,h>0?hy0+(y[i]-hy0)*(1+(HY-1)*h):y[i],nk.z+(z[i]-nk.z)*k,UV.getX(i),UV.getY(i),ent||h>0.3?R0(i):0,L);col[j*4+1]=Gc(i);col[j*4+2]=Bc(i);return mapa[i]=j;};
 for(let t=0;t<I.length;t+=3){const T=[I[t],I[t+1],I[t+2]];if(T.every(i=>hd[i]+w(i,K.nk)/sf>0.5)&&!(ent?T.some(i=>Gc(i)>0.75&&Bc(i)>0.75):T.some(i=>R0(i)>0.25&&hd[i]<0.3)))continue;if(!ent&&kind!=='obrero'&&kind!=='esclavo'&&T.every(i=>Math.abs(x[i])<0.2&&y[i]>nk.y-0.16)&&(MODE==='roma'||T.every(i=>R0(i)<0.25)))continue;   /* restos del cuello y del escote del modelo */if(ropa){if(T.some(i=>tela[i]))continue;if(!T.every(i=>arm[i]>0.35||hd[i]>0.25||w(i,K.up)/sf>0.5&&y[i]>nk.y-0.2||w(i,K.sh)/sf>0.5&&(Bc(i)<0.75||y[i]<0.13)||corta&&y[i]<y0+0.16&&arm[i]<0.1&&Bc(i)<0.75))continue;}ix.push(...T.map(toma));}
 yield;
 let hayM=false;if(ropa){const R=[],W=[],cx=[],cz=[];
  for(let a=0;a<=NY;a++){const yy=y0+(y1-y0)*a/NY,dy=(y1-y0)/NY;let L=[];for(let q=1.3;L.length<16&&q<16;q*=1.5)L=cw.filter(i=>Math.abs(y[i]-yy)<dy*q);
   let X0=9,X1=-9,Z0=9,Z1=-9;for(const i of L){X0=Math.min(X0,x[i]);X1=Math.max(X1,x[i]);Z0=Math.min(Z0,z[i]);Z1=Math.max(Z1,z[i]);}cx.push((X0+X1)/2);cz.push((Z0+Z1)/2);
   const r=[],ww=[];for(let b=0;b<NA;b++){const an=b/NA*TAU,ca=Math.cos(an),sa=Math.sin(an);let m=0,mi=-1;for(const i of L){const dx=x[i]-cx[a],dz=z[i]-cz[a],q=dx*ca+dz*sa,p=Math.abs(-dx*sa+dz*ca);if(q>m&&p<0.09){m=q;mi=i;}}r.push(mi<0?NaN:m);const d=new Float32Array(nb);if(mi>=0)for(let k=0;k<4;k++)d[SI.array[mi*SI.itemSize+k]]+=SW.array[mi*SW.itemSize+k];ww.push(d);}
   for(let b=0;b<NA;b++)if(isNaN(r[b]))for(let k=1;k<=NA/2;k++){const j=!isNaN(r[(b+k)%NA])?(b+k)%NA:!isNaN(r[(b-k+NA)%NA])?(b-k+NA)%NA:-1;if(j>=0){r[b]=r[j];ww[b]=ww[j];break;}}R.push(r.map(q=>isNaN(q)?0.15:q));W.push(ww);yield;}
  const vec=[[0,0,2],[0,1,1],[0,-1,1],[1,0,1],[-1,0,1]];
  for(let it=lejos?1:4;it--;){const O=R.map(q=>q.slice());for(let a=0;a<=NY;a++)for(let b=0;b<NA;b++){let s=0,k=0;for(const[u,v,g]of vec){const q=O[a+u];if(q){s+=q[(b+v+NA)%NA]*g;k+=g;}}R[a][b]=s/k;}}
  for(const A of[cx,cz])for(let it=0;it<3;it++){const O=A.slice();for(let a=1;a<NY;a++)A[a]=(O[a-1]+2*O[a]+O[a+1])/4;}
  {const no=ks(['upperarmL','forearmL','handL','upperarmR','forearmR','handR','clavicleL','clavicleR','chest','footL','footR']);for(let a=0;a<=NY*0.55;a++)for(let b=0;b<NA;b++){const d=W[a][b];let s=0;for(let j=0;j<nb;j++){if(no[j])d[j]=0;s+=d[j];}if(s<0.05)d[id.hips]+=1;else for(let j=0;j<nb;j++)d[j]/=s;}}
  for(let it=lejos?3:9;it--;){const O=W.map(q=>q.slice());for(let a=0;a<=NY;a++)for(let b=0;b<NA;b++){const d=new Float32Array(nb);let k=0;for(const[u,v,g]of vec){const q=O[a+u];if(q){const e=q[(b+v+NA)%NA];for(let j=0;j<nb;j++)d[j]+=e[j]*g;k+=g;}}for(let j=0;j<nb;j++)d[j]/=k;W[a][b]=d;}yield;}
  {const lo=Math.round(NY*0.12);for(let a=0;a<lo;a++)for(let b=0;b<NA;b++)R[a][b]=Math.max(R[a][b],R[lo][b]);}   // el bajo cae a plomo
  // el manto: qué hombro cubre y hasta dónde baja, medido en la figura; el borde es una línea limpia (el sombreador corta en 0,75)
  const man=cw.filter(i=>R0(i)>0.25&&R0(i)<0.75);let mL=0,mB=0,mC=y0+(y1-y0)*0.6;hayM=man.length>30&&man.length<cw.length*0.97;
  if(hayM){const sup=man.filter(i=>y[i]>y0+(y1-y0)*0.8),mx=sup.length>3?sup.reduce((s,i)=>s+x[i],0)/sup.length:0;mL=Math.abs(mx)>0.02?Math.sign(mx):0;const q=man.map(i=>y[i]).sort((a,b)=>a-b);mB=q[Math.floor(q.length*0.04)];}
  if(toga){hayM=true;mL=1;mB=y0-1;}   // la toga: del hombro izquierdo a los pies; en el modelo va sin marcar
  else if(!hayM&&kind==='anciano'){hayM=true;mL=1;mB=y0+0.13;}
  const cint=hayM?-1:(J('hips').y+0.13-y0)/(y1-y0);if(cint>0)for(let a=0;a<=NY;a++){const k=1-0.13*Math.exp(-(((a/NY-cint)/0.07)**2));for(let b=0;b<NA;b++)R[a][b]*=k;}
  const campo=(px,yy)=>{if(!hayM)return 1;const up=mL?mC+(px*mL+0.10)*1.45:mC+0.02,d=Math.min(yy-mB,up-yy);return 0.75-Math.max(-0.24,Math.min(0.24,d*3));};
  const o=pos.length/3;for(let a=0;a<=NY+2;a++)for(let b=0;b<=NA;b++){const q=Math.min(a,NY),bb=b%NA,an=b/NA*TAU,k=a>NY?(a===NY+1?0.80:0.5):1,h=a/NY,rr=(R[q][bb]+0.012)*k,yy=a>NY?y1+(a-NY)*0.02:y0+(y1-y0)*h,px=cx[q]*k+Math.cos(an)*rr;
    const L=[];const w0=W[q][bb];for(let j=0;j<nb;j++)if(w0[j]>0)L.push([j,w0[j]]);L.sort((u,v)=>v[1]-u[1]);V(px,yy,cz[q]+Math.sin(an)*rr,2+an/TAU*0.99,a>NY?(a===NY+1?0.955:1):Math.min(0.955,h),campo(px,yy),L.slice(0,4));col[col.length-2]=Math.max(0,cint);}
  for(let a=0;a<NY+2;a++)for(let b=0;b<NA;b++){const p=o+a*(NA+1)+b,q=p+NA+1;ix.push(p,q,p+1,p+1,q,q+1);}
  yield;
  // mangas cortas, solo si la figura las lleva
  const N=lejos?6:10;for(const l of['L','R']){const ub=ks(['upperarm'+l]);let c=0,t=0;for(let i=0;i<n;i++)if(w(i,ub)/sf>0.5){t++;if(tela[i])c++;}if(c<(lejos?5:14))continue;
   const A=J('upperarm'+l),B=A.clone().lerp(J('forearm'+l),0.72),d=B.clone().sub(A),Ln=d.length();d.normalize();const u=new THREE.Vector3(0,0,1).cross(d).normalize(),v=d.clone().cross(u),s=[],M=lejos?2:3;
   for(let a=0;a<=M;a++){const t=a/M,r=a===0?0.041:0.074+0.014*t,p0=A.clone().addScaledVector(d,Ln*(a===0?-0.12:t));for(let b=0;b<=N;b++){const an=b/N*TAU,p=p0.clone().addScaledVector(u,Math.cos(an)*r).addScaledVector(v,Math.sin(an)*r);s.push(V(p.x,p.y,p.z,3+b/N*0.99,t,1,[[id['upperarm'+l],a?1:0.6],[id['clavicle'+l],a?0:0.4]]));}}
   for(let a=0;a<M;a++)for(let b=0;b<N;b++){const p=s[a*(N+1)+b],q=s[(a+1)*(N+1)+b];ix.push(p,q,p+1,p+1,q,q+1);}}}
 // hombros lisos de quien los lleva al aire (exomis): tapan el hueco entre el brazo y la tela
 if(kind==='obrero'||kind==='esclavo')for(const l of['L','R']){const A=J('upperarm'+l),q=new THREE.SphereGeometry(1,lejos?7:14,lejos?5:10),p=q.attributes.position,s0=pos.length/3,cx=A.x*0.80;for(let i=0;i<p.count;i++)V(cx+p.getX(i)*0.090,A.y-0.012+p.getY(i)*0.066,A.z+p.getZ(i)*0.068,11,0,0,[[id['upperarm'+l],0.45],[id['clavicle'+l],0.55]]);for(const i of q.index.array)ix.push(i+s0);q.dispose();}
 let nb9=0;for(let i=0;i<n;i++)if(hd[i]>0.6&&Gc(i)<0.75&&z[i]>0.04&&y[i]<hy0+(hy1-hy0)*0.2)nb9++;
 const {ey,my,cy}=fsnTesta({V,ix,col,pos,lejos,ent,hy0,HH:(hy1-hy0)*HY,ks0:HS/1.28,cz:nk.z+0.018*HS/1.28,fem:pvFemale(kind),viejo:kind==='anciano'||kind==='senex',gorro:kind==='obrero',flavia:kind==='romana',bar:nb9>3,lar:kind==='anciano'?0.030:0.016,N0:J('neck'),
  H:[[id.head,1]],hu:k=>k<=1?[[id.chest,1-k],[id.neck,k]]:[[id.neck,2-k],[id.head,k-1]]});
 yield;
 const F=new THREE.BufferGeometry();F.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));F.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));F.setAttribute('color',new THREE.Float32BufferAttribute(col,4));F.setAttribute('skinIndex',new THREE.BufferAttribute(new Uint16Array(si),4));F.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));F.setIndex(ix);
 yield;fsnNorm(F,pos,uv,ix);
 F.boundingSphere=G.boundingSphere?G.boundingSphere.clone():new THREE.Sphere(new THREE.Vector3(0,0.9,0),1.3);F.userData.fs={hy0,ey,my,cy,HY,ny:nk.y,nz:nk.z,hayM,ent,y0:+y0.toFixed(2),src:L0,uv:!!L0.userData.p10uv};return F;}
// la hecha, si está y sigue valiendo (el atlas común de 346 cambia las coordenadas de textura: se rehace)
function fsnGeo(kind,lejos){const E=FSN.geo[kind],l=BP1.low[kind];if(!E||!E[0]||!E[1])return null;const u=E[0].userData.fs;if(l&&(u.src!==l||u.uv!==!!l.userData.p10uv)){FSN.geo[kind]=null;for(const g of E)g.dispose();return null;}return lejos?E[1]:E[0];}
function fsnObra(){if(!fsnOn()||typeof BP1==='undefined')return;const t0=performance.now();
 if(!FSN.job){for(const k in BP1.low){if(BP1.tpl[k]&&BP1.low[k]&&!fsnGeo(k)){FSN.job={k,E:[],it:fsnHaz(k,0),ms:0};break;}}if(!FSN.job)return;}
 const Jb=FSN.job;try{while(performance.now()-t0<2){const r=Jb.it.next();if(!r.done)continue;Jb.E.push(r.value);if(Jb.E.length===2){FSN.geo[Jb.k]=Jb.E;FSN.ms[Jb.k]=+(Jb.ms+performance.now()-t0).toFixed(1);FSN.job=null;break;}Jb.it=fsnHaz(Jb.k,1);}Jb.ms+=performance.now()-t0;}catch(e){FSN.err=String(e&&e.message||e).slice(0,160);FSN.job=null;console.warn('figuras sencillas',Jb.k,e);}}
gfHook('536_figuras_sencillas',fsnObra);
// ---------- material: luz de tres pasos, colores planos y pliegues pintados
const FSN_V1='{float v1=fract(uV*7.3),v2=fract(uV*13.7),q=uv.x;vfV=uV;vfP=position;vfB=vec2(uBk,uTalk*(0.5+0.5*sin(uTT*15.0)));\n'+
 'if(q>9.5&&q<10.5&&uV>=1.0){vec3 dd=normalize(position-vec3(0.0,uF.w,0.02));transformed-=vec3(dd.x,dd.y*1.2,dd.z)*uv.y;}\n'+   // afeitado: la barba se recoge
 'if(position.y>uF.x&&(q<1.5||q>9.5)){float k=smoothstep(uF.x,uF.x+0.06,position.y);transformed.x*=1.0+(v1-0.5)*0.13*k;transformed.y+=(position.y-uF.x)*(v2-0.5)*0.10;}\n'+
 'if(q>1.99&&q<3.0){float k=(1.0-uv.y)*(1.0-uv.y)*0.02*(0.4+uWS);transformed.x+=sin(uWT*1.9+position.y*4.0+position.z*3.0)*k;transformed.z+=cos(uWT*1.5+position.y*3.0)*k*0.6;}}\n';
// la cara pintada. e: metros desde la línea de los ojos, en la medida de una cabeza sin casco
const FSN_G='float fsB(float d){return 1.0-smoothstep(-0.7,0.7,d/max(fwidth(d),1e-5));}\n'+
 'vec3 fsPelo(vec3 h){float l=dot(h,vec3(.3,.59,.11));h*=min(1.0,0.27/max(l,.001));float a=atan(vfP.x,vfP.z-0.02);return h*(0.95+0.07*sin(a*15.0+sin(vfP.y*60.0+vfV*40.0)*0.9));}\n'+   // las canas, grises: en blanco eran papel
 'vec3 fsCara(vec3 s,vec3 h,vec4 col){float v1=fract(vfV*7.3),v2=fract(vfV*13.7),v3=fract(vfV*29.1),hl=dot(h,vec3(.3,.59,.11));vec2 e=(vfP.xy-vec2(0.0,uF.y))/(uEnt>0.5?0.875:1.0);float x=abs(e.x),fr=step(0.05,vfP.z),pe=fsB(0.5-col.g),ba=vfV<1.0?fsB(0.5-col.b):0.0;\n'+
 ' float px=max(length(dFdx(vfP.xy)),length(dFdy(vfP.xy))),lj=smoothstep(.0018,.0065,px);\n'+   // lj: la cara, pequeña en la pantalla: trazos más gruesos y sin brillo, que si no se los come el pincel
 ' vec3 c=s,tz=mix(h,vec3(.06,.035,.022),.45)*0.75;if(hl>.28)tz=vec3(.13,.11,.095);\n'+
 ' c=mix(c,s*vec3(1.06,.70,.62),.42*fr*(1.0-smoothstep(.006,.030,length((e-vec2(sign(e.x)*.060,-.040))*vec2(1.0,1.25)))));\n'+   // mejillas
 ' c=mix(c,s*vec3(.80,.60,.52),.75*fr*fsB(length((e-vec2(0.0,-.055))*vec2(1.0,2.6))-.0125));\n'+   // sombra de la nariz
 ' if(hl>.28){float a=abs(e.y+.030+9.0*(x-.040)*(x-.040)*-1.0);c=mix(c,s*vec3(.78,.62,.55),.7*fr*fsB(a-.0016)*step(abs(x-.040),.018));}\n'+   // ojeras de la edad
 ' vec3 bc=fsPelo(h)*0.92;c=mix(c,bc,ba);\n'+
 // la boca: una línea con su curva; al hablar se abre
 ' float mw=.0155+.010*v1,cu=(v3-.25)*9.0,mx=e.x,my0=-.078+cu*mx*mx,op=.0105*vfB.y;if(ba>.5)my0+=.002;float la2=sqrt(max(0.0,1.0-mx*mx/(mw*mw)));\n'+
 ' float bo=max(abs(e.y-my0+op*.5)-(.0017+.0012*la2+op*la2+.0022*lj),x-mw);c=mix(c,ba>.5?vec3(.50,.17,.12):vec3(.36,.10,.075),fr*fsB(bo));if(vfB.y<.1)c=mix(c,s*vec3(.95,.60,.52),.55*fr*fsB(max(abs(e.y-my0+.0062)-.0030*la2,x-mw*.62)));\n'+
 // los ojos: óvalo oscuro con su brillo y el párpado de arriba; al parpadear queda la línea
 ' float ex=.0385+(v2-.5)*.008,eh=(.0165+.005*v3)*(1.0-vfB.x),ew=(.0115+.002*v3)*(1.0+.30*lj);eh*=1.0+.22*lj;vec2 q=vec2(x-ex,e.y);float oj=(length(q/vec2(ew,max(eh,.0022)))-1.0)*ew;c=mix(c,vec3(.020,.012,.010),fr*fsB(oj));\n'+
 ' if(vfB.x<.5)c=mix(c,vec3(.95,.92,.84),(1.0-smoothstep(.15,.6,lj))*fr*fsB(length((e-vec2(sign(e.x)*ex+.0035,.0062))/vec2(1.0,1.2))-.0036));\n'+
 ' float py=eh*.92+.0035-22.0*q.x*q.x-e.y;c=mix(c,vec3(.10,.05,.035),.85*fr*fsB(max(abs(py)-.0013,abs(q.x-.001)-ew*1.25)));\n'+
 ' if(uPz>1.5){float kq=clamp((q.x-ew*.7)/.024,0.0,1.0);c=mix(c,vec3(.030,.020,.018),fr*fsB(length(vec2(q.x-ew*.7-kq*.024,e.y+.0015-.004*kq))-.0024*(1.0-.55*kq)));float ab=(length(q/vec2(ew+.0022,max(eh,.0022)+.0022))-1.0)*ew;c=mix(c,vec3(.030,.020,.018),fr*fsB(abs(ab)-.0012));}\n'+   // kohl, en Egipto
 // las cejas, más gruesas hacia dentro
 ' float cx=(x-ex)/.019,cj=e.y-(.0345+uExp.x+.004*v1+((v1-.45)*.20+uExp.y)*(x-ex)-.0030*cx*cx);c=mix(c,tz,fr*fsB(max(abs(cj)-.0034*(1.0+.7*lj)*(1.0-.35*cx),abs(cx)*.019-.0185)));\n'+
 ' c=mix(c,fsPelo(h),pe);return c;}\n';
const FSN_F1='{float q=vUv.x;vec3 c;if(q<1.5){vec3 tx=texture2D(map,vUv,uEnt>0.5?1.0:3.0).rgb;float l=dot(tx,vec3(.3,.59,.11));\n'+
 'if(vColor.b<0.75||vColor.g<0.75)c=uS;else c=uEnt>0.5?tx*(vColor.r>0.75?uB:(vColor.r>0.25?uA:vec3(1.0)))*0.85:(vColor.r>0.25?(vColor.r>0.75?uB:uA)*(0.7+0.5*l):mix(tx,vec3(l),.3)*0.8);}\n'+
 'else if(q<4.5){bool manga=q>=3.0,ma=vColor.r<0.75;c=ma?uA:uB;float an=(q-2.0)*6.3467,h=vUv.y,s=manga?0.0:cos(an*7.0+(ma?1.7:0.0)+0.55*sin(an*2.0+h*5.0)+h*(ma?2.4:0.5)),a0=smoothstep(.62,.15,h);\n'+
 'c*=1.0-0.2*smoothstep(1.0-0.42*a0,1.05-0.42*a0,s)*step(.02,a0);if(vColor.r<0.749&&vColor.r>0.705)c=uA*0.62;if(!manga&&!ma&&(h<0.028||h>0.982))c=vColor.b>0.05&&vColor.b<0.95?uA:uB*0.72;if(manga&&h>0.86)c=uB*0.72;\n'+
 'if(!manga&&vColor.b>0.05&&vColor.b<0.95&&abs(h-vColor.b)<0.017)c=mix(uA,uH,.4)*0.8;}\n'+
 'else if(q<10.5){c=fsCara(uS,uH,vColor);if(uCin>0.5){float b=abs(vColor.g-0.80-0.05*vfP.z);c=mix(c,uB*0.8,fsB((b-0.055)*0.12));}}else if(q<11.5)c=uS;else if(q<12.5)c=mix(vec3(.46,.34,.21),vec3(.62,.52,.37),fract(vfV*13.7))*(vUv.y<0.47?0.72:1.0);else c=fsPelo(uH);\n'+
 'diffuseColor.rgb=uPz>0.5?c:mix(mix(c,vec3(dot(c,vec3(.3,.59,.11))),uEnt>0.5?.12:.36),vec3(.42,.38,.32),uEnt>0.5?0.0:.07);if(uFade<0.999){float h8=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(0.0671,0.00584))));if(h8>uFade)discard;}}\n';
function fsnGr(){if(!FSN.gr){FSN.gr=new THREE.DataTexture(new Uint8Array([104,104,112,255,160,160,162,255,190,188,184,255]),3,1,THREE.RGBAFormat);FSN.gr.magFilter=FSN.gr.minFilter=THREE.NearestFilter;FSN.gr.generateMipmaps=false;FSN.gr.needsUpdate=true;}return FSN.gr;}
function fsnMat(kind,G){fsnGr();
 const f=G.userData.fs,m=new THREE.MeshToonMaterial({map:bp1Mesh(BP1.tpl[kind].scene).userData.atlas,skinning:true,vertexColors:true,side:THREE.DoubleSide});m.gradientMap=FSN.gr;const u=m.userData={fs:1};FSN.mats++;
 for(const k of['uA','uB','uH','uS'])u[k]={value:new THREE.Color(1,1,1)};u.uF={value:new THREE.Vector4(f.hy0,f.ey,f.my,f.cy)};u.uEnt={value:f.ent?1:0};u.uCin={value:kind==='mujer'||kind==='anciana'?1:0};for(const k of['uV','uBk','uTalk'])u[k]={value:0};u.uFade={value:1};u.uPz={value:0};u.uExp={value:new THREE.Vector2(0,0)};
 m.onBeforeCompile=function(sh){const u=this.userData;for(const k of['uA','uB','uH','uS','uF','uEnt','uCin','uPz','uExp','uV','uBk','uTalk','uFade'])sh.uniforms[k]=u[k];sh.uniforms.uTT=PVV.t;sh.uniforms.uWT=WIND.u;sh.uniforms.uWS=WIND.s;
  sh.vertexShader='uniform float uV;uniform vec4 uF;uniform float uBk;uniform float uTalk;uniform float uTT;uniform float uWT;uniform float uWS;varying float vfV;varying vec3 vfP;varying vec2 vfB;\n'+sh.vertexShader.replace('#include <skinning_vertex>',FSN_V1+'#include <skinning_vertex>');
  sh.fragmentShader='uniform vec3 uA;uniform vec3 uB;uniform vec3 uH;uniform vec3 uS;uniform vec4 uF;uniform float uEnt;uniform float uFade;uniform float uCin;uniform float uPz;uniform vec2 uExp;varying float vfV;varying vec3 vfP;varying vec2 vfB;\n'+FSN_G+sh.fragmentShader.replace('#include <map_fragment>','').replace('#include <color_fragment>',FSN_F1);};
 m.customProgramCacheKey=()=>'fs3';return m;}
// los colores de la persona, sacados de los suyos de siempre; lana sin teñir para quien no los tiene
const FSN_LANA=['#e4dac4','#d3bf9c','#b98d5e','#8f6f52','#cfc8b4','#c2a988'],_fsnC=new THREE.Color();
function fsnCol(me,m,o,kind,f){const u=o.userData,M=m.userData,sd=me.userData.fsnS||(me.userData.fsnS=p9Rnd(me.uuid)),w=(v,k,d)=>v&&!(v.r===1&&v.g===1&&v.b===1)?_fsnC.setRGB(v.r/k,v.g/k,v.b/k).convertSRGBToLinear():d?_fsnC.set(d).convertSRGBToLinear():null;
 const A=u.uA&&u.uA.value,B=u.uB&&u.uB.value,l1=FSN_LANA[Math.floor(sd*FSN_LANA.length)],toga=kind==='togado'||kind==='senex',fem=pvFemale(kind);
 if(f.ent){M.uA.value.copy(A);M.uB.value.copy(B);}
 else if(f.hayM){M.uA.value.copy(w(A,1.25,toga?'#ebe4d2':l1));M.uB.value.copy(w(B,1.08,'#e6dcc6'));if(toga)M.uB.value.multiplyScalar(0.72);}
 else{const b=w(B,1.08,null)||w(A,1.25,l1);M.uB.value.copy(b);if(w(A,1.25,null)&&w(B,1.08,null))M.uA.value.copy(w(A,1.25,null)).multiplyScalar(0.7);else M.uA.value.copy(M.uB.value).multiplyScalar(0.55);const c9=u.uC9&&u.uC9.value;if(c9&&c9.w>0)M.uA.value.setRGB(c9.x,c9.y,c9.z).convertSRGBToLinear();}
 const h9=u.uH9&&u.uH9.value;M.uH.value.copy(u.uH.value).convertSRGBToLinear();if(h9&&h9.w>0)M.uH.value.lerp(_fsnC.setRGB(h9.x,h9.y,h9.z).convertSRGBToLinear(),h9.w);
 const S=u.uS.value,s9=u.uS9&&u.uS9.value,sol=u.uD9?1-0.22*u.uD9.value.x:1;_fsnC.set(fem?'#deb698':'#cfa07c').convertSRGBToLinear().multiplyScalar(0.88);M.uS.value.setRGB(Math.min(0.85,_fsnC.r*S.x*(s9?s9.x:1)*sol),Math.min(0.8,_fsnC.g*S.y*(s9?s9.y:1)*sol),Math.min(0.75,_fsnC.b*S.z*(s9?s9.z:1)*sol));
 M.uV.value=sd*0.98+(u.uF9&&u.uF9.value.z===1?1:0);}
// lo que lleva en la cabeza (sombrero, saco del pelo, corona) crece con ella
function fsnCabeza(me,f,on){const h=me.userData.fsnH||(me.userData.fsnH=me.skeleton.bones.find(b=>b.name==='head'));if(!h||h.children.length===0)return;const by=f.hy0-f.ny,k=f.ent?1.12:FSN.HS;
 for(const c of h.children){if(c.isBone)continue;const u=c.userData;if(on){if(u.fs0)continue;u.fs0=[c.position.clone(),c.scale.clone()];c.position.set(c.position.x*k,by+(c.position.y-by)*f.HY,c.position.z*k);if(u.p8!=='hidria')c.scale.multiplyScalar(k);}else{if(!u.fs0)continue;c.position.copy(u.fs0[0]);c.scale.copy(u.fs0[1]);u.fs0=null;}if(!c.matrixAutoUpdate)c.updateMatrix();}}
{const f=bp1Make;bp1Make=function(kind){const g=f.apply(this,arguments);if(g&&g.userData.bp1)g.userData.bp1.me.userData.fsnK=kind;return g;};}
// (v587) ¿puede verse? Solo a esas se les cambia el traje en cada imagen (las de la espalda no se dibujan). Con 4 m de margen por sus sombras.
const _fvF=new THREE.Frustum(),_fvM=new THREE.Matrix4(),_fvS=new THREE.Sphere();
function fsnVista(){camera.updateMatrixWorld();_fvF.setFromProjectionMatrix(_fvM.multiplyMatrices(camera.projectionMatrix,_fvM.copy(camera.matrixWorld).invert()));}
// El sitio es el de la persona, no el de su malla: si estaba escondida, el de la malla aún es el de antes (389). Y las figuras grandes, a su tamaño.
function fsnSeVe(o,y){let g=null;for(let p=o;p&&p!==scene;p=p.parent){if(!p.visible)return false;if(!g&&(p.userData.legs!==undefined||p.userData.bp!==undefined))g=p;}
 const e=(g||o).matrixWorld.elements,k=Math.max(1,Math.hypot(e[4],e[5],e[6]));_fvS.center.set(e[12],e[13]+y*k,e[14]);_fvS.radius=(sun.castShadow&&renderer.shadowMap.enabled?6:2.6)*k;return _fvF.intersectsSphere(_fvS);}
function fsnPon(){fsnVista();const now=performance.now(),nueva=now>FSN.t;if(nueva){FSN.t=now+300;FSN.L=pmMeshes().filter(m=>m.userData.fsnK);}let n=0;
 for(const me of FSN.L){if(!fsnSeVe(me,0.9))continue;const u=me.userData,nv=u.fsnCt!==FSN.t,G=fsnGeo(u.fsnK,me.geometry.userData.pmMid);if(!G)continue;const f=G.userData.fs,o=me.material;let m=u.fsnM;if(!m)m=u.fsnM=fsnMat(u.fsnK,G);
  u.fsnCt=FSN.t;if(u.fsnO!==o||nv&&u.fsnQ!==o.userData.uS9){u.fsnO=o;u.fsnQ=o.userData.uS9;fsnCol(me,m,o,u.fsnK,f);}if(o.map&&m.map!==o.map)m.map=o.map;if(nv)fsnCabeza(me,f,true);
  const M=m.userData,O=o.userData;M.uFade.value=O.uFade?O.uFade.value:1;M.uTalk.value=O.uTalk?O.uTalk.value:0;M.uExp.value.x=O.uExpr?O.uExpr.value.x*0.006:0;{const s=(now/1000+u.fsnS*37)%(3.2+u.fsnS*2.5);M.uBk.value=s<0.13?0.92:0;}
  if(nv||!u.fsnCs){const L=u.fsnCs=[];for(const b of me.skeleton.bones)for(const c of b.children)if(!c.isBone)c.traverse(q=>{if(q.isMesh&&!q.isSkinnedMesh&&q.material&&!Array.isArray(q.material))L.push(q);});}
  {const w=u.fsnCm=[];for(const q of u.fsnCs){let t;if(q.userData.p8==='rizos'){t=u.fsnRz||(u.fsnRz=new THREE.MeshToonMaterial({gradientMap:fsnGr()}));t.color.copy(M.uH.value);}else t=cszTono(q.material);if(t){w.push(q,q.material);q.material=t;}}}
  u.fsnG=me.geometry;u.fsnMo=o;me.geometry=G;me.material=m;n++;}
 return FSN.n=n;}
function fsnQuita(){for(const me of FSN.L){const u=me.userData;if(!u.fsnG)continue;me.geometry=u.fsnG;me.material=u.fsnMo;u.fsnG=u.fsnMo=null;if(u.fsnCm){for(let i=0;i<u.fsnCm.length;i+=2)u.fsnCm[i].material=u.fsnCm[i+1];u.fsnCm=null;}}}
// al dejar la acuarela: lo de la cabeza vuelve a su sitio
function fsnFin(){FSN.act=false;for(const me of pmMeshes()){const E=FSN.geo[me.userData.fsnK];if(E&&E[0])fsnCabeza(me,E[0].userData.fs,false);}}
{const R=renderer.render;renderer.render=function(sc,cam){if(sc!==scene||cam!==camera||FSN.act2)return R.apply(this,arguments);const on=fsnOn();if(!on){if(FSN.act)try{fsnFin();}catch(e){}return R.apply(this,arguments);}
 FSN.act2=FSN.act=true;try{try{fsnPon();}catch(e){FSN.err=String(e&&e.message||e).slice(0,160);console.warn('figuras sencillas',e);}return R.apply(this,arguments);}finally{fsnQuita();FSN.act2=false;}};}
// ---------- el ajuste
function fsnAjuste(){FSN.on=!FSN.on;FSN.err=null;try{localStorage.setItem('nostos-figuras',FSN.on?'sencillas':'detalle');}catch(e){}}
{const g0=gmRight;gmRight=function(d){const r=g0.apply(this,arguments);try{if(GM.page!=='ajustes'||!EAQ.ok)return r;const a=d.querySelector('[data-eaq="1"]');if(!a||d.querySelector('[data-fs]'))return r;
  const b=document.createElement('button');b.className='wide';b.setAttribute('data-fs','1');b.innerHTML='<span class="t">'+(FSN.on?'Personas en la acuarela: dibujo sencillo':'Personas en la acuarela: con todo detalle')+'</span>';b.onclick=()=>{fsnAjuste();gmRender();};a.parentNode.insertBefore(b,a.nextSibling);}catch(e){console.warn('figuras menú',e);}return r;};}
function fsnReport(){return 'Figuras sencillas: '+(fsnOn()?FSN.n+' personas · tipos hechos '+Object.keys(FSN.geo).length+' '+JSON.stringify(FSN.ms)+' ms · materiales '+FSN.mats:'apagadas')+(FSN.err?' · error: '+FSN.err:'');}
