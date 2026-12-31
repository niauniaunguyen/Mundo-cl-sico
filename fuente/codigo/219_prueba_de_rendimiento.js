// ============================================================ PRUEBA DE RENDIMIENTO (pantalla de inicio, o Esc → Partida → Prueba de rendimiento)
// Para medir el juego en el ordenador de quien juega (el entorno de pruebas automático no tiene tarjeta gráfica y no sirve para los FPS).
// Recorre varios sitios del modo actual, mide en cada uno los FPS (media y 1 % más lento), el tiempo de dibujo, las llamadas de dibujo,
// los triángulos, la memoria y las funciones del bucle que más tardan (PROFT, 128); prueba qué ajuste ayuda más (sombras, efectos de luz,
// resolución, número de personas detalladas); hace capturas de los personajes de cerca, y al final ofrece descargar un informe en HTML.
// La primera vez recarga la página para que el medidor de funciones (128) quede activo desde el arranque; después empieza sola al jugar.
const RND={on:false,step:'',log:[],shots:[],ab:[],box:null,rT:0,rN:0,rMax:0,fT:0,fN:0};
// todo el fotograma del juego (lógica + dibujo): lo que falta hasta el tiempo entre imágenes es la gráfica o el navegador
{const f=frame;frame=function(){if(!RND.on&&!RND.meas)return f.apply(this,arguments);const t=performance.now();try{return f.apply(this,arguments);}catch(e){rndErr(e,'fotograma');throw e;}finally{RND.fT+=performance.now()-t;RND.fN++;}};}
// errores durante la prueba (séptimo informe: en dos mecánicas el fotograma no llegaba a dibujar, 45 «imágenes»/s con 0 ms de dibujo)
RND.errs=new Map();RND.errAt='';
function rndErr(e,where){try{const st=String(e&&e.stack||'').split('\n').slice(1,4).map(l=>l.trim().replace(/^at /,'').replace(/\(?(https?:)?[^\s()]*\/([^/\s()]+):(\d+):(\d+)\)?/,'@$3:$4')).join(' < ');
  const k=(where||'')+': '+String(e&&e.message||e).slice(0,160)+(st?' · '+st.slice(0,240):'');const E=RND.errs.get(k)||{n:0,en:RND.errAt||RND.step||''};E.n++;RND.errs.set(k,E);}catch(x){}}
addEventListener('error',ev=>{if(RND.on||RND.meas)rndErr(ev.error||ev.message,'página');});
// pérdida del contexto gráfico (Windows reinicia la tarjeta tras un tirón largo): mientras está perdido, three no dibuja nada
RND.ctx=[];try{const C=renderer.domElement;C.addEventListener('webglcontextlost',()=>{RND.ctxLost=(RND.ctxLost||0)+1;RND.ctx.push(['perdido',RND.errAt||'',Math.round(performance.now()/1000)]);},false);
  C.addEventListener('webglcontextrestored',()=>{RND.ctx.push(['recuperado',RND.errAt||'',Math.round(performance.now()/1000)]);},false);}catch(e){}
