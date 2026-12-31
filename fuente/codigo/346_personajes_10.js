// ============================================================ PERSONAJES 10: lo que faltaba de «terracota viva» (6/12)
// Sobre 345 (cada persona registrada en p9Reg; prefijo p10, objeto PJ10):
//  · PRENDAS que no estaban en los modelos, hechas aquí a la medida de cada tipo (el contorno del cuerpo se mide en su malla) y
//    colgadas de sus huesos:
//     - toga de Roma con su balteus (el borde que cruza el pecho del hombro izquierdo a la cadera derecha) y el umbo (la bolsa de
//       tela que se saca por encima del balteus): Quintiliano XI 3, 137-140; la toga del Ara Pacis y de los retratos flavios.
//     - Atenas, mujeres: peplo de lana prendido con dos fíbulas y con su apoptygma (el doblez que cae del hombro a la cintura, hecho en el
//       sombreador de 345: un abultado y una línea de sombra ondulada), como las korai y la Eirene de
//       Cefisódoto (hacia 375 a.C.); o quitón jonio de lino abotonado a lo largo del brazo (Heródoto V 87-88 cuenta cómo las
//       atenienses pasaron del peplo dorio al quitón jonio).
//     - Atenas, jóvenes: clámide (manto corto prendido en el hombro derecho) de los efebos y viajeros; la de los efebos era oscura
//       (Filóstrato, VS 550, cuenta que Herodes Ático la cambió por blanca siglos después).
//  · BEBÉS en brazos, fajados (Platón, Leyes 789e; Sorano, Gin. II 14), como las kourotrophoi de terracota.
//  · MANOS que agarran: los dedos se cierran (en el sombreador de 345) cuando llevan cesta, bebé o aríbalo; si no, quedan relajados.
//  · La ROPA VUELA al andar: hacia atrás y con el paso (uniforme uW9 de 345).
//  · GRUPOS que pasean juntos: amigos, y los niños detrás de su madre o su padre.
//  · RUTINAS por la hora: deprisa por la mañana (mercado), descanso en las horas de calor del verano (la meridiatio romana: Suetonio,
//    Aug. 78), prisa al caer la tarde; por la mañana se para más gente a hablar.
//  · PERROS con dueño, que lo siguen (en Pompeya, el «cave canem» del mosaico de la casa del poeta trágico).
//  · RENDIMIENTO: en el modo ligero, un solo atlas pequeño (2048², 512 por tipo) para todas las figuras en lugar de uno de 1024² por
//    tipo; y las figuras lejanas (hojas de 270) se vuelven a pintar en el juego con el acabado nuevo.
const PJ10={err:0,gar:{},baby:0,groups:0,dogs:[],dogN:0,rest:0,atlas:0,rebake:{},surf:{},babyDir:[[0.2,-0.93,0.3],[-0.8,0.06,0.6],[-0.18,-0.93,0.32],[0.8,0.1,0.58]]};
function p10Err(w,e){if(!PJ10.err++)console.warn('p10 '+w,e);}
// ---------------------------------------------------------------- contorno del cuerpo de cada tipo (pose de reposo)
// polar[y][sector]: radio máximo desde el eje del cuerpo (x 0, z 0); front/back[y][x]: z máximo / mínimo (celdas de 2 cm)
function p10Surf(kind){if(PJ10.surf[kind])return PJ10.surf[kind];const S={kind,y0:0.7,ny:50,ns:32,pol:new Float32Array(50*32),fr:new Float32Array(50*24).fill(-9),bk:new Float32Array(50*24).fill(9)};
  try{const G=bp1Mesh(BP1.tpl[kind].scene).geometry,p=G.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(Math.abs(x)>0.235)continue;
    const iy=Math.floor((y-S.y0)/0.02);if(iy<0||iy>=S.ny)continue;const a=Math.atan2(x,z),is=((Math.floor((a+Math.PI)/(2*Math.PI)*S.ns))%S.ns+S.ns)%S.ns,r=Math.hypot(x,z);if(r>S.pol[iy*S.ns+is])S.pol[iy*S.ns+is]=r;
    const ix=Math.floor((x+0.24)/0.02);if(ix<0||ix>=24)continue;const k=iy*24+ix;if(z>S.fr[k])S.fr[k]=z;if(z<S.bk[k])S.bk[k]=z;}}catch(e){p10Err('contorno',e);}
  return PJ10.surf[kind]=S;}
