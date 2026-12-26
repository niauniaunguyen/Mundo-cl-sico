// ============================================================ IDEAS DE JUEGOS (13/12) · J6: UN PRESUPUESTO DE TIEMPO PARA LAS TAREAS DE FONDO
// Unreal (el «Significance Manager» y el «Animation Budget Allocator» de Fortnite en Switch y móviles) no fija «esto cada 3 imágenes»:
// da a cada imagen unos milisegundos para el trabajo que puede esperar y los reparte por importancia. 378 hacía turnos fijos: cada
// gancho de GTN.L, 1 imagen de cada 3 (bajo) o 2 — en una imagen podían coincidir varios caros y en otra ninguno, y en un equipo que
// va sobrado esperaban igual. Aquí, en vez de eso:
//  · cada imagen tiene PBU.B ms para esos ganchos (3 en el nivel bajo, 4 en el medio, 6 en el alto; un 30 % menos si la imagen
//    anterior pasó de 80 ms);
//  · se apunta lo que tarda cada uno (media móvil) y cuántas imágenes lleva esperando; entran primero los que más esperan respecto a
//    su turno de siempre (el de 378), mientras quepan en el presupuesto (en el nivel bajo, nunca antes de su turno de 378; en los
//    demás, si sobra tiempo, también antes);
//  · ninguno espera más de 2 × su turno de 378: ese entra aunque no quepa;
//  · cada uno recibe el tiempo acumulado desde su último turno (hasta 0,5 s), como en 378.
// Lo que se ve moverse sigue en cada imagen, como antes. ?pb=0 (o ?nuevo=0) vuelve a los turnos fijos de 378. Prefijo pbu.
const PBU={off:/[?&](pb|nuevo)=0/.test(location.search),B:{bajo:3,medio:4,alto:6},run:0,wait:0,forced:0,spent:0,fr:0,lastDt:0,extra:new Set(['391_visibilidad_guardada'])};
function pbuOn(){return !PBU.off&&typeof GTN!=='undefined'&&gtnOn();}
function pbuDef(H){return GTN.L.has(H.name)||PBU.extra.has(H.name);}
{const prev=gfHooksRun;gfHooksRun=function(dt){if(!pbuOn())return prev.apply(this,arguments);
  const P=GFH.prof;GFH.frames++;const S=(typeof DSG!=='undefined')?DSG.stk:null,dm=S&&DSG.on;PBU.fr++;
  let tier='alto';try{tier=k9Tier();}catch(e){}const K=gtnK(),maxW=2*K,minW=tier==='bajo'?K:1;let B=PBU.B[tier]||4;if(PBU.lastDt>0.08)B*=0.7;PBU.lastDt=dt;
  // qué ganchos aplazables entran en esta imagen
  const C=[];for(const H of GFH.L){if(!pbuDef(H))continue;H.pbW=(H.pbW||0)+1;H.pbRun=false;C.push(H);}
  let left=B;for(const H of C)if(H.pbW>=maxW){H.pbRun=true;left-=H.pbE||0.2;PBU.forced++;}
  C.sort((a,b)=>b.pbW-a.pbW);
  for(const H of C){if(H.pbRun)continue;const e=H.pbE===undefined?0.2:H.pbE;if(H.pbW>=minW&&e<=left){H.pbRun=true;left-=e;}}
  // en su orden de siempre
  for(const H of GFH.L){let d0=dt;const df=pbuDef(H);
    if(df){H.acc=(H.acc||0)+dt;if(!H.pbRun){PBU.wait++;continue;}d0=Math.min(H.acc,0.5);H.acc=0;H.pbW=0;PBU.run++;}
    const t0=(P||dm||df)?performance.now():0;if(dm)S.push(0);
    try{H.fn(d0);}catch(e){if(!H.err++)console.warn('gancho '+H.name,e);}
    if(P||dm||df){const d=performance.now()-t0;if(df){H.pbE=H.pbE===undefined?d:H.pbE*0.8+d*0.2;PBU.spent+=d;}if(P){H.tot+=d;H.n++;}if(dm){const ch=S.pop();dsgAdd('gancho '+H.name,d,ch);if(S.length)S[S.length-1]+=d;}}}};}
function pbuReport(){const n=Math.max(1,PBU.fr);return 'Presupuesto de fondo: '+(pbuOn()?'sí':'no')+' · '+(PBU.run/n).toFixed(1)+' ganchos aplazables por imagen ('+(PBU.spent/n).toFixed(2)+' ms) · forzados por esperar demasiado '+PBU.forced;}
