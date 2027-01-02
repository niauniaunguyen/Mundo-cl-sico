// ============================================================ LAS INSCRIPCIONES EN ACUARELA (03/01, v604)
// La acuarela quita las texturas y deja manchas, y con ellas se iban las letras de estelas, carteles y tablas. 003 apunta cada lienzo en el
// que se escribe; aquí se busca qué materiales lo llevan y, solo mientras hay acuarela, se les pone opacidad 0,25 SIN hacerlos transparentes:
// se ven igual, pero ese valor llega en el canal alfa al pase final (515), que repasa esas letras a pincel. En el dibujo normal, todo como antes.
// Y las caras de los dioses (ltaPiel).
// Se recorre el mundo a trozos (un rato corto cada vez). Prefijo lta; ?letras=0 (o ?nuevo=0) lo quita.
const LTA={on:!/[?&](letras|nuevo)=0/.test(location.search),L:new Set(),v:new WeakSet(),p:[],n:0,q:[],ms:0,A:0.25,ac:false};
function ltaUno(m){if(!m||LTA.v.has(m))return;const i=m.map&&m.map.image;if(!i)return;LTA.v.add(m);if(!i._letra||m.transparent||m.alphaTest>0||m.isSpriteMaterial||(m.opacity!==1&&m.opacity!==LTA.A))return;LTA.L.add(m);m.opacity=LTA.ac?LTA.A:1;}
function ltaPaso(ms){const t=performance.now(),P=LTA.p;if(!P.length){LTA.n++;P.push(scene);}
  while(LTA.q.length)P.push(LTA.q.pop());   // lo recién puesto, primero: la vuelta entera son 75.000 piezas
  for(let k=0;P.length;k++){if(!(k&31)&&performance.now()-t>ms)break;const o=P.pop(),m=o.material;if(m){if(Array.isArray(m))m.forEach(ltaUno);else ltaUno(m);}for(const h of o.children)P.push(h);}
  LTA.ms=Math.max(LTA.ms,performance.now()-t);}
// la piel de musas y dioses (005, glowSkin) brilla con luz propia y en acuarela se quedaba en papel blanco, sin cara: ahí brillan poco ella y el halo
function ltaPiel(){const v=EAQ.on?0.14:1;for(const k in glowCache)if(glowCache[k].emissiveIntensity!==v)glowCache[k].emissiveIntensity=v;
  const q=EAQ.on?0.22:1;for(const m of HALOS)if(m.userData.q!==q){m.userData.q=q;m.color.copy(m.userData.halo).multiplyScalar(q);}}
// las motas de polvo de 342 van pegadas a la cámara: sobre papel eran puntos negros flotando
function ltaMotas(){const m=typeof G10!=='undefined'&&G10.mot;if(m)m.layers.mask=EAQ.on?0:1;}
function ltaPone(){ltaPiel();ltaMotas();const s=LTA.on&&EAQ.on;if(s===LTA.ac)return;LTA.ac=s;for(const m of LTA.L)m.opacity=s?LTA.A:1;}
if(LTA.on){const a=scene.add;scene.add=function(){for(const o of arguments)if(o)LTA.q.push(o);return a.apply(this,arguments);};
  const f=eaqPon;eaqPon=function(){const r=f.apply(this,arguments);ltaPone();return r;};const e=eaqErr;eaqErr=function(){const r=e.apply(this,arguments);ltaPone();return r;};
  setInterval(()=>{if(!state||document.hidden||!EAQ.on)return;ltaPone();ltaPaso(LTA.n<2?2:0.6);},120);}
