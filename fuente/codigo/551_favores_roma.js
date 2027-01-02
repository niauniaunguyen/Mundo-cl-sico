// ============================================================ LA BALANZA DE FAVORES (03/01) · modo Roma, prueba con tres personajes
// En Atenas se avanza convenciendo (550); en Roma, con favores. Junto al nombre, una balanza: a un lado lo que le debes; al otro, lo que te debe.
// No se trata de ganar, sino de que no se pare: pedir ata, devolver pronto ofende, recordar lo que te deben humilla, y quien da demasiado agobia.
// Las reglas salen de Séneca, Sobre los beneficios (leído en la traducción de A. Stewart, Project Gutenberg 3794): II 10 (quien da, que olvide; quien recibe,
// que recuerde; no recordar nunca lo dado) y IV 40 (quien tiene prisa por devolver no tiene ánimo de agradecido, sino de deudor).
// Los favores de uno abren la puerta de otro. Al final, cada cual puede «responder por ti». Publio Satrio Cándido es inventado.
// s: >0 te debe, <0 le debes. c: trato, de 0 a 3. Prefijo bzr; ?fav=0 (o ?nuevo=0) lo quita.
const BZR_OFF=/[?&](fav|nuevo)=0/.test(location.search);
const BZR={err:null,msg:null};
const BZR_C=['te conoce de vista','te saluda por tu nombre','cuenta contigo','podría responder por ti'];
const BZR_NPC={id:'satrio',name:'Publio Satrio Cándido',title:'Senador, patrono de media calle',glyph:'S',look:Object.assign({},TOGA,{hair:'#8d8a85',clavus:'lati'}),
 cat:'Sociedad',lesson:'Dar, recibir y devolver',where:'En el Celio, a la puerta de su casa, junto a Lucio Fabio',
 summary:'En Roma, un favor (beneficium) creaba un lazo que obligaba a las dos partes. Séneca le dedicó un tratado entero, Sobre los beneficios: quien da debe olvidarlo enseguida y no recordárselo nunca al otro; quien recibe no debe olvidarlo; y quien tiene prisa por devolver no es agradecido, solo quiere dejar de deber. Recomendaciones, préstamos, avales y testimonios circulaban por esa red, desde el emperador hasta el último cliente.',
 intro:'Buenos días. Ya he recibido a los de dentro; ahora bajo al Foro. Camina conmigo unos pasos, si quieres que te oiga. Y si te ven a mi lado, mejor para los dos.',
 topics:[['¿Cuántos clientes tienes?','Los bastantes para que mi calle esté llena al amanecer. A unos les doy unas monedas; a otros, un consejo; a otros, mi nombre en una carta. Lo último es lo que más vale, y lo único que no se compra.'],
  ['¿Y tú de quién eres cliente?','Sonríe sin enseñar los dientes. «Del césar, como todos. Le pedí un puesto para el hijo de un amigo. Me lo concedió. Desde entonces el hijo me debe a mí, el amigo también, y yo le debo a Tito. ¿Ves? Así se sostiene un imperio: con gente que no está en paz».'],
  ['¿Un favor es un préstamo?','No. El préstamo se devuelve y se acaba. El favor se devuelve y sigue. Lo escribió Séneca, que dio muchos consejos buenos y cobró muchos intereses altos.']],
 quiz:{q:'Según Séneca, ¿qué le pasa a quien tiene prisa por devolver un favor?',a:['Que no es agradecido: solo quiere dejar de deber','Que es el mejor de los amigos','Que no ha entendido cuánto costaba'],ko:'No. Séneca dice que quien corre a devolver tiene el ánimo de un deudor, no el de alguien agradecido.'}};
