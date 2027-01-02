// ============================================================ PERSONAS 8: diez mejoras de las figuras de Blender (5/12)
// Todo sobre la figura de una malla (269/322): un envoltorio más del material (sin programa nuevo por persona: un solo sombreador
// «bp1p8» con uniformes) y un retoque de huesos justo después de que el mezclador ponga la pose (se envuelve mix.update de cada figura,
// así solo se toca una pose recién calculada y nada se acumula).
//  1. Niños con cuerpo de niño: cabeza mayor, piernas más cortas; si su figura era de adulto con barba, se cambia por una sin barba
//     (joven / mujer; en Roma togado o romana). Los niños libres de Roma llevan la bulla al cuello y las niñas la lunula (Plauto,
//     Epídico 639-640, nombra la lunula entre los adornos de niña; la bulla: Plinio, NH XXXIII 10; Macrobio, Sat. I 6, 7-17).
//  2. Rigor de 130 llevado a la figura de una malla: el sakkos (redecilla o saco de tela para el pelo) de muchas atenienses, como en los
//     vasos áticos del siglo V-IV a.C.; y en Roma el tupé de rizos de época flavia (retratos de 70-96 d.C.; Marcial II 66, Juvenal VI 502-3).
//  3. Clavus: las dos franjas púrpura de la túnica. Ancha (latus clavus) solo para senadores, estrecha (angustus) para caballeros
//     (Plinio, NH IX 127 y XXXIII 29; Suetonio, Aug. 94; Quintiliano XI 3, 138). Pocos: la mayoría de togados no la llevan.
//  4. Cosas a cuestas: la hidria sobre la cabeza (escenas de fuente en hidrias áticas), el ánfora al hombro y la cesta en la mano.
//  5. Pies en el suelo: en cuesta, la cadera baja y la pierna de arriba dobla la rodilla (dos huesos, solución exacta en el plano).
//  6. Los ojos miran: quien te habla te sigue con la mirada, y quien pasa muy cerca te echa un vistazo (giro del globo ocular en el
//     sombreador, antes del esqueleto; centro de cada ojo sacado de la propia malla).
//  7. Gestos en la cara: cejas y comisuras según cómo le ha sentado lo que dijiste (DLV.mood de 335).
//  8. Variedad al andar y al esperar: cada uno inclina la cabeza a su manera, se balancea al esperar, los mayores van encorvados, y se
//     inclinan algo más cuanto más deprisa van.
//  9. Polvo y sol: obreros y esclavos con la piel más curtida y el bajo de la ropa y los pies polvorientos; algo menos soldados.
// 10. De lejos: las variantes (anciano, joven, esclavo, anciana, senex, servus) tienen su propia hoja de figura lejana, renderizada en
//     el juego a partir de su modelo (antes usaban la de su tipo base); y el paso de figura de cerca a figura lejana es un fundido
//     tramado de 4 m en lugar de un salto.
const P8={reg:0,kids:0,swap:0,acc:{},look:0,glance:[],bake:{},fadeN:0,ik:0,eyes:{},err:0};
function p8Hash(s){let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0)/4294967296;}
// centro de cada ojo (espacio de la malla): los vértices de color (0,1,1) a la altura de la cara
function p8Eyes(kind){if(P8.eyes[kind])return P8.eyes[kind];let r=null;try{const T=BP1.tpl[kind],me=bp1Mesh(T.scene),G=me.geometry,c=G.attributes.color,p=G.attributes.position;
  const L=[0,0,0,0],R=[0,0,0,0];for(let i=0;i<c.count;i++){if(c.getX(i)<0.1&&c.getY(i)>0.9&&c.getZ(i)>0.9&&p.getZ(i)>0.03&&p.getY(i)>1.2){const A=p.getX(i)>0?R:L;A[0]+=p.getX(i);A[1]+=p.getY(i);A[2]+=p.getZ(i);A[3]++;}}
  if(L[3]>10&&R[3]>10)r={L:new THREE.Vector3(L[0]/L[3],L[1]/L[3],L[2]/L[3]),R:new THREE.Vector3(R[0]/R[3],R[1]/R[3],R[2]/R[3])};}catch(e){}
  return P8.eyes[kind]=r||{L:new THREE.Vector3(-0.028,1.55,0.076),R:new THREE.Vector3(0.028,1.55,0.076)};}
