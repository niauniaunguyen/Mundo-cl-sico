// ============================================================ PLAN DE 30 FPS · FASE 2 (8/12): EN QUÉ SE VA EL FOTOGRAMA
// Informe 17: en el Ágora el fotograma del juego tarda ~52 ms y de ellos mandar dibujar ~26; lo que el informe ya medía (las
// funciones «que más tardan») suma poco. Aquí, solo mientras la prueba de rendimiento mide un sitio o una mecánica (rndMeasure
// llama a dsgStart y dsgStop), se cronometra con TIEMPO PROPIO (lo que tarda una función sin lo que tardan las medidas que llama, para
// no contar dos veces) cada función que llama el bucle (043) y gfTick (062), cada gancho de gfHook, y dentro del dibujo: recolocar
// los objetos de la escena (updateMatrixWorld), los huesos, el mapa de sombras y el envío de cada llamada a la gráfica; lo que queda
// del dibujo es decidir qué se ve y ordenarlo. «Fuera del bucle» es el tiempo entre imágenes que no pasa dentro de frame(): el
// navegador, la espera a la gráfica, el recolector de memoria y los temporizadores (de estos, las tareas periódicas de 000 aparte).
// Fuera de la medición los envoltorios no hacen nada más que mirar DSG.on. Prefijo dsg, objeto DSG.
const DSG={on:false,m:new Map(),stk:[],t0:0,fT:0,fN:0,slow0:0,ok:0,raf:0,fr:[],lt:[],ltOk:0};
function dsgAdd(name,d,ch){let e=DSG.m.get(name);if(!e)DSG.m.set(name,e={s:0,n:0});e.s+=d-ch;e.n++;}
function dsgWrap(name,f){if(f.__dsg)return f;const w=function(){if(!DSG.on)return f.apply(this,arguments);const S=DSG.stk,t=performance.now();S.push(0);let ch=0;
    try{return f.apply(this,arguments);}finally{const d=performance.now()-t;ch=S.pop();dsgAdd(name,d,ch);if(S.length)S[S.length-1]+=d;}};w.__dsg=1;return w;}
function dsgSlow(){let s=0;try{for(const T of SLOW.L)s+=T.tot;}catch(e){}return s;}
function dsgStart(){DSG.m.clear();DSG.stk.length=0;DSG.fT=0;DSG.fN=0;DSG.raf=0;DSG.fr.length=0;DSG.lt.length=0;DSG.t0=performance.now();DSG.slow0=dsgSlow();DSG.on=true;}
// devuelve [[nombre, ms por imagen, veces por imagen], …] de mayor a menor, y el resumen
function dsgStop(){if(!DSG.on)return null;DSG.on=false;const N=Math.max(1,DSG.fN),wall=performance.now()-DSG.t0,out=[];
  for(const[k,e]of DSG.m)out.push([k,+(e.s/N).toFixed(2),+(e.n/N).toFixed(1)]);out.sort((a,b)=>b[1]-a[1]);
  const fuera=Math.max(0,(wall-DSG.fT)/N),slow=(dsgSlow()-DSG.slow0)/N;
  const lo=dsgLongOutside();return {imagenes:DSG.fN,msPorImagen:+(wall/N).toFixed(1),bucle:+(DSG.fT/N).toFixed(1),fuera:+fuera.toFixed(1),periodicas:+slow.toFixed(2),retrasoRAF:+(DSG.raf/N).toFixed(1),largasFuera:DSG.ltOk?+(lo[0]/N).toFixed(1):null,largasN:lo[1],L:out};}
// el bucle entero (su tiempo propio es el código escrito dentro de frame: paseantes, carteles, barcos…)
try{const f=frame;frame=function(now){if(!DSG.on)return f.apply(this,arguments);const S=DSG.stk,t=performance.now();if(typeof now==='number'&&now>0&&t>=now)DSG.raf+=t-now;S.push(0);try{return f.apply(this,arguments);}finally{const e=performance.now(),d=e-t,ch=S.pop();dsgAdd('bucle: código propio (paseantes, carteles, barcos…)',d,ch);DSG.fT+=d;DSG.fN++;if(DSG.fr.length<4000)DSG.fr.push(t,e);}};}catch(e){}
// tareas largas (más de 50 ms) del navegador que NO son el propio bucle: recolector de memoria, temporizadores, pintar la interfaz…
try{if(typeof PerformanceObserver!=='undefined'&&(PerformanceObserver.supportedEntryTypes||[]).includes('longtask')){new PerformanceObserver(L=>{if(!DSG.on)return;for(const x of L.getEntries())if(DSG.lt.length<2000)DSG.lt.push(x.startTime,x.duration);}).observe({entryTypes:['longtask']});DSG.ltOk=1;}}catch(e){}
function dsgLongOutside(){const F=DSG.fr,L=DSG.lt;let s=0,n=0;for(let i=0;i<L.length;i+=2){const a=L[i],b=a+L[i+1];let ov=0;for(let j=0;j<F.length;j+=2){const x=Math.max(a,F[j]),y=Math.min(b,F[j+1]);if(y>x)ov+=y-x;}const out=L[i+1]-ov;if(out>1){s+=out;n++;}}return [s,n];}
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

