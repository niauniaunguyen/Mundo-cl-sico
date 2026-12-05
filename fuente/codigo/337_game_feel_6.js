// ============================================================ GAME FEEL 6 (5/12): moverse, que el mundo responda, recompensas, sonido y cámara, gestos
// Ya existían (no se repiten): salto con margen al salir de un borde y salto pedido antes de tocar suelo (042/043), vasijas y cestos que
// se tambalean al rozarlos (128), cámara lenta y rótulo en los momentos importantes (226), sello dorado al cumplir algo (128),
// el agua que frena y salpica al entrar (052/128). Aquí se añade lo demás:
// F1 impulso al saltar: polvo, soplo y margen de borde algo mayor (150 ms).   F2 arrancar a correr levanta polvo; frenar en seco derrapa.
// F3 bordes que ayudan: si en el aire te quedas a menos de medio metro de un borde, te agarras y subes.
// F4 escalones: cada peldaño suena a piedra y la cámara lo marca; cuesta abajo se va un poco más deprisa.
// F5 en el agua, chapoteo a cada paso; al salir, gotas un rato.
// F7 si corres entre la gente y rozas a alguien: «¡Eh!» (en Roma, «¡Cave!», ¡cuidado!), se aparta y frenas un poco.
// F9 correr levanta polvo en la tierra y la arena, y hojas secas en otoño.
// F10 gestos (tecla , o botón 🙋): saludar (la gente de alrededor contesta: khaîre / salve), sentarse en el suelo (la cámara baja; te
//     levantas al moverte), las tabas y hacer saltar un óstrakon en el agua (F20).
// F13 «Buen día»: cada cosa con sentido que haces (aprender, conocer a alguien, descubrir, ganar virtud) suma; al llegar a 5, 10, 20…
//     suena y se nota. F15 al amanecer, el resumen del día anterior.
// F14 hallazgos del naturalista con un segundo de suspense: la carta se da la vuelta (más vistosa si completa su grupo).
// F16 música que acompaña: un pulso de tímpano (el pandero de las fiestas) cuando corres o galopas un rato; se va al parar.
// F17 eco: los interiores, las grutas y los santuarios suenan con su reverberación (sintetizada).
// F18 cámara en tercera persona que se adelanta en los giros, y, la primera vez que descubres un lugar, una mirada breve hacia él.
// F19 vibración (móvil y mando) al saltar, aterrizar fuerte, agarrarte, ganar monedas, en los momentos y en los gestos.
// F20 gestos con habilidad: TABAS (astrágalos: cuatro huesos con caras de 1, 3, 4 y 6; la mejor tirada, todas distintas, se llamaba
//     «Afrodita» en Grecia y «Venus» en Roma; la peor, el «perro», canis; Pólux, Onomástico IX 99-100; Suetonio, Augusto 71) y
//     ÓSTRAKON QUE SALTA sobre el agua (epostrakismós, Pólux IX 119; los niños de Ostia en Minucio Félix, Octavio 3). En el juego no
//     se apuesta (en la Antigüedad se apostaba a las tabas, y Augusto lo hacía en familia).
// Todo respeta el movimiento reducido (K): sin sacudidas ni giros de cámara.
const GF6={sp:0,spT:0,runT:0,stopT:0,lastFeet:null,lastX:0,lastZ:0,slope:0,stairT:0,dustT:0,splT:0,drip:0,mantle:null,bumpT:0,sit:null,menu:null,frame:null,lead:0,yawP:null,
  drum:{k:0,next:0},rev:null,revK:'',day:null,snap:null,lastAdd:0,find:null};
function gf6Buzz(ms,strong){try{if(ACC.haptic!==false&&navigator.vibrate&&matchMedia('(pointer:coarse)').matches)navigator.vibrate(ms);}catch(e){}
  try{const gp=navigator.getGamepads&&[...navigator.getGamepads()].find(g=>g&&g.vibrationActuator);if(gp)gp.vibrationActuator.playEffect('dual-rumble',{duration:Array.isArray(ms)?ms.reduce((a,b)=>a+b,0):ms,strongMagnitude:strong||0.2,weakMagnitude:0.5});}catch(e){}}
