// ============================================================ EL CUADERNO DEL NATURALISTA (5/12)
// Un estudioso te pide que observes y anotes plantas, peces del mercado y animales en todos los mapas. En Atenas es un médico de la
// escuela hipocrática que reúne datos para su tratado de dietas (el Régimen hipocrático, hacia 400 a.C., clasifica plantas y animales
// según cómo sientan); no puede ser un discípulo de Aristóteles, que nace en el 384 a.C. En Roma es un lector de la Historia natural
// de Plinio el Viejo, que murió el año pasado en la erupción del Vesubio, y comprueba lo que dice el libro.
//  · Plantas: un ejemplar marcado en su sitio (el olivo de Atenea, el plátano del Iliso, el silfio de Cirene, la higuera Ruminal…).
//  · Peces: un puesto en el mercado (ágora o macellum) con cuatro especies que se anotan de una vez.
//  · Animales: cuentan los que ya has visto con el bestiario (FAUNA_INFO: state.fauna y state.seen 'wa:').
// Cada anotación nueva da Sophía; cada cinco, unas monedas; el cuaderno se consulta hablando con el estudioso.
const NATU={on:[],built:new Set()};
function natuz(){const z=jpz();if(!z.nat||typeof z.nat!=='object')z.nat={};return z.nat;}
// [id, icono, nombre, dónde (lugar de la ciudad o destino), dx, dz, texto, fuente]
const NAT_PL={
 atenas:[
  ['olivo','🫒','El olivo de Atenea','olivo',4,3,'El olivo que Atenea hizo brotar en su disputa con Poseidón. Los persas lo quemaron en el 480 a.C. y al día siguiente tenía un brote nuevo de un codo.','Heródoto VIII 55'],
  ['platano','🌳','El plátano del Iliso','iliso',-6,8,'A la sombra de un plátano alto, junto al Iliso, sitúa Platón la conversación de Sócrates con Fedro: «por Hera, qué lugar tan bonito».','Platón, Fedro 229a-230b'],
  ['mirto','🌿','El mirto','afrodita_urania',6,6,'La planta de Afrodita. Con ramas de mirto se coronan los iniciados de Eleusis y los que cantan en el banquete.','Aristófanes, Ranas 330; Ateneo XV 675'],
  ['vid','🍇','La vid','granja',10,-8,'Hesíodo manda vendimiar cuando Orión y Sirio están en medio del cielo, dejar las uvas al sol diez días y cinco a la sombra.','Hesíodo, Trabajos y días 609-614'],
  ['cebada','🌾','La cebada','granja',-10,10,'De cebada se hace la maza, la torta que come casi todo el mundo; el pan de trigo es más caro.','Hipócrates, Sobre la dieta antigua 3'],
  ['laurel','🌿','El laurel de Apolo','delfos',-20,-36,'El árbol de Apolo, con cuyas hojas se corona a los vencedores de los Juegos Píticos.','Pausanias X 7,8'],
  ['hinojo','🌱','El hinojo de Maratón','maraton',12,-16,'«Márathon» quiere decir hinojo: la llanura tomó el nombre de la planta que crecía en ella.','Etimología de μάραθον; Estrabón (III 4,9) usa la misma palabra para una «llanura del hinojo» en Hispania'],
  ['apio','🥬','El apio silvestre','nemea',-14,12,'Con apio fresco se corona a los vencedores en Nemea; con apio seco, en el Istmo.','Plutarco, Charlas de sobremesa V 3'],
  ['acanto','🌿','El acanto','corinto',14,14,'Cuentan que el escultor Calímaco vio un cesto sobre una tumba rodeado de hojas de acanto y así inventó el capitel corintio (lo cuenta Vitrubio, siglos después).','Vitrubio IV 1,9-10'],
  ['papiro','🌾','El papiro','naucratis',-16,10,'Los egipcios hacen hojas de escribir con él, y también velas, cuerdas y barcas; la parte baja del tallo se come asada.','Heródoto II 92'],
  ['silfio','🌼','El silfio','cirene',10,-14,'La gran riqueza de Cirene: su jugo cura y da sabor; está en las monedas de la ciudad. Se extinguirá en época romana.','Heródoto IV 169; Teofrasto, Historia de las plantas VI 3'],
  ['azafran','🌸','El azafrán','creta',-14,-14,'En los muros del palacio de Cnosos se pintó, hace más de mil años, a alguien recogiendo azafrán. Al restaurarlo se pensó que era un muchacho; hoy se sabe que es un mono azul.','Fresco del recolector de azafrán (Cnosos, Edad del Bronce)']],
 roma:[
  ['ruminal','🌳','La higuera Ruminal','ro_curia',8,10,'La higuera bajo la que la loba amamantó a Rómulo y Remo. En el 58 d.C. se secó y luego volvió a brotar: se tomó como presagio.','Plinio XV 77; Tácito, Anales XIII 58'],
  ['mirtos','🌿','Los mirtos del Quirino','ro_quirino',6,8,'Delante del templo de Quirino había dos mirtos, el «patricio» y el «plebeyo»: según cuál estaba más verde, mandaba más un grupo u otro.','Plinio XV 120-121'],
  ['platanos','🌳','Los plátanos de Pompeyo','ro_pompeyo',10,10,'El pórtico de Pompeyo tiene una arboleda de plátanos en hileras, un lugar de paseo a la sombra.','Propercio II 32,11-12'],
  ['laurel_r','🌿','Los laureles de Augusto','ro_palatino',-8,10,'El Senado puso laureles a la puerta de la casa de Augusto en el Palatino.','Res Gestae 34; Plinio XV 136-137'],
  ['col','🥬','La col','granja',8,8,'Catón la alaba como la mejor verdura y la recomienda para casi todo.','Catón, De la agricultura 156-157'],
  ['puerro','🌱','El puerro','ro_macellum',-10,-14,'Nerón comía puerros con aceite ciertos días del mes para cuidar la voz.','Plinio XIX 108'],
  ['vid_r','🍇','La vid del Falerno','campania',12,-12,'El vino de Falerno, en Campania, es el más famoso de Italia.','Plinio XIV 62'],
  ['olivo_r','🫒','El olivo de la Bética','corduba',-12,12,'El aceite de la Bética llena las ánforas que acaban en el monte Testaccio de Roma.','Estrabón III 2,6'],
  ['papiro_r','🌾','El papiro','alejandria',-16,10,'Plinio explica cómo se hacen las hojas: tiras cruzadas, mojadas con agua del Nilo, prensadas y secadas.','Plinio XIII 74-77'],
  ['palmera','🌴','La palmera de Judea','hierosolyma',12,12,'Los dátiles de Judea, sobre todo los de Jericó, son los más famosos.','Plinio XIII 44'],
  ['cedro','🌲','El cedro','tyrus',-12,-12,'La madera de cedro del Líbano no se pudre: se usa para templos y barcos.','Plinio XIII 53; XVI 197'],
  ['abeto','🌲','El abeto de los Alpes','alpes',10,-14,'El abeto da vigas largas y rectas para tejados y barcos.','Plinio XVI 195']]};