// pide: lo que puedes pedirle · da: lo que puedes hacer por él · w: peso · pre: [qué hace falta, qué dice si falta]
const BZR_D={
 cliente:{el:'Lucio Fabio',
  pide:[
   {id:'modales',w:1,t:'Que te enseñe a presentarte ante un senador',q:'una lección de modales',r:'Te enseña en la misma acera: dónde esperar, cuándo callar, cómo decir el nombre del otro antes que el tuyo. «Y no mires el reloj de sol. Nunca mires el reloj de sol».'},
   {id:'testigo',w:2,t:'Que sea testigo de un trato tuyo',q:'su palabra de testigo',r:'Pone su anillo de hierro en la cera, al lado del tuyo. «Ya está. Ahora, si mientes, mentimos los dos».'}],
  da:[
   {id:'carta',w:1,t:'Escribirle una carta a su hermana',q:'una carta a su hermana',r:'Él dicta y tú escribes. Dice que le va muy bien, que vive en un piso con vistas. Es el último piso. Escribes «con vistas».'},
   {id:'remiendo',w:1,cuesta:4,t:'Darle para el remiendo de la toga (4 sestercios)',q:'el remiendo de la toga',r:'Coge las monedas mirando a otro lado. Tú también miras a otro lado. Es la mejor manera de darlas.'},
   {id:'trabajo',w:2,t:'Hablarle de él a Hermeros, que busca quien le lleve las cuentas',q:'un trabajo con Hermeros',pre:['hermeros',1,'Para recomendarlo, Hermeros tiene que saber antes quién eres tú.'],r:'Se queda quieto. «¿Dos mañanas por semana? ¿Sentado?». Se ajusta la toga como si ya estuviera allí.'}],
  vuelve:'«¡Aquí estás! Te guardé el sitio en la cola de la harina desde antes del alba. No me lo habías pedido, ya lo sé».',vq:'el sitio en la cola',
  responde:'«¿Responder por ti? No tengo casas ni barcos. Tengo una toga y mi palabra. Pero si te llevan ante el pretor, allí estaré, el primero, con la toga planchada».',
  recuerda:'Se pone rojo hasta las orejas y te da cuatro monedas que no le sobran. No te vuelve a mirar en toda la mañana.'},
 hermeros:{el:'Hermeros',
  pide:[
   {id:'prestamo',w:2,da:20,t:'Un préstamo de 20 sestercios',q:'un préstamo de veinte sestercios',r:'Cuenta las monedas en voz alta para que lo oiga la calle. «¡Veinte! Y no me des las gracias tan bajito».'},
   {id:'aval',w:2,t:'Que te presente a su gente del puerto',q:'una presentación en el puerto',r:'Te lleva del brazo. «Este es amigo mío. Lo que le hagáis a él, me lo hacéis a mí». Lo dice seis veces, a seis personas distintas.'}],
  da:[
   {id:'vida',w:1,t:'Escuchar la historia de su vida, entera',q:'escuchar su vida entera',r:'El mercado de esclavos, el amo, los cinco barcos hundidos, los cinco barcos nuevos. Cuando acaba, el sol ha cambiado de lado. «Nadie la había escuchado hasta el final», dice.'},
   {id:'leer',w:1,t:'Leerle una carta de su socio de Puteoli',q:'leerle una carta de negocios',r:'Dice que es por la vista. Lees despacio. En la tercera línea hay una cifra mal sumada, y se la señalas con el dedo, sin decir nada delante de la gente.'},
   {id:'cena',w:3,t:'Llevarle su invitación a cenar al senador Satrio',q:'que un senador cene en su casa',pre:['satrio',1,'Para llevar la invitación, el senador tiene que recibirte a ti primero.'],r:'El senador ha dicho que sí. Hermeros no grita: es la primera vez que lo ves callado. Luego encarga cuatro jabalíes.'}],
  vuelve:'«¡Ya era hora! Te mandé un ánfora a casa y no estabas. Es de la buena, de la que no vendo».',vq:'un ánfora de la buena',
  responde:'«Si alguien te pide fianza, das mi nombre. ¿Sabes lo que vale mi nombre? Yo sí: me lo pusieron con un cartel al cuello. Ahora lo presto yo».',
  recuerda:'Abre la bolsa delante de todos. «Toma. ¡Toma! Creía que era un favor, y era una cuenta». Te paga de sobra, y eso es lo peor.'},
 satrio:{el:'Satrio Cándido',
  pide:[
   {id:'consejo',w:2,pre:['modales',0,'Un esclavo te corta el paso con mucha educación: «El señor no te conoce, y has hablado antes que él». Alguien de la cola sabrá cómo se hace esto. Lucio Fabio, por ejemplo.'],t:'Un consejo sobre un pleito',q:'un consejo para un pleito',r:'Te escucha andando. «No pleitees. Haz que él quiera un acuerdo. Y que te vean conmigo esta mañana: eso ayuda más que la ley».'},
   {id:'nota',w:2,pre:['modales',0,'«¿Una carta mía para quién?», pregunta, y el esclavo ya te está apartando. Lucio Fabio sabe cómo se pide esto.'],t:'Una carta de recomendación',q:'una carta de recomendación',r:'Dicta tres líneas. No dicen nada de ti, salvo que él te conoce. Con eso basta.'}],
  da:[
   {id:'foro',w:1,t:'Acompañarle hasta el Foro',q:'acompañarle al Foro',r:'Vais detrás de él, despacio, unos veinte. La gente se aparta y cuenta cuántos sois. Ahora entiendes para qué os quiere.'},
   {id:'recital',w:1,t:'Ir a escuchar sus versos y aplaudir',q:'aplaudir sus versos',r:'Son ciento cuarenta versos sobre una laguna. Aplaudes en tres sitios. Dos eran buenos.'},
   {id:'grano',w:2,t:'Conseguir que Hermeros abra su almacén de trigo al barrio',q:'trigo para el barrio',pre:['hermeros',2,'Hermeros no abre el almacén por cualquiera: antes tiene que contar contigo.'],r:'Hermeros ha puesto el trigo; Satrio, el nombre. El barrio da las gracias a Satrio. Hermeros lo sabe, y Satrio sabe que lo sabe.'}],
  vuelve:'«Ayer hablé de ti con alguien. No te digo con quién. Ya lo notarás».',vq:'unas palabras en el oído de alguien',
  responde:'«Puedes decir que eres de mi casa. Significa que lo que hagas mal lo pagaré yo. No lo digo a menudo, y no lo digo dos veces».',
  recuerda:'Hace una seña y el esclavo te entrega una bolsa. «Estamos en paz», dice. Nunca has oído una frase tan fría.'}};
