// ============================================================ LA LLEGADA (v551; análisis del 30/12, medida 1)  ·  ?llg=0 lo apaga
// Los primeros minutos de una partida nueva del modo libre, en los tres modos, con una sola voz y casi sin ventanas:
//   1 anda     un niño se ofrece a llevarte la bolsa            (caminar)
//   2 corre    …y sale corriendo con ella por las calles        (correr y saltar)
//   3 trepa    la deja en lo alto de unas cajas                 (subir de un salto a otro)
//   4 decide   qué haces con el niño: tres respuestas, y cada una trae algo distinto
//   5 paisano  en la bolsa va media prenda; la otra mitad la guarda tu paisano, que te ayudará a volver a casa
// No se puede perder: el niño va siempre a la vista. Se salta con la tecla 9 (o el botón). El guía de 157 solo sale si se elige.
// Mientras dura, los avisos van al caduceo; y en el primer cuarto de hora no se declaran incendios (175).
// La prenda es real: Eurípides, Medea 613 (sýmbola); Plauto, Poenulus 1047-1049 (tessera hospitalis). El niño y el robo son inventados.
// Partida: state.lleg = {st, done, el:'pan'|'guia'|'fuera'}. Prefijo llg, objeto LLG. Prueba: llgBot(true); llgReport().
const LLG={on:ACX.on&&!/[?&]llg=0/.test(location.search),E:null,bot:false,log:[],rev:0};
const llgZ=()=>state&&state.lleg&&typeof state.lleg==='object'?state.lleg:null;
const llgPais=()=>npcObjs.find(o=>o.data&&(o.data.id==='paisano'||(MODE==='tebas'&&/^Abdi/.test(o.data.name||''))));
const LLG_N=()=>enmM('Lisias','Gaya','Huy');
const llgT=(a,b)=>isTouch?b:a;
function llgDi(E,t,ms){E.msg=t;E.msgT=performance.now()+(ms||6000);}
// una zona llana y libre cerca de (x,z), para las cajas
function llgLlano(x,z){for(let i=0;i<60;i++){const a=i*2.4,r=9+i*0.22,X=x+Math.sin(a)*r,Z=z+Math.cos(a)*r;if(!isFree(X,Z,2.8)||riverWater(X,Z)!==null)continue;const y=floorAt(X,Z);let mal=typeof SEA_Y!=='undefined'&&y<SEA_Y;for(const q of[[2.6,0],[-2.6,0],[0,2.6],[0,-2.6]])if(Math.abs(floorAt(X+q[0],Z+q[1])-y)>0.45)mal=true;if(!mal)return[X,Z];}return null;}
// el recorrido: de donde estás a la zona de las cajas, dando un rodeo si está demasiado cerca
function llgCamino(E,cb){const n=llgPais();if(!n)return cb(null);const T=llgLlano(n.x,n.z);if(!T)return cb(null);const x0=player.x,z0=player.z,D=Math.hypot(T[0]-x0,T[1]-z0),va=()=>LLG.E===E;
  const L=[];if(D>80)L.push(null);const mx=(x0+T[0])/2,mz=(z0+T[1])/2,b=Math.atan2(T[0]-x0,T[1]-z0);for(const r of[58,45,72,32])for(const k of[1.57,-1.57,0.9,-0.9,2.4,-2.4])L.push([mx+Math.sin(b+k)*r,mz+Math.cos(b+k)*r]);L.push(null);let mn=105;
  const pr=i=>{if(!va())return;if(i>=L.length){if(mn>80){mn=72;return pr(0);}return cb(null);}const w=L[i];if(!w){acxRuta(x0,z0,T[0],T[1],P=>{if(!va())return;if(P&&acxLargo(P)>(mn>80?85:30)&&acxLargo(P)<230)cb(P,T);else pr(i+1);},{max:5000,cerca:2});return;}
    if(!isFree(w[0],w[1],0.8))return pr(i+1);
    acxRuta(x0,z0,w[0],w[1],A=>{if(!va())return;if(!A||acxLargo(A)>130)return pr(i+1);const m=A[A.length-1];acxRuta(m[0],m[1],T[0],T[1],B=>{if(!va())return;const l=B?acxLargo(A)+acxLargo(B):0;if(!B||l<mn||l>210)return pr(i+1);cb(A.concat(B.slice(1)),T);},{max:3500,cerca:2});},{max:3500,cerca:3});};pr(0);}
