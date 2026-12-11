// ============================================================ LOS CANTEROS (pedido del 6/12): pico, vetas, taller, obras y el toro de bronce
// Te unes a los canteros de la ciudad; te dan un pico; picas vetas en la cantera (082: Pentélico / Tíbur) y en los cerros de alrededor;
// llevas lo que sacas al taller, donde te lo funden en lingotes, te lo cuecen en ladrillos o te lo tallan en sillares; con eso construyes
// obras en un solar junto al taller. La última obra es un toro de bronce, como los que forjó Hefesto (los «khalkotauroi» que Jasón unció
// en la Cólquide: Apolonio de Rodas III, Ovidio, Metamorfosis VII). Para despertarlo hace falta ícor, la sangre de los dioses: aparecen
// gotas doradas en los templos de la ciudad cuando el toro está terminado. Despierto, te sigue y carga con lo que picas. Sin violencia.
// Atenas no tenía «collegia»: los canteros trabajaban en cuadrillas para un contratista de obras (las cuentas del Erecteion). En Roma,
// en cambio, los oficios sí se agrupaban en collegia, con cuota de entrada, magister y banquetes. El juego lo cuenta así en cada modo.
// Talos (290) ya acompaña en Atenas tras la misión de Hefesto: por eso aquí la criatura es otra del mismo taller divino.
// Prefijo ct, objeto CT, partida state.ct.
const CT={site:null,plot:null,nodes:[],hill:null,qcDone:false,built:{},bull:null,icor:[],t:0,mining:false};
function ctRO(){return MODE==='roma';}
function ctz(){if(!state.ct||typeof state.ct!=='object')state.ct={in:0,pick:0,inv:{},prod:{},obras:{},taken:{},icor:{},toro:0,follow:1,seen:{}};
  const z=state.ct;for(const k of['inv','prod','obras','taken','icor','seen'])if(!z[k]||typeof z[k]!=='object')z[k]={};return z;}
// ---------- materiales: lo que se pica, según el modo
const CT_MIN={
 atenas:{marmol:['Mármol del Pentélico','#efebe2'],himeto:['Mármol gris del Himeto','#9aa0a6'],poros:['Piedra caliza (poros)','#d8c49a'],arcilla:['Arcilla','#a8603a'],
   cobre:['Mineral de cobre (malaquita)','#2f9a6a'],hierro:['Mineral de hierro','#7a3a2a'],galena:['Galena (mineral de plomo)','#5a6470']},
 roma:{travertino:['Travertino','#e2d6b4'],toba:['Toba volcánica','#b89a6a'],arcilla:['Arcilla','#a8603a'],
   cobre:['Mineral de cobre (malaquita)','#2f9a6a'],hierro:['Mineral de hierro','#7a3a2a'],galena:['Galena (mineral de plomo)','#5a6470']}};
const CT_STONE={atenas:['marmol','himeto','poros'],roma:['travertino','toba']};
function ctMin(){return CT_MIN[ctRO()?'roma':'atenas'];}
function ctMN(k){const m=ctMin()[k];return m?m[0]:k;}
// lo que sale del taller
const CT_PROD={sillar:()=>'Sillar (bloque tallado)',ladrillo:()=>ctRO()?'Ladrillo cocido (later)':'Ladrillo y teja de barro',bronce:()=>'Lingote de bronce',hierro:()=>'Lingote de hierro',plomo:()=>'Lingote de plomo',estano:()=>'Estaño'};
function ctPN(k){const f=CT_PROD[k];return f?f():k;}
// recetas del taller: [producto, cantidad, {material: n}, coste en monedas, quién lo hace, explicación]
function ctRecipes(){const ro=ctRO(),st=CT_STONE[ro?'roma':'atenas'];return[
  ['sillar',1,{piedra:2},0,'el tallista','Con el pico y la escoda se escuadra la piedra hasta dejar un bloque de caras planas, listo para encajar sin argamasa.'],
  ['ladrillo',4,{arcilla:2},1,'el horno de cocer',ro?'La arcilla se amasa con agua y arena, se moldea en placas, se seca al sol y se cuece en el horno. En Roma, el ladrillo cocido forra el hormigón de casi todo lo que se construye.':'En Atenas se construye casi todo con adobe, barro secado al sol; se cuecen en el horno las tejas de los tejados, que duran mucho más.'],
  ['bronce',1,{cobre:3,estano:1},2,'el fundidor','El cobre se funde con estaño en un crisol, avivando el carbón con fuelles. El bronce de verdad lleva una parte de estaño por cada nueve de cobre; el juego lo simplifica.'],
  ['hierro',1,{hierro:2},2,'el herrero','El mineral se calienta con carbón en un horno bajo: no llega a fundirse, sale una masa esponjosa que el herrero golpea al rojo para quitarle la escoria.'],
  ['plomo',1,{galena:2},1,'el fundidor','La galena se tuesta y se funde; sale plomo, y de ese plomo, con otro fuego, un poco de plata. Así se hacía en las minas de Laurio, en el Ática.']].map(r=>(r[2].piedra?Object.assign(r,{stones:st}):r));}