function p10R(S,y,a){const iy=Math.max(0,Math.min(S.ny-1,Math.floor((y-S.y0)/0.02))),is=((Math.floor((a+Math.PI)/(2*Math.PI)*S.ns))%S.ns+S.ns)%S.ns;let r=S.pol[iy*S.ns+is];
  if(!r){for(const d of[1,-1,2,-2]){const j=iy+d;if(j>=0&&j<S.ny&&S.pol[j*S.ns+is]){r=S.pol[j*S.ns+is];break;}}}return r||0.15;}
// superficie real: un rayo contra los triángulos de la malla en reposo (la rejilla de vértices es demasiado rala)
const _p10ray=new THREE.Ray(),_p10A=new THREE.Vector3(),_p10B=new THREE.Vector3(),_p10C=new THREE.Vector3(),_p10H=new THREE.Vector3();
function p10Hit(kind,ox,oy,oz,dx,dy,dz){const key=kind+'|'+[ox,oy,oz,dx,dy,dz].map(v=>v.toFixed(3)).join(',');const S=PJ10.surf[kind]||p10Surf(kind);S.hit=S.hit||{};if(key in S.hit)return S.hit[key];let best=null;
  try{const G=bp1Mesh(BP1.tpl[kind].scene).geometry,p=G.attributes.position,ix=G.index,n=ix?ix.count:p.count;_p10ray.origin.set(ox,oy,oz);_p10ray.direction.set(dx,dy,dz).normalize();let bd=1e9;
    for(let i=0;i<n;i+=3){const a=ix?ix.getX(i):i,b=ix?ix.getX(i+1):i+1,c=ix?ix.getX(i+2):i+2;const ya=p.getY(a);if(Math.abs(ya-oy)>0.25)continue;_p10A.fromBufferAttribute(p,a);_p10B.fromBufferAttribute(p,b);_p10C.fromBufferAttribute(p,c);
      if(_p10ray.intersectTriangle(_p10A,_p10B,_p10C,false,_p10H)){const d=_p10H.distanceTo(_p10ray.origin);if(d<bd){bd=d;best=_p10H.clone();}}}}catch(e){p10Err('rayo',e);}
  return S.hit[key]=best;}
function p10Z(S,x,y,front){const k=S.kind;if(k){const h=p10Hit(k,x,y,front?1:-1,0,0,front?-1:1);if(h)return h.z;}return front?0.12:-0.12;}
// colgar una pieza hecha en el espacio de la malla (pose de reposo) de un hueso
const _p10M=new THREE.Matrix4(),_p10N=new THREE.Matrix4();
function p10Hang(me,bone,obj){if(!bone)return null;const g=PJ10.cur;obj.updateMatrix();
  // de la figura (pose actual, casi la de reposo al registrarse) al hueso: inversa(hueso en el mundo) · figura en el mundo · pieza
  if(g){if(!PJ10.curOK){g.updateMatrixWorld(true);PJ10.curOK=1;}_p10M.copy(bone.matrixWorld).invert().multiply(g.matrixWorld).multiply(obj.matrix);}
  else{const sk=me.skeleton,i=sk.bones.indexOf(bone);if(i<0)return null;_p10M.copy(sk.boneInverses[i]).multiply(obj.matrix);}
  _p10M.decompose(obj.position,obj.quaternion,obj.scale);obj.castShadow=false;obj.frustumCulled=false;obj.userData.noSeal=1;obj.userData.noCull=1;obj.userData.noInst=1;bone.add(obj);return dimAdd(obj);}
function p10Geo(pos,idx){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;}
const P10G={};
// cinta que sigue la superficie de delante (balteus)
function p10Band(kind,pts,d,w){const key='band|'+kind+'|'+JSON.stringify(pts);if(P10G[key])return P10G[key];const S=p10Surf(kind);
  const P=pts.map(([x,y])=>new THREE.Vector3(x,y,p10Z(S,x,y,true)+d)),cv=new THREE.CatmullRomCurve3(P);const g=new THREE.TubeGeometry(cv,24,w,6,false);g.scale(1,1,0.35);
  // el aplastamiento se hace alrededor del eje de la cinta: se recoloca en z
  const zc=P.reduce((s,v)=>s+v.z,0)/P.length;g.translate(0,0,zc*0.65);return P10G[key]=g;}
// manto por la espalda (clámide)
function p10Back(kind,y1,y0,x0,d){const key='back|'+kind;if(P10G[key])return P10G[key];const S=p10Surf(kind),NX=10,NY=10,pos=[],idx=[];
  for(let r=0;r<=NY;r++){const y=y1+(y0-y1)*r/NY;for(let c=0;c<=NX;c++){const x=-x0+2*x0*c/NX;let z=p10Z(S,x,y,false)-d-r/NY*0.03;if(r===0)z+=0.05;pos.push(x*(1+r/NY*0.15),y,z);}}
  for(let r=0;r<NY;r++)for(let c=0;c<NX;c++){const a=r*(NX+1)+c,b=a+NX+1;idx.push(a,a+1,b,a+1,b+1,b);}return P10G[key]=p10Geo(pos,idx);}
