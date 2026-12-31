// ============================================================ PERSONAJES 9: terracota viva (6/12)
// La mayor mejora de las personas hasta ahora, toda en la figura de una malla (269/339): un envoltorio más del mismo material
// (programa «bp1p9», uno para todos) y, para cada persona, una copia con sus propios uniformes (no hay programa nuevo por persona).
//
// CARAS. 20 caras nuevas, hechas de cero (no son retoques de las 40 de 224): cada una es un campo de desplazamiento 3D alrededor
// de la cabeza (modelos/caras_nuevas.bin, 33×29×23 puntos, 1 cm), sacado de los modelos de MakeHuman (herramientas/blender/caras_nuevas.py)
// y aplicado en el sombreador de vértices antes del esqueleto, con la normal corregida (diferencias finitas). Sirve para todos los
// tipos de figura: el centro de los ojos de cada tipo se mide en su propia malla (punta de la nariz). Además:
//  · barba según la cara y la época: larga (persas, judíos, dacios), solo bigote (britanos: César, BG V 14), afeitada (en la Roma
//    del 80 d.C. los ciudadanos y los soldados se afeitaban: la barba vuelve con Adriano);
//  · arrugas según la edad (frente, patas de gallo, surco de la nariz a la boca), cicatrices (ceja partida, mejilla, quemadura,
//    nariz rota), gesto en reposo (ceño, comisuras), parecido de familia (un niño junto a un adulto saca su cara, más suave);
//  · color de piel y de pelo de cada cara (los de sus fichas en 344), y quien no lleva cara nueva lleva una mezcla suave de otra:
//    ya no hay dos caras iguales.
// ESTILO. «Terracota viva»: las figuras recuerdan a las de Tanagra (s. IV a.C.), pintadas sobre barro: colores de pigmento de la época
// (ocre, almagre, azul egipcio, malaquita, rubia, púrpura, negro de carbón, blanco de plomo), luz en dos o tres escalones como la
// pintura, grano de barro, un perfil oscuro fino (solo de cerca), ojos pintados con iris y brillo, un color propio en el borde de la
// ropa de los personajes con nombre, retratos de diálogo con el mismo acabado y esferas de sueño de figuras rojas (Atenas) o de
// pintura pompeyana (Roma).
// ROPA, en el sombreador (sin geometría nueva): tejido (lana en sarga, lino fino, paño basto), cenefas en los bordes (el borde se
// calcula una vez por tipo en su malla: distancia a lo largo de la superficie), toga praetexta de borde púrpura solo para niños libres,
// ropa mojada con lluvia, desgaste y remiendos por oficio, color comido por el sol, luto (manto oscuro / toga pulla), calzado pintado
// (descalzos, sandalias, calcei, zuecos de esclavo: Catón, Agr. 59) y adornos pequeños (fíbulas, pilos, pétaso, estrígilo y aríbalo,
// bolsa, coronas en fiesta).
// CUERPO Y VIDA: complexión, respiración, balanceo al andar, poses de espera tomadas de las animaciones (solemne, hablar, agachado),
// pares que conversan (se miran y se turnan; gesto de Quintiliano XI 3), niños con aro (trochos) o tabas (astrágalos), lluvia que
// encoge, y una ficha de vida para cada paseante (nombre, oficio, barrio, origen) que recuerda si ya habéis hablado y tus deudas (J9).
const PJ9={tex:{value:null},T:{value:new THREE.Vector4(1,1,0,0)},ok:0,vtf:true,reg:0,err:0,faces:{},E:{},hem:{},talk:0,games:0,hoops:0,acc:{},loading:0,st:{faceN:0,weak:0,kid:0,fam:0,shave:0,scar:0,mourn:0,border:0}};
// azar estable por persona: el hash de 339 con una mezcla final (sin ella, claves que solo cambian en la última letra dan valores casi iguales)
function p9Rnd(s){let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}h^=h>>>16;h=Math.imul(h,0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);h^=h>>>16;return (h>>>0)/4294967296;}
function p9Err(w,e){if(!PJ9.err++)console.warn('p9 '+w,e);}
// ---------------------------------------------------------------- datos de las caras: textura de campo (RGBA, q+128)
// las 40 caras de 224 (hasta ahora solo en las figuras por piezas) entran en la misma textura: su fórmula (fvMove, ojos de aquella
// cabeza en y 1,663 / z 0,078) se evalúa en los puntos de la rejilla al cargar
const P9_OLD=(()=>{const L=[];try{for(const[sx,arr]of[['male',CARAS.h],['female',CARAS.m]])arr.forEach((c,i)=>{L.push({id:'c224_'+sx[0]+i,n:c.n,sx,m:c.m,w:(c.w||2)*0.6,src:'224',sk:c.sk,pelo:c.pelo,barba:c.barba?1:0,nino:0,old:/anciano|anciana/i.test(c.n)?0.9:0.2,P:c.P});});}catch(e){}return L;})();
const P9_ALL=(typeof CN9!=='undefined'?CN9.caras:[]).concat(P9_OLD);
async function p9Old(d,f0){let t0=performance.now();const G=CN9.grid,A=G.amp/127;let k=0;for(let j=0;j<P9_OLD.length;j++){const P=P9_OLD[j].P||{},f=f0+j;
  for(let iy=0;iy<G.ny;iy++){if(performance.now()-t0>4){await new Promise(r=>setTimeout(r,8));t0=performance.now();}for(let iz=0;iz<G.nz;iz++)for(let ix=0;ix<G.nx;ix++){const x=G.x0+ix*G.h,y=1.663+G.y0+iy*G.h,z=0.078+G.z0+iz*G.h,o=fvMove(x,y,z,P);
    const i=((f*G.ny+iy)*G.nz+iz)*G.nx+ix;for(let c=0;c<3;c++){const q=Math.max(-127,Math.min(127,Math.round((o[c]-[x,y,z][c])/A)));d[i*4+c]=q+128;}d[i*4+3]=255;k++;}}}return k;}
function p9Load(){if(PJ9.loading||typeof CN9==='undefined'||typeof bpBytes!=='function')return;PJ9.loading=1;
  try{PJ9.vtf=!!(renderer&&renderer.capabilities&&renderer.capabilities.maxVertexTextures>0);}catch(e){PJ9.vtf=false;}if(!PJ9.vtf)return;
  bpBytes('carasn').then(async buf=>{if(!buf)return;const G=CN9.grid,F0=CN9.caras.length,F=P9_ALL.length,W=G.nx*G.nz,H=G.ny*F,s=new Int8Array(buf);if(s.length<W*G.ny*F0*3)return;const d=new Uint8Array(W*H*4);
    try{PJ9.oldN=await p9Old(d,F0)?P9_OLD.length:0;}catch(e){p9Err('caras 224',e);}
    for(let i=0,n=W*G.ny*F0;i<n;i++){d[i*4]=s[i*3]+128;d[i*4+1]=s[i*3+1]+128;d[i*4+2]=s[i*3+2]+128;d[i*4+3]=255;}
    const t=new THREE.DataTexture(d,W,H,THREE.RGBAFormat,THREE.UnsignedByteType);t.magFilter=t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;t.flipY=false;t.needsUpdate=true;PJ9.tex.value=t;PJ9.ok=1;}).catch(e=>p9Err('carga',e));}
// centro de los ojos de cada tipo: punta de la nariz (piel, en el centro, la más adelantada) menos la distancia nariz-ojos de MakeHuman
function p9Eye(kind,fem){if(PJ9.E[kind])return PJ9.E[kind];let E=null;try{const me=bp1Mesh(BP1.tpl[kind].scene),G=me.geometry,c=G.attributes.color,p=G.attributes.position;let bz=-9,by=0;
  for(let i=0;i<p.count;i++){if(c.getZ(i)<0.75&&c.getY(i)>0.75&&Math.abs(p.getX(i))<0.02&&p.getY(i)>1.3&&p.getZ(i)>bz){bz=p.getZ(i);by=p.getY(i);}}
  const N=CN9.nose[fem?'female':'male'];if(bz>-9)E=new THREE.Vector3(0,by-N[1],bz-N[2]);}catch(e){}
  if(!E){const e=p8Eyes(kind);E=e.L.clone().add(e.R).multiplyScalar(0.5);E.x=0;}return PJ9.E[kind]=E;}