// polvo (x) y piel curtida (y) por tipo
const P8_DUST={obrero:[1,0.8],esclavo:[1,1],servus:[1,1],tunicado:[0.45,0.4],hoplita:[0.4,0.35],legionario:[0.55,0.45],anciano:[0.15,0.3],senex:[0,0.2]};
// clavus por persona (siempre el mismo para la misma): solo togados y ancianos romanos
function p8Clav(kind,c){if(kind!=='togado'&&kind!=='senex')return 0;const x=p8Hash('clav'+JSON.stringify(c||{}));const lat=kind==='senex'?0.22:0.1,ang=kind==='senex'?0.2:0.22;
  return x<lat?0.034:x<lat+ang?0.011:0;}
function p8Uni(u,kind){const E=p8Eyes(kind),D=P8_DUST[kind]||[0,0];u.uLook={value:new THREE.Vector3(0,0,0)};u.uEL={value:E.L.clone()};u.uER={value:E.R.clone()};u.uEY={value:(E.L.y+E.R.y)/2};
  u.uExpr={value:new THREE.Vector2(0,0)};u.uClav={value:0};u.uDust={value:new THREE.Vector2(D[0],D[1])};u.uFade={value:1};return u;}
const P8_CLAV=new Map();
{const f=bp1Mat;bp1Mat=function(kind,c){let m=f.apply(this,arguments);try{if(m&&!m.userData.p8OK){m.userData.p8OK=1;p8Uni(m.userData,kind);const f0=m.onBeforeCompile;
    m.onBeforeCompile=function(sh,r){f0.call(this,sh,r);const u=this.userData;for(const k of['uLook','uEL','uER','uEY','uExpr','uClav','uDust','uFade'])sh.uniforms[k]=u[k];
      sh.vertexShader='varying vec3 vP8;uniform vec3 uLook;uniform vec3 uEL;uniform vec3 uER;uniform float uEY;uniform vec2 uExpr;\n'+sh.vertexShader.replace('#include <skinning_vertex>',
        'vP8=position;\n#if defined(USE_COLOR)||defined(USE_COLOR_ALPHA)\nif(uLook.z>0.0&&color.r<0.1&&color.g>0.9&&color.b>0.9&&position.z>0.02&&abs(position.y-uEY)<0.04){vec3 ec=position.x>0.0?uER:uEL;vec3 q=transformed-ec;float cy=cos(uLook.x),sy=sin(uLook.x),cp=cos(uLook.y),sp=sin(uLook.y);q=vec3(q.x,q.y*cp-q.z*sp,q.y*sp+q.z*cp);q=vec3(q.x*cy+q.z*sy,q.y,-q.x*sy+q.z*cy);transformed=ec+q;}\n'+
        'if((uExpr.x!=0.0||uExpr.y!=0.0)&&color.b<0.75&&color.g>0.75&&position.z>0.03){float ax=abs(position.x);float db=position.y-uEY;if(db>0.008&&db<0.045&&ax>0.008&&ax<0.06)transformed.y+=uExpr.x*0.006*(1.0-abs(db-0.022)/0.025);float dm=position.y-uMY;if(abs(dm)<0.012&&ax>0.012&&ax<0.042)transformed.y+=uExpr.y*0.0045*clamp((ax-0.012)/0.025,0.0,1.0)*(1.0-abs(dm)/0.012);}\n#endif\n#include <skinning_vertex>');
      sh.fragmentShader='varying vec3 vP8;uniform float uClav;uniform vec2 uDust;uniform float uFade;\n'+sh.fragmentShader.replace('#include <alphamap_fragment>',
        '{if(uFade<0.999){float h8=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(0.0671,0.00584))));if(h8>uFade)discard;}\n#if defined(USE_COLOR)\n'+
        'if(uClav>0.0&&vColor.r>0.75&&vP8.y>0.95&&vP8.y<1.42&&abs(abs(vP8.x)-0.075)<uClav)diffuseColor.rgb=vec3(0.30,0.06,0.16);'+
        'if(uDust.y>0.0&&vColor.b<0.75)diffuseColor.rgb*=mix(vec3(1.0),vec3(0.86,0.77,0.68),uDust.y);'+
        'if(uDust.x>0.0&&vP8.y<0.6){float k8=uDust.x*0.5*(1.0-vP8.y/0.6);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.6,0.53,0.43)*(0.6+0.4*dot(diffuseColor.rgb,vec3(0.33))),k8);}\n#endif\n}\n#include <alphamap_fragment>');};
    m.customProgramCacheKey=()=>'bp1p8';}
  const cw=p8Clav(kind,c);if(cw){const key=m.uuid+'|'+cw;let cm=P8_CLAV.get(key);if(!cm){cm=p8Clone(m);cm.userData.uClav.value=cw;P8_CLAV.set(key,cm);}m=cm;}}catch(e){if(!P8.err++)console.warn('p8 mat',e);}return m;};}
