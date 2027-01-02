// ============================================================ 505 · QUE SE OIGA CADA LUGAR (v508)
// Hasta ahora todo el sonido era sintetizado, y casi todo lo que sonaba «según el sitio» (115, 138) solo existía en el mapa principal: en los
// destinos no había puerto, fuente, taller ni mercado que se oyera. Este módulo trae grabaciones de verdad, todas de dominio público (CC0,
// Freesound; las hace herramientas/sonido/hacer_sonidos.py), y las coloca en su sitio en los dos mapas:
//  1. Fondos que se mezclan según lo que haya cerca: olas, muelle, río, arroyo, cascada, fuente, gentío, fuego, abejas, ranas, cencerros, viento.
//  2. Voces sueltas que vienen de su dirección: el animal que tienes al lado, el yunque, el cincel, la sierra, los pájaros de esa región y ese mes.
//  3. Los sonidos sintetizados que ya había (gallo, perro, gaviota, gallina, yunque, autillo) pasan a ser grabaciones cuando están listas.
//  4. Avisos «Escucha», una sola vez cada uno, con su fuente.
// Se trae en segundo plano (1,5 MB) al empezar a jugar con el sonido puesto; sin conexión o mientras llega, suena lo de siempre. Cada sonido se
// descomprime cuando hace falta y se olvida si no se usa. Respeta el sonido apagado, «Sin sonido de ambiente» y Sensaciones. ?son=0 lo quita.
const SON={on:!(typeof location!=='undefined'&&/[?&]son=0/.test(location.search)),st:0,b:null,h:{},o:0,v:{},buf:new Map(),pend:new Set(),cam:{},quiere:{},t:0,wait:3,cd:{},z:null,n:0,sitios:null,cayo:{},ult:[],max:14e6};
if(typeof GF8_OPTS!=='undefined'){GF8_OPTS.push(['grabados','Sonidos grabados (animales, agua, talleres)']);GF8_DEF.grabados=true;}
function sonOn(){return SON.on&&aOK()&&(typeof gf8Opt!=='function'||gf8Opt('grabados'));}
function sonLoad(){SON.st=1;bpBytes('sonoz').then(b=>{if(!b||b.byteLength<100){SON.st=-1;return;}
  const n=new DataView(b).getUint32(0,true);SON.h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));SON.b=b;SON.o=4+n;SON.v={};
  for(const k in SON.h){const m=SON.h[k][2]?null:/^(.*?)(\d+)$/.exec(k);if(m)(SON.v[m[1]]=SON.v[m[1]]||[]).push(k);}SON.st=2;
  // los que se piden sin avisar (un golpe de yunque, un ladrido) se preparan ya
  for(const k of['yunque0','yunque1','yunque2','perro0','gallina0','gaviota0','gaviotas1'])sonBuf(k);}).catch(e=>{SON.st=-1;console.warn('sonidos',e);});}
// el sonido descomprimido, o null si todavía no está (y entonces se pide)
function sonBuf(k){const c=SON.buf.get(k);if(c){c.t=performance.now();return c.b;}if(SON.st!==2||!SON.h[k]||SON.pend.has(k)||SON.pend.size>3)return null;const H=SON.h[k];SON.pend.add(k);
  const ok=b=>{SON.pend.delete(k);SON.buf.set(k,{b,t:performance.now(),m:b.length*4});sonOlvida(k);},ko=()=>{SON.pend.delete(k);delete SON.h[k];};
  try{const p=AUD.ctx.decodeAudioData(SON.b.slice(SON.o+H[0],SON.o+H[0]+H[1]),ok,ko);if(p&&p.catch)p.catch(()=>{});}catch(e){ko();}return null;}
function sonOlvida(k0){let m=0;for(const c of SON.buf.values())m+=c.m;if(m<=SON.max)return;
  for(const[k,c]of[...SON.buf].sort((a,b)=>a[1].t-b[1].t)){if(m<=SON.max)break;if(k===k0||SON.cam[k])continue;m-=c.m;SON.buf.delete(k);}}
