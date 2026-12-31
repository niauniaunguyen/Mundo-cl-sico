// ============================================================ OPTIMIZACIÓN 6 (5/12): diez propuestas, a partir de las pruebas del mini-PC (Intel N100)
// Medido en el Ágora (navegador de pruebas): ~1.280 llamadas de dibujo, de ellas ~470 de figuras de piezas (personajes quietos de 186 y
// paseantes: 15 piezas cada uno) y ~350 de cajas, cilindros y piezas sueltas dentro de los grupos de los edificios; la actualización de
// matrices de la escena, 10-12 ms por imagen; floorAt y la consulta de paso de las personas, los que más tiempo propio gastaban.
//  O1 FIGURAS DE UNA MALLA: a partir de unos metros (bajo 22, medio 30, alto 45), cada figura de piezas se dibuja con una copia de una sola
//     malla y un material, con los colores de cada pieza (y la cenefa, el clavus, la praetexta, el hombro al aire) pintados en los vértices.
//     Los personajes quietos, entera (1 llamada en vez de ~15); los que andan, todo menos las piernas, que siguen moviéndose (3-5).
//     La copia se comparte entre figuras iguales. De cerca vuelven las piezas (gestos, respiración, cara que se gira).
//  O2 PIEZAS SUELTAS FUNDIDAS POR CASILLAS DE 64 M (niveles bajo y medio): en los grupos quietos cerca del jugador, las piezas pequeñas
//     anónimas de todos los grupos de la casilla que comparten material se juntan en una malla. Las piezas no se quitan, solo se apartan
//     de la vista: si un grupo se oculta o se mueve (épocas, interiores, misiones), la casilla se deshace sola.
//  O3 CONGELAR AL EMPEZAR: al arrancar, todo lo quieto se congela de una vez (antes, el vigilante de 279 necesitaba tres vueltas: segundos
//     en un equipo lento); y los personajes quietos lejanos (que 279 no congelaba porque giran la cabeza o gesticulan de cerca) dejan de
//     recalcular sus ~20 matrices por imagen mientras se ven con su copia de una malla.
//  O4 floorAt: las plataformas, en una rejilla de 32 m (001_terreno).
//  O5 CONSULTA DE PASO (isFree): la altura del centro se calcula una vez y no nueve (013); y aquí, el resultado se guarda por casillas de
//     20 cm durante 20 s para los pasos de las personas (las paredes no se mueven).
//  O6 BÚSQUEDAS POR CERCANÍA: la de fuentes usa las casillas de 40 m que ya tenía ATR (174); la flecha y el rótulo del lugar o la esfera
//     más cercanos se recalculan cada 0,25 s y no en cada imagen.
//  O7 RESOLUCIÓN GUIADA POR LA GRÁFICA: con el tiempo de la tarjeta medido (279, K11G), la calidad automática (189) sabe qué baja: si la
//     tarjeta va holgada y lo que pesa es el procesador, no baja la resolución (no ayudaría) sino el detalle; si la tarjeta es la que no
//     llega, baja la resolución hasta el 50 %.
//  O8 MATERIALES COMPARTIDOS Y SOMBREADORES PREPARADOS: las piezas fijas con un material Lambert sencillo pasan al de la caché común
//     lam(color) (menos cambios de estado); y al empezar se compilan de una vez los sombreadores de lo que hay a la vista.
//  O9 MEMORIA DE LA TARJETA: lo que el descarte por distancia (113) ha sacado de la escena y está a más de 1,5 km suelta sus formas de la
//     tarjeta gráfica (si vuelve a verse, se suben de nuevo solas); importa en los equipos con memoria compartida.
//  O10 CAMINO DEL GUÍA REPARTIDO ENTRE FOTOGRAMAS: la búsqueda A* de 157 avanza como mucho 3 ms por imagen. (No va en un Web Worker porque
//     consulta las paredes, la altura del suelo y las plataformas, que viven en el hilo principal: copiarlas costaría más que buscar.)
const OP6ON=!(typeof location!=='undefined'&&/[?&]op6=0/.test(location.search));   // ?op6=0: sin estas optimizaciones (para comparar)
const OP6={fuse:0,fuseGeo:0,mid:0,frz:0,grp:0,pieces:0,meshes:0,mats:0,compMs:0,frzAll:0,frzMs:0,freed:0,gpu:'',isfHit:0,isfMiss:0,err:null};
function op6Err(e){if(!OP6.err)OP6.err=String(e&&e.message||e).slice(0,140);}
// ---------------------------------------------------------------- O1 + O3: figuras de una malla
const FF={farD:70,mat:null,geo:new Map(),cols:new Map(),list:[],t:0,i:0,near:{bajo:10,medio:30,alto:45},v:new THREE.Vector3(),c:new THREE.Color()};
function ffMat(){return FF.mat||(FF.mat=new THREE.MeshLambertMaterial({vertexColors:true}));}
function ffNear(){try{return FF.near[k9Tier()]||45;}catch(e){return 45;}}
function ffC(h){let c=FF.cols.get(h);if(!c){c=new THREE.Color(h);FF.cols.set(h,c);}return c;}
function ffParts(g,keepLegs){const u=g.userData,legRoot=keepLegs&&u.legs&&u.legs[0]?u.legs[0].parent:null,out=[];
  const walk=o=>{if(o===legRoot||o.userData.ffProxy||!o.visible)return;
    if(o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&o.geometry&&o.geometry.attributes&&o.geometry.attributes.position&&o.geometry.attributes.normal&&o.material&&!Array.isArray(o.material)&&!o.material.transparent&&o.material.type!=='ShaderMaterial')out.push(o);
    for(const c of o.children)walk(c);};
  for(const c of g.children)walk(c);return out;}