// copia del material con uniformes propios (mirada, gesto, fundido), sin programa nuevo
function p8Clone(m){const c=m.clone();c.userData=Object.assign({},m.userData);for(const k of['uTalk','uLook','uExpr','uFade','uClav'])if(m.userData[k]){const v=m.userData[k].value;c.userData[k]={value:(v&&v.clone)?v.clone():v};}
  c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;return c;}
// la copia de 322 para la boca compartía mis uniformes con el original: se le dan propios
{const f=pvStart;pvStart=function(){const r=f.apply(this,arguments);try{const T=PVV.talk;if(T&&T.c&&T.orig){for(const k of['uLook','uExpr','uFade']){const v=T.orig.userData[k];if(v)T.c.userData[k]={value:(v.value&&v.value.clone)?v.value.clone():v.value};}}}catch(e){}return r;};}
// ---------- objetos (geometrías y materiales compartidos)
const P8G={},P8M={};
function p8Lathe(pts,seg){return new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),seg||10);}
function p8Geo(k){if(P8G[k])return P8G[k];let g;
  if(k==='hidria')g=p8Lathe([[0.001,0],[0.07,0],[0.075,0.02],[0.11,0.1],[0.14,0.2],[0.13,0.27],[0.08,0.32],[0.045,0.35],[0.045,0.39],[0.07,0.42],[0.06,0.425]]);
  else if(k==='anfora')g=p8Lathe([[0.001,0],[0.02,0.02],[0.05,0.08],[0.11,0.25],[0.125,0.36],[0.1,0.46],[0.045,0.5],[0.035,0.58],[0.05,0.6],[0.04,0.605]],9);
  else if(k==='cesta'){g=p8Lathe([[0.001,0],[0.09,0],[0.12,0.1],[0.13,0.13],[0.12,0.13]],10);}
  else if(k==='asa'){g=new THREE.TorusGeometry(0.1,0.008,4,10,Math.PI);}
  else if(k==='sakkos')g=new THREE.SphereGeometry(1,10,7);
  else if(k==='bulla')g=new THREE.SphereGeometry(0.022,8,6);
  else if(k==='lunula')g=new THREE.TorusGeometry(0.02,0.005,4,8,Math.PI*1.3);
  else if(k==='rizos'){// tupé flavio: rizos pequeños en arco sobre la frente, en una sola geometría
    const s=new THREE.SphereGeometry(0.017,6,4).toNonIndexed(),P=s.attributes.position.array,N=s.attributes.normal.array,pos=[],nor=[];
    for(let row=0;row<3;row++)for(let i=0;i<9-row;i++){const a=-1.05+(2.1*(i+0.5))/(9-row),R=0.085-row*0.012,cx=Math.sin(a)*R,cz=Math.cos(a)*R*0.85+0.01,cy=0.12+row*0.03+Math.cos(a)*0.01;
      for(let j=0;j<P.length;j+=3){pos.push(P[j]+cx,P[j+1]+cy,P[j+2]+cz);nor.push(N[j],N[j+1],N[j+2]);}}
    g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));}
  return P8G[k]=g;}