// una variante al azar de las que ya están; las demás se van pidiendo
function sonVar(n,corto){const L=SON.v[n];if(!L)return null;const i=Math.floor(Math.random()*L.length);let best=null;
  for(let j=0;j<L.length;j++){const k=L[(i+j)%L.length];if(corto&&SON.h[k]&&SON.h[k][1]>12000)continue;const b=sonBuf(k);if(b){best=b;break;}}return best;}
// suena por el máster que haya en ese momento (así vale también dentro de gfAt). Devuelve false si no puede: entonces suena el sintetizado
function sonPlay(n,vol,rate,corto,dest){if(!sonOn()||SON.st!==2)return false;const b=sonVar(n,corto);if(!b)return false;const c=AUD.ctx,s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=(rate||1)*(0.96+Math.random()*0.08);g.gain.value=vol;
  s.connect(g).connect(dest||AUD.master);s.onended=()=>{try{g.disconnect();if(dest&&dest.sonFin)dest.sonFin();}catch(e){}};s.start();SON.n++;SON.ult.push(n);if(SON.ult.length>12)SON.ult.shift();return true;}
// desde un punto del mundo: se apaga con la distancia, se vuelve sordo de lejos y llega por su lado
function sonAt(x,z,n,vol,R0,rate){const c=AUD.ctx,P=player,dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz);if(d>R0||!sonOn())return false;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=14000-12200*Math.min(1,d/R0);const g=c.createGain();g.gain.value=Math.pow(1-d/R0,1.4);
  let out=g;if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=clamp((dx*Math.cos(P.yaw)-dz*Math.sin(P.yaw))/Math.max(d,2),-0.85,0.85);g.connect(p);out=p;}f.connect(g);out.connect(AUD.master);f.sonFin=()=>{out.disconnect();f.disconnect();};
  const r=sonPlay(n,vol,rate,false,f);if(!r)f.sonFin();return r;}
// en algún lugar alrededor (pájaros que no se ven, un perro lejano)
function sonPor(n,vol,d,rate){const a=Math.random()*TAU;return sonAt(player.x+Math.cos(a)*d,player.z+Math.sin(a)*d,n,vol,d*2.2,rate);}
// ---- fondos en bucle
function sonCama(k,v,pan){const c=AUD.ctx,now=c.currentTime;let C=SON.cam[k];if(!C){if(v<0.004)return;const b=sonBuf(k);if(!b)return;const s=c.createBufferSource(),g=c.createGain(),L=SON.h[k][2];s.buffer=b;s.loop=true;s.loopStart=0.12;s.loopEnd=Math.min(b.duration,0.12+L);g.gain.value=0;let p=null;
    if(c.createStereoPanner){p=c.createStereoPanner();s.connect(g).connect(p);p.connect(AUD.master);}else s.connect(g).connect(AUD.master);s.start(0,0.12+Math.random()*L*0.9);C=SON.cam[k]={s,g,p,v:0,off:0};sonSuple(k);}
  if(C.p)C.p.pan.setTargetAtTime(pan||0,now,0.5);C.g.gain.setTargetAtTime(v,now,v>C.v?0.9:0.7);C.v=v;
  if(v<0.004){if(!C.off)C.off=now;else if(now-C.off>5){try{C.s.stop();C.g.disconnect();if(C.p)C.p.disconnect();}catch(e){}delete SON.cam[k];}}else C.off=0;const u=SON.buf.get(k);if(u)u.t=performance.now();}
