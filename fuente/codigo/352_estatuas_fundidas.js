// ============================================================ PLAN DE 30 FPS · FASE 1 (6/12): ESTATUAS LEJANAS FUNDIDAS Y ANTORCHAS DE DÍA
// (1) Las estatuas de tamaño natural que quedan fuera del radio de las de Blender (STB.R) son figuras de piezas (10-15 llamadas de
// dibujo cada una) hasta que 340 las aparta (a 165 m en el nivel bajo): en el Ágora, unas 60 llamadas. No se mueven, así que en los
// niveles bajo y medio se funden por casillas de 96 m con el mecanismo de 341 (mg6Build: una malla por material; las piezas se apartan
// de la vista). La casilla se deshace si te acercas a menos de 60 m de alguna, si 340 aparta o devuelve alguna, o si se mueve o se oculta.
// (2) Las antorchas de 003 se dibujaban de día con opacidad 0 (otras 60 llamadas): ahora se ocultan (003 y 207).
// Prefijo stf, objeto STF.
const STF={S:96,NEAR:60,t:0,chk:0,n:0};
function stfTick(dt){let tier='alto';try{tier=k9Tier();}catch(e){}const off=tier==='alto'||/[?&]stf=0/.test(location.search);
  STF.chk-=dt;if(STF.chk<=0||off){STF.chk=0.5;for(const C of [...MG6.cells.values()]){if(!C.stf)continue;let bad=off;
    if(!bad)for(const s of C.src){if(Math.hypot(s.x-player.x,s.z-player.z)<STF.NEAR||!!s.g.userData.flH!==s.fl){bad=true;break;}}
    if(!bad&&mg6Valid(C)!==true)bad=true;if(bad)mg6Undo(C,false);}}
  if(off)return;STF.t-=dt;if(STF.t>0)return;STF.t=1.2;const by=new Map(),S=STF.S;
  for(const s of STB.list){const g=s.g;if(!g||g.parent!==scene||!g.visible||g.userData.flH||MG6.claim.has(g))continue;if(Math.hypot(g.position.x-player.x,g.position.z-player.z)<STF.NEAR+10)continue;
    const k='E'+Math.floor(g.position.x/S)+','+Math.floor(g.position.z/S);if(MG6.cells.has(k))continue;let L=by.get(k);if(!L)by.set(k,L=[]);L.push(g);}
  const t0=performance.now();for(const[k,L]of by){if(performance.now()-t0>3)break;try{const C=mg6Build(k,L);if(C){C.stf=true;for(const s of C.src)s.fl=!!s.g.userData.flH;STF.n++;}}catch(e){op6Err(e);}}}
gfHook('352_estatuas_fundidas',function(dt){try{if(OP6ON&&typeof STB!=='undefined'&&typeof state!=='undefined'&&state&&ui!=='start'&&ui!=='episode')stfTick(dt);}catch(e){op6Err(e);}});
function stfReport(){let n=0,p=0,m=0;for(const C of MG6.cells.values())if(C.stf){n++;p+=C.pieces.length;m+=C.M.length;}return 'Estatuas fundidas: '+n+' casillas · '+p+' piezas → '+m+' mallas';}
