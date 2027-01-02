// ============================================================ GAME FEEL 9 (17/12): ideas de juegos famosos (2 de 3)
// 5 Llevar a alguien de la mano: cada día se pierde un niño o una niña cerca del Ágora / el Foro. Llévalo de la mano a su barrio:
//   tu paso se acorta al suyo; si corres, se suelta («¡Más despacio!»). Al llegar, su madre (Eusébeia/Pietas +2).
// 6 Carga con equilibrio: en las fuentes se puede llenar una hidria (Roma: un cántaro) para una vecina. La carga se balancea con los giros,
//   las cuestas y las carreras; si se ladea demasiado, se derrama agua. El ánfora del porteador (114) se balancea igual (sin romperse).
// 7 Sacudir árboles: junto a un olivo, un plátano o un pino (gestos, tecla ,): hojas, flores en primavera, aceitunas en otoño e invierno, pájaros.
// 9 Miradores: en la colina de las Musas, la Pnyx y la Acrópolis (Roma: Palatino, Capitolio, Quirinal, Esquilino), la cámara da una vuelta
//   lenta y aparecen los nombres de lo que se ve, con una cita antigua. Sophía/Sapientia +1 la primera vez.
// 10 Polvo del camino: andar por tierra fuera de la ciudad te cubre de polvo (se ve en 3.ª persona); se quita con lluvia, agua, el estrígilo,
//    el gimnasio (Atenas) o las termas (Roma).
// 19 Cepillar al caballo: el caballo también se llena de polvo; cepíllalo desde los gestos.
// Prefijo gf9, objeto GF9; partida en state.gf9.
const GF9={err:'',dust:0,dustT:0,hand:null,carry:null,bal:{a:0,v:0,yaw:null,sp:0,cool:0},trees:[],tgrid:new Map(),mir:null,hd:0,hmats:null,brush:0,n:{hand:0,hyd:0,spill:0,shake:0,mir:0,wash:0,brush:0}};
function gf9z(){if(!state.gf9||typeof state.gf9!=='object')state.gf9={mir:{},sh:{},ac:0,d:0};return state.gf9;}
function gf9Day(){return state.day||1;}
function gf9City(x,z){if(x>8000)return false;try{return gf8Ro()?romaInUrbs(x,z):insideWalls(x,z);}catch(e){return true;}}
function gf9PlacePick(ids,dmin,dmax,from){const L=[];for(const id of ids){const p=PLACES.find(q=>q.id===id);if(!p||!isFinite(p.x))continue;const d=Math.hypot(p.x-from.x,p.z-from.z);if(d>=dmin&&d<=dmax)L.push(p);}return L.length?L[(Math.random()*L.length)|0]:null;}

// ---------------------------------------------------------------- 5 llevar de la mano
const GF9_KID={atenas:{from:['mercado','eponimos','doce','ciudad_calles','hermas','kleroterion','tiranicidas'],to:['demo_melite','demo_kydathenaion','demo_koile','demo_kollytos','demo_skambonidai','krene','escuela'],
    kids:[['Lisis','m'],['Filina','f'],['Menexeno','m'],['Glicera','f']],who:'mi pedagogo',
    note:'En Atenas, a los niños de buena familia los acompañaba por la calle un esclavo, el paidagogós. Platón termina su <i>Lisis</i> (223a) con los pedagogos de Lisis y Menéxeno, que vienen a llevárselos a casa.'},
  roma:{from:['ro_rostra','ro_basilica_julia','ro_basilica_emilia','ro_miliario','ro_curtius','ro_calzada'],to:['ro_subura','ro_insulae','ro_compitum','ro_lacus','ro_ludus','ro_argentina'],
    kids:[['Lucio','m'],['Julia','f'],['Quinto','m'],['Tercia','f']],who:'mi pedagogo',
    note:'También en Roma a los niños los acompañaba un paedagogus, casi siempre un esclavo griego. Quintiliano (I 1.8) pide que los pedagogos sean instruidos, o que al menos sepan que no lo son.'}};
function gf9KidSetup(){if(GF8_OFF)return;const z=gf9z(),d=gf9Day();if(z.kd===d)return;const D=GF9_KID[gf8Ro()?'roma':'atenas'];
  const ps=D.from.map(id=>PLACES.find(p=>p.id===id)).filter(p=>p&&isFinite(p.x));if(!ps.length)return;const p0=ps[(d*7)%ps.length],K=D.kids[d%D.kids.length];
  const f=findFree(p0.x+8,p0.z+6,0.6);if(!f)return;const girl=K[1]==='f';
  const look=girl?{female:true,chiton:['#d9c7a6','#b8c7d9','#e3cfa0'][d%3],noHimation:true,scale:0.6,hair:'#3a2a1c'}:{chiton:['#d8cdb4','#c9b48a','#e0d6c2'][d%3],short:true,noHimation:true,scale:0.6,hair:'#2e2218'};
  const P=qjPerson(f,look,'qj:mano',girl?'Una niña que llora':'Un niño que llora','se ha perdido');if(!P)return;
  GF9.hand={P,K,D,hold:false,ten:0,say:12,ph:0,home:null,done:false,girl};}
