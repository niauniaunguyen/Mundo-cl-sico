// ============================================================ IDEAS DE JUEGOS (15/12) · N5 + N6: SOMBREADORES DE TODA LA ESCENA, EN PARALELO Y SIN ESPERAR
// Los juegos de PC actuales (el «PSO precaching» de Unreal 5, la caché de sombreadores de Fortnite o de Call of Duty, que compila al
// empezar) preparan durante la carga TODOS los sombreadores que la escena va a usar, en varios hilos, en vez de compilarlos al verlos.
// En el navegador eso es KHR_parallel_shader_compile: la tarjeta compila en segundo plano y se le puede preguntar «¿ya está?» sin
// esperar. three.js (r128) no la usa: al preparar un material le pide al programa la lista de sus uniformes (getProgramParameter
// ACTIVE_UNIFORMS), y esa pregunta obliga a esperar a que termine de compilar y enlazar. Por eso 379 compila de uno en uno y cada uno
// es un tirón (Egina, informe 28: 14 programas nuevos, 4,7 s).
// Aquí:
//  · N6, compilar sin esperar: mientras este módulo prepara un material, esa pregunta, si el programa aún no está enlazado, se corta
//    (un error que se recoge aquí mismo): three.js ya ha creado el programa y lo ha guardado en el material, pero no espera por él.
//    Cuando ese material se dibuje de verdad, three.js vuelve a preguntar y, si ya terminó en segundo plano, no hay espera.
//  · N5, toda la escena al cargar: en cuanto hay partida, se recorre toda la escena (2.000 objetos por imagen, con 4 ms como mucho; 12 en
//    menús, diálogos, viajes y durante la pantalla de carga) y se prepara cada material que no tenga ningún programa todavía
//    (con la primera pieza que lo usa), con las luces que cuentan (LMP.S lámparas fijas: ya no cambia su número). Después, una vuelta cada 20 s para lo
//    que aparece (destinos, escenas, interiores). El orden: primero lo que está a menos de 600 m de la cámara.
//  · Sin la extensión no se corta nada: entonces solo se adelanta el trabajo en los momentos tranquilos (como 379, pero de toda la escena).
// ?pp=0 (o ?nuevo=0) lo apaga; PSC.off en marcha. Prefijo psc.
const PSC={off:/[?&](pp|nuevo)=0/.test(location.search),ext:null,gl:null,arm:false,tok:new Error('psc'),T:new THREE.Scene(),seen:new Set(),
  st:null,near:[],far:[],pass:0,lastPass:0,n:0,cut:0,ms:0,max:0,pend:[],done:0,waitMs:0,waitMax:0,drawnEarly:0,err:null};
PSC.tok.psc=1;
function pscErr(e){if(!PSC.err)PSC.err=String(e&&e.message||e).slice(0,140);}
try{const gl=renderer.getContext();PSC.gl=gl;PSC.ext=gl.getExtension('KHR_parallel_shader_compile');
  const gp=gl.getProgramParameter;PSC.gp=gp;
  gl.getProgramParameter=function(p,n){if(PSC.arm&&n===35718&&PSC.ext&&gp.call(this,p,0x91B1)===false){PSC.cut++;PSC.lastCut=p;throw PSC.tok;}return gp.apply(this,arguments);};}
catch(e){pscErr(e);}
SVE.ok=true;   // 357b ya puede usar lo de arriba
// la clave de una combinación: material y lo que cambia el programa según la pieza
function pscKey(o,m){return m.uuid+(o.isInstancedMesh?'i':'')+(o.isSkinnedMesh?'s':'')+(o.isPoints?'p':'')+(o.isLine?'l':'')+(o.isSprite?'S':'')+
  (o.geometry&&o.geometry.attributes&&o.geometry.attributes.color?'c':'')+(o.instanceColor?'C':'')+(o.receiveShadow?'r':'');}
function pscNeeds(o){const M=o.material;if(!M)return false;const L=Array.isArray(M)?M:[M];let need=false;
  for(const m of L){if(!m||!m.isMaterial||!m.visible)continue;const k=pscKey(o,m);if(PSC.seen.has(k))continue;PSC.seen.add(k);
    // solo materiales que aún no tienen ningún programa: su primer dibujo de verdad rehace todo (no se toca nada de lo que ya se dibuja)
    const P=renderer.properties.get(m);if(!P.programs||P.programs.size===0)need=true;}return need;}
