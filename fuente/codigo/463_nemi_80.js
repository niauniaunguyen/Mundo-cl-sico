// ============================================================ EL SANTUARIO DE DIANA EN NEMI, AÑO 80 d.C. (20/12)  ·  ?nem80=0 vuelve al Nemi anterior
// Había dos templos de Diana en sitios distintos (el de 093 junto a la orilla norte y el de 315/317 al suroeste, con una muralla inventada) y
// ningún santuario. Ahora: la gran terraza de la orilla norte, apoyada al fondo en un muro con nichos enormes y cerrada por pórticos, el templo de
// Diana orientado al lago, el pequeño teatro, las termas y las hospederías de los peregrinos, los puestos de exvotos de barro, la boca del
// emisario (el túnel que regula el lago) y el camino que baja desde Aricia y la Via Appia. Los barcos de Calígula ya están en el fondo.
// Licencias: el santuario y el lago, acortados; la villa de César, cuyo sitio no se conoce, se recuerda con una estela.
// Fuentes: Estrabón V 3, 12; Ovidio, Fastos III 263-276 y Metamorfosis XV 487-551; Virgilio, Eneida VII 761-782; Estacio, Silvas III 1, 52-60;
//   Suetonio, César 46 y Calígula 35; Catón, Orígenes, frag. 58 (en Prisciano); F. Coarelli, I santuari del Lazio in età repubblicana (1987);
//   G. Ghini y F. Diosono, Il santuario di Diana a Nemi (2012); G. Ucelli, Le navi di Nemi (1950).
const NEM80={on:!/[?&]nem80=0/.test(location.search),built:false,steles:0,npc:0,mesh:0,err:null,I:null};
const NEM_T={x:-35,z:-223.5,hx:85,hz:38.5,y:4};   // la terraza del santuario (centro, medio ancho, medio fondo, altura)
function nemShape(lx,lz,h){if(Math.max(Math.abs(lx),Math.abs(lz))>600)return h;let hh=h;
  {const d=tibRR(lx,lz,NEM_T.x,-292,NEM_T.hx+4,30,3);if(d<14)hh=Math.max(hh,d<0?17:17-(17-h)*tibSS(d/14));}   // la ladera detrás del muro de los nichos
  {const d=tibRR(lx,lz,NEM_T.x,NEM_T.z,NEM_T.hx,NEM_T.hz,3);if(d<0)hh=NEM_T.y;else if(d<3)hh=lerp(NEM_T.y,hh,tibSS(d/3));}   // la terraza
  return hh;}
if(NEM80.on){const f=sqm0;SQM['nemi']=function(k,x,z,h){if(k==='nemi'&&MODE==='roma'){const I=NEM80.I||(NEM80.I=ISLANDS.find(i=>i.id==='nemi'));if(I){if(!I._nemPads&&I.pads){I._nemPads=1;const T=NEM_T;for(let px=T.x-T.hx+16;px<=T.x+T.hx-16+0.1;px+=23)for(const pz of[T.z-T.hz+16,T.z,T.z+T.hz-16])I.pads.push({x:I.x+px,z:I.z+pz,r:16,h:T.y,bw:1});}   // solares que protegen la terraza del suavizado del relieve (185)
   h=nemShape(x-I.x,z-I.z,h);}}return f(k,x,z,h);};}
if(NEM80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.nemi){const o=SIMPLE_RO.nemi;o.rtemple=null;o.site=[-35,-223,20];o.houses=-1;}   // el templo lo pone 463 (y se apaga el de 317)

