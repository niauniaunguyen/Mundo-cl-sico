// ============================================================ LAS 50 MISIONES: EL MOTOR (29/11)
// Un tablón de encargos en cada ciudad (en Atenas, junto al monumento de los Héroes Epónimos, donde se colgaban los avisos públicos;
// en Roma, junto a los Rostra) y misiones descritas como datos, cada una con pasos de varios tipos:
//   go     ir a un lugar (id de PLACES, [x,z] o función); al llegar, un texto (y quién habla)
//   visit  visitar varios lugares en cualquier orden; cada uno deja una pista en las notas de la misión
//   quiz   una o varias preguntas con explicación; si fallas, una pista y vuelves a intentarlo
//   num    calcular un número con un deslizador o una casilla (con margen)
//   order  ordenar una lista (pasos de un oficio, el orden de una procesión, las palabras de un cuadrado)
//   time   pulsar en el momento justo dentro de la franja verde, varias veces
//   maze   salir de un laberinto pequeño con las flechas
//   noturn llegar a un sitio sin girar la cámara (Orfeo)
//   count  esperar a que algo se cumpla (por ejemplo, leer estelas nuevas)
//   pick   elegir varias opciones y recibir una valoración (el banquete)
// Al terminar: recompensa en cualidades y monedas y una ficha con las fuentes. Una misión activa a la vez; se puede abandonar.
const MI={L:[],board:[],beacon:null,bAt:null,t:0,ov:null};
function miz(){if(!state.mi||typeof state.mi!=='object')state.mi={done:{},act:null,st:0,got:{},notes:[],c0:0};return state.mi;}
function miDef(d){if(!MI.L.find(m=>m.id===d.id))MI.L.push(d);}
function miOk(d){return !d.mode||d.mode==='ambos'||d.mode===MODE;}
function miGet(id){return MI.L.find(m=>m.id===id)||null;}
function miAct(){const z=miz();return z.act?miGet(z.act):null;}
function miStep(){const m=miAct();return m?m.steps[miz().st]||null:null;}
function miAt(a){try{if(!a)return null;if(typeof a==='function')a=a();if(!a)return null;if(typeof a==='string'){const p=plXZ(a,0,0);return p?{x:p[0],z:p[1]}:null;}if(Array.isArray(a))return {x:a[0],z:a[1]};if(isFinite(a.x))return a;}catch(e){}return null;}
function miMon(){return MODE==='roma'?'sestercios':'óbolos';}
function miNight(){const h=clock.h;return h>=20||h<5;}
// ---------- la baliza del objetivo
function miBeacon(p){if(MI.beacon){scene.remove(MI.beacon);MI.beacon=null;MI.bAt=null;}if(!p)return;try{MI.beacon=hmBeacon(p.x,p.z,MODE==='roma'?'#ffb070':'#a8e0ff');MI.bAt=p;}catch(e){}}
// ---------- el tablón
function miBoardHTML(){const z=miz(),L=MI.L.filter(miOk),cats=[...new Set(L.map(m=>m.cat))],a=miAct();
  let h='<p>Encargos y preguntas que la gente deja escritos. '+(MODE==='roma'?'En Roma los avisos oficiales se pintaban en tablas blanqueadas (álbumes) y los particulares escribían en las paredes.':'En Atenas los avisos públicos (leyes propuestas, juicios, listas de reclutas) se colgaban en tablillas delante del monumento de los Héroes Epónimos.')+' Puedes llevar una misión a la vez.</p>';
  h+='<p><b>Hechas: '+L.filter(m=>z.done[m.id]).length+' de '+L.length+'</b>'+(MODE==='roma'?' (las demás son del modo Atenas)':' (las demás son del modo Roma)')+'</p>';
  if(a)h+='<p style="border:1px solid #d9874a;border-radius:8px;padding:8px">En curso: <b>'+a.t+'</b> — paso '+(z.st+1)+' de '+a.steps.length+'. <button class="miQuit" style="font:inherit;margin-left:8px">Abandonar</button></p>';
  for(const c of cats){h+='<h4 style="color:#f0c890;margin:12px 0 4px">'+c+'</h4>';for(const m of L.filter(q=>q.cat===c)){const d=z.done[m.id];h+='<div style="display:flex;gap:8px;align-items:flex-start;margin:4px 0;padding:6px;border-radius:8px;background:rgba(255,255,255,.04)"><div style="flex:1"><b>'+(d?'✔ ':'')+m.t+'</b><br><span style="opacity:.8">'+m.sub+'</span></div>'+(a?'':'<button class="miGo" data-id="'+m.id+'" style="font:inherit;padding:4px 10px;border-radius:6px;border:1px solid #d9874a;background:'+(d?'transparent':'#d9874a')+';color:'+(d?'#f0c890':'#1a120c')+'">'+(d?'Repetir':'Aceptar')+'</button>')+'</div>';}}
  return h;}
