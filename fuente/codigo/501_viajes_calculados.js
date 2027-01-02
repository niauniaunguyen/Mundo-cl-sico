// ============================================================ VIAJES CALCULADOS (24/12)  ·  ?via=0 lo apaga  ·  prefijo via
// Antes, el texto de un viaje iba ligado a un destino («unos cinco días por el canal y el Nilo»), y fallaba entre dos sitios que no fueran
// la ciudad de partida: de Tarraco a Massilia se leía el viaje desde Ostia. Ahora hay una red: calzadas y caminos, rutas de mar y ríos.
//  · Cada tramo tiene kilómetros, modo y dificultad; de ahí salen los días, el precio y el riesgo (viaCost), según la estación y el rumbo.
//  · Tres rutas (Dijkstra con tres pesos): la más rápida, la más barata y la más segura. Si coinciden, se enseña una sola.
//  · Se elige en un mapa, antes de los preparativos de 498. La pantalla del viaje dibuja la ruta. Llegar tarda lo que toca en el calendario
//    del juego, que está comprimido (SEASON_DAYS días de juego por mes).
// VELOCIDADES. Mar, Roma: la nave mercante navega también de noche; Plinio (XIX 3-4) da los mejores viajes: Ostia-Gades en siete días, la
// Hispania Citerior en cuatro, la Narbonense en tres, África en dos; del estrecho a Alejandría, seis o siete. Aquí, un viaje corriente, y contra el
// viento del noroeste (el del verano), más o menos el doble. Mar, Atenas: de cabo en cabo y casi siempre de día; Heródoto (IV 86) cuenta
// 70.000 brazas, unos 125 km, en un día largo. Tierra: Heródoto (V 53), 150 estadios (unos 27 km) por jornada a pie; en Roma, en
// carruaje y cambiando de mulas, 25-30 millas. Los trazados son esquemáticos: las longitudes salen de coordenadas y un factor de vueltas.
const VIA={on:!/[?&]via=0/.test(location.search),G:null,mode:null,sel:null,cache:new Map(),n:0,err:null};
// ---------------------------------------------------------------- el mar: puntos [lon, lat, nombre si merece decirse]
const VIA_SEA={ost:[12.22,41.7],pal:[14.95,40],put:[14.08,40.75],mes:[15.62,38.2,'el estrecho de Mesina'],esp:[16.1,37.8],syr:[15.36,37.05],pac:[15.2,36.6],mel:[14.58,35.85],agr:[13.5,37.18],lil:[12.36,37.8,'el oeste de Sicilia'],pan:[13.35,38.22],
 car:[10.42,36.85],bon:[11.1,37.12],hip:[7.8,37],cae:[2.2,36.7],tin:[-5.65,35.95,'las Columnas de Hércules'],gad:[-6.4,36.48],mal:[-4.4,36.6],gat:[-2.1,36.65],cnv:[-0.95,37.5],nao:[0.35,38.8],ebu:[1.5,38.8],tar:[1.3,41.03],bar:[2.22,41.33],emp:[3.22,42.1],nar:[3.35,43],
 mas:[5.3,43.2],fij:[6.85,43.35],gen:[8.9,44.28],lun:[9.9,43.95],pop:[10.35,42.95],ale:[9.68,42.1],bni:[9.35,41.3,'el estrecho entre Córcega y Cerdeña'],kar:[9.12,39.08],ssw:[8.3,38.8,'el sur de Cerdeña'],men:[4.15,39.7,'las Baleares'],
 sag:[-9.1,36.9],oli:[-9.4,38.6],fin:[-9.5,43.1,'el Océano'],ush:[-5.5,48.5],dub:[1.45,51.05,'el canal de Britania'],lon:[0.6,51.5],ges:[1.52,50.75],
 cro:[17.3,39.05],leu:[18.45,39.75],trt:[17.1,40.38],bru:[18.06,40.68],cor:[19.75,39.55,'Corcira'],epi:[20.12,39.45],dyr:[19.35,41.3],nrn:[17.1,42.95],sal:[16.35,43.42],anc:[13.6,43.68],rav:[12.42,44.4],aqu:[13.4,45.6],
 lka:[20.55,38.8],ita:[20.62,38.42],cef:[20.4,38.1],zac:[20.8,37.72],pyl:[21.6,36.9],pat:[21.6,38.28,'el golfo de Corinto'],egi:[22.08,38.3],lec:[22.86,37.98],ten:[22.48,36.3,'el cabo Ténaro'],mle:[23.25,36.35,'el cabo Malea'],hyd:[23.65,37.2],aeg:[23.45,37.72],
 pir:[23.6,37.9],cen:[23.03,37.86],sun:[24.05,37.58,'el cabo Sunio'],del:[25.22,37.42,'las Cícladas'],nax:[25.35,37.12],mlo:[24.45,36.78],the:[25.4,36.45],cno:[25.15,35.4,'Creta'],cyd:[24,35.6],crw:[23.45,35.45],crs:[24.6,34.75,'el sur de Creta'],cre:[26.4,35.3],
 ica:[26.1,37.72],sam:[26.95,37.62],eph:[27.2,37.93],mil:[27.12,37.48],hal:[27.4,36.98],cos:[26.95,36.78],cni:[27.3,36.62],rho:[28.25,36.5,'Rodas'],chi:[26.18,38.35],smy:[26.75,38.6],cym:[26.85,38.75],mit:[26.62,39.08],tro:[26.1,39.95],
 caf:[24.65,38.02],sky:[24.45,38.9],eur:[23.66,38.4,'el canal de Eubea'],opu:[23.1,38.73],ski:[23.55,39.12],trm:[22.85,40.45],olt:[23.35,40.12],ato:[24.4,40.05,'el monte Atos'],sta:[23.82,40.6],tas:[24.72,40.68],lem:[25.1,39.83],smt:[25.52,40.42],
 hel:[26.45,40.2,'el Helesponto'],pro:[27.6,40.65],byz:[28.97,40.99],bos:[29.15,41.25,'el Bósforo'],apo:[27.85,42.4],tom:[28.78,44.15],dan:[29.9,45],olb:[31.6,46.5],che:[33.35,44.45],the2:[35.5,44.85],pti:[36.42,45.2],hrc:[31.4,41.38],crm:[33.3,42.08],sin:[35.2,42.1],
 myr:[29.9,36.05,'Licia'],ana:[32.8,35.92],paf:[32.35,34.68],sel:[35.85,36.08],tyr:[35.12,33.27],csr:[34.82,32.5],pel:[32.6,31.4],alx:[29.88,31.25],can:[30.1,31.42],cyr:[21.95,32.96],par:[27.2,31.45],ber:[19.95,32.15],lep:[14.3,32.8],cum:[13.95,40.8]};