// el color de un vértice: el del material por el de los vértices (sombreado horneado, 009) y la textura de pliegues (de media, 0,85);
// con las mismas reglas que el sombreador de personMat para las zonas de otro color
function ffColor(t,G,i,out){const ca=t.vertexColors?G.attributes.color:null,pm=t.userData&&t.userData.pm;let c=t.color,tex=t.map?0.85:1;
  if(pm&&pm.kind==='cloth'&&pm.o){const o=pm.o,P=G.attributes.position,x=P.getX(i),y=P.getY(i);
    if(o.clavus&&y>0.42&&y<1.62&&Math.abs(Math.abs(x)-0.085)<(o.clavus==='lati'?0.03:0.011))c=ffC(PURPURA);
    if(o.praet){const dg=y-(1.3-x*0.8);if((Math.abs(dg)<0.024&&y>0.7)||(y>0.1&&y<0.155))c=ffC(PURPURA);}
    if(o.bare==='exo'&&y>1.14&&x>-0.01+(1.63-y)*0.72){c=ffC(o.skin||'#c99a74');tex=1;}
    if(o.bare==='chest'){if(y>1.02){c=ffC(o.skin||'#c99a74');tex=1;}else c=ffC(o.drape||('#'+t.color.getHexString()));}
    if(o.border){const bh=y-(o.by||0.05);if((bh>0.03&&bh<0.085)||(bh>0.11&&bh<0.125))c=ffC(o.border);}}
  out.copy(c).multiplyScalar(tex);if(ca){out.r*=ca.getX(i);out.g*=ca.getY(i);out.b*=ca.getZ(i);}return out;}
// (v578) la ropa egipcia (009, 'kilt' y 'tir') no pinta la tela por encima del pecho o la cintura: esos triángulos no entran en la copia (sin
// esto, de lejos, quien llevaba el torso desnudo salía con una túnica blanca)
function ffCorta(t,G){const pm=t.userData&&t.userData.pm,b=pm&&pm.kind==='cloth'&&pm.o&&pm.o.bare;if(b!=='kilt'&&b!=='tir')return null;const P=G.attributes.position;
  return (i,j,k)=>{const y=(P.getY(i)+P.getY(j)+P.getY(k))/3;if(b==='kilt')return y>1.035;const x=Math.abs(P.getX(i)+P.getX(j)+P.getX(k))/3;return y>1.33&&!(x>0.062&&x<0.108&&y<1.52);};}
function ffMerge(parts,mats){let nv=0,ni=0;for(const m of parts){const A=m.geometry.attributes.position;nv+=A.count;ni+=m.geometry.index?m.geometry.index.count:A.count;}
  const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),col=new Float32Array(nv*3),idx=nv>65535?new Uint32Array(ni):new Uint16Array(ni),v=FF.v,C=FF.c,nm=new THREE.Matrix3();let o=0,q=0;
  parts.forEach((m,pi)=>{const G=m.geometry,PA=G.attributes.position,NA=G.attributes.normal,n=PA.count,M=mats[pi];nm.getNormalMatrix(M);
    for(let i=0;i<n;i++){const k=(o+i)*3;v.fromBufferAttribute(PA,i).applyMatrix4(M);pos[k]=v.x;pos[k+1]=v.y;pos[k+2]=v.z;
      v.fromBufferAttribute(NA,i).applyMatrix3(nm).normalize();nor[k]=v.x;nor[k+1]=v.y;nor[k+2]=v.z;ffColor(m.material,G,i,C);col[k]=C.r;col[k+1]=C.g;col[k+2]=C.b;}
    const q0=q,no=ffCorta(m.material,G);if(no){const I=G.index?G.index.array:null,N=I?I.length:n;for(let k=0;k<N;k+=3){const a=I?I[k]:k,b=I?I[k+1]:k+1,c=I?I[k+2]:k+2;if(!no(a,b,c)){idx[q++]=a+o;idx[q++]=b+o;idx[q++]=c+o;}}}
    else if(G.index){const I=G.index.array;for(let k=0;k<I.length;k++)idx[q++]=I[k]+o;}else for(let i=0;i<n;i++)idx[q++]=o+i;
    if(M.determinant()<0)for(let t=q0;t<q;t+=3){const a=idx[t+1];idx[t+1]=idx[t+2];idx[t+2]=a;}
    o+=n;});
  const NG=new THREE.BufferGeometry();NG.setAttribute('position',new THREE.BufferAttribute(pos,3));NG.setAttribute('normal',new THREE.BufferAttribute(nor,3));NG.setAttribute('color',new THREE.BufferAttribute(col,3));
  NG.setIndex(new THREE.BufferAttribute(q<ni?idx.slice(0,q):idx,1));NG.computeBoundingSphere();return NG;}
