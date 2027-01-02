// ============================================================ ARIADNA: HABLAR CON ELLA EN EL SUEÑO DE CNOSOS Y «EL DESTINO DE ARIADNA» (29/11)
// 1. En el sueño de Cnosos (038/297), Ariadna (248), a la entrada del laberinto con el ovillo, cuenta más: quién es, por qué ayuda a Teseo y qué
//    teme. Fuentes: Plutarco, Teseo 15-23; Apolodoro, Epítome 1,7-10; Diodoro IV 60-61; Catulo 64; Ilíada XVIII 590-592 (la pista de
//    baile que Dédalo hizo para Ariadna en Cnosos).
// 2. Al terminar el sueño (salir del laberinto con el hilo), aparece otra esfera junto a la de las ruinas: «El destino de Ariadna».
//    Dentro: la huida de noche, Naxos (Día), Teseo que se va, Dioniso que llega con su cortejo, la boda, la corona hecha estrellas
//    (la Corona Boreal) y la vela negra de Teseo. Las versiones se dicen tal como son: no hay una sola historia.
function ari2Talk(){infTalk('Α','Ariadna','hija de Minos y de Pasífae','Ariadna te mira a los ojos mientras te pone el ovillo de lana roja en la mano. Habla deprisa y en voz baja: «No tenemos mucho tiempo».',[
  ['¿Quién eres?','«Soy Ariadna, hija del rey Minos y de la reina Pasífae. Mi abuelo es el Sol. Mi hermana pequeña se llama Fedra.» Homero ya la conoce: Dédalo construyó en Cnosos una pista de baile para ella (Ilíada XVIII 590-592).'],
  ['¿Por qué me ayudas?','«Porque vi a Teseo bajar del barco con los otros trece y no quise que muriera. Y porque, si salgo de aquí con él, seré reina en Atenas.» En las versiones antiguas Ariadna se enamora de Teseo nada más verlo (Plutarco, Teseo 19; Catulo 64, 86-93).'],
  ['¿Qué es este hilo?','«Me lo dio Dédalo, el que construyó el laberinto: “Ata un extremo a la puerta y no lo sueltes nunca”. Así sabrás volver.» Así lo cuenta Apolodoro (Epítome 1,8-9); otros dicen que fue una corona que brillaba en la oscuridad.'],
  ['¿Quién está ahí dentro?','«Asterión. Mi hermano, aunque no me guste decirlo: el hijo de mi madre y del toro que Poseidón regaló a mi padre. Lo llaman el Minotauro, el toro de Minos.» (Apolodoro III 1,4)'],
  ['¿Y los catorce jóvenes de Atenas?','«Cada nueve años Atenas manda siete muchachos y siete muchachas para pagar la muerte de mi hermano Androgeo, al que mataron allí. Mi padre lo impuso tras vencer a Atenas.» (Plutarco, Teseo 15; Diodoro IV 61)'],
  ['¿Qué pasará después?','Se encoge de hombros y mira hacia el mar. «Nos iremos esta noche en el barco de Teseo. Después… no lo sé. Los dioses saben más que yo.»']],'Ilíada XVIII 590-592; Plutarco, Teseo 15-19; Apolodoro, Epítome 1,7-9 y III 1,4; Catulo 64.',3.4);}
// la conversación de 248 (tres preguntas) se amplía con esta
ariTalk=ari2Talk;
// ---------- la esfera nueva
function epiSpawn(E){if(EPI.spheres.some(s=>s.data===E))return;const p=E.at&&E.at();if(!p)return;const[x,z]=freeSpot(p[0],p[1]);const gy=floorAt(x,z),g=grp(x,gy+1.7,z,0);
  const core=new THREE.Mesh(new THREE.SphereGeometry(0.42,24,16),new THREE.MeshBasicMaterial({color:E.col||0xbfd8ff,transparent:true,opacity:0.5,depthWrite:false,fog:false}));g.add(core);
  const inner=new THREE.Mesh(new THREE.IcosahedronGeometry(0.2,1),new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,opacity:0.8,fog:false}));g.add(inner);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.015,6,48),new THREE.MeshBasicMaterial({color:0xd9e6ff,transparent:true,opacity:0.7,fog:false}));g.add(ring);
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:EPI_TEX,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));halo.scale.set(2.6,2.6,1);g.add(halo);
  const lb=labelSprite(E.name,'Esfera de sueño');lb.position.y=1.05;lb.visible=false;g.add(lb);EPI.spheres.push({kind:'sphere',data:E,x,z,g,core,inner,ring,halo,lb,gy});}