function p8Mat(col){if(!P8M[col])P8M[col]=new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide});return P8M[col];}
function p8Add(bone,k,col,pos,rot,scl){const m=new THREE.Mesh(p8Geo(k),p8Mat(col));m.position.set(...pos);if(rot)m.rotation.set(...rot);if(scl)m.scale.set(...scl);m.castShadow=false;m.frustumCulled=false;m.userData.noSeal=1;m.userData.noCull=1;m.userData.noInst=1;m.userData.p8=k;bone.add(m);P8.acc[k]=(P8.acc[k]||0)+1;return m;}
const P8_SAK=['#d8cdb5','#c99a3a','#9c3b2e','#3d4f73','#4a3b33','#7a5a8a'];
// ---------- registro de cada figura: huesos, edad, objetos, y el retoque tras cada pose
const P8_KIDK={atenas:{m:'joven',f:'mujer'},roma:{m:'togado',f:'romana'}},P8_BEARD=new Set(['ciudadano','anciano','obrero','hoplita','esclavo','senex','legionario','tunicado']);
function p8Kid(g,w){if(!(g.scale.y<0.8))return false;if(w&&(w.pvAge==='niño'||/^niño/.test(g.userData.bt||'')))return true;return !!(w&&g.scale.y<0.78);}
function p8Reswap(g,k2){const B=g.userData.bp,nu=bp1Make(k2,g.userData.cfg||{});if(!nu)return false;const old=g.children[0],root=nu.children[0];root.visible=old.visible;g.remove(old);g.add(root);
  g.children.splice(g.children.indexOf(root),1);g.children.unshift(root);const NB=nu.userData.bp;NB.ph=B.ph;NB.amp=B.amp;NB.sl=B.sl;g.userData.bp=NB;g.userData.bp1=nu.userData.bp1;P8.swap++;try{if(typeof madCarry==='function')madCarry(g,g.userData.cfg);}catch(e){}return true;}
// los niños no tenían figura de Blender (bpSwap no copia la escala y saldrían de tamaño adulto): se marcan, se les da tipo sin barba,
// y tras el cambio la figura nueva hereda la escala del niño
function p8KidTag(){if(typeof walkers==='undefined')return;for(const w of walkers){const g=w.g;if(!g||w.p8k||g.userData.pj||!g.userData.cfg)continue;if(!(g.scale.y<0.8)||!(w.pvAge==='niño'||/^niño/.test(g.userData.bt||'')))continue;
  w.p8k=1;g.userData.cfg=Object.assign({},g.userData.cfg,{p8kid:1});g.userData.bpNo=0;}}
{const f=bpKind;bpKind=function(c){if(c&&c.p8kid){const K=P8_KIDK[MODE]||P8_KIDK.atenas,k=c.female?K.f:K.m;return (BP.tpl[k]&&BP1.tpl[k])?k:null;}return f.apply(this,arguments);};}
{const f=bpSwap;bpSwap=function(){const r=f.apply(this,arguments);try{for(const g of BP.list){const o=g.userData.old;if(o&&o.scale.y<0.8&&g.scale.y===1&&g.userData.cfg&&g.userData.cfg.p8kid){g.scale.copy(o.scale);o.scale.set(1,1,1);P8.kidSw=(P8.kidSw||0)+1;}}}catch(e){}return r;};}
function p8Reg(g,w){const U=g.userData;if(U.p8||!U.bp1||!U.bp||!U.bp.mix)return;let kind=U.bp.kind;const c=U.cfg||{},fem=!!c.female||kind==='mujer'||kind==='romana'||kind==='anciana';
  const kid=w?p8Kid(g,w):false;
  if(kid&&P8_BEARD.has(kind)){const K=P8_KIDK[MODE]||P8_KIDK.atenas,k2=fem?K.f:(kind==='servus'?'servus':K.m);if(k2!==kind&&BP1.tpl[k2]&&p8Reswap(g,k2))kind=k2;}
  const me=U.bp1.me,Bn={};for(const b of me.skeleton.bones)Bn[b.name]=b;if(!Bn.hips||!Bn.head)return;
  const seed=p8Hash((w?w.x+'|'+w.z:'')+JSON.stringify(c)+kind+(g.id||0)),P={B:Bn,kind,kid,fem,seed,old:kind==='anciano'||kind==='anciana'||kind==='senex',tilt:(p8Hash(seed+'t')-0.5)*0.14,sw:0.6+p8Hash(seed+'s')*0.6,w,hold:null};
  U.p8=P;P8.reg++;if(kid)P8.kids++;
  // objetos: según tipo y suerte (siempre la misma para la misma persona)
  try{const x=p8Hash(seed+'acc'),y=p8Hash(seed+'acc2'),H=Bn.head,C=Bn.chest;
    if(kid&&MODE==='roma'&&kind!=='servus'&&C){if(fem)p8Add(C,'lunula','#d4af37',[0,0.1,0.14],[Math.PI/2,0,Math.PI*0.85]);else p8Add(C,'bulla','#d4af37',[0,0.1,0.15]);}
    if(!kid&&MODE==='atenas'&&(kind==='mujer'||kind==='anciana')&&x<(kind==='mujer'?0.45:0.3))p8Add(H,'sakkos',P8_SAK[Math.floor(y*P8_SAK.length)],[0,0.13,-0.055],[0.35,0,0],[0.1,0.085,0.115]);
    if(!kid&&MODE==='roma'&&kind==='romana'&&x<0.45)p8Add(H,'rizos',BP1_HAIR[Math.floor(y*BP1_HAIR.length)],[0,0,0]);
    const z=(c.carry||U.prop)?1:p8Hash(seed+'carry');   // quien ya lleva su carga (cfg.carry) no recibe otra
    if(!kid&&kind==='mujer'&&z<0.1)p8Add(H,'hidria','#a8502c',[0,0.205,0]);
    else if(!kid&&(kind==='obrero'||kind==='esclavo'||kind==='servus'||kind==='tunicado')&&z<0.09&&C)p8Add(C,'anfora','#b8714a',[0.15,0.27,0],[-1.2,0,0]);
    else if(!kid&&(kind==='mujer'||kind==='romana')&&z<0.19){const g2=new THREE.Group();g2.add(new THREE.Mesh(p8Geo('cesta'),p8Mat('#9a7a45')));const a=new THREE.Mesh(p8Geo('asa'),p8Mat('#7a5a30'));a.position.y=0.13;g2.add(a);
      g2.userData.noSeal=1;g2.userData.noCull=1;g.add(g2);P.hold=g2;P8.acc.cesta=(P8.acc.cesta||0)+1;}
  }catch(e){if(!P8.err++)console.warn('p8 acc',e);}
  const mix=U.bp.mix,up=mix.update;mix.update=function(d){const r=up.call(this,d);try{p8Post(g,P);}catch(e){if(!P8.err++)console.warn('p8 post',e);}return r;};
  // fundido tramado: el valor de cada figura se pone justo antes de dibujarla
  me.onBeforeRender=function(r,s,cam,geo,mat){const u=mat&&mat.userData&&mat.userData.uFade;if(!u)return;const f=g.userData.p8F===undefined?1:g.userData.p8F;if(u.value!==f){u.value=f;mat.uniformsNeedUpdate=true;}};}
