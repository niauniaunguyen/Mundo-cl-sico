// ============================================================ VIDA EN LOS BARRIOS (29/11)
// En las plazas había mucha gente, pero en las callejuelas de casas (Atenas, las ínsulas de Roma, los pueblos de los destinos) no había
// nadie: en las capturas de calles residenciales, ninguna persona a menos de 40 m. Aquí, delante de las puertas de las casas cercanas al
// jugador, escenas de vecinos que hacen cosas de cada día, con lo que dicen cuando pasas y una conversación si te paras:
//  · griegas (Atenas y todos los destinos en el modo Atenas): hilar en la puerta, vecinas que charlan, niños con las tabas, el zapatero,
//    moler el grano, el viejo charlatán, la panadera que pregona, la ofrenda al herma de la puerta, sacar agua del pozo, el médico que
//    visita, el acreedor que viene a cobrar y, de noche, la vuelta del banquete con antorcha;
//  · romanas (Roma y los destinos en el modo Roma): el mostrador de comida caliente, los dados en la taberna, la matrona hilando, los
//    niños con las nueces, los clientes a la puerta del patrono al amanecer, el salchichero ambulante, el aguador, la litera, el
//    maestro al aire libre, el zapatero y, de noche, los vigiles con sus cubos, el carro que reparte y el que pinta los letreros;
//  · egipcias (Tebas, Menfis, Náucratis, Alejandría): el hombre que teje en casa mientras la mujer va al mercado, amasar con los pies,
//    hacer cerveza, la casa con su gato y el pescador que seca el pescado (Heródoto II 35-92, escrito hacia el 430 a.C.).
// Cada casa tiene siempre la misma escena (según su sitio), según la hora; de noche, casi todos están dentro.
// Barato: solo alrededor del jugador (80 m, como mucho 9 escenas a la vez); se quitan al alejarse.
const VB={on:true,R:80,max:9,grid:null,gn:0,act:new Map(),t:0,said:0,cap:null,built:0};
function vbCult(x){try{const I=x>8000?islandOf(x):null;if(I&&(I.net==='eg'||/tebas_eg|menfis|naucratis|alejandria/.test(I.id)))return 'eg';}catch(e){}return MODE==='roma'?'ro':'gr';}
function vbHash(x,z,k){const s=Math.sin(x*12.9898+z*78.233+(k||0)*37.719)*43758.5453;return s-Math.floor(s);}
function vbHour(){try{return clock.h;}catch(e){return 12;}}
// casas: rejilla de 40 m con las huellas de casa
function vbGrid(){if(VB.grid&&VB.gn===footprints.length)return VB.grid;const G=new Map();for(const f of footprints){if(!f.house||!f.w||f.w<6||f.d<6||f.w>60||f.d>60)continue;const k=Math.floor(f.x/40)+','+Math.floor(f.z/40);let a=G.get(k);if(!a)G.set(k,a=[]);a.push(f);}VB.grid=G;VB.gn=footprints.length;return G;}
// la puerta: el lado de la casa que da a una calle libre
function vbFront(f){const h=vbHash(f.x,f.z,3),order=[0,1,2,3].sort((a,b)=>vbHash(f.x,f.z,a)-vbHash(f.x,f.z,b));const sides=[[0,1],[0,-1],[1,0],[-1,0]];
  for(const i of order){const[sx,sz]=sides[i],lx=sx*(f.w/2+1.7),lz=sz*(f.d/2+1.7),p=toW(lx,lz,f.x,f.z,f.a||0),q=toW(lx+sx*3.5,lz+sz*3.5,f.x,f.z,f.a||0),c=toW(0,0,f.x,f.z,f.a||0);
    if(!isFree(p[0],p[1],0.6)||!isFree(q[0],q[1],0.6))continue;const y=floorAt(p[0],p[1]),y2=floorAt(q[0],q[1]);if(!isFinite(y)||Math.abs(y-y2)>1.2)continue;
    const ox=p[0]-c[0],oz=p[1]-c[1],L=Math.hypot(ox,oz)||1;return {x:p[0],z:p[1],a:Math.atan2(ox/L,oz/L),y};}return null;}
// ---------- personas y objetos de cada cultura
const VB_EG={m:{chiton:'#f2ede0',short:true,noHimation:true},w:{chiton:'#e8e0cc',short:true,noHimation:true},f:{female:true,chiton:'#f4efe2',noHimation:true},f2:{female:true,chiton:'#e6dcc4',noHimation:true},
  k:{chiton:'#f2ede0',short:true,noHimation:true,scale:0.62},old:{chiton:'#ece4d0',himation:'#c8b890'}};