function gf6Foot(){return ui==='play'&&!MOUNT.riding&&!FLY.on&&!BOAT.on&&!(typeof INT2!=='undefined'&&INT2.busy);}
function gf6Dust(n,col,spread,back){const P=player,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);for(let i=0;i<n;i++)pfx(P.x-fx*(back||0)+(Math.random()-0.5)*spread,P.feet+0.08,P.z-fz*(back||0)+(Math.random()-0.5)*spread,{col,life:0.7+Math.random()*0.4,s:0.25,grow:2.2,a:0.4,vy:0.5+Math.random()*0.4,vx:(Math.random()-0.5)*0.8,vz:(Math.random()-0.5)*0.8});}
function gf6SurfCol(){const s=gfSurface();return s==='sand'?'#e0cfa0':s==='earth'?'#b8a582':s==='grass'?'#a8a070':s==='water'?'#e8f0f0':'#c8bca8';}
// ---- F1 salto: margen algo mayor e impulso visible
{const f=jump;jump=function(){const P=player,nw=performance.now();if(!P.grounded&&!(P.jumps>0)&&nw-(P.lastG||0)<150&&nw-(P.lastG||0)>=120)P.lastG=nw-110;const v0=P.vy;const r=f.apply(this,arguments);
  try{if(P.vy>v0+2&&gf6Foot()){gf6Dust(4,gf6SurfCol(),0.5);if(aOK())gfNoise(AUD.ctx.currentTime,'highpass',900,0.7,0.05,0.005,0.12);gf6Buzz(8,0.05);GF6.sit&&gf6Stand();}}catch(e){}return r;};}
{const f=gfLand;gfLand=function(v){const r=f.apply(this,arguments);try{if(v>8){gf6Buzz(28,0.6);if(gf6Foot())gf6Dust(6,gf6SurfCol(),0.8);}}catch(e){}return r;};}
// ---- F4 cuesta abajo, un poco más deprisa; subiendo peldaños, un poco más despacio
{const f=v2Spd;v2Spd=function(){let k=f.apply(this,arguments);try{if(gf6Foot()){if(GF6.slope<-0.12)k*=1.07;if(performance.now()-GF6.stairT<350)k*=0.95;}}catch(e){}return k;};}
// ---- el tick
gfHook('337-feel',function(dt){if(!state||!dt)return;const P=player,now=performance.now(),red=GF.reduced;const sp=Math.hypot(GF.vx,GF.vz),foot=gf6Foot();
  // pendiente y peldaños (con el suelo bajo los pies)
  const hd=Math.hypot(P.x-GF6.lastX,P.z-GF6.lastZ);if(GF6.lastFeet!==null&&P.grounded&&foot&&hd>0.005&&hd<1){const dy=P.feet-GF6.lastFeet;GF6.slope+=(dy/hd-GF6.slope)*Math.min(1,dt*6);
    if(dy>0.09&&dy<0.5&&now-GF6.stairT>170){GF6.stairT=now;try{sfxStep(true);}catch(e){}if(!red)GF.dipV=Math.max(GF.dipV,0.018);}}
  GF6.lastFeet=P.feet;GF6.lastX=P.x;GF6.lastZ=P.z;
  // F2 arrancar y frenar
  if(foot&&P.grounded){if(sp>8&&GF6.sp<=6.5&&keys.run){gf6Dust(5,gf6SurfCol(),0.6,0.4);if(aOK())gfNoise(AUD.ctx.currentTime,'lowpass',700,0.8,0.08,0.005,0.15);}
    if(sp>8.5)GF6.runT=now;if(sp<3&&now-GF6.runT<260&&now-GF6.stopT>900){GF6.stopT=now;try{sfxSkid();}catch(e){}gf6Dust(6,gf6SurfCol(),0.7,-0.6);if(!red)GF.dipV=Math.max(GF.dipV,0.05);gf6Buzz(15,0.3);}}
  GF6.sp=sp;
  // F9 polvo y hojas al correr
  if(foot&&P.grounded&&sp>7&&(GF6.dustT-=dt)<=0){GF6.dustT=0.13;const s=gfSurface();let oto=false;try{oto=calNow().season.id==='oto';}catch(e){}
    if(s==='earth'||s==='sand')gf6Dust(1,gf6SurfCol(),0.4,0.3);if(oto&&(s==='grass'||s==='earth')&&Math.random()<0.5)pfx(P.x+(Math.random()-0.5)*0.6,P.feet+0.15,P.z+(Math.random()-0.5)*0.6,{col:Math.random()<0.5?'#a8742a':'#c89a3a',life:1.4,s:0.12,grow:0.2,a:0.9,vy:1.2,g:-2,vx:(Math.random()-0.5)*1.5,vz:(Math.random()-0.5)*1.5});}
  // F5 agua: chapoteo por paso; gotas al salir
  const wet=typeof GF5!=='undefined'&&GF5.wet;if(wet){GF6.drip=3;if(sp>1&&(GF6.splT-=dt)<=0){GF6.splT=keys.run?0.3:0.45;if(aOK())gfNoise(AUD.ctx.currentTime,'lowpass',900+Math.random()*300,1,0.07,0.01,0.16);pfx(P.x,P.feet+0.1,P.z,{col:'#eef6f6',life:0.6,s:0.3,grow:1.8,a:0.5,vy:0.8});}}
  else if(GF6.drip>0){GF6.drip-=dt;if(Math.random()<dt*5)pfx(P.x+(Math.random()-0.5)*0.3,P.feet+0.9,P.z+(Math.random()-0.5)*0.3,{col:'#d8eef4',life:0.5,s:0.05,grow:0,a:0.8,vy:-0.5,g:-9});}
  // F3 bordes que ayudan
  if(GF6.mantle){const M=GF6.mantle;M.t+=dt/0.2;const k=Math.min(1,M.t),e=k*k*(3-2*k);P.x=M.x0+(M.x1-M.x0)*e;P.z=M.z0+(M.z1-M.z0)*e;P.feet=M.y0+(M.y1-M.y0)*Math.min(1,e*1.4);P.vy=0;if(k>=1){GF6.mantle=null;P.grounded=true;P.lastG=now;}}
  else if(foot&&!P.grounded&&P.vy<1.5&&(keys.w||joy.y<-0.3)){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),x=P.x+fx*0.55,z=P.z+fz*0.55,hN=floorAt(x,z),d=hN-P.feet;
    if(d>0.05&&d<0.5&&isFree(x,z,0.3)){GF6.mantle={t:0,x0:P.x,z0:P.z,y0:P.feet,x1:P.x+fx*0.7,z1:P.z+fz*0.7,y1:hN};try{sfxRustle();}catch(e){}gf6Buzz(14,0.25);if(!red)GF.dipV=Math.max(GF.dipV,0.03);}}
  // F7 rozar a alguien corriendo
  if(foot&&sp>7&&now-GF6.bumpT>2500&&typeof walkers!=='undefined'){for(const w of walkers){const g=w.g;if(!g||!g.visible||w.home)continue;const d=Math.hypot(g.position.x-P.x,g.position.z-P.z);if(d>0.95)continue;if(w.bumpT&&now-w.bumpT<20000)continue;
    w.bumpT=now;GF6.bumpT=now;const L=MODE==='roma'?['¡Eh, cuidado!','¡Cave!','¡Mira por dónde vas!']:['¡Eh, cuidado!','¡Mira por dónde vas!','¡Ay, mi cesta!'];
    try{const s=labelSprite(L[Math.floor(Math.random()*L.length)],'',false);s.position.set(g.position.x,g.position.y+2.5,g.position.z);scene.add(s);setTimeout(()=>{scene.remove(s);},1400);}catch(e){}
    g.rotation.y=Math.atan2(P.x-g.position.x,P.z-g.position.z);g.position.x+=(g.position.x-P.x)/(d||1)*0.35;g.position.z+=(g.position.z-P.z)/(d||1)*0.35;if(w.x!==undefined){w.x=g.position.x;w.z=g.position.z;}if(w.wait!==undefined)w.wait=Math.max(w.wait,1.2);
    GF.vx*=0.6;GF.vz*=0.6;if(!red)GF.dipV=Math.max(GF.dipV,0.035);if(aOK())gfNoise(AUD.ctx.currentTime,'lowpass',300,0.8,0.12,0.004,0.12);gf6Buzz(18,0.4);break;}}
  // F10 sentado: te levantas al moverte
  if(GF6.sit&&(keys.w||keys.a||keys.s||keys.d||Math.hypot(joy.x,joy.y)>0.3||ui!=='play'&&ui!=='dialog'))gf6Stand();
  // F16 pulso de tímpano
  gf6Drum(dt,sp);});