function llgBolsa(){const g=new THREE.Group(),m=lam('#a8743a'),q=new THREE.Mesh(new THREE.SphereGeometry(0.2,10,8),m);q.scale.set(1,0.85,0.8);g.add(q);const c=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.022,6,14),lam('#5a3a22'));c.position.y=0.2;g.add(c);g.userData.noMerge=1;return g;}
function llgCajas(E){const P=E.P,T=E.T,a0=acxEn(P,E.L)[2];let a=a0;   // que la pila y el sitio donde se cae al otro lado queden libres
  for(const k of[0,0.5,-0.5,1,-1,1.6,-1.6,2.3,-2.3,3.1]){let ok=true;for(let s=-2.2;s<=4.6&&ok;s+=0.7){const X=T[0]+Math.sin(a0+k)*s,Z=T[1]+Math.cos(a0+k)*s;if(!isFree(X,Z,0.95)||Math.abs(floorAt(X,Z)-floorAt(T[0],T[1]))>0.7)ok=false;}if(ok){a=a0+k;break;}}
  const g=new THREE.Group(),y=floorAt(T[0],T[1]);g.userData.noMerge=1;E.pl=[];const M=[lam('#8a6238'),lam('#7a5636'),lam('#9a7044')],bo=lam('#5a3c24');
  for(let i=0;i<3;i++){const h=0.7*(i+1),x=T[0]+Math.sin(a)*(i*1.15+0.4),z=T[1]+Math.cos(a)*(i*1.15+0.4);for(let k=0;k<=i;k++){const c=new THREE.Group();c.position.set(x,y+0.35+k*0.7,z);c.rotation.y=a;box(1.7,0.68,1.12,M[(i+k)%3],0,0,0,c);for(const s of[-0.8,0.8])box(0.08,0.7,1.16,bo,s,0,0,c);g.add(c);}
    const n=platforms.length;addPlat(x,z,1.7,1.15,a,y+h);E.pl.push(platforms[n]);E.top=[x,z,y+h];}
  g.traverse(o=>{if(o.isMesh)o.castShadow=true;});scene.add(g);E.cj=g;PLGR.n=-1;E.a=a;}
function llgGo(st){if(!LLG.on||!state||LLG.E||ACX.act)return false;const z=state.lleg=llgZ()||{st:1};z.st=st||1;
  const E={id:'llegada',f:0,t:0,te:0,s:3.5,v:0,o:[],msg:'',msgT:0,tick(dt){E.t+=dt;E.te+=dt;llgTick(E,dt);},fin(){llgQuita(E);}};LLG.E=E;ACX.act=E;document.body.classList.add('llgOn');
  try{const m=typeof mtz==='function'&&mtz();if(m){m.pathAsked=1;m.path=m.path||'libre';}}catch(e){}
  if(st>=5){E.f=5;llgNino(E,player.x+1.5,player.z+1.5);return true;}
  E.f=-1;llgCamino(E,(P,T)=>{if(LLG.E!==E)return;if(!P){LLG.log.push('sin camino');llgFin(E,true);return;}E.P=P;E.L=acxLargo(P);E.T=T;E.G=rtoPone(P,{id:'llegada',at:[0,0]});llgCajas(E);const q=acxEn(P,Math.min(7,E.L*0.1));E.s=Math.min(7,E.L*0.1);llgNino(E,q[0],q[1]);
     player.yaw=Math.atan2(player.x-q[0],player.z-q[1]);E.f=1;E.te=0;E.x0=player.x;E.z0=player.z;llgDi(E,'«'+enmM('¡Eh, tú, el que acaba de llegar! Esa bolsa pesa mucho. ¿Te la llevo?','¡Salve! ¡Tú, sí, tú! Esa bolsa pesa mucho. ¿Te la llevo?','¡Eh, extranjero! Esa bolsa pesa mucho. ¿Te la llevo?')+'»',14000);});return true;}