function miBoard(){const o=eduOverlay('miBox',MODE==='roma'?'El álbum de los encargos':'El tablón de los Epónimos',miBoardHTML());MI.ov=o;
  o.querySelectorAll('.miGo').forEach(b=>b.onclick=()=>{o.remove();ui='play';miStart(b.dataset.id);});const q=o.querySelector('.miQuit');if(q)q.onclick=()=>{miQuit();o.remove();ui='play';};}
function miStart(id){const m=miGet(id),z=miz();if(!m)return;z.act=id;z.st=0;z.got={};z.notes=[];z.c0=0;try{x4z().track='mi50';}catch(e){}save();
  miAviso(m.glyph||'✦',m.who||'',m.t,'<p>'+m.intro+'</p>',[['Empezar',()=>miRun()]]);}
function miQuit(){const z=miz();z.act=null;z.st=0;miBeacon(null);save();toast('<span class="label">Misión abandonada</span>');}
function miNote(t){const z=miz();if(t&&!z.notes.includes(t))z.notes.push(t);save();}
function miNotes(){const z=miz();return z.notes.length?'<div style="margin:8px 0;padding:8px;border-left:3px solid #d9874a;background:rgba(255,255,255,.04)"><b>Tus notas</b><br>'+z.notes.map(n=>'· '+n).join('<br>')+'</div>':'';}
// ---------- avanzar
function miNext(){const z=miz(),m=miAct();if(!m)return;z.st++;z.got={};save();if(z.st>=m.steps.length)return miFinish(m);setTimeout(miRun,150);}
function miFinish(m){const z=miz(),first=!z.done[m.id];z.done[m.id]=1;z.act=null;z.st=0;miBeacon(null);save();
  if(first){for(const[k,n]of(m.rew&&m.rew.q)||[])qAdd(k,n,m.t);qAdd('kl',1);const c=(m.rew&&m.rew.c)||3;cyPay(c,m.t);}
  const n=Object.keys(z.done).length;
  jmDlg(m.glyph||'✦',m.who||'',m.t+' — hecha','<p>'+(m.end||'')+'</p><p class="sub">Fuentes: '+(m.src||'')+'</p><p class="sub">Misiones hechas: '+n+'.</p>',[['Seguir',()=>{}]]);}
// los pasos que abren una ventana se lanzan solos; los de lugar esperan a que llegues
function miRun(){const s=miStep();if(!s)return;MI.t=0;const p=miAt(s.at);miBeacon(s.k==='go'||s.k==='noturn'?p:null);
  if(s.k==='visit'){const z=miz();const q=s.list.find((v,i)=>!z.got[i]);miBeacon(q?miAt(q.at):null);}
  if(s.k==='go'&&s.txt)toast('<span class="label">'+miAct().t+'</span><br>'+s.txt);
  if(s.k==='visit')toast('<span class="label">'+miAct().t+'</span><br>'+s.txt);
  if(s.k==='noturn')miNoturnStart(s);
  if(s.k==='count'){const z=miz();z.c0=s.base?s.base():0;save();toast('<span class="label">'+miAct().t+'</span><br>'+s.txt);}
  if(MI_OV[s.k])MI_OV[s.k](s);}
