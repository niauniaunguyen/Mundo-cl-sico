// ============================================================ POMPEYA EN TODA ITALIA, LO QUE SE VE (17/12, modo Roma; sigue a 437)
// Escenas que se construyen la primera vez que llegas a cada sitio (no ocupan nada antes):
//  · CENIZA: manchas grises en el suelo y en los tejados de Neápolis, de la llanura de Pompeya, de Cumas y de Capua, montones de
//    ceniza barrida junto a las puertas y, algunos días, ceniza que cae suave cuando el viento la levanta (nunca en Roma).
//  · CAMPAMENTO DE REFUGIADOS a las afueras de Capua y de Neápolis: tiendas de lona, hatillos, una hoguera y familias.
//  · CARROS POR LA VÍA APIA: carros cargados de enseres, con su gente a pie, que cruzan sin parar el Samnio, Caudio, Capua y el
//    Lacio (Nemi), camino de Roma o de casa de parientes.
//  · POMPEYA: bocas de túneles en la pómez, cestos, picos, hombres que cavan y una estatua de bronce recién sacada. Que los
//    supervivientes volvieron a cavar para recuperar lo suyo (y otros para saquear) lo muestran los túneles de después del 79.
//  · ROMA: junto a Cornelia (437), en la Subura, una familia de refugiados con sus hatillos bajo un toldo.
// Prefijo pvx, objeto PVX. ?vsb=0 lo apaga también.
const PVX={built:{},carts:[],dig:[],ash:null,ashOn:false,err:''};
function pvxErr(e){if(!PVX.err)PVX.err=String(e&&e.message||e).slice(0,140);}
function pvxRand(s){let x=s>>>0||1;return()=>{x^=x<<13;x>>>=0;x^=x>>17;x^=x<<5;x>>>=0;return x/4294967296;};}
const PVX_M={};function pvxMat(k,hex,o){if(!PVX_M[k])PVX_M[k]=Object.assign(lam(hex).clone(),o||{});return PVX_M[k];}
function pvxAdd(o){o.userData.noMerge=1;o.userData.noInst=1;scene.add(o);return o;}

// ---------------------------------------------------------------- ceniza en el suelo y en los tejados
function pvxAsh(I,n,R,seed){const rnd=pvxRand(seed),t=I.town,cx=t?t.x:I.x,cz=t?t.z:I.z;const geo=new THREE.CircleGeometry(1,10);geo.rotateX(-Math.PI/2);
  const m=pvxMat('ash','#8e8a84',{transparent:true,opacity:0.62,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  const im=new THREE.InstancedMesh(geo,m,n),M=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),p=new THREE.Vector3(),s=new THREE.Vector3();
  for(let i=0;i<n;i++){const a=rnd()*TAU,d=Math.sqrt(rnd())*R,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d,sc=2+rnd()*6;e.set(0,rnd()*TAU,0);q.setFromEuler(e);
    M.compose(p.set(x,floorAt(x,z)+0.04,z),q,s.set(sc,1,sc*(0.5+rnd()*0.7)));im.setMatrixAt(i,M);}
  im.frustumCulled=false;im.raycast=()=>{};pvxAdd(im);
  // montones barridos junto a las casas
  const hg=new THREE.SphereGeometry(1,8,5,0,TAU,0,Math.PI/2),hm=new THREE.InstancedMesh(hg,pvxMat('ashH','#7d7973'),Math.round(n/3));
  for(let i=0;i<hm.count;i++){const a=rnd()*TAU,d=10+Math.sqrt(rnd())*R*0.7,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d,sc=0.5+rnd()*0.7;M.compose(p.set(x,terrainH(x,z)-0.05,z),q.identity(),s.set(sc*1.4,sc*0.55,sc));hm.setMatrixAt(i,M);}
  hm.frustumCulled=false;hm.raycast=()=>{};pvxAdd(hm);}
// ceniza que cae (una nube de puntos que sigue a la cámara)
function pvxAshFall(){if(PVX.ash)return PVX.ash;const N=500,P=new Float32Array(N*3);for(let i=0;i<N;i++){P[i*3]=(Math.random()-0.5)*60;P[i*3+1]=Math.random()*30;P[i*3+2]=(Math.random()-0.5)*60;}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));
  const m=new THREE.PointsMaterial({color:'#9a958e',size:0.09,transparent:true,opacity:0.8,depthWrite:false});const pts=new THREE.Points(g,m);pts.frustumCulled=false;pts.visible=false;pvxAdd(pts);PVX.ash=pts;return pts;}

