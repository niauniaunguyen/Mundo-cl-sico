// ============================================================ INFORME 23 · 2: CADA ENVOLTURA DEL DIBUJO, MEDIDA POR SEPARADO
// «Decidir qué se ve y ordenar» era lo que más pesaba (12,7 ms en el Ágora, 15,8 en Cinosarges), pero era un solo bloque: dentro van
// three.js y una veintena de módulos que retocan la escena antes o después de dibujar (oclusión, casillas, casas por tipo, vegetación,
// gente…). 003 apunta cada envoltura como una capa con el nombre de su módulo; aquí, ya cargadas todas, cada capa se mide con el
// desglose de 359 (tiempo propio, sin lo que tardan las de dentro): en el informe sale una fila «dibujo · envoltura NNN» por módulo y
// «decidir qué se ve y ordenar» pasa a ser solo three.js por dentro. Solo mide durante la prueba (DSG.on). Prefijo rlt.
function rltInstall(){if(typeof dsgWrap!=='function')return;
  for(let i=0;i<RLT.L.length;i++){const L=RLT.L[i];if(L.w)continue;
    if(i===0){L.w=dsgWrap('dibujo: decidir qué se ve y ordenar (three.js por dentro)',L.fn);continue;}
    if(L.fn.__dsg){L.w=RLT.L[i-1].p;continue;}   // la del propio 359: ya no hace falta
    L.w=dsgWrap('dibujo · envoltura '+L.name,L.fn);}}
try{rltInstall();}catch(e){RLT.err=String(e&&e.message||e).slice(0,120);}
// las que se añadan más tarde, al empezar cada medida
{const f=dsgStart;dsgStart=function(){try{rltInstall();}catch(e){}return f.apply(this,arguments);};}
function rltReport(){return 'Envolturas del dibujo: '+RLT.L.length+' capas medidas por separado ('+RLT.L.map(L=>L.name.slice(0,3)).join(' ')+')'+(RLT.err?' · ERROR '+RLT.err:'');}