function rndFlag(v){try{if(v===undefined)return localStorage.getItem('nostos-rend');if(v)localStorage.setItem('nostos-rend',v);else localStorage.removeItem('nostos-rend');}catch(e){return null;}}
// tiempo que tarda cada orden de dibujo (lo que la CPU pasa preparando el fotograma para la tarjeta gráfica)
{const f=renderer.render.bind(renderer);renderer.render=function(s,c){if(!RND.on&&!RND.meas)return f(s,c);const t=performance.now();f(s,c);const d=performance.now()-t;RND.rT+=d;RND.rN++;if(d>RND.rMax)RND.rMax=d;};}
const rndWait=ms=>new Promise(r=>setTimeout(r,ms));
function rndBanner(t){if(!RND.box){RND.box=document.createElement('div');RND.box.style.cssText='position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:9999;background:rgba(30,22,14,.92);color:#f3e6c8;font:15px Georgia,serif;padding:10px 16px;border-radius:8px;border:1px solid #b8955a;max-width:90vw;text-align:center;pointer-events:none';document.body.appendChild(RND.box);}RND.box.innerHTML=t;RND.box.hidden=!t;}
function rndSys(){const o={pantalla:innerWidth+'×'+innerHeight,pixeles:(window.devicePixelRatio||1)+' (juego: '+renderer.getPixelRatio()+')',nucleos:navigator.hardwareConcurrency||'?',memoriaGB:navigator.deviceMemory||'?',navegador:navigator.userAgent,modo:MODE,tactil:typeof isTouch!=='undefined'&&isTouch,ligero:!!(typeof ACC!=='undefined'&&ACC.lite)};
  try{const gl=renderer.getContext(),x=gl.getExtension('WEBGL_debug_renderer_info');o.grafica=x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER);o.webgl2=!!renderer.capabilities.isWebGL2;}catch(e){}
  try{o.detalle=typeof GQ!=='undefined'?GQ.q:'?';o.efectosLuz=typeof GFX!=='undefined'?!!GFX.on:'?';o.sombras=renderer.shadowMap.enabled&&sun.castShadow;o.personasDetalladas=BP.K;}catch(e){}
  try{o.nivel=k9Tier()+(ACC.tierSet?' (elegido a mano)':ACC.tierFps?' (medido: '+ACC.tierFps+' imágenes/s)':'');o.graficaModesta=!!ACC.gpuWeak;}catch(e){}
  // plan 30 fps (7/12): la dirección y si la fusión de casas por zonas (353) está encendida, para comparar pruebas
  try{o.direccion=location.search||'(sin parámetros)';o.figuras=typeof fsnReport==='function'?fsnReport():'';o.casasFundidas=zfOn()?'sí (ciudad horneada)':'no';o.estilo=typeof eaqReport==='function'?eaqReport():'';o.cambiosNuevos=[tnReport(),pmReport(),pslReport(),(typeof ilReport==='function'?ilReport():''),(typeof ecReport==='function'?ecReport():''),(typeof hcReport==='function'?hcReport():''),(typeof nbReport==='function'?nbReport():''),(typeof pczReport==='function'?pczReport():''),(typeof gmbReport==='function'?gmbReport():''),(typeof ruhReport==='function'?ruhReport():''),(typeof mtuReport==='function'?mtuReport():''),(typeof cptReport==='function'?cptReport():''),(typeof gpuReport==='function'?gpuReport():''),(typeof bqReport==='function'?bqReport():''),(typeof pdReport==='function'?pdReport():''),(typeof gccReport==='function'?gccReport():''),(typeof aviReport==='function'?aviReport():''),(typeof esqReport==='function'?esqReport():''),(typeof vglReport==='function'?vglReport():''),(typeof fz2Report==='function'?fz2Report():''),(typeof rltReport==='function'?rltReport():''),(typeof mshReport==='function'?mshReport():''),(typeof gtnReport==='function'?gtnReport():''),(typeof pcsReport==='function'?pcsReport():''),(typeof lmpReport==='function'?lmpReport():''),(typeof mdcReport==='function'?mdcReport():''),(typeof mglReport==='function'?mglReport():''),(typeof mgvReport==='function'?mgvReport():''),(typeof visReport==='function'?visReport():''),(typeof cpt2Report==='function'?cpt2Report():''),(typeof mrcReport==='function'?mrcReport():''),(typeof qsbReport==='function'?qsbReport():''),(typeof psoReport==='function'?psoReport():''),(typeof pwReport==='function'?pwReport():''),(typeof mgxReport==='function'?mgxReport():''),(typeof lplReport==='function'?lplReport():''),(typeof vsvReport==='function'?vsvReport():''),(typeof pbuReport==='function'?pbuReport():''),(typeof wlodReport==='function'?wlodReport():''),(typeof tsjReport==='function'?tsjReport():''),(typeof pclReport==='function'?pclReport():''),(typeof glfReport==='function'?glfReport():''),(typeof lreReport==='function'?lreReport():''),(typeof fdlReport==='function'?fdlReport():''),(typeof calReport==='function'?calReport():''),(typeof esnReport==='function'?esnReport():''),(typeof qfrReport==='function'?qfrReport():''),(typeof fpcReport==='function'?fpcReport():''),(typeof gtqReport==='function'?gtqReport():''),(typeof mtuReport==='function'?mtuReport():''),(typeof fljReport==='function'?fljReport():''),(typeof l10Report==='function'?l10Report():''),(typeof anbReport==='function'?anbReport():''),(typeof l8Report==='function'?l8Report():''),(typeof vozReport==='function'?vozReport():''),(typeof bycReport==='function'?bycReport():''),(typeof l9Report==='function'?l9Report():''),(typeof memReport==='function'?memReport():''),(typeof txcReport==='function'?txcReport():''),(typeof mlgReport==='function'?mlgReport():''),(typeof lpdReport==='function'?lpdReport():''),(typeof sgdReport==='function'?sgdReport():''),(typeof cswReport==='function'?cswReport():''),(typeof clsReport==='function'?clsReport():''),(typeof dsdReport==='function'?dsdReport():''),(typeof mdwReport==='function'?mdwReport():''),(typeof qeeReport==='function'?qeeReport():''),(typeof pscReport==='function'?pscReport():''),(typeof davReport==='function'?davReport():''),(typeof nsbReport==='function'?nsbReport():''),(typeof gvvReport==='function'?gvvReport():''),(typeof lsvReport==='function'?lsvReport():''),(typeof mfzReport==='function'?mfzReport():''),(typeof avjReport==='function'?avjReport():''),(typeof oqzReport==='function'?oqzReport():''),(typeof gqReport==='function'?gqReport():''),(typeof vsbReport==='function'?vsbReport():''),(typeof pvxReport==='function'?pvxReport():''),(typeof gf8Report==='function'?gf8Report():''),(typeof gf9Report==='function'?gf9Report():''),(typeof gfdReport==='function'?gfdReport():''),(typeof hjReport1==='function'?hjReport1():''),(typeof hjReport2==='function'?hjReport2():''),(typeof hjReport3==='function'?hjReport3():''),(typeof sorReport==='function'?sorReport():''),(typeof dcfReport==='function'?dcfReport():''),(typeof trcReport==='function'?trcReport():''),(typeof w10Report1==='function'?w10Report1():''),(typeof w10Report2==='function'?w10Report2():''),(typeof hbrReport==='function'?hbrReport():''),(typeof w11Report1==='function'?w11Report1():''),(typeof w11Report2==='function'?w11Report2():''),(typeof w11Report3==='function'?w11Report3():''),(typeof w12Report1==='function'?w12Report1():''),(typeof w12Report2==='function'?w12Report2():''),(typeof w12Report3==='function'?w12Report3():''),(typeof g12Report==='function'?g12Report():''),(typeof o12Report==='function'?o12Report():''),(typeof hpuReport==='function'?hpuReport():''),(typeof ost80Report==='function'?ost80Report():''),(typeof tib80Report==='function'?tib80Report():''),(typeof pra80Report==='function'?pra80Report():''),(typeof nem80Report==='function'?nem80Report():''),(typeof cap80Report==='function'?cap80Report():''),(typeof cum80Report==='function'?cum80Report():''),(typeof pom80Report==='function'?pom80Report():''),(typeof nea80Report==='function'?nea80Report():''),(typeof bru80Report==='function'?bru80Report():''),(typeof tar80Report==='function'?tar80Report():''),(typeof pae80Report==='function'?pae80Report():''),(typeof reg80Report==='function'?reg80Report():''),(typeof sil80Report==='function'?sil80Report():''),(typeof sae80Report==='function'?sae80Report():''),(typeof cau80Report==='function'?cau80Report():''),(typeof asc80Report==='function'?asc80Report():''),(typeof ari80Report==='function'?ari80Report():''),(typeof cli80Report==='function'?cli80Report():''),(typeof rub80Report==='function'?rub80Report():''),(typeof tq80Report==='function'?tq80Report():''),(typeof ci80Report==='function'?ci80Report():''),(typeof lu80Report==='function'?lu80Report():''),(typeof po80Report==='function'?po80Report():''),(typeof rv80Report==='function'?rv80Report():''),(typeof aqu80Report==='function'?aqu80Report():''),(typeof mdn80Report==='function'?mdn80Report():''),(typeof apr80Report==='function'?apr80Report():''),(typeof cmm80Report==='function'?cmm80Report():''),(typeof vro80Report==='function'?vro80Report():''),(typeof lgu80Report==='function'?lgu80Report():''),(typeof cpmReport==='function'?cpmReport():''),(typeof ifdReport==='function'?ifdReport():''),(typeof tcReport==='function'?tcReport():''),(typeof pilReport==='function'?pilReport():''),(typeof hnReport==='function'?hnReport():''),(typeof msbReport==='function'?msbReport():''),(typeof cpnReport==='function'?cpnReport():''),(typeof vjdReport==='function'?vjdReport():''),(typeof mut80Report==='function'?mut80Report():''),(typeof uvReport==='function'?uvReport():''),(typeof viaReport==='function'?viaReport():''),(typeof mnoReport==='function'?mnoReport():''),(typeof nocReport==='function'?nocReport():''),(typeof paiReport==='function'?paiReport():''),(typeof sonReport==='function'?sonReport():''),(typeof gmiReport==='function'?gmiReport():''),(typeof prmReport==='function'?prmReport():''),(typeof fluReport==='function'?fluReport():''),(typeof epxReport==='function'?epxReport():''),(typeof nErrReport==='function'?nErrReport():'')].join(' · ')+(/[?&]nuevo=0/.test(location.search)?' (apagados con ?nuevo=0)':'');}catch(e){}return o;}
// mide 'ms' milisegundos: fotogramas reales (requestAnimationFrame), dibujo, llamadas, triángulos, memoria, gente y funciones lentas
// 12/12: ¿cuánto cuesta al navegador pintar la interfaz encima del juego? Se ocultan todos los elementos de la página salvo el lienzo
function rndHud(on){const C=renderer.domElement;if(!on){RND.hud=[];for(let a=C;a&&a!==document.body;a=a.parentElement){const P=a.parentElement;if(!P)break;for(const e of P.children){if(e===a||e.tagName==='SCRIPT'||e.tagName==='STYLE')continue;RND.hud.push([e,e.style.getPropertyValue('display'),e.style.getPropertyPriority('display')]);e.style.setProperty('display','none','important');}}}
  else{for(const[e,v,pr]of RND.hud||[]){if(v)e.style.setProperty('display',v,pr);else e.style.removeProperty('display');}RND.hud=[];}}
