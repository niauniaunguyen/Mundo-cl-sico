// ============================================================ PLAN «COMO SKYRIM» · FASE 4 (13/12): VISIBILIDAD RECORDADA
// Fallout 4 y Horizon guardan de antemano qué zonas se ven desde cada sitio. Aquí no hay mundo horneado (la fase 1 se aplazó), así que
// la tabla se va aprendiendo mientras se juega, con el descarte de lo tapado de 293 (cajas invisibles y preguntas a la gráfica):
//  · Por cada «sitio de vista» (casilla de 16 m donde está la cámara × uno de 8 rumbos) se recuerda qué celdas de 293 quedaron tapadas.
//  · Al volver a ese sitio, esas celdas se preguntan en la primera imagen (no cada 8, como las demás) y se ocultan con UNA respuesta
//    negativa en vez de dos: lo que ya sabíamos tapado deja de dibujarse en 1-2 imágenes en vez de en ~10. Nunca se oculta nada sin
//    que la gráfica lo confirme en esa imagen, así que no puede desaparecer algo que se ve (si la memoria se equivoca, solo se pregunta antes).
//  · Con la cámara quieta, 293 trabaja una imagen de cada VRC.k (3): lo tapado no cambia si no se mueve la cámara (las respuestas
//    pendientes se recogen en la siguiente). Al moverse o girar, vuelve a trabajar en cada imagen.
// ?vr=0 (o ?nuevo=0) lo apaga. Prefijo vis. camQuieta() la usa también 385.
const VRC={url:/[?&](vr|nuevo)=0/.test(location.search),off:false,k:3,mem:new Map(),cur:null,max:4000,hit:0,miss:0,early:0,skip:0,run:0,
  lp:new THREE.Vector3(1e9,0,0),lq:new THREE.Quaternion(),lt:0,still:false,stillN:0,vmL:[]};
function visOn(){return !VRC.url&&!VRC.off;}
// ¿la cámara del jugador está quieta respecto a la imagen anterior? (se calcula una vez por imagen)
function camQuieta(){const t=performance.now();if(t-VRC.lt<4)return VRC.still;VRC.lt=t;
  try{const p=camera.position,q=camera.quaternion,d=p.distanceTo(VRC.lp),a=1-Math.abs(q.dot(VRC.lq));VRC.lp.copy(p);VRC.lq.copy(q);
    const s=d<0.01&&a<1e-7;VRC.stillN=s?VRC.stillN+1:0;VRC.still=VRC.stillN>=2;}catch(e){VRC.still=false;}return VRC.still;}
function visKey(){const p=camera.position;let y=0;try{const e=new THREE.Euler().setFromQuaternion(camera.quaternion,'YXZ');y=e.y;}catch(e){}
  const s=Math.round(((y/(Math.PI*2))*8+8))%8;return Math.floor(p.x/16)+','+Math.floor(p.z/16)+','+Math.floor(p.y/16)+','+s;}
// guardar lo tapado del sitio que se deja; preparar lo del sitio al que se llega
function visSwitch(k){const O=OQ;if(VRC.cur!==null){const S=[];for(const C of O.hidL)S.push(C);if(S.length){VRC.mem.delete(VRC.cur);VRC.mem.set(VRC.cur,S);if(VRC.mem.size>VRC.max)VRC.mem.delete(VRC.mem.keys().next().value);}}
  for(const C of VRC.vmL)C.vm=0;VRC.vmL=[];VRC.cur=k;const L=VRC.mem.get(k);if(L){VRC.hit++;for(const C of L){if(!C.items||!C.items.length)continue;C.vm=1;VRC.vmL.push(C);if(!C.hid&&!C.q)C.qf=-99;}}else VRC.miss++;}
{const f=oqAfter;oqAfter=function(){if(!visOn())return f.apply(this,arguments);
  if(!OQ.on||typeof ui==='undefined'||ui==='start'||!state)return f.apply(this,arguments);
  if(camQuieta()&&(OQ.frame%VRC.k)!==0){OQ.frame++;VRC.skip++;return;}
  try{const k=visKey();if(k!==VRC.cur)visSwitch(k);}catch(e){}
  const r=f.apply(this,arguments);VRC.run++;
  // recordadas como tapadas: con una respuesta negativa basta
  try{for(const C of VRC.vmL)if(C.vm&&!C.hid&&C.inF&&C.neg>=1){oqHide(C);VRC.early++;}}catch(e){}
  return r;};}
function visReport(){return 'Visibilidad recordada: '+(VRC.url?'no':VRC.off?'apagada':'sí')+' · '+VRC.mem.size+' sitios de vista aprendidos · al llegar: '+VRC.hit+' recordados, '+VRC.miss+' nuevos · '+VRC.early+' celdas ocultas antes · con la cámara quieta se saltó '+VRC.skip+' de '+(VRC.skip+VRC.run)+' pasadas de 293';}
