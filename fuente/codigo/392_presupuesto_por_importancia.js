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
function pbuDef(H){return PBU.cup&&CUP.L.has(H.name)?false:GTN.L.has(H.name)||PBU.extra.has(H.name);}
// ---- (v569, informe 30) UN CUPO COMÚN PARA LAS OBRAS. Fundir, congelar, compilar, partir, revisar materiales, retocar laderas…: cada tarea
// tenía su propio tope de milisegundos por imagen y, tras llegar a un sitio, casi todas lo subían a la vez (394, 382, 420). En un equipo
// lento eso sumaba 15 ms o más en cada imagen durante muchos segundos, en todos los sitios. Ahora, mientras se juega (ui 'play') y fuera del
// nivel alto, comparten un cupo: entran por turno (primero la que más lleva esperando) mientras lo que suele tardar cada una quepa en CUP.B;
// siempre entra al menos una y ninguna espera más de CUP.W imágenes. En diálogos, mapas y viajes no hay cupo: es cuando conviene adelantar.
// ?cu=0 (o ?nuevo=0) lo apaga; CUP.off en marcha.
const CUP={off:/[?&](cu|nuevo)=0/.test(location.search),B:5,W:24,L:new Set(['233_correcciones_video_2:83','279_optimizacion_3:94','311_chromebook_3:25','311_chromebook_3:63','320_memoria:76',
  '339_personas_8:reg','339_personas_8:bake','341_figuras_de_una_malla','341_piezas_fundidas','347_menos_llamadas','352_estatuas_fundidas','353_zonas_fundidas','377_materiales_compartidos','379_sombreadores_antes',
  '382_prisa','393_trabajo_troceado','394_precalentar','420_compilar_en_paralelo','531_hombros_y_calles']),run:0,wait:0,fr:0};
// (31/12, Salvar al procesador, 6) el cupo no es siempre el mismo. Al llegar a un sitio hay obra de verdad:
// 5 ms. Andando, 2,5. Asentado y quieto, 1,2: medido en el Ágora y en el Foro, a los 40 s estas tareas seguían gastando sus 5 ms por imagen, más
// de la mitad de todo lo que cuesta el bucle, casi solo en repasar una escena donde ya no quedaba nada por hacer. Lo no gastado se guarda
// (hasta 6 ms) y lo gastado de más se debe: hay imágenes sin ninguna obra. En diálogos y mapas sigue sin haber cupo. ?ch=0: siempre 5.
const CUH={off:/[?&](ch|nuevo)=0/.test(location.search),B:{obra:5,anda:2.5,quieto:1.2},hot:0,av:0,h:-1,mg:0,ma:0,cr:0,k:'obra',px:null,pz:0,t:0,mv:0};
// lo que llevan hecho las obras que ahorran dibujo aquí mismo (casillas y zonas fundidas, grupos rehechos, materiales): mientras avance, se sigue con el
// cupo entero. Se baja cuando lleva 6 s sin avanzar (en el Ágora, hacia el minuto y medio). Soltar memoria de destinos lejanos (320) y preparar
// sombreadores lejanos (420) pueden ir despacio: no cuentan
function cuhHecho(){const s=f=>{try{return f()||0;}catch(e){return 0;}},c=s(()=>MG6.cells.size);if(CUH.mx===undefined||Math.hypot(player.x-CUH.mx,player.z-CUH.mz)>40){CUH.mx=player.x;CUH.mz=player.z;CUH.mg=Math.min(c,CUH.mg||c);}   // otra zona: cuenta nueva
  if(c>CUH.mg){CUH.ma+=c-CUH.mg;CUH.mg=c;}   // solo si nunca había habido tantas: una casilla que se deshace y se rehace no es obra
  return CUH.ma*1000+s(()=>ZF.cells.size)*1000+s(()=>PJ11.n)+s(()=>MSH.n);}
function cuhTick(dt){const now=performance.now();if(CUH.px===null){CUH.px=player.x;CUH.pz=player.z;CUH.hot=now+30000;}
  CUH.t+=dt;if(CUH.t>=0.5){const d=Math.hypot(player.x-CUH.px,player.z-CUH.pz);if(d>200)CUH.hot=now+20000;if(d/CUH.t>1)CUH.mv=now+1500;CUH.px=player.x;CUH.pz=player.z;CUH.t=0;
    const h=cuhHecho();if(h!==CUH.h){CUH.h=h;CUH.av=now+6000;}}
  CUH.k=now<CUH.hot?'obra':now<CUH.mv?'anda':now<CUH.av?'obra':'quieto';return CUH.B[CUH.k];}
// (31/12, Salvar al procesador, 4 y 5) módulos que solo miran algo de vez en cuando (llevan su propio reloj de medio segundo o más): duermen cinco
// imágenes de cada seis, cada uno en la suya, y al despertar reciben el tiempo entero. Los que solo dependen de dónde está la cámara (quieto:1)
// duermen dos de cada tres si no te mueves. Ninguno dibuja nada que se mueva. ?rl=0: despiertos siempre
const DRM={off:/[?&](rl|nuevo)=0/.test(location.search),n:0,L:new Set(['229_jugabilidad_4:159','235_jugabilidad_6:117','238_fases:33','239_archivo_suelto:12','242_aves_nuevas:39','243_objetos_polyhaven:49',
  '244_muros_escaneados:22','249_criaturas_blender:52','257_jugabilidad_7:191','260_jugabilidad_8:124','263_gatos_y_comadrejas:30','265_templos_y_calles:62','266_mejoras_en_todos_los:109','271_jugabilidad_9:109','273_montanas:81',
  '307_tebas_siete_puertas:113','328_casa_huerto_y_trofeo:55','342_trama','397_orden','398_calima','455-prr','457-dew','494_hilo_del_nostos']),Q:new Set(['340_figuras_lejanas','401_gente_aparte','357_personas_a_media_distancia'])};
