// ============================================================ CHROMEBOOKS, TERCERA RONDA: MÁS IMÁGENES POR SEGUNDO (29/11)
// Perfil del procesador en el ágora, simulando un Chromebook (calidad baja): el JavaScript del juego es poco; casi todo el tiempo
// (87 %) es la tarjeta gráfica. Apagando cosas una a una (mismo sitio): las personas son la mitad de las llamadas de dibujo
// (2.097 → 1.018), y del trabajo de la tarjeta gráfica se reparten los edificios detallados (−22 %), la resolución (−19 %), el terreno
// (−17 %), las casas instanciadas (−16 %) y la vegetación (−13 %).
// Contadas las personas una a una: 63 figuras sencillas costaban 822 llamadas (unas 13 cada una), y 51 de ellas estaban a más de 70 m,
// dentro de grupos (puestos, talleres, escenas) que el descarte de personas (294) no miraba porque solo veía las sueltas en la escena.
// Aquí, solo en el nivel bajo:
//  1 las figuras sencillas que no andan (dentro de grupos o sueltas), a más de 70 m, dejan de dibujarse; los transeúntes lejanos ya se
//    dibujan como figuras planas (259, 270), una llamada por tipo;
//  2 la textura de detalle de paredes, columnas y piezas: sin la segunda lectura que daba el relieve (la mitad de lecturas de textura
//    por píxel).
const CB3={hid:0,list:[],set:new WeakSet(),i:0,t:0,mats:0,lim:70};
function cb3Low(){try{return k9Tier()==='bajo';}catch(e){return false;}}
// ---------- 1. figuras sencillas lejanas que no andan
function cb3Scan(){if(typeof NPB==='undefined')return;const W=new Set(walkers.map(w=>w.g));for(const g of NPB.all){if(CB3.set.has(g)||!g.parent)continue;if(W.has(g)||g.userData.pj||g.userData.bp)continue;CB3.set.add(g);CB3.list.push({g,out:false,x:0,z:0,k:-1});}}
function cb3Set(e,out){if(e.out===out)return;e.out=out;CB3.hid+=out?1:-1;e.g.traverse(m=>{if(m.isMesh)lySet(m,8,out);});}   // bit propio (8): el detalle por distancia (bit 1) puede tocar las mismas piezas
const _cb3V=new THREE.Vector3();
function cb3Tick(){if(!cb3Low())return;const now=performance.now();if(now-CB3.t<700)return;CB3.t=now;if(!CB3.scanT||now-CB3.scanT>4000){CB3.scanT=now;cb3Scan();}
  const L=CB3.list,cx=camera.position.x,cz=camera.position.z,l2=CB3.lim*CB3.lim;
  for(let c=0;c<Math.min(L.length,500);c++){if(CB3.i>=L.length)CB3.i=0;const e=L[CB3.i];
    if(!e.g.parent){if(e.out)cb3Set(e,false);L[CB3.i]=L[L.length-1];L.pop();CB3.set.delete(e.g);continue;}CB3.i++;
    // la figura de Blender cercana (NPB) va dentro del grupo: si está a la vista de cerca, no se toca
    e.g.getWorldPosition(_cb3V);const dx=_cb3V.x-cx,dz=_cb3V.z-cz;cb3Set(e,dx*dx+dz*dz>l2);}}
gfHook('311_chromebook_3:25',function(dt){try{cb3Tick();}catch(e){if(!CB3.err){CB3.err=String(e).slice(0,140);console.warn('cb3',e);}}});
// ---------- 2. textura de detalle sin la segunda lectura del relieve
const CB3_EMB=[/tB\+=texture2D\(map,pB\.zy\*tpScale\)\*tb\.x;/,/tB\+=texture2D\(map,pB\.xz\*tpScale\)\*tb\.y;/,/tB\+=texture2D\(map,pB\.xy\*tpScale\)\*tb\.z;/];
function cb3Mat(m){if(!m||m.userData.cb3||typeof m.onBeforeCompile!=='function'||m.userData.tpScale===undefined)return;m.userData.cb3=1;const f=m.onBeforeCompile,k0=m.customProgramCacheKey;
  m.onBeforeCompile=function(sh,r){f.call(this,sh,r);let s=sh.fragmentShader;for(const re of CB3_EMB)s=s.replace(re,'');s=s.replace('(dot(tc.rgb,vec3(0.333))-dot(tB.rgb,vec3(0.333)))','0.0');sh.fragmentShader=s;};
  m.customProgramCacheKey=function(){return (k0?k0.call(this):'')+'cb3';};m.needsUpdate=true;CB3.mats++;}
