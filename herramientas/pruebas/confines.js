// Los confines de Grecia o de Roma (545b): se va con cada guía, todo se alcanza a pie, la boca está en su sitio, la gente contesta, se vuelve,
// y una partida guardada allí se recupera allí. Uso: node run.js "?modo=atenas#debug" confines.js   (o modo=roma)
module.exports=async(p,P)=>{const W=ms=>new Promise(r=>setTimeout(r,ms));let mal=0;const ve=(b,t)=>{console.log((b?'✓ ':'✗ ')+t);if(!b)mal++;};
 const limpia=()=>p.evaluate(()=>{const C=__d.CFN();document.querySelectorAll('#lvup:not([hidden]) button,.eduX').forEach(b=>b.click());const c=document.getElementById('cartel');if(c&&!c.hidden){const b=c.querySelectorAll('#ctlO button');if(b.length)b[b.length-1].click();}if(C.ui()==='dialog')C.closeDialog();});
 const espera=async(f,a,n=60)=>{for(let i=0;i<n;i++){if(await p.evaluate(f,a))return true;await limpia();await W(500);}return false;};
 await p.evaluate(()=>{const s=__d.state,ro=/roma/.test(location.search);s.tut=1;s.pj={name:'Marco',g:'m',o:ro?'roma':'atenas'};});await p.evaluate(()=>__d.startGame());await W(3000);
 const modo=await p.evaluate(()=>/roma/.test(location.search)?'roma':'atenas'),ids=await p.evaluate(m=>__d.CFN().CFN_I[m].map(I=>I.id),modo);
 const pinta=()=>p.evaluate(()=>{const C=__d.CFN(),v=[...document.body.querySelectorAll('*')].filter(e=>e.children.length&&!e.hidden&&getComputedStyle(e).position==='fixed'&&e.offsetWidth>300&&e.offsetHeight>150&&e.innerText&&e.innerText.trim()).map(e=>'#'+e.id+'.'+e.className+' «'+e.innerText.replace(/\s+/g,' ').slice(0,110)+'»');return C.ui()+' '+C.regionOf(C.player.x)+' err '+C.CFN.err+' '+v.join(' | ');});
 for(const id of ids){const E=[];
  await limpia();await p.evaluate(id=>{const C=__d.CFN();C.CFN.rapida=true;const V=C.CFN_V[id],I=C.hogar(V.de),a=I.arrive||I;C.player.x=a.x;C.player.z=a.z;C.player.feet=C.floorAt(a.x,a.z);},id);
  if(!await espera(id=>!!__d.CFN().CFN_V[id].obj,id)){ve(false,id+': no aparece el guía');continue;}
  await espera(()=>__d.CFN().ui()==='play');   // un suceso al azar puede estar en pantalla
  // se habla y se elige solo si en ese mismo instante no hay un cartel: si lo hay, la charla entraría en él y su espera de 0,4 s se tragaría el clic (v603)
  let b=null;for(let i=0;i<20&&b===null;i++){b=await p.evaluate(id=>{const C=__d.CFN(),V=C.CFN_V[id];if(C.ui()!=='play')return null;C.cfnGuia(id,false);const b=[...document.querySelectorAll('#dOpts button')].find(b=>b.textContent.includes(V.ir));if(b)b.click();return !!b;},id);if(b===null){await limpia();await W(500);}}if(!b)E.push('el guía no ofrece el viaje');
  if(!await espera(id=>{const C=__d.CFN();return C.ui()==='play'&&C.regionOf(C.player.x)===id&&C.cfnI(id).cfnOk;},id)){ve(false,id+': no se llega'+(E.length?' · '+E.join():'')+' · '+await pinta());continue;}
  const r=await p.evaluate(id=>{const C=__d.CFN(),I=C.cfnI(id),S=2,v=new Set(),q=[[Math.round((C.player.x-I.x)/S),Math.round((C.player.z-I.z)/S)]];
   while(q.length){const[a,b]=q.pop(),k=a+','+b;if(v.has(k)||Math.abs(a*S)>470||Math.abs(b*S)>470)continue;const x=I.x+a*S,z=I.z+b*S,h=C.floorAt(x,z),w=C.riverWater(x,z);if(h<-1||(w!==null&&h<w+0.2)||!C.isFree(x,z,0.4))continue;v.add(k);for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]])if(Math.abs(C.floorAt(x+c*S,z+d*S)-h)<2.4)q.push([a+c,b+d]);}
   const cerca=(X,Z)=>{for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(v.has((Math.round((X-I.x)/S)+i)+','+(Math.round((Z-I.z)/S)+j)))return true;return false;},L=[];
   for(const s of C.signObjs)if(C.islandOf(s.x)===I)L.push([s.data.id,s.x,s.z]);for(const s of C.EGX_OBJS)if(C.islandOf(s.x)===I)L.push([s.data.name,s.x,s.z]);const b=C.CFN_B[id];L.push(['la boca',I.x+b[0],I.z+b[1]]);
   C.player.x=I.x+b[0];C.player.z=I.z+b[1];C.player.feet=C.floorAt(C.player.x,C.player.z);return{n:L.length,no:L.filter(l=>!cerca(l[1],l[2])).map(l=>l[0]),err:C.CFN.err};},id);
  if(r.no.length)E.push('no se llega a '+r.no.join(', '));if(r.n<7)E.push('faltan cosas ('+r.n+')');if(r.err)E.push(r.err);
  if(!await espera(id=>{const C=__d.CFN(),I=C.cfnI(id),b=C.CFN_B[id];return Object.values(C.CVA.puertas).some(o=>Math.hypot(o.x-I.x-b[2],o.z-I.z-b[3])<5);},id,20))E.push('la cueva no tiene puerta aquí · '+await pinta());
  const mudos=await p.evaluate(id=>{const C=__d.CFN(),no=[];for(const k in C.CFN.acts)if(k.startsWith(id)){C.CFN.acts[k]();const n=document.getElementById('dOpts').children.length;if(document.getElementById('dBody').innerText.length<30||n<2)no.push(k);C.closeDialog();}return no;},id);if(mudos.length)E.push('no contestan: '+mudos.join());
  // la última: se guarda allí y se vuelve a abrir; las demás: se vuelve con el guía
  if(id===ids[ids.length-1]){await limpia();await p.evaluate(()=>{const C=__d.CFN();C.ui('play');C.save();});const x=await p.evaluate(()=>__d.CFN().player.x);await p.reload();await P.ready(p);await p.evaluate(()=>__d.startGame());await W(1500);
   const q=await p.evaluate(()=>{const C=__d.CFN();return[C.regionOf(C.player.x),C.player.x,C.player.feet-C.floorAt(C.player.x,C.player.z)];});if(q[0]!==id||Math.abs(q[1]-x)>3||Math.abs(q[2])>1)E.push('la partida guardada aquí vuelve mal: '+q.join());}
  else{await limpia();await p.evaluate(id=>{const C=__d.CFN();C.CFN.rapida=true;C.cfnVolver(id);},id);if(!await espera(id=>{const C=__d.CFN();return C.ui()==='play'&&C.regionOf(C.player.x)===C.CFN_V[id].de;},id))E.push('no se vuelve');}
  ve(!E.length,id+(E.length?': '+E.join(' · '):': viaje, '+r.n+' sitios a pie, cueva, gente y '+(id===ids[ids.length-1]?'partida guardada':'vuelta')));}
 if(mal)throw new Error(mal+' confín(es) con problemas');};
