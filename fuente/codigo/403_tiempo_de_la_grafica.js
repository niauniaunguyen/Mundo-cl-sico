// ============================================================ IDEAS DE JUEGOS (14/12) · K10: MEDIR EL TIEMPO DE LA GRÁFICA DE VERDAD
// La resolución dinámica de Doom Eternal o de Halo se guía por cuánto tarda la gráfica, no por las imágenes por segundo. WebGL 2 lo
// permite con temporizadores de la gráfica (EXT_disjoint_timer_query_webgl2), que no todos los navegadores ni equipos ofrecen.
// Aquí, si existen: se mide cada dibujo de la escena principal (todo lo que la gráfica hace en él, también el escalado de K6), se leen
// los resultados unas imágenes después sin esperar, y la media (GTQ.ms) la usan el ritmo estable (K8, 396) y el orden de dibujo (K7,
// 397). El informe dice cuánto tarda la gráfica y cuánto el procesador en cada sitio. Si no existen, todo sigue como sin esto.
// Va el último porque envuelve todo el dibujo de la imagen. ?gq=0 (o ?nuevo=0) lo apaga. Prefijo gtq.
const GTQ={off:/[?&](gq|nuevo)=0/.test(location.search),ok:false,tried:false,gl:null,ext:null,pend:[],free:[],act:false,ms:0,n:0,lost:0,max:0,err:null,sites:{}};
function gtqInit(){if(GTQ.tried)return;GTQ.tried=true;try{if(GTQ.off||!renderer.capabilities.isWebGL2)return;GTQ.gl=renderer.getContext();GTQ.ext=GTQ.gl.getExtension('EXT_disjoint_timer_query_webgl2');GTQ.ok=!!GTQ.ext;}catch(e){GTQ.ok=false;}}
{const R=renderer.render;renderer.render=function(sc,cam){gtqInit();
  if(!GTQ.ok||GTQ.act||sc!==scene||cam!==camera||GTQ.pend.length>=6)return R.apply(this,arguments);
  const gl=GTQ.gl,x=GTQ.ext;let q=null;try{q=GTQ.free.pop()||gl.createQuery();gl.beginQuery(x.TIME_ELAPSED_EXT,q);GTQ.act=true;}catch(e){GTQ.act=false;if(!GTQ.err)GTQ.err=String(e&&e.message||e).slice(0,120);return R.apply(this,arguments);}
  try{return R.apply(this,arguments);}finally{try{gl.endQuery(x.TIME_ELAPSED_EXT);GTQ.pend.push(q);}catch(e){}GTQ.act=false;}};}
gfHook('403_tiempo_grafica',function(){if(!GTQ.ok||!GTQ.pend.length)return;const gl=GTQ.gl,x=GTQ.ext;try{
  while(GTQ.pend.length){const q=GTQ.pend[0];if(!gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE))break;GTQ.pend.shift();
    const dis=gl.getParameter(x.GPU_DISJOINT_EXT);const ns=gl.getQueryParameter(q,gl.QUERY_RESULT);GTQ.free.push(q);
    if(dis){GTQ.lost++;continue;}const ms=ns/1e6;if(ms>0&&ms<1000){GTQ.ms=GTQ.n?GTQ.ms*0.9+ms*0.1:ms;GTQ.n++;if(ms>GTQ.max)GTQ.max=ms;}}
  // por sitio (para el informe): el lugar con nombre más cercano
  if(GTQ.n%30===0&&GTQ.n!==GTQ.lastN){GTQ.lastN=GTQ.n;let site='';try{let bd=250*250;for(const P of PLACES){const d=(P.x-player.x)**2+(P.z-player.z)**2;if(d<bd){bd=d;site=P.name;}}}catch(e){}if(site){const S=GTQ.sites[site]||(GTQ.sites[site]={g:0,c:0,n:0});S.g+=GTQ.ms;S.c+=(typeof FPC!=='undefined'?FPC.work:0);S.n++;}}
}catch(e){if(!GTQ.err)GTQ.err=String(e&&e.message||e).slice(0,120);}});
function gtqReport(){if(!GTQ.tried)gtqInit();if(!GTQ.ok)return 'Tiempo de la gráfica (K10): '+(GTQ.off?'apagado':'este navegador no da temporizadores de la gráfica');
  const c=typeof FPC!=='undefined'?FPC.work:0;const S=Object.entries(GTQ.sites).slice(0,8).map(([k,v])=>k+' '+(v.g/v.n).toFixed(1)+'/'+(v.c/v.n).toFixed(1)).join(', ');
  return 'Tiempo de la gráfica (K10): '+GTQ.ms.toFixed(1)+' ms por imagen (procesador '+c.toFixed(1)+' ms) · manda '+(GTQ.ms>c?'la gráfica':'el procesador')+' · la más lenta '+Math.round(GTQ.max)+' ms · medidas '+GTQ.n+(GTQ.lost?' (perdidas '+GTQ.lost+')':'')+(S?' · por sitio (gráfica/procesador ms): '+S:'')+(GTQ.err?' · error: '+GTQ.err:'');}