const NAT_FISH={atenas:{at:['mercado',-20,-6],t:'El puesto de pescado del ágora',L:[
  ['atun','🐟','Atún','Llega en bancos por el estrecho; se vende fresco o en salazón.','Aristóteles, Historia de los animales VIII 13 (posterior)'],
  ['anguila','🐍','Anguila del lago Copais','La más cara y la más deseada: en Aristófanes un beocio la trae al mercado y el ateniense casi la abraza.','Aristófanes, Acarnienses 880-894'],
  ['afia','🐠','Boquerones (aphýe)','El pescado de los pobres, frito o en cazuela.','Aristófanes, Caballeros 645-650'],
  ['salmonete','🐡','Salmonete (trígle)','Consagrado a Hécate; en las comedias, los pescaderos son los comerciantes más odiados por sus precios.','Ateneo VII 324-325 (posterior)']]},
 roma:{at:['ro_macellum',-16,-6],t:'El puesto de pescado del macellum',L:[
  ['mullus','🐡','Salmonete (mullus)','Un capricho de ricos: Tiberio se quejó de que se pagaran 30.000 sestercios por tres salmonetes.','Suetonio, Tiberio 34'],
  ['murena','🐍','Morena','Se crían en viveros; el orador Hortensio lloró la muerte de la suya.','Plinio IX 172'],
  ['lupus','🐟','Lubina del Tíber','La mejor, según Horacio, es la que se pesca entre los dos puentes de la ciudad.','Horacio, Sátiras II 2,31-33'],
  ['ostra','🦪','Ostras del Lucrino','Sergio Orata inventó los criaderos de ostras en el lago Lucrino, junto a Bayas.','Plinio IX 168']]}};
