// Partida segura y reinicio de la gráfica (013, 511), como lo viviría quien juega (~1 min por prueba). Necesita el servidor (python3 -m http.server 8386).
//   node herramientas/pruebas/solidez.js partidas [atenas|roma]     node herramientas/pruebas/solidez.js grafica [atenas|roma]
const P=require('../qa_visual/page.js'),[,,QUE='partidas',MODO='atenas']=process.argv,K=MODO==='roma'?'roma-80-v1':'atenas-386-v1';
let mal=0;const ok=(n,c,x)=>{if(!c)mal++;console.log((c?'✓ ':'✗ ')+n+(c||x===undefined?'':' · '+JSON.stringify(x)));},W=ms=>new Promise(r=>setTimeout(r,ms));
const PJ={name:'Nía',g:'f',o:MODO==='roma'?'malaca':'quios'},buena=(n,mas)=>JSON.stringify(Object.assign({lessons:['a','b','c'].slice(0,n),places:[],obols:250,seen:{},myths:[],steps:{},day:4,tut:1,pj:PJ},mas));
const ls=(p,k)=>p.evaluate(k=>localStorage.getItem(k),k),aviso=p=>p.evaluate(()=>{const e=document.getElementById('savAviso');return e?e.innerText:'';});
// el aviso, en cuanto salga (o se quite): las máquinas de GitHub van más despacio
const avisa=async(p,re,no)=>{let t='';for(let i=0;i<60;i++){t=await aviso(p);if(no?!t:re.test(t))break;await W(500);}return t;};
const listo=p=>p.waitForFunction(()=>window.__d&&!document.getElementById('go').disabled,null,{timeout:200000});
const jugando=p=>p.waitForFunction(()=>window.__d&&document.getElementById('start').hidden&&!document.getElementById('hud').hidden,null,{timeout:200000});
// carga la página con esto en el almacenamiento (solo la primera vez)
const abre=async d=>{const p=await P.open('?modo='+MODO+'#debug',{init:[d=>{if(!sessionStorage.__ya){sessionStorage.__ya=1;for(const k in d)localStorage.setItem(k,d[k]);}},d]});await listo(p);return p;};
(async()=>{let p;
 if(QUE==='partidas'){const t=Date.now();
  p=await abre({[K]:buena(3).slice(0,-40),[K+'~min']:(t-6e4)+'|{"lessons":',[K+'~ses']:(t-36e5)+'|'+buena(2),[K+'~dia']:(t-864e5)+'|'+buena(1)});
  ok('partida cortada: se abre la copia más nueva que se lee',await p.evaluate(()=>__d.state.lessons.length)===2);ok('lo dañado se conserva aparte',!!(await ls(p,K+'~rota')));
  await p.evaluate(()=>__d.startGame());{const t=await avisa(p,/Partida recuperada/);ok('lo dice',/Partida recuperada/.test(t),t);}
  await p.evaluate(()=>__d.QA().save?__d.QA().save():0);await W(200);ok('la recuperada queda guardada',await p.evaluate(k=>JSON.parse(localStorage[k]).lessons.length,K)===2);
  await p.evaluate(()=>[...document.querySelectorAll('#savAviso button')].pop().click());
  // almacenamiento lleno: primero se hace sitio; si ni así, avisa y deja de avisar al arreglarse
  const lleno=await p.evaluate(k=>{const o=Storage.prototype.setItem;window.__o=o;localStorage.setItem('nostos-fallos-img','x');let borrado=false;Storage.prototype.setItem=function(a,b){if(localStorage.getItem('nostos-fallos-img'))throw new DOMException('x','QuotaExceededError');return o.call(this,a,b);};
    __d.state.obols=777;dispatchEvent(new Event('pagehide'));Storage.prototype.setItem=o;return [JSON.parse(localStorage[k]).obols,localStorage.getItem('nostos-fallos-img')];},K);ok('sin sitio: borra registros y guarda',lleno[0]===777&&lleno[1]===null,lleno);
  const copias=()=>p.evaluate(k=>Object.keys(localStorage).filter(x=>x.startsWith(k+'~')).sort().join(),K),c0=await copias();
  await p.evaluate(()=>{const total=()=>Object.keys(localStorage).reduce((a,k)=>a+k.length+localStorage[k].length,0),tope=total();Storage.prototype.setItem=function(a,b){const v=localStorage.getItem(a);if(total()-(v===null?0:a.length+v.length)+a.length+String(b).length>tope)throw new DOMException('x','QuotaExceededError');return __o.call(this,a,b);};
    __d.state.relleno='x'.repeat(3e5);dispatchEvent(new Event('pagehide'));});ok('y no se pierden las copias',await copias()===c0,[c0,await copias()]);{const t=await avisa(p,/no se está guardando/);ok('si no puede guardar, avisa',/no se está guardando/.test(t),t);}
  await p.evaluate(()=>{delete __d.state.relleno;Storage.prototype.setItem=__o;dispatchEvent(new Event('pagehide'));});ok('y quita el aviso al arreglarse',!(await avisa(p,null,true)));
  ok('copia de hace poco',/^\d+\|\{/.test(await ls(p,K+'~min')||''));
  // volver a una copia, de Historia, con los botones; entra sola en ese modo
  await p.evaluate(([k,v])=>{localStorage.setItem(k+'-historia~dia',(Date.now()-2e8)+'|'+v);document.getElementById('jLoad').click();},[K,buena(1,{story:{ch:2,st:0,f:{},done:2}})]);await W(300);
  const clic=t=>p.evaluate(t=>{const b=[...document.querySelectorAll('#dOpts button')].find(b=>b.innerText.includes(t));if(b)b.click();return !!b;},t);
  ok('«Volver a una copia»',await clic('Volver a una copia'));await W(200);if(process.env.SALIDA)await p.screenshot({path:process.env.SALIDA+'_copias.png',timeout:90000});
  const nav=p.waitForNavigation({timeout:60000});ok('elige la de Historia',await clic('Historia ·'));await nav;await jugando(p);await W(1500);
  ok('entra sola en Historia, en su capítulo',await p.evaluate(()=>!!(__d.state.story&&__d.state.story.ch===2)));{const L=await p.evaluate(k=>{const s=JSON.parse(localStorage[k]);return{obols:s.obols,lecciones:s.lessons,lugares:s.places,dia:s.day,historia:!!s.story};},K);ok('la partida Libre sigue igual',L.obols===777,L);}
 }else{
  p=await abre({[K]:buena(2)});await p.evaluate(()=>__d.startGame());await W(5000);
  const a=await p.evaluate(()=>{const P=__d.QA().player;P.x+=9;return [P.x,P.z];});ok('(la prueba mueve a quien juega)',a[0]!==-490||a[1]!==-410);
  const nav=p.waitForNavigation({timeout:60000});
  await p.evaluate(()=>{const c=document.getElementById('c'),g=c.getContext('webgl2')||c.getContext('webgl'),e=g.getExtension('WEBGL_lose_context');e.loseContext();window.__e=e;});await p.waitForSelector('#grafica',{timeout:30000}).catch(()=>{});
  ok('avisa',await p.evaluate(()=>/reiniciado[\s\S]*guardada/.test((document.getElementById('grafica')||{}).innerText||'')));if(process.env.SALIDA)await p.screenshot({path:process.env.SALIDA+'_grafica.png',timeout:90000});
  await p.evaluate(()=>__e.restoreContext());await nav;await jugando(p);await W(3000);
  const b=await p.evaluate(()=>{const P=__d.QA().player;return [P.x,P.z,__d.state.lessons.length,!!document.getElementById('grafica')];});
  ok('vuelve solo al mismo punto',Math.hypot(a[0]-b[0],a[1]-b[1])<3,[a,b]);ok('con su partida',b[2]===2&&!b[3],b);
  if(process.env.SALIDA)await p.screenshot({path:process.env.SALIDA+'_vuelta.png',timeout:90000});
  // a la tercera en un cuarto de hora ya no recarga solo: ofrece gráficos ligeros
  await p.evaluate(()=>{const t=Date.now();sessionStorage.setItem('nostos-grafica',JSON.stringify([t-2e5,t-1e5]));const c=document.getElementById('c');(c.getContext('webgl2')||c.getContext('webgl')).getExtension('WEBGL_lose_context').loseContext();});await p.waitForSelector('#grafica',{timeout:30000}).catch(()=>{});
  ok('si se repite, ofrece gráficos ligeros y espera',await p.evaluate(()=>/ligeros/.test(document.getElementById('grafica').innerText)));
  // sin gráfica al cargar
  const q=await P.open('?modo='+MODO,{init:[()=>{HTMLCanvasElement.prototype.getContext=function(){return null;};},0]});await q.waitForSelector('#sinGrafica',{timeout:60000}).catch(()=>{});ok('sin gráfica: lo explica',!!(await q.$('#sinGrafica')));await q.browser_.close();}
  // «trim»: three.js r128 pide el registro de un sombreador con la gráfica ya perdida (null); la página se recarga justo después
 const E=p.errs.filter(e=>!/rc:mirador|WebGL|CONTEXT_LOST|null \(reading 'trim'\)/i.test(e));ok('sin errores de consola',!E.length,E.slice(0,4));await p.browser_.close();console.log(mal?mal+' fallo(s)':'bien');process.exit(mal?1:0);
})().catch(e=>{console.log('✗ FALLO '+(e&&e.message||e));process.exit(1);});
