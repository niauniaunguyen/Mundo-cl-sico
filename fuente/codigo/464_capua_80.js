// ============================================================ CAPUA EN EL AÑO 80 d.C. (20/12)  ·  ?cap80=0 vuelve a la Capua anterior
// Había dos anfiteatros, dos foros y tres templos superpuestos (109, 315 y el «rtemple» genérico), el arco de Adriano (posterior: hacia el 130)
// y el anfiteatro grande, que aún no existe. Ahora: la ciudad en cuadrícula en la llanura, cruzada por la Via Appia; el foro con el Capitolio que
// dedicó Tiberio en el 26, la basílica y la curia; el teatro y su criptopórtico; las plazas Seplasia (perfumistas) y Albana; un taller de bronce;
// la muralla con cuatro puertas; fuera, el anfiteatro viejo de época republicana y una escuela de gladiadores, tumbas en la Appia (con el gran
// mausoleo de las «Carceri Vecchie»), los campos repartidos en centurias y, en el monte Tifata, el santuario de Diana Tifatina.
// Licencias: distancias comprimidas (más o menos a un tercio); el Tifata, mucho más cerca y más bajo.
// Fuentes: Livio XXIII 18; Cicerón, Sobre la ley agraria II 94 y Contra Pisón 24; Suetonio, César 20, Tiberio 40 y Tito 8; Tácito, Anales IV 57;
//   Veleyo Patérculo II 25; Plinio, Historia natural XVIII 111 y XXXIV 95; Plutarco, Craso 8; CIL X 3832 (el anfiteatro);
//   S. De Caro, Capua (Guide archeologiche); W. Johannowsky, Capua antica (1989).
const CAP80={on:!/[?&]cap80=0/.test(location.search),built:false,lots:0,dom:0,ins:0,steles:0,npc:0,mesh:0,err:null,I:null};
const CAP_W={x0:-230,x1:230,z0:-170,z1:170,y:12,appia:30};   // la muralla (rectángulo), la altura de la ciudad y la línea de la Via Appia
function capShape(lx,lz,h){if(Math.max(Math.abs(lx),Math.abs(lz))>600)return h;const W=CAP_W;let hh=h;
  {const d=tibRR(lx,lz,0,0,(W.x1-W.x0)/2+10,(W.z1-W.z0)/2+10,20);if(d<40)hh=lerp(W.y,hh,tibSS(Math.max(0,d)/40));}   // la ciudad, en llano
  {const d=Math.hypot(lx-420,lz+410);if(d<170)hh=Math.max(hh,h+(1-tibSS(d/170))*48);const dt=Math.hypot(lx-410,lz+400)-14;if(dt<6)hh=Math.max(hh,dt<0?h+48:lerp(h+48,hh,dt/6));}   // el monte Tifata, con un rellano para el santuario
  return hh;}
function capInitI(){const I=CAP80.I=ISLANDS.find(i=>i.id==='capua');if(!I)return I;const W=CAP_W,ear=new THREE.Color('#b59d74'),f0=I.tint;
  I.tint=function(x,z,h,c){if(f0)f0(x,z,h,c);const d=tibRR(x-I.x,z-I.z,0,0,(W.x1-W.x0)/2,(W.z1-W.z0)/2,6);if(d<8)c.lerp(ear,0.75*(1-tibSS(Math.max(0,d)/8)));};   // suelo de tierra pisada dentro de la muralla
  try{GR_URB.push([I.x+W.x0,I.z+W.z0,I.x+W.x1,I.z+W.z1]);}catch(e){}return I;}
if(CAP80.on){const f=sqm0;SQM['capua']=function(k,x,z,h){if(k==='capua'&&MODE==='roma'){const I=CAP80.I||capInitI();if(I)h=capShape(x-I.x,z-I.z,h);}return f(k,x,z,h);};}
if(CAP80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.capua){const o=SIMPLE_RO.capua;o.blobs=[];o.tx=0;o.tz=-15;o.tr=30;o.site=[0,-62,20];o.houses=-1;o.rtemple=null;}
Object.assign(OSTC,{dirt:'#8a7552',field:'#b9a865',brz:'#9a6a3a'});

function capSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);CAP80.steles++;}catch(e){CAP80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function cap80(I){if(!CAP80.on||CAP80.built||!I||I.id!=='capua'||MODE!=='roma')return;CAP80.built=true;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,W=CAP_W,y=W.y,A=W.appia;const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh,tombs:OST80.tombs};let seed=864080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  // --- la Via Appia (de Roma, al oeste, hacia Benevento por Caudio, al este), la calzada de Neápolis al sur y las calles en cuadrícula
  let ge=[540,36],gs=[0,540];try{const G=edgeSlots('capua');if(G.caudium)ge=[G.caudium.x-I.x,G.caudium.z-I.z];if(G.campania)gs=[G.campania.x-I.x,G.campania.z-I.z];}catch(e){}
  praRoad(B,I,[[-560,34],[-317,30],[W.x0,A],[W.x1,A],[ge[0]-30,ge[1]],ge],7);praRoad(B,I,[[0,A],[0,W.z1],[gs[0],gs[1]-30],gs],6);praRoad(B,I,[[0,-45],[0,W.z0],[20,-540]],5);
  for(const z of[-130,-90,90,135])praRoad(B,I,[[W.x0+4,z],[W.x1-4,z]],4);
  for(const x of[-170,-110,-55,55,110,170])praRoad(B,I,[[x,W.z0+4],[x,W.z1-4]],4);
  // --- la muralla, con sus cuatro puertas
  ostWalls(B,I,[[W.x0,W.z0],[W.x1,W.z0],[W.x1,W.z1],[W.x0,W.z1],[W.x0,W.z0]],[{x:W.x0,z:A},{x:W.x1,z:A},{x:0,z:W.z1},{x:0,z:W.z0}]);
  for(let x=W.x0;x<=W.x1;x+=6){ostOcc(x,W.z0,6,6);ostOcc(x,W.z1,6,6);}for(let z=W.z0;z<=W.z1;z+=6){ostOcc(W.x0,z,6,6);ostOcc(W.x1,z,6,6);}
  // --- el foro: el Capitolio al norte, la basílica al oeste, la curia al este
  B.bx('pave',X(0),y+0.08,Z(-15),64,0.16,58);for(const s of[-1,1])for(let i=0;i<=12;i++)try{addColumn(X(s*31),y,Z(-42+i*4.5),0.34,5,0,'doric');}catch(e){}
  romanTemple({x:X(0),z:Z(-64),rot:0,W:24,L:36,pod:3.6,colD:1.1,colH:11,nW:6,deep:3,name:'Capitolio de Capua'});footprints.push({x:X(0),z:Z(-64),r:20});
  ostInsula(B,I,-48,-15,16,52,1,false,false);for(let i=0;i<11;i++)try{addColumn(X(-39.5),y,Z(-38+i*4.6),0.42,6.5,0,'corinthian');}catch(e){}   // la basílica
  romanTemple({x:X(44),z:Z(-30),rot:-Math.PI/2,W:10,L:14,pod:1.2,colD:0.5,colH:5,nW:4,deep:1,name:'Curia'});footprints.push({x:X(44),z:Z(-30),r:8});
  ostOcc(0,-15,66,60);ostOcc(0,-64,28,40);ostOcc(-48,-15,18,54);ostOcc(44,-30,16,12);
  // --- el teatro y, delante, el criptopórtico
  try{theatre({x:X(-125),z:Z(-80),R0:9,R1:28,H:12,rot:0,name:'Teatro de Capua'});}catch(e){CAP80.err='teatro: '+String(e.message||e).slice(0,80);}footprints.push({x:X(-125),z:Z(-80),r:29});ostOcc(-125,-80,62,48);
  ostPorticus(B,I,-140,-30,50,24,6,1);ostOcc(-140,-30,52,26);
  // --- las plazas Seplasia (perfumistas) y Albana
  for(const[cx,cz,w,d,perf]of[[82,62,46,30,true],[-82,62,40,30,false]]){B.bx('pave',X(cx),y+0.07,Z(cz),w,0.14,d);ostOcc(cx,cz,w+2,d+2);
    for(let i=0;i<(perf?6:4);i++){const sx=X(cx-w/2+5+i*(w-10)/((perf?6:4)-1)),sz=Z(cz-d/2+3);B.bx('wood',sx,y+0.9,sz,4,0.15,2);for(const dx of[-1.7,1.7])B.bx('wood',sx+dx,y+0.45,sz,0.15,0.9,1.8);B.bx('pla',sx,y+2.6,sz-0.9,4.4,0.12,1.1);for(const dx of[-1.9,1.9])B.bx('wood',sx+dx,y+1.3,sz-0.9,0.12,2.6,0.12);
      if(perf)for(let k=0;k<7;k++)B.cy(k%2?'mar':'brz',sx-1.5+k*0.5,y+1.15,sz+(k%2?0.3:-0.3),0.12,0.35);else for(let k=0;k<3;k++)B.bx('field',sx-1.2+k*1.2,y+1.2,sz,0.9,0.5,0.9);addBox(sx,sz,4,2,0);}
    for(let i=0;i<4;i++){const px=cx-w/2+6+i*(w-12)/3;ostInsula(B,I,px,cz+d/2+7,(w-6)/4-1,9,2,true,false);ostOcc(px,cz+d/2+7,(w-6)/4,10);}}
  // --- un taller de bronce: el horno, el yunque y las piezas
  {const lx=140,lz=112,gx=X(lx),gz=Z(lz);ostInsula(B,I,lx,lz-6,16,10,1,true,false);B.cy('brk',gx+5,y+1.2,gz+5,1.4,2.4);B.co('brk',gx+5,y+3,gz+5,1.4,1.2);B.cy('dark',gx+5,y+0.9,gz+6.3,0.6,0.9);B.bx('dark',gx,y+0.5,gz+5,0.8,1,0.8);B.bx('brz',gx,y+1.05,gz+5,1.2,0.12,0.5);
   for(let k=0;k<5;k++)B.cy('brz',gx-4+k*0.9,y+0.3,gz+7,0.35,0.6);addCirc(gx+5,gz+5,1.5);ostOcc(lx,lz,18,18);}
  // --- fuera de la muralla, al noroeste: el anfiteatro viejo y una escuela de gladiadores
  try{amphi(X(-320),Z(-110),0.08,40,31,11,'Anfiteatro viejo de Capua');}catch(e){CAP80.err='anfiteatro: '+String(e.message||e).slice(0,80);}footprints.push({x:X(-320),z:Z(-110),r:42});ostOcc(-320,-110,84,66);
  ostCourt(B,I,-310,-30,46,34,4.2,6,{gate:1});ostOcc(-310,-30,48,36);
  // --- tumbas a los lados de la Appia y el gran mausoleo de las Carceri Vecchie
  {const x=X(-420),z=Z(62),gy=terrainH(x,z);B.bx('tuf',x,gy+2,z,24,4,24);B.cy('tuf',x,gy+4+5.5,z,10.5,11);B.cy('brk',x,gy+15.2,z,10.8,0.6);B.cy('tuf',x,gy+18,z,6,5);B.co('tile',x,gy+21.5,z,6.4,2);addBox(x,z,24,24,0);footprints.push({x,z,r:13});ostOcc(-420,62,26,26);}
  for(let i=0;i<14;i++){const lx=-260-i*20-(i%2?6:0),lz=A+(i%2?13:-13);if(Math.abs(lx+420)<18)continue;ostTomb(B,I,lx,lz,i%3,i%2?-1:1);}
  for(let i=0;i<8;i++){const lx=270+i*22,lz=A+(i%2?13:-12);ostTomb(B,I,lx,lz,(i+1)%3,i%2?-1:1);}
  // --- el monte Tifata y el santuario de Diana Tifatina
  {const lx=410,lz=-400,gy=terrainH(X(lx),Z(lz));romanTemple({x:X(lx),z:Z(lz),rot:Math.PI*0.75,W:11,L:18,pod:2.2,colD:0.6,colH:6.5,nW:4,deep:2,name:'Templo de Diana Tifatina'});footprints.push({x:X(lx),z:Z(lz),r:11});
   const P=[];for(let k=0;k<20;k++){const t=k/19;P.push([lerp(ge[0]-160,lx-12,t)+Math.sin(t*9)*14,lerp(ge[1]-60,lz+16,t)]);}praRoad(B,I,P,3);}
  // --- los campos de la llanura, repartidos en centurias (caminos de tierra en cuadrícula) y algunas granjas
  for(let gx=-525;gx<=525;gx+=75)for(let gz=-525;gz<=525;gz+=75){for(const[dx,dz,len,rot]of[[37.5,0,75,Math.PI/2],[0,37.5,75,0]]){const mx=gx+dx,mz=gz+dz;
      if(mx>W.x0-40&&mx<W.x1+40&&mz>W.z0-40&&mz<W.z1+40)continue;if(Math.hypot(mx-420,mz+410)<200||!ostFree(mx,mz,6,6,1))continue;
      const n=10;for(let k=0;k<n;k++){const u=(k+0.5)/n-0.5,px=mx+(rot?u*len:0),pz=mz+(rot?0:u*len),py=Math.max(terrainH(X(px-(rot?len/n/2:0)),Z(pz-(rot?0:len/n/2))),terrainH(X(px+(rot?len/n/2:0)),Z(pz+(rot?0:len/n/2))));B.bx('dirt',X(px),py+0.02,Z(pz),rot?len/n+0.3:2.4,0.3,rot?2.4:len/n+0.3);}}
    if(rnd()<0.1){const fx=gx+20+rnd()*30,fz=gz+20+rnd()*30;if((fx<W.x0-50||fx>W.x1+50||fz<W.z0-50||fz>W.z1+50)&&ostFree(fx,fz,16,14,4)&&Math.hypot(fx-420,fz+410)>140&&ostRoadD(fx,fz)>12){ostDomus(B,I,fx,fz,15,13,false);ostOcc(fx,fz,16,14);}}}
  // --- las casas: manzanas apretadas de insulae y domus entre las calles
  for(let gx=W.x0+12;gx<=W.x1-12;gx+=15)for(let gz=W.z0+12;gz<=W.z1-12;gz+=14)for(const sc of[1,0.7]){const lx=gx+(rnd()-0.5)*2,lz=gz+(rnd()-0.5)*2,w=(11+rnd()*4)*sc,d=(10+rnd()*4)*sc;if(sc===1&&rnd()<0.06)break;
    if(lx-w/2<W.x0+5||lx+w/2>W.x1-5||lz-d/2<W.z0+5||lz+d/2>W.z1-5)continue;if(!ostFree(lx,lz,w,d,2))continue;
    let rd=1e9;for(const[a,b]of[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])rd=Math.min(rd,ostRoadD(lx+a*w/2,lz+b*d/2));if(rd<1.4)continue;
    if(PLACES.some(p=>Math.abs(p.x-X(lx))<w/2+3&&Math.abs(p.z-Z(lz))<d/2+3))continue;
    if(rnd()<0.38)ostDomus(B,I,lx,lz,w,d,rnd()<0.35);else ostInsula(B,I,lx,lz,w,d,rnd()<0.6?2:1,ostRoadD(lx,lz)<8,rnd()<0.25);ostOcc(lx,lz,w,d);CAP80.lots++;break;}
  B.flush();
  CAP80.ins=OST80.ins-c0.ins;CAP80.dom=OST80.dom-c0.dom;CAP80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;OST80.tombs=c0.tombs;
  cap80Steles(I);}

