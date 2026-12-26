// ═══ M4 + M5 + M6 · Mallas fundidas más ligeras (v436) ═══
// Lo que hacen los motores al importar (Unity, Unreal, gltfpack/meshoptimizer), aplicado a las mallas que el juego funde en marcha
// (320 destinos, 341/374 casillas, 353 zonas, 383 casillas lejanas), una a una, en un trabajador y cuando llevan 8 s sin cambiar:
//  · M6 Reordenar: triángulos en el orden que mejor aprovecha la caché de vértices de la gráfica y vértices en el orden en que se usan
//    (meshoptimizer: optimizeVertexCache + optimizeVertexFetch). No cambia nada de lo que se ve.
//  · M5 Vértices ligeros: normales en 8 bits (en vez de 3 números de 32) y colores por vértice en 8 bits si caben entre 0 y 1. Las
//    posiciones siguen en 32 bits (otros sistemas las leen: suelos, choques). De 36 a 20 bytes por vértice.
//  · M4 Simplificar lo lejano: las casillas lejanas de 383 (520-1.600 m) se simplifican (meshoptimizer: simplify) hasta un 40 % de los
//    triángulos con un error máximo de MLG.err de su tamaño (a esa distancia, menos de un píxel o dos). Las piezas en caja (de caras
//    sueltas) casi no se dejan simplificar sin cambiar su sombreado, así que la ganancia depende de lo que haya: se cuenta en el informe.
// Nada que tenga grupos de materiales, morfos o atributos raros. Si algo falla, la malla se queda como estaba. ?ml=0 lo quita todo;
// ?ms=0 solo la simplificación. Prefijo mlg.
const MLG={off:/[?&](ml|nuevo)=0/.test(location.search),simp:!/[?&]ms=0/.test(location.search),err:0.004,ratio:0.4,age:new WeakMap(),done:new WeakSet(),
  w:null,busy:false,cur:null,i:0,n:0,ns:0,tri0:0,tri1:0,v0:0,v1:0,b0:0,b1:0,acmr0:0,acmr1:0,ms:0,fail:0,err2:''};
// three r128 no convierte al leer/escribir atributos «normalizados» (Int8/Uint8): getX daría 0-255. Estos los convierten, por si otro
// módulo lee o retoca después los colores o normales de una malla aligerada.
function mlgNorm(A,k){const a=A.array,n=A.itemSize;A.getX=i=>a[i*n]/k;A.getY=i=>a[i*n+1]/k;A.getZ=i=>a[i*n+2]/k;
  const w=(i,v)=>{a[i]=Math.round(Math.max(k===127?-1:0,Math.min(1,v))*k);};A.setX=function(i,v){w(i*n,v);return this;};A.setY=function(i,v){w(i*n+1,v);return this;};A.setZ=function(i,v){w(i*n+2,v);return this;};
  A.setXYZ=function(i,x,y,z){w(i*n,x);w(i*n+1,y);w(i*n+2,z);return this;};return A;}