function llgNino(E,x,z){const f=MODE==='roma',g=acxGente(x,z,enmM({chiton:'#d8ccb4',hair:'#5a3a22',beard:false},{female:true,chiton:'#c9a46a',hair:'#3a2a1e',beard:false},{beard:false}));g.scale.setScalar(0.76);acxMira(g);E.g=g;E.o.push(g);E.p={x,z,a:0};E.nina=f;}
function llgQuita(E){for(const o of E.o)acxQuita(o);E.o=[];if(E.G){rtoQuitaObs(E.G);E.G=null;}if(E.cj){scene.remove(E.cj);E.cj.traverse(o=>{if(o.isMesh)o.geometry.dispose();});E.cj=null;for(const p of E.pl){const i=platforms.indexOf(p);if(i>=0)platforms.splice(i,1);}PLGR.n=-1;}
  if(LLG.E===E)LLG.E=null;document.body.classList.remove('llgOn');}
function llgFin(E,corta){const z=state.lleg||(state.lleg={});z.done=1;z.st=9;acxPara();try{save();}catch(e){}
  if(corta){if(MODE!=='tebas'&&typeof obz==='function'&&!z.el){obz().done=1;}toast('Tu paisano, <b>'+llgNom()+'</b>, te espera. Lo verás en el plano (<b>M</b>).');}}
const llgNom=()=>{const n=llgPais();return n?n.data.name:'tu paisano';};