function cap80Steles(I){const dc='S. De Caro, Capua (Guide archeologiche Laterza)',jo='W. Johannowsky, Capua antica (1989)';
  capSt(I,'cap_escala','Capua en el año 80','CAPVA','Capua es la gran ciudad de la Campania, en medio de la llanura más fértil de Italia, y la Via Appia la cruza de lado a lado. Desde Julio César es la colonia Julia Feliz. Para que quepa en el juego, la ciudad y sus campos están acortados a un tercio, más o menos, y el monte Tifata está mucho más cerca. Lo que no verás porque aún no existe: el gran anfiteatro (se acabará en tiempos de Adriano), el arco de Adriano y el mitreo.',-330,52,I,R_(['Suetonio, César 20'],[dc,jo],['Distancias comprimidas.']));
  capSt(I,'cap_appia','La Via Appia','VIA APPIA','La reina de las calzadas llegó aquí en el 312 a.C.: Apio Claudio la hizo para unir Roma con Capua. Dentro de la ciudad es la calle principal, de puerta a puerta. Al este sigue hacia Benevento y Brindisi.',-215,44,I,R_(['Livio IX 29'],[dc]));
  capSt(I,'cap_foro','El foro','FORVM','La plaza de la ciudad, con pórticos, la basílica para los juicios y los negocios, y la curia, donde se reúnen los decuriones. Capua, que se pasó a Aníbal en el 216 a.C., perdió durante casi dos siglos el derecho a tener su propio gobierno; ahora vuelve a tenerlo, como colonia romana.',24,-6,I,R_(['Livio XXVI 16'],[dc],['Disposición del foro, aproximada.']));
  capSt(I,'cap_capitolio','El Capitolio','CAPITOLIVM','El templo de Júpiter, Juno y Minerva, como el de Roma. Lo dedicó el emperador Tiberio en persona en el año 26, en un viaje a Campania: fue lo último que hizo antes de retirarse a Capri. Tácito y Suetonio lo cuentan.',22,-48,I,R_(['Suetonio, Tiberio 40','Tácito, Anales IV 57'],[jo],['Forma del templo, aproximada: no se conserva.']));
  capSt(I,'cap_teatro','El teatro','THEATRVM','El teatro de Capua es antiguo y Augusto lo hizo reformar. Aquí son muy populares las atelanas, unas farsas con personajes fijos y máscaras: Maco el tonto, Papo el viejo, Bucón el fanfarrón y Doseno el jorobado. Nacieron en Atela, una ciudad muy cerca de aquí.',-98,-58,I,R_(['Livio VII 2, 12'],[dc]));
  capSt(I,'cap_cripto','El criptopórtico','CRYPTOPORTICVS','Un pórtico con una galería medio enterrada debajo, fresca en verano: se pasea por arriba y se guardan cosas abajo. Es de la época de Augusto.',-140,-12,I,R_([],[jo],['Ubicación aproximada.']));
  capSt(I,'cap_seplasia','La plaza Seplasia','SEPLASIA','La plaza de los perfumistas, famosa en toda Italia: aquí se venden ungüentos de rosa, de lirio y de nardo, en frascos de vidrio y de alabastro. Cicerón se burlaba de los magistrados de Capua que se paseaban por la Seplasia con aires de reyes, perfumados.',82,82,I,R_(['Cicerón, Contra Pisón 24','Cicerón, Sobre la ley agraria II 94'],[dc]));
  capSt(I,'cap_albana','La plaza Albana','ALBANA','La otra gran plaza de Capua. Cicerón las nombra juntas: la Seplasia y la Albana, donde se reúne la gente y se hacen los negocios.',-82,82,I,R_(['Cicerón, Sobre la ley agraria II 94'],[dc],['Ubicación desconocida: aquí, en la calle principal.']));
  capSt(I,'cap_bronce','El bronce de Campania','AES CAMPANVM','Los talleres de Capua hacen calderos, cazos y jarras de bronce que se venden por todo el Imperio: se han encontrado cazos con el sello de fabricantes de Capua desde Britania hasta Escandinavia. Plinio dice que el bronce de Campania es el mejor para los utensilios.',150,100,I,R_(['Plinio, Historia natural XXXIV 95'],[jo]));
  capSt(I,'cap_anfiteatro','El anfiteatro viejo','AMPHITHEATRVM','Uno de los primeros anfiteatros de Italia, de época republicana. Ya se queda pequeño: la ciudad construirá al lado uno enorme, el segundo de Italia después del de Roma, que acabará el emperador Adriano y dedicará Antonino Pío.',-282,-130,I,R_(['CIL X 3832'],[dc],['El anfiteatro viejo apenas se conoce: forma y tamaño aproximados.']));
  capSt(I,'cap_ludus','Las escuelas de gladiadores','LVDVS','Capua tenía varias escuelas de gladiadores. De la de Léntulo Batiato escaparon en el 73 a.C. unos setenta hombres, guiados por un tracio llamado Espartaco, y durante dos años muchos esclavos se unieron a ellos por toda Italia. Plutarco dice que Espartaco era más inteligente y más humano de lo que su suerte merecía.',-282,-36,I,R_(['Plutarco, Craso 8'],[dc],['La ubicación de la escuela es desconocida.']));
  capSt(I,'cap_carceri','El mausoleo de las Carceri Vecchie','SEPVLCRVM','Un mausoleo enorme, redondo sobre un basamento cuadrado, de la época de Augusto, junto a la Via Appia. No se sabe de quién era. La gente del lugar lo llamará siglos después «las cárceles viejas».',-398,40,I,R_([],[dc]));
  capSt(I,'cap_tifata','Diana Tifatina','DIANA TIFATINA','En el monte Tifata, sobre la llanura, hay un santuario muy antiguo de Diana. Sila, después de una victoria cerca de aquí en el 83 a.C., le regaló tierras y manantiales, y los límites se marcaron con piedras. Siglos después, sobre el templo se construirá la iglesia de Sant\'Angelo in Formis.',390,-380,I,R_(['Veleyo Patérculo II 25, 4'],[dc],['El monte real está a unos 4 km y es mucho más alto.']));
  capSt(I,'cap_campo','El campo de Capua','AGER CAMPANVS','La tierra más fértil de Italia: Plinio dice que se siembra todo el año, dos veces escanda y una vez mijo. Julio César la repartió en lotes iguales, en cuadrados de unos 700 metros, entre veinte mil ciudadanos pobres que tuvieran tres hijos o más. Esos caminos rectos son las líneas del reparto.',-300,250,I,R_(['Plinio, Historia natural XVIII 111','Suetonio, César 20, 3'],[jo],['Cuadrados del reparto, acortados.']));
  capSt(I,'cap_tito','El año después del Vesubio','CAMPANIA','Muchos de los que escaparon de Pompeya y Herculano el año pasado viven ahora en Capua, en Neápolis y en otras ciudades. El emperador Tito ha nombrado a dos senadores para reconstruir la Campania, y ha mandado usar para ello los bienes de los que murieron sin herederos.',-60,150,I,R_(['Suetonio, Tito 8, 3-4'],['S. Tuck, «The Tiber and Beyond»: migraciones tras el 79 (2019)']));}