const VIA_SEAL=['ost cum put pal mes esp cro trt','cro leu cor','cro cor','trt leu bru dyr nrn sal anc rav aqu sal','bru cor epi lka ita cef zac pyl ten mle hyd aeg pir','lka pat','ita pat zac','pat egi lec','aeg cen','hyd cen','hyd sun','mle mlo sun pir','mes syr pac mel','esp syr','mle crw cyd cno cre rho',
 'pac agr lil','mes pan lil bon car hip cae mal','lil car','bon pac','bon mel lep','ost lil','put lil','ost bni','ost ale bni','ost pop lun gen fij mas nar emp bar tar','ale pop','ale gen','bni mas','bni men tar','men bar','men emp','men ebu nao','ost kar bni','kar ssw men','kar lil','kar bon','ssw hip','ssw cae',
 'tar nao cnv gat mal tin gad sag oli fin ush dub lon','dub ges','cnv cae tin','nao ebu tar','ssw ebu','sag tin','ost pan','put pan','esp pyl','syr pyl','esp zac','syr mle','syr crw','pac crw','pac cyr','mel cyr','mel crs','crw crs','crs alx','crs cyr','crw cyr ber lep','cyr par alx can pel csr tyr sel','cno the nax del','cre alx','cre can','crs cre',
 'sun del ica sam eph','del chi','del mlo the cos','nax cos','ica chi mit tro hel pro byz bos','chi smy cym mit','sam mil hal cos cni rho myr ana sel','myr paf ana','paf tyr','paf alx','rho alx','rho can','rho paf','mlo cno','mlo cyd','sun caf chi','caf sky lem tro','sky ski opu eur','eur sun','ski trm olt ato lem','ato sta tas smt hel','sky ato','lem smt','caf mit','sun mlo',
 'bos apo tom dan olb che the2 pti','bos hrc crm sin','crm che','sin pti','sin the2','del nax','smy eph','tas lem'];
// ---------------------------------------------------------------- las ciudades de paso (no son destinos del juego)
const VIA_LAND={roma:{TRC:[13.25,41.29,'Tarracina'],BEN:[14.78,41.13,'Benevento'],VEN:[15.82,40.96,'Venusia'],NUC:[14.67,40.74,'Nuceria'],CNS:[15.5,40.4,'Consilinum'],NER:[16,39.95,'Nerulum'],COS:[16.25,39.3,'Cosentia'],VIB:[16.1,38.68,'Vibo'],FER:[13.25,41.65,'Ferentinum'],CAS:[13.83,41.49,'Casinum'],AES:[14.23,41.59,'Aesernia'],
  CAN:[16.06,41.22,'Canusium'],BAR:[16.87,41.12,'Barium'],CRF:[13.84,42.12,'Corfinium'],ATE:[14.2,42.46,'Aternum'],TEA:[15,41.95,'Teanum Apulum'],REA:[12.86,42.4,'Reate'],TRU:[13.9,42.88,'Castrum Truentinum'],ANC:[13.5,43.6,'Ancona'],NAR:[12.52,42.52,'Narnia'],NCR:[12.78,43.1,'Nuceria Camellaria'],FAN:[13,43.84,'Fanum Fortunae'],
  VOL:[11.98,42.64,'Volsinii'],ARR:[11.88,43.46,'Arretium'],FLO:[11.25,43.77,'Florentia'],LUC:[10.5,43.84,'Luca'],PIS:[10.4,43.72,'Pisae'],POP:[10.65,43,'Populonia'],COA:[11.29,42.41,'Cosa'],BON:[11.34,44.49,'Bononia'],PAR:[10.33,44.8,'Parma'],PLA:[9.7,45.05,'Placentia'],CRE:[10.02,45.13,'Cremona'],DER:[8.9,44.87,'Dertona'],VIC:[11.55,45.55,'Vicetia'],ALT:[12.4,45.55,'Altinum'],
  EPO:[7.87,45.47,'Eporedia'],TAU:[7.68,45.07,'Augusta Taurinorum'],VAP:[6.08,44.56,'Vapincum'],VAD:[8.44,44.28,'Vada Sabatia'],NIC:[7.28,43.71,'Nicaea'],FIU:[6.74,43.43,'Forum Iulii'],AQS:[5.45,43.53,'Aquae Sextiae'],ARL:[4.63,43.68,'Arelate'],VIE:[4.87,45.52,'Vienna'],NRB:[3,43.18,'Narbo'],JUN:[2.86,42.46,'el Pirineo'],
  DRT:[0.52,40.81,'Dertosa'],VAL:[-0.38,39.47,'Valentia'],CST:[-3.5,38.05,'Castulo'],HIS:[-5.99,37.39,'Hispalis'],CAE:[-0.88,41.65,'Caesaraugusta'],AST:[-6.05,42.45,'Asturica'],TOL:[-4.02,39.86,'Toletum'],SLM:[-5.66,40.97,'Salmantica'],CEL:[15.26,46.23,'Celeia'],SAV:[16.6,47.25,'Savaria'],SEN:[14.9,44.99,'Senia'],
  NRN:[17.6,43.05,'Narona'],SCO:[19.5,42.07,'Scodra'],DYR:[19.45,41.32,'Dirraquio'],LYC:[20.8,41.12,'Lychnidus'],THS:[22.94,40.64,'Tesalónica'],PHI:[24.29,41.01,'Filipos'],CYP:[26.38,40.92,'Cypsela'],PER:[27.95,40.97,'Perinto'],BYZ:[28.98,41.01,'Bizancio'],LRS:[22.42,39.64,'Larisa'],TER:[22.54,38.8,'las Termópilas'],THB:[23.32,38.32,'Tebas'],
  NIC2:[29.92,40.77,'Nicomedia'],ANK:[32.86,39.93,'Ancira'],TYA:[34.6,37.85,'Tiana'],TRS:[34.9,36.92,'Tarso'],CYZ:[27.9,40.39,'Cícico'],LAO:[29.1,37.84,'Laodicea'],ICO:[32.5,37.87,'Iconio'],LTK:[35.78,35.52,'Laodicea de Siria'],CSM:[34.95,32.5,'Cesarea'],GAZ:[34.45,31.5,'Gaza'],PEL:[32.55,31.04,'Pelusio'],
  CAB:[4.85,46.78,'Cabillonum'],AND:[5.33,47.86,'Andemantunnum'],MET:[6.17,49.12,'Divodurum'],DUR:[4.03,49.25,'Durocortorum'],GES:[1.62,50.72,'Gesoriacum'],BAG:[5.46,50.78,'Atuatuca'],DUB:[1.31,51.13,'Dubris'],HPR:[7.75,36.88,'Hippo Regius'],HAD:[10.64,35.83,'Hadrumetum'],TAC:[10.1,33.88,'Tacape'],LEP:[14.29,32.64,'Leptis Magna'],BER:[20.07,32.12,'Berenice'],PRT:[27.25,31.35,'Paretonio'],TIN:[-5.8,35.78,'Tingis'],
  MSS:[15.55,38.19,'Mesana'],PAN:[13.36,38.12,'Panormo'],LIL:[12.44,37.8,'Lilibeo'],ANTN:[30.88,27.8,'el Nilo Medio']},
 atenas:{ORO:[23.8,38.3,'Oropo'],THM:[22.9,40.6,'Terme'],AMF:[23.85,40.82,'Anfípolis'],CYP:[26.38,40.92,'la Tracia'],AMB:[20.98,39.16,'Ambracia'],THP:[20.25,39.5,'la Tesprotia'],MET:[16.8,40.38,'Metaponto'],REG:[15.65,38.11,'Regio'],POS:[15,40.42,'Posidonia'],CUM:[14.1,40.85,'Cumas'],ROM:[12.48,41.89,'Roma'],MSS:[15.55,38.19,'Mesana'],MAS:[5.37,43.3,'Masalia'],GEN:[8.93,44.41,'los ligures'],
  PIS:[10.4,43.72,'Pisa'],BRG:[27.9,42.5,'Apolonia'],IST:[28.7,44.5,'Istros'],TYA:[34.6,37.85,'Capadocia'],GOR:[31.98,39.65,'Gordio'],ANTN:[30.88,27.8,'el Nilo Medio'],BER:[20.07,32.12,'Hespérides'],PRT:[27.25,31.35,'Paretonio']}};