function llgTick(E,dt){const g=E.g,sal=['9','Saltar',()=>{LLG.log.push('salta '+E.f);state.lleg.sal=1;llgFin(E,true);}],m=enmMsg(E);
  if(E.f===-1){acxHud(null);if(E.te>20){LLG.log.push('tarda');llgFin(E,true);}return;}
  const d=cddD(g),v0=cddV(),N=LLG_N();
  // 1. acercarse
  if(E.f===1){acxMira(g);try{armUp(g,null,-1.4-Math.sin(E.t*6)*0.3);}catch(e){}if(d<3||E.te>45){E.f=2;E.te=0;state.lleg.st=2;const b=E.bo=llgBolsa();b.position.set(0.3,1.15,0.25);g.add(b);try{sfxWhistle();}catch(e){}llgDi(E,'¡Tu bolsa! '+(E.nina?'La niña':'El niño')+' ha salido corriendo con ella.',4200);E.pMax=0;return;}
    acxHud({t:E.nina?'Una niña':'Un niño',m:m||'',b:[sal]});
    if(E.te>4&&Math.hypot(player.x-E.x0,player.z-E.z0)<0.6)acxHud({t:E.nina?'Una niña':'Un niño',m:(m?m+' · ':'')+llgT('Camina con W A S D y mira con el ratón.','Desliza el pulgar izquierdo para andar.'),b:[sal]});return;}
  // 2. la carrera: va siempre unos metros por delante, y espera si te quedas atrás
  if(E.f===2){{let bs=E.js||0,bd=1e9;for(let s=Math.max(0,bs-4);s<Math.min(E.L,bs+9);s+=1){const q=acxEn(E.P,s),r=Math.hypot(q[0]-player.x,q[1]-player.z);if(r<bd){bd=r;bs=s;}}E.js=bs;}const del=E.js>E.s-1.5;   // del: le has adelantado
    let v=clamp(Math.max(v0,3.5)+(7.5-d)*0.9,0,d<3?10.5:8.8);if(del)v=9.5;else if(d>19)v=0;if(E.te<1)v=7;E.v+=clamp(v-E.v,-18*dt,16*dt);E.s=Math.min(E.L-1.6,E.s+E.v*dt);const q=acxEn(E.P,E.s);acxAnda(g,q[0],q[1],q[2],E.v,dt);const o=E.G&&E.G.s.find(o=>Math.abs(o[0]-E.s)<1.3);if(o)g.position.y=terrainH(q[0],q[1])+0.95*Math.cos((E.s-o[0])/1.3*1.2);
    if(E.v<0.4){acxMira(g);if(!(E.bur>performance.now())){E.bur=performance.now()+7000;llgDi(E,'«'+enmAz(['¿Ya te has cansado?','¡Que estoy aquí!','¡Venga, que casi me pillas!'])+'»',2600);}}
    const os=E.G&&E.G.s.find(o=>{const p=acxEn(E.P,o[0]);return Math.hypot(p[0]-player.x,p[1]-player.z)<8;});
    const ay=m||(os&&!E.sal?llgT('Salta con la barra espaciadora.','Toca el botón de saltar.'):v0<6?llgT('Mantén Mayús para correr.','Lleva el pulgar hasta el borde para correr.'):'');if(os&&!player.grounded)E.sal=1;
    if(E.s>=E.L-1.7){E.f=3;E.te=0;state.lleg.st=3;g.remove(E.bo);E.bo.position.set(E.top[0],E.top[2]+0.2,E.top[1]);scene.add(E.bo);E.o.push(E.bo);const a=E.a+1.57;E.p={x:E.T[0]+Math.sin(a)*2-Math.sin(E.a)*0.6,z:E.T[1]+Math.cos(a)*2-Math.cos(E.a)*0.6};try{sfxTok();}catch(e){}llgDi(E,'«¡Ahí arriba! A ver si la alcanzas.»',5000);}
    acxHud({t:'¡Tu bolsa!',n:Math.round(d)+' m',m:ay,b:[sal]});return;}
  // 3. las cajas
  if(E.f===3){const x=g.position.x,z=g.position.z,D=Math.hypot(E.p.x-x,E.p.z-z);if(D>0.3)acxAnda(g,x+(E.p.x-x)/D*Math.min(D,4*dt),z+(E.p.z-z)/D*Math.min(D,4*dt),Math.atan2(E.p.x-x,E.p.z-z),4,dt);else{acxMira(g);acxAnda(g,x,z,g.rotation.y,0,dt);}
    E.bo.rotation.y+=dt;const dx=Math.hypot(player.x-E.top[0],player.z-E.top[1]);
    if((dx<0.95&&player.feet>E.top[2]-0.35)||E.te>75){const reg=E.te>75;E.f=4;E.te=0;state.lleg.st=4;acxQuita(E.bo);try{gfPulse();sfxLyre(392,[0,4,7,12],0.055,0.12);}catch(e){}llgDi(E,reg?'Al final la baja '+(E.nina?'ella':'él')+'. «Toma, que me das pena.»':'¡Tu bolsa! No falta nada.',3200);return;}
    acxHud({t:'La bolsa, arriba',m:m||(dx<7?'Sube de caja en caja: '+llgT('barra espaciadora','botón de saltar')+' y adelante.':'Está encima de las cajas.'),b:[sal]});return;}
  // 4. qué haces con el niño
  if(E.f===4){acxMira(g);acxAnda(g,g.position.x,g.position.z,g.rotation.y,0,dt);if(m){acxHud({t:'Tu bolsa',m});return;}
    const el=(k,t)=>()=>{state.lleg.el=k;state.lleg.st=5;E.f=5;E.te=0;E.di=t;llgDi(E,t,7000);try{sfxTap();qAdd(k==='fuera'?'so':'eu',1);save();}catch(e){}LLG.log.push(k);};
    acxHud({t:N,m:'«No me la iba a quedar. Es que… desde ayer no he comido». '+(d>9?'Acércate.':''),b:d>9?[]:[['1','Partir tu pan con '+(E.nina?'ella':'él'),el('pan','«¡Gracias! Yo sé dónde hay cosas escondidas. Te lo contaré». Luego dice: «'+llgNom()+' es de tu tierra, ¿no? Está ahí al lado».')],
      ['2','«Pues ahora me enseñas la ciudad»',el('guia','«Trato hecho. Pero antes ve a ver a '+llgNom()+', que es de tu tierra. Te espero allí».')],['3','«Vete, y no lo hagas más»',el('fuera','Baja la cabeza y se va despacio. «'+llgNom()+' pregunta por ti», dice sin volverse.')]]});return;}
  // 5. hasta el paisano
  if(E.f===5){const n=llgPais();if(!n){llgFin(E,true);return;}const D=Math.hypot(n.x-player.x,n.z-player.z);if(!E.luz){E.luz=1;try{enmMeta({P:[[n.x,n.z]],o:E.o});}catch(e){}}
    if(state.lleg.el==='fuera'){if(E.te<9){const a=Math.atan2(g.position.x-player.x,g.position.z-player.z);E.p.x=g.position.x;E.p.z=g.position.z;enmMueve(E.p,a,1.6*dt,0.35);acxAnda(g,E.p.x,E.p.z,E.p.a||a,1.6,dt);}else g.visible=false;}
    else{if(d>3){E.p.x=g.position.x;E.p.z=g.position.z;const v=clamp((d-2.2)*2,1.5,8.5);enmMueve(E.p,Math.atan2(player.x-E.p.x,player.z-E.p.z),v*dt,0.35);acxAnda(g,E.p.x,E.p.z,E.p.a||0,v,dt);}else{acxMira(g);acxAnda(g,g.position.x,g.position.z,g.rotation.y,0,dt);}
      if(d>30){const f=findFree(player.x+Math.sin(player.yaw)*5,player.z+Math.cos(player.yaw)*5,0.5);g.position.set(f[0],floorAt(f[0],f[1]),f[1]);}}
    acxHud({t:'Ve con '+n.data.name,n:Math.round(D)+' m',m:m||'Es de tu tierra. Tiene la otra mitad de lo que llevas en la bolsa.',b:D<4.2?[['E',enmM('Sacar tu media taba','Sacar tu media tablilla','Sacar la carta sellada'),()=>llgPrenda(E)]]:[sal]});}}

