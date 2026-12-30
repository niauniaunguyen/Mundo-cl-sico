// ============================================================ INFORME 23 · 8: LOS SOMBREADORES, PREPARADOS ANTES DE HACER FALTA
// Informe 23: peores fotogramas de 130 a 682 ms y el 1 % peor en 3-6 FPS. Con 181 sombreadores, cada material que se dibuja por primera
// vez obliga a compilar el suyo en ese mismo fotograma (y al llegar a un sitio suelen ser varios a la vez). Aquí, poco a poco, se
// buscan piezas a menos de PCS.R m de la cámara (visibles, aunque estén fuera del encuadre o detrás) cuyo material no se ha dibujado
// nunca, y se compila su sombreador por adelantado (renderer.compile con una escena de paso que solo tiene las luces que cuentan y esa
// pieza): como mucho uno cada PCS.k imágenes, para que el tirón sea de uno en uno y no de golpe. Revisa 200 objetos de la escena por imagen.
// ?pc=0 (o ?nuevo=0) lo apaga; PCS.off=1 en marcha. Prefijo pcs, objeto PCS.
const PCS={R:600,k:3,i:0,f:0,n:0,ms:0,max:0,tmp:new THREE.Scene(),q:[],err:null,p0:0};
function pcsOn(){return !PCS.off&&!/[?&](pc|nuevo)=0/.test(location.search);}
function pcsNew(t){if(!t||!t.isMaterial)return false;const P=renderer.properties.get(t);return !P.programs||P.programs.size===0;}
const _pcsV=new THREE.Vector3();
// las luces que cuentan ahora (las de la escena principal que three.js vería)
function pcsLights(){const L=[];for(const o of scene.children)if(o.isLight&&o.visible)L.push(o);try{for(const l of LMP.all)if(l.visible&&!l.__ext&&l.parent&&l.parent!==scene&&lmpChain(l))L.push(l);}catch(e){}return L;}
function pcsTick(){if(!pcsOn()||typeof camera==='undefined')return;const ch=scene.children,n=ch.length;if(!n)return;const cp=camera.position,R2=PCS.R*PCS.R;
  // buscar candidatas
  if(PCS.q.length<6)for(let k=0;k<200;k++){PCS.i=(PCS.i+1)%n;const o=ch[PCS.i];if(!o||!o.visible||o.isLight)continue;
    let x=o.position.x,z=o.position.z;if(o.isMesh&&o.geometry&&o.geometry.boundingSphere&&x===0&&z===0){x=o.geometry.boundingSphere.center.x;z=o.geometry.boundingSphere.center.z;}
    if((x-cp.x)**2+(z-cp.z)**2>R2)continue;
    o.traverseVisible(c=>{if(PCS.q.length>=12||!c.isMesh&&!c.isPoints&&!c.isLine&&!c.isSprite)return;const M=c.material;if(Array.isArray(M)?M.some(pcsNew):pcsNew(M))PCS.q.push(c);});}
  // compilar una
  if(++PCS.f%PCS.k||!PCS.q.length)return;const c=PCS.q.shift();const M=c.material;if(!c.parent||!(Array.isArray(M)?M.some(pcsNew):pcsNew(M)))return;
  if(typeof PSC!=='undefined'&&PSC.ext&&!PSC.off&&typeof pscOne==='function'){pscOne(c);PCS.n++;return;}   // (v567) sin esperar a que termine
  const T=PCS.tmp,t0=performance.now(),p0=(renderer.info.programs||[]).length;
  try{T.fog=scene.fog;T.environment=scene.environment||null;T.children=pcsLights().concat([c]);renderer.compile(T,camera);}catch(e){if(!PCS.err)PCS.err=String(e&&e.message||e).slice(0,120);}
  finally{T.children=[];}
  const d=performance.now()-t0;PCS.ms+=d;if(d>PCS.max)PCS.max=d;PCS.n+=Math.max(0,(renderer.info.programs||[]).length-p0);}
gfHook('379_sombreadores_antes',function(){try{if(typeof state!=='undefined'&&state&&ui==='play')pcsTick();}catch(e){if(!PCS.err)PCS.err=String(e&&e.message||e).slice(0,120);}});
function pcsReport(){return 'Sombreadores antes: '+(pcsOn()?'sí':'no')+' · '+PCS.n+' preparados de antemano ('+Math.round(PCS.ms)+' ms en total, el más lento '+Math.round(PCS.max)+' ms) · sombreadores ahora '+((renderer.info.programs||[]).length)+(PCS.err?' · ERROR '+PCS.err:'');}
