// ============================================================ INFORME «DE BIEN A EXCELENTE», MEDIDA 6: EL MAPA DEL SABER (22/12)  ·  ?msb=0 lo apaga
// El códice (099) guarda lo leído como una lista. El mapa del saber lo convierte en una red que crece: ocho grandes temas
// (quién manda, dioses, trabajo, vida diaria, murallas y ejércitos, arte y saber, agua y obras, muerte y memoria); cada estela leída
// se une a uno o dos temas (por su contenido) y se colorea por la ciudad donde se leyó. Lo que enseña no es cada dato, sino las
// relaciones: cuando un tema reúne estelas de dos ciudades distintas, aparece una CONEXIÓN («Has unido Corinto y Atenas por los
// dioses»). Al pulsar un tema se ven sus estelas agrupadas por ciudad, una pregunta para comparar y un hueco para escribir la
// comparación (se guarda en la partida y en el registro del docente). Los temas vacíos se ven en gris, con una pista de dónde buscar.
// Se abre desde Esc → Partida, desde el códice y desde «Tu viaje».
const MSB={on:!/[?&]msb=0/.test(location.search),cache:null,n:0,err:null};
const MSB_T=[
 {k:'gob',n:'Quién manda',ic:'⚖',c:'#d9a24a',re:/asamblea|consejo|magistrad|arconte|c[oó]nsul|senado|\bley(es)?\b|juicio|tribunal|vot[oa]|comicios|elecci|tiran[oí]|\brey\b|emperador|decreto|sentencia|ciudadan|\bforo\b|[aá]gora|curia|bouleuterio|pritane|[eé]foro|censo|pleito/gi,
  q:'¿Quién decide en cada uno de estos sitios: muchos, pocos o uno solo? ¿Qué se parece y qué no?',hint:'el ágora o el foro de cualquier ciudad'},
 {k:'dio',n:'Dioses y fiestas',ic:'✦',c:'#b48ad9',re:/templo|\bdios|diosa|altar|sacrifici|santuario|culto|sacerdot|fiesta|or[aá]culo|misterios|ninfa|ofrenda|exvoto|J[uú]piter|Zeus|Apolo|Atenea|Minerva|Isis|Mitra|Hera\b|Juno|Venus|Afrodita|Dioniso|Baco|Dem[eé]ter|Ceres|Poseid[oó]n|Neptuno|Hermes|Mercurio|lares|penates/gi,
  q:'¿Rezan a los mismos dioses con otros nombres? ¿Qué fiesta o rito es solo de aquí?',hint:'un templo o un santuario'},
 {k:'tra',n:'Trabajo y comercio',ic:'⚒',c:'#c98a5a',re:/mercad|comerci|[aá]nfora|taller|artesan|oficio|vend[eií]|compr[ae]|moneda|aceite|\bvino\b|\blana\b|cer[aá]mica|alfarer|herrer|\bmina|\boro\b|plata|[aá]mbar|vidrio|astiller|tintorer|panader|batan|queso|miel|madera|cantera|sal\b|pesca/gi,
  q:'¿De qué vive la gente de cada sitio? ¿Qué se lleva de un lugar a otro?',hint:'un puerto, un mercado o un taller'},
 {k:'vid',n:'Vida diaria',ic:'🏠',c:'#8ab06a',re:/\bcasas?\b|familia|ni[ñn][oa]s|mujer|esclav|liberto|comida|\bpan\b|banquete|ba[ñn]o|termas|vestid|boda|escuela|juego|taberna|posada|cocina|vecin|calle|barrio|insula/gi,
  q:'¿Cómo sería un día normal de un niño o una niña en cada uno de estos sitios?',hint:'unas termas, una casa o una escuela'},
 {k:'gue',n:'Murallas y ejércitos',ic:'⛨',c:'#a07060',re:/muralla|ej[eé]rcito|soldad|legi[oó]n|legionari|guerra|batalla|campamento|fortalez|asedio|trofeo|flota|trirreme|hoplita|veterano|conquist|torre/gi,
  q:'¿Por qué se fortificó cada sitio y contra quién? ¿Qué cambió cuando llegó la paz?',hint:'unas murallas o un campamento'},
 {k:'art',n:'Arte y saber',ic:'✎',c:'#6a9ad9',re:/teatro|poeta|poema|fil[oó]sof|biblioteca|estatua|escultor|pintur|mosaico|m[uú]sica|verso|historiador|tragedia|comedia|libro|escrib|Homero|Virgilio|Catulo|Plinio|Plat[oó]n|Arist[oó]teles|S[oó]crates|odeón|retor/gi,
  q:'¿Qué artistas o sabios salieron de cada sitio? ¿Qué se aprendía allí?',hint:'un teatro, una biblioteca o la estela de un poeta'},
 {k:'obr',n:'Agua y obras',ic:'≈',c:'#4ab0b0',re:/acueducto|fuente|puente|calzada|\bv[ií]a\b|camino|canal|cloaca|\br[ií]o\b|lago|\bagua|puerto|faro|\bmole\b|cisterna|dique|ingenier|agrimens|mojon|mojón|límite/gi,
  q:'¿Cómo resolvió cada sitio el agua y los caminos? ¿Quién pagaba esas obras?',hint:'un acueducto, una fuente o un puente'},
 {k:'mue',n:'Muerte y memoria',ic:'☥',c:'#9a9a8a',re:/tumba|necr[oó]polis|funer|muert|enterr|sepul|epitafio|mausoleo|cenotafio|\burna|l[aá]pida|cenizas|antepasad|h[eé]roe/gi,
  q:'¿Cómo recordaba cada sitio a sus muertos? ¿Qué querían que se supiera de ellos?',hint:'una necrópolis o una tumba junto al camino'}];
