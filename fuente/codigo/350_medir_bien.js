// ============================================================ PLAN DE 30 FPS · FASE 0: MEDIR BIEN (6/12)
// (1) Desglose de las llamadas de dibujo de un fotograma por sistema: sombras, terreno, casas y muros repetidos (instancias),
// vegetación, piezas ya fundidas, piezas sueltas de cerca y de lejos (más de 120 m), personas, aves, rótulos, partículas y el resto.
// Se toma al final de cada medida de la prueba de rendimiento (sitios y mecánicas) y sale en el informe.
// (2) Prueba completa (unos 25 min): además de los sitios de siempre, una docena de sitios de la ciudad y la llegada a todos los destinos.
// Prefijo f0, objeto F0.
const F0={larga:false};
function f0Larga(v){try{if(v===undefined)return localStorage.getItem('nostos-rend-larga')==='1';if(v)localStorage.setItem('nostos-rend-larga','1');else localStorage.removeItem('nostos-rend-larga');}catch(e){}return false;}
F0.larga=f0Larga();
function f0Birds(){const S=new Set();try{for(const B of X3.pig)S.add(B.g);}catch(e){}try{for(const G of X3.gulls)S.add(G.g);}catch(e){}return S;}
const F0_PEOPLE=/^(bp|bp1|bpf|npb|p8|walk|legs|arms|pose|person|npc|stKind)$/;
function f0Class(o,geo,mat,birds){
  if(mat&&(mat.isMeshDepthMaterial||mat.isMeshDistanceMaterial))return 'sombras';
  if(o.isSprite)return 'rótulos';
  if(o.isPoints||o.isLine||o.isLineSegments)return 'partículas y líneas';
  let people=!!o.isSkinnedMesh,merged=false,veg=false,chunk=false;
  for(let p=o;p&&p!==scene;p=p.parent){if(birds.has(p))return 'aves';const u=p.userData;if(!u)continue;if(u.avn)return 'aves';
    for(const k in u){if(F0_PEOPLE.test(k))people=true;else if(k==='mg6'||k==='merged')merged=true;else if(k==='veg')veg=true;else if(k==='chunk')chunk=true;}}
  if(people)return 'personas';
  const n=geo.index?geo.index.count:(geo.attributes.position?geo.attributes.position.count:0);
  if(geo.type==='PlaneGeometry'&&n>9000||o.userData.k9piece)return 'terreno';   // 274 parte el terreno en trozos (antes salían como piezas sueltas lejanas)
  if(veg)return 'vegetación';
  if(o.isInstancedMesh||chunk)return 'casas y muros (instancias)';
  if(merged)return 'piezas ya fundidas';
  const e=o.matrixWorld.elements,d=Math.hypot(e[12]-camera.position.x,e[14]-camera.position.z);
  return d>120?'piezas sueltas a más de 120 m':'piezas sueltas cerca';}
// un fotograma real del juego (entre dos requestAnimationFrame seguidos), contado llamada a llamada con su coste en triángulos
function f0Break(){return new Promise(res=>{const R=renderer,f=R.renderBufferDirect,birds=f0Birds();let C=null,n=0,step=0;
  R.renderBufferDirect=function(cam,sc,geo,mat,o,grp){if(C&&geo.drawRange.count>0&&!(typeof pslSkip==='function'&&pslSkip(cam,geo,mat,o)))try{n++;   /* drawRange 0: three.js no la dibuja (la malla original del terreno, partida por 274) */const k=f0Class(o,geo,mat,birds);const c=C[k]||(C[k]=[0,0]);c[0]++;
      const cnt=Math.min(geo.drawRange.count,grp?grp.count:(geo.index?geo.index.count:(geo.attributes.position?geo.attributes.position.count:0)));c[1]+=cnt/3*(o.isInstancedMesh?o.count:1);}catch(e){}
    return f.apply(this,arguments);};
  const done=()=>{R.renderBufferDirect=f;const out={total:n};for(const[k,v]of Object.entries(C||{}).sort((a,b)=>b[1][0]-a[1][0]))out[k]=[v[0],Math.round(v[1]/1000)];res(out);};
  const tick=()=>{step++;if(step===1){C={};n=0;requestAnimationFrame(tick);}else done();};requestAnimationFrame(tick);
  setTimeout(()=>{if(step<2){step=2;done();}},6000);});}
{const f=rndMeasure;rndMeasure=function(){return f.apply(this,arguments).then(async r=>{try{r.desglose=await f0Break();if(!r.desglose.total)r.desglose=await f0Break();   /* un tirón de más de 3 s dejaba la fila a cero (Partenón y Liceo en el informe 9) */}catch(e){}return r;});};}
// tabla del desglose para el informe: filas = sitios y mecánicas, columnas = sistemas («llamadas · miles de triángulos»)
function f0Table(rows,esc){rows=rows.filter(r=>r&&r.desglose);if(!rows.length)return '';const K=[];for(const r of rows)for(const k in r.desglose)if(k!=='total'&&!K.includes(k))K.push(k);
  K.sort((a,b)=>rows.reduce((s,r)=>s+((r.desglose[b]||[0])[0]),0)-rows.reduce((s,r)=>s+((r.desglose[a]||[0])[0]),0));
  return '<h2>Llamadas de dibujo por sistema</h2><p>Un fotograma al final de cada medida. En cada casilla: llamadas · miles de triángulos. «Sombras» es lo que se dibuja otra vez para el mapa de sombras.</p><div style="overflow-x:auto"><table border="1" cellpadding="4" style="border-collapse:collapse;font-size:12px"><tr><th>Sitio o mecánica</th><th>Total</th>'+K.map(k=>'<th>'+esc(k)+'</th>').join('')+'</tr>'+
    rows.map(r=>'<tr><td>'+esc(r.sitio||r.mec||'')+'</td><td><b>'+r.desglose.total+'</b></td>'+K.map(k=>{const v=r.desglose[k];return '<td>'+(v?v[0]+' · '+v[1]:'—')+'</td>';}).join('')+'</tr>').join('')+'</table></div>';}