const _p8a=new THREE.Vector3(),_p8b=new THREE.Vector3(),_p8c=new THREE.Vector3();
function p8Post(g,P){const B=P.B,A=g.userData.bp,amp=Math.min(1,Math.max(0,A.amp||0)),t=A.t||0;
  // 1. niños: cabeza mayor y piernas más cortas (valores absolutos: no se acumulan)
  if(P.kid){B.head.scale.setScalar(1.2);for(const n of['thighL','thighR','shinL','shinR'])if(B[n])B[n].scale.y=0.9;B.hips.position.y-=0.07;}
  // 8. variedad
  B.head.rotateZ(P.tilt);
  if(P.old&&B.chest){B.chest.rotateX(0.17);B.head.rotateX(-0.1);}
  if(B.chest)B.chest.rotateX(0.06*amp*amp);
  if(amp<0.5){const s=Math.sin(t*0.55*P.sw+P.seed*20)*0.035*(1-amp*2);B.hips.rotateZ(s);if(B.chest)B.chest.rotateZ(-s*0.7);}
  // 5. pies en el suelo (solo cerca y al aire libre)
  if(g.parent===scene&&!(typeof INT2!=='undefined'&&INT2.in)){const dx=g.position.x-camera.position.x,dz=g.position.z-camera.position.z;if(dx*dx+dz*dz<324&&B.footL&&B.footR&&B.thighL&&B.shinL)p8IK(g,P);}
  // 4. la cesta cuelga de la mano derecha
  if(P.hold&&B.handR){B.handR.updateWorldMatrix(true,false);_p8a.setFromMatrixPosition(B.handR.matrixWorld);_p8a.y-=0.16*g.scale.y;g.worldToLocal(_p8a);P.hold.position.copy(_p8a);P.hold.visible=g.children[0]?g.children[0].visible:true;}}