// obras del solar: [id, nombre, coste {producto:n}, requisito, descripción]
function ctObras(){const ro=ctRO();return[
  ['altar','Altar de piedra',{sillar:2},null,ro?'Un ara pequeña, para ofrecer incienso a los Lares del taller.':'Un pequeño altar de piedra, para ofrecer a Hefesto y a Atenea Ergane, patronos de los oficios.'],
  ['banco','Banco de piedra',{sillar:2},null,'Para que los del taller se sienten a comer a la sombra.'],
  ['horno','Horno de fundición',{ladrillo:8,hierro:1},null,'Un horno de ladrillo con su fuelle: hace falta para fundir algo grande.'],
  ['fuente','Pilón con caño de plomo',{sillar:3,plomo:1},null,ro?'Un pilón de piedra con un caño de plomo, como los de las fuentes de Roma.':'Un pilón de piedra con caño de plomo, para lavar el polvo de mármol.'],
  ['pedestal','Pedestal',{sillar:3},null,'Una basa de piedra: para poner encima algo que merezca la pena.'],
  ['toro','Toro de bronce',{bronce:6,hierro:2},['horno','pedestal'],'Un toro de bronce del tamaño de uno de verdad, fundido por piezas y soldado, como los de Hefesto.']];}
function ctRank(){const n=Object.keys(ctz().obras).length;return n>=4?2:n>=2?1:0;}
function ctRankName(i){return (ctRO()?['Discipulus (aprendiz)','Lapidarius (cantero)','Magister lapidariorum']:['Peón de la cuadrilla','Cantero (lithourgós)','Maestro cantero'])[i===undefined?ctRank():i];}
// ---------- el taller y su maestro
function ctMaster(){return ctRO()?{name:'Tiberio Claudio Eutiques',sub:'magister del collegium de los canteros',look:{chiton:'#b8a888',hair:'#bab0a0',beard:false}}:{name:'Sosicles',sub:'contratista de obras, jefe de canteros',look:{chiton:'#9a8a70',hair:'#5a4a3a',beard:true}};}
function ctSetup(){ctz();if(CT.site)return;const ro=ctRO();
  let f=ro?(artAnchor('ro_emporio',-22,18)||artAnchor('ro_horrea',-16,14)):(artAnchor('ceramico',-12,10)||(typeof AG!=='undefined'?findFree(AG.x-70,AG.z-40,1):null));
  if(!f)return;CT.site={x:f[0],z:f[1]};const M=ctMaster();artPerson(f,M.look,'ct:maestro',M.name,M.sub,3);
  // el solar, al lado
  const p=findFree(f[0]+9,f[1]+7,4)||[f[0]+9,f[1]+7];CT.plot={x:p[0],z:p[1],y:floorAt(p[0],p[1])};
  ctPlotMark();for(const k in ctz().obras)ctBuildObra(k,true);
  if(ctz().toro)ctBullMake();ctIcorSetup();if(ctz().in)ctHills();}
function ctPlotMark(){const P=CT.plot,g=grp(P.x,P.y,P.z,0),m=lam('#8a7a5a');for(const[a,b,c,d]of[[-6,-6,6,-6],[6,-6,6,6],[6,6,-6,6],[-6,6,-6,-6]]){const L=Math.hypot(c-a,d-b),bx=new THREE.Mesh(new THREE.BoxGeometry(L,0.12,0.12),m);bx.position.set((a+c)/2,0.06,(b+d)/2);bx.rotation.y=Math.atan2(-(d-b),c-a);g.add(bx);}
  for(const[x,z]of[[-6,-6],[6,-6],[6,6],[-6,6]]){const s=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.6,0.12),lam('#6a5030'));s.position.set(x,0.3,z);g.add(s);}CT.plotG=g;
  egxObj(P.x,P.z-6.5,P.y,'ct:solar','Tu solar',ctRO()?'del collegium':'junto al taller',2.4);}
// ---------- el pico
function ctGivePick(){const z=ctz();z.pick=1;try{const h=hbz(),b=hbBar();if(!b.includes('pico')){const i=b.indexOf('vacio');b[i>=0?i:7]='pico';}h.got=h.got||{};h.got.pico=1;}catch(e){}save();try{hbRender(true);}catch(e){}}
HB_ITEMS.push({k:'pico',n:()=>ctRO()?'Pico de cantero (dolabra)':'Pico de cantero (skapáne)',has:()=>!!(state&&state.ct&&state.ct.pick),use:()=>ctPickUse(),how:'Te lo dan al entrar en los canteros de la ciudad (junto al Cerámico en Atenas; junto al muelle de los mármoles en Roma).'});
{const f=hbIcon;hbIcon=function(k){if(k==='pico')return '<path d="M5 20L15 10"/><path d="M7 7c4-3.5 10-3.5 13 0c-3.5-1.2-7-1-10 1.6"/>';return f.apply(this,arguments);};}
{const f=heldModel;heldModel=function(k){if(k==='pico'){if(HELD.models.pico)return HELD.models.pico;const g=new THREE.Group(),h=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.022,0.62,6),lam('#8a6238'));h.position.y=0.05;g.add(h);
    const hd=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.045,0.04),lam('#5a5a60'));hd.position.y=0.35;g.add(hd);const tip=new THREE.Mesh(new THREE.ConeGeometry(0.024,0.09,4),lam('#5a5a60'));tip.rotation.z=-Math.PI/2;tip.position.set(0.21,0.35,0);g.add(tip);
    g.rotation.x=-0.2;g.traverse(o=>{if(o.isMesh)o.renderOrder=2;});HELD.models.pico=g;return g;}return f.apply(this,arguments);};}
