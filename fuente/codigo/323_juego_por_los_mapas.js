// ============================================================ MÁS JUEGO EN CADA MAPA (4/12): carreras a caballo, juegos de mesa y de calle, recados
// En la ciudad principal y en los destinos aparecen, la primera vez que llegas, personas que proponen algo:
//  1. Un jinete con su caballo te reta a una carrera por el campo: controles marcados con una luz, un rival que galopa a tu lado y una
//     bolsa para quien llegue antes. Si no tienes caballo, te presta uno para la carrera.
//  2. Juegos de mesa y de calle: petteia o latrunculi (094), tabas (175), pares o nones, la morra (micatio, en Roma), la ostrakinda
//     (en Grecia) y el castillo de nueces (en Roma). Cada partida ganada paga algo y te cuentan algo del lugar.
//  3. Recados contrarreloj encadenados: hierbas para el Asclepieion o la isla Tiberina, cartas al puerto, ánforas a los gimnasios o
//     las termas. Lo urgente tiene menos tiempo; lo frágil se rompe si saltas o te caes.
// Lo demás (inscripciones, juegos atléticos y misterios) está en 324 y 325. Todo se guarda en state.jpm.
const JPM={done:new Set(),race:null,er:null,bc:null,t:0,err:null,objs:[],stad:[],n:{rider:0,game:0,er:0}};
function jpz(){if(!state.jpm||typeof state.jpm!=='object')state.jpm={ins:{},crowns:{},ev:{},races:0,games:0,ers:0};return state.jpm;}
function jpRO(){return MODE==='roma';}
function jpMon(n){return n+' '+(jpRO()?(n===1?'sestercio':'sestercios'):(n===1?'óbolo':'óbolos'));}
function jpIsl(){try{return typeof islandOf==='function'?islandOf(player.x):null;}catch(e){return null;}}
function jpHash(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h;}
function jpFree(x,z,r){try{return findFree(x,z,r||1.2);}catch(e){return[x,z];}}
function jpAt(id,dx,dz){const p=plXZ(id,dx||0,dz||0);return p?jpFree(p[0],p[1],1.2):null;}
function jpPerson(x,z,c,yaw){try{const g=makePerson(Object.assign({},c||{}));g.position.set(x,floorAt(x,z),z);g.rotation.y=yaw||0;scene.add(g);return g;}catch(e){return null;}}
function jpHorse(coat,mane){const g=new THREE.Group();let legs=[];try{if(!GLB.ok)throw 0;legs=animalGLB('A_horse',g,coat||'#6a4a2a',mane||'#2a1a10')||[];}
  catch(e){const c=lam(coat||'#6a4a2a'),dk=lam(mane||'#2a1a10');box(0.75,0.8,1.95,c,0,1.55,0,g);box(0.35,0.9,0.35,c,0,2.2,0.95,g).rotation.x=0.5;box(0.33,0.36,0.8,c,0,2.6,1.3,g);
    legs=[[0.25,0.75],[-0.25,0.75],[0.25,-0.75],[-0.25,-0.75]].map(([x,z])=>{const p=new THREE.Group();p.position.set(x,1.2,z);box(0.15,1.2,0.15,dk,0,-0.6,0,p);g.add(p);return p;});}
  g.userData.legs=legs;return g;}
function jpObj(x,z,fn,name,sub,r){try{const o=egxObj(x,z,undefined,fn,name,sub,r||2.8);JPM.objs.push(o);return o;}catch(e){return null;}}
function jpBeacon(x,z,col){jpBeaconOff();if(x==null)return;try{JPM.bc=hmBeacon(x,z,col||'#ffd070');}catch(e){}}
function jpBeaconOff(){const b=JPM.bc;if(!b)return;if(b.parent)b.parent.remove(b);try{const i=HM.ents.indexOf(b);if(i>=0)HM.ents.splice(i,1);}catch(e){}JPM.bc=null;}
function jpCrowd(v){try{if(!aOK()||!AUD.noise)return;const c=AUD.ctx,t=c.currentTime,s=c.createBufferSource();s.buffer=AUD.noise;s.loop=true;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=700;bp.Q.value=0.5;
  const g=c.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.16*(v||1),t+0.35);g.gain.exponentialRampToValueAtTime(0.0001,t+2.2);s.connect(bp).connect(g).connect(AUD.master);s.start(t,Math.random()*2);s.stop(t+2.3);}catch(e){}}
