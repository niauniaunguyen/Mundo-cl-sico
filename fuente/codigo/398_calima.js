// ============================================================ IDEAS DE JUEGOS (14/12) · K5: CALIMA CON LÍMITE DE DIBUJO (SOLO EN EL NIVEL BAJO)
// Muchos juegos de móvil y de consolas modestas acercan la niebla de distancia cuando el equipo no da más, y no dibujan nada de lo que
// la niebla ya tapa del todo. La bruma de polvo y calor del Ática y del Lacio en verano encaja con la época. Aquí, solo en el nivel bajo
// y solo cuando el equipo va justo (el ajuste automático, 189, ya ha bajado algo, o el ritmo está fijado en 30, K8): la niebla acaba
// a CAL.far m (1.150) y la cámara deja de dibujar a CAL.far+40. El cielo se acerca para que no lo corte el plano lejano; su color de
// abajo es el de la niebla, así que el horizonte no cambia de color. Fuera del juego normal (mar, barco, inframundo, cuevas…) no se toca.
// Lo que ya decide por la niebla (291, dcFogFar) aparta además lo que queda detrás.
// ?ca=0 (o ?nuevo=0) lo apaga; CAL.off en marcha. Prefijo cal.
const CAL={off:/[?&](ca|nuevo)=0/.test(location.search),far:1150,act:false,f0:null,s0:null,n:0,t:0,tOn:0,tAll:0,err:null};
function calWant(){if(CAL.off)return false;if(CAL.force)return !!scene.fog;   // la prueba de rendimiento (219) la pone a mano para medirla
  try{if(k9Tier()!=='bajo')return false;}catch(e){return false;}
  if(typeof ui==='undefined'||ui!=='play')return false;try{if(BOAT.on)return false;}catch(e){}
  if(!scene.fog||!scene.fog.isFog||scene.fog.far<CAL.far)return false;   // niebla propia de otro sitio (más corta): no se toca
  try{if(typeof RND!=='undefined'&&RND.on)return false;}catch(e){}
  let tight=false;try{tight=(typeof AQ!=='undefined'&&AQ.started&&(AQ.lvl<2||AQ.pr<0.9))||(typeof FPC!=='undefined'&&FPC.on);}catch(e){}return tight;}
function calSet(on){if(on===CAL.act)return;CAL.act=on;CAL.n++;
  if(on){CAL.f0=camera.far;CAL.s0=skyMesh.scale.x;const w=CAL.far+40;if(camera.far>w){camera.far=w;camera.updateProjectionMatrix();}const s=(w-30)/4000;if(skyMesh.scale.x>s)skyMesh.scale.setScalar(s);}
  else{if(CAL.f0&&camera.far===CAL.far+40){camera.far=CAL.f0;camera.updateProjectionMatrix();}if(CAL.s0)skyMesh.scale.setScalar(CAL.s0);CAL.f0=CAL.s0=null;}}
gfHook('398_calima',function(dt){try{CAL.t+=dt;CAL.tAll+=dt;if(CAL.act)CAL.tOn+=dt;if(CAL.t<0.5)return;CAL.t=0;calSet(calWant());}catch(e){if(!CAL.err)CAL.err=String(e&&e.message||e).slice(0,120);}});
// la niebla la recalculan otros (cielo cada 0,25 s, tiempo…): se acorta justo al dibujar
{const R=renderer.render;renderer.render=function(sc,cam){if(CAL.act&&sc===scene&&cam===camera&&scene.fog&&scene.fog.far>CAL.far){scene.fog.far=CAL.far;if(scene.fog.near>CAL.far*0.35)scene.fog.near=CAL.far*0.35;}return R.apply(this,arguments);};}
function calReport(){return 'Calima (K5, nivel bajo): '+(CAL.off?'no':CAL.act?'puesta ('+CAL.far+' m)':'quitada')+' · '+(CAL.tAll?Math.round(100*CAL.tOn/CAL.tAll):0)+' % del tiempo puesta · cambios '+CAL.n+(CAL.err?' · error: '+CAL.err:'');}