function natMode(){return jpRO()?'roma':'atenas';}
function natAnimals(){const ro=jpRO(),L=[];try{for(const sp in FAUNA_INFO){const I=FAUNA_INFO[sp][ro?'R':'A'];if(!I)continue;const seen=!!((state.fauna||{})[sp]||(state.seen||{})['wa:'+sp]);L.push({id:'an_'+sp,ic:'🐾',n:I[0],t:I[1],src:I[2]||'',got:seen});}}catch(e){}return L;}
function natAll(){const m=natMode(),z=natuz(),L=[];for(const p of NAT_PL[m])L.push({id:p[0],ic:p[1],n:p[2],t:p[6],src:p[7],got:!!z[p[0]],where:p[3],cat:'Plantas'});
  for(const f of NAT_FISH[m].L)L.push({id:f[0],ic:f[1],n:f[2],t:f[3],src:f[4],got:!!z[f[0]],cat:'Peces del mercado'});
  for(const a of natAnimals())L.push(Object.assign(a,{cat:'Animales'}));return L;}
function natWhere(w){try{if(PLACES.find(p=>p.id===w)){const p=PLACES.find(q=>q.id===w);return p.name||p.title||w;}const I=ISLANDS.find(i=>i.id===w);if(I)return I.name;}catch(e){}return w;}
function natNote(id,name){const z=natuz();if(z[id])return false;z[id]=1;save();qAdd('so',1,'Cuaderno del naturalista');try{sfxChime();}catch(e){}
  const n=Object.keys(z).length;toast('<span class="label">Anotado en tu cuaderno</span><br>'+name+' ('+n+' observaciones)');if(n%5===0)cyPay(3,'El estudioso paga tus observaciones');return true;}
function natPlant(p,x,z){const y=floorAt(x,z),g=new THREE.Group();g.position.set(x,y,z);const tree=/🌳|🌲|🌴|🫒/.test(p[1]);
  try{if(tree){const t=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.18,2.2,6),lam('#6a4a2a'));t.position.y=1.1;g.add(t);const c=new THREE.Mesh(new THREE.IcosahedronGeometry(1.3,0),lam(p[1]==='🫒'?'#7a8a5a':'#4a6a3a'));c.position.y=2.7;c.scale.y=0.8;g.add(c);}
    else{for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.IcosahedronGeometry(0.28,0),lam(p[1]==='🌸'?'#a070b0':p[1]==='🌼'?'#c8b040':p[1]==='🌾'?'#b8a860':'#5a7a40'));c.position.set(Math.cos(i*1.3)*0.3,0.25+0.1*(i%2),Math.sin(i*1.3)*0.3);g.add(c);}}scene.add(g);}catch(e){}
  jpObj(x,z,()=>natLook(p),'Una planta: '+p[2].replace(/^(El|La|Los|Las) /,'').toLowerCase(),'obsérvala',tree?3.2:2.4);NATU.on.push(p[0]);}
function natLook(p){const first=natNote(p[0],p[2]);jmDlg(p[1],'',p[2],'<p>'+p[6]+'</p><p class="sub">Fuente: '+p[7]+'</p>'+(first?'<p class="sub">Lo anotas en tu cuaderno para el estudioso.</p>':''),[['Seguir',()=>{}]]);}
function natStall(){const F=NAT_FISH[natMode()],z=natuz();let h='<p>El pescadero grita los precios. Mira bien cada pez y anótalo.</p>';
  for(const f of F.L)h+='<div style="display:flex;gap:10px;margin:8px 0;padding:8px;border-radius:8px;background:rgba(255,255,255,.04)"><div style="font-size:30px">'+f[1]+'</div><div><b>'+(z[f[0]]?'✔ ':'')+f[2]+'</b><br>'+f[3]+'<br><span class="sub">'+f[4]+'</span></div></div>';
  const o=eduOverlay('jpBox',F.t,h+'<div id="jpB"></div>');o.querySelector('#jpB').appendChild(mgBtn('Anotarlos todos',()=>{let n=0;for(const f of F.L)if(natNote(f[0],f[2]))n++;o.remove();ui='play';if(!n)toast('Ya los tenías todos.');}));}