var SQ_PATH_FIX=function(I,path,hs){if(!NEM80.on||I.id!=='nemi'||MODE!=='roma')return;const T=NEM_T;path.forEach((p,i)=>{const lx=p[0]-I.x,lz=p[1]-I.z;if(tibRR(lx,lz,T.x,T.z,T.hx,T.hz,3)<14)hs[i]=T.y;else if(tibRR(lx,lz,T.x,-292,T.hx+4,30,3)<0)hs[i]=Math.max(hs[i],17);});};
function nem80Foot(I){const T=NEM_T;for(let x=T.x-T.hx+12;x<=T.x+T.hx-12+0.1;x+=16)for(let z=T.z-T.hz+12;z<=T.z+T.hz-12+0.1;z+=15.5)footprints.push({x:I.x+x,z:I.z+z,r:10});}   // que el bosque no crezca en la terraza (círculos enteros dentro: los solares también allanan el suelo a su punto más bajo)
function nemSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);NEM80.steles++;}catch(e){NEM80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function nem80(I){if(!NEM80.on||NEM80.built||!I||I.id!=='nemi'||MODE!=='roma')return;NEM80.built=true;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,T=NEM_T,y=T.y,x0=T.x-T.hx,x1=T.x+T.hx,z0=T.z-T.hz,z1=T.z+T.hz;const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh};
  // --- el camino de Aricia (el clivus Virbii) y el que sube al borde del cráter hacia Roma
  praRoad(B,I,[[-260,180],[-215,90],[-205,0],[-185,-120],[-150,-200],[x0-2,-205]],5);
  {let g=null;try{g=edgeSlots('nemi').atenas;}catch(e){}if(g){const gx=g.x-I.x,gz=g.z-I.z;if(Math.abs(gx)<700&&Math.abs(gz)<700)praRoad(B,I,[[x0+20,z0-30],[gx*0.5-60,gz*0.6],[gx,gz]],4);}}
  // --- la terraza: suelo, frente al lago y el gran muro del fondo con nichos semicirculares
  B.bx('pave',X(T.x),y+0.06,Z(T.z),T.hx*2,0.12,T.hz*2);
  {const n=Math.ceil((x1-x0)/6);for(let k=0;k<n;k++){const ax=x0+(x1-x0)*k/n,bx=x0+(x1-x0)*(k+1)/n,mx=(ax+bx)/2,lo=Math.min(terrainH(X(mx),Z(z1+6)),y)-1.5;if(Math.abs(mx-T.x)<7)continue;B.bx('tuf',X(mx),(lo+y+1)/2,Z(z1+1),2.4,y+1-lo,bx-ax+0.1);addSeg(X(ax),Z(z1+1),X(bx),Z(z1+1),1.2);}
   praStairs(B,I,[T.x,z1+10],[T.x,z1],12);}   // el frente hacia el lago, con la escalinata central
  {const top=17.4,wz=z0-1.5,n=20,L=(x1-x0)/n;B.bx('tuf',X(T.x),(top+y-1)/2,Z(wz-1.5),x1-x0+6,top-y+1,5);addSeg(X(x0),Z(wz),X(x1),Z(wz),1);
   for(let k=0;k<n;k++){const cx=x0+L*(k+0.5);B.cy('dark',X(cx),y+3.3,Z(wz+0.05),2.1,6.6);B.cy('tuf',X(cx),y+0.4,Z(wz+0.9),2.3,0.8);if(k%3===1){B.bx('mar',X(cx),y+1.3,Z(wz+0.9),1.2,1.4,1.2);B.cy('pla',X(cx),y+3,Z(wz+0.9),0.35,2);}}}   // los nichos, con estatuas y ofrendas
  for(const s of[-1,1]){const xs=s<0?x0:x1;B.bx('tuf',X(xs+s*1.2),(y+12)/2,Z(T.z-4),2.4,12-y+6,T.hz*2-8);addSeg(X(xs+s*1.2),Z(z0),X(xs+s*1.2),Z(z1-10),1.2);}   // los muros de los lados
  praPor(B,I,x0+2,z0+2,x1-2,z0+2,0,1,y,true);praPor(B,I,x1-2,z0+2,x1-2,z1-12,-1,0,y,false);   // pórticos dóricos al fondo y al este (de peperino estucado)
  // --- el templo de Diana, orientado al lago
  romanTemple({x:X(-40),z:Z(-222),rot:0,W:16,L:30,pod:3,colD:0.9,colH:9,nW:4,deep:2,name:'Templo de Diana Nemorense'});footprints.push({x:X(-40),z:Z(-222),r:17});
  {const ax=X(-40),az=Z(-201);B.bx('mar',ax,y+0.8,az,4.4,1.6,2.4);B.bx('pla',ax,y+1.7,az,4.8,0.2,2.8);}   // el altar
  ostOcc(-40,-222,20,34);
  // --- el pequeño teatro, al este de la terraza
  try{theatre({x:X(25),z:Z(-232),R0:4.5,R1:14,H:5,rot:0,name:'Teatro del santuario de Diana',noPlays:true});}catch(e){NEM80.err='teatro: '+String(e.message||e).slice(0,80);}footprints.push({x:X(25),z:Z(-232),r:15});ostOcc(25,-230,32,26);
  // --- termas y hospederías de los peregrinos al oeste; puestos de exvotos junto a la entrada
  ostInsula(B,I,-102,-238,22,18,1,false,true);{const gy=y;B.bx('wat',X(-102),gy+0.25,Z(-238),8,0.1,6);B.cy('brk',X(-108),gy+6,Z(-244),0.5,4);}ostOcc(-102,-238,24,20);
  for(let i=0;i<3;i++){ostInsula(B,I,-104,-214+i*12,18,9,2,true,false);ostOcc(-104,-214+i*12,20,10);}
  for(let i=0;i<4;i++){const lx=-76+i*7,lz=-194,gx=X(lx),gz=Z(lz);B.bx('wood',gx,y+0.9,gz,4.6,0.15,2.2);for(const dx of[-1.8,1.8])for(const dz of[-0.9,0.9])B.bx('wood',gx+dx,y+0.45,gz+dz,0.15,0.9,0.15);
    for(let k=0;k<6;k++)B.bx(k%2?'brk':'tuf',gx-1.6+k*0.64,y+1.15,gz+(k%3-1)*0.5,0.35,0.35+0.1*(k%3),0.3);B.bx('pla',gx,y+2.6,gz-1.1,5,0.12,1.2);for(const dx of[-2.2,2.2])B.bx('wood',gx+dx,y+1.3,gz-1.1,0.12,2.6,0.12);addBox(gx,gz,4.6,2.2,0);}
  ostOcc(-65,-194,30,6);
  // --- la boca del emisario, en la orilla suroeste
  {const lx=-150,lz=82,gx=X(lx),gz=Z(lz),gy=terrainH(gx,gz),ry=Math.atan2(-lx,-lz);B.bx('tuf',gx,gy+3,gz,8,7,5,ry);B.bx('dark',gx+Math.sin(ry)*2.55,gy+1.8,gz+Math.cos(ry)*2.55,2.2,2.8,0.12,ry);
   for(let k=1;k<=4;k++){const px=gx+Math.sin(ry)*(2.6+k*2.2),pz=gz+Math.cos(ry)*(2.6+k*2.2);B.bx('tuf',px,terrainH(px,pz)+0.2,pz,3.6,0.6,2.3,ry);B.bx('wat',px,terrainH(px,pz)+0.52,pz,1.4,0.05,2.3,ry);}addBox(gx,gz,8,5,ry);}
  // --- el embarcadero de los pescadores y sus barcas
  {const gx=X(70),gz=Z(-168),gy=0;B.bx('wood',gx,gy+0.5,gz,3,0.3,18);for(let k=0;k<5;k++)B.cy('wood',gx+1.3,gy-1,gz-8+k*4,0.16,3);for(let k=0;k<2;k++)ostBarge(B,gx+4+k*4,gz+4-k*3,-0.35,0.2*k);}
  B.flush();NEM80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;
  nem80Steles(I);}