function p10Mat(col){return p8Mat(col);}
function p10Hex(c,f){if(!c)return '#c8b89a';const k=1/(f||1);return '#'+new THREE.Color(Math.min(1,c.r*k),Math.min(1,c.g*k),Math.min(1,c.b*k)).getHexString();}
// color medio de la túnica en el atlas (zona del pecho, vértices teñidos con el quitón) por el tinte de cada persona
const P10C={};
function p10Cloth(kind,mu){let base=P10C[kind];if(!base){base=new THREE.Color(0.8,0.78,0.72);try{const m=bp1Mesh(BP1.tpl[kind].scene),G=m.geometry,img=m.userData.atlas&&m.userData.atlas.image;
    if(img){const N=256,cv=document.createElement('canvas');cv.width=cv.height=N;const x=cv.getContext('2d');x.drawImage(img,0,0,N,N);const D=x.getImageData(0,0,N,N).data,p=G.attributes.position,uv=G.attributes.uv,co=G.attributes.color;let r=0,g=0,b=0,n=0;
      for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<1.12||y>1.34||Math.abs(p.getX(i))>0.1||p.getZ(i)<0)continue;if(co&&co.getX(i)<0.75)continue;const u=Math.min(N-1,Math.max(0,Math.floor(uv.getX(i)*N))),v=Math.min(N-1,Math.max(0,Math.floor(uv.getY(i)*N))),o=(v*N+u)*4;r+=D[o];g+=D[o+1];b+=D[o+2];n++;}
      if(n>5)base=new THREE.Color(r/n/255,g/n/255,b/n/255).convertSRGBToLinear();}}catch(e){p10Err('tela',e);}P10C[kind]=base;}
  const c=base.clone(),t=mu.uB&&mu.uB.value;if(t)c.multiply(t);return c;}
