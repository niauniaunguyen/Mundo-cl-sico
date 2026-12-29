// ============================================================ TEBAS: EL INFORME PARA EL DOCENTE
// La versión de Atenas y Roma está en 151, que aquí no va. 162 le añade los datos para el panel de clase, y 428, las lecciones del modo Clase.
function dzReport(){const s=state,L=['NÓSTOS · informe de progreso','Tebas, año 30 de Ramsés II · '+((s.pj&&s.pj.name)||'')+' · día '+(s.day||1)+' de juego · '+new Date().toLocaleString(),'','Lecciones aprendidas en la ciudad ('+(s.lessons||[]).length+'):'];
  for(const id of s.lessons||[]){const n=NPCS.find(q=>q.id===id);L.push(' - '+(n?n.name+': '+n.lesson:id));}
  L.push('','Lugares descubiertos: '+(s.places||[]).length,'Sueños vividos: '+Object.keys(s.seen||{}).filter(q=>q.startsWith('ep:')).length);return L.join('\n');}
function dzDownload(){const t=dzReport(),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain;charset=utf-8'}));a.download='nostos_informe_tebas_dia'+(state.day||1)+'.txt';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);toast('Informe descargado.');}
// en Tebas no se cuentan los atascos ni hay honra: sin esto, el panel recibía «undefined»
function ptz(){return{};}
function honScore(){return 0;}
function honTitle(){return'';}