function mlgOn(){return !MLG.off&&typeof Worker!=='undefined'&&typeof MOPT_LIB==='function';}
const MLG_SRC=`
function acmr(ix,nv){const C=16,q=new Int32Array(C).fill(-1),inq=new Uint8Array(nv);let h=0,m=0;for(let i=0;i<ix.length;i++){const v=ix[i];if(!inq[v]){m++;const o=q[h];if(o>=0)inq[o]=0;q[h]=v;inq[v]=1;h=(h+1)%C;}}return ix.length?m/(ix.length/3):0;}
onmessage=async e=>{const d=e.data;try{await self.MeshoptSimplifier.ready;await self.MeshoptEncoder.ready;
  let ix=d.ix,nv=d.pos.length/3;const a0=acmr(ix,nv),t0=ix.length/3;let simp=0;
  if(d.simp){const tgt=Math.floor(ix.length*d.ratio/3)*3;const r=self.MeshoptSimplifier.simplify(ix,d.pos,3,tgt,d.err);if(r[0].length<ix.length*0.92&&r[0].length>=3){ix=r[0];simp=1;}}
  ix=ix instanceof Uint32Array?ix:new Uint32Array(ix);const rr=self.MeshoptEncoder.reorderMesh(ix,true,false),remap=rr[0],un=rr[1];
  const mv=(src,k,T)=>{if(!src)return null;const o=new T(un*k);for(let v=0;v<nv;v++){const r=remap[v];if(r===0xffffffff)continue;for(let c=0;c<k;c++)o[r*k+c]=src[v*k+c];}return o;};
  const pos=mv(d.pos,3,Float32Array),uv=mv(d.uv,2,Float32Array);let nor=null,col=null,colF=null;
  if(d.nor){const n=mv(d.nor,3,Float32Array);nor=new Int8Array(n.length);for(let i=0;i<n.length;i+=3){let x=n[i],y=n[i+1],z=n[i+2];const l=Math.sqrt(x*x+y*y+z*z)||1;nor[i]=Math.round(x/l*127);nor[i+1]=Math.round(y/l*127);nor[i+2]=Math.round(z/l*127);}}
  if(d.col){const c=mv(d.col,3,Float32Array);let mx=0,mn=0;for(let i=0;i<c.length;i++){if(c[i]>mx)mx=c[i];if(c[i]<mn)mn=c[i];}if(mx<=1.001&&mn>=0){col=new Uint8Array(c.length);for(let i=0;i<c.length;i++)col[i]=Math.round(Math.min(1,c[i])*255);}else colF=c;}
  const X=un<65536?new Uint16Array(ix):ix;const a1=acmr(ix,un);
  const tr=[pos.buffer,X.buffer];if(uv)tr.push(uv.buffer);if(nor)tr.push(nor.buffer);if(col)tr.push(col.buffer);if(colF)tr.push(colF.buffer);
  postMessage({id:d.id,pos,uv,nor,col,colF,ix:X,un,simp,t0,t1:ix.length/3,a0,a1},tr);}catch(x){postMessage({id:d.id,bad:String(x&&x.message||x).slice(0,140)});}};`;
function mlgWorker(){if(MLG.w)return MLG.w;const src='('+MOPT_LIB.toString()+')();\n'+MLG_SRC;MLG.w=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));
  MLG.w.onmessage=e=>{try{mlgDone(e.data);}catch(x){MLG.err2=String(x&&x.message||x).slice(0,140);}MLG.busy=false;mlgNext();};
  MLG.w.onerror=e=>{MLG.err2='trabajador: '+(e.message||'error');MLG.off=true;MLG.busy=false;};return MLG.w;}
// al terminar una, la siguiente sin esperar turno del planificador (dentro de 150 ms, fuera de la imagen en curso)
function mlgNext(ms){if(MLG.tm)return;MLG.tm=setTimeout(()=>{MLG.tm=0;try{if(typeof ui!=='undefined'&&ui!=='start'&&state)mlgStart();}catch(e){MLG.busy=false;}},ms||150);}
function mlgKind(o){const u=o.userData;return u.memMerged||u.mg6||u.zf;}
function mlgFar(o){return !!(o.material&&o.material.userData&&o.material.userData.mgv);}
function mlgOk(o){if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!mlgKind(o)||MLG.done.has(o)||Array.isArray(o.material))return false;
  const G=o.geometry;if(!G||!G.index||G.groups.length>1||G.morphAttributes&&Object.keys(G.morphAttributes).length)return false;
  for(const k in G.attributes){if(!/^(position|normal|color|uv)$/.test(k))return false;const A=G.attributes[k];if(A.isInterleavedBufferAttribute||!(A.array instanceof Float32Array))return false;}
  if(!G.attributes.position||G.attributes.position.itemSize!==3||(G.attributes.normal&&G.attributes.normal.itemSize!==3)||(G.attributes.color&&G.attributes.color.itemSize!==3)||(G.attributes.uv&&G.attributes.uv.itemSize!==2))return false;
  return G.index.count>=96;}
