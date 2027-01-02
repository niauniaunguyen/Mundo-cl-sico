// VIGILANTE DEL PROCESADOR (v571): cuánto trabajo da el juego por imagen cuando ya está todo hecho y el jugador no se mueve, en el nivel bajo
// (el del mini-PC). Cuenta operaciones, no milisegundos: en GitHub cada máquina es distinta, pero las cuentas salen casi iguales. Falla (✗) si
// algo pasa de su tope (referencia de la v571 con margen amplio). Uso: node herramientas/pruebas/vigilante.js atenas|roma
const TOPE={atenas:{suelo:2000,llamadas:900,ganchos:155,objetos:36000},roma:{suelo:2500,llamadas:1100,ganchos:155,objetos:49000}};
process.env.LIGERO='1';
const P=require('../qa_visual/page.js');
(async()=>{const modo=process.argv[2]==='roma'?'roma':'atenas',W=ms=>new Promise(r=>setTimeout(r,ms));
  const p=await P.open('?modo='+modo+'&prologo=0&llg=0#debug');await P.ready(p);await p.setViewportSize({width:480,height:270});
  await p.evaluate(m=>{const s=__d.state;s.tut=1;s.pj={name:'Nía',g:'f',o:m==='roma'?'malaca':'quios'};},modo);
  await p.evaluate(()=>__d.startGame());await W(3000);
  await p.evaluate(()=>{for(let i=0;i<4;i++){const b=document.querySelector('#dOpts button');if(b&&!document.getElementById('dialog').hidden)b.click();}
    const Q=__d.QA(),s=Q.rndStations()[0];Q.rndGo({x:s.x,z:s.z},[18,18]);Q.clock.h=11;});
  // hasta que se asiente: de 40 s a 4 min, según la máquina
  const lee=()=>p.evaluate(async()=>{const V=__d.VIG();return V.mide(30);});
  let r=null;await W(40000);
  // un suceso al azar (538) para el juego entero hasta que se contesta: aquí contesta la prueba, o no mediría nada
  const cartel=()=>p.evaluate(()=>{const c=document.getElementById('cartel');if(!c||c.hidden)return '';const b=c.querySelectorAll('#ctlO button'),t=document.getElementById('ctlH').textContent;if(b.length)b[b.length-1].click();return t;});
  for(let i=0;i<14;i++){for(let n=0;n<6;n++){const t=await cartel();if(!t)break;console.log('  … cartel contestado: '+t);await W(700);}r=await lee();if(!r.obra&&Object.keys(TOPE[modo]).every(k=>r[k]<=TOPE[modo][k]))break;await W(12000);}
  const mal=Object.keys(TOPE[modo]).filter(k=>r[k]>TOPE[modo][k]);
  console.log('Vigilante '+modo+': '+JSON.stringify(r)+' · topes '+JSON.stringify(TOPE[modo]));
  if(mal.length){console.log('✗ más trabajo por imagen de lo previsto: '+mal.join(', '));process.exit(1);}
  console.log('✓ el procesador, sin más carga');process.exit(0);})().catch(e=>{console.log('✗ '+String(e).slice(0,400));process.exit(1);});