function gf9KidName(){const H=GF9.hand;return H?H.K[0]:'';}
QJ.h.mano=function(){const H=GF9.hand;if(!H||H.done)return;const ro=gf8Ro();
  if(!H.home){const t=gf9PlacePick(H.D.to,110,520,player)||gf9PlacePick(H.D.to,40,900,player);if(!t){toast('«No sé dónde estoy…»');return;}H.home=t;}
  const nm=H.K[0],bar=H.home.name;
  if(!H.started)qjSay('🧒',nm,H.girl?'una niña perdida':'un niño perdido','<p>«'+(ro?'Me llamo ':'Me llamo ')+nm+'. Iba con '+H.D.who+' y me ha soltado la mano entre tanta gente… ¡y ya no lo veo! Vivo en <b>'+bar+'</b>. ¿Me llevas?»</p><p class="sub">Dale la mano y llévalo despacio: si corres, se soltará.</p>',
    [['Dame la mano, te llevo a casa',()=>{H.started=true;gf9HandTake();closeDialog();}],vmBye]);
  else{gf9HandTake();toast('«Vale, pero despacio…»');}};
function gf9HandTake(){const H=GF9.hand;if(!H)return;H.hold=true;H.ten=0;GF9.n.hand++;try{qjBeacon('mano',H.home.x,H.home.z,'#ffd27a');}catch(e){}H.P.o.hidden=true;if(H.P.o.lb)H.P.o.lb.visible=false;gf6Buzz(15,0.2);}
function gf9HandLet(why){const H=GF9.hand;if(!H||!H.hold)return;H.hold=false;const g=H.P.g;H.P.o.x=g.position.x;H.P.o.z=g.position.z;H.P.o.hidden=false;if(H.P.o.lb){H.P.o.lb.visible=true;H.P.o.lb.position.set(g.position.x,g.position.y+2.2,g.position.z);}
  try{g.userData.armsBusy=false;}catch(e){}if(why)gf8Bubble(g,why,3.5,1.6);gf6Buzz([20,40,20],0.4);}
function gf9HandTick(dt){const H=GF9.hand;if(!H||H.done)return;const g=H.P.g,P=player;
  if(!H.hold){if(!H.started&&Math.random()<dt*0.12&&gf8Near(g.position.x,g.position.z,25))gf8Bubble(g,H.girl?'¡Mamá…!':'¡Mamá…! ¿Dónde estás?',2.5,1.6);return;}
  if(MOUNT.riding||(typeof FLY!=='undefined'&&FLY.on)||(typeof BOAT!=='undefined'&&BOAT.on)){gf9HandLet('¡Yo no me subo ahí!');return;}
  const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw),tx=P.x+rx*0.55-fx*0.2,tz=P.z+rz*0.55-fz*0.2;
  const d=Math.hypot(tx-g.position.x,tz-g.position.z);if(d>4.5){gf9HandLet('¡Espera!');return;}
  const k=Math.min(1,dt*7);g.position.x+=(tx-g.position.x)*k;g.position.z+=(tz-g.position.z)*k;g.position.y=floorAt(g.position.x,g.position.z);g.rotation.y=P.yaw+Math.PI;
  const sp=gf8Speed();if(sp>0.3){H.ph+=dt*sp*5.2;personWalk(g,H.ph,1);}else personWalk(g,0,0);
  try{const a=g.userData.arms;g.userData.armsBusy=true;a[0].rotation.x=-0.45;a[0].rotation.z=0.35;}catch(e){}
  const w=AVATAR.walk;if(AVATAR.view3&&w&&!GF8.map.hold)gf8Arm(w,null,-0.25,0.3,0,-0.3);
  if(keys.run&&sp>5)H.ten+=dt;else H.ten=Math.max(0,H.ten-dt*0.7);if(H.ten>0.5&&H.ten-dt<=0.5)gf6Buzz(25,0.3);if(H.ten>1.3){gf9HandLet('¡Más despacio, que me caigo!');return;}
  H.say-=dt;if(H.say<=0){H.say=22+Math.random()*12;const L=gf8Ro()?['¿Falta mucho?','Mi madre hace unas tortas con miel buenísimas.','¿Tú también tienes un perro?','¡Mira, un gato!','Mi hermano mayor va a la escuela del gramático.']:['¿Falta mucho?','Mi madre hace unos higos con miel buenísimos.','¿Tú también tienes un perro?','¡Mira, un gato!','Mi pedagogo dice que no se corre por el Ágora.'];gf8Bubble(g,L[(Math.random()*L.length)|0],3,1.6);}
  if(Math.hypot(P.x-H.home.x,P.z-H.home.z)<10)gf9HandHome();}
{const f=v2Spd;v2Spd=function(){let k=f.apply(this,arguments);try{if(GF9.hand&&GF9.hand.hold)k*=0.62;if(GF9.carry)k*=0.8;}catch(e){}return k;};}
function gf9HandHome(){const H=GF9.hand;H.hold=false;H.done=true;try{qjBeaconOff('mano');}catch(e){}const g=H.P.g,ro=gf8Ro();g.userData.armsBusy=false;
  const f=findFree(g.position.x+1.6,g.position.z+0.8,0.5)||[g.position.x+1.6,g.position.z+0.8];const M=makePerson({female:true,chiton:'#b48a6a',himation:'#6a4a5a',veil:true});M.position.set(f[0],floorAt(f[0],f[1]),f[1]);M.rotation.y=Math.atan2(player.x-f[0],player.z-f[1]);scene.add(M);
  gf8Arm(M,-1.6,-1.6,2.5,0.3,-0.3);gf8Bubble(M,'¡'+H.K[0]+'! ¡Por todos los dioses, gracias, gracias!',4.5,2.3);setTimeout(()=>{try{gf8Bubble(g,'¡Mamá!',2.5,1.6);}catch(e){}},900);
  gf9z().kd=gf9Day();qAdd('eu',2,'Llevar a casa a un niño perdido');try{sfxLyre(392,[0,4,7,12],0.05,0.18);}catch(e){}save();
  toast('<span class="label">'+H.K[0]+' ya está en casa</span><br>'+H.D.note);
  setTimeout(()=>{try{scene.remove(M);scene.remove(g);H.P.o.hidden=true;if(H.P.o.lb)H.P.o.lb.visible=false;GF9.hand=null;}catch(e){}},25000);}

