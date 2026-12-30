// ============================================================ INFORME «DE BIEN A EXCELENTE», MEDIDA 7: EL COMPAÑERO DE VIAJE (22/12)  ·  ?cpn=0 lo apaga
// Un acompañante con nombre, carácter e intereses propios que viaja contigo (también a los destinos, a diferencia del perro de 179):
//  · ELEGIRLO: al leer 3 estelas (o aprender 1 lección) se ofrecen dos, con intereses distintos; se puede no llevar a nadie,
//    cambiar o despedirlo desde Esc → Partida → «Compañero de viaje».
//  · TE SIGUE y te avisa de estelas sin leer cerca que tocan SUS temas (los del mapa del saber, 495), como haría un amigo curioso.
//  · REPASO ESPACIADO: cada pocos minutos de juego quiere preguntarte por algo que leísteis hace rato (¿qué decía «X»?). Si aciertas,
//    esa estela vuelve más tarde (3, 9, 27… minutos); si fallas, pronto. Recordar lo leído es lo que más ayuda a fijarlo.
//    Se le puede pedir que no pregunte.
//  · REACCIONA a lo que haces (misiones terminadas, conversaciones decididas) y TIENE SU PROPIO VIAJE: cuando habéis leído bastante
//    de sus temas, te cuenta qué ha aprendido; y si vuelves a casa, el epílogo dice qué fue de él o de ella.
// Personajes inventados, con oficios y situaciones verosímiles en cada época.
const CPN={on:!/[?&]cpn=0/.test(location.search),g:null,ph:0,lastHint:0,lastQ:0,err:null,stay:false};
const CPN_P={
 roma:[
  {k:'eutiques',n:'Eutiques',sub:'liberto griego, copista',f:false,look:{chiton:'#d8cdb4',himation:'#4a5a7a',hair:'#3a2a1a',beard:false},th:['art','gob','mue'],
   who:'Nació esclavo en Nicea, en Bitinia; su amo, un abogado, le enseñó a copiar libros y lo liberó en su testamento. Ahora viaja buscando inscripciones y libros que copiar para vender.',
   hint:'Mira, ahí hay una inscripción: «{p}». Yo vivo de copiar letras; ¿la leemos?',
   miss:['Esto tengo que apuntarlo.','Mi antiguo amo habría dicho que lo has hecho con método.','Bien hecho. ¿Ves por qué me gustan los documentos?'],
   end:'He copiado más inscripciones contigo que en diez años en Roma. Ahora sé que cada ciudad escribe su historia en piedra a su manera.',
   epi:'Eutiques se queda en Roma con una caja de copias; dicen que abrió una tienda de libros en el Argileto.'},
  {k:'prisca',n:'Prisca',sub:'hija de un comerciante de Ostia',f:true,look:{female:true,chiton:'#b8a070',himation:'#7a3a2a',hair:'#5a3a22',veil:true},th:['tra','vid','obr'],
   who:'Su padre importa aceite y grano en Ostia. La ha mandado a recorrer los puertos y mercados para aprender el negocio: qué se vende, cuánto vale y cómo vive la gente.',
   hint:'«{p}», ahí delante. Mi padre diría que donde hay algo escrito hay algo que se vende. ¿Vamos?',
   miss:['¡Eso vale su peso en sal!','Así se hacen los buenos tratos.','Apuntado en mi tablilla de cuentas.'],
   end:'Ya sé lo que le contaré a mi padre: que el mundo es un gran mercado, pero que en cada sitio se vive distinto.',
   epi:'Prisca vuelve a Ostia y, con lo que aprendió, convence a su padre de comerciar con nuevos puertos.'}],
 atenas:[
  {k:'dion',n:'Dión',sub:'joven meteco, alumno de un sofista',f:false,look:{chiton:'#e6dcc4',himation:'#3f5a6a',hair:'#3a2a1a'},th:['art','dio','gob'],
   who:'Su familia vino de Mileto y vive en el Pireo como metecos. Paga a un sofista para aprender a hablar en público, y quiere ver con sus ojos lo que dicen los libros.',
   hint:'Ahí pone «{p}». Mi maestro dice que hay que comprobar las cosas uno mismo. ¿La leemos?',
   miss:['¡Eso habría que discutirlo en el ágora!','Bien razonado.','Mi maestro estaría celoso de ti.'],
   end:'He aprendido que cada ciudad cree que sus dioses y sus leyes son los mejores. Como dice Heródoto, la costumbre es la reina de todo.',
   epi:'Dión vuelve al Pireo y, años después, abre su propia escuela de retórica.'},
  {k:'nicarete',n:'Nicarete',sub:'hija de un alfarero del Cerámico',f:true,look:{female:true,chiton:'#c9b48b',himation:'#6a4a2a',hair:'#2a1a12',veil:true},th:['tra','vid','mue'],
   who:'Su padre pinta vasos en el Cerámico de Atenas. Ella lo acompaña a vender por los puertos y se fija en cómo vive y trabaja la gente de cada sitio.',
   hint:'«{p}», justo ahí. Mi padre siempre dice: mira lo que hace la gente con las manos. ¿Vamos a ver?',
   miss:['¡Eso lo pintaría mi padre en un vaso!','Así se trabaja.','Lo has hecho con buena mano.'],
   end:'He visto cómo vive la gente en tantos sitios… Le diré a mi padre que pinte escenas de todos ellos.',
   epi:'Nicarete vuelve al Cerámico; sus vasos, con escenas de puertos lejanos, se venden muy bien.'}]};
