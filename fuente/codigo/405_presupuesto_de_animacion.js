// ============================================================ IDEAS DE JUEGOS (15/12) · L2: PRESUPUESTO DE ANIMACIÓN
// Unreal Engine actualiza los esqueletos lejanos o fuera de pantalla a menos ritmo («Update Rate Optimizations») y reparte un tope de
// tiempo de animación por imagen según la importancia de cada figura («Animation Budget Allocator», hecho para Fortnite).
// Aquí (niveles bajo y medio), con las figuras de Blender que anima bpTick (184): cada una se pone al día cada 1, 2, 3 o 4 imágenes
// según su distancia si está en el encuadre (menos de 12, 30, 60 m o más), y cada 6 si no se ve. Además hay un tope de figuras por
// imagen (ANB.cap: 18 en bajo, 30 en medio): si hay más pendientes, van primero las que más tiempo llevan esperando respecto a su
// ritmo. El tiempo que una figura se salta se le suma de golpe al ponerse al día, así que no se atrasa. Las que dibuja la gráfica (370)
// ya no pasan por aquí. ?ab=0 (o ?nuevo=0) lo apaga. Prefijo anb, objeto ANB.
const ANB={off:/[?&](ab|nuevo)=0/.test(location.search),cap:18,f:0,upd:0,skip:0,fr:0,err:null,F:new THREE.Frustum(),M:new THREE.Matrix4(),S:new THREE.Sphere(new THREE.Vector3(),1.2),due:[]};
function anbOn(){if(ANB.off)return false;let t='alto';try{t=k9Tier();}catch(e){}if(t==='alto')return false;ANB.cap=t==='bajo'?18:30;return true;}
{const f=bpTick;bpTick=function(dt){if(!anbOn()||!BP.list.length)return f.apply(this,arguments);
  const keep=BP.list;let sel=null;
  try{ANB.fr++;const C=camera,cx=C.position.x,cz=C.position.z;ANB.M.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse);ANB.F.setFromProjectionMatrix(ANB.M);
    const D=ANB.due;D.length=0;let gc=null;try{if(typeof GPU!=='undefined'&&GPU.cur&&GPU.cur.length)gc=new Set(GPU.cur);}catch(e){}
    for(const g of keep){const B=g.userData.bp;if(!B){continue;}const u=g.userData;u.anbA=(u.anbA||0)+dt;u.anbN=(u.anbN||0)+1;
      if(!g.visible||!g.parent||(gc&&gc.has(g)))continue;
      const dx=g.position.x-cx,dz=g.position.z-cz,d2=dx*dx+dz*dz;ANB.S.center.set(g.position.x,g.position.y+0.9,g.position.z);
      const k=!ANB.F.intersectsSphere(ANB.S)?6:d2<144?1:d2<900?2:d2<3600?3:4;
      if(u.anbN>=k)D.push(g,u.anbN/k);}
    // las más atrasadas primero, hasta el tope
    const n=D.length/2;let idx=[];for(let i=0;i<n;i++)idx.push(i);if(n>ANB.cap)idx.sort((a,b)=>D[b*2+1]-D[a*2+1]);
    sel=[];for(let i=0;i<Math.min(n,ANB.cap);i++){const g=D[idx[i]*2],u=g.userData,B=u.bp;B.t+=u.anbA-dt;u.anbA=0;u.anbN=0;sel.push(g);}
    ANB.upd+=sel.length;ANB.skip+=keep.length-sel.length;}
  catch(e){if(!ANB.err)ANB.err=String(e&&e.message||e).slice(0,120);ANB.off=true;sel=null;}
  if(!sel)return f.apply(this,arguments);
  BP.list=sel;try{return f.apply(this,arguments);}finally{BP.list=keep;}};}
function anbReport(){const T=ANB.upd+ANB.skip;return 'Presupuesto de animación (L2): '+(anbOn()?'sí':'no')+' · figuras puestas al día por imagen '+(ANB.fr?(ANB.upd/ANB.fr).toFixed(1):0)+' de '+(ANB.fr?(T/ANB.fr).toFixed(1):0)+(ANB.err?' · error: '+ANB.err:'');}