function p8IK(g,P){const B=P.B,s=g.scale.y*(g.children[0]?g.children[0].scale.y:1)||1,gy=g.position.y;
  B.footL.updateWorldMatrix(true,false);B.footR.updateWorldMatrix(true,false);_p8a.setFromMatrixPosition(B.footL.matrixWorld);_p8b.setFromMatrixPosition(B.footR.matrixWorld);
  const yL=(floorAt(_p8a.x,_p8a.z)-gy)/s,yR=(floorAt(_p8b.x,_p8b.z)-gy)/s;if(!isFinite(yL)||!isFinite(yR))return;if(Math.abs(yL)<0.025&&Math.abs(yR)<0.025)return;
  const drop=Math.min(0.22,Math.max(0,-Math.min(yL,yR)));B.hips.position.y-=drop;const l=0.415*(P.kid?0.9:1);
  for(const[th,sh,y]of[[B.thighL,B.shinL,yL],[B.thighR,B.shinR,yR]]){const sh2=Math.min(0.3,Math.max(0,y+drop));if(sh2<0.01||!th||!sh)continue;const a=Math.acos(Math.max(-1,Math.min(1,1-sh2/(2*l))));th.rotateX(-a);sh.rotateX(2*a);}
  P8.ik++;}
// ---------- registro continuo (poco a poco)
let P8_RT=0;function p8RegTick(){try{if(typeof BP==='undefined'||!state)return;p8KidTag();const W=new Map();if(typeof walkers!=='undefined')for(const w of walkers)if(w.g)W.set(w.g,w);let n=0;
  for(const L of[BP.list,(typeof BPF!=='undefined'&&BPF.list)||[]])for(const g of L){if(n>=25)break;if(g.userData.p8||!g.userData.bp1)continue;p8Reg(g,W.get(g));n++;}}catch(e){if(!P8.err++)console.warn('p8 reg',e);}}
gfHook('339_personas_8:reg',function(dt){P8_RT+=dt;if(P8_RT>0.7){P8_RT=0;p8RegTick();}});
// ---------- 6 y 7: miradas y gestos
const _p8M=new THREE.Matrix4(),_p8N=new THREE.Matrix4();
function p8LookCalc(me,U,P){const sk=me.skeleton,hi=sk.bones.indexOf(P.B.head);if(hi<0)return;
  _p8M.multiplyMatrices(me.matrixWorld,me.bindMatrixInverse).multiply(P.B.head.matrixWorld).multiply(sk.boneInverses[hi]).multiply(me.bindMatrix);_p8N.copy(_p8M).invert();
  _p8a.copy(camera.position).applyMatrix4(_p8N);const E=p8Eyes(P.kind);_p8b.copy(E.L).add(E.R).multiplyScalar(0.5);_p8a.sub(_p8b);
  let yaw=Math.atan2(_p8a.x,_p8a.z),pit=-Math.atan2(_p8a.y,Math.hypot(_p8a.x,_p8a.z));if(Math.abs(yaw)>1.4){yaw=0;pit=0;}
  return [clamp(yaw,-0.55,0.55),clamp(pit,-0.3,0.3)];}
function p8Ease(U,tg,dt){const L=U.uLook.value;L.x+=(tg[0]-L.x)*Math.min(1,dt*7);L.y+=(tg[1]-L.y)*Math.min(1,dt*7);L.z=1;}
function p8Glance(dt){const P=player,keep=[];
  // quién pasa muy cerca y de cara: hasta dos personas a la vez
  if(typeof walkers!=='undefined'&&!(typeof INT2!=='undefined'&&INT2.in))for(const w of walkers){const g=w.g;if(!g||!g.visible||!g.userData.p8||!g.userData.bp1)continue;const dx=P.x-g.position.x,dz=P.z-g.position.z,d=dx*dx+dz*dz;if(d>16)continue;
    const fx=Math.sin(g.rotation.y),fz=Math.cos(g.rotation.y);if((fx*dx+fz*dz)/Math.sqrt(d+1e-6)<0.25)continue;keep.push([d,g]);}
  keep.sort((a,b)=>a[0]-b[0]);const want=new Set(keep.slice(0,2).map(k=>k[1]));
  P8.glance=P8.glance.filter(G=>{if(want.has(G.g)&&G.me.material===G.c){want.delete(G.g);return true;}try{if(G.me.material===G.c)G.me.material=G.orig;G.c.dispose();}catch(e){}return false;});
  for(const g of want){const me=g.userData.bp1.me;if(PVV.talk&&PVV.talk.me===me)continue;const orig=me.material;if(!orig||!orig.userData||!orig.userData.uLook)continue;const c=p8Clone(orig);me.material=c;P8.glance.push({g,me,orig,c,t:0});}
  for(const G of P8.glance){G.t+=dt;const tg=p8LookCalc(G.me,G.c.userData,G.g.userData.p8);if(tg)p8Ease(G.c.userData,G.t<2.2?tg:[0,0],dt);}}
