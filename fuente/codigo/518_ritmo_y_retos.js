// ============================================================ CORRER CON RITMO Y RETOS CON MEDALLA (v541; propuestas 1, 4 y 12 de diversión)
//  1. Ritmo (en toda la ciudad y en los tres modos): correr encadenando obstáculos —un murete, un escalón, un salto de un borde— y las
//     bajadas dan impulso, hasta un 18 % más deprisa. Chocar o pararse lo corta. Saltar en llano no cuenta. El sendero del Licabeto tiene
//     el suyo y aquí no se mete. Una rayita bajo el punto de mira lo enseña cuando hay.
//  2. Retos: cinco recorridos por modo, de uno a dos minutos, con obstáculos que se ponen al empezar y se quitan al acabar (cestos,
//     bancos, troncos; siempre se pueden rodear), corona o medalla y tu propia sombra. Con «Persecuciones: ninguna» se hacen igual: nadie persigue.
//     El recorrido lo calcula acxRuta por donde de verdad se puede pasar. Oro, plata y bronce salen de los metros (rtoV).
//     Los propone un corredor en cada ciudad (RTO_QUIEN); en Atenas y Roma también están en el menú de Esc.
// Partida: state.rto = {id: {t, m, n, p:[[x,z]…]}}. Prefijos rit y rto. ?rto=0 quita los retos; ?rit=0, el ritmo. Prueba: rtoBot(id); rtoReport().
const RIT={on:ACX.on&&!/[?&]rit=0/.test(location.search),R:0,air:null,v0:0,el:null,n:0,tr:0};
function ritMas(k,t){if(RIT.R<0.05&&k>0.1)RIT.n=0;RIT.n++;RIT.R=Math.min(1,RIT.R+k);RIT.q=1.6;if(t)try{sfxLyre(392,[[0,2,4,7,9,12][Math.min(5,RIT.n-1)]],0.028,0.07);}catch(e){}}
function ritTick(dt){const P=player;let ok=ui==='play';try{if(MOUNT.riding||FLY.on||BOAT.on||(typeof LKB!=='undefined'&&LKB.S))ok=false;}catch(e){}if(!ok){RIT.R=0;RIT.air=null;ritPinta();return;}
  const v=Math.hypot(GF.vx||0,GF.vz||0),y=floorAt(P.x,P.z);
  // en el aire: ¿ha pasado por encima de algo?
  if(!P.grounded){if(!RIT.air)RIT.air={y0:P.feet,hi:y,t:0,vt:false};const A=RIT.air;A.t+=dt;A.hi=Math.max(A.hi,y);try{if(VT.on)A.vt=true;}catch(e){}}
  else if(RIT.air){const A=RIT.air;RIT.air=null;if(v>6.5&&A.t>0.15&&A.t<2.2&&(A.vt||A.hi-Math.max(A.y0,y)>0.3||Math.abs(y-A.y0)>0.35))ritMas(0.24,true);}
  // cuesta abajo, corriendo
  if(P.grounded&&v>8&&!RIT.air){const e=1.2,h=floorAt(P.x+GF.vx/v*e,P.z+GF.vz/v*e)-y;if(h<-0.13&&h>-1.2)RIT.R=Math.min(1,RIT.R+dt*0.16);}
  // un choque: de correr a casi nada en un instante
  if(P.grounded&&RIT.v0>7&&v<RIT.v0*0.45&&RIT.R>0.1&&keys.w){if(!(typeof mejTiene==='function'&&mejTiene('sandalias')))RIT.R*=0.35;}
  RIT.v0+=(v-RIT.v0)*Math.min(1,dt*14);RIT.q=(RIT.q||0)-dt;if(RIT.q<0)RIT.R=Math.max(0,RIT.R-dt*(v>7?0.075:0.7));
  if(RIT.R>0.55&&v>9&&P.grounded&&typeof gf6Dust==='function'&&Math.random()<dt*9)try{gf6Dust(1,'#cdb791',0.4,0.5);}catch(e){}
  ritPinta();}