// un dato del lugar: el de la pareja de repaso (266) si lo hay, o la descripción del destino
function jpFact(){const I=jpIsl();try{if(I&&typeof PRJ_D!=='undefined'&&PRJ_D[I.id]){const q=PRJ_D[I.id].q;return q[Math.floor(Math.random()*q.length)].e;}}catch(e){}
  if(I)return I.name+': '+(I.sub||'');
  const A=jpRO()?['El Foro se construyó sobre un valle pantanoso que se desecó con la Cloaca Máxima (Livio I 38).','Roma tiene ahora unas 14 regiones, que Augusto creó en el 7 a.C., y cada barrio (vicus) su altar de los Lares en el cruce.','El Coliseo se inaugura este año, 80 d.C., con cien días de fiestas (Suetonio, Tito 7; Dión Casio LXVI 25).']
    :['El ágora era a la vez plaza, mercado, tribunal y lugar de paseo; los mojones (horoi) marcaban dónde empezaba.','Atenas está reconstruyendo sus Muros Largos: Conón trajo dinero persa en el 393 a.C. (Jenofonte, Helénicas IV 8,9-10).','Cada año, en las Panateneas, se lleva un peplo nuevo a la vieja estatua de madera de Atenea, en la Acrópolis.'];
  return A[Math.floor(Math.random()*A.length)];}
// ============================================================ 1. CARRERAS A CABALLO
const JPR_TXT={A:'En Atenas, los jinetes (hippeis) eran ciudadanos ricos que mantenían su caballo; la ciudad tenía unos mil (Tucídides II 13). Jenofonte escribirá dos libros sobre la caballería y la equitación unos años después.',
  R:'Los caballeros (equites) desfilan a caballo cada 15 de julio por el Foro, la transvectio que Augusto recuperó (Suetonio, Augusto 38). Plinio alaba los caballos de Hispania, los «asturcones» de los astures (Historia natural VIII 166).'};
// el recorrido: o una lista de lugares, o un lazo alrededor del jinete por terreno libre y seco
function jpLoop(x,z,R,n){const y0=floorAt(x,z),pts=[];for(let k=0;k<n;k++){const a=k/n*TAU+0.4;let best=null;
    for(const rr of[R,R*0.8,R*1.2,R*0.6]){const q=jpFree(x+Math.cos(a)*rr,z+Math.sin(a)*rr,2.5),h=floorAt(q[0],q[1]);if(h>0.3&&Math.abs(h-y0)<30){best=q;break;}}if(best)pts.push(best);}
  return pts.length>=Math.ceil(n*0.7)?pts:null;}
function jpRiderSpot(x,z,who,pts,txt,coat){const yaw=Math.random()*TAU;const h=jpHorse(coat||'#4a3020','#1a120c');h.position.set(x,floorAt(x,z),z);h.rotation.y=yaw;scene.add(h);
  const ox=x+Math.cos(yaw)*1.3,oz=z-Math.sin(yaw)*1.3;const p=jpPerson(ox,oz,jpRO()?{chiton:'#b8a078',himation:'#6a2a1a'}:{chiton:'#d8c8a8',himation:'#5a3a6a',beard:false,hat:true},yaw);
  const R={who,pts,txt,h,p,x,z,coat};jpObj(x,z,()=>jpRiderTalk(R),who,'te reta a una carrera',3.2);JPM.n.rider++;return R;}
function jpRiderTalk(R){if(JPM.race)return toast('Ya estás en una carrera.');if(JPM.er)return toast('Termina antes tu recado.');
  const own=hz().own,best=jpz().best&&jpz().best[R.who];
  jmDlg('♞',R.who,'Una carrera a caballo','<p>«¿Una carrera? '+R.pts.length+' controles, marcados con una luz, y de vuelta aquí. Si llegas antes que yo, la bolsa es tuya: '+jpMon(8)+'.»'+(own?'':' «¿No tienes caballo? Te presto uno, pero me lo devuelves al acabar.»')+'</p><p class="sub">'+R.txt+'</p>'+(best?'<p class="sub">Tu mejor tiempo aquí: '+fmtS(best)+'.</p>':'')+'<p class="sub">Galopa con Shift. Si bajas del caballo, pierdes.</p>',
    [['¡Vamos!',()=>jpRaceStart(R)],['Ahora no',()=>{}]]);}
function jpRaceStart(R){if(!MOUNT.g)return toast('No hay caballo disponible.');const lent=!hz().own;
  if(!MOUNT.riding){const[fx,fz]=jpFree(player.x,player.z,1);MOUNT.g.position.set(fx,floorAt(fx,fz),fz);MOUNT.g.visible=true;MOUNT.st='idle';mountHorse();}
  const pts=[...R.pts,[R.x,R.z]];const cum=[0];let px=R.x,pz=R.z;for(const p of pts){cum.push(cum[cum.length-1]+Math.hypot(p[0]-px,p[1]-pz));px=p[0];pz=p[1];}
  R.h.visible=false;if(R.p)R.p.visible=false;const rg=jpHorse(R.coat||'#4a3020','#1a120c');const rid=jpPerson(0,0,jpRO()?{chiton:'#b8a078',himation:'#6a2a1a'}:{chiton:'#d8c8a8',himation:'#5a3a6a',hat:true});
  if(rid){scene.remove(rid);rid.position.set(0,0.95,-0.1);rid.scale.setScalar(0.92);rg.add(rid);}rg.position.set(R.x+2,floorAt(R.x+2,R.z),R.z);scene.add(rg);
  JPM.race={R,pts,cum,L:cum[cum.length-1],i:0,sr:0,rg,t:-3,lent,off:0,ph:0};toast('<span class="label">Carrera</span><br>A la de tres… Sigue las luces.');try{sfxNeigh();}catch(e){}}
