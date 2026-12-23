// ============================================================ MEJORA 1 DEL PLAN (22/12): INFORME DE LAS CAPAS Y VUELTA DE MEMORIA
// Las capas se miden con el medidor que construir.py pone delante de todo (fuente/codigo_capas_pre.js). Aquí:
//  · durante la prueba de rendimiento (dsgStart … dsgStop) las capas apuntan aparte, y se cuentan las imágenes para dar ms por imagen;
//  · las capas que se añaden tarde (dentro de funciones de arranque) se recogen al empezar cada medida;
//  · al final de los sitios, la prueba visita 5 destinos seguidos y vuelve al primer sitio, apuntando cuántas formas y texturas tiene
//    la tarjeta gráfica y cuánta memoria usa el código (solo Chrome), para ver si lo que se deja atrás se suelta (292).
// En el informe: «Capas medidas» y «Memoria al visitar destinos». Prefijo cpm.
const CPM={frames:0,mem:[],err:null};
if(typeof dsgStart==='function'){const f=dsgStart;dsgStart=function(){try{__capa('tarde',typeof __capaG==='function'?__capaG:null);}catch(e){}const r=f.apply(this,arguments);CAPA.bench=true;return r;};}
if(typeof dsgStop==='function'){const f=dsgStop;dsgStop=function(){const r=f.apply(this,arguments);if(CAPA.bench&&r)CPM.frames+=r.imagenes||0;CAPA.bench=false;return r;};}
function cpmRows(bench){const out=[];for(const k in CAPA.K)for(const e of CAPA.K[k].L){const t=bench?e.tB:e.t,c=bench?e.cB:e.c;if(c)out.push([k,e.name,t,c]);}
  out.sort((a,b)=>b[2]-a[2]);return out;}
function cpmTotals(bench){const T={};for(const r of cpmRows(bench)){const o=T[r[0]]||(T[r[0]]={t:0,n:0});o.t+=r[2];o.n++;}return T;}
function cpmTable(esc){if(!CAPA.on)return '<h2>Capas medidas</h2><p>Apagado (se enciende con ?capas=1).</p>';
  const N=Math.max(1,CPM.frames),f2=x=>x.toFixed(2),f0=x=>x.toFixed(0);
  const TB=cpmTotals(true),TL=cpmTotals(false),keys=[...new Set([...Object.keys(TB),...Object.keys(TL)])].sort((a,b)=>((TB[b]||{t:0}).t/N+(TL[b]||{t:0}).t/1e3)-((TB[a]||{t:0}).t/N+(TL[a]||{t:0}).t/1e3));
  const nL=k=>CAPA.K[k]?CAPA.K[k].L.length:0;
  let h='<h2>Capas medidas</h2><p>Cada función muy ampliada, con el tiempo propio de cada capa (sin lo de las capas de debajo). Medido en una de cada 16 llamadas y multiplicado. '+
    'Durante la prueba: '+CPM.frames+' imágenes.'+(CAPA.err?' Aviso: '+esc(CAPA.err):'')+'</p>'+
    '<table border="1" cellpadding="4" style="border-collapse:collapse;font-size:13px"><tr><th>Función</th><th>Capas</th><th>Prueba: ms por imagen</th><th>Fuera de la prueba (carga y llegadas): ms en total</th></tr>'+
    keys.map(k=>'<tr><td>'+esc(k)+'</td><td>'+nL(k)+'</td><td>'+(TB[k]?f2(TB[k].t/N):'—')+'</td><td>'+(TL[k]?f0(TL[k].t):'—')+'</td></tr>').join('')+'</table>';
  const rb=cpmRows(true).slice(0,25),rl=cpmRows(false).slice(0,25);
  h+='<h3>Las 25 capas que más tardan durante la prueba</h3><table border="1" cellpadding="4" style="border-collapse:collapse;font-size:12px"><tr><th>Función</th><th>Capa (módulo)</th><th>ms por imagen</th><th>Llamadas por imagen</th></tr>'+
    rb.map(r=>'<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td><td>'+f2(r[2]/N)+'</td><td>'+(r[3]/N).toFixed(1)+'</td></tr>').join('')+'</table>';
  h+='<h3>Las 25 capas que más tardan fuera de la prueba (carga y llegadas)</h3><table border="1" cellpadding="4" style="border-collapse:collapse;font-size:12px"><tr><th>Función</th><th>Capa (módulo)</th><th>ms en total</th><th>Llamadas</th></tr>'+
    rl.map(r=>'<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td><td>'+f0(r[2])+'</td><td>'+r[3]+'</td></tr>').join('')+'</table>';
  return h;}