// ---------------------------------------------------------------- borde de la ropa: distancia (por la superficie) al borde de cada pieza
// 0 = lejos del borde (o sin dato: así un atributo que falte no pinta nada); 1 = justo en el borde
function p9Hem(G){if(!G||G.attributes.hem9)return;const t0=performance.now();try{const p=G.attributes.position,c=G.attributes.color,n=p.count,idx=G.index?G.index.array:null;
  const key=new Map(),wid=new Int32Array(n);let nw=0;const tint=[];
  for(let i=0;i<n;i++){const k=Math.round(p.getX(i)*2e4)+','+Math.round(p.getY(i)*2e4)+','+Math.round(p.getZ(i)*2e4);let w=key.get(k);if(w===undefined){w=nw++;key.set(k,w);tint[w]=0;}wid[i]=w;const r=c.getX(i),py=p.getY(i);const tt=r>0.75?2:r>0.25?1:(c.getY(i)>0.9&&c.getZ(i)>0.9&&!(py>1.4&&Math.abs(p.getX(i))<0.07&&p.getZ(i)>0))?3:0;if(tt>tint[w])tint[w]=tt;}
  const X=new Float32Array(nw*3);for(let i=0;i<n;i++){const w=wid[i];X[w*3]=p.getX(i);X[w*3+1]=p.getY(i);X[w*3+2]=p.getZ(i);}
  const E=new Map(),T=idx?idx.length:n;const ek=(a,b)=>a<b?a*1048576+b:b*1048576+a;
  for(let t=0;t<T;t+=3){const v=[wid[idx?idx[t]:t],wid[idx?idx[t+1]:t+1],wid[idx?idx[t+2]:t+2]];for(let k=0;k<3;k++){const a=v[k],b=v[(k+1)%3];if(a===b)continue;const q=ek(a,b);E.set(q,(E.get(q)||0)+1);}}
  const adj=Array.from({length:nw},()=>[]),D=new Float32Array(nw).fill(1e9),heap=[];
  const push=(d,v)=>{heap.push([d,v]);let i=heap.length-1;while(i>0){const j=(i-1)>>1;if(heap[j][0]<=heap[i][0])break;[heap[i],heap[j]]=[heap[j],heap[i]];i=j;}};
  const pop=()=>{const r=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let i=0;for(;;){const a=2*i+1,b=a+1;let m=i;if(a<heap.length&&heap[a][0]<heap[m][0])m=a;if(b<heap.length&&heap[b][0]<heap[m][0])m=b;if(m===i)break;[heap[i],heap[m]]=[heap[m],heap[i]];i=m;}}return r;};
  for(const[q,cnt]of E){const a=Math.floor(q/1048576),b=q%1048576;if(!tint[a]&&!tint[b])continue;
    if(tint[a]&&tint[b]&&tint[a]===tint[b]){const l=Math.hypot(X[a*3]-X[b*3],X[a*3+1]-X[b*3+1],X[a*3+2]-X[b*3+2]);adj[a].push(b,l);adj[b].push(a,l);if(cnt===1){D[a]=0;D[b]=0;}}
    else{if(tint[a])D[a]=0;if(tint[b])D[b]=0;}}
  for(let v=0;v<nw;v++)if(D[v]===0)push(0,v);const LIM=0.09;
  while(heap.length){const[d,v]=pop();if(d>D[v]||d>LIM)continue;const A=adj[v];for(let k=0;k<A.length;k+=2){const u=A[k],nd=d+A[k+1];if(nd<D[u]){D[u]=nd;push(nd,u);}}}
  const h=new Float32Array(n);for(let i=0;i<n;i++){const w=wid[i];h[i]=tint[w]&&D[w]<LIM?1-D[w]/LIM:0;}G.setAttribute('hem9',new THREE.BufferAttribute(h,1));}catch(e){p9Err('borde',e);}
  PJ9.hemMs=(PJ9.hemMs||0)+performance.now()-t0;}
// ---------------------------------------------------------------- pigmentos de la época (los colores de la ropa se acercan a ellos)
const P9_PIG=['#c8a040','#9c3b2e','#c77a7a','#3d5a99','#4f7a4a','#e6dccb','#2b2622','#5a2a4a','#d8cdb5','#6b4a32','#b8714a'].map(h=>new THREE.Color(h));
function p9Pig(c,f){if(!c)return;const r=c.r/f,g=c.g/f,b=c.b/f;let best=null,bd=9;for(const p of P9_PIG){const d=(p.r-r)**2+(p.g-g)**2+(p.b-b)**2;if(d<bd){bd=d;best=p;}}
  if(best&&bd<0.6){c.setRGB((r+(best.r-r)*0.45)*f,(g+(best.g-g)*0.45)*f,(b+(best.b-b)*0.45)*f);}}
// ---------------------------------------------------------------- sombreador
const P9_KEYS=['uF9','uF9E','uS9','uH9','uA9','uR9','uC9','uD9','uE9L','uE9R','uW9','uG9','uKW9L','uKD9L','uKN9L','uKW9R','uKD9R','uKN9R'];
function p9Uni(u,kind){const e=p8Eyes(kind);u.uF9={value:new THREE.Vector4(-1,0,0,0)};u.uF9E={value:new THREE.Vector3(0,1.57,0.08)};u.uS9={value:new THREE.Vector3(1,1,1)};u.uH9={value:new THREE.Vector4(0,0,0,0)};
  u.uA9={value:new THREE.Vector4(0,0,1,0)};u.uR9={value:new THREE.Vector4(0,0,0,0)};u.uC9={value:new THREE.Vector4(0,0,0,0)};u.uD9={value:new THREE.Vector4(0,0,0.3,0)};u.uE9L={value:e.L.clone()};u.uE9R={value:e.R.clone()};
  u.uW9={value:new THREE.Vector4(0,0,0,0)};u.uG9={value:new THREE.Vector4(0,0,0,0)};const Hd=p9Hands(kind);for(const k of['uKW9L','uKD9L','uKN9L','uKW9R','uKD9R','uKN9R'])u[k]={value:Hd[k].clone()};return u;}
// manos de cada tipo en la pose de reposo: muñeca (hueso hand), dirección (antebrazo → mano) y palma (hacia el cuerpo)
const P9_HANDS={};
function p9Hands(kind){if(P9_HANDS[kind])return P9_HANDS[kind];const r={};try{const me=bp1Mesh(BP1.tpl[kind].scene),sk=me.skeleton,M=new THREE.Matrix4(),pos=n=>{const i=sk.bones.findIndex(b=>b.name===n);if(i<0)return null;M.copy(sk.boneInverses[i]).invert();return new THREE.Vector3().setFromMatrixPosition(M);};
  for(const[sd,S]of[['L','L'],['R','R']]){const h=pos('hand'+S),f=pos('forearm'+S);if(!h||!f)throw 0;const D=h.clone().sub(f).normalize(),N=new THREE.Vector3(-Math.sign(h.x),0,0);N.addScaledVector(D,-N.dot(D)).normalize();r['uKW9'+sd]=h;r['uKD9'+sd]=D;r['uKN9'+sd]=N;}}
  catch(e){for(const sd of['L','R']){r['uKW9'+sd]=new THREE.Vector3(0,-9,0);r['uKD9'+sd]=new THREE.Vector3(0,-1,0);r['uKN9'+sd]=new THREE.Vector3(1,0,0);}}return P9_HANDS[kind]=r;}
function p9VS(){const G=CN9.grid,F=P9_ALL.length,f=x=>x.toFixed(4);const W=G.nx*G.nz,H=G.ny*F;
  return 'uniform sampler2D uF9T;uniform vec4 uF9;uniform vec4 uW9;uniform vec4 uG9;uniform vec3 uKW9L;uniform vec3 uKD9L;uniform vec3 uKN9L;uniform vec3 uKW9R;uniform vec3 uKD9R;uniform vec3 uKN9R;'+
  'vec3 rot9(vec3 v,vec3 k,float a){float c=cos(a),s=sin(a);return v*c+cross(k,v)*s+k*dot(k,v)*(1.0-c);}\n'+
  'uniform vec3 uF9E;uniform vec4 uA9;uniform vec4 uR9;varying float vB9;varying float vH9;varying vec3 vN9;varying vec3 vV9;varying float vD9;attribute float hem9;\n'+
  'vec3 f9S(vec3 r){vec3 g=(r-vec3('+f(G.x0)+','+f(G.y0)+','+f(G.z0)+'))/'+f(G.h)+';if(g.x<0.0||g.y<0.0||g.z<0.0||g.x>'+(G.nx-1)+'.0||g.y>'+(G.ny-1)+'.0||g.z>'+(G.nz-1)+'.0)return vec3(0.0);'+
  'float z0=floor(min(g.z,'+(G.nz-2)+'.0));float fz=g.z-z0;float v=(uF9.x*'+G.ny+'.0+g.y+0.5)/'+H+'.0;float u0=(z0*'+G.nx+'.0+g.x+0.5)/'+W+'.0;'+
  'vec3 a=texture2D(uF9T,vec2(u0,v)).rgb;vec3 b=texture2D(uF9T,vec2(u0+'+(G.nx/W).toFixed(7)+',v)).rgb;return (mix(a,b,fz)*255.0-128.0)*'+(G.amp/127).toFixed(7)+';}\n';}