function jpRaceEnd(win,why){const C=JPM.race;if(!C)return;JPM.race=null;jpBeaconOff();dynHud(null);try{scene.remove(C.rg);}catch(e){}C.R.h.visible=true;if(C.R.p)C.R.p.visible=true;
  if(C.lent&&MOUNT.riding){dismount();MOUNT.g.visible=false;MOUNT.st='away';}
  const z=jpz();if(win){z.races++;z.best=z.best||{};if(!z.best[C.R.who]||C.t<z.best[C.R.who])z.best[C.R.who]=C.t;save();cyPay(8,'Has ganado la carrera');qAdd('ar',2,'Carrera a caballo');jpCrowd(0.7);
    jmDlg('♞',C.R.who,'¡Has ganado!','<p>Llegas antes, en '+fmtS(C.t)+'. «Buen jinete. Vuelve cuando quieras la revancha.»</p>',[['Seguir',()=>{}]]);}
  else jmDlg('♞',C.R.who,'Carrera perdida','<p>'+(why||'Ha llegado antes.')+' «Otra vez será.»</p>',[['Seguir',()=>{}]]);}
function jpRaceTick(dt){const C=JPM.race;if(!C||ui==='start')return;if(ui!=='play'){return;}
  C.t+=dt;if(C.t<0){dynHud('<b>'+Math.ceil(-C.t)+'</b>');return;}
  if(!MOUNT.riding){C.off+=dt;if(C.off>4)return jpRaceEnd(false,'Has bajado del caballo.');}else C.off=0;
  if(C.t>360)return jpRaceEnd(false,'Se ha hecho tarde.');
  const nx=C.pts[C.i];if(!JPM.bc||C.bi!==C.i){jpBeacon(nx[0],nx[1],'#ffd070');C.bi=C.i;}
  const d=Math.hypot(nx[0]-player.x,nx[1]-player.z);if(d<10){C.i++;try{sfxTap();}catch(e){}if(C.i>=C.pts.length)return jpRaceEnd(true);}
  const seg=C.cum[C.i+1]-C.cum[C.i],sp=C.cum[C.i]+Math.max(0,seg-Math.min(seg,d));
  // el rival: 25 m/s, algo más si vas por delante y algo menos si te quedas atrás (para que siempre haya carrera)
  const v=25+Math.max(-6,Math.min(4,(sp-C.sr)*0.04));C.sr=Math.min(C.L,C.sr+v*dt);
  let k=0;while(k<C.cum.length-2&&C.cum[k+1]<C.sr)k++;const a=k?C.pts[k-1]:[C.R.x,C.R.z],b=C.pts[k],f=(C.sr-C.cum[k])/Math.max(1,C.cum[k+1]-C.cum[k]);
  const rx=a[0]+(b[0]-a[0])*f,rz=a[1]+(b[1]-a[1])*f;C.rg.position.set(rx,floorAt(rx,rz),rz);C.rg.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);
  C.ph+=dt*14;const L=C.rg.userData.legs||[],s1=Math.sin(C.ph)*0.6;if(L.length===4){L[0].rotation.x=s1;L[3].rotation.x=s1;L[1].rotation.x=-s1;L[2].rotation.x=-s1;}
  if(C.sr>=C.L)return jpRaceEnd(false,'El rival cruza la meta antes que tú.');
  dynHud('♞ Control '+(C.i+1)+'/'+C.pts.length+' · '+(sp>=C.sr?'<b>vas primero</b>':'vas segundo, a '+Math.round(C.sr-sp)+' m')+' · '+fmtS(C.t));}