// ---------------------------------------------------------------- 6 carga con equilibrio (hidria / cántaro y el ánfora de 114)
function gf9Fountains(){return PLACES.filter(p=>isFinite(p.x)&&p.x<8000&&(/^(fuente|krene|ro_lacus)$/.test(p.id)||/^fuente_ciudad_/.test(p.id)));}
function gf9HydSetup(){if(GF8_OFF)return;const ro=gf8Ro();for(const p of gf9Fountains()){const f=findFree(p.x+3,p.z+2.5,0.5);if(!f)continue;egxObj(f[0],f[1],undefined,'qj:hyd:'+p.id,ro?'Llenar un cántaro':'Llenar una hidria','para una vecina',3);}}
QJ.h.hyd=function(id){const ro=gf8Ro();if(GF9.carry||(typeof VIV!=='undefined'&&VIV.carry)){toast('Ya llevas algo: primero entrégalo.');return;}
  const from=PLACES.find(p=>p.id===id)||player,ids=PLACES.filter(p=>isFinite(p.x)&&gf9City(p.x,p.z)&&/^(demo_|ro_insulae|ro_subura|ro_compitum|escuela|casa|simon|ro_ludus|ro_argentina|ro_regiones)/.test(p.id)).map(p=>p.id);
  const t=gf9PlacePick(ids,90,320,from)||gf9PlacePick(ids,40,700,from);if(!t){toast('Hoy nadie necesita agua.');return;}
  qjSay(ro?'🏺':'🏺',ro?'Una vecina':'Una vecina','en la fuente','<p>«'+(ro?'¿Me subes este cántaro? Vivo en ':'¿Me llevas la hidria? Vivo en ')+'<b>'+t.name+'</b>. Despacio, que si corres se derrama».</p><p class="sub">'+(ro?'En Roma casi nadie tenía agua corriente en casa: se iba a buscar a las fuentes públicas (lacus), que según Frontino eran casi seiscientas (Sobre los acueductos 78).':'Ir por agua a la fuente era trabajo de mujeres y esclavas; muchas hidrias áticas de figuras negras pintan esas escenas de fuente.')+'</p>',
    [['Llevar el agua',()=>{closeDialog();gf9CarryStart('hyd',t);}],vmBye]);};
function gf9HydMesh(){const pts=[[0,0],[0.09,0],[0.13,0.05],[0.17,0.17],[0.16,0.27],[0.1,0.33],[0.06,0.38],[0.075,0.42],[0.07,0.43]].map(p=>new THREE.Vector2(p[0],p[1]));
  const g=new THREE.Group(),m=new THREE.Mesh(new THREE.LatheGeometry(pts,14),lam(gf8Ro()?'#a8603a':'#2a1d16'));g.add(m);
  if(!gf8Ro()){const band=new THREE.Mesh(new THREE.CylinderGeometry(0.172,0.172,0.06,14,1,true),lam('#c8642e'));band.position.y=0.2;g.add(band);}
  const h=new THREE.Mesh(new THREE.TorusGeometry(0.06,0.012,5,10,Math.PI),lam(gf8Ro()?'#a8603a':'#2a1d16'));h.position.set(0,0.33,-0.09);h.rotation.y=Math.PI/2;g.add(h);return g;}
