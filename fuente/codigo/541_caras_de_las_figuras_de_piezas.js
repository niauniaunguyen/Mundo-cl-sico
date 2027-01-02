// ============================================================ LA CABEZA SENCILLA, TAMBIÉN EN LAS FIGURAS DE PIEZAS (v586, 1/1)
// En la acuarela, las personas de Blender ya llevan la figura sencilla (536). Las que se hacen con piezas (009: todo Tebas, los dioses, los niños, los
// actores de las escenas y los figurantes lejanos) seguían con la cabeza antigua: nariz de bola, ojos pequeños y cejas de cajita. Aquí llevan la misma
// cabeza lisa de 536 (fsnTesta) con la cara pintada, a la medida de sus sombreros, cascos y pelucas; y sus piezas, la misma luz por escalones.
//  · de cerca: el cambio se hace solo mientras se dibuja la imagen, como en 536. Parpadean, hablan y mueven las cejas con los gestos de 128 y 129;
//  · de lejos (la copia de una malla de 341 y 389): entra en la copia una cabeza sencilla con el color en los vértices, en lugar de las piezas de la cara;
//  · en Egipto, la raya de kohl en los ojos (hombres y mujeres);
//  · las estatuas, las máscaras y quien va con la cabeza oculta no cambian.
// Mismo ajuste que 536 («Personas en la acuarela»). ?cz=0 (o ?nuevo=0) lo apaga. Prefijo csz, objeto CSZ.
const CSZ={off:/[?&](cz|nuevo)=0/.test(location.search),L:[],t:0,n:0,geo:new Map(),far:new Map(),tw:new WeakMap(),act:false,in:false,err:null};
function cszOn(){return !CSZ.off&&!CSZ.err&&fsnOn();}
function cszErr(e){CSZ.err=String(e&&e.message||e).slice(0,160);console.warn('caras de piezas',e);}
// qué lleva en la cabeza esta persona (las piezas antiguas de la cara, su pelo, su barba) y qué cabeza le toca
function cszFicha(g){const u=g.userData;if(u.csz!==undefined)return u.csz;u.csz=null;if(u.statue||u.stKind||u.npcSt)return null;let hd=null,ojos=null,pelo=null,barba=null,masc=false,casco=false,pel=false;const fm=faceSpots().mat;
 g.traverse(o=>{const n=o.userData&&o.userData.part;if(n==='P_head')hd=hd||o;else if(n==='P_eyes')ojos=ojos||o;else if(n==='P_hair_m'||n==='P_hair_f')pelo=pelo||o;else if(n==='P_beard')barba=barba||o;else if(n==='P_mask')masc=true;else if(n==='P_galea'||n==='P_helmet'||n==='G_helmet_attic')casco=true;else if(o.isMesh&&(o.geometry===EGI.m||o.geometry===EGI.f))pel=o;});
 if(!hd||masc||!hd.children[0])return null;const pm=hd.children.find(c=>c.isMesh);if(!pm||!pm.material.color||pm.material.type!=='MeshLambertMaterial')return null;
 const c=u.cfg||{},col=o=>{let m=null;if(o)o.traverse(q=>{if(!m&&q.isMesh)m=q.material;});return m&&m.color||null;};
 const S={hd,ojos,pelo,barba,cara:hd.parent.children.filter(o=>o.isMesh&&fm&&o.material===fm),piel:pm.material,fem:!!c.female||!!(pelo&&pelo.userData.part==='P_hair_f'),casco,pel,uv:p9Rnd(g.uuid)*0.98,me:null,far:null,hp:pelo&&pelo.visible};
 S.cH=(barba&&!pelo?col(barba):col(pelo)||pel&&pel.material.color)||new THREE.Color(c.hair||'#3b2a1e');return u.csz=S;}