// ============================================================ 2. JUEGOS DE MESA Y DE CALLE
const JPG={
 pares:{t:'Pares o nones',d:'Uno esconde en el puño unas nueces o tabas; el otro adivina si son pares o nones. En griego, artiasmós; en latín, «par impar». Augusto jugaba con sus nietos (Suetonio, Augusto 71).',src:'Pólux, Onomástico IX 101; Horacio, Sátiras II 3,248; Suetonio, Augusto 71.'},
 mica:{t:'La morra (micatio)',d:'Los dos sacan a la vez unos dedos y gritan cuántos suman en total. Para decir que alguien era honrado se decía que «se puede jugar a la morra con él a oscuras». Aún se juega en Italia.',src:'Cicerón, Sobre los deberes III 77.'},
 ostra:{t:'La ostrakinda',d:'Un trozo de cerámica negro por un lado («noche») y blanco por el otro («día»). Se lanza: el bando que sale persigue al otro. Platón la cita como juego de niños.',src:'Platón, Fedro 241b; Pólux IX 111.'},
 nuces:{t:'El castillo de nueces',d:'Tres nueces abajo y una encima: desde una raya, tiras otra nuez para derribar el «castillo» y te quedas las que caen. «Dejar las nueces» quería decir dejar de ser niño.',src:'Pseudo-Ovidio, El nogal 73-86; Persio I 10.'},
 petteia:{t:'Petteia',d:'El juego de las «piedrecillas» en un tablero de casillas: se captura encerrando una pieza entre dos.',src:'Pólux IX 98; Platón, República 487b.'},
 latr:{t:'Latrunculi',d:'Los «soldaditos»: piezas que capturan encerrando a la contraria. En las escaleras de la basílica Julia aún se ven tableros grabados por la gente que esperaba.',src:'Laus Pisonis 190-208; Ovidio, Arte de amar III 357.'},
 tabas:{t:'Las tabas',d:'Cuatro huesos de cordero con cuatro caras de valor 1, 3, 4 y 6. La mejor tirada, la de Afrodita o Venus: cuatro caras distintas.',src:'Suetonio, Augusto 71; Pólux IX 99-100.'}};
function jpGameSpot(x,z,list,who){const L=list.filter(k=>k!=='petteia'&&k!=='latr'||typeof ttStart==='function').filter(k=>k!=='tabas'||typeof taliOpen==='function');if(!L.length)return;
  try{const t=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.06,0.9),lam('#b89a70'));t.position.set(x,floorAt(x,z)+0.62,z);scene.add(t);const l=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.6,0.7),lam('#7a5a3a'));l.position.set(x,floorAt(x,z)+0.3,z);scene.add(l);}catch(e){}
  jpPerson(x+0.9,z,jpRO()?{chiton:'#a89070'}:{chiton:'#c8b090',himation:'#4a5a3a',beard:true},-Math.PI/2);
  jpObj(x,z,()=>jpGameMenu(L,who),who,L.map(k=>JPG[k].t.split(' (')[0].toLowerCase()).slice(0,3).join(', '),2.8);JPM.n.game++;}
