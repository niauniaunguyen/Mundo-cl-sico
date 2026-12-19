// ============================================================ PLAN DE 30 FPS: LA NIEBLA, AJUSTABLE
// Pedido (9/12): elegir en el menú › Accesibilidad lo cerca que está la niebla, para probar si así el juego va a 30 imágenes/s.
// ACC.fogD (m; sin él, normal). Solo para el dibujo con la cámara principal: justo antes de dibujar, la niebla acaba en fogD (y empieza
// al 40 %) y lo que queda más allá no se manda a dibujar. Al acabar se devuelve todo como estaba, así que lo demás (089 con la hora,
// la caverna, 274 y 331 con el plano lejano) sigue igual. Prefijo nb, objeto NB.
const NB={d:0,n:0,hid:0,err:''};
function nbD(){try{return +ACC.fogD||0;}catch(e){return 0;}}
// lo que queda más allá de la niebla no se dibuja: las casillas de 362, las casas instanciadas (CHUNKS) y las zonas fundidas de 353.
// El plano lejano de la cámara no se toca (el cielo y las estrellas están a 3.200-3.500 m).
const _nbV=new THREE.Vector3();
{const R=renderer.render;renderer.render=function(sc,cam){const D=nbD();if(!D||sc!==scene||cam!==camera||!scene.fog)return R.apply(this,arguments);
  const F=scene.fog,n0=F.near,F0=F.far,H=[];F.far=Math.min(F0,D);F.near=Math.min(n0,D*0.4);ECZ.farD=D*1.05;NB.d=D;NB.n++;
  try{const cp=cam.getWorldPosition(_nbV),lim=D*1.05;
    const far=(o,bs)=>{if(!o.visible||!bs)return;const c=bs.center;if(Math.hypot(c.x-cp.x,c.y-cp.y,c.z-cp.z)-bs.radius>lim){o.visible=false;H.push(o);}};
    if(typeof CHUNKS!=='undefined')for(const c of CHUNKS)far(c.im,c.im.geometry&&c.im.geometry.boundingSphere);
    if(typeof ZF!=='undefined')for(const C of ZF.cells.values())for(const M of C.M)far(M,M.geometry.boundingSphere);
    NB.hid=H.length;}catch(e){NB.err=String(e&&e.message||e).slice(0,120);}
  try{return R.apply(this,arguments);}finally{F.near=n0;F.far=F0;ECZ.farD=0;for(const o of H)o.visible=true;}};}
function nbReport(){const D=nbD();return 'Niebla: '+(D?'a '+D+' m (ajustada en Accesibilidad) · '+NB.hid+' grupos de casas sin dibujar por estar detrás':'normal')+(NB.err?' · ERROR '+NB.err:'');}
