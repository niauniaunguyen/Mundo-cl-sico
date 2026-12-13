// Genera la tabla de visibilidad de partida (391, VSEED) para un modo: recorre los sitios de la prueba de rendimiento (rndStations)
// y, en cada uno, los 8 rumbos de la cámara; 293 aprende qué celdas quedan tapadas y 384 lo apunta por sitio de vista.
// Uso: LIGERO=1 OUT=<carpeta> node herramientas/pruebas/run.js "?modo=atenas#debug" herramientas/pruebas/visibilidad_semilla.js
// Deja <carpeta>/vseed_<modo>.json; después: python3 herramientas/pruebas/visibilidad_semilla.py <carpeta>
module.exports=async(p)=>{const W=ms=>new Promise(r=>setTimeout(r,ms));let ne=0;p.on('pageerror',e=>{ne++;if(ne<6)console.log('ERR '+e.message.slice(0,200));});
  const ev=s=>p.evaluate(s=>{try{return String(__d.QA().dbgR().ev(s));}catch(e){return 'EVERR '+e.message;}},s);
  await p.evaluate(()=>{const s=__d.state;s.tut=1;s.pj={name:'Nía',g:'f',o:'quios'};});await p.evaluate(()=>__d.startGame());await W(4000);
  await p.evaluate(()=>{for(let i=0;i<4;i++){const b=document.querySelector('#dOpts button');if(b&&!document.getElementById('dialog').hidden)b.click();}});
  await W(30000);
  const n=+await ev(`(()=>{const st=rndStations();const nrm=x=>String(x||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');
    const ha=(PLACES||[]).find(q=>/halade/i.test(nrm(q.name))||/halade/i.test(nrm(q.id)));if(ha&&!st.includes(ha))st.push(ha);window.__VS=st;return st.length;})()`);
  const per=+(process.env.VS_MS||7000);
  for(let i=0;i<n;i++){console.log(await ev(`(()=>{const p=__VS[${i}];clock.h=11;rndGo(p,[18,18]);window.__vy=player.yaw;return 'sitio '+(p.name||p.id);})()`));await W(per*2);
    for(let s=1;s<8;s++){await ev(`player.yaw=__vy+${s}*Math.PI/4`);await W(per);}}
  const mode=await ev('MODE');await ev(`visSwitch('fin')`);const js=await ev('vsvDump()');
  require('fs').writeFileSync((process.env.OUT||'.')+'/vseed_'+mode+'.json',js);
  console.log('modo '+mode+' · sitios de vista '+Object.keys(JSON.parse(js)).length+' · '+js.length+' caracteres · errores '+ne);};
