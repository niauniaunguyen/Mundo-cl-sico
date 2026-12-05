// ============================================================ TU CASA: HUERTO, TROFEOS Y VISITAS (5/12)
// La casa ya se compra (052) y se decora (suelos, paredes, muebles y figurillas, 257). Ahora además:
//  · Un huerto en el patio con tres bancales: compras semillas, riegas una vez al día y, cuando han recibido tantos riegos como días
//    necesita la planta, cosechas (monedas y un dato). Si pasas tres días sin regar, se seca. En Atenas, además, un «jardín de Adonis»
//    en una maceta, que brota en un día y se marchita enseguida.
//  · Un estante con tus trofeos: las coronas de los juegos (324), las carreras ganadas, el cuaderno de inscripciones y el del
//    naturalista; cada corona se ve sobre el estante.
//  · Visitas que comentan lo que ven, como los invitados de Trimalción en el Satiricón de Petronio.
const HUE={g:null,plants:[],shelf:null,sig:'',pos:{A:[[-4.6,10.2],[-4.6,11.8],[-4.6,13.4]],R:[[-4.6,10.2],[-4.6,11.8],[-4.6,13.4]]},vis:0};
const HUE_P={A:[['poleo','Poleo',2,1,5,'Con harina de cebada y agua, el poleo hace el kykeón, la bebida de Deméter en Eleusis.','Himno homérico a Deméter 208-210'],
  ['cebolla','Cebolla',2,3,8,'Cebollas y ajos son el condimento de los pobres; los soldados los llevan en la mochila.','Aristófanes, Acarnienses 550; Jenofonte, Banquete IV 7-8'],
  ['lechuga','Lechuga',3,4,11,'Teofrasto distingue varias clases de lechuga, unas más dulces y otras más amargas.','Teofrasto, Historia de las plantas VII 4,5 (posterior)'],
  ['adonis','Jardín de Adonis',1,1,0,'En las Adonias, las mujeres siembran en macetas semillas que brotan en pocos días y se marchitan enseguida, por la muerte de Adonis. Platón lo usa como ejemplo de lo que crece deprisa y no da fruto.','Platón, Fedro 276b; Teofrasto, Historia de las plantas VI 7,3']],
 R:[['col','Col',3,3,9,'Catón la alaba como la mejor verdura: cruda con vinagre, cocida, y hasta como remedio.','Catón, De la agricultura 156-157'],
  ['puerro','Puerro',3,3,9,'Nerón comía puerros con aceite ciertos días para cuidar la voz.','Plinio XIX 108'],
  ['lechuga_r','Lechuga',2,2,6,'Plinio cuenta que el médico Antonio Musa curó a Augusto con lechugas.','Plinio XIX 128; Columela X 179-193'],
  ['ruda','Ruda',2,1,5,'La ruda va en el moretum, el majado de queso, ajo y hierbas del campesino Símilo.','Moretum 88-89 (Apéndice virgiliano)']]};