// ---- F10/F20 gestos
function gf6Menu(){if(ui!=='play')return;try{releasePointer();}catch(e){}let m=$('gf6Menu');if(m){m.remove();GF6.menu=null;return;}m=document.createElement('div');m.id='gf6Menu';
  const near=gf6WaterAhead();const L=[['🙋','Saludar',gf6Wave],[GF6.sit?'🧍':'🪑',GF6.sit?'Levantarse':'Sentarse',()=>GF6.sit?gf6Stand():gf6Sit()],['🦴','Tirar las tabas',gf6Tabas],['🫗',near?'Hacer saltar un óstrakon':'Hacer saltar un óstrakon (acércate al agua)',near?gf6Skim:null]];
  m.innerHTML='<b>Gestos</b>'+L.map((l,i)=>'<button type="button" data-i="'+i+'"'+(l[2]?'':' disabled')+'><span class="n">'+(i+1)+'</span>'+l[0]+' '+l[1]+'</button>').join('')+'<small>tecla , para cerrar</small>';
  m.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();const l=L[+b.dataset.i];m.remove();GF6.menu=null;if(l[2])l[2]();});document.body.appendChild(m);GF6.menu=L;}
(function(){const st=document.createElement('style');st.textContent=
 '#gf6Menu{position:fixed;left:50%;bottom:110px;transform:translateX(-50%);z-index:40;background:rgba(26,18,12,.94);border:1px solid #d9874a;border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:4px;min-width:260px;color:#f1e8d8;font:inherit}'+
 '#gf6Menu button{text-align:left;background:rgba(255,255,255,.04);border:1px solid rgba(217,135,74,.3);border-radius:8px;color:inherit;padding:6px 10px;font:inherit;cursor:pointer}#gf6Menu button:disabled{opacity:.45;cursor:default}#gf6Menu .n{opacity:.6;margin-right:8px}#gf6Menu small{opacity:.6;text-align:center}'+
 '#gf6Btn{position:fixed;right:14px;bottom:170px;z-index:30;width:44px;height:44px;border-radius:50%;border:1px solid #d9874a;background:rgba(26,18,12,.85);font-size:20px;cursor:pointer;display:none}#gf6Btn.on{display:block}'+
 '#gf6Day{position:fixed;left:16px;top:176px;z-index:20;padding:3px 10px;border-radius:12px;background:rgba(26,18,12,.8);border:1px solid rgba(217,135,74,.4);color:#f0d8a8;font-size:.85rem;pointer-events:none;transition:transform .2s}#gf6Day.pop{transform:scale(1.25)}'+
 '.gf6Card{position:fixed;left:50%;top:44%;transform:translate(-50%,-50%);z-index:55;background:#24190f;border:2px solid #d9874a;border-radius:14px;padding:18px 22px;color:#f1e8d8;text-align:center;min-width:260px;max-width:90vw;box-shadow:0 10px 40px rgba(0,0,0,.6);animation:gf6In .35s ease-out}'+
 '@keyframes gf6In{from{opacity:0;transform:translate(-50%,-44%) scale(.9)}}.gf6Flip{font-size:64px;display:inline-block;animation:gf6Flip .9s ease-in-out}@keyframes gf6Flip{0%{transform:rotateY(0)}50%{transform:rotateY(90deg)}100%{transform:rotateY(360deg)}}'+
 '.gf6Bones{font-size:30px;letter-spacing:10px;margin:8px 0}.gf6Bones span{display:inline-block;width:44px;height:44px;line-height:44px;border-radius:10px;background:#e8dcc4;color:#3a2a18;font-weight:bold;font-size:22px;letter-spacing:0;margin:0 3px}.gf6Bones span.roll{animation:gf6Roll .12s linear infinite}@keyframes gf6Roll{to{transform:rotate(360deg)}}'+
 '.gf6Meter{position:relative;height:16px;border-radius:8px;background:linear-gradient(90deg,#6a4a30,#e8a66a 40%,#fff2c0 50%,#e8a66a 60%,#6a4a30);margin:12px 0}.gf6Meter i{position:absolute;top:-4px;width:4px;height:24px;background:#fff;border-radius:2px;box-shadow:0 0 6px #fff}';document.head.appendChild(st);
 const b=document.createElement('button');b.id='gf6Btn';b.type='button';b.textContent='🙋';b.title='Gestos (tecla ,)';b.setAttribute('aria-label','Gestos');b.onclick=e=>{e.stopPropagation();gf6Menu();};if(typeof isTouch!=='undefined'&&isTouch)b.classList.add('on');document.body.appendChild(b);})();