// prueba completa: más sitios y todos los destinos
{const f=rndStations;rndStations=function(){const a=f.apply(this,arguments);if(!F0.larga)return a;const P=(PLACES||[]).filter(q=>q.x!==undefined&&Math.abs(q.x)<7000&&Math.abs(q.z)<7000&&q.name),out=a.slice();
  while(out.length<14&&P.length){let best=null,bd=-1;for(const q of P){if(out.includes(q))continue;let d=1e9;for(const o of out)d=Math.min(d,Math.hypot(o.x-q.x,o.z-q.z));if(d>bd){bd=d;best=q;}}if(!best||bd<150)break;out.push(best);}
  return out;};}
{const f=rmDests;rmDests=function(){if(!F0.larga)return f.apply(this,arguments);const I=typeof ISLANDS!=='undefined'?ISLANDS:[];return I.filter(d=>d&&d.id);};}
{const f=gmDo;gmDo=function(k){if(k==='rendL'){try{gmClose&&gmClose();}catch(e){}f0Larga(true);rndStart();return;}if(k==='rend')f0Larga(false);return f.apply(this,arguments);};}
// al acabar la prueba completa, la siguiente vuelve a ser la corta
{const f=rndReport;rndReport=async function(){const r=await f.apply(this,arguments);f0Larga(false);return r;};}
try{if(typeof GM_ICK!=='undefined'&&!GM_ICK.rendL)GM_ICK.rendL=GM_IC.rend?'rend':(GM_ICK.rend||'menu');}catch(e){}
// para las pruebas: por qué un grupo de la escena no está fundido
function f0Why(o){if(MG6.claim.has(o))return 'fundido:'+MG6.claim.get(o)[0];if(o.parent!==scene)return 'no es de la escena';if(!o.visible)return 'oculto';try{if(k11Dyn(o))return 'se mueve (k11Dyn)';}catch(e){}
  if(!mg6Top(o))return 'no apto (mg6Top)';const S=MG6.S,k=Math.floor(o.position.x/S)+','+Math.floor(o.position.z/S);if(MG6.cells.has(k))return 'casilla ya hecha sin él';if(MG6.bad.has(k))return 'casilla deshecha hace poco';
  let n=0,ok=0;const W={};o.traverse(m=>{if(m.isMesh&&m!==o){n++;if(mg6Ok(m,o)){ok++;return;}const G=m.geometry;let w=!m.visible?'oculta':m.name?'nombre':Array.isArray(m.material)?'multimaterial':Object.keys(m.userData).filter(k=>!MEM_UD.has(k)).join('+')||(G.attributes.position.count>400?'>400 vért.':G.attributes.uv2?'uv2':'padre');W[w]=(W[w]||0)+1;}});
  return 'pendiente ('+ok+'/'+n+' aptas; no: '+Object.entries(W).map(([k,v])=>k+' '+v).join(', ')+'; '+Math.round(Math.hypot(o.position.x-player.x,o.position.z-player.z))+' m)';}