// preparar una pieza: escena de paso con las luces y la pieza (como 379); el corte se recoge aquí
function pscOne(o){const T=PSC.T,progs=renderer.info.programs,p0=progs?progs.length:0,t0=performance.now();
  let lights=[];try{lights=pcsLights();}catch(e){for(const c of scene.children)if(c.isLight&&c.visible)lights.push(c);}
  const par=o.parent;
  try{T.fog=scene.fog;T.environment=scene.environment||null;T.children=lights.concat([o]);PSC.arm=true;renderer.compile(T,camera);}
  catch(e){if(e!==PSC.tok)pscErr(e);}
  finally{PSC.arm=false;T.children=[];if(o.parent!==par)o.parent=par;}
  const d=performance.now()-t0;PSC.ms+=d;if(d>PSC.max)PSC.max=d;
  if(progs&&progs.length>p0){for(let i=p0;i<progs.length;i++){PSC.n++;if(PSC.ext)PSC.pend.push({p:progs[i],t:performance.now()});}}}
// recorrido por trozos de toda la escena (pila), separando lo cercano de lo lejano
function pscWalk(lim){if(!PSC.st){PSC.st=[scene];PSC.pass++;}const S=PSC.st,cp=camera.position;let k=0;
  while(S.length&&k<lim){const o=S.pop();k++;if(!o.visible&&o!==scene)continue;const ch=o.children;for(let i=ch.length-1;i>=0;i--)S.push(ch[i]);
    if((o.isMesh||o.isPoints||o.isLine||o.isSprite)&&o.material&&pscNeeds(o)){const e=o.matrixWorld.elements;let x=e[12],z=e[14];
      const g=o.geometry;if(g&&g.boundingSphere&&x===0&&z===0){x=g.boundingSphere.center.x;z=g.boundingSphere.center.z;}
      ((x-cp.x)**2+(z-cp.z)**2<360000?PSC.near:PSC.far).push(o);}}
  if(!S.length){PSC.st=null;PSC.lastPass=performance.now();}}
// los programas que se compilan en segundo plano: ¿cuánto tardan?, ¿se dibujó alguno antes de terminar?
function pscPoll(){if(!PSC.pend.length)return;const gp=PSC.gp,gl=PSC.gl,now=performance.now();
  for(let i=PSC.pend.length-1;i>=0;i--){const q=PSC.pend[i],h=q.p.program;let ok=true;try{ok=gp.call(gl,h,0x91B1)!==false;}catch(e){}
    if(ok||now-q.t>20000){const w=now-q.t;PSC.done++;PSC.waitMs+=w;if(w>PSC.waitMax)PSC.waitMax=w;PSC.pend.splice(i,1);}}}
function pscCalm(){try{return ui!=='play'||(typeof PCL!=='undefined'&&PCL.jump>performance.now());}catch(e){return false;}}
gfHook('420_compilar_en_paralelo',function(){if(PSC.off||typeof state==='undefined'||!state)return;try{
  pscPoll();
  const now=performance.now(),calm=pscCalm(),bud=calm?12:4,t0=now;
  if(PSC.st||now-PSC.lastPass>20000)pscWalk(calm?6000:2000);
  // primero lo cercano; lo lejano solo en momentos tranquilos o con poco pendiente
  while(performance.now()-t0<bud){const o=PSC.near.length?PSC.near.pop():(calm||PSC.pend.length<4)&&PSC.far.length?PSC.far.pop():null;if(!o)break;
    if(!o.parent)continue;pscOne(o);}
}catch(e){pscErr(e);}});
function pscReport(){const r=sveReport()+' · Sombreadores en paralelo (N5+N6): '+(PSC.off?'no':'sí')+' · extensión KHR_parallel_shader_compile '+(PSC.ext?'sí':'no')+' · vueltas a la escena '+PSC.pass+
  ' · '+PSC.n+' programas preparados de antemano ('+Math.round(PSC.ms)+' ms de trabajo en total, el más lento '+Math.round(PSC.max)+' ms) · '+PSC.cut+' esperas evitadas'+
  (PSC.done?' · en segundo plano tardaron de media '+Math.round(PSC.waitMs/PSC.done)+' ms (el más lento '+Math.round(PSC.waitMax)+')':'')+' · pendientes '+PSC.pend.length+' · cola '+PSC.near.length+' cerca, '+PSC.far.length+' lejos'+(PSC.err?' · error: '+PSC.err:'');return r;}