function ctPickUse(){const n=ctNear(4.5);if(n)return ctMine(n);toast('Aquí no hay ninguna veta. Búscalas en la cantera o en lo alto de los cerros: son rocas con vetas de colores que brillan un poco.');}
function ctNear(r){let best=null,bd=r*r;for(const n of CT.nodes){if(!n.g||!n.g.parent)continue;const d=(n.x-player.x)**2+(n.z-player.z)**2;if(d<bd&&Math.abs(n.y-player.feet)<6){bd=d;best=n;}}return best;}
// ---------- vetas
function ctNodeMake(id,x,z,y,kind){const col=(ctMin()[kind]||['','#999'])[1],g=new THREE.Group();g.position.set(x,y,z);
  const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(0.9,0),lam(kind==='arcilla'?'#8a5a3a':'#8a8278'));rock.scale.set(1.3,0.8,1.1);rock.position.y=0.45;g.add(rock);
  const vm=new THREE.MeshBasicMaterial({color:col}),veins=new THREE.Group();for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.OctahedronGeometry(0.16,0),vm);const a=i*1.26;c.position.set(Math.cos(a)*0.7,0.55+((i*37)%5)*0.09,Math.sin(a)*0.6);c.scale.set(1,1.8,1);c.rotation.set(a,a*0.7,0.3);veins.add(c);}g.add(veins);
  g.userData.noSeal=1;g.userData.noInst=1;scene.add(g);addCirc(x,z,0.9);
  const n={id,x,z,y,kind,g,veins};n.o=egxObj(x,z,y,'ct:veta:'+id,'Veta: '+ctMN(kind),'pulsa E para picar',2.8);CT.nodes.push(n);ctNodeShow(n);return n;}
function ctNodeShow(n){const left=ctz().taken[n.id]!==state.day;n.veins.visible=left;if(n.o&&n.o.data)n.o.data.name=left?'Veta: '+ctMN(n.kind):'Veta agotada por hoy';}
// en la cantera (082): cuatro vetas de la piedra de allí, arcilla y un poco de mineral
function ctQC(){if(CT.qcDone||!QC.built)return;CT.qcDone=true;const ro=ctRO(),S=ro?'travertino':'marmol';
  [[-60,-20,S],[-20,-26,S],[20,-26,S],[55,-15,S],[-62,20,'arcilla'],[60,22,'arcilla'],[30,46,'hierro'],[-25,48,'cobre']].forEach(([x,z,k],i)=>ctNodeMake('qc'+i,QC.X+x,QC.Z+z,QC.Y,k));}
{const f=qcBuild;qcBuild=function(){const r=f.apply(this,arguments);try{if(state&&state.ct&&state.ct.in)ctQC();}catch(e){console.warn('canteros qc',e);}return r;};}
// en los cerros de alrededor de la ciudad: se buscan las cimas una vez (siempre las mismas para el mismo mapa)
function ctHills(){if(CT.hill||!CT.site)return;CT.hill=[];const cx=CT.site.x,cz=CT.site.z,H=(x,z)=>{try{return terrainH(x,z);}catch(e){return 0;}},C=[];
  for(let r=300;r<=1500;r+=60)for(let k=0,n=Math.round(r/25);k<n;k++){const a=k/n*TAU,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r,h=H(x,z);if(!(h>12))continue;
    const m=(H(x+70,z)+H(x-70,z)+H(x,z+70)+H(x,z-70))/4,pr=h-m;if(pr<3)continue;if(Math.abs(H(x+3,z)-h)>2.5||Math.abs(H(x,z+3)-h)>2.5)continue;C.push([pr+h*0.05,x,z]);}
  C.sort((a,b)=>b[0]-a[0]);const ro=ctRO(),kinds=ro?['toba','cobre','hierro','galena','arcilla','toba','cobre','galena']:['himeto','cobre','galena','hierro','poros','arcilla','cobre','galena'];
  for(const[,x,z]of C){if(CT.hill.length>=8)break;if(CT.hill.some(p=>Math.hypot(p.x-x,p.z-z)<220))continue;let ok=true;try{ok=isFree(x,z,1.5);}catch(e){}if(!ok)continue;
    const n=ctNodeMake('h'+CT.hill.length,x,z,floorAt(x,z),kinds[CT.hill.length]);CT.hill.push(n);}}
function ctWhere(n){let best=null,bd=1e18;for(const p of PLACES){if(p.x===undefined)continue;const d=(p.x-n.x)**2+(p.z-n.z)**2;if(d<bd){bd=d;best=p;}}const dist=Math.round(Math.hypot(n.x-CT.site.x,n.z-CT.site.z)/50)*50;
  return (best&&bd<700*700?'en lo alto de un cerro, cerca de '+best.name:'en lo alto de un cerro')+' (a unos '+dist+' m del taller)';}
function ctMine(n){const z=ctz();if(!z.pick){toast('Sin pico no puedes sacar nada de esta roca. Los canteros de la ciudad te darían uno.');return;}
  if(z.taken[n.id]===state.day){toast('Esta veta ya la has picado hoy. Mañana habrá aflorado más.');return;}if(CT.mining)return;CT.mining=true;
  toast('⛏ Picas la roca, golpe a golpe…');try{if(typeof legSfx==='function')legSfx('clang');}catch(e){}
  setTimeout(()=>{CT.mining=false;let k=1;const bull=ctBullNear();if(bull)k++;if(ctRank()>=2&&Math.random()<0.5)k++;z.inv[n.kind]=(z.inv[n.kind]||0)+k;z.taken[n.id]=state.day;
    if(!z.seen[n.kind]){z.seen[n.kind]=1;try{qAdd('ar',1,'Has sacado '+ctMN(n.kind).toLowerCase()+' con tus manos.');}catch(e){}}save();ctNodeShow(n);
    try{if(typeof sfxCoin==='function')sfxCoin();}catch(e){}toast('<span class="label">+'+k+' '+ctMN(n.kind)+'</span>'+(bull?'<br>El toro de bronce carga con una pieza más.':'')+'<br>Llévalo al taller: '+ctMaster().name+'.');},1300);}