function p10Has(g,k){let f=false;g.traverse(o=>{if(o.userData&&o.userData.p8===k)f=true;});return f;}
// ---------------------------------------------------------------- prendas, bebé, perro y grupo de cada persona
function p10Reg(g){const U=g.userData,Q=U.p9,P=U.p8;if(!Q||Q.p10||!P)return;Q.p10=1;const B=P.B,me=U.bp1.me,k=Q.kind,ro=MODE==='roma',H=s=>p9Rnd(P.seed+'p10'+s),mu=me.material.userData;
  try{const S=p10Surf(k);PJ10.cur=g;PJ10.curOK=0;
    // toga con balteus y umbo (adultos togados; el luto la lleva oscura y sin más)
    if(ro&&!Q.kid&&(k==='togado'||k==='senex')&&B.chest&&B.spine){const col=mu.uD9&&mu.uD9.value.y>0.5?'#2b2622':'#e3dccb';
      p10Hang(me,B.chest,new THREE.Mesh(p10Band(k,[[0.13,1.4],[0.07,1.32],[-0.01,1.22],[-0.09,1.11],[-0.16,1.02]],0.004,0.03),p10Mat(col)));
      const um=new THREE.Mesh(new THREE.SphereGeometry(1,10,7),p10Mat(col));um.scale.set(0.07,0.045,0.022);um.position.set(0.03,1.08,p10Z(S,0.03,1.08,true)+0.008);p10Hang(me,B.spine,um);Q.toga=1;PJ10.gar.toga=(PJ10.gar.toga||0)+1;}
    // Atenas, mujeres: peplo con apoptygma o quitón jonio abotonado
    if(!ro&&!Q.kid&&(k==='mujer'||k==='anciana')&&B.chest){if(H('pe')<0.4){Q.peplo=1;const c=p10Cloth(k,mu),col='#'+c.getHexString(),dk='#'+c.clone().multiplyScalar(0.5).getHexString();
        
        for(const s of[-1,1]){const f=new THREE.Mesh(p9Geo('fibula'),p8Mat('#c9a648'));f.position.set(0.1*s,1.43,p10Z(S,0.1*s,1.43,true)+0.02);p10Hang(me,B.chest,f);}PJ10.gar.peplo=(PJ10.gar.peplo||0)+1;}
      else{const sk=me.skeleton;for(const sd of['L','R']){const ua=B['upperarm'+sd],fa=B['forearm'+sd];if(!ua||!fa)continue;const iu=sk.bones.indexOf(ua),ifa=sk.bones.indexOf(fa);
          const a=new THREE.Vector3().setFromMatrixPosition(_p10N.copy(sk.boneInverses[iu]).invert()),b=new THREE.Vector3().setFromMatrixPosition(_p10N.copy(sk.boneInverses[ifa]).invert());
          for(const t of[0.12,0.32,0.52]){const m=new THREE.Mesh(new THREE.SphereGeometry(0.007,6,4),p8Mat('#d8b85a'));m.position.copy(a).lerp(b,t);m.position.y+=0.045;p10Hang(me,ua,m);}}Q.jon=1;PJ10.gar.jonio=(PJ10.gar.jonio||0)+1;}}
    // Atenas, jóvenes: clámide
    if(!ro&&!Q.kid&&k==='joven'&&B.chest&&H('cl')<0.3){const col=H('cc')<0.6?'#35302c':['#7a3a2a','#9a7b52','#4a4f6b'][Math.floor(H('c2')*3)];
      p10Hang(me,B.chest,new THREE.Mesh(p10Back(k,1.47,0.95,0.2,0.02),p10Mat(col)));const f=new THREE.Mesh(p9Geo('fibula'),p8Mat('#c9a648'));f.position.set(-0.12,1.43,p10Z(S,-0.12,1.43,true)+0.015);p10Hang(me,B.chest,f);Q.clam=1;PJ10.gar.clamide=(PJ10.gar.clamide||0)+1;}
    // bebé fajado en brazos
    if(!Q.kid&&(k==='mujer'||k==='romana'||k==='anciana')&&B.chest&&H('be')<(window.__p10t?0.5:0.06)&&!(P.hold)&&!p10Has(g,'hidria')){const G=new THREE.Group(),lin=p8Mat('#d6c9ac'),band=p8Mat('#a8987a');
      const body=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),lin);body.scale.set(0.062,0.058,0.13);G.add(body);
      for(const z of[-0.07,-0.02,0.03]){const r=new THREE.Mesh(new THREE.TorusGeometry(1,0.09,4,14),band);r.scale.set(0.06*Math.sqrt(1-(z/0.13)**2)+0.003,0.056*Math.sqrt(1-(z/0.13)**2)+0.003,0.06);r.position.z=z;G.add(r);}
      const hd=new THREE.Mesh(new THREE.SphereGeometry(0.042,10,8),p8Mat('#d9a882'));hd.position.set(0,0.022,0.135);G.add(hd);
      const cap=new THREE.Mesh(new THREE.SphereGeometry(0.046,10,8,0,Math.PI*2,0,Math.PI*0.5),lin);cap.position.copy(hd.position);cap.rotation.x=-1.1;G.add(cap);
      G.position.set(0.01,1.15,p10Z(S,0.01,1.15,true)+0.075);G.rotation.set(0.15,1.45,0.1);p10Hang(me,B.chest,G);Q.baby=G;PJ10.baby++;}
    // perro
    if(!Q.kid&&!Q.baby&&H('pr')<(ro?0.07:0.05))Q.dog={coat:['#8a6a4a','#5a4a3a','#c8b090','#2e2a26','#a8774a'][Math.floor(H('dc')*5)]};
    // con quién pasea: un niño sigue a su madre o su padre; algunos adultos van con un amigo
    const w=Q.w;if(w&&w.speed>0){let L=null;if(Q.kid){const par=p9Parent(g);if(par&&par.w&&par.w.speed>0)L=par;}
      else if(H('gr')<(window.__p10t?0.6:0.15)){let bd=144;for(const o of BP.list){const R=o.userData.p9;if(!R||R===Q||R.kid||!R.w||!(R.w.speed>0)||R.fol||(R.nfol||0)>=2||R.w.mode!==w.mode)continue;const d=(o.position.x-g.position.x)**2+(o.position.z-g.position.z)**2;if(d<bd){bd=d;L=R;}}}
      if(L){Q.fol=L;L.nfol=(L.nfol||0)+1;Q.side=H('sd')<0.5?-1:1;PJ10.groups++;}}
  }catch(e){p10Err('reg',e);}PJ10.cur=null;}
{const f=p9Reg;p9Reg=function(g,w){const m0=g.userData.bp1&&g.userData.bp1.me&&g.userData.bp1.me.material;const r=f.apply(this,arguments);try{const Q=g.userData.p9;if(Q&&!Q.m1){Q.m0=m0;Q.m1=g.userData.bp1.me.material;}p10Reg(g);}catch(e){p10Err('reg2',e);}return r;};}
// ---------------------------------------------------------------- cada pose: ropa al andar, dedos y brazos con el bebé
{const f=p9Post;p9Post=function(g,P,Q,d){f.apply(this,arguments);try{const A=g.userData.bp,amp=Math.min(1,Math.max(0,A.amp||0)),m=g.userData.bp1.me.material,u=m&&m.userData;if(!u||!u.uW9)return;
  if(Q.m1&&m!==Q.m1)return;let ph=0;if(A.walk&&amp>0.05){const cl=A.walk.getClip();ph=(A.walk.time/(cl.duration||1))*Math.PI*2;}u.uW9.value.set(amp,Math.sin(ph),Math.cos(ph),Q.peplo?1:0);
  const B=P.B,hold=P.hold?1:0,bb=Q.baby?1:0;u.uG9.value.set(bb||(Q.aryb?0.9:0.3),bb||hold||0.3,0,0);
  if(Q.baby&&!Q.bchk){Q.bchk=1;if(p10Has(g,'hidria')){Q.baby.parent.remove(Q.baby);Q.baby=null;PJ10.baby--;}}
  if(Q.baby&&B.upperarmL&&B.forearmL&&B.handL&&B.upperarmR&&B.forearmR&&B.handR){const D=PJ10.babyDir;p10Aim(g,B.upperarmL,B.forearmL,D[0]);p10Aim(g,B.forearmL,B.handL,D[1]);p10Aim(g,B.upperarmR,B.forearmR,D[2]);p10Aim(g,B.forearmR,B.handR,D[3]);}}catch(e){p10Err('post',e);}};}