function jpGameMenu(L,who){jmDlg('⚀',who,'¿Echamos una partida?','<p>«Juego a lo que quieras. Si me ganas, te pago; y si quieres, te cuento algo de aquí.»</p>',L.map(k=>[JPG[k].t,()=>jpGame(k,who)]).concat([['Ahora no',()=>{}]]));}
function jpWin(who,k,n){const z=jpz();z.games++;save();cyPay(n||2,'Has ganado a '+JPG[k].t.toLowerCase());jpCrowd(0.3);setTimeout(()=>jmDlg('⚀',who,'Lo que te cuento',' <p>«'+jpFact()+'»</p><p class="sub">'+JPG[k].d+' Fuentes: '+JPG[k].src+'</p>',[['Gracias',()=>{}]]),400);}
function jpGame(k,who){
  if(k==='petteia')return ttStart('libre_a');if(k==='latr')return ttStart('libre_r');if(k==='tabas')return taliOpen();
  const o=eduOverlay('jpBox',JPG[k].t,'<p>'+JPG[k].d+'</p><div id="jpG"></div><div id="jpRes" style="margin-top:8px"></div><div id="jpB"></div>');const W=o.querySelector('#jpG'),Rz=o.querySelector('#jpRes'),B=o.querySelector('#jpB');
  let me=0,him=0;const score=()=>'<p><b>Tú '+me+' · '+him+' '+who.split(',')[0]+'</b> (gana quien llegue a 3)</p>';
  const end=()=>{B.innerHTML='';if(me>=3){Rz.innerHTML+='<p><b>¡Has ganado!</b></p>';B.appendChild(mgBtn('Cobrar',()=>{o.remove();ui='play';jpWin(who,k,2);}));}else{Rz.innerHTML+='<p>Has perdido esta vez.</p>';B.appendChild(mgBtn('Cerrar',()=>{o.remove();ui='play';}));}};
  if(k==='pares'){const round=()=>{W.innerHTML=score()+'<p>Esconde '+(jpRO()?'nueces':'tabas')+' en el puño. ¿Pares o nones?</p>';B.innerHTML='';
      for(const[t,par]of[['Pares',0],['Nones',1]])B.appendChild(mgBtn(t,()=>{const n=1+Math.floor(Math.random()*7),ok=(n%2)===par;if(ok)me++;else him++;Rz.innerHTML='<p>Abre la mano: '+n+'. '+(ok?'¡Aciertas!':'Fallas.')+'</p>';if(me>=3||him>=3)end();else round();}));};round();}
  else if(k==='mica'){const round=()=>{W.innerHTML=score()+'<p>Saca de 1 a 5 dedos y di cuánto sumaréis entre los dos (de 2 a 10).</p><p>Dedos: <select id="jpF">'+[1,2,3,4,5].map(i=>'<option>'+i+'</option>').join('')+'</select> · Total: <select id="jpT">'+[2,3,4,5,6,7,8,9,10].map(i=>'<option'+(i===6?' selected':'')+'>'+i+'</option>').join('')+'</select></p>';B.innerHTML='';
      B.appendChild(mgBtn('¡Mica!',()=>{const f=+o.querySelector('#jpF').value,t=+o.querySelector('#jpT').value,hf=1+Math.floor(Math.random()*5),ht=hf+1+Math.floor(Math.random()*5),s=f+hf;
        const a=t===s,b=ht===s;if(a&&!b)me++;else if(b&&!a)him++;Rz.innerHTML='<p>Él saca '+hf+' y grita «'+ht+'». Suman '+s+'. '+(a&&!b?'¡Punto para ti!':b&&!a?'Punto para él.':'Nadie acierta (o los dos): otra.')+'</p>';if(me>=3||him>=3)end();else round();}));};round();}
  else if(k==='ostra'||k==='nuces'){let n=0;const go=()=>{W.innerHTML=score()+(k==='ostra'?'<p>Lanza el tejo: si sale tu color, persigues; pulsa cuando la marca esté en la franja verde para atrapar a alguien.</p>':'<p>Tira la nuez: pulsa cuando la marca esté en la franja verde para derribar el castillo.</p>')+mgBar('jpT');B.innerHTML='';
      const K=o.querySelector('#jpTK'),Z=o.querySelector('#jpTZ');const zw=k==='ostra'?0.2:0.14,z0=0.1+Math.random()*(0.8-zw);Z.style.left=(z0*100)+'%';Z.style.width=(zw*100)+'%';let x=0,dir=1,on=true,last=performance.now();
      const loop=()=>{if(!on||!document.body.contains(o))return;const t=performance.now(),dt=Math.min(0.1,(t-last)/1000);last=t;x+=dir*dt*(0.9+n*0.08);if(x>1){x=1;dir=-1;}if(x<0){x=0;dir=1;}K.style.left='calc('+(x*100)+'% - 3px)';requestAnimationFrame(loop);};requestAnimationFrame(loop);
      const hit=()=>{if(!on)return;on=false;n++;const side=k==='ostra'?Math.random()<0.5:true,ok=x>=z0&&x<=z0+zw;
        if(k==='ostra'&&!side){if(Math.random()<0.55)him++;Rz.innerHTML='<p>Sale «'+(Math.random()<0.5?'noche':'día')+'»: el otro color. Te toca huir… '+(him?'y te atrapan.':'')+'</p>';}
        else{if(ok)me++;else him++;Rz.innerHTML='<p>'+(ok?(k==='ostra'?'¡Atrapas a uno!':'¡Castillo al suelo! Te quedas las nueces.'):(k==='ostra'?'Se te escapa.':'La nuez pasa de largo.'))+'</p>';}
        if(me>=3||him>=3)end();else setTimeout(go,700);};B.appendChild(mgBtn(k==='ostra'?'¡Ahora!':'¡Tirar!',hit));};go();}}
// ============================================================ 3. RECADOS CONTRARRELOJ ENCADENADOS
function jpErrandSpot(x,z,who,legs,intro){jpPerson(x,z,jpRO()?{chiton:'#9a8a6a'}:{chiton:'#b0a080',himation:'#6a4a2a',beard:true},Math.random()*TAU);
  jpObj(x,z,()=>jpErrandTalk(who,legs,intro),who,'necesita a alguien rápido',2.8);JPM.n.er++;}
function jpLegXZ(l){const p=Array.isArray(l.to)?l.to:jpAt(l.to,l.dx||0,l.dz||0);return p;}
function jpErrandTalk(who,legs,intro){if(JPM.er)return toast('Ya llevas un recado.');if(JPM.race)return toast('Termina antes la carrera.');
  const L=legs.map(l=>Object.assign({},l,{xz:jpLegXZ(l)})).filter(l=>l.xz);if(!L.length)return toast('Hoy no hay nada que llevar.');
  jmDlg('✉',who,'Un recado','<p>«'+intro+'»</p><p class="sub">Primero: '+L[0].item+' → '+L[0].name+'. '+(L.length>1?'Allí te darán otro encargo ('+L.length+' en total). ':'')+'Corre (Shift) y busca atajos. '+(L.some(l=>l.frag)?'Lo frágil se rompe si saltas o te caes. ':'')+'</p>',[['Lo llevo',()=>jpErrandLeg(who,L,0,0)],['Ahora no',()=>{}]]);}
