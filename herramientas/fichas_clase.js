// Genera docs/fichas_modo_clase.md con la ficha para el docente de cada lección del Modo Clase (16/12).
// Lee las lecciones de fuente/codigo/415_clase_grecia.js y 416_clase_roma.js y de fuente/tebas/429t_clase.js, y las preguntas para el debate de 428_clase_docente.js,
// así las fichas del juego (botón «Fichas para el docente» del selector) y las de este documento salen de los mismos datos.
//   node herramientas/fichas_clase.js
const fs=require('fs'),path=require('path'),vm=require('vm');
const R=path.join(__dirname,'..'),C=path.join(R,'fuente','codigo');
const L=[];const ctx={clsAdd:(ep,cat,arr)=>{for(const l of arr){l.ep=ep;l.cat=cat;L.push(l);}}};vm.createContext(ctx);
const TB=path.join(R,'fuente','tebas');for(const f of [path.join(C,'415_clase_grecia.js'),path.join(C,'416_clase_roma.js'),path.join(TB,'429t_clase.js')])vm.runInContext(fs.readFileSync(f,'utf8').split('//FICHAS-FIN')[0],ctx,{filename:f});
const src428=fs.readFileSync(path.join(C,'428_clase_docente.js'),'utf8'),m=src428.match(/const CDC_DEB=(\{[\s\S]*?\});/);
const DEB=vm.runInNewContext('('+m[1]+')');
// nombres de los lugares (place('id','Nombre',…) en el código)
const PL={};{const F=[C,TB].flatMap(D=>fs.readdirSync(D).filter(f=>f.endsWith('.js')).sort().map(f=>fs.readFileSync(path.join(D,f),'utf8')));for(const t of F)for(const x of t.matchAll(/(?:teb|mf|ab|as|nu|bb)Lugar\('([a-z0-9_]+)','([^']+)'/g))PL[x[1]]=x[2];
  for(const re of [/\b(?:P|place)\('([a-z0-9_]+)','([^']+)'/g,/\{id:'([a-z0-9_]+)',name:'([^']+)'/g,/'([a-z0-9_]+)','([A-ZÁÉÍÓÚÑ][^']{2,60})'/g])
    for(const t of F)for(const x of t.matchAll(re))if(!PL[x[1]])PL[x[1]]=x[2];}
const asks=l=>{const A=[];const w=X=>{for(const x of X||[]){if(x&&x.ask&&x.a)A.push(x);if(x&&x.choose)for(const c of x.choose)w(c[1]);}};w(l.sc);return A;};
const nar=l=>{const N=[];const w=X=>{for(const x of X||[]){if(Array.isArray(x)&&x[0]==='')N.push(x[1]);else if(x&&x.choose)for(const c of x.choose)w(c[1]);}};w(l.sc);return N;};
const lines=l=>{let n=0;const w=X=>{for(const x of X||[]){if(Array.isArray(x))n++;else if(x&&x.choose)for(const c of x.choose)w(c[1]);}};w(l.sc);return n;};
const min=l=>{const A=asks(l).length;return Math.max(5,Math.round((25+(l.intro?15:0)+lines(l)*14+A*30+40)/60+(A?1:0)));};
const strip=t=>String(t||'').replace(/<[^>]+>/g,'');
const out=['# Modo Clase · fichas para el docente','','Generado por `herramientas/fichas_clase.js` con los datos de las lecciones (las mismas fichas se ven en el juego: selector de lecciones › «Fichas para el docente»).',
 '','Cada lección dura unos minutos de juego (cinemática, diálogo y preguntas). Antes de empezar, el juego pregunta lo mismo sin corregir («¿qué sabes ya?») y al final enseña el antes y el después; '+
 'las lecciones vuelven en el repaso espaciado a los 1, 3, 7, 14 y 30 días. El informe del alumno («Informe para el docente») lleva todo eso y el panel de clase lo junta en una tabla y en CSV.','',
 '**Licencias comunes a todas las lecciones.** Los personajes son gente inventada de la época, con nombres de entonces; lo que dicen se ajusta a las fuentes citadas, pero las conversaciones son recreaciones. '+
 'Todo ocurre en el año del modo (Atenas, 386 a.C.; Roma, 80 d.C.; Tebas, hacia el 1250 a.C.): lo anterior se cuenta como recuerdo o tradición, y lo que hoy sabemos y ellos no lo dice la Narración. El escenario es una reconstrucción a escala de juego.',''];
const eps=[['atenas','Atenas, 386 a.C.'],['roma','Roma, año 80 d.C.'],['tebas','Tebas, año 30 de Ramsés II (hacia el 1250 a.C.)']];
out.push('## Índice','');for(const[ep,n]of eps){out.push('**'+n+'**','');const cats=[...new Set(L.filter(l=>l.ep===ep).map(l=>l.cat))];
  for(const c of cats)out.push('- '+c+': '+L.filter(l=>l.ep===ep&&l.cat===c).map(l=>'['+l.t+'](#'+l.id.replace(/_/g,'-')+')').join(' · '));out.push('');}
for(const[ep,n]of eps){out.push('## '+n,'');
  for(const l of L.filter(l=>l.ep===ep)){const A=asks(l),N=nar(l);
    out.push('<a id="'+l.id.replace(/_/g,'-')+'"></a>','### '+l.cat+' · '+l.t,'',
      '*Escenario:* '+(PL[l.at]||l.at)+' · *Duración:* unos '+min(l)+' min de juego (más el debate) · *Preguntas:* '+A.length+((l.cast||[]).length?' · *Personajes:* '+l.cast.map(c=>c[0]+' ('+c[1]+')').join(', '):''),'',
      '**Objetivo.** '+strip(l.learn),'');
    if(A.length){out.push('**Al terminar, el alumnado sabrá responder:**','');A.forEach((q,i)=>out.push((i+1)+'. '+strip(q.ask)+' — *'+strip(q.a[0])+'*'));out.push('');}
    if(N.length){out.push('**Lo que cuenta la Narración** (lo que hoy se sabe y los personajes no):','');N.forEach(t=>out.push('- '+strip(t)));out.push('');}
    out.push('**Para el debate:**','');(DEB[l.cat]||DEB.Historia).forEach(t=>out.push('- '+t));out.push('','**Fuentes:** '+strip(l.src||'—'),'');}}
fs.writeFileSync(path.join(R,'docs','fichas_modo_clase.md'),out.join('\n')+'\n');
console.log(L.length+' lecciones -> docs/fichas_modo_clase.md');