// ---------------------------------------------------------------- cuatro personajes inventados
const CAP_NPC={
 bro:{at:['cap_bronce','cap_seplasia'],dx:-5,dz:4,ic:'🔨',name:'Marco, broncista',sub:'hace cazos y calderos',look:{short:true,noHimation:true,chiton:'#6a5a4a',hair:'#2b2018',beard:true},
  hi:'«Mira este cazo: lleva mi sello en el mango. Dentro de un año estará en una cocina de Britania o de Germania».',
  t:[['¿Por qué es tan bueno el bronce de Capua?','Por la mezcla y por la mano: un poco de estaño, el cobre bien limpio y años de oficio. Plinio dice que el de Campania es el mejor para cazos y calderos.'],
     ['¿Y el sello?','Para que se sepa quién lo hizo. Un vecino, Cipio Polibio, tiene cazos con su nombre en media Italia. Si el cazo sale bueno, el nombre vende el siguiente.']],src:'Plinio, Historia natural XXXIV 95; sellos de broncistas campanos (Cipius Polybius). Nombre inventado.'},
 ref:{at:['cap_tito','cap_albana'],dx:5,dz:3,ic:'🧺',name:'Julia Félix, vecina nueva',sub:'llegó de la costa el año pasado',look:{female:true,chiton:'#d8ccb4',himation:'#6a5a4a',hair:'#3b2a1e'},
  hi:'«Vivíamos junto al mar, bajo el monte. Ahora tenemos una habitación en Capua y un trabajo en un taller de tintes. Empezamos de nuevo».',
  t:[['¿Cómo llegaste aquí?','A pie, con lo que pudimos llevar, por la calzada. En Capua había parientes de mi marido. Muchos fueron a Neápolis; otros, más lejos.'],
     ['¿Os ayuda alguien?','El emperador ha mandado senadores para reconstruir lo que se pueda, y han repartido el dinero de las familias que no dejaron herederos. Y aquí la gente nos ha recibido bien.']],src:'Suetonio, Tito 8, 3-4; Tuck (2019). Nombre inventado.'},
 agr:{at:['cap_campo','cap_escala'],dx:-4,dz:-4,ic:'🌾',name:'Gayo, colono',sub:'nieto de un veterano de César',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#5b4532'},
  hi:'«Mi abuelo sirvió con César, y César le dio este lote. Diez yugadas de la mejor tierra del mundo».',
  t:[['¿Por qué esta tierra es tan buena?','Por la ceniza de los volcanes de hace miles de años y por el agua: aquí se siembra todo el año. Escanda dos veces y mijo una, dice Plinio. En Roma no lo creen.'],
     ['¿Todos los lotes son iguales?','Sí: los agrimensores lo midieron todo con sus instrumentos, en cuadrados con caminos rectos. Por eso los caminos del campo se cruzan siempre en ángulo recto.']],src:'Plinio, Historia natural XVIII 111; Suetonio, César 20. Nombre inventado.'},
 act:{at:['cap_teatro','cap_cripto'],dx:5,dz:5,ic:'🎭',name:'Novio, actor de atelanas',sub:'hace de Maco',look:{chiton:'#c9a46a',himation:'#8a3a2a',hair:'#3b2a1e'},
  hi:'«¡Soy Maco, el más tonto de Campania! Esta noche me caso con una vieja creyendo que es una princesa. Ven al teatro».',
  t:[['¿Qué es una atelana?','Una farsa corta, con máscaras y personajes que todos conocen: Maco el bobo, Papo el viejo verde, Bucón el bocazas y Doseno el listo. Nació en Atela, aquí al lado, y en Roma gusta tanto que la representan los jóvenes de buena familia.'],
     ['¿Hay texto escrito?','Antes se improvisaba. Luego unos poetas, como Pomponio y Novio, el de mi nombre, escribieron atelanas con argumento. Pero lo mejor sigue siendo lo que se nos ocurre en escena.']],src:'Livio VII 2, 12. Nombre inventado.'}};
const CAP_P={};
QJ.h.cap=function(arg){const D=CAP_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['cap80',()=>{if(!CAP80.on||!qjRO()||HJ_OFF)return;for(const k in CAP_NPC){const D=CAP_NPC[k];if(CAP_P[k])continue;CAP_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:cap:'+k,D.name,D.sub);if(CAP_P[k])CAP80.npc++;}}]);

function cap80Report(){if(!CAP80.on)return 'Capua del 80: apagada (?cap80=0)';if(MODE!=='roma')return 'Capua del 80: solo en el modo Roma';
  return 'Capua del 80: '+(CAP80.built?'construida':'sin construir')+' · '+CAP80.lots+' casas ('+CAP80.ins+' insulae y edificios, '+CAP80.dom+' domus) · '+CAP80.steles+' estelas · '+CAP80.npc+'/4 personajes · '+CAP80.mesh+' mallas'+(CAP80.err?' · error: '+CAP80.err:'');}
