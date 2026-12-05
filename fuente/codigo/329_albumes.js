// ============================================================ LOS ÁLBUMES DEL COLECCIONISTA (5/12)
// Un coleccionista en el ágora (junto a los Epónimos) o en el Foro (junto a la basílica Emilia) lleva la cuenta de todo lo que reúnes
// y premia cada álbum completo con una ventaja permanente:
//   Monedas (179)            → «Ojo de cambista»: una moneda más en hasta cinco pagos al día
//   Vasijas (nuevo)          → «Tinajas de reserva»: el huerto de tu casa ya no se seca
//   Retratos (gente que conoces, 15) → «Amigos en todas partes»: un carro (en Atenas) o una litera (en Roma) te lleva por la ciudad
//   Coronas (324)            → «Piernas de atleta»: andas y corres un 8 % más deprisa
//   Inscripciones (324)      → «Lector de piedras»: Sophía y una bolsa de monedas
//   Naturalista (326; plantas y peces, y 10 animales) → «Mano verde»: las plantas del huerto necesitan un riego menos
// Las vasijas (diez por época) se encuentran por el suelo al pasear, salen a veces como premio en carreras, juegos, recados y pruebas,
// y se compran en el taller de un alfarero (Cerámico) o en el almacén de un mercader de ánforas (junto al Emporio).
function albz(){const z=jpz();if(!z.alb||typeof z.alb!=='object')z.alb={ves:{},done:{},pay:{d:0,n:0}};return z.alb;}
function albOn(k){try{return !!albz().done[k];}catch(e){return false;}}
const ALB_VES={atenas:[
  ['anfora','🏺','Ánfora','Para transportar vino, aceite o salazones por mar; la punta se clavaba en la arena o en un soporte.','Ánforas comerciales halladas en pecios del Egeo'],
  ['panat','🏺','Ánfora panatenaica','El premio de las Panateneas: aceite de los olivos sagrados, con Atenea pintada y la frase «de los juegos de Atenas».','Aristóteles, Constitución de los atenienses 60'],
  ['cratera','⚱️','Crátera','Un cuenco grande para mezclar el vino con agua en el banquete: nadie lo bebe puro.','Platón, Banquete 176e; Ateneo X 426-427 (posterior)'],
  ['kilix','🥣','Kílix','La copa ancha del banquete. Con las últimas gotas se juega al kótabos: lanzarlas a un blanco.','Ateneo XV 665-668 (posterior); vasos pintados con el juego'],
  ['hidria','🏺','Hidria','El cántaro del agua, con tres asas: dos para levantarlo y una para verter. En los vasos, las mujeres la llenan en las fuentes.','Hidrias de figuras negras con escenas de fuente (s. VI a.C.)'],
  ['lecito','🏺','Lécito de fondo blanco','Un frasco estrecho de aceite perfumado para las tumbas, pintado sobre fondo blanco con escenas de despedida.','Lécitos del Cerámico (s. V a.C.)'],
  ['enocoe','🫖','Enócoe','La jarra para servir el vino de la crátera a las copas.','Vasos áticos de figuras rojas'],
  ['pixide','🫙','Píxide','Una cajita redonda con tapa para joyas o cosméticos.','Píxides áticas con escenas de mujeres (s. V a.C.)'],
  ['aribalo','🫙','Aríbalo','Un frasquito de aceite que el atleta lleva colgado de la muñeca en la palestra.','Vasos áticos con atletas que lo llevan colgado'],
  ['chous','🫖','Jarrita de las Antesterias (chous)','En la fiesta del vino nuevo hay concurso de beber una jarra; a los niños de tres años les regalan una jarrita pintada.','Aristófanes, Acarnienses 1000-1002; jarritas halladas en tumbas infantiles']],
 roma:[
  ['sigillata','🥣','Terra sigillata','La vajilla roja y brillante de Arezzo y de la Galia, con el sello del taller en el fondo. Plinio la cita entre las cerámicas famosas.','Plinio XXXV 160-161'],
  ['dressel20','🏺','Ánfora de aceite de la Bética','Redonda y pesada. Vacías, se rompían y se apilaban junto al Emporio: así crece el monte Testaccio, todo de tiestos.','Monte Testaccio (excavaciones modernas)'],
  ['vinaria','🏺','Ánfora de vino','Larga y estrecha, para el vino de Campania o de Hispania. Llevan pintado el contenido y el año.','Inscripciones pintadas en ánforas (tituli picti)'],
  ['lucerna','🪔','Lucerna','La lámpara de aceite de barro, con un relieve y a veces la firma del taller, como FORTIS.','Lucernas firmadas (CIL XV)'],
  ['dolium','⚱️','Dolio','Una tinaja enorme, enterrada a medias, para guardar vino o grano; Catón explica cómo repararla con plomo.','Catón, De la agricultura 39'],
  ['mortero','🥣','Mortero (mortarium)','Un cuenco con piedrecitas en el fondo para majar hierbas, ajo y queso, como en el moretum.','Moretum 90-102 (Apéndice virgiliano)'],
  ['paredes','🥛','Vaso de paredes finas','Vasos para beber tan finos como una cáscara de huevo; se hacen desde hace dos siglos y se pusieron de moda con Augusto.','Hallazgos de Pompeya y de Roma'],
  ['olla','🍲','Olla','La olla de barro de la cocina diaria, para las gachas (puls) y las legumbres.','Plauto, Aulularia (la olla del avaro)'],
  ['vidrio','🫙','Vaso de vidrio soplado','No es de barro, pero ya está en todas las mesas: el vidrio soplado, inventado hace un siglo en la costa de Siria, lo ha abaratado todo.','Plinio XXXVI 190-193'],
  ['urna','⚱️','Urna cineraria','En las tumbas de la vía Apia, las cenizas se guardan en urnas en los nichos de los columbarios.','Columbarios de la vía Apia']]};
