// ============================================================ LA HISTORIA DE TEBAS (fase 5): «EL GATO Y LOS GANSOS»
// Diez capítulos con el motor de 044 (copiado en 000z, línea «copiar» de modulos.txt). Quien juega busca a su padre, que se marchó a Egipto
// hace veinte años y mandaba cada año un dibujo en una lasca de piedra. El punto de partida es real: la carta que el dibujante Pay, de Deir
// el-Medina, escribió a su hijo en este reinado porque se quedaba sin vista (óstracon Berlín P 11247). El resto de la familia es inventado.
// Los textos pueden llevar {N} nombre, {T} tierra, {E} nombre egipcio, {hijo/hija} según el género y [[dibujo]] una lámina de tsDib.
const TS_SRC=t=>'<br><span class="sub">'+t+'</span>';

// ---------------------------------------------------------------- las lascas dibujadas
// Un trozo de caliza blanca con dibujo a tinta: boceto en rojo y línea en negro, como en los óstraca con figuras de Deir el-Medina
const TSD={};
function tsGato(x,ox,oy,k,o){o=o||{};x.save();x.translate(ox,oy);x.scale(k*(o.d||1),k);x.lineCap=x.lineJoin='round';
  const L=(p,w,c)=>{x.strokeStyle=c||'#1c1612';x.lineWidth=w||2.2;x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=4)x.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);x.stroke();};
  // boceto rojo, un poco corrido
  x.save();x.translate(-2,2);x.globalAlpha=0.55;L([-9,-52,-17,-30,-10,0],1.4,'#b0452c');L([10,-52,18,-28,8,0],1.4,'#b0452c');x.restore();
  x.fillStyle=o.c||'#d9a24e';x.beginPath();x.moveTo(-9,-54);x.quadraticCurveTo(-18,-30,-11,-4);x.lineTo(11,-4);x.quadraticCurveTo(17,-30,9,-54);x.closePath();x.fill();
  x.strokeStyle='#1c1612';x.lineWidth=2.2;x.stroke();x.beginPath();x.ellipse(2,-66,14,11.5,0,0,7);x.fill();x.stroke();
  x.beginPath();x.moveTo(-9,-73);x.lineTo(-10,-87);x.lineTo(-1,-77);x.moveTo(4,-77);x.lineTo(12,-88);x.lineTo(13,-73);x.fill();x.stroke();
  for(let i=0;i<4;i++)L([-13+i*0.6,-44+i*10,-3,-41+i*10,6,-44+i*10],1.5);L([-10,-10,-34,-6,-32,-34,-30,-50,-40,-52],3.2);   // rayas y cola
  L([-6,-4,-8,2,-6,8,-2,9,2,8],3);L([7,-4,8,2,8,8,12,9,16,8],3);L([14,-62,22,-62,24,-60],1.2);L([14,-65,22,-68,25,-68],1.2);
  x.fillStyle='#1c1612';x.beginPath();x.arc(7,-68,1.9,0,7);x.arc(15,-65,1.6,0,7);x.fill();
  if(o.arpa){L([8,-46,20,-42,26,-36],3);L([24,-8,52,-16,44,-70],3.4,'#7a4a22');for(let i=0;i<6;i++)L([27+i*3.2,-10-i*1.6,34+i*2,-30-i*4,43,-38-i*5.4],1);}
  else if(o.pincel){L([8,-46,22,-44,34,-56],3);L([31,-52,40,-62,46,-70],2,'#7a4a22');}
  else{L([8,-46,20,-46,28,-54],3);L([27,8,28,-60,27,-92,30,-102,38,-98],2.6);}   // el cayado de pastor
  if(o.hato){L([-6,-50,-22,-70,-30,-96],2.4);x.fillStyle='#c8b48a';x.beginPath();x.ellipse(-33,-98,9,7,0,0,7);x.fill();x.stroke();}x.restore();}
function tsGanso(x,ox,oy,k,d){x.save();x.translate(ox,oy);x.scale(k*(d||1),k);x.lineWidth=2;x.lineCap=x.lineJoin='round';x.strokeStyle='#1c1612';x.fillStyle='#f4efe2';
  x.beginPath();x.moveTo(-22,-12);x.quadraticCurveTo(-8,-26,10,-20);x.quadraticCurveTo(12,-36,14,-42);x.quadraticCurveTo(18,-50,25,-44);x.lineTo(34,-41);x.lineTo(25,-38);x.quadraticCurveTo(22,-28,18,-14);x.quadraticCurveTo(6,2,-12,-4);x.closePath();x.fill();x.stroke();
  x.beginPath();x.moveTo(-14,-14);x.quadraticCurveTo(-2,-18,8,-10);x.moveTo(-2,-2);x.lineTo(-3,8);x.lineTo(4,8);x.moveTo(6,-3);x.lineTo(6,8);x.lineTo(13,8);x.stroke();x.fillStyle='#1c1612';x.beginPath();x.arc(24,-43,1.6,0,7);x.fill();x.restore();}
const TS_DIB={
 gato:['Una lasca de piedra con un dibujo a tinta: un gato de pie, con cayado y hatillo, guía a unos gansos',x=>{tsGato(x,150,178,1.25,{hato:1});tsGanso(x,250,184,1.05);tsGanso(x,318,184,0.95);tsGanso(x,372,186,0.8);}],
 nuevo:['Una lasca pequeña: el mismo gato, con un trazo más joven, y un solo ganso que se vuelve a mirarlo',x=>{tsGato(x,170,180,1.3,{hato:1,c:'#e0b468'});tsGanso(x,310,184,1.1,-1);}],
 orejas:['Una piedra con cuatro orejas grabadas y, debajo, un gato pequeño sentado',x=>{x.strokeStyle='#1c1612';x.lineWidth=3;x.lineCap='round';for(let i=0;i<4;i++){x.save();x.translate(125+i*68,86);x.scale(i%2?-1:1,1);x.beginPath();x.moveTo(6,28);x.quadraticCurveTo(-20,14,-15,-14);x.quadraticCurveTo(-6,-38,14,-28);x.quadraticCurveTo(24,-14,8,0);x.quadraticCurveTo(12,14,6,28);x.moveTo(-6,2);x.quadraticCurveTo(-4,-18,8,-16);x.stroke();x.restore();}tsGato(x,225,198,0.72);}],
 arpa:['Una lasca: el gato toca un arpa y tres gansos lo escuchan',x=>{tsGato(x,135,180,1.3,{arpa:1});tsGanso(x,255,184,1,-1);tsGanso(x,320,184,0.9,-1);tsGanso(x,375,186,0.8,-1);}],
 fin:['La última lasca: un gato con cayado, un gato que toca el arpa y un gato pequeño con un pincel; detrás, un ganso',x=>{tsGato(x,95,180,1.12,{hato:1,c:'#c98a4a'});tsGato(x,205,180,1.12,{arpa:1});tsGato(x,320,182,0.82,{pincel:1,c:'#e0b468'});tsGanso(x,392,186,0.75,-1);}]};
function tsDib(k){if(TSD[k])return TSD[k];const c=document.createElement('canvas');c.width=460;c.height=240;const x=c.getContext('2d');x.scale(1,1);
  x.fillStyle='#e9e2d0';x.beginPath();[[22,40],[70,14],[190,22],[300,8],[410,26],[446,90],[436,190],[380,226],[230,218],[110,232],[30,200],[8,120]].forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fill();x.lineWidth=3;x.strokeStyle='#b3a78c';x.stroke();x.save();x.clip();
  for(let i=0;i<90;i++){x.fillStyle='rgba(150,130,95,'+(0.05+(i%5)*0.02)+')';x.beginPath();x.ellipse((i*137)%460,(i*89)%240,4+(i%7)*3,2+(i%4)*2,i,0,7);x.fill();}TS_DIB[k][1](x);x.restore();
  return TSD[k]='<img alt="'+TS_DIB[k][0]+'" src="'+c.toDataURL('image/png')+'" style="display:block;margin:0 auto 8px;width:min(100%,400px);max-height:32vh;object-fit:contain">';}
