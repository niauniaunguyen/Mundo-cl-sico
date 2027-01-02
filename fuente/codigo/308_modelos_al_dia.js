// ============================================================ NADIE CON LA FIGURA ANTIGUA DE CERCA (29/11)
// Revisión de quién seguía con la figura sencilla de antes estando cerca de la cámara:
//  1. Transeúntes: el cupo de figuras de Blender (BP.MAXT) se llenaba por orden de la lista, no por cercanía; cuando estaba lleno, la
//     gente que aparecía después cerca del jugador (en un barrio, en un destino) se quedaba con la figura antigua. Ahora, con el cupo
//     lleno, se reciclan: el transeúnte convertido más lejano vuelve a su figura sencilla (de lejos ya se dibujaba así) y su sitio pasa
//     a uno cercano.
//  2. Sentados: las figuras de Blender no se usaban con la gente sentada (la hiladora, el viejo charlatán, el banquete etrusco...).
//     Ahora sí: se doblan los muslos y las rodillas del esqueleto.
const MAD={rec:0,sit:0,bend:null};
function madD(g){const v=new THREE.Vector3();g.getWorldPosition(v);return Math.hypot(v.x-camera.position.x,v.z-camera.position.z);}
function madUnswap(n){const old=n.userData.old,par=n.parent;if(!old||!par)return false;const w=walkers.find(q=>q.g===n);if(!w)return false;
  n.remove(old);old.position.copy(n.position);old.rotation.copy(n.rotation);old.visible=n.visible;par.add(old);par.remove(n);w.g=old;
  const i=BP.list.indexOf(n);if(i>=0)BP.list.splice(i,1);const k=n.userData.bpKind;if(k&&BP.n[k])BP.n[k]--;MAD.rec++;return true;}