function ritPinta(){let e=RIT.el;const on=RIT.R>0.04&&ui==='play';if(!e){if(!on)return;e=RIT.el=document.createElement('div');e.id='ritBar';e.style.cssText='position:fixed;left:50%;top:calc(50% + 34px);width:74px;height:4px;margin-left:-37px;border-radius:3px;background:rgba(20,14,10,.4);z-index:9;pointer-events:none;transition:opacity .3s';e.innerHTML='<i style="display:block;height:100%;border-radius:3px;background:#ffd870;width:0"></i>';document.body.appendChild(e);}
  const o=on?'1':'0';if(e.style.opacity!==o)e.style.opacity=o;const w=Math.round(RIT.R*100)+'%';if(on&&e.firstChild.style.width!==w)e.firstChild.style.width=w;}
if(RIT.on){const f=v2Spd;v2Spd=function(){const k=f.apply(this,arguments);return RIT.R>0&&keys.run?k*(1+0.18*RIT.R):k;};}

// ---------------------------------------------------------------- los retos
const RTO={on:ACX.on&&!/[?&]rto=0/.test(location.search),npc:null,G:null,M:null,bot:null};
// (MODE no es el definitivo mientras se carga el código: todo lo que depende del modo se mira al usarlo)
const rtoV=k=>(MODE==='tebas'?{oro:10,plata:8.2}:{oro:9.6,plata:7.8})[k],rtoN=m=>MODE==='atenas'?['','corona de bronce','corona de plata','corona de oro'][m]:['','bronce','plata','oro'][m];
const RTO_T={atenas:[
  {id:'panat',t:'El camino de las Panateneas',at:['krene','doce','eleusinion','propileos'],d:'De la fuente del Dípilon a los Propileos, cuesta arriba al final.',h:'Por aquí sube cada cuatro años la gran procesión con el peplo de Atenea. Los caballos y los corredores con antorcha también usan este camino.'},
  {id:'mercado',t:'Mañana de mercado',at:['horos','mercado','poikile','eponimos','horos'],d:'Una vuelta al Ágora entre puestos.',h:'En el Ágora cada mercancía tiene su sitio: «el pescado», «los ajos», «los libros». La gente queda así: «nos vemos en los quesos».'},
  {id:'pnyx',t:'Llegar a la Asamblea',at:['estrategeion','eponimos','areopago','bema'],d:'Del Ágora a la tribuna de la Pnyx, cuesta arriba.',h:'A los que tardaban en ir a la Asamblea los empujaban con una cuerda teñida de rojo: quien llegaba manchado quedaba en evidencia (Aristófanes, <i>Acarnienses</i> 22).'},
  {id:'vuelta',t:'Al pie de la Roca',at:['eleusinion','odeion','teatro','asklepieion'],d:'Media vuelta a la Acrópolis, por el este.',h:'Un camino rodea la Acrópolis por abajo. Unas décadas después alguien grabará en la roca cuánto mide: cinco estadios y dieciocho pies.'},
  {id:'halade',t:'¡Al mar, iniciados!',at:['odeion','asklepieion','demo_kollytos','puerta_halade'],d:'Del Odeón a la puerta que mira al mar.',h:'«¡Al mar, iniciados!» es el grito del segundo día de los Misterios: todos corren a la playa a purificarse.'}],
 roma:[
  {id:'miliario',t:'Del Miliario al Anfiteatro',at:['ro_miliario','ro_arco_augusto','ro_lacus','ro_coliseo'],d:'El Foro entero, por la Vía Sacra.',h:'El Miliario de Oro lo puso Augusto en el 20 a.C. Desde él se cuentan, en teoría, todos los caminos del Imperio.'},
  {id:'subura',t:'La Subura',at:['ro_insulae','ro_subura','ro_paz','ro_curia'],d:'De las ínsulas al Foro, cuesta abajo y con gente.',h:'La Subura es el barrio más ruidoso de Roma. Julio César vivió en ella de joven, en una casa modesta (Suetonio, <i>César</i> 46).'},
  {id:'capitolio',t:'El Clivus Capitolinus',at:['ro_arco_augusto','ro_arco_tiberio','ro_clivus','ro_jupiter'],d:'Corto y empinado, hasta el templo de Júpiter.',h:'Es la última cuesta del triunfo. El general bajaba del carro y subía a dejar su corona de laurel en el regazo de Júpiter.'},
  {id:'puentes',t:'Los dos puentes de la isla',at:['ro_marcelo','pons_fabricio','ro_isla','pons_cestio'],d:'Del teatro de Marcelo a la otra orilla del Tíber.',h:'El puente Fabricio es del 62 a.C. y sigue en pie con sus arcos de entonces. En la isla está el templo de Esculapio: allí se duerme esperando un sueño que cure.'},
  {id:'emporio',t:'El grano del Emporio',at:['ro_portuno','ro_hercules','pons_sublicio','ro_emporio'],d:'La orilla del río, hasta los muelles.',h:'Las ánforas de aceite que llegan de la Bética se rompen y se apilan aquí al lado. El montón acabará siendo una colina: el Testaccio.'}],
 tebas:[
  {id:'muelle',t:'El recado del muelle',at:['puerto','mercado','ladrillos','luxor'],d:'La orilla entera, del muelle al templo de Luxor.',h:'En la fiesta de Opet, la estatua de Amón va de Karnak a Luxor en barca, y la gente la sigue por esta orilla entre música y puestos de comida.'},
  {id:'barrios',t:'Por las callejuelas',at:['forasteros','ciudad','talleres','teb_procesion'],d:'De la calle de los de fuera a los talleres.',h:'Las calles de una ciudad egipcia son estrechas a propósito: dan sombra. La vida se hace en el patio y en el tejado.'},
  {id:'carneros',t:'La avenida de los carneros',at:['teb_procesion','mut','avenida_carneros','eje_sur'],d:'De la ciudad a la puerta sur de Karnak.',h:'El carnero es el animal de Amón. Entre las patas de cada estatua, pequeñito, está el rey: lo protege el dios.'},
  {id:'oeste',t:'Los templos del oeste',at:['rameseo','templo_amenhotep','colosos'],d:'Del templo de Ramsés a los colosos de Amenhotep.',h:'El templo de los colosos fue el mayor de esta orilla. Menos de un siglo después de Ramsés estará casi en ruinas, y sus piedras, en otros templos.'},
  {id:'cima',t:'El camino de los obreros',at:['deir_medina','montana','valle_reyes'],d:'De la aldea al Valle, por encima de la montaña.',h:'Los obreros de las tumbas subían por aquí cada diez días, dormían en unas chozas de la cima y bajaban al Valle. El camino se sigue usando.'}]};
