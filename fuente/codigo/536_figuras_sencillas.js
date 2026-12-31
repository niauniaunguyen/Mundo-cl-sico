// ============================================================ FIGURAS SENCILLAS PARA LA ACUARELA (31/12)
// Con el estilo acuarela (515), las personas de Blender (269) se dibujan con menos detalle y formas de cuento: la cabeza algo mayor, la ropa como una
// envolvente lisa de su propia silueta con pocos pliegues anchos, y la cara dibujada (ojos, cejas, boca). Todo sale de la malla aligerada de cada tipo
// (mismo esqueleto, mismos pesos), así que andan, hablan y se apoyan igual. El cambio se hace solo mientras se dibuja la imagen: el resto del juego
// (niveles de detalle, atlas, miradas) sigue viendo la figura de siempre, y al volver al dibujo normal no queda nada que deshacer.
//  · los colores son los de cada persona (ropa, piel, pelo; 345), y su cara varía con un número propio (ancho, ojos, cejas, boca, afeitado);
//  · 370 (gente en la gráfica) y 357 (media distancia) usan la misma figura, con otra versión de ~1.000 triángulos para lejos;
//  · hoplita y legionario conservan su malla (casco, coraza): solo cambian la luz y el tamaño de la cabeza.
// Ajustes › «Personas en la acuarela». ?fs=0 (o ?nuevo=0) lo apaga. Prefijo fsn, objeto FSN.
const FSN={geo:{},on:!/[?&](fs|nuevo)=0/.test(location.search),L:[],t:0,n:0,mats:0,err:null,ent:{hoplita:1,legionario:1},HS:1.28,ms:{},act:false,job:null};
try{if(localStorage.getItem('nostos-figuras')==='detalle')FSN.on=false;}catch(e){}
function fsnOn(){return FSN.on&&!FSN.err&&typeof EAQ!=='undefined'&&EAQ.on;}
// ---------- geometría (una por tipo y nivel; en trozos: cada «yield» deja seguir a la imagen)
function*fsnHaz(kind,lejos){const me=bp1Mesh(BP1.tpl[kind].scene),S=me.skeleton,nm=S.bones.map(b=>b.name),L0=BP1.low[kind],G=lejos?(pmDec(L0)||L0):L0,nb=nm.length,ent=!!FSN.ent[kind],toga=kind==='togado'||kind==='senex';
 const Pa=G.attributes.position,SI=G.attributes.skinIndex,SW=G.attributes.skinWeight,C0=G.attributes.color,UV=G.attributes.uv,I=G.index.array,n=Pa.count,cs=C0.array instanceof Uint8Array?255:C0.array instanceof Uint16Array?65535:1;
 const id=nm.reduce((o,k,i)=>(o[k]=i,o),{}),ks=L=>{const u=new Uint8Array(nb);for(const k of L)if(id[k]!==undefined)u[id[k]]=1;return u;},w=(i,u)=>{let s=0;for(let k=0;k<4;k++)if(u[SI.array[i*SI.itemSize+k]])s+=SW.array[i*SW.itemSize+k];return s;};
 const sf=SW.array instanceof Float32Array?1:SW.array instanceof Uint8Array?255:65535;
 const x=new Float32Array(n),y=new Float32Array(n),z=new Float32Array(n);for(let i=0;i<n;i++){x[i]=Pa.getX(i);y[i]=Pa.getY(i);z[i]=Pa.getZ(i);}
 const R0=i=>C0.getX(i)/cs,Gc=i=>C0.getY(i)/cs,Bc=i=>C0.getZ(i)/cs;let tinta=false;for(let i=0;i<n&&!tinta;i++)tinta=R0(i)>0.25;
 const K={arm:ks(['upperarmL','forearmL','handL','upperarmR','forearmR','handR']),ext:ks(['head','neck','footL','footR','handL','handR']),hd:ks(['head']),up:ks(['neck','chest','clavicleL','clavicleR']),sh:ks(['shinL','shinR','footL','footR'])};
 const tela=new Uint8Array(n),arm=new Float32Array(n),hd=new Float32Array(n);for(let i=0;i<n;i++){arm[i]=w(i,K.arm)/sf;hd[i]=w(i,K.hd)/sf;tela[i]=!ent&&hd[i]<0.3&&(tinta&&!toga?R0(i)>0.25:Bc(i)>0.75&&Gc(i)>0.75&&w(i,K.ext)/sf<0.3)?1:0;}
 const J=k=>new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().copy(S.boneInverses[id[k]]).invert());
 const pos=[],uv=[],col=[],si=[],sw=[],ix=[];const V=(px,py,pz,u,v,r,L)=>{pos.push(px,py,pz);uv.push(u,v);col.push(r,1,1,1);let t=0;for(let k=0;k<4;k++)t+=(L[k]||[0,0])[1];for(let k=0;k<4;k++){const q=L[k]||[0,0];si.push(q[0]);sw.push(q[1]/(t||1));}return pos.length/3-1;};
 const NA=lejos?14:28,NY=lejos?8:16,HS=ent?1.12:FSN.HS,HY=1+(HS-1)*0.9,nk=J('head');let hy0=9,hy1=-9;for(let i=0;i<n;i++)if(hd[i]>0.9){hy0=Math.min(hy0,y[i]);hy1=Math.max(hy1,y[i]);}
 yield;
 // la ropa que hay: de dónde a dónde llega
 let cw=[];for(let i=0;i<n;i++)if(tela[i]&&arm[i]<0.3&&hd[i]<0.05)cw.push(i);let ys=cw.map(i=>y[i]).sort((a,b)=>a-b);
 for(let k=1;k<ys.length&&ys[k-1]<0.4;k++)if(ys[k]-ys[k-1]>0.12){const c=ys[k]-0.01;cw=cw.filter(i=>y[i]>=c);ys=ys.slice(k);k=0;}   // lo del pie (correas) no es la túnica
 const ropa=!ent&&cw.length>30,y0=ropa?Math.max(ys[Math.floor(ys.length*0.01)],0.105):0,y1=ropa?Math.min(ys[ys.length-1],J('upperarmL').y+0.055):1,corta=ropa&&y0>0.3;
 // lo que se queda: cabeza (mayor), cuello, brazos, pantorrillas y pies
 const mapa=new Int32Array(n).fill(-1),toma=i=>{if(mapa[i]>=0)return mapa[i];const h=hd[i],k=1+(HS-1)*h,L=[];for(let q=0;q<4;q++)L.push([SI.array[i*SI.itemSize+q],SW.array[i*SW.itemSize+q]]);
   const j=V(x[i]*k,h>0?hy0+(y[i]-hy0)*(1+(HY-1)*h):y[i],nk.z+(z[i]-nk.z)*k,UV.getX(i),UV.getY(i),ent||h>0.3?R0(i):0,L);col[j*4+1]=Gc(i);col[j*4+2]=Bc(i);return mapa[i]=j;};
 for(let t=0;t<I.length;t+=3){const T=[I[t],I[t+1],I[t+2]];if(ropa){if(T.some(i=>tela[i]))continue;if(!T.every(i=>arm[i]>0.35||hd[i]>0.25||w(i,K.up)/sf>0.5&&y[i]>nk.y-0.2||w(i,K.sh)/sf>0.5&&(Bc(i)<0.75||y[i]<0.13)||corta&&y[i]<y0+0.16&&arm[i]<0.1&&Bc(i)<0.75))continue;}ix.push(...T.map(toma));}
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
 // la cara, en la misma malla
 const HH=(hy1-hy0)*HY,ey=hy0+HH*0.47,my=ey-0.083;if(!lejos&&!ent){const fr=(px,py)=>{let m=-9;for(let i=0;i<n;i++){const j=mapa[i];if(j<0||hd[i]<0.8)continue;if(Math.abs(pos[j*3]-px)<0.024&&Math.abs(pos[j*3+1]-py)<0.03)m=Math.max(m,pos[j*3+2]);}return m;};
  const ov=(px,py,dz,a,b,c,cod,rz)=>{const g=new THREE.SphereGeometry(1,8,6),q=g.attributes.position,s=pos.length/3,zz=fr(px,py)+dz,cr=Math.cos(rz||0),sr=Math.sin(rz||0);for(let i=0;i<q.count;i++){const u=q.getX(i)*a,v=q.getY(i)*b;V(px+u*cr-v*sr,py+u*sr+v*cr,zz+q.getZ(i)*c,cod,0,0,[[id.head,1]]);}for(const i of g.index.array)ix.push(i+s);g.dispose();};
  for(const s of[-1,1]){ov(s*0.047,ey,-0.002,0.0115,0.019,0.008,5);ov(s*0.047+0.004,ey+0.007,0.006,0.0036,0.0046,0.003,6);ov(s*0.05,ey+0.041,0,0.021,0.0048,0.007,7,-s*0.12);}ov(0,my,0.002,0.021,0.0046,0.006,8);}
 yield;
 const F=new THREE.BufferGeometry();F.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));F.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));F.setAttribute('color',new THREE.Float32BufferAttribute(col,4));F.setAttribute('skinIndex',new THREE.BufferAttribute(new Uint16Array(si),4));F.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));F.setIndex(ix);
 // normales lisas también en las costuras
 {const N=pos.length/3,key=new Map(),jd=new Int32Array(N),q=new Float32Array(N*3),A=[];for(let i=0;i<N;i++){const k=Math.round(pos[i*3]*1000)+','+Math.round(pos[i*3+1]*1000)+','+Math.round(pos[i*3+2]*1000)+(uv[i*2]>=2?'t':'');let j=key.get(k);if(j===undefined){j=A.length;key.set(k,j);A.push(new THREE.Vector3());}jd[i]=j;}
  yield;const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();for(let t=0;t<ix.length;t+=3){a.fromArray(pos,ix[t]*3);b.fromArray(pos,ix[t+1]*3).sub(a);c.fromArray(pos,ix[t+2]*3).sub(a);b.cross(c);for(let k=0;k<3;k++)A[jd[ix[t+k]]].add(b);}for(const v of A)v.normalize();for(let i=0;i<N;i++)A[jd[i]].toArray(q,i*3);F.setAttribute('normal',new THREE.BufferAttribute(q,3));}
 F.boundingSphere=G.boundingSphere?G.boundingSphere.clone():new THREE.Sphere(new THREE.Vector3(0,0.9,0),1.3);F.userData.fs={hy0,ey,my,HY,ny:nk.y,nz:nk.z,hayM,ent,y0:+y0.toFixed(2),src:L0,uv:!!L0.userData.p10uv};return F;}
