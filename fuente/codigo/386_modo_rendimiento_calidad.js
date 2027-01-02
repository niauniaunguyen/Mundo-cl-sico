// ============================================================ PLAN «COMO SKYRIM» · FASE 6 (13/12): MODO RENDIMIENTO / CALIDAD
// Como en las consolas (Switch 2, PS5): el juego mide el equipo la primera vez y elige un nivel (bajo, medio, alto; 274), y quien juega
// puede pedir más fluidez o más detalle sin tocar cada ajuste. Menú › Accesibilidad › «Modo» (ACC.modo, se guarda):
//  · equilibrado (por defecto): como hasta ahora.
//  · rendimiento: un nivel menos que el medido (alto → medio → bajo); si no se han elegido a mano, niebla a 1.000 m (700 en el bajo),
//    personas a la vista hasta 50 m y menos gente en las calles. Lo que cada nivel fija ya estaba: hasta dónde llega el detalle completo
//    (fusión por casillas de 341/382, como el uGridsToLoad de Skyrim), la resolución variable (274/189) y la gente (365/366).
//  · calidad: un nivel más que el medido (bajo → medio → alto), niebla normal.
// Si el nivel se eligió a mano («Nivel del equipo»), el modo no lo cambia: solo la niebla, la gente y las personas a la vista.
// El modo aula y el modo ligero siguen mandando (siempre bajo). Prefijo mrc.
const MRC={T:['bajo','medio','alto']};
function mrcModo(){try{return ACC.modo==='rendimiento'||ACC.modo==='calidad'?ACC.modo:'';}catch(e){return '';}}
{const f=k9Tier;k9Tier=function(){const t=f.apply(this,arguments);const m=mrcModo();if(!m)return t;
  try{if(ACC.aula||ACC.lite||ACC.tierSet)return t;}catch(e){return t;}const i=MRC.T.indexOf(t);if(i<0)return t;
  return MRC.T[Math.max(0,Math.min(2,i+(m==='rendimiento'?-1:1)))];};}
{const f=nbD;nbD=function(){const v=f.apply(this,arguments);if(v||mrcModo()!=='rendimiento')return v;let t='alto';try{t=k9Tier();}catch(e){}return t==='bajo'?700:1000;};}
{const f=pczD;pczD=function(){let v=0;try{v=+ACC.peopleD||0;}catch(e){}if(!v&&mrcModo()==='rendimiento'&&!/[?&](pz|nuevo)=0/.test(location.search))return 50;return f.apply(this,arguments);};}
// menos gente en las calles (366 lee ACC.crowd): solo mientras dura el modo y si no se eligió a mano
slowTick(()=>{try{const want=mrcModo()==='rendimiento';if(want&&!ACC.crowd){ACC.crowd='poca';ACC.crowdModo=1;}else if(!want&&ACC.crowdModo){if(ACC.crowd==='poca')delete ACC.crowd;delete ACC.crowdModo;}}catch(e){}},2000,'386_modo:crowd');
// el ajuste en el menú, junto al nivel del equipo
{const f=accMenu;accMenu=function(){f.apply(this,arguments);try{const box=$('accBox');if(!box||box.querySelector('[data-mrc]'))return;const ref=box.querySelector('[data-k9]');if(!ref)return;
  const d=document.createElement('div');d.setAttribute('data-mrc','1');d.style.cssText='padding:8px;border:1px solid #6a4a30;border-radius:8px;margin:6px 0';
  d.innerHTML='Modo: <select data-mrcs><option value="">equilibrado</option><option value="rendimiento">rendimiento (más fluido, se ve menos lejos)</option><option value="calidad">calidad (más detalle, menos fluido)</option></select>'+
    '<div style="opacity:.7;margin-top:4px">Rendimiento baja un nivel, acerca la niebla y pone menos gente; calidad sube un nivel. Si eliges el nivel del equipo a mano, el modo solo cambia la niebla y la gente.</div>';
  ref.parentNode.insertBefore(d,ref.nextSibling);const s=d.querySelector('[data-mrcs]');s.value=mrcModo();
  s.onchange=()=>{if(s.value)ACC.modo=s.value;else delete ACC.modo;accSave();try{k9Apply(true);}catch(e){}};}catch(e){console.warn('modo',e);}};}
function mrcReport(){let t='?';try{t=k9Tier();}catch(e){}return 'Modo: '+(mrcModo()||'equilibrado')+' · nivel en uso '+t+(typeof ACC!=='undefined'&&ACC.tierSet?' (elegido a mano)':'');}