const rtoL=()=>RTO_T[MODE]||[],rtoQ=()=>RTO_QUIEN[MODE];
const RTO_QUIEN={atenas:{at:'doce',dx:9,dz:7,n:'Dromeo',s:'corredor',look:{chiton:'#c89a4a'},t:'«He corrido en Nemea y en el Istmo, y he perdido en los dos sitios. Pero esta ciudad me la sé piedra a piedra. ¿Te la juegas contra el reloj de agua?»'},
 roma:{at:'ro_miliario',dx:8,dz:10,n:'Celer',s:'mensajero',look:{chiton:'#b8543a'},t:'«Celer, “el rápido”. Me lo pusieron de broma, y me lo tuve que ganar. Llevo cartas de punta a punta de Roma. ¿Cuánto tardarías tú?»'},
 tebas:{at:'puerto',dx:16,dz:12,n:'Sejsu',s:'recadero del muelle',look:{},t:'«Mi nombre quiere decir “el que corre”. Bueno, casi. Llevo recados del muelle a los templos y nadie los lleva antes. ¿Quieres probar?»'}};
function rtoZ(){if(!state.rto||typeof state.rto!=='object')state.rto={};return state.rto;}
const rtoSit=id=>PLACES.find(p=>p.id===id);
const rtoT=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')+'.'+Math.floor(t*10%10);
const rtoRnd=s=>{let a=s;return()=>{a=(a*16807)%2147483647;return a/2147483647;};};
// el camino entero: de sitio en sitio. cb(camino) o cb(null)
function rtoCamino(D,cb){const S=D.at.map(rtoSit).filter(Boolean);if(S.length<2)return cb(null);const f=S.map(p=>findFree(p.x,p.z,0.8));let P=[f[0]],i=1;const sig=()=>{if(i>=f.length)return cb(acxLargo(P)>90?P:null);const a=P[P.length-1],b=f[i];acxRuta(a[0],a[1],b[0],b[1],Q=>{if(Q&&Q.length>1){const l=Q[Q.length-1],r=Math.hypot(l[0]-b[0],l[1]-b[1]);if(r<45||i<f.length-1)P=P.concat(Q.slice(1));RTO.falta=RTO.falta||{};if(r>45)RTO.falta[D.id+':'+i]=Math.round(r);}i++;sig();},{max:26000,cerca:9,medio:true});};sig();}
// los obstáculos: cada 18-26 m, uno bajo que se salta (0,72-0,8 m) y deja hueco a un lado
function rtoPone(P,D){const g=new THREE.Group(),G={g,pl:[],s:[]},r=rtoRnd(D.id.length*977+D.at.length*31+7),L=acxLargo(P);g.userData.noMerge=1;const m=[lam('#7a5636'),lam('#b98a54'),lam('#a89a80'),lam('#b8643a')];
  for(let s=26;s<L-16;s+=18+r()*9){const q=acxEn(P,s),lat=(r()-0.5)*2.2,x=q[0]+Math.cos(q[2])*lat,z=q[1]-Math.sin(q[2])*lat,W=2+r()*0.8,h=0.72+r()*0.08,y=terrainH(x,z),y0=floorAt(x,z);const t={x,z};resolve(t,0.8);if(Math.hypot(t.x-x,t.z-z)>0.5)continue;const e=1.1,sl=Math.abs(floorAt(x+Math.sin(q[2])*e,z+Math.cos(q[2])*e)-floorAt(x-Math.sin(q[2])*e,z-Math.cos(q[2])*e));if(sl>0.6||y0-y>0.4)continue;   // en cuesta no: por el lado de abajo no se podría saltar
    const c=new THREE.Group();c.position.set(x,y0,z);c.rotation.y=q[2];const k=Math.floor(r()*4);
    if(k===0){const t=new THREE.Mesh(new THREE.CylinderGeometry(h/2,h/2*1.06,W,10),m[0]);t.rotation.z=Math.PI/2;t.position.y=h/2;c.add(t);}
    else if(k===1){for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.28,h,10),m[1]);b.position.set((i-1)*W/3,h/2,0);c.add(b);}}
    else if(k===2){box(W,0.14,0.6,m[2],0,h-0.07,0,c);box(0.2,h-0.14,0.5,m[2],-W/2+0.25,(h-0.14)/2,0,c);box(0.2,h-0.14,0.5,m[2],W/2-0.25,(h-0.14)/2,0,c);}
    else{box(W,h*0.5,0.7,m[0],0,h*0.25,0,c);box(W*0.62,h*0.5,0.6,m[3],0.1,h*0.75,0,c);}
    c.traverse(o=>{if(o.isMesh)o.castShadow=true;});g.add(c);const a=q[2],n=platforms.length;addPlat(x,z,W,0.72,a,y0+h);G.pl.push(platforms[n]);G.s.push([s,lat]);}
  PLGR.n=-1;scene.add(g);return G;}