// caminos: [nombre con su preposición, modo, tramos]. Modos: v calzada · c camino · m montaña · d desierto · r río (de la fuente a la boca)
const VIA_ROADS={roma:[
 ['la Vía Ostiense','v','atenas ostia'],['el Tíber','r','atenas ostia'],['la Vía Apia','v','atenas nemi TRC capua caudium BEN VEN tarentum apulia'],['la Vía Campana','v','capua cumae campania pompeii'],['los caminos de Campania','v','capua campania','pompeii NUC'],
 ['la Vía Popilia','v','capua NUC CNS NER COS VIB regium'],['la costa de Lucania','v','NUC lucania','lucania CNS'],['los montes de la Sila','m','COS sila'],['la costa del golfo de Tarento','c','sila tarentum'],['la Vía Latina','v','atenas FER CAS capua'],['los caminos del Samnio','c','CAS AES samnium BEN','samnium caudium','AES CRF'],
 ['la Vía Minucia','v','BEN CAN BAR apulia'],['la Vía Tiburtina','v','atenas tibur'],['la Vía Valeria','v','tibur CRF ATE'],['la Vía Prenestina','v','atenas praeneste FER'],['la Vía Salaria','v','atenas REA picenum TRU'],['la costa del Adriático','v','FAN ANC TRU ATE TEA CAN'],
 ['la Vía Flaminia','v','atenas soracte NAR clitumno NCR FAN umbria'],['la Vía Cassia','v','atenas ciminia VOL ARR FLO LUC lunae'],['los pasos del Apenino','m','FLO BON','lunae PAR','ARR rubico'],['la Vía Aurelia','v','atenas etruria COA POP PIS lunae liguria VAD','PIS LUC'],['los caminos de Etruria','c','ciminia etruria'],
 ['la costa de los ligures','v','VAD NIC FIU AQS massilia','AQS ARL'],['la Vía Emilia','v','umbria rubico BON aemilia PAR PLA mediolanum'],['la costa de Rávena','v','rubico ravenna padus ALT aquileia'],['la Vía Postumia','v','liguria DER PLA CRE venetia VIC ALT'],['las calzadas de la Transpadana','v','mediolanum transpadana','mediolanum EPO alpes','DER TAU','mediolanum CRE'],
 ['los pasos de los Alpes','m','alpes VIE','TAU VAP','transpadana alpes','salona SEN emona','SEN aquileia'],['la Vía Domicia','v','VAP ARL nemausus NRB JUN'],['el valle del Ródano','v','ARL VIE lugdunum'],['la Vía Augusta','v','JUN emporiae barcino tarraco DRT VAL CST corduba HIS gades','VAL cartnova CST'],
 ['las calzadas del Ebro','v','tarraco ilerda CAE'],['las calzadas de la Meseta','v','CAE TOL emerita','CAE AST'],['las calzadas de Lusitania','v','emerita HIS','emerita corduba','emerita SLM AST','emerita olisipo'],['los montes de los astures','m','AST medulas'],
 ['la ruta del ámbar','v','aquileia emona CEL SAV carnuntum'],['las calzadas de Agripa','v','lugdunum CAB AND MET treveri','CAB alesia AND','treveri mogontiacum','treveri colonia','AND DUR GES','colonia BAG DUR','BAG GES'],['la calzada del Rin','v','mogontiacum colonia'],['los bosques de Germania','m','colonia teutoburgum'],
 ['las calzadas de Britania','v','DUB londinium eboracum'],['los caminos de los caledonios','m','eboracum caledonia'],['la costa de Dalmacia','m','salona NRN SCO DYR'],['la Vía Egnatia','v','DYR LYC THS PHI CYP PER BYZ'],['los caminos de Grecia','c','THS LRS TER THB eleusis','athenae eleusis corinthus'],
 ['las calzadas de Asia','v','pergamum smyrna ephesus LAO ICO TYA','pergamum CYZ NIC2 BYZ','NIC2 ANK TYA TRS antiochia'],['las calzadas de Siria','v','antiochia LTK tyrus galilaea hierosolyma','tyrus CSM hierosolyma','CSM GAZ'],['el camino del desierto','d','hierosolyma GAZ PEL','PEL menfis','LEP BER cyrene PRT alejandria'],
 ['el Nilo','r','tebas_eg ANTN menfis alejandria'],['las calzadas de África','v','cartago zama cirta HPR cartago HAD TAC LEP'],['los montes de Mauritania','m','cirta caesarea_m TIN'],['las calzadas de Sicilia','v','siracusa aetna MSS PAN segesta LIL selinus agrigentum henna aetna','henna siracusa','henna PAN']],
 atenas:[['la costa de Mégara','c','atenas megara escironides corinto'],['el Citerón','c','atenas citeron platea tebas'],['los caminos del Ática','c','atenas laurion','atenas pentelico maraton','atenas decelia ORO calcis','atenas ORO'],['los caminos de Beocia','c','tebas calcis','tebas lebadea parnaso delfos'],
 ['la Fócide','m','delfos eta termopilas','delfos anfisa doride eta','doride parnaso','delfos calidon'],['las Termópilas','c','termopilas larisa','termopilas opunte','lebadea opunte'],['Tesalia','c','larisa tempe THM pela'],['el Pindo','m','larisa dodona','dodona achelous'],['Etolia y Acarnania','c','achelous calidon','dodona AMB achelous','dodona THP'],
 ['los caminos de la Argólide','c','corinto nemea micenas argos lerna','argos epidauro'],['la costa de Acaya','c','corinto sicion egio'],['los montes de Arcadia','m','lerna mantinea esparta','mantinea liceo olimpia','corinto estinfalo mantinea','egio erimanto olimpia'],['Laconia','c','esparta tenaro'],['el Taigeto','m','esparta taigeto itome'],['Mesenia','c','itome olimpia','itome pilos'],
 ['la costa de Tracia','c','THM olinto','THM estagira AMF CYP bizancio','olinto estagira'],['los caminos de Asia','c','sardes efeso mileto halicarnaso cnido','efeso cime troya','sardes cime'],['el camino real persa','c','sardes GOR TYA'],['los caminos de Creta','c','creta amniso malia dreros gurnia praiso itanos zacro praiso','gurnia moclos','creta arcanes gortina festo comos','creta eleuterna aptera cidonia falasarna','arcanes licto'],
 ['los montes de Creta','m','malia lasithi licto','cidonia samaria'],['los caminos de la Magna Grecia','c','tarento MET crotona REG','POS REG','MET POS CUM ROM caere386 PIS GEN MAS emporion386'],['la costa del Ponto','c','bizancio BRG IST olbia'],['el Nilo','r','tebas_eg ANTN menfis naucratis'],['el camino del desierto','d','cirene BER','cirene PRT naucratis']]};