function sonCallar(){for(const k in SON.cam)sonCama(k,0);}
// cuando el grabado ya suena, se quita el ruido filtrado que hacía de olas, de fuente o de ranas
function sonSuple(k){try{if(k==='olas'&&AUD.waves&&!SON.cayo.olas){AUD.waves.disconnect();SON.cayo.olas=1;}if(k==='fuente'&&RUT.wat&&!SON.cayo.fuente){RUT.wat.disconnect();SON.cayo.fuente=1;}if(k==='ranas'&&RD.snd2&&!SON.cayo.ranas){RD.snd2.disconnect();SON.cayo.ranas=1;}}catch(e){}}
function sonVuelve(){for(const[k,g]of[['olas',AUD.waves],['fuente',RUT.wat],['ranas',RD.snd2]])if(SON.cayo[k]&&g){try{g.connect(AUD.master);}catch(e){}SON.cayo[k]=0;}}
// ---- qué hay cerca: por el nombre de los lugares del mapa
const SON_RE={puerto:/puerto|muelle|embarcadero|d[aá]rsena|emporio|naval|neorio|fondeadero|portus|astillero|varadero|pir_zea/i,mercado:/mercado|[aá]gora|macellum|foro\b|bazar|tabern|tiendas|pescader/i,agua:/fuente|ninfeo|krene|manantial|surtidor|lacus|castalia|clepsidra/i,
  fragua:/herrer|fragua|bronc|forja|fundici|metal[uú]rg|armer/i,cantera:/cantera|escultor|marmolista|lapicida/i,madera:/carpint|astillero|naval|aserr/i,salto:/cascada|catarata/i,horno:/horno|fragua|hoguera|herrer|panader/i,miel:/colmena|apicult|\bmiel\b/i};
const SON_R={puerto:95,mercado:45,agua:26,fragua:60,cantera:60,madera:60,salto:110,horno:15,miel:22};
// de dónde salen: lugares con nombre, objetos del mapa (fuentes, colmenas, hornos, herreros), el atraque de cada destino si tiene el mar delante y,
// en los pueblos sin talleres señalados, dos casas de verdad (siempre las mismas) que hacen de herrería y de carpintería
function sonSitios(){const L=[],sy=swSeaY(),mira=(x,z,t,ks)=>{let Z=null;for(const k of ks)if(SON_RE[k].test(t))(Z=Z||[]).push(k);if(Z)L.push([{x,z},Z]);};
  for(const q of PLACES)mira(q.x,q.z,q.id+' '+q.name,Object.keys(SON_RE));for(const o of EGX_OBJS)if(o&&typeof o.x==='number')mira(o.x,o.z,((o.data&&o.data.name)||'')+' '+(o.act||''),['agua','miel','horno','fragua']);
  const mar=(x,z)=>{for(const r of[12,28,45])for(let i=0;i<8;i++){const a=x+Math.cos(i*TAU/8)*r,b=z+Math.sin(i*TAU/8)*r;if(riverWater(a,b)===null&&terrainH(a,b)<sy-0.1)return true;}return false;};
  if(PORTS.atenas&&mar(PORTS.atenas.x,PORTS.atenas.z))L.push([PORTS.atenas,['puerto']]);
  const casas=new Map();for(const f of footprints)if(f.house&&f.x>8000){const I=islandOf(f.x);if(!I||!I.town||Math.hypot(f.x-I.town.x,f.z-I.town.z)>110)continue;if(!casas.has(I))casas.set(I,[]);casas.get(I).push(f);}
  for(const I of ISLANDS){if(I.port&&mar(I.port[0],I.port[1]))L.push([{x:I.port[0],z:I.port[1]},['puerto']]);const C=casas.get(I);if(!C||C.length<6)continue;
    ['fragua','madera'].forEach((k,j)=>{if(L.some(q=>q[1].includes(k)&&Math.hypot(q[0].x-I.x,q[0].z-I.z)<I.R*1.2))return;const f=C[Math.floor(hash(I.x*0.013+j*7,I.z+j*3)*C.length)];L.push([f,[k]]);});}
  return L;}
function sonZonas(){const P=player,o={},n=PLACES.length*1e4+EGX_OBJS.length;if(!SON.sitios||(SON.sitios.n!==n&&performance.now()-SON.sitios.t>8000)){SON.sitios={n,t:performance.now(),L:sonSitios()};SON.sitios.ms=performance.now()-SON.sitios.t;}
  for(const[q,Z]of SON.sitios.L){const dx=q.x-P.x,dz=q.z-P.z;if(dx>110||dx<-110||dz>110||dz<-110)continue;const d=Math.hypot(dx,dz);for(const k of Z)if(d<SON_R[k]&&(!o[k]||d<o[k][1]))o[k]=[q,d];}return o;}