function gf9CarryStart(k,t){GF9.carry={k,to:t,water:1,t0:performance.now()};GF9.n.hyd++;try{qjBeacon('hyd',t.x,t.z,'#7ac0ff');}catch(e){}
  const w=AVATAR.walk;if(w){const m=gf9HydMesh();m.position.set(0,1.78,0);m.scale.setScalar(1.05);w.add(m);GF9.carry.mesh=m;}
  try{sfxRustle();if(aOK())gfNoise(AUD.ctx.currentTime,'lowpass',900,1,0.05,0.05,0.6);}catch(e){}gf9BalHud(true);}
function gf9CarryEnd(ok){const C=GF9.carry;if(!C)return;try{qjBeaconOff('hyd');}catch(e){}if(C.mesh&&C.mesh.parent)C.mesh.parent.remove(C.mesh);GF9.carry=null;gf9BalHud(false);
  if(!ok)return;const w=Math.round(C.water*100),ro=gf8Ro(),z=gf9z(),d=gf9Day();const f=findFree(player.x+1.5,player.z+1.2,0.5);let V=null;
  if(f){V=makePerson({female:true,chiton:'#c9b48a',himation:'#7a5a4a',veil:true});V.position.set(f[0],floorAt(f[0],f[1]),f[1]);V.rotation.y=Math.atan2(player.x-f[0],player.z-f[1]);scene.add(V);setTimeout(()=>{try{scene.remove(V);}catch(e){}},14000);}
  const msg=w>80?'¡Ni una gota fuera! Gracias.':w>45?'Has derramado un poco, pero gracias.':'¡Si llega medio vacío…! Bueno, gracias igualmente.';if(V)gf8Bubble(V,msg,4,2.3);
  if(w>45)qjPay(1);if(z.hd!==d&&w>45){z.hd=d;qAdd('eu',1,'Llevar agua a una vecina');}save();toast('<span class="label">Agua entregada · '+w+' %</span><br>'+(w>45?'Te da '+qjCur(1)+'.':'No te da nada, pero sonríe.'));}
function gf9CarryTick(dt){const C=GF9.carry;if(!C)return;if(Math.hypot(player.x-C.to.x,player.z-C.to.z)<9){gf9CarryEnd(true);return;}if(performance.now()-C.t0>600000){toast('La vecina se ha cansado de esperar.');gf9CarryEnd(false);}}
function gf9Carrying(){return !!(GF9.carry||(typeof VIV!=='undefined'&&VIV.carry));}
function gf9BalTick(dt){const B=GF9.bal,P=player;if(!gf9Carrying()||!gf6Foot()){B.a*=0.9;B.v=0;B.yaw=null;return;}
  if(B.yaw===null){B.yaw=P.yaw;B.sp=0;}let dy=P.yaw-B.yaw;while(dy>Math.PI)dy-=TAU;while(dy<-Math.PI)dy+=TAU;B.yaw=P.yaw;const yr=dy/Math.max(dt,1e-3),sp=gf8Speed(),acc=(sp-B.sp)/Math.max(dt,1e-3);B.sp=sp;
  const e=0.7,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),sl=(terrainH(P.x+fx*e,P.z+fz*e)-terrainH(P.x-fx*e,P.z-fz*e))/(2*e);
  const run=keys.run&&sp>5,force=yr*sp*0.045+Math.abs(sl)*sp*0.35*(Math.random()-0.5)*2+acc*0.012*(B.a>=0?1:-1)+(Math.random()-0.5)*(run?4.5:0.8);
  B.v+=(force-7*B.a-2.4*B.v)*dt;B.a=Math.max(-0.9,Math.min(0.9,B.a+B.v*dt));B.cool-=dt;
  if(Math.abs(B.a)>0.42&&B.cool<=0){B.cool=0.9;GF9.n.spill++;B.v*=-0.3;B.a*=0.5;
    if(GF9.carry){GF9.carry.water=Math.max(0,GF9.carry.water-0.12);const s=AVATAR.view3?1:0;for(let i=0;i<8;i++)pfx(P.x+(Math.random()-0.5)*0.4,P.feet+1.6+0.3*s,P.z+(Math.random()-0.5)*0.4,{col:'#bfe0ff',life:0.6,s:0.08,grow:0.5,a:0.8,vy:-1.5-Math.random(),vx:(Math.random()-0.5)*1.5,vz:(Math.random()-0.5)*1.5});
      if(aOK()){gfNoise(AUD.ctx.currentTime,'bandpass',1500,0.8,0.06,0.01,0.25);}gf6Buzz(30,0.4);if(GF9.carry.water<=0){toast('Se te ha derramado toda el agua. Vuelve a la fuente.');gf9CarryEnd(false);}}
    else{if(typeof GF7!=='undefined')GF7.crouch=0.45;toast('<i>¡Uy!</i> El ánfora casi se te cae: más despacio.');gf6Buzz(30,0.4);}}
  const C=GF9.carry;if(C&&C.mesh){C.mesh.rotation.z=B.a*0.6;}gf9BalHudSet();}
