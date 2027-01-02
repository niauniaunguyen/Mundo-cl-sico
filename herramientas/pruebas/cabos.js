// Los cabos sueltos (552): todo lo que enlazan existe, se empieza por los dos lados, lo ya visto cuenta, la respuesta mala no cierra, las buenas sí,
// uno lleva a otro, y sale en el Diario y en las misiones. Uso: node run.js "?modo=atenas#debug" cabos.js (también roma; Tebas, con tebas.js cabos)
const PR=`(()=>{const E=[],INF=[],T=[],si=(b,m)=>{if(!b)E.push(m);},bs=()=>[...$('dOpts').querySelectorAll('button')],pul=q=>{const b=bs().find(x=>x.textContent.includes(q));if(!b){E.push('falta «'+q+'» con '+$('dName').textContent+': '+bs().map(x=>x.textContent.slice(0,40)).join('|'));return;}const st=window.setTimeout;window.setTimeout=(f,ms)=>ms===60?(f(),0):st(f,ms);try{b.click();}finally{window.setTimeout=st;}T.push($('dialog').innerText);};
 const cero=()=>{closeDialog();state.cabos=undefined;cvaz().ob={};for(const D of cabL())for(const s of D.p)if(s.e)delete state.seen['ep:'+s.e];};
 const halla=s=>{if(s.c)cvaz().ob[s.c]=1;else state.seen['ep:'+s.e]=1;};
 si(cabPuede(),'apagado');si(cabL().length===4,'no son cuatro');
 const ids=cabL().map(D=>D.id);let c=cabL()[0];const ca=[];while(c&&!ca.includes(c.id)){ca.push(c.id);c=c.al&&cabDe(c.al);}si(ca.length===4,'la cadena no los une: '+ca);
 cero();
 for(const D of cabL()){const n=cabQuien(D),o=npcObjs.find(q=>q.data.id===D.q);si(n,D.id+': no existe '+D.q);if(!n)continue;si(o,D.id+': '+D.q+' no está en el mundo');si(n.where,D.id+': sin lugar');INF.push(D.q);
  si(D.p.length===3&&D.r.length===3&&D.r.filter(r=>r[2]===0).length===1,D.id+': pasos o respuestas');
  for(const s of D.p){if(s.c){const[a,b]=s.c.split(':');si(CVA.L[a]&&CVA.L[a].O[+b],D.id+': no existe '+s.c);}else{const X=cabEsfera(s);si(X,D.id+': no existe '+s.e);}si(s.b&&s.d&&cabSitio(s).length>10,D.id+': paso sin texto');}}
 // hablando: pregunta, se sigue, se vuelve, la mala no cierra, la buena sí y manda al siguiente
 for(const k of[0,1])for(const id of ca){const D=cabDe(id);if(id===ca[0])cero();const n=cabQuien(D);openDialog(n);pul('no sepas');si($('dBody').innerText.includes(D.ab.slice(0,40)),id+': no pregunta');si(cabz().op[id]===1,id+': no se abre');pul('Seguir');
  openDialog(n);pul('Sobre su pregunta');closeDialog();
  D.p.forEach((s,i)=>{si(cabFalta(D)===s,id+': no señala el paso '+i);halla(s);});si(!cabFalta(D),id+': sigue faltando');
  openDialog(n);pul('Contarle');const m=D.r.find(r=>r[2]===0),b=D.r.filter(r=>r[2]!==0)[k];si($('dName').textContent===n.name,id+': otro nombre');if(!bs().some(x=>x.textContent.includes(b[0])))pul('Contarle');pul(m[0]);si(cabz().fin[id]===undefined,id+': la mala cierra');si($('dBody').innerText.includes(m[1].replace(/<[^>]+>/g,'').slice(0,30)),id+': la mala no explica');
  const d0=JSON.stringify([state.obols,state.tv]);pul(b[0]);si(cabz().fin[id]===D.r.indexOf(b),id+': la buena no cierra');if(D.al&&k===0)si($('dBody').innerText.includes(cabQuien(cabDe(D.al)).name),id+': no manda a nadie');
  if(D===cabDe(ca[3])){pul('Seguir');si(/Cuatro cabos/.test($('dName').textContent),'sin final');}closeDialog();openDialog(n);pul('aquella pregunta');closeDialog();}
 // empezando por la cueva
 cero();for(const D of cabL()){const s=D.p.find(q=>q.c),[a,b]=s.c.split(':'),C={D:CVA.L[a]};CVA.on=CVA.on||null;const h=cvaHud;cvaHud=()=>{};const st=window.setTimeout;window.setTimeout=()=>0;try{cvaMira(C,C.D.O[+b],s.c);}finally{window.setTimeout=st;cvaHud=h;}T.push($('dialog').innerText);si($('dBody').innerText.includes(cabQuien(D).name),D.id+': la cueva no dice a quién le importa');si(cabz().op[D.id]===2&&cabN(D)===1,D.id+': no se apunta');closeDialog();}
 const J=fxJournal();T.push(J.replace(/<svg[\\s\\S]*?<\\/svg>/g,''));si(/Cabos sueltos/.test(J),'falta en el Diario');
 if(MODE!=='tebas'){X4.mcT=0;X4.mc=null;si(x4Missions().filter(m=>/^cab_/.test(m.id)).length===4,'faltan en las misiones');}
 cero();openDialog(cabQuien(cabL()[0]));pul('no sepas');closeDialog();updateStats();INF.push($('objective').innerText.replace(/\\n/g,' / '));si($('objective').innerText.includes(cabL()[0].t),'no sale arriba');
 {const s=cabL()[0].p[0];const g=cabLugar(cabL()[0]);INF.push('lugar '+(g?'sí':'no'));}
 // todas las cuevas tienen boca: el sitio existe (en la v593 tres de Roma no lo tenían y no se podía entrar). Los confines, con sus guías, los mira confines.js
 for(const D of Object.values(CVA.L)){if(D.puerta){si((INT2.doors||[]).concat(EGX_OBJS).some(q=>q.id===D.puerta),'cueva '+D.id+': sin puerta');continue;}if(!D.en){si(ISLANDS.some(q=>q.id===D.isla),'cueva '+D.id+': sin región');continue;}
  const q=typeof D.en==='function'?D.en():PLACES.find(k=>k.id===D.en);if(!q){if(!/cfn?I[(]/.test(String(D.en)))E.push('cueva '+D.id+': no tiene boca');continue;}
  if(Array.isArray(q)&&!D.isla){const x=player.x,z=player.z;player.x=q[0];player.z=q[1];const b=cvaBoca(D);player.x=x;player.z=z;if(!b){E.push('cueva '+D.id+': sin boca');continue;}let n=0;for(let a=0;a<16;a++)if(isFree(b[0]+2.4*Math.cos(a*Math.PI/8),b[1]+2.4*Math.sin(a*Math.PI/8),0.4))n++;si(n>=8,'cueva '+D.id+': encajonada '+n);si(!footprints.some(h=>h.house&&Math.abs(b[0]-h.x)<h.w/2&&Math.abs(b[1]-h.z)<h.d/2),'cueva '+D.id+': dentro de una casa');}}
 // guardar y cargar: lo raro no rompe
 state.cabos=[1];cabz();state.cabos={op:3};cabz();si(typeof cabz().op==='object','estado raro');cero();
 const f=T.join(' ').match(/.{0,40}(undefined|NaN|\\[object).{0,20}/g);if(f)E.push('textos: '+f.slice(0,3).join(' // '));if(CAB.err)E.push(CAB.err);return[E,INF];})()`;
module.exports=async(p)=>{await p.evaluate(()=>{const s=__d.state;s.tut=1;s.pj={name:'Nico',g:'m',o:'atenas'};});await p.evaluate(()=>__d.startGame());await new Promise(r=>setTimeout(r,2500));
 const r=await p.evaluate(j=>__d.ev(j),PR);console.log(r[1].join(' · '));if(r[0].length)throw new Error(r[0].join('\n'));console.log('✓ cabos: los cuatro, por los dos lados, y uno lleva a otro');};module.exports.PR=PR;
