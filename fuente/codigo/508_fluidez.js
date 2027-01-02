// ============================================================ FLUIDEZ EN ORDENADORES MODESTOS (24/12, propuesta 6)  ·  ?flu=0 apaga lo de este módulo
// Medido sin pantalla en los dos modos, nivel bajo. Lo que se encontró no estaba en el dibujo sino antes y alrededor:
//  · 001 applyFlats: en Roma, 137 de los 172 s de carga (rayos contra ciudades enteras fundidas). Arreglado allí (FLATX).
//  · 320 memMerge: parones de hasta 0,8 s al fundir cada destino durante los primeros minutos. Ahora, a trozos de 5 ms.
//  · 161: la caché del relieve se quedaba en memoria (55-71 MB) y desde la segunda visita daba sombreado plano a algunos relieves.
// Aquí: los relieves que no se ven no guardan coordenadas de textura, normales ni una lista de triángulos propia desde el principio
// (320 ya lo hacía, pero solo en el nivel bajo y minutos después de empezar).
// Construir los destinos al viajar, la idea inicial, se queda sin hacer: con lo anterior, la construcción de los edificios de los destinos
// es una parte pequeña de la carga, y aplazarla obligaría a rehacer paredes, suelos, estelas, personajes y misiones de cada uno. Prefijo flu.
const FLU={on:!/[?&]flu=0/.test(location.search),lz:0,slim:0,t0:0,load:0,top:'',err:null};
if(FLU.on){
  // las normales que recalculan los rellanos y el relieve (001, 185), solo cuando el destino se vaya a ver
  {const f=applyFlats;applyFlats=function(){const P=THREE.BufferGeometry.prototype,cv=P.computeVertexNormals,own=new Map();
    for(const I of ISLANDS)if(I.mesh&&trmTerrain(I.mesh)&&Math.abs(I.x)>6000)own.set(I.mesh.geometry,I);
    P.computeVertexNormals=function(){const I=own.get(this);if(!I)return cv.apply(this,arguments);if(this.attributes.normal)this.deleteAttribute('normal');if(!this.userData.lzN){this.userData.lzN=1;FLU.lz++;}if(!LZ.list.includes(I))LZ.list.push(I);};
    try{return f.apply(this,arguments);}finally{P.computeVertexNormals=cv;}};}
  {const f=ldRun;ldRun=function(steps,onErr,onDone){FLU.t0=performance.now();return f(steps,onErr,function(){
    try{FLU.load=performance.now()-FLU.t0;FLU.top=Object.entries(LD.dur).sort((a,b)=>b[1]-a[1]).slice(0,5).map(e=>e[0].replace(/#\d+$/,'')+' '+(e[1]/1000).toFixed(1)+' s').join(', ');
      for(const I of ISLANDS)if(I.mesh&&trmTerrain(I.mesh)){trmSlim(I.mesh.geometry);FLU.slim++;
        const g=I.mesh.geometry;if(g.userData.lzN&&g.attributes.normal)g.deleteAttribute('normal');}   // las de fábrica (planas), que no valen
    }catch(e){FLU.err=String(e&&e.message||e).slice(0,120);}
    return onDone&&onDone.apply(this,arguments);});};}
}
function fluReport(){return 'Fluidez (508): '+(FLU.on?'construir el mundo '+(FLU.load/1000).toFixed(1)+' s (lo que más: '+FLU.top+') · rellanos: '+FLATX.n+' mallas repartidas, '+FLATX.rays+' rayos cortos · relieve: '+ICACHE.hits+' de la caché y '+ICACHE.miss+' calculados · normales aplazadas '+FLU.lz+' · relieves aligerados '+FLU.slim+
  (performance.memory?' · memoria '+Math.round(performance.memory.usedJSHeapSize/1e6)+' MB':''):'apagado (?flu=0)')+(FLU.err?' · error: '+FLU.err:'');}