function ffBuild(g,keepLegs){const parts=ffParts(g,keepLegs);if(parts.length<3)return null;
  g.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(g.matrixWorld).invert();
  const mats=parts.map(m=>new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld));
  const key=parts.map((m,i)=>m.geometry.id+':'+m.material.id+':'+mats[i].elements.map(v=>Math.round(v*400)).join(',')).join('|');
  let G=FF.geo.get(key);if(!G){if(FF.geo.size>800)FF.geo.clear();G=ffMerge(parts,mats);FF.geo.set(key,G);OP6.fuseGeo++;}
  const P=new THREE.Mesh(G,ffMat());P.userData.ffProxy=1;P.userData.noMerge=1;P.userData.noInst=1;P.userData.noRoof=1;P.castShadow=true;P.matrixAutoUpdate=false;g.add(P);P.updateMatrixWorld(true);lySet(P,4,true);
  OP6.fuse++;return {P,parts,n:parts.length};}
// copia simplificada para lejos: los vértices que caen en el mismo cubito de 6 cm se juntan en uno (se queda el primero, con su color)
FF.dec=new WeakMap();FF.tri=[0,0];
function ffDec(G){let D=FF.dec.get(G);if(D)return D;const P=G.attributes.position,N=G.attributes.normal,C=G.attributes.color,I=G.index.array,cs=0.06,map=new Int32Array(P.count),K=new Map(),pos=[],nor=[],col=[],idx=[];
  for(let i=0;i<P.count;i++){const k=Math.round(P.getX(i)/cs)+','+Math.round(P.getY(i)/cs)+','+Math.round(P.getZ(i)/cs);let j=K.get(k);
    if(j===undefined){j=pos.length/3;K.set(k,j);pos.push(P.getX(i),P.getY(i),P.getZ(i));nor.push(N.getX(i),N.getY(i),N.getZ(i));col.push(C.getX(i),C.getY(i),C.getZ(i));}map[i]=j;}
  for(let t=0;t<I.length;t+=3){const a=map[I[t]],b=map[I[t+1]],c=map[I[t+2]];if(a!==b&&b!==c&&a!==c)idx.push(a,b,c);}
  D=new THREE.BufferGeometry();D.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));D.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));D.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  D.setIndex(pos.length/3>65535?new THREE.Uint32BufferAttribute(idx,1):new THREE.Uint16BufferAttribute(idx,1));D.computeBoundingSphere();FF.dec.set(G,D);FF.tri[0]+=I.length/3;FF.tri[1]+=idx.length/3;return D;}
function ffFarMake(g,F){const Q=new THREE.Mesh(ffDec(F.P.geometry),ffMat());Q.userData.ffProxy=1;Q.userData.noMerge=1;Q.userData.noInst=1;Q.userData.noRoof=1;Q.castShadow=true;Q.matrixAutoUpdate=false;
  g.add(Q);Q.updateMatrixWorld(true);lySet(Q,4,true);F.Pf=Q;}
function ffStale(g,F){if(F.parts.length!==ffParts(g,!g.userData.npb).length)return true;for(const m of F.parts){let p=m;while(p&&p!==g)p=p.parent;if(!p)return true;}return false;}
// O3: un personaje quieto, visto con su copia, no recalcula matrices; si alguien lo mueve, se nota en la siguiente vuelta
function ffFreeze(g,on){const u=g.userData;if(on){g.updateMatrixWorld(true);g.traverse(c=>{c.matrixAutoUpdate=false;});u.ffFz=[g.position.x,g.position.y,g.position.z,g.rotation.y,g.scale.y];OP6.frz++;}
  else{g.traverse(c=>{c.matrixAutoUpdate=true;});g.matrixWorldNeedsUpdate=true;u.ffFz=null;OP6.frz--;}}
function ffWatch(g){const f=g.userData.ffFz;if(!f)return;if(f[0]!==g.position.x||f[1]!==g.position.y||f[2]!==g.position.z||f[3]!==g.rotation.y||f[4]!==g.scale.y){g.updateMatrix();g.updateMatrixWorld(true);f[0]=g.position.x;f[1]=g.position.y;f[2]=g.position.z;f[3]=g.rotation.y;f[4]=g.scale.y;}}
function ffApply(g,mid){const u=g.userData;
  if(mid){if(u.ffMid)return;if(u.ff&&ffStale(g,u.ff)){if(u.ff.P.parent)u.ff.P.parent.remove(u.ff.P);if(u.ff.Pf&&u.ff.Pf.parent)u.ff.Pf.parent.remove(u.ff.Pf);u.ffFar=false;u.ff=undefined;}
    if(u.ff===undefined)u.ff=ffBuild(g,!u.npb)||0;if(!u.ff)return;
    u.ffMid=1;for(const m of u.ff.parts)lySet(m,4,true);lySet(u.ff.P,4,false);OP6.mid++;if(u.npb&&!u.ffFz)ffFreeze(g,true);}
  else{if(!u.ffMid)return;u.ffMid=0;if(u.ff.Pf)lySet(u.ff.Pf,4,true);u.ffFar=false;if(u.ffFz)ffFreeze(g,false);for(const m of u.ff.parts)lySet(m,4,false);lySet(u.ff.P,4,true);OP6.mid--;}}