// las variantes: mujer u hombre, con barba, sin pelo (rapado o con peluca), con casco
function cszClave(S){return (S.fem?'f':'m')+(!S.fem&&S.barba&&S.barba.visible?'b':'')+(S.casco?'c':S.pel||!S.pelo||!S.pelo.visible?'r':'');}
function cszGeo(k,lejos){const kk=k+(lejos?'|l':'');let F=CSZ.geo.get(kk);if(F)return F;const pos=[],uv=[],col=[],ix=[],V=(x,y,z,u,v,r)=>{pos.push(x,y,z);uv.push(u,v);col.push(r,1,1,1);return pos.length/3-1;};
 const hy0=1.700,f=fsnTesta({V,ix,col,pos,lejos,ent:k.includes('c'),hy0,HH:0.292,ks0:1,cz:0.004,fem:k[0]==='f',viejo:false,gorro:false,flavia:false,bar:k.includes('b'),lar:0.016,calvo:k.includes('r'),N0:{y:1.60,z:-0.008},H:0,hu:()=>0});
 F=new THREE.BufferGeometry();F.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));F.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));F.setAttribute('color',new THREE.Float32BufferAttribute(col,4));F.setIndex(ix);fsnNorm(F,pos,uv,ix);F.computeBoundingSphere();F.userData.fs={hy0,ey:f.ey,my:f.my,cy:f.cy,ent:false};CSZ.geo.set(kk,F);return F;}
function cszMat(S,F){const f=F.userData.fs,m=new THREE.MeshToonMaterial({vertexColors:true,side:THREE.DoubleSide});m.gradientMap=fsnGr();const u=m.userData={fs:1};for(const k of['uA','uB','uH','uS'])u[k]={value:new THREE.Color(1,1,1)};
 u.uF={value:new THREE.Vector4(f.hy0,f.ey,f.my,f.cy)};u.uEnt={value:0};u.uCin={value:0};u.uPz={value:MODE==='tebas'?2:1};u.uExp={value:new THREE.Vector2(0,0)};u.uV={value:S.uv};u.uBk={value:0};u.uTalk={value:0};u.uFade={value:1};if(S.piel.emissive){m.emissive=S.piel.emissive;m.emissiveIntensity=cszBri(S.piel);}
 m.onBeforeCompile=function(sh){const u=this.userData;for(const k of['uA','uB','uH','uS','uF','uEnt','uCin','uPz','uExp','uV','uBk','uTalk','uFade'])sh.uniforms[k]=u[k];sh.uniforms.uTT=PVV.t;sh.uniforms.uWT=WIND.u;sh.uniforms.uWS=WIND.s;
  sh.vertexShader='uniform float uV;uniform vec4 uF;uniform float uBk;uniform float uTalk;uniform float uTT;uniform float uWT;uniform float uWS;varying float vfV;varying vec3 vfP;varying vec2 vfB;\n'+sh.vertexShader.replace('#include <uv_vertex>','').replace('#include <skinning_vertex>',FSN_V1.replace('vfV=uV;','vfV=uV;vUvF=uv;'));
  sh.vertexShader='varying vec2 vUvF;\n'+sh.vertexShader;
  sh.fragmentShader='varying vec2 vUvF;uniform vec3 uA;uniform vec3 uB;uniform vec3 uH;uniform vec3 uS;uniform vec4 uF;uniform float uEnt;uniform float uFade;uniform float uCin;uniform float uPz;uniform vec2 uExp;varying float vfV;varying vec3 vfP;varying vec2 vfB;\n'+FSN_G+sh.fragmentShader.replace('#include <map_fragment>','').replace('#include <color_fragment>',FSN_F1.replace('texture2D(map,vUv,uEnt>0.5?1.0:3.0).rgb','uS').replace(/\bvUv\b/g,'vUvF'));};
 m.customProgramCacheKey=()=>'fsz2';return m;}
