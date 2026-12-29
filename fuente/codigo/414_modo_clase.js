// ============================================================ MODO CLASE (15/12): LECCIONES SUELTAS PARA EL AULA
// Un tercer modo junto a Historia y Libre. Se elige una lección en un selector por materias (Historia, Mitología, Política, Cultura,
// Etimologías) y el juego lleva a quien juega al escenario que ya existe (el Ágora, la Pnyx, Delfos, Micenas, el Foro…), pone allí a
// los personajes que tocan, enseña el lugar con una cinemática corta (cámara y rótulos) y abre un diálogo con preguntas. Al final, un
// resumen («lo que has aprendido») y las fuentes. Solo lo necesario: nada de misiones largas ni objetos.
// Las lecciones griegas se juegan en la época de Atenas y las romanas en la de Roma (cada una en su escenario y su año); en el
// selector se ven todas, y las de la otra época dicen dónde están. Guarda aparte (clave «-clase»). Prefijo cls.
// Lección: {id, at (id de un lugar), t (título), h (hora), intro, cast:[[nombre,papel,aspecto,dx,dz]], cine:[3 rótulos], cs (escala de
// la cámara), sc:[líneas], learn, src}. Línea: ['Quién','texto'] · ['','narración'] · {who,ask,a:[correcta,…],ok,ko} ·
// {who,txt,choose:[[opción,[líneas]]]}. En las preguntas la primera respuesta es la correcta (se barajan).
// Quien habla dentro de la escena es gente de su época (un rapsoda, una sacerdotisa, un maestro…); lo que hoy sabemos y ellos no
// (la arqueología, por ejemplo) lo cuenta la «Narración».
const CLS={on:false,L:[],cur:null,actors:[],cine:null,ok:0,n:0,tab:'Historia',err:''};
const CLS_CATS=['Historia','Mitología','Política','Cultura','Etimologías'];
const CLS_LOOK={
 viejo:{chiton:'#e4dac6',himation:'#6b5a3a',beard:true,hair:'#d8d0c2',beardC:'#e0d8cc',staff:true},
 hombre:{chiton:'#e9dfc8',himation:'#3a4a6a',beard:true,hair:'#2a1a12'},
 maestro:{chiton:'#efe8da',himation:'#4f6a7d',beard:true,hair:'#4a3a2c'},
 rapsoda:{chiton:'#f3eee2',himation:'#7a2a4a',beard:true,hair:'#3b2a1e',staff:true},
 joven:{chiton:'#e8dcc2',himation:'#8a6a3a',hair:'#3b2a1e'},
 mujer:{female:true,chiton:'#efe2d6',himation:'#8a3f5e',hair:'#3b2a1e'},
 anciana:{female:true,chiton:'#e2d6c0',himation:'#5a5a5a',veil:true,hair:'#d8d0c2'},
 sacerdotisa:{female:true,chiton:'#fff4dc',himation:'#c9a24a',veil:true,hair:'#5b4532'},
 sacerdote:{chiton:'#fff8ea',himation:'#e8dcc0',beard:true,hair:'#8d8a85',beardC:'#a8a49c'},
 trabajador:{short:true,chiton:'#a89070',hair:'#3a2a1e',beard:true},
 soldado:{short:true,soldier:'nospear',chiton:'#a8392b',hair:'#2a1e16'},
 toga:{chiton:'#f4efe4',himation:'#f4efe4',hair:'#3a2a1e'},
 senador:{chiton:'#f4efe4',himation:'#f6f0e2',hair:'#8d8a85'},
 matrona:{female:true,chiton:'#f4efe4',himation:'#8a5a3a',veil:'#8a5a3a',hair:'#3a281c'},
 vestal:{female:true,chiton:'#f4efe4',himation:'#f4efe4',veil:'#f4efe4',hair:'#3a281c'},
 liberto:{short:true,chiton:'#c9b48b',hair:'#5b4532',beard:true}};
