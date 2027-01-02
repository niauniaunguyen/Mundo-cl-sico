// ============================================================ PLAN DE 30 FPS · FASE 1 (10/12): LAS PIEZAS SUELTAS LEJANAS
// Informe 13: «piezas sueltas a más de 120 m», ~220 llamadas en el Ágora. Medido sin pantalla, ya sin el terreno (que salía ahí por
// error: ver 356 y 350) y con la distancia a la geometría (la fila usa el origen del objeto, y muchas piezas tienen la geometría en
// coordenadas del mundo con el origen en 0,0): ~170-200 llamadas de verdad lejanas, pero solo ~40.000 triángulos: lo que cuesta es cada
// llamada (~37 µs en el mini-PC). Son piezas de edificios, puestos y escenas que la fusión por casillas de 64 m de 341 (MG6) no
// alcanzaba: solo funde a menos de 230 m (y deshace a más de 290).
// (1) En los niveles bajo y medio, ese radio pasa a PSL.R m (y deshace a PSL.R+60), y mientras quedan casillas en cola se mira cada
// 0,2 s en vez de cada 0,7 (con ~200 casillas en ese radio, la cola tardaba más de dos minutos; 5 ms cada vez, como antes).
// (2) Justo antes de dibujar cada cosa con la cámara principal, si su esfera mide en pantalla menos de PSL.px píxeles de radio (un
// punto de ~1,5 píxeles) y está a más de 25 m, no se dibuja (sigue en la escena, con su sombra). Son pocas (casi todo lo diminuto son
// ojos y dedos de figuras cercanas), pero no cuesta nada. Fuera: copias (InstancedMesh), figuras con esqueleto, rótulos, partículas,
// líneas y el terreno.
// (2) va apagado (PSL.px=0, sin envoltorio): informe 16, en el mini-PC limita el procesador y solo se saltaba 1-2 llamadas por imagen.
// ?ps=0 (o ?nuevo=0) lo apaga. Prefijo psl, objeto PSL. (350 no cuenta lo que se salta.)
const PSL={R:520,px:0,minD:25,on:false,F:0,fr:-1,skip:0,last:0,inst:false,e:null};
function pslOn(){let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto'&&!/[?&](ps|nuevo)=0/.test(location.search);}
// ¿esta llamada dibuja algo de menos de un píxel?
function pslSkip(cam,geo,mat,o){if(!PSL.on||!(PSL.px>0)||cam!==camera||!cam.isPerspectiveCamera)return false;
  if(o.isInstancedMesh||o.isSkinnedMesh||o.isSprite||o.isPoints||o.isLine||mat.isMeshDepthMaterial||mat.isMeshDistanceMaterial)return false;
  const bs=geo.boundingSphere;if(!bs||o.userData.k9piece)return false;
  const e=o.matrixWorld.elements,c=bs.center,x=e[0]*c.x+e[4]*c.y+e[8]*c.z+e[12]-cam.position.x,y=e[1]*c.x+e[5]*c.y+e[9]*c.z+e[13]-cam.position.y,z=e[2]*c.x+e[6]*c.y+e[10]*c.z+e[14]-cam.position.z;
  const d2=x*x+y*y+z*z;if(d2<PSL.minD*PSL.minD)return false;
  const s2=Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10]);
  const fr=renderer.info.render.frame;if(fr!==PSL.fr){PSL.fr=fr;PSL.F=renderer.domElement.height/2/Math.tan(cam.fov*Math.PI/360);PSL.last=PSL.skip;PSL.skip=0;}
  const px=bs.radius*Math.sqrt(s2/d2)*PSL.F;if(px<PSL.px){PSL.skip++;return true;}return false;}
function pslInstall(){if(PSL.inst||!(PSL.px>0)||typeof renderer==='undefined'||!renderer)return;const f=renderer.renderBufferDirect;
  renderer.renderBufferDirect=function(cam,sc,geo,mat,o,grp){if(o.isInstancedMesh===true&&o.count===0)return;/* (v577) listas con cero copias: three.js preparaba el material para no dibujar nada */try{if(pslSkip(cam,geo,mat,o))return;}catch(e){if(!PSL.e){PSL.e=String(e&&e.message||e).slice(0,140);console.warn('psl',e);}}return f.apply(this,arguments);};PSL.inst=true;}
gfHook('358_piezas_sueltas_lejanas',function(){try{pslInstall();PSL.on=pslOn();if(typeof MG6!=='undefined'){MG6.R=PSL.on?PSL.R:230;MG6.tq=PSL.on?0.2:0;}}catch(e){if(!PSL.e)PSL.e=String(e&&e.message||e).slice(0,140);}});
function pslReport(){return 'Piezas lejanas: fusión por casillas hasta '+(typeof MG6!=='undefined'?MG6.R:'?')+' m ('+(typeof MG6!=='undefined'?MG6.cells.size:0)+' casillas) · de menos de '+PSL.px+' píxel sin dibujar: '+(PSL.on?PSL.last+' en la última imagen':'apagado')+(PSL.e?' · error: '+PSL.e:'');}
