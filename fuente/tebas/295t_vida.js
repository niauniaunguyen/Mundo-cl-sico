// ============================================================ LA VIDA EN TEBAS (fase 3, 1): DE DÓNDE VIENES, TRUEQUE, COMIDA, ROPA, SUEÑO Y CASA
// En Egipto no hay monedas: se cambia una cosa por otra y, para comparar, se dice cuánto vale cada una en «deben», un peso de cobre de unos 91 g.
// Los precios salen de los óstraca de Deir el-Medina reunidos por J. J. Janssen (Commodity Prices from the Ramessid Period, 1975), redondeados.
// Los de pan, cerveza y verdura son una estimación del juego, y el de la casa, casi una invención: hay muy pocos datos.
// Todo se guarda en state.tv. El valor de las cosas va en décimas de deben.
const TV_JAN='J. J. Janssen, Commodity Prices from the Ramessid Period (1975)',TV_MCD='A. G. McDowell, Village Life in Ancient Egypt (1999)';
function tvz(){let v=state.tv;if(!v||typeof v!=='object'||Array.isArray(v))v=state.tv={};
  for(const k of['c','pr','fe','tr','mu'])if(!v[k]||typeof v[k]!=='object')v[k]={};for(const k of['trq','noches','ham','pag','casa','jor'])if(typeof v[k]!=='number'||!isFinite(v[k]))v[k]=0;return v;}
const tvG=(m,f)=>pjFem()?f:m,tvD=n=>(n%10?(n/10).toFixed(1).replace('.',','):String(n/10))+' deben';
// [singular, plural, valor, clase, explicación]
const TV_COSAS={
 grano:['medida de grano','medidas de grano',5,'g','Trigo duro o cebada: con esto se paga a la gente. Cuatro medidas (ipet) hacen un saco.'],
 pan:['cesta de pan','cestas de pan',2,'c','Panes de trigo, de muchas formas. Con cerveza, es la comida de todos los días.'],
 cerveza:['jarra de cerveza','jarras de cerveza',3,'c','Espesa y nutritiva, poco fuerte. Se cuela antes de beberla.'],
 pescado:['ristra de pescado seco','ristras de pescado seco',3,'c','Abierto, salado y secado al sol en la azotea.'],
 verdura:['manojo de verdura','manojos de verdura',1,'c','Cebollas, puerros, pepinos y lechugas de las huertas del río.'],
 vino:['jarra de vino','jarras de vino',15,'c','Viene del delta y de los oasis. En la jarra se escribe el año y la viña.'],
 miel:['tarro de miel','tarros de miel',10,'g','Endulza los pasteles y cura heridas.'],
 aceite:['tarro de aceite','tarros de aceite',10,'g','Para comer, para la piel y para las lámparas.'],
 tela:['pieza de lino','piezas de lino',30,'g','Tejida en casa. Sirve para casi cualquier trato.'],
 cobre:['trozo de cobre','trozos de cobre',10,'g','Pesa un deben. Es metal, no moneda: habrá que pesarlo cada vez.'],
 plata:['anillo de plata','anillos de plata',50,'g','La plata vale unas cien veces su peso en cobre. Este anillo es muy fino.'],
 purpura:['paño de púrpura','paños de púrpura',40,'g','Lana teñida con caracoles de mar en la costa de Siria.'],
 cedro:['caja de cedro','cajas de cedro',35,'g','Egipto casi no tiene árboles altos: la madera del Líbano se busca mucho.'],
 estribo:['jarrita de aceite perfumado','jarritas de aceite perfumado',15,'g','Pintada con rayas y pulpos, con dos asas y un pitorro. Se han encontrado jarras así en Egipto.'],
 marfil:['peine de marfil','peines de marfil',25,'g','El marfil llega del sur, de más allá de Nubia.'],
 plumas:['haz de plumas de avestruz','haces de plumas de avestruz',15,'g','Para abanicos. La pluma de avestruz es también el signo de Maat, la justicia.'],
 lino:['ropa de lino','ropas de lino',50,'r','Blanca y fresca. La de los egipcios.'],
 sandalias:['par de sandalias','pares de sandalias',15,'r','De papiro o de cuero. Mucha gente va descalza y las guarda para las fiestas.'],
 kohl:['tarrito de kohl','tarritos de kohl',10,'r','Polvo negro para los ojos. Lo usan mujeres y hombres; protege del sol y, dicen, de las enfermedades.'],
 collar:['collar de cuentas','collares de cuentas',40,'r','Ancho, de cuentas de fayenza azul y verde. Se lleva en las fiestas.'],
 amuleto:['ojo de Horus','ojos de Horus',10,'r','El uedyat, «el que está sano». Protege a quien lo lleva.'],
 estera:['estera '.trim(),'esteras '.trim(),5,'m','De juncos. Se duerme en ella y se enrolla por la mañana.'],
 cabezal:['reposacabezas '.trim(),'reposacabezas '.trim(),8,'m','De madera, para dormir con el cuello en alto. Con un paño encima es más cómodo de lo que parece.'],
 taburete:['taburete '.trim(),'taburetes '.trim(),20,'m','Con asiento de juncos trenzados.'],
 arcon:['arcón','arcones '.trim(),30,'m','Para la ropa. En las casas no hay armarios.'],
 cama:['cama '.trim(),'camas '.trim(),150,'m','De madera, con el fondo de cuerda trenzada. En muchas casas no hay ninguna.'],
 bes:['imagen de Bes','imágenes de Bes',12,'m','El dios enano, con melena y la lengua fuera. Espanta a los malos espíritus y a las serpientes.'],
 lampara:['lámpara','lámparas',3,'m','Un cuenco con aceite y una mecha de lino. A la mecha le echan sal para que no haga humo.']};