const P9_V1='vec3 d9=vec3(0.0);vB9=0.0;vH9=hem9;\n#if defined(USE_COLOR)\n'+
  'if(uF9.y>0.0&&position.y>uF9E.y-0.22&&abs(position.x)<0.12){vec3 r9=position-uF9E;d9=f9S(r9);'+
    'if(dot(d9,d9)>1e-9){const float hh=0.009;vec3 ax=f9S(r9+vec3(hh,0.0,0.0))-f9S(r9-vec3(hh,0.0,0.0)),ay=f9S(r9+vec3(0.0,hh,0.0))-f9S(r9-vec3(0.0,hh,0.0)),az=f9S(r9+vec3(0.0,0.0,hh))-f9S(r9-vec3(0.0,0.0,hh));'+
    'objectNormal=normalize(objectNormal-vec3(dot(ax,objectNormal),dot(ay,objectNormal),dot(az,objectNormal))*(0.75*uF9.y/(2.0*hh)));}d9*=uF9.y;}\n'+
  'if(uF9.y>=0.0&&position.y>uF9E.y-0.25){float by=position.y-uF9E.y;'+
    'if(color.g<0.75&&!(color.r<0.1&&color.b>0.9)){bool fr=position.z>uF9E.z-0.07;'+
      'if(fr&&by<-0.045){if(uF9.z>0.5&&uF9.z<1.5){d9-=objectNormal*0.017;vB9=1.0;}else if(uF9.z>1.5&&uF9.z<2.5&&by<-0.1){d9.y-=(-0.1-by)*0.9+0.012;d9.z+=(-0.1-by)*0.15;}else if(uF9.z>2.5&&by<-0.088){d9-=objectNormal*0.017;vB9=1.0;}}'+
      'if(uF9.w!=0.0&&by>-0.03)d9+=objectNormal*uF9.w*0.012;}'+
    'if(color.b<0.75&&color.g>0.75&&position.z>uF9E.z-0.01){float ax=abs(position.x);'+
      'if(uA9.w!=0.0&&by>0.008&&by<0.045&&ax>0.008&&ax<0.06)d9.y+=uA9.w*0.004*(1.0-abs(by-0.022)/0.025);'+
      'float dm=by+0.072;if(uR9.x!=0.0&&abs(dm)<0.012&&ax>0.012&&ax<0.042)d9.y+=uR9.x*0.003*clamp((ax-0.012)/0.025,0.0,1.0)*(1.0-abs(dm)/0.012);'+
      'if(uA9.y>2.5&&uA9.y<3.5&&ax<0.02&&by<-0.01&&by>-0.06)d9.x+=0.005*uA9.z*clamp((position.z-uF9E.z-0.01)/0.035,0.0,1.0);}}\n'+
  // dedos: se cierran hacia la palma (el esqueleto no tiene dedos: se giran los vértices de piel de la mano en torno a los nudillos)
  'if(uG9.x+uG9.y>0.0&&color.b<0.75&&color.g>0.75&&position.y<1.25){for(int s9=0;s9<2;s9++){vec3 W=s9==0?uKW9L:uKW9R,D=s9==0?uKD9L:uKD9R,N=s9==0?uKN9L:uKN9R;float cu=s9==0?uG9.x:uG9.y;'+
    'vec3 rl=position-W;float t=dot(rl,D);if(cu>0.0&&t>0.07&&t<0.2&&length(rl-D*t)<0.055){vec3 K=normalize(cross(D,N));vec3 pv=W+D*0.07;float a=cu*1.35*clamp((t-0.07)/0.045,0.0,1.0);'+
    'd9+=rot9(position-pv,K,a)+pv-position;objectNormal=rot9(objectNormal,K,a);}}}\n'+
  // peplo: el apoptygma (el doblez que cae del escote a la cintura) se abulta un poco y su borde ondulado deja una línea de sombra
  'if(uW9.w>0.5&&color.r>0.75&&position.y>1.1&&position.y<1.42&&abs(position.x)<0.22){float hy=1.13+0.007*sin(atan(position.x,position.z)*7.0);d9+=objectNormal*0.009*smoothstep(1.42,1.3,position.y)*step(hy,position.y);if(abs(position.y-hy)<0.008)vB9=2.0;}\n'+
  // la ropa vuela hacia atrás y se balancea al andar (más abajo, más)
  'if(uW9.x>0.0&&position.y<1.05&&(color.r>0.25||(color.r<0.1&&color.g>0.9&&color.b>0.9))){float k=1.05-position.y;d9.z-=uW9.x*0.07*k*k;d9.x+=uW9.y*0.03*uW9.x*k;d9.y+=abs(uW9.z)*0.01*uW9.x*k;}\n'+
  '#endif\n';
const P9_FS='uniform vec4 uT9;uniform vec3 uE9C;uniform vec3 uS9;uniform vec4 uH9;uniform vec4 uA9F;uniform vec4 uR9F;uniform vec4 uC9;uniform vec4 uD9;uniform vec3 uE9L;uniform vec3 uE9R;varying float vB9;varying float vH9;varying vec3 vN9;varying vec3 vV9;varying float vD9;\n'+
  'float h9(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}\n'+
  'float n9(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(mix(h9(i),h9(i+vec3(1,0,0)),f.x),mix(h9(i+vec3(0,1,0)),h9(i+vec3(1,1,0)),f.x),f.y),mix(mix(h9(i+vec3(0,0,1)),h9(i+vec3(1,0,1)),f.x),mix(h9(i+vec3(0,1,1)),h9(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'+
  'float s9(vec2 p,vec2 a,vec2 b){vec2 ab=b-a;float t=clamp(dot(p-a,ab)/dot(ab,ab),0.0,1.0);return length(p-a-ab*t);}\n';