function vbCfg(c,k){if(c==='eg')return Object.assign({},VB_EG[k]||VB_EG.m);const C=VC_CFG[c==='ro'?'R':'A'];return Object.assign({},C[k]||C.m);}
function vbBuild(sc,S,c){const o=[],L=(dx,dz)=>vcL(S,dx,dz),anim=[];
  const P=(k,dx,dz,ry,pose,seat)=>{const[x,z]=L(dx,dz);const g=makePerson(vbCfg(c,k));g.position.set(x,floorAt(x,z),z);g.rotation.y=S.a+(ry||0);g.userData.vb=1;scene.add(g);if(pose)try{personPose(g,pose,seat);}catch(e){}o.push(g);return g;};
  const M=(geo,col,dx,dy,dz,ry)=>{const[x,z]=L(dx,dz);const m=new THREE.Mesh(geo,typeof col==='string'?lam(col):col);m.position.set(x,floorAt(x,z)+dy,z);m.rotation.y=S.a+(ry||0);m.castShadow=true;m.userData.vb=1;scene.add(m);o.push(m);return m;};
  const box=(w,h,d,col,dx,dy,dz,ry)=>M(new THREE.BoxGeometry(w,h,d),col,dx,dy+h/2,dz,ry);const cyl=(r1,r2,h,col,dx,dy,dz)=>M(new THREE.CylinderGeometry(r1,r2,h,10),col,dx,dy+h/2,dz);
  const pot=(dx,dz,s,col)=>M(new THREE.LatheGeometry([[0.04,0],[0.15,0.08],[0.19,0.24],[0.13,0.4],[0.08,0.46],[0.11,0.5]].map(p=>new THREE.Vector2(p[0]*(s||1),p[1]*(s||1))),10),col||'#b0603a',dx,0,dz);
  const arm=(g,i,amp,sp,base)=>anim.push(t=>{const a=g.userData.arms;if(a&&a[i])a[i].rotation.x=(base||0)+Math.sin(t*(sp||3))*(amp||0.4);});
  const fire=(dx,dz)=>{const[x,z]=L(dx,dz);const f=new THREE.Sprite(new THREE.SpriteMaterial({map:TORCH_TEX,color:'#ffb060',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));f.scale.set(0.6,0.9,1);f.position.set(x,floorAt(x,z)+0.45,z);scene.add(f);o.push(f);anim.push(t=>{f.scale.y=0.8+0.2*Math.sin(t*11);});return f;};
  sc.b({P,M,box,cyl,pot,arm,fire,anim});return {o,anim};}
// ---------- las escenas: [id, horas, nombre, subtítulo, construcción, conversación, frases que se oyen]
const VB_SC={gr:[
 ['hilar',[7,19],'Una vecina hila','en la puerta',B=>{const f=B.P('f',0,0,Math.PI*0.9,'sit',0.42);B.box(0.4,0.42,0.4,'#7a5a3a',0,0,-0.15);B.cyl(0.2,0.14,0.32,'#c8b890',0.55,0,0.2);B.arm(f,0,0.25,2.2,-0.8);},
  ['Υ','Hilar en casa','Sentada en un taburete junto a la puerta, una mujer saca hebra de la rueca y la enrolla en el huso, que gira colgado. A su lado, el cesto de la lana.',[
   ['¿Para quién hila?','Para la casa: los mantos del marido, la ropa de los niños, las mantas. En el Económico de Jenofonte (VII 6 y 21-36), Iscómaco explica que la esposa dirige el trabajo de la lana y la despensa; Sócrates está escuchando.'],
   ['¿Siempre en casa?','Las de familias ricas salían poco; las pobres no tenían más remedio, y Aristóteles lo reconoce: «¿cómo impedir que salgan las mujeres de los pobres?» (Política IV 1300a). Muchas vendían en el mercado lo que hilaban o tejían.']],'Jenofonte, Económico VII; Aristóteles, Política IV 1300a; vasos áticos con escenas de hilado.'],
  ['Esta lana de Mileto es otra cosa: mira qué hebra.','Si se para el huso, se acaba la tarde.','Mañana termino el manto y lo llevo a teñir.']],
 ['vecinas',[8,20],'Dos vecinas','charlando',B=>{const a=B.P('f',-0.5,0.3,0.6),b=B.P('f2',0.6,0.4,-2.4);B.arm(a,1,0.5,2.6,-0.4);},
  ['Γ','Las vecinas','Dos mujeres charlan a la puerta. Una lleva un niño en brazos.',[
   ['¿De qué hablan?','De lo de siempre: precios, bodas, quién está enfermo. En un discurso de Lisias (I 9-20), un marido cuenta que una vieja criada de la vecina le avisó de lo que hacía su mujer: en una calle de casas pegadas, todo se sabe.'],
   ['¿Las casas están pegadas?','Sí: en los barrios de Atenas las casas comparten muros y dan a callejuelas estrechas y torcidas. Las excavaciones junto al Areópago muestran casas pequeñas de patio, unas pegadas a otras.']],'Lisias I (Sobre el asesinato de Eratóstenes), hacia el 400 a.C.; excavaciones de las casas al pie del Areópago.'],
  ['¿Has oído? La hija del curtidor se casa con un meteco.','El trigo ha vuelto a subir. Dicen que es por los barcos de Egipto.','Ayer el niño tuvo fiebre; ya está mejor, gracias a Asclepio.']],
 ['tabas',[8,18],'Niños jugando','a las tabas',B=>{B.P('k',-0.5,0.4,0.4,'kneel');B.P('k',0.5,0.5,-0.5,'kneel');B.P('k',0,1.2,Math.PI);for(let i=0;i<5;i++)B.box(0.05,0.04,0.035,'#e8e0cc',(i-2)*0.12,0,0.9+(i%2)*0.1);},
  ['Α','Las tabas','Tres niños, de rodillas, tiran tabas (astrágalos, huesecillos de cordero) y gritan con cada tirada.',[
   ['¿Cómo se juega?','Cada taba cae por una de sus cuatro caras, que valen 1, 3, 4 y 6. La mejor tirada, con cuatro tabas y todas distintas, se llamaba «Afrodita»; la peor, todas iguales con el 1 (Pólux, Onomástico IX 99-100).'],
   ['¿Solo los niños?','No: también los mayores, y había tabas de bronce y de marfil. Platón cuenta que unos muchachos jugaban a las tabas en la fiesta de Hermes, en la palestra (Lisis 206e).']],'Pólux IX 99-100 (siglo II d.C., con nombres antiguos); Platón, Lisis 206e.'],
  ['¡Afrodita! ¡Me ha salido Afrodita!','Eso no vale, se te ha caído fuera.','Ahora me toca a mí, que tú ya has tirado dos veces.']],
 ['zapatero',[7,18],'El zapatero','en su taller',B=>{const z=B.P('w',0,0,Math.PI,'sit',0.42);B.box(0.5,0.42,0.5,'#6a4a2a',0,0,-0.3);B.box(0.9,0.7,0.5,'#7a5a3a',0.9,0,0.2);for(let i=0;i<3;i++)B.box(0.1,0.06,0.26,'#5a3a22',0.7+i*0.18,0.7,0.2);B.arm(z,1,0.6,4,-0.6);B.P('m',0.4,1.3,Math.PI*1.1);},
  ['Σ','El zapatero','Sentado ante la puerta, un zapatero cose una suela sobre la horma. Un cliente espera de pie.',[
   ['¿Es famoso?','En un taller así, junto al Ágora, Sócrates pasaba horas hablando con el zapatero Simón, que apuntaba las conversaciones (Diógenes Laercio II 122-123). Los arqueólogos encontraron cerca del Ágora una casa con clavos de zapatero y una copa con el nombre ΣΙΜΩΝΟΣ, «de Simón».'],
   ['¿Cuánto cuesta un par?','Unas sandalias corrientes costaban unos pocos óbolos. El sueldo de un trabajador era de un dracma al día (seis óbolos) a finales del siglo V.']],'Diógenes Laercio II 122-123; excavaciones del Ágora (la «casa de Simón»).'],
  ['La horma de tu pie la tengo guardada, no te preocupes.','Estos clavos aguantan hasta el Pireo y vuelta.','Vuelve mañana, que hoy no me da tiempo.']],
 ['moler',[6,12],'Moliendo el grano','en la puerta de casa',B=>{const a=B.P('f2',0,0,Math.PI,'kneel');B.box(0.9,0.25,0.4,'#6a6460',0,0,-0.6);B.box(0.3,0.12,0.25,'#7a7470',0,0.25,-0.6);B.arm(a,0,0.5,2.4,-1);B.arm(a,1,0.5,2.4,-1);B.P('k',0.9,0.6,-1.8,'sit',0.3);},
  ['Μ','Moler el grano','Una mujer arrodillada empuja una piedra alargada sobre otra, adelante y atrás: así se hace la harina del pan de cada día.',[
   ['¿No hay molinos?','En el 386 a.C. aún se muele a mano, en una piedra de vaivén; el molino de tolva llegó algo después y el giratorio mucho más tarde. Moler era el trabajo más pesado de la casa, y en la Odisea (XX 105-119) doce mujeres muelen de noche para los pretendientes.'],
   ['¿Y el pan?','Se amasa en casa y se cuece en un horno pequeño o se compra a las panaderas del mercado. El trigo de Atenas venía en gran parte del mar Negro y de Egipto.']],'Odisea XX 105-119; Demóstenes XX 31 (el trigo del Ponto).'],
  ['Un poco más y ya tenemos para hoy.','Pásame el agua, que se pega.']],
 ['viejo',[9,18],'Un viejo','que habla y habla',B=>{B.P('old',0,0,Math.PI,'sit',0.45);B.box(0.9,0.45,0.4,'#8a8078',0,0,-0.25);B.P('m',0.9,0.8,-2.6);},
  ['Γ','El viejo charlatán','Sentado en un poyo de piedra, un anciano le habla a un vecino que intenta irse sin conseguirlo.',[
   ['¿Qué cuenta?','Teofrasto lo describe así en sus Caracteres (III), unas décadas después: se sienta al lado de quien no conoce, alaba a su mujer, cuenta lo que soñó y lo que cenó, dice que los de ahora son peores que los de antes, que el trigo está barato y que hay muchos extranjeros en la ciudad.'],
   ['¿Y el vecino?','Para escapar, hace falta salir corriendo, dice Teofrasto.']],'Teofrasto, Caracteres III (hacia el 319 a.C.: algo posterior a este año).'],
  ['…y te digo que en tiempos de Pericles esto no pasaba.','Anoche soñé que el Pireo se llenaba de higos. ¿Qué querrá decir?','Los jóvenes de ahora no saben ni remar.']],
 ['panadera',[6,13],'La panadera','pregonando',B=>{const p=B.P('f',0,0.6,-0.3);B.box(0.8,0.3,0.55,'#b08a5a',0.45,0,0.9);for(let i=0;i<4;i++)B.M(new THREE.SphereGeometry(0.11,8,6),'#c89a5a',0.25+i*0.13,0.36,0.9);B.arm(p,1,0.7,3,-0.6);},
  ['Α','La panadera','Una mujer vende panes redondos de una cesta y pregona a voces.',[
   ['¿Tienen mala fama?','En la comedia, las panaderas son famosas por su mal genio: en las Avispas (1388-1414), una tal Mirtia amenaza con llevar a juicio a un viejo que le ha tirado los panes; y en las Ranas (857-858) se habla de «insultarse como panaderas».'],
   ['¿Qué pan es?','De trigo (artos) para quien puede pagarlo; de cebada (maza) amasada sin cocer para los pobres y los soldados.']],'Aristófanes, Avispas 1388-1414 y Ranas 857-858.'],
  ['¡Pan caliente, pan de trigo!','Hoy, dos panes por un óbolo.','Si me tiras la cesta, te llevo al tribunal, como a aquel viejo.']],
 ['herma',[6,11],'Una ofrenda','al herma de la puerta',B=>{B.box(0.32,1.3,0.32,'#d8d0c0',0.7,0,0);B.M(new THREE.SphereGeometry(0.16,10,8),'#d8d0c0',0.7,1.42,0);const f=B.P('f2',0,0.6,-2.3);B.arm(f,1,0.15,1.2,-1.2);B.cyl(0.05,0.07,0.12,'#a05a30',0.55,1.15,0.15);},
  ['Ε','El herma de la puerta','Junto a la puerta hay un pilar de piedra con la cabeza de Hermes. Una mujer le deja una guirnalda y le vierte unas gotas de vino.',[
   ['¿Por qué ahí?','Hermes protege las entradas y los caminos. Tucídides (VI 27) dice que delante de muchas casas y templos de Atenas había hermas; en el 415 a.C. aparecieron casi todas mutiladas en una noche, un escándalo que salpicó a Alcibíades.'],
   ['¿Y el pilar cónico de al lado?','En muchas puertas había también un pilar de Apolo Agieo, el «de los caminos», al que se le hacían ofrendas (Aristófanes, Avispas 875).']],'Tucídides VI 27; Aristófanes, Avispas 875.'],
  ['Hermes, cuida esta puerta y a los que salen por ella.']],
 ['pozo',[7,18],'Sacar agua','del pozo de la casa',B=>{B.cyl(0.55,0.6,0.7,'#8a8278',0,0,-0.9);B.box(1.4,0.1,0.1,'#5a3a22',0,1.5,-0.9);for(const s of[-0.65,0.65])B.box(0.1,1.5,0.1,'#5a3a22',s,0,-0.9);const w=B.P('w',0,-0.2,Math.PI);B.arm(w,0,0.8,1.6,-1.2);B.arm(w,1,0.8,1.6,-1.2);B.pot(0.7,0.2,1.3);},
  ['Φ','El pozo','Un esclavo saca agua del pozo de la casa con un cubo atado a una cuerda.',[
   ['¿Cada casa tiene pozo?','Muchas tenían una cisterna para el agua de lluvia o un pozo; las excavaciones del Ágora han sacado cientos, llenos de cerámica tirada. Para beber, mejor el agua de las fuentes públicas.'],
   ['¿Y él quién es?','Un esclavo de la casa. En Atenas había muchos: hacían el trabajo de la casa, el del taller y el de las minas del Laurión. Jenofonte calcula que un hombre podía vivir de alquilar esclavos a las minas (Ingresos IV 14-15).']],'Excavaciones del Ágora (pozos y cisternas); Jenofonte, Ingresos IV.'],
  ['Este cubo pesa más cada día.']],
 ['medico',[8,17],'El médico','visita a un enfermo',B=>{B.P('m',0,0.4,Math.PI);B.P('w',0.7,0.9,Math.PI*1.1);const f=B.P('f',-0.6,-0.4,0.3);B.arm(f,1,0.3,2,-0.6);B.box(0.35,0.25,0.25,'#7a5a3a',0.8,0,0.6);},
  ['Ι','El médico','Un médico llega con su ayudante, que lleva la caja de los instrumentos. La madre del enfermo sale a recibirlo.',[
   ['¿Cómo trabaja?','Los médicos hipocráticos visitaban a los enfermos en casa y apuntaban lo que veían día a día: la fiebre, el sueño, la orina. En las Epidemias se conservan cuadernos así, con el nombre del enfermo y la calle donde vivía.'],
   ['¿Hay médicos públicos?','Sí: la ciudad pagaba a algunos (demosioi iatroi). En el Gorgias (455b) se dice que la Asamblea elige médicos públicos; Aristófanes se burla de uno, Pitalo (Acarnienses 1030).']],'Hipócrates, Epidemias I y III; Platón, Gorgias 455b; Aristófanes, Acarnienses 1030.'],
  ['La fiebre baja al tercer día: es buena señal.','Que beba agua con miel y que no coma carne.']],
 ['acreedor',[7,11],'Un acreedor','llama a la puerta',B=>{const a=B.P('m',0,1,Math.PI);B.P('m',0.8,1.4,Math.PI*1.1);B.arm(a,1,0.9,5,-1.2);},
  ['Χ','El acreedor','Un hombre golpea la puerta con fuerza; otro, a su lado, mira con cara de testigo.',[
   ['¿Qué pasa?','Viene a cobrar una deuda y trae un testigo para citar al deudor a juicio. En las Nubes de Aristófanes (1214-1302), dos acreedores van a casa de Estrepsíades el día de «Viejo y Nuevo», el último del mes, cuando se pagaban los intereses.'],
   ['¿Y si no paga?','En Atenas, desde Solón ya no se podía esclavizar a un ciudadano por deudas; pero se le podían embargar bienes por sentencia.']],'Aristófanes, Nubes 1214-1302; Aristóteles, Constitución de los atenienses 6 y 9.'],
  ['¡Sal, que sé que estás dentro! ¡Te cito a juicio!','Es el último del mes: hoy se pagan los intereses.']],
 ['komos',[21,24.5],'Vuelven del banquete','con antorcha',B=>{const a=B.P('m',-0.5,1.6,0.8),b=B.P('m',0.5,1.9,0.6);const f=B.P('f',1.3,2.3,0.4);B.fire(-0.2,2);B.arm(a,0,0.6,1.5,-0.5);B.arm(b,1,0.6,1.7,-0.4);},
  ['Κ','El cortejo de la noche','Dos hombres coronados vuelven tambaleándose de un banquete; una flautista los acompaña y uno lleva una antorcha.',[
   ['¿De dónde vienen?','De un simposio: después de cenar se bebía vino mezclado con agua, se cantaba y se hablaba. Al final, a veces, el cortejo (kómos) salía por las calles. En el Banquete de Platón (212c-d), Alcibíades llega borracho, coronado y con una flautista.'],
   ['¿No hay luces en la calle?','No: quien sale de noche lleva antorcha o farol, o se lo lleva un esclavo.']],'Platón, Banquete 212c-d; Aristófanes, Avispas 1299-1325.'],
  ['¡Abre, que traemos la corona para el anfitrión!','Despacio, que la calle se mueve.']]],
ro:[
 ['thermo',[8,22],'Comida caliente','en el mostrador',B=>{B.box(2.2,0.95,0.6,'#d8cbb0',0,0,-0.4);for(let i=0;i<3;i++)B.cyl(0.22,0.22,0.06,'#8a5a3a',-0.7+i*0.7,0.92,-0.4);const v=B.P('w',0,-1.1,0);B.P('m',-0.5,0.5,Math.PI);B.P('w',0.6,0.7,Math.PI*1.1);B.arm(v,1,0.4,2.6,-0.8);},
  ['T','El mostrador','Una tienda abierta a la calle con un mostrador de obra; en los agujeros, vasijas con legumbres, guisos y vino caliente. Dos clientes comen de pie.',[
   ['¿Por qué comen en la calle?','En los pisos de las ínsulas casi nadie tiene cocina: el fuego en un piso de madera es peligroso. Se compra comida hecha. En Pompeya hay más de ochenta mostradores así.'],
   ['¿Qué se puede pedir?','Lentejas, garbanzos, salchichas, pan y vino con agua caliente. Algunos emperadores intentaron limitarlo: Nerón prohibió vender en las tabernas nada cocinado salvo legumbres y verduras (Suetonio, Nerón 16).']],'Suetonio, Nerón 16; Dion Casio LXII 14; los mostradores de Pompeya.'],
  ['¡Un vaso de caliente y lentejas!','Hoy hay salchicha de Lucania.','Las monedas en el mostrador, que luego no me acuerdo.']],
 ['dados',[16,23],'Jugando a los dados','en la taberna',B=>{B.box(0.9,0.75,0.6,'#7a5a3a',0,0,0);const a=B.P('m',-0.65,0,Math.PI/2,'sit',0.45),b=B.P('m',0.65,0,-Math.PI/2,'sit',0.45);B.box(0.4,0.45,0.4,'#6a4a2a',-0.65,0,0);B.box(0.4,0.45,0.4,'#6a4a2a',0.65,0,0);B.arm(a,1,0.9,6,-1.2);B.P('w',0,-1,0);},
  ['A','Los dados','Dos hombres juegan a los dados en una mesa a la puerta de la taberna y empiezan a discutir.',[
   ['¿Discuten?','En una taberna de Pompeya, la de Salvio, una pintura muestra a dos jugadores: uno grita «¡He ganado!» y el otro «No es un tres, es un dos»; en la escena siguiente, el tabernero los echa a la calle (CIL IV 3494).'],
   ['¿Está permitido?','Los juegos de azar con apuestas estaban prohibidos, salvo en las Saturnales; pero se jugaba igual, y se han encontrado muchos dados trucados.']],'Pintura de la caupona de Salvio, Pompeya (CIL IV 3494); Marcial XIV 1 y 17.'],
  ['¡Venus! ¡He sacado Venus!','No es un tres, es un dos. ¡Tramposo!','Fuera los dos, a pelearos a la calle.']],
 ['lana',[7,19],'Una matrona hila','a la puerta',B=>{const f=B.P('f',0,0,Math.PI*0.9,'sit',0.42);B.box(0.4,0.42,0.4,'#7a5a3a',0,0,-0.15);B.cyl(0.2,0.14,0.32,'#c8b890',0.55,0,0.2);B.arm(f,0,0.25,2.2,-0.8);B.P('k',0.9,0.7,-2,'kneel');},
  ['L','La lana','Una mujer hila sentada en el umbral mientras una niña juega a su lado.',[
   ['¿Una matrona hilando?','Hilar era el símbolo de la buena esposa romana. En un epitafio de Roma, una tal Claudia es alabada así: «guardó la casa, hiló la lana» (domum servavit, lanam fecit, CIL VI 15346). Augusto vestía ropa hilada por su mujer y su hija (Suetonio, Augusto 73).'],
   ['¿Y la niña?','Aprende mirando: a hilar, a tejer y a llevar la casa. Las niñas se casaban jóvenes, a menudo hacia los catorce años.']],'CIL VI 15346; Suetonio, Augusto 73.'],
  ['Esta túnica es para tu padre, no la manches.','Mira cómo gira el huso: así, sin que toque el suelo.']],
 ['nueces',[8,18],'Niños jugando','a las nueces',B=>{B.P('k',-0.5,0.4,0.4,'kneel');B.P('k',0.5,0.5,-0.5,'kneel');B.P('k',0,1.3,Math.PI);for(let i=0;i<4;i++)B.M(new THREE.SphereGeometry(0.05,6,5),'#8a6a3a',(i%2)*0.1-0.05,0.05+(i>2?0.08:0),0.9+(i>1?0.06:0));},
  ['N','Las nueces','Unos niños hacen castillos de cuatro nueces y tratan de derribarlos tirando otra desde lejos.',[
   ['¿Es un juego conocido?','Tanto, que «dejar las nueces» quería decir dejar de ser niño (Persio I 10). Augusto, para descansar, jugaba a las nueces con niños pequeños (Suetonio, Augusto 83).'],
   ['¿Qué otros juegos hay?','El aro (trochus), la pelota, las tabas, el escondite y montar en una caña como si fuera un caballo (Horacio, Sátiras II 3,248).']],'Suetonio, Augusto 83; Persio I 10; Marcial XIV 185.'],
  ['¡Lo he tirado! El castillo es mío.','Tú no vales, has pisado la raya.']],
 ['salutatio',[6,9.5],'Los clientes','esperan al patrono',B=>{for(let i=0;i<5;i++)B.P(i%2?'m':'old',(i-2)*0.7,0.8+(i%2)*0.5,Math.PI);B.P('w',0,-0.3,0);},
  ['S','La salutación','Al amanecer, unos hombres con toga esperan en la puerta de una casa grande. El portero los mira de arriba abajo.',[
   ['¿Qué esperan?','Saludar a su patrono, como cada mañana, y recibir la espórtula, una pequeña cantidad de dinero o de comida. Juvenal se burla de los clientes que se pelean por ella (I 95-126) y Marcial se queja de tener que madrugar para ponerse la toga (III 36).'],
   ['¿Y a cambio?','Acompañar al patrono por la ciudad, aplaudirle en los juicios y votar a quien diga. Él los protege y les ayuda en sus pleitos.']],'Juvenal I 95-126; Marcial III 36 y X 70.'],
  ['Ya he venido tres días y ni me ha mirado.','Si hoy no hay espórtula, me voy a casa de su rival.']],
 ['salchichero',[8,15],'El salchichero','pregonando',B=>{const p=B.P('w',0,0.8,-0.3);B.box(0.8,0.25,0.5,'#8a6a42',0.45,0.95,0.9);B.fire(0.45,0.9);B.arm(p,1,0.7,3,-0.6);},
  ['B','El salchichero','Un vendedor ambulante lleva un braserito con salchichas calientes y pregona a voces.',[
   ['¿Hay mucho ruido en Roma?','Séneca, que vivía encima de unas termas, se queja del ruido: los gritos de los bañistas, el que depila, y «el vendedor de bebidas, el salchichero, el pastelero y todos los vendedores de las tabernas, cada uno con su pregón» (Cartas a Lucilio 56,2).'],
   ['¿Qué salchicha es?','La lucánica, ahumada, de la Lucania: la describe Apicio en su recetario y Varrón dice que la trajeron de allí los soldados (Lengua latina V 111).']],'Séneca, Cartas 56,2; Varrón, Lengua latina V 111.'],
  ['¡Salchichas calientes, lucánica!','Recién hechas, a un as la pieza.']],
 ['aguador',[7,18],'El aguador','sube agua a los pisos',B=>{const a=B.P('w',0,0.3,Math.PI);B.pot(0.3,-0.1,1.6,'#a8683a');B.box(0.2,2.6,0.2,'#5a3a22',-0.9,0,-0.4);},
  ['A','El aguador','Un hombre carga un ánfora de agua para subirla por la escalera de la ínsula.',[
   ['¿No llega el agua a las casas?','Los acueductos llevan agua a las fuentes públicas, a las termas y a las casas de quien paga una tubería; a los pisos altos de las ínsulas no. Los aguadores (aquarii) la subían a cubos. Juvenal habla de quien vive arriba, «donde solo la teja te protege de la lluvia» (III 199-202).'],
   ['¿Por qué tan altas?','Augusto limitó las ínsulas a 70 pies de altura, unos 21 m (Estrabón V 3,7), porque se caían y se quemaban.']],'Juvenal III 190-202; Estrabón V 3,7; Frontino, Sobre los acueductos.'],
  ['¡Paso, que llevo agua para el cuarto piso!']],
 ['litera',[9,17],'Una litera','se abre paso',B=>{const L=B.box(1.8,0.7,0.8,'#7a2a2a',0,0.9,1.6);for(const s of[-1,1])B.box(3.4,0.1,0.1,'#5a3a22',0,1.05,1.6+s*0.35);for(const[dx,dz]of[[-1.4,1.25],[1.4,1.25],[-1.4,1.95],[1.4,1.95]])B.P('w',dx,dz,Math.PI/2);B.P('m',0,0.4,Math.PI*0.9);},
  ['L','La litera','Cuatro esclavos llevan a hombros una litera cerrada por la callejuela; la gente se aparta contra las paredes.',[
   ['¿Quién va dentro?','Alguien rico. Juvenal se queja de que el rico atraviesa la multitud en su litera, leyendo o durmiendo, mientras a él le dan codazos, le pisan y le meten una viga en la cabeza (III 239-248).'],
   ['¿No hay carros?','De día no: una ley de César prohibía los carros en las calles de Roma desde el amanecer hasta media tarde, salvo para obras públicas y fiestas (Tabla de Heraclea, la ley municipal, 56-61).']],'Juvenal III 239-248; Tabla de Heraclea 56-61.'],
  ['¡Apartaos, paso a la litera!']],
 ['maestro',[6,12],'La escuela','al aire libre',B=>{B.P('old',0,-0.4,0,'sit',0.45);B.box(0.5,0.45,0.5,'#6a4a2a',0,0,-0.5);for(let i=0;i<4;i++){B.P('k',-1+(i%2)*0.8,0.9+Math.floor(i/2)*0.8,Math.PI,'sit',0.3);}},
  ['M','La escuela','Bajo un toldo, en la calle, un maestro sentado enseña a leer a unos niños con tablillas de cera.',[
   ['¿En la calle?','Muchos maestros enseñaban en un pórtico o en una tienda abierta, separada de la calle con una cortina. Marcial se queja del maestro de su calle, que grita y pega a los niños antes de que canten los gallos (IX 68).'],
   ['¿Qué aprenden?','A leer, escribir y contar, desde los siete años. Luego, el gramático (literatura) y el rétor (hablar en público), solo los que pueden pagarlo.']],'Marcial IX 68; Quintiliano I 1-3; fresco de una escuela en el foro (Pompeya).'],
  ['¡A, be, ce! Otra vez, y más alto.','Quien no se sepa la lección, a la vara.']],
 ['sutor',[7,18],'El zapatero','en su tienda',B=>{const z=B.P('w',0,0,Math.PI,'sit',0.42);B.box(0.5,0.42,0.5,'#6a4a2a',0,0,-0.3);B.box(0.9,0.7,0.5,'#7a5a3a',0.9,0,0.2);B.arm(z,1,0.6,4,-0.6);},
  ['S','El zapatero','Un zapatero clava suelas sentado en la puerta de su tienda.',[
   ['¿Un buen oficio?','Marcial se burla de un zapatero que se hizo rico y llegó a dar juegos de gladiadores en Bolonia (III 16 y 59). Los zapateros tenían su colegio (asociación) y su barrio.'],
   ['¿Qué calzado lleva la gente?','Sandalias (soleae) en casa, zapatos cerrados (calcei) con la toga, y botas claveteadas (caligae) los soldados.']],'Marcial III 16 y 59.'],
  ['Calcei para el patrono, que mañana hay salutación.']],
 ['vigiles',[21,24.5],'Los vigiles','hacen la ronda',B=>{for(let i=0;i<3;i++){const g=B.P('w',(i-1)*0.8,1.4,Math.PI/2);}B.cyl(0.18,0.15,0.35,'#6a5030',1.4,0,1.2);B.fire(-1.2,1.5);},
  ['V','Los vigiles','Tres hombres con cubos de cuerda y hachas hacen la ronda de noche, con una antorcha.',[
   ['¿Quiénes son?','Los vigiles, el cuerpo que Augusto creó en el 6 d.C. contra los incendios: siete mil libertos repartidos en siete cohortes, una por cada dos barrios (Suetonio, Augusto 25 y 30). Recorren la ciudad de noche con cubos, hachas y bombas de agua.'],
   ['¿Qué miran?','Que nadie deje el fuego encendido. Su prefecto podía mandar azotar a quien lo descuidara y obligaba a tener agua preparada en los pisos (Digesto I 15,3).']],'Suetonio, Augusto 25 y 30; Digesto I 15,3.'],
  ['¡Ese brasero, apagado antes de dormir!','Huele a humo… no, es el horno de enfrente.']],
 ['carro',[21,24.5],'Un carro','reparte de noche',B=>{B.box(1.6,0.8,2.6,'#6a4a2a',0,0.5,1.8);for(const s of[-1,1])B.M(new THREE.CylinderGeometry(0.45,0.45,0.1,14),'#4a3020',s*0.85,0.45,1.2).rotation.z=Math.PI/2;B.P('w',0,3.4,0);B.fire(0.5,3.6);},
  ['C','El carro de la noche','Un carro cargado de ánforas avanza despacio por la calle estrecha, con un esclavo delante con un farol.',[
   ['¿Por qué de noche?','De día los carros estaban prohibidos en Roma (Tabla de Heraclea 56-61): todo el reparto se hacía de noche. Juvenal dice que en Roma no se puede dormir por el ruido de los carros en las curvas estrechas y los gritos de los arrieros (III 232-238).']],'Juvenal III 232-238; Tabla de Heraclea 56-61.'],
  ['¡Cuidado con la rueda, que esta calle es muy estrecha!']],
 ['letrero',[20,24.5],'Pintan un letrero','en la pared',B=>{const p=B.P('w',0,0.4,Math.PI);B.box(0.1,2.2,0.6,'#5a3a22',-0.4,0,0.2);B.P('w',0.8,0.8,Math.PI*1.1);B.fire(0.9,1);B.arm(p,1,0.5,3,-2);},
  ['P','El pintor de letreros','A la luz de un farol, un hombre pinta en la pared, con letras rojas, el nombre de un candidato a edil.',[
   ['¿Propaganda electoral?','Sí: las paredes de Pompeya están llenas: «A Fulano, edil, os lo pido». Los pintaban de noche; uno de ellos escribió a su compañero: «farolero, sujeta la escalera» (CIL IV 7621).'],
   ['¿Quién vota?','Los ciudadanos de la ciudad. En el 80 d.C. en Roma ya no se elige a los magistrados en asambleas de verdad, pero en las ciudades de provincias, como Pompeya, sí había elecciones locales.']],'CIL IV 7621 y los letreros electorales de Pompeya.'],
  ['Sujeta bien la escalera, que se mueve.']]],
eg:[
 ['tejer',[7,18],'Un hombre teje','en casa',B=>{B.box(1.4,1.6,0.2,'#6a5038',0,0,-0.8);const w=B.P('m',0,-0.2,Math.PI,'sit',0.35);B.arm(w,0,0.4,2,-1);B.arm(w,1,0.4,2,-1);},
  ['Ὑ','El tejedor','Un hombre teje lino en un telar junto a la puerta. Su mujer no está: ha ido al mercado.',[
   ['¿Los hombres tejen?','Heródoto, que visitó Egipto hacia el 450 a.C., se asombra: «allí las mujeres van al mercado y comercian, y los hombres se quedan en casa y tejen»; y tejen empujando la trama hacia abajo, al revés que los griegos (II 35).'],
   ['¿Lino?','El lino es la tela de Egipto: los sacerdotes solo pueden vestir lino, y las momias se envuelven en vendas de lino (Heródoto II 37 y 86).']],'Heródoto II 35-37 y 86.'],
  ['Este lino es de los campos de la orilla; el mejor del nomo.']],
 ['amasar',[6,12],'Amasando','con los pies',B=>{B.cyl(0.6,0.5,0.4,'#a88050',0,0,-0.4);const a=B.P('m',0,-0.4,Math.PI);a.position.y+=0.3;B.P('f',0.9,0.5,-2.2);},
  ['Π','El pan','En una artesa grande, un hombre pisa la masa del pan con los pies.',[
   ['¿Con los pies?','«Amasan la masa con los pies y el barro con las manos», escribe Heródoto (II 36), que encontraba todo al revés en Egipto. Hay figuritas de tumbas egipcias que lo muestran.'],
   ['¿Qué pan es?','De espelta (olyra), no de trigo ni de cebada, dice Heródoto; los egipcios lo llaman kyllestis (II 36 y 77).']],'Heródoto II 36 y 77.'],
  ['Más agua, que se pega a los pies.']],
 ['cerveza',[8,17],'Haciendo cerveza','en tinajas',B=>{for(let i=0;i<3;i++)B.pot(-0.8+i*0.8,-0.5,1.6,'#9a6a3a');const f=B.P('f',0,0.4,Math.PI);B.arm(f,1,0.5,2,-1);},
  ['Ζ','La cerveza','Una mujer cuela en tinajas una pasta de pan de cebada desmigado en agua: así se hace la cerveza.',[
   ['¿Beben cerveza?','«Beben un vino hecho de cebada, porque en su tierra no hay viñas», dice Heródoto (II 77), aunque en Egipto sí había viñas. La cerveza era la bebida diaria de todos, hasta de los niños.'],
   ['¿Cómo se hace?','Con panes de cebada poco cocidos, desmenuzados en agua, que se dejan fermentar y luego se cuelan. Lo muestran las maquetas de madera de las tumbas.']],'Heródoto II 77; maquetas de cervecerías de las tumbas del Reino Medio.'],
  ['Esta cerveza para la fiesta de la diosa; que nadie la toque.']],
 ['gato',[7,19],'Una casa','con su gato',B=>{B.P('f',0,0,Math.PI*0.9,'sit',0.4);B.box(0.4,0.4,0.4,'#8a6a42',0,0,-0.15);const c=B.M(new THREE.SphereGeometry(0.16,8,6),'#a8884a',0.6,0.14,0.3);c.scale.set(1,0.8,1.8);B.P('k',-0.8,0.6,0.8,'kneel');},
  ['Α','El gato de la casa','Una mujer sentada a la puerta; a su lado, un gato duerme al sol mientras un niño intenta acariciarlo.',[
   ['¿Por qué los respetan tanto?','El gato es el animal de la diosa Bastet. Heródoto cuenta que, cuando muere un gato en una casa, todos se afeitan las cejas en señal de luto, y que los gatos se embalsaman y se entierran en Bubastis (II 66-67).'],
   ['¿Y si alguien mata uno?','Diodoro cuenta que vio en Alejandría cómo la multitud linchó a un romano que había matado un gato sin querer, hacia el 60 a.C. (I 83).']],'Heródoto II 66-67; Diodoro Sículo I 83.'],
  ['No le tires de la cola, que es de la diosa.']],
 ['pescado',[6,16],'Secando pescado','al sol',B=>{B.box(2,0.1,1,'#c8b890',0,0.8,-0.2);for(const s of[-0.9,0.9])B.box(0.08,0.8,0.08,'#6a4a2a',s,0,-0.2);for(let i=0;i<6;i++)B.box(0.3,0.04,0.09,'#a8a090',-0.75+i*0.3,0.9,-0.2);const p=B.P('m',0,0.6,Math.PI);B.arm(p,1,0.4,2,-1);},
  ['Ι','El pescado seco','Un pescador abre pescados y los pone a secar al sol en un cañizo.',[
   ['¿Comen mucho pescado?','Heródoto dice que los egipcios comen el pescado secado al sol o en salmuera (II 77), y que en las zonas del pantano viven de lo que pescan (II 92). Algunos pescados eran sagrados en ciertos nomos y no se comían allí.']],'Heródoto II 77 y 92.'],
  ['Con este sol, mañana ya está listo.']]]};
// ---------- el bucle: escenas cerca del jugador
function vbSay(t){let c=VB.cap;if(!c){c=document.createElement('div');c.id='vbSay';c.style.cssText='position:fixed;left:50%;bottom:118px;transform:translateX(-50%);max-width:min(560px,80vw);padding:6px 14px;border-radius:12px;background:rgba(20,14,10,.62);color:#f6ead2;font:italic 15px/1.35 var(--f-body,Georgia,serif);text-align:center;pointer-events:none;opacity:0;transition:opacity .5s;z-index:40';document.body.appendChild(c);VB.cap=c;}
  c.textContent='«'+t+'»';c.style.opacity='1';clearTimeout(VB.capT);VB.capT=setTimeout(()=>{c.style.opacity='0';},4200);}
function vbRemove(k,A){for(const o of A.o){scene.remove(o);}if(A.egx){const i=EGX_OBJS.indexOf(A.egx);if(i>=0)EGX_OBJS.splice(i,1);scene.remove(A.egx.lb);}VB.act.delete(k);}
function vbTick(dt){if(!VB.on||typeof state==='undefined'||!state||ui==='start'||player.feet>800)return;const now=performance.now()/1000;
  for(const[k,A]of VB.act){for(const a of A.anim)a(now);if(!A.said||now-A.said>50){const d=Math.hypot(A.x-player.x,A.z-player.z);if(d<7&&now-VB.said>6&&A.sc[6]&&A.sc[6].length){A.said=now;VB.said=now;vbSay(A.sc[6][Math.floor(Math.random()*A.sc[6].length)]);}}}
  if(now-VB.t<0.8)return;VB.t=now;const G=vbGrid(),px=player.x,pz=player.z,h=vbHour(),R=VB.R;
  // quitar las lejanas o fuera de hora
  for(const[k,A]of VB.act){const d=Math.hypot(A.x-px,A.z-pz),[h0,h1]=A.sc[1];if(d>R+30||!(h>=h0&&h<h1||h+24<h1))vbRemove(k,A);}
  if(VB.act.size>=VB.max)return;
  // candidatas: casas cercanas, cada una con su escena fija (según su sitio) si toca a esta hora
  const c=vbCult(px),L=VB_SC[c],cand=[],ci=Math.floor(px/40),cj=Math.floor(pz/40);
  for(let i=ci-2;i<=ci+2;i++)for(let j=cj-2;j<=cj+2;j++){const a=G.get(i+','+j);if(!a)continue;for(const f of a){const k=Math.round(f.x)+','+Math.round(f.z);if(VB.act.has(k))continue;const d=Math.hypot(f.x-px,f.z-pz);if(d>R)continue;
    const hs=vbHash(f.x,f.z,7);if(hs>0.5)continue;const sc=L[Math.floor(vbHash(f.x,f.z,11)*L.length)%L.length],[h0,h1]=sc[1];if(!(h>=h0&&h<h1||h+24<h1))continue;cand.push({f,k,d,sc});}}
  cand.sort((a,b)=>a.d-b.d);let n=0;VB.dbg={h,c,cand:cand.length,front:0,near:0,cells:0};for(let i=ci-2;i<=ci+2;i++)for(let j=cj-2;j<=cj+2;j++){const a=G.get(i+','+j);if(a)VB.dbg.cells+=a.length;}
  for(const C of cand){if(VB.act.size>=VB.max||n>=2)break;const S=vbFront(C.f);if(!S){VB.dbg.front++;continue;}let near=false;for(const A of VB.act.values())if(Math.hypot(A.x-S.x,A.z-S.z)<9){near=true;break;}if(near){VB.dbg.near++;continue;}
    let B;try{B=vbBuild({b:C.sc[4]},S,c);}catch(e){if(!VB.err){VB.err=String(e).slice(0,160);console.warn('barrios',e);}continue;}
    const tk=C.sc[5],sc=C.sc,egx=egxObj(S.x,S.z,S.y,()=>{try{infTalk(tk[0],tk[1],sc[3],'<i>'+sc[2]+'</i>. '+tk[2],tk[3],tk[4]);}catch(e){}},sc[2],sc[3],2.6);
    VB.act.set(C.k,{x:S.x,z:S.z,o:B.o,anim:B.anim,sc,egx,said:0});VB.built++;n++;}}
{const f=gfTick;gfTick=function(dt){const r=f.apply(this,arguments);try{vbTick(dt);}catch(e){if(!VB.err){VB.err=String(e).slice(0,160);console.warn('barrios',e);}}return r;};}
function vbAll(on){VB.on=on;if(!on)for(const[k,A]of[...VB.act])vbRemove(k,A);}
function vbReport(){return 'Escenas de barrio activas: '+VB.act.size+' (montadas en total: '+VB.built+') '+JSON.stringify(VB.dbg||{})+(VB.err?' · ERROR '+VB.err:'');}
