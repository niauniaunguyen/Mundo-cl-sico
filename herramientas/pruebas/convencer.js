// El medidor de convencimiento (550): los tres están y se llega a ellos, sube y baja, se gana, se pierde, y la mentira se descubre al día siguiente.
// Uso: node run.js "?modo=atenas#debug" convencer.js
module.exports=async(p,P,foto)=>{const W=ms=>new Promise(r=>setTimeout(r,ms));
 await p.evaluate(()=>{const s=__d.state;s.tut=1;s.pj={name:'Nico',g:'m',o:'atenas'};});await p.evaluate(()=>__d.startGame());await W(2500);
 const r=await p.evaluate(()=>__d.ev(`(()=>{const E=[],si=(b,m)=>{if(!b)E.push(m);},bs=()=>[...$('dOpts').querySelectorAll('button')],pul=q=>{const b=bs().find(x=>x.textContent.includes(q));if(!b){E.push('falta «'+q+'» con '+$('dName').textContent+': '+bs().map(x=>x.textContent.slice(0,30)).join('|'));return;}b.click();};
  const INF=[];state.conv={};const pide=id=>{closeDialog();openDialog(cnvQuien(id));};
  const juega=(id,como)=>{const t0=cnvz()[id];pide(id);const b=$('dOpts').querySelector('.cnvBt');if(!b||b.disabled){E.push(id+': sin botón');return;}b.click();pul('Empezar a hablar');
   for(let i=0;i<4;i++){const R=CNV_D[id].r[i].o,c=R.slice().sort((a,b)=>b[1]-a[1]).filter(o=>como==='mentira'||o[2]!=='mentira'),o=como==='mal'?c[c.length-1]:c[0],a=cnvz()[id].m;pul(o[0]);
    const m=cnvz()[id].m;si(m===Math.max(0,Math.min(100,a+o[1])),id+': el medidor no cambia como dice');si($('cnvM').textContent.includes(m+' %'),id+': el medidor no se ve');pul(i<3?'Seguir':'Esperar');}};
  for(const id in CNV_D){const o=npcObjs.find(q=>q.data.id===id);if(!o){E.push(id+': no está');continue;}const x=o.x!==undefined?o.x:o.g.position.x,z=o.z!==undefined?o.z:o.g.position.z;INF.push(id+' '+Math.round(x)+','+Math.round(z));
   let li=0;for(let a=0;a<16;a++)if(isFree(x+1.6*Math.cos(a*Math.PI/8),z+1.6*Math.sin(a*Math.PI/8),0.35))li++;si(li>=6,id+': encajonado ('+li+'/16)');
   state.day=5;juega(id,'mal');si(cnvz()[id].fin===2,id+': con lo peor no se pierde');pide(id);si($('dOpts').querySelector('.cnvBt').disabled,id+': se repite el mismo día');
   state.day=6;juega(id,'bien');si(cnvz()[id].fin===1&&!cnvz()[id].mal,id+': con lo mejor no se gana ('+cnvz()[id].m+')');state.day=7;pide(id);si($('dBody').textContent.includes(CNV_D[id].luego.slice(0,40)),id+': no se nota al día siguiente');si(!$('dOpts').querySelector('.cnvBt'),id+': sigue el botón tras convencer');
   delete cnvz()[id];state.day=8;juega(id,'mentira');pul('Callarte');si(cnvz()[id].fin===1&&cnvz()[id].mal,id+': la mentira no cuenta');state.day=9;pide(id);si($('dBody').textContent.includes(CNV_D[id].cae.slice(0,40))&&cnvz()[id].fin===2,id+': no descubre la mentira');si($('dOpts').querySelector('.cnvBt')&&!$('dOpts').querySelector('.cnvBt').disabled,id+': no deja volver');
   delete cnvz()[id];juega(id,'mentira');pul('Decirle la verdad');pul('Esperar');si(cnvz()[id].fin&&!cnvz()[id].mal,id+': retirar la mentira no cierra');INF.push('verdad '+cnvz()[id].m);closeDialog();si($('cnvM').hidden,id+': el medidor no se quita');}
  const o=NPCS.find(n=>n.id==='platon')||NPCS[0];openDialog(o);si($('cnvM').hidden,'el medidor sale con quien no toca');closeDialog();si(/A quién convences/.test(fxJournal()),'falta en el Diario');
  // al azar no se convence casi nunca
  let g=0;for(let k=0;k<3000;k++){const D=CNV_D[['policares','filocles','sacerdotisa'][k%3]];let m=CNV_INI;for(const R of D.r)m=Math.max(0,Math.min(100,m+R.o[Math.floor(Math.random()*4)][1]));if(m>=CNV_META)g++;}INF.push('al azar '+Math.round(g/30)+' %');si(g<750,'al azar se gana demasiado');
  return[E,INF];})()`));
 console.log(r[1].join(' · '));if(r[0].length)throw new Error(r[0].join('\n'));console.log('✓ convencer: los tres, arriba y abajo, la mentira y el Diario');};
