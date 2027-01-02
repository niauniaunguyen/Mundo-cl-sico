// ============================================================ IDEAS DE JUEGOS (15/12) · N1: DIBUJO MÚLTIPLE DE LAS CASILLAS FUNDIDAS
// Los motores modernos (el «GPU-driven rendering» de Assassin's Creed Unity, el «multi-draw» de Unreal y de Godot 4) juntan en un
// solo búfer todas las mallas que comparten material y las dibujan con UNA llamada que lleva una lista de trozos (WEBGL_multi_draw:
// multiDrawElementsWEBGL). En el Ágora, las casillas fundidas (341/374/382: userData.mg6) eran ~180 llamadas, casi todas con el mismo
// material liso de color por vértice; three.js, además de la llamada, hace por cada una su trabajo de objeto (lista, orden, matrices,
// uniformes). Aquí:
//  · cada malla fundida de una casilla (en el mundo, sin moverse) se copia en un «depósito» por material + atributos + sombras; la
//    original sigue en la escena (los demás módulos la encienden, la apagan o la deshacen como siempre) pero three.js ya no la dibuja
//    (capa oculta, como las piezas fundidas: lySet);
//  · al dibujar el depósito (también en el pase de sombras y en las fotos de lejos: renderBufferDirect), se mira qué trozos tienen su
//    original encendida, en la escena y dentro de la vista de esa cámara; los contiguos se unen y van en una sola llamada múltiple;
//  · sin la extensión, los trozos van en un bucle de drawElements (se ahorra igual el trabajo de objeto de three.js);
//  · si otro módulo la aparta (el fondo lejano de 404 la dibuja en su lámina: bit 32), sale del depósito en esa misma imagen;
//  · al deshacerse una casilla, su trozo queda como hueco; con más de la mitad en huecos el depósito se rehace.
// Solo en los niveles bajo y medio (en alto no se funde). ?md=0 (o ?nuevo=0) lo apaga; MDW.off=true en marcha lo devuelve todo.
// Prefijo mdw, objeto MDW.
const MDW={off:/[?&](md|nuevo)=0/.test(location.search),P:new Map(),src:new Map(),ext:null,gl:null,cur:null,f:0,
  draws:0,ranges:0,merged:0,rebuilt:0,reg:0,unreg:0,maxV:4e6,err:null,F:new THREE.Frustum(),M:new THREE.Matrix4(),S:new THREE.Sphere(),
  C:new Int32Array(4096),O:new Int32Array(4096),
  ta:!/[?&](ta|nuevo)=0/.test(location.search),TA:new Map(),taN:0,taNo:0};
// ---------------------------------------------------------------- N2: TEXTURAS EN CAPAS (una textura de varias hojas por tamaño)
// En el Ágora, 111 de los 118 depósitos eran casillas con textura (el material de 368: Lambert + textura + color por vértice) que solo
// se distinguen por la imagen. Como en los motores que agrupan materiales con «texture arrays» (Unreal y Unity las usan para el terreno
// y los decorados), aquí las texturas del mismo tamaño, repetición y codificación van como hojas de una sola textura (WebGL2:
// sampler2DArray) y cada vértice lleva el número de su hoja; la transformación de la textura (repetición, desplazamiento) se aplica a
// las coordenadas al copiarlas. Así comparten material, programa y depósito. ?ta=0 (o ?nuevo=0) lo apaga.
function mdwTAok(m){const t=m.material;if(!MDW.ta||!renderer.capabilities.isWebGL2||t.type!=='MeshLambertMaterial'||!t.map||(MDWJ.off&&!t.vertexColors))return false;
  if(t.alphaMap||t.lightMap||t.aoMap||t.emissiveMap||t.specularMap||t.envMap||t.alphaTest>0||t.opacity<1||t.flatShading||t.wireframe)return false;
  if(t.emissive&&t.emissive.getHex()!==0)return false;if(MDWJ.off&&t.color&&t.color.getHex()!==0xffffff)return false;if(t.onBeforeCompile!==THREE.Material.prototype.onBeforeCompile)return false;
  const x=t.map,i=x.image;if(x.isCompressedTexture||x.isDataTexture||x.isVideoTexture||x.isCubeTexture||!i||!(i.width>0)||!(i.height>0)||i.width>1024||i.height>1024||i.complete===false)return false;
  const A=m.geometry.attributes;return !!(A.uv&&(A.color||(!MDWJ.off&&!t.vertexColors)));}
