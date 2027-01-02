// ============================================================ EL RUBICÓN EN EL AÑO 80 d.C. (21/12)  ·  ?rub80=0 vuelve al mapa anterior
// El Rubicón es un destino de naturaleza (093): el bosque de ribera (123), la fauna (124), los oficios (132), el río recto, la
// «Patria» de Lucano y la escena de César; encima (317) otro río y una pasarela de tablas. Se conservan el bosque, la fauna, los
// oficios, la náyade y la escena, y se rehace el resto:
//  · la llanura entre Ariminum y Caesena, con el río pequeño y rojizo que serpentea hacia el mar;
//  · la Vía Emilia, recta como una regla, con sus miliarios y un puente de piedra de tres arcos;
//  · junto al puente, una posta de caballos del correo imperial, una taberna, unas casas y tumbas;
//  · los campos repartidos en cuadrícula (los de Caesena se conservan todavía hoy), con trigo, viñas y granjas;
//  · el camino de Ravena hacia el norte.
// En el año 80 el Rubicón ya no es frontera: la Galia Cisalpina se unió a Italia en el 42 a.C.
// Licencias: las distancias, reducidas; el puente sigue el de Savignano, que se suele fechar en época de Augusto; el sitio del paso
//   de César no se conoce.
// Fuentes: Suetonio, César 31-33; Plutarco, César 32; Apiano, Guerras civiles II 35; Lucano I 183-235; César, Guerra civil I 7-8;
//   Plinio III 115 y XIV 67; Estrabón V 1, 11; Dion Casio XLVIII 12.
const RUB80={on:!/[?&]rub80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null,pad:null};
const RUB_RIV=[[10,545],[30,420],[-10,300],[15,200],[0,106],[-15,0],[10,-120],[-10,-250],[-25,-400],[-20,-545]];
function rubZA(lx){return 106-0.038*lx;}   // la Vía Emilia, recta
const RUB_C={br:[-21,21],post:[55,70],quest:[30,15]};
const RUB_ROUTES={aemilia:[[-30,rubZA(-30)],[-524,126]],umbria:[[30,rubZA(30)],[524,86]],ravenna:[[-25,rubZA(-25)],[-60,0],[-80,-200],[-100,-400],[-113,-524]]};
function rubInit(){if(!RUB80.I)RUB80.I=ISLANDS.find(i=>i.id==='rubico');return RUB80.I;}
function rubRivD(lx,lz){let m=1e9;for(let i=0;i<RUB_RIV.length-1;i++)m=Math.min(m,ostSegD(lx,lz,RUB_RIV[i],RUB_RIV[i+1]));return m;}
// las cabezas del puente, a la altura del tablero (el llano, más 4 m)
if(RUB80.on){const f=sqm0;SQM['rubico']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='rubico'||MODE!=='roma')return r;const I=rubInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z;if(Math.abs(lx)>75||Math.abs(lz-106)>50)return r;
  if(RUB80.pad===null)RUB80.pad=f(k,I.x-45,I.z+rubZA(-45),h)+4;const y=RUB80.pad;let v=r;
  for(const ex of RUB_C.br){const cx=ex+Math.sign(ex)*5,d=tibRR(lx,lz,cx,rubZA(cx),5,4,2);if(d<30)v=lerp(y,v,tibSS(Math.max(0,d)/30));}
  return v;};}
