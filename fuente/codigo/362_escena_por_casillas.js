// ============================================================ PLAN DE 30 FPS · FASE 2: LA ESCENA POR CASILLAS
// Medido sin pantalla en el Ágora (9/12): la escena tiene ~27.700 hijos directos; de las ~9.700 mallas sueltas que se dibujan, solo
// ~535 caen en el encuadre y ~9.500 están a más de 500 m (otros destinos, islas, piezas sueltas lejanas). Aun así, en cada imagen
// three.js las recorre todas dos veces: al recolocarlas (updateMatrixWorld, ~10 ms en el mini-PC) y al decidir qué se ve (~18 ms).
// Aquí, en los niveles bajo y medio y sin sombras, las mallas sueltas y los grupos quietos (sin huesos, no instanciados, no personas)
// se apuntan en casillas de 64 m con su esfera; al dibujar, la escena se le da a three.js sin las casillas que quedan fuera del
// encuadre o más allá del plano lejano (se cambia scene.children por una lista más corta y se devuelve al acabar). Si una pieza se
// mueve, se quita de la casilla y vuelve a dibujarse como antes. ?ec=0 (o ?nuevo=0) lo deja como antes. Prefijo ec, objeto ECZ.
const ECZ={on:0,cells:new Map(),n:0,i:0,j:0,kept:0,skip:0,moved:0,err:'',cs:64,big:40,t:0};
const _ecF=new THREE.Frustum(),_ecM=new THREE.Matrix4(),_ecS=new THREE.Sphere(),_ecV=new THREE.Vector3();
function ecOn(){if(ECZ.off)return false;let t='alto';try{t=k9Tier();}catch(e){}if(t==='alto'||/[?&](ec|nuevo)=0/.test(location.search))return false;
  try{if(sun.castShadow&&renderer.shadowMap.enabled)return false;}catch(e){}return true;}
// ¿se puede apuntar? hija directa de la escena, quieta, no persona, con esfera finita y no muy grande: una malla suelta o un grupo
// (un edificio de varias piezas) sin huesos, instancias, puntos, líneas ni piezas que se dibujen siempre
const _ecB=new THREE.Box3(),_ecS2=new THREE.Sphere(),_ecRet=new THREE.Sphere();
function ecOk(o){if(o.parent!==scene||!(o.isMesh||o.isGroup||o.type==='Object3D')||o.isInstancedMesh||o.isSkinnedMesh)return false;
  try{if(k11Dyn(o))return false;}catch(e){return false;}const u=o.userData||{};if(u.arms||u.legs||u.statue||u.ffm||u.legsR)return false;
  o.updateMatrixWorld(true);_ecB.makeEmpty();let bad=false,nm=0;
  o.traverse(c=>{if(bad)return;if(c.isSkinnedMesh||c.isBone||c.isInstancedMesh||c.isPoints||c.isLine||c.isLOD||c.isLight||c.isCamera||c.frustumCulled===false){bad=true;return;}
    const v=c.userData||{};if(v.arms||v.legs||v.npb||v.bp||v.pj){bad=true;return;}
    if(c.isMesh||c.isSprite){const g=c.geometry;if(!g||!g.attributes||!g.attributes.position){bad=true;return;}if(!g.boundingSphere)g.computeBoundingSphere();
      const t=_ecS2.copy(g.boundingSphere).applyMatrix4(c.matrixWorld);if(!isFinite(t.radius)||!isFinite(t.center.x)){bad=true;return;}nm++;
      _ecB.expandByPoint(t.center.clone().addScalar(t.radius));_ecB.expandByPoint(t.center.clone().addScalar(-t.radius));}});
  if(bad||!nm||_ecB.isEmpty())return false;const s=_ecB.getBoundingSphere(_ecRet);return s.radius<=ECZ.big?s:false;}
function ecAdd(o,s){const k=Math.floor(s.center.x/ECZ.cs)+','+Math.floor(s.center.z/ECZ.cs);let C=ECZ.cells.get(k);
  if(!C){C={m:[],s:new THREE.Sphere(new THREE.Vector3((Math.floor(s.center.x/ECZ.cs)+0.5)*ECZ.cs,s.center.y,(Math.floor(s.center.z/ECZ.cs)+0.5)*ECZ.cs),0)};ECZ.cells.set(k,C);}
  // la esfera de la casilla: centro fijo en el plano; abarca la de cada pieza
  const d=C.s.center.distanceTo(s.center)+s.radius;if(d>C.s.radius)C.s.radius=d;
  C.m.push(o);C.af=99;o.__ecS=s.clone();o.__ec=C;o.__ecP=[o.position.x,o.position.y,o.position.z,o.quaternion.x,o.quaternion.y,o.quaternion.z,o.scale.x];ECZ.n++;}