// ---------------------------------------------------------------- campamento de refugiados
function pvxTentGeo(){if(PVX.tg)return PVX.tg;const g=new THREE.CylinderGeometry(1,1,1,3,1);g.rotateZ(Math.PI/2);g.rotateX(-Math.PI/2);g.translate(0,0.5,0);PVX.tg=g;return g;}
function pvxCamp(cx,cz,seed,n){const rnd=pvxRand(seed),lin=['#d9cfb8','#c9b896','#b8a888','#a89a80'];
  for(let i=0;i<n;i++){const a=i/n*TAU+rnd()*0.4,d=7+rnd()*6,f=findFree(cx+Math.cos(a)*d,cz+Math.sin(a)*d,2.2);const t=new THREE.Mesh(pvxTentGeo(),pvxMat('tent'+(i%4),lin[i%4]));
    t.scale.set(2.6,1.6,1.6);t.position.set(f[0],floorAt(f[0],f[1]),f[1]);t.rotation.y=a+Math.PI/2;t.castShadow=true;pvxAdd(t);
    for(let k=0;k<2;k++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.35,0.4),pvxMat('bun'+k,k?'#8a6a4a':'#6a5a4a'));b.position.set(f[0]+Math.cos(a)*1.9+k*0.5,floorAt(f[0],f[1])+0.17,f[1]+Math.sin(a)*1.9);b.rotation.y=rnd()*3;pvxAdd(b);}}
  // hoguera
  const y=floorAt(cx,cz);for(let k=0;k<5;k++){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,1.1,5),pvxMat('wood','#4a3020'));l.rotation.z=Math.PI/2;l.rotation.y=k/5*TAU;l.position.set(cx,y+0.08,cz);pvxAdd(l);}
  const fire=new THREE.Mesh(new THREE.ConeGeometry(0.35,0.8,6),new THREE.MeshBasicMaterial({color:'#ff9a3a',transparent:true,opacity:0.85}));fire.position.set(cx,y+0.45,cz);pvxAdd(fire);PVX.dig.push({fire,t:rnd()*9});
  try{plume(cx,y+1.2,cz,4,1.2);}catch(e){}
  // familias: de pie y sentadas alrededor del fuego
  const looks=[{chiton:'#8a8478',hair:'#2a1a12',beard:true},{female:true,chiton:'#b8a888',himation:'#6a5a4a',veil:true},{short:true,noHimation:true,chiton:'#a08a62',scale:0.7},{female:true,chiton:'#c9b48b',himation:'#5a4a3a'},{chiton:'#9a8a70',hair:'#d8d0c2',beard:true,beardC:'#d8d0c2',staff:true}];
  looks.forEach((lk,i)=>{const a=i/looks.length*TAU,f=findFree(cx+Math.cos(a)*2.6,cz+Math.sin(a)*2.6,0.6),g=makePerson(lk);g.position.set(f[0],floorAt(f[0],f[1]),f[1]);g.rotation.y=Math.atan2(cx-f[0],cz-f[1]);
    if(i%2===0){g.position.y-=0.45;g.scale.y*=0.82;}pvxAdd(g);});}