function rndMeasure(ms,until){return new Promise(res=>{let gOn=null;try{if(K11G.ok){gOn=K11G.on;K11G.on=true;K11G.n=0;}}catch(e){}const F=[];let last=performance.now();const t0=last;let r0dur=0;RND.rT=0;RND.rN=0;RND.rMax=0;RND.fT=0;RND.fN=0;try{profReset();}catch(e){}try{if(typeof dsgStart==='function')dsgStart();}catch(e){}let calls=0,tris=0,n=0;
  const tick=()=>{const now=performance.now();F.push(now-last);last=now;try{calls+=renderer.info.render.calls;tris+=renderer.info.render.triangles;n++;}catch(e){}
    if(until?(until()&&now-t0<ms):now-t0<ms){requestAnimationFrame(tick);return;}r0dur=now-t0;
    const s=(F.length>1?F.slice(1):F).sort((a,b)=>a-b),avg=s.reduce((a,b)=>a+b,0)/Math.max(1,s.length),p99=s[Math.floor(s.length*0.99)]||avg,p50=s[Math.floor(s.length/2)]||avg;
    const r={fps:+(1000/avg).toFixed(1),fpsMediana:+(1000/p50).toFixed(1),fps1pc:+(1000/p99).toFixed(1),msMedio:+avg.toFixed(1),msPeor:+(s[s.length-1]||0).toFixed(0),fotogramas:s.length,
      dibujoMs:+(RND.rT/Math.max(1,RND.fN||RND.rN)).toFixed(1),bucleMs:+(RND.fT/Math.max(1,RND.fN)).toFixed(1),dibujosPorImagen:+(RND.rN/Math.max(1,RND.fN)).toFixed(1),dibujoMaxMs:+RND.rMax.toFixed(0),llamadas:Math.round(calls/Math.max(1,n)),triangulosK:Math.round(tris/Math.max(1,n)/1000)};
    try{r.geometrias=renderer.info.memory.geometries;r.texturas=renderer.info.memory.textures;r.programas=(renderer.info.programs||[]).length;}catch(e){}
    try{if(performance.memory)r.memoriaMB=Math.round(performance.memory.usedJSHeapSize/1048576);}catch(e){}
    try{let v=0,bp=0;scene.traverseVisible(o=>{if(o.isSkinnedMesh)v++;});r.mallasConEsqueleto=v;r.personasModeloNuevo=BP.list?BP.list.filter(g=>g.visible).length:0;r.caminantes=walkers.length;}catch(e){}
    r.duracionS=+(r0dur/1000).toFixed(1);try{r.funcionesLentas=profReport(8);}catch(e){}
    try{if(gOn!==null){if(K11G.n>3)r.graficaMs=+K11G.ms.toFixed(1);K11G.on=gOn;}}catch(e){}
    // (informe 28) con 403 activo, su temporizador ocupa la gráfica y el de 279 no llega a medir: se usa el de 403
    try{if(r.graficaMs===undefined&&typeof GTQ!=='undefined'&&GTQ.ok&&GTQ.n>5)r.graficaMs=+GTQ.ms.toFixed(1);}catch(e){}
    try{if(typeof dsgStop==='function')r.tiempos=dsgStop();}catch(e){}   // 359: en qué se va el fotograma
    res(r);};requestAnimationFrame(tick);});}
// captura del lienzo justo después de dibujarse (en el mismo fotograma; sin conservar el búfer)
function rndShot(name,w){return new Promise(res=>{requestAnimationFrame(()=>{requestAnimationFrame(()=>{try{const c=renderer.domElement;w=w||480;const h=Math.round(c.height/c.width*w),t=document.createElement('canvas');t.width=w;t.height=h;t.getContext('2d').drawImage(c,0,0,w,h);RND.shots.push({name,img:t.toDataURL('image/jpeg',0.72)});}catch(e){}res();});});});}
function rndStations(){const P=PLACES||[],pick=[],re=MODE==='roma'?[/colis|anfit|flavi/i,/palat/i,/campo|marte|pante/i,/capit/i,/emporio|tiber|puerto/i]:[/^agora$/i,/^agora/i,/^(acropolis|parten)/i,/pire/i,/cerami|dipil/i,/pnyx|pnix/i,/academ|liceo/i];
  if(MODE!=='roma'&&typeof AG!=='undefined')pick.push({id:'agora',name:'Ágora',x:AG.x,z:AG.z});   // el Ágora no es un «place»
  // En Roma, el equivalente es la plaza del Foro Romano (no hay «place» con ese nombre: /^foro/ cogía el Foro de Augusto); se mide desde los Rostra, 25 m hacia la plaza
  if(MODE==='roma'){const r=P.find(q=>q.id==='ro_rostra');if(r)pick.push({id:'foro',name:'Foro Romano',x:r.x+25,z:r.z});}
  const nrm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'');   // «Ágora» y «Dípilon» llevan tilde (antes salía el Acrocorinto en lugar de la Acrópolis)
  for(const r of re){const p=P.find(q=>r.test(nrm(q.id))||r.test(nrm(q.name)));if(p&&!pick.includes(p))pick.push(p);}
  for(const p of P){if(pick.length>=5)break;if(!pick.includes(p)&&Math.abs(p.x)<7000&&Math.abs(p.z)<7000)pick.push(p);}return pick.slice(0,6);}
function rndGo(p,off,yawTo){const Pl=player;Pl.x=p.x+off[0];Pl.z=p.z+off[1];const dx=(yawTo?yawTo.x:p.x)-Pl.x,dz=(yawTo?yawTo.z:p.z)-Pl.z;Pl.yaw=Math.atan2(-dx,-dz);Pl.pitch=0.03;try{Pl.feet=floorAt(Pl.x,Pl.z);}catch(e){}try{closeDialog();}catch(e){}}
// prueba doble (11/12): «todo» = como está; «sinHoy» = sin la gente completa solo de cerca (373) ni el recorte de las aves (351);
// «sinNada» = además sin las piezas diminutas ni el recorte de las casas detalladas (372, lo del 10/12)
function rndDbl(){const G=typeof GCC!=='undefined'?GCC:{},A=typeof AVI!=='undefined'?AVI:{},E=typeof ESQ!=='undefined'?ESQ:{},V=typeof VGL!=='undefined'?VGL:{};
  return [['todo','Todo puesto',()=>{},()=>{}],['sinHoy','Sin lo de hoy (se recoloca toda la escena, vegetación lejana completa)',()=>{E._o=E.off;V._o=V.off;E.off=1;V.off=1;},()=>{E.off=E._o;V.off=V._o;}],
    ['sinNada','Sin lo de hoy ni lo de ayer (además, gente completa a cualquier distancia y aves sin recortar)',()=>{E._o=E.off;V._o=V.off;E.off=1;V.off=1;G.off=1;A.allLod=1;},()=>{E.off=E._o;V.off=V._o;delete G.off;delete A.allLod;}]];}
function rndDblTable(esc){const L=RND.log.filter(r=>r&&r.dbl&&r.dbl.todo);if(!L.length)return '';const C=rndDbl(),f=(r)=>r?(r.fps+' · '+(r.graficaMs===undefined?'—':r.graficaMs)+' · '+(r.triangulosK===undefined?'—':r.triangulosK)):'—';
  const avg=(k,q)=>{const v=L.map(r=>r.dbl[k]&&+r.dbl[k][q]).filter(x=>isFinite(x));return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length*10)/10:'—';};
  return '<h2>Prueba doble: lo de ayer y lo de hoy, sitio a sitio</h2><p>En cada sitio, tres medidas de 6 s seguidas (el orden cambia de un sitio a otro). En cada casilla: FPS medios · gráfica (ms) · triángulos (miles). Lo que aporta lo de hoy = «Todo puesto» − «Sin lo de hoy»; lo que aporta lo de ayer = «Sin lo de hoy» − «Sin lo de hoy ni lo de ayer».</p><table border="1" cellpadding="4" style="border-collapse:collapse;font-size:14px"><tr><th>Sitio</th>'+C.map(c=>'<th>'+esc(c[1])+'</th>').join('')+'</tr>'+
    L.map(r=>'<tr><td>'+esc(r.sitio)+'</td>'+C.map(c=>'<td>'+f(r.dbl[c[0]])+'</td>').join('')+'</tr>').join('')+
    '<tr><td><b>Media</b></td>'+C.map(c=>'<td><b>'+avg(c[0],'fps')+' · '+avg(c[0],'graficaMs')+' · '+avg(c[0],'triangulosK')+'</b></td>').join('')+'</tr></table>';}