function rtoQuitaObs(G){if(!G)return;scene.remove(G.g);G.g.traverse(o=>{if(o.isMesh)o.geometry.dispose();});for(const p of G.pl){const i=platforms.indexOf(p);if(i>=0)platforms.splice(i,1);}PLGR.n=-1;}
const _rtoO=new THREE.Object3D();
function rtoHuellas(E){let M=RTO.M;if(!M){const g=new THREE.CircleGeometry(0.2,10);g.rotateX(-Math.PI/2);M=RTO.M=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({color:'#ffb52e',transparent:true,opacity:0.85,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),26);M.frustumCulled=false;Object.assign(M.userData,{noMerge:1,noInst:1,keep:1,noCol:1});}
  if(!E){scene.remove(M);return;}if(M.parent!==scene)scene.add(M);for(let i=0;i<26;i++){const s=(Math.floor(E.s/2.6)+2+i)*2.6;if(s>E.L){_rtoO.scale.setScalar(0.001);}else{const q=acxEn(E.P,s);_rtoO.position.set(q[0],floorAt(q[0],q[1])+0.06,q[1]);_rtoO.rotation.set(0,q[2],0);_rtoO.scale.set(0.7,1,1.5);}_rtoO.updateMatrix();M.setMatrixAt(i,_rtoO.matrix);}M.instanceMatrix.needsUpdate=true;}
