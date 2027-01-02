// ============================================================ IDEAS DE JUEGOS (14/12) · K2: LA LISTA DE DIBUJO SE REUTILIZA
// Frostbite y el SRP Batcher de Unity guardan las listas de dibujo entre imágenes en vez de rehacerlas. three.js r128, en cada imagen,
// recorre la escena entera (en el Ágora ~12.000 nodos visibles), comprueba cada pieza contra el encuadre, la apunta y ordena la lista:
// es buena parte de «decidir» (359). Con la cámara casi quieta, la lista de la imagen anterior sirve.
// Cómo: three llama a scene.onBeforeRender justo antes de recorrer la escena. En las imágenes que reutilizan, ahí se cambian por un
// momento los hijos de la escena por solo las luces (que three apunta al recorrer), y la lista no se vacía ni se reordena; al acabar el
// recorrido (finish) se devuelven los hijos. Las matrices se ponen al día antes, como siempre. De la lista guardada se quitan las piezas
// que ya no están visibles o se han quitado, y los esqueletos se actualizan como haría three.
// Se rehace: cada LRE.k imágenes (2 en bajo/medio), si la cámara se mueve más de 0,25 m o gira más de 1°, si otra cámara ha usado la lista (fotos, reflejos), o con sombras encendidas. Lo que aparece o desaparece se nota
// como mucho una imagen tarde.
// ?lr=0 (o ?nuevo=0) lo apaga; LRE.off en marcha. Prefijo lre.
const LRE={off:/[?&](lr|nuevo)=0/.test(location.search),k:2,reuse:false,main:false,valid:false,f:0,px:0,py:0,pz:0,q:new THREE.Quaternion(),nch:-1,
  lights:[],lt:0,kids:null,n:0,nr:0,drop:0,list:null,why:{k:0,v:0,m:0,t:0},err:null};
function lreOn(){if(LRE.off)return false;try{if(renderer.shadowMap.enabled)return false;}catch(e){}let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto';}
function lreLights(){const L=LRE.lights;L.length=0;for(const o of scene.children)if(o.isLight)L.push(o);try{LMP.all.forEach(l=>{if(l.parent!==scene)L.push(l);});}catch(e){}}
function lrePatch(L){if(L.__lre)return;L.__lre=1;const i0=L.init,f0=L.finish,s0=L.sort;
  L.init=function(){if(LRE.reuse)return;LRE.valid=LRE.main;return i0.call(L);};
  L.finish=function(){if(LRE.kids){scene.children=LRE.kids;LRE.kids=null;}if(LRE.reuse){lreClean(L);return;}return f0.call(L);};
  L.sort=function(a,b){if(LRE.reuse)return;return s0.call(L,a,b);};}
function lreClean(L){const fr=renderer.info.render.frame;for(const arr of[L.opaque,L.transparent]){let w=0;
    for(let i=0;i<arr.length;i++){const it=arr[i],o=it.object;if(!o.visible||!o.parent||(it.material&&it.material.visible===false)){LRE.drop++;continue;}
      if(o.isSkinnedMesh&&o.skeleton.frame!==fr){o.skeleton.update();o.skeleton.frame=fr;}arr[w++]=it;}arr.length=w;}}
{const f0=scene.onBeforeRender;scene.onBeforeRender=function(r,sc,cam,rt){try{if(f0)f0.apply(this,arguments);}catch(e){}
  LRE.reuse=false;LRE.main=false;
  try{const mainRT=rt===null||rt===undefined||(typeof ESN!=='undefined'&&ESN.rt&&rt===ESN.rt);
    if(sc!==scene||cam!==camera||!mainRT||!lreOn())return;LRE.main=true;
    const L=renderer.renderLists.get(scene,0);if(L!==LRE.list){LRE.list=L;LRE.valid=false;}lrePatch(L);
    const p=cam.position,moved=Math.abs(p.x-LRE.px)+Math.abs(p.y-LRE.py)+Math.abs(p.z-LRE.pz)>0.25,turned=LRE.q.angleTo(cam.quaternion)>0.0175,nch=scene.children.length;
    LRE.f++;if(LRE.f%LRE.k===0)LRE.why.k++;else if(!LRE.valid)LRE.why.v++;else if(moved)LRE.why.m++;else if(turned)LRE.why.t++;
    if(LRE.f%LRE.k!==0&&LRE.valid&&!moved&&!turned){
      if(++LRE.lt>=60||!LRE.lights.length){LRE.lt=0;lreLights();}
      const act=[];for(const l of LRE.lights){let v=l.visible;for(let q=l.parent;v&&q&&q!==scene;q=q.parent)v=q.visible;if(v)act.push(l);}
      LRE.kids=scene.children;scene.children=act;LRE.reuse=true;LRE.n++;return;}
    LRE.px=p.x;LRE.py=p.y;LRE.pz=p.z;LRE.q.copy(cam.quaternion);LRE.nch=nch;LRE.f=0;LRE.nr++;}catch(e){if(LRE.kids){scene.children=LRE.kids;LRE.kids=null;}LRE.reuse=false;if(!LRE.err)LRE.err=String(e&&e.message||e).slice(0,120);}};}
// red de seguridad: si algo fallara dentro de three entre el cambio y la vuelta, los hijos vuelven en la imagen siguiente
gfHook('399_lista',function(){if(LRE.kids){scene.children=LRE.kids;LRE.kids=null;LRE.reuse=false;if(!LRE.err)LRE.err='hijos devueltos tarde';}});
function lreReport(){const T=LRE.n+LRE.nr;return 'Lista de dibujo reutilizada (K2): '+(lreOn()?'sí':'no')+' · '+(T?Math.round(100*LRE.n/T):0)+' % de las imágenes sin recorrer la escena ('+LRE.n+' de '+T+') · piezas quitadas de la lista guardada '+LRE.drop+(LRE.err?' · error: '+LRE.err:'');}