// ---------------------------------------------------------------- informe 23: la comparación alterna
// Antes, cada ajuste se medía una vez y se comparaba con una sola medida tomada al principio; en el informe 23 todas las filas salían
// «mejor» que esa medida (el equipo se iba calentando) y dos medidas seguidas en el mismo sitio variaban de 20 a 33 FPS. Ahora cada cambio
// se mide sin y con, cuatro veces seguidas y alternando el orden (sin-con, con-sin, sin-con, con-sin), en dos sitios (el Ágora, donde manda el
// procesador, y la Puerta Hálade, donde manda la tarjeta gráfica), al principio de la prueba. De cada pareja sale cuántos ms por imagen
// ahorra el cambio; el informe da la media (anula una tendencia lineal) y el rango: si el rango pasa por cero, «no se nota».
// Informe 24: fila 0 de control (no cambia nada) y una fila con todo lo nuevo apagado a la vez.
function rndAlt(){const R=[];
  // v556: los estilos de dibujo (515). Aquí «con» = acuarela puesta; al acabar vuelve el estilo elegido
  if(typeof EAQ!=='undefined'&&EAQ.ok){const e0=eaqModo(),no=()=>eaqPon('normal');R.push(['Estilo · Acuarela ligera (aquí «con» = puesta; «sin» = dibujo normal)',no,()=>eaqPon('ligera'),()=>eaqPon(e0)]);R.push(['Estilo · Acuarela completa (aquí «con» = puesta; «sin» = dibujo normal)',no,()=>eaqPon('acuarela'),()=>eaqPon(e0)]);}
  // control: no cambia nada; si sale «ayuda» o «empeora», el método o el equipo engañan (mide el ruido de la propia prueba)
  R.push(['0 · Control: no cambia nada (lo que varía solo)',()=>{},()=>{}]);
  // todo lo de las v426-v427 que se puede apagar en marcha, a la vez: la respuesta más clara a «¿han servido?»
  // v577 (Salvar al procesador, tanda 2)
  if(typeof UNA!=='undefined'&&!UNA.off)R.push(['Tanda 2 del procesador (v577) apagada: cuatro capas en vez de una lista y matrices como antes',()=>{UNA.off=true;ESQ.wmOff=true;},()=>{UNA.off=false;ESQ.wmOff=false;}]);
  R.push(['Todo lo nuevo de las v426-v427 apagado a la vez (1, 3, 4, 6, 7, 11)',()=>{try{CPT.noSplit=1;}catch(e){}try{ECZ.inFoff=1;}catch(e){}try{mshAB(true);}catch(e){}try{GTN.off=true;}catch(e){}try{TN.xOff=1;}catch(e){}try{MDC.off=true;}catch(e){}},
    ()=>{try{delete CPT.noSplit;}catch(e){}try{ECZ.inFoff=ECZ.inF0;}catch(e){}try{mshAB(false);}catch(e){}try{GTN.off=false;}catch(e){}try{delete TN.xOff;}catch(e){}try{MDC.off=false;}catch(e){}}]);
  if(typeof CPT!=='undefined')R.push(['1 · Casas y muros: todas las copias con el modelo completo (como antes)',()=>{CPT.noSplit=1;},()=>{delete CPT.noSplit;}]);
  if(typeof ECZ!=='undefined')R.push(['3 · Casillas enteras en el encuadre sin comprobar pieza a pieza (apagado desde la v432; aquí «con» = encendido)',()=>{ECZ.inFoff=1;},()=>{ECZ.inFoff=0;},()=>{ECZ.inFoff=ECZ.inF0;}]);
  if(typeof mshAB==='function')R.push(['4 · Materiales sin compartir (como antes)',()=>{mshAB(true);},()=>{mshAB(false);}]);
  if(typeof GTN!=='undefined')R.push(['6 · Todos los ganchos del bucle en cada imagen (como antes)',()=>{GTN.off=true;},()=>{GTN.off=false;}]);
  if(typeof TN!=='undefined')R.push(['7 · Terreno lejano como antes',()=>{TN.xOff=1;},()=>{delete TN.xOff;}]);
  if(typeof VGL!=='undefined')R.push(['Vegetación lejana completa (como antes)',()=>{VGL._o=VGL.off;VGL.off=1;},()=>{VGL.off=VGL._o;}]);
  if(typeof VRC!=='undefined'&&!VRC.url)R.push(['13 · Tapado sin memoria ni descanso con la cámara quieta (como antes)',()=>{VRC.off=true;},()=>{VRC.off=false;}]);
  if(typeof QSB!=='undefined'&&!QSB.url)R.push(['15 · Todos los grupos revisados en cada imagen (como antes)',()=>{QSB.off=true;},()=>{QSB.off=false;}]);
  if(typeof QSB!=='undefined'&&!QSB.url&&QSB.pp)R.push(['16 · La gente lejana recolocada en cada imagen (como antes)',()=>{QSB.pp=false;QSB.pOn=false;},()=>{QSB.pp=true;}]);
  if(typeof CPT2!=='undefined'&&!CPT2.url)R.push(['14 · Detalle por distancia y pies en cada imagen (como antes)',()=>{CPT2.off=true;},()=>{CPT2.off=false;}]);
  if(typeof MGL!=='undefined'&&mglOn())R.push(['12 · Lo lejano (520-1.600 m) pieza a pieza, sin fusión lejana (como antes)',()=>{MGL.off=true;try{mg6Tick(0);}catch(e){}},()=>{MGL.off=false;try{mg6Tick(0);}catch(e){}}]);
  if(typeof MDC!=='undefined')R.push(['11 · Copias con el mismo material que las piezas sueltas (como antes)',()=>{MDC.off=true;},()=>{MDC.off=false;}]);
  // v433 (ideas de juegos populares): lo que se puede apagar en marcha
  R.push(['J · Todo lo de la v433 que se apaga en marcha (J1, J4, J6, J7, J8)',()=>{try{PSO.off=true;}catch(e){}try{LPL.off=true;}catch(e){}try{PBU.off=true;}catch(e){}try{WLOD._7=WLOD.j7;WLOD._8=WLOD.j8;WLOD.j7=false;WLOD.j8=false;}catch(e){}},
    ()=>{try{PSO.off=false;}catch(e){}try{LPL.off=false;}catch(e){}try{PBU.off=false;}catch(e){}try{WLOD.j7=WLOD._7;WLOD.j8=WLOD._8;}catch(e){}}]);
  if(typeof PSO!=='undefined'&&!PSO.off)R.push(['J1 · Orden de dibujo solo por material (como antes)',()=>{PSO.off=true;},()=>{PSO.off=false;}]);
  if(typeof LPL!=='undefined'&&!LPL.off)R.push(['J4 · Sin descarte en lista plana de los grupos quietos (como antes)',()=>{LPL.off=true;},()=>{LPL.off=false;}]);
  if(typeof PBU!=='undefined'&&!PBU.off)R.push(['J6 · Ganchos por turnos fijos, sin presupuesto (como antes)',()=>{PBU.off=true;},()=>{PBU.off=false;}]);
  if(typeof WLOD!=='undefined'&&(WLOD.j7||WLOD.j8))R.push(['J7-J8 · Paseantes: todos al mismo ritmo, sin paso fijo (como antes)',()=>{WLOD._7=WLOD.j7;WLOD._8=WLOD.j8;WLOD.j7=false;WLOD.j8=false;},()=>{WLOD.j7=WLOD._7;WLOD.j8=WLOD._8;}]);
  // v434 (más ideas de juegos populares): lo que se puede cambiar en marcha. K8 (ritmo de 30) no actúa durante la prueba.
  R.push(['K · Todo lo de la v434 que se apaga en marcha (K1, K2, K3-K4, K6, K7)',()=>{try{GLF.off=true;LRE.off=true;FDL.off3=FDL.off4=true;QFR.off=true;ESN.off=true;esnApply();}catch(e){}},
    ()=>{try{GLF.off=false;LRE.off=false;FDL.off3=FDL.off4=false;QFR.off=false;ESN.off=false;esnApply();}catch(e){}}]);
  if(typeof LRE!=='undefined'&&!LRE.off)R.push(['K2 · Recorrer la escena en cada imagen (como antes)',()=>{LRE.off=true;},()=>{LRE.off=false;}]);
  if(typeof FDL!=='undefined'&&!(FDL.off3&&FDL.off4))R.push(['K3-K4 · Lo lejano de verdad, sin fotos (como antes)',()=>{FDL._3=FDL.off3;FDL._4=FDL.off4;FDL.off3=FDL.off4=true;},()=>{FDL.off3=FDL._3;FDL.off4=FDL._4;}]);
  if(typeof GLF!=='undefined'&&!GLF.off)R.push(['K1 · La gente lejana escondida dentro de la escena (como antes)',()=>{GLF.off=true;},()=>{GLF.off=false;}]);
  if(typeof ESN!=='undefined'&&!ESN.off&&ESN.act)R.push(['K6 · Resolución baja estirada por el navegador, sin nitidez (como antes)',()=>{ESN.off=true;esnApply();},()=>{ESN.off=false;esnApply();}]);
  if(typeof CAL!=='undefined'&&!CAL.off)R.push(['K5 · Calima a 1.150 m puesta (aquí «con» = puesta; normalmente solo si el equipo va justo)',()=>{CAL.force=false;},()=>{CAL.force=true;},()=>{CAL.force=false;}]);
  if(typeof QFR!=='undefined'&&!QFR.off)R.push(['K7 · Orden de dibujo siempre por sombreador (como antes)',()=>{QFR.off=true;},()=>{QFR.off=false;}]);
  if(typeof ESQ!=='undefined')R.push(['Escena: recolocar todos los objetos en cada imagen (como antes)',()=>{ESQ._o=ESQ.off;ESQ.off=1;},()=>{ESQ.off=ESQ._o;}]);
  return R;}
