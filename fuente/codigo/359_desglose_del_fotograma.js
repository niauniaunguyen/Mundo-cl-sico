// ============================================================ PLAN DE 30 FPS · FASE 2 (8/12): EN QUÉ SE VA EL FOTOGRAMA
// Informe 17: en el Ágora el fotograma del juego tarda ~52 ms y de ellos mandar dibujar ~26; lo que el informe ya medía (las
// funciones «que más tardan») suma poco. Aquí, solo mientras la prueba de rendimiento mide un sitio o una mecánica (rndMeasure
// llama a dsgStart y dsgStop), se cronometra con TIEMPO PROPIO (lo que tarda una función sin lo que tardan las medidas que llama, para
// no contar dos veces) cada función que llama el bucle (043) y gfTick (062), cada gancho de gfHook, y dentro del dibujo: recolocar
// los objetos de la escena (updateMatrixWorld), los huesos, el mapa de sombras y el envío de cada llamada a la gráfica; lo que queda
// del dibujo es decidir qué se ve y ordenarlo. «Fuera del bucle» es el tiempo entre imágenes que no pasa dentro de frame(): el
// navegador, la espera a la gráfica, el recolector de memoria y los temporizadores (de estos, las tareas periódicas de 000 aparte).
// Fuera de la medición los envoltorios no hacen nada más que mirar DSG.on. Prefijo dsg, objeto DSG.
const DSG={on:false,m:new Map(),stk:[],t0:0,fT:0,fN:0,slow0:0,ok:0};
function dsgAdd(name,d,ch){let e=DSG.m.get(name);if(!e)DSG.m.set(name,e={s:0,n:0});e.s+=d-ch;e.n++;}
function dsgWrap(name,f){if(f.__dsg)return f;const w=function(){if(!DSG.on)return f.apply(this,arguments);const S=DSG.stk,t=performance.now();S.push(0);let ch=0;
    try{return f.apply(this,arguments);}finally{const d=performance.now()-t;ch=S.pop();dsgAdd(name,d,ch);if(S.length)S[S.length-1]+=d;}};w.__dsg=1;return w;}
function dsgSlow(){let s=0;try{for(const T of SLOW.L)s+=T.tot;}catch(e){}return s;}
function dsgStart(){DSG.m.clear();DSG.stk.length=0;DSG.fT=0;DSG.fN=0;DSG.t0=performance.now();DSG.slow0=dsgSlow();DSG.on=true;}
// devuelve [[nombre, ms por imagen, veces por imagen], …] de mayor a menor, y el resumen
function dsgStop(){if(!DSG.on)return null;DSG.on=false;const N=Math.max(1,DSG.fN),wall=performance.now()-DSG.t0,out=[];
  for(const[k,e]of DSG.m)out.push([k,+(e.s/N).toFixed(2),+(e.n/N).toFixed(1)]);out.sort((a,b)=>b[1]-a[1]);
  const fuera=Math.max(0,(wall-DSG.fT)/N),slow=(dsgSlow()-DSG.slow0)/N;
  return {imagenes:DSG.fN,msPorImagen:+(wall/N).toFixed(1),bucle:+(DSG.fT/N).toFixed(1),fuera:+fuera.toFixed(1),periodicas:+slow.toFixed(2),L:out};}
// el bucle entero (su tiempo propio es el código escrito dentro de frame: paseantes, carteles, barcos…)
try{const f=frame;frame=function(){if(!DSG.on)return f.apply(this,arguments);const S=DSG.stk,t=performance.now();S.push(0);try{return f.apply(this,arguments);}finally{const d=performance.now()-t,ch=S.pop();dsgAdd('bucle: código propio (paseantes, carteles, barcos…)',d,ch);DSG.fT+=d;DSG.fN++;}};}catch(e){}
// cada gancho de gfHook por su nombre
try{gfHooksRun=function(dt){const P=GFH.prof;GFH.frames++;const S=DSG.stk;for(const H of GFH.L){const on=DSG.on,t0=(P||on)?performance.now():0;if(on)S.push(0);
  try{H.fn(dt);}catch(e){if(!H.err++)console.warn('gancho '+H.name,e);}
  if(P||on){const d=performance.now()-t0;if(P){H.tot+=d;H.n++;}if(on){const ch=S.pop();dsgAdd('gancho '+H.name,d,ch);if(S.length)S[S.length-1]+=d;}}}};}catch(e){}
