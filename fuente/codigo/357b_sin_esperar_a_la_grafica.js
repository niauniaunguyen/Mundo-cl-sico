// ============================================================ (v567, informe 30) SIN ESPERAR A LA TARJETA AL DIBUJAR
// Informe 30: al empezar a bucear, 4,5 s con la imagen parada (20 sombreadores nuevos); al llegar a Egina, 5,4 s (16). En ese equipo cada
// sombreador tarda 1 s de media en compilar (el más lento, 3,7 s): lo hace la tarjeta en segundo plano (420), pero si la pieza se dibuja
// antes de que termine, three.js se queda esperando. Aquí, como el «PSO precaching» de Unreal 5: la pieza cuyo sombreador no está listo
// no se dibuja todavía (aparece en cuanto lo esté) y, si ya se dibujaba con otro (cambió su material), sigue con el anterior mientras.
//  · Nunca más de SVE.max ms por material: después se espera, como antes. El terreno y el cielo esperan siempre (sin ellos
//    se vería un hueco). Solo en partida y en la cámara del jugador (y en la imagen guardada del fondo lejano, que se rehace al terminar).
//  · 259, 274, 341 y 394 compilaban la escena entera de una vez (1,3 s al empezar): ahora lo hace la cola de 420, sin esperar.
// Necesita KHR_parallel_shader_compile; sin ella, todo como antes. ?sve=0 (o ?nuevo=0) lo apaga; SVE.off en marcha. Prefijo sve.
const SVE={off:/[?&](sve|nuevo)=0/.test(location.search),ok:false,max:6000,P:new Map(),n:0,viejo:0,tarde:0,lejos:false,mxMs:0,err:null};
function sveErr(e){if(!SVE.err)SVE.err=String(e&&e.message||e).slice(0,140);}
function sveOn(){return SVE.ok&&!SVE.off&&!PSC.off&&!!PSC.ext&&!!state&&ui!=='start';}
function sveGrande(o){return o===skyMesh||o===terrainInner||!!o.userData.k9piece;}
{const f=renderer.renderBufferDirect;renderer.renderBufferDirect=function(cam,sc,geo,mat,o,grp){
  if(!SVE.ok||PSC.arm||!sc||!mat||!sveOn())return f.apply(this,arguments);
  const pro=cam===camera;if(!pro&&!(typeof FLJ!=='undefined'&&FLJ.back&&cam===FLJ.back.F))return f.apply(this,arguments);
  const R=SVE.P.get(mat);if(R&&performance.now()-R.t>SVE.max){SVE.P.delete(mat);SVE.tarde++;return f.apply(this,arguments);}
  const pr=renderer.properties.get(mat);if(pr.currentProgram===undefined&&sveGrande(o))return f.apply(this,arguments);let u0=null,l0=null;
  // si solo ha cambiado el material (no el tipo de pieza), se guarda lo del sombreador con el que se dibujaba
  if(R?R.u0!==null:pr.currentProgram!==undefined&&pr.__version!==mat.version&&!!pr.instancing===!!o.isInstancedMesh){u0=R?R.u0:pr.uniforms;l0=pr.uniformsList;}
  PSC.arm=true;try{return f.apply(this,arguments);}
  catch(e){if(e!==PSC.tok)throw e;SVE.n++;if(!pro)SVE.lejos=true;
    if(!R)SVE.P.set(mat,{t:performance.now(),p:PSC.lastCut,u0});
    // three.js ya ha apuntado la versión nueva y no volvería a pedir el sombreador: se le borra, para que lo pida en la próxima imagen
    if(u0){const u1=pr.uniforms;pr.uniforms=u0;pr.uniformsList=l0;pr.__version=mat.version;try{const r=f.apply(this,arguments);SVE.viejo++;return r;}catch(x){if(x!==PSC.tok)sveErr(x);}finally{pr.uniforms=u1;pr.__version=-1;}}
    else pr.__version=-1;}
  finally{PSC.arm=false;}};}
gfHook('357b_sin_esperar',function(){if(!SVE.P.size||!SVE.ok)return;const now=performance.now();
  for(const[m,R]of SVE.P){let l=true;try{l=PSC.gp.call(PSC.gl,R.p,0x91B1)!==false;}catch(e){}
    if(l){SVE.P.delete(m);if(now-R.t>SVE.mxMs)SVE.mxMs=now-R.t;}}
  // la imagen guardada del fondo lejano se hizo sin esas piezas: otra vez
  if(!SVE.P.size&&SVE.lejos){SVE.lejos=false;try{fljDrop();}catch(e){sveErr(e);}}});
// preparar toda la escena sin parar la imagen
// (v569) sin la extensión, también por la cola: cada sombreador hace esperar lo suyo, pero no todos en la misma imagen
function compEscena(){if(sveOn()||(!PSC.ext&&SVE.ok&&!SVE.off&&!PSC.off&&!!state&&ui!=='start')){PSC.lastPass=0;return;}renderer.compile(scene,camera);}
// preparar una escena de paso y esperar por turnos a que esté (para las hojas de figuras lejanas, 339)
function* sveEspera(sc,cam){if(!SVE.ok||SVE.off||PSC.off||!PSC.ext)return;const t0=performance.now();
  while(performance.now()-t0<SVE.max){PSC.arm=true;try{renderer.compile(sc,cam);return;}catch(e){if(e!==PSC.tok)return;}finally{PSC.arm=false;}yield;}}
// ¿está listo lo que hace falta para dibujar esta pieza en una escena de paso? (las fotos de lejos, 402). Si no, se deja pedido y se prueba luego
function svePieza(sc,cam,o){if(!sveOn())return true;const t=performance.now();if(o.__sveT===undefined)o.__sveT=t;if(t-o.__sveT>SVE.max)return true;
  const P=new THREE.Mesh(o.geometry,o.material);sc.add(P);PSC.arm=true;try{renderer.compile(sc,cam);o.__sveT=undefined;return true;}
  catch(e){if(e!==PSC.tok)return true;try{renderer.properties.get(o.material).__version=-1;}catch(x){}return false;}finally{PSC.arm=false;sc.remove(P);}}
function sveReport(){return 'Sin esperar a la tarjeta (v567): '+(SVE.off?'no':PSC.ext?'sí':'sin la extensión')+' · '+SVE.n+' dibujos aplazados ('+SVE.viejo+' con el sombreador anterior) · el que más tardó '+Math.round(SVE.mxMs)+' ms · esperados al final '+SVE.tarde+(SVE.err?' · error: '+SVE.err:'');}