function jpErrandLeg(who,L,k,pay){const l=L[k],from=k?L[k-1].xz:[player.x,player.z],d=Math.hypot(l.xz[0]-from[0],l.xz[1]-from[1]);
  const lim=Math.round(d/(l.urg?4.4:3.6)+(l.urg?20:30));JPM.er={who,L,k,t:lim,lim,air:0,pay};jpBeacon(l.xz[0],l.xz[1],'#a8e0ff');
  toast('<span class="label">Recado '+(k+1)+'/'+L.length+'</span><br>'+l.item+' → '+l.name+' ('+Math.round(d)+' m, '+fmtS(lim)+')');}
function jpErrandTick(dt){const E=JPM.er;if(!E||ui!=='play')return;const l=E.L[E.k];E.t-=dt;
  if(l.frag){if(!player.grounded&&!MOUNT.riding)E.air+=dt;else E.air=0;if(E.air>0.55){JPM.er=null;jpBeaconOff();dynHud(null);return jmDlg('✉',E.who,'¡Crac!','<p>Has saltado y '+l.item.replace(/ \(.*\)/,'')+' se ha roto. Habrá que contarlo… El recado se acaba aquí.</p>',[['Vaya',()=>{}]]);}}
  if(E.t<=0){JPM.er=null;jpBeaconOff();dynHud(null);return jmDlg('✉',l.name,'Llegas tarde','<p>«Ya no hace falta: ha venido otro.» El recado se acaba aquí'+(E.pay?' (te quedas con lo ganado: '+jpMon(E.pay)+')':'')+'.</p>',[['Otra vez será',()=>{}]]);}
  dynHud('✉ '+l.item.replace(/ \(.*\)/,'')+' → '+l.name+' · <b>'+fmtS(Math.max(0,E.t))+'</b>'+(l.frag?' · frágil':'')+(l.urg?' · urgente':''));
  if(Math.hypot(l.xz[0]-player.x,l.xz[1]-player.z)<9){const n=(l.urg?3:2)+(l.frag?1:0)+(E.t>E.lim*0.4?1:0);const pay=E.pay+n;jpBeaconOff();dynHud(null);
    if(E.k+1<E.L.length){JPM.er=null;const nx=E.L[E.k+1];jmDlg('✉',l.name,'Entregado','<p>'+(l.say||'«Justo a tiempo.»')+'</p><p class="sub">Siguiente: '+nx.item+' → '+nx.name+'.</p>',[['Lo llevo',()=>jpErrandLeg(E.who,E.L,E.k+1,pay)]]);}
    else{JPM.er=null;const z=jpz();z.ers++;save();cyPay(pay,'Recados entregados');qAdd('kl',1,'Recados');qAdd('ar',1,'Recados');jmDlg('✉',l.name,'Todo entregado','<p>'+(l.say||'«Gracias.»')+'</p>',[['Seguir',()=>{}]]);}}}