function miAviso(...a){MI.wait=1;MI.w0=0;jmDlg(...a);}
function miTick(){if(typeof state==='undefined'||!state||ui==='start')return;const now=performance.now()/1000;if(MI.wait&&ui==='play'){if(!MI.w0){MI.w0=now;MI.wn=0;}if(++MI.wn<2||now-MI.w0<0.15)return;MI.wait=0;}   /* al cerrar un aviso se espera a su botón: si no, volvía a salir antes de avanzar */if(now-MI.t<0.4)return;MI.t=now;const s=miStep();if(!s||ui!=='play')return;
  if(s.k==='go'){const p=miAt(s.at);if(!p)return;if(MI.bAt!==p&&(!MI.bAt||Math.hypot(MI.bAt.x-p.x,MI.bAt.z-p.z)>2))miBeacon(p);
    if(Math.hypot(p.x-player.x,p.z-player.z)<(s.r||12)){if(s.night&&!miNight()){if(!MI.nw||now-MI.nw>20){MI.nw=now;toast('<span class="label">Todavía no</span><br>'+(s.nightTxt||'Esto hay que verlo de noche: vuelve después de la puesta del sol (o duerme hasta entonces).')+'<br>Con «Pasar unas horas» (T) llega antes.');}return;}
      if(s.day&&miNight()){if(!MI.nw||now-MI.nw>20){MI.nw=now;toast('<span class="label">Ahora no</span><br>Vuelve de día. Con «Pasar unas horas» (T) llega antes.');}return;}
      if(s.note)miNote(s.note);if(s.say){miAviso(s.glyph||'·',s.who||'',s.title||miAct().t,'<p>'+(typeof s.say==='function'?s.say():s.say)+'</p>'+(s.notes?miNotes():''),[[s.btn||'Seguir',()=>miNext()]]);}else miNext();}}
  else if(s.k==='visit'){const z=miz();if(s.list.every((v,i)=>z.got[i]))return miNext();   /* el último aviso cerrado con Esc (o la partida cargada ahí): se avanza igual */
    s.list.forEach((v,i)=>{if(z.got[i])return;const p=miAt(v.at);if(p&&Math.hypot(p.x-player.x,p.z-player.z)<(v.r||s.r||14)){z.got[i]=1;if(v.note)miNote(v.note);save();
      const left=s.list.filter((w,j)=>!z.got[j]).length;const nx=s.list.find((w,j)=>!z.got[j]);miBeacon(nx?miAt(nx.at):null);
      miAviso(v.glyph||'·',v.who||'',v.title||'',(v.say?'<p>'+v.say+'</p>':'')+(v.note?'<p class="sub">Anotado: '+v.note+'</p>':'')+'<p class="sub">'+(left?'Te '+(left>1?'quedan '+left+' sitios':'queda un sitio')+'.':'Ya los tienes todos.')+'</p>',[['Seguir',()=>{if(!left)miNext();}]]);}});}
  else if(s.k==='noturn')miNoturnTick(s);
  else if(s.k==='count'){const z=miz(),v=s.val()-z.c0;if(v>=s.n)miNext();else if(!MI.cn||now-MI.cn>60){MI.cn=now;}}}
gfHook('303_misiones_motor:65',function(dt){try{miTick();}catch(e){if(!MI.err){MI.err=String(e).slice(0,160);console.warn('misiones',e);}}});
// ---------- las ventanas de los pasos
function miOv(s,html){const m=miAct();const o=eduOverlay('miBox',m.t,(s.intro?'<p>'+s.intro+'</p>':'')+(s.notes?miNotes():'')+html+'<div id="miRes" style="margin-top:10px"></div><div id="miBtns"></div>');MI.ov=o;
  const x=o.querySelector('.eduX');x.textContent='Más tarde';x.onclick=()=>{o.remove();ui='play';toast('<span class="label">'+m.t+'</span><br>'+(m.mode==='prepirron'?'Habla con Prepirrón cuando quieras seguir.':'Vuelve al tablón cuando quieras seguir (o pulsa la misión en la lista de misiones).'));};return o;}