function albVesList(){return ALB_VES[jpRO()?'roma':'atenas'];}
function albVesGive(why){const L=albVesList(),z=albz(),miss=L.filter(v=>!z.ves[v[0]]),pool=miss.length&&Math.random()<0.75?miss:L,v=pool[Math.floor(Math.random()*pool.length)];const nw=!z.ves[v[0]];z.ves[v[0]]=(z.ves[v[0]]||0)+1;save();
  toast('<span class="label">'+(nw?'Vasija nueva para tu álbum':'Otra vasija')+'</span><br>'+(why?why+' ':'')+v[1]+' <b>'+v[2]+'</b>');albCheck();return v;}
// ---------- los álbumes
function albDefs(){const ro=jpRO(),J=jpz();const L=[];
  try{const C=coinList(),z=coz();L.push({k:'monedas',t:'Monedas',n:C.filter(c=>z.have[c[0]]).length,N:C.length,r:'Ojo de cambista',rd:'Una moneda más en hasta cinco pagos al día.',how:'Por el suelo, en las actividades y en el cambista.'});}catch(e){}
  {const V=albVesList(),z=albz();L.push({k:'vasijas',t:'Vasijas',n:V.filter(v=>z.ves[v[0]]).length,N:V.length,r:'Tinajas de reserva',rd:'El huerto de tu casa ya no se seca aunque olvides regarlo.',how:'Por el suelo, como premio y en '+(ro?'el almacén del Emporio':'el taller del Cerámico')+'.',list:V.map(v=>[v[1],v[2],v[3],v[4],!!z.ves[v[0]]])});}
  try{const met=NPCS.filter(n=>(state.seen||{})['m:'+n.id]),N=Math.min(15,NPCS.length);L.push({k:'retratos',t:'Retratos',n:Math.min(N,met.length),N,r:'Amigos en todas partes',rd:(ro?'Una litera':'Un carro')+' te lleva a cualquier sitio de la ciudad por una moneda (habla con el coleccionista).',how:'Habla con personas distintas: '+met.length+' conocidas.',list:met.slice(0,40).map(n=>[n.glyph||'☺',n.name,n.title||'','',true])});}catch(e){}
  try{const V=JPV[ro?'roma':'atenas'],keys=Object.keys(V);L.push({k:'coronas',t:'Coronas',n:keys.filter(k=>(J.crowns||{})[k]).length,N:keys.length,r:'Piernas de atleta',rd:'Andas y corres un 8 % más deprisa (a pie).',how:'Gana tres pruebas en cada sede de juegos.',list:keys.map(k=>['❦',JPC[V[k].crown].n,V[k].name,'',!!(J.crowns||{})[k]])});}catch(e){}
  try{const keys=Object.keys(JPI).filter(k=>ro?/roma|pompeii/.test(k):!/roma|pompeii/.test(k));let n=0,N=0;for(const k of keys)for(const it of JPI[k]){N++;if((J.ins||{})[it.id])n++;}L.push({k:'ins',t:'Inscripciones',n,N,r:'Lector de piedras',rd:'Cinco puntos de Sophía y una bolsa de monedas.',how:'Léelas en la ciudad y en '+(ro?'Pompeya':'Delfos y Olimpia')+'.'});}catch(e){}
  try{const A=natAll(),pl=A.filter(e=>e.cat!=='Animales'),an=A.filter(e=>e.cat==='Animales');const N=pl.length+Math.min(10,an.length),n=pl.filter(e=>e.got).length+Math.min(10,an.filter(e=>e.got).length);L.push({k:'nat',t:'Naturalista',n,N,r:'Mano verde',rd:'Las plantas del huerto necesitan un riego menos.',how:'Plantas y peces, y diez animales.'});}catch(e){}
  return L;}