const rndMed=a=>{const b=a.filter(x=>isFinite(x)).sort((x,y)=>x-y);return b.length?b[Math.floor(b.length/2)]:undefined;};
async function rndPairs(sin,con,sinFirst,settle,ms){const S=[],C=[];
  // informe 24: con 3 parejas (2 en un orden y 1 en el otro) una tendencia (el equipo que se calienta, la ciudad que acaba de cargar)
  // cargaba la diferencia siempre hacia el mismo lado. Con 4 parejas alternas (sin-con, con-sin, sin-con, con-sin) y la MEDIA de las
  // diferencias, una tendencia lineal se anula
  for(let k=0;k<4;k++){const ord=((k%2===0)===sinFirst)?['sin','con']:['con','sin'];
    for(const w of ord){if(w==='sin')sin();try{await rndWait(settle);const m=await rndMeasure(ms);(w==='sin'?S:C).push(m);}finally{if(w==='sin')con();}}}
  const d=S.map((x,i)=>+(x.msMedio-C[i].msMedio).toFixed(1)),q=(A,k)=>rndMed(A.map(x=>x[k]));
  return {fpsSin:q(S,'fps'),fpsCon:q(C,'fps'),msAhorro:+(d.reduce((s,x)=>s+x,0)/d.length).toFixed(1),min:Math.min(...d),max:Math.max(...d),pares:d,gSin:q(S,'graficaMs'),gCon:q(C,'graficaMs'),bSin:q(S,'bucleMs'),bCon:q(C,'bucleMs'),
    dSin:q(S,'dibujoMs'),dCon:q(C,'dibujoMs'),triSin:q(S,'triangulosK'),triCon:q(C,'triangulosK'),llSin:q(S,'llamadas'),llCon:q(C,'llamadas'),p1Sin:q(S,'fps1pc'),p1Con:q(C,'fps1pc')};}
async function rndAltRun(st){RND.alt=[];const nrm=x=>String(x||'').normalize('NFD').replace(/[̀-ͯ]/g,'');
  const ag=st.find(p=>p.id==='agora')||st[0],ha=st.find(p=>/halade/i.test(nrm(p.name))||/halade/i.test(nrm(p.id)))||st[st.length-1];
  const rows=rndAlt(),sites=[ag,ha].filter((p,i,a)=>p&&a.indexOf(p)===i),tot=rows.length*sites.length+1;let c=0;
  for(const p of sites){clock.h=11;rndGo(p,[18,18]);await rndWait(9000);
    for(let r=0;r<rows.length;r++){const[n,sin,con]=rows[r];c++;RND.errAt='comparación: '+n+' · '+(p.name||p.id);
      rndBanner('Prueba de rendimiento · comparando cambios '+c+' de '+tot+' ('+(p.name||p.id)+')<br>No toques nada.');
      try{const R=await rndPairs(sin,con,r%2===0,1500,2500);R.n=n;R.sitio=p.name||p.id;RND.alt.push(R);}catch(e){RND.alt.push({n,sitio:p.name||p.id,error:String(e&&e.message||e)});}finally{try{if(rows[r][3])rows[r][3]();}catch(e){}}}}
  // 9 · las lámparas, de noche en el Ágora (cambiar cuántas luces cuentan recompila los sombreadores: más tiempo para asentarse)
  if(typeof LMP!=='undefined'&&ag){c++;clock.h=22;rndGo(ag,[18,18]);RND.errAt='comparación: lámparas de noche';rndBanner('Prueba de rendimiento · comparando cambios '+c+' de '+tot+' (Ágora de noche)<br>No toques nada.');await rndWait(9000);
    const on0=LMP.on;try{const R=await rndPairs(()=>{LMP.on=false;},()=>{LMP.on=on0;},true,4000,2500);R.n='9 · Todas las lámparas con luz (como antes)';R.sitio=(ag.name||'Ágora')+' de noche';RND.alt.push(R);}catch(e){}finally{LMP.on=on0;}clock.h=11;}}
function rndAltTable(esc){const L=RND.alt||[];if(!L.length)return '';const v=x=>x===undefined||x===null||!isFinite(x)?'—':x;
  const ver=r=>r.error?'error':r.min>0?'<b>ayuda</b>':r.max<0?'<b>empeora</b>':'no se nota';
  return '<h2>Comparación alterna: cada cambio, sin y con, cuatro veces</h2><p>Cada fila: cuatro parejas de medidas de 2,5 s seguidas («sin» = como antes, «con» = como está ahora), alternando el orden. La fila 0 no cambia nada: dice cuánto varía la prueba sola. «ms ahorrados» = ms por imagen sin − con, en cada pareja (media, y entre corchetes la peor y la mejor pareja): si el rango pasa por cero, no se distingue del ruido. Los cambios 2 (envolturas), 5 (textura y tinte en los vértices), 8 (sombreadores antes) y 10 (menos basura por imagen) no se pueden encender y apagar en marcha: se ven en el desglose, en las llamadas, en las llegadas y en el 1 % peor.</p>'+
    '<table border="1" cellpadding="4" style="border-collapse:collapse;font-size:13px"><tr><th>Cambio quitado en «sin»</th><th>Sitio</th><th>FPS sin → con</th><th>ms ahorrados por imagen</th><th>Veredicto</th><th>Fotograma del juego (ms) sin → con</th><th>Dibujo (ms) sin → con</th><th>Gráfica (ms) sin → con</th><th>Llamadas sin → con</th><th>Triángulos (miles) sin → con</th><th>1 % peor sin → con</th></tr>'+
    L.map(r=>'<tr><td>'+esc(r.n)+'</td><td>'+esc(r.sitio)+'</td>'+(r.error?'<td colspan="9">'+esc(r.error)+'</td>':'<td>'+v(r.fpsSin)+' → '+v(r.fpsCon)+'</td><td>'+v(r.msAhorro)+' ['+v(r.min)+' … '+v(r.max)+']</td><td>'+ver(r)+'</td><td>'+v(r.bSin)+' → '+v(r.bCon)+'</td><td>'+v(r.dSin)+' → '+v(r.dCon)+'</td><td>'+v(r.gSin)+' → '+v(r.gCon)+'</td><td>'+v(r.llSin)+' → '+v(r.llCon)+'</td><td>'+v(r.triSin)+' → '+v(r.triCon)+'</td><td>'+v(r.p1Sin)+' → '+v(r.p1Con)+'</td>')+'</tr>').join('')+'</table>';}
