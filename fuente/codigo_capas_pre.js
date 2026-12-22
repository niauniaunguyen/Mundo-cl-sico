// ============================================================ MEJORA 1 DEL PLAN (22/12): CADA CAPA DE LAS FUNCIONES MUY AMPLIADAS, MEDIDA POR SEPARADO
// construir.py pone esto delante de todos los módulos y una llamada __capa('NNN_nombre') detrás de cada uno. Si el módulo ha ampliado una
// de las funciones de CAPA_K (const f=X; X=function(){…f()…}), su capa se envuelve con un medidor: cuenta las llamadas y, una de cada 16
// (elegida en la llamada de fuera, para que dentro se midan todas), apunta su tiempo propio, sin el de las capas de debajo.
// Por separado: lo que pasa durante la prueba de rendimiento (CAPA.bench) y lo demás (carga y llegadas a destinos). ?capas=0 lo apaga.
// No cambia lo que hace ninguna capa: el medidor solo llama a la función envuelta y mide. Informe en 490_capas_medidas.js.
var CAPA={on:!/[?&]capas=0/.test(location.search),bench:false,K:{},seen:{},err:null,
  keys:['uxTick','sqMount','egxAct0','buildIslandMesh','defineSimple','atCands','destTrees','openDialog','defineRomaDests','updateSky','v2Spd','bpMake','bpKind','SQ_PATH_FIX','gmDo','islandBase','terrainH','floorAt']};
function __capaW(k,name,f){let K=CAPA.K[k];if(!K)K=CAPA.K[k]={d:0,s:false,n:0,stk:[],L:[]};const e={name:name,t:0,c:0,tB:0,cB:0};K.L.push(e);
  const w=function(){const outer=K.d===0;if(outer)K.s=((++K.n)&15)===0;
    if(!K.s){if(CAPA.bench)e.cB++;else e.c++;K.d++;try{return f.apply(this,arguments);}finally{K.d--;}}
    const t=performance.now();K.stk.push(0);K.d++;
    try{return f.apply(this,arguments);}
    finally{K.d--;const d=performance.now()-t,ch=K.stk.pop(),self=(d-ch)*16;if(CAPA.bench){e.tB+=self;e.cB++;}else{e.t+=self;e.c++;}if(K.stk.length)K.stk[K.stk.length-1]+=d;if(outer)K.s=false;}};
  try{for(const p of Object.keys(f))w[p]=f[p];}catch(x){}w.__capa=1;return w;}
// g: la puerta que 000_inicio abre dentro de su función (todo el juego vive dentro de (function(){…})(), y desde fuera no se ve).
function __capa(mod,g){if(!CAPA.on||typeof g!=='function')return;for(const k of CAPA.keys){let f;try{f=g(k);}catch(x){continue;}
  if(typeof f!=='function'||f.__capa||CAPA.seen[k]===f)continue;
  const name=CAPA.seen[k]===undefined&&!CAPA.K[k]?'base':mod;
  try{const w=__capaW(k,name,f);g(k,w);CAPA.seen[k]=w;}catch(x){CAPA.seen[k]=f;if(!CAPA.err)CAPA.err=k+': '+String(x&&x.message||x).slice(0,80);}}}
