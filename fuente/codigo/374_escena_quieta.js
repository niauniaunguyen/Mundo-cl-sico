// ============================================================ PLAN DE 30 FPS · INFORME 22 (11/12): LA ESCENA QUIETA Y MENOS LLAMADAS EN EL ÁGORA
// Informe 22, en el Ágora el freno es el procesador: 51 ms de bucle, de ellos 14 enviando ~600 llamadas, 12,5 decidiendo qué se ve y
// 4,2 recolocando los objetos (updateMatrixWorld). Medido sin pantalla: la escena tiene ~32.000 objetos y ~18.500 se recalculan en cada
// imagen aunque estén quietos (three.js rehace su matriz y, con ella, la de todos sus hijos).
// (1) RECOLOCAR SOLO LO QUE SE MUEVE: cada objeto guarda su posición, giro y escala de la vez anterior; si no han cambiado (y nadie
//     ha pedido rehacerla), su matriz no se rehace, ni la de sus hijos. El resultado es idéntico al de three.js: solo se ahorra trabajo.
//     Todos los niveles. ?mw=0 (o ?nuevo=0) lo deja como antes; ESQ.off=1 en marcha.
// (2) MENOS LLAMADAS: de las ~300 «piezas sueltas» que quedaban en el Ágora, ~200 eran piezas de varios materiales (una caja con un
//     color en cada cara: una llamada por cara) y ~90 piezas sueltas marcadas «no instanciable» (instNo, de 259): la fusión por casillas
//     (341, mg6Build) no las aceptaba. Ahora sí: cada cara va a la malla de su material (o a la de color por vértice de 368), y la pieza
//     se aparta como las demás. Niveles bajo y medio (donde funde 341). ?mm=0 (o ?nuevo=0) lo deja como antes.
// Prefijo esq, objeto ESQ.
const ESQ={off:/[?&](mw|nuevo)=0/.test(location.search),mm:!/[?&](mm|nuevo)=0/.test(location.search),n0:0,n1:0,nw:0,arr:0,inst:0,err:null};
// ---------------------------------------------------------------- (1) recolocar solo lo que se mueve
{const P0=THREE.Object3D.prototype.updateMatrixWorld;
  THREE.Object3D.prototype.updateMatrixWorld=function(t){if(ESQ.off)return P0.call(this,t);t=esqSelf(this,t);
    const ch=this.children;for(let i=0,n=ch.length;i<n;i++)ch[i].updateMatrixWorld(t);};
  // la matriz propia (y la del mundo) de un objeto, sin sus hijos; devuelve si los hijos deben rehacer la suya (387 baja por niveles)
  function esqSelf(o,t){const self=o;
    if(self.matrixAutoUpdate){const p=self.position,q=self.quaternion,s=self.scale;let c=self.__mc;
      if(c===undefined||self.matrixWorldNeedsUpdate||c[0]!==p.x||c[1]!==p.y||c[2]!==p.z||c[3]!==q._x||c[4]!==q._y||c[5]!==q._z||c[6]!==q._w||c[7]!==s.x||c[8]!==s.y||c[9]!==s.z){
        if(c===undefined)c=self.__mc=new Float64Array(10);c[0]=p.x;c[1]=p.y;c[2]=p.z;c[3]=q._x;c[4]=q._y;c[5]=q._z;c[6]=q._w;c[7]=s.x;c[8]=s.y;c[9]=s.z;
        self.updateMatrix();ESQ.n1++;}else ESQ.n0++;}
    // la del mundo, si cambió la propia o la del padre (cada objeto cuenta las veces que la rehace: así también vale si se cambia de grupo
    // o si el grupo se movió mientras estaba fuera)
    const pa=self.parent;if(self.matrixWorldNeedsUpdate||t||(pa!==null&&self.__pv!==pa.__wv)||self.__pp!==pa){if(pa===null)self.matrixWorld.copy(self.matrix);else self.matrixWorld.multiplyMatrices(pa.matrixWorld,self.matrix);
      self.matrixWorldNeedsUpdate=false;self.__pv=pa===null?0:pa.__wv;self.__pp=pa;self.__wv=(self.__wv|0)+1;ESQ.nw++;t=true;}
    return t;}
  window.esqSelf=esqSelf;
  // (v577) preguntar dónde está algo no es moverlo. getWorldPosition y compañía llaman a updateWorldMatrix, que en three.js rehace la matriz de todos
  // los padres y los deja marcados como cambiados: en la imagen siguiente se rehacía el grupo entero. En el Ágora, 2.489 matrices por imagen de un
  // solo grupo (48 puestos con su gente) porque se pregunta por los pies de una persona. Ahora solo se marca lo que de verdad ha cambiado. ?wq=0 lo quita.
  const W0=P0&&THREE.Object3D.prototype.updateWorldMatrix;ESQ.wmOff=/[?&](wq|nuevo)=0/.test(location.search);
  THREE.Object3D.prototype.updateWorldMatrix=function(up,down){if(ESQ.off||ESQ.wmOff)return W0.call(this,up,down);
    const pa=this.parent;if(up===true&&pa!==null)pa.updateWorldMatrix(true,false);
    if(esqSelf(this,false))this.matrixWorldNeedsUpdate=true;   // cambió (él o su padre): la imagen siguiente baja a sus hijos, como antes
    else if(!this.matrixAutoUpdate){if(pa===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(pa.matrixWorld,this.matrix);}   // matriz puesta a mano
    if(down===true){const ch=this.children;for(let i=0,n=ch.length;i<n;i++)ch[i].updateWorldMatrix(false,true);}};
  // la escena no se mueve nunca: si se rehiciera su matriz en cada imagen (como hace three.js), arrastraría a todos sus hijos
  if(scene.updateMatrixWorld){const f=scene.updateMatrixWorld;scene.updateMatrixWorld=function(t){scene.matrixAutoUpdate=!!ESQ.off;return f.apply(this,arguments);};}}
// ---------------------------------------------------------------- (2) la fusión por casillas, también con piezas de varios materiales
function esqMatOk(t){return !!t&&!t.transparent&&t.type!=='MeshBasicMaterial'&&t.type!=='ShaderMaterial'&&!(t.emissive&&t.emissive.getHex()>0)&&!(t.alphaTest>0);}
function esqElig(m){if(!ESQ.mm)return memElig(m);if(!m.isMesh||m.isInstancedMesh||!m.visible||m.name)return false;
  for(const k in m.userData)if(!MEM_UD.has(k)&&k!=='instNo')return false;
  const G=m.geometry;if(!G||!G.attributes||!G.attributes.position||G.morphAttributes&&Object.keys(G.morphAttributes).length)return false;for(const k in G.attributes)if(G.attributes[k].isInterleavedBufferAttribute)return false;
  if(Array.isArray(m.material)){if(!G.groups||!G.groups.length)return false;for(const g of G.groups)if(!esqMatOk(m.material[g.materialIndex]))return false;return true;}
  return esqMatOk(m.material);}
mg6Ok=function(m,top){if(!esqElig(m)||m.isSkinnedMesh)return false;const G=m.geometry;if(!G.attributes.normal||G.attributes.position.count>(MG6.maxV||400)||G.attributes.position.count<3||G.attributes.uv2)return false;
  for(let p=m.parent;p&&p!==top;p=p.parent){if(p.name||!p.visible||p.isSkinnedMesh||p.isBone)return false;for(const k in p.userData)if(!MEM_UD.has(k))return false;}return true;};
mg6Top=function(o){if(o.parent!==scene||!o.visible||k11Dyn(o))return false;if(o.isMesh)return !o.children.length&&esqElig(o);if(!o.isGroup&&o.type!=='Object3D')return false;
  for(const k in o.userData)if(!MG6_UD.has(k))return false;if(MG6.mv.has(o))return false;try{if(INSG.mv&&INSG.mv.has(o))return false;}catch(e){}return true;};
// como el de 341, pero cada pieza entra por partes: una por cara de material (todas en el mismo cubo si son de color liso)
mg6Build=function(key,groups){const B=new Map(),src=[];
  for(const top of groups){top.updateMatrixWorld(true);let n=0;
    top.traverse(m=>{if((m===top&&!top.isMesh)||!m.isMesh||!mg6Ok(m,top))return;const G=m.geometry,arr=Array.isArray(m.material),parts=arr?G.groups.map(g=>[m.material[g.materialIndex],g.start,g.count]):[[m.material,0,Infinity]];
      for(const[mt,st,ct]of parts){const uv=!!G.attributes.uv&&!!(mt.map||mt.normalMap||mt.bumpMap||mt.alphaMap),col=!!G.attributes.color,pl=typeof mtuPlain==='function'&&mtuPlain(mt),tx=!pl&&typeof mtuTexOk==='function'&&mtuTexOk(mt);
        const tm=tx?mtuTexMat(mt):null,k=(pl?'LISO':tx?'TEX'+tm.uuid:mt.uuid)+'|'+(uv&&!pl?1:0)+(col||pl||tx?1:0)+(m.castShadow?1:0)+(m.receiveShadow?1:0);let b=B.get(k);if(!b)B.set(k,b={mt:pl?mtuMat(mt):tx?tm:mt,uv:uv&&!pl,col:col||pl||tx,pl,tx,cs:m.castShadow,rs:m.receiveShadow,L:[],arr:false});
        b.L.push({m,mt,st,ct});if(arr)b.arr=true;}
      if(arr)ESQ.arr++;if(m.userData.instNo)ESQ.inst++;n++;});
    if(n){const e=top.matrixWorld.elements;src.push({g:top,x:top.position.x,z:top.position.z,ry:top.rotation.y,nest:top.parent!==scene,wx:e[12],wz:e[14],wy:e[13]});}}
  for(const s of src)MG6.claim.set(s.g,key);
  const made=[],pieces=new Set(),v=new THREE.Vector3(),nm=new THREE.Matrix3();
  // las partes de una pieza de varios materiales van todas o ninguna (la pieza se aparta entera): sus cubos se hacen aunque sean pequeños
  for(const b of B.values()){if(b.L.length<(MG6.minP||4)&&!b.arr)continue;
    const R=b.L.map(x=>{const G=x.m.geometry,pc=G.attributes.position.count;if(G.index){const a=x.st,z=Math.min(G.index.count,x.st+x.ct);return [0,pc,a,z];}const a=Math.min(pc,x.st),z=Math.min(pc,x.st+x.ct);return [a,z,-1,-1];});
    let nv=0,ni=0;for(const r of R){nv+=r[1]-r[0];ni+=r[2]>=0?r[3]-r[2]:r[1]-r[0];}if(!nv||!ni)continue;
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=b.uv?new Float32Array(nv*2):null,C=b.col?new Float32Array(nv*3):null,X=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let o=0,q=0;
    for(let j=0;j<b.L.length;j++){const x=b.L[j],m=x.m,G=m.geometry,[v0,v1,i0,i1]=R[j],pa=G.attributes.position,na=G.attributes.normal,n=v1-v0,mm=m.matrixWorld;nm.getNormalMatrix(mm);
      for(let i=0;i<n;i++){const k=(o+i)*3;v.fromBufferAttribute(pa,v0+i).applyMatrix4(mm);P[k]=v.x;P[k+1]=v.y;P[k+2]=v.z;v.fromBufferAttribute(na,v0+i).applyMatrix3(nm).normalize();N[k]=v.x;N[k+1]=v.y;N[k+2]=v.z;}
      if(U){const ua=G.attributes.uv;for(let i=0;i<n;i++){U[(o+i)*2]=ua.getX(v0+i);U[(o+i)*2+1]=ua.getY(v0+i);}}
      if(C){const cc=(b.pl||b.tx)?x.mt.color:null,ca=(!(b.pl||b.tx)||x.mt.vertexColors)?G.attributes.color:null;for(let i=0;i<n;i++){const r=ca?ca.getX(v0+i):1,g2=ca?ca.getY(v0+i):1,bl=ca?ca.getZ(v0+i):1;C[(o+i)*3]=cc?r*cc.r:r;C[(o+i)*3+1]=cc?g2*cc.g:g2;C[(o+i)*3+2]=cc?bl*cc.b:bl;}}
      const q0=q;if(i0>=0){const ia=G.index.array;for(let i=i0;i<i1;i++)X[q++]=ia[i]+o;}else for(let i=0;i<n;i++)X[q++]=o+i;
      if(mm.determinant()<0)for(let t=q0;t+2<q;t+=3){const a=X[t+1];X[t+1]=X[t+2];X[t+2]=a;}
      o+=n;}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));if(U)G.setAttribute('uv',new THREE.BufferAttribute(U,2));if(C)G.setAttribute('color',new THREE.BufferAttribute(C,3));
    G.setIndex(new THREE.BufferAttribute(X.subarray(0,q),1));G.computeBoundingBox();G.computeBoundingSphere();
    const M=new THREE.Mesh(G,b.mt);M.castShadow=b.cs;M.receiveShadow=b.rs;M.matrixAutoUpdate=false;M.userData.mg6=b.L.length;M.userData.noMerge=1;M.userData.noInst=1;M.userData.noSeal=1;M.userData.noRoof=1;M.userData.noCull=1;
    made.push(M);for(const x of b.L)pieces.add(x.m);}
  if(!made.length){for(const s of src)if(MG6.claim.get(s.g)===key)MG6.claim.delete(s.g);return null;}
  const pc=[...pieces];for(const M of made){scene.add(M);M.updateMatrixWorld(true);}for(const m of pc)lySet(m,4,true);
  const Cc={key,M:made,pieces:pc,src};MG6.cells.set(key,Cc);OP6.grp++;OP6.pieces+=pc.length;OP6.meshes+=made.length;return Cc;};
function esqReport(){const t=ESQ.n0+ESQ.n1;const r='Escena quieta: '+(ESQ.off?'no':'sí')+(t?' · de los objetos que three.js recolocaba, '+Math.round(ESQ.n0/t*100)+' % estaban quietos y no se rehicieron':'')+
  ' · fusión por casillas con piezas de varios materiales: '+(ESQ.mm?'sí ('+ESQ.arr+' piezas de varios materiales y '+ESQ.inst+' «no instanciables» entraron)':'no')+(ESQ.err?' · ERROR '+ESQ.err:'');ESQ.n0=ESQ.n1=0;return r;}