const bzrz=()=>state.fav||(state.fav={});
const bzrP=id=>{const Z=bzrz();return Z[id]||(Z[id]={s:0,c:0,l:[],u:{},dp:0,dd:0,dv:0});};
const bzrHoy=()=>state.day||1;
function bzrPuede(){return !BZR_OFF&&MODE==='roma'&&!(typeof storyOn==='function'&&storyOn())&&!(typeof rtmClase==='function'&&rtmClase());}
function bzrQuien(id){return NPCS.find(n=>n.id===id);}
function bzrPeso(n){return n+(n===1?' favor':' favores');}
function bzrLado(z){const s=z.s,x=z.l.filter(e=>e.q===Math.sign(s)).map(e=>e.t),u=x.length?': '+x.slice(-2).join(' y '):'';return s>0?'Te debe '+bzrPeso(s)+u:s<0?'Le debes '+bzrPeso(-s)+u:z.c||z.l.length?'Estáis en paz':'Nada os une todavía';}
// la balanza: dibujo y, debajo, lo mismo con palabras
function bzrMide(id){const T=$('dTitle');if(!T)return;const z=bzrP(id);let e=$('bzrB');if(!e){e=document.createElement('div');e.id='bzrB';T.parentNode.appendChild(e);}e.hidden=false;
  const g=Math.max(-16,Math.min(16,z.s*5)),p=(n,c)=>{let h='';for(let i=0;i<Math.min(4,n);i++)h+='<rect x="'+(-16+i*8.5)+'" y="-8" width="7" height="7" rx="1.5" fill="'+c+'"/>';return h;};
  const dy=Math.sin(g*Math.PI/180)*62,pan=(x,y,k)=>'<g class="bzrP" style="transform:translate('+x+'px,'+y+'px)"><path d="M0-22L-17 0M0-22L17 0" stroke="#c9a24a" fill="none"/><path d="M-20 0H20Q14 8 0 8T-20 0Z" fill="#c9a24a"/>'+k+'</g>';
  e.innerHTML='<div class="bzrR"><span>Le debes</span><svg viewBox="-90 -14 180 62" width="150" height="52" aria-hidden="true"><path d="M0-8V44M-14 44H14" stroke="#c9a24a" stroke-width="3"/><g class="bzrV" style="transform:rotate('+g+'deg)"><path d="M-62 0H62" stroke="#e6c878" stroke-width="3"/></g><circle r="4" fill="#e6c878"/>'+pan(-62,-dy+24,p(Math.max(0,-z.s),'#d08a4a'))+pan(62,dy+24,p(Math.max(0,z.s),'#7fb069'))+'</svg><span>Te debe</span></div><div class="bzrT"><b>'+bzrLado(z)+'.</b> <span>'+(z.ok?'Responde por ti':'Trato: '+BZR_C[z.c])+'.</span></div>';}
