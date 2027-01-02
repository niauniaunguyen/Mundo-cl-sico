// ============================================================ CHROMEBOOK, CUARTA RONDA (4/12): 15 imágenes/s en un Chromebook real
// Medido en el Ágora (navegador de pruebas, nivel bajo): 3,7 millones de triángulos y 2.100 llamadas por fotograma. Lo que pesa:
//  la vegetación (1,1 millones: los árboles de 384 triángulos se dibujaban hasta 1.140 m), las piezas repetidas (casas, bloques:
//  0,9 millones; su versión de caja a distancia solo se usaba en piezas de más de 2.500 triángulos), la hierba de tarjetas
//  transparentes (cara para la tarjeta gráfica), unos 30 gorriones con 4 piezas cada uno, y en la CPU 6-13 ms por fotograma
//  solo en recorrer las matrices de 30.000 objetos, casi todos quietos. Además, el descarte por distancia (CULL, 113) apuntaba
//  250 objetos por fotograma: con 25.000 en la escena, el primer minuto en un equipo lento se dibujaba casi todo el mundo.
// Todo esto vale solo para el nivel «bajo» (salvo el apunte rápido del descarte, que no cambia nada de lo que se ve).
const CB4={far:0,heavy:0,regMs:0,skip:0,on:0};
// 1. el descarte por distancia apunta todo en los primeros segundos (hasta 5 ms por fotograma) en vez de a 250 objetos por fotograma
{const f=cullTick;cullTick=function(dt){const r=f.apply(this,arguments);try{if(CULL.on&&!(CULL.rest>0)){const t0=performance.now();let n=1;while(n&&performance.now()-t0<5)n=cullRegister(150);CB4.regMs+=performance.now()-t0;}}catch(e){}return r;};}
// 2. vegetación, hierba de tarjetas y piezas repetidas más cerca
function cb4Far(){if(!cb3Low()||typeof CHUNKS==='undefined')return;let n=0;
  for(const c of CHUNKS){const im=c.im;if(!im||c.far<0)continue;if(c.far0===undefined)c.far0=c.far;const mt=Array.isArray(im.material)?im.material[0]:im.material;let lim;
    if(mt&&mt.alphaTest>0)lim=120;               // tarjetas recortadas (hierba, cañas): la tarjeta gráfica las dibuja píxel a píxel
    else if(im.userData.veg)lim=c.far0*0.33;      // árboles y matas: unos 630 m los grandes
    else lim=600;
    if(c.far>lim){c.far=lim;n++;}}CB4.far+=n;}
{const f=k9LiteScan;k9LiteScan=function(){const r=f.apply(this,arguments);try{cb4Far();}catch(e){}return r;};}
slowTick(()=>{try{cb4Far();}catch(e){}},4000,'319_chromebook_4:20');
// 3. versión de caja o de silueta a distancia también para las piezas repetidas medianas (desde 400 triángulos)
cb3Heavy=function(c){const im=c.im,G=im.geometry;if(!im.isInstancedMesh||im.userData.veg||im.userData.cb3s||!im.userData.chunk||im.count<1)return false;const t=(G.index?G.index.count:G.attributes.position.count)/3;if(t>=400)CB4.heavy++;return t>=400;};
// 4. distancia de visión y niebla más cortas (el cielo, más cerca para que no lo corte el plano lejano)
{const f=k9Apply;k9Apply=function(){const r=f.apply(this,arguments);try{if(cb3Low()&&camera.far!==2000){camera.far=2000;camera.updateProjectionMatrix();skyMesh.scale.setScalar(0.45);}}catch(e){}return r;};}
{const R=renderer.render.bind(renderer);renderer.render=function(sc,cam){if(sc===scene&&scene.fog&&cb3Low()&&scene.fog.far>1700){scene.fog.far=1700;if(scene.fog.near>700)scene.fog.near=700;}return R(sc,cam);};}
// 5. matrices: los grupos que el congelador (279) da por quietos no se recorren en cada fotograma
{const U0=THREE.Object3D.prototype.updateMatrixWorld;scene.updateMatrixWorld=function(force){
  if(force||this.matrixWorldNeedsUpdate||!cb3Low()||typeof K11F==='undefined')return U0.call(this,force);
  const ch=this.children;let k=0;
  for(let i=0;i<ch.length;i++){const c=ch[i];if(!c.visible){k++;continue;}if(!c.matrixAutoUpdate&&!c.matrixWorldNeedsUpdate){const S=K11F.roots.get(c);if(S&&S.fz){k++;continue;}}c.updateMatrixWorld(false);}
  CB4.skip=k;CB4.on=1;};}
