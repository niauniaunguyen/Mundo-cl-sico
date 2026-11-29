// ============================================================ LO TAPADO NO SE DIBUJA (descarte por oclusión, 29/11)
// Medido antes (pasada de identificación: cada objeto con un color, ¿cuántos llegan a la pantalla?): en la plaza de Atenas, la
// Acrópolis y el Foro, de lo que se manda a dibujar (2.000–9.000 llamadas) solo se ve del 1 al 10 %; el resto queda detrás de
// pórticos, casas y colinas. three.js r128 solo descarta lo que queda fuera de la vista, no lo tapado.
// Aquí, como en muchos juegos: tras dibujar la escena, por cada celda del mundo (64 m) que está a la vista se dibuja una caja
// invisible que la envuelve y se pregunta a la tarjeta gráfica (WebGL2) si algún punto de la caja quedó delante de lo ya dibujado.
// Si no, lo de esa celda no se dibuja en las siguientes imágenes, hasta que una pregunta diga que vuelve a asomar.
//  · Por celda se dibujan juntas las cajas de cada grupo que contiene (más ajustado que una caja para toda la celda).
//  · La respuesta llega una o dos imágenes después: por eso las cajas llevan margen (y deprisa no se esconde nada), las celdas ocultas se
//    preguntan en cada imagen, lo que sale de la vista vuelve a dibujarse (al girar no aparece nada de golpe) y un salto de
//    cámara (viaje, entrada a un interior) lo enseña todo.
//  · Lo tapado sigue dando sombra: la cámara del sol ve la capa 2 (291).
//  · No se tocan personas, lo que se mueve, el terreno ni lo muy grande; lo que está a menos de 25 m siempre se dibuja.
const OQ={on:true,ok:false,gl:null,prog:null,vao:null,uM:null,cells:new Map(),cl:[],items:0,tops:new WeakSet(),topL:[],si:0,ri:0,ci:0,ti:0,
  pool:[],frame:0,hidC:0,hidM:0,qn:0,ms:0,lastP:new THREE.Vector3(),lastQ:new THREE.Quaternion(),fr:new THREE.Frustum(),pm:new THREE.Matrix4(),
  m4:new THREE.Matrix4(),bx:new THREE.Box3(),v:new THREE.Vector3(),v2:new THREE.Vector3(),fa:new Float32Array(16),budget:320,err:0,speed:0,sent:0,got:0,pos:0,negs:0,jumps:0,nTodo:0,nNear:0,nInF:0};
const OQ_CELL=64,OQ_MAXR=40;
function oqInit(){if(OQ.ok||OQ.err)return OQ.ok;try{if(!renderer.capabilities.isWebGL2){OQ.err='sin WebGL2';return false;}
  const gl=renderer.getContext(),sh=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;};
  const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'#version 300 es\nin vec3 p;uniform mat4 m;void main(){gl_Position=m*vec4(p,1.0);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'#version 300 es\nprecision lowp float;out vec4 o;void main(){o=vec4(1.0);}'));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
  const c=[];const F=[[0,1,2,3,0],[4,5,6,7,0]];const V=[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5],[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]];
  for(const f of[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]]){for(const i of[f[0],f[1],f[2],f[0],f[2],f[3]])c.push(...V[i]);}
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(c),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,null);
  Object.assign(OQ,{gl,prog:p,vao,uM:gl.getUniformLocation(p,'m'),ok:true});renderer.resetState();}catch(e){OQ.err=String(e.message||e);console.warn('oclusión',e);}return OQ.ok;}
// ---------- registro: grupos quietos de tamaño razonable (y, en los muy grandes, sus partes), grupos instanciados y zonas
function oqSkip(o){const u=o.userData;return o.isLight||o.isCamera||o.isSkinnedMesh||o.isSprite||o.isPoints||o.isLine||u.arms||u.legs||u.noCull||u.hy||o===skyMesh||
  (typeof STARS!=='undefined'&&o===STARS)||(typeof DREAM!=='undefined'&&o===DREAM.g);}
function oqHasPeople(o){let p=false;o.traverse(c=>{if(!p&&(c.isSkinnedMesh||c.userData.arms||c.userData.legs))p=true;});return p;}
function oqCellOf(b){const cx=(b.min.x+b.max.x)/2,cy=(b.min.y+b.max.y)/2,cz=(b.min.z+b.max.z)/2,k=Math.floor(cx/OQ_CELL)+','+Math.floor(cz/OQ_CELL)+','+Math.floor(cy/300);
  let C=OQ.cells.get(k);if(!C){C={k,box:new THREE.Box3(),items:[],hid:false,neg:0,q:null,qf:-99,inF:false,ph:OQ.cells.size%3};OQ.cells.set(k,C);OQ.cl.push(C);}return C;}
function oqAddItem(o,box,top,meshes){if(!meshes.length)return;const C=oqCellOf(box);C.box.union(box);C.dirty=true;
  C.items.push({o,top,meshes,box,px:top.position.x,py:top.position.y,pz:top.position.z,ry:top.rotation.y});OQ.items++;if(C.hid)for(const m of meshes)lySet(m,2,true);}