// orientar un hueso para que su hijo quede en una dirección dada (en el espacio de la figura: +z delante, +x su izquierda)
const _p10a=new THREE.Vector3(),_p10b=new THREE.Vector3(),_p10t=new THREE.Vector3(),_p10q=new THREE.Quaternion(),_p10r=new THREE.Quaternion(),_p10s=new THREE.Quaternion(),_p10gq=new THREE.Quaternion();
function p10Aim(g,bone,child,dir){bone.updateWorldMatrix(true,false);child.updateWorldMatrix(false,false);_p10a.setFromMatrixPosition(bone.matrixWorld);_p10b.setFromMatrixPosition(child.matrixWorld).sub(_p10a);if(_p10b.lengthSq()<1e-8)return;_p10b.normalize();
  g.getWorldQuaternion(_p10gq);_p10t.set(dir[0],dir[1],dir[2]).normalize().applyQuaternion(_p10gq);_p10q.setFromUnitVectors(_p10b,_p10t);bone.getWorldQuaternion(_p10r);_p10r.premultiply(_p10q);
  bone.parent.getWorldQuaternion(_p10s);bone.quaternion.copy(_p10s.invert().multiply(_p10r));bone.updateWorldMatrix(false,true);}
// los que llevan aríbalo lo agarran con la izquierda
{const f=p9Acc;p9Acc=function(g,P,Q,H){f.apply(this,arguments);try{const L=P.B.handL;if(L&&L.children.some(o=>o.userData&&o.userData.p9==='aribalo'))Q.aryb=1;}catch(e){}};}
// orígenes de las 40 caras antiguas en la ficha de vida
const P10_ORIG=[[/espartan/i,'de Esparta'],[/tracio|tracia/i,'de Tracia'],[/escita/i,'de Escitia, al norte del mar Negro'],[/fenici/i,'de Fenicia (Sidón o Tiro)'],[/egipci/i,'de Egipto (Náucratis, la ciudad griega del Delta)'],
  [/etíope/i,'de Etiopía, más allá de Egipto'],[/galo|gala/i,'de la Galia'],[/german/i,'de Germania'],[/hispan/i,'de Hispania, de la Bética'],[/sirio/i,'de Antioquía, en Siria'],[/númida/i,'de Numidia, en África'],
  [/jonia/i,'de Jonia (Mileto o Éfeso)'],[/oriental/i,'de Oriente; liberta'],[/vestal/i,'sirve a Vesta'],[/sacerdotisa/i,'sirve en un santuario']];
{const f=p9Life;p9Life=function(Q,P,H){const r=f.apply(this,arguments);try{if(!r.orig&&Q.fid&&/^c224/.test(Q.fid)){const C=P9_ALL.find(c=>c.id===Q.fid);if(C)for(const[re,o]of P10_ORIG)if(re.test(C.n)){r.orig=o;break;}}}catch(e){}return r;};}
// ---------------------------------------------------------------- grupos, horarios y perros (cada 0,4 s)
function p10Hour(){const h=(typeof clock!=='undefined'&&clock.h)||12;let mo=6;try{mo=calNow().mo;}catch(e){}const summer=mo>=5&&mo<=8;
  return {f:h>=6.5&&h<11?1.12:summer&&h>=13&&h<16?0.82:h>=18.5&&h<20.5?1.15:1,rest:summer&&h>=13&&h<16,talk:h>=7&&h<11.5};}