function gf9BalHud(on){let h=$('gf9Bal');if(!on){if(h)h.remove();return;}if(h)return;h=document.createElement('div');h.id='gf9Bal';
  h.style.cssText='position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:29;pointer-events:none;display:flex;gap:10px;align-items:center;padding:4px 12px;border-radius:12px;background:rgba(26,18,12,.75);border:1px solid rgba(217,135,74,.5);color:#f1e8d8;font:13px Alegreya,Georgia,serif';
  h.innerHTML='<span class="w">💧 <b>100</b> %</span><span style="position:relative;width:90px;height:8px;border-radius:4px;background:linear-gradient(90deg,#a8392b,#e8c070 35%,#9fd08a 50%,#e8c070 65%,#a8392b)"><i style="position:absolute;top:-3px;left:44px;width:3px;height:14px;background:#fff;border-radius:2px"></i></span>';document.body.appendChild(h);}
function gf9BalHudSet(){const h=$('gf9Bal');if(!h)return;const C=GF9.carry,w=h.querySelector('.w');w.style.display=C?'':'none';if(C)w.querySelector('b').textContent=Math.round(C.water*100);h.querySelector('i').style.left=(44+GF9.bal.a/0.45*42).toFixed(0)+'px';}
{const f=placeCamera;placeCamera=function(){const r=f.apply(this,arguments);try{if(gf9Carrying()&&!GF.reduced&&ui==='play')camera.rotateZ(GF9.bal.a*0.09);}catch(e){}return r;};}

// ---------------------------------------------------------------- 7 sacudir árboles
{const f=treesGLB;treesGLB=function(T){try{if(Array.isArray(T))gf9TreesAdd(T);}catch(e){}return f.apply(this,arguments);};}
function gf9TreesAdd(T){for(const t of T){if(!t||!isFinite(t.x)||!/olive|plane|pine|fig/.test(t.kind||''))continue;const k=Math.floor(t.x/16)+':'+Math.floor(t.z/16);let a=GF9.tgrid.get(k);if(!a){a=[];GF9.tgrid.set(k,a);}a.push(t);GF9.trees.push(t);}}
function gf9TreeNear(r){const P=player;let best=null,bd=r;const i0=Math.floor(P.x/16),j0=Math.floor(P.z/16);for(let i=i0-1;i<=i0+1;i++)for(let j=j0-1;j<=j0+1;j++){const a=GF9.tgrid.get(i+':'+j);if(!a)continue;for(const t of a){const d=Math.hypot(t.x-P.x,t.z-P.z);if(d<bd){bd=d;best=t;}}}return best;}
function gf9Shake(){const t=gf9TreeNear(3.4);if(!t){toast('No hay ningún árbol a mano.');return;}const z=gf9z(),d=gf9Day(),key=Math.round(t.x)+','+Math.round(t.z),ro=gf8Ro();GF9.n.shake++;
  let sid='pri';try{sid=calNow().season.id;}catch(e){}const H=(t.kind==='pine'?7:t.kind==='plane'?8:4.5)*(t.k||1),y0=floorAt(t.x,t.z);
  const w=AVATAR.walk;if(AVATAR.view3&&w){let i=0;const iv=setInterval(()=>{try{gf8Arm(w,i%2?-2.5:-2.2,i%2?-2.2:-2.5,0.25,0.2,-0.2);}catch(e){}if(++i>7)clearInterval(iv);},120);}
  try{sfxRustle();setTimeout(()=>{try{sfxRustle();}catch(e){}},260);}catch(e){}
  const leaf=t.kind==='olive'?'#8a9a6a':t.kind==='pine'?'#4a5e3a':'#6f8f45';for(let i=0;i<26;i++){const a=Math.random()*TAU,r=Math.random()*2.4;setTimeout(()=>{try{pfx(t.x+Math.cos(a)*r,y0+H*0.55+Math.random()*H*0.4,t.z+Math.sin(a)*r,{col:leaf,life:2+Math.random(),s:0.08,grow:0.2,a:0.9,vy:-0.7-Math.random()*0.5,vx:(Math.random()-0.5)*0.8,vz:(Math.random()-0.5)*0.8});}catch(e){}},i*25);}
  if(t.kind==='olive'&&sid==='pri')for(let i=0;i<18;i++)setTimeout(()=>{try{pfx(t.x+(Math.random()-0.5)*4,y0+H*0.7,t.z+(Math.random()-0.5)*4,{col:'#fbf6e0',life:2.4,s:0.04,grow:0.2,a:1,vy:-0.5,vx:(Math.random()-0.5)*0.5,vz:(Math.random()-0.5)*0.5});}catch(e){}},i*40);
  if(Math.random()<0.45){for(let i=0;i<3;i++)pfx(t.x,y0+H*0.8,t.z,{col:'#3a3028',life:1.4,s:0.12,grow:0.2,a:1,vy:3+Math.random()*2,vx:(Math.random()-0.5)*6,vz:(Math.random()-0.5)*6});try{sfxBird();}catch(e){}}
  const fruit=t.kind==='olive'&&(sid==='oto'||sid==='inv');
  if(fruit){for(let i=0;i<14;i++)pfx(t.x+(Math.random()-0.5)*3.5,y0+H*0.7,t.z+(Math.random()-0.5)*3.5,{col:Math.random()<0.5?'#3a2a3a':'#5a6a2a',life:0.9,s:0.05,grow:0,a:1,vy:-4});
    if((z.sh[key]||0)!==d){z.sh[key]=d;const n=5+((Math.random()*6)|0);z.ac=(z.ac||0)+n;save();setTimeout(()=>toast('<span class="label">Aceitunas · +'+n+'</span><br>Llevas '+z.ac+'. '+(ro?'Varrón aconseja coger a mano las que se alcanzan y, si hay que varear, hacerlo con una caña mejor que con una pértiga (Sobre la agricultura I 55).':'La recogida con varas aparece ya en un ánfora ática del Pintor de Antímenes (hacia 520 a.C., Museo Británico).')),900);}
    else setTimeout(()=>toast('Ya no cae casi nada: este árbol ya lo has sacudido hoy.'),700);}
  else if(t.kind==='olive'&&!z.shTold){z.shTold=1;save();setTimeout(()=>toast('<span class="label">Olivo</span><br>'+(sid==='pri'?'Caen flores menudas: el olivo florece en primavera. ':'')+'Las aceitunas se recogen en otoño e invierno.'),800);}
  const ks=Object.keys(z.sh);if(ks.length>60)for(const k of ks.slice(0,ks.length-60))delete z.sh[k];}