function msbz(){if(!state.msb||typeof state.msb!=='object')state.msb={};const z=state.msb;z.con=z.con||{};z.notes=z.notes||{};return z;}
const MSB_TAG={};
function msbTags(p){if(MSB_TAG[p.id])return MSB_TAG[p.id];const sc=[];const txt=String(p.text||'').replace(/<[^>]+>/g,' '),nm=String(p.name||'');
  for(const T of MSB_T){const a=(nm.match(T.re)||[]).length*2+(txt.match(T.re)||[]).length;if(a)sc.push([T.k,a]);}
  sc.sort((a,b)=>b[1]-a[1]);const r=sc.length?(sc.length>1&&sc[1][1]>=Math.max(2,sc[0][1]*0.5)?[sc[0][0],sc[1][0]]:[sc[0][0]]):[];MSB_TAG[p.id]=r;return r;}
function msbCity(p){try{const I=islandOf(p.x);if(I)return {id:I.id,n:I.name};}catch(e){}return {id:'_main',n:MODE==='roma'?'Roma':'Atenas'};}
function msbHue(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h%360;}
function msbData(){const L=[];for(const id of(state.places||[])){const p=PLACES.find(q=>q.id===id);if(!p||!p.text)continue;const t=msbTags(p);if(!t.length)continue;L.push({p,t,c:msbCity(p)});}
  const by={};for(const T of MSB_T)by[T.k]={};for(const e of L)for(const k of e.t){(by[k][e.c.id]=by[k][e.c.id]||{n:e.c.n,L:[]}).L.push(e);}
  return {L,by};}
function msbConnections(by){const r=[];for(const T of MSB_T){const C=Object.keys(by[T.k]);if(C.length>=2)r.push([T.k,C.length]);}return r;}
// ---------------------------------------------------------------- comprobar conexiones nuevas al leer
function msbCheck(){if(!MSB.on||!state)return;const z=msbz(),{by}=msbData();
  for(const T of MSB_T){const C=Object.keys(by[T.k]),had=z.con[T.k]||0;if(C.length>=2&&C.length>had){z.con[T.k]=C.length;try{save();}catch(e){}
    const names=C.map(c=>by[T.k][c].n);const a=names[names.length-1],b=names.slice(0,-1).slice(-2).join(' y ');
    try{nlog('conexion',T.k+' · '+names.join(', '));}catch(e){}
    try{if(C.length===2||C.length===4||C.length===8)qAdd('kl',1,'Mapa del saber');}catch(e){}
    setTimeout(()=>{try{toast('<span class="label">'+T.ic+' Nueva conexión en el mapa del saber</span><br>Has unido <b>'+a+'</b> y <b>'+b+'</b> por «'+T.n+'». Compáralos en Esc → Partida → Mapa del saber.');}catch(e){}},700);return;}
    if(C.length>had)z.con[T.k]=C.length;}}