function nem80Steles(I){const co='F. Coarelli, I santuari del Lazio in età repubblicana (1987)',gd='G. Ghini y F. Diosono, Il santuario di Diana a Nemi (2012)',es='Estrabón V 3, 12';
  nemSt(I,'nem_santuario','El bosque de Diana','NEMVS DIANAE','Este santuario lo compartían los pueblos latinos: Catón conservó la dedicatoria del bosque, hecha por Egerio Bebio de Túsculo en nombre de Túsculo, Aricia, Lanuvio, Laurento, Cora, Tíbur, Pometia y Ardea. Desde finales del siglo II a.C. es una gran terraza a orillas del lago, con pórticos, un muro de nichos al fondo y el templo en medio. Lo administra Aricia, la ciudad de la Via Appia.',-130,-196,I,R_(['Catón, Orígenes, frag. 58 (en Prisciano IV 21)',es],[co,gd],['La terraza real es mayor (unos 200 m de largo); aquí, acortada.']));
  nemSt(I,'nem_templo','El templo de Diana Nemorense','DIANA NEMORENSIS','Un templo sobre un podio de piedra volcánica, con su altar delante. Aquí Diana no es solo la cazadora: es la que ayuda a las mujeres en el parto y la que cura. La acompañan Egeria, la ninfa de la fuente, y Virbio, que según la leyenda fue Hipólito vuelto a la vida. En las monedas, su imagen aparece como tres diosas unidas, con un bosque detrás.',-62,-204,I,R_(['Ovidio, Fastos III 263-276','Virgilio, Eneida VII 761-782'],[co,gd],['Número de columnas y orientación, aproximados.']));
  nemSt(I,'nem_nichos','El muro de los nichos','NICHOS','El fondo de la terraza es un muro enorme que sujeta la ladera, con una fila de nichos semicirculares. En ellos hay estatuas y ofrendas de quienes se curaron o tuvieron un buen parto. Muchas dedicatorias son de libertos y de mujeres.',10,-252,I,R_([],[co,gd],['Número de nichos aproximado.']));
  nemSt(I,'nem_teatro','El teatro de Diana','THEATRVM','Un teatro pequeño, de comienzos de la época imperial, para las representaciones de las fiestas de la diosa. En un santuario del bosque, los espectáculos también son una ofrenda.',46,-214,I,R_([],[gd],['Medidas aproximadas.']));
  nemSt(I,'nem_termas','Termas y hospederías','BALNEVM','Los peregrinos se quedan varios días: hay baños, habitaciones y comedores. Muchos vienen enfermos a pedir la curación a Diana y a beber el agua de Egeria.',-84,-240,I,R_([],[gd,co]));
  nemSt(I,'nem_exvotos','Los exvotos de barro','DONARIA','En estos puestos se venden figuritas de barro cocido: la diosa, animales, y también pies, manos, ojos u orejas, para pedir o agradecer la curación de esa parte del cuerpo. En las excavaciones de 1885 se encontraron miles; muchos están hoy en el museo del castillo de Nottingham, en Inglaterra.',-60,-188,I,R_([],[gd,'Nottingham Castle Museum (excavaciones de Lord Savile, 1885)']));
  nemSt(I,'nem_caballos','Prohibido entrar a caballo','EQVI','En el bosque de Diana no pueden entrar caballos. Dicen que Virbio, el dios que se venera aquí, es Hipólito, el hijo de Teseo, que murió en un accidente con su carro y al que Diana devolvió la vida y escondió en este bosque. Por eso los caballos se quedan fuera.',-152,-178,I,R_(['Ovidio, Fastos III 265-266','Virgilio, Eneida VII 778-780']));
  nemSt(I,'nem_nemoralia','La fiesta de las antorchas','IDVS AVGVSTAE','En los idus de agosto, las mujeres que han visto cumplido lo que pidieron vienen desde Roma con una corona en la cabeza y antorchas encendidas. De noche, el lago se llena de luces. Estacio contará que ese día hasta los perros de caza llevan corona.',-10,-178,I,R_(['Ovidio, Fastos III 269-270','Estacio, Silvas III 1, 52-60']));
  nemSt(I,'nem_emisario','El emisario','EMISSARIVM','El lago no tiene río de salida: hace siglos (quizá en el siglo V a.C.) se excavó a mano un túnel de más de un kilómetro y medio bajo el monte, que lleva el agua sobrante al valle de Aricia y riega sus huertos. Así el nivel del lago no sube nunca.',-138,96,I,R_([],[co,'G. Ucelli, Le navi di Nemi (1950)'],['Fecha discutida.']));
  nemSt(I,'nem_naves','Los barcos de Calígula','NAVES','Ahí, en el fondo, descansan dos barcos de más de setenta metros que mandó hacer Calígula: palacios flotantes con suelos de mármol y mosaico. Se hundieron poco después de su muerte. En el siglo XX se vaciará el lago por el emisario para sacarlos, y se quemarán en un incendio en 1944.',62,-178,I,R_(['Suetonio, Calígula 37'],['G. Ucelli, Le navi di Nemi (1950)'],['No se ven: están bajo el agua.']));
  nemSt(I,'nem_cesar','La villa de César','VILLA','Suetonio cuenta que Julio César se hizo construir una villa junto a este lago, muy cara, y que cuando estuvo terminada la mandó derribar entera porque no le gustaba del todo. No se sabe dónde estaba.',192,46,I,R_(['Suetonio, César 46'],[],['Lugar desconocido: solo una estela.']));
  nemSt(I,'nem_pesca','El lago y su pesca','LACVS NEMORENSIS','Los poetas llaman a este lago «el espejo de Diana», porque es redondo y muy quieto, en el fondo de un antiguo volcán. Los pescadores de Aricia sacan tencas y anguilas con barcas pequeñas.',84,-188,I,R_(['Servio, Comentario a la Eneida VII 515'],[co]));}

