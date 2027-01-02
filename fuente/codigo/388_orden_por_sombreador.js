// ============================================================ IDEAS DE JUEGOS (13/12) · J1: LAS LLAMADAS, ORDENADAS POR SOMBREADOR
// Muchos motores (las «claves de orden» de C. Ericson, God of War; Bitsquid; Destiny) ordenan las llamadas por programa, luego por
// material, y solo después por distancia: cambiar de programa obliga a la tarjeta a cambiar de sombreador y a three.js a volver a subir
// todos los valores comunes (cámara, luces, niebla). three.js r128 quiere hacerlo, pero guarda el programa como «currentProgram» y la
// lista lee «program», que siempre está vacío: en la práctica ordena por material y distancia. Medido en el Ágora: 949 llamadas opacas,
// 46 programas distintos y 134 cambios de programa; con este orden, 46 (los cambios de material no varían: 340).
// El programa de cada material se apunta en el propio material (se vuelve a mirar si cambia su versión, o cada 120 imágenes por si
// cambian las luces). Solo cambia el orden de lo opaco: la imagen es la misma. ?so=0 (o ?nuevo=0) lo apaga; PSO.off en marcha.
const PSO={off:/[?&](so|nuevo)=0/.test(location.search),e:0,f:0};
function psoPid(m){let v=m.__pid;if(v===undefined||v<0||m.__pidV!==m.version||m.__pidE!==PSO.e){let p=null;try{p=renderer.properties.get(m).currentProgram;}catch(e){}
  v=m.__pid=p?p.id:-1;m.__pidV=m.version;m.__pidE=PSO.e;}return v;}
function psoSort(a,b){if(a.groupOrder!==b.groupOrder)return a.groupOrder-b.groupOrder;if(a.renderOrder!==b.renderOrder)return a.renderOrder-b.renderOrder;
  if(!PSO.off&&a.material!==b.material){const pa=psoPid(a.material),pb=psoPid(b.material);if(pa!==pb)return pa-pb;}
  if(a.material.id!==b.material.id)return a.material.id-b.material.id;if(a.z!==b.z)return a.z-b.z;return a.id-b.id;}
try{if(renderer.setOpaqueSort)renderer.setOpaqueSort(psoSort);}catch(e){}
gfHook('388_orden',()=>{if(++PSO.f%120===0)PSO.e++;});
function psoReport(){return 'Orden por sombreador: '+(PSO.off?'no':'sí');}
