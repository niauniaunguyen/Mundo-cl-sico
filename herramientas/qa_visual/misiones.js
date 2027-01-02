// EL ROBOT DE LAS MISIONES (propuesta 10): acaba todas las misiones del tablón (motor 303) por la misma interfaz que quien juega.
// uso: node misiones.js --modo roma|atenas [--parte 1/2] [--solo id,id] [--sin-andar] [--traza] [--sucesos]     (con el servidor en el puerto 8386)
//      node misiones.js --modo roma --destinos [--solo id]     ¿se llega andando desde cada puerto a todas las estelas de su destino?
// Por cada misión: abre el tablón, pulsa «Aceptar» y «Empezar» y va paso a paso:
//   go / visit / noturn  si está en otro destino comprueba que un barquero o un cochero lo ofrece y viaja (sail); después busca un camino
//                        a pie desde donde llega, casilla a casilla y con tryMove (choques y cuestas de verdad), hasta el radio del objetivo.
//                        No anda en tiempo real: salta al final del camino encontrado. Si no hay camino, lo apunta y se coloca allí.
//   ventanas             la primera de cada misión la cierra con «Más tarde» y la recupera desde el tablón; en las preguntas falla antes una
//                        vez, para ver que el fallo no deja pasar; luego acierta con los datos de la misión.
//   visit               el aviso de la última visita lo cierra con Esc, no con «Seguir»: la misión tiene que avanzar igual
//   mno                  el trabajo lo hace mnoBot (502)
// Al final comprueba que la misión consta como hecha, que ha pagado y que el tablón la marca. Resultado en playtests/misiones_<modo>[_parte].json/.txt
const P=require('./page.js'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2),arg=(k,d)=>{const i=A.indexOf('--'+k);return i>=0?A[i+1]:d;};
const MODO=arg('modo','atenas'),[PI,PN]=arg('parte','1/1').split('/').map(Number),SOLO=arg('solo',''),ANDAR=!A.includes('--sin-andar'),DEP=A.includes('--traza');
const DIR=path.resolve(__dirname,'../../playtests');fs.mkdirSync(DIR,{recursive:true});const NOM=path.join(DIR,'misiones_'+MODO+(PN>1?'_'+PI:'')+(SOLO?'_solo':'')+(A.includes('--destinos')?'_destinos':''));
fs.writeFileSync(NOM+'.txt','');const log=s=>{fs.appendFileSync(NOM+'.txt',s+'\n');};
const W=ms=>new Promise(r=>setTimeout(r,ms));
// ---------------------------------------------------------------- lo que corre dentro del juego
const DENTRO=`window.__mr=(()=>{
 const vis=b=>b&&!b.disabled&&!b.hidden&&b.offsetParent!==null;
 // camino a pie: A* sobre casillas de 1,5 m; cada paso, en tres tramos de 0,5 m con las reglas del juego
 function camino(tx,tz,r,ms){const S={x:player.x,z:player.z,feet:player.feet,camY:player.camY,vy:player.vy,g:player.grounded},T0=performance.now(),st=1.5,D0=Math.hypot(tx-S.x,tz-S.z),PESO=D0>250?3:1.8;
  if(D0<r)return {ok:true,m:0};
  const key=(i,j)=>i*100003+j,seen=new Map(),H=[];const push=n=>{let i=H.length;H.push(n);while(i){const p=(i-1)>>1;if(H[p].f<=n.f)break;H[i]=H[p];i=p;}H[i]=n;};
  const pop=()=>{const t=H[0],n=H.pop();if(H.length){let i=0;for(;;){let c=2*i+1;if(c>=H.length)break;if(c+1<H.length&&H[c+1].f<H[c].f)c++;if(H[c].f>=n.f)break;H[i]=H[c];i=c;}H[i]=n;}return t;};
  push({i:0,j:0,x:S.x,z:S.z,y:S.feet,g:0,f:D0});seen.set(key(0,0),0);let best={d:D0,x:S.x,z:S.z},n=0,res=null;const set=(x,z,y)=>{player.x=x;player.z=z;player.feet=y;player.vy=0;player.grounded=true;};
  while(H.length){const c=pop();if((++n&63)===0&&performance.now()-T0>ms){res={ok:false,por:'tiempo'};break;}
   const d=Math.hypot(tx-c.x,tz-c.z);if(d<best.d)best={d,x:c.x,z:c.z};if(d<r-0.3){res={ok:true,m:Math.round(c.g),x:c.x,z:c.z};break;}
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const i=c.i+a,j=c.j+b,k=key(i,j),g=c.g+st*Math.hypot(a,b);if(seen.has(k)&&seen.get(k)<=g+0.01)continue;
    const X=S.x+i*st,Z=S.z+j*st;set(c.x,c.z,c.y);let q=0,ant=9,e=9;   // hasta 14 empujones: trepar una ladera cuesta más, pero vale
    for(;q<14;q++){const dx=X-player.x,dz=Z-player.z;e=Math.hypot(dx,dz);if(e<0.25||e>ant-0.02&&q>2)break;ant=e;const u=Math.min(1,0.75/e);tryMove(player.x+dx*u,player.z+dz*u);player.feet=rfFloor(player.x,player.z,player.feet);}
    if(Math.hypot(player.x-X,player.z-Z)>0.7)continue;const gg=g+Math.max(0,q-3)*1.5;if(seen.has(k)&&seen.get(k)<=gg)continue;seen.set(k,gg);push({i,j,x:player.x,z:player.z,y:player.feet,g:gg,f:gg+PESO*Math.hypot(tx-X,tz-Z)});}}
  set(S.x,S.z,S.feet);player.camY=S.camY;player.vy=S.vy;player.grounded=S.g;
  if(!res)res={ok:false,por:'cerrado'};res.n=n;res.recto=Math.round(D0);if(!res.ok){res.cerca=Math.round(best.d);res.bx=Math.round(best.x);res.bz=Math.round(best.z);}return res;}
 function poner(x,z){player.x=x;player.z=z;player.feet=floorAt(x,z);player.camY=player.feet+player.eye;player.vy=0;}
 const isl=x=>{const I=islandOf(x);return I?I.id:'atenas';};
 // ¿se llega andando desde un puerto a todas las estelas de su destino?
 // casillas de 1,5 m; se para al alcanzar todas (a menos de 6 m) o al recorrer todo lo que se puede pisar
 const inunda=(P,W,I)=>{const st=1.5,K=(i,j)=>(i+2000)*4096+j+2000,y0=floorAt(P.x,P.z),V=new Set([K(0,0)]),Q=[[0,0,P.x,P.z,y0]],T=performance.now(),R=Math.max(560,I.R*1.35,...W.concat(P).map(w=>150+Math.max(Math.abs(w.x-I.x),Math.abs(w.z-I.z))));let q=0,falta=W.slice();
  for(;q<Q.length&&falta.length&&performance.now()-T<(window.__seg||60)*1000;q++){const[i,j,x,z,y]=Q[q];Q[q]=0;for(let k=falta.length;k--;)if(Math.hypot(falta[k].x-x,falta[k].z-z)<6)falta.splice(k,1);
   for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const kk=K(i+a,j+b);if(V.has(kk))continue;const X=P.x+(i+a)*st,Z=P.z+(j+b)*st;if(Math.abs(X-I.x)>R||Math.abs(Z-I.z)>R)continue;player.x=x;player.z=z;player.feet=y;
    for(let n=0;n<3;n++){tryMove(player.x+(X-player.x)/(3-n),player.z+(Z-player.z)/(3-n));player.feet=floorAt(player.x,player.z);}if(Math.hypot(X-player.x,Z-player.z)>.5)continue;V.add(kk);Q.push([i+a,j+b,player.x,player.z,player.feet]);}}
  return [falta,q,Q.length-q];};
 const porIsla=()=>{const G={};for(const p of PLACES){const I=islandOf(p.x),k=I?I.id:'atenas';(G[k]=G[k]||[]).push(p);}return G;};
 return {vis,camino,poner,isl,destinos:()=>JSON.stringify(Object.keys(porIsla()).filter(k=>k!=='atenas')),
  destino:k=>{const W=porIsla()[k],o=[];for(const pk of [k,k+'_n']){const P=PORTS[pk];if(!P)continue;const[f,n,h]=inunda(P,W,ISLANDS.find(i=>i.id===k));if(f.length)o.push(pk+' ('+n+' casillas'+(h?', sin acabar':', cerrado')+') faltan '+f.length+' de '+W.length+': '+f.map(q=>q.id).join(', '));}return o.join(' // ');},
  lista:()=>JSON.stringify(MI.L.filter(miOk).map(m=>[m.id,m.t,m.steps.length])),
  est:()=>{const s=miStep(),z=miz();let at=null,r=0;if(s){let q=s;if(s.k==='visit')q=s.list.find((v,i)=>!z.got[i])||{};const p=miAt(q.at);at=p?[p.x,p.z]:null;r=s.k==='visit'?(q.r||s.r||14):s.k==='noturn'?(s.r||8):(s.r||12);}
   return JSON.stringify({ui,act:z.act,st:z.st,k:s&&s.k,at,r,lugar:s&&(typeof s.at==='string'?s.at:s.k==='visit'?String((s.list.find((v,i)=>!z.got[i])||{}).at).slice(0,40):''),night:!!(s&&s.night),day:!!(s&&s.day),esNoche:miNight(),
    px:player.x,pz:player.z,aqui:isl(player.x),alli:at?isl(at[0]):null,dlg:!$('dialog').hidden,tit:$('dTitle').textContent,nom:$('dName').textContent,ov:!!$('miBox'),lv:!!($('lvup')&&!$('lvup').hidden),mno:!!MNO.act});},
  // el siguiente viaje hacia «to», solo con lo que ofrecen barqueros y cocheros: [destino, por tierra]
  siguiente:to=>{const a=isl(player.x),mar=k=>k==='atenas'||(destOf(k)&&bySea(destOf(k))),Q=[[a,null]],V=new Set([a]);
   for(let i=0;i<Q.length;i++){const[k,f]=Q[i];if(k===to)return JSON.stringify(f);const N=[];if(mar(k))for(const J of ['atenas',...ISLANDS.filter(bySea).map(q=>q.id)])N.push([J,false]);for(const J of landDests(k))N.push([J,true]);
    for(const[J,l]of N)if(!V.has(J)){V.add(J);Q.push([J,f||[J,l]]);}}return 'null';},
  // la ventana del paso: qué botones hay y qué hay que pulsar
  ventana:(k,fallo)=>{const s=miStep(),o=$('miBox');if(!s||!o)return 'sin ventana';const B=[...o.querySelectorAll('button')].filter(b=>vis(b)&&!b.classList.contains('eduX')),by=t=>B.find(b=>b.textContent.trim()===t);
   if(by('Seguir')){by('Seguir').click();return 'seguir';}
   if(s.k==='quiz'){const Q=s.qs||[s],h=o.querySelector('#miQ').textContent,q=Q.find(q=>{const d=document.createElement('div');d.innerHTML=q.q;return h.includes(d.textContent);});if(!q)return 'pregunta no reconocida';
     const w=fallo?q.opts.findIndex((t,i)=>i!==q.ok):q.ok,b=[...o.querySelectorAll('#miQ button')][w];if(!b)return 'sin respuesta';b.click();return fallo?(by('Seguir')||[...o.querySelectorAll('#miBtns button')].length?'¡el fallo deja pasar!':'fallo'):'respuesta';}
   if(s.k==='num'){const n=o.querySelector('#miN');n.value=fallo?s.ok*3+50:s.ok;[...o.querySelectorAll('#miBtns button')][0].click();return fallo?'fallo':'respuesta';}
   if(s.k==='order'){for(let g=0;g<60;g++){const E=[...o.querySelectorAll('#miO button')].map(b=>b.textContent.replace(/^\\d+\\. /,'')),i=E.findIndex((t,j)=>t!==s.items[j]);if(i<0)break;const j=E.findIndex((t,q)=>q>i&&t===s.items[i]);if(j<0)return 'elemento perdido';o.querySelectorAll('#miO button')[i].click();o.querySelectorAll('#miO button')[j].click();}
     [...o.querySelectorAll('#miBtns button')][0].click();return 'respuesta';}
   if(s.k==='pick'){const L=s.opts.map((x,j)=>[x[1],j]).sort((a,b)=>b[0]-a[0]).slice(0,s.n);for(const l of L)o.querySelectorAll('#miP button')[l[1]].click();[...o.querySelectorAll('#miBtns button')][0].click();return 'respuesta';}
   if(s.k==='time'){if(window.__mrT)return 'pulsando';window.__mrT=1;const K=o.querySelector('#miTK'),Z=o.querySelector('#miTZ'),b=[...o.querySelectorAll('#miBtns button')][0];let n=0;
     const t=()=>{if(!document.body.contains(o)||!document.body.contains(b)){window.__mrT=0;return;}const x=parseFloat((K.style.left.match(/([\\d.]+)%/)||[0,-1])[1]),a=parseFloat(Z.style.left),w=parseFloat(Z.style.width);if(x>=a+1&&x<=a+w-1)b.click();requestAnimationFrame(t);};requestAnimationFrame(t);return 'pulsando';}
   if(s.k==='maze'){const cv=o.querySelector('#miM'),g=cv.getContext('2d'),foto=()=>{const d=g.getImageData(0,0,360,360).data;let h=0;for(let i=0;i<d.length;i+=16)h=(h*31+d[i])|0;return h;},N=s.n||9,go=t=>[...o.querySelectorAll('#miMB button')].find(b=>b.textContent===t);
     const op={'↑':'↓','↓':'↑','←':'→','→':'←'},dx={'↑':-N,'↓':N,'←':-1,'→':1},V=new Set([0]);let c=0,fin=false,pasos=0;const mueve=t=>{const b=go(t);if(!b){fin=true;return false;}const p=pos();b.click();if(!go(t)){fin=true;return true;}return pos()!==p;};
     const C=360/N,pos=()=>{for(let k=0;k<N*N;k++){const q=g.getImageData(Math.round((k%N)*C+C/2),Math.round(Math.floor(k/N)*C+C/2),1,1).data;if(q[0]>220&&q[1]>180&&q[1]<215&&q[2]<170)return k;}return -1;};
     (function dfs(){for(const t of ['→','↓','←','↑']){if(fin||pasos++>4000)return;const n=c+dx[t];if(V.has(n)||n<0||n>=N*N)continue;if(!mueve(t))continue;if(fin)return;c=n;V.add(n);dfs();if(fin)return;mueve(op[t]);c-=dx[t];}})();return fin?'respuesta':'laberinto sin salida';}
   return 'paso sin robot: '+s.k;}};})();1`;