// ---------- el diálogo del maestro
function ctAct(o){const a=String(o.act).slice(3);if(a==='maestro')return ctTalk();if(a==='solar')return ctSolar();if(a.startsWith('veta:')){const n=CT.nodes.find(q=>q.id===a.slice(5));if(n)ctMine(n);return;}
  if(a.startsWith('icor:'))return ctIcorTake(+a.slice(5));if(a==='toro')return ctToroTalk();}
{const f=egxAct0;egxAct0=function(o){if(String(o.act).startsWith('ct:'))return ctAct(o);return f(o);};}
function ctSay(html,btns){const M=ctMaster();vmS('⛏',M.name,M.sub,html,btns);}
function ctTalk(){const z=ctz(),ro=ctRO();
  if(!z.in){ctSay(ro?'<p>Junto al muelle de los mármoles, en un patio lleno de bloques, polvo y ruido de mazas, un hombre de pelo blanco repasa unas tablillas. «Esto es el collegium de los canteros y marmolistas: los que sacamos la piedra, la cortamos y la ponemos. Pagamos una cuota, tenemos nuestro magister, nuestro dios y nuestra fiesta, y si uno muere, el collegium paga su entierro. ¿Quieres entrar? Son diez sestercios. Te daremos un pico».</p>':
      '<p>Junto al Cerámico, un hombre con las manos agrietadas reparte a su cuadrilla entre las obras de la ciudad. «Yo contrato trabajos de piedra: un muro para el santuario, unos escalones, unas columnas. La ciudad paga por obra y yo pago a mi gente por día: una dracma, sea ciudadano, meteco o esclavo, como en el Erecteion. ¿Buscas trabajo? Te doy un pico y te enseño».</p>',
      [[ro?'Entrar en el collegium (10 sestercios)':'Entrar en la cuadrilla',ctJoin,'quiz'],['¿Cómo era esto de verdad?',ctHist,'quiz'],vmBye]);return;}
  const r=ctRank(),inv=ctInvHTML();
  ctSay('<p>«'+(r===0?'¿Qué traes hoy?':r===1?'Buen trabajo el de tu solar.':'Ya eres de los mejores del taller.')+'» Eres <b>'+ctRankName()+'</b>.</p>'+inv+(z.toro===1?'<p class="sub">El toro de bronce espera en su pedestal. Te falta ícor: '+ctIcorN()+' de '+CT.icor.length+' gotas.</p>':''),
    [['Llevar lo que he sacado al taller',ctTaller,'quiz'],[ro?'Comprar estaño de Britania (5 sestercios)':'Comprar estaño a un mercader fenicio (6 óbolos)',ctTin,'quiz'],['Construir en mi solar',ctSolar,'quiz'],['¿Dónde hay vetas?',ctVetas,'quiz'],...(z.toro?[['El toro de bronce',ctToroTalk,'quiz']]:[]),['¿Cómo era esto de verdad?',ctHist,'quiz'],vmBye]);}
function ctInvHTML(){const z=ctz(),a=Object.entries(z.inv).filter(([,v])=>v>0).map(([k,v])=>v+' × '+ctMN(k)),b=Object.entries(z.prod).filter(([,v])=>v>0).map(([k,v])=>v+' × '+ctPN(k));
  return '<p class="sub"><b>Llevas:</b> '+(a.length?a.join(' · '):'nada picado todavía')+'<br><b>En el taller tienes:</b> '+(b.length?b.join(' · '):'nada')+'</p>';}
function ctJoin(){const z=ctz(),ro=ctRO();if(ro){if((state.obols||0)<10){ctSay('<p>«Diez sestercios, ni uno menos: es la cuota de entrada, la misma para todos». No te llega.</p>',[vmBye]);return;}state.obols-=10;try{updateStats();}catch(e){}}
  z.in=1;ctGivePick();ctHills();try{if(QC.built)ctQC();}catch(e){}try{qAdd('so',1,ro?'Ya eres del collegium de los canteros.':'Ya eres de una cuadrilla de canteros.');}catch(e){}save();
  ctSay('<p>Te da un pico de hierro con mango de fresno. «Con esto, a la roca. La buena piedra está en la cantera '+(ro?'de Tíbur (Félix, en el muelle, te lleva)':'del Pentélico (Mnesíteo, el del carro, te lleva)')+', y en lo alto de los cerros de alrededor afloran vetas: piedra, arcilla y mineral de cobre, de hierro, de plomo. Brillan un poco: las verás».</p><p>«Lo que saques, tráemelo: aquí te lo tallamos, te lo cocemos o te lo fundimos. Y con eso puedes construir en ese solar de ahí».</p><p class="sub">El pico está en tu barra de objetos. Cerca de una veta, pulsa E (o elige el pico y pulsa R).</p>',[['¿Dónde hay vetas?',ctVetas,'quiz'],vmBye]);}