function cpnz(){if(!state.cpn||typeof state.cpn!=='object')state.cpn={};const z=state.cpn;z.box=z.box||{};z.pt=z.pt||0;return z;}
function cpnWho(){const z=cpnz();return (CPN_P[MODE]||[]).find(p=>p.k===z.who)||null;}
function cpnOn(){return CPN.on&&!!state&&!(typeof storyOn==='function'&&storyOn());}
function cpnPlace(id){try{return PLACES.find(p=>p.id===id)||null;}catch(e){return null;}}
function cpnLead(p){let t=String(p&&p.text||'').replace(/<[^>]+>/g,'');try{if(typeof tcSplit==='function'){const r=tcSplit(t);if(r&&r[0])t=r[0];}}catch(e){}return t.length>150?t.slice(0,147).replace(/\s+\S*$/,'')+'…':t;}
// ---------------------------------------------------------------- elegir
function cpnOffer(force){const z=cpnz(),L=CPN_P[MODE]||[];if(!L.length)return;z.offered=1;try{save();}catch(e){}
  const B=L.map(p=>[p.n+' · <i>'+p.sub+'</i>',()=>cpnChoose(p.k),'quiz']);
  vmS('☺','¿Quieres compañía?','dos viajeros buscan con quién ir','<p>En la posada te cruzas con dos viajeros que buscan compañía para el camino. Viajar solo es peligroso y aburrido; con alguien, se aprende el doble.</p>'+
    L.map(p=>'<p><b>'+p.n+'</b>, '+p.sub+'. '+p.who+' <span class="sub">Le interesa: '+p.th.map(k=>{const T=(typeof MSB_T!=='undefined'?MSB_T:[]).find(x=>x.k===k);return T?T.n.toLowerCase():k;}).join(', ')+'.</span></p>').join('')+
    '<p class="sub">Podrás cambiar o despedirte en Esc → Partida → «Compañero de viaje».</p>',B.concat([[force?'Mejor sin compañía':'Prefiero ir solo, de momento',()=>{z.who=null;try{save();}catch(e){}cpnDrop();closeDialog();}]]));}
function cpnChoose(k){const z=cpnz();z.who=k;z.met=z.met||{};z.met[k]=1;z.lastQpt=z.pt;try{save();nlog('companero',k);}catch(e){}cpnDrop();cpnSpawn();const P=cpnWho();
  vmS('☺',P.n,P.sub,'<p>«¡Trato hecho! Iré a tu lado. Si veo algo que me interese, te aviso; y de vez en cuando te preguntaré por lo que hayamos leído, para que no se nos olvide.»</p><p class="sub">Háblale con E cuando lo tengas cerca.</p>',[['¡Vamos!',()=>closeDialog(),'quiz']]);}