// busca una malla lista (8 s sin cambiar de forma) y la manda al trabajador
function mlgStart(){if(MLG.busy||!mlgOn())return;const ch=scene.children,n=ch.length;if(!n)return;const now=performance.now();
  let wait=0;for(let k=0;k<Math.min(n,1500);k++){MLG.i=(MLG.i+1)%n;const o=ch[MLG.i];if(!mlgOk(o))continue;const A=MLG.age.get(o);
    if(!A||A.g!==o.geometry){MLG.age.set(o,{g:o.geometry,t:now});wait=1;continue;}if(now-A.t<8000){wait=1;continue;}
    const G=o.geometry,at=G.attributes,simp=MLG.simp&&mlgFar(o);MLG.done.add(o);
    const cp=a=>a?new Float32Array(a.array.subarray(0,a.count*a.itemSize)):null,ix=new Uint32Array(G.index.array.subarray(0,G.index.count));
    const d={id:o.uuid,ix,pos:cp(at.position),nor:cp(at.normal),col:cp(at.color),uv:cp(at.uv),simp,ratio:MLG.ratio,err:MLG.err};
    MLG.cur={o,G,simp,t:now};MLG.busy=true;const tr=[d.ix.buffer,d.pos.buffer];for(const k2 of['nor','col','uv'])if(d[k2])tr.push(d[k2].buffer);
    MLG.dry=0;mlgWorker().postMessage(d,tr);return;}
  MLG.dry=wait?0:(MLG.dry||0)+Math.min(n,1500);if(wait||MLG.dry<n)mlgNext(wait?2000:300);}   // quedan por mirar o por madurar: otra pasada pronto
function mlgDone(r){const C=MLG.cur;MLG.cur=null;if(!C||C.o.uuid!==r.id)return;if(r.bad){MLG.fail++;if(!MLG.err2)MLG.err2=r.bad;return;}
  const o=C.o,G0=C.G;if(o.geometry!==G0||!o.parent)return;   // cambió mientras tanto: se deja
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(r.pos,3));if(r.uv)G.setAttribute('uv',new THREE.BufferAttribute(r.uv,2));
  if(r.nor)G.setAttribute('normal',mlgNorm(new THREE.BufferAttribute(r.nor,3,true),127));if(r.col){G.setAttribute('color',mlgNorm(new THREE.BufferAttribute(r.col,3,true),255));
    try{if(typeof ED_SRGB!=='undefined'&&G0.attributes.color&&ED_SRGB.has(G0.attributes.color))ED_SRGB.add(G.attributes.color);}catch(e){}}else if(r.colF)G.setAttribute('color',new THREE.BufferAttribute(r.colF,3));
  G.setIndex(new THREE.BufferAttribute(r.ix,1));G.computeBoundingBox();G.computeBoundingSphere();G.userData=G0.userData;G.name=G0.name;
  const bytes=g=>{let b=g.index?g.index.array.byteLength:0;for(const k in g.attributes)b+=g.attributes[k].array.byteLength;return b;};
  MLG.b0+=bytes(G0);MLG.b1+=bytes(G);MLG.v0+=G0.attributes.position.count;MLG.v1+=r.un;MLG.tri0+=r.t0;MLG.tri1+=r.t1;MLG.acmr0+=r.a0*r.t1;MLG.acmr1+=r.a1*r.t1;MLG.n++;if(r.simp)MLG.ns++;
  o.geometry=G;try{G0.dispose();}catch(e){}MLG.ms+=performance.now()-C.t;}
slowTick(()=>{if(!mlgOn()||typeof ui==='undefined'||ui==='start'||!state)return;try{mlgStart();}catch(e){MLG.err2=String(e&&e.message||e).slice(0,140);MLG.busy=false;}},1000,'M4-M6 mallas');
addEventListener('pagehide',()=>{try{if(MLG.w)MLG.w.terminate();MLG.w=null;MLG.busy=false;}catch(e){}});
function mlgReport(){if(!mlgOn())return 'M4-M6 · mallas ligeras: no';const T=MLG.tri1||1;
  return 'M4-M6 · mallas ligeras: '+MLG.n+' mallas · memoria '+(MLG.b0/1048576).toFixed(1)+' → '+(MLG.b1/1048576).toFixed(1)+' MB · vértices '+MLG.v0+' → '+MLG.v1+
    ' · triángulos '+MLG.tri0+' → '+MLG.tri1+' ('+MLG.ns+' lejanas simplificadas) · vértices por triángulo en la caché '+(MLG.acmr0/T).toFixed(2)+' → '+(MLG.acmr1/T).toFixed(2)+(MLG.fail?' · fallos '+MLG.fail:'')+(MLG.err2?' · error: '+MLG.err2:'');}
