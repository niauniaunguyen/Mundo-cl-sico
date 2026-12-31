// ============================================================ IDEAS DE JUEGOS (13/12) · J4: DESCARTE EN LISTA PLANA DE LOS GRUPOS QUIETOS
// «Culling the Battlefield» (DICE, Battlefield 3): en vez de recorrer el árbol de la escena preguntando objeto a objeto si cae en la
// vista, se guardan las esferas que envuelven cada cosa en un arreglo continuo y se prueban todas de un tirón contra los 6 planos de la
// cámara; lo que queda fuera ni se recorre. 360 ya lo hacía con los grupos congelados (279), que en el Ágora son solo una parte: los
// grupos que no se congelan nunca (llevan algo que cambió alguna vez) pero llevan rato quietos (387 los cuenta: __qs) se recorrían
// enteros. Aquí: al pasar QSB.Q imágenes quieto, a un hijo de la escena se le calcula su esfera (como en 360, pero contando cada copia
// de las instancias, que llevan casi todos; null si lleva algo cuyo tamaño no se sabe) y entra en el arreglo; al dibujar con la cámara
// del juego, los que caen fuera se ocultan solo durante ese dibujo.
// Si dentro se mueve algo (387 pone __qs a 0), sale del arreglo hasta volver a estar quieto. Solo sin sombras, como 360.
// ?lp=0 (o ?nuevo=0) lo apaga; LPL.off en marcha. Prefijo lpl.
const LPL={off:/[?&](lp|nuevo)=0/.test(location.search),A:new Float32Array(4096*4),O:[],n:0,hid:0,tot:0,mk:0,rb:0,f:0,err:null,F:new THREE.Frustum(),M:new THREE.Matrix4(),P:new Float32Array(24)};
// la esfera de un grupo, como fz2Sphere (360) pero también con instancias (338 de los 346 grupos quietos del Ágora las llevan): cada
// copia cuenta con su matriz; null si lleva algo cuyo tamaño no se sabe (huesos, puntos, líneas, piezas que no se descartan solas)
const _lS=new THREE.Sphere(),_lB=new THREE.Box3(),_lV=new THREE.Vector3(),_lM=new THREE.Matrix4(),_lI=new THREE.Matrix4();
function lplSphere(o){let bad=false;_lB.makeEmpty();o.updateMatrixWorld(true);
  const add=s=>{if(!isFinite(s.radius)){bad=true;return;}_lB.expandByPoint(_lV.copy(s.center).addScalar(s.radius));_lB.expandByPoint(_lV.copy(s.center).addScalar(-s.radius));};
  o.traverse(c=>{if(bad)return;   /* también lo oculto: si se enciende sin moverse, la esfera ya lo cubre */
    if(c.isSkinnedMesh||c.isPoints||c.isLine||c.isLOD||(c.isMesh||c.isSprite)&&c.frustumCulled===false&&!c.isInstancedMesh){bad=true;return;}
    if(c.isSprite){c.getWorldPosition(_lV);const r=Math.max(c.scale.x,c.scale.y)*1.5+0.5;_lS.center.copy(_lV);_lS.radius=r;add(_lS);return;}
    if(!c.isMesh)return;const g=c.geometry;if(!g||!g.attributes||!g.attributes.position)return;if(!g.boundingSphere)g.computeBoundingSphere();
    if(c.isInstancedMesh){const A=c.instanceMatrix&&c.instanceMatrix.array,n=Math.min(c.count,A?A.length/16:0);if(n>4000){bad=true;return;}
      for(let i=0;i<n;i++){_lI.fromArray(A,i*16);_lM.multiplyMatrices(c.matrixWorld,_lI);add(_lS.copy(g.boundingSphere).applyMatrix4(_lM));if(bad)return;}return;}
    add(_lS.copy(g.boundingSphere).applyMatrix4(c.matrixWorld));});
  if(bad||_lB.isEmpty())return null;return _lB.getBoundingSphere(new THREE.Sphere());}
function lplOn(){if(LPL.off||typeof QSB==='undefined'||QSB.url||QSB.off)return false;try{if(sun.castShadow&&renderer.shadowMap.enabled)return false;}catch(e){}return true;}
// rehacer el arreglo cada 30 imágenes: hijos visibles, no congelados (de esos ya se ocupa 360), quietos y con esfera conocida
function lplRebuild(){const O=LPL.O;O.length=0;let n=0;const Q=QSB.Q;LPL.rb++;
  for(const c of scene.children){if(!c.visible||c.isLight||c.isCamera)continue;const S=K11F.roots.get(c);if(S&&S.fz)continue;
    if((c.__qs|0)<Q){c.__lpS=undefined;continue;}
    if(c.__lpS===undefined){LPL.mk++;try{c.__lpS=lplSphere(c);}catch(e){c.__lpS=null;}}
    const s=c.__lpS;if(!s)continue;if(n>=4096)break;const j=n*4;LPL.A[j]=s.center.x;LPL.A[j+1]=s.center.y;LPL.A[j+2]=s.center.z;LPL.A[j+3]=s.radius;O.push(c);n++;}
  LPL.n=n;}
{const R=renderer.render;renderer.render=function(sc,cam){if(sc!==scene||cam!==camera||UNA.on||!lplOn())return R.apply(this,arguments);/* UNA: 362 */
  const H=[];try{if(++LPL.f%30===1)lplRebuild();cam.updateMatrixWorld();LPL.M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);LPL.F.setFromProjectionMatrix(LPL.M);
    const P=LPL.P,pl=LPL.F.planes;for(let k=0;k<6;k++){P[k*4]=pl[k].normal.x;P[k*4+1]=pl[k].normal.y;P[k*4+2]=pl[k].normal.z;P[k*4+3]=pl[k].constant;}
    const A=LPL.A,O=LPL.O,n=LPL.n,Q=QSB.Q;
    for(let i=0;i<n;i++){const j=i*4,x=A[j],y=A[j+1],z=A[j+2],r=-A[j+3];let out=false;
      for(let k=0;k<24;k+=4)if(P[k]*x+P[k+1]*y+P[k+2]*z+P[k+3]<r){out=true;break;}
      if(out){const c=O[i];if(c.visible&&c.parent===scene&&(c.__qs|0)>=Q){c.visible=false;H.push(c);}}}
    LPL.tot=n;}catch(e){if(!LPL.err)LPL.err=String(e&&e.message||e).slice(0,120);}
  LPL.hid=H.length;try{return R.apply(this,arguments);}finally{for(const c of H)c.visible=true;}};}
function lplReport(){return 'Lista plana: '+(lplOn()?'sí':'no')+' · '+LPL.tot+' grupos quietos en el arreglo, '+LPL.hid+' fuera de la vista en la última imagen · esferas hechas '+LPL.mk+(LPL.err?' · error: '+LPL.err:'');}