function tsT(s){if(typeof s!=='string')return s;const f=pjFem(),p=pjz(),o=tvOr();
  return s.replace(/\[\[(\w+)\]\]/g,(m,k)=>tsDib(k)).replace(/\{N\}/g,p?p.name:'forastero').replace(/\{T\}/g,o?o.n.replace(/ \(.*/,''):'tu tierra').replace(/\{E\}/g,tvNom()).replace(/\{([^{}\/]*)\/([^{}]*)\}/g,(m,a,b)=>f?b:a);}
const tsL=v=>Array.isArray(v)?v.map(tsL):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,q])=>[k,k==='if'||typeof q==='function'?q:tsL(q)])):tsT(v);
{const f=playScene;playScene=function(L,done){return f(tsL(L),done);};}

// ---------------------------------------------------------------- los personajes propios de la historia
const TSL={iset:{female:true,chiton:'#e8dcc0',skin:'#b98258',hair:'#1a1410',noHimation:true},pash:{chiton:'#efe6d2',short:false,skin:'#a87048',hair:'#cfc8ba',beard:false,noHimation:true},
 pena:{chiton:'#f4eee0',skin:'#9a6640',hair:'#5a5048'},fam:{chiton:'#fbf8f0'}};
const tsAct=(id,at,dx,dz,rot)=>Object.assign({at,dx,dz,rot:rot||0,noHimation:true},{iset:{id:'iset',name:'Iset',title:'Una chica con tinta en los dedos',glyph:'𓊨',look:tebMira(TSL.iset)},pash:{id:'pash',name:'Pashed',title:'Arpista',glyph:'𓏴',look:tebMira(TSL.pash)},pena:{id:'pena',name:'Penamón',title:'Ayudante del escriba',glyph:'𓏞',look:tebMira(TSL.pena)}}[id]);
const TSX={g:null};
function tsArpa(){const g=new THREE.Group(),W=lam('#7a4a22'),m=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.045,6,18,2.3),W);m.rotation.z=-1.1;g.add(m);const c=new THREE.Mesh(new THREE.SphereGeometry(0.17,10,7),lam('#8a2f22'));c.scale.set(0.8,0.8,1.9);c.position.set(0.3,-0.55,0);c.rotation.x=0;g.add(c);
  for(let i=0;i<7;i++){const a=-1.0+i*0.05,b=1.12-i*0.17,p=[0.62*Math.cos(a),0.62*Math.sin(a)],q=[0.62*Math.cos(b),0.62*Math.sin(b)],l=Math.hypot(p[0]-q[0],p[1]-q[1]),s=new THREE.Mesh(new THREE.CylinderGeometry(0.006,0.006,l,4),lam('#f0e6cc'));s.position.set((p[0]+q[0])/2,(p[1]+q[1])/2,0);s.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0])-Math.PI/2;g.add(s);}
  g.traverse(o=>{if(o.isMesh)o.userData.noMerge=o.userData.noInst=1;});return g;}
const tsActor=id=>storyActors.find(a=>a.id===id);
function tsMenuda(){const a=tsActor('iset');if(a)a.g.scale.setScalar(0.86);}
function tsArpista(){const a=tsActor('pash');if(!a)return;try{sitLow(a.g,a.x,a.z);}catch(e){}const h=tsArpa();h.position.set(0.05,1.0,0.36);for(const b of a.g.userData.arms||[])b.rotation.x=-0.95;h.rotation.y=-Math.PI/2;a.g.add(h);}
// la noche del Valle: esteras, lámparas y familias junto a las tumbas (se quita al cambiar de capítulo)
function tsNoche(){const p=placeAt('nobles');if(!p)return;const G=TSX.g=new THREE.Group();scene.add(G);const L=lam('#c8a868'),F=lam('#fbf4e4'),B=lam('#b5653c'),fl=new THREE.MeshBasicMaterial({color:'#ffd070'});
  for(let i=0;i<16;i++){const a=i*2.4,d=5+i*1.15,q=findFree(p.x+Math.cos(a)*d,p.z+Math.sin(a)*d,0.8);if(!q)continue;const y=floorAt(q[0],q[1]),S={g:G};
    if(i%3===0){const m=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.04,1.1),L);m.position.set(q[0],y+0.03,q[1]);G.add(m);const v=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.2,0.1,10),F);v.position.set(q[0]+0.4,y+0.1,q[1]);G.add(v);
      for(const s of[-1,1]){const r=findFree(q[0]+s*1.2,q[1]+0.4,0.4),f=(i+s)%2===0,g=makePerson(tebMira({noVary:true,female:f,chiton:f?'#f6f0e4':'#efe6d2'}));g.position.set(r[0],floorAt(r[0],r[1]),r[1]);g.rotation.y=Math.atan2(q[0]-r[0],q[1]-r[1]);G.add(g);try{sitLow(g,r[0],r[1]);}catch(e){}}}
    const c=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.07,0.08,8),B),t=new THREE.Mesh(new THREE.ConeGeometry(0.035,0.12,6),fl);c.position.set(q[0],y+0.09,q[1]);t.position.set(q[0],y+0.19,q[1]);G.add(c,t);glowSprite(S,q[0],y+0.5,q[1],1.05,0xffb050);}
  G.traverse(o=>{if(o.isMesh)o.userData.noMerge=o.userData.noInst=1;});}
{const f=clearActors;clearActors=function(){f();if(TSX.g){scene.remove(TSX.g);TSX.g=null;}};}
{const f=storyResume;storyResume=function(n){f(n);const c=curChapter();if(c&&c.prep)try{c.prep();}catch(e){console.warn('historia',e);}};}

