// ============================================================ PLAN DE 20 FPS · 4 (9/12): UN SOLO MATERIAL PARA LO DE COLOR LISO
// Por qué hornear casi no bajó llamadas (informe 20): solo se juntan piezas que comparten material, y casi cada color es un material.
// Aquí, al fundir por casillas (341 O2, mg6Build), las piezas de un Lambert «liso» (sin texturas, opaco, por delante, sin brillo propio,
// sin sombreador propio) van todas al mismo grupo, con su color escrito en los vértices (multiplicado por los colores de vértice si el
// material los usaba) y un material común con color por vértice. Además, en el nivel bajo, 341 funde hasta 1.200 vértices por pieza
// (antes 400) y casillas a partir de 2 piezas (antes 4); y lo que llega a una casilla ya fundida (destinos que se cargan después, lo que
// vuelve tras el descarte por distancia) se funde en casillas «extra» de la misma casilla (hasta 3), en vez de quedarse suelto. ?mu=0 (o ?nuevo=0) lo apaga. Prefijo mtu, objeto MTU.
const MTU={mat:null,n:0};
function mtuOff(){return /[?&](mu|nuevo)=0/.test(location.search);}
function mtuPlain(t){if(mtuOff()||!t||Array.isArray(t)||t.type!=='MeshLambertMaterial')return false;
  if(t.map||t.alphaMap||t.lightMap||t.aoMap||t.emissiveMap||t.specularMap||t.envMap||t.transparent||t.alphaTest>0||t.side!==THREE.FrontSide||t.flatShading||t.wireframe||t.morphTargets)return false;
  if(t.emissive&&t.emissive.getHex()!==0)return false;if(t.onBeforeCompile!==THREE.Material.prototype.onBeforeCompile)return false;if(t.opacity<1)return false;
  for(const k in t.userData)return false;return true;}
function mtuMat(t){if(!MTU.mat){MTU.mat=new THREE.MeshLambertMaterial({vertexColors:true});MTU.mat.userData.mtu=1;}MTU.n++;return MTU.mat;}
// informe 23 · 5: lo mismo para las piezas con textura: las que comparten la misma imagen (y cara) van al mismo grupo aunque cada una
// lleve su tinte, con el tinte escrito en los vértices y un material común por imagen. Informe 23: «piezas sueltas a más de 120 m»,
// 141-214 llamadas en el Partenón, Esparta, Mégara, Corinto, Argos, Mantinea y el Ágora de noche. Solo vale para lo que se funde
// después de arrancar (no se puede encender y apagar en marcha). ?mx=0 (o ?nuevo=0) lo apaga. MTU.tex: un material por imagen.
MTU.tex=new Map();MTU.nt=0;
function mtuTexOk(t){if(/[?&](mx|nuevo)=0/.test(location.search)||!t||Array.isArray(t)||t.type!=='MeshLambertMaterial'||!t.map)return false;
  if(t.alphaMap||t.lightMap||t.aoMap||t.emissiveMap||t.specularMap||t.envMap||t.transparent||t.alphaTest>0||t.flatShading||t.wireframe||t.morphTargets||t.opacity<1)return false;
  if(t.emissive&&t.emissive.getHex()!==0)return false;if(t.onBeforeCompile!==THREE.Material.prototype.onBeforeCompile)return false;if(t.map.isVideoTexture)return false;
  for(const k in t.userData)return false;return true;}
function mtuTexMat(t){const k=t.map.uuid+'|'+t.side;let M=MTU.tex.get(k);if(!M){M=new THREE.MeshLambertMaterial({map:t.map,vertexColors:true,side:t.side});M.userData.mtu=2;MTU.tex.set(k,M);}MTU.nt++;return M;}
gfHook('368_material_unico',function(){try{if(typeof MG6==='undefined'||mtuOff())return;let t='alto';try{t=k9Tier();}catch(e){}if(t==='bajo'){if(!MG6.maxV||MG6.maxV<6500)MG6.maxV=6500;   /* (v570) antes 1200: los triglifos y molduras de cada templo (3.000-6.000) iban sueltos */MG6.minP=2;MG6.extra=1;}}catch(e){}});
function mtuReport(){let m=0,p=0;try{for(const C of MG6.cells.values())for(const M of C.M){if(M.material===MTU.mat){m++;p+=M.userData.mg6||0;}}}catch(e){}let mt=0,pt=0;try{const T=new Set(MTU.tex.values());for(const C of MG6.cells.values())for(const M of C.M){if(T.has(M.material)){mt++;pt+=M.userData.mg6||0;}}}catch(e){}
  return 'Material único: '+(mtuOff()?'no':'sí')+' · '+m+' mallas con '+p+' piezas de color liso · con textura y tinte en los vértices: '+(/[?&](mx|nuevo)=0/.test(location.search)?'no':mt+' mallas con '+pt+' piezas ('+MTU.tex.size+' imágenes)');}
