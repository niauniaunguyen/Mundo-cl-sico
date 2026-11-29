// ============================================================ MÁS USOS PARA LOS OBJETOS DEL ZURRÓN (29/11)
// Revisión de los 25 objetos (087, 091, 097, 205): varios prometían algo que el juego no hacía (el cayado «trepa más deprisa», el
// óbolo «para Caronte», las tortas «para Cerbero», la rama dorada «la llave del inframundo») y otros solo daban un mensaje. Aquí:
//  · CAYADO: ahora sí, cuesta arriba vas un 25 % más deprisa.
//  · ANTORCHA: en el Inframundo, en las cuevas y en el laberinto, sin antorcha no se ve más allá de unos pasos.
//  · ACEITE: si se te acaban las antorchas, con una ampolla de aceite enciendes una lucerna (dos horas).
//  · ÓBOLO, TORTAS, RAMA DORADA: Caronte cobra el óbolo; Cerbero se come la torta; la rama se deja en el arco de la ciudad de Dite.
//  · AMULETO: la laminilla de oro sirve de contraseña ante los guardianes del lago de la Memoria; el espino aparta a las sombras.
//  · LIRA: tocar con Orfeo y ante los reyes de abajo. · HONDA: espantar los buitres de Ticio. · PÉTASO: Hermes lo reconoce.
//  · BOLSA: comprar comida en las escenas de los barrios (quita el cansancio del calor). · ODRE: dar de beber al aguador.
//  · TABLILLA: apuntar las escenas de los barrios (a las diez, sabiduría). · TÉSERA: en otras ciudades te dan comida y techo.
//  · ANILLO: sellar como fiador o una carta de recomendación. · PINÁKION: ir de testigo como ciudadano.
// Las opciones nuevas aparecen como preguntas más en las conversaciones (con ★), solo si llevas el objeto.
function ouz(){if(!state.objUse||typeof state.objUse!=='object')state.objUse={};return state.objUse;}
function ouOnce(k,perDay){const z=ouz(),d=state.day||1;if(perDay){if(z[k]===d)return false;z[k]=d;}else{if(z[k])return false;z[k]=1;}save();return true;}
function ouHas(k){const h=hbz();return !!(h.got&&h.got[k])||hbCnt(k)>0;}
function ouPay(n){if((state.obols||0)<n)return false;state.obols-=n;try{updateStats();}catch(e){}save();return true;}
const OU_RO=()=>MODE==='roma',OU_COIN=()=>OU_RO()?'as':'óbolo';
// una respuesta que hace algo al elegirla: infTalk pinta la respuesta con '<p>'+a+'</p>', y eso llama a toString una vez por clic
function ouAct(fn){return {toString(){try{return fn();}catch(e){return '…';}}};}
function ouOpt(label,fn){return ['★ '+label,ouAct(fn)];}
// ---------- opciones por conversación
function ouExtras(name){const X=[],ro=OU_RO(),N=(g,l)=>ro?l:g;const has=ouHas;
  // --- inframundo
  if(name===N('Caronte','Charon')){if(hbCnt('obolo')>0)X.push(ouOpt('Pagarle el óbolo',()=>{hbAddCnt('obolo',-1);if(ouOnce('ou_obolo'))qAdd('eu',2,'Has pagado a Caronte como se debe.');
      return '«Vaya, uno que paga.» Caronte muerde la moneda y se la guarda. A los muertos se les ponía un óbolo en la boca para el barquero; en las Ranas (140, del 405 a.C.) el precio ya es de dos.';}));}
  if(name==='Cerbero'){if(hbCnt('tortas')>0)X.push(ouOpt('Echarle una torta de miel',()=>{hbAddCnt('tortas',-1);if(ouOnce('ou_tortas'))qAdd('eu',1);
      return 'Las tres cabezas se despiertan a la vez y se disputan la torta; luego vuelven a dormirse, satisfechas. La Sibila le echó a Cerbero una torta de miel con somnífero (Eneida VI 417-425); en la Lisístrata (601) ya se habla de la torta de miel que se da al muerto.';}));}
  if(name==='Las sombras de la orilla'){if(!ro&&hbz().got.espino)X.push(ouOpt('Mostrar la ramita de espino',()=>{if(ouOnce('ou_espino'))qAdd('eu',1);
      return 'Las sombras retroceden. En las Antesterias, la fiesta en la que los muertos visitan Atenas, se masticaba espino por la mañana y se untaban las puertas con pez para protegerse de ellos (Focio, Léxico, s.v. rhamnos y miara hemera).';}));}
  if(name===N('Hermes Psicopompo','Mercurio')){if(has('petaso'))X.push(ouOpt('Enseñarle tu pétaso',()=>{if(ouOnce('ou_petaso'))qAdd('kl',1);
      return '«¡Hombre, un sombrero como el mío!» Hermes se ríe y se toca el ala del suyo. El pétaso de ala ancha es el sombrero de los viajeros, y por eso el de Hermes, el dios de los caminos, en los vasos y en las estatuas.';}));}
  if(name===N('Hades','Plutón')||name===N('Perséfone','Proserpina')){if(has('lira'))X.push(ouOpt('Tocar la lira para los reyes de abajo',()=>{if(ouOnce('ou_lira_hades'))qAdd('eu',2,'Has tocado para los reyes de abajo.');try{objTone([392,494,587,784,587,494,392],'triangle');}catch(e){}
      return 'Tocas despacio. '+N('Perséfone','Proserpina')+' cierra los ojos; hasta '+N('Hades','Plutón')+' baja la mirada. Así convenció Orfeo a los dioses de abajo para que le devolvieran a Eurídice (Virgilio, Geórgicas IV 467-484; Ovidio, Metamorfosis X 40-48).';}));}
  if(name==='Orfeo'){if(has('lira'))X.push(ouOpt('Tocar la lira con Orfeo',()=>{if(ouOnce('ou_orfeo'))qAdd('so',1),qAdd('kl',1);try{objTone([523,659,784,1046,784,659,523],'triangle');}catch(e){}
      return 'Orfeo te escucha, sonríe y se une a ti; los árboles parecen inclinarse. Según el mito, con su canto movía las piedras, amansaba a las fieras y hacía andar a los árboles (Eurípides, Bacantes 561-564; Simónides, fr. 62).';}));}
  if(name==='Las dos fuentes'){if(!ro&&state.fest&&state.fest.orficos)X.push(ouOpt('Decir a los guardianes las palabras de la laminilla',()=>{if(ouOnce('ou_mnemosine'))qAdd('so',3,'Has bebido del lago de la Memoria.');if(hbz().got.odre){hbz().odre=3;save();}
      return '«Soy hija de la Tierra y del Cielo estrellado; tengo sed y me muero: dadme pronto agua fresca del lago de la Memoria.» Los guardianes se apartan. Bebes, y recuerdas todo lo que has aprendido en el viaje.'+(hbz().got.odre?' Llenas también el odre.':'')+' (laminilla de Hiponion, hacia el 400 a.C.)';}));
    else if(!ro)X.push(['★ ¿Y si no sé qué decir?','Los guardianes solo dejan pasar a quien sabe las palabras: las llevaban escritas los iniciados en los misterios órficos, en una laminilla de oro. Si un día te inicias, vuelve con ella.']);}
  if(name==='La puerta de la ciudad'&&ro&&has('rama'))X.push(ouOpt('Dejar la rama dorada en el arco',()=>{if(ouOnce('ou_rama'))qAdd('eu',3,'Has dejado la rama dorada para Proserpina.');
    return 'Clavas la rama de oro en el umbral, bajo el arco, como hizo Eneas: es el regalo que Proserpina pide a quien entra vivo en su reino (Eneida VI 136-148 y 635-636).';}));
  if(name==='Ticio'&&has('honda'))X.push(ouOpt('Espantar a los buitres con la honda',()=>{try{objSling();}catch(e){}if(ouOnce('ou_honda'))qAdd('so',1);
    return 'La piedra pasa silbando y los dos buitres levantan el vuelo… y vuelven en cuanto se posa el polvo. El castigo de Ticio no se acaba nunca (Odisea XI 578-581): en el Hades no hay quien lo cambie.';}));
  // --- escenas de los barrios (296)
  const food={'La panadera':['un pan de trigo',1],'El mostrador':['un cuenco de lentejas y un vaso de vino caliente',1],'El salchichero':['una salchicha lucánica',1],'La cerveza':['un cuenco de cerveza',1],'El pescado seco':['un pescado seco',1],'El pan':['un pan de espelta',1]};
  if(food[name]){const[f,c]=food[name];X.push(ouOpt('Comprar '+f+' ('+c+' '+OU_COIN()+')',()=>{if(!ouPay(c))return 'No te llega el dinero.';try{WXS.heatE=0;}catch(e){}
    return 'Te comes '+f+' ahí mismo, de pie, como todo el mundo. Se te pasa el cansancio.'+(ro?' En las ínsulas casi nadie tiene cocina: se come en la calle.':' La mayoría come dos veces al día: algo ligero por la mañana y la cena al caer la tarde.');}));}
  if(name==='El aguador'&&hbz().got.odre&&hbz().odre>0)X.push(ouOpt('Darle de beber de tu odre',()=>{hbz().odre=Math.max(0,hbz().odre-1);save();if(ouOnce('ou_aguador',true))qAdd('ar',1);
    return '«¡Que los dioses te lo paguen! Subo agua todo el día y no me queda ni para mí.»';}));
  if(name==='El acreedor'&&!ro){if(has('anillo'))X.push(ouOpt('Salir fiador y sellar el acuerdo',()=>{if(ouOnce('ou_fiador'))qAdd('lo',1,'Has salido fiador.');
      return 'Propones un plazo y sales fiador: aprietas tu anillo sobre la cera de la tablilla. El acreedor gruñe, pero acepta: con un fiador ciudadano, la deuda está segura. Salir fiador era un favor serio entre amigos, y también un riesgo: «sal fiador y la ruina está cerca», decía un refrán que se atribuía a los Siete Sabios.';}));
    if(hbz().got.pinakion)X.push(ouOpt('Ofrecerte como testigo',()=>{if(ouOnce('ou_testigo'))qAdd('lo',1);
      return 'Como ciudadano, puedes servir de testigo de la citación (kleter): en los pleitos atenienses, quien citaba a juicio debía llevar uno o dos testigos que lo vieran (Aristófanes, Nubes 1218-1221).';}));}
  if(name==='La salutación'&&has('anillo'))X.push(ouOpt('Sellar una carta de recomendación',()=>{if(!ouOnce('ou_carta',true))return 'Hoy ya has sellado una.';state.obols=(state.obols||0)+2;try{updateStats();}catch(e){}qAdd('lo',1);
    return 'Uno de los clientes te pide que le recomiendes a un amigo tuyo. Escribes unas líneas en la tablilla y la cierras con tu sello; te da dos ases por la molestia. Las cartas de recomendación llenan un libro entero de las de Cicerón (Cartas a los amigos, libro XIII).';}));
  // tésera: fuera de tu ciudad, comida y techo
  try{const I=player.x>8000?islandOf(player.x):null;if(I&&has('tesera')&&VB_NAMES.has(name))X.push(ouOpt('Enseñar tu tésera de hospitalidad',()=>{if(!ouOnce('ou_tesera_'+I.id,true))return 'Ya te han dado de comer hoy en esta ciudad.';try{WXS.heatE=0;}catch(e){}qAdd('ar',1);
    return 'Al ver la media ficha, te invitan a pasar: agua para los pies, pan, aceitunas y un sitio junto al fuego. La hospitalidad (xenía) obligaba a los dos lados, y pasaba de padres a hijos: Glauco y Diomedes dejan de luchar al descubrir que sus abuelos fueron huéspedes (Ilíada VI 212-231).';}));}catch(e){}
  return X;}