function mdwTAkey(m){const t=m.material,x=t.map,i=x.image;return i.width+'x'+i.height+'|'+x.wrapS+','+x.wrapT+'|'+x.encoding+'|'+t.side+'|'+x.magFilter+','+x.minFilter;}
function mdwTAgroup(m){const k=mdwTAkey(m);let T=MDW.TA.get(k);if(T)return T;const x=m.material.map,w=x.image.width,h=x.image.height;
  T={key:k,w,h,L:new Map(),n:0,cap:4,data:new Uint8Array(w*h*4*4),tex:null,mat:null,cv:null};
  T.tex=new THREE.DataTexture2DArray(T.data,w,h,T.cap);T.tex.format=THREE.RGBAFormat;T.tex.type=THREE.UnsignedByteType;T.tex.wrapS=x.wrapS;T.tex.wrapT=x.wrapT;
  T.tex.magFilter=x.magFilter;T.tex.minFilter=x.minFilter;T.tex.generateMipmaps=x.minFilter!==THREE.NearestFilter&&x.minFilter!==THREE.LinearFilter;T.tex.anisotropy=x.anisotropy;T.tex.encoding=x.encoding;
  const dm=new THREE.Texture();dm.encoding=x.encoding;   // solo para que three.js ponga USE_MAP y la decodificación de color; no se muestrea
  const M=new THREE.MeshLambertMaterial({map:dm,vertexColors:true,side:m.material.side});M.userData.mdwTA=1;M.name='mdwTA';
  M.onBeforeCompile=function(sh){sh.uniforms.mapArr={value:T.tex};
    sh.vertexShader=sh.vertexShader.replace('#include <uv_pars_vertex>','#include <uv_pars_vertex>\nattribute float layer;\nvarying float vLayer;').replace('#include <uv_vertex>','#include <uv_vertex>\nvLayer = layer;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <map_pars_fragment>','#include <map_pars_fragment>\nuniform highp sampler2DArray mapArr;\nvarying float vLayer;')
      .replace('#include <map_fragment>','vec4 texelColor = texture( mapArr, vec3( vUv, floor( vLayer + 0.5 ) ) );\ntexelColor = mapTexelToLinear( texelColor );\ndiffuseColor *= texelColor;');};
  M.customProgramCacheKey=function(){return 'mdwTA';};T.mat=M;MDW.TA.set(k,T);return T;}
// la hoja de una textura (la copia la primera vez; la textura crece al doble si hace falta)
function mdwTAlayer(T,x){let l=T.L.get(x);if(l!==undefined)return l;const w=T.w,h=T.h;
  if(!T.cv){T.cv=document.createElement('canvas');T.cv.width=w;T.cv.height=h;T.cx=T.cv.getContext('2d',{willReadFrequently:true});}
  T.cx.clearRect(0,0,w,h);T.cx.drawImage(x.image,0,0,w,h);const px=T.cx.getImageData(0,0,w,h).data;
  if(T.n>=T.cap){const c2=T.cap*2,d2=new Uint8Array(w*h*4*c2);d2.set(T.data);T.data=d2;T.cap=c2;T.tex.image={data:d2,width:w,height:h,depth:c2};}
  const o=T.n*w*h*4,row=w*4;
  if(x.flipY!==false)for(let y=0;y<h;y++)T.data.set(px.subarray((h-1-y)*row,(h-y)*row),o+y*row);else T.data.set(px,o);
  T.tex.needsUpdate=true;l=T.n++;T.L.set(x,l);MDW.taN++;return l;}