const P9_F1='#if defined(USE_COLOR)\n{float nr9=smoothstep(14.0,6.0,vD9),fn9=smoothstep(3.2,1.6,vD9);bool sk=vColor.b<0.75&&vColor.g>0.75,ey0=vColor.r<0.1&&vColor.g>0.9&&vColor.b>0.9,hr=vColor.g<0.75&&!ey0;vec3 q=vP8-uE9C;float de9=min(length(vP8-uE9L),length(vP8-uE9R));bool ey=ey0&&de9<0.02,cl=vColor.r>0.25||(ey0&&de9>0.03);\n'+
  'if(sk)diffuseColor.rgb*=uS9;\n'+
  'if(hr&&uH9.a>0.0){float l=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11));diffuseColor.rgb=mix(diffuseColor.rgb,uH9.rgb*(0.5+1.1*l),0.8*uH9.a);}\n'+
  'if(vB9>1.5){diffuseColor.rgb*=0.62;}else if(vB9>0.5){diffuseColor.rgb=vec3(0.80,0.62,0.50)*uS9*(0.9-0.12*n9(vP8*900.0)*fn9);}\n'+
  // arrugas y cicatrices
  'if(sk&&fn9>0.0&&q.z>-0.035&&abs(q.y)<0.13){float a=uA9F.x,ax=abs(q.x);if(a>0.05){'+
    'float fw=step(0.026,q.y)*step(q.y,0.062)*step(ax,0.042)*smoothstep(0.7,0.95,sin(q.y*680.0));'+
    'float cf=step(0.046,ax)*step(ax,0.068)*step(abs(q.y),0.016)*smoothstep(0.75,0.95,sin((q.y+(ax-0.046)*0.7)*820.0));'+
    'float nl=1.0-smoothstep(0.0012,0.0035,s9(vec2(ax,q.y),vec2(0.019,-0.045),vec2(0.031,-0.084)));'+
    'diffuseColor.rgb*=1.0-(fw*0.13+cf*0.13+nl*0.16)*a*fn9;}'+
    'float st=uA9F.y;if(st>0.5){vec2 p=vec2(q.x*uA9F.z,q.y);float d=9.0;if(st<1.5)d=s9(p,vec2(0.018,0.034),vec2(0.04,0.012));else if(st<2.5)d=s9(p,vec2(0.036,-0.018),vec2(0.05,-0.062));'+
      'if(st<2.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.86,0.66,0.6),(1.0-smoothstep(0.0008,0.0022,d))*0.8*fn9);'+
      'else if(st>3.5){float b=1.0-smoothstep(0.018,0.032,length(p-vec2(0.045,-0.07)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.82,0.52,0.47)*(0.85+0.3*n9(vP8*300.0)),b*0.65*nr9);}}}\n'+
  // ojos pintados
  'if(ey&&nr9>0.0){vec3 ec=vP8.x>0.0?uE9R:uE9L;vec2 d=vP8.xy-ec.xy;float r=length(d);if(r<0.02&&abs(vP8.z-ec.z)<0.02){vec3 c=vec3(0.93,0.89,0.82);'+
    'if(r<0.0058)c=mix(vec3(0.17,0.1,0.05),vec3(0.43,0.31,0.16),uD9.z)*(0.75+0.5*r/0.0058);if(r<0.0023)c=vec3(0.03,0.02,0.02);if(length(d-vec2(0.0018,0.0022))<0.0011)c=vec3(1.0,0.98,0.94);'+
    'diffuseColor.rgb=mix(diffuseColor.rgb,c,0.85*nr9);}}\n'+
  // ropa
  'if(cl){float lu=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11));'+
    'if(uD9.y>0.5)diffuseColor.rgb=vec3(0.17,0.14,0.12)*(0.55+lu);'+
    'else{if(uT9.w>0.0)diffuseColor.rgb=mix(vec3(lu),diffuseColor.rgb,1.0+0.25*uT9.w)*(1.0+0.06*uT9.w);'+
      'float fz=uD9.x*smoothstep(0.9,1.45,vP8.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(lu*1.08+0.05),fz*0.5);'+
      'if(uR9F.w>0.0){float pt=smoothstep(0.7,0.74,n9(vP8*7.0+uR9F.w*13.0));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(0.8,0.76,0.66),pt*min(1.0,uR9F.w*1.6));'+
        'diffuseColor.rgb*=1.0-0.12*uR9F.w*smoothstep(0.55,0.35,vP8.y)*n9(vP8*25.0);}}'+
    'if(fn9>0.0){float w;if(uR9F.z<0.5)w=sin((vP8.x+vP8.z+vP8.y)*620.0);else if(uR9F.z<1.5)w=sin(vP8.y*850.0)*sin((vP8.x+vP8.z)*850.0);'+
      'else w=sin(vP8.y*520.0+n9(vP8*40.0)*4.0)*0.7+sin((vP8.x-vP8.z)*520.0)*0.3;diffuseColor.rgb*=1.0+w*0.04*fn9;}'+
    'if(vH9>0.0&&uC9.a>0.0&&uD9.y<0.5){float d=(1.0-vH9)*0.09;'+
      'if(uC9.a>1.5){if(vColor.r<0.75&&d<0.055)diffuseColor.rgb=mix(diffuseColor.rgb,uC9.rgb,0.9);}'+
      'else if(d<0.036){float t=fract((vP8.x+vP8.z+vP8.y*0.5)/0.03),u=(d-0.012)/0.022;vec3 bc=uC9.rgb;'+
        'if(d>0.012){bool m=(t<0.5)!=(u<0.5);diffuseColor.rgb=m?bc:mix(bc,vec3(dot(bc,vec3(0.33))),0.3)*0.55;}'+
        'if(abs(d-0.012)<0.0018||abs(d-0.034)<0.0018)diffuseColor.rgb=bc*0.35;}}'+
    'diffuseColor.rgb*=1.0-0.24*uT9.z;}\n'+
  // calzado pintado
  'if(sk&&vP8.y<0.12&&uR9F.y>0.5){float y=vP8.y;vec3 lc=uR9F.y>2.5?vec3(0.06,0.05,0.05):vec3(0.34,0.21,0.12);'+
    'if(uR9F.y<1.5){if(y<0.018||(y<0.095&&(abs(y-0.05)<0.004||abs(y-0.085)<0.004||abs(fract((y+vP8.z*0.8)*30.0)-0.5)<0.07)))diffuseColor.rgb=lc;}'+
    'else if(y<0.105){diffuseColor.rgb=lc*(0.85+0.3*n9(vP8*200.0));if(abs(fract(y*55.0)-0.5)<0.08&&vP8.z>0.0)diffuseColor.rgb*=0.6;}}\n'+
  // grano de barro (de cerca)
  'diffuseColor.rgb*=1.0+(h9(floor(vP8*420.0))-0.5)*0.07*fn9*uT9.x;}\n#endif\n';
const P9_LIGHT='#if defined(USE_COLOR)\nif(uT9.x>0.0){float s=dot(vLightFront,vec3(0.3,0.59,0.11))/max(uT9.y,0.05);'+
  'float t=0.18+0.45*smoothstep(0.1,0.3,s)+0.37*smoothstep(0.55,0.75,s);reflectedLight.directDiffuse*=clamp(mix(1.0,t/max(s,0.05),0.45*uT9.x),0.6,2.0);}\n#endif\n';
const P9_EDGE='#if defined(USE_COLOR)\nif(uT9.x>0.0){float e=smoothstep(0.72,0.93,1.0-abs(dot(normalize(vN9),normalize(vV9))))*smoothstep(16.0,7.0,vD9)*0.55*uT9.x;gl_FragColor.rgb*=mix(vec3(1.0),vec3(0.36,0.26,0.2),e);}\n#endif\n';
{const f=bp1Mat;bp1Mat=function(kind,c){let m=f.apply(this,arguments);try{if(m&&!m.userData.p9OK&&typeof CN9!=='undefined'){m.userData.p9OK=1;
    if(!m.userData.p9Pig){m.userData.p9Pig=1;if(c&&(c.himation||c.veil))p9Pig(m.userData.uA&&m.userData.uA.value,1.25);if(c&&c.chiton)p9Pig(m.userData.uB&&m.userData.uB.value,1.08);}
    p9Uni(m.userData,kind);const f0=m.onBeforeCompile;
    m.onBeforeCompile=function(sh,r){f0.call(this,sh,r);const u=this.userData;for(const k of P9_KEYS)sh.uniforms[k]=u[k];sh.uniforms.uF9T=PJ9.tex;sh.uniforms.uT9=PJ9.T;sh.uniforms.uE9C=u.uF9E;sh.uniforms.uA9F=u.uA9;sh.uniforms.uR9F=u.uR9;
      sh.vertexShader=p9VS()+sh.vertexShader.replace('#include <skinnormal_vertex>',P9_V1+'#include <skinnormal_vertex>').replace('#include <skinning_vertex>','transformed+=d9;\n#include <skinning_vertex>')
        .replace('#include <project_vertex>','#include <project_vertex>\nvN9=transformedNormal;vV9=-mvPosition.xyz;vD9=length(mvPosition.xyz);');
      sh.fragmentShader=P9_FS+sh.fragmentShader.replace('#include <alphamap_fragment>',P9_F1+'#include <alphamap_fragment>').replace('#include <aomap_fragment>',P9_LIGHT+'#include <aomap_fragment>')
        .replace('#include <tonemapping_fragment>',P9_EDGE+'#include <tonemapping_fragment>');};
    m.customProgramCacheKey=()=>'bp1p9';}}catch(e){p9Err('mat',e);}return m;};}
// las copias de material de 322 (boca al hablar) pasan sus uniformes por JSON: se les devuelven los de la persona
{const f=pvStart;pvStart=function(){const r=f.apply(this,arguments);try{const T=PVV.talk;if(T&&T.c&&T.orig&&T.orig.userData.p9OK){for(const k of P9_KEYS)T.c.userData[k]=T.orig.userData[k];}}catch(e){}return r;};}
// ---------------------------------------------------------------- quién es cada uno: cara, cuerpo, ropa, vida
const P9_NAMES={
  atenas:{m:['Nicias','Lisias','Calias','Demeas','Filón','Cleón','Hermón','Esmicro','Mnesarco','Teodoro','Aristión','Glaucón','Euctemón','Polixeno','Cefisodoro','Arquipo'],
    f:['Mnesarete','Hegeso','Arquéstrate','Mirrina','Lisístrata','Teano','Filina','Glícera','Timarete','Nicarete','Eucolina','Filumene'],
    sm:['Manes','Sosias','Siro','Getas','Cerdón','Jantias','Tibio','Carión'],sf:['Tratta','Lide','Siria','Melita','Malte'],
    persa:['Artabazo','Mitres'],macedonio:['Amintas','Derdas'],cario:['Hisaldomo','Píxodaro'],pugil:['Glauco de Caristo','Timantes'],
    lidia:['Lide','Atis'],macedonia:['Eurídice','Filina'],persa_f:['Parisátide','Amestris'],cretense:['Cleódica','Aretusa']},
  roma:{m:['Gayo Valerio','Lucio Cornelio','Marco Julio','Publio Elio','Quinto Sulpicio','Tito Flavio','Gneo Pompeyo Fusco','Sexto Caecilio','Aulo Pomponio','Decimo Lolio'],
    f:['Valeria','Cornelia','Julia','Claudia','Sulpicia','Cecilia','Pomponia','Lolia','Flavia','Antonia'],
    sm:['Félix','Eros','Hilaro','Primo','Fortunato','Filero','Zósimo','Anteros'],sf:['Filematio','Crisis','Fortunata','Ática','Prima'],
    verista:['Marco Annio','Lucio Septimio'],judeo:['Simón','Judas','Ananías'],britano:['Cato','Verica'],nabateo:['Malico','Aretas'],dacio:['Bicilis','Diurpaneo'],
    palmirena:['Aqmat','Halifat'],judea:['María','Salomé'],britana:['Claudia Rufina','Boduoca'],nabatea:['Šaqilat','Hagaru'],dacia:['Zía','Dida']}};