// 6. menos gorriones (cada uno son 4 piezas): 8 como mucho
{const f=g5Sparrows;g5Sparrows=function(){const r=f.apply(this,arguments);try{if(cb3Low()&&G5.sp.length>8){for(const s of G5.sp.slice(8))scene.remove(s.m);G5.sp.length=8;}}catch(e){}return r;};}
function cb4Report(){return 'Chromebook 4: '+CB4.far+' trozos acercados, '+CB4.heavy+' grupos con caja a distancia, apunte del descarte '+CB4.regMs.toFixed(0)+' ms, '+CB4.skip+' grupos quietos sin recorrer (congelados '+(typeof K11!=='undefined'?K11.frz+'/'+K11.unfrz:'-')+', '+(typeof K11F!=='undefined'?K11F.roots.size:'-')+' vistos)'+(CULL?' · descarte: '+CULL.reg.length+' apuntados, '+CULL.out+' fuera':'');}
// 7. los caminantes que no se ven (lejos o en casa) no calculan colisiones ni mueven brazos y piernas: 414 en Atenas, cada fotograma
{const f=personWalk;personWalk=function(g){if(g&&!g.visible&&cb3Low())return;return f.apply(this,arguments);};}
{const f=npcStep;npcStep=function(g,ux,uz,st){if(g&&!g.visible&&cb3Low()){g.position.x+=ux*st;g.position.z+=uz*st;return true;}return f.apply(this,arguments);};}
// 8. el descarte por distancia saca y mete objetos de una vez: antes cada salida buscaba el objeto entre 9.000 (picos de 100 ms)
cullEval=function(){const X=camera.position.x,Z=camera.position.z;let w=0;const rem=new Set(),add=[];
  for(const e of CULL.reg){if(e.gone)continue;const o=e.o;if(!e.out&&o.parent!==scene){e.gone=true;CULL.idx.delete(o);continue;}CULL.reg[w++]=e;
    const cx=e.cx+(o.position.x-e.px),cz=e.cz+(o.position.z-e.pz),dC=Math.hypot(cx-X,cz-Z),want=dC-e.r<e.lim&&!(e.occ&&dC>60);
    if(want&&e.out){add.push(o);e.out=false;CULL.out--;}else if(!want&&!e.out){rem.add(o);e.out=true;CULL.out++;}}
  CULL.reg.length=w;
  if(rem.size){const ch=scene.children;let j=0;for(let i=0;i<ch.length;i++){const o=ch[i];if(rem.has(o)){o.parent=null;o.dispatchEvent({type:'removed'});}else ch[j++]=o;}ch.length=j;CB4.rem+=rem.size;}
  for(const o of add){if(o.parent)o.parent.remove(o);o.parent=scene;scene.children.push(o);o.dispatchEvent({type:'added'});}};
CB4.rem=0;
// 9. ¿lo tapa un muro? Más allá de 500 m no se mira (se da por visible) y sin crear un conjunto en cada rayo
{const f=o10Blocked;o10Blocked=function(x0,z0,x1,z1){if(!cb3Low())return f.apply(this,arguments);const dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz);if(L<4||L>500)return false;const st=Math.ceil(L/(CELL*0.5));let last=null;
  for(let s=0;s<=st;s++){const x=x0+dx*s/st,z=z0+dz*s/st,key=ck(Math.floor(x/CELL),Math.floor(z/CELL));if(key===last)continue;last=key;const a=cgrid.get(key);if(!a)continue;
    for(const o of a){if(!o.s)continue;const ex=o.x2-o.x1,ez=o.z2-o.z1,sl=Math.hypot(ex,ez);if(sl<4)continue;const den=dx*ez-dz*ex;if(Math.abs(den)<1e-6)continue;
      const t=((o.x1-x0)*ez-(o.z1-z0)*ex)/den,u=((o.x1-x0)*dz-(o.z1-z0)*dx)/den;if(t>0.04&&t<0.96&&u>=0&&u<=1&&t*L>1.5&&(1-t)*L>2.5)return true;}}return false;};}
// 10. el sellado de paredes (100) recorre todo el mundo la primera vez: a 3 ms por fotograma en vez de 6 (tarda más, pero no se nota)
slowTick(()=>{try{if(typeof SEAL2!=='undefined'){if(cb3Low()){if(!SEAL2.ms)SEAL2.ms=3;}else if(SEAL2.ms===3)SEAL2.ms=0;}}catch(e){}},2000,'319_chromebook_4:53');