// ---------------------------------------------------------------- (v577) MENOS DEPÓSITOS: el color va en los vértices y las sombras apagadas no separan
// En el Ágora (nivel bajo) quedaban 49 depósitos. Muchos solo se distinguían por el color del material (enlucidos y piedras con la misma textura,
// lonas lisas) o por dar o recibir sombra, con las sombras apagadas. Ahora:
//  · el color del material se multiplica en el color de cada vértice, y los de igual sombreador, textura y caras van juntos;
//  · «da sombra» no separa nunca (el pase de sombras ya mira pieza a pieza); «la recibe» solo si las sombras están encendidas;
//  · si a una malla le cambian el color, sale y vuelve a entrar. ?jd=0 (o ?nuevo=0) lo deja como antes.
const MDWJ={off:/[?&](jd|nuevo)=0/.test(location.search),mats:new Map(),sh:false,n:0};
const _mdwC=new THREE.Color(1,1,1);
// '' = no se puede juntar por color; 'P…' = liso; 'T…' = textura repetida por la posición (036); 'A' = hojas (N2, también sin color por vértice)
function mdwClase(m){if(MDWJ.off)return '';const t=m.material,A=m.geometry.attributes;
  if(t.type!=='MeshLambertMaterial'||t.alphaMap||t.lightMap||t.aoMap||t.emissiveMap||t.specularMap||t.envMap||t.alphaTest>0||t.opacity<1||t.flatShading||t.wireframe||t.polygonOffset||!t.fog||t.depthWrite===false||t.depthTest===false||t.colorWrite===false||t.toneMapped===false)return '';
  if(t.emissive&&t.emissive.getHex()!==0||t.vertexColors&&!A.color)return '';
  const propio=t.onBeforeCompile!==THREE.Material.prototype.onBeforeCompile;
  if(!t.map)return propio?'':'P|'+t.side;
  const u=t.userData||{};if(propio&&u.tpScale!==undefined&&!u.mfx&&!u.wind&&!u.lpdFar){return 'T|'+t.map.uuid+'|'+u.tpScale+'|'+t.side+'|'+t.customProgramCacheKey();}
  return '';}
function mdwMat(m,k){let M=MDWJ.mats.get(k);if(M)return M;const t=m.material;M=new THREE.MeshLambertMaterial({map:t.map||null,vertexColors:true,side:t.side});M.name='mdwColor';
  if(k[0]==='T'){M.userData.tpScale=t.userData.tpScale;M.userData.cb3=1;M.onBeforeCompile=function(sh,r){t.onBeforeCompile.call(t,sh,r);};M.customProgramCacheKey=function(){return t.customProgramCacheKey()+'|vc';};M.__de=t;M.__dv=t.version;}
  MDWJ.mats.set(k,M);return M;}
function mdwColor(m){const t=m.material;return t.color?t.color:_mdwC;}
// al encender las sombras: lo que se juntó sin mirar si las recibe, fuera; vuelve a entrar en su sitio
function mdwSombras(){const on=!!renderer.shadowMap.enabled;if(on===MDWJ.sh)return;MDWJ.sh=on;if(!on||MDWJ.off)return;for(const P of [...MDW.P.values()])if(P.rx){for(const r of P.R.slice())mdwDrop(r);mdwRebuild(P);}}
function mdwErr(e){if(!MDW.err)MDW.err=String(e&&e.message||e).slice(0,140);}
// ¿sirve esta malla? fundida por casillas, en la escena, quieta, sin dibujo propio, con índice y atributos de los de siempre
function mdwOk(m){if(!m.isMesh||m.isInstancedMesh||m.isSkinnedMesh||!m.userData||!m.userData.mg6||m.parent!==scene)return false;
  if(m.onBeforeRender!==THREE.Object3D.prototype.onBeforeRender||Array.isArray(m.material)||!m.material||m.material.transparent)return false;
  const G=m.geometry;if(!G||!G.index||!G.attributes.position||!G.attributes.normal)return false;
  for(const k in G.attributes)if(k!=='position'&&k!=='normal'&&k!=='uv'&&k!=='color')return false;
  if(G.morphAttributes&&Object.keys(G.morphAttributes).length)return false;
  if((LY.get(m)||0)!==0)return false;   // ya apartada por otro (p. ej. el fondo lejano, 404: bit 32)
  const e=m.matrixWorld.elements;for(let i=0;i<16;i++)if(e[i]!==(i%5===0?1:0))return false;return true;}
function mdwKey(m){const A=m.geometry.attributes,ta=mdwTAok(m),k=ta?'':mdwClase(m);
  if(MDWJ.off)return (ta?'TA|'+mdwTAkey(m):m.material.uuid)+'|'+(A.uv?1:0)+(A.color?1:0)+(m.castShadow?1:0)+(m.receiveShadow?1:0);
  return (ta?'TA|'+mdwTAkey(m)+'|11':k?k+'|01':m.material.uuid+'|'+(A.uv?1:0)+(A.color?1:0))+'|'+(MDWJ.sh?(m.receiveShadow?1:0):'x');}