gf8MenuAdd('🌳','Sacudir el árbol',gf9Shake,()=>gf9TreeNear(3.4)?true:null);

// ---------------------------------------------------------------- 9 miradores
const GF9_MIR={atenas:[['museion','Pausanias I 25.8','«Dentro del recinto antiguo, frente a la Acrópolis, está el Museo, una colina donde dicen que cantaba Museo y que allí, muerto de viejo, lo enterraron».'],
    ['bema','Aristófanes, Acarnienses 32-33','Diceópolis espera en la Pnyx a que empiece la Asamblea, «mirando hacia el campo, enamorado de la paz».'],
    ['promacos','Pausanias I 28.2','La punta de la lanza y la cimera del casco de esta Atenea de bronce se ven ya desde el mar, al doblar el cabo Sunio.']],
  roma:[['ro_palatino','Livio I 6.4','«Rómulo tomó el Palatino y Remo el Aventino como lugares para observar las aves». Desde aquí empezó todo.'],
    ['ro_tarpeya','Marcial IV 64.11-12','«Desde aquí se pueden ver las siete colinas soberanas y abarcar Roma entera». Marcial lo dice del Janículo, pero vale también aquí.'],
    ['ro_quirino','Estrabón V 3.8','Las colinas coronadas de templos y pórticos, al otro lado del río, «ofrecen una vista como de decorado de teatro, de la que cuesta apartarse».'],
    ['ro_mecenas','Suetonio, Nerón 38.2','Desde la torre de los jardines de Mecenas, cuentan, Nerón miró el incendio del año 64 mientras cantaba la caída de Troya.']]};
function gf9MirTick(dt){const M=GF9.mir,P=player;if(M){gf9MirRun(dt);return;}if(ui!=='play'||!gf6Foot()||P.x>8000)return;if((GF9.mirT=(GF9.mirT||0)-dt)>0)return;GF9.mirT=1;
  const z=gf9z();for(const m of GF9_MIR[gf8Ro()?'roma':'atenas']){if(z.mir[m[0]])continue;const p=PLACES.find(q=>q.id===m[0]);if(!p||!isFinite(p.x))continue;if(Math.hypot(p.x-P.x,p.z-P.z)<16){gf9MirStart(m,p);return;}}}
