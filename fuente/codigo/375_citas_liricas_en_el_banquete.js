// ============================================================ CITAS LÍRICAS EN LOS BANQUETES (12/12)
// En los dos banquetes del juego (216, el simposio con preguntas y kótabos; 332 J4, el banquete con anfitrión) llega el momento de las
// canciones: en Atenas los invitados se pasan una rama de mirto y quien la recibe canta un escolio (Plutarco, Charlas de sobremesa I 1, 5);
// en Roma se recitan versos entre plato y plato (Plinio el Joven, Cartas I 15). Se eligen 4 de cada lista (dos que encajan, una regular y
// una que no), cambiando de un día a otro. Cada opción: [lo que eliges, puntos 0-2, lo que pasa con la cita y su fuente].
// Prefijo lir, objeto LIR.
const LIR={
  atenas:{intro:'Llega la hora de las canciones. Los invitados se pasan una rama de mirto: quien la recibe canta un escolio, una canción de banquete. Ahora te toca a ti.',
    L:[
    ['Cantar el escolio de la salud',2,'«Lo mejor para un mortal es la salud; lo segundo, haber nacido hermoso; lo tercero, ser rico sin engaño; y lo cuarto, ser joven con los amigos.» Es un escolio ático que todos conocen: Platón lo cita en el Gorgias (451e). Te acompañan a coro.'],
    ['Cantar a Alceo: «el vino y la verdad»',2,'«El vino, querido muchacho, y la verdad…» (Alceo, fr. 366). Alguien sigue con otro verso suyo: «el vino es la mirilla por la que se ve al hombre» (fr. 333). Los poemas de Alceo y de Anacreonte se cantaban en los banquetes de Atenas.'],
    ['Cantar unos versos de Safo',2,'«Unos dicen que lo más hermoso sobre la negra tierra es un ejército de jinetes, otros de infantes, otros de naves; yo digo que es lo que uno ama.» (Safo, fr. 16). Sus canciones también se cantaban entre hombres: se contaba que Solón, ya viejo, oyó a su sobrino cantar una en un banquete y le pidió que se la enseñara, «para aprenderla y morir» (Eliano, en Estobeo III 29, 58).'],
    ['Recitar la elegía de Jenófanes sobre el buen banquete',2,'Jenófanes de Colofón describe el banquete ideal: el suelo limpio, las manos lavadas, una plegaria a los dioses, y después elogiar a quien, tras beber, recuerda cosas nobles, «no las batallas de Titanes, Gigantes o Centauros, invenciones de los antiguos» (Jenófanes, fr. B1). El simposiarca asiente: así debe ser una noche como esta.'],
    ['Empezar con Píndaro: «Lo mejor es el agua»',1,'«Lo mejor es el agua…» es el principio de la Olímpica I de Píndaro, una oda para un vencedor en Olimpia. Píndaro hablaba del agua como el primero de los elementos, pero dicho con la copa de vino en la mano, la mesa se ríe. Te salvas con el verso siguiente: «y el oro brilla como fuego en la noche».'],
    ['Recitar a Arquíloco y su escudo perdido',1,'«Algún tracio se ufana con mi escudo, que dejé sin querer junto a un matorral… Yo me salvé. ¡Qué me importa ese escudo! Ya me compraré otro no peor.» (Arquíloco, fr. 5). Unos se ríen; un veterano de la guerra de Corinto frunce el ceño: abandonar el escudo era la mayor deshonra. Se contaba que los espartanos echaron a Arquíloco de su ciudad por estos versos (Plutarco, Costumbres de los espartanos 239b).'],
    ['Recitar un pasaje atrevido de Eurípides',0,'La mesa se queda helada. Aristófanes lo puso en escena en Las nubes (1353-1376): un padre pide a su hijo que cante a Simónides con la lira o que recite a Esquilo, y el hijo, a la moda, suelta un pasaje escandaloso de Eurípides. Acaban discutiendo a gritos. Mejor algo que todos puedan corear.'],
    ['Pasar la rama sin cantar: «eso es de antes»',0,'Silencio incómodo: negarse a cantar es de mal educado. En Las nubes de Aristófanes, el joven Fidípides dice que cantar en el banquete es cosa de viejos, y su padre se indigna. Y Cicerón recuerda que a Temístocles, por rechazar la lira en un banquete, lo tuvieron por poco instruido (Tusculanas I 4).']]},
  roma:{intro:'Entre plato y plato, el anfitrión pide versos. En las cenas romanas se leía y se recitaba; en las casas ricas había un lector o un músico de lira contratado (Plinio el Joven, Cartas I 15). Ahora te mira a ti.',
    L:[
    ['Horacio: «carpe diem»',2,'«Mientras hablamos, habrá huido el tiempo envidioso: aprovecha el día, y fíate lo menos posible del mañana.» (Horacio, Odas I 11). Todos lo saben de la escuela, y varios lo dicen contigo.'],
    ['Horacio: «Nunc est bibendum»',2,'«Ahora hay que beber, ahora golpear la tierra con pie libre…» (Horacio, Odas I 37). Horacio imitaba aquí a Alceo, el lírico griego: «ahora hay que emborracharse». Todos levantan la copa.'],
    ['Unos versos sobre la brevedad de la vida',2,'«Ay, Póstumo, Póstumo, los años se escapan fugaces…» (Horacio, Odas II 14). Recordar la muerte para disfrutar del vino era un tópico del banquete: en la vajilla de plata de Boscoreale, junto a Pompeya, hay copas con esqueletos que brindan, y en el Satiricón de Petronio el rico Trimalción saca a la mesa un esqueleto de plata.'],
    ['Catulo: «Odio y amo»',1,'«Odio y amo. Quizá preguntes por qué lo hago. No lo sé, pero siento que ocurre, y me atormento.» (Catulo 85). Solo dos versos: la mesa se queda pensativa y alguien pide algo más alegre.'],
    ['Citar a Píndaro en griego',1,'En las casas cultas se presume de saber griego, pero el propio Horacio avisa de que quien intenta igualar a Píndaro es como Ícaro con alas de cera (Odas IV 2). Unos aplauden por cortesía; otros no han entendido nada.'],
    ['Sacar tu largo poema épico y leerlo entero',0,'Los invitados se miran. Los poetas que invitan a cenar para leer sus versos eran objeto de burla: unos años después, Marcial dirá que nadie quiere cenar con Ligurino, que lee sus poemas entre plato y plato (Marcial III 50).'],
    ['Negarte: «la poesía es cosa de griegos»',0,'Al anfitrión no le hace gracia: en una casa culta, los versos son parte de la cena. Aunque ya Cicerón bromeaba con que, aunque le doblaran la vida, no tendría tiempo de leer a los líricos (Séneca, Cartas a Lucilio 49, 5).']]}};