function cb3Mats(part){if(!cb3Low())return;const seen=new Set(),one=o=>{if(!o.isMesh)return;const M=Array.isArray(o.material)?o.material:[o.material];for(const m of M){if(!m||seen.has(m))continue;seen.add(m);cb3Mat(m);}};
  if(!part){scene.traverse(one);return;}
  // v453: a trozos (250 hijos de la escena por segundo); antes se recorría la escena entera de golpe cada 6 s (tirón periódico en nivel bajo)
  const ch=scene.children;for(let k=0;k<250&&k<ch.length;k++){CB3.mi=((CB3.mi||0)+1)%ch.length;const o=ch[CB3.mi];if(o)o.traverse(one);}}
{const part=!/[?&]cb3m=0/.test(location.search);slowTick(()=>{try{if(typeof state!=='undefined'&&state&&ui!=='start')cb3Mats(part);}catch(e){}},part?1000:6000,'311_chromebook_3:32');}
function cb3Report(){return 'Chromebook 3: figuras sencillas lejanas sin dibujar '+CB3.hid+' de '+CB3.list.length+' · materiales sin relieve '+CB3.mats+(CB3.err?' · ERROR '+CB3.err:'');}
// ---------- 3. piezas instanciadas muy detalladas, sencillas de lejos: los grupos de copias de 2.500 triángulos o más (sobre todo los
// modelos de Blender de casas: 4.000-6.000 triángulos cada una; en el ágora, unas 260 a la vista, 1,25 millones de triángulos) se parten
// en dos según la distancia de CADA copia: cerca, la pieza completa; lejos, una caja de su tamaño y color (a más de 80 m) o, si es alta
// y estrecha como una estatua, una silueta de unos 60 triángulos (a más de 40 m).
const CB3S={list:[],t:0,lim:40,made:0};
function cb3Proxy(G){if(!G.boundingBox)G.computeBoundingBox();const b=G.boundingBox,w=Math.max(b.max.x-b.min.x,b.max.z-b.min.z),h=b.max.y-b.min.y,cx=(b.max.x+b.min.x)/2,cz=(b.max.z+b.min.z)/2,r=w*0.32;
  const parts=[new THREE.CylinderGeometry(w*0.42,w*0.46,h*0.14,6).translate(cx,b.min.y+h*0.07,cz),new THREE.CylinderGeometry(r*0.75,r,h*0.62,6).translate(cx,b.min.y+h*0.14+h*0.31,cz),new THREE.SphereGeometry(r*0.6,6,4).translate(cx,b.min.y+h*0.84,cz)];
  let n=0;const P=parts.map(g=>g.toNonIndexed());for(const g of P)n+=g.attributes.position.count;const pos=new Float32Array(n*3),nor=new Float32Array(n*3);let o=0;
  for(const g of P){pos.set(g.attributes.position.array,o*3);nor.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count;g.dispose();}
  const R=new THREE.BufferGeometry();R.setAttribute('position',new THREE.BufferAttribute(pos,3));R.setAttribute('normal',new THREE.BufferAttribute(nor,3));return R;}
const CB3_PX=new Map();
function cb3Tall(G){if(!G.boundingBox)G.computeBoundingBox();const b=G.boundingBox;return (b.max.y-b.min.y)>1.2*Math.max(b.max.x-b.min.x,b.max.z-b.min.z);}
// casas y piezas anchas: una caja de su tamaño (12 triángulos)
function cb3Box(G){if(!G.boundingBox)G.computeBoundingBox();const b=G.boundingBox,g=new THREE.BoxGeometry(b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z).translate((b.max.x+b.min.x)/2,(b.max.y+b.min.y)/2,(b.max.z+b.min.z)/2).toNonIndexed();const R=new THREE.BufferGeometry();R.setAttribute('position',g.attributes.position);R.setAttribute('normal',g.attributes.normal);return R;}
// (v565) las rocas escaneadas (206, 218), giradas de cualquier manera, salían de lejos como cajones torcidos sobre el borde de la Acrópolis.
// Su versión sencilla junta los vértices en una rejilla de 6 × 6 × 6: conserva la forma con menos de 400 triángulos. ?cb3g=0 vuelve a la caja.
function cb3Grid(G){if(/[?&]cb3g=0/.test(location.search))return null;if(!G.boundingBox)G.computeBoundingBox();const b=G.boundingBox,P=G.attributes.position,I=G.index,N=6,m=b.min,s=[b.max.x-m.x||1,b.max.y-m.y||1,b.max.z-m.z||1],C=new Map(),id=new Int32Array(P.count);
  for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),q=(v,o,w)=>Math.min(N-1,Math.floor((v-o)/w*N)),k=q(x,m.x,s[0])*N*N+q(y,m.y,s[1])*N+q(z,m.z,s[2]);let e=C.get(k);if(!e)C.set(k,e=[0,0,0,0]);e[0]+=x;e[1]+=y;e[2]+=z;e[3]++;id[i]=k;}
  const T=new Set(),pos=[],n=I?I.count:P.count,g=i=>id[I?I.getX(i):i];for(let i=0;i+2<n;i+=3){const a=g(i),c=g(i+1),d=g(i+2);if(a===c||c===d||a===d)continue;const k=[a,c,d].sort((u,v)=>u-v).join();if(T.has(k))continue;T.add(k);for(const h of[a,c,d]){const e=C.get(h);pos.push(e[0]/e[3],e[1]/e[3],e[2]/e[3]);}}
  if(T.size<12||T.size>400)return null;const R=new THREE.BufferGeometry();R.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));R.computeVertexNormals();return R;}
