// PROTOTIPO (31/12): todavía no está en el juego. Las funciones suponen las del juego (269: BP1, bp1Mesh, bpClone; THREE; TAU)
// FIGURAS SENCILLAS: cabeza, brazos y pies de la figura de Blender; la ropa, una envolvente lisa de su silueta; la cara, dibujada. Una malla, una llamada
const FS={geo:{},v:0};
function fsGeo(kind){if(FS.geo[kind])return FS.geo[kind];const me=bp1Mesh(BP1.tpl[kind].scene),S=me.skeleton,nm=S.bones.map(b=>b.name),G=BP1.low[kind],nb=nm.length;
 const Pa=G.attributes.position,SI=G.attributes.skinIndex,SW=G.attributes.skinWeight,C0=G.attributes.color,UV=G.attributes.uv,I=G.index.array,n=Pa.count,cs=C0.array instanceof Uint8Array?255:C0.array instanceof Uint16Array?65535:1;
 const id=nm.reduce((o,k,i)=>(o[k]=i,o),{}),bw=(i,b)=>{let s=0;for(let k=0;k<4;k++)if(SI.array[i*SI.itemSize+k]===b)s+=SW.array[i*SW.itemSize+k];return s;},w=(i,L)=>{let s=0;for(const k of L)s+=bw(i,id[k]);return s;};
 const x=new Float32Array(n),y=new Float32Array(n),z=new Float32Array(n);for(let i=0;i<n;i++){x[i]=Pa.getX(i);y[i]=Pa.getY(i);z[i]=Pa.getZ(i);}
 const R0=i=>C0.getX(i)/cs,Gc=i=>C0.getY(i)/cs,Bc=i=>C0.getZ(i)/cs;let tinta=false;for(let i=0;i<n&&!tinta;i++)tinta=R0(i)>0.25;
 const ARM=['upperarmL','forearmL','handL','upperarmR','forearmR','handR'],EXT=['head','neck','footL','footR','handL','handR'];
 const tela=new Uint8Array(n),arm=new Float32Array(n),hd=new Float32Array(n);for(let i=0;i<n;i++){arm[i]=w(i,ARM);hd[i]=w(i,['head']);tela[i]=hd[i]<0.3&&(tinta?R0(i)>0.25:Bc(i)>0.75&&Gc(i)>0.75&&w(i,EXT)<0.3)?1:0;}
 const J=k=>new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().copy(S.boneInverses[id[k]]).invert());
 const pos=[],uv=[],col=[],si=[],sw=[],ix=[];const V=(px,py,pz,u,v,r,L)=>{pos.push(px,py,pz);uv.push(u,v);col.push(r,1,1,1);let t=0;for(let k=0;k<4;k++)t+=(L[k]||[0,0])[1];for(let k=0;k<4;k++){const q=L[k]||[0,0];si.push(q[0]);sw.push(q[1]/(t||1));}return pos.length/3-1;};
 // --- lo que se queda: cabeza (más grande), cuello, brazos, pantorrillas y pies
 const HS=1.3,nk=J('head');let hy0=9,hy1=-9;for(let i=0;i<n;i++)if(hd[i]>0.9){hy0=Math.min(hy0,y[i]);hy1=Math.max(hy1,y[i]);}
 const mapa=new Int32Array(n).fill(-1),toma=i=>{if(mapa[i]>=0)return mapa[i];const h=hd[i],k=1+(HS-1)*h,L=[];for(let q=0;q<4;q++)L.push([SI.array[i*SI.itemSize+q],SW.array[i*SW.itemSize+q]]);
   const j=V(x[i]*k,h>0?hy0+(y[i]-hy0)*(1+(HS-1)*0.9*h):y[i],nk.z+(z[i]-nk.z)*k,UV.getX(i),UV.getY(i),0,L);col[j*4+1]=Gc(i);col[j*4+2]=Bc(i);return mapa[i]=j;};
 const cw=[];for(let i=0;i<n;i++)if(tela[i]&&arm[i]<0.3&&hd[i]<0.05)cw.push(i);const ys=cw.map(i=>y[i]).sort((a,b)=>a-b),y0=Math.max(ys[Math.floor(ys.length*0.01)],0.105),y1=Math.min(ys[ys.length-1],J('upperarmL').y+0.055);
 const corta=y0>0.3;for(let t=0;t<I.length;t+=3){const T=[I[t],I[t+1],I[t+2]];if(T.some(i=>tela[i]))continue;const ok=T.every(i=>arm[i]>0.35||hd[i]>0.25||w(i,['neck','chest','clavicleL','clavicleR'])>0.5&&y[i]>nk.y-0.2||w(i,['shinL','shinR','footL','footR'])>0.5||corta&&y[i]<y0+0.16&&arm[i]<0.1);if(ok)ix.push(...T.map(toma));}
 // --- la ropa
 const NA=32,NY=18;
 const R=[],W=[],cx=[],cz=[];for(let a=0;a<=NY;a++){const yy=y0+(y1-y0)*a/NY,dy=(y1-y0)/NY;let L=[];for(let q=1.3;L.length<16&&q<16;q*=1.5)L=cw.filter(i=>Math.abs(y[i]-yy)<dy*q);
   let X0=9,X1=-9,Z0=9,Z1=-9;for(const i of L){X0=Math.min(X0,x[i]);X1=Math.max(X1,x[i]);Z0=Math.min(Z0,z[i]);Z1=Math.max(Z1,z[i]);}cx.push((X0+X1)/2);cz.push((Z0+Z1)/2);
   const r=[],ww=[];for(let b=0;b<NA;b++){const an=b/NA*TAU,ca=Math.cos(an),sa=Math.sin(an);let m=0,mi=-1;for(const i of L){const dx=x[i]-cx[a],dz=z[i]-cz[a],q=dx*ca+dz*sa,p=Math.abs(-dx*sa+dz*ca);if(q>m&&p<0.09){m=q;mi=i;}}r.push(mi<0?NaN:m);const d=new Float32Array(nb);if(mi>=0)for(let k=0;k<4;k++)d[SI.array[mi*SI.itemSize+k]]+=SW.array[mi*SW.itemSize+k];ww.push(d);}
   for(let b=0;b<NA;b++)if(isNaN(r[b]))for(let k=1;k<=NA/2;k++){const j=!isNaN(r[(b+k)%NA])?(b+k)%NA:!isNaN(r[(b-k+NA)%NA])?(b-k+NA)%NA:-1;if(j>=0){r[b]=r[j];ww[b]=ww[j];break;}}R.push(r);W.push(ww);}
 const liso=(A,it,f)=>{for(;it--;){const O=A.map(q=>q.slice());for(let a=0;a<=NY;a++)for(let b=0;b<NA;b++)A[a][b]=f(O,a,b);}},vec=[[0,0,2],[0,1,1],[0,-1,1],[1,0,1],[-1,0,1]];
 const med=(O,a,b)=>{let s=0,k=0;for(const[u,v,g]of vec){const q=O[a+u];if(q){s+=q[(b+v+NA)%NA]*g;k+=g;}}return s/k;};liso(R,4,med);
 for(const A of[cx,cz])for(let it=0;it<3;it++){const O=A.slice();for(let a=1;a<NY;a++)A[a]=(O[a-1]+2*O[a]+O[a+1])/4;}
 liso(W,5,(O,a,b)=>{const d=new Float32Array(nb);let k=0;for(const[u,v,g]of vec){const q=O[a+u];if(q){const e=q[(b+v+NA)%NA];for(let j=0;j<nb;j++)d[j]+=e[j]*g;k+=g;}}for(let j=0;j<nb;j++)d[j]/=k;return d;});
 // el bajo cae a plomo: por debajo de la pantorrilla no se estrecha
 {const lo=Math.round(NY*0.12);for(let a=0;a<lo;a++)for(let b=0;b<NA;b++)R[a][b]=Math.max(R[a][b],R[lo][b]);}
 // el manto: qué hombro cubre y hasta dónde baja, medido en la figura de ahora; el borde es una línea limpia (el sombreador corta en 0,75)
 const man=cw.filter(i=>R0(i)>0.25&&R0(i)<0.75);let mL=0,mB=0,mC=0;if(man.length>30){const sup=man.filter(i=>y[i]>y0+(y1-y0)*0.8);mL=sup.length>3&&Math.abs(sup.reduce((s,i)=>s+x[i],0)/sup.length)>0.02?Math.sign(sup.reduce((s,i)=>s+x[i],0)):0;const q=man.map(i=>y[i]).sort((a,b)=>a-b);mB=q[Math.floor(q.length*0.04)];mC=y0+(y1-y0)*0.6;}
 const hayM=man.length>30||kind==='anciano';if(kind==='anciano'&&man.length<=30){mL=1;mB=y0+0.13;mC=y0+(y1-y0)*0.6;}
 const cint=hayM?-1:(J('hips').y+0.13-y0)/(y1-y0);if(cint>0)for(let a=0;a<=NY;a++){const k=1-0.13*Math.exp(-(((a/NY-cint)/0.07)**2));for(let b=0;b<NA;b++)R[a][b]*=k;}
 const campo=(px,yy)=>{if(!hayM)return 1;const up=mL?mC+(px*mL+0.10)*1.45:mC+0.02,d=Math.min(yy-mB,up-yy);return 0.75-Math.max(-0.24,Math.min(0.24,d*3));};
 const top=[];for(let a=0;a<=NY+2;a++)for(let b=0;b<=NA;b++){const q=Math.min(a,NY),bb=b%NA,an=b/NA*TAU,k=a>NY?(a===NY+1?0.80:0.5):1,h=a/NY,rr=(R[q][bb]+0.012)*k,yy=a>NY?y1+(a-NY)*0.02:y0+(y1-y0)*h,px=cx[q]*k+Math.cos(an)*rr;
   const L=[...W[q][bb]].map((v,i)=>[i,v]).sort((u,v)=>v[1]-u[1]).slice(0,4);V(px,yy,cz[q]+Math.sin(an)*rr,2+an/TAU,Math.min(1,h),campo(px,yy),L);col[col.length-2]=Math.max(0,cint);if(!a&&!b)top.push(pos.length/3-1);}
 const o=top[0];for(let a=0;a<NY+2;a++)for(let b=0;b<NA;b++){const p=o+a*(NA+1)+b,q=p+NA+1;ix.push(p,q,p+1,p+1,q,q+1);}
 // --- mangas cortas, solo si la figura de ahora las lleva
 const tubo=(A,B,r0,r1,bone,b2,rr)=>{const d=B.clone().sub(A),L=d.length();d.normalize();const u=new THREE.Vector3(0,0,1).cross(d).normalize(),v=d.clone().cross(u),N=10,s=[];for(let a=0;a<=3;a++){const t=a/3,r=a===0?r0*0.55:r0+(r1-r0)*t,c=A.clone().addScaledVector(d,L*(a===0?-0.12:t));for(let b=0;b<=N;b++){const an=b/N*TAU,p=c.clone().addScaledVector(u,Math.cos(an)*r).addScaledVector(v,Math.sin(an)*r);s.push(V(p.x,p.y,p.z,3+b/N,t,rr,[[bone,a?1:0.6],[b2,a?0:0.4]]));}}
   for(let a=0;a<3;a++)for(let b=0;b<N;b++){const p=s[a*(N+1)+b],q=s[(a+1)*(N+1)+b];ix.push(p,q,p+1,p+1,q,q+1);}};
 for(const l of['L','R']){let c=0;for(let i=0;i<n;i++)if(tela[i]&&bw(i,id['upperarm'+l])>0.5)c++;if(c<14)continue;const A=J('upperarm'+l),B=J('forearm'+l);tubo(A,A.clone().lerp(B,0.72),0.074,0.088,id['upperarm'+l],id['clavicle'+l],1);}
 // --- la cara: ojos, brillo, cejas y boca en la misma malla
 {const HH=(hy1-hy0)*(1+(HS-1)*0.9),K=pos.length/3,hb=id.head,fr=(px,py)=>{let m=-9;for(let i=0;i<n;i++){const j=mapa[i];if(j<0||hd[i]<0.8)continue;if(Math.abs(pos[j*3]-px)<0.024&&Math.abs(pos[j*3+1]-py)<0.03)m=Math.max(m,pos[j*3+2]);}return m;};
  const ov=(px,py,dz,a,b,c,cod,rz)=>{const g=new THREE.SphereGeometry(1,8,6),q=g.attributes.position,s=pos.length/3,zz=fr(px,py)+dz,cr=Math.cos(rz||0),sr=Math.sin(rz||0);for(let i=0;i<q.count;i++){const u=q.getX(i)*a,v=q.getY(i)*b;V(px+u*cr-v*sr,py+u*sr+v*cr,zz+q.getZ(i)*c,cod,0,0,[[hb,1]]);}for(const i of g.index.array)ix.push(i+s);};
  const ey=hy0+HH*0.47;for(const s of[-1,1]){ov(s*0.047,ey,-0.002,0.0115,0.019,0.008,5);ov(s*0.047+0.004,ey+0.007,0.006,0.0036,0.0046,0.003,6);ov(s*0.05,ey+0.041,0,0.021,0.0048,0.007,7,-s*0.12);}ov(0,ey-0.083,0.002,0.021,0.0046,0.006,8);}
 const F=new THREE.BufferGeometry();F.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));F.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));F.setAttribute('color',new THREE.Float32BufferAttribute(col,4));F.setAttribute('skinIndex',new THREE.BufferAttribute(new Uint16Array(si),4));F.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));F.setIndex(ix);
 // normales lisas también en las costuras
 {const N=pos.length/3,key=new Map(),jd=new Int32Array(N),A=[];for(let i=0;i<N;i++){const k=pos[i*3].toFixed(3)+','+pos[i*3+1].toFixed(3)+','+pos[i*3+2].toFixed(3)+(uv[i*2]>=2?'t':'');let j=key.get(k);if(j===undefined){j=A.length;key.set(k,j);A.push(new THREE.Vector3());}jd[i]=j;}
  const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();for(let t=0;t<ix.length;t+=3){a.fromArray(pos,ix[t]*3);b.fromArray(pos,ix[t+1]*3).sub(a);c.fromArray(pos,ix[t+2]*3).sub(a);b.cross(c);for(let k=0;k<3;k++)A[jd[ix[t+k]]].add(b);}const q=new Float32Array(N*3);for(let i=0;i<N;i++)A[jd[i]].clone().normalize().toArray(q,i*3);F.setAttribute('normal',new THREE.BufferAttribute(q,3));}
 F.computeBoundingSphere();return FS.geo[kind]=F;}