addEventListener('keydown',e=>{if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))return;
  if(GF6.menu&&$('gf6Menu')){const m=/^Digit([1-4])$/.exec(e.code);if(m){e.preventDefault();e.stopPropagation();const b=$('gf6Menu').querySelectorAll('button')[+m[1]-1];if(b&&!b.disabled)b.click();return;}if(e.code==='Escape'||e.code==='Comma'){e.preventDefault();e.stopPropagation();$('gf6Menu').remove();GF6.menu=null;return;}}
  if(e.code==='Comma'&&!e.repeat&&ui==='play'){e.preventDefault();gf6Menu();}},true);
function gf6Wave(){const w=AVATAR.walk;try{if(w&&AVATAR.view3){armUp(w,null,-2.6);setTimeout(()=>armUp(w,null,0),1300);}}catch(e){}gf6Buzz(10);
  const P=player;let n=0;for(const q of (typeof walkers!=='undefined'?walkers:[])){const g=q.g;if(!g||!g.visible||q.home)continue;const d=Math.hypot(g.position.x-P.x,g.position.z-P.z);if(d>13||Math.random()<0.35||n>=5)continue;n++;
    setTimeout(()=>{try{g.rotation.y=Math.atan2(P.x-g.position.x,P.z-g.position.z);armUp(g,null,-2.5);const s=labelSprite(v2Greet(),'',false);s.position.set(g.position.x,g.position.y+2.5,g.position.z);scene.add(s);if(q.wait!==undefined)q.wait=Math.max(q.wait,1.6);
      setTimeout(()=>{armUp(g,null,0);scene.remove(s);},1600);}catch(e){}},250+Math.random()*700);}
  toast(n?(MODE==='roma'?'Saludas con la mano en alto. «¡Salve!», te contestan.':'Saludas con la mano en alto. «¡Khaîre!», te contestan.'):'Saludas… pero no hay nadie cerca que te vea.');}