const P9_ORIG={persa:'de Susa; ha venido con los embajadores del Rey (el año de la Paz del Rey, 386 a.C.)',macedonio:'de Pela, en la Macedonia de Amintas III',cario:'de Halicarnaso, en Caria',
  pugil:'fue púgil; las orejas y la nariz lo cuentan',verista:'de una vieja familia que guarda las máscaras de cera de sus antepasados (Polibio VI 53)',judeo:'de familia de Judea; vive al otro lado del Tíber, donde está la comunidad judía (Filón, Leg. 155)',
  britano:'de Britania, que Agrícola está terminando de conquistar',nabateo:'de Petra, en el reino nabateo, que comercia con incienso',dacio:'de la Dacia, al norte del Danubio',
  palmirena:'de Palmira, ciudad de caravanas en el desierto de Siria',lidia:'de Sardes, en Lidia',macedonia:'de Macedonia',persa_f:'de Persia; noble de la casa del sátrapa',judea:'de Judea',
  britana:'de Britania (Marcial XI 53 canta a una britana casada en Roma, Claudia Rufina)',nabatea:'de Petra, en el reino nabateo',cretense:'de Gortina, en Creta, la ciudad de las leyes grabadas en piedra',dacia:'de la Dacia'};
const P9_TRADE={atenas:{obrero:['alfarero del Cerámico','cantero','herrero','curtidor','carpintero de ribera'],esclavo:['esclavo de una casa','porteador','esclavo de un taller'],
    ciudadano:['campesino que vende en el ágora','zapatero','pescadero','vendedor de perfumes','remero de la flota'],mujer:['hilandera','vendedora de cintas (Demóstenes 57, 31)','nodriza','vendedora de pan','partera'],
    joven:['efebo','aprendiz de escultor','hijo de un meteco'],anciano:['antiguo hoplita','juez de la Helíea (cobra tres óbolos)'],anciana:['vendedora de guirnaldas','viuda'],hoplita:['hoplita de la ciudad']},
  roma:{togado:['cliente que va a saludar a su patrón','abogado','liberto rico'],tunicado:['panadero','tabernero','batanero (fullo)','cordelero','barquero del Tíber'],romana:['matrona que hila lana','tabernera','vendedora de flores'],
    servus:['esclavo de una domus','porteador de litera','esclavo de un taller'],legionario:['legionario de permiso'],senex:['senador retirado','antiguo centurión']}};
const P9_DIST={atenas:['del demo de Cerámico','del demo de Mélite','de Colito','de Escambónidas','de Cidateneo','de Alópece','del Pireo','de Colono'],
  roma:['de la Subura','del Aventino','del Esquilino','del Trastévere','del Velabro','del Campo de Marte','del Celio','del Quirinal']};
const P9_KIDF={atenas:'nino',roma:'nino'},P9_IRIS=[0.1,0.2,0.3,0.45];
const P9_SIG=['#9c3b2e','#3d5a99','#c8a040','#4f7a4a','#5a2a4a','#b8714a'].map(h=>new THREE.Color(h));
function p9Faces(fem,kid){const ro=MODE==='roma',sx=fem?'female':'male';const L=[];P9_ALL.forEach((c,i)=>{if(c.sx!==sx||!!c.nino!==!!kid)return;if(c.m!=='b'&&(c.m==='r')!==ro)return;L.push(i);});return L;}
function p9Pick(L,x,old){let tot=0;const w=L.map(i=>{const c=P9_ALL[i];let k=(c.w||1)*(c.src==='224'?1:1.5);if(old)k*=c.old>0.8?4:0.6;else if(c.old>0.8)k=0;tot+=k;return k;});let r=x*tot;for(let j=0;j<L.length;j++){r-=w[j];if(r<0)return L[j];}return L[L.length-1];}
function p9Npc(g){try{if(typeof npcObjs==='undefined')return null;const o=npcObjs.find(q=>q.g===g||(q.g&&g.parent===q.g));return o?o.data:null;}catch(e){return null;}}
function p9Reg(g,w){const U=g.userData,P=U.p8;if(!P||U.p9||!U.bp1)return;const me=U.bp1.me,m0=me.material;if(!m0||!m0.userData||!m0.userData.p9OK)return;
  const kind=P.kind,fem=P.fem,kid=P.kid,old=P.old,H=s=>p9Rnd(P.seed+'p9'+s),ro=MODE==='roma';const Q={kind,fem,kid,old,face:-1,str:0,t:Math.random()*9,tw:0,pw:0,sq:0,turn:0,w};
  const npc=p9Npc(g);Q.npc=npc;
  // cara
  const L=p9Faces(fem,kid);let fi=-1,st=0,strong=false;
  if(kid){const par=p9Parent(g);if(par&&par.face>=0&&H('fam')<0.6){fi=par.face;st=0.5;Q.skin=par.skin;Q.hair=par.hair;PJ9.st.fam++;}else if(L.length&&H('k')<0.85){fi=L[0];st=0.9;strong=true;}}
  else if(L.length){if(H('f')<(old?0.6:0.42)){fi=p9Pick(L,H('w'),old);st=1;strong=true;}else{const A=p9Faces(fem,false).filter(i=>P9_ALL[i].old<0.8);if(A.length){fi=A[Math.floor(H('x')*A.length)];st=0.2+H('s')*0.25;PJ9.st.weak++;}}}
  Q.face=fi;Q.str=st;const C=fi>=0?P9_ALL[fi]:null;if(strong)PJ9.st.faceN++;if(kid)PJ9.st.kid++;
  if(C&&strong){Q.skin=Q.skin||C.sk;Q.hair=Q.hair||C.pelo;Q.fid=C.id;}
  // barba: 0 la del modelo, 1 afeitado, 2 larga, 3 bigote
  let beard=0;const bk=P8_BEARD.has(kind);if(bk&&!kid){if(C&&strong){beard=C.barba===0?1:C.barba===2?2:C.barba===3?3:0;}else if(ro&&H('sh')<0.75)beard=1;}else if(bk)beard=1;   // los niños, sin barba
  if(beard===1)PJ9.st.shave++;
  // edad, cicatrices, gesto
  const age=kid?0:old?0.75+H('a')*0.25:Math.max(0,(H('a')-0.35)*0.7)+(C&&C.old?C.old*0.4:0);
  const rough=/obrero|esclavo|servus|hoplita|legionario/.test(kind);let scar=0;if(!kid&&(rough?H('sc')<0.28:H('sc')<0.05)){scar=1+Math.floor(H('st')*4);PJ9.st.scar++;}if(Q.fid==='pugil')scar=3;
  const brow=(H('b')-0.5)*1.2,mouth=(H('mo')-0.55)*1.1;
  // ropa: tejido (0 lana, 1 lino, 2 basto), desgaste, sol, calzado (0 descalzo, 1 sandalias, 2 cerrado, 3 calceus senatorio)
  const weave=rough?2:(fem&&!ro)||kind==='romana'?1:0,wear=rough?0.5+H('we')*0.5:H('we')<0.15?0.3:0,sun=rough?0.4+H('su')*0.6:0;
  let foot=0;if(ro){foot=kind==='togado'||kind==='senex'?(m0.userData.uClav&&m0.userData.uClav.value>0.02?3:2):kind==='servus'?(H('ft')<0.6?2:0):kind==='legionario'?1:(H('ft')<0.8?1:0);}
  else foot=kind==='esclavo'?(H('ft')<0.25?1:0):kind==='obrero'?(H('ft')<0.5?1:0):kind==='hoplita'?1:(H('ft')<0.85?1:0);
  const mourn=!kid&&H('lu')<0.018;if(mourn)PJ9.st.mourn++;
  // borde: en Atenas, muchos mantos y quitones llevan cenefa; en Roma, solo la toga praetexta de los niños libres (púrpura)
  let bc=null,bon=0;if(npc){bc=P9_SIG[Math.floor(p9Rnd('sig'+npc.id)*P9_SIG.length)];bon=1;}
  else if(!ro&&!kid&&!rough&&H('bo')<0.55){bc=P9_SIG[Math.floor(H('bc')*P9_SIG.length)];bon=1;}
  else if(ro&&kid&&kind==='togado'){bc=new THREE.Color(0.32,0.07,0.18);bon=2;}
  if(bon)PJ9.st.border++;
  // material propio
  const E=p9Eye(kind,fem);p9EyeFix(m0,E);const m=p8Clone(m0);const u=p9Uni(m.userData,kind);u.uF9E.value.copy(E);u.uE9L.value.set(-0.0286,E.y,E.z);u.uE9R.value.set(0.0286,E.y,E.z);
  u.uF9.value.set(fi,fi>=0?st:0,beard,C&&strong&&(C.id==='persa'||C.id==='dacio'||C.id==='britano')?0.6:0);Q.fStr=fi>=0?st:0;
  if(Q.skin)u.uS9.value.set(Q.skin[0],Q.skin[1],Q.skin[2]);
  if(Q.hair){const hc=new THREE.Color(Q.hair);u.uH9.value.set(hc.r,hc.g,hc.b,1);}else if(old&&!kid){u.uH9.value.set(0.72,0.69,0.64,0.7);}
  u.uA9.value.set(age,scar,H('sd')<0.5?-1:1,brow*0.6);u.uR9.value.set(mouth*0.6,foot,weave,wear);
  if(bc)u.uC9.value.set(bc.r,bc.g,bc.b,bon);u.uD9.value.set(sun,mourn?1:0,P9_IRIS[Math.floor(H('ir')*4)]+(C&&/britan|dac|macedon/.test(C.id)?0.4:0),npc?1:0);
  me.material=m;U.p9=Q;PJ9.reg++;
  // borde de la ropa (una vez por tipo, en la malla completa y en la aligerada)
  if(!PJ9.hem[kind]){PJ9.hem[kind]=1;p9Hem(U.bp1.full||me.geometry);if(BP1.low[kind])p9Hem(BP1.low[kind]);}
  // objetos pequeños
  try{p9Acc(g,P,Q,H);}catch(e){p9Err('acc',e);}
  // animaciones de espera (las del propio modelo, mezcladas sobre «quieto»)
  try{const T=BP1.tpl[P.kind]||BP1.tpl[kind],find=s=>T.anims.find(a=>a.name.indexOf('_'+s+'_')>=0||a.name.endsWith(s)),mix=U.bp.mix;
    for(const[k,s]of[['aTalk','hablar'],['aSol','solemne'],['aSq','agachado']]){const cl=find(s);if(cl){const a=mix.clipAction(cl);a.play();a.setEffectiveWeight(0);Q[k]=a;}}
    Q.pose=!kid&&H('po')<0.3?1:0;
    const up=mix.update;mix.update=function(d){try{p9Pre(g,Q,d);}catch(e){p9Err('pre',e);}const r=up.call(this,d);try{p9Post(g,P,Q,d);}catch(e){p9Err('post',e);}return r;};}catch(e){p9Err('anim',e);}
  // detalle de la cara solo de cerca
  const ob=me.onBeforeRender;me.onBeforeRender=function(r,s,cam,geo,mat){if(ob)ob.apply(this,arguments);const u2=mat&&mat.userData&&mat.userData.uF9;if(!u2)return;
    const dx=g.position.x-camera.position.x,dz=g.position.z-camera.position.z,near=g.parent!==scene||dx*dx+dz*dz<196,v=near?Q.fStr:0;if(u2.value.y!==v){u2.value.y=v;mat.uniformsNeedUpdate=true;}};
  // vida
  Q.life=p9Life(Q,P,H);}