// ---------------------------------------------------------------- cuatro personajes inventados
const NEM_NPC={
 mat:{at:['nem_nemoralia','nem_templo'],dx:5,dz:3,ic:'🕯️',name:'Rufina, una madre de Aricia',sub:'trae una tablilla de agradecimiento',look:{female:true,chiton:'#e9dfcc',himation:'#6a7a8a',veil:true,hair:'#4b3526'},
  hi:'«Pedí a Diana un buen parto y me lo dio: mi hija tiene tres meses. Vengo a colgar la tablilla que le prometí».',
  t:[['¿Qué es la fiesta de las antorchas?','En los idus de agosto. Las mujeres subimos con corona y antorchas encendidas, y el bosque y el lago se llenan de luces. Ovidio lo cuenta: «muchas veces, cumplido su deseo, la mujer trae antorchas desde Roma».'],
     ['¿Por qué Diana, si es cazadora?','Porque es también Lucina, la que trae a la luz. Una diosa que vive sola en el bosque y protege a las madres: así es aquí.']],src:'Ovidio, Fastos III 269-270. Nombre inventado.'},
 fig:{at:['nem_exvotos','nem_nichos'],dx:-4,dz:4,ic:'🏺',name:'Cayo, alfarero de exvotos',sub:'vende figuritas de barro',look:{short:true,noHimation:true,chiton:'#9a7a5a',hair:'#3b2a1e',beard:true},
  hi:'«¿Te duele un pie? Llévale a Diana un pie de barro. ¿Los ojos? Tengo ojos. Tengo de todo, menos caballos».',
  t:[['¿Funcionan?','Los nichos están llenos de agradecimientos, así que algo harán. Yo hago la figura; la diosa hace el resto.'],
     ['¿Por qué no hay caballos?','Porque los caballos no pueden entrar en el bosque: Virbio, el dios de aquí, es Hipólito, el que murió por culpa de sus caballos y Diana devolvió a la vida.']],src:'Ovidio, Fastos III 265-266; Ghini y Diosono, Il santuario di Diana a Nemi. Nombre inventado.'},
 pes:{at:['nem_pesca','nem_naves'],dx:4,dz:-4,ic:'🐟',name:'Ninfidio, pescador',sub:'repara las redes en el embarcadero',look:{short:true,noHimation:true,chiton:'#7a6a5a',hair:'#5b4532'},
  hi:'«Aquí no se echa la red en cualquier sitio: en el centro del lago se enganchan en los barcos de Calígula».',
  t:[['¿Es verdad que hay barcos en el fondo?','Dos, grandes como templos. Mi padre los vio flotar: tenían baños, mármoles y tejas de bronce dorado. Cuando murió el emperador nadie los quiso, y se fueron al fondo.'],
     ['¿El lago nunca crece?','No, gracias al emisario: el túnel que se lleva el agua sobrante al valle de Aricia. Lo hicieron hace tanto que nadie se acuerda de quién.']],src:'Suetonio, Calígula 37; Ucelli, Le navi di Nemi. Nombre inventado.'},
 cab:{at:['nem_caballos','nem_santuario'],dx:-5,dz:-3,ic:'🐴',name:'Áulo, mozo de cuadra',sub:'guarda los caballos de los visitantes',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#2b2018'},
  hi:'«Deja aquí tu caballo, que al bosque de Diana no entra ni uno. Yo te lo cuido por un as».',
  t:[['¿Por qué no pueden entrar?','Por Hipólito. Virgilio lo cuenta: Diana lo escondió aquí con otro nombre, Virbio, y desde entonces los caballos se quedan fuera del templo y del bosque.'],
     ['¿De dónde viene la gente?','De Roma, por la Via Appia hasta Aricia, y luego bajan por esta cuesta. En agosto no cabe un alma.']],src:'Virgilio, Eneida VII 778-780. Nombre inventado.'}};
const NEM_P={};
QJ.h.nem=function(arg){const D=NEM_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['nem80',()=>{if(!NEM80.on||!qjRO()||HJ_OFF)return;for(const k in NEM_NPC){const D=NEM_NPC[k];if(NEM_P[k])continue;NEM_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:nem:'+k,D.name,D.sub);if(NEM_P[k])NEM80.npc++;}}]);

function nem80Report(){if(!NEM80.on)return 'Nemi del 80: apagado (?nem80=0)';if(MODE!=='roma')return 'Nemi del 80: solo en el modo Roma';
  return 'Nemi del 80: '+(NEM80.built?'construido':'sin construir')+' · '+NEM80.steles+' estelas · '+NEM80.npc+'/4 personajes · '+NEM80.mesh+' mallas'+(NEM80.err?' · error: '+NEM80.err:'');}