function p8Talk(dt){const T=PVV.talk;if(!T||!T.c||!T.c.userData.uLook)return;let P=null;T.me.traverseAncestors(a=>{if(!P&&a.userData&&a.userData.p8)P=a.userData.p8;});
  if(!P){const Bn={};for(const b of T.me.skeleton.bones)Bn[b.name]=b;P={B:Bn,kind:(T.me.parent&&T.me.parent.parent&&T.me.parent.parent.userData.bp||{}).kind||'ciudadano'};}
  if(!P.B.head)return;const tg=p8LookCalc(T.me,T.c.userData,P);if(tg){p8Ease(T.c.userData,tg,dt);P8.look++;}
  let sc=0;try{if(typeof dlg!=='undefined'&&dlg&&dlg.n&&typeof DLV!=='undefined'){const v=DLV.mood[dlg.n.id];sc=v>0?1:v<0?-1:0.25;}}catch(e){}
  const X=T.c.userData.uExpr.value,bt=sc>0?0.7:sc<0?-0.9:0.15,mt=sc>0?1:sc<0?-0.8:0.2;X.x+=(bt-X.x)*Math.min(1,dt*3);X.y+=(mt-X.y)*Math.min(1,dt*3);}
gfHook('339_personas_8:look',function(dt){try{if(!state||ui==='start')return;p8Glance(dt);p8Talk(dt);}catch(e){if(!P8.err++)console.warn('p8 look',e);}});
// ---------- 10 a. fundido de cerca a lejos (4 m antes del límite: la figura se deshace en trama y la lejana aparece igual)
if(typeof impTick==='function'){const f=impTick;impTick=function(dt){try{if(typeof IMP!=='undefined'&&IMP.on&&typeof walkers!=='undefined'){const D=IMP.D,D0=D-4,px=player.x,pz=player.z;let n=0;
    for(const w of walkers){const g=w.g;if(!g)continue;const d=Math.hypot(g.position.x-px,g.position.z-pz);
      if(d>=D0&&d<D&&!w.home&&!w.occ&&g.visible&&g.userData.bp1&&IMB.tex[g.userData.bp.kind]){const k=(d-D0)/4;w.imp=true;w.imbF=k;g.userData.p8F=1-k;n++;}
      else{w.imbF=1;if(g.userData.p8F!==undefined&&g.userData.p8F!==1)g.userData.p8F=1;}}P8.fadeN=n;}}catch(e){}return f.apply(this,arguments);};}
