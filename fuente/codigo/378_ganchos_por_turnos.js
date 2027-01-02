// ============================================================ INFORME 23 · 6: LAS TAREAS DEL BUCLE QUE NO HACEN FALTA EN CADA IMAGEN, POR TURNOS
// Informe 23: el código propio del bucle (6-8 ms), «las demás» (264 funciones medidas, 6-8 ms), uxTick y gfTick suman 15-20 ms de
// procesador por imagen. Muchos ganchos (gfHook, 000) son repasos que no se ven moverse: qué casillas o casas se dibujan y con qué
// detalle, fusiones, memoria, metas, logros, misiones… Esos, los de GTN.L, van ahora por turnos: cada uno, una imagen de cada GTN.k
// (2 en los niveles medio y alto, 3 en el bajo), escalonados para no coincidir, y con el tiempo acumulado desde su último turno (así
// lo que cuenta segundos no se retrasa). Los que mueven o animan algo que se ve (aves, humo, polvo, gente, vuelo, buceo…) siguen en
// cada imagen. ?gt=0 (o ?nuevo=0) lo apaga; GTN.off=1 en marcha. Prefijo gtn, objeto GTN. Sustituye al bucle de ganchos de 359
// (con su misma medición).
const GTN={off:false,k:2,L:new Set(['362_escena_por_casillas','354_casas_lejanas','311_chromebook_3:63','311_chromebook_3:25','309_chromebook_2:59',
  '356_terreno_por_niveles','358_piezas_sueltas_lejanas','353_zonas_fundidas','363_ciudad_horneada','365_menos_trabajo_lejano','368_material_unico','341_piezas_fundidas',
  '341_arranque','347_menos_llamadas','352_estatuas_fundidas','320_memoria:76','320_memoria:86','320_memoria:109','258_equipos_modestos:18',
  '252_premios_leyendas:87','253_desbloqueos_heroe:69','276_metas:119','303_misiones_motor:65','329_albumes:74',
  '377_materiales_compartidos','339_personas_8:bake','339_personas_8:reg']),
  acc:new Map(),skip:0,run:0};
function gtnOn(){return !GTN.off&&!/[?&](gt|nuevo)=0/.test(location.search);}
function gtnK(){let t='alto';try{t=k9Tier();}catch(e){}return t==='bajo'?3:2;}
gfHooksRun=function(dt){const P=GFH.prof;GFH.frames++;const S=(typeof DSG!=='undefined')?DSG.stk:null,on=gtnOn(),K=on?gtnK():1,F=GFH.frames;let j=0;
  for(const H of GFH.L){j++;let d0=dt;
    if(on&&GTN.L.has(H.name)){const a=(H.acc||0)+dt;if((F+j)%K){H.acc=a;GTN.skip++;continue;}H.acc=0;d0=Math.min(a,0.5);GTN.run++;}
    const dm=S&&DSG.on,t0=(P||dm)?performance.now():0;if(dm)S.push(0);
    try{H.fn(d0);}catch(e){if(!H.err++)console.warn('gancho '+H.name,e);}
    if(P||dm){const d=performance.now()-t0;if(P){H.tot+=d;H.n++;}if(dm){const ch=S.pop();dsgAdd('gancho '+H.name,d,ch);if(S.length)S[S.length-1]+=d;}}}};
function gtnReport(){let n=0;for(const H of GFH.L)if(GTN.L.has(H.name))n++;return 'Ganchos por turnos: '+(gtnOn()?'sí, cada '+gtnK()+' imágenes':'no')+' · '+n+' de '+GFH.L.length+' ganchos · turnos saltados '+GTN.skip+', hechos '+GTN.run;}
