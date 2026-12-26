// O10 (5/12) · Prueba de rendimiento con referencia: recorre siempre los mismos sitios de la ciudad (seis lugares fijos), mira
// en cada uno en las cuatro direcciones y apunta lo que de verdad cuesta dibujar: llamadas de dibujo, triángulos, geometrías y
// texturas en la tarjeta gráfica, programas de sombreado, memoria de JavaScript y el tiempo de cada fotograma.
// La primera vez (o con ACTUALIZAR=1) guarda la referencia en rendimiento_<modo>.json; las siguientes compara y avisa (✗) si
// algo empeora más de un 10 % (llamadas, triángulos, geometrías, texturas) o un 25 % (memoria). El tiempo por fotograma del
// navegador sin pantalla (SwiftShader) no se parece al de un ordenador real: se apunta pero no cuenta para el aviso.
// Uso: node herramientas/pruebas/run.js "?modo=atenas#debug" herramientas/pruebas/rendimiento.js   (o todo.sh --navegador --rendimiento)
const fs=require('fs'),path=require('path');
module.exports=async(p)=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const modo=await p.evaluate(()=>/roma/.test(location.search)?'roma':'atenas');
 await p.evaluate(m=>{const s=__d.state;s.tut=1;s.pj={name:'Nía',g:'f',o:m==='roma'?'malaca':'quios'};},modo);await p.evaluate(()=>__d.startGame());await W(4000);
 await p.evaluate(()=>{for(let i=0;i<4;i++){const b=document.querySelector('#dOpts button');if(b&&!document.getElementById('dialog').hidden)b.click();}});
 const st=await p.evaluate(()=>{const P=__d.PLACES.filter(q=>q.x<8000&&q.name).sort((a,b)=>a.id<b.id?-1:1);const out=[];for(let i=0;i<6;i++){const q=P[Math.floor(i*P.length/6)];out.push([q.id,q.x,q.z]);}return out;});
 const R={modo,sitios:[],total:{}};
 for(const [id,x,z] of st){await p.evaluate(([x,z])=>{const Q=__d.QA();Q.player.x=x+6;Q.player.z=z+6;},[x,z]);await W(5000);
   const v=await p.evaluate(async()=>{const Q=__d.QA(),r=Q.rendererX(),L=[];
     for(let k=0;k<4;k++){Q.player.yaw=k*Math.PI/2;await new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(res)));const t0=performance.now();let n=0;
       await new Promise(res=>{const f=()=>{n++;if(n<10)requestAnimationFrame(f);else res();};requestAnimationFrame(f);});
       const I=r.info;L.push({llamadas:I.render.calls,triangulos:I.render.triangles,ms:(performance.now()-t0)/10});}
     const I=r.info,mx=k=>Math.max(...L.map(o=>o[k]));
     return{llamadas:mx('llamadas'),triangulos:mx('triangulos'),geometrias:I.memory.geometries,texturas:I.memory.textures,programas:(I.programs||[]).length,
       memoriaMB:performance.memory?Math.round(performance.memory.usedJSHeapSize/1e6):0,msFotograma:Math.round(L.reduce((a,o)=>a+o.ms,0)/L.length)};});
   R.sitios.push(Object.assign({sitio:id},v));}
 for(const k of ['llamadas','triangulos','geometrias','texturas','programas','memoriaMB','msFotograma'])R.total[k]=Math.max(...R.sitios.map(s=>s[k]));
 console.log('rendimiento '+modo+': '+JSON.stringify(R.total));
 const f=path.join(__dirname,'rendimiento_'+modo+'.json');
 if(process.env.ACTUALIZAR||!fs.existsSync(f)){fs.writeFileSync(f,JSON.stringify(R,null,1));console.log('referencia de rendimiento '+modo+' guardada');return;}
 const B=JSON.parse(fs.readFileSync(f,'utf8'));let mal=[];
 for(const [k,tol] of [['llamadas',0.1],['triangulos',0.1],['geometrias',0.1],['texturas',0.1],['memoriaMB',0.25]]){const a=B.total[k],b=R.total[k];if(a&&b>a*(1+tol))mal.push(k+' '+a+' → '+b+' (+'+Math.round((b/a-1)*100)+' %)');
   else if(a&&b<a*(1-tol))console.log('  mejora: '+k+' '+a+' → '+b+' ('+Math.round((b/a-1)*100)+' %)');}
 if(mal.length){console.log('✗ EL RENDIMIENTO HA EMPEORADO ('+modo+'): '+mal.join(' · ')+'\n  si es a propósito: ACTUALIZAR=1 para guardar la nueva referencia');throw new Error('rendimiento peor');}
 console.log('✓ rendimiento '+modo+' sin empeorar respecto a la referencia');};