// un depósito: búfer grande que crece al doble; trozos {m,i0,ni,v0,nv,s(esfera)}
function mdwPool(m){const A=m.geometry.attributes,T=mdwTAok(m)?mdwTAgroup(m):null,cl=T?'':mdwClase(m),tin=!MDWJ.off&&!!(T||cl),P={key:mdwKey(m),mat:T?T.mat:cl?mdwMat(m,cl):m.material,ta:T,tin,rx:!MDWJ.off&&!MDWJ.sh,uv:T?true:cl?false:!!A.uv,col:tin||!!A.color,cs:m.castShadow,rs:m.receiveShadow,
    R:[],nv:0,ni:0,capV:0,capI:0,dead:0,mesh:null,G:null,dirty:null};
  MDW.P.set(P.key,P);return P;}
function mdwAlloc(P,capV,capI){const G=new THREE.BufferGeometry(),old=P.G;
  const mk=(n,s,o)=>{const a=new Float32Array(n*s);if(o)a.set(o.array.subarray(0,Math.min(o.array.length,P.nv*s)));const b=new THREE.BufferAttribute(a,s);b.setUsage(THREE.DynamicDrawUsage);return b;};
  G.setAttribute('position',mk(capV,3,old&&old.attributes.position));G.setAttribute('normal',mk(capV,3,old&&old.attributes.normal));
  if(P.uv)G.setAttribute('uv',mk(capV,2,old&&old.attributes.uv));if(P.col)G.setAttribute('color',mk(capV,3,old&&old.attributes.color));if(P.ta)G.setAttribute('layer',mk(capV,1,old&&old.attributes.layer));
  const X=new Uint32Array(capI);if(old)X.set(old.index.array.subarray(0,P.ni));const ix=new THREE.BufferAttribute(X,1);ix.setUsage(THREE.DynamicDrawUsage);G.setIndex(ix);
  G.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e7);G.boundingBox=new THREE.Box3(new THREE.Vector3(-1e7,-1e7,-1e7),new THREE.Vector3(1e7,1e7,1e7));
  G.setDrawRange(0,P.ni);P.capV=capV;P.capI=capI;P.G=G;P.dirty=null;
  if(!P.mesh){const M=new THREE.Mesh(G,P.mat);M.castShadow=P.cs;M.receiveShadow=P.rs;M.matrixAutoUpdate=false;M.frustumCulled=false;M.name='mdw';
    M.userData.noMerge=1;M.userData.noInst=1;M.userData.noSeal=1;M.userData.noRoof=1;M.userData.noCull=1;M.userData.mdw=1;M.__mdw=P;P.mesh=M;scene.add(M);M.updateMatrixWorld(true);}
  else P.mesh.geometry=G;
  if(old)try{old.dispose();}catch(e){}}
function mdwMark(P,a,b,vi,vj){const d=P.dirty||(P.dirty={v0:Infinity,v1:0,i0:Infinity,i1:0});d.v0=Math.min(d.v0,vi);d.v1=Math.max(d.v1,vj);d.i0=Math.min(d.i0,a);d.i1=Math.max(d.i1,b);}
// (v570) 410 guarda en bytes los colores y normales de una malla fundida que lleva 8 s quieta. Si el depósito se rehacía después, se copiaban
// los bytes tal cual (215 en vez de 0,84): postes, puestos y objetos pequeños salían de un blanco quemado al cabo de un rato.
function mdwCopia(D,S,nv,k,v0){const s=S.array.subarray(0,nv*k);if(!S.normalized||S.array instanceof Float32Array){D.array.set(s,v0*k);return;}
  const mx=S.array instanceof Uint8Array||S.array instanceof Uint8ClampedArray?255:S.array instanceof Int8Array?127:S.array instanceof Uint16Array?65535:32767,d=D.array,o=v0*k;for(let i=0;i<s.length;i++)d[o+i]=s[i]/mx;}
