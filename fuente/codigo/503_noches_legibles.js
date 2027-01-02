// ============================================================ PROPUESTA 7 (24/12): NOCHES LEGIBLES
// De noche, más del 90 % del suelo salía casi negro, también con luna llena. Ahora la noche sigue siendo noche, pero se ve por dónde se anda:
//  · LA LUNA DE VERDAD. Antes estaba siempre enfrente del sol, en cualquier fase. Ahora se retrasa según su fase (visMoonPhase): la nueva va con
//    el sol y no se ve, el creciente se pone al principio de la noche y la llena cruza el cielo de punta a punta. Alumbra según su fase y su altura.
//  · LUZ DE NOCHE. Un mínimo azulado (los ojos se acostumbran) y más exposición. Con luna llena se ve claro; sin luna, solo los bultos.
//  · VENTANAS Y LUCERNAS también en los destinos (089 solo las ponía en Atenas y en Roma). Se apagan según avanza la noche, porque el aceite
//    cuesta y la gente madruga, y vuelven a encenderse algunas antes del alba.
//  · CHARCOS DE LUZ en el suelo, bajo antorchas y lucernas: manchas pintadas, no luces de verdad (las de verdad son 4, ver 380).
// Casi no había alumbrado público: quien salía llevaba antorcha o lucerna (Juvenal, sátira III 282-288; Aristófanes, Las avispas 246-262).
// Entre muchas casas la noche es menos cerrada (NOC.den). ?noc=0 lo apaga; NOC.on=false en marcha también. Prefijo noc.
const NOC={on:!/[?&]noc=0/.test(location.search),n:0,moon:0,win:null,pool:null,lamp:null,fake:[],W:[],cx:1e9,cz:1e9,fl:-1,t:0,err:null,frac:0,den:0,dn:0,H:new Map(),c:[0.25,0.06,0.12,0.42,0.28]};
// las casas de las ciudades del año 80 (460 y 483) no llevan la marca «house»: se apuntan aquí, con sus pisos
function nocCasa(x,z,w,d,o){NOC.H.set(Math.round(x*2)+','+Math.round(z*2),Object.assign({x,z,w,d,a:0,noc:1},o));}
if(NOC.on){
  {const f=ostInsula;ostInsula=function(B,I,lx,lz,w,d,nf,shop){const r=f.apply(this,arguments);try{const x=I.x+lx,z=I.z+lz;nocCasa(x,z,w,d,{nf,shop:!!shop,gy:ostGY(x,z,w,d)});}catch(e){}return r;};}
  {const f=ostDomus;ostDomus=function(B,I,lx,lz,w,d){const r=f.apply(this,arguments);try{nocCasa(I.x+lx,I.z+lz,w,d);}catch(e){}return r;};}
  {const f=rvHouse;rvHouse=function(B,I,lx,lz,w,d){const r=f.apply(this,arguments);try{nocCasa(I.x+lx,I.z+lz,w,d);}catch(e){}return r;};}}
function nocErr(w,e){if(!NOC.err){NOC.err=w+': '+String(e&&e.message||e).slice(0,120);console.warn('noches',w,e);}}
// interiores, cuevas, sueños e inframundo llevan su propia luz
function nocFuera(){try{return !((typeof INT2!=='undefined'&&INT2.in)||(typeof CASA!=='undefined'&&CASA.inside)||(typeof CAV!=='undefined'&&CAV.ovr)||(typeof FZ!=='undefined'&&FZ.ovr)||(typeof inf2In==='function'&&inf2In()));}catch(e){return true;}}
// dirección de la luna: como la del sol (207), pero retrasada «fase» vueltas; su camino es, más o menos, el del sol
function nocLuna(ph,out){const D=Math.PI/180,phi=SOL.lat,N=solDia(),L=(N-80)/365.25*TAU+ph*TAU,dec=Math.asin(Math.sin(23.44*D)*Math.sin(L)),H=(clock.h-12)*15*D-ph*TAU;
  return out.set(-Math.cos(dec)*Math.sin(H),Math.sin(phi)*Math.sin(dec)+Math.cos(phi)*Math.cos(dec)*Math.cos(H),-(Math.cos(phi)*Math.sin(dec)-Math.sin(phi)*Math.cos(dec)*Math.cos(H))).normalize();}