const tvN=(k,n)=>n+' '+TV_COSAS[k][n===1?0:1],tvHay=k=>tvz().c[k]||0,tvF=k=>/^(medida|cesta|jarra|jarrita|ristra|pieza|caja|ropa|estera|cama|imagen|lámpara|mesura|cistella|gerra|gerreta|enfilall|peça|caixa|pinta|roba|estora|imatge|llàntia)( |$)/.test(TV_COSAS[k][0]),tvUn=k=>(tvF(k)?'una ':'un ')+TV_COSAS[k][0];
function tvDa(k,n){const c=tvz().c;c[k]=(c[k]||0)+n;if(c[k]<=0)delete c[k];}
const tvValor=()=>Object.entries(tvz().c).reduce((s,[k,n])=>s+(TV_COSAS[k]&&'gc'.includes(TV_COSAS[k][3])?TV_COSAS[k][2]*n:0),0);
const tvLista=o=>Object.entries(o).map(([k,n])=>tvN(k,n)).join(', ').replace(/, ([^,]*)$/,' y $1');

// ---------------------------------------------------------------- de dónde vienes
// nom: el nombre con que te llaman los egipcios (m, f). bien: lo que traes para cambiar. look: la ropa de tu tierra
const TV_OR={
 ugarit:{n:'Ugarit',de:'de Ugarit, en la costa de Siria',eg:'IKARITI',bien:{purpura:1,cobre:2},nom:['Pajaru','Tajaru'],q:['«el sirio»','«la siria»'],col:'#8a3f6a',
  txt:'Un puerto rico, con archivos en varias lenguas y un alfabeto propio de treinta signos. Su rey obedece al de Hatti, pero sus barcos llegan a Egipto.',re:'¿Ugarit? Entonces entenderás a Abdi, el del muelle.'},
 biblos:{n:'Biblos',de:'de Biblos, al pie del Líbano',eg:'KEPEN',bien:{cedro:1,cobre:2},nom:['Pajaru','Tajaru'],q:['«el sirio»','«la siria»'],col:'#a8482f',
  txt:'Desde hace más de mil años, Biblos vende a Egipto madera de cedro. Allí hay un templo de la Señora de Biblos, a la que los egipcios llaman Hathor.',re:'De Kepen viene la madera de la barca de Amón. Buena gente.'},
 canaan:{n:'Canaán',de:'de Canaán, del camino de Gaza',eg:'KANANA',bien:{vino:1,aceite:3},nom:['Pajaru','Tajaru'],q:['«el sirio»','«la siria»'],col:'#b8823a',
  txt:'Ciudades pequeñas en el camino entre Egipto y Siria. Las gobiernan reyes locales, pero en Gaza hay un gobernador del faraón y soldados.',re:'Canaán… Mi abuelo pasó por allí con el ejército. Contaba que había mucho vino.'},
 hatti:{n:'Hatti',de:'de Hatti, el país de los hititas',eg:'JETA',bien:{plata:1},nom:['Amonemuia','Mutemuia'],q:['«Amón está en la barca»','«Mut está en la barca»'],col:'#5a6a3a',
  txt:'El gran reino de las montañas, en el centro de Anatolia. Hace veinticinco años luchó contra Ramsés en Qadesh; hace nueve, los dos reyes firmaron la paz y se llaman «hermano».',re:'¿De Jeta? Hace unos años no te habría hablado. Ahora hay paz, y está escrita en la pared de Karnak.'},
 chipre:{n:'Alasiya (Chipre)',de:'de Alasiya, la isla del cobre',eg:'ALASA',bien:{cobre:6},nom:['Amonemuia','Mutemuia'],q:['«Amón está en la barca»','«Mut está en la barca»'],col:'#3f6f7a',
  txt:'Casi todo el cobre del Mediterráneo oriental sale de sus minas y viaja en lingotes con forma de piel de buey.',re:'La isla del cobre. Por eso pesa tanto tu fardo.'},
 creta:{n:'Creta',de:'de Creta, la isla de Keftiu',eg:'KEFTIU',bien:{estribo:2,aceite:2},nom:['Amonemuia','Mutemuia'],q:['«Amón está en la barca»','«Mut está en la barca»'],col:'#b0522e',
  txt:'Los egipcios la llaman Keftiu. Hace dos siglos pintaron a sus embajadores en las tumbas de Tebas, con jarros de oro. Ahora en sus palacios se escribe en griego.',re:'¿Keftiu? Hay cretenses pintados en una tumba del otro lado del río. Llevan faldas de colores.'},
 micenas:{n:'Micenas',de:'de Micenas, al otro lado del mar',eg:'TANAYU',bien:{estribo:3,cobre:1},nom:['Amonemuia','Mutemuia'],q:['«Amón está en la barca»','«Mut está en la barca»'],col:'#7a4a2a',
  txt:'Un palacio con murallas enormes, en Grecia. Los egipcios conocen ese país como Tanayu: está en una lista de lugares grabada en el templo de Amenhotep III, en la otra orilla.',re:'¿Tanayu? No sé dónde queda. Lejos, por como lo dices.'},
 nubia:{n:'Nubia',de:'de Kush, río arriba',eg:'KUSH',bien:{marfil:1,plumas:1},nom:['Panehesy','Tanehesy'],q:['«el nubio»','«la nubia»'],col:'#c07a30',
  txt:'El país del sur, más allá de la primera catarata. Egipto lo conquistó hace más de dos siglos y se lleva su oro. Muchos nubios viven en Tebas: son soldados, policías, sacerdotes.',re:'Kush… Aquí viven muchos de los tuyos. Casi todos los medyay tienen un abuelo allí.'}};