// la hecha, si está y sigue valiendo (el atlas común de 346 cambia las coordenadas de textura: se rehace)
function fsnGeo(kind,lejos){const E=FSN.geo[kind],l=BP1.low[kind];if(!E||!E[0]||!E[1])return null;const u=E[0].userData.fs;if(l&&(u.src!==l||u.uv!==!!l.userData.p10uv)){FSN.geo[kind]=null;for(const g of E)g.dispose();return null;}return lejos?E[1]:E[0];}
function fsnObra(){if(!fsnOn()||typeof BP1==='undefined')return;const t0=performance.now();
 if(!FSN.job){for(const k in BP1.low){if(BP1.tpl[k]&&BP1.low[k]&&!fsnGeo(k)){FSN.job={k,E:[],it:fsnHaz(k,0),ms:0};break;}}if(!FSN.job)return;}
 const Jb=FSN.job;try{while(performance.now()-t0<2){const r=Jb.it.next();if(!r.done)continue;Jb.E.push(r.value);if(Jb.E.length===2){FSN.geo[Jb.k]=Jb.E;FSN.ms[Jb.k]=+(Jb.ms+performance.now()-t0).toFixed(1);FSN.job=null;break;}Jb.it=fsnHaz(Jb.k,1);}Jb.ms+=performance.now()-t0;}catch(e){FSN.err=String(e&&e.message||e).slice(0,160);FSN.job=null;console.warn('figuras sencillas',Jb.k,e);}}
