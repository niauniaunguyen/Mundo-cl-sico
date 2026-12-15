// ═══ M7 · Luces puntuales solo donde llegan (v436) ═══
// 004 calcula las luces puntuales (antorchas, hogueras, lámparas) en cada píxel de todo lo que es Lambert, que es casi todo. Como en los
// motores con «light culling» (Skyrim reparte un máximo de luces por objeto; los motores modernos, por casillas de pantalla):
//  1. En cada píxel, cada luz se salta si el píxel queda más lejos que su alcance (distance): sin la potencia ni el producto escalar.
//     El resultado es el mismo, porque más allá del alcance three.js ya daba 0.
//  2. Lo lejano fundido (casillas de 383 a 520-1.600 m, y las piezas que L3/L10 dibujan en el fondo) no hace el bucle de luces puntuales:
//     ninguna antorcha alcanza tan lejos. Solo sol, cielo y ambiente.
// Una luz sin alcance (distance 0) se calcula siempre, como antes. ?lp=0 lo quita.
const LPD={off:/[?&](lp|nuevo)=0/.test(location.search),ok:false,far:0};
(function(){if(LPD.off)return;try{const L=THREE.ShaderLib.lambert,A='for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\ngetPointDirectLightIrradiance( pointLights[ i ], gp, pl );',
    B='reflectedLight.directDiffuse+=saturate(dot(gp.normal,pl.direction))*PI*pl.color*BRDF_Diffuse_Lambert(diffuseColor.rgb);\n}';
  const fs=L.fragmentShader,i=fs.indexOf(A),j=fs.indexOf(B,i);if(i<0||j<0)return;
  L.fragmentShader=fs.slice(0,i)+'for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n{vec3 lpV=pointLights[ i ].position-gp.position;float lpD=pointLights[ i ].distance;if(lpD<=0.0||dot(lpV,lpV)<lpD*lpD){\ngetPointDirectLightIrradiance( pointLights[ i ], gp, pl );'+
    fs.slice(i+A.length,j)+'reflectedLight.directDiffuse+=saturate(dot(gp.normal,pl.direction))*PI*pl.color*BRDF_Diffuse_Lambert(diffuseColor.rgb);\n}}\n}'+fs.slice(j+B.length);
  LPD.ok=true;}catch(e){}})();
// un material lejano: sin el bucle de luces puntuales (una variante de programa aparte, la misma para todos los lejanos)
// (si el material ya traía su propio onBeforeCompile, se encadena: primero el suyo y luego este cambio)
function lpdFar(m){if(LPD.off||!m||m.userData.lpdFar||m.type!=='MeshLambertMaterial')return;
  const ob=m.onBeforeCompile,base=ob===THREE.Material.prototype.onBeforeCompile,ok=m.customProgramCacheKey;
  m.userData.lpdFar=1;LPD.far++;m.onBeforeCompile=function(s,r){if(!base)ob.call(this,s,r);s.fragmentShader=s.fragmentShader.replace('#if NUM_POINT_LIGHTS > 0\n{GeometricContext gp','#if 0\n{GeometricContext gp');};
  m.customProgramCacheKey=function(){return (base?'':ok.call(this)+'|')+'lpdFar';};m.needsUpdate=true;}
slowTick(()=>{if(LPD.off)return;try{if(typeof MGV!=='undefined'&&MGV.mat)for(const k in MGV.mat)lpdFar(MGV.mat[k]);}catch(e){}},2000,'M7 luces lejanas');
// las piezas que el fondo lejano (404, L10) dibuja con Lambert equivalente
if(typeof l10Px==='function'){const f=l10Px;l10Px=function(m){const p=f.apply(this,arguments);if(p)lpdFar(p);return p;};}
function lpdReport(){return 'M7 · luces puntuales por alcance: '+(LPD.off?'no':(LPD.ok?'sí':'no se pudo aplicar')+' · '+LPD.far+' materiales lejanos sin luces puntuales');}
