// ============================================================ MÁS PERSONAS CON LA FIGURA DE BLENDER (4/12)
// Con la figura de una malla (269) cada persona de Blender es UNA llamada de dibujo; la figura de piezas de antes son unas 25 (cabeza,
// torso, brazos, piernas, manto…). Aun así, en el nivel bajo solo las 30 más cercanas a menos de 45 m llevaban la de Blender (BP.K, BP.VR,
// que fija bp1Budget) y el resto, la de piezas: peor aspecto y más llamadas. Ahora: las 60 más cercanas a menos de 70 m, en todos los
// niveles al menos eso. Más allá de BP.VR el juego ya dibuja figuras planas (IMP, 259), que empiezan 5 m antes del límite.
const PB2={K:60,VR:70,on:0};
function pb2Apply(){try{if(!BP1||!Object.keys(BP1.tpl).length)return;}catch(e){return;}
  BP.K=Math.max(BP.K,PB2.K);BP.VR=Math.max(BP.VR,PB2.VR);try{if(typeof AQ!=='undefined'&&AQ.base){AQ.base.bpK=Math.max(AQ.base.bpK||0,PB2.K);AQ.base.bpVR=Math.max(AQ.base.bpVR||0,PB2.VR);}}catch(e){}
  try{if(typeof IMP!=='undefined')IMP.D=Math.max(IMP.D,BP.VR-5);}catch(e){}PB2.on=1;}
{const f=bp1Budget;bp1Budget=function(){const r=f.apply(this,arguments);pb2Apply();return r;};}
// la calidad automática (189) recalcula BP.K desde AQ.base: ya lleva el valor nuevo; por si acaso, se repasa de vez en cuando
slowTick(()=>{try{if(BP1.budget&&(BP.K<PB2.K*0.5||!PB2.on))pb2Apply();}catch(e){}},5000,'321_personas_de_blender:12');
function pb2Report(){let b=0,p=0;try{for(const g of BP.list){if(!g.parent||!g.visible)continue;if(g.children[0]&&g.children[0].visible)b++;else if(g.userData.old&&g.userData.old.visible)p++;}}catch(e){}
  return 'Personas de Blender: hasta '+BP.K+' a menos de '+BP.VR+' m · ahora '+b+' con la de Blender y '+p+' con la de piezas';}
// ---------- variedad de cuerpos: cada persona con su altura y su complexión (4/12)
// Las figuras de Blender salen todas del mismo molde: en una multitud parecían clones. A cada una se le da una altura (±6 %, unos ±10 cm)
// y una anchura (de -7 % a +9 %) que salen de su ropa y sus colores: la misma persona sale siempre igual, sin coste (una escala en su grupo).
const PB2V={n:0};
function pb2Hash(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h;}
{const f=bp1Make;bp1Make=function(kind,c){const g=f.apply(this,arguments);try{if(g&&g.children[0]){const h=pb2Hash(kind+'|'+JSON.stringify(c||{})),a=(h&1023)/1023,b=((h>>>10)&1023)/1023;
  const sy=0.94+0.12*a,sw=0.93+0.16*(0.65*b+0.35*a);g.children[0].scale.set(sw,sy,sw);g.userData.pbVar=[sy,sw];PB2V.n++;}}catch(e){}return g;};}