// ---------- los datos de la ciudad principal
const JPE={
 atenas:[
  {at:['mercado',-14,10],who:'Un cortador de raíces (rhizotómos)',intro:'El sacerdote del Asclepieion espera estas hierbas para un enfermo. ¡Corre, que se marchitan!',legs:[
    {to:'asklepieion',dx:8,dz:-6,name:'el Asclepieion',item:'unas hierbas (urgente)',urg:1,say:'El sacerdote las coge: «Bien. Ahora, esta tablilla al alfarero del Cerámico: necesito exvotos de barro, piernas y brazos, para los que se curan.» (Los enfermos dejaban figuras de la parte curada; en Corinto se han hallado cientos.)'},
    {to:'ceramico',dx:20,dz:10,name:'el alfarero del Cerámico',item:'una tablilla con el pedido',say:'«¡Exvotos! Esta semana no paro. Lleva este aríbalo de aceite a la palestra: me lo ha pedido un atleta.»'},
    {to:'palestra',dx:6,dz:6,name:'la palestra',item:'un aríbalo de aceite (frágil)',frag:1,say:'El atleta se unta y se cubre de polvo fino antes de luchar: así lo dicen los vasos pintados y Luciano (Anacarsis 2, posterior).'}]},
  {at:['poikile',8,-14],who:'Un naviero de Mileto',intro:'Esta carta tiene que llegar al ágora del Pireo antes de que zarpe mi socio. Es lejos: si tienes caballo, mejor.',legs:[
    {to:'pir_agora',dx:10,dz:6,name:'el ágora del Pireo',item:'una carta sellada',say:'El socio lee y escribe una respuesta en el acto: «A Zea, al arsenal: que me guarden cuerdas para la nave.» (El ágora del Pireo era la de Hipodamo, con calles en cuadrícula.)'},
    {to:'pir_zea',dx:8,dz:-8,name:'el arsenal de Zea',item:'un pedido de cuerdas',urg:1,say:'«Cuerdas de esparto y de lino, apuntado.» Las inscripciones de los arsenales (IG II² 1604-1632, algo posteriores) cuentan trirreme por trirreme lo que tenía cada una.'}]},
  {at:['mercado',12,-12],who:'Un vendedor de aceite',intro:'El gimnasiarca de la Academia me ha pedido aceite para los efebos. La ánfora pesa y es frágil: no saltes.',legs:[
    {to:'academia',dx:12,dz:12,name:'la Academia',item:'una ánfora de aceite (frágil)',frag:1,say:'«Aceite para untarse, no para comer.» Junto a la Academia crecen los olivos sagrados de Atenea (moriai), de los que sale el aceite de premio de las Panateneas.'},
    {to:'cinosarges',dx:8,dz:8,name:'el Cinosarges',item:'una carta del gimnasiarca',say:'El Cinosarges era el gimnasio de los hijos de padre o madre no atenienses; allí enseñará Antístenes, el maestro de los cínicos.'}]}],
 roma:[
  {at:['ro_subura',10,10],who:'Un vendedor de remedios (pharmacopola)',intro:'Los sacerdotes de Esculapio, en la isla del Tíber, esperan estas hierbas. ¡Deprisa!',legs:[
    {to:'ro_isla',dx:6,dz:6,name:'el templo de Esculapio',item:'unas hierbas (urgente)',urg:1,say:'«A tiempo.» A la isla llevaban los amos a los esclavos enfermos; Claudio decidió que, si se curaban, quedaban libres (Suetonio, Claudio 25).'},
    {to:'ro_macellum',dx:8,dz:-8,name:'el mercado (macellum)',item:'una lista de lo que piden los enfermos',say:'«Caldo, huevos y pan blanco», lee el tendero. Celso (De la medicina, siglo I) recomienda dietas suaves para los enfermos.'}]},
  {at:['ro_basilica_emilia',10,14],who:'Un comerciante de grano',intro:'Una carta para mi socio en el puerto del Tíber. Si sale la barca sin ella, pierdo el negocio.',legs:[
    {to:'ro_emporio',dx:8,dz:8,name:'el puerto del Emporio',item:'una carta sellada',urg:1,say:'«¡Justo a tiempo!» Las barcas (naves caudicariae) subían el grano de Ostia remolcadas desde la orilla.'},
    {to:'ro_horrea',dx:8,dz:8,name:'los almacenes de Galba',item:'un recibo de grano',say:'Los almacenes de Galba (horrea Galbana) guardaban grano, aceite y vino; se conserva su plano en la Forma Urbis (siglo III).'}]},
  {at:['ro_emporio',-10,10],who:'Un aceitero de la Bética',intro:'Las termas nuevas del emperador Tito se inauguran este año y necesitan aceite. La ánfora es frágil: no saltes.',legs:[
    {to:'ro_termas',dx:10,dz:10,name:'las termas de Tito',item:'una ánfora de aceite (frágil)',frag:1,say:'Las termas de Tito se acabaron deprisa para este año (Suetonio, Tito 7; Dión Casio LXVI 25). Las ánforas béticas vacías acaban en el monte Testaccio, la montaña de tiestos junto al Emporio.'},
    {to:'ro_paz',dx:8,dz:8,name:'la biblioteca del templo de la Paz',item:'un rollo que devolver',say:'Vespasiano puso una biblioteca en su templo de la Paz (Aulo Gelio V 21,9, posterior).'}]}]};
const JPGAMES={atenas:[[['mercado',18,16],['petteia','pares','tabas'],'Un tendero aburrido'],[['palestra',-12,8],['ostra','pares'],'Unos chicos de la palestra'],[['pir_agora',-12,-10],['petteia','tabas','pares'],'Un marinero en tierra']],
  roma:[[['ro_basilica_julia',6,-14],['latr','tabas','pares'],'Un desocupado de la basílica'],[['ro_subura',-12,8],['mica','pares','tabas'],'Un tabernero de la Subura'],[['ro_compitum',8,8],['nuces','pares'],'Unos niños del barrio']]};
const JPRIDE={atenas:{at:['dipilon',-40,-30],who:'Lisanias, jinete de la caballería',pts:[['demosion_sema',0,30],['academia',40,60],['colono',0,40],['eridano',-20,30]]},
  roma:{at:['ro_appia',-30,-30],who:'Un caballero (eques) de paseo',loop:170}};