// 12/12 (informe 18: uxTick 3-5 ms en todos los sitios): uxTick y gfTick son cadenas de envoltorios; se mide cada función que llaman
try{if(typeof abTick==='function')abTick=dsgWrap('abTick',abTick);}catch(e){}
try{if(typeof agTick==='function')agTick=dsgWrap('agTick',agTick);}catch(e){}
try{if(typeof atxCrowdScan==='function')atxCrowdScan=dsgWrap('atxCrowdScan',atxCrowdScan);}catch(e){}
try{if(typeof bioTick==='function')bioTick=dsgWrap('bioTick',bioTick);}catch(e){}
try{if(typeof bpConvRU==='function')bpConvRU=dsgWrap('bpConvRU',bpConvRU);}catch(e){}
try{if(typeof bpTick==='function')bpTick=dsgWrap('bpTick',bpTick);}catch(e){}
try{if(typeof bphLoad==='function')bphLoad=dsgWrap('bphLoad',bphLoad);}catch(e){}
try{if(typeof bphTick==='function')bphTick=dsgWrap('bphTick',bphTick);}catch(e){}
try{if(typeof c21Capitol==='function')c21Capitol=dsgWrap('c21Capitol',c21Capitol);}catch(e){}
try{if(typeof c21Rocks==='function')c21Rocks=dsgWrap('c21Rocks',c21Rocks);}catch(e){}
try{if(typeof camHideTick==='function')camHideTick=dsgWrap('camHideTick',camHideTick);}catch(e){}
try{if(typeof capSay==='function')capSay=dsgWrap('capSay',capSay);}catch(e){}
try{if(typeof cityTick==='function')cityTick=dsgWrap('cityTick',cityTick);}catch(e){}
try{if(typeof cmunTick==='function')cmunTick=dsgWrap('cmunTick',cmunTick);}catch(e){}
try{if(typeof coinUpdate==='function')coinUpdate=dsgWrap('coinUpdate',coinUpdate);}catch(e){}
try{if(typeof coopTick==='function')coopTick=dsgWrap('coopTick',coopTick);}catch(e){}
try{if(typeof czWatch==='function')czWatch=dsgWrap('czWatch',czWatch);}catch(e){}
try{if(typeof exTick==='function')exTick=dsgWrap('exTick',exTick);}catch(e){}
try{if(typeof exUrl==='function')exUrl=dsgWrap('exUrl',exUrl);}catch(e){}
try{if(typeof fgTick==='function')fgTick=dsgWrap('fgTick',fgTick);}catch(e){}
try{if(typeof gqBlink==='function')gqBlink=dsgWrap('gqBlink',gqBlink);}catch(e){}
try{if(typeof grTick==='function')grTick=dsgWrap('grTick',grTick);}catch(e){}
try{if(typeof hmTick==='function')hmTick=dsgWrap('hmTick',hmTick);}catch(e){}
try{if(typeof honCheck==='function')honCheck=dsgWrap('honCheck',honCheck);}catch(e){}
try{if(typeof inf2Scan==='function')inf2Scan=dsgWrap('inf2Scan',inf2Scan);}catch(e){}
try{if(typeof int2Tick==='function')int2Tick=dsgWrap('int2Tick',int2Tick);}catch(e){}
try{if(typeof k12EuriPlace==='function')k12EuriPlace=dsgWrap('k12EuriPlace',k12EuriPlace);}catch(e){}
try{if(typeof k12Rumor==='function')k12Rumor=dsgWrap('k12Rumor',k12Rumor);}catch(e){}
try{if(typeof k13Statue==='function')k13Statue=dsgWrap('k13Statue',k13Statue);}catch(e){}
try{if(typeof k13z==='function')k13z=dsgWrap('k13z',k13z);}catch(e){}
try{if(typeof leyStormLight==='function')leyStormLight=dsgWrap('leyStormLight',leyStormLight);}catch(e){}
try{if(typeof leyTick==='function')leyTick=dsgWrap('leyTick',leyTick);}catch(e){}
try{if(typeof lrnTick==='function')lrnTick=dsgWrap('lrnTick',lrnTick);}catch(e){}
try{if(typeof metPill==='function')metPill=dsgWrap('metPill',metPill);}catch(e){}
try{if(typeof mfxTick==='function')mfxTick=dsgWrap('mfxTick',mfxTick);}catch(e){}
try{if(typeof mmDrone==='function')mmDrone=dsgWrap('mmDrone',mmDrone);}catch(e){}
try{if(typeof msgRefresh==='function')msgRefresh=dsgWrap('msgRefresh',msgRefresh);}catch(e){}
try{if(typeof obSpawn==='function')obSpawn=dsgWrap('obSpawn',obSpawn);}catch(e){}
try{if(typeof obStage==='function')obStage=dsgWrap('obStage',obStage);}catch(e){}
try{if(typeof obTick==='function')obTick=dsgWrap('obTick',obTick);}catch(e){}
try{if(typeof phtTick==='function')phtTick=dsgWrap('phtTick',phtTick);}catch(e){}
try{if(typeof ptBrief==='function')ptBrief=dsgWrap('ptBrief',ptBrief);}catch(e){}
try{if(typeof ptButton==='function')ptButton=dsgWrap('ptButton',ptButton);}catch(e){}
try{if(typeof ptTick==='function')ptTick=dsgWrap('ptTick',ptTick);}catch(e){}
try{if(typeof pvTick==='function')pvTick=dsgWrap('pvTick',pvTick);}catch(e){}
try{if(typeof qaTick==='function')qaTick=dsgWrap('qaTick',qaTick);}catch(e){}
try{if(typeof rkTick==='function')rkTick=dsgWrap('rkTick',rkTick);}catch(e){}
try{if(typeof rswTick==='function')rswTick=dsgWrap('rswTick',rswTick);}catch(e){}
try{if(typeof stbTick==='function')stbTick=dsgWrap('stbTick',stbTick);}catch(e){}
try{if(typeof suLoad==='function')suLoad=dsgWrap('suLoad',suLoad);}catch(e){}
try{if(typeof termTick==='function')termTick=dsgWrap('termTick',termTick);}catch(e){}
try{if(typeof thfMarket==='function')thfMarket=dsgWrap('thfMarket',thfMarket);}catch(e){}
try{if(typeof thfTick==='function')thfTick=dsgWrap('thfTick',thfTick);}catch(e){}
try{if(typeof tiberTick==='function')tiberTick=dsgWrap('tiberTick',tiberTick);}catch(e){}
try{if(typeof tlodTick==='function')tlodTick=dsgWrap('tlodTick',tlodTick);}catch(e){}
try{if(typeof turnTick==='function')turnTick=dsgWrap('turnTick',turnTick);}catch(e){}
try{if(typeof vtTick==='function')vtTick=dsgWrap('vtTick',vtTick);}catch(e){}
try{if(typeof circTick==='function')circTick=dsgWrap('circTick',circTick);}catch(e){}
try{if(typeof runTick==='function')runTick=dsgWrap('runTick',runTick);}catch(e){}
try{if(typeof errTick==='function')errTick=dsgWrap('errTick',errTick);}catch(e){}
try{if(typeof fireTick==='function')fireTick=dsgWrap('fireTick',fireTick);}catch(e){}
try{if(typeof dynNightTick==='function')dynNightTick=dsgWrap('dynNightTick',dynNightTick);}catch(e){}
try{if(typeof huntTick==='function')huntTick=dsgWrap('huntTick',huntTick);}catch(e){}
try{if(typeof coinTick==='function')coinTick=dsgWrap('coinTick',coinTick);}catch(e){}
try{if(typeof cuadTick==='function')cuadTick=dsgWrap('cuadTick',cuadTick);}catch(e){}
try{if(typeof dogTick==='function')dogTick=dsgWrap('dogTick',dogTick);}catch(e){}

