// Prueba del teclado (002_teclado.js), en un navegador sin ventana (~1 min):  node herramientas/pruebas/teclado.js [atenas|roma]
// Pulsa cada tecla con y sin ventanas delante y mira quién se la queda. Necesita el servidor:  python3 -m http.server 8386
const P=require('../qa_visual/page.js'),m=process.argv[2]||'atenas';
const PRUEBA=String.raw`(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),R=[],ok=(n,c,x)=>R.push((c?'✓ ':'✘ ')+n+(c?'':' · '+(x===undefined?'':x)+' ui='+ui));const errs=[];addEventListener('error',e=>errs.push(e.message));
const K=(c,o)=>{const t=(o&&o.t)||document.body,k=/^Digit/.test(c)?c.slice(5):/^Key/.test(c)?c.slice(3).toLowerCase():c==='Space'?' ':c;const e=new KeyboardEvent(o&&o.up?'keyup':'keydown',{code:c,key:k,bubbles:true,cancelable:true,repeat:!!(o&&o.rep)});t.dispatchEvent(e);return e;};
const T=c=>{const e=K(c);K(c,{up:1});return e;};
const lim=()=>{for(let i=0;i<8&&ui!=='play';i++){try{closeDialog();}catch(e){}document.querySelectorAll('.eduX').forEach(b=>b.click());try{closeModals();}catch(e){}try{gmClose();}catch(e){}ui='play';}const l=$('lvup');if(l&&!l.hidden){const b=l.querySelector('button');b&&b.click();}document.querySelectorAll('[data-keys]').forEach(d=>{if(d.id)d.remove();});};
try{TUT.on=false;}catch(e){}T('KeyW');lim();capOk=()=>true;
const N0=Object.values(TEC.L).reduce((a,l)=>a+l.length,0);
K('KeyW');ok('W anda',keys.w===true);K('KeyW',{up:1});ok('W se suelta',!keys.w);
K('KeyW',{t:document.body});eduOverlay('tP','p','<input id="tI"><textarea id="tA"></textarea>');K('KeyW',{up:1});ok('W suelta con ventana abierta',!keys.w);
let h=clock.h;T('KeyT');ok('T no pasa horas en una ventana',Math.abs(clock.h-h)<0.5,clock.h-h);T('KeyJ');ok('J no abre el diario encima',ui==='edu'&&$('journal').hidden);
ok('Espacio libre para los botones',!T('Space').defaultPrevented);
for(const c of['KeyM','KeyJ','Digit1','KeyP','KeyI'])K(c,{t:$('tI')});ok('escribir no dispara atajos',ui==='edu'&&$('tP')&&$('map').hidden);
T('Escape');ok('Esc cierra la ventana',!$('tP')&&ui==='play');
T('Escape');ok('Esc abre el menú',ui==='gmenu');T('KeyJ');ok('J con el menú delante',ui==='gmenu');T('Escape');ok('Esc cierra el menú',ui==='play');
T('Tab');ok('Tab abre el menú',ui==='gmenu');T('Tab');ok('Tab lo cierra',ui==='play');
T('KeyM');await W(60);ok('M abre el plano',ui==='map');T('Escape');ok('Esc cierra el plano',ui==='play');
T('KeyJ');ok('J abre el diario',ui==='journal');T('KeyJ');ok('J lo cierra',ui==='play');
T('KeyB');ok('B biblioteca',ui==='library');T('Escape');ok('Esc biblioteca',ui==='play');
T('KeyC');ok('C códice',ui==='edu');T('Escape');ok('Esc códice',ui==='play');
T('KeyI');ok('I zurrón',ui==='zurron'||ui==='edu'||ui==='dialog');T('KeyI');if(ui!=='play')T('Escape');ok('zurrón cerrado',ui==='play');lim();
K('KeyQ');ok('Q mira',AT.on===true);K('KeyQ',{up:1});ok('Q suelta',!AT.on);
T('KeyP');ok('P foto',PH.on);T('Escape');ok('Esc sale de la foto sin menú',!PH.on&&ui==='play');
gfdPipeOpen();T('Escape');ok('Esc guarda la siringa sin abrir el menú',!GFD.pipe&&ui==='play');gmClose();if(GFD.pipe)gfdPipeClose();
T('Comma');ok('coma: gestos',!!$('gf6Menu'));T('Escape');ok('Esc cierra gestos',!$('gf6Menu')&&ui==='play');
h=clock.h;T('KeyT');ok('T pasa horas jugando',Math.abs(((clock.h-h+24)%24)-3)<0.3||state.capT,clock.h-h);lim();
T('KeyV');T('KeyV');K('Space');ok('Espacio salta',player.jumps>0||!player.grounded);K('Space',{up:1});
const hs=HB=>0;T('Digit3');
hmDlg('?','prueba','<p>x</p>',[['uno',()=>{window.__elec=1;closeDialog();}],['dos',()=>{window.__elec=2;closeDialog();}]]);await W(80);ok('diálogo abierto',ui==='dialog');T('Digit2');await W(80);ok('2 elige la segunda',window.__elec===2,window.__elec);if(ui==='dialog')T('Escape');lim();
hmDlg('?','prueba','<p>x</p>',[['uno',()=>{}]]);await W(80);T('KeyT');T('Escape');ok('Esc cierra el diálogo',ui==='play');lim();
for(const[n,f]of[['alfarero',mgPotter],['herrero',mgSmith],['prensa',mgPress],['ceca',mgMint]]){f();const a=Object.values(TEC.L).reduce((a,l)=>a+l.length,0);const e=K('Space');K('Space',{up:1});ok(n+': Espacio',e.defaultPrevented&&a>N0);T('Escape');await W(120);ok(n+': Esc cierra y quita su acción',ui==='play'&&Object.values(TEC.L).reduce((a,l)=>a+l.length,0)===N0,Object.values(TEC.L).reduce((a,l)=>a+l.length,0)-N0);lim();}
x4Panel&&(()=>{})();
const K0=ACC.keys;ACC.keys={j:'KeyU'};ACC3.M=acc3Map();T('KeyU');ok('tecla cambiada (U = diario)',ui==='journal');T('Escape');ACC.keys=K0||{};ACC3.M=acc3Map();lim();
{const l=$('lvup');if(l){const p=l.hidden;l.hidden=false;const u=ui;T('KeyJ');ok('la tarjeta de nivel se queda las teclas',ui===u);l.hidden=p;}}
lim();accMenu();{const b=document.querySelector('#accBox button[data-key="g"]');if(b){b.click();T('Escape');ok('Esc cancela el cambio de tecla sin cerrar',!!$('accBox')&&!ACC3.wait);T('Escape');ok('Esc cierra Accesibilidad',!$('accBox')&&ui==='play');}}
return R.filter(r=>r[0]==='✘').join('\n')+'\n'+R.filter(r=>r[0]==='✓').length+' bien de '+R.length+' · errores '+TEC.err+' '+errs.join('|')+' · acciones '+N0;})()`;
(async()=>{const p=await P.open('?modo='+m+'#debug',{viewport:{width:960,height:600},init:[()=>{try{localStorage.setItem('nostos-acc',JSON.stringify({hwSeen:1,gpuSeen:1,lite:true,tier:'bajo',tierSet:1}));}catch(e){}}]});p.setDefaultTimeout(120000);
 await P.ready(p);await p.evaluate(()=>{const s=__d.state;s.pj={name:'Livia',g:'f'};s.tut=1;__d.startGame();});
 const r=String(await p.evaluate(x=>__d.QA().dbgR().ev(x),PRUEBA));console.log(m+': '+r.trim());process.exit(/✘/.test(r)||!/bien de/.test(r)?1:0);})().catch(e=>{console.log('FALLO '+e.message.slice(0,300));process.exit(1);});