// (16/12, P3: los grumos negros de las laderas de la Acrópolis) la caja o silueta no tiene coordenadas de textura: con el material de la
// pieza completa, el relieve (normalMap/bumpMap) calcula la normal con las derivadas de esas coordenadas (todas 0) y sale inválida: negro.
// La versión sencilla lleva una copia del material sin relieve y sin textura, con el color medio de la textura (una por material).
// Las triplanares (036, userData.tpScale) leen la textura por la posición en el mundo y no necesitan coordenadas: se quedan como están.
const CB3_LM=new Map();
function cb3Avg(t){try{const im=t&&t.image;if(!im||!(im.width>0))return null;const c=document.createElement('canvas');c.width=c.height=1;const x=c.getContext('2d');x.drawImage(im,0,0,1,1);
  const d=x.getImageData(0,0,1,1).data;return new THREE.Color(d[0]/255,d[1]/255,d[2]/255);}catch(e){return null;}}
function cb3LowMat(m){if(!m||Array.isArray(m))return m;const tp=m.userData&&m.userData.tpScale!==undefined;if(!m.normalMap&&!m.bumpMap&&(!m.map||tp))return m;
  let L=CB3_LM.get(m);if(L)return L;L=m.clone();L.normalMap=null;L.bumpMap=null;if(m.userData&&m.userData.roca)L.side=THREE.DoubleSide;if(!tp&&L.map){const a=cb3Avg(L.map);if(a&&L.color)L.color.multiply(a);L.map=null;}
  L.userData=Object.assign({},m.userData,{cb3lowMat:1});CB3_LM.set(m,L);return L;}
function cb3Heavy(c){const im=c.im,G=im.geometry;if(!im.isInstancedMesh||im.userData.veg||im.userData.cb3s||!im.userData.chunk||im.count<1)return false;const t=(G.index?G.index.count:G.attributes.position.count)/3;return t>=2500;}
function cb3Split(c){const im=c.im;im.userData.cb3s=1;const n=im.count,src=new Float32Array(im.instanceMatrix.array.subarray(0,n*16));
  // la silueta, una por geometría (compartida); y una copia por grupo con la misma esfera envolvente (para el descarte por la vista)
  let base=CB3_PX.get(im.geometry.attributes.position);if(!base){const m0=im.material,tx=m0&&!Array.isArray(m0)&&(m0.normalMap||m0.bumpMap||(m0.map&&!(m0.userData&&m0.userData.tpScale!==undefined)));
    // (16/12, P3) con textura o relieve: la versión simplificada de 354 (conserva las coordenadas de textura y la forma); si no hay, caja o silueta
    // (19/12, informe 29) con 1/10 de su tamaño salían 800-1.600 triángulos por copia (antes, cajas de 12): +300 mil en las afueras.
    // Estas copias están a más de 40-80 m: basta 1/4 (?cb3d=10 vuelve a lo de antes). Si no simplifica, la caja con el color medio.
    let d=m0&&m0.userData&&m0.userData.roca?cb3Grid(im.geometry):null;if(!d&&tx&&typeof hlDec==='function'){try{const dv=+((location.search.match(/[?&]cb3d=(\d+)/)||[])[1])||4;d=hlDec(im.geometry,dv);if(d&&(d.index?d.index.count:d.attributes.position.count)/3>(dv>=10?1e9:400))d=null;}catch(e){d=null;}}
    base=d||(cb3Tall(im.geometry)?cb3Proxy(im.geometry):cb3Box(im.geometry));CB3_PX.set(im.geometry.attributes.position,base);}
  const lg=new THREE.BufferGeometry();for(const k in base.attributes)lg.setAttribute(k,base.attributes[k]);if(base.index)lg.setIndex(base.index);lg.boundingSphere=im.geometry.boundingSphere;
  const low=new THREE.InstancedMesh(lg,(base.attributes.uv?im.material:cb3LowMat(im.material)),n);low.count=0;low.castShadow=false;low.receiveShadow=false;low.frustumCulled=true;low.matrixAutoUpdate=false;low.userData.noSeal=1;low.userData.noCull=1;low.userData.cb3low=1;
  im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);low.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(low);
  if(im.instanceColor){low.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(n*3),3);low.instanceColor.setUsage(THREE.DynamicDrawUsage);im.instanceColor.setUsage(THREE.DynamicDrawUsage);}
  const E={c,im,low,src,n,col:im.instanceColor?new Float32Array(im.instanceColor.array.subarray(0,n*3)):null,lim:cb3Tall(im.geometry)?40:80,xs:new Float32Array(n),zs:new Float32Array(n)};for(let i=0;i<n;i++){E.xs[i]=src[i*16+12];E.zs[i]=src[i*16+14];}CB3S.list.push(E);CB3S.made++;}
