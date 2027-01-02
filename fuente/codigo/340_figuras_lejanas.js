// ============================================================ FIGURAS LEJANAS (5/12, segunda prueba del mini-PC con Intel N100)
// Con el modo ligero ya puesto, el Partenón seguía a 11 imágenes/s: 1.074 llamadas de dibujo y 2,2 millones de triángulos.
// Contado aquí desde el mismo sitio: unas 80 figuras sencillas (las de piezas: 10-15 llamadas cada una) a más de 150 m, en la ciudad baja,
// sumaban unas 1.000 llamadas y medio millón de triángulos para personas que en pantalla miden 5-10 píxeles. Son los personajes
// quietos (186, NPB.all: los paseantes ya tienen sus figuras planas, 270) y las estatuas de tamaño natural que quedan fuera del radio
// de las de Blender (STB.R). Ninguna estaba en el descarte por distancia: 113 (CULL) trabaja con grupos enteros y 291 se salta a las personas.
// Aquí dejan de dibujarse a partir de una distancia según el nivel del equipo (bajo 110 m, medio 180 m, alto 350 m; las estatuas, un
// 50 % más lejos). Como en 291, no se toca .visible (lo usan las épocas, las misiones, los interiores…) sino la capa de dibujo (lySet, bit 1).
// Las estatuas grandes (más de 1,5 veces el tamaño natural: la Prómacos, los colosos) no se ocultan nunca.
const FL={i:0,hid:0,W:new Set(),wT:0,D:{bajo:110,medio:180,alto:350},v:new THREE.Vector3(),s:new THREE.Vector3()};
function flDist(){try{return FL.D[k9Tier()]||350;}catch(e){return 350;}}
function flSet(g,hide){g.traverse(m=>{if(m.isMesh)lySet(m,1,hide);});}
function flOne(g,lim2,statue){if(!g||!g.parent)return;let hide=false;
  if(!FL.W.has(g)){g.getWorldPosition(FL.v);const d2=(FL.v.x-camera.position.x)**2+(FL.v.z-camera.position.z)**2;
    if(statue){g.getWorldScale(FL.s);if(FL.s.y<=1.5&&d2>lim2*2.25)hide=true;}else if(d2>lim2)hide=true;}
  if(hide!==!!g.userData.flH){g.userData.flH=hide;flSet(g,hide);FL.hid+=hide?1:-1;}
  else if(hide)flSet(g,true);}   // piezas que se cuelgan después (detalle de cerca, accesorios) también se apartan
gfHook('340_figuras_lejanas',function(dt){if(typeof NPB==='undefined'||typeof STB==='undefined'||!state)return;
  FL.wT-=dt;if(FL.wT<=0){FL.wT=3;try{FL.W=new Set(walkers.map(w=>w.g));}catch(e){}}
  const D=flDist(),lim2=D*D,A=NPB.all,S=STB.list,N=A.length+S.length;if(!N)return;
  for(let k=0;k<Math.min(N,40);k++){FL.i=(FL.i+1)%N;const i=FL.i;try{if(i<A.length)flOne(A[i],lim2,false);else flOne(S[i-A.length].g,lim2,true);}catch(e){}}});
function flReport(){return 'Figuras lejanas apartadas: '+FL.hid+' (a más de '+flDist()+' m; estatuas a más de '+Math.round(flDist()*1.5)+' m)';}
