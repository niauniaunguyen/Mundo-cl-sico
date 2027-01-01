// ============================================================ FIGURAS DE BLENDER EN LAS ESCENAS (27/11)
// Las personas de las escenas de la ciudad (267), de las parejas de repaso (262, 266) y de las actividades (260) eran figuras sencillas
// por piezas. Ahora son las figuras de Blender (184), con sus animaciones: quieto, hablar, sentado, agachado, coger, empujar, andar,
// correr, antorcha, bailar, solemne. Cada una toca la que corresponde a su escena. Si el modelo aún no ha cargado, se usa la sencilla.
// Los niños son la figura del joven afeitado (en Roma, la del togado) a escala 0,62 (no hay modelo infantil todavía).
const BPF={list:[],t:0,n:0};
function bpfKind(c){c=c||{};const ro=MODE==='roma';if(c.scale&&c.scale<0.8&&!c.female&&MODE!=='tebas'){const k=ro?'togado':'joven';if(BP.tpl&&BP.tpl[k])return k;}   // (v579) los niños, con las figuras sin barba; en Roma, con la toga de los niños libres
  if(c.female)return ro?'romana':'mujer';if(c.spear||c.helmet||c.soldier)return ro?'legionario':'hoplita';
  if(c.toga)return'togado';if(c.short||c.noHimation||c.exomis||(c.scale&&c.scale<0.8))return ro?'tunicado':'obrero';return ro?'togado':'ciudadano';}
function bpfMake(c,clip,speed){if(typeof bpMake!=='function'||typeof BP==='undefined'||!BP.tpl)return null;const k=bpfKind(c);if(!BP.tpl[k])return null;
  let g=null;try{g=bpMake(k,c);}catch(e){return null;}if(!g)return null;const B=g.userData.bp;g.userData.bpf={B,kind:k,cur:null,c:c||{}};g.userData.noBlender=1;
  if(c&&c.scale)g.scale.setScalar(c.scale);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;}});
  bpfClip(g,clip||'quieto',speed);BPF.list.push(g);return g;}
function bpfClip(g,clip,speed){const F=g&&g.userData.bpf;if(!F)return;const T=BP.tpl[F.kind],B=F.B;if(!T)return;const a=T.anims.find(x=>x.name.endsWith('_'+clip))||T.anims.find(x=>x.name.endsWith('_quieto'));if(!a)return;
  if(F.cur&&F.cur.getClip()===a){F.cur.timeScale=speed||1;return;}
  if(B.walk)B.walk.setEffectiveWeight(0);if(B.idle)B.idle.setEffectiveWeight(0);if(F.cur)F.cur.stop();
  const act=B.mix.clipAction(a);act.reset();act.setEffectiveWeight(1);act.timeScale=speed||1;act.time=Math.random()*a.duration;act.play();F.cur=act;B.mix.update(0.01);}
// (v589) Algo en la mano. El hueso se llama «handR» (el cargador quita el punto de «hand.R» y antes no se encontraba). La pieza se da como se
// vería con la persona de pie mirando a +z: su sitio (desde el puño) y su giro; se pasa a los ejes del hueso con la postura que tiene ahora,
// y desde ahí va con la mano.
const _bhA=new THREE.Matrix4(),_bhB=new THREE.Matrix4(),_bhV=new THREE.Vector3(),_bhU=new THREE.Vector3(1,1,1);
function bpfBone(g,bone){const nm=(bone||'handR').replace('.','');let h=null;g.traverse(o=>{if(!h&&o.isBone&&o.name.replace('.','')===nm)h=o;});return h;}
function bpfHand(g,mesh,bone,cae){const h=bpfBone(g,bone);if(!h)return null;const F=g.userData.bpf;if(F&&F.cur&&!cae){F.cur.time=0;F.B.mix.update(0);}
  g.updateMatrixWorld(true);_bhA.copy(g.matrixWorld).invert().multiply(h.matrixWorld);   // del hueso a la persona
  _bhV.set(0,0.075,0).applyMatrix4(_bhA).add(mesh.position);_bhB.compose(_bhV,mesh.quaternion,_bhU);_bhA.invert().multiply(_bhB).decompose(mesh.position,mesh.quaternion,mesh.scale);
  mesh.traverse(o=>{if(o.isMesh){o.castShadow=true;o.userData.noSeal=1;}});h.add(mesh);return mesh;}
