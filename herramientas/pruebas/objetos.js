// Los objetos que se colocan al construir las ciudades (los que egxSetup borraba al empezar hasta la v520): ¿siguen ahí, se llega a ellos y
// responden a la E con un texto o un viaje? Uso: [PARTE=1/2] node run.js "?modo=roma#debug" objetos.js   (SALIDA=prefijo para capturas)
module.exports=async(p,P,foto)=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),[I,N]=(process.env.PARTE||'1/1').split('/').map(Number);let mal=0;
 await p.evaluate(()=>{const s=__d.state,ro=/roma/.test(location.search);s.tut=1;s.pj={name:'Marco',g:'m',o:ro?'roma':'atenas'};});await p.evaluate(()=>__d.startGame());await W(3000);
 const L=await p.evaluate(()=>__d.QA().EGX_OBJS.map((o,i)=>[i,o.data.name,o.fijo,String(o.act)]).filter(q=>q[2]&&!/^(crx|lau):/.test(q[3])));
 console.log(L.length+' objetos colocados al construir');
 const cierra=()=>p.evaluate(()=>{for(let i=0;i<4;i++){const l=document.querySelector('#lvup:not([hidden]) button');if(l)l.click();document.querySelectorAll('.eduX').forEach(b=>b.click());const d=document.getElementById('dialog');if(!d.hidden){const b=document.querySelector('#dialog .x,#dX,#dClose');if(b)b.click();}}const c=document.getElementById('cartel');if(c&&!c.hidden){const b=c.querySelectorAll('#ctlO button');if(b.length)b[b.length-1].click();}});
 for(const[k,[i,nm]]of L.entries()){if(k%N!==I-1)continue;
  // dos vueltas: si un suceso al azar tapa el aviso justo entre verlo y pulsar la E, la segunda lo aclara; un objeto roto falla las dos
  for(let vez=1;vez<=2;vez++){
  const pon=()=>p.evaluate(i=>{const Q=__d.QA(),A=__d.AUD3(),o=Q.EGX_OBJS[i];let b=null;for(let d=0.6;d<(o.r||2.6)-0.3&&!b;d+=0.5)for(let a=0;a<16&&!b;a++){const x=o.x+d*Math.cos(a*Math.PI/8),z=o.z+d*Math.sin(a*Math.PI/8);if(o.y!==undefined||A.isFree(x,z,0.35))b=[x,z];}
   const I=Q.islandOf(o.x),q=b||[o.x+1,o.z+1];Q.rndGo({x:q[0],z:q[1]},[0,0],{x:o.x,z:o.z});if(o.y!==undefined){const P=Q.player||__d.RFX().player;if(P)P.feet=o.y;}Q.clock.h=11;
   const pr=Q.PLACES&&Q.EGX_OBJS.filter(z=>z!==o&&Math.hypot(z.x-o.x,z.z-o.z)<8).map(z=>z.data.name);
   return{sitio:I?I.id:'dentro',libre:!!b,suelo:+Q.floorAt(o.x,o.z).toFixed(1),x:Math.round(o.x),z:Math.round(o.z),y:o.y,cerca:pr};},i);
  const r=await pon();await W(2500);await cierra();await pon();await W(700);await cierra();await W(200);
  // el aviso puede tardar en una máquina lenta, y un suceso al azar (cartel, nivel) puede taparlo: se espera y, si no sale, se cierra lo que haya y se vuelve a poner
  const av=ms=>p.waitForFunction(()=>{const e=document.getElementById('prompt');return e&&!e.hidden&&e.innerText.trim();},null,{timeout:ms,polling:150}).then(()=>true).catch(()=>false);
  for(let n=0;n<4&&!await av(n?6000:3000);n++){const q=await p.evaluate(()=>[...document.querySelectorAll('#cartel,#dialog,#lvup')].filter(e=>!e.hidden).map(e=>e.id+': '+e.innerText.replace(/\s+/g,' ').slice(0,50)).join(' / '));console.log('  … '+nm+': sin aviso todavía'+(q?' · tapado por '+q:''));await cierra();await W(600);await cierra();await pon();await W(500);}
  const v=await p.evaluate(()=>{const e=document.getElementById('prompt');return e&&!e.hidden?e.innerText.replace(/\s+/g,' '):'';});
  if(process.env.SALIDA)await foto('obj'+i);
  const x0=await p.evaluate(()=>{const P=__d.QA().player||__d.RFX().player;return P?[P.x,P.z]:null;});await p.keyboard.press('e');await W(1300);
  // en una máquina lenta la respuesta tarda más de un fotograma largo: se espera al texto o al viaje (hasta 15 s) antes de darlo por malo
  await p.waitForFunction(x0=>{const d=document.getElementById('dialog'),P=__d.QA().player||__d.RFX().player;return(!d.hidden&&document.getElementById('dBody').innerText.trim().length>30)||document.querySelector('.eduX')||(x0&&P&&Math.hypot(x0[0]-P.x,x0[1]-P.z)>15);},x0,{timeout:15000,polling:200}).catch(()=>{});
  const t=await p.evaluate(()=>{const d=document.getElementById('dialog'),v=[...document.querySelectorAll('.eduX')].map(b=>b.closest('[id$=Box]')||b.parentElement);const P=__d.QA().player||__d.RFX().player;return{t:!d.hidden?document.getElementById('dBody').innerText:v.map(e=>e.innerText).join(' '),p:P?[P.x,P.z]:null,to:(document.getElementById('toast')||{}).innerText||''};});
  const viaje=x0&&t.p&&Math.hypot(x0[0]-t.p[0],x0[1]-t.p[1])>15,bien=r.libre&&(viaje||t.t.trim().length>30);if(!bien&&vez===1){console.log('  … '+i+' '+nm+': sin respuesta (aviso «'+v+'»), se repite');await cierra();await W(1500);continue;}if(!bien)mal++;
  console.log((bien?'✓ ':'✗ ')+i+' '+nm+' · '+r.sitio+' ('+r.x+','+r.z+') suelo '+r.suelo+(r.y!==undefined?' y '+r.y.toFixed(1):'')+(r.libre?'':' · SIN SITIO')+(r.cerca.length?' · cerca: '+r.cerca.join(', '):'')+' · aviso «'+v+'» · '+(viaje?'viaje a '+t.p.map(Math.round):t.t.replace(/\s+/g,' ').slice(0,140)));await cierra();await W(200);break;}}
 if(mal)throw new Error(mal+' objeto(s) con problemas');};