// ---------------------------------------------------------------- la ventana
function msbOpen(sel){if(!MSB.on)return;const D=msbData(),z=msbz();try{nlog('mapa_saber',sel||'');}catch(e){}
  const W=820,H=600,cx=W/2,cy=H/2,R=215,hub={};MSB_T.forEach((T,i)=>{const a=-Math.PI/2+i*2*Math.PI/MSB_T.length;hub[T.k]={x:cx+R*Math.cos(a),y:cy+R*Math.sin(a),a};});
  let svg='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;max-height:62vh;background:radial-gradient(#2a2016,#16110c);border-radius:12px" role="img" aria-label="Mapa del saber">';
  const cons=msbConnections(D.by);
  // líneas entre temas que comparten estelas (puentes)
  const pair={};for(const e of D.L)if(e.t.length===2){const k=e.t.slice().sort().join('|');pair[k]=(pair[k]||0)+1;}
  for(const k in pair){const[a,b]=k.split('|');svg+='<line x1="'+hub[a].x+'" y1="'+hub[a].y+'" x2="'+hub[b].x+'" y2="'+hub[b].y+'" stroke="#f0c890" stroke-opacity="'+Math.min(.5,.08+pair[k]*.05)+'" stroke-width="'+Math.min(6,1+pair[k]*.6)+'"/>';}
  // estelas
  const dots=[];D.L.forEach(e=>{let x,y;const h=msbHue(e.p.id);if(e.t.length===2){const A=hub[e.t[0]],B=hub[e.t[1]],f=.35+(h%30)/100;x=A.x+(B.x-A.x)*f+((h%17)-8)*2;y=A.y+(B.y-A.y)*f+((h%13)-6)*2;}
    else{const A=hub[e.t[0]],ang=A.a+((h%120)-60)*Math.PI/180,r=48+(h%46);x=A.x+r*Math.cos(ang);y=A.y+r*Math.sin(ang);}
    for(const k of e.t)svg+='<line x1="'+x.toFixed(1)+'" y1="'+y.toFixed(1)+'" x2="'+hub[k].x+'" y2="'+hub[k].y+'" stroke="hsl('+msbHue(e.c.id)+',45%,60%)" stroke-opacity=".22"/>';dots.push([x,y,e]);});
  for(const[x,y,e]of dots)svg+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="5" fill="hsl('+msbHue(e.c.id)+',55%,62%)" stroke="#1a120c" data-p="'+e.p.id+'" style="cursor:pointer"><title>'+e.p.name+' · '+e.c.n+'</title></circle>';
  // temas
  for(const T of MSB_T){const h=hub[T.k],C=Object.keys(D.by[T.k]),n=C.reduce((s,c)=>s+D.by[T.k][c].L.length,0),r=22+Math.min(22,n*1.5),on=n>0,act=sel===T.k;
    svg+='<g data-t="'+T.k+'" style="cursor:pointer"><circle cx="'+h.x+'" cy="'+h.y+'" r="'+r+'" fill="'+(on?T.c:'#3a3530')+'" fill-opacity="'+(on?.85:.5)+'" stroke="'+(act?'#fff':C.length>=2?'#f0c890':'#5a4a3a')+'" stroke-width="'+(act?4:C.length>=2?3:1.5)+'"/>'+
     '<text x="'+h.x+'" y="'+(h.y+6)+'" text-anchor="middle" font-size="20" fill="#1a120c">'+T.ic+'</text>'+
     '<text x="'+h.x+'" y="'+(h.y+r+16)+'" text-anchor="middle" font-size="14" fill="'+(on?'#f1e8d8':'#8a7a6a')+'">'+T.n+' · '+n+'</text>'+(C.length>=2?'<text x="'+h.x+'" y="'+(h.y+r+31)+'" text-anchor="middle" font-size="11" fill="#f0c890">'+C.length+' ciudades</text>':'')+'</g>';}
  svg+='<text x="'+cx+'" y="'+(cy-6)+'" text-anchor="middle" font-size="15" fill="#f0c890">'+D.L.length+' estelas</text><text x="'+cx+'" y="'+(cy+14)+'" text-anchor="middle" font-size="13" fill="#cdbfa8">'+cons.length+' de '+MSB_T.length+' temas conectados</text></svg>';
  const cities={};for(const e of D.L)cities[e.c.id]=e.c.n;
  const leg='<div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0;font-size:.85em">'+Object.keys(cities).map(c=>'<span><span style="display:inline-block;width:10px;height:10px;border-radius:5px;background:hsl('+msbHue(c)+',55%,62%)"></span> '+cities[c]+'</span>').join('')+'</div>';
  const o=eduOverlay('msbBox','Mapa del saber','<p style="opacity:.85;margin:2px 0 6px">Cada punto es una estela que has leído; cada círculo grande, un tema. Cuando un tema reúne estelas de varias ciudades, se ilumina su borde: es una conexión. Pulsa un tema para comparar.</p>'+svg+leg+'<div id="msbSide"></div>');
  o.querySelectorAll('g[data-t]').forEach(g=>g.addEventListener('click',()=>msbOpen(g.dataset.t)));
  o.querySelectorAll('circle[data-p]').forEach(c=>c.addEventListener('click',()=>{const p=PLACES.find(q=>q.id===c.dataset.p);if(!p)return;const e=D.L.find(x=>x.p.id===p.id);$('msbSide').innerHTML='<h4 style="color:#f0c890;margin:8px 0 2px">'+p.name+' <span style="opacity:.7;font-weight:normal">· '+(e?e.c.n:'')+'</span></h4><p>'+p.text+'</p><p class="sub">Temas: '+(e?e.t.map(k=>MSB_T.find(T=>T.k===k).n).join(' y '):'')+'</p>';}));
  if(sel)msbSide(sel,D);return o;}