// ---------- construir lo de cada mapa la primera vez que llegas
function jpBuildMain(){const m=MODE==='roma'?'roma':'atenas';
  const R=JPRIDE[m];{const p=jpAt(R.at[0],R.at[1],R.at[2]);if(p){let pts=R.pts?R.pts.map(q=>jpAt(q[0],q[1],q[2])).filter(Boolean):jpLoop(p[0]+60,p[1]+60,R.loop,5);if(pts&&pts.length>=3)jpRiderSpot(p[0],p[1],R.who,pts,jpRO()?JPR_TXT.R:JPR_TXT.A);}}
  for(const g of JPGAMES[m]){const p=jpAt(g[0][0],g[0][1],g[0][2]);if(p)jpGameSpot(p[0],p[1],g[1],g[2]);}
  for(const e of JPE[m]){const p=jpAt(e.at[0],e.at[1],e.at[2]);if(p)jpErrandSpot(p[0],p[1],e.who,e.legs,e.intro);}}
function jpBuildIsl(I){const A=mtmAnchor(I),ro=jpRO(),h=jpHash(I.id),sp=(dx,dz)=>jpFree(A.x+dx,A.z+dz,1.2);
  // jinete: un lazo por el campo, si hay sitio
  {const[x,z]=sp(46,-34);const pts=jpLoop(x+70,z-50,150,5);if(pts)jpRiderSpot(x,z,ro?'Un jinete de '+I.name:'Un jinete de '+I.name,pts,(ro?JPR_TXT.R:JPR_TXT.A),['#4a3020','#6a4a2a','#2a2420','#8a6a4a'][h%4]);}
  // una mesa de juego
  {const[x,z]=sp(-22,18);const L=ro?[['latr','tabas','pares'],['mica','pares'],['nuces','tabas']][h%3]:[['petteia','tabas','pares'],['ostra','pares'],['petteia','pares']][h%3];jpGameSpot(x,z,L,ro?'Unos jugadores':'Unos jugadores');}
  // un recado entre dos lugares del destino
  {const[x,z]=sp(24,-10);const P=PLACES.filter(p=>Math.hypot(p.x-x,p.z-z)>90&&Math.hypot(p.x-x,p.z-z)<650&&Math.abs(floorAt(p.x,p.z))<400);
    if(P.length>=2){P.sort((a,b)=>jpHash(a.id)-jpHash(b.id));const a=P[0],b=P.find(q=>q!==a&&Math.hypot(q.x-a.x,q.z-a.z)>80)||P[1];const nm=p=>p.name||p.title||'el sitio indicado';
      const it=ro?[['una carta sellada',0,0],['unas hierbas para un enfermo (urgente)',1,0],['una ánfora de vino (frágil)',0,1]]:[['una carta sellada',0,0],['unas hierbas para un enfermo (urgente)',1,0],['una ánfora de aceite (frágil)',0,1]];const i1=it[h%3],i2=it[(h+1)%3];
      jpErrandSpot(x,z,ro?'Un mercader':'Un mercader',[{to:[a.x,a.z],name:nm(a),item:i1[0],urg:i1[1],frag:i1[2]},{to:[b.x,b.z],name:nm(b),item:i2[0],urg:i2[1],frag:i2[2]}],'¿Me haces un favor? Hay que llevar dos cosas, una después de otra, y no tengo a nadie.');}}}
function jpTick(dt){if(typeof state==='undefined'||!state||ui==='start')return;jpRaceTick(dt);jpErrandTick(dt);JPM.t+=dt;if(JPM.t<2)return;JPM.t=0;
  if(!PLACES.length||!mapaTierra())return;const I=jpIsl(),k=I?I.id:'main';if(JPM.done.has(k))return;if(!I&&player.x>8000)return;JPM.done.add(k);
  if(I)jpBuildIsl(I);else jpBuildMain();if(typeof jpBuild2==='function')jpBuild2(I);}
{const f=gfTick;gfTick=function(dt){const r=f.apply(this,arguments);try{jpTick(dt);}catch(e){if(!JPM.err){JPM.err=String(e).slice(0,160);console.warn('jpm',e);}}return r;};}
function jpReport(){const z=state&&jpz();return 'Juego en los mapas: '+JPM.done.size+' mapas preparados · '+JPM.n.rider+' jinetes, '+JPM.n.game+' mesas, '+JPM.n.er+' recados'+(z?' · ganadas '+z.races+' carreras, '+z.games+' partidas, '+z.ers+' recados':'')+(JPM.race?' · CARRERA':'')+(JPM.er?' · RECADO':'')+(JPM.err?' · ERROR '+JPM.err:'');}