// ---------------------------------------------------------------- carros por la Vía Apia
function pvxCartMesh(rnd){const g=new THREE.Group(),wood=pvxMat('cw','#6a4a2a');const bed=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.35,2.4),wood);bed.position.y=0.75;g.add(bed);
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.55,0.12,12),pvxMat('wh','#4a3420'));w.rotation.z=Math.PI/2;w.position.set(s*0.78,0.55,0);g.add(w);(g.userData.wh=g.userData.wh||[]).push(w);}
  const cols=['#7a5a3a','#b8a888','#5a4a3a','#8a6a4a','#a89070'];for(let k=0;k<6;k++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.4+rnd()*0.4,0.3+rnd()*0.3,0.4+rnd()*0.4),pvxMat('ld'+k%5,cols[k%5]));b.position.set((rnd()-0.5)*0.9,1.05+rnd()*0.2,(rnd()-0.5)*1.8);b.rotation.y=rnd();g.add(b);}
  const am=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.12,0.7,8),pvxMat('amp','#b5603a'));am.rotation.x=1.2;am.position.set(0.2,1.2,-0.6);g.add(am);
  const pole=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.1,2),wood);pole.position.set(0,0.7,2.1);g.add(pole);
  // la mula
  const mule=new THREE.Group(),mm=pvxMat('mule','#5a4a3e');const body=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.6,1.4),mm);body.position.y=1.15;mule.add(body);const head=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.35,0.6),mm);head.position.set(0,1.5,0.85);head.rotation.x=0.5;mule.add(head);
  for(const[sx,sz]of[[-0.2,-0.5],[0.2,-0.5],[-0.2,0.5],[0.2,0.5]]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.85,0.12),mm);l.position.set(sx,0.43,sz);mule.add(l);(mule.userData.legs=mule.userData.legs||[]).push(l);}
  mule.position.z=3.4;g.add(mule);g.userData.mule=mule;return g;}
function pvxCarts(I,seed,n){const rnd=pvxRand(seed),t=I.town||I.arrive,cx=t.x,cz=t.z,L=Math.min(260,(I.R||300)*0.8),ang=rnd()*Math.PI;
  for(let i=0;i<n;i++){const c=pvxCartMesh(rnd);pvxAdd(c);const P=[];for(let k=0;k<2;k++){const g=makePerson(k?{female:true,chiton:'#b8a888',himation:'#6a5a4a',veil:true,carry:'basket'}:{short:true,noHimation:true,chiton:'#8a7350',hair:'#3b2a1e',staff:true});pvxAdd(g);P.push(g);}
    PVX.carts.push({c,P,cx,cz,ang,L,off:28+i*9,s:(i/n)*2*L,v:1.1+rnd()*0.3,dir:i%2?1:-1,ph:rnd()*9,I});}}
function pvxCartTick(dt){const px=player.x,pz=player.z;for(const C of PVX.carts){const d=Math.hypot(C.cx-px,C.cz-pz);const on=d<700;C.c.visible=on;for(const g of C.P)g.visible=on;if(!on)continue;
  C.s=(C.s+C.v*dt)%(2*C.L);const u=C.s-C.L,ca=Math.cos(C.ang),sa=Math.sin(C.ang),ox=-sa*C.off,oz=ca*C.off,x=C.cx+ca*u*C.dir+ox,z=C.cz+sa*u*C.dir+oz,yaw=Math.atan2(ca*C.dir,sa*C.dir);
  C.c.position.set(x,terrainH(x,z),z);C.c.rotation.y=yaw;C.ph+=dt*C.v*3;for(const w of C.c.userData.wh)w.rotation.x=C.ph*0.6;const mu=C.c.userData.mule;if(mu)mu.userData.legs.forEach((l,i)=>l.rotation.x=Math.sin(C.ph*1.6+(i%2?Math.PI:0))*0.4);
  C.P.forEach((g,k)=>{const bx=x-Math.sin(yaw)*(k?2.6:-1.2)+Math.cos(yaw)*1.4*(k?-1:1),bz=z-Math.cos(yaw)*(k?2.6:-1.2)-Math.sin(yaw)*1.4*(k?-1:1);g.position.set(bx,terrainH(bx,bz),bz);g.rotation.y=yaw;try{personWalk(g,C.ph*1.5+k,1);}catch(e){}});}}

