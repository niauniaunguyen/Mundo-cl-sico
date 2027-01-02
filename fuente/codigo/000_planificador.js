// ============================================================ PLANIFICADOR Y GANCHOS (O1, O2 · 5/12)
// O1 · Las tareas periódicas (antes, una veintena de setInterval sueltos: tintes de esferas, desbloqueos, recuento de copias,
//      figuras lejanas, materiales…) van todas a un único reloj que se despierta cada 100 ms y ejecuta como mucho DOS tareas
//      vencidas por vez (o más, hasta 8, mientras no pasen de 4 ms en total: en un equipo lento el reloj se despierta menos y
//      hay que ponerse al día), empezando por la que más tiempo lleva esperando. Así nunca coinciden cinco en el mismo fotograma.
//      slowTick(fn, ms, nombre) se usa igual que setInterval. slowReport() dice cuánto tarda cada una.
// O2 · Los ganchos del fotograma: antes, cada módulo envolvía gfTick con otra función (más de sesenta envolturas en cadena).
//      Ahora se registran con gfHook(nombre, fn) y un único bucle los llama en orden, midiendo cuánto tarda cada uno.
//      Las envolturas antiguas con la forma estándar se convirtieron una sola vez (herramientas/convertir_ganchos.py).
const SLOW={L:[],t:null,run:0,max:2};
function slowTick(fn,ms,name){const T={fn,ms:Math.max(100,ms||1000),name:name||('t'+SLOW.L.length),next:performance.now()+Math.random()*(ms||1000),n:0,tot:0,worst:0,err:0};SLOW.L.push(T);
  if(!SLOW.t)SLOW.t=setInterval(slowLoop,100);return T;}
function slowLoop(){const now=performance.now();let done=0;
  const due=SLOW.L.filter(T=>T.next<=now).sort((a,b)=>a.next-b.next);
  for(const T of due){if(done>=SLOW.max&&(done>=8||performance.now()-now>4))break;/* las que no caben conservan su turno: la próxima vez pasan las primeras */const t0=performance.now();try{T.fn();}catch(e){T.err++;}const d=performance.now()-t0;T.n++;T.tot+=d;if(d>T.worst)T.worst=d;T.next=now+T.ms;done++;}}
function slowReport(){return 'Planificador: '+SLOW.L.length+' tareas · '+SLOW.L.slice().sort((a,b)=>b.tot-a.tot).slice(0,8).map(T=>T.name+' '+(T.n?(T.tot/T.n).toFixed(2):'-')+' ms (máx '+T.worst.toFixed(1)+')'+(T.err?' ✗'+T.err:'')).join(' · ');}
const GFH={L:[],inst:false,prof:false,frames:0};
function gfHook(name,fn){GFH.L.push({name,fn,tot:0,n:0,err:0});if(!GFH.inst&&typeof gfTick==='function'){GFH.inst=true;const f=gfTick;gfTick=function(dt){const r=f.apply(this,arguments);gfHooksRun(dt);return r;};}}
function gfHooksRun(dt){const P=GFH.prof;GFH.frames++;for(const H of GFH.L){const t0=P?performance.now():0;try{H.fn(dt);}catch(e){if(!H.err++)console.warn('gancho '+H.name,e);}if(P){H.tot+=performance.now()-t0;H.n++;}}}
function gfHookReport(){if(!GFH.prof){GFH.prof=true;return 'Ganchos: '+GFH.L.length+' registrados; medición activada, vuelve a pedir el informe en unos segundos.';}
  return 'Ganchos: '+GFH.L.length+' · '+GFH.L.slice().sort((a,b)=>b.tot-a.tot).slice(0,10).map(H=>H.name+' '+(H.n?(H.tot/H.n).toFixed(3):'-')+' ms'+(H.err?' ✗'+H.err:'')).join(' · ');}
// (v567) recorrer toda la escena a trozos: cada llamada avanza ms milisegundos y devuelve true cuando ha pasado por todo. T guarda por dónde va.
function escTrozos(T,fn,ms){const L=T.L||(T.i=0,T.L=scene.children.slice()),t0=performance.now();while(T.i<L.length){const o=L[T.i++];if(o.parent===scene)o.traverse(fn);if((T.i&15)===0&&performance.now()-t0>ms)return false;}T.L=null;return true;}