function ffEligible(o){const u=o.userData;return !!(u&&u.arms&&u.legs&&!u.bp&&!u.bp1&&!u.bpf&&!u.statue&&!u.pj&&!u.noFuse&&!(MG6&&MG6.claim&&MG6.claim.has(o))&&!(typeof OB!=='undefined'&&o===OB.g)&&!(typeof AVATAR!=='undefined'&&(o===AVATAR.walk||o===AVATAR.rider)));}
// plan 30 fps (6/12): también las figuras que van dentro de un grupo (puestos, callejuelas, estatuas de personas, escenas): antes solo
// se miraban las que cuelgan directamente de la escena, y las demás seguían con sus 13-21 piezas (unas 250 llamadas en el Ágora)
FF.reg=new Set();{const f=makePerson;makePerson=function(){const g=f.apply(this,arguments);try{if(g&&g.userData&&g.userData.arms)FF.reg.add(g);}catch(e){}return g;};}
function ffOn(g){for(let p=g.parent;p;p=p.parent)if(p===scene)return true;return false;}
function ffList(){const L=scene.children.filter(ffEligible);for(const g of FF.reg)if(g.parent&&g.parent!==scene&&ffEligible(g)&&ffOn(g))L.push(g);
  if(FF.reg.size>6000)for(const g of FF.reg)if(!g.parent)FF.reg.delete(g);
  // solo las de menos de 650 m (las demás no se ven o son un punto), de la más cercana a la más lejana: antes se repartía el trabajo
  // entre unas 1.900 figuras de todo el mapa y las del Ágora tardaban minutos en tener su copia
  const cx=camera.position.x,cz=camera.position.z,D=new Map();for(const g of L){const e=g.matrixWorld.elements;D.set(g,(e[12]-cx)**2+(e[14]-cz)**2);}
  FF.i=-1;return L.filter(g=>D.get(g)<650*650).sort((a,b)=>D.get(a)-D.get(b));}
gfHook('341_figuras_de_una_malla',function(dt){if(!OP6ON||typeof state==='undefined'||!state||ui==='start'||ui==='episode')return;
  FF.t-=dt;if(FF.t<=0){FF.t=4;try{FF.list=ffList();}catch(e){op6Err(e);}}
  const L=FF.list,N=L.length;if(!N)return;const nr=ffNear(),cx=camera.position.x,cz=camera.position.z,t0=performance.now();let built=0;
  for(let k=0;k<Math.min(N,FF.per||60);k++){if(k>3&&performance.now()-t0>3)break;   /* (v569) el repaso entero también tiene tope de tiempo: hacer copias lejanas no lo tenía */FF.i=(FF.i+1)%N;const g=L[FF.i];if(!g||!g.parent||(g.parent!==scene&&!ffOn(g)))continue;const u=g.userData,e=g.matrixWorld.elements;
    const d=Math.hypot(e[12]-cx,e[14]-cz),mid=d>(u.ffMid?nr*0.9:nr);
    if(mid&&!u.ffMid&&u.ff===undefined){if(built>=6||(built>=1&&performance.now()-t0>3))continue;built++;}
    try{ffApply(g,mid);if(u.ffFz)ffWatch(g);
      // plan 30 fps (7/12): lejos, la copia simplificada (informe 10: las figuras de más de 90 m eran ~180.000 triángulos en el Ágora)
      if(u.ffMid&&u.ff){const far=d>(u.ffFar?FF.farD-8:FF.farD);if(far!==!!u.ffFar&&(!far||u.ff.Pf||built<6)){if(far&&!u.ff.Pf){built++;ffFarMake(g,u.ff);}if(u.ff.Pf){u.ffFar=far;lySet(u.ff.P,4,far);lySet(u.ff.Pf,4,!far);}}}}catch(e){op6Err(e);}}});
// ---------------------------------------------------------------- O2: piezas sueltas fundidas por casillas de 64 m (niveles bajo y medio)
// Cada edificio tiene pocas piezas de cada material (de media, 8 piezas repartidas en varios): fundirlas edificio a edificio apenas ahorra.
// Se juntan las de todos los grupos quietos de una casilla. Las piezas no se quitan: se apartan de la vista (lySet, bit 4) y siguen en su
// grupo para las paredes, los tejados, el detalle por distancia y lo tapado; si un grupo se oculta, sale de la escena o se mueve (épocas,
// interiores, misiones), o una pieza se oculta, la casilla se deshace y vuelven las piezas.
const MG6={R:230,cells:new Map(),bad:new Map(),q:[],t:0,chk:0,cx:null,cz:null,S:64,claim:new Map(),mv:new WeakSet(),re:0};   // mv: grupos que se han movido alguna vez (351: ya no entran, en vez de estropear toda su casilla)   // claim: grupo → casilla que lo tiene fundido (las de cerca y las lejanas de 351 no se pisan)
function mg6Ok(m,top){if(!memElig(m)||m.isSkinnedMesh)return false;const G=m.geometry;if(!G.attributes.normal||G.attributes.position.count>(MG6.maxV||400)||G.attributes.position.count<3||G.attributes.uv2)return false;   /* maxV: 352 deja piezas de hasta 2.000 vértices (estatuas de figura nueva) */
  for(let p=m.parent;p&&p!==top;p=p.parent){if(p.name||!p.visible||p.isSkinnedMesh||p.isBone)return false;for(const k in p.userData)if(!MEM_UD.has(k))return false;}return true;}