function clsAdd(ep,cat,arr){for(const l of arr){l.ep=ep;l.cat=cat;CLS.L.push(l);}}
function clsZ(){if(!state.clase||typeof state.clase!=='object')state.clase={done:{}};state.clase.done=state.clase.done||{};return state.clase;}
// las lecciones de Tebas (429t) van en su propio paquete: allí se ven solo las suyas
const CLS_EP={atenas:'Atenas, 386 a.C.',roma:'Roma, año 80 d.C.',tebas:'Tebas, año 30 de Ramsés II'};
function clsHere(l){return l.ep===MODE;}
function clsAnchor(l){const p=PLACES.find(q=>q.id===l.at);return p?{x:p.x,z:p.z,name:p.name}:null;}
function clsPlaceName(l){try{const a=clsAnchor(l);if(a)return a.name;}catch(e){}return '';}
// ---- estilos
function clsCSS(){if($('clsCSS'))return;const s=document.createElement('style');s.id='clsCSS';s.textContent=`
body.clsVe #hud{visibility:hidden}
#clsPick{position:fixed;inset:0;z-index:60;background:rgba(10,8,6,.9);color:#f1e8d8;overflow:auto;padding:max(16px,env(safe-area-inset-top)) 16px 24px}
#clsPick .in{max-width:980px;margin:0 auto}
#clsPick h2{font-family:var(--f-display,Georgia,serif);font-size:clamp(1.5rem,4vw,2.2rem);margin:6px 0 2px;letter-spacing:.04em}
#clsPick .sub{opacity:.8;font-style:italic;margin:0 0 14px}
#clsPick .tabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
#clsPick .tabs button{background:rgba(40,30,22,.9);border:1px solid #6a5030;color:#f1e8d8;border-radius:20px;padding:8px 14px;font:inherit;cursor:pointer}
#clsPick .tabs button.on{background:#d9874a;color:#1a120c;border-color:#d9874a}
#clsPick .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}
#clsPick .card{display:block;width:100%;text-align:left;background:rgba(30,22,16,.92);border:1px solid #5a4430;border-radius:10px;padding:12px 14px;color:#f1e8d8;font:inherit;cursor:pointer}
#clsPick .card:hover:not(:disabled),#clsPick .card:focus-visible{border-color:#d9874a;background:rgba(60,40,24,.95)}
#clsPick .card:disabled{opacity:.5;cursor:default}
#clsPick .card b{display:block;font-size:1.05rem;margin:2px 0 4px}
#clsPick .card .n{font-size:.8rem;letter-spacing:.08em;color:#e8b06a}
#clsPick .card .w{font-size:.85rem;opacity:.8}
#clsPick .card .ok{float:right;color:#9fd08a}
#clsPick .foot{display:flex;gap:10px;justify-content:flex-end;margin-top:16px}
#clsPick .foot button{background:none;border:1px solid #d9874a;color:#f1e8d8;border-radius:8px;padding:10px 16px;font:inherit;cursor:pointer}
#clsBtn{position:fixed;right:16px;top:calc(300px + env(safe-area-inset-top,0px));z-index:20;background:rgba(22,16,12,.85);border:1px solid #d9874a;color:#f1e8d8;border-radius:10px;padding:8px 12px;font:inherit;cursor:pointer}
#cine .clsT{position:absolute;left:0;right:0;top:calc(11vh + 24px);text-align:center;color:#f1e8d8;text-shadow:0 2px 12px #000;opacity:0;transition:opacity 1s;pointer-events:none}
#cine .clsT.on{opacity:1}
#cine .clsT small{display:block;font-size:.85rem;letter-spacing:.3em;color:#e8b06a;text-transform:uppercase}
#cine .clsT span{display:block;font-family:var(--f-display,Georgia,serif);font-size:clamp(1.5rem,4.5vw,2.6rem)}
#clsFade{position:fixed;inset:0;z-index:57;background:#000;opacity:0;transition:opacity .7s;pointer-events:none}
#clsFade.on{opacity:1}
@media (max-width:700px){#clsBtn{top:auto;bottom:calc(150px + env(safe-area-inset-bottom,0px))}}`;document.head.appendChild(s);}
// ---- selector de lecciones
function clsPick(){if(!CLS.on)return;if(ui!=='play'&&ui!=='clase')return;clsCSS();releasePointer();ui='clase';
  let d=$('clsPick');if(!d){d=document.createElement('div');d.id='clsPick';document.body.appendChild(d);}
  const Z=clsZ(),L=CLS.L.filter(l=>l.cat===CLS.tab);
  const cnt=c=>{const A=CLS.L.filter(l=>l.cat===c);return A.filter(l=>Z.done[l.id]!==undefined).length+'/'+A.length;};
  d.innerHTML='<div class="in"><h2>Clase · '+CLS_EP[MODE]+'</h2><p class="sub">Elige una lección: te llevará a su escenario, con sus personajes. Al final hay unas preguntas y un resumen.</p>'+
    '<div class="tabs">'+CLS_CATS.map(c=>'<button data-c="'+c+'" class="'+(c===CLS.tab?'on':'')+'">'+c+' · '+cnt(c)+'</button>').join('')+'</div>'+
    '<div class="grid">'+L.map((l,i)=>{const here=clsHere(l),dn=Z.done[l.id];
      return '<button class="card" data-i="'+CLS.L.indexOf(l)+'"'+(here?'':' disabled')+'><span class="n">'+l.cat.toUpperCase()+' '+(i+1)+(dn!==undefined?'<span class="ok">✓ '+dn+'</span>':'')+'</span><b>'+l.t+'</b><span class="w">'+
        (here?clsPlaceName(l):(l.ep==='roma'?'En la época de Roma: elígela en la portada':'En la época de Atenas: elígela en la portada'))+'</span></button>';}).join('')+'</div>'+
    '<div class="foot"><button data-x="1">Explorar el escenario</button></div></div>';
  d.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{CLS.tab=b.dataset.c;clsPick();});
  d.querySelectorAll('.card').forEach(b=>b.onclick=()=>{const l=CLS.L[+b.dataset.i];if(l&&clsHere(l))clsStart(l);});
  d.querySelector('[data-x]').onclick=clsPickClose;
  setTimeout(()=>{const b=d.querySelector('.card:not(:disabled)')||d.querySelector('[data-x]');b&&b.focus({preventScroll:true});},40);}