function gf6Sit(){if(GF6.sit||Math.abs(player.feet-floorAt(player.x,player.z))>0.3)return;GF6.sit={eye:player.eye};player.eye=Math.max(0.8,player.eye*0.58);GF.vx=GF.vz=0;try{if(AVATAR.walk)personPose(AVATAR.walk,'ground');}catch(e){}
  if(aOK())gfNoise(AUD.ctx.currentTime,'lowpass',400,0.8,0.08,0.01,0.2);toast('Te sientas a mirar pasar la vida. Muévete para levantarte.');}
function gf6Stand(){if(!GF6.sit)return;player.eye=GF6.sit.eye;GF6.sit=null;try{if(AVATAR.walk)personPose(AVATAR.walk,'stand');}catch(e){}}
// tabas: caras 1 (cóncava estrecha), 3 y 4 (anchas: las que más salen) y 6 (convexa estrecha)
function gf6Tabas(){try{releasePointer();}catch(e){}const ro=MODE==='roma';const face=()=>{const r=Math.random();return r<0.1?1:r<0.5?3:r<0.9?4:6;};let c=document.querySelector('.gf6Card');if(c)c.remove();c=document.createElement('div');c.className='gf6Card';
  c.innerHTML='<b>'+(ro?'Los tali':'Los astrágalos')+'</b><div class="gf6Bones">'+'<span class="roll">?</span>'.repeat(4)+'</div><p class="r" style="min-height:2.6em;margin:4px 0"></p><button type="button" class="again">Otra vez</button> <button type="button" class="x">Cerrar</button>';
  document.body.appendChild(c);const ui0=ui;ui='edu';const close=()=>{c.remove();if(ui==='edu')ui=ui0==='play'?'play':ui0;};c.querySelector('.x').onclick=close;c.querySelector('.again').onclick=()=>{close();gf6Tabas();};
  const S=[...c.querySelectorAll('.gf6Bones span')],R=S.map(face);S.forEach((s,i)=>setTimeout(()=>{s.classList.remove('roll');s.textContent=R[i];if(aOK())gfNoise(AUD.ctx.currentTime,'bandpass',1800+i*200,5,0.1,0.002,0.05);},500+i*180));
  setTimeout(()=>{const uniq=new Set(R).size,sum=R.reduce((a,b)=>a+b,0),ones=R.every(v=>v===1);let t;
    if(uniq===4){t='<b>¡'+(ro?'Venus':'Afrodita')+'!</b> Las cuatro caras distintas: la mejor tirada.';try{sfxLyre(392,[0,4,7,12],0.06,0.18);}catch(e){}gf6Buzz([20,40,20],0.5);gf6DayAdd('tabas');}
    else if(ones){t='<b>'+(ro?'Canis':'El perro (kýon)')+'</b>: todo unos, la peor tirada.';}
    else t='Suman '+sum+'. '+(uniq===3?'Casi: tres caras distintas.':'Nada especial.');
    c.querySelector('.r').innerHTML=t+'<br><span style="opacity:.7;font-size:.85em">'+(ro?'Augusto jugaba a los tali en las fiestas con su familia (Suetonio, Augusto 71).':'Caras: 1 (la del «perro»), 3, 4 y 6 (Pólux, Onomástico IX 99-100).')+'</span>';},500+4*180+150);}
// óstrakon: un pedazo de vasija plano que salta sobre el agua
function gf6WaterAhead(){const P=player,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);for(let d=2;d<=9;d+=1){const x=P.x+fx*d,z=P.z+fz*d;try{const w=riverWater(x,z);if(w!==null&&w-terrainH(x,z)>0.25)return {x,z,y:w,d};}catch(e){}
    try{if(SEA&&SEA.visible&&terrainH(x,z)<SEA.position.y-0.3)return {x,z,y:SEA.position.y,d};}catch(e){}}return null;}