async function rndRun(){if(RND.on)return;RND.on=true;RND.log=[];RND.shots=[];RND.ab=[];const sys=rndSys(),h0=clock.h;rndFlag('');
  try{
    rndBanner('Prueba de rendimiento: espera a que carguen los personajes… <b>No toques nada.</b>');
    for(let i=0;i<40&&!(BP.ready&&(!BPH.N||Object.keys(BPH.tpl).length>=3));i++)await rndWait(1500);
    const st=rndStations();
    try{await rndAltRun(st);}catch(e){RND.altErr=String(e&&e.message||e);}
    for(let i=0;i<st.length;i++){const p=st[i];RND.errAt='sitio: '+(p.name||p.id);rndBanner('Prueba de rendimiento · sitio '+(i+1)+' de '+st.length+': '+(p.name||p.id)+'<br>No toques nada.');
      clock.h=11;rndGo(p,[18,18]);await rndWait(10000);const r=await rndMeasure(8000);r.sitio=p.name||p.id;RND.log.push(r);await rndShot(r.sitio,420);
      }
    // mejora 1 (22/12): 5 destinos seguidos y vuelta, apuntando la memoria (490)
    if(typeof cpmTour==='function'){try{await cpmTour(st);}catch(e){}}
    // fotos de los personajes de cerca, en el primer sitio
    const p0=st[0];if(p0){rndGo(p0,[18,18]);await rndWait(4000);
      // (informe 23: la tabla «¿qué ajuste ayuda más?» la sustituye la comparación alterna del principio)
      // personajes de cerca (para revisar brazos, barba y ropa en este ordenador)
      rndBanner('Prueba de rendimiento · fotos de los personajes de cerca…');RND.errAt='fotos de personajes';
      const Pl=player,fx=-Math.sin(Pl.yaw),fz=-Math.cos(Pl.yaw),sx=Math.cos(Pl.yaw),sz=-Math.sin(Pl.yaw),made=[];
      const kinds=MODE==='roma'?[['tunicado',{scale:0.85}],['togado',{}],['romana',{}],['legionario',{}]]:[['obrero',{scale:0.85}],['ciudadano',{}],['mujer',{}],['hoplita',{}]];
      kinds.forEach(([k,c],j)=>{try{const g=bpMake(k,c);if(!g)return;const o=(j-1.5)*0.85,x=Pl.x+fx*2.6+sx*o,z=Pl.z+fz*2.6+sz*o;g.position.set(x,floorAt(x,z),z);g.rotation.y=Pl.yaw;scene.add(g);made.push(g);}catch(e){}});
      Pl.pitch=0.12;await rndWait(4000);await rndShot('Personajes de cerca (de frente)',900);
      for(const g of made)g.rotation.y=Pl.yaw+Math.PI*0.5;await rndWait(1500);await rndShot('Personajes de cerca (de lado)',900);
      for(const g of made)g.rotation.y=Pl.yaw+Math.PI;await rndWait(1500);await rndShot('Personajes de cerca (de espaldas)',900);
      for(const g of made){scene.remove(g);try{BP_YOUNG&&BP_YOUNG.delete(g);}catch(e){}}}
  }catch(e){RND.log.push({error:String(e&&e.message||e)});}
  clock.h=h0;RND.on=false;rndBanner('');rndReport(sys);}
// FASE 0 DEL PLAN (13/12): METAS POR NIVEL. Como las versiones para consolas pequeñas (Switch: 720p y 30 FPS fijos), cada nivel tiene un
// presupuesto: llamadas de dibujo, triángulos, ms de nuestras propias capas (envolturas del dibujo y ganchos del bucle) y FPS. La tabla
// dice en cada sitio qué se cumple y qué no: así se sabe cuándo parar y qué sobra. RND_META[nivel] = [llamadas, miles de triángulos, ms de capas, FPS]
const RND_META={bajo:[250,350,8,25],medio:[400,600,6,30],alto:[700,1200,5,45]};
function rndCapas(r){const T=r&&r.tiempos;if(!T||!T.L)return null;let s=0;for(const[k,v]of T.L)if(/^dibujo · envoltura|^gancho /.test(k))s+=v;return +s.toFixed(1);}
function rndMetaTable(esc){let tier='alto';try{tier=k9Tier();}catch(e){}const M=RND_META[tier]||RND_META.alto,L=(RND.log||[]).filter(r=>r&&r.sitio);if(!L.length)return '';
  const cell=(v,lim,menos)=>{if(v===undefined||v===null||!isFinite(v))return '<td>—</td>';const ok=menos?v<=lim:v>=lim;return '<td style="background:'+(ok?'#cfe8c4':'#f2c9c0')+'">'+v+(ok?' ✓':' ✗')+'</td>';};
  let nOk=0;const rows=L.map(r=>{const c=rndCapas(r),ok=[r.llamadas<=M[0],r.triangulosK<=M[1],c!==null&&c<=M[2],r.fps>=M[3]];if(ok.every(Boolean))nOk++;
    return '<tr><td>'+esc(r.sitio)+'</td>'+cell(r.llamadas,M[0],1)+cell(r.triangulosK,M[1],1)+cell(c,M[2],1)+cell(r.fps,M[3],0)+'</tr>';}).join('');
  return '<h2>Metas del nivel «'+esc(tier)+'»</h2><p>Presupuesto de este nivel: como mucho '+M[0]+' llamadas de dibujo, '+M[1]+' mil triángulos y '+M[2]+' ms por imagen en nuestras propias capas (envolturas del dibujo y ganchos del bucle), y al menos '+M[3]+' FPS. Cumplen todo: '+nOk+' de '+L.length+' sitios.</p><table border="1" cellpadding="4" style="border-collapse:collapse;font-size:14px"><tr><th>Sitio</th><th>Llamadas</th><th>Triángulos (miles)</th><th>Capas propias (ms)</th><th>FPS</th></tr>'+rows+'</table>';}