// puertos: destino o ciudad de paso → punto del mar
const VIA_PORTS={roma:'ostia:ost campania:put cumae:cum capua:put lucania:pal regium:mes apulia:bru tarentum:trt umbria:anc ravenna:rav aquileia:aqu liguria:gen lunae:lun ANC:anc TRC:cum POP:pop massilia:mas NRB:nar ARL:mas emporiae:emp barcino:bar tarraco:tar VAL:nao cartnova:cnv gades:gad olisipo:oli londinium:lon DUB:dub GES:ges'+
  ' cartago:car HPR:hip caesarea_m:cae TIN:tin LEP:lep BER:ber cyrene:cyr PRT:par alejandria:alx PEL:pel CSM:csr tyrus:tyr antiochia:sel cyprus:paf rhodus:rho ephesus:eph smyrna:smy pergamum:cym delos:del melita:mel siracusa:syr agrigentum:agr LIL:lil PAN:pan segesta:pan MSS:mes caralis:kar aleria:ale corinthus:lec corinthus:cen athenae:pir salona:sal NRN:nrn DYR:dyr THS:trm BYZ:byz PER:pro',
 atenas:'atenas:pir egina:aeg salamina:pir megara:aeg corinto:cen corinto:lec egio:egi calidon:pat delos:del naxos:nax melos:mlo creta:cno amniso:cno cidonia:cyd itanos:cre lesbos:mit troya:tro quios:chi samos:sam efeso:eph mileto:mil halicarnaso:hal cos:cos cnido:cni rodas:rho cime:cym tasos:tas lemnos:lem samotracia:smt estagira:sta olinto:olt THM:trm calcis:eur opunte:opu bizancio:byz olbia:olb panticapeo:pti sinope:sin BRG:apo '+
  'corcira:cor THP:epi AMB:lka leucade:lka itaca:ita cefalonia:cef zacinto:zac pilos:pyl tenaro:ten epidauro:hyd naucratis:can PRT:par cirene:cyr BER:ber siracusa386:syr MSS:mes REG:mes crotona:cro tarento:trt POS:pal CUM:cum caere386:ost PIS:lun GEN:gen MAS:mas emporion386:emp'};
const VIA_XY={alejandria:[29.9,31.2],menfis:[31.23,29.85]};
// ---------------------------------------------------------------- la red
function viaKm(a,b){const R=Math.PI/180,x=(b[0]-a[0])*R*Math.cos((a[1]+b[1])/2*R),y=(b[1]-a[1])*R;return Math.hypot(x,y)*6371;}
function viaLL(id){return VIA_LAND[MODE][id]||llOf(id)||VIA_XY[id]||null;}
function viaGraph(){if(VIA.G&&VIA.mode===MODE)return VIA.G;const G={N:{},E:{},bad:[]};VIA.G=G;VIA.mode=MODE;VIA.cache.clear();
  const nd=(k,ll)=>{if(!G.N[k]){G.N[k]=ll;G.E[k]=[];}},ed=(a,b,o)=>{G.E[a].push(Object.assign({to:b},o));};
  for(const k in VIA_SEA)nd('~'+k,VIA_SEA[k]);
  for(const s of VIA_SEAL){const p=s.split(' ');for(let i=0;i<p.length-1;i++){const a='~'+p[i],b='~'+p[i+1];if(!G.N[a]||!G.N[b]){G.bad.push(s);continue;}if(G.E[a].some(e=>e.to===b))continue;const km=viaKm(G.N[a],G.N[b])*1.06;ed(a,b,{k:'s',km});ed(b,a,{k:'s',km});}}
  const F={v:1.12,c:1.22,m:1.3,d:1.12,r:1.3};
  for(const r of VIA_ROADS[MODE])for(const s of r.slice(2)){const p=s.split(' ');for(let i=0;i<p.length-1;i++){const A=viaLL(p[i]),B=viaLL(p[i+1]);if(!A||!B){G.bad.push(p[i]+'-'+p[i+1]);continue;}nd(p[i],A);nd(p[i+1],B);
    const km=viaKm(A,B)*F[r[1]]*(r[0]==='la Vía Latina'?1.08:1);   // la Latina rodea por el interior: hacia Campania, lo corriente es la Apia
    ed(p[i],p[i+1],{k:r[1],km,n:r[0],dn:1});ed(p[i+1],p[i],{k:r[1],km,n:r[0]});}}
  for(const q of VIA_PORTS[MODE].trim().split(/\s+/)){const[c,s]=q.split(':');const ll=viaLL(c);if(!ll||!G.N['~'+s]){G.bad.push(q);continue;}nd(c,ll);const km=viaKm(ll,G.N['~'+s]);ed(c,'~'+s,{k:'p',km:km>12?km:0});ed('~'+s,c,{k:'q',km:km>12?km:0});}
  return G;}