// la única ventana de la llegada
function llgPrenda(E){const n=llgPais(),el=state.lleg.el,ro=MODE==='roma',te=MODE==='tebas',home=(()=>{try{const o=origen();return o?o.n.split(',')[0]:'tu tierra';}catch(e){return 'tu tierra';}})(),nm=(()=>{try{return pjz().name;}catch(e){return '';}})();
  const h=enmM('Las mitades de una taba o una moneda, los <i>sýmbola</i>, servían para reconocerse entre familias amigas. Jasón ofrece mandarlos a sus huéspedes (Eurípides, <i>Medea</i> 613).','Era la <i>tessera hospitalis</i>. En una comedia de Plauto, dos familias se reconocen al juntar las suyas (<i>El cartaginés</i> 1047-1049).','Un cilindro grabado, rodado sobre barro fresco, era la firma de la gente de Siria: cada familia guardaba el suyo.');
  const c=te?'Los topógrafos del faraón miden los campos con una cuerda de nudos: está pintada en la tumba de Menna.':'Darío dejó a los griegos que guardaban su puente una correa con sesenta nudos: uno por cada día que debían esperar (Heródoto IV 98).';
  let q=null;try{q=abrSitios().filter(s=>!abrz().f[s.id]);q=q.find(s=>s.id===enmM('pozo','dorada','codo'))||null;}catch(e){}
  const ob=te?'cuerda':'palanca';
  llgCierra(E);dlg={n:null};
  const html='<p>'+(te?'Abdi pasa el dedo por el sello. Es el mismo que cuelga de su cuello.':'Juntas las dos mitades. Encajan.')+' «'+(nm?nm+', ':'')+'la casa de tu padre y la mía son amigas desde los abuelos. Aquí tienes a alguien».</p>'+
    '<p>«Volver a '+home+' no es solo pagar un barco. Toma este cordel: tiene <b>doce nudos</b>. Desata uno cada vez que aprendas algo, ayudes a alguien, encuentres algo o hagas una hazaña. Con ocho sueltos, hablamos del viaje».</p>'+
    (q?'<p>«Y toma esta '+(te?'cuerda':'palanca')+'. Dicen que hay algo en «'+q.n+'». Ya me contarás».</p>':'')+'<p class="sub">'+h+' '+c+'</p>';
  const fin=()=>{closeDialog();if(q){try{hbGive(ob,'De '+n.data.name);}catch(e){}state.lleg.pista=q.id;try{mtBeacon(q.x,q.z);MTR.beaconT=900;}catch(e){}}save();
    if(el==='guia'&&!te&&typeof obStart==='function')setTimeout(()=>{try{const T=OB_TXT[ro?'roma':'atenas'];T.hello='¡Ahora me toca a mí! Primero te presento a alguien. ¡Por aquí!';obz().done=0;obz().st=0;obStart();}catch(e){acxErr('guía',e);}},900);};
  if(typeof vmS==='function'&&!te)vmS('✦',n.data.name,'tu paisano',html,[['Guardar el cordel',fin,'quiz']]);else tvDlg('𓊛','Abdi','tu paisano',html,[['Guardar el cordel',fin,'quiz']]);}