const _nocA=new THREE.Color(),_nocV=new THREE.Vector3();
{const f=updateSky;updateSky=function(){const r=f.apply(this,arguments);if(!NOC.on)return r;try{
  const n=NOC.n=sstep(clamp(1-DAYF*1.5,0,1)),ph=visMoonPhase();nocLuna(ph,_nocV);SKY.uniforms.moonD.value.copy(_nocV);
  const ill=(1-Math.cos(ph*TAU))/2,m=NOC.moon=Math.pow(ill,0.7)*sstep(clamp((_nocV.y+0.03)/0.3,0,1));
  if(n<0.01||!nocFuera())return r;
  let cl=0;try{cl=WXS.cl||0;}catch(e){}const k=1-0.45*cl;
  hemi.intensity+=n*k*(NOC.c[0]+NOC.c[1]*m+0.16*NOC.den);hemi.color.lerp(_nocA.set('#6f8dcc'),0.8*n);hemi.groundColor.lerp(_nocA.set('#4a4a58'),0.8*n);
  if(SUNDIR.y<=-0.03){const w=clamp((-SUNDIR.y-0.03)/0.1,0,1);   // sin luna queda una claridad alta y suave, para que las cosas tengan bulto
    if(m>0.02)LIGHTDIR.copy(_nocV);else LIGHTDIR.set(0.35,0.85,0.4);if(LIGHTDIR.y<0.25)LIGHTDIR.y=0.25;LIGHTDIR.normalize();sun.intensity=w*k*(NOC.c[2]+NOC.c[3]*m);sun.color.set('#b4c6ea');}
  const U=SKY.uniforms,s=n*k*(0.35+0.65*m);U.bot.value.lerp(_nocA.set('#33456e'),0.6*s);U.mid.value.lerp(_nocA.set('#1b2a50'),0.6*s);U.top.value.lerp(_nocA.set('#0a1430'),0.6*s);
  scene.fog.color.lerp(_nocA.set('#33456e'),0.5*s);renderer.toneMappingExposure*=1+NOC.c[4]*n;
 }catch(e){nocErr('cielo',e);}return r;};}

function nocTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));return new THREE.CanvasTexture(c);}
function nocMesh(geo,mat,n){const m=new THREE.InstancedMesh(geo,mat,n);m.count=0;m.frustumCulled=false;m.castShadow=false;m.receiveShadow=false;Object.assign(m.userData,{noSeal:1,noCull:1,noMerge:1,noInst:1,chunk:true});scene.add(m);return m;}
function nocMake(){
  const wt=nocTex(64,64,x=>{const g=x.createRadialGradient(32,32,6,32,32,32);g.addColorStop(0,'rgba(255,170,80,.55)');g.addColorStop(1,'rgba(255,120,30,0)');x.fillStyle=g;x.fillRect(0,0,64,64);x.fillStyle='#ffc978';x.fillRect(22,20,20,24);x.fillStyle='rgba(70,35,12,.9)';x.fillRect(31,20,2,24);x.fillRect(22,31,20,2);});
  NOC.win=nocMesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:wt,transparent:true,opacity:0,depthWrite:false}),900);NOC.win.renderOrder=2;
  const pt=nocTex(64,64,x=>{const g=x.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'rgba(255,170,85,.9)');g.addColorStop(0.35,'rgba(255,140,55,.42)');g.addColorStop(1,'rgba(255,110,30,0)');x.fillStyle=g;x.fillRect(0,0,64,64);});
  const pg=new THREE.PlaneGeometry(1,1);pg.rotateX(-Math.PI/2);NOC.pool=nocMesh(pg,new THREE.MeshBasicMaterial({map:pt,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),64);NOC.pool.renderOrder=1;
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(48*3),3));NOC.lamp=new THREE.Points(lg,new THREE.PointsMaterial({size:0.7,map:TORCH_TEX,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));lg.setDrawRange(0,0);NOC.lamp.frustumCulled=false;Object.assign(NOC.lamp.userData,{noSeal:1,noCull:1,chunk:true});scene.add(NOC.lamp);}
// cuántas ventanas siguen encendidas, según las horas que hace que se puso el sol
function nocHora(){let s=18,r=6;try{s=SOL.set;r=SOL.rise;}catch(e){}const a=(clock.h-s+24)%24,b=(r-clock.h+24)%24;if(b<1.6)return 0.12+0.35*(1-b/1.6);return a<1?0.8:a<4?0.8-0.5*(a-1)/3:a<6?0.3-0.22*(a-4)/2:0.08;}
const _nM=new THREE.Matrix4(),_nQ=new THREE.Quaternion(),_nS=new THREE.Vector3(),_nP=new THREE.Vector3(),_nE=new THREE.Euler(),_nUp=new THREE.Vector3(0,1,0),_nN=new THREE.Vector3();
// dónde tiene cada modelo de casa sus ventanas a la calle (herramientas/blender/edificios.py): x, alto del centro, z, hacia (+1 calle, −1 detrás), ancho, alto
const NOC_V={};
function nocVent(k){if(NOC_V[k])return NOC_V[k];const o=[],v2=/2$/.test(k.slice(3)),ins=(X,Y,fl)=>{const n=Math.max(3,Math.floor(2*X/3.6)),w=2*X/n;for(let f=1;f<fl;f++)for(let i=0;i<2*n-1;i++)o.push([-X+w*(i+1)/2,3.6+3.2*(f-1)+1.5,Y,1,0.75,1]);};
  if(/^H2_insa/.test(k))ins(11.15,8.5,4);else if(/^H2_insb/.test(k))ins(8.15,7.5,3);
  else if(/^H2_dom/.test(k))for(const x of[-6.5,-3,3,6.5])o.push([x,5,15,1,0.5,0.5]);
  else if(/^H2_gr[ab]/.test(k)){for(const x of v2?[-4.8]:[-4.8,4.8])o.push([x,2.4,5.5,1,0.42,0.4]);for(const x of[-3.5,0,3.5])o.push([x,2.61,-5.5,-1,0.5,0.42]);}
  else if(/^H2_grc/.test(k)){if(!v2)o.push([-3.5,2.4,4.5,1,0.42,0.4]);for(const x of[-2.2,2.2])o.push([x,2.61,-4.5,-1,0.5,0.42]);}
  else if(/^H2_farm/.test(k))o.push([-2.5,1.85,1,1,0.6,0.5],[-2.5,2.2,-5,-1,0.5,0.4]);
  return NOC_V[k]=o;}