function huez(){const z=jpz();if(!z.hue||typeof z.hue!=='object')z.hue={b:[null,null,null],vis:0};return z.hue;}
function hueK(){return jpRO()?'R':'A';}
function hueDef(id){for(const k in HUE_P)for(const p of HUE_P[k])if(p[0]===id)return p;return null;}
function hueState(b){if(!b)return 'vacío';const p=hueDef(b.p),d=state.day||1;if(!p)return 'vacío';if(b.dead)return 'seco';if(d-(b.w||b.d0)>=3)return 'seco';if((b.n||0)>=p[2])return 'listo';return 'creciendo';}
function hueBuild(){if(typeof CASA==='undefined'||!CASA.X)return;const ro=jpRO(),z=huez(),sig=MODE+JSON.stringify(z.b)+(state.day||1)+JSON.stringify(jpz().crowns||{});if(HUE.g&&HUE.sig===sig)return;HUE.sig=sig;
  if(HUE.g)scene.remove(HUE.g);const g=new THREE.Group();g.position.set(CASA.X,CASA.Y,CASA.Z);g.userData.noSeal=true;scene.add(g);HUE.g=g;const P=HUE.pos[hueK()];
  P.forEach(([x,zz],i)=>{box(1.1,0.4,1.3,lam('#7a5a3a'),x,0.2,zz,g);box(0.95,0.06,1.15,lam('#4a3424'),x,0.41,zz,g);const b=z.b[i],st=hueState(b);if(!b)return;const p=hueDef(b.p);
    const f=st==='listo'?1:st==='seco'?0.6:Math.min(1,0.25+(b.n||0)/p[2]*0.75),col=st==='seco'?'#8a7a4a':'#5a8a3a';
    for(let k=0;k<5;k++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(0.16*f+0.05,0),lam(col));m.position.set(x-0.35+(k%3)*0.35,0.46+0.12*f,zz-0.35+Math.floor(k/3)*0.6+(k%2)*0.1);g.add(m);}});
  // el estante de los trofeos
  box(0.5,1.6,2.6,roleMat?roleMat('wood'):lam('#6a4a2a'),5.5,0.8,12.5,g);const C=jpz().crowns||{},cc={oil:'#c86a3a',olivo:'#7a8a5a',laurel:'#3a6a3a',apio_seco:'#a8a070',apio:'#6a9a4a',pino:'#2a5a3a',palma:'#8aa040'};let k=0;
  for(const key in C){const V=jpVenue(key==='main'?null:{id:key});if(!V)continue;const c=V.crown;let m;if(c==='oil'){m=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.08,0.4,8),lam(cc.oil));m.position.set(5.4,1.8,11.6+k*0.5);}
    else{m=new THREE.Mesh(new THREE.TorusGeometry(0.16,0.04,5,12),lam(cc[c]||'#5a7a3a'));m.rotation.x=Math.PI/2;m.position.set(5.4,1.64,11.6+k*0.5);}g.add(m);k++;if(k>4)break;}
  if(!CASA.objs.some(o=>o.act==='huerto')){const add=(x,z2,act,name,sub)=>{const lb=labelSprite(name,sub,false);lb.position.set(CASA.X+x,CASA.Y+2.6,CASA.Z+z2);lb.visible=false;scene.add(lb);CASA.objs.push({kind:'hogar',act,x:CASA.X+x,z:CASA.Z+z2,lb,r:2.4,data:{name,role:''}});};
    add(-3.6,11.8,'huerto','El huerto','siembra, riega y cosecha');add(4.4,12.5,'trofeos','Tus trofeos','coronas y cuadernos');try{addCirc(CASA.X+5.5,CASA.Z+12.5,0.9);}catch(e){}}}
{const f=hogarAct;hogarAct=function(o){if(o&&o.act==='huerto')return hueOpen();if(o&&o.act==='trofeos')return hueTrophies();return f.apply(this,arguments);};}
function hueOpen(){const z=huez(),d=state.day||1,L=HUE_P[hueK()],mon=jpRO()?'sestercios':'óbolos';let h='<p>Tres bancales en el patio. Riega cada uno una vez al día; cuando haya recibido tantos riegos como días necesita, cosecha. Si pasan tres días sin agua, se seca.</p>';
  z.b.forEach((b,i)=>{const st=hueState(b),p=b&&hueDef(b.p);h+='<div style="margin:8px 0;padding:8px;border-radius:8px;background:rgba(255,255,255,.05)"><b>Bancal '+(i+1)+':</b> '+(p?p[1]+' — '+st+(st==='creciendo'?' ('+(b.n||0)+'/'+p[2]+' riegos'+(b.w===d?', ya regado hoy':'')+')':''):'vacío')+'<div data-i="'+i+'"></div></div>';});
  const o=eduOverlay('jpBox','El huerto',h+'<p class="sub">Semillas: '+L.map(p=>p[1]+' ('+p[3]+' '+mon+', '+p[2]+' '+(p[2]>1?'días':'día')+')').join(' · ')+'</p>');
  z.b.forEach((b,i)=>{const W=o.querySelector('div[data-i="'+i+'"]'),st=hueState(b);
    if(!b||st==='seco'){if(st==='seco')W.appendChild(mgBtn('Arrancar lo seco',()=>{z.b[i]=null;save();HUE.sig='';hueBuild();hueOpen();}));else for(const p of L)W.appendChild(mgBtn('Sembrar '+p[1].toLowerCase(),()=>{if((state.obols||0)<p[3])return toast('No tienes bastante dinero.');state.obols-=p[3];updateStats();z.b[i]={p:p[0],d0:d,w:d-1,n:0};save();HUE.sig='';hueBuild();hueOpen();}));}
    else if(st==='creciendo'){if(b.w!==d)W.appendChild(mgBtn('Regar',()=>{b.w=d;b.n=(b.n||0)+1;save();try{sfxSplash(false);}catch(e){}HUE.sig='';hueBuild();hueOpen();}));}
    else if(st==='listo')W.appendChild(mgBtn('Cosechar',()=>{const p=hueDef(b.p);z.b[i]=null;z.cos=(z.cos||0)+1;save();HUE.sig='';hueBuild();o.remove();ui='play';if(p[4])cyPay(p[4],'Cosecha: '+p[1].toLowerCase());if(p[0]==='adonis')qAdd('eu',1,'Adonias');else qAdd('so',1,'Huerto');
      jmDlg('❀','',p[1],'<p>'+p[5]+'</p><p class="sub">Fuente: '+p[6]+'</p>',[['Seguir',()=>{}]]);}));});}