function gf6Skim(){try{releasePointer();}catch(e){}const W=gf6WaterAhead();if(!W){toast('Aquí no hay agua delante.');return;}const ro=MODE==='roma';let c=document.querySelector('.gf6Card');if(c)c.remove();c=document.createElement('div');c.className='gf6Card';
  c.innerHTML='<b>'+(ro?'Una testa que salta':'Epostrakismós')+'</b><p style="margin:6px 0;opacity:.85">Pulsa Espacio o haz clic cuando la marca esté en el centro.</p><div class="gf6Meter"><i></i></div><p class="r" style="min-height:2.4em;margin:4px 0"></p>';
  document.body.appendChild(c);const ui0=ui;ui='edu';const I=c.querySelector('i');let x=0,v=1.35,live=true,raf;const t0=performance.now();
  const loop=()=>{if(!live)return;const t=(performance.now()-t0)/1000;x=(Math.sin(t*v*Math.PI)+1)/2;I.style.left='calc('+(x*100).toFixed(1)+'% - 2px)';raf=requestAnimationFrame(loop);};loop();
  const end=()=>{c.remove();removeEventListener('keydown',key,true);if(ui==='edu')ui=ui0==='play'?'play':ui0;};
  const shoot=()=>{if(!live)return;live=false;cancelAnimationFrame(raf);const acc=1-Math.abs(x-0.5)*2,n=Math.max(0,Math.round(acc*acc*9-0.5));const P=player,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);
    for(let i=0;i<=n;i++){const d=W.d+i*(1.6-i*0.07);setTimeout(()=>{const px=P.x+fx*d,pz=P.z+fz*d;try{pfx(px,W.y+0.08,pz,{col:'#f4fafa',life:0.9,s:0.25,grow:2.4,a:0.6});mark(px,pz,0,'ripple',W.y+0.03);}catch(e){}
      if(aOK())gfNoise(AUD.ctx.currentTime,'bandpass',2400-i*120,3,0.07,0.002,0.05);gf6Buzz(6,0.1);},250+i*(260-i*12));}
    const z=gf6z(),d=state.day||1;if(z.skD!==d){z.skD=d;z.skB=0;}const rec=n>z.skB;z.skB=Math.max(z.skB,n);z.skBest=Math.max(z.skBest||0,n);save();if(n>=5)gf6DayAdd('óstrakon');
    c.querySelector('.r').innerHTML=(n?'¡'+n+(n===1?' salto':' saltos')+'!':'Se hunde a la primera. ¡Plof!')+(rec&&n?' Tu mejor marca de hoy.':'')+'<br><span style="opacity:.7;font-size:.85em">'+(ro?'Los niños de Ostia jugaban a ver quién hacía saltar más lejos una testa por el agua (Minucio Félix, Octavio 3).':'Los niños griegos lo llamaban epostrakismós (Pólux, Onomástico IX 119).')+' Récord: '+z.skBest+'.</span>';
    setTimeout(end,3200);};
  const key=e=>{if(e.code==='Space'||e.code==='Enter'||e.code==='KeyE'){e.preventDefault();e.stopPropagation();shoot();}else if(e.code==='Escape'){e.preventDefault();e.stopPropagation();live=false;end();}};addEventListener('keydown',key,true);c.onclick=shoot;}