function bzrQuita(){const e=$('bzrB');if(e)e.hidden=true;}
function bzrPon(id,html,ops){const n=bzrQuien(id);dlg={n:null,bzr:id};ui='dialog';releasePointer();$('dGlyph').textContent=n.glyph;setName(n.name,!HIST.has(id));$('dTitle').textContent='Favores entre vosotros';bzrMide(id);
  $('dBody').innerHTML='<div aria-live="polite">'+html+'</div>';$('dBody').scrollTop=0;const o=$('dOpts');o.innerHTML='';
  ops.forEach((p,i)=>{const b=document.createElement('button');b.innerHTML='<span class="n">'+(i+1)+'</span><span>'+p[0]+'</span>';if(p[1])b.onclick=p[1];else b.disabled=true;o.appendChild(b);});$('dialog').hidden=false;
  setTimeout(()=>{const b=o.querySelector('button:not(:disabled)');b&&b.focus({preventScroll:true});},30);}
// mueve la balanza y apunta qué; si cambia de lado, lo viejo queda saldado
function bzrMueve(z,w,q){const a=z.s;z.s=Math.max(-6,Math.min(6,a+w));if(!z.s)z.l=[{q:0}];else{if(Math.sign(a)!==Math.sign(z.s))z.l=[];if(Math.sign(w)===Math.sign(z.s))z.l.push({q:Math.sign(w),t:q});}}
function bzrTrato(z,d){const a=z.c;z.c=Math.max(0,Math.min(3,a+d));return z.c-a;}
function bzrDi(id,txt,por,d){save();const z=bzrP(id);bzrPon(id,'<p>'+txt+'</p><p class="sub"><b>'+(d>0?'El trato mejora: '+BZR_C[z.c]+'.':d<0?'El trato se enfría: '+BZR_C[z.c]+'.':'El trato sigue igual.')+'</b> '+por+'</p>',[['Seguir',()=>bzrMenu(id)]]);}
function bzrFalta(f){if(!f.pre)return null;const[k,c,t]=f.pre;if(k==='modales')return bzrP('cliente').u.modales?null:t;return bzrP(k).c>=c?null:t;}
function bzrPide(id,f){const z=bzrP(id),F=bzrFalta(f);if(F){bzrPon(id,'<p>'+F+'</p>',[['Seguir',()=>bzrMenu(id)]]);return;}
  const a=z.s;if(a-f.w<-4){const d=bzrTrato(z,-1);bzrDi(id,'Te escucha hasta el final y niega con la cabeza. «Otra vez será».','Pides sin haber devuelto nada. Un lazo que solo tira de un lado se rompe.',d);return;}
  z.dp=bzrHoy();z.u[f.id]=1;if(f.da){state.obols=(state.obols||0)+f.da;updateStats();}bzrMueve(z,-f.w,f.q);z.ds=bzrHoy();
  const d=a>=0?bzrTrato(z,1):0;bzrDi(id,f.r,d>0?'Aceptar un favor también ata: ahora tenéis algo en común.':a<0?'Ya le debías algo. Pedir otra vez no acerca.':'Le has pedido algo que te debía.',d);}