// ---------------------------------------------------------------- el cuerpo
function cpnDrop(){try{if(CPN.g){scene.remove(CPN.g);CPN.g=null;}}catch(e){}}
function cpnSpawn(){const P=cpnWho();if(!P||CPN.g)return;try{const g=makePerson(P.look);const x=player.x+1.5,z=player.z+1;g.position.set(x,floorAt(x,z),z);scene.add(g);CPN.g=g;}catch(e){CPN.err='cuerpo: '+String(e.message||e).slice(0,80);}}
function cpnMove(dt){const g=CPN.g;if(!g)return;g.visible=ui!=='episode'&&ui!=='voyage'&&ui!=='sea';if(!g.visible)return;
  const Pl=player,bx=Pl.x+Math.sin(Pl.yaw)*2.0-Math.cos(Pl.yaw)*1.1,bz=Pl.z+Math.cos(Pl.yaw)*2.0+Math.sin(Pl.yaw)*1.1;
  if(CPN.stay){const dd=Math.hypot(g.position.x-Pl.x,g.position.z-Pl.z);if(dd>120){CPN.stay=false;toast('<span class="label">'+cpnWho().n+'</span><br>Te alcanza corriendo: «¡No me dejes atrás!»');}else return;}
  const dx=bx-g.position.x,dz=bz-g.position.z,d=Math.hypot(dx,dz);
  if(d>40){g.position.set(bx,floorAt(bx,bz),bz);return;}
  if(d>0.5){const sp=Math.min(d,(d>5?8:d>2?3.2:1.6)*Math.min(dt,0.1));const q={x:g.position.x+dx/d*sp,z:g.position.z+dz/d*sp};try{resolve(q,0.3);}catch(e){}g.position.set(q.x,floorAt(q.x,q.z),q.z);
    g.rotation.y=Math.atan2(dx,dz);CPN.ph+=sp*4.6;try{personWalk(g,CPN.ph,1);}catch(e){}}
  else{const ta=Math.atan2(Pl.x-g.position.x,Pl.z-g.position.z);g.rotation.y+=wrapA(ta-g.rotation.y)*Math.min(1,dt*3);try{personWalk(g,0,0);}catch(e){}}}
// ---------------------------------------------------------------- avisos de estelas de sus temas
function cpnHint(){const P=cpnWho();if(!P||typeof msbTags!=='function')return;const now=performance.now();if(now-CPN.lastHint<90000)return;
  let best=null,bd=28;for(const s of signObjs){if(!s.data||!s.data.text||s.data.go||(state.places||[]).includes(s.data.id))continue;const d=Math.hypot(s.x-player.x,s.z-player.z);if(d>=bd)continue;
    if(!msbTags(s.data).some(k=>P.th.includes(k)))continue;best=s;bd=d;}
  if(!best)return;CPN.lastHint=now;const z=cpnz();z.hints=(z.hints||0)+1;
  const ang=Math.atan2(best.x-player.x,best.z-player.z),rel=wrapA(ang-(player.yaw+Math.PI)),side=Math.abs(rel)<0.6?'delante':Math.abs(rel)>2.5?'detrás de ti':rel>0?'a tu izquierda':'a tu derecha';
  toast('<span class="label">'+P.n+'</span><br>'+P.hint.replace('{p}',best.data.name)+' <span class="sub">('+side+', a unos '+Math.round(bd)+' m)</span>');}
// ---------------------------------------------------------------- repaso espaciado
function cpnDue(){const z=cpnz();let best=null;for(const id in z.box){const b=z.box[id];if(b[1]<=z.pt&&(!best||b[1]<z.box[best][1]))best=id;}return best&&cpnPlace(best)?best:null;}
function cpnQuestion(id){const p=cpnPlace(id),z=cpnz();if(!p)return null;const right=cpnLead(p);const read=(state.places||[]).filter(x=>x!==id).map(cpnPlace).filter(q=>q&&q.text);
  const city=q=>{try{const I=islandOf(q.x);return I?I.id:'_';}catch(e){return '_';}},c0=city(p);
  const pool=read.filter(q=>city(q)===c0).concat(read).concat(PLACES.filter(q=>q.text&&q.id!==id&&city(q)===c0));const seen=new Set([right]),dis=[];
  for(const q of pool){const l=cpnLead(q);if(l&&!seen.has(l)&&l.length>30){seen.add(l);dis.push(l);if(dis.length>=2)break;}}
  if(dis.length<2)return null;const opts=[right,...dis];for(let i=opts.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[opts[i],opts[j]]=[opts[j],opts[i]];}
  return {id,name:p.name,opts,ok:opts.indexOf(right)};}