if(RUB80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.rubico){const o=SIMPLE_RO.rubico;
  o.steles=[];o.houses=1;o.spread=4;o.tx=-200;o.tz=-260;o.tr=20;
  // el «extra» de 093 hacía un río recto: se calla eso y se deja el bosque de ribera
  const ex=o.extra;o.extra=function(I){if(MODE!=='roma'||!I||I.id!=='rubico')return ex?ex.apply(this,arguments):undefined;
    const R=[],rs=(x,z,w,d)=>R.push({x:I.x+x,z:I.z+z,w,d,a:0,reserve:true,noFlat:true});
    rs(90,100,190,90);rs(RUB_C.quest[0],RUB_C.quest[1],30,30);
    for(const q of Object.values(RUB_ROUTES))for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<L;t+=8)rs(lerp(a[0],b[0],t/L),lerp(a[1],b[1],t/L),14,14);}
    for(let i=0;i<RUB_RIV.length-1;i++){const a=RUB_RIV[i],b=RUB_RIV[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<L;t+=8)rs(lerp(a[0],b[0],t/L),lerp(a[1],b[1],t/L),16,16);}
    // los campos: el bosque queda en la ribera y en unas manchas
    for(let x=-490;x<490;x+=70)for(let z=-244;z<420;z+=70)if(Math.abs(x+35)>60&&fbm(x*0.01+3,z*0.01+5)>0.42)rs(x+35,z+35,70,70);
    const s2=addRiver;addRiver=()=>null;const n0=footprints.length;footprints.push(...R);
    try{if(ex)ex.apply(this,arguments);}finally{addRiver=s2;footprints.splice(n0,R.length);}
    try{rub80(I);}catch(e){RUB80.err='mapa: '+String(e.message||e).slice(0,80);}};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!RUB80.on||!I||I.id!=='rubico'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in RUB_ROUTES){const q=RUB_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
if(RUB80.on&&typeof MF!=='undefined'&&MF.rubico)MF.rubico.build=function(){};
Object.assign(OSTC,{field:OSTC.field||'#b9a865',grn:OSTC.grn||'#7d8f4a',vine:OSTC.vine||'#56703a',pop:OSTC.pop||'#5d7a3c',reed:OSTC.reed||'#9a9a5a',bark:OSTC.bark||'#5a4632',
  straw:OSTC.straw||'#d8c27a',trav:OSTC.trav||'#e3dccb',hay:'#c8b46a'});

function rubSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);RUB80.steles++;}catch(e){RUB80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
function rubLane(B,I,a,b){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/6),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,ry=Math.atan2(ux,uz);
  for(let k=0;k<n;k++){const lx=a[0]+ux*(k+0.5)*L/n,lz=a[1]+uz*(k+0.5)*L/n;if(ostRoadD(lx,lz)<4||rubRivD(lx,lz)<16||!ostFree(lx,lz,1,1,0.5))continue;
    B.bx('pave',I.x+lx,terrainH(I.x+lx,I.z+lz)+0.04,I.z+lz,2.2,0.1,L/n+0.1,ry);}
  OST80.roads.push({p:[a,b],w:2.2});}