function bzrDa(id,f){const z=bzrP(id),F=bzrFalta(f);if(F){bzrPon(id,'<p>'+F+'</p>',[['Seguir',()=>bzrMenu(id)]]);return;}
  if(f.cuesta){if((state.obols||0)<f.cuesta){bzrPon(id,'<p>Miras en la bolsa. No te llega.</p>',[['Seguir',()=>bzrMenu(id)]]);return;}state.obols-=f.cuesta;updateStats();}
  const a=z.s,hoy=bzrHoy();z.dd=hoy;z.u[f.id]=1;bzrMueve(z,f.w,f.q);let d=0,por;
  if(a<0&&z.ds===hoy)por='Pero se lo devuelves el mismo día. Séneca diría que tienes prisa por dejar de deber, no ganas de agradecer.';
  else if(a<0){d=bzrTrato(z,1);por='Has esperado a que hiciera falta, y entonces has devuelto. Así se hace.';}
  else if(a===0){d=bzrTrato(z,1);por='Has dado sin que te lo pidieran. Ahora te toca olvidarlo; a '+BZR_D[id].el+', no.';}
  else if(a===1)por='Aún te debía algo. Deja que lo devuelva.';
  else{d=bzrTrato(z,-1);por='Ya te debía mucho, y ahora más. Un favor que no se puede devolver pesa como una losa.';}
  bzrDi(id,f.r,por,d);}
function bzrMenu(id){const D=BZR_D[id],z=bzrP(id),hoy=bzrHoy(),S=()=>bzrMenu(id),O=[];
  // lo que te debe te lo devuelve cuando quiere, no cuando quieres tú
  if(z.s>0&&hoy>z.dd&&z.dv!==hoy){z.dv=hoy;save();bzrPon(id,'<p>'+D.vuelve+'</p><p class="sub">Te está devolviendo el favor.</p>',[
    ['Aceptarlo y dar las gracias',()=>{const d=bzrTrato(z,1);z.s=0;z.l=[{q:0}];bzrDi(id,'Se le nota en los hombros: pesan menos.','Dejar que te devuelvan es otra manera de dar.',d);}],
    ['«No hacía falta, de verdad»',()=>{const d=bzrTrato(z,-1);bzrDi(id,'Sonríe a medias. Se lleva de vuelta lo que traía.','No le has dejado quedar en paz. Sigue debiéndote, y ahora le molesta.',d);}]]);return;}
  if(z.c>=3&&z.s>=0&&!z.ok)O.push(['Pedirle que responda por ti',()=>{z.ok=hoy;bzrMueve(z,-2,'su nombre');qAdd('kl',2,D.el+' responde por ti.');save();const n=Object.keys(BZR_D).filter(k=>bzrP(k).ok).length;
    bzrPon(id,'<p>'+D.responde+'</p><p class="sub">Vuelves a deberle. Esto no se devuelve del todo, y nadie espera que lo hagas.'+(n===3?' Ya son tres: uno pone su palabra, otro su dinero y otro su nombre. En Roma, eso es ser alguien.':'')+'</p><p class="sub"><b>Las fuentes.</b> '+BZR_SRC+'</p>',[['Seguir',S]]);}]);
  const P=D.pide.filter(f=>!z.u[f.id]),G=D.da.filter(f=>!z.u[f.id]),G2=G.length?G:D.da.filter(f=>f.w===1&&!f.cuesta);
  if(P.length)O.push(z.dp===hoy?['Pedirle algo más: hoy ya has pedido',null]:['Pedirle un favor',()=>bzrPon(id,'<p>'+(z.s<0?'Ya le debes algo. ¿Qué más vas a pedir?':'¿Qué le pides?')+'</p>',P.map(f=>[f.t+' ('+bzrPeso(f.w)+')',()=>bzrPide(id,f)]).concat([['Mejor no',S]]))]);
  O.push(z.dd===hoy?['Hacer algo más por '+D.el+': hoy ya has hecho bastante',null]:[z.s<0?'Devolverle el favor':'Hacerle un favor',()=>bzrPon(id,'<p>'+(z.s<0?'¿Con qué se lo devuelves?':'¿Qué haces por '+D.el+'?')+'</p>',G2.map(f=>[f.t+' ('+bzrPeso(f.w)+')',()=>bzrDa(id,f)]).concat([['Mejor no',S]]))]);
  if(z.s>0)O.push(['Recordarle lo que te debe',()=>{const w=z.s,d=bzrTrato(z,-1);z.s=0;z.l=[{q:0}];state.obols=(state.obols||0)+w*4;updateStats();bzrDi(id,D.recuerda,'Cobras '+(w*4)+' sestercios. Séneca lo prohibía: a quien se le da, no se le recuerda nunca.',d);}]);
  O.push(['Dejarlo aquí y volver mañana temprano',()=>{closeDialog();clock.h=6.8;updateSky();newDay();}],['Despedirte',()=>closeDialog()]);
  bzrPon(id,z.c||z.s||z.l.length?'<p>'+(z.s<0?'Te saluda y espera. No te va a recordar lo que le debes. Pero se acuerda.':z.s>0?'Te saluda el primero. Está buscando la manera de devolverte lo tuyo.':'Os saludáis sin prisa.')+'</p>':'<p>Aún no os une nada. En Roma eso se arregla de dos maneras: pidiendo un favor o haciendo uno.</p><p class="sub">La balanza dice quién debe a quién. No hay que llenarla ni vaciarla: hay que mantenerla en movimiento.</p>',O);}