const MG6_UD=new Set(['_cs','r23sh','cbL','instDone','noCol']);
function mg6Top(o){if(o.parent!==scene||!o.visible||k11Dyn(o))return false;if(o.isMesh)return !o.children.length&&memElig(o);if(!o.isGroup&&o.type!=='Object3D')return false;
  for(const k in o.userData)if(!MG6_UD.has(k))return false;if(MG6.mv.has(o))return false;try{if(INSG.mv&&INSG.mv.has(o))return false;}catch(e){}return true;}
function mg6Build(key,groups){const B=new Map(),src=[];
  for(const top of groups){top.updateMatrixWorld(true);let n=0;
    top.traverse(m=>{if((m===top&&!top.isMesh)||!m.isMesh||!mg6Ok(m,top))return;const G=m.geometry,mt=m.material,uv=!!G.attributes.uv&&!!(mt.map||mt.normalMap||mt.bumpMap||mt.alphaMap),col=!!G.attributes.color;
      const pl=typeof mtuPlain==='function'&&mtuPlain(mt);   /* 368: los de color liso, todos juntos con el color en los vértices */
      const k=(pl?'LISO':mt.uuid)+'|'+(uv&&!pl?1:0)+(col||pl?1:0)+(m.castShadow?1:0)+(m.receiveShadow?1:0);let b=B.get(k);if(!b)B.set(k,b={mt:pl?mtuMat(mt):mt,uv:uv&&!pl,col:col||pl,pl,cs:m.castShadow,rs:m.receiveShadow,L:[]});b.L.push(m);n++;});
    if(n){const e=top.matrixWorld.elements;src.push({g:top,x:top.position.x,z:top.position.z,ry:top.rotation.y,nest:top.parent!==scene,wx:e[12],wz:e[14],wy:e[13]});}}
  for(const s of src)MG6.claim.set(s.g,key);
  const made=[],pieces=[],v=new THREE.Vector3(),nm=new THREE.Matrix3();
  for(const b of B.values()){if(b.L.length<(MG6.minP||4))continue;let nv=0,ni=0;for(const m of b.L){const G=m.geometry;nv+=G.attributes.position.count;ni+=G.index?G.index.count:G.attributes.position.count;}
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=b.uv?new Float32Array(nv*2):null,C=b.col?new Float32Array(nv*3):null,X=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let o=0,q=0;
    for(const m of b.L){const G=m.geometry,pa=G.attributes.position,na=G.attributes.normal,n=pa.count,mm=m.matrixWorld;nm.getNormalMatrix(mm);
      for(let i=0;i<n;i++){const k=(o+i)*3;v.fromBufferAttribute(pa,i).applyMatrix4(mm);P[k]=v.x;P[k+1]=v.y;P[k+2]=v.z;v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();N[k]=v.x;N[k+1]=v.y;N[k+2]=v.z;}
      if(U){const ua=G.attributes.uv;for(let i=0;i<n;i++){U[(o+i)*2]=ua.getX(i);U[(o+i)*2+1]=ua.getY(i);}}
      if(C){const cc=b.pl?m.material.color:null,ca=(!b.pl||m.material.vertexColors)?G.attributes.color:null;for(let i=0;i<n;i++){const r=ca?ca.getX(i):1,g2=ca?ca.getY(i):1,bl=ca?ca.getZ(i):1;C[(o+i)*3]=cc?r*cc.r:r;C[(o+i)*3+1]=cc?g2*cc.g:g2;C[(o+i)*3+2]=cc?bl*cc.b:bl;}}
      const q0=q;if(G.index){const ia=G.index.array;for(let i=0;i<ia.length;i++)X[q++]=ia[i]+o;}else for(let i=0;i<n;i++)X[q++]=o+i;
      if(mm.determinant()<0)for(let t=q0;t<q;t+=3){const a=X[t+1];X[t+1]=X[t+2];X[t+2]=a;}
      o+=n;}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));if(U)G.setAttribute('uv',new THREE.BufferAttribute(U,2));if(C)G.setAttribute('color',new THREE.BufferAttribute(C,3));
    G.setIndex(new THREE.BufferAttribute(X,1));G.computeBoundingBox();G.computeBoundingSphere();
    const M=new THREE.Mesh(G,b.mt);M.castShadow=b.cs;M.receiveShadow=b.rs;M.matrixAutoUpdate=false;M.userData.mg6=b.L.length;M.userData.noMerge=1;M.userData.noInst=1;M.userData.noSeal=1;M.userData.noRoof=1;M.userData.noCull=1;
    made.push(M);for(const m of b.L)pieces.push(m);}
  if(!made.length){for(const s of src)if(MG6.claim.get(s.g)===key)MG6.claim.delete(s.g);return null;}
  for(const M of made){scene.add(M);M.updateMatrixWorld(true);}for(const m of pieces)lySet(m,4,true);
  const C={key,M:made,pieces,src};MG6.cells.set(key,C);OP6.grp++;OP6.pieces+=pieces.length;OP6.meshes+=made.length;return C;}