// la fuerza del brillo también se copia; la piel de musas y dioses (005), muy baja: a plena luz se quedaba en papel, sin cara
function cszBri(m){return m.userData.glow?0.14:m.emissiveIntensity;}
function cszHijo(S,G,m){const o=new THREE.Mesh(G,m),P=GLB.parts.P_head.pos;o.userData.ffProxy=1;o.userData.noMerge=1;o.userData.noInst=1;o.userData.noRoof=1;o.castShadow=true;o.visible=false;o.position.copy(S.hd.position).sub(P);S.hd.parent.add(o);o.updateMatrixWorld(true);return o;}
// los colores, como en 536 (fsnCol): la luz por escalones aclara, y sin esto la piel morena saldría pálida
function cszLin(c,o){const p=v=>0.92*Math.pow(Math.min(1,Math.max(0,v)),1.6),r=p(c.r),g=p(c.g),b=p(c.b),l=(r*.3+g*.59+b*.11)*0.2;return(o||new THREE.Color()).setRGB(r*.8+l,g*.8+l,b*.8+l);}
// la pieza con la luz por escalones: el mismo material (color, tela, cenefas), con el sombreador de dibujo
function cszTono(m){let t=CSZ.tw.get(m);if(t!==undefined)return t;t=null;if(m&&m.type==='MeshLambertMaterial'&&!m.transparent&&!m.userData.noToon){t=new THREE.MeshToonMaterial({map:m.map,vertexColors:m.vertexColors,side:m.side,alphaTest:m.alphaTest});t.color=cszLin(m.color);if(m.vertexColors&&m.color.r+m.color.g+m.color.b>2.9)t.color.multiplyScalar(0.8);t.emissive=m.emissive;t.emissiveIntensity=cszBri(m);t.gradientMap=fsnGr();
  if(Object.prototype.hasOwnProperty.call(m,'onBeforeCompile')){const ck=Object.prototype.hasOwnProperty.call(m,'customProgramCacheKey')?m.customProgramCacheKey():m.onBeforeCompile.toString().slice(0,400);t.onBeforeCompile=function(sh,r){m.onBeforeCompile.call(m,sh,r);
   // las telas guardan sus otros colores (piel, cenefa, manto) en proporción al principal: se rehace la proporción con los colores ya pasados
   for(const k of['pmSkin','pmDrape','pmBorder','pmPur','pmPat']){const v=sh.uniforms[k]&&sh.uniforms[k].value;if(!v||!v.isColor)continue;const b=m.color,q=cszLin(new THREE.Color(v.r*b.r,v.g*b.g,v.b*b.b)),l=cszLin(b);sh.uniforms[k]={value:new THREE.Color(q.r/(l.r+1e-4),q.g/(l.g+1e-4),q.b/(l.b+1e-4))};}};t.customProgramCacheKey=()=>'czt'+ck;}}
 CSZ.tw.set(m,t);return t;}
// ---------- de cerca: la lista cada 0,3 s; el cambio, al dibujar
function cszLista(){const cx=camera.position.x,cy=camera.position.y,cz=camera.position.z,L=[];for(const g of FF.reg){const u=g.userData;if(!g.parent||u.ffMid||u.csz===null)continue;const e=g.matrixWorld.elements,dx=e[12]-cx,dz=e[14]-cz,dy=e[13]-cy;if(dx*dx+dz*dz>2500||Math.abs(dy)>40)continue;
  if(u.statue||u.stKind){u.csz=null;continue;}let v=true,en=false;for(let p=g;p;p=p.parent){if(!p.visible)v=false;if(p===scene)en=true;}if(!v||!en)continue;const S=cszFicha(g);if(!S||!S.hd.parent||!S.hd.visible)continue;
  let h=true;for(let p=S.hd.parent;p&&p!==g;p=p.parent)if(!p.visible)h=false;if(!h)continue;
  S.g=g;S.pz=[];g.traverseVisible(o=>{if(o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&!o.userData.ffProxy&&o.material&&!Array.isArray(o.material))S.pz.push(o);});
  const k=cszClave(S);if(!S.me||S.k!==k){S.k=k;const G=cszGeo(k);if(S.me)S.me.geometry=G;else S.me=cszHijo(S,G,cszMat(S,G));}
  const gs=u.gs;S.qt=[S.hd,S.ojos,S.pelo,S.barba].concat(S.cara).filter(Boolean);if(gs){if(gs.brows)S.qt.push(gs.brows.l,gs.brows.r);if(gs.mouth)S.qt.push(gs.mouth);}
  if(S.pel||S.casco||!S.pelo)S.qt=S.qt.filter(o=>o!==S.pelo);
  {const M=S.me.material.userData;cszLin(S.piel.color,M.uS.value);cszLin(S.cH,M.uH.value);}L.push(S);}
 CSZ.L=L;}
function cszPon(){const now=performance.now();if(now>CSZ.t){CSZ.t=now+300;cszLista();}fsnVista();let n=0;const seg=now/1000;
 for(const S of CSZ.L){const g=S.g;S.sw=null;if(!g.parent||g.userData.ffMid||!S.hd.parent||!fsnSeVe(g,0.9))continue;const gs=g.userData.gs,M=S.me.material.userData,s=(seg+S.uv*37)%(3.2+S.uv*2.5);M.uBk.value=s<0.13?0.92:0;M.uTalk.value=gs&&gs.mouth&&gs.mouth.visible?1:0;
  if(gs&&gs.brows){M.uExp.value.set(Math.max(-0.006,Math.min(0.008,gs.brows.l.position.y-gs.brows.y0)),-(gs.brows.l.rotation.z-0.14)*0.8);}
  const w=S.sw=[];for(const o of S.qt)if(o.visible){o.visible=false;w.push(o);}S.mt=[];for(const o of S.pz){const t=cszTono(o.material);if(t){S.mt.push(o,o.material);o.material=t;}}S.me.visible=true;n++;}
 CSZ.n=n;}