function clsPickClose(){const d=$('clsPick');if(d)d.remove();if(ui==='clase')ui='play';}
// ---- viaje y reparto
function clsFade(on,cb){let f=$('clsFade');if(!f){clsCSS();f=document.createElement('div');f.id='clsFade';document.body.appendChild(f);}
  requestAnimationFrame(()=>f.classList.toggle('on',on));if(cb)setTimeout(cb,750);}
function clsClear(){for(const a of CLS.actors)scene.remove(a.g);CLS.actors=[];}
// sitio del jugador: el de 8 rumbos a 7 m (o 5 m) que esté libre, cerca y a una altura parecida a la del escenario (no en el mar ni bajo una ladera)
function clsSpot(A){const h0=floorAt(A.x,A.z);let best=null,bs=1e9;
  for(const r of [7,5,10])for(let k=0;k<8;k++){const a=k*Math.PI/4,f=findFree(A.x+Math.sin(a)*r,A.z+Math.cos(a)*r,0.6),h=floorAt(f[0],f[1]),d=Math.hypot(f[0]-A.x,f[1]-A.z);
    const sc=Math.abs(h-h0)*2+Math.abs(d-r)*1.5+k*0.01+(h<0.3?50:0)+(h>500?999:0)+(d<3?20:0);if(sc<bs){bs=sc;best=f;}}
  return best||findFree(A.x,A.z+7,0.6);}
function clsSpawn(c,i,n,A){const ux=player.x-A.x,uz=player.z-A.z,ul=Math.hypot(ux,uz)||1,vx=ux/ul,vz=uz/ul,px=-vz,pz=vx;
  const dx=c[3]!==undefined?c[3]:(i-(n-1)/2)*1.9,dz=c[4]!==undefined?c[4]:2.2;
  const f=findFree(A.x+px*dx+vx*dz,A.z+pz*dx+vz*dz,0.6),look=Object.assign({noVary:true},CLS_LOOK[c[2]]||CLS_LOOK.hombre);
  const g=makePerson(look);g.position.set(f[0],floorAt(f[0],f[1]),f[1]);g.rotation.y=Math.atan2(player.x-f[0],player.z-f[1]);scene.add(g);
  const lb=labelSprite(c[0],c[1],true);lb.position.y=2.45;g.add(lb);CLS.actors.push({name:c[0],x:f[0],z:f[1],g});}
function clsStart(l){const A=clsAnchor(l);clsPickClose();if(!A){toast('No encuentro el escenario de esta lección.');return;}
  CLS.cur=l;CLS.ok=0;CLS.n=0;ui='clase';releasePointer();
  clsFade(true,()=>{try{clsClear();
      const f=clsSpot(A);player.x=f[0];player.z=f[1];player.feet=floorAt(f[0],f[1]);player.camY=player.feet+player.eye;player.vy=0;
      player.yaw=Math.atan2(player.x-A.x,player.z-A.z);player.pitch=0;if(MOUNT.riding)dismount();FLY.on=false;
      if(l.h!==undefined){clock.h=l.h;updateSky();}
      const C=l.cast||[];C.forEach((c,i)=>clsSpawn(c,i,C.length,A));}catch(e){CLS.err=String(e&&e.message||e).slice(0,140);}
    setTimeout(()=>{clsFade(false);clsCine(l,A);},1400);});}
