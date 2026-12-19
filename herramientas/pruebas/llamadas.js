// PLAN DE 30 FPS · fase 0 (6/12): llamadas de dibujo en el nivel bajo (el del mini-PC), en los tres primeros sitios de la
// prueba de rendimiento del juego (Ágora, Ágora este y Acrópolis / Foro, Coliseo y Palatino), mirando en cuatro direcciones,
// con el desglose por sistema de 350_medir_bien.js. Guarda la referencia en llamadas_<modo>.json (la primera vez o con
// ACTUALIZAR=1) y falla (✗) si el total de algún sitio sube más de un 15 % (el navegador sin pantalla varía bastante). Uso: LIGERO=1 node run.js "?modo=atenas#debug" llamadas.js
const fs=require('fs'),path=require('path');
module.exports=async(p)=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const modo=await p.evaluate(()=>/roma/.test(location.search)?'roma':'atenas');
 await p.evaluate(m=>{const s=__d.state;s.tut=1;s.pj={name:'Nía',g:'f',o:m==='roma'?'malaca':'quios'};},modo);await p.evaluate(()=>__d.startGame());await W(4000);
 await p.evaluate(()=>{for(let i=0;i<4;i++){const b=document.querySelector('#dOpts button');if(b&&!document.getElementById('dialog').hidden)b.click();}});
 const lite=await p.evaluate(()=>!!__d.RFX().ACCR().lite);
 const st=await p.evaluate(()=>__d.QA().rndStations().slice(0,3).map(q=>[q.name||q.id,q.x,q.z]));
 const R={modo,sitios:[]};let first=true;
 for(const [id,x,z] of st){await p.evaluate(([x,z])=>{const Q=__d.QA();Q.rndGo({x,z},[18,18]);Q.clock.h=11;},[x,z]);await W(first?90000:20000);first=false;
   const v=await p.evaluate(async()=>{const Q=__d.QA(),P=__d.player,y0=P.yaw,L=[];for(let k=0;k<4;k++){P.yaw=y0+k*Math.PI/2;for(let i=0;i<6;i++)await new Promise(r=>requestAnimationFrame(r));L.push(await Q.f0Break());}P.yaw=y0;
     L.sort((a,b)=>b.total-a.total);return L[0];});
   R.sitios.push({sitio:id,desglose:v});console.log('  '+id+': '+v.total+' · '+Object.entries(v).filter(([k])=>k!=='total').map(([k,a])=>k+' '+a[0]+' ('+a[1]+'k)').join(' · '));}
 const f=path.join(__dirname,'llamadas_'+modo+'.json');
 if(process.env.ACTUALIZAR||!fs.existsSync(f)){fs.writeFileSync(f,JSON.stringify(R,null,1));console.log('referencia de llamadas '+modo+' guardada');return;}
 const B=JSON.parse(fs.readFileSync(f,'utf8'));const mal=[];
 R.sitios.forEach((s,i)=>{const b=B.sitios[i];if(!b)return;const a=b.desglose.total,c=s.desglose.total;if(c>a*1.15)mal.push(s.sitio+' '+a+' → '+c);else if(c<a*0.9)console.log('  mejora: '+s.sitio+' '+a+' → '+c+' ('+Math.round((c/a-1)*100)+' %)');});
 if(mal.length){console.log('✗ MÁS LLAMADAS DE DIBUJO ('+modo+'): '+mal.join(' · ')+'\n  si es a propósito: ACTUALIZAR=1');throw new Error('llamadas');}
 console.log('✓ llamadas de dibujo '+modo+' sin empeorar'+(lite?'':' (¡ojo: no estaba en el nivel ligero!)'));};