function drmDuerme(H,j,dt){const q=H.drm===undefined?(H.drm=DRM.L.has(H.name)?6:DRM.Q.has(H.name)?3:0):H.drm;if(!q||q===3&&CUH.k!=='quieto'||(GFH.frames+j)%q===0)return false;H.drA=(H.drA||0)+dt;DRM.n++;return true;}
function cupOn(tier){return !CUP.off&&tier!=='alto'&&typeof ui!=='undefined'&&ui==='play';}
{const prev=gfHooksRun;gfHooksRun=function(dt){if(!pbuOn())return prev.apply(this,arguments);
  const P=GFH.prof;GFH.frames++;const S=(typeof DSG!=='undefined')?DSG.stk:null,dm=S&&DSG.on;PBU.fr++;
  let tier='alto';try{tier=k9Tier();}catch(e){}const K=gtnK(),maxW=2*K,minW=tier==='bajo'?K:1;let B=PBU.B[tier]||4;if(PBU.lastDt>0.08)B*=0.7;PBU.lastDt=dt;
  const cup=PBU.cup=cupOn(tier);
  if(cup){CUP.fr++;const Q=[];for(const H of GFH.L)if(CUP.L.has(H.name)){H.cuW=(H.cuW||0)+1;H.cuRun=false;Q.push(H);}
    Q.sort((a,b)=>b.cuW-a.cuW);const obra=typeof G4!=='undefined'&&G4.job?2.5:0;
    if(CUH.off){let q=CUP.B-obra,n=0;for(const H of Q){const e=H.cuE===undefined?0.5:H.cuE;if(n===0||e<=q||H.cuW>=CUP.W){H.cuRun=true;q-=e;n++;}}}
    else{const b=Math.max(1,cuhTick(dt)-obra),W=CUH.k==='obra'?CUP.W:CUH.k==='anda'?60:120;CUH.cr=Math.min(6,CUH.cr+b);
      for(const H of Q){const e=H.cuE===undefined?0.5:H.cuE;if(CUH.cr>=Math.min(e,5)||H.cuW>=W){H.cuRun=true;CUH.cr=Math.max(-12,CUH.cr-e);}}}}
  // qué ganchos aplazables entran en esta imagen
  const C=[];for(const H of GFH.L){if(!pbuDef(H))continue;H.pbW=(H.pbW||0)+1;H.pbRun=false;C.push(H);}
  let left=B;for(const H of C)if(H.pbW>=maxW){H.pbRun=true;left-=H.pbE||0.2;PBU.forced++;}
  C.sort((a,b)=>b.pbW-a.pbW);
  for(const H of C){if(H.pbRun)continue;const e=H.pbE===undefined?0.2:H.pbE;if(H.pbW>=minW&&e<=left){H.pbRun=true;left-=e;}}
  // en su orden de siempre
  const dr=!DRM.off&&tier!=='alto'&&typeof ui!=='undefined'&&ui==='play';let j=0;
  for(const H of GFH.L){j++;if(dr&&drmDuerme(H,j,dt))continue;let d0=dt;if(H.drA){d0=Math.min(0.5,dt+H.drA);H.drA=0;}const cu=cup&&CUP.L.has(H.name),df=!cu&&pbuDef(H);
    if(cu){H.cuA=(H.cuA||0)+dt;if(!H.cuRun){CUP.wait++;continue;}d0=Math.min(H.cuA,0.5);H.cuA=0;H.cuW=0;CUP.run++;}
    if(df){H.acc=(H.acc||0)+dt;if(!H.pbRun){PBU.wait++;continue;}d0=Math.min(H.acc,0.5);H.acc=0;H.pbW=0;PBU.run++;}
    const t0=(P||dm||df||cu)?performance.now():0;if(dm)S.push(0);
    try{H.fn(d0);}catch(e){if(!H.err++)console.warn('gancho '+H.name,e);}
    if(P||dm||df||cu){const d=performance.now()-t0;if(cu)H.cuE=H.cuE===undefined?d:H.cuE*0.6+d*0.4;if(df){H.pbE=H.pbE===undefined?d:H.pbE*0.8+d*0.2;PBU.spent+=d;}if(P){H.tot+=d;H.n++;}if(dm){const ch=S.pop();dsgAdd('gancho '+H.name,d,ch);if(S.length)S[S.length-1]+=d;}}}};}
function pbuReport(){const n=Math.max(1,PBU.fr);return 'Presupuesto de fondo: '+(pbuOn()?'sí':'no')+' · '+(PBU.run/n).toFixed(1)+' ganchos aplazables por imagen ('+(PBU.spent/n).toFixed(2)+' ms) · forzados por esperar demasiado '+PBU.forced;}