function cpnAsk(){const P=cpnWho(),z=cpnz();const id=cpnDue();const Q=id&&cpnQuestion(id);
  if(!Q){hjSay('☺',P.n,P.sub,'<p>«Todavía no hemos leído bastante para que te pregunte nada. ¡Vamos a buscar inscripciones!»</p>',[['Seguir hablando',()=>cpnTalk()],vmBye]);return;}
  z.ask=0;z.lastQpt=z.pt;const B=Q.opts.map((t,i)=>[t,()=>cpnAnswer(Q,i)]);
  hjSay('☺',P.n,P.sub,'<p>«A ver si te acuerdas: en «<b>'+Q.name+'</b>», ¿qué leímos?»</p>',B.concat([['No me acuerdo',()=>cpnAnswer(Q,-1)]]));}
function cpnAnswer(Q,i){const P=cpnWho(),z=cpnz(),b=z.box[Q.id]||[0,0],ok=i===Q.ok;
  if(ok){b[0]=Math.min(6,b[0]+1);b[1]=z.pt+180*Math.pow(3,b[0]);z.ok=(z.ok||0)+1;try{qAdd('kl',1,'Repaso con '+P.n);}catch(e){}}else{b[0]=0;b[1]=z.pt+150;z.bad=(z.bad||0)+1;}
  z.box[Q.id]=b;try{save();nlog('repaso',Q.id+' · '+(ok?'bien':'mal'));}catch(e){}
  const mins=Math.round((b[1]-z.pt)/60);
  hjSay('☺',P.n,P.sub,'<p>'+(ok?'«¡Eso es!»':'«Casi… Era esto:»')+'</p><p><i>'+Q.opts[Q.ok]+'</i></p><p class="sub">'+(ok?'Te lo volverá a preguntar dentro de unos '+mins+' minutos de juego, para que no se te olvide.':'Te lo volverá a preguntar pronto.')+'</p>',[['Otra pregunta',()=>cpnAsk()],vmBye]);}
// ---------------------------------------------------------------- hablar
function cpnTalk(){const P=cpnWho(),z=cpnz();if(!P)return;nlog('habla_companero',P.k);
  const mine=(state.places||[]).map(cpnPlace).filter(p=>p&&typeof msbTags==='function'&&msbTags(p).some(k=>P.th.includes(k))).length;
  const B=[];if(z.ask||cpnDue())B.push(['💬 «¿Te hago una pregunta sobre lo que hemos leído?»',()=>cpnAsk(),'quiz']);
  B.push(['¿Qué te ha gustado más hasta ahora?',()=>{const L=(state.places||[]).map(cpnPlace).filter(p=>p&&typeof msbTags==='function'&&msbTags(p).some(k=>P.th.includes(k)));
    const p=L[L.length-1];hjSay('☺',P.n,P.sub,'<p>'+(p?'«Lo último que me ha llamado la atención es «'+p.name+'»: '+cpnLead(p)+' Llevamos '+L.length+' cosas de las que a mí me interesan.»':'«Todavía nada de lo mío. ¡Busquemos!»')+'</p>',[['Seguir hablando',()=>cpnTalk()],vmBye]);}]);
  B.push(['¿Por qué viajas?',()=>hjSay('☺',P.n,P.sub,'<p>«'+P.who+'»</p>',[['Seguir hablando',()=>cpnTalk()],vmBye])]);
  B.push([CPN.stay?'Ven conmigo otra vez':'Espérame aquí un rato',()=>{CPN.stay=!CPN.stay;closeDialog();toast('<span class="label">'+P.n+'</span><br>'+(CPN.stay?'«Te espero aquí. Si te alejas mucho, iré a buscarte.»':'«¡Vamos!»'));}]);
  B.push([z.quiet?'Puedes volver a preguntarme cosas':'No me hagas preguntas por ahora',()=>{z.quiet=!z.quiet;try{save();}catch(e){}closeDialog();toast('<span class="label">'+P.n+'</span><br>'+(z.quiet?'«Como quieras. Si cambias de idea, dímelo.»':'«¡Bien! Ya te preguntaré.»'));}]);
  hjSay('☺',P.n,P.sub,'<p>'+(mine>=8&&!z.endSeen?'«'+P.end+'»':'«¿Qué hacemos?»')+'</p>',B.concat([vmBye]));if(mine>=8&&!z.endSeen){z.endSeen=1;try{save();qAdd('so',1,P.n);}catch(e){}}}