const VB_NAMES=new Set();try{for(const c in VB_SC)for(const s of VB_SC[c])VB_NAMES.add(s[5][1]);}catch(e){}
// la tablilla apunta las escenas de los barrios
function ouNote(name){if(!VB_NAMES.has(name))return;const z=ouz();z.vbSeen=z.vbSeen||{};if(z.vbSeen[name])return;if(!hbz().got.tablilla){if(!z.vbHint){z.vbHint=1;save();toast('Si tuvieras la tablilla de cera, podrías apuntar estas escenas de la vida de la ciudad.');}return;}
  z.vbSeen[name]=1;const n=Object.keys(z.vbSeen).length;save();toast('<span class="label">En tu tablilla</span><br>Apuntas «'+name+'». Llevas '+n+' de '+VB_NAMES.size+' escenas de la vida de cada día.');if(n===10)qAdd('so',2,'Has apuntado diez escenas de la vida de cada día.');}
{const f=infTalk;infTalk=function(glyph,name,title,intro,topics,src){let T=topics;try{const X=ouExtras(name);if(X.length)T=topics.concat(X);ouNote(name);}catch(e){}return f.call(this,glyph,name,title,intro,T,src);};}
// ---------- el cayado: cuesta arriba, más deprisa
{const f=wxSpeed;wxSpeed=function(){let s=f.apply(this,arguments);try{if(hbz().got.baston&&!MOUNT.riding&&!(typeof FLY!=='undefined'&&FLY.on)){const a=player.yaw,h=floorAt(player.x-Math.sin(a)*2,player.z-Math.cos(a)*2)-player.feet;if(h>0.35&&h<3)s*=1.25;}}catch(e){}return s;};}
// ---------- la antorcha en la oscuridad: Inframundo, cuevas y laberinto (al salir, la niebla vuelve a como estaba)
const OU_FOG={v:null};
{const f=gfTick;gfTick=function(dt){const r=f.apply(this,arguments);try{if(!state||!scene.fog)return r;let dark=false;
  if(typeof inf2In==='function'&&inf2In())dark=true;else if(typeof INT2!=='undefined'&&INT2.in&&INT2.in.o&&INT2.in.o.cave)dark=true;else if(typeof inMaze==='function'&&inMaze(player.x,player.z))dark=true;
  const lit=typeof TORCH!=='undefined'&&TORCH.on;if(dark&&!lit){if(!OU_FOG.v)OU_FOG.v=[scene.fog.near,scene.fog.far];scene.fog.near=Math.min(scene.fog.near,6);scene.fog.far=Math.min(scene.fog.far,70);if(!ouz().darkHint){ouz().darkHint=1;save();toast('Está muy oscuro. Enciende la antorcha (casilla 1 y R) para ver más lejos.');}}
  else if(OU_FOG.v){if(scene.fog.far<=70.01){scene.fog.near=OU_FOG.v[0];scene.fog.far=OU_FOG.v[1];}OU_FOG.v=null;}}catch(e){}return r;};}