function gf9MirStart(m,p){const P=player,z=gf9z();z.mir[m[0]]=gf9Day();GF9.n.mir++;save();
  const sect=new Map();for(const q of PLACES){if(!isFinite(q.x)||q.x>8000||q===p||!q.name||q.name.length>34||/^domus_|^prog|^ro_prog|^fuente_ciudad/.test(q.id))continue;const dx=q.x-P.x,dz=q.z-P.z,d=Math.hypot(dx,dz);if(d<140||d>1500)continue;
    const s=Math.floor((Math.atan2(dx,dz)+Math.PI)/(TAU/14));const o=sect.get(s);if(!o||d<o.d)sect.set(s,{q,d});}
  const labels=[];for(const {q,d} of sect.values()){const lb=labelSprite(q.name,Math.round(d/(gf8Ro()?1.48:0.74)/10)*10+' pasos',false);const k=Math.min(9,Math.max(2.2,d/70));lb.scale.multiplyScalar(k);lb.position.set(q.x,floorAt(q.x,q.z)+6+k*1.5,q.z);lb.material.opacity=0;lb.material.depthTest=false;lb.renderOrder=8;scene.add(lb);labels.push(lb);}
  GF9.mir={m,p,t:0,dur:GF.reduced?0:10,yaw0:P.yaw,labels,stop:false};
  let c=$('gf9Mir');if(!c){c=document.createElement('div');c.id='gf9Mir';c.style.cssText='position:fixed;left:50%;bottom:120px;transform:translateX(-50%);z-index:31;max-width:min(620px,90vw);padding:10px 18px;border-radius:12px;background:rgba(26,18,12,.86);border:1px solid #d9874a;color:#f1e8d8;font:15px Alegreya,Georgia,serif;text-align:center;transition:opacity .6s;pointer-events:none';document.body.appendChild(c);}
  c.innerHTML='<div style="font:600 13px Marcellus,Georgia,serif;letter-spacing:.08em;color:#e8b07a">MIRADOR · '+p.name.toUpperCase()+'</div><i>'+m[2]+'</i><div style="opacity:.7;font-size:.85em;margin-top:2px">'+m[1]+'</div>';c.style.opacity='1';
  try{sfxLyre(330,[0,7,12,16,19],0.05,0.45);}catch(e){}qAdd('so',1,'Mirar la ciudad desde lo alto');}
function gf9MirRun(dt){const M=GF9.mir,P=player;M.t+=dt;const k=M.dur?Math.min(1,M.t/M.dur):1;
  if(!M.stop&&M.dur&&M.t<M.dur){if(gf8Speed()>1.2||ui!=='play')M.stop=true;else{const e=k<0.5?2*k*k:1-Math.pow(-2*k+2,2)/2;P.yaw=M.yaw0+e*TAU;}}
  const fade=Math.min(1,M.t/1.5)*Math.min(1,Math.max(0,(M.dur+8-M.t)/2));for(const lb of M.labels)lb.material.opacity=fade;
  if(M.t>M.dur+8){for(const lb of M.labels){scene.remove(lb);try{lb.material.map.dispose();lb.material.dispose();}catch(e){}}const c=$('gf9Mir');if(c)c.style.opacity='0';GF9.mir=null;}}
tecla('mirador-9',62,'keydown',e=>{if(GF9.mir&&e.code==='Escape'){e.preventDefault();e.stopPropagation();GF9.mir.stop=true;GF9.mir.t=Math.max(GF9.mir.t,GF9.mir.dur);}},true);

// ---------------------------------------------------------------- 10 polvo del camino (y lavarse)
const GF9_WASH={atenas:{full:['palestra','academia','liceo','cinosarges'],half:['krene','fuente'],how:'En los gimnasios había pilas de agua fría y baños: después del ejercicio, el aceite y el polvo se rascaban con el estrígilo.'},
  roma:{full:['ro_termas','ro_termas_neron'],half:['ro_lacus'],how:'En las termas se pasaba del tepidarium, templado, al caldarium, caliente, y se acababa en el agua fría del frigidarium.'}};
function gf9DustTick(dt){const P=player,z=gf9z();GF9.dust=Math.max(0,Math.min(1,GF9.dust));const sp=gf8Speed();
  if(gf6Foot()&&sp>0.5&&!gf9City(P.x,P.z)&&P.x<8000||gf6Foot()&&sp>0.5&&P.x>8000){let s='stone';try{s=gfSurface();}catch(e){}if(s==='earth'||s==='sand')GF9.dust+=dt*sp/(keys.run?420:700);}
  if(MOUNT.riding){let s='stone';try{s=gfSurface();}catch(e){}if(s==='earth'||s==='sand'){GF9.dust+=dt*sp/2600;GF9.hd=Math.min(1,GF9.hd+dt*sp/1500);}}
  const rain=(typeof WXS!=='undefined'&&WXS.rain)||0,roof=typeof INT2!=='undefined'&&INT2.in;if(rain>0.15&&!roof)GF9.dust-=dt*rain/50;
  try{if(gfSurface()==='water'){GF9.dust-=dt/4;GF9.hd=Math.max(0,GF9.hd-dt/6);}}catch(e){}
  if((GF9.dustT-=dt)>0)return;GF9.dustT=1;const W=GF9_WASH[gf8Ro()?'roma':'atenas'];
  for(const id of W.full.concat(W.half)){const p=PLACES.find(q=>q.id===id);if(!p||Math.hypot(p.x-P.x,p.z-P.z)>24)continue;const full=W.full.includes(id);
    if(GF9.dust>0.3&&(full||GF9.dust>0.45)){GF9.dust=full?0:GF9.dust*0.4;GF9.n.wash++;try{if(aOK())gfNoise(AUD.ctx.currentTime,'lowpass',1400,1,0.06,0.05,0.8);}catch(e){}toast('<span class="label">'+(full?'Te lavas':'Te refrescas en la fuente')+'</span><br>'+(full?W.how:'Te quitas el polvo de la cara, los brazos y los pies.'));}break;}
  if(GF9.dust>0.6&&z.dd!==gf9Day()){z.dd=gf9Day();toast('Vas cubierto del polvo del camino. '+(gf8Ro()?'En las termas te lo quitarás.':'En el gimnasio, o con el estrígilo, te lo quitarás.'));}
  z.dust=Math.round(GF9.dust*100)/100;z.hdu=Math.round(GF9.hd*100)/100;gf9HorseLook();}
{const f=gf7WetLook;gf7WetLook=function(){const r=f.apply(this,arguments);try{if(GF9.dust>0.02&&GF7.avMats){const c=new THREE.Color('#a88a62'),k=0.38*GF9.dust;for(const o of GF7.avMats)o.m.color.lerp(c,k);}}catch(e){}return r;};}
{const f=hbStrigil;hbStrigil=function(){const r=f.apply(this,arguments);try{if(HB_GYM()&&GF9.dust>0.05){GF9.dust=0;GF9.n.wash++;}}catch(e){}return r;};}

