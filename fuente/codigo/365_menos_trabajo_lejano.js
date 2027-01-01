// ============================================================ PLAN DE 20 FPS (9/12): MENOS TRABAJO EN LO LEJANO Y EN LO QUE NO SE NOTA
// Tras las 19 pruebas, tres cambios para el nivel bajo (mini-PC), sin pruebas intermedias:
//  1) Personas a la vista: más allá de PCZ.D m (ajuste «Personas a la vista» en Accesibilidad, ACC.peopleD; automático: 70 m en el
//     nivel bajo, sin límite en los otros; -1 = todas) los transeúntes no se dibujan (ni enteros ni como figura plana: IMP.D y IMP.F
//     se recortan a esa distancia), tampoco las figuras quietas y estatuas de 340 (flDist), y los paseantes que quedan fuera se
//     mueven cada 12 imágenes en vez de cada 4 (043, WLOD.far).
//  2) Las tareas pesadas de una sola vez, al principio: op6Start (341: materiales, congelar lo quieto y compilar sombreadores) a los
//     0,4 s de empezar a jugar en vez de a los 4 s; y la fusión de destinos lejanos (320, memMerge, ~3 ms cada uno, uno cada 2 s
//     durante minutos) se hace seguida, uno por imagen, en los primeros 40 s de juego o mientras el juego está en un menú.
//  3) A medio ritmo en el nivel bajo (con el tiempo acumulado, así no van más despacio): palomas y humo de 231 en imágenes alternas;
//     charcos cada segundo en vez de cada medio. Nada de lo que va pegado al jugador.
// ?pz=0 (o ?nuevo=0) lo apaga todo. Prefijo pcz, objeto PCZ.
const PCZ={D:0,t0:0,memB:0,half:0,acc:{p:0,s:0},pud:0,err:null};
function pczOn(){let t='alto';try{t=k9Tier();}catch(e){}return !/[?&](pz|nuevo)=0/.test(location.search)&&(t!=='alto'||(typeof ACC!=='undefined'&&+ACC.peopleD>0));}
function pczLow(){let t='alto';try{t=k9Tier();}catch(e){}return t==='bajo'&&!/[?&](pz|nuevo)=0/.test(location.search);}
function pczD(){if(/[?&](pz|nuevo)=0/.test(location.search))return 0;let v=0;try{v=+ACC.peopleD||0;}catch(e){}if(v<0)return 0;if(v>0)return v;
  let t='alto';try{t=k9Tier();}catch(e){}return t==='bajo'?70:0;}
// (v587) en el nivel medio se ve a todos, pero los que andan a más de 200 m chocaban cada 3 imágenes: también cada 12 (entre medias siguen por estima)
function pczMed(){let t='alto';try{t=k9Tier();}catch(e){}return t==='medio'&&!/[?&](pz|nuevo)=0/.test(location.search);}
// 1) personas: IMP recortado (guardando el valor que pongan los demás módulos) y figuras quietas
const PCZI={D:null,F:null,sD:null,sF:null};
function pczImp(D){if(typeof IMP==='undefined')return;
  if(PCZI.sD===null||IMP.D!==PCZI.sD)PCZI.D=IMP.D;if(PCZI.sF===null||IMP.F!==PCZI.sF)PCZI.F=IMP.F;   // otro módulo lo cambió: esa es la base
  IMP.D=D>0?Math.min(PCZI.D,D):PCZI.D;IMP.F=D>0?Math.min(PCZI.F,D):PCZI.F;PCZI.sD=IMP.D;PCZI.sF=IMP.F;}
{const f=flDist;flDist=function(){const r=f.apply(this,arguments);return PCZ.D>0?Math.min(r,PCZ.D):r;};}
WLOD.far=0;WLOD.nf=12;
// 3) medio ritmo
{const f=g4Pigeons;g4Pigeons=function(dt){if(!PCZ.half)return f.call(this,dt);PCZ.acc.p+=dt;if((PCZ.ct&1)===0)return;const d=Math.min(0.2,PCZ.acc.p);PCZ.acc.p=0;return f.call(this,d);};}
{const f=g4Smoke;g4Smoke=function(dt){if(!PCZ.half)return f.call(this,dt);PCZ.acc.s+=dt;if((PCZ.ct&1)===1)return;const d=Math.min(0.2,PCZ.acc.s);PCZ.acc.s=0;return f.call(this,d);};}
{const f=g4Puddles;g4Puddles=function(dt){if(!PCZ.half)return f.call(this,dt);PCZ.pud^=1;if(PCZ.pud)return;return f.call(this,dt*2);};}
// 2) tareas pesadas: antes
if(!/[?&](pz|nuevo)=0/.test(location.search)){try{OP6S.t=3.6;}catch(e){}}
PCZ.ct=0;
gfHook('365_menos_trabajo_lejano',function(dt){try{PCZ.ct++;
  const D=pczD();PCZ.D=D;pczImp(D);WLOD.far=D>0?D*D:pczMed()?40000:0;PCZ.half=pczLow()?1:0;
  if(typeof state==='undefined'||!state||ui==='start'||typeof MEMF==='undefined')return;
  if(ui==='play')PCZ.t0+=dt;
  if(cb3Low()&&(PCZ.t0<40||ui!=='play')&&MEMF.t<2){MEMF.t=2;PCZ.memB++;}   // 320 funde un destino en la siguiente vuelta
  }catch(e){if(!PCZ.err){PCZ.err=String(e).slice(0,140);console.warn('pcz',e);}}});
function pczReport(){return 'Menos trabajo lejano: personas a la vista '+(PCZ.D>0?'hasta '+PCZ.D+' m':'todas')+(typeof IMP!=='undefined'?' (enteras hasta '+IMP.D+' m, planas hasta '+IMP.F+' m)':'')+
  ' · medio ritmo '+(PCZ.half?'sí':'no')+' · destinos fundidos al principio '+PCZ.memB+(typeof OP6!=='undefined'&&OP6S.done?' · arranque 341 hecho':'')+(PCZ.err?' · ERROR '+PCZ.err:'');}