function viaWinter(){try{const m=calNow().mo;return m>=10||m<=1;}catch(e){return false;}}
// días, precio y riesgo de un tramo. El viento dominante del buen tiempo viene del noroeste (los etesios, en el Egeo, del norte)
function viaCost(a,b,e,inv){const ro=MODE==='roma',km=e.km;
  if(e.k==='p')return[(ro?0.7:0.12)+km/35,2+km*0.03,0.8];if(e.k==='q')return[km/35,km*0.03,0];
  if(e.k==='s'){const dx=(b[0]-a[0])*Math.cos(a[1]*Math.PI/180),dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=ro?[0.6,-0.8]:[0.2,-0.98],c=(dx*w[0]+dy*w[1])/l,sp=(ro?(c>0.35?200:c<-0.7?100:165):(c>0.35?108:c<-0.35?78:95))*(inv?0.7:1),open=km>190;
    return[km/sp,km*0.0165,(km/sp)*(open?2.2:1.2)*(inv?4:1)+(ro?0:0.25)];}
  if(e.k==='r'){const sp=e.dn?70:45;return[km/sp,km*0.018,km/sp*0.35];}
  const sp={v:41,c:ro?32:33,m:ro?25:26,d:28}[e.k]*(inv&&e.k==='m'?0.6:inv?0.9:1);return[km/sp,km*(e.k==='m'?0.04:0.035),km/sp*({v:0.18,c:0.4,m:0.9,d:1.1}[e.k])*(inv&&e.k==='m'?2.5:1)];}
const VIA_W={rapida:c=>c[0]+c[1]*0.01,barata:c=>c[1]+c[0]*0.12,segura:c=>c[2]+c[0]*0.08};
// Dijkstra desde una ciudad con un peso; «tierra» prohíbe el mar
function viaTree(from,w,land){const inv=viaWinter(),key=MODE+from+'|'+w+'|'+(land?1:0)+(inv?'i':'');if(VIA.cache.has(key))return VIA.cache.get(key);const G=viaGraph(),D={},P={},Q=new Set();const W=VIA_W[w];D[from]=0;Q.add(from);
  while(Q.size){let u=null;for(const k of Q)if(u===null||D[k]<D[u])u=k;Q.delete(u);for(const e of G.E[u]||[]){if(land&&(e.k==='p'||e.k==='s'||e.k==='q'))continue;const c=viaCost(G.N[u],G.N[e.to],e,inv),d=D[u]+W(c);if(D[e.to]===undefined||d<D[e.to]-1e-9){D[e.to]=d;P[e.to]=[u,e,c];Q.add(e.to);}}}
  if(VIA.cache.size>60)VIA.cache.clear();VIA.cache.set(key,P);return P;}
function viaPath(from,to,w,land){if(from===to)return null;const G=viaGraph();if(!G.N[from]||!G.N[to])return null;const P=viaTree(from,w,land);if(!P[to])return null;const S=[];let k=to;while(k!==from){const q=P[k];S.unshift({a:q[0],b:k,e:q[1],c:q[2]});k=q[0];}
  const R={w,from,to,S,days:0,fare:0,risk:0,km:0,sea:0,land:0,river:0};for(const s of S){R.days+=s.c[0];R.risk+=s.c[2];R.km+=s.e.km;const k=s.e.k;if(k==='s'){R.sea+=s.c[0];R.skm=(R.skm||0)+s.e.km;}else{if(k!=='p')R.fare+=s.c[1];if(k==='r')R.river+=s.c[0];else if(k!=='p')R.land+=s.c[0];}}
  // el pasaje: subir a bordo cuesta casi lo mismo cerca que lejos (Platón, Gorgias 511d: de Egipto o del Ponto, solo dos dracmas)
  if(R.skm){const f=MODE==='roma'?[4,1000,0.015,0.0075]:[2,500,0.02,0.01];R.fare+=(R.skm<60?1.5:f[0])+Math.min(R.skm,f[1])*f[2]+Math.max(0,R.skm-f[1])*f[3];}
  R.fare=Math.max(1,Math.round(R.fare));R.sig=S.map(s=>s.b+s.e.k).join();return R;}
// las rutas distintas entre dos sitios. Por el arriero, siempre hay al menos una que va por tierra, si existe
function viaRoutes(from,to,land){const L=[],W=[['rapida',0],['barata',0],['segura',0]];if(land)W.push(['rapida',1]);for(const[w0,l]of W){const r=viaPath(from,to,w0,!!l),w=l?'tierra':w0;if(!r)continue;
    if((w==='segura'||w==='tierra')&&L[0]&&(r.days>L[0].days*4+4||r.days>L[0].days+50))continue;   // nadie va de Tarraco a Cartago dando la vuelta al mar
    const o=L.find(x=>x.sig===r.sig||(Math.abs(x.days-r.days)<0.6&&Math.abs(x.fare-r.fare)<2&&!!x.sea===!!r.sea));if(o){if(w!=='tierra')o.tags.push(w);}else L.push(Object.assign(r,{tags:[w]}));}
  // los rótulos se reparten al final, con los precios y riesgos ya sumados
  for(const R of L)R.tags=R.tags.filter(t=>t==='tierra');const best=(k,t)=>{let b=null;for(const R of L)if(!b||R[k]<b[k]-1e-6)b=R;if(b)b.tags.push(t);};best('days','rapida');best('fare','barata');best('risk','segura');
  return L.filter(R=>R.tags.length);}
