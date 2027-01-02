// ============================================================ IDEAS DE JUEGOS (15/12) · N8: ¿MERECE LA PENA GUARDAR LO FUNDIDO EN EL NAVEGADOR?
// Muchos juegos guardan en disco lo que calculan la primera vez (geometría fundida, sombreadores, mapas de visibilidad) para no
// repetirlo en la siguiente partida. Aquí ya se guarda el relieve en IndexedDB (161, ICACHE: «M2 caché»). Antes de hacer lo mismo con
// las fusiones (destinos fundidos de 320, casillas de 341/374/382, figuras de piezas de 341/389), esto MIDE lo que cuestan: el tiempo
// de cada una, el de los primeros 3 minutos de partida (lo que se ahorraría al volver a entrar) y el total. Medido sin pantalla en el
// Ágora: los 7 destinos fundidos, 518 ms en total; si en el mini-PC sale parecido, guardarlo no compensa el riesgo (si cambia la
// escena, lo guardado no vale y hay que saberlo con certeza). La prueba de rendimiento lo dirá. Prefijo mfz.
const MFZ={t0:performance.now(),L:{},early:{},err:null};
function mfzWrap(f,label){if(typeof f!=='function')return f;return function(){const t=performance.now();try{return f.apply(this,arguments);}finally{const d=performance.now()-t;
    const E=MFZ.L[label]||(MFZ.L[label]={n:0,ms:0,max:0});E.n++;E.ms+=d;if(d>E.max)E.max=d;if(performance.now()-MFZ.t0<180000)MFZ.early[label]=(MFZ.early[label]||0)+d;}};}
try{memMerge=mfzWrap(memMerge,'destinos fundidos');mg6Build=mfzWrap(mg6Build,'casillas');ffBuild=mfzWrap(ffBuild,'figuras de piezas');ffFarMake=mfzWrap(ffFarMake,'figuras lejanas');}
catch(e){MFZ.err=String(e&&e.message||e).slice(0,120);}
try{if(typeof state!=='undefined'){const s=()=>{if(typeof state!=='undefined'&&state&&ui==='play'){MFZ.t0=performance.now();return;}setTimeout(s,500);};s();}}catch(e){}
function mfzReport(){const L=Object.entries(MFZ.L);if(!L.length)return 'Fusión (N8, medida): aún nada';let tot=0,early=0;for(const[k,E]of L){tot+=E.ms;early+=MFZ.early[k]||0;}
  return 'Fusión (N8, medida para decidir si guardarla): '+L.map(([k,E])=>k+' '+E.n+' veces, '+Math.round(E.ms)+' ms (la peor '+Math.round(E.max)+')').join(' · ')+' · en los 3 primeros minutos de partida '+Math.round(early)+' ms, en total '+Math.round(tot)+' ms'+(MFZ.err?' · error: '+MFZ.err:'');}