gfHook('536_figuras_sencillas',fsnObra);
// ---------- material: luz de tres pasos, colores planos y pliegues pintados
const FSN_V1='{float v1=fract(uV*7.3),v2=fract(uV*13.7),v3=fract(uV*29.1),q=uv.x;vfV=uV;vfP=position;\n'+
 'if(q>4.5){if(q<6.5){transformed.y=uF.y+(transformed.y-uF.y)*(0.82+0.36*v3)*(1.0-uBk);transformed.x+=sign(position.x)*(v2-0.5)*0.012;}\n'+
 'else if(q<7.5)transformed.y+=(v3-0.5)*0.012+(abs(position.x)-0.05)*(v1-0.4)*0.45;else{transformed.x*=0.75+0.6*v1;transformed.y=uF.z+(transformed.y-uF.z)*(1.0+uTalk*(2.2+2.2*sin(uTT*15.0)));}}\n'+
 'if(position.y>uF.x&&(q<1.5||q>4.5)){float k=smoothstep(uF.x,uF.x+0.06,position.y);transformed.x*=1.0+(v1-0.5)*0.13*k;transformed.y+=(position.y-uF.x)*(v2-0.5)*0.10;}\n'+
 'if(q>1.99&&q<3.0){float k=(1.0-uv.y)*(1.0-uv.y)*0.02*(0.4+uWS);transformed.x+=sin(uWT*1.9+position.y*4.0+position.z*3.0)*k;transformed.z+=cos(uWT*1.5+position.y*3.0)*k*0.6;}}\n';