function sonPan(x,z){const dx=x-player.x,dz=z-player.z,d=Math.max(6,Math.hypot(dx,dz));return clamp((dx*Math.cos(player.yaw)-dz*Math.sin(player.yaw))/d,-0.7,0.7);}
// el mar y el río más cercanos, mirando el terreno en ocho direcciones
function sonAguas(){const P=player,sy=swSeaY();let mar=0,rio=0,pm=0,pr=0;for(const r of[0,14,34,70])for(let i=0;i<(r?8:1);i++){const x=P.x+Math.cos(i*TAU/8)*r,z=P.z+Math.sin(i*TAU/8)*r,w=riverWater(x,z);
    if(w!==null){if(r<=34){const v=r?r===14?0.75:0.35:1;if(v>rio){rio=v;pr=r?sonPan(x,z):0;}SON.anch=(SON.anch||0)+1;}}else if(terrainH(x,z)<sy-0.1){const v=1-r/95;if(v>mar){mar=v;pm=r?sonPan(x,z)*0.6:0;}}}return{mar,rio,pm,pr};}
// ---- pájaros según región, mes y hora: [voz, meses (0 = enero), desde, hasta, regiones («*» todas, «-x» menos x), dónde (c campo, u ciudad, a ambas), peso]
const SON_AVES=[['alondra',[1,2,3,4,5,6],6,17,'* -egipto -estepa','c',3],['mirlo',[1,2,3,4,5,6],5,9,'* -egipto -africa','a',3],['mirlo',[2,3,4,5,6],18,21,'* -egipto -africa','a',3],['paloma',[1,2,3,4,5,6,7],7,19,'* -egipto -estepa -africa','c',2],
  ['vencejo',[3,4,5,6],7,20.5,'*','u',3],['corneja',[0,1,2,3,4,5,6,7,8,9,10,11],7,18,'norte padana norte_gr hispania italia','c',2],['cuervo',[0,1,2,3,8,9,10,11],8,17,'* -egipto','c',1],['ganso',[1,2,9,10],7,19,'norte padana norte_gr egipto estepa','c',1],['pato',[0,1,2,3,10,11],6,19,'egipto padana','r',2]];