function msbSide(k,D){const T=MSB_T.find(x=>x.k===k),S=$('msbSide');if(!T||!S)return;const by=D.by[k],C=Object.keys(by),z=msbz();
  const lead=t=>{t=String(t||'').replace(/<[^>]+>/g,'');try{if(typeof tcSplit==='function'){const r=tcSplit(t);if(r&&r[0])return r[0];}}catch(e){}return t.length>180?t.slice(0,180)+'…':t;};
  let h='<h4 style="color:'+T.c+';margin:10px 0 4px">'+T.ic+' '+T.n+'</h4>';
  if(!C.length){S.innerHTML=h+'<p>Todavía no sabes nada de este tema. Busca '+T.hint+'.</p>';return;}
  h+='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px">'+C.map(c=>'<div style="padding:8px;border-radius:8px;background:rgba(255,255,255,.05);border-left:4px solid hsl('+msbHue(c)+',55%,62%)"><b>'+by[c].n+'</b>'+by[c].L.slice(0,6).map(e=>'<div style="margin-top:4px;font-size:.9em"><b>'+e.p.name+'</b>: '+lead(e.p.text)+'</div>').join('')+(by[c].L.length>6?'<div class="sub">y '+(by[c].L.length-6)+' más</div>':'')+'</div>').join('')+'</div>';
  if(C.length>=2)h+='<p style="margin-top:10px"><b>Para comparar:</b> '+T.q+'</p><textarea id="msbN" maxlength="500" rows="3" style="width:100%;box-sizing:border-box;font:inherit;padding:6px;border-radius:6px;background:#1d1610;color:#f1e8d8;border:1px solid #6a4a30" placeholder="Escribe tu comparación (se guarda en tu partida)">'+(z.notes[k]||'').replace(/[<>&]/g,'')+'</textarea><div id="msbOk" class="sub"></div>';
  else h+='<p class="sub">Solo tienes estelas de '+by[C[0]].n+'. Cuando leas sobre este tema en otra ciudad, podrás compararlas. Busca '+T.hint+'.</p>';
  S.innerHTML=h;const ta=$('msbN');if(ta){ta.addEventListener('keydown',e=>e.stopPropagation());let tm=0;ta.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{const v=ta.value.replace(/[<>&]/g,'').trim();const first=!z.notes[k]&&v.length>=20;z.notes[k]=v;try{save();}catch(e){}$('msbOk').textContent='Guardado.';
    if(first){try{qAdd('kl',1,'Comparar: '+T.n);nlog('comparacion',k+' · '+v.slice(0,100));}catch(e){}}},700);});}
  S.scrollIntoView({behavior:'smooth',block:'nearest'});}
if(MSB.on){
  {const f=readSign;readSign=function(s){const n0=(state&&state.places||[]).length;const r=f.apply(this,arguments);try{if(state.places.length>n0)msbCheck();}catch(e){MSB.err=String(e).slice(0,80);}return r;};}
  {const f=gmDo;gmDo=function(k){if(k==='saber'){try{gmClose&&gmClose();}catch(e){}msbOpen();return;}return f.apply(this,arguments);};}
  {const f=eduCodex;eduCodex=function(){const r=f.apply(this,arguments);try{const o=$('codex');const h=o&&o.querySelector('h3');if(h&&!o.querySelector('.msbGo')){const b=document.createElement('button');b.className='msbGo';b.textContent='Ver el mapa del saber';b.style.cssText='font:inherit;padding:5px 12px;border-radius:8px;border:1px solid #6a4a30;background:#3a2a1c;color:#f1e8d8;margin-left:8px';b.onclick=()=>{o.remove();msbOpen();};h.appendChild(b);}}catch(e){}return r;};}
  if(typeof viajeHTML==='function'){const f=viajeHTML;viajeHTML=function(){let h=f.apply(this,arguments);try{const D=msbData(),c=msbConnections(D.by).length;h=h.replace(/<\/div>$/,'<br><span class="opt">✦ Mapa del saber · '+c+'/'+MSB_T.length+' temas conectados (Esc → Partida)</span></div>');}catch(e){}return h;};}}
function msbReport(){if(!MSB.on)return 'Mapa del saber: apagado (?msb=0)';if(!state)return 'Mapa del saber: sin partida';const D=msbData(),z=msbz();
  let sin=0,tot=0;for(const p of PLACES){if(!p.text)continue;tot++;if(!msbTags(p).length)sin++;}
  return 'Mapa del saber: '+D.L.length+' estelas en el mapa · '+msbConnections(D.by).length+'/'+MSB_T.length+' temas conectados · '+Object.keys(z.notes).length+' comparaciones · estelas sin tema '+sin+'/'+tot+(MSB.err?' · error: '+MSB.err:'');}