(async()=>{
 const t0=Date.now();const p=await P.open('?modo='+MODO+'#debug',{viewport:{width:960,height:600},init:[()=>{try{localStorage.setItem('nostos-acc',JSON.stringify({hwSeen:1,gpuSeen:1,lite:true,tier:'bajo',tierSet:1}));}catch(e){}
   for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const f=WebGL2RenderingContext.prototype[k];WebGL2RenderingContext.prototype[k]=function(){if(window.__nog)return;return f.apply(this,arguments);};}}]});
 p.setDefaultTimeout(120000);await P.ready(p);const ev=async e=>{const r=await p.evaluate(x=>{try{return String(__d.QA().dbgR().ev(x));}catch(e){return 'ERR '+e.message;}},e);return r;};
 await p.evaluate(()=>{const s=__d.state;s.pj={name:'Livia',g:'f'};s.tut=1;__d.startGame();window.__nog=1;});await W(5000);await ev(DENTRO);await ev("{const f=renderer.render;renderer.render=function(){if(window.__nog)return;return f.apply(this,arguments);};}window.__fr=0;gfHook('robot',()=>{window.__fr++;});1");log('carga '+((Date.now()-t0)/1000).toFixed(0)+' s');
 const est=async()=>JSON.parse(await ev('window.__mr.est()'));
 const dlg=async t=>p.evaluate(t=>{const B=[...document.querySelectorAll('#dOpts button')].filter(b=>!b.disabled),b=B.find(b=>b.textContent.replace(/^\d+/,'').trim().startsWith(t));if(!b)return false;b.click();return true;},t);
 const foto=async n=>{try{await p.evaluate(()=>{window.__nog=0;});await W(2500);await p.screenshot({path:NOM+'_'+n+'.png',timeout:60000});await p.evaluate(()=>{window.__nog=1;});}catch(e){}};
 // lo que se cruce por delante (tarjetas de nivel, avisos con diálogo) se cierra y se anota
 const limpia=async R=>{for(let i=0;i<6;i++){const s=await est();if(s.lv){await p.evaluate(()=>document.querySelector('#lvup button').click());R.cruces.push('tarjeta de nivel');await W(400);continue;}if(s.dlg&&s.ui==='dialog'){R.cruces.push(s.nom+' · '+s.tit);await ev('closeDialog()');await W(300);continue;}if(s.ui==='cartel'){R.cruces.push('cartel: '+await ev("$('ctlH').textContent"));await W(500);await p.evaluate(()=>{const B=document.querySelectorAll('#ctlO button');if(B.length)B[B.length-1].click();});await W(500);continue;}   /* un suceso (538): la última opción, como con Esc */if(s.ov)return s;if(s.ui!=='play'){R.cruces.push('ui '+s.ui);await ev("document.querySelectorAll('.eduX').forEach(b=>b.click());if(ui!=='voyage')ui='play'");await W(400);continue;}return s;}return est();};
 const espera=async(f,ms)=>{const t=Date.now();let s;while(Date.now()-t<ms){s=await est();if(f(s))return s;await W(200);}return null;};
 if(A.includes('--destinos')){const D=JSON.parse(await ev('window.__mr.destinos()'));let n=0;await ev("ui='edu'");await ev('window.__seg='+(+arg('segundos','60')));for(const k of D){if(SOLO&&!SOLO.split(',').includes(k)||arg('sin','').split(',').includes(k)||D.indexOf(k)%PN!==PI-1)continue;n++;const r=await ev("window.__mr.destino('"+k+"')");if(r)log('✘ '+r);else if(n%15===0)log('… '+n+'/'+D.length);await W(30);}log('FIN '+n+' destinos · '+Math.round((Date.now()-t0)/1000)+' s');await p.browser_.close();return;}
 let L=JSON.parse(await ev('window.__mr.lista()'));const total=L.length;if(SOLO)L=L.filter(m=>SOLO.split(',').includes(m[0]));else L=L.filter((m,i)=>i%PN===PI-1);
 log('misiones en este modo: '+total+' · en esta parte: '+L.length);const RES=[];
 for(const[id,t,n]of L){const R={id,t,pasos:n,ok:false,problemas:[],cruces:[],a_pie:[]},t1=Date.now(),mal=s=>{if(!R.problemas.includes(s))R.problemas.push(s);};
  try{await limpia(R);const m0=JSON.parse(await ev('JSON.stringify([state.obols,miz().act])'));if(m0[1]){await ev('miQuit()');}
   await ev('miBoard()');await W(150);if(!await p.evaluate(i=>{const b=document.querySelector('#miBox .miGo[data-id="'+i+'"]');if(!b)return false;b.click();return true;},id))throw 'no está en el tablón';
   await W(300);if(!await dlg('Empezar'))throw 'no sale «Empezar»';await W(300);
   let tarde=false,falla={},lim=Date.now()+150000,ult='',rep=0;
   if(A.includes('--sucesos'))await ev("ctlBandidos(1,false)");   // provoca un cartel con la misión en marcha
   while(Date.now()<lim){let s=await est();if(s.act!==id)break;if(DEP)log('  · '+((Date.now()-t1)/1000).toFixed(1)+' s · paso '+s.st+' '+s.k+' '+s.lugar+' · ui '+s.ui+' · '+s.aqui+'→'+s.alli+(s.dlg?' · '+s.nom+' / '+s.tit:'')+' · imagen '+await ev('window.__fr'));const cl=s.st+'|'+s.lugar;
    if(s.ui==='voyage'||s.ui==='sea'){await W(500);continue;}
    if(s.dlg&&s.ui==='dialog'){if(s.k==='visit'&&s.at===null&&!R.esc){R.esc=1;await p.keyboard.press('Escape');await W(1500);let q=await est();for(let k=0;k<6&&q.act===id&&q.st===s.st&&q.ui==='play';k++){await W(500);q=await est();}   /* a 2 imágenes por segundo tarda más */if(q.act===id&&q.st===s.st&&q.ui==='play')mal('paso '+(s.st+1)+': cerrar con Esc el aviso de la última visita deja la misión parada');if(q.act===id&&q.st===s.st&&q.ui==='play')await ev('miNext()');continue;}
      if(await dlg('Seguir')||await dlg('Trabajo hecho')||await dlg('Volver a intentarlo')){await W(350);continue;}
      const b=await p.evaluate(()=>[...document.querySelectorAll('#dOpts button')].filter(b=>!b.disabled).map(b=>b.textContent)),propio=(await ev("miAct().t+'|'+$('dTitle').textContent")).split('|');
      if(b.length&&(b.length===1&&propio[0]===propio[1])){await p.evaluate(()=>document.querySelector('#dOpts button').click());await W(350);continue;}await limpia(R);continue;}
    if(s.ov){if(!tarde){tarde=true;await p.evaluate(()=>document.querySelector('#miBox .eduX').click());await W(250);await ev('miBoard()');await W(250);if(!await dlg('Seguir con la misión')){mal('paso '+(s.st+1)+': tras «Más tarde» el tablón no la recupera');await ev("closeDialog();miRun()");}await W(300);continue;}
      const f=['quiz','num'].includes(s.k)&&!falla[s.st];falla[s.st]=1;const r=await ev("window.__mr.ventana('"+s.k+"',"+f+")");if(/^¡|sin|no recon|perdido|ERR/.test(r)){mal('paso '+(s.st+1)+' ('+s.k+'): '+r);if(++rep>8)throw 'atascada en una ventana';}await W(s.k==='time'?500:200);continue;}
    if(s.lv||s.ui!=='play'){await limpia(R);continue;}
    if(s.mno){if(!R.mno){R.mno=1;await ev('MNO.bot=true;window.__spd=3');lim+=90000;}await W(500);continue;}
    if(R.mno===1){R.mno=2;await ev('window.__spd=1');}
    if(s.k==='mno'){await ev("mnoBot(miStep().act)");lim+=90000;await W(1500);continue;}
    if(s.k==='lkb'){   // el sendero del Licabeto: el robot lo sube entero, con reloj propio y sin dibujar (a 2 imágenes por segundo tardaría más de diez minutos)
      if(++rep>2)throw 'el sendero no se termina';lim+=120000;
      const r=await ev(`(()=>{const pn=performance.now,ra=window.requestAnimationFrame,rr=renderer.render;let T=performance.now();const T0=T;performance.now=()=>T;window.requestAnimationFrame=()=>0;renderer.render=()=>{};let n=0;
        try{lkbBot('corre',false);while(LKB.S&&n<9000){T+=33;frame(T);n++;}}finally{const x=T-pn.call(performance);renderer.render=rr;window.requestAnimationFrame=ra;performance.now=()=>pn.call(performance)+Math.max(0,x);keys.w=keys.run=false;LKB.bot=null;requestAnimationFrame(()=>frame(performance.now()));}
        return n+' imágenes · '+(LKB.ult?lkbT(LKB.ult.t)+' · caídas '+LKB.ult.caidas:'sin llegar arriba');})()`);
      R.nota='sendero: '+r;await W(1500);continue;}
    if(s.k==='count'){const nE=await ev("(()=>{let n=0;const s=miStep();for(const q of signObjs){if(s.val()-miz().c0>=s.n)break;if(!q.data||q.data.go||!q.data.greek||state.places.includes(q.data.id))continue;readSign(q);closeDialog();n++;}return n;})()");if(nE!=='0')R.nota='el robot abre '+nE+' estelas';await W(1500);if(++rep>4)throw 'el contador no llega';continue;}
    if(['quiz','num','order','pick','time','maze'].includes(s.k)){await W(400);s=await est();if(!s.ov&&!s.dlg&&!s.lv&&s.act===id&&['quiz','num','order','pick','time','maze'].includes(s.k)){R.recupera=(R.recupera||0)+1;if(++rep>6)throw 'la ventana del paso '+(s.st+1)+' no se abre';await ev('miBoard()');await W(200);await dlg('Seguir con la misión');await W(200);}continue;}
    // todas las visitas hechas y ningún aviso abierto (otro aviso tapó el último): el juego avanza solo en la vuelta siguiente; se le dan 6 s
    if(!s.at&&s.k==='visit'&&s.lugar==='undefined'){R.hechas=(R.hechas||0)+1;if(R.hechas>12)throw 'paso '+(s.st+1)+': visitas hechas y la misión no avanza';await W(500);continue;}
    if(!s.at)throw 'paso '+(s.st+1)+': el lugar «'+s.lugar+'» no existe en este modo';
    if(s.k==='noturn'){const f=JSON.parse(await ev("(()=>{const q=miAt(miStep().from);return JSON.stringify(q)})()"));if(f&&!R.nt){R.nt=1;const c=await ev("(()=>{const q=findFree("+f.x+","+f.z+",0.6);window.__mr.poner(q[0],q[1]);return 1})()");}}
    if(s.aqui!==s.alli){const v=JSON.parse(await ev("window.__mr.siguiente('"+s.alli+"')"));if(!v)throw 'ni barqueros ni cocheros llevan a «'+s.alli+'» desde «'+s.aqui+'»';R.viajes=(R.viajes||0)+1;lim+=30000;
      for(let k=0;k<12&&!v[1]&&await ev("wxK()")==='tormenta';k++){R.nota='espera a que pase el temporal';await limpia(R);await ev('advanceTime()');await W(1500);}   // con temporal, ningún barco zarpa
      await ev("sail('"+s.aqui+"','"+v[0]+"',"+v[1]+")");const l=await espera(q=>q.aqui===v[0]&&q.ui!=='voyage'&&q.ui!=='sea',9000);
      if(!l){if((await est()).ui==='sea'){R.nota='sueño de Ulises por el camino';await ev("$('seaNo').click()");}const l2=await espera(q=>q.aqui===v[0]&&q.ui!=='voyage'&&q.ui!=='sea',45000);if(!l2&&++rep>2)throw 'el viaje de «'+s.aqui+'» a «'+v[0]+'» no llega (ui '+(await est()).ui+')';}
      await W(900);await limpia(R);continue;}
    if(cl!==ult){ult=cl;if(ANDAR){const c=JSON.parse(await ev('JSON.stringify(window.__mr.camino('+s.at[0]+','+s.at[1]+','+s.r+','+(Math.hypot(s.at[0]-s.px,s.at[1]-s.pz)>300?30000:14000)+'))'));R.a_pie.push(s.lugar+': '+(c.ok?c.m+' m':'NO ('+c.por+', se queda a '+c.cerca+' m)'));lim+=15000;if(!c.ok)mal('paso '+(s.st+1)+': no se encuentra camino a «'+s.lugar+'» ('+c.por+', recto '+c.recto+' m, lo más cerca '+c.cerca+' m en '+c.bx+','+c.bz+')');
        await ev(c.ok&&c.m?'window.__mr.poner('+c.x+','+c.z+')':c.ok?'1':'window.__mr.poner('+s.at[0]+','+s.at[1]+')');}else await ev('window.__mr.poner('+s.at[0]+','+s.at[1]+')');
      if(s.night&&!s.esNoche){await W(1500);const q=await est();if(q.st!==s.st||q.ui!=='play')mal('paso '+(s.st+1)+': es de noche y se puede hacer de día');}
      }
    for(let i=0;i<9;i++){const q=await est();if(q.ui==='play'&&((s.night&&!q.esNoche)||(s.day&&q.esNoche))){await ev('advanceTime()');await W(700);}else break;}   // en cada vuelta: la noche puede haberse pasado
    const q=await espera(q=>q.act!==id||q.st!==s.st||q.ui!=='play'||q.lugar!==s.lugar,6000);if(!q){const h=await est(),d=h.at?Math.round(Math.hypot(h.at[0]-h.px,h.at[1]-h.pz)):-1;
      if(d>h.r&&!R.apart){R.apart=1;R.nota='algo me ha apartado '+d+' m de «'+s.lugar+'»: vuelvo';ult='';continue;}   // otro aviso o la llegada del viaje movieron a la persona después de colocarla
      if(++rep>3)throw 'paso '+(s.st+1)+': he llegado a «'+s.lugar+'» y no pasa nada (a '+d+' m, radio '+h.r+', espera '+(await ev('typeof MI==="undefined"?-1:MI.wait'))+')';}}
   const f=await espera(q=>q.act!==id,1500),fin=JSON.parse(await ev("JSON.stringify([!!miz().done['"+id+"'],state.obols,$('dTitle').textContent])"));
   if(!fin[0])throw 'no termina (se queda en el paso '+((await est()).st+1)+' de '+n+')';if(!/hecha/.test(fin[2]))mal('no sale la ficha final');
   await dlg('Seguir');await W(200);await limpia(R);await ev('miBoard()');await W(120);if(!await p.evaluate(i=>{const b=document.querySelector('#miBox .miGo[data-id="'+i+'"]');return !!b&&b.textContent==='Repetir';},id))mal('el tablón no la marca como hecha');await ev("document.querySelector('#miBox .eduX').click()");R.ok=true;
  }catch(e){mal(typeof e==='string'?e:'fallo del robot: '+String(e&&e.message||e).slice(0,160));await foto(id);await ev("try{miQuit()}catch(e){};{const b=$('miBox');b&&b.remove();}try{if(MNO.act)mnoStop()}catch(e){};closeDialog();ui='play'");}
  R.s=Math.round((Date.now()-t1)/1000);RES.push(R);const u={};for(const c of R.cruces)u[c]=(u[c]||0)+1;
  log((R.ok?'✔ ':'✘ ')+id+' · '+t+' · '+n+' pasos · '+R.s+' s'+(R.viajes?' · '+R.viajes+' viajes':'')+(R.a_pie.length?' · a pie: '+R.a_pie.join('; '):'')+(R.recupera?' · ventana recuperada del tablón ×'+R.recupera:'')+(R.nota?' · '+R.nota:'')+(R.problemas.length?'\n    ! '+R.problemas.join('\n    ! '):'')+(Object.keys(u).length?'\n    se cruza: '+Object.entries(u).map(([k,v])=>k+(v>1?' ×'+v:'')).join(' | '):''));}
 log('motor: '+await ev('miReport()'));log(await ev('nErrReport()'));if(p.errs.length)log('errores de página: '+[...new Set(p.errs)].slice(0,8).join(' | '));
 fs.writeFileSync(NOM+'.json',JSON.stringify(RES,null,1));log('FIN '+RES.filter(r=>r.ok).length+'/'+RES.length+' terminadas · '+RES.filter(r=>r.problemas.length).length+' con algo que mirar · '+Math.round((Date.now()-t0)/1000)+' s');await p.browser_.close();process.exit(RES.some(r=>!r.ok)?1:0);   // para las pruebas de GitHub
})().catch(e=>{log('FALLO '+(e&&e.stack||e));process.exit(1);});