const tvOr=()=>TV_OR[(pjz()||{}).o]||null,tvNom=()=>{const o=tvOr();return o?o.nom[pjFem()?1:0]:'';};
pjDlg=function(done){dlg={n:null};ui='dialog';releasePointer();$('dGlyph').textContent='𓇋';setName('¿Quién eres?');$('dTitle').textContent='Antes de bajar al muelle';const p=pjz()||{name:'',g:'',o:''};let g=p.g||'';
  $('dBody').innerHTML='<p>El barquero amarra. Un escriba levanta la vista de su tablilla y espera a que digas quién eres.</p><p><label>Tu nombre <input id="pjName" maxlength="20" autocomplete="off" style="font:inherit;padding:4px 8px;width:14em"></label></p><p><label>Tu tierra <select id="pjOrig" style="font:inherit;padding:4px 8px">'+Object.keys(TV_OR).map(k=>'<option value="'+k+'">'+TV_OR[k].n+'</option>').join('')+'</select></label></p><p id="tvOrT" style="max-width:62ch"></p><p id="tvOrB"></p>';
  const o=$('dOpts'),inp=$('pjName'),se=$('pjOrig');o.innerHTML='';inp.value=p.name||'';if(TV_OR[p.o])se.value=p.o;
  const ver=()=>{const q=TV_OR[se.value];$('tvOrT').textContent=q.txt;$('tvOrB').innerHTML='<b>Traes para cambiar:</b> '+tvLista(q.bien)+'.';};se.onchange=ver;se.addEventListener('keydown',e=>e.stopPropagation());ver();
  const fin=()=>{const nm=(inp.value||'').replace(/[<>&"]/g,'').trim().slice(0,20);if(!nm){inp.placeholder='Escribe un nombre';inp.focus();return;}if(!g)return;const nuevo=!pjz();state.pj={name:nm,g,o:se.value};
    if(nuevo){const b=TV_OR[se.value].bien;for(const k in b)tvDa(k,b[k]);}save();pjAvatar();updateStats();closeDialog();requestPointer&&requestPointer();
    toast('<span class="label">'+tvG('Bienvenido','Bienvenida')+', '+nm+'</span><br>El escriba repite tu nombre dos veces y no le sale. Al final apunta «'+tvNom()+'», '+tvOr().q[g==='f'?1:0]+'. Muchos extranjeros llevan aquí un nombre egipcio.');if(done)done();};
  const mk=(t,v)=>{const b=document.createElement('button');b.innerHTML='<span class="n">'+(o.children.length+1)+'</span><span>'+t+'</span>';b.onclick=()=>{g=v;[...o.children].forEach(x=>x.classList.remove('quiz'));b.classList.add('quiz');};if(g===v)b.classList.add('quiz');o.appendChild(b);};
  mk('Soy un hombre','m');mk('Soy una mujer','f');const go=document.createElement('button');go.innerHTML='<span class="n">3</span><span>Bajar al muelle</span>';go.onclick=fin;o.appendChild(go);
  inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')fin();});$('dialog').hidden=false;setTimeout(()=>inp.focus(),50);};
pjInit=function(){for(const id of['dBody','dOpts'])new MutationObserver(()=>pjWalk($(id))).observe($(id),{childList:true,subtree:true});};
pjGreet=function(n,first){const p=pjz(),o=tvOr();if(!p||!o)return'';
  if(!first)return '<p class="sub">«¡Vida, salud, '+p.name+'!»</p>';
  return '<p class="sub">Te presentas: «Me llamo '+p.name+', '+o.de+'». '+(n.id==='abdi'&&p.o==='ugarit'?'¡Por fin alguien de casa! ':o.re+' ')+(tvHay('lino')?'Con esa ropa, casi pareces de aquí.':'Mira tu ropa de lana y se abanica: «¿No tienes calor?».')+'</p>';};
playerLook=function(){const o=tvOr(),f=pjFem(),sk=o&&(pjz().o==='nubia')?'#6a4530':'#c08c60';if(tvHay('lino'))return tebMira({female:f,skin:sk,short:!f,hair:'#1a1410'});
  return{female:f,chiton:o?o.col:'#a8482f',himation:o?o.col:'#8a5a3a',noHimation:true,short:false,hair:'#1f1712',beard:!f&&(!o||!/creta|nubia/.test(pjz().o)),skin:sk,border:'#e8d8b0'};};
pjAvatar=function(){if(!AVATAR.walk)return;const v=AVATAR.walk.visible;scene.remove(AVATAR.walk);AVATAR.walk=makePerson(Object.assign({noVary:true},playerLook()));AVATAR.walk.visible=v;scene.add(AVATAR.walk);};

// ---------------------------------------------------------------- ventanas
// btns: [texto, función, clase]. La función decide si cierra
function tvDlg(gl,name,sub,html,btns){const add=casaOpen(gl,name,sub);$('dBody').innerHTML=html;for(const b of btns)if(b)add(b[0],b[1],b[2]);$('dialog').hidden=false;setTimeout(()=>{const b=$('dOpts').querySelector('button');b&&b.focus({preventScroll:true});},30);}
{const f=egxAct;egxAct=function(o){return typeof o.act==='function'?o.act(o):f(o);};}
{const s=document.createElement('style');s.textContent='.tvT{border-collapse:collapse;width:100%;margin:6px 0}.tvT td{padding:3px 6px;border-bottom:1px solid rgba(241,232,216,.12)}.tvT button{min-width:34px;min-height:32px;font:inherit;background:#3a2c20;color:#f1e8d8;border:1px solid #d9874a;border-radius:6px;cursor:pointer}.tvT button:disabled{opacity:.35;cursor:default}'+
 '.tvB{height:12px;background:#2a2018;border-radius:6px;overflow:hidden;margin:6px 0}.tvB i{display:block;height:100%;background:#d8a838}.tvGl{font-family:"Noto Sans Egyptian Hieroglyphs",var(--f-display);font-size:2.9rem;letter-spacing:.04em;line-height:1.25;margin:0}.tvT b{display:inline-block;min-width:30px;text-align:center}.tvT td:last-child{white-space:nowrap;text-align:right}.tvBar{position:relative;height:30px;background:linear-gradient(90deg,#5a3a2a 0 38%,#c9a24a 38% 44%,#6fa05a 44% 56%,#c9a24a 56% 62%,#5a3a2a 62%);border-radius:6px;margin:12px 0}.tvBar i{position:absolute;top:-4px;width:4px;height:38px;margin-left:-2px;background:#fff;border-radius:2px}#sObols{cursor:pointer}';document.head.appendChild(s);}

// ---------------------------------------------------------------- el trueque
// Se pone encima de la estera lo que se ofrece hasta llegar al valor pedido. Lo que sobra vuelve en grano.
function tvTrueque(q){const v=tvz(),of={},L=Object.keys(v.c).filter(k=>TV_COSAS[k]&&!q.no?.(k)&&'gcm'.includes(TV_COSAS[k][3])),sum=()=>Object.entries(of).reduce((s,[k,n])=>s+n*TV_COSAS[k][2],0);
  const pinta=()=>{const s=sum(),falta=q.precio-s,todo=q.parte&&s>0;
    tvDlg(q.gl,q.who,q.sub,'<p>'+q.txt+'</p><p>Pide el valor de <b>'+tvD(q.precio)+'</b>. ¿Qué pones en la estera?</p>'+(L.length?'<table class="tvT">'+L.map(k=>'<tr><td>'+tvN(k,v.c[k])+'<br><span class="sub">'+tvD(TV_COSAS[k][2])+(tvF(k)?' cada una':' cada uno')+'</span></td><td><button type="button" data-tvm="'+k+'" aria-label="Quitar '+TV_COSAS[k][0]+'"'+(of[k]?'':' disabled')+'>−</button> <b>'+(of[k]||0)+'</b> <button type="button" data-tvp="'+k+'" aria-label="Poner '+TV_COSAS[k][0]+'"'+((of[k]||0)<v.c[k]?'':' disabled')+'>+</button></td></tr>').join('')+'</table>':'<p>No te queda nada que ofrecer. Trabaja un día: aquí se paga con grano, pan y cerveza.</p>')+
     '<div class="tvB"><i style="width:'+Math.min(100,s/q.precio*100)+'%"></i></div><p class="sub">Ofreces '+tvD(s)+(falta>0?'. Faltan '+tvD(falta):falta<0?'. Sobran '+tvD(-falta)+(-falta>=5?': te devuelve '+tvN('grano',Math.floor(-falta/5)):''):'. Trato justo')+'.</p>',
     [(falta<=0||todo)&&[falta<=0?'Cerrar el trato':'Entregar esto a cuenta',()=>{for(const k in of)tvDa(k,-of[k]);const d=Math.floor(Math.max(0,s-q.precio)/5);if(d)tvDa('grano',d);v.trq++;save();sfxCoin();q.ok(Math.min(s,q.precio));updateStats();save();},'quiz'],['Dejarlo',q.back||closeDialog]]);
    $('dBody').querySelectorAll('[data-tvp],[data-tvm]').forEach(b=>b.onclick=()=>{const k=b.dataset.tvp||b.dataset.tvm;of[k]=clamp((of[k]||0)+(b.dataset.tvp?1:-1),0,v.c[k]);const id=b.dataset.tvp?'tvp':'tvm';pinta();setTimeout(()=>{const z=$('dBody').querySelector('[data-'+id+'="'+k+'"]');z&&z.focus({preventScroll:true});},40);});};
  pinta();}
// vende: lo que ofrece cada puesto
const TV_PUESTOS=[
 {who:'Nebet',sub:'panadera',gl:'𓏐',at:[18,-157],look:{female:true,chiton:'#f6f0e4'},v:['pan','cerveza'],s:'El pan aún quema y la cerveza la he colado esta mañana.'},
 {who:'Huy',sub:'pescador y hortelano',gl:'𓆛',at:[30,-157],look:{chiton:'#e2d4b2'},v:['pescado','verdura','miel','vino'],s:'Percas del río, cebollas de mi huerta. Y si vienes con ganas de fiesta, vino del delta.'},
 {who:'Tiy',sub:'vendedora de lino',gl:'𓍱',at:[37,-143],look:{female:true,chiton:'#fbf8f0'},v:['lino','tela','collar'],s:'Lino de casa, lavado y puesto al sol tres veces. Toca, toca.'},
 {who:'Amenmés',sub:'sandalero y cestero',gl:'𓋸',at:[43,-157],look:{chiton:'#ece2ca'},v:['sandalias','estera','kohl','amuleto','lampara'],s:'Sandalias de papiro, esteras, y un poco de kohl para esos ojos: aquí el sol no perdona.'},
 {who:'Kenna',sub:'carpintero',gl:'𓆱',at:[211,-256],look:{chiton:'#e2d4b2',skin:'#8a5a3a'},v:['cabezal','taburete','arcon','cama','bes'],s:'Madera de acacia y de sicómoro. La de cedro es para los dioses y para los ricos.'}];
// la primera vez piden de más; quien pregunta cuánto vale en deben ya sabe el precio para siempre
function tvPuesto(P){const v=tvz();tvDlg(P.gl,P.who,P.sub,'<p>«'+P.s+'»</p><p class="sub">Llevas: '+(Object.keys(v.c).length?tvLista(v.c):'nada')+'.</p>',P.v.map(k=>['Quiero '+(k==='lino'?'ropa de lino':tvUn(k))+(v.pr[k]?' ('+tvD(TV_COSAS[k][2])+')':''),()=>tvCompra(P,k)]).concat([['Despedirse',closeDialog]]));}
function tvCompra(P,k){const v=tvz(),C=TV_COSAS[k],sabe=v.pr[k],pide=sabe?C[2]:Math.max(C[2]+1,Math.ceil(C[2]*1.4)),back=()=>tvPuesto(P),trato=precio=>tvTrueque({gl:P.gl,who:P.who,sub:P.sub,precio,txt:'Te sientas en la estera, frente a '+P.who+'.',no:x=>x===k,back,ok:()=>{tvDa(k,1);if(k==='lino')pjAvatar();if(C[3]==='m')tvMuebles();tvDlg(P.gl,P.who,P.sub,'<p>«Trato hecho. Que lo disfrutes».</p><p class="sub">Tienes '+tvN(k,tvHay(k))+'.'+(C[3]==='m'&&tvz().casa<1?' Se guarda hasta que tengas casa.':'')+(k==='lino'?' Te la pones allí mismo: el lino es fresco como el agua.':'')+'</p>',[['Ver otra cosa',back],['Despedirse',closeDialog]]);}});
  if('rm'.includes(C[3])&&tvHay(k))return tvDlg(P.gl,P.who,P.sub,'<p>«Ya tienes. ¿Para qué quieres dos?»</p>',[['Ver otra cosa',back],['Despedirse',closeDialog]]);
  tvDlg(P.gl,P.who,P.sub,'<p><b>'+C[0][0].toUpperCase()+C[0].slice(1)+'.</b> '+C[4]+'</p>'+(sabe?'':'<p>«Para ti…», y te mira la ropa. «Dame el valor de '+tvD(pide)+'».</p>'),[
   !sabe&&['Preguntar cuánto vale de verdad, en deben',()=>{v.pr[k]=1;save();tvDlg(P.gl,P.who,P.sub,'<p>'+P.who+' se ríe: «¡Anda, si sabes contar! '+tvD(C[2])+', como a todo el mundo».</p><p class="sub">El deben es un peso, no una moneda. Nadie saca el cobre: solo sirve para que los dos sepan que el cambio es justo. Ya conoces este precio; queda en tu diario.</p>',[['Hacer el trato',()=>trato(C[2]),'quiz'],['Ver otra cosa',back]]);},'quiz'],
   ['Hacer el trato por '+tvD(pide),()=>trato(pide)],['Ver otra cosa',back]]);}

// ---------------------------------------------------------------- comer
function tvCome(){const v=tvz();if(v.dc===state.day)return toast('Hoy ya has comido.');const k=['verdura','pescado'].find(x=>tvHay(x));if(!tvHay('pan')){toast('Te falta pan. En el mercado lo tiene Nebet; y en cualquier trabajo te dan pan y cerveza.');return;}
  tvDa('pan',-1);const b=tvHay('cerveza');if(b)tvDa('cerveza',-1);if(k)tvDa(k,-1);v.dc=state.day;v.ham=0;save();updateStats();sfxTap();toast('<span class="label">Comes</span><br>'+(k?'Pan, '+(b?'cerveza':'agua')+' y '+TV_COSAS[k][0].replace(/^(ristra|manojo) de /,'')+'. Una buena comida.':'Pan y '+(b?'cerveza':'agua')+'. Con unas cebollas estaría mejor.'));if(ui==='journal')renderJournal();}
function tvDiaNuevo(){const v=tvz();if(v.dc!==state.day-1)v.ham++;else v.ham=0;
  if(v.ham===1)toast('Ayer no comiste. Busca pan antes de trabajar.');
  else if(v.ham>=2&&!tvHay('pan')){tvDa('pan',1);toast('<span class="label">Alguien se da cuenta</span><br>Una vecina te ve la cara y te pone una cesta de pan en las manos. «Come. Dar pan al hambriento cuenta mucho el día que pesan el corazón».');}}
{const f=newDay;newDay=function(){f.apply(this,arguments);if(state)tvDiaNuevo();};}

// ---------------------------------------------------------------- dormir y soñar
// Los sueños salen de un libro de verdad: el Papiro Chester Beatty III, encontrado en Deir el-Medina y copiado en este reinado
const TV_SUENOS=[['te asomas a una ventana',1,'el dios oirá tu llamada'],['ves un gato grande',1,'habrá una gran cosecha'],['ves brillar la luna',1,'un dios te perdona'],['te sumerges en el río',1,'quedas limpio de todo mal'],['bebes vino',1,'vives con justicia'],['miras el fondo de un pozo',0,'alguien acabará en la cárcel'],['te miras en un espejo',0,'significa otra esposa'],['bebes cerveza caliente',0,'vendrá un sufrimiento']];
function tvDuerme(casa){const v=tvz();tvDlg('𓊃',casa?'Tu estera':'Bajo el toldo del muelle',casa?'tu casa':'los barqueros te dejan un hueco','<p>'+(casa?(tvHay('cama')?'La cama cruje. ':'Extiendes la estera'+(tvHay('cabezal')?' y colocas el reposacabezas':'')+'. ')+'Desde la calle llega olor a pan y a humo.':'Duermes entre fardos, con la bolsa debajo de la cabeza. El río se oye toda la noche.')+'</p>',[['Dormir hasta el amanecer',()=>{const h=clock.h;addHours(h<5?5.8-h:29.8-h);v.noches++;updateSky();save();const S=TV_SUENOS[(v.noches*5+state.day)%TV_SUENOS.length];
    const fin=ok=>{if(ok){v.sue=(v.sue||0)+1;save();}tvDlg('𓂀','El libro de los sueños','el sueño de anoche','<p>'+(ok?'Eso mismo dice el libro. ':'El libro dice otra cosa. ')+'<b>'+(S[1]?'Bueno':'Malo')+'</b>: '+S[2]+'.</p><p class="sub">Papiro Chester Beatty III (Museo Británico), encontrado en Deir el-Medina. Es una lista de sueños: «Si un hombre se ve en sueños…», «bueno» o «malo», y qué significa. Estaba escrito para hombres. Contra los malos sueños había que recitar una oración a Isis mientras se comía pan con hierbas y cerveza.</p>',[['Empezar el día',closeDialog,'quiz']]);};
    tvDlg('𓂀','Un sueño','antes del amanecer','<p>Esa noche sueñas que <b>'+S[0]+'</b>. Un vecino que sabe leer tiene un libro donde se explican los sueños. Antes de preguntarle, ¿tú qué crees?</p>',[['Es un buen sueño',()=>fin(!!S[1]),'quiz'],['Es un mal sueño',()=>fin(!S[1]),'quiz']]);},'quiz'],['Ahora no',closeDialog]]);}

// ---------------------------------------------------------------- la casa: en la calle de los de fuera
const TV_CASA={x:167,z:86,precio:200};TEB_OCC.push([TV_CASA.x-10,TV_CASA.z-9,TV_CASA.x+10,TV_CASA.z+9]);
function tvCasa(I){const cx=I.x+TV_CASA.x,cz=I.z+TV_CASA.z,y=Math.max(...[[-5,-4],[5,-4],[-5,4],[5,4],[0,0]].map(p=>terrainH(cx+p[0],cz+p[1])))+0.12,hs=tbMat('house'),W='#fbf4e4';TV_CASA.y=y;
  const wl=(ax,az,bx,bz,h)=>{const v=ax===bx,L=v?bz-az:bx-ax;box(v?0.4:L+0.4,h+1.4,v?L+0.4:0.4,hs,cx+(ax+bx)/2,y+h/2-0.7,cz+(az+bz)/2);addSeg(cx+ax,cz+az,cx+bx,cz+bz,0.24);};
  // sala al norte, con la puerta a la calle (oeste); dormitorio al este; patio con horno al sur, sin techo
  wl(-5,-4,5,-4,3.2);wl(5,-4,5,4,3.2);wl(-5,4,5,4,2.4);wl(-5,-4,-5,-1.9,3.2);wl(-5,-0.6,-5,4,3.2);wl(-5,0.8,-2.6,0.8,3.2);wl(-1.3,0.8,5,0.8,3.2);wl(1.6,-4,1.6,-2.3,3.2);wl(1.6,-1.1,1.6,0.8,3.2);
  addPlat(cx,cz,10,8,0,y);tebCaja(10,0.1,8,cx,cz,y-0.06,0,'#c8ac80');tebCaja(10.4,0.22,5.2,cx,cz-1.6,y+3.2,0,'#c8a868');
  // los dinteles, y el marco blanco de la puerta de la calle
  box(0.4,1.1,1.7,hs,cx-5,y+2.65,cz-1.25);box(1.7,1.1,0.4,hs,cx-1.95,y+2.65,cz+0.8);box(0.4,1.1,1.6,hs,cx+1.6,y+2.65,cz-1.7);for(const s of[-1,1])tebCaja(0.16,2.1,0.2,cx-5.24,cz-1.25+s*0.72,y,0,W);tebCaja(0.18,0.24,1.7,cx-5.24,cz-1.25,y+2.1,0,W);
  tebCaja(2.2,0.32,0.8,cx-2.2,cz-3.3,y,0,W);addBox(cx-2.2,cz-3.3,2.2,0.8,0);tebPon(new THREE.SphereGeometry(0.5,9,6,0,TAU,0,E2),cx+4,y,cz+3,0,'#a86a44');addCirc(cx+4,cz+3,0.5);tebJarras(cx-3.6,cz+3,3,0.4);
  footprints.push({x:cx,z:cz,w:10,d:8,a:0,c:'#e8c88a',name:'La casa de la calle de los de fuera'});
  TV_CASA.g=grp(cx,y,cz,0);
  TV_CASA.obj=egxObj(cx+3.4,cz-3,y,()=>tvz().casa?tvDuerme(true):toast('Esta casa está vacía. Habla con Nebuí, en la puerta.'),'La casa','dormir',2);}
function tvMuebles(){const g=TV_CASA.g;if(!g)return;for(const c of[...g.children]){g.remove(c);if(c.geometry)c.geometry.dispose();}if(tvz().casa<1)return;const h=tvHay,b=(w,hh,d,c,x,y,z,r)=>{const m=box(w,hh,d,lam(c),x,y+hh/2,z,g);if(r)m.rotation.y=r;return m;};
  if(h('cama')){b(0.9,0.12,1.9,'#d8c090',3.4,0.35,-3);for(const s of[-1,1])for(const t of[-1,1])b(0.1,0.42,0.1,'#6a4428',3.4+s*0.4,0,-3+t*0.9);}else if(h('estera'))b(0.9,0.04,1.9,'#c8a868',3.4,0.01,-3);
  if(h('cabezal')){const y=h('cama')?0.47:0.05;b(0.12,0.14,0.1,'#7a5230',3.4,y,-3.6);b(0.3,0.05,0.12,'#7a5230',3.4,y+0.14,-3.6);}
  if(h('arcon')){b(0.9,0.5,0.5,'#8a5a34',4.4,0,-0.1);b(0.96,0.06,0.56,'#e8dcc0',4.4,0.5,-0.1);}if(h('taburete')){b(0.45,0.06,0.45,'#d8c090',-0.6,0.42,-1.6);for(const s of[-1,1])for(const t of[-1,1])b(0.05,0.42,0.05,'#6a4428',-0.6+s*0.19,0,-1.6+t*0.19);}
  if(h('bes')){b(0.5,0.9,0.4,'#fbf4e4',0.9,0,-3.6);const m=new THREE.Mesh(new THREE.SphereGeometry(0.13,8,6),lam('#3f8a8a'));m.position.set(0.9,1.28,-3.6);g.add(m);b(0.2,0.24,0.14,'#3f8a8a',0.9,0.9,-3.6);}
  if(h('lampara')){const m=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.07,0.07,10),lam('#b5653c'));m.position.set(-2.2,0.36,-3.3);g.add(m);const f=new THREE.Mesh(new THREE.ConeGeometry(0.03,0.1,6),new THREE.MeshBasicMaterial({color:'#ffd070'}));f.position.set(-2.12,0.44,-3.3);g.add(f);}}
function tvCasera(){const v=tvz(),n='Nebuí',s='viuda, dueña de la casa',gl='𓉐',f=TV_CASA.precio-v.pag;
  if(v.casa)return tvDlg(gl,n,s,'<p>«¿Qué tal la casa? Barre la entrada por la mañana y saluda a todo el mundo: así se hace una vecina, o un vecino, de verdad».</p>',[['Despedirse',closeDialog]]);
  tvDlg(gl,n,s,'<p>'+(v.pag?'«Ya me has dado '+tvD(v.pag)+'. Faltan '+tvD(f)+'. Tráelo cuando puedas; no tengo prisa».':'«Era de mi marido. Yo me voy a vivir con mi hija. Es mía: la heredé, y la vendo a quien quiero. Pido el valor de '+tvD(f)+', y me lo puedes ir dando poco a poco».')+'</p><p class="sub">En Egipto las mujeres tienen bienes propios, los heredan, los venden y van a juicio por ellos. De precios de casas sabemos muy poco: este es una suposición.</p>',[
   ['Dar algo a cuenta',()=>tvTrueque({gl,who:n,sub:s,precio:f,parte:true,txt:'Nebuí llama a un vecino para que haga de testigo.',ok:val=>{v.pag+=val;if(v.pag>=TV_CASA.precio){v.casa=1;tvMuebles();save();tvDlg(gl,n,s,'<p>Un escriba apunta el trato en un trozo de piedra y lee los nombres de tres testigos. Nebuí te pone la mano en el hombro: «Es tuya. Que Bes la guarde».</p><p>Ya tienes <b>casa en Tebas</b>. Dentro puedes dormir. Lo que compres a Kenna, el carpintero, irá apareciendo en su sitio.</p>',[['Entrar en casa',closeDialog,'quiz']]);}else{save();tvCasera();}}}),'quiz'],['Despedirse',closeDialog]]);}

// ---------------------------------------------------------------- cómo te ven
const TV_RANGO=[[0,'Recién llegado','Recién llegada'],[12,'Cara conocida','Cara conocida'],[30,'Vecino de la Ciudad','Vecina de la Ciudad'],[55,'Uno más de Tebas','Una más de Tebas'],[85,'Tebano de adopción','Tebana de adopción']];
function tvArraigo(){const v=tvz();return state.lessons.length*2+Math.min(v.jor,20)+Object.keys(v.fe).length*5+(v.casa?12:0)+(tvHay('lino')?4:0)+Math.min(v.noches,10)+Math.min(v.trq,6)+Object.keys(v.pr).length/2|0;}
const tvRango=()=>{const a=tvArraigo();let i=0;while(TV_RANGO[i+1]&&a>=TV_RANGO[i+1][0])i++;return{i,n:TV_RANGO[i][pjFem()?2:1],a,sig:TV_RANGO[i+1]||null};};
let tvRk=null;
fxJournal=function(){const v=tvz(),p=pjz(),o=tvOr(),r=tvRango(),L=Object.keys(v.c),comido=v.dc===state.day;
  setTimeout(()=>{const b=$('tvComer');if(b)b.onclick=tvCome;},0);
  return '<div class="entries"><div class="entry"><span class="label">'+(o?tvNom()+' · '+o.de:'Sin nombre todavía')+'</span><h3>'+(p?p.name:'¿Quién eres?')+': '+r.n.toLowerCase()+'</h3><p>'+(o?o.txt:'')+'</p><div class="tvB"><i style="width:'+(r.sig?Math.min(100,(r.a-TV_RANGO[r.i][0])/(r.sig[0]-TV_RANGO[r.i][0])*100):100)+'%"></i></div><p class="sub">'+(r.sig?'Siguiente: «'+r.sig[pjFem()?2:1]+'». ':'')+'Echas raíces trabajando, aprendiendo, yendo a las fiestas y teniendo casa.</p></div>'+
   '<div class="entry"><span class="label">La cesta · '+tvD(tvValor())+'</span><h3>Lo que tienes</h3><p>'+(L.length?L.map(k=>tvN(k,v.c[k])+' <span class="sub">('+tvD(TV_COSAS[k][2])+')</span>').join('<br>'):'Nada. Busca un trabajo.')+'</p><p>'+(comido?'Hoy ya has comido.':'<button class="linkbtn" id="tvComer">Comer pan'+(tvHay('cerveza')?' y cerveza':'')+'</button>')+'</p></div>'+
   '<div class="entry"><span class="label">Trabajos · '+v.jor+' jornadas</span><h3>Con qué te ganas el pan</h3><p>'+(typeof TV_OFICIOS==='object'?TV_OFICIOS.map(q=>'<b>'+q.n+'</b>, '+q.donde+(v.tr[q.id]?' · '+v.tr[q.id]+(v.tr[q.id]===1?' vez':' veces'):'')).join('<br>'):'')+'</p></div>'+
   '<div class="entry"><span class="label">Precios que conoces · '+Object.keys(v.pr).length+'</span><h3>Cuánto vale cada cosa</h3><p>'+(Object.keys(v.pr).map(k=>TV_COSAS[k][0]+': '+tvD(TV_COSAS[k][2])).join('<br>')||'Pregunta en los puestos cuánto vale cada cosa en deben.')+'</p><p class="sub">Un deben son unos 91 gramos de cobre. Fuente: '+TV_JAN+'. El pan, la cerveza, la verdura y la casa son estimaciones del juego.</p></div></div>';};
{const b=document.querySelector('#journal .tabs [data-tab=fx]');if(b){b.title='Tu vida';b.setAttribute('aria-label','Tu vida');const s=b.querySelector('.tl');if(s)s.textContent='Tu vida';}for(const t of['myths','gods','curios','guia','ficha','time']){const q=document.querySelector('#journal .tabs [data-tab='+t+']');if(q)q.hidden=true;}}   // las pestañas de los mitos y de lo demás llegarán con sus fases
$('sObols').onclick=()=>openJournal('fx');
ESSAYS.splice(2,0,{id:'trueque',cat:'Contexto',title:'Cuánto vale un burro',body:['En la Tebas de Ramsés nadie lleva monedas: no existen. Quien quiere un burro ofrece ropa, grano, un cesto, unas sandalias, hasta que los dos dicen que es justo. Para saber si lo es, se calcula lo que vale cada cosa en <b>deben</b> de cobre, un peso de unos 91 gramos. El cobre casi nunca aparece: solo sirve para comparar.','Lo sabemos por los trozos de piedra y de cerámica en que los vecinos de Deir el-Medina apuntaban sus tratos. Una túnica costaba unos cinco deben; unas sandalias, uno o dos; un burro, entre veinticinco y cuarenta; un ataúd sencillo, veinte o más. Un artesano del rey cobraba al mes cinco sacos y medio de grano, unos once deben, y además le daban pan, cerveza, pescado y leña.','Los precios cambiaban con las cosechas, y la gente discutía por ellos, compraba a plazos y tardaba en pagar. Hay deudas por una sola jarra de grasa que se reclamaron durante dieciocho años.'],src:{a:['Óstraca de Deir el-Medina (en varios museos)','Óstracon Chicago OI 12073: la deuda del policía Mentmose con Menna'],m:[TV_JAN,TV_MCD]}});