const FSN_F1='{float q=vUv.x;vec3 c;if(q<1.5){vec3 tx=texture2D(map,vUv,uEnt>0.5?1.0:3.0).rgb;float l=dot(tx,vec3(.3,.59,.11));bool barba=vfV>=1.0&&vfP.y<uF.y-0.012&&vfP.z>uF.w+0.01;\n'+
 'if(vColor.g<0.75&&!barba)c=uH*(0.85+0.5*l);else if(vColor.b<0.75||vColor.g<0.75)c=uS;else c=uEnt>0.5?tx*(vColor.r>0.75?uB:(vColor.r>0.25?uA:vec3(1.0)))*0.85:(vColor.r>0.25?(vColor.r>0.75?uB:uA)*(0.7+0.5*l):mix(tx,vec3(l),.3)*0.8);}\n'+
 'else if(q<4.5){bool manga=q>=3.0,ma=vColor.r<0.75;c=ma?uA:uB;float an=(q-2.0)*6.3467,h=vUv.y,s=manga?0.0:cos(an*7.0+(ma?1.7:0.0)+0.55*sin(an*2.0+h*5.0)+h*(ma?2.4:0.5)),a0=smoothstep(.62,.15,h);\n'+
 'c*=1.0-0.2*smoothstep(1.0-0.42*a0,1.05-0.42*a0,s)*step(.02,a0);if(vColor.r<0.749&&vColor.r>0.705)c=uA*0.62;if(!manga&&!ma&&(h<0.028||h>0.982))c=vColor.b>0.05&&vColor.b<0.95?uA:uB*0.72;if(manga&&h>0.86)c=uB*0.72;\n'+
 'if(!manga&&vColor.b>0.05&&vColor.b<0.95&&abs(h-vColor.b)<0.017)c=mix(uA,uH,.4)*0.8;}\n'+
 'else if(q<5.5)c=vec3(.022,.012,.008);else if(q<6.5)c=vec3(.95,.9,.8);else if(q<7.5)c=uH*0.6;else c=vec3(.33,.09,.065);\n'+
 'diffuseColor.rgb=mix(mix(c,vec3(dot(c,vec3(.3,.59,.11))),uEnt>0.5?.12:.36),vec3(.42,.38,.32),uEnt>0.5?0.0:.07);if(uFade<0.999){float h8=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(0.0671,0.00584))));if(h8>uFade)discard;}}\n';