// ---------------------------------------------------------------- Pompeya: túneles en la pómez y una estatua recién sacada
function pvxDig(cx,cz,seed){const rnd=pvxRand(seed),dark=pvxMat('tun','#1e1a16'),pum=pvxMat('pum','#a8a49c');
  for(let i=0;i<4;i++){const a=rnd()*TAU,d=6+rnd()*18,f=findFree(cx+Math.cos(a)*d,cz+Math.sin(a)*d,2.5),y=floorAt(f[0],f[1]);
    const mound=new THREE.Mesh(new THREE.SphereGeometry(2.2,10,6,0,TAU,0,Math.PI/2),pum);mound.scale.set(1,0.6,1);mound.position.set(f[0],y-0.1,f[1]);pvxAdd(mound);
    const hole=new THREE.Mesh(new THREE.BoxGeometry(1.1,1.2,0.3),dark);hole.position.set(f[0]+Math.cos(a)*1.9,y+0.5,f[1]+Math.sin(a)*1.9);hole.rotation.y=-a+Math.PI/2;pvxAdd(hole);
    for(const s of[-1,1]){const post=new THREE.Mesh(new THREE.BoxGeometry(0.15,1.5,0.15),pvxMat('cw','#6a4a2a'));post.position.set(hole.position.x+Math.sin(a)*s*0.65,y+0.7,hole.position.z-Math.cos(a)*s*0.65);pvxAdd(post);}
    const bk=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.22,0.4,8,1,true),pvxMat('bask','#a8844a'));bk.position.set(hole.position.x+Math.cos(a)*1.2,y+0.2,hole.position.z+Math.sin(a)*1.2);pvxAdd(bk);
    const g=makePerson({short:true,noHimation:true,chiton:'#8a8478',hair:'#2a1a12'});g.position.set(hole.position.x+Math.cos(a)*0.9+Math.sin(a)*0.8,y,hole.position.z+Math.sin(a)*0.9-Math.cos(a)*0.8);g.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a));pvxAdd(g);
    const pick=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.05,0.9),pvxMat('cw','#6a4a2a'));g.add(pick);pick.position.set(0.25,1.2,0.3);PVX.dig.push({g,pick,t:rnd()*6});}
  // la estatua de bronce, tumbada sobre unas parihuelas
  const f=findFree(cx+4,cz-4,2),y=floorAt(f[0],f[1]);const st=makePerson({chiton:'#6e5530',himation:'#6e5530',skin:'#7a5a30',hair:'#5a4020',beard:true,beardC:'#5a4020'});
  st.rotation.set(-Math.PI/2,0.4,0);st.position.set(f[0],y+0.5,f[1]-0.9);pvxAdd(st);const lit=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.12,2.4),pvxMat('cw','#6a4a2a'));lit.position.set(f[0],y+0.35,f[1]);lit.rotation.y=0.4;pvxAdd(lit);}
function pvxDigTick(dt){for(const D of PVX.dig){D.t+=dt;if(D.fire){D.fire.scale.set(1+Math.sin(D.t*9)*0.1,1+Math.sin(D.t*13)*0.18,1+Math.cos(D.t*8)*0.1);continue;}
  if(!D.g.visible||Math.hypot(D.g.position.x-player.x,D.g.position.z-player.z)>90)continue;const s=Math.sin(D.t*2.4);const A=D.g.userData.arms;if(A){A[0].rotation.x=-1.6+s*0.9;A[1].rotation.x=-1.6+s*0.9;}D.pick.rotation.x=s*0.9;}}