function gf6z(){if(!state.gf6||typeof state.gf6!=='object')state.gf6={d:0,n:0,best:0,skB:0,skD:0,skBest:0};return state.gf6;}
// ---- F13 «Buen día»
function gf6DayAdd(why){if(!state)return;const z=gf6z(),d=state.day||1,now=performance.now();if(z.d!==d){z.d=d;z.n=0;}if(now-GF6.lastAdd<1500)return;GF6.lastAdd=now;z.n++;z.best=Math.max(z.best||0,z.n);
  let e=$('gf6Day');if(!e){e=document.createElement('div');e.id='gf6Day';document.body.appendChild(e);}e.textContent='☀ Buen día ×'+z.n;e.title='Cosas con sentido que has hecho hoy';e.classList.add('pop');setTimeout(()=>e.classList.remove('pop'),220);
  const mile=[5,10,20,30,50].includes(z.n);if(aOK())try{const c=AUD.ctx,t=c.currentTime,o=c.createOscillator();o.type='triangle';o.frequency.value=440*Math.pow(2,Math.min(z.n,24)/12);o.connect(envGain(t,mile?0.05:0.02,0.005,0.25));o.start(t);o.stop(t+0.3);}catch(x){}
  if(mile){try{sfxLyre(330,[0,4,7,12],0.06,0.16);}catch(x){}try{gfFloat('☀ ¡Buen día! ×'+z.n,'#f0d890');}catch(x){}gf6Buzz([15,30,15],0.4);}}
{const f=qAdd;qAdd=function(k,n){const r=f.apply(this,arguments);try{if((n||0)>0)gf6DayAdd(k);}catch(e){}return r;};}
{const f=rwDiscover;rwDiscover=function(name){const r=f.apply(this,arguments);try{gf6DayAdd('lugar');gf6FrameAt(name);}catch(e){}return r;};}
{const f=momento;momento=function(){const r=f.apply(this,arguments);try{gf6Buzz([20,40,20],0.6);}catch(e){}return r;};}
{const f=sfxCoin;sfxCoin=function(){const r=f.apply(this,arguments);gf6Buzz(6,0.1);return r;};}
// ---- F15 resumen del día al amanecer
function gf6Snap(){if(!state)return null;let nat=0;try{nat=Object.keys(natuz()).length;}catch(e){}return {d:state.day||1,ob:state.obols||0,le:(state.lessons||[]).length,met:Object.keys(state.seen||{}).filter(k=>k.startsWith('m:')).length,pl:(state.places||[]).length,nat};}
slowTick(()=>{if(state&&!GF6.snap)GF6.snap=gf6Snap();},2000,'gf6-snap');
{const f=newDay;newDay=function(){const before=GF6.snap,z=state?gf6z():null,n=z&&z.d===(state.day||1)?z.n:0;const r=f.apply(this,arguments);try{const now=gf6Snap();GF6.snap=now;if(before&&now)gf6DayCard(before,now,n);}catch(e){}return r;};}
function gf6DayCard(a,b,n){const L=[],dl=(k,txt)=>{const v=b[k]-a[k];if(v>0)L.push(txt.replace('#',v));};
  dl('le','# '+(b.le-a.le>1?'lecciones':'lección')+' aprendida'+(b.le-a.le>1?'s':''));dl('met','# persona'+(b.met-a.met>1?'s':'')+' conocida'+(b.met-a.met>1?'s':''));dl('pl','# lugar'+(b.pl-a.pl>1?'es':'')+' descubierto'+(b.pl-a.pl>1?'s':''));dl('nat','# hallazgo'+(b.nat-a.nat>1?'s':'')+' del naturalista');
  const dob=b.ob-a.ob;if(dob)L.push((dob>0?'+':'')+dob+(MODE==='roma'?' sestercios':' óbolos'));if(n)L.push('☀ Buen día ×'+n);if(!L.length)return;
  const show=()=>{if(ui!=='play'){setTimeout(show,1500);return;}const c=document.createElement('div');c.className='gf6Card';c.style.top='30%';c.innerHTML='<b>Ayer, día '+a.d+'</b><p style="margin:8px 0 0;line-height:1.7">'+L.join('<br>')+'</p>';c.onclick=()=>c.remove();document.body.appendChild(c);
    try{sfxLyre(262,[0,7,12],0.04,0.35);}catch(e){}setTimeout(()=>{c.style.transition='opacity .6s';c.style.opacity='0';setTimeout(()=>c.remove(),700);},6500);};setTimeout(show,1800);}
// ---- F14 hallazgos con suspense
{const f=natNote;natNote=function(id,name){const r=f.apply(this,arguments);try{if(r!==false){let it=null,L=[];try{L=natAll();it=L.find(q=>q.id===id);}catch(e){}const cat=it&&it.cat,left=cat?L.filter(q=>q.cat===cat&&!q.got).length:1;
  const c=document.createElement('div');c.className='gf6Card';c.innerHTML='<div class="gf6Flip">❔</div><p class="t" style="margin:6px 0 0;opacity:0;transition:opacity .3s"></p>';document.body.appendChild(c);
  setTimeout(()=>{c.querySelector('.gf6Flip').textContent=(it&&it.ic)||'🌿';const t=c.querySelector('.t');t.innerHTML='<b>'+(name||(it&&it.n)||'Hallazgo')+'</b><br><span style="opacity:.75">'+(left===0?'¡Has completado: '+cat+'!':cat?cat+' · faltan '+left:'')+'</span>';t.style.opacity='1';
    try{if(left===0)sfxLyre(392,[0,4,7,12,16],0.06,0.15);else sfxChime();}catch(e){}gf6Buzz(left===0?[20,40,20]:12,left===0?0.6:0.2);gf6DayAdd('naturalista');},450);
  setTimeout(()=>{c.style.transition='opacity .5s';c.style.opacity='0';setTimeout(()=>c.remove(),600);},2600);}}catch(e){}return r;};}
// ---- F16 pulso de tímpano
function gf6Drum(dt,sp){const D=GF6.drum,run=(MOUNT.riding&&(MOUNT.v||0)>6)||(gf6Foot()&&sp>8.5);let musOff=false;try{musOff=!!state.musOff;}catch(e){}
  D.k+=((run&&!musOff?1:0)-D.k)*Math.min(1,dt*(run?0.6:1.8));if(D.k<0.05||!aOK())return;const c=AUD.ctx,t=c.currentTime;if(t<D.next)return;const beat=MOUNT.riding?0.42:0.5;D.next=t+beat;D.i=(D.i||0)+1;
  const acc=D.i%4===1,o=c.createOscillator();o.type='sine';o.frequency.setValueAtTime(acc?110:90,t);o.frequency.exponentialRampToValueAtTime(52,t+0.18);o.connect(envGain(t,(acc?0.11:0.06)*D.k,0.004,0.22));o.start(t);o.stop(t+0.3);
  gfNoise(t,'bandpass',acc?2600:3200,1.5,0.018*D.k,0.002,0.05);}