// el herrero golpea: el brazo sube despacio y cae al compás del sonido (267: el golpe suena cuando sin(5t) llega arriba)
const BPF_GS=[[-0.35,0.1,0.95],[-0.1,0.97,0.05]],BPF_GB=[[-0.12,-0.86,0.48],[0.1,-0.74,0.67]],_bgA=[0,0,0],_bgB=[0,0,0];
function bpfGolpe(g,u,f,h){const s=Math.max(0,Math.sin(performance.now()/1000*5)),e=s*s*(3-2*s);for(let i=0;i<3;i++){_bgA[i]=BPF_GS[0][i]+(BPF_GB[0][i]-BPF_GS[0][i])*e;_bgB[i]=BPF_GS[1][i]+(BPF_GB[1][i]-BPF_GS[1][i])*e;}
  p10Aim(g,u,f,_bgA);p10Aim(g,f,h,_bgB);}
// las cosas: mango a lo largo de y, el puño en el origen
function bpfTool(k){const G=new THREE.Group(),add=(ge,c,y,rz)=>{const m=new THREE.Mesh(ge,typeof c==='string'?lam(c):c);m.position.y=y;if(rz)m.rotation.z=rz;G.add(m);return m;};
  if(k==='martillo'){add(new THREE.CylinderGeometry(0.014,0.016,0.36,6),'#7a5a3a',0.1);add(new THREE.BoxGeometry(0.06,0.065,0.15),'#4a4a4e',0.27);}
  else if(k==='antorcha'){add(new THREE.CylinderGeometry(0.026,0.018,0.72,6),'#5a3e26',0.14);add(new THREE.CylinderGeometry(0.045,0.03,0.12,7),'#2e2018',0.5);const f=add(new THREE.ConeGeometry(0.05,0.2,7),BPF.fire||(BPF.fire=new THREE.MeshBasicMaterial({color:'#ffb040'})),0.65);f.name='llama';G.userData.tip=f;}
  else if(k==='rueca'){add(new THREE.CylinderGeometry(0.011,0.011,0.62,5),'#6a4a30',0.12);const w=add(new THREE.SphereGeometry(0.048,8,6),'#efe6d2',0.34);w.scale.y=1.7;}
  return G;}
// la figura: de Blender si se puede; si no, la sencilla de antes
function vcFig(c,clip,speed){const g=bpfMake(c,clip,speed);return g||makePerson(Object.assign({},c));}
// ---------------------------------------------------------------- escenas (267): la misma vcP, con figura de Blender y animación
{const f=vcP;vcP=function(cfg,x,z,ry,pose,seat){const clip=pose==='sit'||pose==='ground'?'sentado':pose==='kneel'?'agachado':'quieto';const g=bpfMake(cfg,clip);
  if(!g)return f.apply(this,arguments);g.position.set(x,floorAt(x,z),z);g.rotation.y=ry||0;g.userData.vc=1;scene.add(g);return g;};}