// ---------------------------------------------------------------- los diez capítulos
const STORY_TEBAS=[
 {cat:'Economía',title:'El gato y los gansos',start:'npc:abdi',
  intro:'Tenías pocos años cuando tu padre se embarcó hacia Egipto. «Cuando tenga una casa, os mando llamar». Tu madre murió pronto y te crio tu abuela. Pero cada año, con los primeros barcos, llegaba para ti una lasca de piedra blanca con un dibujo: siempre el mismo gato, siempre los mismos gansos. Hace seis años dejaron de llegar. Tu abuela te puso la última en la mano: «Ve y pregúntale por qué».',
  steps:[
   {obj:'Enséñale el dibujo a Abdi, el intérprete, junto al muelle',npc:'abdi',h:9,scene:[
    ['','[[gato]]Sacas la lasca del hatillo. Cabe en la palma. En el borde hay una mancha roja: la huella de un dedo.'],
    ['Abdi','¿De {T}? Has hecho mucho camino para enseñarme un gato. Déjame ver… Ja. Lleva los gansos a pastar con cayado y todo. Esto no lo hace un escriba en horas de trabajo.'],
    ['Abdi','Mira la piedra, no el dibujo. En esta orilla solo hay barro: ¿ves tú alguna roca? La caliza blanca viene de enfrente, de la montaña. Allí hay tanta que la gente escribe encima. El papiro es caro; una lasca no cuesta nada.'],
    {who:'Abdi',ask:'Dime, a ver si lo has pillado: ¿por qué usan lascas de piedra?',a:['Porque están por el suelo y no cuestan nada, y el papiro es caro','Porque el rey prohíbe escribir en papiro','Porque la piedra blanca es sagrada'],ok:'Eso es. Cuentas, recados, listas, borradores… y gatos.',ko:'Más sencillo. Piensa en lo que cuesta cada cosa.'},
    ['Abdi','¿Cómo se llama tu padre? … No me suena. Pero eso no quiere decir nada: aquí a los de fuera nos cambian el nombre en cuanto bajamos del barco. Pregunta a Tamit, la panadera. Por su puesto pasa todo el mundo, y ella no olvida una cara. Ni una deuda.']]},
   {obj:'Pregunta a Tamit, la panadera, en el mercado',npc:'tamit',scene:[
    ['Tamit','Con las manos limpias, que es harina. ¿Qué me traes? ¿Una piedra? … Ay.'],
    ['','Deja la masa. Se limpia los dedos uno por uno antes de tocar la lasca.'],
    ['Tamit','Este gato lo conozco. Hace veinte años vino un hombre con una mano delante y otra detrás. No tenía nada que cambiar. Así que me pintó un gato en la pared del horno, y yo le di pan. Volvió al día siguiente y le puso un ganso. Comió un mes entero de aquella pared.'],
    {who:'Tamit',ask:'¿Sabes qué es eso?',a:['Un trato: un dibujo a cambio de pan','Un robo','Un impuesto'],ok:'Un trato, y de los buenos. Aquí no hace falta que las dos cosas sean de comer. Solo hace falta que los dos digan que está bien.',ko:'No, criatura. Él dio una cosa, yo di otra, y los dos nos quedamos contentos.'},
    ['Tamit','La pared se cayó en una crecida. Lloré, no te creas. Hablaba como hablas tú, comiéndose las mismas letras. Vivía en la calle de los de fuera, en el cuarto de arriba de Merit, la tejedora.']]},
   {obj:'Lee la estela del mercado de la orilla',sign:'mercado',scene:[
    ['','Mientras lees, notas que alguien te mira. Junto a un montón de cestas hay una chica de unos trece años. Tiene los dedos manchados de negro. No te mira a ti: mira la lasca.'],
    {choose:[['Saludarla con la mano',[['','Da un paso atrás. Luego, muy deprisa, levanta también la mano. Y desaparece entre los burros.']],'saludo'],['Hacer como que no la has visto',[['','Cuentas hasta diez y te das la vuelta. Ya no está. En el suelo hay una huella pequeña de tinta.']],'']]}]}],
  end:'El gato tiene ya una historia en Tebas: pagó un mes de pan. Tu padre vivió en la calle de los de fuera. Y alguien más ha reconocido el dibujo.',
  learn:'En el Egipto del Imperio Nuevo no hay moneda. Se cambian cosas y trabajo, y la gente compara su valor en deben de cobre o en grano. Los apuntes de cada día se hacen en óstraca: trozos de cerámica o lascas de caliza.'+TS_SRC('J. J. Janssen, Commodity Prices from the Ramessid Period (1975). En Deir el-Medina han aparecido miles de óstraca. Algunos llevan animales que hacen cosas de personas; hay uno con un gato que cuida gansos (Museo de El Cairo, de un siglo después de esta historia). La familia de esta historia es inventada.')},
 {cat:'Vida cotidiana y mujeres',title:'El cuarto de arriba',
  intro:'En la calle de los de fuera se oyen cinco lenguas antes de llegar a la esquina. Aquí vivió tu padre su primer año. Las casas son estrechas y altas, y en verano todo el mundo duerme en la azotea.',
  actors:[tsAct('iset','place:forasteros',5,4,2.4)],prep:tsMenuda,
  steps:[
   {obj:'Habla con Merit, la tejedora, en la calle de los de fuera',npc:'merit',h:10,scene:[
    ['Merit','¿El del gato? ¡Claro que me acuerdo! Rompió dos taburetes. Los arregló, y quedaron mejor que antes. Pasa, pasa.'],
    ['Merit','Dormía arriba. Al principio no hablaba. Dibujaba en todo: en la pared, en los cacharros, en mi telar. Un día le dije: «Al otro lado del río pagan por eso, tonto».'],
    {who:'Merit',ask:'Le alquilé el cuarto con un contrato en regla y tres testigos. ¿Quién crees que lo firmó por mi parte?',a:['Ella misma: la casa es suya','Su marido','Su hijo mayor'],ok:'Yo, claro. La casa me la dejó mi madre. Aquí una mujer hereda, compra, vende y va a juicio sin pedir permiso a nadie. ¿En tu tierra no?',ko:'¿Mi marido? ¿Qué pinta mi marido? La casa es mía.'},
    ['Merit','Se fue el año 11, cuando lo cogieron de peón al otro lado. Me pagó hasta la última medida de grano. Y dejó esto, «por si un día viene alguien preguntando por mí».'],
    ['','Baja un cestillo atado con una cuerda. Dentro hay un pincel de junco con la punta mordida, una pastilla de ocre rojo y un par de sandalias de niño, muy pequeñas. Son de {T}. Son tuyas.']]},
   {obj:'Lee la estela de la calle de los de fuera',sign:'forasteros',scene:[
    ['','Oyes una risa ahogada. Detrás de la estela, la chica del mercado te estaba copiando la cara con un carbón, y le ha salido la nariz enorme.'],
    ['Merit','Esa es Iset. Trae lino los días de mercado. Es buena niña, pero tiene más secretos que un sacerdote.']]},
   {obj:'Acércate a la chica de los dedos manchados',actor:'iset',scene:[
    ['Iset','¿Quién te ha dado ese gato?'],
    {choose:[['«Mi padre. Lo estoy buscando».',[['Iset','…'],['','Abre la boca y la vuelve a cerrar. Se le ha ido el color de la cara.']],'sincero'],['«¿Y a ti qué te importa?»',[['Iset','Me importa. Está mal hecho el ganso de atrás. Él siempre hacía mal el de atrás.'],['','Se tapa la boca con la mano. Ha dicho demasiado.']],'brusco']]},
    ['Iset','Yo no sé nada. Me tengo que ir. ¡De verdad que no sé nada!'],
    ['','[[nuevo]]Echa a correr y se le cae algo. Una lasca. El mismo gato, pero con un trazo más joven, y la tinta todavía mancha.'],
    ['','«Todavía mancha», piensas. Hace seis años que no llega ningún dibujo. Pero alguien ha pintado este gato hoy.']]}],
  end:'Tienes el pincel de tu padre y tus propias sandalias de niño: nunca te olvidó. Y tienes un gato recién pintado. Quien lo hizo aprendió de él.',
  learn:'Las egipcias podían tener bienes propios, heredarlos, venderlos y hacer contratos, y acudir a un tribunal sin tutor. Era un derecho poco común en la Antigüedad. Aun así, los cargos y casi todos los oficios de escriba eran de hombres. En Tebas vivían muchos extranjeros, y a menudo tomaban un nombre egipcio.'+TS_SRC('G. Robins, Women in Ancient Egypt (1993); A. G. McDowell, Village Life in Ancient Egypt (1999).')},
 {cat:'Escritura',title:'Lo que decía el reverso',
  intro:'Has mirado mil veces el gato. Nunca te habías parado en la parte de atrás de la lasca: unas rayas, unas manchas. Creías que eran suciedad. Merit las ha visto y ha dicho: «Eso es letra. Pero yo solo sé leer el precio del lino».',
  steps:[
   {obj:'Busca a Hori, el barquero del paso, al sur del muelle',npc:'hori',h:8,scene:[
    ['Hori','Paso al Occidente. ¿Vivo o…? Vivo. Bien. ¿Buscas a alguien que lea? En la escuela del otro lado, junto a los templos. El maestro se llama Najt. Grita, pero no muerde.'],
    ['Hori','¿Un hombre que dibujaba gatos? Cruzaba cada diez días, en la fiesta. Se quedaba de pie en la proa, mirando el río para abajo. Yo pensaba: ese está contando los barcos. Ahora veo que estaba contando otra cosa.']]},
   {obj:'Cruza el río y habla con Najt, el maestro de escribas, junto al Rameseo',npc:'najt',scene:[
    ['Najt','¡Silencio ahí atrás! … ¿Qué es esto? ¿Un gato? ¿Me interrumpes por un…? Espera. Dale la vuelta.'],
    ['','Acerca la piedra a los ojos. Los alumnos aprovechan para pegarse.'],
    ['Najt','No es suciedad, es letra corriente, de la que se escribe deprisa. Los signos con pájaros y ojos son para los muros. Para un recado se usa esto.'],
    {who:'Najt',ask:'A ver si escuchas: ¿en qué se diferencian las dos escrituras?',a:['Una es para los muros y la otra, más rápida, para el día a día','Una es de hombres y la otra de mujeres','Una es egipcia y la otra extranjera'],ok:'Bien. Es la misma lengua con dos ropas: la de fiesta y la de trabajar.',ko:'No. Piensa: ¿pintarías tú un halcón con todas sus plumas para apuntar tres panes?'},
    ['Najt','Leo: «Año 24, segundo mes de la cosecha, día 6. Hecho por el escriba de los contornos Pashed. Para {mi hijo/mi hija}. Que esté bien. Que esté vivo».'],
    ['','Te tienes que sentar. Año 24: hace seis años. «Que esté vivo». Lo había escrito en todas, y nadie en tu casa sabía leerlo.'],
    ['Najt','«Escriba de los contornos» es el que traza las figuras en las paredes. Y Pashed es nombre de aquí: algo así como «el salvado». Se lo pondrían al llegar. Solo hay un sitio donde trabajen esos dibujantes: el pueblo del valle pequeño, detrás de esa colina.']]},
   {obj:'Entra por la puerta del pueblo de los artesanos y lee su estela',sign:'deir_medina',scene:[
    ['','Una calle sola, casas pegadas, una puerta al norte. Niños, burros, olor a pan. En un umbral hay un gato de verdad: flaco, rayado, con cara de pocos amigos. Te mira como si llegaras tarde.'],
    {choose:[['Rascarle la cabeza',[['','Se deja. Y luego te muerde, sin apretar. Lleva una mancha de ocre en la oreja: alguien lo ha usado de modelo.']],'gato'],['Decirle buenos días',[['','Bosteza. Lleva una mancha de ocre en la oreja: alguien lo ha usado de modelo.']],'gato']]}]}],
  end:'Tu padre tiene por fin un nombre: Pashed, «el salvado», escriba de los contornos. Todas las lascas decían lo mismo por detrás, y nadie os lo había leído.',
  learn:'Los jeroglíficos se usaban en monumentos y textos sagrados. Para lo cotidiano se escribía en hierático, una letra rápida derivada de ellos. Leía muy poca gente. Los dibujantes de Deir el-Medina se llamaban sesh qed, «escribas de los contornos», y casi todos sabían leer.'+TS_SRC('El Pashed de esta historia es inventado; en Deir el-Medina vivió de verdad un Pashed, y su tumba (TT3) está pintada. La carta real que inspira la historia es la del dibujante Pay a su hijo (óstracon Berlín P 11247).')},
 {cat:'Arte',title:'El pueblo de una sola puerta',
  intro:'Aquí viven los que hacen las tumbas de los reyes: canteros, escultores, dibujantes y sus familias. El rey les paga en grano y les manda agua, pescado y ropa. A cambio trabajan en el Gran Lugar. En un pueblo tan pequeño todos saben todo. Por eso extraña tanto que nadie quiera hablar.',
  steps:[
   {obj:'Pregunta por Pashed a Ramose, el escriba de la Tumba',npc:'ramose',h:9,scene:[
    ['Ramose','Pashed. … Ese nombre ya no está en mi lista.'],
    ['','Lo dice sin levantar la vista. Pero ha dejado de escribir.'],
    ['Ramose','Entró de peón el año 11. Un extranjero. Molía colores. El maestro lo vio dibujar en una lasca durante el descanso, y a los dos años trazaba reyes en la pared. Tenía la mejor mano del lado izquierdo.'],
    ['Ramose','El año 26 faltó cuatro días seguidos. El quinto se había ido, con la niña. Yo apunto las faltas y los motivos: uno está malo, a otro le ha picado un escorpión, otro hace cerveza para una fiesta. En la línea de Pashed no puse nada.'],
    {who:'Ramose',ask:'La cuadrilla trabaja en dos mitades. ¿Sabes por qué las llamamos «izquierda» y «derecha»?',a:['Como en un barco: cada mitad trabaja en su lado de la tumba','Porque unos son zurdos','Por la orilla del río en la que nacieron'],ok:'Como los remeros, sí. A la cuadrilla se la llama «la tripulación».',ko:'No. Piensa en remeros sentados a los dos lados de un barco.'},
    ['Ramose','No puedo decirte más. Hay un asunto… un asunto de cobre. Pregunta a quien quieras, pero no me preguntes a mí.']]},
   {obj:'Entra en la casa del artesano y lee su estela',sign:'casa_artesano',scene:[
    ['','La sala, el banco de adobe, la escalera a la azotea. En una pared, a la altura de tu rodilla, hay un gato pintado. Y otro un poco más arriba. Y otro.'],
    ['','Son marcas, como las que se hacen para ver cuánto crece alguien. Junto a cada una hay un signo que ya conoces: el trono. Con él se escribe el nombre de Iset.'],
    ['','«Con la niña», ha dicho Ramose. Tu padre tuvo aquí otra familia. Y tú tienes una hermana.'],
    {choose:[['Alegrarte',[['','Una hermana. Que corre como una liebre, dibuja narices enormes y sabe perfectamente quién eres.']],'alegria'],['Enfadarte',[['','Veinte años mandando gatos, y ni una palabra de esto. Respiras hondo. Quizá sí lo decía, por detrás de alguna lasca, y nadie supo leerlo.']],'enfado']]}]},
   {obj:'Habla con Nodyemet, «la que sabe»',npc:'nodyemet',scene:[
    ['Nodyemet','Has tardado. No, no soy adivina: tienes su frente.'],
    ['Nodyemet','Su mujer era lavandera. Reía mucho. Se nos murió hace seis años, con las fiebres del verano. Ese mismo año él empezó a tropezar con los escalones.'],
    ['Nodyemet','Después faltó un cincel. El cobre es del rey, ¿entiendes? Se pesa cuando se entrega y se pesa cuando se devuelve. Dijeron que lo había cogido Pashed. Y él no dijo ni que sí ni que no. Se quedó callado. Aquí, callarse suena muy fuerte.'],
    ['Nodyemet','Yo no creo que lo cogiera. Pero lo que yo crea no pesa en la balanza. Vete a ver al maestro de obras del Rameseo: por sus manos pasa todo el cobre de esta orilla.']]}],
  end:'Tienes una hermana, Iset. Su madre murió, y tu padre se marchó del pueblo con una acusación encima: un cincel de cobre que no apareció. No se defendió. ¿Por qué?',
  learn:'Deir el-Medina es el pueblo mejor conocido del Egipto antiguo. Los artesanos trabajaban en dos equipos, «izquierda» y «derecha», y un escriba apuntaba cada día quién faltaba. Se conserva una de esas listas, del año 40 de Ramsés II, con los motivos: enfermedad, picadura de escorpión, elaborar cerveza, embalsamar a un pariente.'+TS_SRC('Óstracon Museo Británico EA 5634. Ramose es histórico: fue escriba de la Tumba desde el año 5 de Ramsés II.')},
 {cat:'Justicia',title:'El peso del cobre',
  intro:'Un cincel de cobre pesa como un puñado de cebollas y vale más que una cama. El rey los presta y el escriba los cuenta: tantos salen, tantos vuelven. Si uno falta, alguien responde. El año 26 respondió tu padre.',
  steps:[
   {obj:'Pregunta por los cinceles a Minmose, maestro de obras, en el Rameseo',npc:'minmose',h:10,scene:[
    ['Minmose','No te apoyes en eso. ¿Cinceles? El cobre es blando: un buen cantero embota uno en una mañana. Cuando no se pueden afilar más, vuelven aquí, se funden y salen nuevos.'],
    ['Minmose','Pero ojo. Nunca se funde uno solo: se juntan dos o tres gastados y sale uno grande, o dos pequeños, según lo que haga falta.'],
    {who:'Minmose',ask:'Entonces, si quiero saber si falta cobre, ¿qué tengo que mirar?',a:['El peso, no el número de cinceles','El número de cinceles, no el peso','El color del metal'],ok:'¡El peso! El número cambia cada vez que se enciende el horno. El peso, casi nada: el fuego se come solo una pizca.',ko:'Piénsalo. Entran tres gastados y sale uno grande. ¿Falta algo?'},
    ['Minmose','¿El año 26? Lo mío está en orden. Pero la copia buena la tiene el despacho del visir, en la otra orilla. Pregunta por Nebamón. Lleva comida.']]},
   {obj:'Cruza a la Ciudad y habla con Nebamón, el escriba del despacho del visir',npc:'nebamon',scene:[
    ['Nebamón','Año 26, año 26… Aquí está el 25, aquí el 27, y aquí mi almuerzo. ¡Ajá!'],
    ['Nebamón','«Lado izquierdo. Salen dos cinceles: uno de cuatro deben y otro de tres. Vuelve uno». Falta un cincel. Firmado: Penamón, ayudante del escriba.'],
    ['','Miras la línea de abajo. Hay un número que Penamón apuntó y que nadie volvió a leer: el peso del cincel que volvió.'],
    {who:'Nebamón',ask:'Pone «siete deben». Salieron uno de cuatro y otro de tres. ¿Qué quiere decir?',a:['Que los dos se fundieron juntos: no falta nada de cobre','Que falta un cincel de siete deben','Que alguien robó tres deben'],ok:'Cuatro y tres, siete… Por la pluma de Maat. No faltaba ningún cincel. ¡Eran los dos, en uno!',ko:'Suma lo que salió y compáralo con lo que volvió.'},
    ['Nebamón','Cuatro años lleva esto en mi estante, y nadie ha hecho la suma. Llévate una copia. Pero yo no puedo limpiar un nombre desde aquí: eso le toca al tribunal del pueblo.']]},
   {obj:'Lee la estela de la Ciudad, camino del muelle',sign:'ciudad',scene:[
    ['','En la pared de enfrente, muy abajo, alguien ha pintado un gato. Está parado delante de una casa, con una pata levantada, como si fuera a llamar a la puerta.'],
    ['','Sabes de quién es la casa. Es la de Jonsumes, el médico.'],
    ['','Iset no quiere hablar contigo. Pero te está dejando migas de pan.']]}],
  end:'Tu padre no cogió nada. Dos cinceles gastados se fundieron en uno de siete deben, y el ayudante contó piezas en vez de pesar cobre. Tienes la prueba. Falta la persona.',
  learn:'Las herramientas de cobre eran del Estado. Se pesaban al entregarlas y al devolverlas con piedras de peso guardadas por los escribas, y las gastadas se fundían. Un deben de cobre eran unos 91 gramos. También se contaban las mechas de las lámparas.'+TS_SRC('J. Černý, A Community of Workmen at Thebes in the Ramesside Period (1973). El caso del cincel es inventado. Hubo pleitos parecidos: en el óstracon Nash 1 se acusa a una mujer de quedarse con una herramienta de cobre (fines del siglo XIII a.C.).')},
 {cat:'Medicina y creencias',title:'Oscuridad en pleno día',
  intro:'Tu padre tropezaba con los escalones. Faltó cuatro días. No se defendió cuando lo acusaron. Y un gato pintado en una pared te señala la puerta de un médico.',
  steps:[
   {obj:'Pregunta a Jonsumes, el médico, en la Ciudad',npc:'jonsumes',h:9,scene:[
    ['Jonsumes','Un dibujante del oeste, sí. Vino el año 25 con una niña que le daba la mano. Pensé que la enferma era ella. Hasta que vi que era ella quien lo guiaba a él.'],
    ['Jonsumes','Le dije que mirara la lámpara. Me preguntó: «¿Cuál?».'],
    ['Jonsumes','Le puse lo que manda el libro: miel, ocre, pintura negra de la buena para los párpados. Alivia. Pero lo que él tenía es de lo que digo: «una dolencia con la que no puedo hacer nada». El polvo de la piedra, el humo de las lámparas, catorce años bajo tierra… No es el primero.'],
    {who:'Jonsumes',ask:'¿Por qué crees que no se lo contó a nadie?',a:['Porque un dibujante que no ve pierde su oficio, y mucha gente lo toma por un castigo de los dioses','Porque los médicos lo prohíben','Porque no le dolía'],ok:'Eso pienso yo también. Y se lo creyó. Me dijo: «Algo habré hecho». Yo le contesté que los ojos se gastan, como las sandalias. No me hizo caso.',ko:'Piensa en de qué vivía. Y en lo que diría la gente.'},
    ['Jonsumes','Me preguntó dónde rezaban los que no pueden pasar de la puerta del templo. Le dije que a la espalda de Karnak.']]},
   {obj:'Ve a la espalda del templo de Karnak, donde Amón escucha, y lee su estela',sign:'oido',scene:[
    ['','La gente deja aquí piedras con orejas grabadas, para que el dios oiga mejor. Hay docenas. Una te corta la respiración.'],
    ['','[[orejas]]Cuatro orejas y, debajo, un gato pequeño. Las líneas tiemblan. No está dibujado: está grabado a tientas, con los dedos siguiendo el surco.'],
    ['','Debajo pone, con letra de niña: «Amón, tú que escuchas al que calla: me haces ver la oscuridad en pleno día. Ilumíname, para que pueda verte».'],
    {choose:[['Dejar tu lasca junto a la suya un momento',[['','Las pones juntas. El gato que veía y el gato que ya no veía. Luego recoges la tuya: todavía la vas a necesitar.']],'ofrenda'],['Pasar el dedo por el surco del gato',[['','Lo sigues despacio, con los ojos cerrados. Así es como lo hizo él.']],'dedo']]}]},
   {obj:'Habla con Bakenjonsu, el segundo servidor de Amón',npc:'bakenjonsu',scene:[
    ['Bakenjonsu','Ah, el ciego de las orejas. Venía cada mañana, este invierno hizo cuatro años. No pedía ver. Pedía perdón, y no sabía decir de qué.'],
    ['Bakenjonsu','Un día se puso a cantar bajito, creyendo que estaba solo. Aquí uno nunca está solo. Le dije: «Los dioses te han cerrado una puerta. No te sientes delante de ella». Y lo mandé a Luxor, con las cantoras.'],
    ['Bakenjonsu','No me mires así. No sé si un dios castiga a un hombre quitándole los ojos. Sé que ese hombre necesitaba que alguien le dijera que ya había pagado.']]}],
  end:'Ahora lo entiendes. No dejó de mandarte dibujos porque te olvidara: dejó de ver. Y calló en el pueblo porque creía merecer lo que le pasaba.',
  learn:'Los dibujantes trabajaban a la luz de lámparas, entre polvo de caliza, y las enfermedades de los ojos eran corrientes. Hacia esta época aparecen estelas en las que alguien pide perdón a un dios. En una, Neferabu, de Deir el-Medina, dice que el dios Ptah le hizo «ver la oscuridad de día». Hoy sabemos que la ceguera no es un castigo; entonces mucha gente la vivía así.'+TS_SRC('Estela de Neferabu (Museo Británico EA 589). Carta de Pay, dibujante, a su hijo: le pide miel para los ojos, ocre y kohl, y le dice que busca su vista y no la encuentra (óstracon Berlín P 11247).')},
 {cat:'Historia',title:'La paz escrita en plata',
  intro:'Hace veinticinco años, Ramsés y el rey de Hatti lucharon en Qadesh. Hace nueve firmaron la paz, y el tratado se grabó en plata. ¿Qué tiene que ver un tratado entre reyes con un dibujante ciego? Más de lo que parece.',
  steps:[
   {obj:'Lee la estela de la batalla de Qadesh, en el pilono de Luxor',sign:'qadesh',h:10,scene:[
    ['','En la pared, el rey es enorme y vence él solo. Un viejo con una cicatriz en el brazo mira contigo.'],
    ['Un veterano','Yo estaba allí. A mí no me han pintado. Aquello no lo ganó nadie: por la noche contamos a los que faltaban, ellos los suyos y nosotros los nuestros.'],
    ['Un veterano','La paz me gusta más. Pero la paz no queda bien en una pared.']]},
   {obj:'Habla con Henuttaui, la cantora de Amón, en Luxor',npc:'henuttaui',scene:[
    ['Henuttaui','¿Pashed? Lo tuve aquí tres inviernos. Llegó sin saber coger un arpa, y con unas manos… Las manos de alguien que ha pasado la vida haciendo líneas. Tocaba como si dibujara.'],
    ['','[[arpa]]Te enseña una lasca que guarda en la caja del sistro. El trazo es el de Iset.'],
    ['Henuttaui','Ahora canta en los banquetes de las familias, junto a las tumbas. Muchos arpistas son ciegos; la gente dice que oyen mejor. No sé si es verdad. Sé que él oye venir a la niña antes que yo.'],
    ['Henuttaui','Estará en la fiesta del Valle, en la otra orilla. Pero no irá al pueblo. Le he dicho mil veces que hable con ellos. Dice que un acusado que huye no puede volver.'],
    {choose:[['«Tengo la prueba de que no cogió nada»',[['Henuttaui','Entonces no me la des a mí. Dásela a ellos, y delante de todos. Un nombre se ensucia en público, y se limpia en público.']],''],['«¿Y si no quiere verme?»',[['Henuttaui','Cada noche, al acabar, pregunta si ha llegado algún barco de {T}. Cada noche, {N}.']],'']]}]},
   {obj:'Vuelve al muelle y pregunta a Abdi por el tratado con Hatti',npc:'abdi',scene:[
    ['Abdi','¿El tratado? ¡Pues claro que lo conozco! Traduje para uno de los enviados. Bueno: le busqué alojamiento.'],
    ['Abdi','Los dos reyes se prometen paz para siempre y ayuda si atacan al otro. Y luego hay una parte que me sé de memoria. Los que huyeron de un país al otro serán devueltos. Pero escucha: «que no se les acuse de su falta, que no se destruya su casa, ni a su mujer ni a sus hijos; que no se les haga daño en los ojos, ni en los oídos, ni en la boca, ni en las piernas».'],
    {who:'Abdi',ask:'¿Qué hicieron los reyes con los que habían huido?',a:['Prometieron que podrían volver sin castigo','Los declararon enemigos para siempre','Se olvidaron de ellos'],ok:'¡Volver sin castigo! Lo escribieron en una tablilla de plata, con los dioses de los dos países por testigos.',ko:'No, no. Escucha otra vez la última parte: ojos, oídos, boca, piernas…'},
    ['Abdi','Si dos reyes que se han hecho la guerra pueden perdonar al que huye, digo yo que un pueblo de setenta casas también podrá. Díselo así. Dilo despacio y con cara seria.']]}],
  end:'Tu padre es arpista. Cantará en la fiesta del Valle. No vuelve al pueblo porque cree que un fugitivo no puede volver. Vas a demostrarle que sí.',
  learn:'El tratado entre Ramsés II y Hattusili III (año 21, hacia 1259 a.C.) es el acuerdo de paz más antiguo del que se conservan las versiones de las dos partes: en jeroglíficos en Karnak y en el Rameseo, y en acadio en tablillas de Hattusa. Una de sus cláusulas protege a los fugitivos devueltos: ni ellos, ni su familia, ni su casa sufrirán daño.'+TS_SRC('K. A. Kitchen, Pharaoh Triumphant (1982). Qadesh fue el año 5 (hacia 1274 a.C.) y terminó sin un vencedor claro. Los arpistas ciegos aparecen en muchas tumbas; no sabemos si todos lo eran de verdad.')},
 {cat:'Justicia',title:'Ante el pueblo',
  intro:'El tribunal de Deir el-Medina se reúne en un día de fiesta, en la calle o a la puerta de la capilla. No hay jueces de oficio: son el capataz, el escriba y los vecinos de más respeto. Hoy hay un asunto viejo. Lo traes tú.',
  actors:[tsAct('pena','npc:ramose',4,3,-1.6)],
  steps:[
   {obj:'Pide a Ramose que reúna al tribunal del pueblo',npc:'ramose',h:9,scene:[
    ['Ramose','¿El cincel del año 26? Eso está cerrado.'],
    ['Ramose','… No. No está cerrado. Dejé la línea en blanco porque no me salía la mano. Siéntate ahí. Voy a llamarlos.'],
    ['','Sale gente de todas las puertas. Nodyemet trae un taburete y lo pone en primera fila. Un hombre canoso se queda de pie, al fondo. Es Penamón.'],
    ['Ramose','Aquí habla quien quiere, hombre o mujer, de aquí o de fuera. ¿Quién acusa? Nadie. ¿Quién defiende a Pashed? {Este/Esta}, que dice ser {su hijo/su hija}.'],
    {who:'Ramose',ask:'Te escuchamos. ¿Qué es lo primero que quieres enseñar?',a:['La copia del registro: salieron cuatro y tres deben, y volvieron siete','La lasca con el gato','El tratado del rey con Hatti'],ok:'Cuatro y tres, siete. … Que alguien traiga la balanza. Ahora mismo.',ko:'Es bonito, pero no prueba nada. ¿Qué dice el cobre?'},
    ['','Traen el cincel grande. Lo ponen en un plato; en el otro, las piedras de peso. La balanza se queda quieta, y nadie respira. Siete.']]},
   {obj:'Habla con Penamón',actor:'pena',scene:[
    ['Penamón','Conté piezas. Salieron dos, volvió una. Lo apunté así. A los pocos días, cuando ya se había ido, volví a mirar el peso y me di cuenta.'],
    ['Penamón','No dije nada. Cada mes que pasaba era más difícil decirlo. Tengo cuatro hijos. Cuatro años llevo viendo esa línea en blanco.'],
    {choose:[['«Podías haberlo dicho»',[['Penamón','Sí. Todos los días. … Todos los días.']],'duro'],['«Gracias por decirlo ahora»',[['','Se tapa la cara con las manos. Nodyemet, sin decir nada, le acerca el taburete.']],'perdon']]},
    ['Ramose','Penamón jurará por el rey, delante de todos, que se equivocó, y lo dirá en la calle en voz alta. Y dará a Pashed el grano de los meses que perdió. ¿Os parece justo?'],
    ['','Un murmullo largo. Es un sí.']]},
   {obj:'El pueblo quiere que también hable el dios: ve a las tumbas de los artesanos y lee su estela',sign:'tumbas_artesanos',scene:[
    ['','Sacan de la capilla la imagen de Amenhotep, el rey que hace casi tres siglos fundó el pueblo, según cuentan. Ocho hombres la llevan a hombros.'],
    ['Ramose','Señor nuestro: ¿es inocente Pashed?'],
    ['','La imagen se queda quieta. Luego los ocho dan un paso adelante, y otro. Todos a la vez. El dios dice que sí.'],
    {who:'Nodyemet',ask:'¿Y tú qué crees que ha pasado ahí?',a:['Que el pueblo entero quería decir que sí, y lo ha dicho con los pies del dios','Que la estatua anda sola','Que alguien ha hecho trampa'],ok:'Mírala, qué lista es la gente de fuera. Sea el dios o seamos nosotros, desde hoy nadie podrá decir lo contrario.',ko:'Mmm. Mira las caras de los que la llevan.'},
    ['Ramose','Año 30. Pashed, escriba de los contornos. Motivo de la falta: «Se le ha llamado para que vuelva». … Ya está. Ya no hay ninguna línea en blanco.']]}],
  end:'El nombre de tu padre está limpio, en el registro y en la calle. Penamón ha dicho la verdad cuatro años tarde. Solo queda decírselo a él.',
  learn:'En Deir el-Medina juzgaba los pleitos un tribunal de vecinos, la qenbet, y las mujeres podían acusar, defenderse y testificar. Se juraba «por la vida del rey». Cuando no había acuerdo, se preguntaba al oráculo de Amenhotep I: la imagen avanzaba o retrocedía a hombros de sus porteadores.'+TS_SRC('A. G. McDowell, Jurisdiction in the Workmen\'s Community of Deir el-Medîna (1990). Los castigos reales podían ser duros: golpes, multas del doble o el triple. En este caso inventado se ha preferido una reparación.')},
 {cat:'Religión y mitos',title:'Haz un día feliz',
  intro:'Es la noche de la Bella Fiesta del Valle. Amón ha cruzado el río para visitar los templos del oeste, y las familias suben a las tumbas con pan, flores y lámparas. Se cena con los que ya no están. Desde la otra orilla parece que las estrellas hayan bajado a la montaña.',
  actors:[tsAct('iset','place:nobles',5,5,-2.4),tsAct('pash','place:nobles',-4,7,2.2)],prep:()=>{tsMenuda();tsNoche();tsArpista();},
  steps:[
   {obj:'Pregunta a Ipi, el embalsamador, por el camino de las tumbas',npc:'ipi',h:18.2,scene:[
    ['Ipi','Hoy no huelo a resina: huelo a loto. Es fiesta. ¿Subes a las casas de eternidad? Es por ahí, donde las lámparas.'],
    ['Ipi','¿Que si no da pena? Un poco. Pero mira: los muertos necesitan dos cosas. Que alguien les ponga un pan de vez en cuando, y que alguien diga su nombre. Lo demás son vendas.'],
    {who:'Ipi',ask:'Por eso escribimos el nombre en todas partes. ¿Sabes qué pasa si se borra?',a:['Que esa persona muere otra vez, porque nadie puede llamarla','Que hay que pagar una multa','Nada'],ok:'Eso es. Así que has hecho más que limpiar una cuenta de cobre. Le has devuelto el nombre a un hombre. Anda, sube.',ko:'Piensa en lo que has hecho tú esta semana, preguntando por un nombre.'}]},
   {obj:'Sube a las casas de eternidad, en la ladera, de noche',go:'place:nobles',r:26,h:20.5,scene:[
    ['','Lámparas por toda la ladera. Olor a pan, a cebolla, a flores de agua. Niños que corren entre las esteras. Y por encima de las voces, un arpa.'],
    ['El arpista','Haz un día feliz. Ponte mirra en la cabeza, vístete de lino fino. Sigue a tu corazón mientras vivas.'],
    ['El arpista','Los que hicieron casas, ya no están sus casas. He oído las palabras de los sabios, y sus muros han caído. Nadie vuelve de allí para contarnos cómo están.'],
    ['El arpista','Así que haz un día feliz, y no te canses de él. Mira: nadie se lleva lo suyo. Mira: nadie que se fue ha vuelto.'],
    ['','«Nadie que se fue ha vuelto». La voz se le quiebra justo ahí. Siempre en ese verso, te dirá luego Iset.']]},
   {obj:'Habla con Iset',actor:'iset',scene:[
    {if:'saludo',then:[['Iset','Tú me saludaste el primer día. Casi te lo digo entonces.']],else:[['Iset','Has tardado. Te dejé un gato en cada esquina.']]},
    ['Iset','Me hizo jurar que no diría a nadie dónde está. Yo no he dicho nada. He dibujado. Dibujar no es decir.'],
    ['Iset','Me hablaba de ti, ¿sabes? Todas las noches. «Muy lejos de aquí tienes {un hermano/una hermana}. A estas horas estará durmiendo». Yo te tenía una rabia… y me moría por conocerte.'],
    ['','Le cuentas lo del cincel, lo de la balanza, lo del dios que dio un paso adelante. Iset aprieta los labios y mira al cielo para que no se le caiga nada de los ojos.'],
    ['Iset','Ve. Yo voy detrás. No le digas quién eres. Él lo va a saber. Sabe las cosas con las manos.']]},
   {obj:'Acércate al arpista',actor:'pash',scene:[
    ['','Es un hombre de pelo blanco. Tiene los ojos abiertos y quietos. Las manos descansan en las cuerdas.'],
    ['Pashed','¿Otra canción? Esta noche invita el dios.'],
    ['','No te sale la voz. Le pones la lasca en la palma.'],
    ['','[[gato]]La reconoce por el borde. Pasa el pulgar por la cola del gato, por el cayado, por el ganso de atrás, el que siempre le salía mal. La mano empieza a temblar.'],
    ['Pashed','Esta es la última que hice viendo. ¿Quién te la ha…? ¿De dónde…?'],
    ['','Y tú, en la lengua de {T}, dices la única palabra que hace falta: «Padre».'],
    ['Pashed','… {N}.'],
    ['','No dice nada más en mucho rato. Te busca la cara con los dedos: la frente, las cejas, la barbilla. Está dibujándote.'],
    {choose:[['«¿Por qué no me avisaste?»',[['Pashed','¿Para qué querías un padre que no ve? Pensé: que me recuerde haciendo gatos. Fui un tonto. Se puede ser ciego de muchas maneras.']],'pregunta'],['No decir nada',[['Pashed','Estás {crecido/crecida}. Perdóname. Tenía que haberte visto crecer, y te mandé gatos.']],'silencio']]},
    ['','Iset se sienta al otro lado. «Padre, no te lo vas a creer», dice. «Dos cinceles hacen uno». Y él, por primera vez en cuatro años, se echa a reír en voz alta.']]}],
  end:'Has encontrado a tu padre. Es ciego, toca el arpa y tiene una hija que dibuja como él. Cenáis los tres en la misma estera, con un plato de más para las que faltan: tu madre y la de Iset.',
  learn:'En la Bella Fiesta del Valle, Amón cruzaba a la orilla oeste y las familias cenaban junto a sus tumbas. En algunas se copiaron «cantos del arpista», que invitan a disfrutar de la vida porque nadie vuelve del más allá para contarlo. Otros cantos, en cambio, defienden que la otra vida es la buena: los egipcios también discutían de esto.'+TS_SRC('El canto está resumido del Canto de Intef (Papiro Harris 500, copia de época ramésida). M. Lichtheim, Ancient Egyptian Literature I (1973). En el año del juego no hace falta que sea esta fecha: la Historia tiene su propio calendario.')},
 {cat:'Arte',title:'Una línea detrás de otra',
  intro:'Amanece. Pashed quiere volver al pueblo, y quiere entrar por la puerta, de día, contigo a un lado y con Iset al otro. Tiene una cosa pendiente, dice: una pared a medias.',
  actors:[tsAct('iset','place:casa_artesano',0,-8,0.1),tsAct('pash','place:casa_artesano',0,-5.5,3.1)],prep:tsMenuda,
  steps:[
   {obj:'Acompaña a tu padre al pueblo: habla con él junto a la casa del artesano',actor:'pash',h:7,scene:[
    ['','La calle está llena. Nadie dice nada. Entonces una lavandera vieja empieza a dar palmas, y las palmas corren de puerta en puerta. El gato flaco se le restriega en las piernas como si se hubiera ido ayer.'],
    ['Pashed','Aquí hay una pared que dejé a medias. Está la figura cuadriculada, en rojo. Yo ya no la veo. Pero me la sé. Iset pondrá la mano, y tú contarás los cuadros.'],
    {who:'Pashed',ask:'Una figura de pie: de la planta del pie al nacimiento del pelo, ¿cuántos cuadros?',a:['Dieciocho','Diez','Los que quepan'],ok:'Dieciocho. Siempre dieciocho, sea un rey o un aguador. Por eso puedo dibujarlo sin verlo: los números no necesitan luz.',ko:'No, no. Es la primera cosa que se aprende aquí. Más de diez, y siempre los mismos.'},
    ['Pashed','Rodilla en el seis. Hombros en el dieciséis. Ahora una línea, sin levantar la mano. ¿Tiembla? No importa. Detrás viene otra.']]},
   {obj:'Mira lo que ha dibujado Iset',actor:'iset',scene:[
    ['','[[fin]]No es un rey. En la esquina de la pared, donde nadie lo verá, Iset ha dibujado tres gatos. Uno acaba de llegar de viaje. Otro toca el arpa. El pequeño lleva un pincel.'],
    ['Iset','El ganso soy yo también. No me decidía.'],
    ['Pashed','¿Está bien? Decidme la verdad.'],
    {choose:[['«Está bien. Menos el ganso de atrás»',[['Pashed','¡Siempre el de atrás! Es de familia.']],''],['«Es el mejor de todos»',[['Pashed','Eso me lo dices porque no veo. … Dímelo otra vez.']],'']]},
    ['Iset','¿Y ahora qué, {N}? El barco de {T} sale con la luna nueva. Abdi ha preguntado si guarda un sitio. O dos. O tres.']]},
   {obj:'Baja al muelle y habla con Abdi: hay que decidir',npc:'abdi',h:17,scene:[
    ['Abdi','El viento del norte empuja hacia arriba y la corriente lleva hacia abajo. Este río está hecho para ir y para volver. Lo que no hace es decidir por ti.'],
    ['Pashed','Quise volver muchas veces. Luego quise que vinieras. Haz lo que quieras tú, y no lo que yo no supe hacer.'],
    {who:'Abdi',txt:'¿Qué le digo al capitán?',choose:[
     ['«Volvemos los tres a {T}»',[['Abdi','Tres sitios, entonces, y un arpa. El arpa paga medio.'],['Iset','¿En {T} hay gatos?'],['Pashed','Hay de todo. Hay hasta una abuela con mucho que decirme.']],'volver'],
     ['«Yo vuelvo. Pero volveré cada año»',[['Pashed','Entonces los dibujos los mandas tú.'],['Iset','Y yo te corrijo los gansos.']],'ida'],
     ['«Me quedo en Tebas»',[['Abdi','¡Ja! Otro más para la calle de los de fuera. Escríbele a tu abuela. Esta vez, que se lo lea alguien.'],['Iset','El cuarto de arriba de Merit está libre. Ya lo he preguntado.']],'quedar']]}]}],
  end:'Veinte años, un río y una suma que nadie hizo. Tu padre empezó dibujando un gato para pagar un pan, y ese gato te ha traído hasta aquí.',
  learn:'Los artistas egipcios encajaban las figuras en una cuadrícula: dieciocho cuadros desde la planta del pie hasta el nacimiento del pelo. El dibujo se hacía en equipo: boceto en rojo, corrección en negro, talla y color. Casi nunca se firmaba; aun así, en las lascas del pueblo asoma la mano de cada uno.'+TS_SRC('G. Robins, Proportion and Style in Ancient Egyptian Art (1994). Se conocen los nombres de muchos dibujantes de Deir el-Medina, pero pocas veces se sabe quién pintó cada pared.')}];