function llgCierra(E){const z=state.lleg;z.done=1;z.st=9;z.cor=1;if(typeof obz==='function'&&MODE!=='tebas')obz().done=1;try{const c=cuzZ();c.talk=Math.max(1,c.talk||0);}catch(e){}acxPara();try{save();nlog('llegada',z.el||'');}catch(e){}}

if(LLG.on){
  {const s=document.createElement('style');s.id='llgCSS';s.textContent='body.llgOn #cuzCard,body.llgOn #msgBtn,body.llgOn #gf6Day,body.llgOn #metPill,body.llgOn #jmEnc,body.llgOn #zone,body.llgOn #cityB,body.llgOn #x6Tip,body.llgOn #obSub,body.llgOn #prompt,body.llgOn #hbar,body.llgOn #hbName,body.llgOn #stats{visibility:hidden!important}body.llgSi #cuzCard{display:none!important}'+
    '#dBody details.llgMas{margin:.3em 0 .6em}#dBody details.llgMas summary{cursor:pointer;color:#e8b06a}';document.head.appendChild(s);}
  {const f=tutStart;tutStart=function(){try{if(typeof VUELO!=='undefined'&&VUELO.on)return f.apply(this,arguments);
      if(!rtmClase()&&!(typeof storyOn==='function'&&storyOn())&&!llgZ()&&!(state.lessons||[]).length&&!(state.places||[]).length&&llgPais()){state.tut=1;if(llgGo(1)){save();return;}}}catch(e){acxErr('llegada',e);}return f.apply(this,arguments);};}
  // si se recarga a medias, sigue: la carrera desde el principio; con la bolsa ya recuperada, desde el paisano
  gfHook('529_llegada',function(dt){if(!state)return;const z=llgZ(),si=!!z;if(LLG.si!==si){LLG.si=si;document.body.classList.toggle('llgSi',si);}
    if(!z||z.done||LLG.E)return;LLG.rev-=dt;if(LLG.rev>0)return;LLG.rev=2;if(acxLibre()&&!(typeof storyOn==='function'&&storyOn()))llgGo(z.st>=5?5:1);});
  // una sola voz: durante la llegada, los avisos se guardan
  {const f=toast;toast=function(h){if(LLG.E&&!/^Tu paisano/.test(String(h))){try{uvStore(String(h),true);}catch(e){}return;}return f.apply(this,arguments);};}
  {const f=momento;if(typeof f==='function')momento=function(){if(LLG.E)return;return f.apply(this,arguments);};}
  if(typeof v2Event==='function'){const f=v2Event;v2Event=function(){if(LLG.E&&!(typeof VIV!=='undefined'&&VIV.evt))return;return f.apply(this,arguments);};}   // el ladrón y el niño perdido de 114
  if(typeof fireStart==='function'){const f=fireStart;fireStart=function(){try{if(cuzActive())return;}catch(e){}return f.apply(this,arguments);};}
  // la ficha del personaje: lo que hay que decidir, a la vista; la nota de historia, plegada
  if(typeof pjDlg==='function'){const f=pjDlg;pjDlg=function(){const r=f.apply(this,arguments);try{const p=$('dBody').querySelector('p.sub');if(p){const d=document.createElement('details');d.className='llgMas';d.innerHTML='<summary>'+(MODE==='tebas'?'¿Cambia algo ser hombre o mujer en Tebas?':MODE==='roma'?'¿Cambia algo ser hombre o mujer en Roma?':'¿Cambia algo ser hombre o mujer en Atenas?')+'</summary>';p.replaceWith(d);d.appendChild(p);}const g=$('gloss');if(g)g.hidden=true;}catch(e){}return r;};}
  // al entrar, los botones que aún no tocan ya están escondidos (antes asomaban medio segundo)
  {const f=startGame;startGame=function(){const r=f.apply(this,arguments);try{if(IFD.on){ifdCSS();ifdApply();}}catch(e){}return r;};if($('go'))$('go').onclick=startGame;}}