function ecOut(o){const C=o.__ec;if(!C)return;const i=C.m.indexOf(o);if(i>=0){C.m[i]=C.m[C.m.length-1];C.m.pop();}o.__ec=null;C.af=99;ECZ.n--;if(o.parent===scene&&o.__uk!==UNA.rb&&!UNA.d)unaMete(o);}
function ecMoved(o){const P=o.__ecP,p=o.position,q=o.quaternion;return p.x!==P[0]||p.y!==P[1]||p.z!==P[2]||q.x!==P[3]||q.y!==P[4]||q.z!==P[5]||o.scale.x!==P[6];}
// apuntar poco a poco (hasta ~1,5 ms por imagen) y revisar si algo se ha movido o ya no está
function ecTick(){if(!ecOn())return;const ch=scene.children,n=ch.length;if(!n)return;const t0=performance.now();
  for(let k=0;k<n;k++){if((k&63)===63&&performance.now()-t0>1.2)break;ECZ.i=(ECZ.i+1)%n;const o=ch[ECZ.i];if(!o||o.__ec||o.__ecNo)continue;const s=ecOk(o);if(s)ecAdd(o,s);else o.__ecNo=1;}
  // revisión: 400 piezas apuntadas por imagen
  let r=0;for(const C of ECZ.cells.values()){for(let i=C.m.length-1;i>=0&&r<400;i--){const o=C.m[i];r++;if(o.parent!==scene||ecMoved(o)){ECZ.moved++;ecOut(o);o.__ecNo=o.parent===scene?1:0;}}if(r>=400)break;}}
// las piezas que se mueven quedan fuera para siempre (__ecNo); una revisión lenta las devuelve si llevan mucho quietas: no hace falta
gfHook('362_escena_por_casillas',function(){try{ecTick();}catch(e){if(!ECZ.err)ECZ.err=String(e&&e.message||e).slice(0,120);}});
// ---- (v567, informe 30) la gente que queda fuera de la vista y los grupos ya tapados tampoco se recorren
// Contado en el Ágora: three.js visitaba 6.164 objetos por imagen; unos 3.000 eran piernas, brazos y huesos de gente, casi toda fuera de
// la vista, y unos 1.000, piezas de edificios que 293 ya sabe tapados. Ahora cada persona suelta se mira una vez, con su esfera, y no se
// baja a sus piezas si queda fuera (al entrar en la vista se recoloca en esa misma imagen). ?mr=0 (o ?nuevo=0) lo apaga; ECR.off en marcha.
const ECR={off:/[?&](mr|nuevo)=0/.test(location.search),g:0,t:0,s:new THREE.Sphere(),v:new THREE.Vector3(),fr:0};
// radio de una persona con todo lo que lleva encima (se repasa de vez en cuando); 0 = no se aparta nunca
function ecrRad(o){o.__prf=ECR.fr;const e=o.matrixWorld.elements,x=e[12],y=e[13],z=e[14];let r=2,bad=false;const v=ECR.v;
  o.traverse(c=>{if(bad)return;if(c.isLight||c.isPoints||c.isLine||c.isInstancedMesh||(c.isMesh&&!c.isSkinnedMesh&&c.frustumCulled===false)){bad=true;return;}if(c.isBone)return;v.setFromMatrixPosition(c.matrixWorld);const g=c.geometry,d=Math.hypot(v.x-x,v.y-y,v.z-z)+(c.isMesh&&!c.isSkinnedMesh&&g&&g.boundingSphere?g.boundingSphere.radius*Math.max(1,c.scale.x):c.isSkinnedMesh?2.2:0.5);if(d>r)r=d;});
  return o.__pr=bad||!(r<9)?0:r*Math.max(1,o.scale.y)+0.8;}
function ecrFuera(o){const u=o.userData;if((u.legs===undefined&&u.bp===undefined&&u.arms===undefined)||!o.children.length)return false;
  let r=o.__pr;if(r===undefined||ECR.fr-o.__prf>600||o.__prn!==o.children.length){o.__prn=o.children.length;if(r===undefined&&!(o.__wv>0))return false;r=ecrRad(o);}
  if(!r)return false;const S=ECR.s;S.center.copy(o.position);S.center.y+=0.9;S.radius=r;return !_ecF.intersectsSphere(S);}