function mg6Undo(C,bad){if(C.ap){C.ap=false;MG6F.n--;for(const M of C.M)lySet(M,16,false);}for(const s of C.src)if(MG6.claim.get(s.g)===C.key)MG6.claim.delete(s.g);for(const M of C.M){if(M.parent)M.parent.remove(M);try{M.geometry.dispose();}catch(e){}}for(const m of C.pieces)lySet(m,4,false);
  MG6.cells.delete(C.key);OP6.pieces-=C.pieces.length;OP6.meshes-=C.M.length;OP6.grp--;if(bad){MG6.bad.set(C.key,performance.now());OP6.undone=(OP6.undone||0)+1;}}
// (v570) el descarte (113, 319) saca de la escena un grupo mientras lo tapa algo o queda lejos y lo devuelve luego. Eso deshacía la casilla
// entera y todas las demás piezas volvían a dibujarse una a una: en el Ágora, de 84 casillas quedaban 9 a los 40 s de llegar, y se volvía a
// empezar cada 5 s. Ahora la casilla sigue fundida; si TODOS sus grupos están apartados, se aparta también (lySet 16). Si el juego quita el
// grupo de verdad (scene.remove), 113 lo da de baja y la casilla se deshace como siempre. ?cd=0 (o ?nuevo=0) lo deja como antes.
const MG6F={off:/[?&](cd|nuevo)=0/.test(location.search),n:0};
function mg6Fuera(g){if(MG6F.off||typeof CULL==='undefined'||g.parent)return false;const e=CULL.idx.get(g);return !!(e&&e.out&&!e.gone);}
// lo que se oculta a ratos no vuelve a entrar en ninguna casilla, y la suya se rehace enseguida sin él (antes: un minuto entera sin fundir)
function mg6Aparta(g,why){if(MG6F.off||!g)return why;MG6.mv.add(g);MG6F.ap=(MG6F.ap|0)+1;return 'movido';}
function mg6Asoma(C){if(MG6F.off)return;let v=false;for(const s of C.src)if(s.nest||s.g.parent===scene){v=true;break;}if(!!C.ap===!v)return;C.ap=!v;MG6F.n+=v?-1:1;for(const M of C.M)lySet(M,16,!v);}
// Muchos grupos están en el origen (0, 0) y llevan las coordenadas del mundo en sus piezas: contarlos por su posición los metía en casillas de
// otro sitio, y el suelo y los puestos del Ágora quedaban en una casilla LEJANA (383: sin texturas ni cosas pequeñas) estando tú encima.
// No se notaba porque el descarte la deshacía. Aquí, su centro y su radio de verdad (los que ya midió 113; si no, se miden una vez).
const MG6P={o:new WeakMap(),b:new THREE.Box3(),s:new THREE.Sphere()};
function mg6Sitio(o){const x=o.position.x,z=o.position.z;if(MG6F.off)return {x,z,r:0};const e=typeof CULL!=='undefined'&&CULL.idx.get(o);if(e&&e.px===x&&e.pz===z)return {x:e.cx,z:e.cz,r:e.r};
  if(Math.abs(x)>1||Math.abs(z)>1)return {x,z,r:0};let p=MG6P.o.get(o);if(p)return p;p={x,z,r:0};
  try{o.updateMatrixWorld(true);MG6P.b.setFromObject(o);if(!MG6P.b.isEmpty()){MG6P.b.getBoundingSphere(MG6P.s);p={x:MG6P.s.center.x,z:MG6P.s.center.z,r:MG6P.s.radius};MG6P.o.set(o,p);}}catch(err){}return p;}
// ¿hay algo de la casilla a menos de R metros?
function mg6Cerca(C,R){const L=C.sit||(C.sit=C.src.map(s=>mg6Sitio(s.g)));for(const p of L)if(Math.hypot(p.x-player.x,p.z-player.z)-p.r<R)return true;return false;}
function mg6Valid(C){const W=OP6.why||(OP6.why={});const no=k=>{W[k]=(W[k]||0)+1;return k;};for(const s of C.src){const g=s.g;if(s.nest){/* plan 30 fps (6/12): figuras dentro de un grupo (estatuas de 352) */if(!g.parent||!ffOn(g)){no('fuera');return 'fuera';}
      for(let p=g;p&&p!==scene;p=p.parent)if(!p.visible)return no('oculto');const e=g.matrixWorld.elements;if(Math.abs(e[12]-s.wx)>0.01||Math.abs(e[13]-s.wy)>0.01||Math.abs(e[14]-s.wz)>0.01){MG6.mv.add(g);return no('movido');}continue;}
    if(g.parent!==scene){if(mg6Fuera(g)){if(!g.visible)return mg6Aparta(g,no('oculto'));continue;}no('fuera');return 'fuera';}/* sacado por el descarte por distancia (113): se rehará al volver */if(!g.visible)return mg6Aparta(g,no('oculto'));if(g.position.x!==s.x||g.position.z!==s.z||g.rotation.y!==s.ry){MG6.mv.add(g);return no('movido');}}
  for(const m of C.pieces){if(!m.visible){let g=m;while(g&&!C.src.some(s=>s.g===g))g=g.parent;return mg6Aparta(g,no('pieza oculta'));}if(!m.parent&&!mg6Fuera(m))return no('pieza quitada');}return true;}