function miDone(o,html){const r=o.querySelector('#miRes');r.innerHTML='<div style="padding:8px;border-radius:8px;background:rgba(120,170,90,.18)">'+html+'</div>';const b=o.querySelector('#miBtns');b.innerHTML='';b.appendChild(mgBtn('Seguir',()=>{o.remove();ui='play';miNext();}));try{sfxCoin();}catch(e){}}
function miBad(o,html){const r=o.querySelector('#miRes');r.innerHTML='<div style="padding:8px;border-radius:8px;background:rgba(200,90,60,.18)">'+html+'</div>';}
const MI_OV={
 quiz(s){const Q=s.qs||[s];let i=0;const o=miOv(s,'<div id="miQ"></div>');
   const show=()=>{const q=Q[i],w=o.querySelector('#miQ');w.innerHTML='<p><b>'+(Q.length>1?(i+1)+'/'+Q.length+'. ':'')+q.q+'</b></p>';o.querySelector('#miRes').innerHTML='';
     q.opts.forEach((t,j)=>{const b=mgBtn(t,()=>{if(j===q.ok){w.querySelectorAll('button').forEach(x=>x.disabled=true);   /* antes de pintar la siguiente: si no, se desactivaban también sus botones */if(i<Q.length-1){i++;const r=o.querySelector('#miRes');show();r.innerHTML='<div style="padding:8px;border-radius:8px;background:rgba(120,170,90,.18)">'+(q.why||'¡Bien!')+'</div>';}else miDone(o,q.why||'¡Bien!');}else miBad(o,q.fail||'No es eso. Vuelve a pensarlo.');});b.style.display='block';b.style.textAlign='left';b.style.background='#3a2a1c';b.style.color='#f1e8d8';w.appendChild(b);});};show();},
 num(s){const o=miOv(s,'<p><b>'+s.q+'</b></p><div style="display:flex;gap:8px;align-items:center"><input id="miN" type="number" step="'+(s.step||1)+'" style="font:inherit;width:140px;padding:6px;border-radius:6px;border:1px solid #6a4a30;background:#2a1f16;color:#f1e8d8"> <span>'+(s.unit||'')+'</span></div>');
   const b=o.querySelector('#miBtns');b.appendChild(mgBtn('Comprobar',()=>{const v=parseFloat(o.querySelector('#miN').value);if(!isFinite(v))return miBad(o,'Escribe un número.');const tol=s.tol!=null?s.tol:Math.abs(s.ok)*0.05;if(Math.abs(v-s.ok)<=tol){b.innerHTML='';miDone(o,s.why||'¡Exacto!');}else miBad(o,(v<s.ok?'Te quedas corto. ':'Te pasas. ')+(s.hint||''));}));},
 order(s){let L=s.items.map((t,i)=>({t,i}));let k=0;do{L.sort(()=>Math.random()-0.5);k++;}while(k<9&&L.every((x,j)=>x.i===j));let sel=-1;
   const o=miOv(s,'<p><b>'+s.q+'</b></p><p class="sub">Pulsa un elemento y luego otro para cambiarlos de sitio.</p><div id="miO"></div>');const b=o.querySelector('#miBtns');
   const draw=()=>{const w=o.querySelector('#miO');w.innerHTML='';L.forEach((x,j)=>{const e=mgBtn((j+1)+'. '+x.t,()=>{if(sel<0){sel=j;draw();}else{const t=L[sel];L[sel]=L[j];L[j]=t;sel=-1;draw();}});e.style.display='block';e.style.textAlign='left';e.style.fontFamily=s.mono?'monospace':'inherit';e.style.background=j===sel?'#f0c890':'#3a2a1c';e.style.color=j===sel?'#1a120c':'#f1e8d8';w.appendChild(e);});};draw();
   b.appendChild(mgBtn('Comprobar',()=>{const bad=L.filter((x,j)=>x.i!==j).length;if(!bad){b.innerHTML='';miDone(o,s.why||'¡Bien ordenado!');}else miBad(o,bad+' '+(bad>1?'elementos no están':'elemento no está')+' en su sitio. '+(s.hint||''));}));},
 time(s){const o=miOv(s,'<p><b>'+s.q+'</b></p>'+mgBar('miT')+'<p id="miTS"></p>');const K=o.querySelector('#miTK'),Z=o.querySelector('#miTZ'),S=o.querySelector('#miTS');let n=0,miss=0,x=0,dir=1,on=true,z0=0.4,zw=s.w||0.18,last=performance.now();
   const newZ=()=>{z0=0.1+Math.random()*(0.8-zw);Z.style.left=(z0*100)+'%';Z.style.width=(zw*100)+'%';};newZ();S.textContent='0/'+s.n+' · '+(s.key||'Pulsa el botón o la barra espaciadora');
   const hit=()=>{if(!on)return;if(x>=z0&&x<=z0+zw){n++;S.textContent=n+'/'+s.n+(s.ok1?' · '+s.ok1:'');newZ();if(n>=s.n){on=false;teclaFuera('keydown',kd);b.innerHTML='';miDone(o,s.why||'¡Hecho!');}}else{miss++;S.textContent=n+'/'+s.n+' · '+(s.bad1||'¡Fuera de la franja!');if(s.reset&&miss>=s.reset){n=0;miss=0;S.textContent='0/'+s.n+' · '+(s.resetTxt||'Vuelve a empezar.');}}};
   const kd=e=>{if(e.code==='Space'){e.preventDefault();hit();}};tecla('mision',70,'keydown',kd);const b=o.querySelector('#miBtns');b.appendChild(mgBtn(s.btn||'¡Ahora!',hit));
   const loop=()=>{if(!on||!document.body.contains(o)){teclaFuera('keydown',kd);return;}const t=performance.now(),dt=Math.min(0.1,(t-last)/1000);last=t;x+=dir*dt*(s.sp||0.7)*(1+n*0.12);if(x>1){x=1;dir=-1;}if(x<0){x=0;dir=1;}K.style.left='calc('+(x*100)+'% - 3px)';requestAnimationFrame(loop);};requestAnimationFrame(loop);},
 maze(s){const N=s.n||9,W=[];for(let i=0;i<N*N;i++)W.push(15);const vis=new Set([0]),st=[0],rnd=(()=>{let a=s.seed||7;return()=>{a=(a*16807)%2147483647;return a/2147483647;};})();
   const nb=c=>{const x=c%N,y=Math.floor(c/N),r=[];if(y>0)r.push([c-N,1,4]);if(x<N-1)r.push([c+1,2,8]);if(y<N-1)r.push([c+N,4,1]);if(x>0)r.push([c-1,8,2]);return r;};
   while(st.length){const c=st[st.length-1],n=nb(c).filter(q=>!vis.has(q[0]));if(!n.length){st.pop();continue;}const q=n[Math.floor(rnd()*n.length)];W[c]&=~q[1];W[q[0]]&=~q[2];vis.add(q[0]);st.push(q[0]);}
   let p=0;const trail=new Set([0]);const o=miOv(s,'<p><b>'+s.q+'</b></p><p class="sub">Muévete con las flechas del teclado o con los botones. '+(s.thread?'El hilo de Ariadna marca el camino que llevas.':'')+'</p><canvas id="miM" width="360" height="360" style="display:block;margin:6px auto;background:#2a1f16;border-radius:8px;max-width:100%"></canvas><div id="miMB" style="text-align:center"></div>');
   const cv=o.querySelector('#miM'),g=cv.getContext('2d'),C=360/N;
   const draw=()=>{g.clearRect(0,0,360,360);g.strokeStyle='#d8c090';g.lineWidth=3;for(let c=0;c<N*N;c++){const x=(c%N)*C,y=Math.floor(c/N)*C;g.beginPath();if(W[c]&1){g.moveTo(x,y);g.lineTo(x+C,y);}if(W[c]&2){g.moveTo(x+C,y);g.lineTo(x+C,y+C);}if(W[c]&4){g.moveTo(x,y+C);g.lineTo(x+C,y+C);}if(W[c]&8){g.moveTo(x,y);g.lineTo(x,y+C);}g.stroke();if(s.thread&&trail.has(c)){g.fillStyle='rgba(220,60,60,.35)';g.fillRect(x+C*0.35,y+C*0.35,C*0.3,C*0.3);}}
     g.fillStyle='#7ac070';g.fillRect((N-1)*C+4,(N-1)*C+4,C-8,C-8);g.fillStyle='#f0c890';g.beginPath();g.arc((p%N)*C+C/2,Math.floor(p/N)*C+C/2,C*0.3,0,7);g.fill();};
   const mv=(b,d)=>{if(W[p]&b)return;p+=d;trail.add(p);draw();if(p===N*N-1){teclaFuera('keydown',kd);o.querySelector('#miMB').innerHTML='';miDone(o,s.why||'¡Fuera!');}};
   const kd=e=>{if(!document.body.contains(o)){teclaFuera('keydown',kd);return;}const k={ArrowUp:[1,-N],ArrowRight:[2,1],ArrowDown:[4,N],ArrowLeft:[8,-1]}[e.code];if(k){e.preventDefault();mv(k[0],k[1]);}};tecla('mision',70,'keydown',kd);
   const B=o.querySelector('#miMB');[['↑',1,-N],['←',8,-1],['↓',4,N],['→',2,1]].forEach(a=>B.appendChild(mgBtn(a[0],()=>mv(a[1],a[2]))));draw();},
 pick(s){const sel=new Set();const o=miOv(s,'<p><b>'+s.q+'</b></p><p class="sub">Elige '+s.n+'.</p><div id="miP"></div>');const w=o.querySelector('#miP');
   s.opts.forEach((x,j)=>{const e=mgBtn(x[0],()=>{if(sel.has(j))sel.delete(j);else if(sel.size<s.n)sel.add(j);e.style.background=sel.has(j)?'#f0c890':'#3a2a1c';e.style.color=sel.has(j)?'#1a120c':'#f1e8d8';});e.style.display='block';e.style.textAlign='left';e.style.background='#3a2a1c';e.style.color='#f1e8d8';w.appendChild(e);});
   const b=o.querySelector('#miBtns');b.appendChild(mgBtn('Decidir',()=>{if(sel.size<s.n)return miBad(o,'Elige '+s.n+'.');let sc=0;const why=[];for(const j of sel){sc+=s.opts[j][1];if(s.opts[j][2])why.push('· '+s.opts[j][2]);}
     if(sc>=s.min){b.innerHTML='';miDone(o,(s.why||'')+'<br>'+why.join('<br>'));}else miBad(o,(s.fail||'Así no saldrá bien.')+'<br>'+why.join('<br>'));}));}};