let P10_T=0,P10_T2=0;
function p10Walk(dt){if(typeof walkers==='undefined'||typeof BP==='undefined')return;const R=p10Hour(),t=performance.now()/1000;PJ10.hour=R;
  // modo ligero: de lejos (malla aligerada), el material común de su tipo; así las figuras lejanas se dibujan seguidas sin volver a
  // mandar a la gráfica todos los parámetros de cada persona (en el mini-PC, el dibujo subió de 29 a 39 ms con un material por persona)
  if(typeof ACC!=='undefined'&&ACC.lite)for(const g of BP.list){const Q=g.userData.p9,U=g.userData.bp1;if(!Q||!U||!Q.m0||!Q.m1||Q.baby)continue;const me=U.me,far=!!U.low;
    if(far&&me.material===Q.m1){me.material=Q.m0;PJ10.shared=(PJ10.shared||0)+1;}else if(!far&&me.material===Q.m0){me.material=Q.m1;PJ10.shared=Math.max(0,(PJ10.shared||0)-1);}}
  for(const g of BP.list){const Q=g.userData.p9;if(!Q||!Q.w)continue;const w=Q.w;if(w.p10s===undefined)w.p10s=w.speed;
    // seguir al que va delante (a su lado, un poco por detrás; si se aleja mucho, se deshace el grupo)
    const L=Q.fol;if(L&&L.w&&L.g){const lg=L.g,dx=lg.position.x-g.position.x,dz=lg.position.z-g.position.z,d=Math.hypot(dx,dz);if(d>30||!lg.visible){Q.fol=null;L.nfol=Math.max(0,(L.nfol||1)-1);w.speed=w.p10s;continue;}
      if(L.w.wait>0){w.wait=Math.max(w.wait||0,Math.min(L.w.wait,8));continue;}const ry=lg.rotation.y,fx=Math.sin(ry),fz=Math.cos(ry),sd=Q.side*(Q.kid?0.6:0.8);
      w.tx=lg.position.x+fz*sd+fx*0.9;w.tz=lg.position.z-fx*sd+fz*0.9;w.speed=(L.w.speed||1)*(d>2.5?1.4:d<1?0.8:1.05);if(w.wait>0&&!Q.pal)w.wait=0;continue;}
    if(!(w.p10s>0))continue;w.speed=w.p10s*R.f;
    // buscar con quién ir (cada 5 s): el niño, a su madre o su padre; algunos adultos, a un conocido que pasa cerca
    if(!L&&t>(Q.grT||0)){Q.grT=t+5;if(Q.grR===undefined)Q.grR=p9Rnd((g.userData.p8?g.userData.p8.seed:g.id)+'p10gr');let Lb=null;
      if(Q.kid){const par=p9Parent(g);const R2=par&&par.userData?par.userData.p9:par;if(R2&&R2.w&&R2.w.speed>0)Lb=R2;}
      else if(Q.grR<(window.__p10t?0.6:0.15)){let bd=144;for(const o of BP.list){const R2=o.userData.p9;if(!R2||R2===Q||R2.kid||!R2.w||!(R2.w.speed>0)||R2.fol||(R2.nfol||0)>=2||R2.w.mode!==w.mode)continue;const dd=(o.position.x-g.position.x)**2+(o.position.z-g.position.z)**2;if(dd<bd){bd=dd;Lb=R2;}}}
      if(Lb&&Lb.g){Q.fol=Lb;Lb.nfol=(Lb.nfol||0)+1;if(Q.side===undefined)Q.side=Q.grR<0.07?-1:1;PJ10.groups++;}}
    // descanso en las horas de calor
    if(R.rest&&!(w.wait>0)&&Math.random()<0.004){w.wait=15+Math.random()*30;PJ10.rest++;}}}