function oqMeshes(o){const L=[];o.traverse(c=>{if(c.isMesh&&!c.isSkinnedMesh&&!c.isSprite&&!(c.userData&&(c.userData.noCull||c.userData.hy)))L.push(c);});return L;}
function oqTake(o,top,depth){if(oqSkip(o)||o.isInstancedMesh)return;   // los instanciados entran aparte, con su esfera
  try{OQ.bx.setFromObject(o);}catch(e){return;}const b=OQ.bx;if(b.isEmpty()||!isFinite(b.min.x))return;
  const r=b.getSize(OQ.v).length()/2;
  if(r<=OQ_MAXR&&!oqHasPeople(o)){oqAddItem(o,b.clone(),top,oqMeshes(o));return;}
  // grande o con personas dentro: se baja a sus partes (las personas, que se mueven, se quedan fuera)
  if(o.isMesh&&o.geometry){const G=o.geometry;if(!G.boundingBox)G.computeBoundingBox();const bb=G.boundingBox.clone().applyMatrix4(o.matrixWorld);if(bb.getSize(OQ.v).length()/2<=OQ_MAXR)oqAddItem(o,bb,top,[o]);}
  if(depth<8)for(const c of o.children)oqTake(c,top,depth+1);}
function oqReg(){let n=0,seen=0;const t0=performance.now();
  const one=o=>{if(OQ.tops.has(o))return;OQ.tops.add(o);if(o===skyMesh||o.isLight)return;OQ.topL.push(o);oqTake(o,o,0);n++;};
  const C=scene.children;if(OQ.si>=C.length)OQ.si=0;for(;OQ.si<C.length&&seen<800&&(OQ.all||performance.now()-t0<2);OQ.si++,seen++)one(C[OQ.si]);
  try{const R=CULL.reg;if(OQ.ri>=R.length)OQ.ri=0;for(;OQ.ri<R.length&&seen<1600&&(OQ.all||performance.now()-t0<2);OQ.ri++,seen++){const e=R[OQ.ri];if(!e.gone)one(e.o);}}catch(e){}
  // grupos instanciados (291 ya les calcula la esfera) y zonas de piezas de Blender (005)
  try{for(const E of DC.im){if(E.oq||E.dyn||E.empty||!E.c||E.r>OQ_MAXR*2)continue;E.oq=1;const b=new THREE.Box3(E.c.clone().subScalar(E.r),E.c.clone().addScalar(E.r));oqAddItem(E.im,b,E.im,[E.im]);}}catch(e){}
  try{for(const c of CHUNKS){if(c.oq)continue;c.oq=1;const s=c.im.geometry.boundingSphere;if(!s||s.radius>500)continue;const b=new THREE.Box3(s.center.clone().subScalar(s.radius),s.center.clone().addScalar(s.radius));
    const C={k:'z'+OQ.cl.length,box:b,items:[{o:c.im,top:c.im,meshes:[c.im],box:b,px:0,py:0,pz:0,ry:0,chunk:1}],hid:false,neg:0,q:null,qf:-99,inF:false,ph:0};OQ.cells.set(C.k,C);OQ.cl.push(C);OQ.items++;}}catch(e){}
  return n;}
// lo que se mueve deja de tratarse (se le devuelve el dibujo)
function oqMovedCheck(){const L=OQ.cl;if(!L.length)return;for(let c=0;c<30;c++){if(OQ.ti>=L.length)OQ.ti=0;const C=L[OQ.ti++];let w=0;
  for(const it of C.items){const t=it.top;if(!it.chunk&&(Math.abs(t.position.x-it.px)>0.01||Math.abs(t.position.y-it.py)>0.01||Math.abs(t.position.z-it.pz)>0.01||Math.abs(t.rotation.y-it.ry)>1e-4)){for(const m of it.meshes)lySet(m,2,false);OQ.items--;continue;}C.items[w++]=it;}
  if(C.items.length!==w)C.dirty=true;C.items.length=w;}}
function oqShow(C){if(!C.hid)return;C.hid=false;C.neg=0;OQ.hidC--;for(const it of C.items)for(const m of it.meshes)lySet(m,2,false);}
function oqHide(C){if(C.hid)return;C.hid=true;OQ.hidC++;for(const it of C.items)for(const m of it.meshes)lySet(m,2,true);}
function oqRegAll(){OQ.all=1;for(let i=0;i<400;i++){const n0=OQ.items;oqReg();if(OQ.items===n0&&i>20)break;}OQ.all=0;return OQ.items;}   // para las pruebas
function oqAll(on){OQ.on=on;if(!on)for(const C of OQ.cl)oqShow(C);}
// la figura que se pregunta por cada celda: las cajas de cada grupo que contiene (más ajustado que una caja para toda la celda)
const OQ_IDX=[0,1,2,0,2,3,5,4,7,5,7,6,4,0,3,4,3,7,1,5,6,1,6,2,3,2,6,3,6,7,4,5,1,4,1,0];
function oqCellBuf(C){const gl=OQ.gl,n=C.items.length,P=new Float32Array(n*24),I=new Uint32Array(n*36),M=1.5;
  C.items.forEach((it,k)=>{const b=it.box,x0=b.min.x-M,y0=b.min.y-M,z0=b.min.z-M,x1=b.max.x+M,y1=b.max.y+M,z1=b.max.z+M;
    P.set([x0,y0,z0,x1,y0,z0,x1,y1,z0,x0,y1,z0,x0,y0,z1,x1,y0,z1,x1,y1,z1,x0,y1,z1],k*24);for(let j=0;j<36;j++)I[k*36+j]=OQ_IDX[j]+k*8;});
  if(!C.vbo){C.vbo=gl.createBuffer();C.ibo=gl.createBuffer();}gl.bindBuffer(gl.ARRAY_BUFFER,C.vbo);gl.bufferData(gl.ARRAY_BUFFER,P,gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,C.ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);C.nI=n*36;C.dirty=false;}