// ---- (v577, tanda 2 · 9 y 11) UNA SOLA LISTA PARA DECIDIR QUÉ SE VE
// Cuatro capas del dibujo (360 grupos congelados, 362 casillas, 390 grupos quietos, 423 grupos vacíos) recorrían cada una las ~9.100 piezas de la
// escena en cada imagen, y encendían y apagaban las que apartaban. Además, ~7.300 piezas sueltas ya fundidas seguían en las listas: tienen su copia
// en otra malla y no se dibujan nunca. Ahora hay una lista (UNA.O) con lo suelto que puede dibujarse y, si se sabe, su esfera; cada casilla guarda
// la suya (C.a) sin lo fundido ni lo vacío. Las otras tres capas dejan pasar. La lista se rehace cada 24 imágenes, si entra o sale algo de la
// escena, o si una pieza fundida vuelve a verse (lySet), en esa misma imagen. ?un=0 (o ?nuevo=0) vuelve a las cuatro capas; UNA.off en marcha.
const UNA={off:/[?&](un|nuevo)=0/.test(location.search),on:false,d:true,f:0,O:[],K:[],A:new Float32Array(4096),n:-1,rb:0,out:0,vac:0,cr:0,err:null};
function unaOn(sc,cam){return !UNA.off&&!UNA.err&&sc===scene&&cam===camera&&ECZ.cells.size>0&&typeof GVV!=='undefined'&&!GVV.off&&typeof LPL!=='undefined'&&lplOn()&&fz2FvOn()&&ecOn();}
// ¿fundida o vacía? (no hay nada suyo que dibujar)
function unaVacia(o){if(o.children.length)return GVV.D.has(o);return o.isMesh&&(o.layers.mask&camera.layers.mask)===0&&LY.has(o);}
// su esfera: la de 360 si está congelado, la de 390 si lleva rato quieto; null si no se sabe
function unaMete(o){o.__uk=UNA.rb;const O=UNA.O,n=O.length;let s=null,k=0;
  if(!o.isLight&&!o.isCamera){const S=K11F.roots.get(o);
    if(S&&S.fz){if(S.bs){s=S.bs;k=S;}}
    else if(o.children.length){if((o.__qs|0)<QSB.Q)o.__lpS=undefined;
      else if(o.visible){if(o.__lpS===undefined){LPL.mk++;try{o.__lpS=lplSphere(o);}catch(e){o.__lpS=null;}}if(o.__lpS){s=o.__lpS;k=1;}}}}
  if(n*4+4>UNA.A.length){const B=new Float32Array(UNA.A.length*2);B.set(UNA.A);UNA.A=B;}
  if(s){const j=n*4,A=UNA.A;A[j]=s.center.x;A[j+1]=s.center.y;A[j+2]=s.center.z;A[j+3]=s.radius;}
  O.push(o);UNA.K.push(s?k:0);}
function unaRehace(){UNA.d=false;UNA.f=0;UNA.rb++;const ch=scene.children;UNA.O.length=UNA.K.length=0;let v=0;UNA.n=ch.length;
  for(let i=0;i<ch.length;i++){const o=ch[i];if(o.__ec)continue;if(o.visible&&unaVacia(o)){o.__ux=1;v++;continue;}if(o.__ux)o.__ux=0;unaMete(o);}
  UNA.vac=v;}