function albCheck(){const z=albz();for(const A of albDefs()){if(A.n>=A.N&&A.N>0&&!z.done[A.k]){z.done[A.k]=1;save();qAdd('kl',2,'Álbum completo');
    if(A.k==='ins'){qAdd('so',5,'Lector de piedras');cyPay(15,'Lector de piedras');}
    setTimeout(()=>{try{jmDlg('★','','Álbum completo: '+A.t,'<p>Has completado el álbum de <b>'+A.t.toLowerCase()+'</b>.</p><p>Ventaja para siempre: <b>'+A.r+'</b>. '+A.rd+'</p>',[['¡Bien!',()=>{}]]);}catch(e){}},600);}}}
// ---------- las ventajas
{const f=cyPay;cyPay=function(n,why){try{if(n>0&&albOn('monedas')){const P=albz().pay,d=state.day||1;if(P.d!==d){P.d=d;P.n=0;}if(P.n<5){P.n++;n++;}}}catch(e){}return f.call(this,n,why);};}
{const f=v2Spd;v2Spd=function(){return f.apply(this,arguments)*(albOn('coronas')&&!MOUNT.riding?1.08:1);};}
{const f=hueState;hueState=function(b){let r=f(b);try{if(r==='seco'&&b&&!b.dead&&albOn('vasijas'))r=((b.n||0)>=hueDef(b.p)[2]?'listo':'creciendo');if(r==='creciendo'&&albOn('nat')&&(b.n||0)>=Math.max(1,hueDef(b.p)[2]-1))r='listo';}catch(e){}return r;};}
function albTravel(){if(!albOn('retratos'))return;if(JPM.race||JPM.er)return toast('Ahora no: termina antes lo que estás haciendo.');if(player.x>8000||!mapaTierra())return toast('Solo dentro de la ciudad.');
  const P=PLACES.filter(p=>p.x<8000&&p.name&&!/^domus_|^ro_prog|sueno|_tuc$|peste|debate|flota|incendio/.test(p.id)).slice(0,80);
  const o=eduOverlay('jpBox',jpRO()?'Una litera de alquiler':'Un carro de alquiler','<p>'+(jpRO()?'Cuatro porteadores te llevan en litera (de día los carros no pueden entrar en Roma: ley de César, la Tabula Heracleensis).':'Un carretero amigo te lleva en su carro de mulas.')+' Una moneda. ¿Adónde?</p><div id="jpG" style="columns:2"></div>');
  const W=o.querySelector('#jpG');for(const p of P){const b=mgBtn(p.name,()=>{if((state.obols||0)<1)return toast('No tienes ni una moneda.');state.obols-=1;updateStats();const[fx,fz]=jpFree(p.x+6,p.z+6,0.8);if(MOUNT.riding)dismount();player.x=fx;player.z=fz;o.remove();ui='play';toast('<span class="label">'+(jpRO()?'En litera':'En carro')+'</span><br>Llegas a '+p.name+'.');});b.style.display='block';b.style.width='100%';b.style.textAlign='left';W.appendChild(b);}}