function cb3SplitTick(){if(!cb3Low()||typeof CHUNKS==='undefined')return;const now=performance.now();if(now-CB3S.t<500)return;CB3S.t=now;
  const m0=CB3S.made;for(const c of CHUNKS){if(c.im&&!c.im.userData.cb3s&&cb3Heavy(c))cb3Split(c);}
  const cx=camera.position.x,cz=camera.position.z;
  // (19/12, informe 29) antes se reescribían y se subían a la gráfica todas las listas (~150) cada medio segundo, aunque nada cambiara:
  // ahora solo si la cámara se ha movido más de 3 m, si hay listas nuevas, y en cada lista solo si cambia qué copias van cerca
  const moved=CB3S.lx===undefined||(cx-CB3S.lx)**2+(cz-CB3S.lz)**2>9||CB3S.made!==m0||/[?&]cb3u=0/.test(location.search);
  let desp=false;   // (v577) lo que se acaba de encender se reparte aunque la cámara esté quieta: al llegar de un viaje, las columnas del Partenón se quedaban como bloques hasta andar 3 m
  for(const E of CB3S.list){const im=E.im,low=E.low,v=im.visible&&!!im.parent;if(v&&!E.vis){desp=true;if(E.sig!==undefined)E.sig=null;}E.vis=v;low.visible=v;}
  if(!moved&&!desp){CB3S.skip=(CB3S.skip||0)+1;return;}CB3S.lx=cx;CB3S.lz=cz;
  for(const E of CB3S.list){const im=E.im,low=E.low;if(!low.visible&&E.sig!==undefined||!moved&&E.sig)continue;
    {let sg=0,na=0;const l2=E.lim*E.lim;for(let i=0;i<E.n;i++){const dx=E.xs[i]-cx,dz=E.zs[i]-cz;if(dx*dx+dz*dz<l2){na++;sg=(sg*31+i)|0;}}const sig=na+':'+sg;if(sig===E.sig&&im.count===na){CB3S.same=(CB3S.same||0)+1;continue;}E.sig=sig;}
    let a=0,b=0;const A=im.instanceMatrix.array,B=low.instanceMatrix.array,S=E.src,C=E.col,CA=C?im.instanceColor.array:null,CB=C?low.instanceColor.array:null,l2=E.lim*E.lim;
    for(let i=0;i<E.n;i++){const dx=E.xs[i]-cx,dz=E.zs[i]-cz;if(dx*dx+dz*dz<l2){A.set(S.subarray(i*16,i*16+16),a*16);if(C)CA.set(C.subarray(i*3,i*3+3),a*3);a++;}else{B.set(S.subarray(i*16,i*16+16),b*16);if(C)CB.set(C.subarray(i*3,i*3+3),b*3);b++;}}
    im.count=a;im.instanceMatrix.needsUpdate=true;low.count=b;low.instanceMatrix.needsUpdate=true;if(C){im.instanceColor.needsUpdate=true;low.instanceColor.needsUpdate=true;}}}
gfHook('311_chromebook_3:63',function(dt){try{cb3SplitTick();}catch(e){if(!CB3.err){CB3.err=String(e).slice(0,140);console.warn('cb3s',e);}}});
{const f=cb3Report;cb3Report=function(){return f()+' · grupos detallados partidos por distancia '+CB3S.made+' (repartos saltados: cámara quieta '+(CB3S.skip||0)+', sin cambios '+(CB3S.same||0)+')';};}