function sonAve(k,mo,h,campo,rio){const L=SON_AVES.filter(a=>{if(!a[1].includes(mo)||h<a[2]||h>=a[3])return false;const T=a[4].split(' ');if(T.includes('-'+k)||!(T[0]==='*'||T.includes(k)))return false;return a[5]==='a'||(a[5]==='c')===campo&&a[5]!=='r'||a[5]==='r'&&rio;});if(!L.length)return null;let s=0;for(const a of L)s+=a[6];let p=Math.random()*s;for(const a of L){p-=a[6];if(p<0)return a[0];}return L[0][0];}
const SON_BICHO={goat:['cabra',0.28],sheep:['oveja',0.3],cow:['vaca',0.3],ox:['vaca',0.3],bull:['vaca',0.3],pig:['cerdo',0.22],hen:['gallina',0.2],goose:['ganso',0.25],duck:['pato',0.25]};
// ---- avisos «Escucha», una vez cada uno; Atenas (a) y Roma (r)
const SON_OYE={
  gallo:{a:['Canta el gallo','En cuanto canta el gallo, todos saltan de la cama a trabajar: herreros, alfareros, curtidores, zapateros, bañeros, panaderos… Lo cuentan los pájaros de Aristófanes para presumir de que antes mandaban ellos (Aves 488-492).'],r:['Canta el gallo','Para Plinio, los gallos son los centinelas de la noche: los hizo la naturaleza para despertar a la gente para el trabajo y romper el sueño (Historia natural X, 46).']},
  yunque:{a:['El yunque','Ese repique es de un herrero o un broncista. El ruido decía dónde estaba cada oficio: los que hacían lo mismo solían trabajar en el mismo barrio.'],r:['El yunque','Los martillos no paran en todo el día. Dentro de unos años Marcial se quejará de que en Roma no se puede dormir: de noche los panaderos y de día los martillos de los broncistas (XII 57).']},
  puerto:{a:['El puerto','Golpes de mazo, remos, gaviotas. Aristófanes describió así el arsenal cuando se prepara una flota: remos que se cepillan, clavijas que se clavan a golpes, flautas, silbidos y voces de los cómitres (Acarnienses 552-554).'],r:['El puerto','Golpes de carga, agua contra los cascos y gaviotas: por muelles así entran el grano, el aceite y el vino que se come y se bebe tierra adentro.']},
  alondra:{a:['La alondra','Canta mientras sube. En Las aves se cuenta, como fábula de Esopo, que la alondra nació antes que la tierra misma; y como no había dónde enterrar a su padre, lo enterró en su propia cabeza: de ahí su copete (471-475).'],r:['La alondra','Los romanos la llamaban galerita, por el copete, que parece un gorro; luego se quedaron con el nombre galo, alauda. Así se llama también una legión (Plinio, Historia natural XI, 121).']},
  vencejo:{r:['Los vencejos','Esos chillidos son de vencejos. Plinio los llama apodes, «sin pies», y dice que son los que más vuelan: solo descansan en el nido; el resto del tiempo, o vuelan o duermen (Historia natural X, 114).']},
  autillo:{a:['El autillo','Ese silbido corto que se repite es de un autillo, skops en griego. Homero lo pone a dormir en los árboles que rodean la cueva de Calipso, junto a halcones y cornejas de mar (Odisea V, 66).']},
  cuervo:{r:['El cuervo','En tiempos de Tiberio, un cuervo que vivía en una zapatería del Foro saludaba cada mañana por su nombre al emperador y a la gente. Cuando murió le hicieron un funeral, con flautista y coronas, en la vía Apia (Plinio, Historia natural X, 121-123).']},
  ganso:{r:['Gansos','Los gansos llegan a Roma andando, desde el país de los morinos, en la costa de la Galia: a los que se cansan los ponen delante, y los de atrás los empujan (Plinio, Historia natural X, 53).']},
  abejas:{a:['Las abejas','Cuando un enjambre se escapa, los colmeneros hacen ruido con cacharros y piedras para que vuelva; no está claro si es por gusto o por miedo, dirá Aristóteles, que en la Atenas de hoy aún no ha nacido (Historia de los animales IX 40).'],r:['Las abejas','A las abejas les gustan las palmadas y el tintineo del bronce, dice Plinio: con ese ruido las llaman los colmeneros (Historia natural XI, 68).']},
  esquila:{r:['Esquilas','Los animales que van sueltos o en recua llevan una esquila al cuello, el tintinnabulum. En una fábula de Fedro, el mulo que carga el dinero va tan orgulloso, con la cabeza alta y haciendo sonar la suya, que los ladrones saben a cuál asaltar (II 7).']},
  carro:{r:['Carros de noche','Un carro sobre las losas, de noche. No es casualidad: una ley de César prohíbe los carros de carga en Roma desde que sale el sol hasta la hora décima, salvo para las obras públicas y poco más. Así que las mercancías entran cuando la gente quiere dormir.']},
  ranas:{a:['Las ranas','«Brekekekex, koax, koax»: así las hace cantar Aristófanes, y se nota que las había escuchado (Las ranas 209).'],r:['Las ranas','Horacio, de viaje a Brindisi, no pegó ojo en una parada junto a los pantanos: los malditos mosquitos y las ranas espantaban el sueño (Sátiras I 5, 14-15).']}};