function natBook(){const L=natAll(),got=L.filter(e=>e.got).length,cats=['Plantas','Peces del mercado','Animales'];let h='<p>'+(jpRO()?'«Plinio lo escribió todo en 37 libros; yo solo quiero comprobar si tenía razón. Lo que veas, anótalo.»':'«Para curar hay que saber qué come y qué ve cada uno. Tráeme lo que observes: plantas, peces y animales.»')+'</p><p><b>Observaciones: '+got+' de '+L.length+'</b></p>';
  for(const c of cats){const E=L.filter(e=>e.cat===c);h+='<h4 style="color:#f0c890;margin:12px 0 4px">'+c+' ('+E.filter(e=>e.got).length+'/'+E.length+')</h4><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px">';
    for(const e of E)h+='<div style="padding:8px;border-radius:8px;background:rgba(255,255,255,'+(e.got?'.07':'.02')+');opacity:'+(e.got?1:0.6)+'"><span style="font-size:26px">'+(e.got?e.ic:'❔')+'</span> <b>'+(e.got?e.n:'Sin observar')+'</b><br><span class="sub">'+(e.got?e.t+(e.src?' ('+e.src+')':''):(e.where?'Pista: en '+natWhere(e.where)+'.':c==='Animales'?'Pista: por el campo, los bosques o las calles.':'Pista: en el mercado.'))+'</span></div>';h+='</div>';}
  eduOverlay('jpBox',jpRO()?'El cuaderno del lector de Plinio':'El cuaderno del médico',h);}
function natBuild(I){const m=natMode();
  if(!I){const W=jpRO()?['ro_paz',14,-12]:['asklepieion',-14,10];const p=jpAt(W[0],W[1],W[2]);if(p){jpPerson(p[0],p[1],jpRO()?{chiton:'#c8bca0',toga:true}:{chiton:'#d8d0c0',himation:'#5a5a6a',beard:true},0);
      jpObj(p[0],p[1],natBook,jpRO()?'Un lector de Plinio':'Un médico hipocrático','tu cuaderno de naturalista',3);}
    const F=NAT_FISH[m];const q=jpAt(F.at[0],F.at[1],F.at[2]);if(q){try{const t=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.8,0.9),lam('#8a6a4a'));t.position.set(q[0],floorAt(q[0],q[1])+0.4,q[1]);scene.add(t);for(let i=0;i<4;i++){const f=new THREE.Mesh(new THREE.BoxGeometry(0.35,0.06,0.1),lam(['#8a9aa8','#6a5a4a','#c0c8d0','#c86a5a'][i]));f.position.set(q[0]-0.6+i*0.4,floorAt(q[0],q[1])+0.84,q[1]);scene.add(f);}}catch(e){}
      jpPerson(q[0],q[1]-1.2,jpRO()?{chiton:'#9a8a6a'}:{chiton:'#a89070'},0);jpObj(q[0],q[1],natStall,'Un pescadero','anota los peces',2.8);}
    for(const p of NAT_PL[m]){if(ISLANDS.some(i=>i.id===p[3]))continue;const x=jpAt(p[3],p[4],p[5]);if(x)natPlant(p,x[0],x[1]);}}
  else{const A=mtmAnchor(I);for(const p of NAT_PL[m]){if(p[3]!==I.id)continue;const x=jpFree(A.x+p[4]*3,A.z+p[5]*3,1.2);natPlant(p,x[0],x[1]);}}}
function natReport(){const L=state?natAll():[];return 'Naturalista: '+L.filter(e=>e.got).length+'/'+L.length+' observaciones · '+NATU.on.length+' plantas puestas';}