function mdwAdd(m){let P=MDW.P.get(mdwKey(m));if(!P)P=mdwPool(m);const G=m.geometry,A=G.attributes,nv=A.position.count,ni=G.index.count;
  if(P.nv+nv>MDW.maxV)return false;
  if(!P.G||P.nv+nv>P.capV||P.ni+ni>P.capI){let cv=Math.max(P.capV||0,4096),ci=Math.max(P.capI||0,8192);while(cv<P.nv+nv)cv*=2;while(ci<P.ni+ni)ci*=2;mdwAlloc(P,cv,ci);}
  const B=P.G.attributes,v0=P.nv,i0=P.ni;
  B.position.array.set(A.position.array.subarray(0,nv*3),v0*3);mdwCopia(B.normal,A.normal,nv,3,v0);
  if(P.ta){const x=m.material.map,L=mdwTAlayer(P.ta,x);if(x.matrixAutoUpdate)x.updateMatrix();const e=x.matrix.elements,u=A.uv.array,U=B.uv.array;
    for(let i=0;i<nv;i++){const a=u[i*2],b=u[i*2+1];U[(v0+i)*2]=e[0]*a+e[3]*b+e[6];U[(v0+i)*2+1]=e[1]*a+e[4]*b+e[7];}B.layer.array.fill(L,v0,v0+nv);}
  else if(P.uv)mdwCopia(B.uv,A.uv,nv,2,v0);
  if(P.tin){const c=mdwColor(m),D=B.color.array,a=v0*3,b=a+nv*3,vc=m.material.vertexColors&&A.color;if(vc)mdwCopia(B.color,A.color,nv,3,v0);if(!vc||c.r!==1||c.g!==1||c.b!==1)for(let i=a;i<b;i+=3){D[i]=(vc?D[i]:1)*c.r;D[i+1]=(vc?D[i+1]:1)*c.g;D[i+2]=(vc?D[i+2]:1)*c.b;}}
  else if(P.col)mdwCopia(B.color,A.color,nv,3,v0);
  if(m.castShadow&&!P.cs){P.cs=true;P.mesh.castShadow=true;}
  const X=P.G.index.array,S=G.index.array;for(let i=0;i<ni;i++)X[i0+i]=S[i]+v0;
  P.nv+=nv;P.ni+=ni;P.G.setDrawRange(0,P.ni);mdwMark(P,i0,i0+ni,v0,v0+nv);
  if(!G.boundingSphere)G.computeBoundingSphere();
  const r={m,i0,ni,v0,nv,s:G.boundingSphere.clone(),P,mat0:m.material,c0:P.tin?mdwColor(m).getHex():-1};P.R.push(r);MDW.src.set(m,r);
  lySet(m,64,true);try{G.dispose();}catch(e){}MDW.reg++;return true;}
// subir solo lo nuevo (bufferSubData con updateRange)
// (16/12, P3) si el tramo anterior aún no subió (el depósito no se dibujó entre dos altas: updateRange.count sigue sin volver a −1),
// se une con el nuevo; antes lo pisaba y en la tarjeta podían quedar vértices sin subir (a cero: negros y en el origen).
function mdwRange(a,o,c){const u=a.updateRange;if(u.count>0){const e=Math.max(u.offset+u.count,o+c);u.offset=Math.min(u.offset,o);u.count=e-u.offset;}else{u.offset=o;u.count=c;}a.needsUpdate=true;}
function mdwFlush(P){const d=P.dirty;if(!d)return;P.dirty=null;const B=P.G.attributes;
  for(const k of ['position','normal','uv','color','layer']){const a=B[k];if(!a)continue;mdwRange(a,d.v0*a.itemSize,(d.v1-d.v0)*a.itemSize);}
  mdwRange(P.G.index,d.i0,d.i1-d.i0);}
function mdwDrop(r){MDW.src.delete(r.m);const P=r.P,i=P.R.indexOf(r);if(i>=0)P.R.splice(i,1);P.dead+=r.ni;if(r.m.parent)lySet(r.m,64,false);MDW.unreg++;}
// rehacer un depósito sin huecos (o quitarlo si se quedó vacío)
function mdwRebuild(P){const R=P.R.slice();for(const r of R){MDW.src.delete(r.m);}P.R.length=0;P.nv=P.ni=P.dead=0;
  if(P.G){try{P.G.dispose();}catch(e){}P.G=null;}P.capV=P.capI=0;
  if(!R.length){if(P.mesh&&P.mesh.parent)P.mesh.parent.remove(P.mesh);P.mesh=null;MDW.P.delete(P.key);return;}
  // las originales ya no tienen búfer en la tarjeta, pero sí sus arreglos: se vuelven a copiar
  for(const r of R){lySet(r.m,64,false);if(!mdwAdd(r.m))lySet(r.m,64,false);}MDW.rebuilt++;}