// ---------------------------------------------------------------- el reloj
const CPNT={t:0};
function cpnTick(dt){if(!cpnOn())return;const z=cpnz();
  if(!z.who){cpnDrop();if(!z.offered&&ui==='play'&&$('dialog').hidden&&((state.places||[]).length>=3||(state.lessons||[]).length>=1)&&!(typeof corOn==='function'&&corOn()&&cuzZ().t<600)){const now=performance.now();if(now-CPNT.t>3000){CPNT.t=now;cpnOffer();}}return;}
  if(!CPN.g)cpnSpawn();cpnMove(dt);if(ui!=='play')return;z.pt+=Math.min(dt,0.25);
  const now=performance.now();if(now-CPNT.t<2000)return;CPNT.t=now;cpnHint();
  if(!z.quiet&&!z.ask&&z.pt-(z.lastQpt||0)>360&&cpnDue()){z.ask=1;try{save();}catch(e){}toast('<span class="label">💬 '+cpnWho().n+'</span><br>«Oye, ¿te acuerdas de lo que leímos? Háblame (E) y te pregunto.»');}}
if(CPN.on){
  {const f=findFocus;findFocus=function(){const r=f.apply(this,arguments);try{const g=CPN.g,P=cpnWho();if(g&&g.visible&&P){const dx=g.position.x-player.x,dz=g.position.z-player.z,d=Math.hypot(dx,dz);
    if(d<3.2){const ay=aimYaw(),dot=(dx*-Math.sin(ay)+dz*-Math.cos(ay))/(d||1);const rd=r?Math.hypot(r.x-player.x,r.z-player.z):0,rdot=r?((r.x-player.x)*-Math.sin(ay)+(r.z-player.z)*-Math.cos(ay))/(rd||1):-1;
      // lo que el jugador mira tiene prioridad: el compañero solo gana si no hay otra cosa, o si está más cerca Y más centrado
      if((dot>=0.35||d<1.3)&&(!r||(rd>d+0.4&&dot>rdot+0.05)))return {kind:'npc',cpn:1,data:{name:P.n,id:'cpn'},x:g.position.x,z:g.position.z};}}}catch(e){}return r;};}
  {const f=interact;interact=function(){if(focus&&focus.cpn){try{gfPulse();}catch(e){}cpnTalk();return;}return f.apply(this,arguments);};}
  {const f=readSign;readSign=function(s){const n0=(state&&state.places||[]).length;const r=f.apply(this,arguments);try{if(cpnOn()&&state.places.length>n0&&s&&s.data){const z=cpnz();if(!z.box[s.data.id])z.box[s.data.id]=[0,z.pt+180];}}catch(e){}return r;};}
  if(typeof miFinish==='function'){const f=miFinish;miFinish=function(m){const r=f.apply(this,arguments);try{const P=cpnOn()&&cpnWho();if(P)setTimeout(()=>toast('<span class="label">'+P.n+'</span><br>«'+P.miss[Math.floor(Math.random()*P.miss.length)]+'»'),1500);}catch(e){}return r;};}
  if(typeof decRun==='function'){const f=decRun;decRun=function(k){const r=f.apply(this,arguments);try{const P=cpnOn()&&cpnWho();if(P&&!CPN.decSeen){CPN.decSeen=1;setTimeout(()=>{if(ui==='play')toast('<span class="label">'+P.n+'</span><br>«Lo que decidas con la gente tiene consecuencias. Yo me lo pensaría antes de hablar.»');},4000);}}catch(e){}return r;};}
  if(typeof fxEpi==='function'){const f=fxEpi;fxEpi=function(k){let t=f.apply(this,arguments);try{const P=cpnOn()&&cpnWho();if(P)t+=' '+(k==='volver'?'Antes de embarcar te despides de '+P.n+'. '+P.epi:P.n+' se queda contigo un tiempo más, y luego sigue su camino.');}catch(e){}return t;};}
  {const f=gmDo;gmDo=function(k){if(k==='cpn'){try{gmClose&&gmClose();}catch(e){}if(!state)return;cpnOffer(true);return;}return f.apply(this,arguments);};}
  gfHook('497_companero_de_viaje',function(dt){try{cpnTick(dt);}catch(e){if(!CPN.err){CPN.err=String(e).slice(0,120);console.warn('cpn',e);}}});}
function cpnReport(){if(!CPN.on)return 'Compañero de viaje: apagado (?cpn=0)';if(!state)return 'Compañero de viaje: sin partida';const z=cpnz();
  return 'Compañero de viaje: '+(z.who||'ninguno')+(CPN.g?' (visible)':'')+' · repaso '+Object.keys(z.box).length+' estelas, '+(z.ok||0)+' bien / '+(z.bad||0)+' mal · avisos '+(z.hints||0)+(CPN.err?' · error: '+CPN.err:'');}
