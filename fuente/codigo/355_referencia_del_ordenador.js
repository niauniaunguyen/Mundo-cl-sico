// ============================================================ PLAN DE 30 FPS · MEDIR BIEN (9/12): ¿IBA EL ORDENADOR IGUAL DE RÁPIDO?
// Informes 12 y 13: las mecánicas que ningún cambio tocó (remar, bucear, Lesbos) iban a la mitad que en el 11, con las mismas llamadas y
// triángulos: el ordenador iba más lento (calor, ahorro de energía, otros programas, la ventana tapada…). Sin saberlo, un informe
// compara cosas que no son comparables. La prueba apunta ahora: una tarea fija de cálculo al empezar y al terminar (en ms: más es más
// lento), cuántas veces la ventana dejó de verse o perdió el foco (el navegador frena las ventanas ocultas) y la batería.
// Prefijo rf, objeto ORC (RF ya existe).
const ORC={sys:null,hid:0,blur:0,on:false};
function rfBench(){const t=[];for(let k=0;k<3;k++){const t0=performance.now();const a=new Float64Array(200000);let s=0;
    for(let i=0;i<a.length;i++)a[i]=Math.sin(i*0.37)*1000;for(let r=0;r<5;r++)for(let i=1;i<a.length;i++)s+=Math.sqrt(Math.abs(a[i]-a[i-1]));a.sort();
    t.push(performance.now()-t0+(s<0?1:0));}
  t.sort((x,y)=>x-y);return Math.round(t[1]);}
document.addEventListener('visibilitychange',()=>{if(ORC.on&&document.hidden)ORC.hid++;});
window.addEventListener('blur',()=>{if(ORC.on)ORC.blur++;});
{const f=rndSys;rndSys=function(){const o=f.apply(this,arguments);try{if(RND.on){   // solo la prueba de rendimiento (220 también la llama)
      ORC.sys=o;ORC.on=true;ORC.hid=0;ORC.blur=0;
      o.referenciaCPU='inicio '+rfBench()+' ms';
      if(navigator.getBattery)navigator.getBattery().then(b=>{o.bateria=(b.charging?'enchufado':'sin enchufar')+', '+Math.round(b.level*100)+' %';}).catch(()=>{});}}catch(e){}return o;};}
// al terminar (después de las mecánicas de 348, antes de escribir el informe)
{const f=rmRun;rmRun=async function(){const r=await f.apply(this,arguments);try{if(ORC.sys){const o=ORC.sys;o.referenciaCPU+=' · final '+rfBench()+' ms (más es más lento)';
      o.ventana='oculta '+ORC.hid+' veces · perdió el foco '+ORC.blur+' veces'+(ORC.hid||ORC.blur?' (el navegador frena las ventanas ocultas o en segundo plano)':'');ORC.on=false;}}catch(e){}return r;};}
