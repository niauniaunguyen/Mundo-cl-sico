// ============================================================ IDEAS DE JUEGOS (14/12) · K1: LO LEJANO Y ESCONDIDO, FUERA DE LA ESCENA
// El mundo por partes de Unreal (World Partition) y la carga por zonas de Spider-Man sacan de la escena lo que está lejos, en vez de
// esconderlo: así no se recorre. Medido sin pantalla en el Ágora: 10.170 hijos de la escena y 8.165 escondidos. Los trozos de vegetación
// y casas se encienden y apagan a menudo (descarte por vista, 291), pero 125 grupos de gente lejana (6.587 nodos, el 20 % de toda la
// escena) llevan escondidos todo el rato, y cada recorrido completo de la escena (los repasos de 279, 342, 232…) y la puesta al día de
// matrices en los niveles medio y alto los visitan igual.
// Aquí: la gente (grupos con figura, bp/legs) escondida y a más de PCZ.D+90 m pasa a un contenedor fuera de la escena (sigue teniendo
// padre: hay código que da por desaparecida a una persona sin padre, 116 y 198). Vuelve a la escena al acercarse a PCZ.D+60 m o en
// cuanto algo la quiere visible. La lógica de los paseantes sigue moviéndola igual.
// ?ga=0 (o ?nuevo=0) lo apaga (y devuelve todo); GLF.off en marcha. Prefijo glf.
const GLF={off:/[?&](ga|nuevo)=0/.test(location.search),box:new THREE.Group(),set:new Set(),i:0,t:0,tb:0,out:0,back:0,max:0,err:null};
GLF.box.name='glf_fuera';GLF.box.visible=false;
function glfD(){let D=70;try{if(typeof PCZ!=='undefined'&&PCZ.D>0)D=PCZ.D;}catch(e){}return D;}
function glfBack(o){scene.add(o);GLF.set.delete(o);GLF.back++;}
function glfAll(){for(const o of[...GLF.set])glfBack(o);}
gfHook('401_gente_aparte',function(dt){try{
  if(GLF.off||typeof ui==='undefined'||ui==='start'){if(GLF.set.size)glfAll();return;}
  const px=player.x,pz=player.z,D=glfD(),rIn=(D+60)*(D+60),rOut=(D+90)*(D+90);
  GLF.tb+=dt;if(GLF.tb>=0.25){GLF.tb=0;for(const o of GLF.set){if(o.parent!==GLF.box){GLF.set.delete(o);continue;}const d2=(o.position.x-px)**2+(o.position.z-pz)**2;if(d2<rIn||o.visible)glfBack(o);}}
  // buscar candidatos por tandas (400 hijos por imagen)
  const ch=scene.children;let n=0;
  while(n<400&&ch.length){if(GLF.i>=ch.length)GLF.i=0;const o=ch[GLF.i];n++;const u=o.userData;
    if(!o.visible&&(u.bp||u.legs)&&!o.isLight){const d2=(o.position.x-px)**2+(o.position.z-pz)**2;if(d2>rOut){GLF.box.add(o);GLF.set.add(o);GLF.out++;if(GLF.set.size>GLF.max)GLF.max=GLF.set.size;continue;}}
    GLF.i++;}
}catch(e){if(!GLF.err)GLF.err=String(e&&e.message||e).slice(0,120);}});
// lo que pide visibilidad a mano (misiones, el mapa…) con la persona fuera: el repaso de 0,25 s la devuelve; las fotos y la prueba la ven entera
try{addEventListener('pagehide',()=>{try{glfAll();}catch(e){}});}catch(e){}
function glfReport(){return 'Gente lejana fuera de la escena (K1): '+(GLF.off?'no':'sí')+' · ahora fuera '+GLF.set.size+' (como mucho '+GLF.max+') · salidas '+GLF.out+', vueltas '+GLF.back+(GLF.err?' · error: '+GLF.err:'');}
