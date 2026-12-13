// ============================================================ MIENTRAS SE CARGA EL MINI PC (13/12): CADA GRUPO DE COPIAS CON SU MATERIAL
// Perfil sin pantalla de la v426 en el Ágora: three.js gastaba ~2,3 ms por imagen en getProgramCacheKey (y otro tanto en getParameters),
// cuando eso solo debería pasar al cambiar un material. Causa: ~15 materiales (sobre todo los de piedra con textura triplanar, 036) los
// usan a la vez piezas sueltas y grupos de copias (InstancedMesh: casas por tipo, trozos, vegetación…). En three r128 el sombreador de
// una copia no es el de una pieza suelta, y el material solo recuerda el último: en cada imagen se pasaba de uno a otro dos veces por
// material, y cada paso rehace la lista de parámetros y su clave. Además, compartir entre copias con y sin color propio rompe r128
// («isInterleavedBufferAttribute» de null), lo que ya obligó a 377 a separarlos.
// Ahora, justo al dibujar (renderBufferDirect, así vale para todos los módulos y también para el pase de sombras): si un material ya se
// ha dibujado en una pieza suelta, sus copias se dibujan con un «gemelo» (uno con color por copia y otro sin él). El juego sigue viendo
// el material de siempre. El gemelo comparte userData, uniforms, onBeforeCompile y clave del original; en cada imagen copia el color,
// la opacidad y lo que se cambia sin needsUpdate, y si el original cambia de versión se copia entero. Si se libera el original, también
// el gemelo. ?mi=0 (o ?nuevo=0) lo deja como antes; MDC.off=true en marcha. Prefijo mdc.
const MDC={off:/[?&](mi|nuevo)=0/.test(location.search),list:[],n:0,uses:0,sync:0,full:0,err:null,inst:false};
function mdcLink(m,t){t.userData=m.userData;if(m.uniforms)t.uniforms=m.uniforms;t.onBeforeCompile=m.onBeforeCompile;t.customProgramCacheKey=m.customProgramCacheKey;t.name=m.name;t.__ov=m.version;}
function mdcGone(ev){const m=ev.target,e=m.__mdc;if(!e)return;for(const t of e)if(t)try{t.dispose();}catch(x){}m.__mdc=null;MDC.list=MDC.list.filter(p=>p[0]!==m);}
function mdcTwin(m,col){let e=m.__mdc;if(e===null)return m;if(!e){e=m.__mdc=[null,null];m.addEventListener('dispose',mdcGone);}
  let t=e[col];if(t)return t;
  try{t=new m.constructor();t.copy(m);mdcLink(m,t);}catch(x){if(!MDC.err)MDC.err=String(x&&x.message||x).slice(0,140);m.__mdc=null;return m;}
  e[col]=t;MDC.list.push([m,t]);MDC.n++;return t;}
// lo que el juego cambia sin pedir needsUpdate (colores, opacidad, textura por otra del mismo tipo…)
const MDC_P=['opacity','visible','depthWrite','depthTest','colorWrite','polygonOffset','polygonOffsetFactor','polygonOffsetUnits','emissiveIntensity','map','alphaMap','size'];
function mdcSync(){MDC.sync=0;for(const [m,t] of MDC.list){
  if(m.version!==t.__ov){t.copy(m);mdcLink(m,t);t.needsUpdate=true;t.__ov=m.version;MDC.full++;continue;}
  if(m.color&&!m.color.equals(t.color))t.color.copy(m.color);if(m.emissive&&!m.emissive.equals(t.emissive))t.emissive.copy(m.emissive);
  for(const p of MDC_P)if(t[p]!==m[p])t[p]=m[p];MDC.sync++;}}
function mdcInstall(){if(MDC.inst||typeof renderer==='undefined'||!renderer)return;MDC.inst=true;
  const R=renderer.render;renderer.render=function(){if(!MDC.off&&MDC.list.length)try{mdcSync();}catch(e){if(!MDC.err)MDC.err=String(e&&e.message||e).slice(0,140);}return R.apply(this,arguments);};
  const f=renderer.renderBufferDirect;
  renderer.renderBufferDirect=function(cam,sc,geo,mat,o,grp){
    if(!MDC.off&&mat){if(o.isInstancedMesh){if(mat.__mdp===true&&mat.__mdc!==null){mat=mdcTwin(mat,o.instanceColor?1:0);MDC.uses++;}}
      else if(o.isMesh&&mat.__mdp!==true)mat.__mdp=true;}
    return f.call(this,cam,sc,geo,mat,o,grp);};}
mdcInstall();
function mdcReport(){return 'Material propio de las copias: '+(MDC.off?'no':'sí')+' · '+MDC.list.length+' gemelos (de '+new Set(MDC.list.map(p=>p[0])).size+' materiales usados en piezas sueltas y en copias) · copiados enteros '+MDC.full+(MDC.err?' · error: '+MDC.err:'');}