function nocBuild(){const px=player.x,pz=player.z;NOC.cx=px;NOC.cz=pz;NOC.fl=footprints.length+NOC.H.size;let low=false,I=null;try{low=k9Tier()==='bajo';}catch(e){}try{I=islandOf(px);}catch(e){}
  const near=[],R2=(low?220:380)**2;for(const f of footprints.concat([...NOC.H.values()])){if(!(f.house||f.noc)||!(f.w>3)||!(f.d>3))continue;const d=(f.x-px)**2+(f.z-pz)**2;if(d<R2)near.push([d,f]);}near.sort((a,b)=>a[0]-b[0]);
  const W=[],L=[],mx=low?300:900;
  // entre muchas casas la noche es menos cerrada (y las calles, estrechas, quedan a la sombra de la luna)
  const ya=new Set(),cas=[];if(typeof EDD!=='undefined')for(const e of EDD.items){const d=(e.x-px)**2+(e.z-pz)**2;if(d<R2)cas.push([d,e]);}cas.sort((a,b)=>a[0]-b[0]);NOC.dn=clamp((cas.filter(c=>c[0]<14400).length+near.filter(c=>c[0]<14400&&c[1].noc).length-4)/22,0,1);
  for(const[,e]of cas){ya.add(Math.round(e.x*2)+','+Math.round(e.z*2));if(W.length>=mx*0.8)continue;const ro=/ins/.test(e.det),ry=Math.atan2(e.m.elements[8],e.m.elements[10]),V=nocVent(e.det);
    for(let i=0;i<V.length;i++){const v=V[i];if(hash(e.x*0.71+i*3.7,e.z*0.53+i*1.9)<(ro?0.66:0.3))continue;_nP.set(v[0],v[1],v[2]).applyMatrix4(e.m);const b=v[3]<0?ry+Math.PI:ry;
      W.push([hash(e.x*3.1+i,e.z*1.7+i*0.7),_nP.x+Math.sin(b)*0.09,_nP.y,_nP.z+Math.cos(b)*0.09,b,v[4]*3.2,v[5]*2.67*Math.hypot(e.m.elements[4],e.m.elements[5],e.m.elements[6])]);}}
  for(const[,f]of near){if(ya.has(Math.round(f.x*2)+','+Math.round(f.z*2)))continue;const a=f.a||0;if(f.nocY===undefined)f.nocY=f.gy!==undefined?f.gy:minGround(f.x,f.z,f.w,f.d,a);const y=f.nocY;if(!isFinite(y))continue;
    const put=(sd,u,h,o,sz,k)=>{const q=sd===0?[u,f.d/2+o,0,1]:sd===1?[u,-f.d/2-o,0,-1]:sd===2?[f.w/2+o,u,1,0]:[-f.w/2-o,u,-1,0],p=toW(q[0],q[1],f.x,f.z,a),v=toW(q[2],q[3],0,0,a);W.push([hash(f.x*3.1+k,f.z*1.7+k*0.7),p[0],h,p[1],Math.atan2(v[0],v[1]),sz,sz]);};
    if(f.nf){for(let sd=0;sd<4&&W.length<mx;sd++){const len=sd<2?f.w:f.d,n=Math.max(1,Math.floor(len/3.6));for(let i=0;i<n;i++)for(let fl=0;fl<f.nf;fl++){if(!fl&&(f.shop||i%3===1))continue;const k=sd*31+i*7+fl*3;if(hash(f.x*0.71+k,f.z*0.53+k)<0.72)continue;put(sd,-len/2+(i+0.5)*len/n,y+(fl?fl*3.2+1.7:1.9),0.13,2.5,k);}}}   // las ventanas de 460, en su sitio exacto
    else for(let i=0;i<3&&W.length<mx;i++){const h=hash(f.x*0.71+i*13.7,f.z*0.53+i*5.1);if(h<0.3)continue;const sd=i?Math.floor(hash(f.z+i*3.3,f.x)*4)%4:0;put(sd,(hash(f.x+i,f.z+i*7)-0.5)*0.6*(sd<2?f.w:f.d),y+2,0.16,1.7,i);}
    if(I&&L.length<40&&hash(f.z*1.3,f.x*0.9)<0.2){const p=toW(f.w*0.15,f.d/2+0.55,f.x,f.z,a);L.push([p[0],floorAt(p[0],p[1])+2.15,p[1]]);}}
  W.sort((a,b)=>a[0]-b[0]);NOC.W=W;W.forEach((w,i)=>{_nE.set(0,w[4],0);_nM.compose(_nP.set(w[1],w[2],w[3]),_nQ.setFromEuler(_nE),_nS.set(w[5],w[6],1));NOC.win.setMatrixAt(i,_nM);});NOC.win.instanceMatrix.needsUpdate=true;
  const pa=NOC.lamp.geometry.attributes.position;L.forEach((l,i)=>pa.setXYZ(i,l[0],l[1],l[2]));pa.needsUpdate=true;NOC.lamp.geometry.setDrawRange(0,L.length);
  // las lucernas entran en la lista de antorchas: 212 pone luz de verdad en las cuatro más cercanas
  for(const t of NOC.fake){const i=TORCHES.indexOf(t);if(i>=0)TORCHES.splice(i,1);}NOC.fake=L.map(l=>{const s=new THREE.Object3D();s.material={opacity:0};s.position.set(l[0],l[1],l[2]);return{s,ph:l[0]%10,noc:1};});TORCHES.push(...NOC.fake);
  nocPools(low);}