// tabla para el informe: por sitio, las 14 partes que más tardan
function dsgTable(rows,esc){rows=(rows||[]).filter(r=>r&&r.sitio&&r.tiempos&&r.tiempos.L);if(!rows.length)return '';
  return '<h2>En qué se va el fotograma</h2><p>Milisegundos por imagen, tiempo propio de cada parte (sin lo que tardan las partes medidas que llama). «Bucle» es lo que pasa dentro de frame(); «fuera del bucle» es el resto del tiempo entre imágenes (navegador, espera a la gráfica, recolector de memoria, temporizadores).</p>'+
    rows.map(r=>{const T=r.tiempos;return '<h3>'+esc(r.sitio||r.mec||'')+'</h3><p>Entre imágenes '+T.msPorImagen+' ms · bucle '+T.bucle+' ms · fuera del bucle '+T.fuera+' ms (tareas periódicas '+T.periodicas+' ms'+(T.retrasoRAF!=null?' · el navegador tarda '+T.retrasoRAF+' ms en llamar al bucle tras la señal de la pantalla':'')+(T.largasFuera!=null?' · tareas largas fuera del bucle '+T.largasFuera+' ms por imagen ('+T.largasN+')':'')+')</p><table border="1" cellpadding="3" style="border-collapse:collapse;font-size:12px"><tr><th>Parte</th><th>ms por imagen</th><th>veces por imagen</th></tr>'+
      T.L.slice(0,14).map(x=>'<tr><td>'+esc(x[0])+'</td><td>'+x[1]+'</td><td>'+x[2]+'</td></tr>').join('')+'<tr><td>las demás ('+Math.max(0,T.L.length-14)+')</td><td>'+(+T.L.slice(14).reduce((s,x)=>s+x[1],0).toFixed(2))+'</td><td></td></tr></table>';}).join('');}
try{const f=f0Table;f0Table=function(rows,esc){return f.apply(this,arguments)+dsgTable(rows,esc);};}catch(e){}