// ---------- cada imagen, justo después de dibujar la escena con la cámara del jugador (con su profundidad todavía puesta)
function oqAfter(){if(!OQ.on||!state||typeof ui==='undefined'||ui==='start')return;if(!oqInit())return;const t0=performance.now(),gl=OQ.gl,cp=camera.position;OQ.frame++;
  // saltos de cámara (viajes, puertas): se enseña todo y se vuelve a preguntar
  const mv=cp.distanceTo(OQ.lastP);OQ.speed=OQ.speed*0.8+mv*0.2;const jump=mv>12,fast=OQ.speed>0.6;OQ.lastP.copy(cp);
  if(jump){OQ.jumps++;for(const C of OQ.cl)oqShow(C);}
  oqReg();oqMovedCheck();
  // respuestas que ya han llegado
  for(const C of OQ.cl){if(!C.q)continue;if(!gl.getQueryParameter(C.q,gl.QUERY_RESULT_AVAILABLE))continue;const vis=gl.getQueryParameter(C.q,gl.QUERY_RESULT)>0;OQ.pool.push(C.q);C.q=null;OQ.got++;if(vis)OQ.pos++;else OQ.negs++;
    if(jump||!C.inF)continue;if(vis||fast)oqShow(C);else if(++C.neg>=2)oqHide(C);}
  // preguntas nuevas
  camera.updateMatrixWorld();OQ.pm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);OQ.fr.setFromProjectionMatrix(OQ.pm);
  const marg=2+Math.min(12,OQ.speed*8);let q=0;const B=OQ.bx,todo=[];
  for(const C of OQ.cl){if(!C.items.length){C.inF=false;continue;}B.copy(C.box).expandByScalar(marg);
    C.inF=OQ.fr.intersectsBox(B);if(!C.inF){oqShow(C);continue;}
    OQ.nInF++;if(B.distanceToPoint(cp)<25){OQ.nNear++;oqShow(C);continue;}   // cerca o dentro: siempre se dibuja
    if(C.q)continue;if(C.hid||OQ.frame-C.qf>=5)todo.push(C);}
  OQ.nTodo=todo.length;if(todo.length){todo.sort((a,b)=>(b.hid-a.hid)||(a.qf-b.qf));
    gl.useProgram(OQ.prog);gl.bindVertexArray(OQ.vao);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(false);gl.colorMask(false,false,false,false);
    gl.disable(gl.POLYGON_OFFSET_FILL);gl.disable(gl.STENCIL_TEST);
    OQ.fa.set(OQ.pm.elements);gl.uniformMatrix4fv(OQ.uM,false,OQ.fa);
    for(const C of todo){if(q>=OQ.budget)break;if(C.dirty||!C.vbo)oqCellBuf(C);if(!C.nI)continue;
      gl.bindBuffer(gl.ARRAY_BUFFER,C.vbo);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,C.ibo);
      const qq=OQ.pool.pop()||gl.createQuery();gl.beginQuery(gl.ANY_SAMPLES_PASSED,qq);gl.drawElements(gl.TRIANGLES,C.nI,gl.UNSIGNED_INT,0);gl.endQuery(gl.ANY_SAMPLES_PASSED);
      C.q=qq;C.qf=OQ.frame;q++;OQ.sent++;}
    gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,null);gl.colorMask(true,true,true,true);gl.depthMask(true);renderer.resetState();}
  OQ.qn=q;OQ.ms=OQ.ms*0.95+(performance.now()-t0)*0.05;}
{const R=renderer.render.bind(renderer);renderer.render=function(sc,cam){const r=R(sc,cam);
  if(sc===scene&&cam===camera){try{oqAfter();}catch(e){if(!OQ.err){OQ.err=String(e.message||e);console.warn('oclusión',e);}}}return r;};}
function oqReport(){let hm=0;for(const C of OQ.cl)if(C.hid)for(const it of C.items)hm+=it.meshes.length;const I=renderer.info.render;
  return 'Tapado: '+OQ.hidC+' de '+OQ.cl.length+' celdas ('+hm+' piezas) · '+OQ.items+' grupos vigilados · '+OQ.qn+' preguntas/imagen · '+OQ.ms.toFixed(2)+' ms'+(OQ.err?' · ERROR '+OQ.err:'')+' · '+I.calls+' llamadas';}