// ---------------------------------------------------------------- Roma: una familia bajo un toldo en la Subura
function pvxRoma(){const p=qjPlace('ro_subura');if(!p)return;const f=findFree(p.x+10,p.z-8,2),y=floorAt(f[0],f[1]);
  const aw=new THREE.Mesh(new THREE.BoxGeometry(3.2,0.05,2.4),pvxMat('tent1','#c9b896'));aw.position.set(f[0],y+2.1,f[1]);aw.rotation.z=0.12;pvxAdd(aw);
  for(const[sx,sz]of[[-1.5,-1.1],[1.5,-1.1],[-1.5,1.1],[1.5,1.1]]){const po=new THREE.Mesh(new THREE.BoxGeometry(0.08,2.1,0.08),pvxMat('cw','#6a4a2a'));po.position.set(f[0]+sx,y+1.05,f[1]+sz);pvxAdd(po);}
  for(let k=0;k<4;k++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.35,0.4),pvxMat('bun'+(k%2),k%2?'#8a6a4a':'#6a5a4a'));b.position.set(f[0]-1+k*0.6,y+0.17,f[1]+0.7);pvxAdd(b);}
  [{female:true,chiton:'#b8a888',himation:'#6a5a4a',veil:true},{short:true,noHimation:true,chiton:'#a08a62',scale:0.7},{short:true,noHimation:true,chiton:'#c9b48b',scale:0.6}].forEach((lk,i)=>{const g=makePerson(lk);g.position.set(f[0]-0.8+i*0.8,y-(i?0:0.45),f[1]-0.2);g.rotation.y=Math.PI;if(!i)g.scale.y*=0.82;pvxAdd(g);});}

// ---------------------------------------------------------------- qué se construye en cada sitio, al llegar
function pvxBuild(id){if(PVX.built[id])return;PVX.built[id]=1;const I=ISLANDS.find(q=>q.id===id);if(!I)return;const t=I.town||I.arrive;
  try{if(id==='campania'){pvxAsh(I,90,170,11);if(I.pomp)pvxDig(I.pomp.x,I.pomp.z,12);if(typeof NEA80!=='undefined'&&NEA80.on)pvxCamp(I.x+NEA_C.camp[0],I.z+NEA_C.camp[1],13,7);else pvxCamp(t.x+70,t.z+55,13,7);}
    else if(id==='pompeii'){pvxAsh(I,110,200,21);pvxDig(t.x+30,t.z-20,22);pvxDig(t.x-50,t.z+40,23);}
    else if(id==='cumae'){pvxAsh(I,50,140,31);}
    else if(id==='capua'){pvxAsh(I,30,120,41);pvxCamp(t.x-60,t.z+50,42,8);pvxCarts(I,43,3);}
    else if(id==='samnium'||id==='caudium'||id==='nemi'){pvxCarts(I,id.length*7,id==='caudium'?3:2);}}catch(e){pvxErr(e);}}
function pvxOn(){return typeof vsbOn==='function'&&vsbOn();}
slowTick(()=>{if(!pvxOn()||!QJ.ready)return;try{if(!PVX.built.roma){PVX.built.roma=1;pvxRoma();}if(player.x<8000){PVX.ashOn=false;return;}const I=islandOf(player.x);if(!I)return;pvxBuild(I.id);
  const reg=vsbRegAt(player.x),day=qjDay();PVX.ashOn=(reg==='campania'||reg==='pompeya'||reg==='cumas')&&((day*7+(I.id.length))%5<2||reg==='pompeya');}catch(e){pvxErr(e);}},1500,'438_pompeya');
gfHook('438_pompeya',function(dt){if(!PVX.carts.length&&!PVX.dig.length&&!PVX.ashOn&&!(PVX.ash&&PVX.ash.visible))return;try{pvxCartTick(dt);pvxDigTick(dt);
  const on=PVX.ashOn&&ui==='play';if(on||PVX.ash){const A=pvxAshFall();A.visible=on;if(on){A.position.set(camera.position.x,camera.position.y-8,camera.position.z);const P=A.geometry.attributes.position,a=P.array,t=performance.now()/1000;
    for(let i=0;i<a.length;i+=3){a[i+1]-=dt*(0.7+((i*13)%7)*0.06);a[i]+=Math.sin(t+i)*dt*0.25+dt*0.4;if(a[i+1]<0){a[i+1]+=30;a[i]=(Math.random()-0.5)*60;a[i+2]=(Math.random()-0.5)*60;}if(a[i]>30)a[i]-=60;}P.needsUpdate=true;}}}catch(e){pvxErr(e);}});
function pvxReport(){return 'Pompeya visible: sitios '+Object.keys(PVX.built).join(', ')+' · carros '+PVX.carts.length+' · cavadores '+PVX.dig.filter(d=>d.g).length+(PVX.err?' · error: '+PVX.err:'');}