function cpmSnap(where){const o={donde:where,formas:null,texturas:null,programas:null,mbCodigo:null,objetosEscena:null};
  try{o.formas=renderer.info.memory.geometries;o.texturas=renderer.info.memory.textures;o.programas=(renderer.info.programs||[]).length;}catch(e){}
  try{if(performance.memory)o.mbCodigo=+(performance.memory.usedJSHeapSize/1048576).toFixed(0);}catch(e){}
  try{let n=0;scene.traverse(()=>n++);o.objetosEscena=n;}catch(e){}CPM.mem.push(o);return o;}
async function cpmTour(st){CPM.mem=[];try{
  const L=(typeof ISLANDS!=='undefined'?ISLANDS:[]).filter(I=>I&&I.R&&isFinite(I.x)&&isFinite(I.z)&&Math.hypot(I.x,I.z)>1500);
  if(L.length<5){CPM.err='solo '+L.length+' destinos';return;}
  const pick=[];for(let i=0;i<5;i++)pick.push(L[Math.floor((i+0.5)*L.length/5)]);
  cpmSnap('antes (en el último sitio)');
  for(let i=0;i<pick.length;i++){const I=pick[i],t=I.town&&isFinite(I.town.x)?I.town:I;RND.errAt='memoria: '+(I.name||I.id);
    rndBanner('Prueba de rendimiento · memoria: destino '+(i+1)+' de 5 ('+(I.name||I.id)+')<br>No toques nada.');
    rndGo({x:t.x,z:t.z},[14,14]);await rndWait(7000);cpmSnap(I.name||I.id);}
  const p0=st&&st[0];if(p0){rndBanner('Prueba de rendimiento · memoria: vuelta al primer sitio…');rndGo(p0,[18,18]);await rndWait(8000);cpmSnap('de vuelta, a los 8 s');await rndWait(15000);cpmSnap('de vuelta, a los 23 s');}
 }catch(e){CPM.err=String(e&&e.message||e).slice(0,120);}}
function cpmMemTable(esc){if(!CPM.mem.length)return '<h2>Memoria al visitar destinos</h2><p>'+(CPM.err?esc(CPM.err):'No se hizo.')+'</p>';
  const v=x=>x===null||x===undefined?'—':x;
  return '<h2>Memoria al visitar destinos</h2><p>Si al volver los números bajan hacia los de «antes», lo que se deja atrás se suelta; si solo suben, se acumula.'+(CPM.err?' Aviso: '+esc(CPM.err):'')+'</p>'+
    '<table border="1" cellpadding="4" style="border-collapse:collapse;font-size:13px"><tr><th>Dónde</th><th>Formas en la gráfica</th><th>Texturas</th><th>Sombreadores</th><th>Memoria del código (MB)</th><th>Objetos en la escena</th></tr>'+
    CPM.mem.map(o=>'<tr><td>'+esc(o.donde)+'</td><td>'+v(o.formas)+'</td><td>'+v(o.texturas)+'</td><td>'+v(o.programas)+'</td><td>'+v(o.mbCodigo)+'</td><td>'+v(o.objetosEscena)+'</td></tr>').join('')+'</table>';}
function cpmReport(){if(!CAPA.on)return 'Capas medidas: apagado (se enciende con ?capas=1)';let n=0,k=0;for(const x in CAPA.K){k++;n+=CAPA.K[x].L.length;}
  return 'Capas medidas: '+k+' funciones, '+n+' capas'+(CAPA.err?' · aviso: '+CAPA.err:'');}