function mdwAllOff(){for(const P of [...MDW.P.values()]){for(const r of P.R.slice())mdwDrop(r);if(P.mesh&&P.mesh.parent)P.mesh.parent.remove(P.mesh);if(P.G)try{P.G.dispose();}catch(e){}}MDW.P.clear();MDW.src.clear();}
gfHook('418_dibujo_multiple',function(){try{
  if(MDW.off){if(MDW.P.size)mdwAllOff();return;}
  mdwSombras();
  if(++MDW.f%10===1){
    // fuera las que ya no están (casilla deshecha) o ya no sirven
    for(const [m,r] of [...MDW.src])if(m.parent!==scene||!m.userData.mg6||m.material!==r.mat0||(LY.get(m)||0)!==64||(r.c0>=0&&mdwColor(m).getHex()!==r.c0))mdwDrop(r);
    for(const P of [...MDW.P.values()])if(P.dead>4096&&P.dead>P.ni*0.5)mdwRebuild(P);
    for(const M of MDWJ.mats.values())if(M.__de&&M.__dv!==M.__de.version){M.__dv=M.__de.version;M.needsUpdate=true;}   // su sombreador ha cambiado (311)
    // nuevas
    let k=0;const ch=scene.children;for(let i=0;i<ch.length&&k<60;i++){const m=ch[i];if(!m.userData||!m.userData.mg6||MDW.src.has(m))continue;if(mdwOk(m)){mdwAdd(m);k++;}}}
  for(const P of MDW.P.values())mdwFlush(P);}catch(e){mdwErr(e);}});
// ---------------------------------------------------------------- al dibujar: los trozos vivos de esta cámara, en una llamada
{const f=renderer.renderBufferDirect;
  renderer.renderBufferDirect=function(cam,sc,geo,mat,o,grp){const P=o&&o.__mdw;if(!P||MDW.off)return f.apply(this,arguments);
    try{MDW.M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);MDW.F.setFromProjectionMatrix(MDW.M);
      const C=MDW.C,O=MDW.O,R=P.R,shadow=sc===null;let n=0,tot=0;
      for(let i=0;i<R.length;i++){const r=R[i],m=r.m;if(!m.visible||m.parent!==scene||(shadow&&!m.castShadow)||LY.get(m)!==64)continue;if(!MDW.F.intersectsSphere(r.s))continue;
        if(n&&O[n-1]+C[n-1]===r.i0){C[n-1]+=r.ni;MDW.merged++;}else{if(n>=C.length)break;C[n]=r.ni;O[n]=r.i0;n++;}tot+=r.ni;}
      if(!n)return;MDW.cur={n,tot};MDW.draws++;MDW.ranges+=n;
      const r=f.apply(this,arguments);try{const I=this.info.render;I.triangles-=Math.max(0,(P.ni-tot)/3);}catch(e){}return r;}
    catch(e){mdwErr(e);}finally{MDW.cur=null;}};}
{const gl=renderer.getContext();MDW.gl=gl;try{MDW.ext=gl.getExtension('WEBGL_multi_draw');}catch(e){}
  const de=gl.drawElements;
  gl.drawElements=function(mode,count,type,off){const c=MDW.cur;if(!c)return de.apply(this,arguments);MDW.cur=null;
    const C=MDW.C,O=MDW.O,n=c.n;
    if(MDW.ext){const Ob=mdwOff(n);MDW.ext.multiDrawElementsWEBGL(mode,C,0,type,Ob,0,n);return;}
    for(let i=0;i<n;i++)de.call(this,mode,C[i],type,O[i]*4);};}
// desplazamientos en bytes (índices de 32 bits)
const _mdwOb=new Int32Array(4096);
function mdwOff(n){const O=MDW.O;for(let i=0;i<n;i++)_mdwOb[i]=O[i]*4;return _mdwOb;}
function mdwReport(){let tr=0,nv=0,ni=0;for(const P of MDW.P.values()){tr+=P.R.length;nv+=P.nv;ni+=P.ni;}
  const r='Dibujo múltiple (N1): '+(MDW.off?'no':'sí')+' · extensión WEBGL_multi_draw '+(MDW.ext?'sí':'no (bucle de llamadas)')+' · '+MDW.P.size+' depósitos'+(MDWJ.off?' (sin juntar por color)':'')+' con '+tr+' casillas fundidas ('+Math.round(nv/1000)+' mil vértices)'+
    (MDW.draws?' · '+(MDW.ranges/MDW.draws).toFixed(1)+' trozos por llamada ('+MDW.draws+' llamadas, '+MDW.merged+' trozos unidos a su vecino)':'')+' · N2 texturas en capas: '+(MDW.ta&&renderer.capabilities.isWebGL2?MDW.TA.size+' texturas de hojas con '+MDW.taN+' hojas':'no')+' · altas '+MDW.reg+', bajas '+MDW.unreg+', rehechos '+MDW.rebuilt+(MDW.err?' · error: '+MDW.err:'');
  MDW.draws=MDW.ranges=MDW.merged=0;return r;}