// cuatro de la lista: dos que encajan, una regular y una que no, en un orden que cambia cada día
function lirPick(ro){const L=LIR[ro?'roma':'atenas'].L,d=(typeof state!=='undefined'&&state.day)||1,r=k=>((d*9301+k*49297)%233280)/233280;
  const by=p=>L.filter(o=>o[1]===p).map((o,k)=>[o,r(k+p*7)]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
  const out=[...by(2).slice(0,2),by(1)[0],by(0)[0]].filter(Boolean);return out.map((o,k)=>[o,r(k+31)]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);}
// el momento de las canciones; fin(puntos, la opción elegida)
function lirSong(ro,fin){const P=lirPick(ro);
  jmDlg(ro?'📜':'🌿',ro?'Versos en la cena':'La rama de mirto',ro?'¿Qué recitas?':'¿Qué cantas?','<p>'+LIR[ro?'roma':'atenas'].intro+'</p>',
    P.map(o=>[o[0],()=>{const t=o[1]===2?'<p><b>Bien elegido.</b> ':o[1]===1?'<p>Pasable. ':'<p>Mala idea. ';jmDlg(ro?'📜':'🌿','','',t+o[2]+'</p>',[['Seguir',()=>fin(o[1],o)]]);}]));}
// 216: el simposio con preguntas canta antes del kótabos (en Roma, antes de los brindis finales)
{const f=lKottabos;lKottabos=function(ok){let done=false;try{return lirSong(lRo(),()=>{done=true;f(ok);});}catch(e){if(!done)return f(ok);}};}