const rtoFade=f=>{typeof swFade==='function'&&$('swFade')?swFade(f):f();};
function rtoGo(id,bot){const D=rtoL().find(d=>d.id===id);if(!D||!RTO.on||ACX.act||ui!=='play')return false;const E={id:'reto',D,f:0,t:0,s:0,k:0,r:[],rt:0,off:0,tick(dt){rtoTick(E,dt);},fin(){rtoQuitaObs(E.G);E.G=null;rtoHuellas(null);if(E.gh){scene.remove(E.gh);E.gh.material.dispose();E.gh=null;}acxQuita(E.b);}};ACX.act=E;RTO.bot=bot?{}:null;
  rtoCamino(D,P=>{if(ACX.act!==E)return;if(!P){acxPara();toast('<span class="label">'+D.t+'</span><br>Hoy no se puede pasar por ahí.');return;}E.P=P;E.L=acxLargo(P);E.oro=E.L/rtoV('oro');E.plata=E.L/rtoV('plata');
    const pon=()=>{if(ACX.act!==E)return;E.G=rtoPone(P,D);rtoSalida(E);};bot?pon():rtoFade(pon);});return true;}
function rtoSalida(E){const P=E.P,q=acxEn(P,4);player.x=P[0][0];player.z=P[0][1];player.feet=floorAt(player.x,player.z);player.camY=player.feet+player.eye;player.vy=0;player.yaw=Math.atan2(player.x-q[0],player.z-q[1]);player.pitch=0;GF.vx=GF.vz=0;RIT.R=0;E.f=1;E.c=3;E.c0=0;E.t=0;E.s=0;E.r=[];E.rt=0;try{if(AGL)AGL.st=1,AGL.ex=false;}catch(e){}rtoHuellas(E);acxQuita(E.b);{const o={P,o:[]};enmMeta(o);E.b=o.o[0]||null;}
  const z=rtoZ()[E.D.id];if(E.gh){scene.remove(E.gh);E.gh=null;}if(z&&z.p&&z.p.length>3){const m=new THREE.SpriteMaterial({map:dustTex(),color:'#bfe0ff',transparent:true,opacity:0.7,depthWrite:false,blending:THREE.AdditiveBlending});E.gh=new THREE.Sprite(m);E.gh.scale.set(0.9,1.9,1);E.gh.visible=false;scene.add(E.gh);}}
function rtoTick(E,dt){const P=player;if(E.f===0){acxHud({t:E.D.t,m:'Midiendo el recorrido…'});return;}
  const dejar=['3','Dejarlo',()=>acxPara()];
  if(E.f===1){E.c-=dt;const n=Math.ceil(E.c);if(n!==E.c0&&n>0){E.c0=n;try{sfxTap();}catch(e){}}P.x=E.P[0][0];P.z=E.P[0][1];GF.vx=GF.vz=0;acxHud({t:E.D.t,n:n>0?String(n):'¡Ya!',m:'Oro '+rtoT(E.oro)+' · plata '+rtoT(E.plata),b:[dejar]});if(E.c<=0){E.f=2;try{sfxWhistle();}catch(e){}}return;}
  if(E.f===3){E.c-=dt;const z=rtoZ()[E.D.id];acxHud({t:E.res,n:rtoT(E.t),m:E.msg,b:[['1','Otra vez, contra mi sombra',()=>rtoFade(()=>ACX.act===E&&(E.G||(E.G=rtoPone(E.P,E.D)),rtoSalida(E)))],['2','Otro reto',()=>{acxPara();rtoMenu();}],dejar]});if(E.c<=0)acxPara();return;}
  E.t+=dt;if(RTO.bot)rtoBotTick(E,dt);
  // por dónde vas: el punto del camino más cercano, un poco por delante de donde estabas
  let bs=E.s,bd=1e9;for(let s=Math.max(0,E.s-4);s<Math.min(E.L,E.s+9);s+=0.8){const q=acxEn(E.P,s),d=Math.hypot(q[0]-P.x,q[1]-P.z);if(d<bd-0.01){bd=d;bs=s;}}
  if(bd>5)for(let s=E.s+9;s<Math.min(E.L,E.s+90);s+=1.5){const q=acxEn(E.P,s),d=Math.hypot(q[0]-P.x,q[1]-P.z);if(d<1.8){bd=d;bs=s;}}   // un atajo de verdad: has vuelto al camino más adelante
  if(bd<8&&bs>E.s)E.s=bs;E.off=bd;
  if(Math.floor(E.s/2.6)!==E.k){E.k=Math.floor(E.s/2.6);rtoHuellas(E);}
  try{if(keys.run&&!AGL.ex)AGL.st=Math.min(1,AGL.st+dt*0.55/agMax());}catch(e){}   // en un reto el aguante dura el doble
  E.rt-=dt;if(E.rt<=0&&E.r.length<700){E.rt+=0.4;E.r.push([Math.round(P.x*10)/10,Math.round(P.z*10)/10]);}
  if(E.gh){const p=rtoZ()[E.D.id].p,i=Math.floor(E.t/0.4),k=E.t/0.4-i;if(i<p.length-1){const x=lerp(p[i][0],p[i+1][0],k),z=lerp(p[i][1],p[i+1][1],k);E.gh.position.set(x,floorAt(x,z)+0.95,z);E.gh.visible=true;}else E.gh.visible=false;}
  const m=E.P[E.P.length-1];if(E.s>E.L-12&&Math.hypot(P.x-m[0],P.z-m[1])<3.4){rtoFin(E);return;}
  if(E.t>E.L/2.2){acxPara();toast('<span class="label">'+E.D.t+'</span><br>Sin prisa también se llega. Otro día lo intentas.');return;}
  acxHud({t:rtoT(E.t),n:Math.max(0,Math.round(E.L-E.s))+' m',m:E.off>16?'Te has salido: vuelve a las huellas doradas.':E.t<5?'Salta los obstáculos sin pararte: encadenarlos te hace correr más.':'',b:E.off>16?[['1','Volver al camino',()=>{const q=acxEn(E.P,E.s);P.x=q[0];P.z=q[1];P.feet=floorAt(P.x,P.z);P.camY=P.feet+P.eye;}],dejar]:[]});}
