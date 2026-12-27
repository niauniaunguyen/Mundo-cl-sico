// Tebas (tercera época):  node herramientas/pruebas/tebas.js      (con el servidor en 8386)
// 1. la tarjeta de la portada: cerrada con una partida nueva; se gana con la Historia terminada o con el regreso decidido
// 2. entrar por la dirección sin haberla abierto devuelve a la portada   3. el mundo arranca, se anda, se abren el plano y el diario
// 4. guarda en su clave y no toca las otras partidas; nada griego ni romano a la vista   5. el archivo único (Nóstos.html), si está construido
const P=require('../qa_visual/page.js'),fs=require('fs'),path=require('path');let mal=0;
const ve=(ok,t)=>{console.log((ok?'✓ ':'✗ ')+t);if(!ok)mal++;};
const partida=x=>JSON.stringify(Object.assign({lessons:[],places:[],obols:0,seen:{},done:false,myths:[],steps:{},day:3},x));
const listo=p=>p.waitForFunction(()=>window.__d&&__d.TEB_I&&!document.getElementById('go').disabled,null,{timeout:60000});
async function candado(){const p=await P.open('');await p.waitForFunction(()=>document.querySelector('.mcard.tebas .mlock').textContent,null,{timeout:60000});
  const c=()=>p.evaluate(()=>[document.querySelector('.mcard.tebas').classList.contains('cerrada'),document.querySelector('.mcard.tebas .mlock').textContent]);
  let r=await c();ve(r[0],'partida nueva: '+r[1]);const nueva=r[1];await p.click('.mcard.tebas',{force:true});await p.waitForTimeout(400);ve(await p.isVisible('#modes')&&!/modo=tebas/.test(p.url()),'al pulsarla, cerrada, no se entra');
  for(const[t,k,x]of[['Historia terminada en Roma','roma-80-v1-historia',{story:{ch:10,st:0,f:{},done:10}}],['regreso decidido en Atenas','atenas-386-v1',{fx:{nostos:'volver'}}]]){
    await p.evaluate(([k,v])=>{localStorage.clear();localStorage.setItem(k,v);},[k,partida(x)]);await p.reload();await p.waitForFunction(()=>document.querySelector('.mcard.tebas .mlock').textContent,null,{timeout:60000});r=await c();ve(r[1]!==nueva||!r[0],t+': '+(r[0]?r[1]:'abierta'));}
  await p.evaluate(v=>{localStorage.clear();localStorage.setItem('roma-80-v1-historia',v);},partida({story:{ch:9,st:0,f:{},done:9}}));await p.reload();await p.waitForFunction(()=>document.querySelector('.mcard.tebas .mlock').textContent,null,{timeout:60000});r=await c();ve(r[1]===nueva,'con nueve capítulos sigue sin ganarse');
  await p.evaluate(()=>localStorage.clear());await p.goto(p.url().replace(/[?#].*/,'')+'?modo=tebas');await p.waitForFunction(()=>!/modo=tebas/.test(location.search)&&document.querySelector('.mcard.tebas .mlock')&&document.querySelector('.mcard.tebas .mlock').textContent,null,{timeout:60000}).then(()=>ve(true,'por la dirección, sin abrirla, vuelve a la portada'),()=>ve(false,'por la dirección, sin abrirla, vuelve a la portada'));
  {const e=p.errs.filter(x=>!/bad HTTP response code/.test(x));ve(!e.length,'portada sin errores '+e.join(' · '));}   // en GitHub no se construye sw.js: ese aviso no cuenta
 ;await p.browser_.close();}
async function mundo(archivo){if(archivo)process.env.HTMLF=archivo;else delete process.env.HTMLF;const n=archivo||'atenas.html',p=await P.open('?modo=tebas#debug',{init:[v=>{if(!localStorage.getItem('atenas-386-v1'))localStorage.setItem('atenas-386-v1',v);},partida({day:7})]});
  try{await listo(p);}catch(e){ve(false,n+': no arranca. '+p.errs.join(' · '));await p.browser_.close();return;}
  const at=await p.evaluate(()=>localStorage.getItem('atenas-386-v1'));await p.click('#go');await p.waitForTimeout(800);const a=await p.evaluate(()=>[__d.player.x,__d.player.z]);await p.keyboard.down('w');await p.waitForFunction(q=>Math.hypot(__d.player.x-q[0],__d.player.z-q[1])>1.5,a,{timeout:15000}).catch(()=>{});await p.keyboard.up('w');
  const b=await p.evaluate(()=>[__d.player.x,__d.player.z,__d.player.feet-__d.terrainH(__d.player.x,__d.player.z)]);ve(Math.hypot(b[0]-a[0],b[1]-a[1])>1&&Math.abs(b[2])<1,n+': se anda sobre el suelo ('+Math.hypot(b[0]-a[0],b[1]-a[1]).toFixed(1)+' m)');
  const vista=()=>p.evaluate(()=>document.body.innerText);let t=await vista();await p.keyboard.press('m');await p.waitForTimeout(900);
  ve(await p.evaluate(()=>{const c=document.getElementById('mapc'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,s=new Set();for(let i=0;i<d.length;i+=4000)s.add(d[i]>>4);return __d.ui()==='map'&&s.size>3;}),n+': el plano se dibuja');t+=await vista();await p.keyboard.press('Escape');await p.waitForTimeout(200);
  await p.keyboard.press('j');await p.waitForTimeout(500);t+=await vista();await p.keyboard.press('Escape');await p.waitForTimeout(200);
  const g=[...new Set(t.match(/Atenas|Ágora|óbolos?|sestercios?|a\.C\.|d\.C\.|undefined|NaN|Mediterráneo/g)||[])].filter(x=>x!=='a.C.');ve(!g.length,n+': nada de otras épocas a la vista '+g.join(', '));
  // la ciudad: toda la gente y todas las estelas se alcanzan a pie (desde el muelle o desde el paso del río), y todos los diálogos se abren bien
  const c=await p.evaluate(()=>__d.ev(`(()=>{const S=2,I=TEB_I,v=new Set(),run=(sx,sz)=>{const q=[[Math.round(sx/S),Math.round(sz/S)]];while(q.length){const[a,b]=q.pop(),k=a+','+b;if(v.has(k)||Math.abs(a*S)>1000||Math.abs(b*S)>1000)continue;const x=I.x+a*S,z=I.z+b*S;if(Math.abs(x-nileX(I,z))<113||!isFree(x,z,0.4))continue;v.add(k);q.push([a+1,b],[a-1,b],[a,b+1],[a,b-1]);}};
    run(-11,-150);run(nileX(I,I.z+40)-I.x-145,40);const al=o=>{for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(v.has((Math.round((o.x-I.x)/S)+i)+','+(Math.round((o.z-I.z)/S)+j)))return true;return false;};
    const mal=[...npcObjs,...signObjs].filter(o=>!al(o)).map(o=>o.data.id),txt=[];for(const n of NPCS){openDialog(n);txt.push($('dialog').innerText);startQuiz();txt.push($('dialog').innerText);answer(false);closeDialog();}for(const s of signObjs){readSign(s);txt.push($('dialog').innerText);closeDialog();}
    return[npcObjs.length,signObjs.length,TB.houses,mal,Object.keys(LESSONS).length,(txt.join(' ').match(/undefined|NaN|óbolo|sestercio|Sophía|\\[object/g)||[])];})()`));
  ve(c[0]>=11&&c[1]>=30&&c[2]>1000,n+': la ciudad está ('+c[0]+' personas, '+c[1]+' estelas, '+c[2]+' casas)');ve(!c[3].length,n+': se llega a todas a pie '+c[3].join(', '));ve(c[4]===c[0]&&!c[5].length,n+': los diálogos están bien '+c[5].join(', '));
  await p.evaluate(()=>__d.ev('save()'));const s=await p.evaluate(()=>[!!localStorage.getItem('tebas-1250-v1'),localStorage.getItem('atenas-386-v1')]);ve(s[0]&&s[1]===at,n+': guarda en su clave y no toca la de Atenas');
  ve(!p.errs.length,n+': sin errores '+[...new Set(p.errs)].join(' · '));await p.browser_.close();}
(async()=>{const s=process.argv[2];if(s!=='mundo')await candado();if(s!=='candado'){await mundo();if(fs.existsSync(path.join(__dirname,'../../Nóstos.html')))await mundo('N%C3%B3stos.html');}
  console.log(mal?mal+' fallo(s)':'Todo bien');process.exit(mal?1:0);})();