function sonOye(k){const T=SON_OYE[k];if(!T||ui!=='play')return;const t=T[MODE==='roma'?'r':'a'];if(t)psSeen('son:'+k,t);}
// ---- el pulso: una vez por segundo se mira alrededor; las voces sueltas tienen cada una su reloj
function sonCd(k,dt,a,b){const v=(SON.cd[k]===undefined?a*Math.random():SON.cd[k])-dt;if(v>0){SON.cd[k]=v;return false;}SON.cd[k]=a+Math.random()*(b-a);return true;}
function sonTick(dt){if(!SON.on||!state||ui==='start'||!aOK())return;
  if(SON.st===0){SON.wait-=dt;if(SON.wait<0&&ui==='play'&&sonOn()&&typeof bpBytes==='function')sonLoad();return;}if(SON.st!==2)return;
  SON.t-=dt;if(SON.t>0)return;const st=1-SON.t;SON.t=1;
  const P=player,mute=(typeof ACC!=='undefined'&&ACC.noAmb);
  if(!sonOn()||mute){sonCallar();if(!sonOn())sonVuelve();return;}
  const main=P.x<8000;let I=null;try{I=main?null:islandOf(P.x);}catch(e){}
  if((!main&&!I)||(typeof CASA!=='undefined'&&P.feet>CASA.Y-50)||(P.feet>(main?300:600)&&!FLY.on)){sonCallar();return;}   // casa, sueños, cielo
  const ro=MODE==='roma',h=clock.h,mo=calNow().mo,day=h>=6.5&&h<18.5,Z=SON.z=sonZonas(),alto=FLY.on?clamp(1-(P.feet-terrainH(P.x,P.z))/60,0,1):1;SON.anch=0;const W=sonAguas();if(ro&&main&&W.mar){W.rio=Math.max(W.rio,W.mar*0.8);W.pr=W.pm;W.mar=0;SON.anch=9;}   // en Roma no hay mar: es el Tíber
  const orilla=W.mar+W.rio>0||!!(Z.puerto&&Z.puerto[1]<70),B=!main&&typeof paiOf==='function'?paiOf(I):null,reg=B?B.k:main?(ro?'italia':'atica'):'';
  const ciudad=main?(ro?romaInUrbs(P.x,P.z):insideWalls(P.x,P.z)):!!I.town&&!(typeof RD_MAPS!=='undefined'&&RD_MAPS.includes(I.id))&&Math.hypot(P.x-I.town.x,P.z-I.town.z)<Math.max(70,I.town.r||0),wx=typeof wxz==='function'?wxz():null,mal=!!(wx&&/lluvia|tormenta|nieve/.test(String(wx.k||wx.now||wx.man||'')));
  // gente que se ve cerca
  let g=0;for(const w of walkers){if(w.home||!w.g||!w.g.visible)continue;if(Math.abs(w.g.position.x-P.x)<22&&Math.abs(w.g.position.z-P.z)<22)g++;}
  const Q={},f=(ui==='play'?1:0.4)*alto,pon=(k,v,p)=>{if(!Q[k]||v>Q[k][0])Q[k]=[v,p||0];};
  if(W.mar>0)pon('olas',0.5*W.mar*W.mar,W.pm);
  if(Z.puerto&&orilla)pon('muelle',0.42*(1-Z.puerto[1]/95),sonPan(Z.puerto[0].x,Z.puerto[0].z));
  if(W.rio>0)pon(SON.anch>4?'rio':'arroyo',(SON.anch>4?0.22:0.4)*W.rio,W.pr);
  if(Z.salto)pon('cascada',0.7*Math.pow(1-Z.salto[1]/110,2),sonPan(Z.salto[0].x,Z.salto[0].z));
  if(Z.agua)pon('fuente',0.4*Math.pow(1-Z.agua[1]/26,1.3),sonPan(Z.agua[0].x,Z.agua[0].z));
  if(day&&g>=5)pon('gentio',Math.min(0.42,0.024*g)*(Z.mercado?1.3:0.8));
  if(Z.horno&&day)pon('fuego',0.35*(1-Z.horno[1]/15),sonPan(Z.horno[0].x,Z.horno[0].z));
  // ranas: las mismas reglas que ya tenía el 095 (junto al agua, de noche, de abril a septiembre)
  if((h>20||h<5)&&mo>=3&&mo<=8&&(W.rio>0.3||(I&&I.lake&&Math.hypot(I.lake.x-P.x,I.lake.z-P.z)<I.lake.rx+60))){pon('ranas',0.22);if(SON.cam.ranas)sonOye('ranas');}
  // abejas: en las colmenas y en algunas manchas de matorral en flor
  if(day&&!mal&&mo>=2&&mo<=8&&!ciudad&&!Z.puerto){const flor=B&&/tomillo|lavanda|jara|retama|brezo/.test((B.m||[]).join(' '))||main&&!ro;if(Z.miel)pon('abejas',0.4*(1-Z.miel[1]/22));else if(flor&&hash(Math.round(P.x/26)*3,Math.round(P.z/26)*7)<0.16){pon('abejas',0.16);if(SON.cam.abejas)sonOye('abejas');}}
  // el viento en las hojas, a rachas, donde hay árboles; más con mal tiempo
  if(!ciudad&&!(I&&I.desert)&&reg!=='estepa'&&W.mar<0.75){const T=AUD.ctx.currentTime,r=Math.max(0,Math.sin(T*0.11)*0.6+Math.sin(T*0.047+2)*0.6);pon('viento',(0.05+0.2*r)*(mal?1.8:1)*(1-W.mar));}
  // el rebaño más cercano y el resto de los animales
  let F0=null,fd=42;for(const F of FAUNA){if(!SON_BICHO[F.sp]||!F.A||!F.A.g||!F.A.g.visible)continue;const p=F.A.g.position,d=Math.hypot(p.x-P.x,p.z-P.z);if(d<fd&&(F0===null||Math.random()<0.6)){fd=d;F0=F;}}
  const past=F0&&/goat|sheep|cow|ox/.test(F0.sp)&&!ciudad;if(past&&ro&&/norte|hispania|padana/.test(reg))pon('cencerros',0.3*(1-fd/42),sonPan(F0.A.g.position.x,F0.A.g.position.z));
  // como mucho cuatro fondos a la vez (dos en equipos modestos), los más fuertes
  const nm=typeof vozLow==='function'&&vozLow()?2:4,O=Object.keys(Q).filter(k=>Q[k][0]*f>=0.004).sort((a,b)=>Q[b][0]-Q[a][0]).slice(0,nm);for(const k in SON.cam)if(!O.includes(k))sonCama(k,0);for(const k of O)sonCama(k,Q[k][0]*f,Q[k][1]);SON.quiere=O;
  if(ui!=='play'||alto<0.3)return;
  // ---- voces sueltas
  if(F0&&sonCd('bicho',st,5,14)&&(day||Math.random()<0.15)){const p=F0.A.g.position,[n,v]=SON_BICHO[F0.sp];if(sonAt(p.x,p.z,n==='cabra'&&Math.random()<0.25?'cabrito':n,v,48)&&past&&ro&&Math.random()<0.6){sonAt(p.x,p.z,'esquila',0.2,48);sonOye('esquila');}}
  if(day){if(Z.fragua&&!main&&sonCd('fragua',st,3,8)&&sonAt(Z.fragua[0].x,Z.fragua[0].z,'yunque',0.4,75))sonOye('yunque');
    if(Z.cantera&&sonCd('cantera',st,2,5))sonAt(Z.cantera[0].x,Z.cantera[0].z,Math.random()<0.85?'cincel':'lija',0.32,75);
    if(Z.madera&&sonCd('madera',st,2.5,6))sonAt(Z.madera[0].x,Z.madera[0].z,['mazo','mazo','sierra','hacha'][Math.floor(Math.random()*4)],0.3,75);
    if(Z.puerto&&orilla&&sonCd('puerto',st,3,8)){const q=Z.puerto[0],x=q.x+Math.random()*30-15,z=q.z+Math.random()*30-15;if(sonAt(x,z,['mazo','remo','remo_suave','gaviota'][Math.floor(Math.random()*4)],0.24,110))sonOye('puerto');if(!main&&g)sfxPhrase(sonPan(x,z),0.012);}}
  if(!mal&&h>5&&h<21&&sonCd('ave',st,9,24)){const k=sonAve(reg,mo,h,!ciudad,W.rio>0||!!(I&&I.lake));if(k&&(W.mar<0.8||k==='vencejo')&&sonPor(k,{alondra:0.3,ganso:0.28,cuervo:0.32,corneja:0.26,vencejo:0.24}[k]||0.26,k==='ganso'?45:28))sonOye(k);}
  if(h>5&&h<7.5&&(ciudad||!main)&&sonCd('gallo',st,12,30))sonPor('gallo_lejos',0.24,40);
  // de noche, en los pueblos de los destinos, un perro lejano (en el mapa principal ya lo hacen 102 y 138)
  if(!main&&ciudad&&(h>20.5||h<5)&&sonCd('perro',st,25,70))sonPor('perro',0.2,40);
  // Roma de noche: los carros que la ley no deja entrar de día (Tabla de Heraclea, 56-67)
  if(ro&&main&&ciudad&&(h>20||h<5.3)&&sonCd('carro',st,25,60)&&sonPor('carro',0.34,26))sonOye('carro');}