function rub80(I){if(!RUB80.on||RUB80.built||!I||I.id!=='rubico'||MODE!=='roma')return;RUB80.built=true;RUB80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,G=(lx,lz)=>terrainH(X(lx),Z(lz)),C=RUB_C;const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh,tombs:OST80.tombs};
  let seed=478080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={aemilia:[-524,126],umbria:[524,86],ravenna:[-113,-524]};try{const E=edgeSlots('rubico');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  if(I.arrive)ostOcc(I.arrive.x-I.x,I.arrive.z-I.z,30,30);ostOcc(C.quest[0],C.quest[1],24,24);
  // --- el río, pequeño y de agua rojiza (por la arcilla: de ahí, quizá, su nombre)
  let riv=null;try{riv=addRiver(RUB_RIV.map(p=>[X(p[0]),Z(p[1])]),9,{dep:1.4,name:'El Rubicón',color:'#7f6c52'});}catch(e){RUB80.err='río: '+String(e.message||e).slice(0,80);}
  for(let i=0;i<RUB_RIV.length-1;i++){const a=RUB_RIV[i],b=RUB_RIV[i+1];ostOcc((a[0]+b[0])/2,(a[1]+b[1])/2,Math.abs(a[0]-b[0])+18,Math.abs(a[1]-b[1]));}
  // --- el puente de la Emilia: tres arcos de piedra
  {const[a,b]=C.br,y=RUB80.pad!==null?RUB80.pad:G(a-10,rubZA(a-10))+4,L=b-a;try{ascBridge(B,I,[a,rubZA(a)],[b,rubZA(b)],y,[[L/2-11,3.4],[L/2,4.2],[L/2+11,3.4]],7.5);}catch(e){RUB80.err='puente: '+String(e.message||e).slice(0,80);}
   ostOcc(0,rubZA(0),L+10,12);}
  // --- la Vía Emilia, los caminos de Ravena y de la llegada
  praRoad(B,I,[[C.br[0],rubZA(C.br[0])],[S.aemilia[0],S.aemilia[1]]],6.5);praRoad(B,I,[[C.br[1],rubZA(C.br[1])],[S.umbria[0],S.umbria[1]]],6.5);
  praRoad(B,I,RUB_ROUTES.ravenna.slice(0,-1).concat([S.ravenna]),4);
  if(I.arrive){const ax=I.arrive.x-I.x,az=I.arrive.z-I.z;praRoad(B,I,[[ax,az+12],[ax,rubZA(ax)-4]],4);}
  for(const lx of[-200,250])try{natMile(X(lx),Z(rubZA(lx)-6));}catch(e){}
  // --- la posta del correo: patio con establo, caballos y un carro; la taberna y unas casas
  {const[px,pz]=C.post;try{ostCourt(B,I,px,pz,26,20,4.5,5,{gate:1,col:'pla'});}catch(e){RUB80.err='posta: '+String(e.message||e).slice(0,80);}ostOcc(px,pz,28,22);
   for(let i=0;i<3;i++)try{horse(X(px-6+i*5),Z(pz+3),Math.PI/2);}catch(e){}
   for(let k=0;k<5;k++)B.bx('hay',X(px+9),G(px+9,pz+2)+0.4+k*0.5,Z(pz+2),2.4,0.5,1.6,0.1*k);
   {const cx=px-16,cz=pz+18,y=G(cx,cz);B.bx('wood',X(cx),y+1,Z(cz),2,0.3,3.6);for(const s of[-1,1])B.cy('wood',X(cx+s*1.15),y+0.6,Z(cz),0.6,0.12);addBox(X(cx),Z(cz),2.4,3.6,0);}}
  for(const[lx,lz,w,d,sh]of[[92,76,10,9,true],[110,78,9,8,true],[72,134,10,9,true],[96,136,9,8,false],[122,134,8,8,false]])if(ostFree(lx,lz,w,d,1)){ostInsula(B,I,lx,lz,w,d,1,sh,false);ostOcc(lx,lz,w,d);RUB80.lots++;}
  // --- tumbas a los dos lados de la Emilia, pasado el pueblo
  for(let i=0;i<4;i++)for(const s of[-1,1])ostTomb(B,I,150+i*15,rubZA(150+i*15)+s*12,(i+(s>0?0:1))%3,s>0?-1:1);
  // --- las lindes de los campos en cuadrícula (paralelas a la Emilia y cada 70 m), con trigo, viñas y granjas
  for(let z=-244;z<=456;z+=70)if(Math.abs(z-106)>20)rubLane(B,I,[-500,z],[500,z]);
  for(let x=-490;x<=490;x+=70)rubLane(B,I,[x,-300],[x,460]);
  for(let cx=-490;cx<490;cx+=70)for(let cz=-244;cz<456;cz+=70){if(Math.abs(cx+35)<60)continue;const n=fbm(cx*0.01+3,cz*0.01+5);if(n<=0.42)continue;const kind=rnd();
    for(let px=cx+4;px<cx+66;px+=8)for(let pz=cz+4;pz<cz+66;pz+=8){const lx=px+4,lz=pz+4;if(!ostFree(lx,lz,8,8,0)||ostRoadD(lx,lz)<5||rubRivD(lx,lz)<16)continue;
      const y=G(lx,lz);if(kind<0.55)B.bx(kind<0.35?'field':'grn',X(lx),y+0.08,Z(lz),7.6,0.2,7.6);else for(let r=0;r<3;r++)B.bx('vine',X(lx-2.6+r*2.6),y+0.6,Z(lz),0.5,1.1,7.2);}
    if(rnd()<0.28){const lx=cx+56,lz=cz+14;if(ostFree(lx,lz,13,10,1)&&ostRoadD(lx,lz)>7&&rubRivD(lx,lz)>24){ostDomus(B,I,lx,lz,13,10,false);ostOcc(lx,lz,13,10);RUB80.lots++;
      const hx=lx-10,y=G(hx,lz);for(let k=0;k<3;k++)B.co('straw',X(hx),y+1.4+k*0.01,Z(lz+k*3-3),1.3,2.8);}}}
  // --- álamos y cañas en la ribera
  if(riv&&riv.pts)for(let i=0;i<riv.pts.length-1;i++){const a=riv.pts[i],b=riv.pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;
    for(let t=3;t<L;t+=9)for(const s of[-1,1]){const off=10+rnd()*3,x=a[0]+ux*t-uz*s*off,z=a[1]+uz*t+ux*s*off;if(!ostFree(x-I.x,z-I.z,2,2,1)||ostRoadD(x-I.x,z-I.z)<5)continue;const y=terrainH(x,z);
      if(rnd()<0.45){B.cy('bark',x,y+1.5,z,0.2,3);B.co('pop',x,y+7.5,z,1.3,10);addCirc(x,z,0.3);}else for(let k=0;k<5;k++)B.co('reed',x+(rnd()-0.5)*2,y+1.1,z+(rnd()-0.5)*2,0.12,2.2);}}
  // --- bueyes en un prado
  for(let i=0;i<5;i++){const lx=-200+(rnd()-0.5)*40,lz=-150+(rnd()-0.5)*40;try{const g=grp(X(lx),G(lx,lz),Z(lz),rnd()*TAU);oxGeo(g,i%2?'#c8b89a':'#8a6a4a');addCirc(X(lx),Z(lz),1.2);}catch(e){}}
  B.flush();
  RUB80.mesh=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;OST80.tombs=c0.tombs;
  rub80Steles(I);}