// ---- cinemática: tres planos alrededor del escenario, con rótulos (clic, Espacio o Esc para saltar)
function clsShots(l){const s=l.cs||1,C=l.cine||[l.intro];const base=[[-40,34,16,-12,26,11],[25,18,6,55,14,4.5],[12,12,3.6,0,9,2.6]];
  return C.slice(0,3).map((cap,i)=>{const b=base[i]||base[2];return[b[0],b[1]*s,b[2]*s,b[3],b[4]*s,b[5]*s,Math.max(5.5,Math.min(11,cap.length*0.055)),cap];});}
function clsCine(l,A){cineCSS();clsCSS();document.body.classList.add('clsVe');const d=document.createElement('div');d.id='cine';
  d.innerHTML='<div class="clsT"><small>'+l.cat+'</small><span>'+l.t+'</span></div><div class="cap"></div><div class="sk">'+(isTouch?'Toca para saltar':'Clic, Espacio o Esc para saltar')+'</div>';
  document.body.appendChild(d);requestAnimationFrame(()=>{d.classList.add('on');d.querySelector('.clsT').classList.add('on');});
  setTimeout(()=>{const t=d.querySelector('.clsT');if(t)t.classList.remove('on');},3800);
  CLS.cine={l,A,y:floorAt(A.x,A.z),shots:clsShots(l),i:0,t:0,lt:0,d};ui='cine';d.onclick=clsCineEnd;clsCap(CLS.cine.shots[0][7]);}
function clsCap(t){const C=CLS.cine,c=C&&C.d.querySelector('.cap');if(!c)return;c.classList.remove('on');setTimeout(()=>{c.innerHTML=t||'';if(t)c.classList.add('on');},200);}
function clsCineCam(){const C=CLS.cine,now=performance.now(),dt=Math.min(0.1,C.lt?(now-C.lt)/1000:0);C.lt=now;C.t+=dt;
  let S=C.shots[C.i];if(!S){clsCineEnd();return;}
  if(C.t>S[6]){C.i++;C.t=0;S=C.shots[C.i];if(!S){clsCineEnd();return;}clsCap(S[7]);}
  const k=sstep(Math.min(1,C.t/S[6])),a=(S[0]+(S[3]-S[0])*k)*Math.PI/180,r=S[1]+(S[4]-S[1])*k,y=S[2]+(S[5]-S[2])*k;
  const x=C.A.x+Math.sin(a)*r,z=C.A.z+Math.cos(a)*r;camera.position.set(x,Math.max(floorAt(x,z)+1.3,C.y+y),z);camera.lookAt(C.A.x,C.y+1.5,C.A.z+1.5);}
function clsCineEnd(){const C=CLS.cine;if(!C)return;CLS.cine=null;document.body.classList.remove('clsVe');const d=C.d;d.classList.remove('on');setTimeout(()=>d.remove(),500);ui='play';
  setTimeout(()=>clsScene(C.l),350);}
{const f=placeCamera;placeCamera=function(){const r=f.apply(this,arguments);if(CLS.cine){try{clsCineCam();}catch(e){CLS.err=String(e&&e.message||e).slice(0,140);clsCineEnd();}}return r;};}
// ---- la escena: diálogo con preguntas (la cámara de diálogo encuadra al primer personaje)
function clsScene(l){const Ls=[];if(l.intro)Ls.push(['',l.intro]);Ls.push(...(l.sc||[]));const L=Ls;
  ui='dialog';dlg={n:null,story:1,cls:1};releasePointer();$('dialog').hidden=false;
  const a0=CLS.actors[0];if(a0)focus={kind:'clase',x:a0.x,z:a0.z};
  const btn=(txt,fn,k,cls)=>{const b=document.createElement('button');b.className=cls||'';b.innerHTML='<span class="n">'+k+'</span><span>'+txt+'</span>';b.onclick=fn;$('dOpts').appendChild(b);return b;};
  const say=(who,txt)=>{$('dGlyph').textContent=who?who.charAt(0):'§';setName(who||'Narración',!!who);$('dTitle').textContent=l.cat+' · '+l.t;$('dBody').innerHTML='<p>'+txt+'</p>';
    const a=who&&CLS.actors.find(q=>q.name===who);if(a){focus={kind:'clase',x:a.x,z:a.z};}};
  const step=()=>{$('dOpts').innerHTML='';const x=L.shift();
    if(x===undefined){clsEnd(l);return;}
    if(Array.isArray(x)){say(x[0],x[1]);const b=btn(L.length?'Seguir':'Terminar',step,1);setTimeout(()=>b.focus({preventScroll:true}),30);return;}
    if(x.choose){say(x.who||'',x.txt||'¿Qué contestas?');x.choose.forEach((c,i)=>btn(c[0],()=>{L.unshift(...(c[1]||[]));step();},i+1,'quiz'));return;}
    if(x.ask){say(x.who||'',x.ask);CLS.n++;let first=true;const opts=x.a.map((t,i)=>[t,i===0]).sort(()=>Math.random()-0.5);
      opts.forEach((o,i)=>btn(o[0],()=>{if(o[1]){if(first)CLS.ok++;try{sfxCoin();}catch(e){}L.unshift([x.who||'',x.ok]);step();}else{first=false;$('dBody').innerHTML='<p>'+x.ask+'</p><p class="sub">'+x.ko+'</p>';}},i+1,'quiz'));return;}
    step();};
  step();}