function viaPick(from,to,land){const s=VIA.sel;if(s&&s.from===from&&s.to===to)return s;return viaPath(from,to,'rapida',!!land)||viaPath(from,to,'rapida',false);}
// ---------------------------------------------------------------- cómo se dice
// Frases enteras con huecos (y no trozos sueltos) para que se puedan traducir bien.
const VIA_NUM='un|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce'.split('|');
// c: forma corta, sin «unos», para los tramos entre paréntesis
function viaDur(d,c){if(d<0.75)return 'medio día';if(d<1.3)return 'un día';if(d<1.75)return 'un día y medio';const n=Math.round(d),w=VIA_NUM[n-1];if(n<=12)return n>3&&!c?`unos ${w} días`:`${w} días`;if(n<=17)return c?'dos semanas':'unas dos semanas';if(n<=24)return c?'tres semanas':'unas tres semanas';if(n<=33)return c?'un mes':'alrededor de un mes';if(n<=38)return c?'cinco semanas':'unas cinco semanas';if(n<=52)return 'un mes y medio';if(n<=68)return c?'dos meses':'unos dos meses';if(n<=82)return c?'dos meses y medio':'unos dos meses y medio';if(n<=105)return c?'tres meses':'unos tres meses';return 'más de tres meses';}
function viaNm(k){const w=VIA_LAND[MODE][k];if(w)return w[2];try{return k==='atenas'?homeName():(viaCity[MODE][k]||destOf(k).name.replace(/^.* · /,'').replace(/^(El|La|Los|Las) /,m=>m.toLowerCase()));}catch(e){return k;}}
const viaCity={roma:{pompeii:'Pompeya',cumae:'Puteoli',lunae:'Luna',campania:'Neápolis',zama:'Zama',alpes:'Augusta Praetoria',etruria:'Tarquinii',ciminia:'el bosque Ciminio',soracte:'el Soracte',nemi:'Aricia',padus:'el delta del Po',sila:'la Sila',menfis:'Menfis',tebas_eg:'Tebas',emona:'Emona',henna:'Henna',selinus:'Selinunte',galilaea:'Galilea',caledonia:'Caledonia',teutoburgum:'Teutoburgo'},atenas:{itanos:'Itanos',festo:'Festo',zacro:'Zacro',troya:'Troya',menfis:'Menfis',tebas_eg:'Tebas de Egipto'}};
// los tramos seguidos del mismo tipo se juntan: [{t:'mar'|'tierra'|'río', d:días, a:hasta dónde, por:[…]}]
function viaLegs(R){const L=[];for(const s of R.S){const k=s.e.k,t=k==='s'||k==='p'||k==='q'?'mar':k==='r'?'río':'tierra';let l=L[L.length-1];if(!l||l.t!==t){l={t,d:0,a:'',por:new Map(),up:false};L.push(l);}l.d+=s.c[0];l.b=s.b;if(s.b[0]!=='~')l.a=viaNm(s.b);
    const nm=t==='mar'?(s.b[0]==='~'&&VIA_SEA[s.b.slice(1)][2]):s.e.n;if(nm)l.por.set(nm,(l.por.get(nm)||0)+s.e.km);if(t==='río'&&!s.e.dn)l.up=true;}
  return L;}
function viaPor(l,n){let P=[...l.por];if(!P.length)return '';if(l.t!=='mar'&&P.length>n){const keep=new Set(P.slice().sort((a,b)=>b[1]-a[1]).slice(0,n).map(p=>p[0]));P=P.filter(p=>keep.has(p[0]));}else if(P.length>n)P=P.slice(0,n);P=P.map(p=>p[0]);
  return P.length>1?P.slice(0,-1).join(', ')+' y '+P[P.length-1]:P[0];}
function viaText(R){const L=viaLegs(R).filter((l,i,A)=>l.d>=(R.days>3?0.75:0.4)||A.length===1),tot=viaDur(R.days);
  const ct=t=>t.replace(/\bper el(s?) /g,'pel$1 ').replace(/\ba el(s?) /g,'al$1 ');   // contracciones del catalán
  if(L.length===1){const l=L[0],P=viaPor(l,2),r=[...l.por.keys()][0];return ct(l.t==='mar'?(P?`${tot} de navegación, por ${P}`:`${tot} de navegación`):l.t==='río'?(l.up?`${tot} remontando ${r}`:`${tot} bajando por ${r}`):P?`${tot} de camino por ${P}`:`${tot} de camino`);}
  return ct(tot+': '+L.map((l,i)=>{const P=viaPor(l,1),r=[...l.por.keys()][0],x=l.t==='mar'?'en barco':l.t==='río'?(l.up?`remontando ${r}`:`bajando por ${r}`):P?`por ${P}`:'por tierra',d=viaDur(l.d,1);return i<L.length-1&&l.a?`${x} hasta ${l.a} (${d})`:`${x} (${d})`;}).join('; '));}
function viaRisk(R){const inv=viaWinter();return R.risk<3?['casi sin riesgo','#6f9a4a']:R.risk<(inv&&R.sea?6:15)?['con algún riesgo','#d9a040']:[inv&&R.sea?'peligrosa: es invierno':'arriesgada','#c4553d'];}
function viaShort(from,to,land){try{const R=viaPath(from,to,'rapida',!!land)||viaPath(from,to,'rapida',false);return R?viaDur(R.days):'';}catch(e){return '';}}

