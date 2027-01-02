// ============================================================ MEJORA 1 DEL PLAN (22/12): CADA CAPA DE LAS FUNCIONES MUY AMPLIADAS, MEDIDA POR SEPARADO
// construir.py pone esto delante de todos los módulos y una llamada __capa('NNN_nombre') detrás de cada uno. Si el módulo ha ampliado una
// de las funciones de CAPA_K (const f=X; X=function(){…f()…}), su capa se envuelve con un medidor: cuenta las llamadas y, una de cada 16
// (elegida en la llamada de fuera, para que dentro se midan todas), apunta su tiempo propio, sin el de las capas de debajo.
// Por separado: lo que pasa durante la prueba de rendimiento (CAPA.bench) y lo demás (carga y llegadas a destinos).
// Apagado de serie (v505), porque añade una llamada por capa: se enciende solo al recargar para la prueba de rendimiento
// (marca nostos-rend, como el medidor de 128) o con ?capas=1. ?capas=0 lo apaga siempre.
// No cambia lo que hace ninguna capa: el medidor solo llama a la función envuelta y mide. Informe en 490_capas_medidas.js.
var CAPA={on:!/[?&]capas=0/.test(location.search)&&(/[?&]capas=1/.test(location.search)||(function(){try{return !!localStorage.getItem('nostos-rend');}catch(e){return false;}})()),bench:false,K:{},seen:{},err:null,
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

// ============================================================ MEJORA 4 DEL PLAN (23/12): LOS ERRORES YA NO SE PIERDEN EN SILENCIO
// construir.py cambia cada catch vacío de los módulos de juego por catch(e){__nE('NNN',e)}: el fallo se apunta (módulo, mensaje,
// cuántas veces, primera y última vez, dos líneas de la pila) y el juego sigue igual que antes. Tope de 300 fallos distintos.
// Fuera quedan los módulos de medición (219, 220, 359, 490) y los que llevan código a un worker (000*, 409, 410). ?nerr=0 lo apaga.
// Informe: nErrReport() (va en la prueba de rendimiento y en la partida automática). En consola: NERR.list().
var NERR={on:!/[?&]nerr=0/.test(location.search),n:0,M:new Map(),
  list:function(){return Array.from(NERR.M.values()).sort(function(a,b){return b.c-a.c;});}};
function __nE(m,e){if(!NERR.on)return;NERR.n++;try{var msg=String(e&&e.message||e).slice(0,100),k=m+'|'+msg,o=NERR.M.get(k);
  if(!o){if(NERR.M.size>=300)return;var st='';try{st=String(e&&e.stack||'').split('\n').slice(1,3).map(function(l){return l.trim();}).join(' · ').slice(0,180);}catch(_){}
    o={m:m,msg:msg,c:0,t0:Math.round(performance.now()),st:st};NERR.M.set(k,o);}o.c++;o.t1=Math.round(performance.now());}catch(_){}}
function nErrReport(){if(!NERR.on)return 'Errores silenciosos: apagado (?nerr=0)';var L=NERR.list();if(!L.length)return 'Errores silenciosos: ninguno';
  return 'Errores silenciosos: '+NERR.n+' veces, '+L.length+' distintos'+(L.length>=300?' (tope)':'')+'\n'+L.slice(0,40).map(function(o){return '  '+o.m+' ×'+o.c+' · '+o.msg+(o.st?' · '+o.st:'');}).join('\n');}
