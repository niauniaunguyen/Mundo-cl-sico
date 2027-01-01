// ═══ 543 · La gente del campo trabaja también de cerca (v590) ═══
// Las figuras sencillas del campo (132) mueven los brazos según su oficio, pero al acercarse las sustituye el modelo de Blender (196), que se
// quedaba quieto con la herramienta en la mano. Aquí los brazos del modelo siguen a los de la figura sencilla: el mismo ritmo y los mismos
// sonidos. TDC_K: para cada oficio, [hombro, codo] con el brazo abajo (golpe) y arriba, en radianes desde la vertical hacia delante.
// La vara de varear y la horca de aventar llevan su propio giro (tdcGiro). ?tc=0 lo quita. Prefijo tdc.
const TDC={off:/[?&]tc=0/.test(location.search),L:[],t:0,n:0,err:null,q:new THREE.Quaternion(),h:new THREE.Quaternion(),e:new THREE.Euler()};
const TDC_K={lenador:{g:[0.35,0.95],a:[2.1,3.3],m:2.7,dos:1},canteros:{g:[0.7,1.35],a:[1.6,2.9],m:2.2,izq:[0.6,1.35]},
  resinero:0,pajarero:0,apicultor:0,altar:0,augur:0,granja:0,pastor:0};
// los que están cerca, con sus huesos (cada medio segundo)
function tdcList(){TDC.L.length=0;const P=player;for(const V of RU.live){if(!V.p||TDC_K[V.k]===undefined)continue;
  for(const n of V.p){if(!n||!n.parent||!n.userData.bp||!n.userData.old)continue;const dx=n.position.x-P.x,dz=n.position.z-P.z;if(dx*dx+dz*dz>70*70)continue;
    let B=n.userData.tdc;if(!B){const f=k=>bpfBone(n,k);B={uR:f('upperarmR'),fR:f('forearmR'),hR:f('handR'),uL:f('upperarmL'),fL:f('forearmL'),hL:f('handL')};if(!B.uR||!B.fR||!B.hR||!B.uL||!B.fL||!B.hL)B=0;n.userData.tdc=B||{no:1};if(!B)continue;
      if(V.k==='pastor'){const s=new THREE.Group(),m=new THREE.Mesh(new THREE.CylinderGeometry(0.017,0.02,1.5,6),lam('#6a4a30'));m.position.y=-0.02;s.add(m);B.cay=bpfHand(n,s,'handR',1);}}   // su cayado (el modelo lo perdía)
    if(!B.no)TDC.L.push([V,n,B]);}}}
const _tdA=[0,0,0];
function tdcArm(n,u,f,h,a,b,x,y){_tdA[0]=x;_tdA[1]=-Math.cos(a);_tdA[2]=Math.sin(a);p10Aim(n,u,f,_tdA);_tdA[0]=y;_tdA[1]=-Math.cos(b);_tdA[2]=Math.sin(b);p10Aim(n,f,h,_tdA);}
// la herramienta con un giro dado, visto desde la persona (0 = de pie, + = hacia delante)
function tdcGiro(n,B,c,rx){n.getWorldQuaternion(TDC.q);B.hR.getWorldQuaternion(TDC.h);TDC.e.set(rx,0,0);c.quaternion.setFromEuler(TDC.e).premultiply(TDC.q).premultiply(TDC.h.invert());}
function tdcTick(dt){if(TDC.off||typeof RU==='undefined'||!RU.live.length)return;TDC.t-=dt;if(TDC.t<=0){TDC.t=0.5;tdcList();}TDC.n=0;
  for(const [V,n,B] of TDC.L){const root=n.children[0],ar=n.userData.arms;if(!n.parent||!n.visible||!root||!root.visible||!ar||ar.length<2)continue;
    const r=-ar[1].rotation.x,l=-ar[0].rotation.x,K=TDC_K[V.k];TDC.n++;
    if(V.k==='pastor'){tdcArm(n,B.uR,B.fR,B.hR,0.25,1.15,-0.25,-0.1);if(B.cay)tdcGiro(n,B,B.cay,0.05);continue;}
    if(K){const u=Math.max(0,Math.min(1,r/K.m)),a=K.g[0]+(K.a[0]-K.g[0])*u,b=K.g[1]+(K.a[1]-K.g[1])*u;tdcArm(n,B.uR,B.fR,B.hR,a,b,-0.08,0.16);
      if(K.dos)tdcArm(n,B.uL,B.fL,B.hL,a*0.95+0.1,b*0.95+0.1,-0.02,-0.5);else if(K.izq)tdcArm(n,B.uL,B.fL,B.hL,K.izq[0],K.izq[1],0.05,-0.25);continue;}
    if(Math.abs(r)>0.05)tdcArm(n,B.uR,B.fR,B.hR,r*0.8,r*0.8+0.35,-0.1,0.1);if(Math.abs(l)>0.05)tdcArm(n,B.uL,B.fL,B.hL,l*0.8,l*0.8+0.35,0.1,-0.1);
    if(V.k==='granja'&&n.userData.tool&&n.userData.tool.visible){const e=B.vara||(B.vara=RUHC.find(q=>q.n===n));if(!e)continue;
      if(V.fase==='oliva')tdcGiro(n,B,e.c,0.55+(2.5-r)*0.5);else if(V.fase==='trilla')tdcGiro(n,B,e.c,0.5+(2.7-r)*0.78);}}}
{const f=uxTick;uxTick=function(dt){f.apply(this,arguments);try{tdcTick(dt);}catch(e){if(!TDC.err){TDC.err=String(e&&e.message||e).slice(0,120);console.warn('tdc',e);}}};}