function fsnMat(kind,G){if(!FSN.gr){FSN.gr=new THREE.DataTexture(new Uint8Array([104,104,112,255,160,160,162,255,190,188,184,255]),3,1,THREE.RGBAFormat);FSN.gr.magFilter=FSN.gr.minFilter=THREE.NearestFilter;FSN.gr.generateMipmaps=false;FSN.gr.needsUpdate=true;}
 const f=G.userData.fs,m=new THREE.MeshToonMaterial({map:bp1Mesh(BP1.tpl[kind].scene).userData.atlas,skinning:true,vertexColors:true,side:THREE.DoubleSide});m.gradientMap=FSN.gr;const u=m.userData={fs:1};FSN.mats++;
 for(const k of['uA','uB','uH','uS'])u[k]={value:new THREE.Color(1,1,1)};u.uF={value:new THREE.Vector4(f.hy0,f.ey,f.my,f.nz)};u.uEnt={value:f.ent?1:0};for(const k of['uV','uBk','uTalk'])u[k]={value:0};u.uFade={value:1};
 m.onBeforeCompile=function(sh){const u=this.userData;for(const k of['uA','uB','uH','uS','uF','uEnt','uV','uBk','uTalk','uFade'])sh.uniforms[k]=u[k];sh.uniforms.uTT=PVV.t;sh.uniforms.uWT=WIND.u;sh.uniforms.uWS=WIND.s;
  sh.vertexShader='uniform float uV;uniform vec4 uF;uniform float uBk;uniform float uTalk;uniform float uTT;uniform float uWT;uniform float uWS;varying float vfV;varying vec3 vfP;\n'+sh.vertexShader.replace('#include <skinning_vertex>',FSN_V1+'#include <skinning_vertex>');
  sh.fragmentShader='uniform vec3 uA;uniform vec3 uB;uniform vec3 uH;uniform vec3 uS;uniform vec4 uF;uniform float uEnt;uniform float uFade;varying float vfV;varying vec3 vfP;\n'+sh.fragmentShader.replace('#include <map_fragment>','').replace('#include <color_fragment>',FSN_F1);};
 m.customProgramCacheKey=()=>'fs1';return m;}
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
function fsnPon(){const now=performance.now(),nueva=now>FSN.t;if(nueva){FSN.t=now+300;FSN.L=pmMeshes().filter(m=>m.userData.fsnK);}let n=0;
 for(const me of FSN.L){const u=me.userData,G=fsnGeo(u.fsnK,me.geometry.userData.pmMid);if(!G)continue;const f=G.userData.fs,o=me.material;let m=u.fsnM;if(!m)m=u.fsnM=fsnMat(u.fsnK,G);
  if(u.fsnO!==o||nueva&&u.fsnQ!==o.userData.uS9){u.fsnO=o;u.fsnQ=o.userData.uS9;fsnCol(me,m,o,u.fsnK,f);}if(o.map&&m.map!==o.map)m.map=o.map;if(nueva)fsnCabeza(me,f,true);
  const M=m.userData,O=o.userData;M.uFade.value=O.uFade?O.uFade.value:1;M.uTalk.value=O.uTalk?O.uTalk.value:0;{const s=(now/1000+u.fsnS*37)%(3.2+u.fsnS*2.5);M.uBk.value=s<0.13?0.92:0;}
  u.fsnG=me.geometry;u.fsnMo=o;me.geometry=G;me.material=m;n++;}
 return FSN.n=n;}
function fsnQuita(){for(const me of FSN.L){const u=me.userData;if(!u.fsnG)continue;me.geometry=u.fsnG;me.material=u.fsnMo;u.fsnG=u.fsnMo=null;}}
// al dejar la acuarela: lo de la cabeza vuelve a su sitio
function fsnFin(){FSN.act=false;for(const me of pmMeshes()){const E=FSN.geo[me.userData.fsnK];if(E&&E[0])fsnCabeza(me,E[0].userData.fs,false);}}
{const R=renderer.render;renderer.render=function(sc,cam){if(sc!==scene||cam!==camera||FSN.act2)return R.apply(this,arguments);const on=fsnOn();if(!on){if(FSN.act)try{fsnFin();}catch(e){}return R.apply(this,arguments);}
 FSN.act2=FSN.act=true;try{try{fsnPon();}catch(e){FSN.err=String(e&&e.message||e).slice(0,160);console.warn('figuras sencillas',e);}return R.apply(this,arguments);}finally{fsnQuita();FSN.act2=false;}};}
// ---------- el ajuste
function fsnAjuste(){FSN.on=!FSN.on;FSN.err=null;try{localStorage.setItem('nostos-figuras',FSN.on?'sencillas':'detalle');}catch(e){}}
{const g0=gmRight;gmRight=function(d){const r=g0.apply(this,arguments);try{if(GM.page!=='ajustes'||!EAQ.ok)return r;const a=d.querySelector('[data-eaq="1"]');if(!a||d.querySelector('[data-fs]'))return r;
  const b=document.createElement('button');b.className='wide';b.setAttribute('data-fs','1');b.innerHTML='<span class="t">'+(FSN.on?'Personas en la acuarela: dibujo sencillo':'Personas en la acuarela: con todo detalle')+'</span>';b.onclick=()=>{fsnAjuste();gmRender();};a.parentNode.insertBefore(b,a.nextSibling);}catch(e){console.warn('figuras menú',e);}return r;};}
function fsnReport(){return 'Figuras sencillas: '+(fsnOn()?FSN.n+' personas · tipos hechos '+Object.keys(FSN.geo).length+' '+JSON.stringify(FSN.ms)+' ms · materiales '+FSN.mats:'apagadas')+(FSN.err?' · error: '+FSN.err:'');}
