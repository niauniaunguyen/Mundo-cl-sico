// ============================================================ INFORME 23 · 9: SOLO LAS LÁMPARAS MÁS CERCANAS DAN LUZ DE VERDAD
// Informe 23: el Ágora de noche iba a 6,7 FPS (lo peor de la prueba: 129 ms de bucle, 80 de dibujo). En three.js cada luz de punto que
// está en la escena (aunque tenga intensidad 0, como las de día) entra en el sombreador de todo lo iluminado: cada píxel la recorre y
// cada cambio de material vuelve a subir sus datos. Y si cambia cuántas hay (una casa con lámparas que entra o sale por distancia),
// se recompilan todos los sombreadores. Aquí, en cada imagen, solo LMP.N luces de punto cuentan para three.js: las más cercanas a la
// cámara de las que están encendidas (intensidad > 0, visibles y en la escena); el resto de huecos, hasta LMP.N, los ocupan luces
// «de relleno» apagadas y lejanas, para que el número no cambie nunca. Las demás lámparas siguen viéndose (llama, brillo), sin la
// mancha de luz en el suelo. Las que dan sombra no se tocan. 003 apunta las luces al crearse y controla su visibilidad.
// ?lm=0 (o ?nuevo=0) lo apaga; LMP.on=false en marcha (cambia el número de luces: recompila una vez). Prefijo lmp.
LMP.N={bajo:3,medio:4,alto:4};LMP.S=4;   // (informe 28) huecos fijos para todos los niveles: si el nivel cambia en marcha no se recompila nada
LMP.fill=[];LMP.sel=[];LMP.t=0;LMP.cand=0;LMP.err=null;LMP.n0=0;
for(let i=0;i<8;i++){const l=new THREE.PointLight(0x000000,0,1,2);l.__filler=1;l.position.set(0,-9000-i,0);l.__sel=true;scene.add(l);LMP.fill.push(l);}
function lmpN(){let t='alto';try{t=k9Tier();}catch(e){}return LMP.N[t]||4;}
// (v596) se pregunta por el PADRE de la luz, no por la luz: desde la v436 su «visible» es falso mientras no está elegida, y mirarla a ella
// hacía que no se eligiera nunca ninguna (del 15/12 al 02/01 ninguna lámpara alumbró nada en todo el juego)
function lmpChain(l){let p=l;while(p){if(p===scene)return true;if(!p.visible)return false;p=p.parent;}return false;}
// las luces de otras escenas (la vista de materiales de 181, por ejemplo) no se tocan
function lmpRoot(l){let p=l;while(p.parent)p=p.parent;return p;}
const _lmpV=new THREE.Vector3();
function lmpTick(){const on=LMP.on,N=lmpN();
  if(!on){for(const l of LMP.fill)l.__want=false;return;}
  const now=performance.now(),cam=camera.position;
  if(now>LMP.t){LMP.t=now+250;const C=[],st=typeof EPI!=='undefined'&&EPI.cur&&EPI.S?EPI.S.g:null,dentro=(l,g)=>{for(let p=l;p;p=p.parent)if(p===g)return true;return false;};
    for(const l of LMP.all){if(l.__filler||l.castShadow)continue;if(l.parent){const r=lmpRoot(l);if(r!==scene&&r.isScene)continue;}if(!l.__want||!(l.intensity>0))continue;if(!lmpChain(l.parent))continue;l.getWorldPosition(_lmpV);const d=_lmpV.distanceTo(cam)-(l.distance||0)*0.5;C.push([d-(st&&dentro(l,st)?1e6:0),l]);}   // (v596) en un sueño, primero las de su escena
   
    LMP.cand=C.length;C.sort((a,b)=>a[0]-b[0]);for(const l of LMP.sel)l.__sel=false;LMP.sel=C.slice(0,N).map(x=>x[1]);for(const l of LMP.sel)l.__sel=true;}
  else{// entre una elección y otra: si una elegida deja de contar (se oculta, sale de la escena), su hueco lo ocupa un relleno
    for(let i=LMP.sel.length-1;i>=0;i--){const l=LMP.sel[i];if(!l.__want||!lmpChain(l.parent)){l.__sel=false;LMP.sel.splice(i,1);}}}
  const k=Math.max(0,LMP.S-LMP.sel.length);for(let i=0;i<LMP.fill.length;i++){const f=LMP.fill[i];f.__want=true;f.__sel=i<k;}}
// en cada imagen de la partida (en la pantalla de inicio solo cuentan los rellenos)
gfHook('380_lamparas_cercanas',function(){try{lmpTick();}catch(e){if(!LMP.err)LMP.err=String(e&&e.message||e).slice(0,140);for(const l of LMP.all)l.__sel=true;}});
// arranque: hasta que corra el primer gancho, cuentan N rellenos (y ninguna lámpara)
try{const k=LMP.S;LMP.fill.forEach((f,i)=>{f.__want=LMP.on;f.__sel=i<k;});}catch(e){}
function lmpReport(){let tot=0;for(const l of LMP.all)if(!l.__filler)tot++;return 'Lámparas cercanas: '+(LMP.on?'sí, '+lmpN()+' luces de punto':'no')+' · '+tot+' luces de punto en el juego, '+LMP.cand+' encendidas a la vista, '+LMP.sel.length+' con luz de verdad'+(LMP.err?' · ERROR '+LMP.err:'');}
