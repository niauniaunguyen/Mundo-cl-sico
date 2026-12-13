// ============================================================ IDEAS DE JUEGOS (13/12) · J9: EL TRABAJO PESADO, TROCEADO POR TIEMPO
// Insomniac (Spider-Man) y casi todos los mundos abiertos reparten lo que tarda mucho en trozos de 1-2 ms por imagen, para que no se
// note un tirón. Aquí había tres tirones repetidos:
//  (1) 279 recorre la escena entera cada 30 s para juntar geometrías iguales (k11Dedupe) y quitar la sombra a lo diminuto (k11Tiny):
//      ~32.000 objetos de una vez. Ahora cada recorrido es un trabajo que avanza TSJ.B ms por imagen (1,5) y sigue en la siguiente;
//  (2) la fusión por casillas (341/382) hacía cada casilla de una vez: en el informe 27, la más lenta 89 ms. Ahora se apunta cuánto
//      tarda cada grupo (media móvil) y, si una casilla de la cola costaría más de TSJ.cellMs (12 ms), se parte en casillas más
//      pequeñas (con la marca «+s», que las demás reglas ya entienden) antes de hacerla. Al llegar a un sitio (PCL) se deja más.
// ?tt=0 (o ?nuevo=0) lo apaga. Prefijo tsj.
const TSJ={off:/[?&](tt|nuevo)=0/.test(location.search),B:1.5,jobs:[],done:0,steps:0,msG:0.6,cellMs:12,split:0,max:0,err:null};
function tsjOn(){return !TSJ.off;}
function tsjAdd(name,gen){if(TSJ.jobs.some(j=>j.name===name))return;TSJ.jobs.push({name,it:gen});}
gfHook('393_trabajo_troceado',function(){if(!TSJ.jobs.length)return;const t0=performance.now(),B=(typeof PCL!=='undefined'&&PCL.on)?PCL.B:TSJ.B;
  while(TSJ.jobs.length&&performance.now()-t0<B){const J=TSJ.jobs[0];let r;try{r=J.it.next();TSJ.steps++;}catch(e){r={done:true};if(!TSJ.err)TSJ.err=String(e&&e.message||e).slice(0,120);}
    if(r.done){TSJ.jobs.shift();TSJ.done++;}}});
// recorrer la escena por trozos: cede cada 300 objetos
function* tsjWalk(f){const st=[scene];let n=0;while(st.length){const o=st.pop();f(o);const c=o.children;for(let i=c.length-1;i>=0;i--)st.push(c[i]);if(++n%300===0)yield;}}
// (1) los repasos de 279, por trozos (mismo resultado que k11Dedupe y k11Tiny)
function* tsjDedupe(){const users=new Map();
  yield* tsjWalk(o=>{if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh)return;const g=o.geometry;if(!g||!g.parameters)return;let L=users.get(g);if(!L)users.set(g,L=[]);L.push(o);});
  const canon=new Map();let n=0,k=0,bytes=0;
  for(const[g,L]of users){const key=k11GeoKey(g);if(++k%100===0)yield;if(!key)continue;const c=canon.get(key);if(!c){canon.set(key,g);continue;}if(c===g)continue;
    for(const o of L)if(o.geometry===g)o.geometry=c;for(const a in g.attributes)bytes+=g.attributes[a].array.byteLength;if(g.index)bytes+=g.index.array.byteLength;try{g.dispose();}catch(e){}n++;}
  K11.geo+=n;K11.geoSaved+=bytes;}
function* tsjTiny(){const V=new THREE.Vector3();let n=0;
  yield* tsjWalk(o=>{if(!o.isMesh||!o.castShadow||o.isInstancedMesh||o.isSkinnedMesh||o.userData.k11t)return;o.userData.k11t=1;const g=o.geometry;if(!g)return;if(!g.boundingSphere)g.computeBoundingSphere();
    o.getWorldScale(V);const r=g.boundingSphere.radius*Math.max(V.x,V.y,V.z);if(r<0.125){o.castShadow=false;n++;}});
  K11.tiny+=n;}
{const fD=k11Dedupe,fT=k11Tiny;
  k11Dedupe=function(){if(!tsjOn())return fD.apply(this,arguments);tsjAdd('dedupe',tsjDedupe());};
  k11Tiny=function(){if(!tsjOn())return fT.apply(this,arguments);tsjAdd('tiny',tsjTiny());};}
// (2) casillas de fusión más pequeñas si saldrían caras
{const fB=mg6Build;mg6Build=function(key,groups){const t=performance.now();const r=fB.apply(this,arguments);try{const d=performance.now()-t,n=Math.max(1,groups.length);
    if(d>TSJ.max)TSJ.max=d;if(r)TSJ.msG=TSJ.msG*0.8+(d/n)*0.2;}catch(e){}return r;};}
{const fW=mglWork;mglWork=function(bud){if(tsjOn()&&MG6.q.length){try{const cap=(typeof PCL!=='undefined'&&PCL.on)?PCL.cellMs:TSJ.cellMs,maxG=Math.max(3,Math.floor(cap/Math.max(0.05,TSJ.msG)));
    for(let guard=0;guard<4&&MG6.q.length;guard++){const top=MG6.q[MG6.q.length-1],k=top[0];if(typeof k!=='string'||k.indexOf('+s')>=0||top[1].length<=maxG)break;
      const A=top[1].filter(o=>!MG6.claim.has(o));if(A.length<=maxG){top[1]=A;break;}MG6.q.pop();const parts=Math.ceil(A.length/maxG),keys=[];
      for(let i=0;keys.length<parts&&i<parts+64;i++)if(!MG6.cells.has(k+'+s'+i))keys.push(k+'+s'+i);
      for(let i=keys.length-1;i>=0;i--)MG6.q.push([keys[i],A.slice(i*maxG,(i+1)*maxG)]);TSJ.split++;}}catch(e){if(!TSJ.err)TSJ.err=String(e&&e.message||e).slice(0,120);}}
  return fW.apply(this,arguments);};}
function tsjReport(){return 'Trabajo troceado: '+(tsjOn()?'sí':'no')+' · recorridos por trozos hechos '+TSJ.done+' ('+TSJ.steps+' trozos) · casillas partidas '+TSJ.split+' · '+TSJ.msG.toFixed(2)+' ms por grupo al fundir, la más lenta '+Math.round(TSJ.max)+' ms'+(TSJ.err?' · error: '+TSJ.err:'');}