// ---- F17 eco: reverberación por sitio
function gf6IR(c,sec,decay,bright){const n=Math.floor(c.sampleRate*sec),b=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);let lp=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;lp+=(w-lp)*bright;d[i]=lp*Math.pow(1-i/n,decay);}}return b;}
function gf6RevSetup(){const c=AUD.ctx;if(!c||GF6.rev||!AUD.master)return;try{const M=AUD.master;M.disconnect();const dry=c.createGain();dry.gain.value=1;M.connect(dry);dry.connect(c.destination);
  const R={dry,cv:{},wet:{}};for(const [k,s,dc,br] of [['sala',0.7,3,0.5],['gruta',2.6,2,0.25],['templo',1.6,2.5,0.4]]){const cv=c.createConvolver();cv.buffer=gf6IR(c,s,dc,br);const w=c.createGain();w.gain.value=0;M.connect(cv);cv.connect(w);w.connect(c.destination);R.cv[k]=cv;R.wet[k]=w;}GF6.rev=R;}catch(e){GF6.rev={fail:String(e)};}}
function gf6RevKind(){try{if(typeof CAV!=='undefined'&&CAV.ovr)return 'gruta';if(typeof INT2!=='undefined'&&INT2.in){const k=umKind(INT2.in.o);return k==='cueva'?'gruta':k==='santuario'?'templo':k==='leyenda'?'':'sala';}}catch(e){}return '';}
slowTick(()=>{if(!AUD.ctx||!AUD.master)return;if(!GF6.rev)gf6RevSetup();const R=GF6.rev;if(!R||R.fail)return;const k=gf6RevKind();if(k===GF6.revK)return;GF6.revK=k;const t=AUD.ctx.currentTime;
  for(const q in R.wet)R.wet[q].gain.setTargetAtTime(q===k?(q==='gruta'?0.55:q==='templo'?0.4:0.22):0,t,0.4);R.dry.gain.setTargetAtTime(k==='gruta'?0.8:1,t,0.4);},400,'gf6-eco');
// ---- F18 cámara: adelanto en los giros (3.ª persona) y mirada breve al descubrir un lugar
function gf6FrameAt(name){if(GF.reduced||typeof PLACES==='undefined')return;const P=player;let best=null,bd=170;for(const p of PLACES){if(!isFinite(p.x))continue;const d=Math.hypot(p.x-P.x,p.z-P.z);if(d<bd&&d>6&&(!name||d<bd)){bd=d;best=p;}}
  const byName=PLACES.find(p=>p.name===name&&Math.hypot(p.x-P.x,p.z-P.z)<300);const p=byName||best;if(!p)return;GF6.frame={x:p.x,z:p.z,y:floorAt(p.x,p.z)+6,t:0};}
{const f=placeCamera;placeCamera=function(){const r=f.apply(this,arguments);try{if(ui==='play'&&!GF.reduced&&!(typeof TCAM!=='undefined'&&TCAM.k>0.01)){const P=player,now=performance.now();
    if(AVATAR.view3&&!FLY.on){const yr=GF6.yawP===null?0:wrapA(P.yaw-GF6.yawP);GF6.yawP=P.yaw;const sp=Math.hypot(GF.vx,GF.vz),tgt=clamp(-yr*18,-1,1)*clamp(sp/8,0,1);GF6.lead+=(tgt-GF6.lead)*0.06;
      if(Math.abs(GF6.lead)>0.01){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw),L=GF6.lead*1.1;camera.position.x-=rx*L*0.35;camera.position.z-=rz*L*0.35;
        camera.lookAt(P.x+fx*2+rx*L,P.camY-0.2+P.pitch*3,P.z+fz*2+rz*L);}}else GF6.yawP=P.yaw;
    const F=GF6.frame;if(F){F.t+=1/60;const T=F.t,w=T<0.5?T/0.5:T<1.0?1:T<1.6?1-(T-1)/0.6:0;if(T>=1.6)GF6.frame=null;else{const k=0.5*w*w*(3-2*w);const q0=camera.quaternion.clone();
      const m=new THREE.Matrix4().lookAt(camera.position,new THREE.Vector3(F.x,F.y,F.z),camera.up);const q1=new THREE.Quaternion().setFromRotationMatrix(m);camera.quaternion.copy(q0).slerp(q1,k);}}}}catch(e){}return r;};}
function gf6Report(){const z=state?gf6z():{};return 'Game feel 6: buen día '+(z.n||0)+' (mejor '+(z.best||0)+') · óstrakon récord '+(z.skBest||0)+' · eco '+(GF6.rev?(GF6.rev.fail||'ok'):'no')+' ('+GF6.revK+') · sentado '+!!GF6.sit+' · tímpano '+GF6.drum.k.toFixed(2);}