// los ojos que usa 339 para la mirada: la marca de color de los ojos la llevan también piezas de ropa sin teñir, así que su centro
// medido solo salía bien en el ciudadano; se pone a partir de la nariz (el pivote, 8 mm detrás de la superficie del ojo)
function p9EyeFix(m,E){const u=m.userData;if(!u.uEL||u.p9Eye)return;u.p9Eye=1;u.uEL.value.set(-0.0286,E.y,E.z-0.008);u.uER.value.set(0.0286,E.y,E.z-0.008);if(u.uEY)u.uEY.value=E.y;}
// un adulto registrado a menos de 3 m (para el parecido de familia)
function p9Parent(g){let best=null,bd=9;for(const L of[BP.list])for(const o of L){const Q=o.userData.p9;if(!Q||Q.kid||o===g)continue;const d=(o.position.x-g.position.x)**2+(o.position.z-g.position.z)**2;if(d<bd){bd=d;best=Q;}}return best;}
{const f=p8Reg;p8Reg=function(g,w){const r=f.apply(this,arguments);try{if(PJ9.on!==false)p9Reg(g,w);}catch(e){p9Err('reg',e);}return r;};}
// ---------------------------------------------------------------- objetos pequeños
const P9G={};
function p9Geo(k){if(P9G[k])return P9G[k];let g;
  if(k==='corona'){g=new THREE.TorusGeometry(0.088,0.013,5,16);}
  else if(k==='pilos'){g=new THREE.ConeGeometry(0.098,0.15,12,1,true);}
  else if(k==='petaso'){const a=new THREE.CylinderGeometry(0.2,0.2,0.008,16),b=new THREE.CylinderGeometry(0.075,0.095,0.06,12);b.translate(0,0.034,0);g=p9Merge([a,b]);}
  else if(k==='fibula'){g=new THREE.CylinderGeometry(0.014,0.014,0.006,10);g.rotateX(Math.PI/2);}
  else if(k==='aribalo'){g=new THREE.SphereGeometry(0.03,8,6);}
  else if(k==='estrigilo'){g=new THREE.TorusGeometry(0.05,0.006,4,10,Math.PI*0.9);}
  else if(k==='bolsa'){g=new THREE.SphereGeometry(0.035,8,6);g.scale(1,1.3,0.7);}
  else if(k==='aro'){g=new THREE.TorusGeometry(0.28,0.01,4,24);}
  else if(k==='taba'){g=new THREE.BoxGeometry(0.018,0.012,0.012);}
  return P9G[k]=g;}
function p9Merge(L){const pos=[],nor=[];for(const g0 of L){const g=g0.index?g0.toNonIndexed():g0;pos.push(...g.attributes.position.array);nor.push(...g.attributes.normal.array);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));return g;}
function p9Add(par,k,col,pos,rot){const m=new THREE.Mesh(p9Geo(k),p8Mat(col));m.position.set(...pos);if(rot)m.rotation.set(...rot);m.castShadow=false;m.frustumCulled=false;m.userData.noSeal=1;m.userData.noCull=1;m.userData.noInst=1;m.userData.p9=k;par.add(m);PJ9.acc[k]=(PJ9.acc[k]||0)+1;return dimAdd(m);}
function p9Fest(){try{return typeof festOfDay==='function'&&!!festOfDay(state.day||1);}catch(e){return false;}}
function p9Acc(g,P,Q,H){const B=P.B,Hd=B.head,C=B.chest,ro=MODE==='roma',k=Q.kind;if(!Hd)return;
  const hat=Hd.children.some(o=>o.userData&&(o.userData.p8==='sakkos'||o.userData.p8==='hidria'||o.userData.p8==='rizos'));
  if(!Q.kid&&!hat&&!Q.fem&&!ro&&k==='obrero'&&H('pi')<0.2)p9Add(Hd,'pilos','#8a6a48',[0,0.19,-0.01],[-0.12,0,0]);
  else if(!Q.kid&&!hat&&!Q.fem&&(k==='joven'||k==='ciudadano'||k==='tunicado')&&H('pe')<(ro?0.04:0.07))p9Add(Hd,'petaso','#9a7b52',[0,0.165,-0.01],[-0.1,0,0]);
  if(!Q.kid&&!hat&&p9Fest()&&H('co')<0.35){Q.crown=p9Add(Hd,'corona','#4f6b2f',[0,0.15,-0.005],[Math.PI/2-0.18,0,0]);}
  if(!Q.kid&&C&&(k==='mujer'||k==='romana')&&H('fi')<0.45){for(const s of[-1,1])p9Add(C,'fibula','#c9a648',[0.115*s,0.19,0.045]);}
  if(!ro&&k==='joven'&&B.handL&&H('es')<0.25){p9Add(B.handL,'aribalo','#a8502c',[0,0.13,0.02]);p9Add(B.handL,'estrigilo','#8c8577',[0.02,0.12,-0.02],[0,Math.PI/2,0]);}
  if(!Q.kid&&!Q.fem&&ro&&(k==='tunicado'||k==='togado')&&B.hips&&H('bl')<0.12)p9Add(B.hips,'bolsa','#6b4a32',[0.15,0.02,0.05]);
  // niños: aro (trochos/trochus: Marcial XIV 168-169) si andan; tabas (astrágalos) si esperan
  if(Q.kid&&H('ju')<0.3){const a=new THREE.Group();const r=new THREE.Mesh(p9Geo('aro'),p8Mat('#7a5a30'));r.rotation.y=Math.PI/2;a.add(r);a.position.set(0.42,0.29,0.35);a.userData.noSeal=1;a.userData.noCull=1;r.userData.noInst=1;g.add(a);Q.hoop=a;Q.hoopR=r;PJ9.hoops++;}}