// ---------------------------------------------------------------- 19 cepillar al caballo
function gf9HorseLook(){const g=MOUNT&&MOUNT.g;if(!g)return;if(!GF9.hmats){GF9.hmats=[];g.traverse(m=>{if(m.isMesh&&m.material&&!Array.isArray(m.material)&&m.material.color){m.material=m.material.clone();GF9.hmats.push({m:m.material,c:m.material.color.clone()});}});}
  const c=new THREE.Color('#b09a74'),k=0.45*GF9.hd;for(const o of GF9.hmats)o.m.color.copy(o.c).lerp(c,k);}
function gf9HorseNear(){try{return MOUNT.g&&MOUNT.g.visible&&!MOUNT.riding&&Math.hypot(MOUNT.g.position.x-player.x,MOUNT.g.position.z-player.z)<4.5;}catch(e){return false;}}
function gf9Brush(){if(!gf9HorseNear()){toast('Tu caballo no está a mano.');return;}const g=MOUNT.g,w=AVATAR.walk;GF9.n.brush++;let i=0;try{g.rotation.y=Math.atan2(player.x-g.position.x,player.z-g.position.z)+Math.PI/2;}catch(e){}
  const iv=setInterval(()=>{try{if(AVATAR.view3&&w)gf8Arm(w,null,i%2?-1.5:-1.0,0.3,0,-0.3);pfx(g.position.x+(Math.random()-0.5)*1.2,g.position.y+1.1+Math.random()*0.4,g.position.z+(Math.random()-0.5)*1.2,{col:'#c8b08a',life:0.9,s:0.15,grow:1.8,a:0.45*Math.max(0.2,GF9.hd),vy:0.4});
      if(aOK())gfNoise(AUD.ctx.currentTime,'bandpass',3200+Math.random()*800,1.2,0.035,0.01,0.18);}catch(e){}GF9.hd=Math.max(0,GF9.hd-0.1);gf9HorseLook();
    if(++i>11){clearInterval(iv);try{sfxSnort();}catch(e){}const z=gf9z();toast('<span class="label">Caballo cepillado</span><br>Resopla y sacude la crin, contento.'+(z.brT?'':' Jenofonte dedica un capítulo entero de <i>Sobre la equitación</i> (el 5) a cómo cuidar y limpiar al caballo.'));z.brT=1;save();}},300);}
gf8MenuAdd('🪮','Cepillar al caballo',gf9Brush,()=>gf9HorseNear()?true:null);

// ---------------------------------------------------------------- arranque y bucle
QJ_SETUP.push(['gf9',()=>{const z=gf9z();GF9.dust=+z.dust||0;GF9.hd=+z.hdu||0;gf9KidSetup();gf9HydSetup();}]);
gfHook('440_game_feel_9',function(dt){if(!gf8On()||!dt)return;try{gf9HandTick(dt);gf9CarryTick(dt);gf9BalTick(dt);gf9MirTick(dt);gf9DustTick(dt);}catch(e){GF9.err=String(e&&e.message||e).slice(0,140);}});
slowTick(function(){try{if(gf8On()&&state&&QJ.ready&&!GF9.hand&&gf9z().kd!==gf9Day()&&clock.h>8&&clock.h<18)gf9KidSetup();}catch(e){}},20000,'440_nino');
function gf9Report(){if(GF8_OFF)return 'Game feel 9: apagado';const N=GF9.n;return 'Game feel 9: niño '+(GF9.hand?(GF9.hand.hold?'de la mano':GF9.hand.done?'en casa':'esperando'):'-')+' · llevado '+N.hand+' · agua '+N.hyd+' (derrames '+N.spill+') · árboles '+GF9.trees.length+' (sacudidos '+N.shake+') · miradores '+N.mir+' · polvo '+GF9.dust.toFixed(2)+' · lavados '+N.wash+' · caballo '+GF9.hd.toFixed(2)+' (cepillado '+N.brush+')'+(GF9.err?' · error: '+GF9.err:'');}