function nocPools(low){const L=[];for(const t of TORCHES){const p=t.s.position,d=(p.x-player.x)**2+(p.z-player.z)**2;if(d<150*150)L.push([d,p,t.noc?6:9]);}L.sort((a,b)=>a[0]-b[0]);const n=Math.min(L.length,low?20:64);
  for(let i=0;i<n;i++){const[,p,s]=L[i],y=floorAt(p.x,p.z),e=1.5;_nN.set(floorAt(p.x-e,p.z)-floorAt(p.x+e,p.z),2*e,floorAt(p.x,p.z-e)-floorAt(p.x,p.z+e)).normalize();if(_nN.y<0.8)_nN.set(0,1,0);_nM.compose(_nP.set(p.x,y+0.07,p.z),_nQ.setFromUnitVectors(_nUp,_nN),_nS.set(s,1,s));NOC.pool.setMatrixAt(i,_nM);}
  NOC.pool.count=n;NOC.pool.instanceMatrix.needsUpdate=true;}
function nocTick(dt){NOC.den+=(NOC.dn-NOC.den)*Math.min(1,dt*0.6);NOC.t-=dt;if(NOC.t>0)return;NOC.t=0.5;const on=NOC.on&&NOC.n>0.05&&nocFuera();if(!NOC.win){if(!on)return;nocMake();}
  for(const m of[NOC.win,NOC.pool,NOC.lamp])m.visible=on;if(VIS.win&&NOC.on)VIS.win.visible=false;if(!on)return;
  if(Math.hypot(player.x-NOC.cx,player.z-NOC.cz)>90||footprints.length+NOC.H.size!==NOC.fl)nocBuild();
  NOC.frac=nocHora();NOC.win.count=Math.round(NOC.W.length*NOC.frac);NOC.win.material.opacity=0.95*NOC.n;NOC.pool.material.opacity=0.55*NOC.n;NOC.lamp.material.opacity=NOC.n;}
if(NOC.on)gfHook('503_noches_legibles',function(dt){if(ui==='start')return;try{nocTick(dt);}catch(e){nocErr('luces',e);}});
function nocReport(){return NOC.on?'Noches: noche '+NOC.n.toFixed(2)+' · luna '+NOC.moon.toFixed(2)+' · casas '+NOC.den.toFixed(2)+' · '+(NOC.win?NOC.win.count+' de '+NOC.W.length+' ventanas · '+NOC.fake.length+' lucernas · '+NOC.pool.count+' charcos de luz':'sin encender todavía')+(NOC.err?' · error: '+NOC.err:''):'Noches: apagado (?noc=0)';}