const TS_FIN={volver:'Os embarcáis los tres. En {T}, tu abuela mira a Pashed un buen rato, le da una bofetada muy floja y luego no lo suelta en toda la tarde. Iset aprende la lengua en un mes y dibuja a todo el pueblo con la nariz enorme.',
 ida:'Te vas con la luna nueva, y vuelves al año siguiente, y al otro. Entre viaje y viaje, el barco lleva lascas en las dos direcciones. Por detrás, con letra cada vez mejor, siempre pone lo mismo: «Que esté bien. Que esté {vivo/viva}».',
 quedar:'Te quedas. En el registro de la calle de los de fuera hay un nombre nuevo, {E}. Tu abuela recibe una lasca con cuatro gatos y, por detrás, una carta larga. Esta vez Abdi ha pagado a un marinero que sabe leer.'};
storyFinale=function(){const f=state.story.f||{},k=f.quedar?'quedar':f.ida?'ida':'volver';if(!state.story.fin){state.story.fin=k;save();}
  ui='dialog';dlg={n:null,story:1};releasePointer();$('dGlyph').textContent='𓋹';setName('Fin de la historia');$('dTitle').textContent='El gato y los gansos';
  $('dBody').innerHTML=tsT('[[fin]]<p>'+TS_FIN[k]+'</p><p>Has recorrido Tebas entera buscando a una persona: el mercado y la escuela, el taller y el tribunal, los templos y las tumbas. La han hecho gente que casi nunca sale en los muros: panaderas, barqueros, tejedoras, dibujantes.</p><p class="sub">La carta de Pay a su hijo existe. En ella le pide miel para los ojos y le recuerda que es su padre. No sabemos si el hijo contestó.</p>');
  const o=$('dOpts');o.innerHTML='';const b=document.createElement('button');b.innerHTML='<span class="n">1</span><span>Seguir en la ciudad</span>';b.onclick=closeDialog;o.appendChild(b);$('dialog').hidden=false;setTimeout(()=>b.focus({preventScroll:true}),30);};