function fsMat(kind,c){if(!FS.gr){FS.gr=new THREE.DataTexture(new Uint8Array([104,104,112,255,160,160,162,255,190,188,184,255]),3,1,THREE.RGBAFormat);FS.gr.magFilter=FS.gr.minFilter=THREE.NearestFilter;FS.gr.needsUpdate=true;}
 const m=new THREE.MeshToonMaterial({map:bp1Mesh(BP1.tpl[kind].scene).userData.atlas,skinning:true,vertexColors:true,side:THREE.DoubleSide});m.gradientMap=FS.gr;
 const L=(h,k)=>new THREE.Color(h).multiplyScalar(k||1).convertSRGBToLinear(),U={uA:{value:L(c.himation||'#b06a52')},uB:{value:L(c.chiton||'#e6dcc6',0.95)},uH:{value:L(c.hair||'#4a3526')},uP:{value:L(c.piel||'#cfa07c')}};
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);sh.fragmentShader='uniform vec3 uA,uB,uH,uP;\n'+sh.fragmentShader.replace('#include <map_fragment>','vec4 tx=texture2D(map,vUv,3.0);').replace('#include <color_fragment>',`{float q=vUv.x;vec3 c;
  if(q<1.5){float l=dot(tx.rgb,vec3(.3,.59,.11));c=vColor.g<0.75?uH*(0.85+0.5*l):(vColor.b<0.75?uP:mix(tx.rgb,vec3(l),.3));}
  else if(q<4.5){bool manga=q>=3.0;float r=vColor.r;bool ma=r<0.75;c=ma?uA:uB;
    float an=(q-2.0)*6.2832,h=vUv.y,s=manga?0.0:cos(an*7.0+(ma?1.7:0.0)+0.55*sin(an*2.0+h*5.0)+h*(ma?2.4:0.5));   // pliegues pintados: pocos y anchos, se cierran hacia la cintura
    float an0=smoothstep(.62,.15,h);c*=1.0-0.2*smoothstep(1.0-0.42*an0,1.0-0.42*an0+0.05,s)*step(.02,an0);
    float bd=abs(r-0.75);if(r<0.749&&bd<0.045)c=uA*0.62;if(!manga&&!ma&&h<0.028)c=uB*0.72;if(manga&&h>0.86)c=uB*0.72;if(!manga&&!ma&&h>0.965)c=uB*0.72;if(!manga&&vColor.b>0.05&&abs(h-vColor.b)<0.017)c=mix(uA,uH,.35)*0.8;}
  else if(q<5.5)c=vec3(.022,.012,.008);else if(q<6.5)c=vec3(.95,.9,.8);else if(q<7.5)c=uH*0.6;else c=vec3(.33,.09,.065);
  c=mix(c,vec3(dot(c,vec3(.3,.59,.11))),.16);diffuseColor.rgb=c;}`);};m.customProgramCacheKey=()=>'fs1';return m;}
function fsMake(kind,c,anim,t){const T=BP1.tpl[kind],root=bpClone(T.scene),me=bp1Mesh(root);me.geometry=fsGeo(kind);me.material=fsMat(kind,c);me.frustumCulled=false;me.castShadow=true;const g=new THREE.Group();g.add(root);const mix=new THREE.AnimationMixer(root),a=T.anims.find(q=>q.name.endsWith(anim||'quieto'));if(a)mix.clipAction(a).play();mix.update(t||1);return g;}