function cszQuita(){for(const S of CSZ.L){if(!S.sw)continue;for(const o of S.sw)o.visible=true;for(let i=0;i<S.mt.length;i+=2)S.mt[i].material=S.mt[i+1];S.me.visible=false;S.sw=null;}}
{const R=renderer.render;renderer.render=function(sc,cam){if(sc!==scene||cam!==camera||CSZ.in)return R.apply(this,arguments);const on=cszOn();if(on!==CSZ.act){CSZ.act=on;try{for(const g of FF.reg)if(g.userData.ffMid)ffApply(g,false);}catch(e){cszErr(e);}}if(!on)return R.apply(this,arguments);
 CSZ.in=true;try{try{cszPon();}catch(e){cszErr(e);}return R.apply(this,arguments);}finally{cszQuita();CSZ.in=false;}};}
// ---------- de lejos: la cabeza con el color en los vértices, dentro de la copia de una malla
let CSZ_M=null;
function cszLejos(S){const k=cszClave(S),q=k+'|'+S.piel.color.getHexString()+'|'+S.cH.getHexString();if(S.far&&S.fk===q)return S.far;let G=CSZ.far.get(q);
 if(!G){const B=cszGeo(k,1),P=B.attributes.position,C=B.attributes.color,U=B.attributes.uv,n=P.count,c=new Float32Array(n*3),h=S.cH.clone(),l=h.r*.3+h.g*.59+h.b*.11;if(l>0.27)h.multiplyScalar(0.27/l);
  for(let i=0;i<n;i++){const u=U.getX(i),pe=u>12.5||u<10.5&&(C.getY(i)>0.5||C.getZ(i)>0.5),x=pe?h:S.piel.color;c[i*3]=x.r;c[i*3+1]=x.g;c[i*3+2]=x.b;}
  // los ojos, dos gotas oscuras
  const pos=[...P.array],nor=[...B.attributes.normal.array],cc=[...c],ix=[...B.index.array],ey=B.userData.fs.ey;for(const l of[-1,1]){const E=new THREE.SphereGeometry(1,6,4),p=E.attributes.position,o=pos.length/3;for(let i=0;i<p.count;i++){pos.push(l*0.0385+p.getX(i)*0.0125,ey+p.getY(i)*0.019,0.108+p.getZ(i)*0.008);nor.push(0,0,1);cc.push(0.03,0.02,0.015);}for(const i of E.index.array)ix.push(i+o);E.dispose();}
  G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));G.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));G.setIndex(ix);if(CSZ.far.size>200)CSZ.far.clear();CSZ.far.set(q,G);}
 if(!CSZ_M)CSZ_M=new THREE.MeshLambertMaterial({vertexColors:true});S.fk=q;if(S.far)S.far.geometry=G;else S.far=cszHijo(S,G,CSZ_M);return S.far;}
{const f=ffParts;ffParts=function(g){const L=f.apply(this,arguments);if(!CSZ.act)return L;try{const S=cszFicha(g);if(!S||!S.hd.parent||!S.hd.visible)return L;const x=new Set([S.hd,S.ojos,S.barba].filter(Boolean));if(S.pelo&&!S.pel&&!S.casco)x.add(S.pelo);const gs=g.userData.gs,y=new Set(S.cara);if(gs&&gs.brows){y.add(gs.brows.l);y.add(gs.brows.r);}if(gs&&gs.mouth)y.add(gs.mouth);
  const R=L.filter(m=>!y.has(m)&&!x.has(m.parent)&&!x.has(m));if(R.length===L.length)return L;R.push(cszLejos(S));return R;}catch(e){cszErr(e);return L;}};}
function cszReport(){return 'Cabezas sencillas en figuras de piezas: '+(cszOn()?CSZ.n+' cerca · '+CSZ.geo.size+' formas · '+CSZ.far.size+' para lejos':'apagadas')+(CSZ.err?' · error: '+CSZ.err:'');}