// ---------- Orfeo: llegar sin girar la cámara
function miNoturnStart(s){MI.nt={y0:null,acc:0};toast('<span class="label">'+miAct().t+'</span><br>'+s.txt);}
function miNoturnTick(s){const p=miAt(s.at);if(!p)return;const T=MI.nt||(MI.nt={y0:null,acc:0});const y=player.yaw;if(T.y0==null){T.y0=y;T.last=y;}let d=y-T.last;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;T.acc+=Math.abs(d);T.last=y;
  const lim=s.lim||1.2;if(T.acc>lim){T.acc=0;T.y0=null;const st=miAt(s.from);if(st){player.x=st.x;player.z=st.z;}jmDlg('Ο','Orfeo','Te has vuelto','<p>'+(s.fail||'Has girado la cabeza.')+'</p>',[['Volver a intentarlo',()=>{MI.nt={y0:null,acc:0};}]]);return;}
  if(Math.hypot(p.x-player.x,p.z-player.z)<(s.r||8)){MI.nt=null;jmDlg('Ο','Orfeo',miAct().t,'<p>'+s.say+'</p>',[['Seguir',()=>miNext()]]);}}
// ---------- dónde está el tablón y la lista de misiones
function miBoardAt(){if(MODE==='roma'){const p=plXZ('ro_rostra',6,10);return p;}const p=plXZ('eponimos',4,6);return p;}
function miSpots(){const p=miBoardAt();if(!p)return;const f=findFree(p[0],p[1],0.8);egxObj(f[0],f[1],undefined,'mi:board',MODE==='roma'?'Álbum de encargos':'Tablón de encargos','50 misiones',2.8);MI.board.push(f);
  try{const g=new THREE.Group();const y=floorAt(f[0],f[1]);g.position.set(f[0],y,f[1]);const wood=lam('#6a4a2a');for(const s of[-0.8,0.8]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.12,2,0.12),wood);l.position.set(s,1,0);g.add(l);}
    const t=new THREE.Mesh(new THREE.BoxGeometry(1.9,1.1,0.08),lam('#e8e0cc'));t.position.set(0,1.5,0);g.add(t);for(let i=0;i<5;i++){const n=new THREE.Mesh(new THREE.BoxGeometry(0.32,0.4,0.02),lam(i%2?'#c8b890':'#d8c8a0'));n.position.set(-0.7+i*0.35,1.5+(i%2?0.15:-0.15),0.06);g.add(n);}
    scene.add(g);}catch(e){}
  const z=miz();if(!z.aviso){z.aviso=1;save();setTimeout(()=>toast('<span class="label">Nuevo: el tablón de encargos</span><br>'+(MODE==='roma'?'Junto a los Rostra, en el Foro':'Junto a los Héroes Epónimos, en el ágora')+', hay misiones de deducción, ingenio, comercio, política, ritos, viajes, mitos y ciencia.'),9000);}}
{const f=egxAct0;egxAct0=function(o){if(o.act==='mi:board')return miBoard();return f(o);};}
setTimeout(function miWait(){if(typeof state!=='undefined'&&state&&typeof ui!=='undefined'&&ui==='play'&&PLACES.length){try{miSpots();}catch(e){console.warn('misiones',e);}}else setTimeout(miWait,2000);},4000);
try{X4.extra.push(()=>{const m=miAct();if(!m){const p=miBoardAt();return p?{id:'mi50',k:'Misiones',t:'El tablón de encargos',s:'Elige una misión',at:()=>({x:p[0],z:p[1]})}:null;}const s=miStep();if(!s)return null;
  let at=()=>miAt(s.at);if(s.k==='visit'){const z=miz();const q=s.list.find((v,i)=>!z.got[i]);at=()=>q?miAt(q.at):null;}else if(!s.at)at=()=>{const p=miBoardAt();return p?{x:p[0],z:p[1]}:null;};
  if(s.k==='count')return {id:'mi50',k:'Misión',t:m.t,s:(s.txt||'')+' · '+Math.max(0,s.val()-miz().c0)+'/'+s.n,at:()=>null};
  return {id:'mi50',k:'Misión',t:m.t,s:(s.txt||s.q||'').replace(/<[^>]+>/g,'').slice(0,90),at};});}catch(e){}
// si el paso en curso es una ventana y la cerraste, el tablón la vuelve a abrir
{const f=miBoard;miBoard=function(){const s=miStep(),m=miAct();if(s&&m&&MI_OV[s.k])return jmDlg('✦','',m.t,'<p>Tienes esta misión a medias.</p>',[['Seguir con la misión',()=>miRun()],['Ver el tablón',()=>f()]]);return f.apply(this,arguments);};}
function miReport(){const z=miz();return 'Misiones: '+MI.L.length+' definidas ('+MI.L.filter(miOk).length+' en este modo), hechas '+Object.keys(z.done).length+(z.act?' · en curso '+z.act+' paso '+z.st:'')+(MI.err?' · ERROR '+MI.err:'');}
