// ============================================================ OPTIMIZACIÓN Q (17/12): MEMORIA A LA VISTA, INTERFAZ QUIETA, MENÚS SOBRE IMAGEN FIJA
// De las diez propuestas del 17/12, lo que se hace aquí (el resto, en TRASPASO: medido y descartado, o ya hecho en módulos anteriores):
//  O2 DESGLOSE DE MEMORIA EN LA PRUEBA. Cada medición de la prueba de rendimiento (219) añade «memoria»: montón de JavaScript usado y
//     límite, formas y texturas que three.js tiene en la gráfica, cuánto ocupan (estimado: vértices, índices, píxeles con sus mipmaps),
//     cuánto ocupa la copia de los vértices que se queda en JavaScript (lo que soltaría O3) y lo guardado en el navegador.
//     Solo se cuenta al terminar cada medición (unos ms), nunca mientras se mide.
//  O3 La copia de los vértices no se suelta: 292 vuelve a subir a la gráfica desde esa copia lo que libera de los destinos lejanos, y
//     353 la reescribe al fundir zonas. Se mide (O2) para saber cuánto ganaría una versión que lo coordine con ellos.
//  O6 INTERFAZ QUIETA. El aviso «Hablar con…» se reescribía 10 veces por segundo aunque no cambiara (cada vez, el navegador vuelve a
//     maquetar): ahora solo si cambia. Las piezas fijas de la interfaz (barra, brújula, minimapa, aviso, mensajes) llevan
//     contain:layout paint para que un cambio dentro no obligue a revisar la página entera. Y la prueba cuenta los cambios de la
//     interfaz por segundo («cambiosInterfazPorS»), para saber si hay algo que se reescribe sin parar.
//  O7 MENÚS SOBRE UNA IMAGEN FIJA. Con el diario, el plano o la biblioteca abiertos (que tapan la escena con un velo), la escena 3D se
//     dibuja dos veces más y luego se deja quieta la última imagen: la gráfica descansa y el menú va fluido en los equipos flojos.
//     Todo lo demás (la hora, la gente) sigue. ?mf=0 lo apaga.
// Prefijo oqz, objeto OQZ.
const OQZ={still:0,skip:0,mut:0,mutT:0,ui0:null,n:0,off:/[?&](mf|nuevo)=0/.test(location.search)};

// ---------------------------------------------------------------- O2 desglose de memoria
function oqzMem(){const r={};const MB=b=>+(b/1048576).toFixed(1);
  try{if(performance.memory){r.jsUsadoMB=MB(performance.memory.usedJSHeapSize);r.jsTotalMB=MB(performance.memory.totalJSHeapSize);r.jsLimiteMB=MB(performance.memory.jsHeapSizeLimit);}}catch(e){}
  try{const G=new Set(),T=new Set();let mallas=0,inst=0;scene.traverse(o=>{if(o.geometry){G.add(o.geometry);mallas++;if(o.isInstancedMesh)inst++;}const m=o.material;if(m){for(const mm of Array.isArray(m)?m:[m]){if(!mm)continue;for(const k in mm){const v=mm[k];if(v&&v.isTexture)T.add(v);}if(mm.uniforms)for(const k in mm.uniforms){const v=mm.uniforms[k]&&mm.uniforms[k].value;if(v&&v.isTexture)T.add(v);}}}});
    let gpuG=0,cpuG=0,vert=0;for(const g of G){const A=g.attributes||{};for(const k in A){const a=A[k];if(!a||!a.array)continue;const b=a.array.byteLength||0;gpuG+=b;cpuG+=b;if(k==='position')vert+=a.count;}if(g.index&&g.index.array){gpuG+=g.index.array.byteLength;cpuG+=g.index.array.byteLength;}}
    let gpuT=0;for(const t of T){const im=t.image;if(t.isCompressedTexture&&t.mipmaps&&t.mipmaps.length){for(const mp of t.mipmaps)gpuT+=(mp.data&&mp.data.byteLength)||0;continue;}const w=(im&&(im.width||im.videoWidth))||0,h=(im&&(im.height||im.videoHeight))||0;gpuT+=w*h*4*(t.generateMipmaps!==false?1.33:1);}
    Object.assign(r,{mallas,mallasInstanciadas:inst,formasEnEscena:G.size,verticesK:Math.round(vert/1000),formasGraficaMB:MB(gpuG),copiaVerticesJsMB:MB(cpuG),texturasEnEscena:T.size,texturasGraficaMB:MB(gpuT)});}catch(e){r.err=String(e&&e.message||e);}
  try{r.formasThree=renderer.info.memory.geometries;r.texturasThree=renderer.info.memory.textures;}catch(e){}
  try{let s=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);s+=k.length+(localStorage.getItem(k)||'').length;}r.guardadoNavegadorKB=Math.round(s*2/1024);}catch(e){}
  try{if(typeof LZ!=='undefined')r.destinosSoltados292=LZ.n;}catch(e){}
  return r;}
{const f=rndMeasure;rndMeasure=function(){return f.apply(this,arguments).then(r=>{try{r.memoria=oqzMem();const s=(performance.now()-OQZ.mutT)/1000;if(OQZ.mutT&&s>0.5)r.cambiosInterfazPorS=+(OQZ.mut/s).toFixed(1);}catch(e){}return r;});};}
// contar los cambios de la interfaz durante la medición (se pone a cero al empezar cada una)
{const f=rndMeasure;rndMeasure=function(){OQZ.mut=0;OQZ.mutT=performance.now();return f.apply(this,arguments);};}
try{const hud=$('hud')||document.body;new MutationObserver(L=>{OQZ.mut+=L.length;}).observe(hud,{subtree:true,childList:true,characterData:true,attributes:true});}catch(e){}

// ---------------------------------------------------------------- O6 interfaz quieta
(function(){const p=$('prompt');if(!p)return;const D=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');if(!D||!D.set)return;let last=null;
  Object.defineProperty(p,'innerHTML',{configurable:true,get(){return D.get.call(this);},set(v){v=String(v);if(v===last&&this.firstChild){OQZ.n++;return;}last=v;D.set.call(this,v);}});})();
try{const st=document.createElement('style');st.textContent='#stats,#compass,#mini,#prompt,#toast,#objective,#bar,#zone,#clock{contain:layout paint style}';document.head.appendChild(st);}catch(e){}

// ---------------------------------------------------------------- O7 menús sobre una imagen fija
function oqzStillUI(){if(OQZ.off)return false;if(ui==='journal'||ui==='map'||ui==='library')return true;const c=$('cdvBox');return !!(c&&c.isConnected);}
function oqzSkip(){if(!oqzStillUI()){OQZ.still=0;return false;}if(OQZ.still<3){OQZ.still++;return false;}OQZ.skip++;return true;}
{const r0=renderer.render.bind(renderer);
  // solo el dibujo principal de la escena con la cámara del juego (no las miniaturas, ni los retratos, ni la foto)
  renderer.render=function(s,c){if(s===scene&&c===camera&&oqzSkip())return;return r0(s,c);};}
{const f=gfxRender;gfxRender=function(){if(oqzStillUI()&&OQZ.still>=3){OQZ.skip++;return true;}return f.apply(this,arguments);};}
function oqzReport(){return 'Optimización Q: imágenes no dibujadas con un menú abierto '+OQZ.skip+' · avisos sin reescribir '+OQZ.n;}