function ctHist(){const ro=ctRO();ctSay(ro?'<p><b>Lo histórico.</b> En Roma, la gente del mismo oficio se agrupaba en <i>collegia</i>: tenían un <i>magister</i>, una caja común, cuotas, un dios protector, banquetes en su sede y, sobre todo, pagaban el entierro de sus miembros. Las leyes los vigilaban: desde César y Augusto hacía falta permiso del Senado para fundar uno. Se conocen collegia de carpinteros y constructores (<i>fabri tignuarii</i>), de marmolistas (<i>marmorarii</i>) y de canteros (<i>lapidarii</i>), sobre todo por sus inscripciones.</p><p>En las canteras trabajaban esclavos y hombres libres; en algunas canteras imperiales lejanas, condenados. El travertino de Tíbur, el ladrillo cocido y el hormigón son la piedra de la Roma de Tito.</p><p><b>Lo simplificado.</b> Un miembro de un collegium no picaba vetas de cobre por los montes: el metal llegaba en lingotes desde las minas de Hispania, el hierro de la isla de Elba y el estaño de Britania. El juego lo junta todo en un taller para que puedas hacerlo tú. El bronce real lleva una parte de estaño por cada nueve de cobre, no por cada tres.</p>':
    '<p><b>Lo histórico.</b> En la Atenas del siglo IV no había <i>collegia</i>: las obras públicas se contrataban con particulares, que reunían su cuadrilla. Las cuentas del Erecteion, grabadas en piedra, nombran a cada trabajador y su paga: una dracma al día, igual para ciudadanos, metecos y esclavos. El mármol salía del Pentélico y del Himeto; la piedra blanda de los cimientos, del Pireo.</p><p>La plata y el plomo salían de las minas de Laurio, al sur del Ática, donde trabajaban miles de esclavos en galerías estrechas, en condiciones durísimas. El juego no te pone a trabajar allí: lo cuenta, no lo juega.</p><p><b>Lo simplificado.</b> El cobre casi no se sacaba en el Ática: venía de Chipre, y el estaño de muy lejos, por mercaderes fenicios. El juego te deja encontrar cobre en los cerros para que puedas hacer bronce. El bronce real lleva una parte de estaño por cada nueve de cobre, no por cada tres.</p>',[['Volver',ctTalk],vmBye]);}
function ctVetas(){ctHills();const ro=ctRO(),L=(CT.hill||[]).map(n=>'<li><b>'+ctMN(n.kind)+'</b>: '+ctWhere(n)+(ctz().taken[n.id]===state.day?' <span class="sub">(ya picada hoy)</span>':'')+'</li>').join('');
  ctSay('<p>«En la cantera '+(ro?'de Tíbur':'del Pentélico')+' hay '+(ro?'travertino':'mármol')+' de sobra, arcilla y algo de mineral. Y en los cerros:»</p><ul>'+(L||'<li>Ahora mismo no sé decirte.</li>')+'</ul><p class="sub">Cada veta se puede picar una vez al día.</p>',[['Volver',ctTalk],vmBye]);}
function ctTin(){const z=ctz(),ro=ctRO(),c=ro?5:6;if((state.obols||0)<c){ctSay('<p>No te llega el dinero.</p>',[['Volver',ctTalk],vmBye]);return;}state.obols-=c;try{updateStats();}catch(e){}z.inv.estano=(z.inv.estano||0)+1;save();try{sfxCoin();}catch(e){}
  ctSay(ro?'<p>«Estaño de Britania, del otro lado del océano. Viene por Galia, en barcos y en mulas: por eso es caro».</p>':'<p>«Estaño. Nadie sabe bien de dónde lo traen los fenicios; dicen que de unas islas del fin del mundo, más allá de las Columnas de Heracles. Por eso vale lo que vale».</p>',[['Comprar otro',ctTin,'quiz'],['Volver',ctTalk],vmBye]);}
CT_MIN.atenas.estano=['Estaño','#c8c8c0'];CT_MIN.roma.estano=['Estaño','#c8c8c0'];
function ctHave(need,stones){const z=ctz(),out={};for(const k in need){if(k==='piedra'){let n=need[k];for(const s of stones){const t=Math.min(n,z.inv[s]||0);if(t){out[s]=(out[s]||0)+t;n-=t;}}if(n>0)return null;}else{if((z.inv[k]||0)<need[k])return null;out[k]=need[k];}}return out;}
function ctTaller(){const z=ctz(),ro=ctRO(),R=ctRecipes();
  const btn=R.map((r,i)=>{const ok=ctHave(r[2],r.stones)&&(state.obols||0)>=r[3];const need=Object.entries(r[2]).map(([k,v])=>v+' '+(k==='piedra'?'de piedra':ctMN(k).toLowerCase())).join(' + ')+(r[3]?' + '+r[3]+(ro?' sest.':' ób.')+' de carbón':'');
    return[(ok?'':'(te falta) ')+r[1]+' × '+ctPN(r[0])+' ← '+need,()=>ctMake(i),'quiz'];});
  ctSay('<p>«A ver qué traes». En el patio, el tallista, el horno de cocer y la fragua del fundidor.</p>'+ctInvHTML(),[...btn,['Volver',ctTalk],vmBye]);}
function ctMake(i){const z=ctz(),r=ctRecipes()[i],use=ctHave(r[2],r.stones),ro=ctRO();if(!use||(state.obols||0)<r[3]){ctSay('<p>«Con eso no me llega. Necesito '+Object.entries(r[2]).map(([k,v])=>v+' '+(k==='piedra'?'de piedra':ctMN(k).toLowerCase())).join(' y ')+(r[3]?', y '+r[3]+(ro?' sestercios':' óbolos')+' para el carbón':'')+'».</p>',[['Volver',ctTaller],vmBye]);return;}
  for(const k in use)z.inv[k]-=use[k];state.obols-=r[3];try{updateStats();}catch(e){}z.prod[r[0]]=(z.prod[r[0]]||0)+r[1];save();
  ctSay('<p><b>'+r[1]+' × '+ctPN(r[0])+'</b>, de '+r[4]+'.</p><p>'+r[5]+'</p>'+ctInvHTML(),[['Hacer más',ctTaller,'quiz'],['Construir en mi solar',ctSolar,'quiz'],vmBye]);}