// ---------------------------------------------------------------- arranque, viaje rápido, cartel y diario
const tsDone=()=>storyOn()&&state.story.ch>=STORY.length;
startStory=function(){STORY=STORY_TEBAS;
  if(!/-historia$/.test(SAVE_KEY)){SAVE_KEY+='-historia';loadState();}
  state.steps._off=1;if(!state.story||typeof state.story.ch!=='number')state.story={ch:0,st:0,f:{},done:0};state.story.f=state.story.f||{};state.tut=state.tut||1;
  if(!state.pos){const p=stAnchor([TEB_I.x-4,TEB_I.z-152]),f=findFree(p.x,p.z,0.6);player.x=f[0];player.z=f[1];}
  npcObjs.forEach(n=>{n.mk.visible=false;});signObjs.forEach(s=>{s.mk.visible=!state.places.includes(s.data.id);});hudKey='';
  {const t=document.querySelector('#journal [data-tab="steps"]');if(t){const l=t.querySelector('.tl');if(l)l.textContent='Capítulos';t.setAttribute('aria-label','Capítulos');t.title='Capítulos';}}
  const nuevo=!pjz();startGame();if(!nuevo)storyResume(state.story.st===0);};
$('goStory').onclick=()=>startStory();
{const f=pjDlg;pjDlg=function(done){return f(()=>{if(storyOn())setTimeout(()=>storyResume(true),400);else if(done)done();});};}
{const f=storyNext;storyNext=function(){const r=f.apply(this,arguments),e=$('dName');if(e&&/óbolos/.test(e.textContent))e.textContent=e.textContent.replace(/\+\d+ óbolos/,'+5 medidas de grano');return r;};}
{const f=updateStats;updateStats=function(){f.apply(this,arguments);if(!storyOn()||TVJ.ruta)return;$('objective').innerHTML=tsDone()?'<b>Historia terminada</b><br><span class="sub">La ciudad sigue abierta. En la portada, «Libre» empieza una vida propia.</span>':storyStatus()+'<br><span class="sub">G: ir hasta allí · J: capítulos</span>';};}
storyTravel=function(a,dx,dz){const p=stAnchor(a);if(!p)return;const f=findFree(p.x+(dx||4),p.z+(dz||4),0.6);player.x=f[0];player.z=f[1];player.feet=floorAt(f[0],f[1]);player.camY=player.feet+player.eye;player.vy=0;player.yaw=Math.atan2(player.x-p.x,player.z-p.z);};
storyGo=function(){const t=storyTarget();if(!t)return;const d=Math.hypot(t.x-player.x,t.z-player.z);if(d<60){toast('Ya estás cerca: sigue el rombo ◆ de la brújula.');return;}
  const rio=(player.x-TEB_I.x<TB.nx)!==(t.x-TEB_I.x<TB.nx);storyTravel(()=>t,4,5);clock.h=Math.min(clock.h+(rio?1:0.5),21);updateSky();toast('<span class="label">'+(rio?'Cruzas el río en la barca de Hori':'Un arriero te deja montar en su burro')+'</span><br>'+(rio?'Y luego, un rato a pie.':'Llegas en un momento.'));};
storyJournal=function(){const c=state.story;
  return '<p style="margin:0 0 12px;max-width:68ch;line-height:1.5">«El gato y los gansos»: buscas a tu padre, que se marchó a Tebas hace veinte años. Sigue el rombo ◆ de la brújula y el objetivo de arriba a la izquierda.</p><div class="entries">'+
   STORY.map((h,i)=>{const ok=i<(c.done||0),cur=i===c.ch;return '<div class="entry'+(ok||cur?'':' locked')+'"><span class="label">Capítulo '+(i+1)+' · '+h.cat+(ok?' · completado ✓':cur?' · en curso':'')+'</span><h3>'+(ok||cur?h.title:'Por descubrir')+'</h3><p>'+(ok?h.learn:cur?(curStoryStep()?curStoryStep().obj:''):'Completa el capítulo anterior.')+'</p></div>';}).join('')+'</div>';};