// ---------------------------------------------------------------- el mapa: las costas del Mediterráneo (021) y las del norte
const VIA_NSEA=[[-13,48.9],[-5.2,48.4],[-4.5,48.7],[-1.6,48.7],[-1.6,49.7],[0.2,49.7],[1.6,50.4],[1.65,50.9],[2.6,51.1],[4,51.9],[4.8,53],[8,53.8],[8.6,54],[8.2,55.5],[8.2,57],[10,58.5],[10,63],[-13,63]];
const VIA_BRIT=[[-5.6,50.1],[-3.5,50.3],[-1,50.7],[1.35,51.1],[1.4,51.35],[0.6,51.5],[1.7,52.6],[0.3,53],[0.1,53.6],[-1.4,55],[-2,55.8],[-3.2,56],[-2,57.6],[-4,57.6],[-3.1,58.6],[-5,58.6],[-6,57],[-4.9,55.5],[-3.2,55],[-3,54],[-4.6,53],[-5.2,51.9],[-3,51.4],[-4.5,51]];
const VIA_HIB=[[-6,52.2],[-6.1,54],[-6,55.2],[-8.3,55.2],[-9.9,54],[-10.3,52],[-9,51.5]];
function viaPts(R){const G=viaGraph(),P=[Object.assign([],G.N[R.from],{k:''})];for(const s of R.S)P.push(Object.assign([],G.N[s.b],{k:s.e.k,id:s.b}));return P;}
function viaDraw(cv,L,hi){const W=cv.width,H=cv.height,x=cv.getContext('2d'),PS=L.map(viaPts),A=PS.flat();let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const p of A){a=Math.min(a,p[0]);b=Math.max(b,p[0]);c=Math.min(c,p[1]);d=Math.max(d,p[1]);}
  const cs=Math.cos((c+d)/2*Math.PI/180),k=Math.min((W-90)/Math.max((b-a)*cs,1.2),(H-64)/Math.max(d-c,0.8)),mx=(a+b)/2,my=(c+d)/2,Q=(lo,la)=>[(lo-mx)*cs*k+W/2,(my-la)*k+H/2];
  x.fillStyle='#d8c9a3';x.fillRect(0,0,W,H);const poly=(q,f)=>{x.beginPath();q.forEach((p,i)=>{const u=Q(p[0],p[1]);i?x.lineTo(u[0],u[1]):x.moveTo(u[0],u[1]);});x.closePath();x.fillStyle=f;x.fill();x.strokeStyle='#6a5a44';x.lineWidth=1;x.stroke();};
  for(const q of[VIA_NSEA,MED_SEA,MED_ATL,MED_BLACK,MED_AZOV,MED_MARM])poly(q,'#86a9ac');for(const q of[...MED_ISL,VIA_BRIT,VIA_HIB])poly(q,'#d8c9a3');
  for(const o of MED_DOT){const q=Q(o[0],o[1]);x.fillStyle='#d8c9a3';x.beginPath();x.arc(q[0],q[1],Math.max(1.5,o[2]*k*0.8),0,TAU);x.fill();x.stroke();}
  x.strokeStyle='#7f9ea4';x.lineWidth=1.2;for(const o of MED_RIV){x.beginPath();o.forEach((p,i)=>{const q=Q(p[0],p[1]);i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]);});x.stroke();}
  const order=PS.map((_,i)=>i).sort((i,j)=>(i===hi)-(j===hi));
  for(const i of order){const P=PS[i],on=hi===i||PS.length===1;for(let j=1;j<P.length;j++){const u=Q(P[j-1][0],P[j-1][1]),v=Q(P[j][0],P[j][1]),K=P[j].k,sea=K==='s'||K==='p'||K==='q';
      for(const pass of[0,1]){x.beginPath();x.moveTo(u[0],u[1]);x.lineTo(v[0],v[1]);x.setLineDash(sea&&pass?[7,5]:[]);x.lineWidth=pass?(on?3.2:1.8):(on?6:0.01);x.strokeStyle=pass?(on?(sea?'#123f5e':K==='r'?'#1d6b74':'#a8392b'):'rgba(60,45,30,.5)'):'rgba(255,248,230,.75)';x.stroke();}}}
  x.setLineDash([]);
  // nombres: la salida, la llegada y los cambios de medio de la ruta marcada
  const R=L[hi]||L[0],P=PS[hi]||PS[0],N=[[P[0],viaNm(R.from),1],[P[P.length-1],viaNm(R.to),1]];for(const l of viaLegs(R).slice(0,-1)){const id=R.S.map(s=>s.b).filter(q=>q[0]!=='~').find(q=>viaNm(q)===l.a);if(id&&l.a)N.push([viaGraph().N[id],l.a,0]);}
  const used=[];x.textBaseline='middle';for(const[p,t0,big]of N){const q=Q(p[0],p[1]),t=t0.charAt(0).toUpperCase()+t0.slice(1);x.fillStyle=big?'#a8392b':'#16100c';x.strokeStyle='#fff';x.lineWidth=1.5;x.beginPath();x.arc(q[0],q[1],big?7:4.5,0,TAU);x.fill();x.stroke();
    x.font=(big?'bold 23px':'19px')+' Alegreya, Georgia, serif';const w=x.measureText(t).width;let at=null;for(const[dx,dy]of[[11,0],[-w-11,0],[-w/2,-20],[-w/2,21],[11,-18],[11,18]]){const X=q[0]+dx,Y=q[1]+dy;if(X<3||X+w>W-3||Y<12||Y>H-12)continue;if(used.some(u=>X<u[0]+u[2]&&X+w>u[0]&&Math.abs(Y-u[1])<21))continue;at=[X,Y];break;}
    if(!at){if(!big)continue;at=[Math.max(3,Math.min(W-w-3,q[0]+9)),Math.max(9,q[1]-14)];}used.push([at[0],at[1],w]);x.textAlign='left';x.lineWidth=3.5;x.strokeStyle='rgba(241,232,216,.95)';x.strokeText(t,at[0],at[1]);x.fillStyle='#16100c';x.fillText(t,at[0],at[1]);}
  return PS[hi]?PS[hi].map(p=>Q(p[0],p[1])):PS[0].map(p=>Q(p[0],p[1]));}
// ---------------------------------------------------------------- elegir la ruta
const VIA_TAG={rapida:'la más rápida',barata:'la más barata',segura:'la más segura',tierra:'todo por tierra'};
function viaTitle(R,n){if(n===1)return R.tags[0]==='tierra'?'Todo por tierra':'El camino';const t=R.tags.map(k=>VIA_TAG[k]),s=t.length>1?t.slice(0,-1).join(', ')+' y '+t[t.length-1]:t[0];return s.charAt(0).toUpperCase()+s.slice(1);}
function viaFare(R,go){const s=VIA.sel;VIA.sel=R;try{return fareOf(R.from,R.to,!R.sea);}finally{VIA.sel=s;}}
function viaWhy(){const ro=MODE==='roma';if(viaWinter())return ro?'Es invierno: el mar está «cerrado». Plinio dice que la primavera lo abre a los navegantes (II 122). Quien zarpa ahora va despacio y se arriesga.':'Es invierno: Hesíodo solo aconseja el mar en la buena estación (Trabajos y días 663-665). Quien zarpa ahora va despacio y se arriesga.';
  return ro?'Por mar se va más deprisa, pero manda el viento. Por las calzadas, un carruaje hace unas 27 millas al día.':'De cabo en cabo, un barco hace unos cien kilómetros al día. A pie, Heródoto cuenta 150 estadios (V 53), unos 27.';}