// ---------- obras en el solar
function ctSolar(){const z=ctz();if(!z.in){toast('Este solar es de los canteros. Habla con '+ctMaster().name+'.');return;}
  const L=ctObras().filter(o=>!z.obras[o[0]]).map(o=>{const can=Object.entries(o[2]).every(([k,v])=>(z.prod[k]||0)>=v)&&(!o[3]||o[3].every(q=>z.obras[q]));
    const cost=Object.entries(o[2]).map(([k,v])=>v+' × '+ctPN(k).toLowerCase()).join(' + ')+(o[3]?' (antes: '+o[3].map(q=>ctObras().find(x=>x[0]===q)[1].toLowerCase()).join(' y ')+')':'');
    return[(can?'':'(te falta) ')+o[1]+' ← '+cost,()=>ctBuild(o[0]),'quiz'];});
  const done=ctObras().filter(o=>z.obras[o[0]]).map(o=>o[1]);
  vmS('⛏','Tu solar',ctRankName(),'<p>Un trozo de tierra junto al taller, marcado con estacas.'+(done.length?' Ya has hecho: <b>'+done.join(', ')+'</b>.':'')+'</p>'+ctInvHTML(),[...L,vmBye]);}
function ctBuild(id){const z=ctz(),o=ctObras().find(x=>x[0]===id);if(!o||z.obras[id])return;
  const can=Object.entries(o[2]).every(([k,v])=>(z.prod[k]||0)>=v)&&(!o[3]||o[3].every(q=>z.obras[q]));
  if(!can){vmS('⛏','Tu solar','te falta material','<p>Para <b>'+o[1].toLowerCase()+'</b> hace falta '+Object.entries(o[2]).map(([k,v])=>v+' × '+ctPN(k).toLowerCase()).join(' y ')+(o[3]?', y haber hecho antes '+o[3].map(q=>ctObras().find(x=>x[0]===q)[1].toLowerCase()).join(' y '):'')+'.</p>'+ctInvHTML(),[['Volver',ctSolar],vmBye]);return;}
  const r0=ctRank();for(const[k,v]of Object.entries(o[2]))z.prod[k]-=v;z.obras[id]=state.day||1;if(id==='toro')z.toro=1;save();ctBuildObra(id,false);
  try{qAdd('ar',2,'Has construido: '+o[1].toLowerCase()+'.');}catch(e){}const r1=ctRank();
  vmS('⛏','Tu solar',o[1],'<p>'+o[4]+'</p>'+(r1>r0?'<p><b>Subes de rango: '+ctRankName(r1)+'.</b>'+(r1===2?' A veces sacas una pieza de más al picar.':'')+'</p>':'')+(id==='toro'?ctToroIntro():''),[...(id==='toro'?[]:[['Seguir construyendo',ctSolar,'quiz']]),vmBye]);
  if(id==='toro'){ctBullMake();ctIcorSetup();}}
function ctBuildObra(id,quiet){const P=CT.plot;if(!P||CT.built[id])return;const g=grp(P.x,P.y,P.z,0),ro=ctRO(),st=lam(ro?'#ddd0ae':'#ece6da'),st2=lam(ro?'#c8b890':'#d6cec0'),br=lam('#a8583a'),lead=lam('#6a6e74'),B=(w,h,d,m,x,y,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=true;g.add(b);return b;};
  if(id==='altar'){B(1.1,0.9,0.8,st,-3.5,0.45,-3.5);B(1.3,0.14,1,st2,-3.5,0.97,-3.5);addCirc(P.x-3.5,P.z-3.5,0.8);}
  else if(id==='banco'){B(2.2,0.12,0.6,st,3.5,0.5,-3.8);B(0.3,0.45,0.5,st2,2.6,0.22,-3.8);B(0.3,0.45,0.5,st2,4.4,0.22,-3.8);addCirc(P.x+3.5,P.z-3.8,1);}
  else if(id==='horno'){B(2.2,1.1,2.2,br,-3.5,0.55,3.5);const d=new THREE.Mesh(new THREE.SphereGeometry(1.05,12,8,0,TAU,0,Math.PI/2),br);d.position.set(-3.5,1.1,3.5);g.add(d);const ch=B(0.4,1.2,0.4,br,-3.5,2.4,3.5);ch.castShadow=false;
    const mouth=new THREE.Mesh(new THREE.PlaneGeometry(0.6,0.5),new THREE.MeshBasicMaterial({color:'#ff8a3a'}));mouth.position.set(-3.5,0.5,4.62);g.add(mouth);addCirc(P.x-3.5,P.z+3.5,1.3);}
  else if(id==='fuente'){B(2,0.6,1.2,st,3.5,0.3,3.8);const w=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1),new THREE.MeshLambertMaterial({color:'#5a8aa0'}));w.rotation.x=-Math.PI/2;w.position.set(3.5,0.58,3.8);g.add(w);B(0.5,1.5,0.3,st2,3.5,0.75,4.5);
    const p=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.4,6),lead);p.rotation.x=Math.PI/2;p.position.set(3.5,1.2,4.25);g.add(p);addCirc(P.x+3.5,P.z+3.8,1.1);}
  else if(id==='pedestal'){B(2.6,0.9,1.4,st,0,0.45,0.5);B(2.9,0.14,1.7,st2,0,0.97,0.5);B(2.9,0.14,1.7,st2,0,0.07,0.5);addCirc(P.x,P.z+0.5,1.5);}
  CT.built[id]=g;if(!quiet)try{if(typeof sfxCoin==='function')sfxCoin();}catch(e){}}