function mg6Tick(dt){let tier='alto';try{tier=k9Tier();}catch(e){}
  if(tier==='alto'){if(MG6.cells.size)for(const C of [...MG6.cells.values()])mg6Undo(C,false);return;}
  // vigilar las casillas hechas (cada medio segundo)
  MG6.chk-=dt;if(MG6.chk<=0){MG6.chk=0.5;for(const C of [...MG6.cells.values()]){if(C.far||C.stf)continue;/* las de estatuas (352) se vigilan allí: antes se deshacían a más de 290 m y 352 las rehacía cada 1,2 s */let far=false;try{const s=C.src[0];far=Math.hypot(s.x-player.x,s.z-player.z)>MG6.R+60;/* 351 (6/12): antes 190 m */}catch(e){}if(far)mg6Undo(C,false);else{const r=mg6Valid(C);if(r!==true){mg6Undo(C,r!=='fuera'&&r!=='movido');if(r==='movido')MG6.cx=null;}}}}
  if(Math.abs(player.x)>6000||Math.abs(player.z)>6000)return;
  MG6.t-=dt;if(MG6.t>0)return;MG6.t=MG6.q.length&&MG6.tq?MG6.tq:0.7;const S=MG6.S;if(!MG6.q.length){MG6.re-=0.7;if(MG6.re<=0){MG6.re=5;MG6.cx=null;}}   // 351: lo que vuelve a la escena (113) también se funde
  if(MG6.cx===null||Math.hypot(player.x-MG6.cx,player.z-MG6.cz)>60){MG6.cx=player.x;MG6.cz=player.z;const R2=MG6.R*MG6.R,byC=new Map();
    for(const o of scene.children){if(!(o.isGroup||o.isMesh)||(o.position.x-player.x)**2+(o.position.z-player.z)**2>R2)continue;let k=Math.floor(o.position.x/S)+','+Math.floor(o.position.z/S);if(MG6.cells.has(k)){if(!MG6.extra||MG6.claim.has(o))continue;let i=0,k0=k;while(MG6.cells.has(k)&&i<3)k=k0+'+'+(++i);if(MG6.cells.has(k))continue;}   /* 368: lo que llega a una casilla ya fundida va a otra casilla «extra» */let L=byC.get(k);if(!L)byC.set(k,L=[]);L.push(o);}
    MG6.q=[...byC.entries()].sort((a,b)=>{const d=k=>{const[i,j]=k.split('+')[0].split(',').map(Number);return((i+0.5)*S-player.x)**2+((j+0.5)*S-player.z)**2;};return d(b[0])-d(a[0]);});}
  const t0=performance.now();while(MG6.q.length&&performance.now()-t0<5){const[k,L]=MG6.q.pop();if(MG6.cells.has(k))continue;const bt=MG6.bad.get(k);if(bt&&performance.now()-bt<60000)continue;
    try{const ok=L.filter(o=>mg6Top(o)&&!MG6.claim.has(o));if(ok.length){if(!mg6Build(k,ok)&&MG6.extra)MG6.bad.set(k,performance.now());}}catch(e){op6Err(e);}}}
gfHook('341_piezas_fundidas',function(dt){try{if(OP6ON&&typeof state!=='undefined'&&state&&ui!=='start'&&ui!=='episode')mg6Tick(dt);}catch(e){op6Err(e);}});
// ---------------------------------------------------------------- O3 (arranque) + O8: congelar todo lo quieto, materiales comunes, sombreadores
const OP6S={done:false,t:0};
function op6Start(){OP6S.done=true;
  // materiales: las piezas fijas y anónimas con un Lambert sencillo pasan al de la caché común (como hace 331 con los sueños)
  try{const t0=performance.now();scene.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||m.isSkinnedMesh||Array.isArray(m.material)||m.name)return;for(const k in m.userData)if(!MEM_UD.has(k))return;
    const t=m.material;if(!t||t.type!=='MeshLambertMaterial'||t.map||t.transparent||t.vertexColors||t.side!==THREE.FrontSide||(t.emissive&&t.emissive.getHex()!==0)||t.alphaTest>0||t.onBeforeCompile!==THREE.Material.prototype.onBeforeCompile||Object.keys(t.userData).length)return;
    for(let p=m.parent;p&&p!==scene;p=p.parent){const u=p.userData||{};if(u.arms||u.legs||u.npb||u.bp||u.pj||u.statue)return;}
    const c=lam('#'+t.color.getHexString());if(c!==t&&c.onBeforeCompile===t.onBeforeCompile){m.material=c;OP6.mats++;}});OP6.matMs=Math.round(performance.now()-t0);}catch(e){op6Err(e);}
  // congelar de una vez lo quieto (el vigilante de 279 lo descongela si algo se mueve)
  try{const t0=performance.now();for(const o of scene.children){if(k11Dyn(o))continue;const S0=K11F.roots.get(o);if(S0&&(S0.fz||S0.h!==S0.h))continue;const h=k11Hash(o);if(S0&&Math.abs(S0.h-h)>1e-6)continue;if(h!==h){K11F.roots.set(o,{h:NaN,n:-1e9,fz:0});continue;}
      o.updateMatrixWorld(true);k11Set(o,false);K11F.roots.set(o,{h,n:3,fz:1});K11.frz++;OP6.frzAll++;}OP6.frzMs=Math.round(performance.now()-t0);}catch(e){op6Err(e);}
  // sombreadores: los de lo que hay a la vista, compilados ahora y no al aparecer cada cosa
  try{const t0=performance.now();compEscena();OP6.compMs=Math.round(performance.now()-t0);}catch(e){op6Err(e);}}