function clsEnd(l){const Z=clsZ(),sc=CLS.ok+'/'+CLS.n;Z.done[l.id]=sc;save();
  ui='dialog';dlg={n:null,story:1,cls:1};$('dialog').hidden=false;$('dGlyph').textContent='✓';setName('Lección completada · '+l.cat);$('dTitle').textContent=l.t;
  $('dBody').innerHTML='<div class="curio"><span class="label">Lo que has aprendido</span><p>'+l.learn+'</p></div>'+
    (CLS.n?'<p class="sub">Preguntas acertadas a la primera: '+sc+'.</p>':'')+(l.src?'<p class="sub">Fuentes: '+l.src+'</p>':'');
  const o=$('dOpts');o.innerHTML='';const mk=(t,fn,k)=>{const b=document.createElement('button');b.innerHTML='<span class="n">'+k+'</span><span>'+t+'</span>';b.onclick=fn;o.appendChild(b);return b;};
  const b=mk('Elegir otra lección',()=>{closeDialog();clsPick();},1);mk('Quedarme a explorar el escenario',()=>{closeDialog();toast('Cuando quieras otra lección, pulsa <b>Lecciones</b>.');},2);
  try{sfxCoin();}catch(e){}setTimeout(()=>b.focus({preventScroll:true}),30);}
// ---- teclas: en el selector y en la cinemática no se mueve nadie
tecla('clase',90,'keydown',e=>{if(!CLS.on)return;
  if(ui==='clase'){if(e.code==='Escape'&&$('clsPick'))clsPickClose();e.stopImmediatePropagation();return;}
  if(ui==='cine'&&CLS.cine){if(e.code==='Escape'||e.code==='Space'||e.code==='Enter'){e.preventDefault();clsCineEnd();}e.stopImmediatePropagation();return;}
  if(ui==='play'&&e.code==='KeyL'&&!e.repeat&&!(typeof BOAT!=='undefined'&&BOAT.sea)&&!(e.target&&e.target.tagName==='INPUT')){e.preventDefault();e.stopImmediatePropagation();clsPick();}},true);
// ---- entrar en el modo Clase
function clsBtnTick(){const b=$('clsBtn');if(b)b.hidden=!(CLS.on&&ui==='play');}
function startClase(){CLS.on=true;
  if(!/-clase$/.test(SAVE_KEY)){const pj0=pjz();SAVE_KEY+='-clase';loadState();if(!pjz()&&pj0)state.pj=JSON.parse(JSON.stringify(pj0));}
  clsZ();state.steps._off=1;state.tut=1;try{const z=obz();z.done=1;}catch(e){}
  try{VUELO.seen=true;}catch(e){}
  try{npcObjs.forEach(n=>{n.mk.visible=false;});}catch(e){}
  clsCSS();if(!$('clsBtn')){const b=document.createElement('button');b.id='clsBtn';b.textContent='📜 Lecciones (L)';b.hidden=true;b.onclick=()=>clsPick();document.body.appendChild(b);}
  slowTick(clsBtnTick,300,'clase: botón');
  startGame();
  const t0=performance.now(),w=setInterval(()=>{if(ui==='play'&&pjz()&&performance.now()-t0>1500){clearInterval(w);clsPick();}else if(performance.now()-t0>180000)clearInterval(w);},400);}
// botón en la pantalla de inicio (además del de la portada, en 147)
try{const gs=$('goStory');if(gs&&!$('goClase')){const b=gs.cloneNode(true);b.id='goClase';b.textContent='Clase';b.title='Lecciones sueltas para el aula';b.onclick=startClase;gs.after(b);
  const sync=setInterval(()=>{const g=$('go');if(!g)return;b.disabled=g.disabled;if(!g.disabled)clearInterval(sync);},500);}}catch(e){}
function clsReport(){const n={atenas:0,roma:0,tebas:0};for(const l of CLS.L)n[l.ep]++;return 'Modo Clase: '+CLS.L.length+' lecciones ('+n.atenas+' en Atenas, '+n.roma+' en Roma)'+(CLS.err?' · ERROR '+CLS.err:'');}