async function rndReport(sys){const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const cols=['sitio','fps','fps1pc','msPeor','bucleMs','dibujoMs','graficaMs','llamadas','triangulosK','personasModeloNuevo','mallasConEsqueleto','memoriaMB'],cn={sitio:'Sitio',fps:'FPS medios',fps1pc:'FPS en el 1 % peor',msPeor:'Peor fotograma (ms)',bucleMs:'Fotograma del juego (ms)',dibujoMs:'Dibujo (ms)',graficaMs:'Gráfica (ms)',llamadas:'Llamadas de dibujo',triangulosK:'Triángulos (miles)',personasModeloNuevo:'Personas modelo nuevo',mallasConEsqueleto:'Mallas animadas',memoriaMB:'Memoria (MB)'};
  const tr=r=>'<tr>'+cols.map(c=>'<td>'+esc(r[c]===undefined?'—':r[c])+'</td>').join('')+'</tr>';
  const html='<!doctype html><meta charset="utf-8"><title>Prueba de rendimiento · Nóstos</title><body style="font-family:Georgia,serif;max-width:980px;margin:auto;padding:16px;background:#f4ede0;color:#2b231c">'+
    '<h1>Prueba de rendimiento · Nóstos</h1><p>'+new Date().toLocaleString()+'. Sube este archivo a la conversación para que se pueda optimizar el juego para este ordenador.</p>'+
    '<h2>Ordenador</h2><ul>'+Object.entries(sys).map(([k,v])=>'<li><b>'+esc(k)+'</b>: '+esc(v)+'</li>').join('')+'</ul>'+
    '<h2>Carga (segundos desde que se abrió la página)</h2><table border="1" cellpadding="4" style="border-collapse:collapse;font-size:14px"><tr><th>Momento</th><th>s desde que se abrió</th><th>s desde que se pulsó Historia / Libre</th></tr>'+(()=>{const c=(RND.tl||[]).find(x=>x[0]==='pulsado Historia / Libre'),tc=c?c[1]:null;return (RND.tl||[]).slice().sort((a,b)=>a[1]-b[1]).map(([n,t])=>'<tr><td>'+esc(n)+'</td><td>'+(t/1000).toFixed(1)+'</td><td>'+(tc!==null&&t>=tc?((t-tc)/1000).toFixed(1):'—')+'</td></tr>').join('');})()+'</table>'+
    '<h2>Vuelo de entrada</h2>'+(RND.vuelo?'<table border="1" cellpadding="4" style="border-collapse:collapse;font-size:14px"><tr><th>Duración (s)</th><th>FPS medios</th><th>FPS en el 1 % peor</th><th>Peor fotograma (ms)</th><th>Fotograma del juego (ms)</th><th>Dibujo (ms)</th><th>Gráfica (ms)</th><th>Llamadas</th><th>Triángulos (miles)</th></tr><tr>'+[RND.vuelo.duracionS,RND.vuelo.fps,RND.vuelo.fps1pc,RND.vuelo.msPeor,RND.vuelo.bucleMs,RND.vuelo.dibujoMs,RND.vuelo.graficaMs,RND.vuelo.llamadas,RND.vuelo.triangulosK].map(v=>'<td>'+esc(v===undefined?'—':v)+'</td>').join('')+'</tr></table><pre style="white-space:pre-wrap;font-size:12px">'+esc(RND.vuelo.funcionesLentas||'')+'</pre>':'<p>'+esc(RND.vueloNo||'No se midió.')+'</p>')+
    rndAltTable(esc)+rndMetaTable(esc)+'<h2>Por sitios</h2><table border="1" cellpadding="4" style="border-collapse:collapse;font-size:14px"><tr>'+cols.map(c=>'<th>'+cn[c]+'</th>').join('')+'</tr>'+RND.log.map(tr).join('')+'</table>'+rndDblTable(esc)+(typeof f0Table==='function'?f0Table(RND.log.concat(RND.mec||[]),esc):'')+
    (RND.mec&&RND.mec.length?'<h2>Mecánicas</h2><p>Cada una: los 3 primeros segundos («entrada»: el tirón de cargar o construir lo nuevo) y luego 7 s moviéndose.</p><table border="1" cellpadding="4" style="border-collapse:collapse;font-size:14px"><tr><th>Mecánica</th><th>FPS medios</th><th>FPS en el 1 % peor</th><th>Peor fotograma (ms)</th><th>Entrada: peor fotograma (ms)</th><th>Entrada: FPS</th><th>Sombreadores nuevos</th><th>Fotograma del juego (ms)</th><th>Dibujo (ms)</th><th>Gráfica (ms)</th><th>Llamadas</th><th>Triángulos (miles)</th><th>Mallas animadas</th><th>Nota</th></tr>'+RND.mec.map(r=>'<tr>'+[r.mec,r.fps,r.fps1pc,r.msPeor,r.entradaPeorMs,r.entradaFps,r.programasNuevos,r.bucleMs,r.dibujoMs,r.graficaMs,r.llamadas,r.triangulosK,r.mallasConEsqueleto,r.nota||''].map(v=>'<td>'+esc(v===undefined?'—':v)+'</td>').join('')+'</tr>').join('')+'</table>':'')+
    (RND.ab.length?'<h2>¿Qué ajuste ayuda más?</h2><table border="1" cellpadding="4" style="border-collapse:collapse;font-size:14px"><tr><th>Ajuste</th><th>FPS medios</th><th>FPS en el 1 % peor</th><th>Dibujo (ms)</th><th>Fotograma del juego (ms)</th><th>Gráfica (ms)</th></tr>'+RND.ab.map(([n,r])=>'<tr><td>'+esc(n)+'</td><td>'+r.fps+'</td><td>'+r.fps1pc+'</td><td>'+r.dibujoMs+'</td><td>'+(r.bucleMs===undefined?'—':r.bucleMs)+'</td><td>'+(r.graficaMs===undefined?'—':r.graficaMs)+'</td></tr>').join('')+'</table>':'')+
    (typeof cpmTable==='function'?cpmTable(esc)+cpmMemTable(esc):'')+'<h2>Funciones que más tardan</h2>'+(typeof SEAL2!=='undefined'?'<p>Sellado de paredes: '+(SEAL2.done?'terminado':'en marcha')+' · pasadas '+(SEAL2.runs||1)+' · zonas '+(SEAL2.zones||1)+' · muros '+(SEAL2.n.box+SEAL2.n.seg+SEAL2.n.circ)+'</p>':'')+(typeof p11Report2==='function'?'<p>'+esc(p11Report2())+'</p>':'')+RND.log.concat(RND.mec||[]).filter(r=>r.sitio||r.funcionesLentas).map(r=>'<h3>'+esc(r.sitio||r.mec||'')+'</h3><pre style="white-space:pre-wrap;font-size:12px">'+esc(r.funcionesLentas||r.error||'')+'</pre>').join('')+
    (RND.errs&&RND.errs.size?'<h2>Errores durante la prueba</h2><table border="1" cellpadding="4" style="border-collapse:collapse;font-size:12px"><tr><th>Veces</th><th>Dónde estaba la prueba</th><th>Error</th></tr>'+[...RND.errs].sort((a,b)=>b[1].n-a[1].n).slice(0,30).map(([k,E])=>'<tr><td>'+E.n+'</td><td>'+esc(E.en)+'</td><td>'+esc(k)+'</td></tr>').join('')+'</table>':'<h2>Errores durante la prueba</h2><p>Ninguno.</p>')+
    '<h2>Contexto gráfico</h2>'+(RND.ctx&&RND.ctx.length?'<p>La tarjeta gráfica se reinició durante la prueba (mientras, no se dibuja nada):</p><ul>'+RND.ctx.map(([k,en,t])=>'<li>'+esc(k)+' a los '+t+' s · '+esc(en)+'</li>').join('')+'</ul>':'<p>Sin pérdidas.</p>')+
    '<h2>Capturas</h2>'+RND.shots.map(s=>'<figure><img src="'+s.img+'" style="max-width:100%"><figcaption>'+esc(s.name)+'</figcaption></figure>').join('')+
    '<h2>Datos</h2><pre id="datos" style="white-space:pre-wrap;font-size:11px">'+esc(JSON.stringify({sys,carga:RND.tl,vuelo:RND.vuelo||RND.vueloNo,sitios:RND.log,mecanicas:RND.mec||[],ajustes:RND.ab,comparacion:RND.alt||[],contexto:RND.ctx||[],capas:(typeof cpmRows==='function'?{prueba:cpmRows(true).slice(0,60),fuera:cpmRows(false).slice(0,60),imagenes:CPM.frames}:null),memoria:(typeof CPM!=='undefined'?CPM.mem:[]),errores:[...(RND.errs||new Map())].map(([k,E])=>[E.n,E.en,k])},null,1))+'</pre></body>';
  const fn='rendimiento_nostos_'+MODE+'.html';
  const save=async()=>{try{const dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null;if(dl){await dl.save({filename:fn,data:html});return;}}catch(e){}
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download=fn;document.body.appendChild(a);a.click();a.remove();};
  const avg=RND.log.filter(r=>r.fps).map(r=>r.fps);const m=avg.length?(avg.reduce((a,b)=>a+b,0)/avg.length).toFixed(0):'?';
  const o=eduOverlay('rndBox','Prueba de rendimiento terminada','<p>Media: <b>'+m+' FPS</b> en '+avg.length+' sitios.</p><p>Descarga el informe y súbelo a la conversación: lleva los números de este ordenador y fotos de los personajes de cerca.</p><div id="rndO"></div>');
  try{$('rndO').appendChild(mgBtn('Descargar el informe',save));}catch(e){}
  save();}