gfHook('341_arranque',function(dt){if(!OP6ON||OP6S.done||typeof state==='undefined'||!state||ui!=='play')return;OP6S.t+=dt;if(OP6S.t>4)op6Start();});
// ---------------------------------------------------------------- O5: la consulta de paso de las personas, guardada por casillas
const ISF={m:new Map(),t:0};
{const f=isFree;isFree=function(x,z,r){if(r!==0.3||!OP6ON)return f(x,z,r);const now=performance.now();if(now-ISF.t>20000||ISF.m.size>60000){ISF.m.clear();ISF.t=now;}
  const k=Math.round(x*5)*1e6+Math.round(z*5);let v=ISF.m.get(k);if(v===undefined){v=f(x,z,r);ISF.m.set(k,v);OP6.isfMiss++;}else OP6.isfHit++;return v;};}
// ---------------------------------------------------------------- O6: lo más cercano, cada 0,25 s
{const f=nearestSign;let t=0,r=null;nearestSign=function(){const n=performance.now();if(n-t>250||(r&&state.places.includes(r.data.id))){t=n;r=f.apply(this,arguments);}return r;};}
{const f=nearestSphere;let t=0,r=null;nearestSphere=function(){const n=performance.now();if(n-t>250||(r&&epiDone(r.data))){t=n;r=f.apply(this,arguments);}return r;};}
// ---------------------------------------------------------------- O7: la calidad automática sabe si pesa la tarjeta o el procesador
{const f=aqStep;aqStep=function(fps){try{if(K11G.ok&&!K11G.on){K11G.on=true;K11G.n=0;}
    if(K11G.ok&&K11G.n>8&&fps<30){const share=K11G.ms*fps/1000;   // fracción de cada imagen que la tarjeta está ocupada
      if(share<0.35&&AQ.lvl>0){AQ.lvl--;aqApply();OP6.gpu='procesador ('+Math.round(share*100)+' % de tarjeta): baja el detalle';AQ.log.push(Math.round(fps));return 'lvl-';}
      if(share>0.6&&AQ.pr<=0.6+1e-3&&AQ.pr>0.5+1e-3){AQ.pr=0.5;aqApply();OP6.gpu='tarjeta ('+Math.round(share*100)+' %): resolución al 50 %';AQ.log.push(Math.round(fps));return 'pr-';}}}catch(e){op6Err(e);}
  return f.apply(this,arguments);};}
// ---------------------------------------------------------------- O9: soltar de la tarjeta las formas de lo que está muy lejos
const GPF6={x:null,z:null,freed:new WeakSet()};
slowTick(()=>{if(!OP6ON||typeof state==='undefined'||!state||ui==='start')return;let tier='alto';try{tier=k9Tier();}catch(e){}if(tier==='alto')return;
  if(GPF6.x!==null&&Math.hypot(player.x-GPF6.x,player.z-GPF6.z)<600)return;GPF6.x=player.x;GPF6.z=player.z;const t0=performance.now();let n=0;
  for(const e of CULL.reg){if(e.gone)continue;if(!e.out){if(GPF6.freed.has(e))GPF6.freed.delete(e);continue;}if(GPF6.freed.has(e)||e.o.parent)continue;
    if(Math.hypot(e.cx-player.x,e.cz-player.z)<1500)continue;GPF6.freed.add(e);e.o.traverse(m=>{if(m.geometry&&m.geometry.dispose){try{m.geometry.dispose();n++;}catch(x){}}});if(performance.now()-t0>8)break;}
  OP6.freed+=n;},5000,'op6-memoria-tarjeta');
function op6Report(){return 'Optimización 6: figuras de una malla '+OP6.fuse+' ('+OP6.fuseGeo+' formas distintas; ahora '+OP6.mid+' con copia, '+OP6.frz+' congeladas) · piezas fundidas: '+OP6.pieces+' en '+OP6.meshes+' mallas ('+OP6.grp+' casillas'+(OP6.undone?', '+OP6.undone+' deshechas '+JSON.stringify(OP6.why||{}):'')+')'+' · materiales comunes '+OP6.mats+
  ' · congelados al empezar '+OP6.frzAll+' ('+OP6.frzMs+' ms) · sombreadores '+OP6.compMs+' ms · consultas de paso guardadas '+OP6.isfHit+'/'+(OP6.isfHit+OP6.isfMiss)+' · formas soltadas de la tarjeta '+OP6.freed+(OP6.gpu?' · calidad: '+OP6.gpu:'')+(OP6.err?' · ERROR '+OP6.err:'');}