// ---------- el toro de bronce
const CT_BRONZE=new THREE.MeshPhongMaterial({color:'#9a6a34',specular:'#ffd9a0',shininess:70,emissive:'#1a0e04'});
function ctBullMake(){if(CT.bull||!CT.plot)return;const P=CT.plot;let q=null;try{if(typeof crbHas==='function'&&crbHas('toro'))q=crbQuad({g:scene},'toro',0.95);}catch(e){q=null;}
  if(!q){try{if(typeof crbLoad==='function')crbLoad();}catch(e){}q=herSimple({g:scene},'#9a6a34',1.25,0.8);CT.bullTry=1;}
  q.g.traverse(o=>{if(o.isMesh){o.material=CT_BRONZE;o.castShadow=true;}});q.g.userData.noSeal=1;q.g.userData.noCull=1;
  const awake=ctz().toro===2;q.g.position.set(P.x,P.y+(awake?0:1.04),P.z+0.5);q.g.rotation.y=Math.PI*0.5;
  if(!q.g.parent)scene.add(q.g);CT.bull=q;CT.bullV={x:0,z:0};if(!CT.bullO)CT.bullO=egxObj(P.x,P.z+2,P.y,'ct:toro','El toro de bronce',awake?'despierto':'dormido',3);}
function ctBullUpgrade(){if(!CT.bullTry||!CT.bull)return;try{if(typeof crbHas!=='function'||!crbHas('toro'))return;}catch(e){return;}const o=CT.bull,p=o.g.position.clone(),ry=o.g.rotation.y;
  if(o.g.parent)o.g.parent.remove(o.g);CT.bull=null;CT.bullTry=0;ctBullMake();if(CT.bull){CT.bull.g.position.copy(p);CT.bull.g.rotation.y=ry;}}
function ctBullNear(){const z=ctz();if(z.toro!==2||!CT.bull||!z.follow)return false;const p=CT.bull.g.position;return Math.hypot(p.x-player.x,p.z-player.z)<12;}
function ctToroIntro(){return '<p>Fundido por piezas y soldado, el toro de bronce brilla en su pedestal como recién salido de la fragua de Hefesto. Pero está quieto: frío, hueco.</p><p>«Los toros de Hefesto echaban fuego por la boca y nadie podía uncirlos», dice '+ctMaster().name+'. «Dicen que lo que mueve a las criaturas de bronce del dios es el <b>ícor</b>, la sangre dorada de los inmortales, como la que corría por la única vena de Talos. Desde que lo terminaste, en los templos de la ciudad aparecen al alba gotas doradas. Recógelas: '+CT.icor.length+'».</p>';}
function ctToroTalk(){const z=ctz();if(z.toro===1){const n=ctIcorN(),N=CT.icor.length;
    vmS('🐂','El toro de bronce','dormido','<p>Frío y quieto en su pedestal. En el cuello tiene una pequeña tapa, como la vena de Talos.</p><p>Ícor reunido: <b>'+n+' de '+N+'</b>.'+(n<N?' Las gotas brillan en los templos: '+ctIcorWhere()+'.':'')+'</p>',[...(n>=N?[['Verter el ícor en la vena del toro',ctWake,'quiz']]:[]),vmBye]);return;}
  if(z.toro===2)vmS('🐂','El toro de bronce','despierto','<p>Resopla una nube de vapor caliente y te empuja con el morro, como un buey manso. Huele a fragua.</p>',[[z.follow?'Que se quede aquí, en el solar':'Que venga conmigo',()=>{z.follow=z.follow?0:1;save();closeDialog();toast(z.follow?'El toro de bronce te sigue. Cuando piques una veta cerca de él, cargará con una pieza más.':'El toro se queda en tu solar.');},'quiz'],['Su historia',ctToroMyth,'quiz'],vmBye]);}
function ctToroMyth(){vmS('🐂','Los toros de bronce','el mito','<p>Hefesto forjó para Eetes, rey de la Cólquide, dos toros con pezuñas de bronce que echaban fuego por la boca. Eetes le puso a Jasón una prueba imposible: uncirlos, arar con ellos un campo y sembrarlo con dientes de dragón. Medea, la hija del rey, le dio un ungüento que lo protegía del fuego, y Jasón los unció.</p><p class="sub">Lo cuentan Apolonio de Rodas (Argonáuticas, libro III) y Ovidio (Metamorfosis, libro VII). Que el ícor los despierte es una licencia del juego: en el mito, el ícor es lo que corría por la vena de Talos, el gigante de bronce de Creta.</p>',[vmBye]);}
// ---------- el ícor: gotas doradas en los templos de la ciudad, una vez terminado el toro
function ctIcorN(){const z=ctz();return CT.icor.filter(d=>z.icor[d.id]).length;}
function ctIcorWhere(){const z=ctz();return CT.icor.filter(d=>!z.icor[d.id]).map(d=>d.name).join(', ');}
function ctIcorSetup(){const z=ctz();if(!z.toro||CT.icor.length)return;const re=/templo|santuario|partenón|erecteion|hefesteion|ara |altar|capitolio|vesta|panteón|olimpieion|asclep|aedes|aedes/i,cand=PLACES.filter(p=>p.x!==undefined&&re.test(p.name||''));
  const pick=[];for(const p of cand){if(pick.length>=7)break;if(pick.some(q=>Math.hypot(q.x-p.x,q.z-p.z)<120))continue;if(CT.site&&Math.hypot(p.x-CT.site.x,p.z-CT.site.z)>2600)continue;pick.push(p);}
  pick.forEach((p,i)=>{const f=findFree(p.x+6,p.z+6,1)||[p.x+6,p.z+6],y=floorAt(f[0],f[1]),id='i'+i;const d={id,name:p.name,x:f[0],z:f[1],y};
    const m=new THREE.Mesh(new THREE.SphereGeometry(0.13,10,8),new THREE.MeshBasicMaterial({color:'#ffd24a'}));m.scale.set(1,1.4,1);m.position.set(f[0],y+1.1,f[1]);m.userData.noSeal=1;scene.add(m);
    const halo=new THREE.Mesh(new THREE.SphereGeometry(0.4,10,8),new THREE.MeshBasicMaterial({color:'#ffcf5a',transparent:true,opacity:0.25,depthWrite:false}));halo.position.copy(m.position);scene.add(halo);d.m=m;d.h=halo;
    d.o=egxObj(f[0],f[1],y,'ct:icor:'+i,'Una gota dorada','ícor',2.6);CT.icor.push(d);m.visible=halo.visible=!z.icor[id];});}
