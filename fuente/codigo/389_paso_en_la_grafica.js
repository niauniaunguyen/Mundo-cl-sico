// ============================================================ IDEAS DE JUEGOS (13/12) · J2: LAS FIGURAS DE PIEZAS, UNA MALLA QUE ANDA EN LA GRÁFICA
// Las multitudes de Assassin's Creed Unity o Hitman: Absolution dibujan cada transeúnte lejano como una malla con la animación hecha en
// la tarjeta. Aquí ya pasaba a medias: 341 funde cada figura de piezas en una malla a partir de 22 m (nivel bajo), pero a las que andan
// les dejaba las piernas sueltas (2-4 llamadas más cada una, movidas por el procesador). Medido sin pantalla en el Ágora, además:
//  · 341 repasaba 15 figuras cada 3 imágenes de una lista de todo lo que hay a 650 m, y volvía a empezar por la más cercana cada 4 s:
//    las de 30-80 m casi nunca llegaban a tener su copia (22 figuras quietas a 40-80 m sin fundir = 122 llamadas);
//  · el 70 % de lo que se recoloca en cada imagen son piezas de personas, también las ocultas tras la copia y las de gente que no se
//    dibuja (más allá de «personas a la vista», 70 m en el nivel bajo).
// Aquí, niveles bajo y medio:
//  (1) la lista de 341 llega solo hasta donde se ve gente (+15 m), con las que aún no tienen copia delante; cuando todas la tienen,
//      el repaso sigue donde iba en vez de volver a empezar;
//  (2) a quien anda, las piernas también entran en su copia (con el paso a cero), con una marca por vértice (cuánto gira y su bisagra:
//      cadera u hombro); el sombreador gira cada pierna y cada brazo como personWalk: la fase sale de cuánto ha avanzado la figura hacia donde mira (el paso
//      de 043 es 4,6 radianes por metro), así que va al ritmo de sus pies sin que el procesador le diga nada. Si se para, la copia pasa
//      a un material sin paso (mismo dibujo). La copia lejana (simplificada) conserva la marca y anda igual;
//  (3) al recolocar (387), de una figura con copia solo se rehacen la figura y su copia, no las piezas ocultas; de una figura quieta que
//      no se dibuja (más allá de «personas a la vista»), solo la figura (su posición sigue al día para saber cuándo vuelve a verse).
// ?pw=0 (o ?nuevo=0) lo apaga. Prefijo pw, objeto PWG.
const PWG={off:/[?&](pw|nuevo)=0/.test(location.search),n:0,nf:0,sw:0,err:null,mat:null,geo:new Map(),dec:new WeakMap(),cur:0,lst:0,skipN:0};
function pwOn(){if(PWG.off)return false;let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto';}
function pwErr(e){if(!PWG.err){PWG.err=String(e&&e.message||e).slice(0,140);try{console.warn('pw',e);}catch(_){}}}
// ---------------------------------------------------------------- (2) el material que anda
function pwMat(){if(PWG.mat)return PWG.mat;const m=new THREE.MeshLambertMaterial({vertexColors:true});
  m.onBeforeCompile=sh=>{sh.vertexShader='attribute vec4 aLeg;\n'+sh.vertexShader
    .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
      float pwA=0.0;if(aLeg.x!=0.0){vec2 pwF=modelMatrix[2].xz;float pwL=length(pwF);if(pwL>1e-4)pwF/=pwL;
        float pwPh=dot(modelMatrix[3].xz,pwF)*4.6;pwA=aLeg.x*sin(pwPh);}
      float pwC=cos(pwA),pwSn=sin(pwA);
      objectNormal=vec3(objectNormal.x,pwC*objectNormal.y-pwSn*objectNormal.z,pwSn*objectNormal.y+pwC*objectNormal.z);`)
    .replace('#include <begin_vertex>',`#include <begin_vertex>
      {float py=transformed.y-aLeg.y,pz=transformed.z-aLeg.z;transformed.y=pwC*py-pwSn*pz+aLeg.y;transformed.z=pwSn*py+pwC*pz+aLeg.z;}`);};
  m.customProgramCacheKey=()=>'pw1';return PWG.mat=m;}
// la geometría fundida con piernas: como ffMerge (341) más la marca aLeg (x = ±amplitud de la pierna, y/z = bisagra de la cadera)
function pwBuild(g){const u=g.userData;if(!u.legs||u.legs.length<2)return null;const lr=[u.legs[0].rotation.x,u.legs[1].rotation.x];
  const arms=u.arms&&u.arms.length===2&&!u.armsBusy?u.arms:null,ar=arms?[arms[0].rotation.x,arms[1].rotation.x]:null;
  u.legs[0].rotation.x=0;u.legs[1].rotation.x=0;if(arms){arms[0].rotation.x=0;arms[1].rotation.x=0;}
  try{const parts=ffParts(g,false);if(parts.length<3)return null;g.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(g.matrixWorld).invert();
    const mats=parts.map(m=>new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld)),la=u.legAmp||0.42;
    // cada pieza: cuánto gira con sin(fase) (piernas ∓legAmp, brazos ±0,38 como personWalk) y alrededor de qué bisagra
    const LIM=[[u.legs[0],-la],[u.legs[1],la]];if(arms){LIM.push([arms[0],0.38],[arms[1],-0.38]);}
    const pv=LIM.map(L=>new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().multiplyMatrices(inv,L[0].matrixWorld)));
    const limb=m=>{for(let p=m;p&&p!==g;p=p.parent)for(let j=0;j<LIM.length;j++)if(p===LIM[j][0])return j;return -1;};
    const sides=parts.map(limb);
    const key='W'+la+(arms?'a':'')+'|'+parts.map((m,i)=>m.geometry.id+':'+m.material.id+':'+sides[i]+':'+mats[i].elements.map(v=>Math.round(v*400)).join(',')).join('|');
    let G=PWG.geo.get(key);if(!G){if(PWG.geo.size>600)PWG.geo.clear();G=ffMerge(parts,mats);
      const A=new Float32Array(G.attributes.position.count*4);let o=0;
      parts.forEach((m,i)=>{const n=m.geometry.attributes.position.count,L=sides[i],s=L<0?0:LIM[L][1],py=L<0?0:pv[L].y,pz=L<0?0:pv[L].z;
        for(let k=0;k<n;k++){const j=(o+k)*4;A[j]=s;A[j+1]=py;A[j+2]=pz;A[j+3]=1;}o+=n;});
      G.setAttribute('aLeg',new THREE.BufferAttribute(A,4));PWG.geo.set(key,G);}
    const P=new THREE.Mesh(G,pwMat());P.userData.ffProxy=1;P.userData.noMerge=1;P.userData.noInst=1;P.userData.noRoof=1;P.castShadow=true;P.matrixAutoUpdate=false;
    g.add(P);P.updateMatrixWorld(true);lySet(P,4,true);PWG.n++;try{OP6.fuse++;}catch(e){}
    return {P,parts,n:parts.length,walk:1};}
  finally{u.legs[0].rotation.x=lr[0];u.legs[1].rotation.x=lr[1];if(arms){arms[0].rotation.x=ar[0];arms[1].rotation.x=ar[1];}}}
// la copia lejana: como ffDec (vértices juntados en cubitos de 6 cm), conservando la marca
function pwDec(G){let D=PWG.dec.get(G);if(D)return D;const P=G.attributes.position,N=G.attributes.normal,C=G.attributes.color,L=G.attributes.aLeg,I=G.index.array,cs=0.06,map=new Int32Array(P.count),K=new Map(),pos=[],nor=[],col=[],leg=[],idx=[];
  for(let i=0;i<P.count;i++){const k=Math.round(P.getX(i)/cs)+','+Math.round(P.getY(i)/cs)+','+Math.round(P.getZ(i)/cs)+','+L.getX(i);let j=K.get(k);
    if(j===undefined){j=pos.length/3;K.set(k,j);pos.push(P.getX(i),P.getY(i),P.getZ(i));nor.push(N.getX(i),N.getY(i),N.getZ(i));col.push(C.getX(i),C.getY(i),C.getZ(i));leg.push(L.getX(i),L.getY(i),L.getZ(i),1);}map[i]=j;}
  for(let t=0;t<I.length;t+=3){const a=map[I[t]],b=map[I[t+1]],c=map[I[t+2]];if(a!==b&&b!==c&&a!==c)idx.push(a,b,c);}
  D=new THREE.BufferGeometry();D.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));D.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));D.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  D.setAttribute('aLeg',new THREE.Float32BufferAttribute(leg,4));D.setIndex(pos.length/3>65535?new THREE.Uint32BufferAttribute(idx,1):new THREE.Uint16BufferAttribute(idx,1));D.computeBoundingSphere();PWG.dec.set(G,D);return D;}
{const fB=ffBuild;ffBuild=function(g,keepLegs){if(keepLegs&&pwOn()){try{const r=pwBuild(g);if(r)return r;}catch(e){pwErr(e);}}return fB.apply(this,arguments);};}
{const fS=ffStale;ffStale=function(g,F){if(F&&F.walk){const n=ffParts(g,false).length;if(F.parts.length!==n)return true;for(const m of F.parts){let p=m;while(p&&p!==g)p=p.parent;if(!p)return true;}return false;}return fS.apply(this,arguments);};}
{const fF=ffFarMake;ffFarMake=function(g,F){if(F&&F.walk&&F.P.geometry.attributes.aLeg){const Q=new THREE.Mesh(pwDec(F.P.geometry),F.P.material);Q.userData.ffProxy=1;Q.userData.noMerge=1;Q.userData.noInst=1;Q.userData.noRoof=1;
    Q.castShadow=true;Q.matrixAutoUpdate=false;g.add(Q);Q.updateMatrixWorld(true);lySet(Q,4,true);F.Pf=Q;PWG.nf++;return;}return fF.apply(this,arguments);};}
// ---------------------------------------------------------------- (1) la lista de 341: hasta donde se ve gente, y sin volver a empezar
{const fL=ffList;ffList=function(){const i=FF.i;let L=fL.apply(this,arguments);if(!pwOn())return L;
  let D=0;try{D=typeof PCZ!=='undefined'&&PCZ.D>0?PCZ.D+15:0;}catch(e){}
  if(D>0){const cx=camera.position.x,cz=camera.position.z,D2=D*D;L=L.filter(g=>{const e=g.matrixWorld.elements;return (e[12]-cx)**2+(e[14]-cz)**2<D2;});}
  // primero las que aún no tienen copia (de la más cercana a la más lejana: así venía la lista); si no queda ninguna, el repaso sigue
  const nr=ffNear(),todo=[],hecho=[];for(const g of L){const u=g.userData;if(u.ff===undefined){const e=g.matrixWorld.elements;if(Math.hypot(e[12]-camera.position.x,e[14]-camera.position.z)>nr){todo.push(g);continue;}}hecho.push(g);}
  L=todo.concat(hecho);PWG.lst=L.length;PWG.todo=todo.length;FF.i=todo.length?-1:L.length?((i<0?0:i)%L.length):-1;return L;};}
// ---------------------------------------------------------------- (2) parado o andando: con paso o sin él
const PWS=new Set();
gfHook('389_paso',function(){if(!pwOn())return;try{
  for(const g of FF.list||[]){const u=g.userData,F=u.ff;if(!F||!F.walk||!u.ffMid)continue;const p=g.position;let s=u.pwP;if(!s)s=u.pwP=[p.x,p.z,0];
    const mv=Math.abs(p.x-s[0])+Math.abs(p.z-s[1])>1e-4;s[0]=p.x;s[1]=p.z;if(mv)s[2]=0;else s[2]++;
    const want=s[2]<3?pwMat():ffMat();if(F.P.material!==want){F.P.material=want;if(F.Pf)F.Pf.material=want;PWG.sw++;}}}catch(e){pwErr(e);}});
// ---------------------------------------------------------------- (3) al recolocar: las piezas ocultas no
// 387 llama aquí con cada persona que le toca rehacer
function pwSkipSet(g){const u=g.userData,F=u.ff;if(!F||!u.ffMid)return null;if(F.skip)return F.skip;const ps=new Set(F.parts),S=new Set();
  const all=o=>{if(o.userData&&o.userData.ffProxy)return false;if(o.isMesh&&!ps.has(o))return false;for(const c of o.children)if(!all(c))return false;return o.isMesh?ps.has(o):o.children.length>0;};
  for(const c of g.children)if(all(c))S.add(c);return F.skip=S;}
// (v587) lo escondido de una persona (el cuerpo de piezas que queda bajo el de Blender: 1.000 de 2.700 objetos por imagen en el Ágora) no se
// recoloca. Al volver a verse se pone al día solo: 374 guarda con qué sitio de su padre se hizo cada pieza. c.__ph: cuáles hay escondidas
// (no cuántas: al acercarse se apaga el cuerpo de piezas y se enciende el otro en la misma imagen, y la cuenta no cambia).
function pwOcultas(c){const ch=c.children;let n=0;for(let i=0;i<ch.length;i++)if(!ch[i].visible)n=(n*31+i+1)|0;return n;}
function pwPersonUpd(c){if(!pwOn())return c.updateMatrixWorld(false);
  let far=false;try{if(typeof PCZ!=='undefined'&&PCZ.D>0){const e=c.matrixWorld.elements,dx=e[12]-QSB.cx,dz=e[14]-QSB.cz;far=dx*dx+dz*dz>(PCZ.D+8)*(PCZ.D+8);}}catch(e){}
  const S=far?null:pwSkipSet(c);if(!far&&!S){const t=esqSelf(c,false),ch=c.children;let h=0;for(let i=0;i<ch.length;i++){const k=ch[i];if(!k.visible){h=(h*31+i+1)|0;continue;}k.updateMatrixWorld(t);}c.__ph=h;return;}
  const t=esqSelf(c,false),ch=c.children;if(far&&!t){PWG.skipN+=ch.length;return;}let h=0;if(far){for(let i=0;i<ch.length;i++){if(!ch[i].visible){h=(h*31+i+1)|0;continue;}ch[i].updateMatrixWorld(t);}c.__ph=h;return;}
  for(let i=0;i<ch.length;i++){const k=ch[i];if(!k.visible){h=(h*31+i+1)|0;continue;}if(S.has(k)){PWG.skipN++;continue;}k.updateMatrixWorld(t);}c.__ph=h;}
function pwReport(){return 'Paso en la gráfica: '+(pwOn()?'sí':'no')+' · '+PWG.n+' copias que andan ('+PWG.nf+' lejanas) · cambios parado/andando '+PWG.sw+' · lista de 341: '+PWG.lst+' figuras ('+(PWG.todo||0)+' sin copia al rehacerla) · piezas sin recolocar '+PWG.skipN+(PWG.err?' · error: '+PWG.err:'');}