const ARI_EP={id:'ariadna',mode:'atenas',name:'El destino de Ariadna',col:0xf0d8a8,at:()=>state&&state.seen&&state.seen['ep:cnosos']?plXZ('cnosos',16,12):null,h:21,
 teaser:'una playa de noche, un barco que se aleja y una corona que sube al cielo.',
 build(S){S.ground('#d8c8a0',600);S.water(0,-90,900,160);S.hill(-60,40,60,26,'#8a8a5a');S.hill(70,60,50,20,'#7a8a4a');for(let i=0;i<8;i++)S.tree(-30+i*9,30+(i%3)*5,0.9,'#3a5a2a');
  const A=S.a;const ship=new THREE.Group();ship.position.set(10,0,-40);const hull=new THREE.Mesh(new THREE.BoxGeometry(4,1.6,16),lam('#4a3424'));hull.position.y=0.4;ship.add(hull);const mast=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,9,6),lam('#5a4030'));mast.position.y=5;ship.add(mast);
  const sail=new THREE.Mesh(new THREE.PlaneGeometry(6,5),new THREE.MeshLambertMaterial({color:'#1a1614',side:THREE.DoubleSide}));sail.position.set(0,6,0.3);ship.add(sail);S.g.add(ship);A.ship=ship;A.sail=sail;
  A.ari=S.person({female:true,chiton:'#efe6d4',himation:'#2f6a8a',hair:'#2a1a12'},0,8,Math.PI);A.the=S.person({chiton:'#d8c8a0',himation:'#8a2a2a',hair:'#3a2a1a'},3,6,Math.PI*0.8);
  A.dio=S.person({chiton:'#f0e0c0',himation:'#6a2a6a',beard:true,hair:'#2a1a12'},-30,40,0);A.dio.visible=false;
  A.thi=[];for(let i=0;i<8;i++){const p=S.person(i%2?{female:true,chiton:'#e8d0b0',himation:'#4a6a3a',hair:'#3a2a1a'}:{short:true,noHimation:true,chiton:'#8a5a3a',skin:'#a06040',beard:true},-36+i*3,46+(i%2)*3,0);p.visible=false;A.thi.push(p);}
  const cr=new THREE.Group();for(let i=0;i<9;i++){const a=Math.PI*0.15+i/8*Math.PI*0.7;const s=new THREE.Mesh(new THREE.SphereGeometry(0.12,8,6),new THREE.MeshBasicMaterial({color:'#ffe6a0',fog:false}));s.position.set(Math.cos(a)*0.6,Math.sin(a)*0.6,0);cr.add(s);}
  cr.position.set(0,1.9,8);cr.visible=false;S.g.add(cr);A.crown=cr;},
 beats:[
  {h:2,cut:true,cam:[14,3,20,0,1.5,0],cam2:[10,3,14,0,1.5,0],d:10,txt:'Esa misma noche, Teseo y los demás atenienses salen del laberinto siguiendo el hilo, hunden los cascos de los barcos cretenses para que no los persigan y se hacen a la mar. Ariadna va con ellos (Plutarco, Teseo 19).',
   enter(S){const A=S.a;A.ship.visible=true;A.ship.position.set(10,0,-40);A.ari.rotation.set(0,Math.PI,0);A.ari.position.set(0,0,8);A.the.visible=true;A.the.position.set(3,0,6);A.dio.visible=false;A.thi.forEach(p=>p.visible=false);A.crown.visible=false;}},
  {h:23,cut:true,cam:[-12,4,22,0,1,4],cam2:[-6,3,16,0,1,4],d:12,txt:'Hacen escala en la isla de Día, que muchos identifican con Naxos. Ariadna, cansada, se duerme en la playa.',
   enter(S){S.a.ari.rotation.set(-Math.PI/2,0,0);S.a.ari.position.set(0,0.3,8);S.a.the.visible=true;S.a.dio.visible=false;S.a.thi.forEach(p=>p.visible=false);}},
  {h:5,cut:true,cam:[6,6,30,10,2,-40],cam2:[4,8,34,10,2,-60],d:12,txt:'Al amanecer, el barco ya no está. Por qué se fue Teseo depende de quién lo cuente: Catulo dice que la abandonó, «olvidadizo», mientras dormía (64, 52-59 y 116-123); otros, que Dioniso se le apareció en sueños y le ordenó dejársela, o que Atenea se lo mandó (Diodoro V 51; Pausanias I 20,3).',
   upd(t,dt,S){S.a.ship.position.z=-40-t*6;}},
  {h:6,cut:true,cam:[-4,2.2,14,0,1,6],d:10,txt:'Ariadna se despierta sola. En la versión de Catulo grita en la orilla y maldice a Teseo: que se olvide él también de lo que más le importa. Ovidio le da una carta entera de reproches (Heroidas X).',
   enter(S){S.a.ari.rotation.set(0,Math.PI*1.1,0);S.a.ari.position.set(0,0,8);S.a.the.visible=false;}},
  {h:8,cut:true,cam:[-10,5,30,-30,1.5,40],cam2:[-6,4,24,-20,1.5,30],d:12,txt:'Entonces se oyen flautas y címbalos. Por el monte baja Dioniso con su cortejo de sátiros y ménades, y carros tirados por fieras. Así lo pinta Catulo (64, 251-264) y así lo pintaron los vasos y los mosaicos.',
   enter(S){S.a.dio.visible=true;S.a.thi.forEach(p=>p.visible=true);},upd(t,dt,S){const k=Math.min(1,t/10);S.a.dio.position.set(-30+k*26,0,40-k*30);S.a.thi.forEach((p,i)=>p.position.set(-36+i*3+k*24,0,46+(i%2)*3-k*28));}},
  {h:10,cut:true,cam:[6,2.5,16,-1,1.5,9],d:12,txt:'Dioniso se casa con ella. Ya lo dice Hesíodo, hacia el 700 a.C.: «Dioniso de cabellos de oro tomó por esposa a la rubia Ariadna, hija de Minos, y el hijo de Crono la hizo inmortal y libre de vejez» (Teogonía 947-949).',
   enter(S){S.a.dio.position.set(-2,0,10);S.a.dio.rotation.y=Math.PI*0.7;}},
  {h:21,cut:true,cam:[8,3,18,0,6,8],cam2:[10,2,22,0,20,6],d:14,txt:'Como regalo de boda, Dioniso (o Afrodita y las Horas, según otros) le da una corona; después la lanza al cielo, y sus joyas se convierten en estrellas: la Corona Boreal, que todavía puedes ver en las noches de verano (Ovidio, Metamorfosis VIII 176-182; Fastos III 459-516).',
   enter(S){S.a.crown.visible=true;S.a.crown.position.set(0,1.9,8);S.a.crown.scale.setScalar(1);},upd(t,dt,S){const k=Math.min(1,t/12);S.a.crown.position.y=1.9+k*30;S.a.crown.scale.setScalar(1+k*12);S.a.crown.rotation.z=k*0.6;}},
  {h:17,cut:true,cam:[30,40,-120,0,0,-300],cam2:[30,30,-180,0,0,-400],d:12,txt:'Teseo vuelve a Atenas, pero olvida cambiar la vela negra por la blanca que había prometido a su padre. Egeo, al ver la vela negra desde la costa, cree que su hijo ha muerto y se arroja al mar: desde entonces se llama Egeo (Plutarco, Teseo 22; Catulo 64, 207-248). La maldición de Ariadna se cumple.',
   enter(S){S.a.ship.visible=true;S.a.ship.position.set(0,0,-260);},upd(t,dt,S){S.a.ship.position.z=-260-t*4;}},
  {h:12,cut:true,cam:[-14,3,24,0,1.5,8],d:14,txt:'Hay otras versiones. En la Odisea (XI 321-325), Ártemis mata a Ariadna en Día por un testimonio de Dioniso. En Chipre, en Amatunte, contaban que murió de parto y le daban culto. En Naxos celebraban dos fiestas suyas: una alegre y otra de luto, como si hubiera dos Ariadnas (Plutarco, Teseo 20). Con Dioniso tuvo hijos: Enopión, Estáfilo y otros.',
   enter(S){S.a.crown.visible=false;S.a.ship.visible=false;S.a.ari.position.set(-1,0,9);S.a.dio.position.set(1,0,9);}}],
 reward(){if(epiDone(this))return;state.seen['ep:ariadna']=1;qAdd('so',2,'Has conocido el destino de Ariadna.');qAdd('eu',1);state.obols+=3;try{updateStats();}catch(e){}save();}};
EPISODES.push(ARI_EP);
{const f=epiReward;epiReward=function(E){const first=E&&E.id==='cnosos'&&!(state.seen&&state.seen['ep:cnosos']);const r=f.apply(this,arguments);
  try{if(E&&E.id==='cnosos'&&MODE==='atenas'&&!EPI.spheres.some(s=>s.data===ARI_EP)){epiSpawn(ARI_EP);setTimeout(()=>jmDlg('◯','El destino de Ariadna','una esfera nueva','<p><b>¡Ha aparecido otra esfera junto a ella! ¿Qué habrá en su interior?</b></p><p>Junto a la esfera de las ruinas de Cnosos brilla ahora otra, de un dorado pálido. Dentro se adivinan una playa de noche, un barco que se aleja y una corona que sube al cielo.</p>',[['Ir a verla',()=>{}]]),first?1600:400);}}catch(e){console.warn('Ariadna',e);}return r;};}