const BZR_SRC='Séneca, Sobre los beneficios II 10 (quien da, que lo olvide; quien recibe, que lo recuerde) y IV 40 (quien corre a devolver tiene ánimo de deudor). La visita de la mañana y la espórtula las contarán Marcial y Juvenal. Las tablillas de los Sulpicios, de Puteoli, guardan préstamos y comparecencias de gente como Hermeros. Los tres personajes y sus favores son inventados.';
function bzrDiario(){if(!bzrPuede())return'';let h='<div class="fxCv"><h3 class="label" style="margin:16px 0 6px">A quién debes y quién te debe</h3><p class="sub">Tres personas de Roma con las que se cruzan favores. Lo que te da una te abre la puerta de otra.</p>';
  for(const id in BZR_D){const n=bzrQuien(id),z=state.fav&&state.fav[id];if(n)h+='<p><b>'+n.name+'</b> · '+(z?bzrLado(z)+'. '+(z.ok?'Responde por ti':'Trato: '+BZR_C[z.c]):'Sin empezar')+'. <span class="sub">'+n.where+'.</span></p>';}return h+'</div>';}
if(!BZR_OFF){
 ROMA_NPCS.push(BZR_NPC);
 {const st=document.createElement('style');st.textContent='#bzrB{margin-top:4px}#bzrB .bzrR{display:flex;align-items:center;gap:8px;font-size:12px}#bzrB .bzrT{font-size:13px}#bzrB .bzrP,#bzrB .bzrV{transition:transform .5s}@media (prefers-reduced-motion:reduce){#bzrB .bzrP,#bzrB .bzrV{transition:none}}';document.head.appendChild(st);}
 {const f=romaNPCs;romaNPCs=function(){const r=f.apply(this,arguments);try{const c=NPC_POS.cliente;if(c){const q=findFree(c[0]+5,c[1]+3,0.7);NPC_POS.satrio=[q[0],q[1],c[2]];}}catch(e){BZR.err=String(e);console.warn('favores',e);}return r;};}
 {const f=openDialog;openDialog=function(n){bzrQuita();const r=f.apply(this,arguments);try{if(n&&BZR_D[n.id]&&bzrPuede()&&dlg&&dlg.n===n&&state.fav&&state.fav[n.id])bzrMide(n.id);}catch(e){console.warn('favores',e);}return r;};}
 {const f=renderOpts;renderOpts=function(){const r=f.apply(this,arguments);try{const n=dlg&&dlg.n;if(n&&BZR_D[n.id]&&n.topics&&bzrPuede()){const z=state.fav&&state.fav[n.id],o=$('dOpts'),b=document.createElement('button');b.className='quiz bzrBt';
   b.innerHTML='<span class="n">1</span><span>'+(z&&z.s>0&&bzrHoy()>z.dd?'Tiene algo para ti':'Favores: pedir, hacer o devolver')+'</span>';b.onclick=()=>bzrMenu(n.id);o.insertBefore(b,o.querySelector('button'));
   [...o.querySelectorAll('button .n')].filter(e=>/^\d+$/.test(e.textContent)).forEach((e,i)=>{e.textContent=i+1;});}}catch(e){console.warn('favores',e);}return r;};}
 {const f=closeDialog;closeDialog=function(){bzrQuita();return f.apply(this,arguments);};}
 {const f=jmDlg;jmDlg=function(){bzrQuita();return f.apply(this,arguments);};}
 {const f=fxJournal;fxJournal=function(){const h=f.apply(this,arguments);if(typeof storyOn==='function'&&storyOn())return h;const m=bzrDiario();return m?h.replace(/<\/div>$/,'')+m+'</div>':h;};}
}
