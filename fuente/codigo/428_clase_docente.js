// ============================================================ MODO CLASE PARA EL DOCENTE (16/12): ANTES Y DESPUÉS, REPASO, FICHAS E INFORME
// Para saber si una lección enseña algo hay que medir antes y después (diseño pretest/postest, el más sencillo de la investigación
// educativa). Aquí, sobre el motor de 414 (sin tocarlo):
//  · ANTES: al elegir una lección por primera vez, sus mismas preguntas, sin pistas ni corrección y con «No lo sé» («¿Qué sabes ya?»).
//    Se puede saltar. DESPUÉS: los aciertos a la primera dentro de la lección (los que ya contaba 414). Al terminar se ven los dos.
//  · REPASO ESPACIADO de las lecciones (como 166 con las del modo Historia, pero en días de calendario, porque en clase se juega en
//    sesiones separadas): cada lección vuelve a los 1, 3, 7, 14 y 30 días con una de sus preguntas; si se falla, vuelve al principio.
//    En el selector, botón «Repasar (n)».
//  · FICHA DOCENTE de cada lección: objetivos, duración aproximada, escenario, personajes, preguntas, lo que dice la Narración (lo que
//    hoy se sabe y ellos no), licencias, preguntas para el debate y fuentes. Se abre desde el selector («Fichas para el docente») y se
//    puede imprimir. Las mismas fichas están en docs/fichas_modo_clase.md (herramientas/fichas_clase.js las genera).
//  · INFORME: el informe del alumno (151/162) lleva el antes y el después de cada lección y los repasos; el panel de clase (162) suma
//    una tabla por lección (media antes → media después) y la exporta a CSV. Botón «Informe para el docente» en el selector.
// ?pre=0 quita la prueba previa. Prefijo cdc. Todo se queda en el navegador.
const CDC={pre:!/[?&]pre=0/.test(location.search),fichas:false,RV:[1,3,7,14,30],err:''};
function cdcZ(){const Z=clsZ();Z.pre=Z.pre||{};Z.post=Z.post||{};Z.rv=Z.rv||{};return Z;}
function cdcAsks(l){const A=[];const walk=L=>{for(const x of L||[]){if(x&&x.ask&&x.a)A.push(x);if(x&&x.choose)for(const c of x.choose)walk(c[1]);}};walk(l.sc);return A;}
function cdcToday(){return Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5);}
function cdcEsc(t){return String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function cdcBox(id,title,html){let o=$(id);if(o)o.remove();o=document.createElement('div');o.id=id;o.setAttribute('role','dialog');o.setAttribute('aria-label',title);
  o.style.cssText='position:fixed;inset:0;z-index:66;background:rgba(10,8,6,.94);color:#f1e8d8;font:15px Alegreya,Georgia,serif;overflow:auto;padding:max(16px,env(safe-area-inset-top)) 16px 24px';
  o.innerHTML='<div style="max-width:760px;margin:0 auto"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3 style="color:#f0c890;margin:4px 0;font-size:1.3rem">'+title+'</h3><button class="cdcX" style="font:inherit;padding:6px 14px;border-radius:8px;border:1px solid #d9874a;background:#d9874a;color:#1a120c;cursor:pointer">Cerrar</button></div>'+html+'</div>';
  document.body.appendChild(o);return o;}
const CDC_BTN='style="display:block;width:100%;text-align:left;margin:6px 0;padding:10px 14px;border-radius:8px;border:1px solid #6a5030;background:rgba(40,30,22,.92);color:#f1e8d8;font:inherit;cursor:pointer"';
// una pregunta sin corrección (antes) o con corrección (repaso); fin(ok|null) — null = «No lo sé»
function cdcAsk(B,q,head,fix,fin){const o=q.a.map((t,i)=>[t,i===0]).sort(()=>Math.random()-0.5);
  B.innerHTML='<p class="sub" style="opacity:.8;margin:12px 0 4px">'+head+'</p><p style="font-size:1.1rem">'+q.ask+'</p><div class="cdcO"></div>';const O=B.querySelector('.cdcO');
  const put=(t,v)=>{const b=document.createElement('button');b.setAttribute('style',CDC_BTN.slice(7,-1));b.textContent=t;b.onclick=()=>{
    if(!fix){fin(v);return;}O.innerHTML='';const p=document.createElement('p');p.innerHTML=v?'<b style="color:#9fd08a">¡Lo recuerdas!</b> '+(q.ok||''):'<b style="color:#e8a070">No era esa.</b> '+(q.ok||'');B.appendChild(p);
    const c=document.createElement('button');c.setAttribute('style',CDC_BTN.slice(7,-1));c.textContent='Seguir';c.onclick=()=>fin(v);B.appendChild(c);setTimeout(()=>c.focus({preventScroll:true}),30);};O.appendChild(b);return b;};
  const first=o.map(x=>put(x[0],x[1]))[0];put('No lo sé',null);setTimeout(()=>first&&first.focus({preventScroll:true}),30);}
// ---------------------------------------------------------------- 1. ANTES de la lección: ¿qué sabes ya?
function cdcPre(l,go){const A=cdcAsks(l),Z=cdcZ();if(!A.length){go();return;}let i=0,ok=0;
  const o=cdcBox('cdcPre','Antes de empezar: ¿qué sabes ya?','<p style="opacity:.85">«'+cdcEsc(l.t)+'». Contesta sin miedo: no cuenta para nada, sirve para ver luego lo que has aprendido. Si no lo sabes, elige «No lo sé».</p><div id="cdcPB"></div><p style="margin-top:14px"><button id="cdcSkip" style="font:inherit;background:none;border:none;color:#e8b06a;text-decoration:underline;cursor:pointer">Saltar e ir a la lección</button></p>');
  const done=skip=>{o.remove();if(!skip){Z.pre[l.id]={ok,n:A.length,d:cdcToday()};save();}go();};
  o.querySelector('.cdcX').onclick=()=>{o.remove();try{clsPick();}catch(e){}};$('cdcSkip').onclick=()=>done(true);
  const next=()=>{if(i>=A.length){done(false);return;}cdcAsk($('cdcPB'),A[i],'Pregunta '+(i+1)+' de '+A.length,false,v=>{if(v)ok++;i++;next();});};next();}
{const f=clsStart;clsStart=function(l){try{if(CDC.pre&&l&&cdcZ().pre[l.id]===undefined&&cdcAsks(l).length){const self=this;clsPickClose();ui='clase';releasePointer();cdcPre(l,()=>f.call(self,l));return;}}catch(e){CDC.err=String(e&&e.message||e).slice(0,120);}
  return f.apply(this,arguments);};}
// ---------------------------------------------------------------- 2. DESPUÉS: se guarda y se enseña junto al antes; entra en el repaso
{const f=clsEnd;clsEnd=function(l){const r=f.apply(this,arguments);try{const Z=cdcZ(),A=cdcAsks(l);
    Z.post[l.id]={ok:CLS.ok,n:CLS.n,d:cdcToday()};if(A.length&&!Z.rv[l.id])Z.rv[l.id]={s:0,due:cdcToday()+1,q:0};save();
    const p=Z.pre[l.id],B=$('dBody');
    if(B&&CLS.n){const e=document.createElement('p');e.className='sub';e.innerHTML=p?'Antes de la lección: <b>'+p.ok+'/'+p.n+'</b> · ahora, a la primera: <b>'+CLS.ok+'/'+CLS.n+'</b>'+(CLS.ok>p.ok?' — has aprendido '+(CLS.ok-p.ok===1?'una cosa nueva':(CLS.ok-p.ok)+' cosas nuevas')+'.':'.'):'Esta lección volverá a preguntarse mañana, dentro de 3 días, de una semana… (botón «Repasar» en el selector).';B.appendChild(e);}}
  catch(e){CDC.err=String(e&&e.message||e).slice(0,120);}return r;};}
// ---------------------------------------------------------------- 3. REPASO ESPACIADO en días de calendario
function cdcDue(){const Z=cdcZ(),d=cdcToday();return CLS.L.filter(l=>{const e=Z.rv[l.id];return e&&e.s<CDC.RV.length&&e.due<=d&&clsHere(l)&&cdcAsks(l).length;});}
function cdcMastered(){const Z=cdcZ();return Object.values(Z.rv).filter(e=>e.s>=CDC.RV.length).length;}
function cdcReview(){const L=cdcDue(),Z=cdcZ();let i=0,ok=0;clsPickClose();ui='clase';releasePointer();
  const o=cdcBox('cdcRv','Repasar','<div id="cdcRB"></div><p id="cdcRS" style="opacity:.75;margin-top:12px"></p>');o.querySelector('.cdcX').onclick=()=>{o.remove();clsPick();};
  const next=()=>{$('cdcRS').textContent='Lecciones dominadas: '+cdcMastered()+' de '+Object.keys(Z.rv).length;
    if(i>=L.length){$('cdcRB').innerHTML='<p>'+(L.length?'<b>Has repasado '+L.length+'</b>: '+ok+' bien. Lo fallado vuelve mañana; lo acertado, más adelante.':'Hoy no toca repasar nada. Las lecciones vuelven justo cuando empiezan a olvidarse.')+'</p>';
      const b=document.createElement('button');b.setAttribute('style',CDC_BTN.slice(7,-1));b.textContent='Volver a las lecciones';b.onclick=()=>{o.remove();clsPick();};$('cdcRB').appendChild(b);b.focus({preventScroll:true});return;}
    const l=L[i],A=cdcAsks(l),e=Z.rv[l.id],q=A[(e.q||0)%A.length];
    cdcAsk($('cdcRB'),q,'Repaso '+(i+1)+' de '+L.length+' · '+cdcEsc(l.cat)+' · '+cdcEsc(l.t),true,v=>{const d=cdcToday();
      if(v){e.s++;e.due=d+CDC.RV[Math.min(e.s,CDC.RV.length-1)];ok++;}else{e.s=0;e.due=d+1;}e.q=(e.q||0)+1;e.n=(e.n||0)+1;if(v)e.k=(e.k||0)+1;save();i++;next();});};
  next();}
// ---------------------------------------------------------------- 4. FICHA DOCENTE
const CDC_DEB={
 Historia:['¿Qué fuentes tenemos para saber lo que pasó? ¿Quién las escribió y cuántos años después?','¿Qué habría cambiado si el resultado hubiera sido el contrario?','¿Quién no aparece en este relato (mujeres, esclavos, extranjeros, los vencidos) y por qué?'],
 Mitología:['¿Qué explicaba este mito a quienes lo contaban (el origen de algo, una costumbre, un lugar)?','¿Conocéis otras versiones? ¿Por qué cambian los mitos según quién y cuándo los cuenta?','¿Dónde sigue vivo hoy este mito: palabras, arte, cine, nombres?'],
 Política:['¿Quién podía participar y quién quedaba fuera?','¿En qué se parece y en qué se diferencia de nuestras instituciones?','¿Qué ventajas e inconvenientes tenía este modo de decidir?'],
 Cultura:['¿Cómo sería un día de alguien de esa época relacionado con esto?','¿Qué ha llegado hasta hoy y qué se ha perdido?','¿Cambiaba la experiencia según se fuera hombre o mujer, libre o esclavo, rico o pobre?'],
 Etimologías:['Buscad tres palabras actuales de la misma familia.','¿Ha cambiado el significado desde la Antigüedad? ¿Por qué creéis que cambió?','¿Existe la palabra en otras lenguas que conocéis?']};
function cdcMin(l){const A=cdcAsks(l);let n=0;const walk=L=>{for(const x of L||[]){if(Array.isArray(x))n++;else if(x&&x.choose)for(const c of x.choose)walk(c[1]);}};walk(l.sc);
  return Math.max(5,Math.round((25+(l.intro?15:0)+n*14+A.length*30+40)/60+(A.length?1:0)));}
function cdcFichaHTML(l){const A=cdcAsks(l),Z=cdcZ(),cast=(l.cast||[]).map(c=>cdcEsc(c[0])+' ('+cdcEsc(c[1])+')').join(', ');
  const nar=[];const walk=L=>{for(const x of L||[]){if(Array.isArray(x)&&x[0]==='')nar.push(x[1]);else if(x&&x.choose)for(const c of x.choose)walk(c[1]);}};walk(l.sc);
  const ep=l.ep==='roma'?'Roma, año 80 d.C.':'Atenas, 386 a.C.',pl=clsHere(l)?clsPlaceName(l):'';
  const pre=Z.pre[l.id],post=Z.post[l.id];
  return '<div class="cdcF"><p style="margin:4px 0 10px;color:#e8b06a;letter-spacing:.08em;font-size:.85rem">'+cdcEsc(l.cat.toUpperCase())+' · '+ep+(pl?' · '+cdcEsc(pl):'')+'</p><h2 style="margin:0 0 8px;font-family:var(--f-display,Georgia,serif)">'+cdcEsc(l.t)+'</h2>'+
   '<p><b>Duración aproximada:</b> '+cdcMin(l)+' min de juego (más el debate). <b>Preguntas:</b> '+A.length+'.'+(cast?' <b>Personajes:</b> '+cast+'.':'')+'</p>'+
   '<h4>Objetivo</h4><p>'+cdcEsc(l.learn||'')+'</p>'+
   (A.length?'<h4>Al terminar, el alumnado sabrá responder</h4><ol>'+A.map(q=>'<li>'+cdcEsc(q.ask)+' <i>('+cdcEsc(q.a[0])+')</i></li>').join('')+'</ol>':'')+
   (nar.length?'<h4>Lo que cuenta la Narración (lo que hoy se sabe y los personajes no)</h4><ul>'+nar.map(t=>'<li>'+cdcEsc(t)+'</li>').join('')+'</ul>':'')+
   '<h4>Licencias</h4><p>Los personajes son gente inventada de la época, con nombres de entonces; lo que dicen se ajusta a las fuentes citadas, pero las conversaciones son recreaciones. '+
   (l.ep==='roma'?'Todo ocurre en el año 80 d.C.: lo anterior se cuenta como recuerdo o tradición.':'Todo ocurre en el 386 a.C.: lo anterior se cuenta como recuerdo o tradición, y lo posterior solo lo dice la Narración.')+
   ' El escenario es una reconstrucción a escala de juego (las distancias entre lugares están acortadas). Más en el ensayo «Licencias históricas» de la biblioteca del juego.</p>'+
   '<h4>Para el debate</h4><ul>'+(CDC_DEB[l.cat]||CDC_DEB.Historia).map(t=>'<li>'+cdcEsc(t)+'</li>').join('')+'</ul>'+
   '<h4>Fuentes</h4><p>'+cdcEsc(l.src||'—')+'</p>'+
   (pre||post?'<p style="opacity:.8"><b>En este navegador:</b> '+(pre?'antes '+pre.ok+'/'+pre.n:'sin prueba previa')+(post?' · después '+post.ok+'/'+post.n:'')+'</p>':'')+'</div>';}
function cdcFicha(l){const o=cdcBox('cdcFi','Ficha para el docente',cdcFichaHTML(l)+'<p style="margin-top:16px"><button id="cdcPr" style="font:inherit;padding:8px 14px;border-radius:8px;border:1px solid #d9874a;background:#d9874a;color:#1a120c;cursor:pointer">Imprimir o guardar en PDF</button></p>');
  o.querySelector('.cdcX').onclick=()=>{o.remove();clsPick();};$('cdcPr').onclick=()=>cdcPrint([l]);setTimeout(()=>o.querySelector('.cdcX').focus({preventScroll:true}),30);}
function cdcPrint(L){const w=window.open('','_blank');if(!w){toast('El navegador ha bloqueado la ventana de impresión.');return;}
  w.document.write('<!doctype html><meta charset="utf-8"><title>Fichas · Modo Clase · Nóstos</title><style>body{font:14px Georgia,serif;max-width:760px;margin:24px auto;color:#222}h2{margin:0 0 6px}h4{margin:14px 0 4px}.cdcF{page-break-after:always;border-bottom:1px solid #ccc;padding-bottom:16px;margin-bottom:16px}p[style]{color:#7a5a2a!important}</style>'+L.map(cdcFichaHTML).join(''));
  w.document.close();setTimeout(()=>{try{w.focus();w.print();}catch(e){}},300);}
// ---------------------------------------------------------------- en el selector: Repasar, fichas e informe
{const f=clsPick;clsPick=function(){const r=f.apply(this,arguments);try{const d=$('clsPick');if(!d)return r;const ft=d.querySelector('.foot'),sub=d.querySelector('.sub');
    const n=cdcDue().length;
    if(sub&&!d.querySelector('.cdcBar')){const bar=document.createElement('div');bar.className='tabs cdcBar';
      const mk=(t,fn,on)=>{const b=document.createElement('button');b.textContent=t;if(on)b.className='on';b.onclick=fn;bar.appendChild(b);return b;};
      mk('↻ Repasar'+(n?' ('+n+')':''),cdcReview,n>0);
      mk(CDC.fichas?'✓ Fichas para el docente':'Fichas para el docente',()=>{CDC.fichas=!CDC.fichas;clsPick();},CDC.fichas);
      mk('Informe para el docente',()=>{try{dzDownload();}catch(e){toast('No se pudo generar el informe.');}});
      sub.after(bar);}
    if(CDC.fichas){const g=d.querySelector('.grid');if(g&&!d.querySelector('.cdcHint')){const p=document.createElement('p');p.className='sub cdcHint';p.innerHTML='Toca una lección para ver su ficha (también las de la otra época). <button style="font:inherit;background:none;border:none;color:#e8b06a;text-decoration:underline;cursor:pointer">Imprimir todas las de esta materia</button>';
        p.querySelector('button').onclick=()=>cdcPrint(CLS.L.filter(l=>l.cat===CLS.tab));g.before(p);}
      d.querySelectorAll('.card').forEach(b=>{b.disabled=false;b.onclick=()=>{const l=CLS.L[+b.dataset.i];if(l){clsPickClose();ui='clase';cdcFicha(l);}};});}
    else{const Z=cdcZ();d.querySelectorAll('.card').forEach(b=>{const l=CLS.L[+b.dataset.i],p=l&&Z.pre[l.id],q=l&&Z.post[l.id];if(p&&q){const s=b.querySelector('.ok');if(s)s.title='Antes '+p.ok+'/'+p.n+' · después '+q.ok+'/'+q.n;}});}
  }catch(e){CDC.err=String(e&&e.message||e).slice(0,120);}return r;};}
// Esc cierra las cajas nuevas (y vuelve al selector)
window.addEventListener('keydown',e=>{if(e.code!=='Escape')return;for(const id of ['cdcFi','cdcRv','cdcPre']){const o=$(id);if(o){e.preventDefault();e.stopImmediatePropagation();o.querySelector('.cdcX').click();return;}}},true);
// ---------------------------------------------------------------- 5. INFORME del alumno y PANEL de clase
function cdcData(){if(!state||!state.clase)return {};const Z=cdcZ(),o={};for(const l of CLS.L){const p=Z.pre[l.id],q=Z.post[l.id],v=Z.rv[l.id];if(!p&&!q)continue;o[l.id]={t:l.t,c:l.cat,pre:p?[p.ok,p.n]:null,post:q?[q.ok,q.n]:null,rep:v?[v.k||0,v.n||0,v.s]:null};}return o;}
{const f=pdData;pdData=function(){const d=f();try{if(CLS.on||Object.keys(cdcData()).length)d.clase=cdcData();}catch(e){}return d;};}
{const f=dzReport;dzReport=function(){const r=f();try{const D=cdcData(),K=Object.keys(D);if(!K.length)return r;
    const L=['','— Modo Clase —'];for(const k of K){const x=D[k];L.push(' - '+x.c+' · '+x.t+': antes '+(x.pre?x.pre[0]+'/'+x.pre[1]:'—')+', después '+(x.post?x.post[0]+'/'+x.post[1]:'—')+(x.rep&&x.rep[1]?', repasos '+x.rep[0]+'/'+x.rep[1]:''));}
    L.push('Lecciones dominadas en el repaso: '+cdcMastered());const i=r.indexOf(PANEL_MARK);return i>=0?r.slice(0,i)+L.join('\n')+'\n\n'+r.slice(i):r+'\n'+L.join('\n');}catch(e){return r;}};}
{const f=pdRender;pdRender=function(){f.apply(this,arguments);try{const O=$('pdOut'),R=PD.rows.filter(r=>r.clase&&Object.keys(r.clase).length);if(!O||!R.length)return;
    const by={};for(const r of R)for(const[k,x]of Object.entries(r.clase)){const b=by[k]||(by[k]={t:x.t,c:x.c,pre:[0,0,0],post:[0,0,0]});
      if(x.pre&&x.pre[1]){b.pre[0]+=x.pre[0]/x.pre[1];b.pre[1]++;}if(x.post&&x.post[1]){b.post[0]+=x.post[0]/x.post[1];b.post[1]++;}}
    const pc=a=>a[1]?Math.round(a[0]/a[1]*100)+' %':'—',rows=Object.entries(by).sort((a,b)=>a[1].c.localeCompare(b[1].c)||a[1].t.localeCompare(b[1].t));
    const s=document.createElement('div');s.innerHTML='<h3>Modo Clase: antes y después de cada lección</h3><p class="sub">Media de aciertos de la prueba previa («¿qué sabes ya?») y de la primera respuesta dentro de la lección. '+R.length+' alumno(s) con lecciones.</p>'+
      '<div style="overflow:auto"><table style="border-collapse:collapse;width:100%;font-size:.92em"><tr>'+['Materia','Lección','Alumnos','Antes','Después','Diferencia'].map(t=>'<th style="text-align:left;border-bottom:1px solid #6a4a30;padding:4px">'+t+'</th>').join('')+'</tr>'+
      rows.map(([k,b])=>{const a=b.pre[1]?b.pre[0]/b.pre[1]:null,z=b.post[1]?b.post[0]/b.post[1]:null;return '<tr>'+[cdcEsc(b.c),cdcEsc(b.t),Math.max(b.pre[1],b.post[1]),pc(b.pre),pc(b.post),a!==null&&z!==null?(z>=a?'+':'')+Math.round((z-a)*100)+' pt':'—'].map(c=>'<td style="border-bottom:1px solid #3a2a1e;padding:4px">'+c+'</td>').join('')+'</tr>';}).join('')+'</table></div>'+
      '<p><button id="pdCls" style="padding:8px 14px;border-radius:8px;border:1px solid #c98a4a;background:#1e1712;color:#f3e6cf;font:inherit;cursor:pointer">Exportar el Modo Clase (CSV)</button></p>';
    O.appendChild(s);$('pdCls').onclick=()=>{const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';const L=[['alumno','materia','leccion','antes_aciertos','antes_preguntas','despues_aciertos','despues_preguntas','repasos_bien','repasos'].join(';')];
      for(const r of R)for(const x of Object.values(r.clase))L.push([r.nombre,x.c,x.t,x.pre?x.pre[0]:'',x.pre?x.pre[1]:'',x.post?x.post[0]:'',x.post?x.post[1]:'',x.rep?x.rep[0]:'',x.rep?x.rep[1]:''].map(q).join(';'));
      const bl=new Blob(['﻿'+L.join('\n')],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='nostos_modo_clase.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);};}
  catch(e){CDC.err=String(e&&e.message||e).slice(0,120);}};}
function cdcReport(){let a=0,b=0;try{const Z=cdcZ();a=Object.keys(Z.pre).length;b=Object.keys(Z.post).length;}catch(e){}return 'Clase para el docente: prueba previa '+(CDC.pre?'sí':'no')+' · '+a+' previas, '+b+' terminadas'+(CDC.err?' · ERROR '+CDC.err:'');}