function p10Dogs(dt){if(typeof animal!=='function'||typeof BP==='undefined')return;const cx=camera.position.x,cz=camera.position.z;
  // quitar los de dueños lejanos
  for(let i=PJ10.dogs.length-1;i>=0;i--){const D=PJ10.dogs[i],o=D.Q.g;if(!o||!o.visible||Math.hypot(o.position.x-cx,o.position.z-cz)>70){try{scene.remove(D.A.g);}catch(e){}D.Q.dogA=null;PJ10.dogs.splice(i,1);}}
  if(PJ10.dogs.length<5)for(const g of BP.list){const Q=g.userData.p9;if(!Q||!Q.dog||Q.dogA||!g.visible)continue;if(Math.hypot(g.position.x-cx,g.position.z-cz)>40)continue;
    let A=null;try{A=animal('dog',{c:{coat:Q.dog.coat},s:0.85+p9Rnd(Q.dog.coat+g.id)*0.3});}catch(e){}if(!A||!A.g)break;if(!A.body){try{scene.remove(A.g);}catch(e){}Q.dog=null;continue;}A.g.userData.noSeal=1;A.g.userData.dog=1;A.g.userData.noCull=1;A.g.position.set(g.position.x-0.8,floorAt(g.position.x-0.8,g.position.z),g.position.z);
    const D={A,Q,ph:0,side:p9Rnd(g.id+'ds')<0.5?-1:1};Q.dogA=D;PJ10.dogs.push(D);PJ10.dogN++;if(PJ10.dogs.length>=5)break;}}
function p10DogTick(dt){for(const D of PJ10.dogs){const g=D.A.g,o=D.Q.g;if(!o)continue;const ry=o.rotation.y,fx=Math.sin(ry),fz=Math.cos(ry);
  const tx=o.position.x+fz*0.9*D.side-fx*0.6,tz=o.position.z-fx*0.9*D.side-fz*0.6,dx=tx-g.position.x,dz=tz-g.position.z,d=Math.hypot(dx,dz);
  if(d>15){g.position.set(tx,floorAt(tx,tz),tz);continue;}if(d>0.25){const sp=Math.min(d,(d>2?4.5:1.6)*dt),q={x:g.position.x+dx/d*sp,z:g.position.z+dz/d*sp};try{resolve(q,0.25);}catch(e){}g.position.set(q.x,floorAt(q.x,q.z),q.z);
    g.rotation.y+=wrapA(Math.atan2(dx,dz)-g.rotation.y)*Math.min(1,dt*6);D.ph+=sp*7;}
  else{g.rotation.y+=wrapA(ry-g.rotation.y)*Math.min(1,dt*2);}
  const a=d>0.25?0.55:0;(D.A.legs||[]).forEach((l,i)=>{l.rotation.x=Math.sin(D.ph+(i%2?Math.PI:0)+(i>1?Math.PI/2:0))*a;});if(D.A.tail)D.A.tail.rotation.y=Math.sin(performance.now()/180)*0.35;}}
// ---------------------------------------------------------------- un solo atlas pequeño en el modo ligero
function p10Atlas(){if(PJ10.atlas||typeof ACC==='undefined'||!ACC.lite||typeof BP_MODE==='undefined')return;const L=(BP_MODE[MODE]||[]).filter(k=>true);if(!L.length)return;
  for(const k of L){const T=BP1.tpl[k];if(!T)return;const m=bp1Mesh(T.scene);if(!m||!m.userData.atlas||!m.userData.atlas.image)return;}
  if(L.length>16)return;PJ10.atlas=1;
  try{const cv=document.createElement('canvas');cv.width=cv.height=2048;const x=cv.getContext('2d'),slot={};
    L.forEach((k,i)=>{const sx=(i%4)*512,sy=Math.floor(i/4)*512;x.drawImage(bp1Mesh(BP1.tpl[k].scene).userData.atlas.image,sx,sy,512,512);slot[k]=[sx/2048,sy/2048];});
    const tex=new THREE.CanvasTexture(cv);tex.flipY=false;tex.encoding=THREE.sRGBEncoding;tex.anisotropy=1;PJ10.slot=slot;PJ10.tex=tex;const old=new Set();
    for(const k of L){const m=bp1Mesh(BP1.tpl[k].scene);old.add(m.userData.atlas);m.userData.atlas=tex;p10UV(m.geometry,slot[k]);if(BP1.low[k])p10UV(BP1.low[k],slot[k]);}
    const swap=mt=>{if(mt&&mt.map&&old.has(mt.map))mt.map=tex;};BP1.mats.forEach(swap);
    scene.traverse(o=>{if(o.isSkinnedMesh&&o.material)swap(o.material);});try{for(const g of (BPF&&BPF.list)||[])g.traverse(o=>{if(o.isSkinnedMesh)swap(o.material);});}catch(e){}
    try{if(PVV.talk){swap(PVV.talk.c);swap(PVV.talk.orig);}}catch(e){}try{P8_CLAV.forEach(swap);}catch(e){}
    PJ10.oldTex=old;setTimeout(()=>{for(const t of old)try{t.dispose();}catch(e){}},3000);PJ10.atlas=2;}catch(e){p10Err('atlas',e);}}