// lo que entra en la escena va siempre al final: se miran las últimas 400 en cada imagen (367, 369 y otras meten ahí sus listas solo durante el
// dibujo, y con la misma cuenta que en la imagen anterior no se notaría); lo que sale se salta al dibujar
function unaNuevo(ch){const n=ch.length,rb=UNA.rb;if(n-UNA.n>300){unaRehace();return;}UNA.n=n;for(let i=Math.max(0,n-400);i<n;i++){const o=ch[i];if(o.__uk!==rb&&!o.__ec&&o.__ux!==1)unaMete(o);}}
function unaCasilla(C){const a=C.a||(C.a=[]);a.length=0;C.af=0;for(let i=0;i<C.m.length;i++){const o=C.m[i];if(unaVacia(o)){o.__ux=1;continue;}if(o.__ux)o.__ux=0;a.push(o);}UNA.cr++;}
function unaVuelve(o){o.__ux=0;if(o.__ec)o.__ec.af=99;else if(o.parent===scene&&o.__uk!==UNA.rb&&!UNA.d)unaMete(o);}
{const f=lySet;lySet=function(m,bit,on){const r=f.apply(this,arguments);if(!on){let t=m;while(t.parent&&t.parent!==scene)t=t.parent;if(t.__ux)unaVuelve(t);}return r;};}
{const R=renderer.render;renderer.render=function(sc,cam){if(!UNA.on||sc!==scene||cam!==camera)return R.apply(this,arguments);
  ECZ.on=1;const orig=scene.children,kept=ECZ.kb||(ECZ.kb=[]);kept.length=0;
  try{if(++UNA.f>=24||UNA.d)unaRehace();else unaNuevo(orig);
    cam.updateMatrixWorld();_ecM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);_ecF.setFromProjectionMatrix(_ecM);ECR.fr++;
    const mr=!ECR.off,O=UNA.O,K=UNA.K,A=UNA.A,P=LPL.P,pl=_ecF.planes,Q=QSB.Q;let ng=0,nt=0,hid=0,out=0;
    for(let k=0;k<6;k++){P[k*4]=pl[k].normal.x;P[k*4+1]=pl[k].normal.y;P[k*4+2]=pl[k].normal.z;P[k*4+3]=pl[k].constant;}
    for(let i=0,n=O.length;i<n;i++){const o=O[i];if(!o.visible){hid++;continue;}if(o.parent!==scene||o.__ec)continue;const S=K[i];
      if(S!==0){const j=i*4,x=A[j],y=A[j+1],z=A[j+2],r=-A[j+3];let f=false;for(let k=0;k<24;k+=4)if(P[k]*x+P[k+1]*y+P[k+2]*z+P[k+3]<r){f=true;break;}
        if(f&&(S===1?(o.__qs|0)>=Q:S.fz&&S.bs&&!o.matrixAutoUpdate)){out++;continue;}}
      if(mr){if(o.__oqh===o.children.length+1){nt++;continue;}if(ecrFuera(o)){ng++;continue;}}kept.push(o);}
    const far=ECZ.farD>0?Math.min(cam.far||5000,ECZ.farD):(cam.far||5000),cp=cam.getWorldPosition(_ecV);let sk=0;
    for(const C of ECZ.cells.values()){if(!C.m.length)continue;if(C.s.center.distanceTo(cp)-C.s.radius>far||!_ecF.intersectsSphere(C.s)){sk+=C.m.length;continue;}
      if(!C.a||C.am!==C.m.length||++C.af>40){unaCasilla(C);C.am=C.m.length;}
      const a=C.a;for(let i=0;i<a.length;i++){const o=a[i];if(o.parent!==scene||!o.visible||o.__ec!==C)continue;if(mr&&o.__oqh===o.children.length+1){nt++;continue;}
        const s=o.__ecS;if(s&&(!o.matrixAutoUpdate||(o.__qs|0)>=Q)&&!_ecF.intersectsSphere(s)){out++;continue;}kept.push(o);}}
    ECR.g=ng;ECR.t=nt;ECZ.nin=0;ECZ.nh=hid;ECZ.kept=kept.length;ECZ.skip=sk;UNA.out=LPL.hid=out;}
  catch(e){UNA.err=String(e&&e.message||e).slice(0,140);UNA.on=false;return R.apply(this,arguments);}
  const L=kept.length;scene.children=kept;try{return R.apply(this,arguments);}finally{scene.children=orig;let mal=kept.length!==L;for(let i=0;i<L&&!mal;i++)if(kept[i].parent!==scene)mal=true;
    if(mal){for(const o of kept)if(o.parent===scene&&orig.indexOf(o)<0)orig.push(o);for(let i=orig.length-1;i>=0;i--)if(orig[i].parent!==scene)orig.splice(i,1);}}};}