function rtoFin(E){const z=rtoZ(),a=z[E.D.id]||(z[E.D.id]={t:0,m:0,n:0}),med=E.t<=E.oro?3:E.t<=E.plata?2:1,rec=!a.t||E.t<a.t,up=med-a.m,prim=!a.n;a.n++;if(RTO.bot){E.f=3;E.c=0.1;E.res='bot';E.msg='';RTO.ult={id:E.D.id,t:E.t,L:E.L,med};return;}
  if(rec){a.t=Math.round(E.t*10)/10;a.p=E.r;}if(up>0){a.m=med;acxPaga(up*2,'ar',up,E.D.t);}try{save();}catch(e){}try{sfxLyre(330,[0,4,7,12,16].slice(0,2+med),0.07,0.13);}catch(e){}try{nlog('reto',E.D.id+' · '+rtoT(E.t)+' · '+rtoN(med));}catch(e){}
  rtoHuellas(null);acxQuita(E.b);E.f=3;E.c=16;E.res='¡'+rtoN(med)[0].toUpperCase()+rtoN(med).slice(1)+'!';E.msg=(prim?'':rec?'Tu mejor marca. ':'Tu mejor: '+rtoT(a.t)+'. ')+(med<3?'Para '+(med===2?'el oro':'la plata')+': '+rtoT(med===2?E.oro:E.plata)+'.':'');if(prim||up>0)toast('<span class="label">'+E.D.t+'</span><br>'+E.D.h);}
// el menú: con quien los propone, o desde Esc
function rtoMenu(q){const z=rtoZ(),op=rtoL().map(d=>{const a=z[d.id];return[d.t+' <small style="opacity:.75">'+(a&&a.t?'· '+rtoN(a.m)+' · '+rtoT(a.t):'· sin correr')+'</small>',()=>rtoGo(d.id)];});
  if(MODE==='tebas'){op.push(['Ritmo de la partida: '+(rtmAv()?'Aventura':'Viaje')+' (cambiar)',()=>{rtmSet(rtmAv()?'v':'a');toast('<span class="label">Ritmo</span><br>'+(rtmAv()?'Aventura: más encuentros por el camino y textos cortos.':'Viaje: con calma y con los textos completos.'));}]);op.push(['Persecuciones: '+{si:'normales',suave:'suaves',no:'ninguna'}[acxCaza()]+' (cambiar)',()=>{rtmPon('nostos-caza',{si:'suave',suave:'no',no:'si'}[acxCaza()]);toast('<span class="label">Persecuciones</span><br>'+{si:'Normales.',suave:'Suaves: más lentas y sin perder nada.',no:'Ninguna.'}[acxCaza()]);}]);}
  op.push(['Ahora no',()=>{}]);jmDlg('🏃',q?rtoQ().n:'Retos',q?rtoQ().s:'Cinco recorridos por la ciudad','<p>'+(q?rtoQ().t:'Cada uno dura uno o dos minutos. Sigue las huellas doradas y salta lo que encuentres: si encadenas, corres más.')+'</p>'+(q?'<p class="sub">Sigue las huellas doradas y salta lo que encuentres. La segunda vez corre contigo tu sombra.</p>':''),op);}