function p10UV(G,s){if(!G||!s||G.userData.p10uv)return;const uv=G.attributes.uv;if(!uv)return;for(let i=0;i<uv.count;i++)uv.setXY(i,s[0]+uv.getX(i)*0.25,s[1]+uv.getY(i)*0.25);uv.needsUpdate=true;G.userData.p10uv=1;}
// las aligeradas que llegan después
function p10AtlasLate(){if(PJ10.atlas!==2)return;for(const k in PJ10.slot){if(BP1.low[k]&&!BP1.low[k].userData.p10uv)p10UV(BP1.low[k],PJ10.slot[k]);}
  for(const g of BP.list){const me=g.userData.bp1&&g.userData.bp1.me;if(me&&me.material&&me.material.map&&PJ10.oldTex.has(me.material.map))me.material.map=PJ10.tex;}}
// ---------------------------------------------------------------- figuras lejanas con el acabado nuevo (una cada 3 s, cuando 339 ya ha hecho las suyas)
function p10Rebake(){PJ10.rbT=(PJ10.rbT||0)+3;if(PJ10.rbT<75)return;   // tras 75 s de juego: no coincide con la carga ni con el primer sitio de la prueba de rendimiento
  if(typeof p8Bake!=='function'||typeof IMB==='undefined'||typeof BP_MODE==='undefined')return;try{for(const b in PJV[MODE])for(const[v]of PJV[MODE][b])if(BP1.tpl[v]&&!P8.bake[v])return;}catch(e){}
  for(const k of BP_MODE[MODE]||[]){if(PJ10.rebake[k]||!BP1.tpl[k]||!IMB.tex[k])continue;const old=IMB.tex[k],was=P8.bake[k];if(was&&was.isWebGLRenderTarget&&PJ10.rebake[k+'!'])continue;
    P8.bake[k]=undefined;PJ10.rebake[k]=1;if(p8Bake(k)){PJ10.rebake[k+'!']=1;if(was&&was.isWebGLRenderTarget)try{was.dispose();}catch(e){}else if(old&&old.dispose&&old!==IMB.tex[k])setTimeout(()=>{try{old.dispose();}catch(e){}},3000);}else P8.bake[k]=was;return;}}
gfHook('346_personajes_10',function(dt){try{if(!state||ui==='start')return;P10_T+=dt;P10_T2+=dt;p10DogTick(dt);
  if(P10_T>0.4){P10_T=0;p10Walk(dt);p10Atlas();p10AtlasLate();}
  if(P10_T2>3){P10_T2=0;p10Dogs();p10Rebake();}}catch(e){p10Err('tick',e);}});
// por la mañana se para más gente a hablar (345 prueba con un 35 %)
{const f=p9Social;p9Social=function(){const R=PJ10.hour;if(R&&R.talk){const r0=Math.random;let n=0;Math.random=function(){const v=r0();return n++<200?v*0.6:v;};try{return f.apply(this,arguments);}finally{Math.random=r0;}}return f.apply(this,arguments);};}
function p10Report(){return 'Personajes 10: prendas '+JSON.stringify(PJ10.gar)+' · bebés '+PJ10.baby+' · grupos '+PJ10.groups+' · perros '+PJ10.dogs.length+' (de '+PJ10.dogN+') · descansos '+PJ10.rest+' · atlas '+(PJ10.atlas===2?'único':'por tipo')+
  ' · lejanas repintadas '+Object.keys(PJ10.rebake).filter(k=>k.endsWith('!')).length+' · lejanas con material común '+(PJ10.shared||0)+' · caras 224 en textura '+(PJ9.oldN||0)+' · '+p10Dbg();}
function p10Dbg(){let a=0,b=0,c=0,d=0;try{for(const g of BP.list){const Q=g.userData.p9;if(!Q)continue;a++;if(Q.w)b++;if(Q.w&&Q.w.speed>0)c++;if(Q.fol)d++;}}catch(e){}let wm=0;try{wm=walkers.filter(w=>w.speed>0).length+'/'+walkers.length;}catch(e){}let nf=0;const fm=new Set(),m0=new Set();try{for(const g of BP.list){const U=g.userData.bp1,Q=g.userData.p9;if(U&&U.low&&g.visible){nf++;fm.add(U.me.material);if(Q&&Q.m0)m0.add(Q.m0);}}}catch(e){}return JSON.stringify({p9:a,w:b,mov:c,fol:d,wmov:wm,lejanas:nf,matLejanas:fm.size,m0:m0.size});}