// animaciones propias de cada escena, que se ponen después de construirla
const bpfP=L=>L.o.filter(o=>o.userData&&o.userData.bpf);
const BPF_SCENE={alfarero:L=>{const P=bpfP(L);if(P[1])bpfClip(P[1],'empujar');},herrero:L=>{const m=bpfP(L)[0];if(!m)return;bpfClip(m,'quieto');const h=bpfTool('martillo');h.rotation.x=2.6;if(!bpfHand(m,h))return;const u=bpfBone(m,'upperarmR'),f=bpfBone(m,'forearmR'),k=bpfBone(m,'handR');if(u&&f&&k)m.userData.bpf.post=()=>bpfGolpe(m,u,f,k);},batanero:L=>{const m=L.o.find(o=>o.userData&&o.userData.bpf);bpfClip(m,'andar',0.6);},
  barberia:L=>{const P=L.o.filter(o=>o.userData&&o.userData.bpf);if(P[1])bpfClip(P[1],'coger',0.7);if(P[2])bpfClip(P[2],'hablar');if(P[3])bpfClip(P[3],'hablar',0.8);},
  escriba:L=>{const P=L.o.filter(o=>o.userData&&o.userData.bpf);if(P[1])bpfClip(P[1],'hablar');},
  puerto:L=>{const P=L.o.filter(o=>o.userData&&o.userData.bpf);P.slice(0,3).forEach(p=>bpfClip(p,'andar'));},
  patio:L=>{const p=L.o.find(o=>o.userData&&o.userData.bpf);if(!p)return;if(L.S.v===1)bpfClip(p,'coger',0.6);else if(L.S.v===0){bpfClip(p,'hablar',0.5);const r=bpfTool('rueca');r.rotation.set(0.1,0,-0.55);bpfHand(p,r,'handL');}},   // la hilandera: la rueca con su copo de lana, en la izquierda
  ninos:L=>{const P=L.o.filter(o=>o.userData&&o.userData.bpf);if(L.S.v===1)P.forEach(p=>bpfClip(p,'correr'));else if(L.S.v===2)P.forEach(p=>bpfClip(p,'coger',1.3));},
  fuente:L=>{const P=L.o.filter(o=>o.userData&&o.userData.bpf);if(P[0])bpfClip(P[0],'coger',0.5);if(P[2])bpfClip(P[2],'hablar');}};
{const f=vcBuild;vcBuild=function(S){const A=f.apply(this,arguments);try{A.S=S;const fn=BPF_SCENE[S.kind];if(fn)fn(A);}catch(e){}return A;};}
// pedagogo y boda: andan (los portadores de antorcha, con la animación de antorcha, que levanta la izquierda, y la llama en la punta)
{const f=vcPedagogo;vcPedagogo=function(){const had=!!VC.ped;f.apply(this,arguments);if(VC.ped&&!had){bpfClip(VC.ped.ad,'andar');bpfClip(VC.ped.ch,'andar',1.3);if(VC.ped.ch.userData.bpf){const t=new THREE.Mesh(new THREE.BoxGeometry(0.25,0.18,0.03),lam('#c9a060'));t.rotation.y=Math.PI/2;bpfHand(VC.ped.ch,t,'handL');}}};}
{const f=vcEvents;vcEvents=function(){const had=!!VC.wed;f.apply(this,arguments);if(VC.wed&&!had){VC.wed.g.forEach((p,k)=>{if(k===0||k===6){bpfClip(p,'antorcha');const t=bpfTool('antorcha');t.rotation.x=0.22;if(bpfHand(p,t,'handL'))p.userData.fuego=t.userData.tip;}else bpfClip(p,k===2?'solemne':'andar');});}};}
// ---------------------------------------------------------------- parejas de repaso (262, 266) y actividades (260)
// En lugar de makePerson, vcFig: se cambian las figuras ya colocadas por las de Blender cuando el modelo está listo.
function bpfSwapGroup(par,old,clip){if(!old||!old.parent||old.userData.bpf)return old;const c=old.userData.cfg||{};const n=bpfMake(c,clip);if(!n)return old;n.position.copy(old.position);n.rotation.copy(old.rotation);n.userData.vc=old.userData.vc;
  old.parent.add(n);old.parent.remove(old);return n;}
function bpfUpgrade(){if(!BP||!BP.ready)return;
  try{for(const R of PRJ.on){if(R.bpf)continue;R.bpf=1;R.people=R.people.map((p,i)=>{const n=bpfSwapGroup(R.g,p,'hablar');return n;});}}catch(e){}
  try{for(let i=0;i<K10.gs.length;i++){const g=K10.gs[i];if(!g||g.isMesh||g.userData.bpf)continue;K10.gs[i]=bpfSwapGroup(scene,g,'quieto');}}catch(e){}}
// las parejas se turnan para hablar
function bpfPairs(){try{const t=performance.now()/1000;for(const R of PRJ.on){if(!R.bpf)continue;R.people.forEach((p,i)=>{const on=Math.sin(t*0.5+R.t)>0===(i===0);bpfClip(p,on?'hablar':'quieto');});}}catch(e){}}
// ---------------------------------------------------------------- bucle: animación (más espaciada lejos) y limpieza
const _bpfV=new THREE.Vector3();   // L9: un vector para todas (antes uno nuevo por figura y fotograma)
gfHook('268_figuras_blender_en_e:46',function(dt){try{if(!state||ui==='start')return;BPF.n++;const cx=camera.position.x,cz=camera.position.z;
  if((BPF.n&15)===0)for(const g of BPF.list)g.userData.bpf.lj=0;   // (31/12) las de más de 200 m ni se animan ni se miran más que una vez cada 16 imágenes
  BPF.list=BPF.list.filter(g=>{if(g.userData.bpf.lj){g.userData.bpf.acc=(g.userData.bpf.acc||0)+dt;return true;}if(!g.parent)return false;let p=g.parent;while(p&&p!==scene)p=p.parent;if(!p)return false;const F=g.userData.bpf;const v=_bpfV;g.getWorldPosition(v);const d2=(v.x-cx)**2+(v.z-cz)**2;if(d2>40000)F.lj=1;
    F.acc=(F.acc||0)+dt;const every=d2<900?1:d2<3600?2:4;if(d2<160*160&&(BPF.n+(F.sl||(F.sl=1+Math.floor(Math.random()*5))))%every===0){F.B.mix.update(F.acc);F.acc=0;if(F.post)F.post();}return true;});
  BPF.t+=dt;if(BPF.t>1){BPF.t=0;bpfUpgrade();bpfPairs();}}catch(e){if(!BPF.err){BPF.err=1;console.warn('bpf',e);}}});