function rub80Steles(I){
  rubSt(I,'alea','La suerte está echada','ALEA IACTA EST','En enero del 49 a.C., Julio César llegó a este río con una legión. El Rubicón era la frontera de su provincia: cruzarlo con soldados era declarar la guerra a la República. Dicen que dudó largo rato y que al final dijo: «Echada está la suerte». Suetonio y Plutarco lo contarán dentro de unos años; según Plutarco, lo dijo en griego, con un verso del poeta Menandro.',-40,92,I,R_(['Suetonio, César 31-32','Plutarco, César 32'],[],['No se sabe en qué punto del río fue.']));
  rubSt(I,'rub_rio','Un río pequeño','RVBICO','Este riachuelo, entre Ariminum y Caesena, era la frontera entre la Galia Cisalpina y la Italia propiamente dicha. Plinio lo nombra así: «el río Rubicón, en otro tiempo la frontera de Italia». En verano casi no lleva agua. Nota de hoy: no se sabe con seguridad cuál de los ríos de la zona es; en 1933 se dio oficialmente ese nombre al Fiumicino, el de Savignano.',40,40,I,R_(['Plinio III 115','Suetonio, César 31-32'],[],['La identificación del río es dudosa.']));
  rubSt(I,'rub_nombre','El río rojo','RVBEVS','«Rubicón» se parece mucho a «rubeus», rojo. Quizá se llama así por el color del agua, teñida por la arcilla rojiza de las colinas de donde baja, sobre todo después de las lluvias.',-35,-60,I,R_([],[],['La explicación del nombre es probable, no segura.']));
  rubSt(I,'rub_frontera','Ya no es frontera','FINIS ITALIAE','Siete años después de que César lo cruzara, en el 42 a.C., la Galia Cisalpina dejó de ser provincia y pasó a ser Italia. Desde entonces el Rubicón es solo un río más, que se cruza sin pensarlo. Lo que sigue en pie es el recuerdo.',-30,124,I,R_(['Dion Casio XLVIII 12','Apiano, Guerras civiles V 3'],[]));
  rubSt(I,'rub_memorias','Lo que César no cuenta','COMMENTARII','César escribió unas memorias de la guerra civil. Curiosamente, no nombra el Rubicón: dice solo que habló a sus soldados y que marchó a Ariminum. La duda, la frase y el río los contarán otros. Uno de ellos, Asinio Polión, iba con César aquella noche, y de sus escritos sacará Plutarco la historia.',-60,60,I,R_(['César, Guerra civil I 7-8','Plutarco, César 32'],[]));
  rubSt(I,'rub_noche','La noche del paso','NOX','Para disimular, César pasó aquel día en Ravena viendo espectáculos y dio una cena. Al anochecer se escabulló con pocos acompañantes en un carro tirado por mulas de una panadería cercana; se perdieron y, ya cerca del amanecer, encontraron el camino con un guía y siguieron a pie por senderos estrechos hasta el río, donde lo esperaban sus soldados.',-50,140,I,R_(['Suetonio, César 31'],[]));
  rubSt(I,'rub_lucano','La Patria a orillas del río','LVCANVS','El poeta Lucano, sobrino de Séneca, escribió un poema sobre la guerra civil. En él cuenta que, al llegar al río, se le apareció a César una mujer enorme, triste, con el pelo blanco y una corona de torres: la Patria. «¿Adónde lleváis mis estandartes?», le preguntó. Lucano murió joven, hace quince años, por conspirar contra Nerón.',50,0,I,R_(['Lucano I 183-235','Tácito, Anales XV 70'],[]));
  rubSt(I,'rub_puente','El puente de la Emilia','PONS','La Vía Emilia cruza el río por un puente de piedra de tres arcos, con sillares de piedra clara. Por aquí pasan carros, rebaños, viajeros y los correos del emperador. Nota de hoy: el puente romano de Savignano se usó durante casi dos mil años; fue volado en 1944 y se rehízo con sus piedras.',24,122,I,R_([],['Comune di Savignano sul Rubicone, Ponte romano'],['El puente está simplificado.']));
  rubSt(I,'rub_emilia','La Vía Emilia','VIA AEMILIA','El cónsul Marco Emilio Lépido la trazó en el 187 a.C. de Ariminum a Placentia, recta como una regla durante cientos de kilómetros. Cada mil pasos hay un miliario. A los dos lados, los campos se repartieron en cuadrados tomando la calzada como eje.',-200,92,I,R_(['Livio XXXIX 2','Estrabón V 1, 11'],[]));
  rubSt(I,'rub_posta','La posta','MVTATIO','Augusto organizó un correo para el Estado: a lo largo de las calzadas hay postas donde los mensajeros cambian de caballo o de carro y siguen sin parar. Así, una carta del emperador llega de Roma al Po en pocos días. Para usar la posta hace falta un permiso sellado.',55,96,I,R_(['Suetonio, Augusto 49'],[],['La posta y su lugar son supuestos.']));
  rubSt(I,'rub_centuria','Los campos en cuadrícula','CENTVRIATIO','Los agrimensores dividieron esta llanura en grandes cuadrados de unos 710 metros de lado, con caminos y zanjas rectos, y repartieron los lotes a los colonos. Nota de hoy: alrededor de Cesena la cuadrícula se ve todavía en los mapas, en los caminos y en las lindes de los campos.',-200,150,I,R_(['Frontino, De limitibus'],['Centuriazione romana di Cesena'],['Aquí los cuadrados están reducidos a 70 m.']));
  rubSt(I,'rub_vino','El vino de Caesena','VINVM','Plinio cuenta que en estas tierras, junto a Caesena, se hacen vinos con fama. Las viñas se plantan en hileras entre los campos de trigo o trepando a los árboles, como se hace en el norte de Italia.',-260,40,I,R_(['Plinio XIV 67'],[]));}