// jugador de prueba: hace la llegada solo (llgBot(true,'pan'))
function llgBot(on,el){LLG.bot=on?{el:el||'pan',n:0}:null;}
if(LLG.on)gfHook('529_bot',function(dt){const B=LLG.bot,E=LLG.E;if(!B||!E||ui!=='play')return;const va=(x,z,r)=>{const a=Math.atan2(player.x-x,player.z-z);player.yaw=a;keys.w=Math.hypot(player.x-x,player.z-z)>(r||0.3);};keys.run=E.f===2;
  if(E.f===1)va(E.g.position.x,E.g.position.z,2);else if(E.f===2){const bs=E.js||0,q=acxEn(E.P,Math.min(E.L-1.7,bs+3));va(q[0],q[1]);keys.w=keys.w&&bs<E.s+1;if(E.G.s.some(o=>o[0]>bs&&o[0]-bs<2.2))jump();}
  else if(E.f===3){const k=player.feet>E.pl[1].top-0.3?2:player.feet>E.pl[0].top-0.3?1:0,c=E.pl[k];if(k===0&&!B.pre){const X=E.T[0]-Math.sin(E.a)*2.4,Z=E.T[1]-Math.cos(E.a)*2.4;va(X,Z,0.5);if(Math.hypot(player.x-X,player.z-Z)<0.8)B.pre=1;}else{va(c.cx,c.cz,0.15);if(player.grounded&&player.feet<c.top-0.3)jump();}}
  else{keys.w=false;const b=ACX.B;if(E.f===4){va(E.g.position.x,E.g.position.z,3);const x=b.find(x=>x[0]===({pan:'1',guia:'2',fuera:'3'})[B.el]);if(x)x[2]();}else if(E.f===5){const n=llgPais();if(player.grounded&&player.feet>floorAt(n.x,n.z)+1)jump();if(!B.P&&!(B.r>performance.now())){B.r=performance.now()+2500;acxRuta(player.x,player.z,n.x,n.z,P=>{if(P){B.P=P;B.i=1;}},{max:9000,cerca:3});}if(!B.P)va(n.x,n.z);else{const q=B.P[Math.min(B.i,B.P.length-1)];if(Math.hypot(q[0]-player.x,q[1]-player.z)<1)B.i++;va(q[0],q[1]);}const x=b.find(x=>x[0]==='E');if(x){keys.w=false;x[2]();}}}});
function llgReport(){const z=state&&llgZ();return 'Llegada: '+(!LLG.on?'apagada (?llg=0)':!z?'no ha salido (partida de antes)':z.done?'hecha'+(z.sal?' (saltada)':'')+(z.el?' · '+z.el:''):'en marcha, paso '+z.st)+(LLG.log.length?' · '+LLG.log.join(' '):'');}