function rtoBot(id){return rtoGo(id,true);}
function rtoBotTick(E,dt){const P=player,B=RTO.bot;B.p=(B.p||0)+dt;if(B.p>0.4){const d=Math.hypot(P.x-(B.x||0),P.z-(B.z||0));B.k=d<1.2?(B.k||0)+1:0;B.p=0;B.x=P.x;B.z=P.z;}const q=acxEn(E.P,Math.min(E.L,B.k?Math.max(0,E.s+1.4-(B.k%4)*1.1):E.s+2.4));P.yaw=Math.atan2(P.x-q[0],P.z-q[1]);keys.w=true;keys.run=true;const o=E.G&&E.G.s.find(o=>o[0]>E.s-0.3&&o[0]-E.s<2.4);if((o||Math.hypot(GF.vx,GF.vz)<1)&&P.grounded&&E.t>0.3)jump();}
if(ACX.on)gfHook('518_ritmo',function(dt){if(!state||!RIT.on)return;ritTick(Math.min(dt,0.1));});
if(RTO.on){
  // el corredor aparece al acercarse a su sitio
  slowTick(()=>{if(!state||ui!=='play'||RTO.npc||rtmClase())return;const p=rtoSit(rtoQ().at);if(!p||Math.hypot(p.x-player.x,p.z-player.z)>160)return;const f=findFree(p.x+rtoQ().dx,p.z+rtoQ().dz,1),g=acxGente(f[0],f[1],rtoQ().look);RTO.npc=g;try{const l=labelSprite(rtoQ().n,rtoQ().s,true);l.position.y=2.35;g.add(l);}catch(e){}},1200,'retos');
  gfHook('518_retos',function(dt){const g=RTO.npc;if(!g||!state||ui!=='play'||ACX.act)return;const d=Math.hypot(g.position.x-player.x,g.position.z-player.z);if(d<16)acxMira(g);const c=d<3.6&&!focus&&acxLibre();if(c){if(!RTO.v){RTO.v=1;acxHud({t:rtoQ().n,b:[['E','Hablar de carreras',()=>{acxHud(null);RTO.v=0;rtoMenu(true);}]]});}}else if(RTO.v){RTO.v=0;if(!ACX.act)acxHud(null);}});
  if(typeof gmRight==='function'){const f=gmRight;gmRight=function(d){const r=f.apply(this,arguments);try{if(!GM.page&&!rtmClase()){const g=d.querySelector('.gr .grid');if(g&&!g.querySelector('.rtoM')){const b=document.createElement('button');b.className='rtoM';b.innerHTML=(typeof gmIc==='function'?gmIc('horse'):'')+'<span class="t">Retos</span><span class="k">recorridos con medalla y tu sombra</span>';b.onclick=()=>{gmClose();setTimeout(()=>{if(ACX.act&&ACX.act.id==='reto')acxPara();rtoMenu();},60);};g.appendChild(b);}}}catch(e){acxErr('menú retos',e);}return r;};}}
function rtoReport(){const z=(state&&state.rto)||{};return 'Ritmo '+RIT.R.toFixed(2)+' · Retos: '+Object.keys(z).map(k=>k+' '+(z[k].t?rtoT(z[k].t)+' '+rtoN(z[k].m):'-')).join(', ')+(RTO.falta?' · tramos sin llegar: '+JSON.stringify(RTO.falta):'')+(RTO.ult?' · bot '+JSON.stringify(RTO.ult):'');}