// ---------------------------------------------------------------- pose: antes y después de que el mezclador la calcule
const _p9a=new THREE.Vector3();
function p9Pre(g,Q,d){const U=g.userData,A=U.bp;if(!A)return;const iw=A.idle?A.idle.getEffectiveWeight():0,k=Math.min(1,d*2.5);
  Q.tw+=((Q.talkOn?1.7:0)-Q.tw)*k;Q.pw+=((Q.pose&&!Q.talkOn&&!Q.sqOn?0.8:0)-Q.pw)*k;Q.sq+=((Q.sqOn?2.2:0)-Q.sq)*k;
  if(Q.aTalk)Q.aTalk.setEffectiveWeight(Q.tw*iw);if(Q.aSol)Q.aSol.setEffectiveWeight(Q.pw*iw);if(Q.aSq)Q.aSq.setEffectiveWeight(Q.sq*iw);}
function p9Post(g,P,Q,d){const B=P.B,A=g.userData.bp,amp=Math.min(1,Math.max(0,A.amp||0));Q.t+=d;
  // complexión y respiración (valores absolutos cada vez: no se acumulan)
  const b=Q.build===undefined?(Q.build=(p9Rnd(P.seed+'bd')-0.45)*(Q.kid?0.4:1)):Q.build;const br=Math.sin(Q.t*(1.55+amp*1.2)+P.seed*30)*(0.011+amp*0.01);
  if(B.spine&&B.chest&&B.neck){const sx=1+0.07*b,sz=1+0.1*b;B.spine.scale.set(sx,1,sz);const cx=1+br*0.6,cz=1+br;B.chest.scale.set(cx,1,cz);B.neck.scale.set(1/(sx*cx),1,1/(sz*cz));}
  // balanceo al andar
  if(amp>0.3&&A.walk&&B.hips){const cl=A.walk.getClip(),ph=(A.walk.time/(cl.duration||1))*Math.PI*2;B.hips.rotateY(Math.sin(ph)*0.05*amp*(0.4+p9Rnd(P.seed+'sw')));}
  // lluvia: se encogen y bajan la cabeza
  const rain=(typeof WXS!=='undefined'?WXS.rain:0)||0;if(rain>0.2&&B.chest&&g.parent===scene){B.chest.rotateX(0.1*rain);B.head.rotateX(0.12*rain);}
  // conversación: mirar a quien habla
  Q.turn+=((Q.talkOn||Q.listen?Q.tYaw||0:0)-Q.turn)*Math.min(1,d*3);if(Math.abs(Q.turn)>0.01)B.head.rotateY(Q.turn);
  // aro: rueda con el paso
  if(Q.hoop){Q.hoop.visible=amp>0.25&&g.children[0]&&g.children[0].visible!==false;if(Q.hoop.visible)Q.hoopR.rotation.x-=d*amp*1.3/0.28;}}
// ---------------------------------------------------------------- pares que conversan y niños que juegan (cada 1,5 s, cerca)
let P9_CT=0;
function p9Social(){if(typeof walkers==='undefined')return;const cx=camera.position.x,cz=camera.position.z,S=[],M=[],t=performance.now()/1000;
  const end=Q=>{const R=Q.pal;Q.pal=null;Q.talkOn=Q.listen=Q.sqOn=false;if(Q.tabas){scene.remove(Q.tabas);Q.tabas=null;}if(R&&R.pal===Q)end(R);};
  const W=new Map();for(const w of walkers)if(w&&w.g)W.set(w.g,w);let nw=0;
  for(const g of BP.list){const Q=g.userData.p9;if(!Q||!g.visible||g.parent!==scene)continue;const w=W.get(g)||null;Q.g=g;Q.w=w;if(w)nw++;const dx=g.position.x-cx,dz=g.position.z-cz;
    if(dx*dx+dz*dz>45*45||(w&&(w.eat||w.fgo))){if(Q.pal)end(Q);continue;}
    const amp=g.userData.bp?g.userData.bp.amp||0:0,still=w?(!(w.speed>0)||(w.wait>0&&amp<0.15)):amp<0.1;if(still)S.push(g);else{if(Q.pal)end(Q);M.push(g);}}
  const pair=(Q,R)=>{Q.pal=R;R.pal=Q;Q.lead=true;R.lead=false;Q.sw=t+3+Math.random()*3;Q.until=R.until=t+10+Math.random()*14;if(Q.kid)PJ9.games++;else PJ9.talk++;};
  // dos que se cruzan a menos de 2,5 m pueden pararse a hablar
  for(const g of M){const Q=g.userData.p9;if(Math.random()>0.1||Q.pal||Q.cool>t||!Q.w)continue;for(const o of M){const R=o.userData.p9;if(o===g||R.pal||R.kid!==Q.kid||R.cool>t||!R.w)continue;
    if(Math.hypot(o.position.x-g.position.x,o.position.z-g.position.z)<2.5){Q.w.wait=Math.max(Q.w.wait||0,2);R.w.wait=Math.max(R.w.wait||0,2);pair(Q,R);S.push(g,o);break;}}}
  PJ9.dbg={quietos:S.length,andando:M.length,paseantes:nw};
  for(const g of S){const Q=g.userData.p9;if(Q.pal&&(S.indexOf(Q.pal.g)<0||t>Q.until)){const R=Q.pal;end(Q);Q.cool=R.cool=t+20;continue;}
    if(!Q.pal&&!(Q.cool>t)){let best=null;
      for(const o of S){const R=o.userData.p9;if(o===g||R.pal||R.kid!==Q.kid||R.cool>t)continue;if(Math.hypot(o.position.x-g.position.x,o.position.z-g.position.z)<3.2){best=o;break;}}
      // alguien que pasa a menos de 3 m se para a charlar (o a jugar, si los dos son niños)
      if(!best&&Math.random()<0.35)for(const o of M){const R=o.userData.p9;if(R.pal||R.kid!==Q.kid||R.cool>t||!R.w)continue;const d=Math.hypot(o.position.x-g.position.x,o.position.z-g.position.z);
        if(d<3&&d>0.6){R.w.wait=Math.max(R.w.wait||0,2);best=o;break;}}
      if(best)pair(Q,best.userData.p9);}
    if(Q.pal){const o=Q.pal.g;if(Q.w&&Q.w.speed>0)Q.w.wait=Math.max(Q.w.wait||0,2);
      // se vuelven el uno hacia el otro (el cuerpo, despacio) y la cabeza hace el resto
      const yaw=Math.atan2(o.position.x-g.position.x,o.position.z-g.position.z);let a=Math.atan2(Math.sin(yaw-g.rotation.y),Math.cos(yaw-g.rotation.y));
      if(Q.w&&Q.w.speed>0){g.rotation.y+=a*0.5;a*=0.5;}Q.tYaw=Math.max(-0.8,Math.min(0.8,a));
      if(Q.kid){Q.sqOn=true;if(!Q.tabas&&Q.lead){Q.tabas=p9Tabas(g,o);}}
      else if(Q.lead){if(t>Q.sw){Q.sw=t+3+Math.random()*4;Q.turnTalk=!Q.turnTalk;}Q.talkOn=!Q.turnTalk;Q.listen=!Q.talkOn;Q.pal.talkOn=!Q.talkOn;Q.pal.listen=Q.talkOn;}}}}
// cinco tabas en el suelo entre los dos niños
function p9Tabas(a,b){const G=new THREE.Group(),x=(a.position.x+b.position.x)/2,z=(a.position.z+b.position.z)/2;G.position.set(x,floorAt(x,z)+0.006,z);
  for(let i=0;i<5;i++){const m=new THREE.Mesh(p9Geo('taba'),p8Mat('#e8e0cc'));m.position.set((Math.random()-0.5)*0.3,0,(Math.random()-0.5)*0.3);m.rotation.y=Math.random()*3;G.add(m);}G.userData.noSeal=1;scene.add(G);PJ9.acc.taba=(PJ9.acc.taba||0)+5;return G;}