// La prueba se prepara recargando la página (así el medidor de funciones de 128 está activo desde el principio y se mide la carga entera).
// Tras recargar se elige sola la misma época; en la pantalla de inicio se pulsa «Historia» o «Libre» y la prueba mide, por orden: la carga
// (momentos clave y cuándo llegan los modelos de los personajes), el vuelo de entrada del mochuelo o del águila, y luego los sitios.
function rndStart(){rndFlag(MODE||'atenas');toast('La página se recargará para preparar la prueba. Cuando aparezcan los botones, pulsa <b>Historia</b> o <b>Libre</b> y no toques nada más.');setTimeout(()=>location.reload(),2200);}
// botón en la pantalla de inicio (antes de elegir Historia o Libre)
function rndStartBtn(){const armed=!!rndFlag(),t=armed?'Prueba de rendimiento preparada: pulsa Historia o Libre':'Prueba de rendimiento';
  try{const S=document.querySelector('#start .startbtns');if(S&&!$('rndStartB')){const b=document.createElement('button');b.id='rndStartB';b.className='ghost';b.textContent=t;b.onclick=()=>{if(!rndFlag())rndStart();};S.appendChild(b);}else if($('rndStartB'))$('rndStartB').textContent=t;}catch(e){}}
{const f=introStep2;introStep2=function(){const r=f.apply(this,arguments);try{const L=INTRO.el&&INTRO.el.querySelector('.ilinks');if(L&&!L.querySelector('.rndL')){const b=document.createElement('button');b.className='rndL';
  const armed=!!rndFlag();b.textContent=armed?'Prueba de rendimiento preparada: pulsa Historia o Libre':'Prueba de rendimiento';b.onclick=()=>{if(!rndFlag())rndStart();};L.appendChild(b);}
  if(rndFlag())rndBanner('Prueba de rendimiento preparada: pulsa <b>Historia</b> o <b>Libre</b> y después no toques nada (unos 8 minutos).');}catch(e){}return r;};}
setTimeout(rndStartBtn,0);
// momentos de la carga: se apuntan la primera vez que se cumplen (cada 200 ms)
RND.tl=[];RND.tlSeen=new Set();
function rndMark(n,t){if(RND.tlSeen.has(n))return;RND.tlSeen.add(n);RND.tl.push([n,t===undefined?performance.now():t]);}
function rndPoll(){try{
  try{for(const[n,t]of PROF.marks)rndMark('arranque: '+n,t);}catch(e){}
  if($('go')&&!$('go').disabled)rndMark('botones Historia / Libre activos');
  if(typeof INTRO!=='undefined'&&INTRO.step>=1)rndMark('presentación: botones visibles');
  try{for(const k of BP_MODE[MODE]||[]){if(BP1.tpl[k])rndMark('personaje '+k+': modelo de una malla');if(BP1.low[k])rndMark('personaje '+k+': versión aligerada');if(BP.tpl&&BP.tpl[k])rndMark('personaje '+k+': modelo por piezas');if(IMB.tex&&IMB.tex[k])rndMark('personaje '+k+': figuras lejanas');}}catch(e){}
  try{for(const b in PJV[MODE]||{})for(const[v]of PJV[MODE][b]){if(BP1.tpl[v])rndMark('variante '+v+': modelo');if(P8.bake[v]&&P8.bake[v]!=='…')rndMark('variante '+v+': figuras lejanas');}}catch(e){}
  try{if(BP.ready)rndMark('personajes de Blender listos (BP.ready)');}catch(e){}
  try{if(Object.keys(BPH.tpl).length>=3)rndMark('cabezas y cuerpos (BPH) listos');}catch(e){}
  try{if(PJ9.tex&&PJ9.tex.value)rndMark('caras nuevas cargadas');}catch(e){}
  try{if(PJ9.reg>0)rndMark('primera persona con el acabado nuevo');if(PJ9.reg>=40)rndMark('40 personas con el acabado nuevo');}catch(e){}
  try{if(BP.list&&BP.list.some(g=>g.visible))rndMark('primera persona de Blender visible');}catch(e){}
  try{if(AV.tpl)rndMark('aves de Blender (mochuelo, águila…)');}catch(e){}
  try{if(PJ10.atlas===2)rndMark('atlas único de personajes');}catch(e){}
  if(typeof ui!=='undefined'&&ui==='play')rndMark('dentro de la partida');
  try{if(VUELO.on)rndMark('vuelo de entrada: empieza');else if(RND.tlSeen.has('vuelo de entrada: empieza'))rndMark('vuelo de entrada: termina');}catch(e){}
}catch(e){}}
// preparada: medir desde la carga, forzar el vuelo de entrada y, al acabar, recorrer los sitios
if(rndFlag()){RND.poll=setInterval(rndPoll,200);
  {const f=vueloOK;vueloOK=function(){return rndFlag()?true:f.apply(this,arguments);};}
  {const f=startGame;startGame=function(){rndMark('pulsado Historia / Libre');rndBanner('Prueba de rendimiento en marcha: <b>no toques nada</b>. Si sale el cuadro del nombre, ciérralo y sigue sin tocar.');return f.apply(this,arguments);};}
  (async()=>{while(!RND.tlSeen.has('pulsado Historia / Libre'))await rndWait(100);   // el vuelo empieza antes de que ui sea 'play' (quinto informe: no se midió)
    // el vuelo espera a que se cierre el cuadro del nombre en una partida nueva: hasta 90 s
    const t0=performance.now();while(!VUELO.on&&performance.now()-t0<90000)await rndWait(100);
    if(VUELO.on){RND.meas=true;try{RND.vuelo=await rndMeasure(120000,()=>VUELO.on);}finally{RND.meas=false;}rndMark('vuelo de entrada: termina');}
    else RND.vueloNo='El vuelo de entrada no empezó en 90 s (¿quedó abierto el cuadro del nombre?).';
    {const t1=performance.now();while(!(typeof ui!=='undefined'&&ui==='play')&&performance.now()-t1<60000)await rndWait(250);}
    await rndWait(3000);await rndRun();setTimeout(()=>clearInterval(RND.poll),1000);})();}
{const f=gmDo;gmDo=function(k){if(k==='rend'){try{gmClose&&gmClose();}catch(e){}rndStart();return;}return f.apply(this,arguments);};}