// el dibujo por dentro
try{renderer.render=dsgWrap('dibujo: decidir qué se ve y ordenar (resto de render)',renderer.render);
  renderer.renderBufferDirect=dsgWrap('dibujo: enviar cada llamada a la gráfica',renderer.renderBufferDirect);
  renderer.shadowMap.render=dsgWrap('dibujo: mapa de sombras (sin sus llamadas)',renderer.shadowMap.render);
  scene.updateMatrixWorld=dsgWrap('dibujo: recolocar los objetos de la escena (updateMatrixWorld)',scene.updateMatrixWorld);
  THREE.Skeleton.prototype.update=dsgWrap('dibujo: huesos de las figuras animadas',THREE.Skeleton.prototype.update);
  DSG.ok=1;}catch(e){DSG.err=String(e&&e.message||e).slice(0,120);}
// las funciones del bucle (043) y de gfTick (062)
try{if(typeof accTick==='function')accTick=dsgWrap('accTick',accTick);}catch(e){}
try{if(typeof addHours==='function')addHours=dsgWrap('addHours',addHours);}catch(e){}
try{if(typeof amb2Tick==='function')amb2Tick=dsgWrap('amb2Tick',amb2Tick);}catch(e){}
try{if(typeof ambTick==='function')ambTick=dsgWrap('ambTick',ambTick);}catch(e){}
try{if(typeof arisTick==='function')arisTick=dsgWrap('arisTick',arisTick);}catch(e){}
try{if(typeof artTick==='function')artTick=dsgWrap('artTick',artTick);}catch(e){}
try{if(typeof arvTick==='function')arvTick=dsgWrap('arvTick',arvTick);}catch(e){}
try{if(typeof atTick==='function')atTick=dsgWrap('atTick',atTick);}catch(e){}
try{if(typeof atalTick==='function')atalTick=dsgWrap('atalTick',atalTick);}catch(e){}
try{if(typeof audioTick==='function')audioTick=dsgWrap('audioTick',audioTick);}catch(e){}
try{if(typeof boatTick==='function')boatTick=dsgWrap('boatTick',boatTick);}catch(e){}
try{if(typeof bvTick==='function')bvTick=dsgWrap('bvTick',bvTick);}catch(e){}
try{if(typeof capTick==='function')capTick=dsgWrap('capTick',capTick);}catch(e){}
try{if(typeof cavTick==='function')cavTick=dsgWrap('cavTick',cavTick);}catch(e){}
try{if(typeof checkGodQuests==='function')checkGodQuests=dsgWrap('checkGodQuests',checkGodQuests);}catch(e){}
try{if(typeof checkZone==='function')checkZone=dsgWrap('checkZone',checkZone);}catch(e){}
try{if(typeof cineTick==='function')cineTick=dsgWrap('cineTick',cineTick);}catch(e){}
try{if(typeof clbTick==='function')clbTick=dsgWrap('clbTick',clbTick);}catch(e){}
try{if(typeof colsTick==='function')colsTick=dsgWrap('colsTick',colsTick);}catch(e){}
try{if(typeof convTick==='function')convTick=dsgWrap('convTick',convTick);}catch(e){}
try{if(typeof crtTick==='function')crtTick=dsgWrap('crtTick',crtTick);}catch(e){}
try{if(typeof crxTick==='function')crxTick=dsgWrap('crxTick',crxTick);}catch(e){}
try{if(typeof cullTick==='function')cullTick=dsgWrap('cullTick',cullTick);}catch(e){}
try{if(typeof cultTick==='function')cultTick=dsgWrap('cultTick',cultTick);}catch(e){}
try{if(typeof curTick==='function')curTick=dsgWrap('curTick',curTick);}catch(e){}
try{if(typeof cvTick==='function')cvTick=dsgWrap('cvTick',cvTick);}catch(e){}
try{if(typeof cyTick==='function')cyTick=dsgWrap('cyTick',cyTick);}catch(e){}
try{if(typeof delterTick==='function')delterTick=dsgWrap('delterTick',delterTick);}catch(e){}
try{if(typeof dioTick==='function')dioTick=dsgWrap('dioTick',dioTick);}catch(e){}
try{if(typeof drawCompass==='function')drawCompass=dsgWrap('drawCompass',drawCompass);}catch(e){}
try{if(typeof drawMini==='function')drawMini=dsgWrap('drawMini',drawMini);}catch(e){}
try{if(typeof dreamTick==='function')dreamTick=dsgWrap('dreamTick',dreamTick);}catch(e){}
try{if(typeof dustGame==='function')dustGame=dsgWrap('dustGame',dustGame);}catch(e){}
try{if(typeof edUpdate==='function')edUpdate=dsgWrap('edUpdate',edUpdate);}catch(e){}
try{if(typeof eduTick==='function')eduTick=dsgWrap('eduTick',eduTick);}catch(e){}
try{if(typeof egxTick==='function')egxTick=dsgWrap('egxTick',egxTick);}catch(e){}
try{if(typeof epiTick==='function')epiTick=dsgWrap('epiTick',epiTick);}catch(e){}
try{if(typeof faceTick==='function')faceTick=dsgWrap('faceTick',faceTick);}catch(e){}
try{if(typeof famTick==='function')famTick=dsgWrap('famTick',famTick);}catch(e){}
try{if(typeof farmTick==='function')farmTick=dsgWrap('farmTick',farmTick);}catch(e){}
try{if(typeof fastosTick==='function')fastosTick=dsgWrap('fastosTick',fastosTick);}catch(e){}
try{if(typeof faunaTick==='function')faunaTick=dsgWrap('faunaTick',faunaTick);}catch(e){}
try{if(typeof finTick==='function')finTick=dsgWrap('finTick',finTick);}catch(e){}
try{if(typeof findFocus==='function')findFocus=dsgWrap('findFocus',findFocus);}catch(e){}
try{if(typeof flyMove==='function')flyMove=dsgWrap('flyMove',flyMove);}catch(e){}
try{if(typeof fogTick==='function')fogTick=dsgWrap('fogTick',fogTick);}catch(e){}
try{if(typeof forTick==='function')forTick=dsgWrap('forTick',forTick);}catch(e){}
try{if(typeof fxTick==='function')fxTick=dsgWrap('fxTick',fxTick);}catch(e){}
try{if(typeof gatesTick==='function')gatesTick=dsgWrap('gatesTick',gatesTick);}catch(e){}
try{if(typeof gdTick==='function')gdTick=dsgWrap('gdTick',gdTick);}catch(e){}
try{if(typeof gf2Tick==='function')gf2Tick=dsgWrap('gf2Tick',gf2Tick);}catch(e){}
try{if(typeof gf4Tick==='function')gf4Tick=dsgWrap('gf4Tick',gf4Tick);}catch(e){}
try{if(typeof gf5Tick==='function')gf5Tick=dsgWrap('gf5Tick',gf5Tick);}catch(e){}
try{if(typeof gfAudio==='function')gfAudio=dsgWrap('gfAudio',gfAudio);}catch(e){}
try{if(typeof gfBlock==='function')gfBlock=dsgWrap('gfBlock',gfBlock);}catch(e){}
try{if(typeof gfLand==='function')gfLand=dsgWrap('gfLand',gfLand);}catch(e){}
try{if(typeof gfPeople==='function')gfPeople=dsgWrap('gfPeople',gfPeople);}catch(e){}
try{if(typeof gfTick==='function')gfTick=dsgWrap('gfTick',gfTick);}catch(e){}
try{if(typeof gfxRender==='function')gfxRender=dsgWrap('gfxRender',gfxRender);}catch(e){}
try{if(typeof gsTick==='function')gsTick=dsgWrap('gsTick',gsTick);}catch(e){}
try{if(typeof hbTick==='function')hbTick=dsgWrap('hbTick',hbTick);}catch(e){}
try{if(typeof herTick==='function')herTick=dsgWrap('herTick',herTick);}catch(e){}
try{if(typeof horseNear==='function')horseNear=dsgWrap('horseNear',horseNear);}catch(e){}
try{if(typeof horseTick==='function')horseTick=dsgWrap('horseTick',horseTick);}catch(e){}
try{if(typeof ilrTick==='function')ilrTick=dsgWrap('ilrTick',ilrTick);}catch(e){}
try{if(typeof isl3Tick==='function')isl3Tick=dsgWrap('isl3Tick',isl3Tick);}catch(e){}
try{if(typeof jrTick==='function')jrTick=dsgWrap('jrTick',jrTick);}catch(e){}
try{if(typeof keysAutoTick==='function')keysAutoTick=dsgWrap('keysAutoTick',keysAutoTick);}catch(e){}
try{if(typeof lauTick==='function')lauTick=dsgWrap('lauTick',lauTick);}catch(e){}
try{if(typeof memTick==='function')memTick=dsgWrap('memTick',memTick);}catch(e){}
try{if(typeof mergeTick==='function')mergeTick=dsgWrap('mergeTick',mergeTick);}catch(e){}
try{if(typeof mktTick==='function')mktTick=dsgWrap('mktTick',mktTick);}catch(e){}
try{if(typeof mtBtnTick==='function')mtBtnTick=dsgWrap('mtBtnTick',mtBtnTick);}catch(e){}
try{if(typeof mtTick==='function')mtTick=dsgWrap('mtTick',mtTick);}catch(e){}
try{if(typeof n2Tick==='function')n2Tick=dsgWrap('n2Tick',n2Tick);}catch(e){}
try{if(typeof natAppTick==='function')natAppTick=dsgWrap('natAppTick',natAppTick);}catch(e){}
try{if(typeof natTick==='function')natTick=dsgWrap('natTick',natTick);}catch(e){}
try{if(typeof needTick==='function')needTick=dsgWrap('needTick',needTick);}catch(e){}
try{if(typeof netTick==='function')netTick=dsgWrap('netTick',netTick);}catch(e){}
try{if(typeof npcStep==='function')npcStep=dsgWrap('npcStep',npcStep);}catch(e){}
try{if(typeof objTick==='function')objTick=dsgWrap('objTick',objTick);}catch(e){}
try{if(typeof ofTick==='function')ofTick=dsgWrap('ofTick',ofTick);}catch(e){}
try{if(typeof personWalk==='function')personWalk=dsgWrap('personWalk',personWalk);}catch(e){}
try{if(typeof pitTick==='function')pitTick=dsgWrap('pitTick',pitTick);}catch(e){}
try{if(typeof placeCamera==='function')placeCamera=dsgWrap('placeCamera',placeCamera);}catch(e){}
try{if(typeof placeCross==='function')placeCross=dsgWrap('placeCross',placeCross);}catch(e){}
try{if(typeof progTick==='function')progTick=dsgWrap('progTick',progTick);}catch(e){}
try{if(typeof psTick==='function')psTick=dsgWrap('psTick',psTick);}catch(e){}
try{if(typeof qualTick==='function')qualTick=dsgWrap('qualTick',qualTick);}catch(e){}
try{if(typeof r7Tick==='function')r7Tick=dsgWrap('r7Tick',r7Tick);}catch(e){}
try{if(typeof rcTick==='function')rcTick=dsgWrap('rcTick',rcTick);}catch(e){}
try{if(typeof rdTick==='function')rdTick=dsgWrap('rdTick',rdTick);}catch(e){}
try{if(typeof ruTick==='function')ruTick=dsgWrap('ruTick',ruTick);}catch(e){}
try{if(typeof rutTick==='function')rutTick=dsgWrap('rutTick',rutTick);}catch(e){}
try{if(typeof seaTick==='function')seaTick=dsgWrap('seaTick',seaTick);}catch(e){}
try{if(typeof seal2Tick==='function')seal2Tick=dsgWrap('seal2Tick',seal2Tick);}catch(e){}
try{if(typeof seasonTick==='function')seasonTick=dsgWrap('seasonTick',seasonTick);}catch(e){}
try{if(typeof sitTick==='function')sitTick=dsgWrap('sitTick',sitTick);}catch(e){}
try{if(typeof socTick==='function')socTick=dsgWrap('socTick',socTick);}catch(e){}
try{if(typeof spTick==='function')spTick=dsgWrap('spTick',spTick);}catch(e){}
try{if(typeof stTick==='function')stTick=dsgWrap('stTick',stTick);}catch(e){}
try{if(typeof stepsTick==='function')stepsTick=dsgWrap('stepsTick',stepsTick);}catch(e){}
try{if(typeof storyTick==='function')storyTick=dsgWrap('storyTick',storyTick);}catch(e){}
try{if(typeof swTick==='function')swTick=dsgWrap('swTick',swTick);}catch(e){}
try{if(typeof tmTick==='function')tmTick=dsgWrap('tmTick',tmTick);}catch(e){}
try{if(typeof tpTick==='function')tpTick=dsgWrap('tpTick',tpTick);}catch(e){}
try{if(typeof tryMove==='function')tryMove=dsgWrap('tryMove',tryMove);}catch(e){}
try{if(typeof tutTick==='function')tutTick=dsgWrap('tutTick',tutTick);}catch(e){}
try{if(typeof updateAvatar==='function')updateAvatar=dsgWrap('updateAvatar',updateAvatar);}catch(e){}
try{if(typeof updateGods==='function')updateGods=dsgWrap('updateGods',updateGods);}catch(e){}
try{if(typeof updateKnossos==='function')updateKnossos=dsgWrap('updateKnossos',updateKnossos);}catch(e){}
try{if(typeof updateMount==='function')updateMount=dsgWrap('updateMount',updateMount);}catch(e){}
try{if(typeof updatePerformance==='function')updatePerformance=dsgWrap('updatePerformance',updatePerformance);}catch(e){}
try{if(typeof updatePlumes==='function')updatePlumes=dsgWrap('updatePlumes',updatePlumes);}catch(e){}
try{if(typeof updateRomaTheatre==='function')updateRomaTheatre=dsgWrap('updateRomaTheatre',updateRomaTheatre);}catch(e){}
try{if(typeof updateRome==='function')updateRome=dsgWrap('updateRome',updateRome);}catch(e){}
try{if(typeof updateSky==='function')updateSky=dsgWrap('updateSky',updateSky);}catch(e){}
try{if(typeof updateSocial==='function')updateSocial=dsgWrap('updateSocial',updateSocial);}catch(e){}
try{if(typeof updateSpheres==='function')updateSpheres=dsgWrap('updateSpheres',updateSpheres);}catch(e){}
try{if(typeof updateTorch==='function')updateTorch=dsgWrap('updateTorch',updateTorch);}catch(e){}
try{if(typeof urbTick==='function')urbTick=dsgWrap('urbTick',urbTick);}catch(e){}
try{if(typeof uxTick==='function')uxTick=dsgWrap('uxTick',uxTick);}catch(e){}
try{if(typeof v2Tick==='function')v2Tick=dsgWrap('v2Tick',v2Tick);}catch(e){}
try{if(typeof vidaTick==='function')vidaTick=dsgWrap('vidaTick',vidaTick);}catch(e){}
try{if(typeof visTick==='function')visTick=dsgWrap('visTick',visTick);}catch(e){}
try{if(typeof vuTick==='function')vuTick=dsgWrap('vuTick',vuTick);}catch(e){}
try{if(typeof wildTick==='function')wildTick=dsgWrap('wildTick',wildTick);}catch(e){}
try{if(typeof wingsTick==='function')wingsTick=dsgWrap('wingsTick',wingsTick);}catch(e){}
try{if(typeof wobTick==='function')wobTick=dsgWrap('wobTick',wobTick);}catch(e){}
try{if(typeof wxTick==='function')wxTick=dsgWrap('wxTick',wxTick);}catch(e){}
try{if(typeof zsTick==='function')zsTick=dsgWrap('zsTick',zsTick);}catch(e){}