function madRecycle(){if(!BP.ready||BP.list.length<BP.MAXT||typeof camera==='undefined')return;
  const near=[];for(const w of walkers){const g=w.g;if(!g||!g.parent||g.userData.bp||g.userData.pj||g.userData.bpNo||!g.userData.cfg)continue;const d=madD(g);if(d<BP.VR*0.8)near.push([d,w]);}
  if(!near.length)return;near.sort((a,b)=>a[0]-b[0]);
  const far=BP.list.filter(n=>n.parent&&walkers.some(w=>w.g===n)).map(n=>[madD(n),n]).filter(q=>q[0]>BP.VR*1.3).sort((a,b)=>b[0]-a[0]);
  let k=0;for(const[d,w]of near){if(k>=6||!far.length)break;const f=far.shift();if(!madUnswap(f[1]))continue;const n=bpConv(w.g,true);if(n){w.g=n;k++;}}
  if(k)try{bpLod();}catch(e){}}
{const f=bpSwap;bpSwap=function(){const r=f.apply(this,arguments);try{madRecycle();}catch(e){if(!MAD.err){MAD.err=String(e).slice(0,140);console.warn('modelos',e);}}return r;};}
// ---------- sentados con la figura de Blender
// npbTick (186) dejaba fuera a quien tiene userData.sitting: se vuelve a escribir sin esa condición
npbTick=function(){if(!BP.ready)return;const cx=camera.position.x,cz=camera.position.z,R2=NPB.R*NPB.R,v=new THREE.Vector3(),A=[];NPB.vis.length=0;
  for(const e of NPB.list){const g=e.g;if(!g.parent)continue;let vis=g.visible;for(let q=g.parent;vis&&q&&q!==scene;q=q.parent)if(!q.visible)vis=false;
    g.getWorldPosition(v);e.d2=(v.x-cx)**2+(v.z-cz)**2;if(vis&&e.d2<R2)A.push(e);else if(e.f&&e.f.root.visible){e.f.root.visible=false;e.f.hold.visible=true;}}
  A.sort((a,b)=>a.d2-b.d2);let built=0;
  A.forEach((e,i)=>{let near=i<NPB.K;if(near&&!e.f){if(built<2){e.f=npcDress(e.g);built++;NPB.nb++;if(e.f)e.f.owner=e.g;}if(!e.f)near=false;}
    if(e.f){const g=e.g;for(const ch of [...g.children])if(ch!==e.f.root&&ch!==e.f.hold&&!ch.isSprite){g.remove(ch);e.f.hold.add(ch);}
      e.f.root.visible=near;e.f.hold.visible=!near;if(near)NPB.vis.push(e.f);}});
  if(NPB.nb>NPB.MAXB){const B=NPB.list.filter(e=>e.f&&!e.f.root.visible).sort((a,b)=>b.d2-a.d2);for(const e of B){if(NPB.nb<=NPB.MAXB)break;e.g.remove(e.f.root);e.f.hold.visible=true;e.f=null;NPB.nb--;}}};
{const f=npbTick;npbTick=function(){const r=f.apply(this,arguments);try{k11NpbLod();}catch(err){}return r;};}   // el detalle por distancia de 279 se perdía al reescribirla (7/12)
// la postura: muslos hacia delante y rodillas dobladas, después de la animación de reposo de cada fotograma
const MAD_Q=new THREE.Quaternion(),MAD_X=new THREE.Vector3(1,0,0);
function madBones(root){const B={};root.traverse(o=>{if(!o.isBone)return;const n=o.name.replace(/[._]/g,'');if(/^thigh[LR]$/.test(n))(B.th=B.th||[]).push(o);else if(/^shin[LR]$/.test(n))(B.sh=B.sh||[]).push(o);});return B.th&&B.sh?B:null;}
function madSit(f){const g=f.owner||f.root.parent;if(!g||!g.userData.sitting)return;if(f.sitB===undefined){f.sitB=madBones(f.root);if(f.sitB)MAD.sit++;}const B=f.sitB;if(!B)return;if(!f.B||!f.B.idle){if(f.sitDone)return;f.sitDone=1;}   // sin animación de reposo los huesos no se reinician: se doblan una sola vez
  const s=MAD.bend||[-1.45,1.5];for(const b of B.th){MAD_Q.setFromAxisAngle(MAD_X,s[0]);b.quaternion.multiply(MAD_Q);}for(const b of B.sh){MAD_Q.setFromAxisAngle(MAD_X,s[1]);b.quaternion.multiply(MAD_Q);}}
{const f=npbAnim;npbAnim=function(dt){f(dt);try{for(const v of NPB.vis)madSit(v);}catch(e){if(!MAD.err){MAD.err=String(e).slice(0,140);console.warn('sentados',e);}}};}
function madReport(){return 'Figuras: transeúntes de Blender '+BP.list.length+'/'+BP.MAXT+', reciclados '+MAD.rec+', sentados con Blender '+MAD.sit+', con carga '+(MAD.carry||0)+(MAD.err?' · ERROR '+MAD.err:'');}
// ---------- quien lleva un cántaro, un ánfora o una cesta, o lleva velo: antes se quedaba siempre con la figura sencilla
// (bpKind los rechazaba). Ahora usan el modelo de su ropa y se les pone el cántaro, el ánfora o la cesta encima.
{const f=bpKind;bpKind=function(c){let r=f(c);if(!r&&c&&(c.carry||c.veil)&&!c.glow&&!c.mask&&!c.attrs)r=f(Object.assign({},c,{carry:false,veil:false}));return r;};}
// La carga va pegada a un hueso para que se mueva con la persona: hidria y cesta grande sobre la cabeza, ánfora al hombro (bpProp, 196);
// la cesta de mano, en la mano derecha. (Antes se ponía también una segunda copia fija en el modelo, a una altura fija: no seguía
// a la persona y se veía un cántaro flotando encima o al lado del de verdad; aviso del 6/12.)
function madIn(o,g){for(let p=o;p;p=p.parent)if(p===g)return true;return false;}
function madCarry(g,c){if(!g||!c||!c.carry)return;const P=g.userData.prop;if(P&&madIn(P,g))return;if(P&&P.parent)P.parent.remove(P);g.userData.prop=null;
  if(c.carry==='basket'){let hand=null;(g.children[0]||g).traverse(o=>{if(!hand&&o.isBone&&/^hand\.?R$/.test(o.name))hand=o;});
    if(hand){const m=new THREE.Mesh(PGEO.basket,lam('#a8864f'));m.position.set(0,0,0.05);m.castShadow=true;hand.add(m);g.userData.prop=m;MAD.bk=(MAD.bk||0)+1;return;}}
  if(typeof bpProp==='function')bpProp(g,c);}
{const f=bpMake;bpMake=function(k,c){const g=f.apply(this,arguments);try{if(g&&c&&c.carry){madCarry(g,c);MAD.carry=(MAD.carry||0)+1;}}catch(e){}return g;};}
// al pasar a la figura de una malla (269) o cambiar de tipo (339) se cambia el esqueleto: la carga se vuelve a poner en el nuevo
function madRecarry(){for(const g of BP.list){const c=g.userData.cfg;if(c&&c.carry&&g.userData.prop&&!madIn(g.userData.prop,g))madCarry(g,c);}}
{const f=bp1Convert;bp1Convert=function(){const n=f.apply(this,arguments);if(n)try{madRecarry();}catch(e){}return n;};}