function viaPlan(from,to,land,go){const L=viaRoutes(from,to,land);if(!L.length)return false;const ro=MODE==='roma';let hi=0;
  if(L.length===1&&L[0].days<2.5){VIA.sel=L[0];go(L[0]);return true;}
  vmS('🧭','¿Por dónde vas?','de '+viaNm(from)+' a '+viaNm(to),'',[]);const B=$('dBody'),O=$('dOpts');
  B.innerHTML='<canvas id="viaCv" width="1040" height="'+(innerHeight<560?270:310)+'" style="width:100%;height:auto;border-radius:6px;display:block" role="img" aria-label="Mapa de las rutas"></canvas><p class="sub" style="margin:6px 0 0">'+viaWhy()+'</p><p class="sub" style="margin:2px 0 0;opacity:.75"><span style="color:#e07a5a">━</span> por tierra · <span style="color:#8fc0d8">╍</span> por mar · <span style="color:#6fc0c8">━</span> por río</p>';O.innerHTML='';
  const draw=i=>{hi=i;const c=$('viaCv');if(c)try{viaDraw(c,L,i);}catch(e){VIA.err=String(e&&e.message||e).slice(0,100);}};
  L.forEach((R,i)=>{const f=viaFare(R),k=viaRisk(R),b=document.createElement('button');b.className='quiz';b.innerHTML='<span class="n">'+(i+1)+'</span><span><b>'+viaTitle(R,L.length)+'</b> · '+(f?f+(ro?(f===1?' sestercio':' sestercios'):(f===1?' óbolo':' óbolos')):'sin pagar pasaje')+' · <span style="color:'+k[1]+'">'+k[0]+'</span><br><span class="sub">'+viaText(R)+'</span></span>';
    b.onmouseenter=b.onfocus=()=>{if(hi!==i)draw(i);};b.onclick=()=>{VIA.sel=R;try{nlog('viaje_ruta',from+'→'+to+' · '+R.tags.join('+')+' · '+R.days.toFixed(1)+' días');}catch(e){}go(R);};O.appendChild(b);});
  {const b=document.createElement('button');b.innerHTML='<span class="n">'+(L.length+1)+'</span><span>Mejor me quedo</span>';b.onclick=()=>closeDialog();O.appendChild(b);}
  // en pantallas bajas el mapa se encoge a lo que cabe, entero, en vez de quedar cortado
  {const c=$('viaCv'),w=c.clientWidth||600,h=B.clientHeight;if(h>40&&h<c.clientHeight+4)c.height=Math.max(150,Math.round((h-4)*1040/w));}
  draw(0);setTimeout(()=>{const b=O.querySelector('button');b&&b.focus({preventScroll:true});},30);return true;}
// ---------------------------------------------------------------- el calendario del juego: SEASON_DAYS días por mes
function viaHours(from,to,land){const R=VIA.cur&&VIA.cur.to===to?VIA.cur:viaPick(from,to,land);let h=Math.max(2,Math.min(48,(R?R.days:2)*24*SEASON_DAYS/30));const at=(clock.h+h)%24;if(at>20||at<7)h+=at>20?31-at:7-at;return h;}   // y se llega de día: de noche no se entra a puerto ni se abren las puertas
if(VIA.on){
  {const f=fareOf0;fareOf0=function(from,to,land){try{const R=viaPick(from,to,land);if(R)return R.fare;}catch(e){VIA.err=String(e&&e.message||e).slice(0,100);}return f.apply(this,arguments);};}
  {const f=daysOf;daysOf=function(from,to,land){try{const R=viaPick(from,to,land);if(R)return viaText(R);}catch(e){VIA.err=String(e&&e.message||e).slice(0,100);}return f.apply(this,arguments);};}
  {const f=sail;sail=function(from,to,land){const me=this;
    if(ui==='dialog'&&!VJD.go&&!(VIA.sel&&VIA.sel.from===from&&VIA.sel.to===to)&&!(state&&vjdz().off)&&!(typeof storyOn==='function'&&storyOn())&&!(typeof CLASE!=='undefined'&&CLASE&&CLASE.on)){
      try{if(viaPlan(from,to,land,R=>{const L=!R.sea;sail.call(me,from,to,L);}))return;}catch(e){VIA.err=String(e&&e.message||e).slice(0,100);}}
    let R=null;try{R=viaPick(from,to,land);if(R)land=!R.sea;}catch(e){}
    const r=f.call(me,from,to,land);
    if(ui==='voyage'){VIA.cur=R;VIA.sel=null;VIA.n++;try{viaShow(R);}catch(e){VIA.err=String(e&&e.message||e).slice(0,100);}}
    return r;};}
  // el camino seguro trae menos percances
  {const f=vjdEvent;vjdEvent=function(P){const R=VIA.cur;if(R&&R.to===P.to&&R.risk<4&&R.tags&&R.tags.includes('segura')&&Math.random()<0.6){try{nlog('viaje_incidente','ninguno · ruta segura');}catch(e){}toast('<span class="label">Buen viaje</span><br>Elegiste el camino más seguro y llegas sin ningún contratiempo.');return;}return f.apply(this,arguments);};}
  gfHook('501_viajes_calculados',function(){if(VIA.sel&&ui==='play')VIA.sel=null;});
  {const s=document.createElement('style');s.textContent='#viaVoy{position:relative;margin:4px auto 0;width:100%;border-radius:8px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,.4)}#viaVoy canvas{display:block;width:100%;height:auto}#viaVoy i{position:absolute;left:0;top:0;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#ffd27a;border:2px solid #7a2a1a;box-shadow:0 0 10px rgba(255,210,122,.9)}@media (max-height:460px){#viaVoy{width:62%}}';document.head.appendChild(s);}
}
// la pantalla del viaje dibuja la ruta y un punto que la recorre
function viaShow(R){const v=$('voyage').querySelector('.vin');let d=$('viaVoy');if(d)d.remove();if(!R)return;d=document.createElement('div');d.id='viaVoy';d.innerHTML='<canvas width="1040" height="440"></canvas><i></i>';v.insertBefore(d,v.querySelector('.vf'));const c=d.querySelector('canvas'),P=viaDraw(c,[R],0),dot=d.querySelector('i');
  let L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const T=L[L.length-1]||1,K=P.map((p,i)=>({left:(p[0]/c.width*100)+'%',top:(p[1]/c.height*100)+'%',offset:L[i]/T}));
  if(K.length>1&&dot.animate&&!(typeof GF!=='undefined'&&GF.reduced))dot.animate(K,{duration:3100,fill:'forwards',easing:'ease-in-out'});else Object.assign(dot.style,{left:K[K.length-1].left,top:K[K.length-1].top});}
function viaReport(){if(!VIA.on)return 'Viajes calculados: apagado (?via=0)';let b='';try{const G=viaGraph();b=Object.keys(G.N).length+' puntos en la red'+(G.bad.length?' · tramos sin sitio: '+G.bad.slice(0,4).join(', '):'');}catch(e){b='red: '+String(e).slice(0,60);}return 'Viajes calculados: '+b+' · '+VIA.n+' viajes'+(VIA.err?' · error: '+VIA.err:'');}