// ---------------------------------------------------------------- ficha de vida y memoria
function p9Life(Q,P,H){const ro=MODE==='roma',N=P9_NAMES[ro?'roma':'atenas'],k=Q.kind,slave=/esclavo|servus/.test(k);let L=(Q.fid&&N[Q.fid])||(slave?(Q.fem?N.sf:N.sm):(Q.fem?N.f:N.m));
  let name=L[Math.floor(H('nm')*L.length)];if(Q.kid)name=(Q.fem?N.f:N.m)[Math.floor(H('nm')*(Q.fem?N.f:N.m).length)];if(ro&&Q.fem&&!slave&&!Q.fid)name=name.split(' ').pop();
  const T=(P9_TRADE[ro?'roma':'atenas'][k])||null;let trade=Q.kid?(Q.fem?'niña':'niño'):T?T[Math.floor(H('tr')*T.length)]:'';
  const dist=P9_DIST[ro?'roma':'atenas'][Math.floor(H('di')*8)],orig=Q.fid&&P9_ORIG[Q.fid]?P9_ORIG[Q.fid]:'';
  return {name,trade,dist,orig,id:'p9:'+name+':'+Math.round(H('id')*1e6)};}
function p9Mem(){if(!state.p9m||typeof state.p9m!=='object')state.p9m={};return state.p9m;}
function p9Bark(w){const Q=w&&w.g&&w.g.userData.p9;if(!Q||!Q.life)return;const F=Q.life,M=p9Mem(),d=state.day||1,m=M[F.id];
  let s='<span class="label">'+F.name+'</span><br>'+[F.trade,F.dist].filter(Boolean).join(' · ')+(F.orig?'<br><i>'+F.orig+'.</i>':'');
  if(Q.fid==='pugil')s+='<br><i>El Púgil de las Termas (bronce, Museo Nacional Romano) tiene estas mismas orejas.</i>';
  if(m){s+='<br>«'+(m.n>3?'¡Tú otra vez! Ya eres de casa.':m.d===d?'Hola de nuevo.':'Te recuerdo: hablamos hace '+(d-m.d)+(d-m.d===1?' día':' días')+'.')+'»';
    try{const j=typeof j11z==='function'?j11z():null;if(j&&j.debt&&d>j.debt.due)s+='<br><i>«Dicen por ahí que debes dinero a '+j.debt.who+'.»</i>';else if(j&&j.fav&&j.fav.length&&p9H2(F.id)<0.5)s+='<br><i>«Me han hablado bien de ti.»</i>';}catch(e){}}
  M[F.id]={n:(m?m.n:0)+1,d};const ks=Object.keys(M);if(ks.length>300)delete M[ks[0]];
  setTimeout(()=>{try{toast(s);}catch(e){}},900);}
function p9H2(s){return p9Rnd(s+'h2');}
{const f=bark;bark=function(w){const r=f.apply(this,arguments);try{p9Bark(w);}catch(e){p9Err('ficha',e);}return r;};}
// ---------------------------------------------------------------- retratos de diálogo con el mismo acabado (barro pintado)
{const f=dlvPutPor;dlvPutPor=function(G,cv,n){try{if(cv&&!cv.p9){cv.p9=1;const x=cv.getContext('2d'),S=cv.width,im=x.getImageData(0,0,S,S),D=im.data;
  for(let i=0;i<S*S;i++){const px=i%S,py=(i/S)|0,r=D[i*4],g=D[i*4+1],b=D[i*4+2],l=0.3*r+0.59*g+0.11*b,q=Math.round(l/48)*48,e=Math.hypot(px/S-0.5,py/S-0.5),v=Math.max(0,(e-0.36)/0.14),nz=(p9Rnd(i)-0.5)*14;
    let R=r*0.7+(q*1.05)*0.3,Gc=g*0.7+(q*0.82)*0.3,Bc=b*0.7+(q*0.62)*0.3;R=R*(1-v)+218*v;Gc=Gc*(1-v)+190*v;Bc=Bc*(1-v)+150*v;D[i*4]=Math.min(255,R+nz);D[i*4+1]=Math.min(255,Gc+nz);D[i*4+2]=Math.min(255,Bc+nz);}
  x.putImageData(im,0,0);x.strokeStyle='rgba(90,50,30,0.55)';x.lineWidth=2;x.beginPath();x.ellipse(S/2,S/2,S*0.46,S*0.46,0,0,Math.PI*2);x.stroke();}}catch(e){}return f.apply(this,arguments);};}
// ---------------------------------------------------------------- esferas de sueño: figuras rojas (Atenas) o pintura pompeyana (Roma)
function p9SphereTex(ro){const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');
  if(!ro){x.fillStyle='#141010';x.fillRect(0,0,512,256);x.fillStyle='#c8673a';
    for(const y0 of[18,214]){x.fillRect(0,y0,512,24);x.fillStyle='#141010';for(let i=0;i<512;i+=24){x.fillRect(i+4,y0+4,16,4);x.fillRect(i+16,y0+4,4,12);x.fillRect(i+8,y0+12,12,4);x.fillRect(i+8,y0+12,4,8);}x.fillStyle='#c8673a';}
    // figuras rojas: siluetas que danzan, como en un vaso del siglo IV
    for(let i=0;i<6;i++){const cx=40+i*85,s=i%2?1:-1;x.beginPath();x.arc(cx,82,11,0,7);x.fill();x.beginPath();x.moveTo(cx-14,98);x.lineTo(cx+14,98);x.lineTo(cx+26*s,190);x.lineTo(cx-22*s,190);x.closePath();x.fill();
      x.lineWidth=6;x.strokeStyle='#c8673a';x.beginPath();x.moveTo(cx,104);x.lineTo(cx+30*s,80+i%3*14);x.moveTo(cx,108);x.lineTo(cx-26*s,126);x.stroke();x.strokeStyle='#141010';x.lineWidth=1.5;x.beginPath();x.moveTo(cx-6,120);x.lineTo(cx+8*s,186);x.moveTo(cx+4,118);x.lineTo(cx+18*s,186);x.stroke();}}
  else{x.fillStyle='#9e2a1f';x.fillRect(0,0,512,256);x.fillStyle='#16120f';x.fillRect(0,190,512,66);x.fillRect(0,0,512,22);x.strokeStyle='#d8b04a';x.lineWidth=3;
    for(let i=0;i<4;i++){x.strokeRect(14+i*128,40,100,136);}x.fillStyle='#d8b04a';for(let i=0;i<4;i++){const cx=64+i*128;x.beginPath();x.arc(cx,96,8,0,7);x.fill();x.beginPath();x.moveTo(cx-10,108);x.lineTo(cx+10,108);x.lineTo(cx+16,156);x.lineTo(cx-16,156);x.closePath();x.fill();}
    x.strokeStyle='#e8dcc0';x.lineWidth=2;x.beginPath();x.moveTo(0,186);x.lineTo(512,186);x.stroke();}
  const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;return t;}
{const f=buildSpheres;buildSpheres=function(){const r=f.apply(this,arguments);try{const ro=MODE==='roma';PJ9.sph=PJ9.sph||{};const t=PJ9.sph[MODE]||(PJ9.sph[MODE]=p9SphereTex(ro));
  for(const s of EPI.spheres){if(!s.core||s.core.userData.p9)continue;s.core.userData.p9=1;const done=s.core.material.color.getHex()===0x9fb0c8;
    s.core.material=new THREE.MeshBasicMaterial({map:t,color:done?0x9a9a9a:0xffffff,transparent:true,opacity:0.88,depthWrite:false,fog:false});if(s.inner)s.inner.material.color.set(ro?0xd8b04a:0xe07a45);if(s.ring)s.ring.material.color.set(ro?0xd8b04a:0xc8673a);}}catch(e){p9Err('esferas',e);}return r;};}
// ---------------------------------------------------------------- cada fotograma (poco): luz de referencia, lluvia, fiesta, pares
gfHook('345_personajes_9',function(dt){try{if(!state||ui==='start')return;if(typeof BP!=='undefined'&&BP.ready)p9Load();
  const T=PJ9.T.value;T.y=(typeof sun!=='undefined'&&sun?sun.intensity:1)||1;const rain=typeof WXS!=='undefined'?Math.max(WXS.rain||0,(WXS.snow||0)*0.5):0;T.z=Math.min(1,rain*1.2);
  P9_CT+=dt;if(P9_CT>1.5){P9_CT=0;T.w=p9Fest()?1:0;p9Social();}}catch(e){p9Err('tick',e);}});
function p9Report(){const S=PJ9.st;return 'Personajes 9: '+(PJ9.ok?'caras cargadas':'caras '+(PJ9.vtf?'sin cargar':'sin textura de vértices'))+' · registradas '+PJ9.reg+' (cara nueva '+S.faceN+', mezcla suave '+S.weak+', niños '+S.kid+', parecido de familia '+S.fam+
  ') · afeitados '+S.shave+' · cicatrices '+S.scar+' · luto '+S.mourn+' · cenefas '+S.border+' · conversaciones '+PJ9.talk+' · juegos '+PJ9.games+' · aros '+PJ9.hoops+' · objetos '+JSON.stringify(PJ9.acc)+' · borde '+Math.round(PJ9.hemMs||0)+' ms · '+JSON.stringify(PJ9.dbg||{});}