function unaReport(){return 'Una sola lista para decidir qué se ve: '+(UNA.on?'sí':'no')+' · sueltas '+UNA.O.length+' (y '+UNA.vac+' ya fundidas o vacías, fuera) · fuera de la vista '+UNA.out+' · a three.js '+ECZ.kept+' · listas rehechas '+UNA.rb+', de casillas '+UNA.cr+(UNA.err?' · ERROR '+UNA.err:'');}
{const R=renderer.render;renderer.render=function(sc,cam){if(UNA.on&&sc===scene&&cam===camera)return R.apply(this,arguments);if(sc!==scene||!cam||!cam.isCamera||!ECZ.cells.size||!ecOn()){ECZ.on=0;return R.apply(this,arguments);}
  ECZ.on=1;const orig=scene.children;let kept;
  try{kept=ECZ.kb||(ECZ.kb=[]);kept.length=0;let hid=0;cam.updateMatrixWorld();_ecM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);_ecF.setFromProjectionMatrix(_ecM);
    const mr=cam===camera&&!ECR.off;let ng=0,nt=0;ECR.fr++;   // informe 23 · 10: la misma lista en cada imagen (antes, una nueva de miles de huecos)
    for(let i=0;i<orig.length;i++){const o=orig[i];if(o.__ec)continue;if(!o.visible&&ECZ.hid!==0){hid++;continue;}if(mr){if(o.__oqh===o.children.length+1){nt++;continue;}if(ecrFuera(o)){ng++;continue;}}kept.push(o);}ECZ.nh=hid;   // v417: lo oculto tampoco (informe 20: ~7.900 trozos de vegetación instanciados y ocultos como hijos directos)
    const far=ECZ.farD>0?Math.min(cam.far||5000,ECZ.farD):(cam.far||5000),cp=cam.getWorldPosition(_ecV);let sk=0;
    const inF=ecInF(),FC=ECZ.fc||(ECZ.fc=[]),P=_ecF.planes;FC.length=0;
    for(const C of ECZ.cells.values()){if(!C.m.length)continue;if(C.s.center.distanceTo(cp)-C.s.radius>far||!_ecF.intersectsSphere(C.s)){sk+=C.m.length;continue;}
      // informe 23 · 3: si la casilla entera cae dentro del encuadre, three.js no comprueba una a una sus piezas sueltas
      let all=false;if(inF){all=true;const c=C.s.center,r=C.s.radius;for(let k=0;k<6;k++){const p=P[k];if(p.normal.x*c.x+p.normal.y*c.y+p.normal.z*c.z+p.constant<r){all=false;break;}}}
      for(let i=0;i<C.m.length;i++){const o=C.m[i];if(o.parent===scene&&(o.visible||ECZ.hid===0)){if(mr&&o.__oqh===o.children.length+1){nt++;continue;}kept.push(o);if(all&&o.isMesh&&o.frustumCulled){o.frustumCulled=false;FC.push(o);}}}}
    ECR.g=ng;ECR.t=nt;ECZ.nin=FC.length;
    ECZ.kept=kept.length;ECZ.skip=sk;}catch(e){if(!ECZ.err)ECZ.err=String(e&&e.message||e).slice(0,120);return R.apply(this,arguments);}
  const L=kept.length;scene.children=kept;try{return R.apply(this,arguments);}finally{scene.children=orig;if(ECZ.fc)for(const o of ECZ.fc)o.frustumCulled=true;
    // si algo se añadió o quitó de la escena mientras se dibujaba, se pasa a la lista de verdad
    if(kept.length!==L||kept.some((o,i)=>i<L&&o.parent!==scene)){for(const o of kept)if(o.parent===scene&&orig.indexOf(o)<0)orig.push(o);for(let i=orig.length-1;i>=0;i--)if(orig[i].parent!==scene)orig.splice(i,1);}}};}
// INFORME 27: en la comparación alterna, dar por vistas las casillas enteras dentro del encuadre salió peor en los dos sitios y en las
// cuatro parejas (Ágora −10 ms, Hálade −13 ms por imagen). Desde la v432 queda apagado; ?ef=1 lo enciende (la fila 3 de la prueba lo mide).
ECZ.inF0=/[?&]ef=1/.test(location.search)?0:1;ECZ.inFoff=ECZ.inF0;
function ecInF(){return !ECZ.inFoff&&!/[?&](ef|nuevo)=0/.test(location.search);}
function ecReport(){return unaReport()+'\n'+'Escena por casillas: '+(ecOn()?'sí':'no')+(ecInF()?' (casillas enteras en el encuadre sin comprobar pieza a pieza: '+(ECZ.nin||0)+' piezas en la última imagen)':'')+' · '+ECZ.n+' piezas en '+ECZ.cells.size+' casillas · en la última imagen se le pasaron a three.js '+ECZ.kept+' hijos y se saltaron '+ECZ.skip+' (más '+(ECZ.nh||0)+' ocultos) · gente fuera de la vista sin recorrer '+ECR.g+' · grupos tapados sin recorrer '+ECR.t+' · movidas '+ECZ.moved+(ECZ.err?' · ERROR '+ECZ.err:'');}