// tabla para el informe: por sitio, las 14 partes que más tardan
function dsgTable(rows,esc){rows=(rows||[]).filter(r=>r&&r.sitio&&r.tiempos&&r.tiempos.L);if(!rows.length)return '';
  return '<h2>En qué se va el fotograma</h2><p>Milisegundos por imagen, tiempo propio de cada parte (sin lo que tardan las partes medidas que llama). «Bucle» es lo que pasa dentro de frame(); «fuera del bucle» es el resto del tiempo entre imágenes (navegador, espera a la gráfica, recolector de memoria, temporizadores).</p>'+
    rows.map(r=>{const T=r.tiempos;return '<h3>'+esc(r.sitio||r.mec||'')+'</h3><p>Entre imágenes '+T.msPorImagen+' ms · bucle '+T.bucle+' ms · fuera del bucle '+T.fuera+' ms (tareas periódicas '+T.periodicas+' ms)</p><table border="1" cellpadding="3" style="border-collapse:collapse;font-size:12px"><tr><th>Parte</th><th>ms por imagen</th><th>veces por imagen</th></tr>'+
      T.L.slice(0,14).map(x=>'<tr><td>'+esc(x[0])+'</td><td>'+x[1]+'</td><td>'+x[2]+'</td></tr>').join('')+'<tr><td>las demás ('+Math.max(0,T.L.length-14)+')</td><td>'+(+T.L.slice(14).reduce((s,x)=>s+x[1],0).toFixed(2))+'</td><td></td></tr></table>';}).join('');}
try{const f=f0Table;f0Table=function(rows,esc){return f.apply(this,arguments)+dsgTable(rows,esc);};}catch(e){}