// ---- los sintetizados que ya había, con la grabación cuando está lista
{const pasa=(f,g)=>function(){if(g.apply(this,arguments))return;return f.apply(this,arguments);};
 sfxGull=pasa(sfxGull,()=>sonPlay(Math.random()<0.6?'gaviota':'gaviotas',0.16));sfxBark=pasa(sfxBark,()=>sonPlay('perro',0.3));sfxDog=pasa(sfxDog,()=>sonPlay('perro',0.07,0.95));ambBark=pasa(ambBark,()=>sonPlay('perro',0.09));
 sfxCluck=pasa(sfxCluck,()=>sonPlay('gallina',0.22));ambCock=pasa(ambCock,()=>{const r=sonPlay('gallo',0.16);if(r)sonOye('gallo');return r;});
 sfxClang=pasa(sfxClang,v=>{const r=sonPlay('yunque',Math.min(0.5,(v||0.05)*6),1,true);if(r)sonOye('yunque');return r;});
 // el autillo es ave de verano: en invierno se queda la llamada de siempre
 sfxOwl=pasa(sfxOwl,()=>{const m=calNow().mo;if(m<3||m>8)return false;const r=sonPlay('autillo',0.12);if(r)sonOye('autillo');return r;});}
gfHook('sonidos',sonTick);
{const R=(typeof ROMA_ESSAYS!=='undefined')&&ROMA_ESSAYS.find(e=>e.id==='licencias'),A=ESSAYS.find(e=>e.id==='licencias'),
  t='<b>Los sonidos.</b> Las olas, los animales, el agua y los talleres son grabaciones de hoy, todas de dominio público (CC0, Freesound). Se han elegido por lo que se oye, no por el lugar: el cencerreo viene de Montalegre, en el norte de Portugal; el agua de los muelles, de Génova; las ranas, de Ucrania. El murmullo de la gente es de personas de ahora hablando en una sala, filtrado para que no se entienda ninguna palabra. En la Atenas del juego los rebaños no llevan esquila, porque no tenemos una fuente segura de esa época. Las grabaron: 14F_Panska_Dittrichova_Diana, 14FPanskaPavlik_Filip, 14FPanskaSilovsky_Petr, 14FPanskaZummer_Jakub, Anthousai, BeeProductive, Bidone, blukotek, emilyws, EpicWizard, Erokia, FedeFrede, Garuda1982, gerainsan, giddykipper, Iamgiorgio, jaava73, josepharaoh99, jsbarrett, larryblag, laughatlantic, ldezem, LoafDV, LouisDirector, lucaslara, mauxuam, meggiepie, melissapons, mike_stranks, Mystikuum, nigelcoop, RP1312, SamuelGremaud, SpliceSound, squashy555, suonidigenova, tomattka, waxsocks, Zandtekenaar.';
 for(const e of[A,R])if(e)e.body.push(t);}
function sonReport(){if(!SON.on)return 'Sonidos grabados: apagado (?son=0)';let m=0;for(const c of SON.buf.values())m+=c.m;return 'Sonidos grabados: '+['sin pedir','llegando','listos'][SON.st<0?0:SON.st]+(SON.st<0?' (no se pudieron traer)':'')+' · fondos: '+(Object.keys(SON.cam).map(k=>k+' '+SON.cam[k].v.toFixed(2)).join(', ')||'ninguno')+' · '+SON.n+' sueltos ('+SON.ult.slice(-5).join(', ')+') · '+SON.buf.size+' en memoria, '+(m/1e6).toFixed(1)+' MB · cerca: '+(SON.z?Object.keys(SON.z).join(', '):'')+(SON.sitios?' · '+SON.sitios.L.length+' sitios en '+SON.sitios.ms.toFixed(0)+' ms':'');}