// ---------------------------------------------------------------- cuatro personajes inventados (la Patria y el veterano ya estaban)
const RUB_NPC={
 pos:{at:['rub_posta'],dx:4,dz:3,ic:'🐎',name:'Hostilio, mozo de la posta',sub:'cuida los caballos del correo',look:{short:true,noHimation:true,chiton:'#8a6a4a',hair:'#3a2a1e'},
  hi:'«Si no traes un permiso sellado, aquí no hay caballo para ti, por muy deprisa que vayas».',
  t:[['¿Quién usa la posta?','Los mensajeros del emperador, los gobernadores que van a sus provincias, los oficiales. Llegan, enseñan el permiso, cambian de caballo y siguen. Los que viajan por su cuenta van a su paso y duermen en la taberna de enfrente.'],
     ['¿Cuántos caballos tienes?','Unos veinte, y mulas para los carros. Hay que tenerlos siempre descansados y herrados con sus hiposandalias, unas herraduras de hierro que se atan. Los vecinos se quejan, porque a veces el Estado les obliga a prestar sus animales.']],src:'Suetonio, Augusto 49. Nombre inventado.'},
 vin:{at:['rub_vino'],dx:-4,dz:3,ic:'🍇',name:'Fadia, viñadora',sub:'cuida sus viñas junto a la Emilia',look:{female:true,chiton:'#8a5a6a',himation:'#6a5a44',hair:'#2a1e14',veil:true},
  hi:'«Ya pasó la vendimia: ahora toca podar. Las viñas, si no se podan, dan mucha hoja y poca uva».',
  t:[['¿Cómo se hace el vino?','Se pisan las uvas en el lagar, el mosto se cuela y se guarda en tinajas grandes enterradas hasta el cuello, en la bodega. Hay que removerlo y taparlo bien. En primavera se pasa a ánforas o a toneles de madera, que aquí en el norte se usan mucho.'],
     ['¿Adónde lo vendes?','A Ariminum y a Caesena, y los comerciantes lo llevan por la Emilia hasta el Po. Plinio, el que escribió la gran obra sobre la naturaleza, dice que nuestro vino tiene fama. Murió hace poco, en la erupción del Vesubio: dicen que quiso verla de cerca.']],src:'Plinio XIV 67; Columela III-IV. Nombre inventado.'},
 mag:{at:['alea','rub_rio'],dx:4,dz:-3,ic:'📚',name:'Orbilio, maestro',sub:'trae a sus alumnos a ver el río',look:{chiton:'#e8dcc4',himation:'#5a4a6a',hair:'#8a8278',beard:true},
  hi:'«Chicos, mirad bien: este arroyo es el río más famoso del mundo. ¿Quién sabe por qué?».',
  t:[['¿Qué les enseñas?','A leer, a escribir y a contar, y luego a los poetas: Virgilio, Horacio, algo de Lucano. Los traigo aquí para que vean que la historia pasó en sitios de verdad. Un río que se salta de un paso cambió el mundo.'],
     ['¿Qué opinas de César?','En la escuela lo admiramos como general y como escritor: su latín es limpio y claro. Pero aquí, en la orilla, les pregunto: ¿hizo bien en cruzar? Cada uno tiene que pensarlo. Lucano, por ejemplo, pensaba que no.']],src:'Quintiliano I; Lucano I. Nombre inventado.'},
 car:{at:['rub_emilia','rub_puente'],dx:-4,dz:-3,ic:'🛒',name:'Sexto, carretero',sub:'lleva ánforas por la Emilia',look:{short:true,noHimation:true,chiton:'#7a6a4a',hair:'#3b2a1d',beard:true},
  hi:'«Paso este puente dos veces por semana. Antes era una frontera; ahora, un bache».',
  t:[['¿Qué llevas?','Ánforas de vino de Caesena hacia Ariminum, y a la vuelta, aceite y pescado salado del puerto. Con los bueyes voy despacio: unas quince millas al día. Las mulas son más rápidas, pero comen más y se enfadan más.'],
     ['¿Es seguro el camino?','La Emilia sí: está bien empedrada, con posadas y gente. Lo malo son las crecidas de invierno: cuando el río baja rojo y lleno, hay que esperar a que pase. El puente aguanta, pero los caminos de tierra se convierten en barro.']],src:'Escena verosímil; nombre inventado.'}};
const RUB_P={};
QJ.h.rub=function(arg){const D=RUB_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['rub80',()=>{if(!RUB80.on||!qjRO()||HJ_OFF)return;for(const k in RUB_NPC){const D=RUB_NPC[k];if(RUB_P[k])continue;RUB_P[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:rub:'+k,D.name,D.sub);if(RUB_P[k])RUB80.npc++;}}]);

function rub80Report(){if(!RUB80.on)return 'Rubicón del 80: apagado (?rub80=0)';if(MODE!=='roma')return 'Rubicón del 80: solo en el modo Roma';
  return 'Rubicón del 80: '+(RUB80.built?'construido':'sin construir')+' · '+RUB80.lots+' casas · '+RUB80.steles+' estelas · '+RUB80.npc+'/4 personajes · '+RUB80.mesh+' mallas'+(RUB80.err?' · error: '+RUB80.err:'');}
