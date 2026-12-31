// ============================================================ (v570) LO DIMINUTO, SOLO DE CERCA · ANIMALES DE UNA PIEZA
// Contado en el Ágora (nivel bajo, asentada): ~20 llamadas eran botones de 7 mm y fíbulas de 2 cm de las figuras (346, 345), dibujados
// hasta a 30 m, y 15 las patas de cinco gallinas a 70 m. Aquí se apuntan (dimAdd, al crearlos) y, si en pantalla miden menos de DIM.px
// píxeles de radio, se apartan con lySet (bit 32) hasta que te acercas. Se miran por turnos, dos veces por segundo.
// ?dm=0 (o ?nuevo=0) lo apaga. Prefijo dim.
function dimAdd(m){if(m&&m.geometry)(dimAdd.L||(dimAdd.L=[])).push(m);return m;}
const DIM={off:/[?&](dm|nuevo)=0/.test(location.search),px:1.1,i:0,hid:0,v:new THREE.Vector3()};
function dimTick(){const L=dimAdd.L;if(!L||!L.length||DIM.off||typeof state==='undefined'||!state)return;
  const K=renderer.domElement.height/2/Math.tan(camera.fov*Math.PI/360),cx=camera.position.x,cy=camera.position.y,cz=camera.position.z;
  for(let k=0,n=Math.min(L.length,500);k<n&&L.length;k++){DIM.i=(DIM.i+1)%L.length;const m=L[DIM.i];
    if(!m.parent){lySet(m,32,false);L[DIM.i]=L[L.length-1];L.pop();continue;}
    const e=m.matrixWorld.elements,G=m.geometry;if(!G.boundingSphere)G.computeBoundingSphere();
    // el centro: el del hueso o la pata (basta para medir la distancia); el tamaño, con la escala de la figura
    const d=Math.hypot(e[12]-cx,e[13]-cy,e[14]-cz),s=Math.hypot(e[0],e[1],e[2]),px=G.boundingSphere.radius*s*K/Math.max(d,0.1),far=!!m.userData.__dim;
    const w=px<DIM.px*(far?1.15:1);if(w!==far){m.userData.__dim=w?1:0;DIM.hid+=w?1:-1;lySet(m,32,w);}}}
slowTick(()=>{try{dimTick();}catch(e){}},500,'534_lo_diminuto');

// Los animales de 198 (Quaternius) eran cinco mallas con el mismo esqueleto, una por color liso: cinco llamadas y cinco esqueletos por
// perro. Se juntan en el molde, con el color en los vértices: una llamada, la misma imagen y un solo material para todos.
function qaUna(root){const L=[];root.traverse(o=>{if(o.isSkinnedMesh)L.push(o);});if(L.length<2||DIM.off)return;
  const A=L[0],B=A.skeleton.bones;
  for(const o of L){const G=o.geometry,m=o.material;if(o.parent!==A.parent||Array.isArray(m)||m.map||m.transparent||!G.index||!G.attributes.skinIndex||!G.attributes.skinWeight||!G.attributes.normal||G.morphAttributes.position)return;
    if(o.skeleton.bones.length!==B.length||o.skeleton.bones.some((b,i)=>b!==B[i])||!o.bindMatrix.equals(A.bindMatrix)||!o.matrix.equals(A.matrix)||!o.position.equals(A.position)||!o.quaternion.equals(A.quaternion)||!o.scale.equals(A.scale))return;}
  let nv=0,ni=0;for(const o of L){nv+=o.geometry.attributes.position.count;ni+=o.geometry.index.count;}
  const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),I=new Uint16Array(nv*4),W=new Float32Array(nv*4),X=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let o0=0,q=0;
  for(const o of L){const a=o.geometry.attributes,n=a.position.count,c=o.material.color,g=['getX','getY','getZ','getW'];
    for(let i=0;i<n;i++){const k=o0+i;for(let j=0;j<3;j++){P[k*3+j]=a.position[g[j]](i);N[k*3+j]=a.normal[g[j]](i);}C[k*3]=c.r;C[k*3+1]=c.g;C[k*3+2]=c.b;
      let s=0;for(let j=0;j<4;j++){I[k*4+j]=a.skinIndex[g[j]](i);s+=W[k*4+j]=a.skinWeight[g[j]](i);}if(s>0)for(let j=0;j<4;j++)W[k*4+j]/=s;}
    const ix=o.geometry.index;for(let i=0;i<ix.count;i++)X[q++]=ix.getX(i)+o0;o0+=n;}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('color',new THREE.BufferAttribute(C,3));
  G.setAttribute('skinIndex',new THREE.BufferAttribute(I,4));G.setAttribute('skinWeight',new THREE.BufferAttribute(W,4));G.setIndex(new THREE.BufferAttribute(X,1));G.computeBoundingSphere();
  A.geometry=G;A.material=qaUna.mat||(qaUna.mat=new THREE.MeshLambertMaterial({vertexColors:true,skinning:true}));for(const o of L.slice(1))o.parent.remove(o);qaUna.n=(qaUna.n||0)+1;}
function dimReport(){return 'Lo diminuto, solo de cerca: '+(DIM.off?'no':'sí')+' · '+(dimAdd.L?dimAdd.L.length:0)+' apuntadas, '+DIM.hid+' apartadas · animales de una pieza '+(qaUna.n||0);}