// ---------- el aceite: si no quedan antorchas, una lucerna
{const it=HB_ITEMS.find(i=>i.k==='aceite');if(it){const u0=it.use;it.use=function(){try{const h=uxz();if(typeof HB_GYM==='function'&&!HB_GYM()&&h.burn<=0&&h.antor<=0&&hbCnt('aceite')>0){hbAddCnt('aceite',-1);h.burn=2;save();try{if(!TORCH.on)toggleTorchUx();}catch(e){}
  toast('<span class="label">Lucerna</span><br>Llenas de aceite una lucerna de barro y enciendes la mecha: te alumbrará unas dos horas. Las lucernas de aceite de oliva eran la luz de cada casa.');return;}}catch(e){}return u0.apply(this,arguments);};
  it.how=(it.how||'')+' Si se te acaban las antorchas, también sirve para encender una lucerna.';}}
// ---------- textos del zurrón al día: lo que hace de verdad cada objeto
{const set=(k,t)=>{const it=HB_ITEMS.find(i=>i.k===k);if(it)it.how=(it.how||'')+' '+t;};
  set('baston','Cuesta arriba vas un 25 % más deprisa.');set('obolo','Ante Caronte, en el Inframundo: pregúntale y págale.');set('tortas','Ante Cerbero, en la puerta de Hades. También las venden en el mercado.');
  set('rama','En la puerta de la ciudad de Dite, en el Inframundo.');set('honda','También espanta a los buitres de Ticio, en el Tártaro.');set('lira','Ante Orfeo y ante los reyes del Inframundo.');
  set('tesera','En las calles de otras ciudades, enséñala a los vecinos: te darán comida y techo.');set('anillo','Sirve para salir fiador y para sellar cartas de recomendación (en los barrios).');
  set('pinakion','Como ciudadano también puedes ir de testigo (en los barrios).');set('tablilla','Apunta las escenas de la vida de los barrios.');set('petaso','Hermes, en el Inframundo, se fija en él.');}