// ---------- 10 b. hojas de figura lejana para las variantes, renderizadas aquí a partir de su modelo
// (v567) una postura por imagen (16 dibujos pequeños) y no las siete de una vez: eran 150-250 ms de tirón por cada tipo de persona, justo al empezar
function p8Bake(v){const G=p8BakeG(v);for(;;){const r=G.next();if(r.done)return r.value;}}
function* p8BakeG(v){const base=PJV_BASE[v];if(!BP1.tpl[v]||P8.bake[v])return false;P8.bake[v]='…';
  let g=null,rt=null,old=null;const pon=()=>{old={rt:renderer.getRenderTarget(),ac:renderer.autoClear,cc:renderer.getClearColor(new THREE.Color()).clone(),ca:renderer.getClearAlpha()};renderer.autoClear=false;renderer.setClearColor(0x000000,0);},
    quita=()=>{if(!old)return;renderer.setRenderTarget(old.rt);renderer.autoClear=old.ac;renderer.setClearColor(old.cc,old.ca);old=null;};pon();
  try{BP1.on++;try{g=bp1Make(v,{});}finally{BP1.on--;}if(!g)return false;const me=g.userData.bp1.me,B=g.userData.bp,base0=me.material;
    const col=p8Clone(base0);const f0=col.onBeforeCompile;col.onBeforeCompile=function(sh,r){f0.call(this,sh,r);sh.fragmentShader=sh.fragmentShader.replace('#include <encodings_fragment>','#include <encodings_fragment>\ngl_FragColor.rgb=pow(max(gl_FragColor.rgb,0.0),vec3(0.4545));');};col.customProgramCacheKey=()=>'bp1p8bake';
    const msk=P8.msk||(P8.msk=new THREE.MeshBasicMaterial({skinning:true,vertexColors:true}));msk.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=vec3(vColor.r>0.75?1.0:(vColor.r>0.25?0.6:0.0));');};msk.customProgramCacheKey=()=>'p8mask';
    const sc=new THREE.Scene();sc.add(new THREE.AmbientLight(0xffffff,0.62));const dl=new THREE.DirectionalLight(0xfff4e6,0.72);dl.position.set(0.4,1,0.7);sc.add(dl);sc.add(g);
    const cw=64,ch=128;rt=new THREE.WebGLRenderTarget(cw*16,ch*7,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,generateMipmaps:false});
    const cam=new THREE.OrthographicCamera(-0.5,0.5,1,-1,0.1,10);rt.scissorTest=true;
    for(const t of[msk,col]){me.material=t;const W=sveEspera(sc,cam);while(!W.next().done){quita();yield;pon();}}
    rt.viewport.set(0,0,cw*16,ch*7);rt.scissor.set(0,0,cw*16,ch*7);renderer.setRenderTarget(rt);renderer.clear(true,true,true);
    for(let row=0;row<7;row++){if(row){quita();yield;pon();}if(row<6){B.walk.setEffectiveWeight(1);B.idle.setEffectiveWeight(0);B.walk.time=row/6*B.walk.getClip().duration;}else{B.walk.setEffectiveWeight(0);B.idle.setEffectiveWeight(1);B.idle.time=0;}B.mix.update(0);g.updateMatrixWorld(true);
      for(let ai=0;ai<8;ai++){const th=-ai*Math.PI/4;cam.position.set(Math.sin(th)*3,0.95,Math.cos(th)*3);cam.lookAt(0,0.95,0);cam.updateMatrixWorld();
        for(const pass of[0,1]){me.material=pass?msk:col;const x=(ai+pass*8)*cw,y=(6-row)*ch;rt.viewport.set(x,y,cw,ch);rt.scissor.set(x,y,cw,ch);renderer.setRenderTarget(rt);renderer.clear(true,true,true);renderer.render(sc,cam);}}}
    rt.scissorTest=false;rt.texture.generateMipmaps=true;rt.texture.minFilter=THREE.LinearMipmapLinearFilter;rt.viewport.set(0,0,cw*16,ch*7);renderer.setRenderTarget(rt);renderer.render(new THREE.Scene(),cam);
    me.material=base0;if(P8.colV)col.dispose();else P8.colV=col;   /* la máscara y el primero se guardan: así los demás tipos no vuelven a compilar lo mismo */sc.remove(g);
    IMB.tex[v]=rt.texture;if(IMB.mesh[v])IMB.mesh[v].material.uniforms.map.value=rt.texture;P8.bake[v]=rt;return true;
  }catch(e){P8.bake[v]='error';if(!P8.err++)console.warn('p8 bake',e);try{if(rt)rt.dispose();}catch(_){}return false;}
  finally{quita();}}
let P8_BT=0;gfHook('339_personas_8:bake',function(dt){if(P8.job){try{if(P8.job.next().done)P8.job=null;}catch(e){P8.job=null;}return;}P8_BT+=dt;if(P8_BT<2)return;P8_BT=0;try{if(!state||ui==='start'||typeof PJV==='undefined'||!PJV[MODE])return;for(const b in PJV[MODE])for(const[v]of PJV[MODE][b]){if(!P8.bake[v]&&BP1.tpl[v]&&IMB.tex[PJV_BASE[v]]){P8.job=p8BakeG(v);return;}}}catch(e){}});
function p8Report(){const b=Object.keys(P8.bake).filter(k=>P8.bake[k]&&P8.bake[k].isWebGLRenderTarget);
  return 'Personas 8: '+P8.reg+' figuras · niños '+P8.kids+' (cambiadas '+P8.swap+') · objetos '+Object.entries(P8.acc).map(([k,n])=>k+' '+n).join(', ')+' · clavus '+P8_CLAV.size+' · miradas '+P8.glance.length+(PVV.talk?' + quien habla':'')+' · pies '+P8.ik+' · fundido '+P8.fadeN+' · hojas lejanas '+(b.join(', ')||'-');}