function hueTrophies(){const z=jpz(),C=z.crowns||{},keys=Object.keys(C);let h='<h4 style="color:#f0c890">Coronas y premios</h4>';
  h+=keys.length?keys.map(k=>{const V=jpVenue(k==='main'?null:{id:k});return V?'<p>❦ <b>'+JPC[V.crown].n+'</b> — '+V.name+'</p>':'';}).join(''):'<p class="sub">Aún ninguna: gana tres pruebas en unos juegos (la Academia, Olimpia, Delfos, el Istmo, Nemea; en Roma, el Circo Máximo).</p>';
  h+='<p>♞ Carreras a caballo ganadas: <b>'+(z.races||0)+'</b> · ⚀ Partidas ganadas: <b>'+(z.games||0)+'</b> · ✉ Recados completos: <b>'+(z.ers||0)+'</b></p>';
  const ins=Object.keys(z.ins||{}).length;let tot=0;for(const k in JPI)tot+=JPI[k].length;h+='<p>✎ Inscripciones leídas: <b>'+ins+'</b> de '+tot+' (en los dos modos)</p>';
  try{const L=natAll();h+='<p>❦ Cuaderno del naturalista: <b>'+L.filter(e=>e.got).length+'</b> de '+L.length+'</p>';}catch(e){}
  try{const o=oraz();h+='<p>✧ Consultas a oráculos y adivinos: <b>'+o.n+'</b></p>';}catch(e){}
  const hz2=huez();h+='<p>❀ Cosechas del huerto: <b>'+(hz2.cos||0)+'</b></p>';eduOverlay('jpBox','Tus trofeos',h);}
// las visitas comentan (una vez por día de juego, distinta de la de la decoración)
const HUE_SAY={A:{corona:'¡Una corona en tu estante! Cuando pase por la calle diré que vivo junto a un vencedor.',huerto:'¡Qué bien huele tu poleo! Mi abuela hacía kykeón con él.',ins:'¿Sabes leer las piedras viejas? Ya me explicarás qué pone en la del ágora.',nat:'Tu cuaderno de plantas está mejor que el del médico.',nada:'Bonita casa. Le falta algo… ¿una corona, quizá?'},
 R:{corona:'¡Una corona! Esto parece la casa de un auriga de los Verdes.',huerto:'Coles, puerros… ¡Catón estaría orgulloso de ti!',ins:'Me han dicho que lees inscripciones. Trimalción no sabía ni las suyas.',nat:'¿Lo has anotado todo como Plinio? Él no paraba de leer ni en el baño.',nada:'Tu casa es más sencilla que la de Trimalción. Mejor: él tenía un reloj en el comedor y un esclavo tocando la trompeta para contar las horas.'}};
function hueVisit(){const z=huez(),d=state.day||1;if(z.vis===d)return;z.vis=d;save();const S=HUE_SAY[hueK()],J=jpz();let k='nada';
  if(Object.keys(J.crowns||{}).length)k='corona';else if(z.b.some(b=>b))k='huerto';else if(Object.keys(J.ins||{}).length>3)k='ins';else{try{if(natAll().filter(e=>e.got).length>5)k='nat';}catch(e){}}
  const who=jpRO()?['Un amigo de tu patrono','Tu vecina Fannia']:['Tu vecino Cármides','Una vecina, Filina'];setTimeout(()=>toast('<span class="label">'+who[d%2]+' de visita</span><br>«'+S[k]+'»'),4000);}
{const f=gfTick;gfTick=function(dt){const r=f.apply(this,arguments);try{if(state&&ui!=='start'){HUE.t=(HUE.t||0)+dt;if(HUE.t>1.5){HUE.t=0;if(typeof CASA!=='undefined'&&CASA.X){hueBuild();if(CASA.inside&&!HUE.in)hueVisit();HUE.in=!!CASA.inside;}}}}catch(e){if(!HUE.err){HUE.err=String(e).slice(0,120);console.warn('hue',e);}}return r;};}
function hueReport(){const z=state&&huez();return 'Casa: huerto '+(z?z.b.map(b=>b?b.p+':'+hueState(b):'-').join(','):'')+' · cosechas '+(z?z.cos||0:0)+(HUE.err?' · ERROR '+HUE.err:'');}