// ---------- el coleccionista y el alfarero
function albOpen(){albCheck();const L=albDefs(),z=albz();let h='<p>«Yo también colecciono: monedas, vasos, nombres… Enséñame lo tuyo y te diré qué te falta.»</p>';
  for(const A of L){const pc=Math.round(A.n/Math.max(1,A.N)*100);h+='<div style="margin:8px 0;padding:10px;border-radius:8px;background:rgba(255,255,255,.05)"><b>'+(z.done[A.k]?'★ ':'')+A.t+'</b> — '+A.n+' de '+A.N+'<div style="height:8px;border-radius:4px;background:#2a1f16;margin:6px 0"><div style="height:8px;border-radius:4px;width:'+pc+'%;background:'+(z.done[A.k]?'#d9b44a':'#d9874a')+'"></div></div><span class="sub">Premio: <b>'+A.r+'</b> ('+A.rd+') '+(z.done[A.k]?'<b>Conseguido.</b>':A.how)+'</span>'
    +(A.list?'<details style="margin-top:4px"><summary class="sub">Ver el álbum</summary>'+A.list.map(x=>'<div style="margin:3px 0;opacity:'+(x[4]?1:0.45)+'">'+(x[4]?x[0]:'❔')+' <b>'+(x[4]?x[1]:'¿?')+'</b>'+(x[4]&&x[2]?' — <span class="sub">'+x[2]+(x[3]?' ('+x[3]+')':'')+'</span>':'')+'</div>').join('')+'</details>':'')+'</div>';}
  const o=eduOverlay('jpBox','El coleccionista',h+'<div id="jpB"></div>');if(albOn('retratos'))o.querySelector('#jpB').appendChild(mgBtn(jpRO()?'Alquilar una litera':'Alquilar un carro',()=>{o.remove();ui='play';albTravel();}));}
function albPotter(){const z=albz(),d=state.day||1,price=6;if(z.potD===d)return jmDlg('🏺','',jpRO()?'El mercader de ánforas':'El alfarero','<p>«Hoy ya te he vendido una. Vuelve mañana: estoy cociendo otra hornada.»</p>',[['Vale',()=>{}]]);
  jmDlg('🏺','',jpRO()?'El mercader de ánforas':'El alfarero','<p>'+(jpRO()?'«Tengo de todo: sigillata de Arezzo, lucernas, ánforas de la Bética…»':'«Del torno al horno: tres cocciones, con más o menos aire, y sale el negro brillante y el rojo del barro.»')+' Te vende una vasija al azar por '+jpMon(price)+'.</p>',[['Comprar una ('+price+')',()=>{if((state.obols||0)<price)return toast('No tienes bastante dinero.');state.obols-=price;updateStats();z.potD=d;save();albVesGive('Te llevas');}],['Ahora no',()=>{}]]);}
function albBuild(I){if(I)return;const ro=jpRO();const a=ro?jpAt('ro_basilica_emilia',-14,12):jpAt('eponimos',-12,14);if(a){jpPerson(a[0],a[1],ro?{toga:true}:{chiton:'#d8c8a8',himation:'#6a3a2a',beard:true},0);jpObj(a[0],a[1],albOpen,'El coleccionista','tus álbumes',3);}
  const b=ro?jpAt('ro_emporio',14,-10):jpAt('ceramico',-24,-8);if(b){try{for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.12,0.8,8),lam(ro?'#c87a4a':'#b8603a'));m.position.set(b[0]+(i-1.5)*0.55,floorAt(b[0],b[1])+0.4,b[1]+0.9);scene.add(m);}}catch(e){}
    jpPerson(b[0],b[1],{chiton:'#a07050'},0);jpObj(b[0],b[1],albPotter,ro?'Un mercader de ánforas':'Un alfarero','vende vasijas',3);}}
// ---------- encontrar vasijas
{const f=jpWin;jpWin=function(){const r=f.apply(this,arguments);try{if(Math.random()<0.3)setTimeout(()=>albVesGive('Además te regalan'),1200);}catch(e){}return r;};}
{const f=jpEvWin;jpEvWin=function(){const r=f.apply(this,arguments);try{if(Math.random()<0.3)albVesGive('Entre los premios hay');}catch(e){}return r;};}
{const f=jpRaceEnd;jpRaceEnd=function(win){const r=f.apply(this,arguments);try{if(win&&Math.random()<0.35)albVesGive('El jinete te da');}catch(e){}return r;};}
const ALBT={t:0};
{const f=gfTick;gfTick=function(dt){const r=f.apply(this,arguments);try{if(state&&ui==='play'){ALBT.t+=dt;if(ALBT.t>25){ALBT.t=0;const mv=Math.hypot(GF.vx||0,GF.vz||0)>1;if(mv&&mapaTierra()&&Math.random()<0.03)albVesGive('Entre la tierra asoma algo de barro cocido:');albCheck();}}}catch(e){if(!ALBT.err){ALBT.err=String(e).slice(0,120);console.warn('alb',e);}}return r;};}
function albReport(){const L=state?albDefs():[];return 'Álbumes: '+L.map(A=>A.k+' '+A.n+'/'+A.N+(albOn(A.k)?'★':'')).join(' · ')+(ALBT.err?' · ERROR '+ALBT.err:'');}