function ctIcorTake(i){const z=ctz(),d=CT.icor[i];if(!d||z.icor[d.id])return;z.icor[d.id]=1;save();d.m.visible=d.h.visible=false;if(d.o&&d.o.data)d.o.data.name='Aquí hubo una gota dorada';
  try{if(typeof sfxCoin==='function')sfxCoin();}catch(e){}const n=ctIcorN(),N=CT.icor.length;
  toast('<span class="label">Ícor: '+n+' de '+N+'</span><br>'+(n<N?'Una gota espesa y dorada, tibia, que no se derrama. La guardas en un frasquito.':'Ya tienes todo el ícor. Vuelve a tu solar y viértelo en la vena del toro.'));}
function ctWake(){const z=ctz();if(!z.toro||z.toro>=2||!CT.icor.length||ctIcorN()<CT.icor.length)return;z.toro=2;z.follow=1;save();closeDialog();try{qAdd('kl',2,'Has despertado un toro de bronce.');}catch(e){}
  CT.wakeT=3;if(CT.bullO){const B=CT.bullO;try{scene.remove(B.lb);B.lb=labelSprite('El toro de bronce','despierto',false);B.lb.visible=false;scene.add(B.lb);}catch(e){}}
  toast('<span class="label">El toro de bronce despierta</span><br>El ícor corre por la vena. El bronce cruje, se calienta, y el toro baja del pedestal resoplando vapor. Ahora te sigue.');}
// ---------- cada fotograma: el toro despierto camina detrás de ti; los toros de Blender sustituyen al sencillo cuando se cargan
gfHook('349_canteros',function(dt){if(!state||ui==='start'||!CT.bull)return;try{CT.t+=dt;if(CT.bullTry&&CT.t>3){CT.t=0;ctBullUpgrade();}
  const z=ctz(),o=CT.bull,g=o.g,P=CT.plot;if(z.toro!==2)return;
  if(CT.wakeT>0){CT.wakeT-=dt;g.position.y=Math.max(P.y,g.position.y-dt*0.6);g.position.z+=dt*0.9;return;}
  let tx,tz;if(z.follow){const a=player.yaw;tx=player.x+Math.sin(a)*3.4;tz=player.z+Math.cos(a)*3.4;}else{tx=P.x;tz=P.z+3;}
  const dx=tx-g.position.x,dz=tz-g.position.z,d=Math.hypot(dx,dz);
  if(d>70){g.position.set(tx,floorAt(tx,tz),tz);return;}   // tras un viaje o un salto de lugar, aparece a tu lado
  const sp=d>1.2?Math.min(9,d*1.4):0;if(sp>0){g.position.x+=dx/d*sp*dt;g.position.z+=dz/d*sp*dt;const ry=Math.atan2(dx,dz);let df=ry-g.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));g.rotation.y+=df*Math.min(1,dt*5);}
  g.position.y=floorAt(g.position.x,g.position.z);const w=sp>0?Math.sin(CT.t*sp*1.6)*0.5:0;(o.legs||[]).forEach((L,i)=>{L.rotation.x=(i%3===0?1:-1)*w;});
  if(CT.bullO){CT.bullO.x=g.position.x;CT.bullO.z=g.position.z;CT.bullO.y=g.position.y;if(CT.bullO.lb)CT.bullO.lb.position.set(g.position.x,g.position.y+2.8,g.position.z);}}catch(e){if(!CT.err){CT.err=1;console.warn('canteros',e);}}});
// las vetas vuelven a brillar cada día nuevo; las cimas se buscan cuando ya eres del oficio
slowTick(()=>{try{if(!state||!state.ct)return;for(const n of CT.nodes)ctNodeShow(n);}catch(e){}},5000,'349_canteros:vetas');
{const f=qcSetup;qcSetup=function(){const r=f.apply(this,arguments);try{ctSetup();}catch(e){console.warn('canteros',e);}return r;};}
function ctReport(){const z=ctz();return 'Canteros: '+(z.in?ctRankName():'fuera')+' · vetas '+CT.nodes.length+' (cerros '+(CT.hill?CT.hill.length:0)+') · obras '+Object.keys(z.obras).length+' · ícor '+ctIcorN()+'/'+CT.icor.length+' · toro '+(z.toro||0);}
