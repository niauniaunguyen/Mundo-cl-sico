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
  ve(!p.errs.length,'portada sin errores '+p.errs.join(' · '));await p.browser_.close();}
async function mundo(archivo){if(archivo)process.env.HTMLF=archivo;else delete process.env.HTMLF;const n=archivo||'atenas.html',p=await P.open('?modo=tebas#debug',{init:[v=>{if(!localStorage.getItem('atenas-386-v1'))localStorage.setItem('atenas-386-v1',v);},partida({day:7})]});
  try{await listo(p);}catch(e){ve(false,n+': no arranca. '+p.errs.join(' · '));await p.browser_.close();return;}
  const at=await p.evaluate(()=>localStorage.getItem('atenas-386-v1'));await p.click('#go');await p.waitForTimeout(800);const a=await p.evaluate(()=>[__d.player.x,__d.player.z]);await p.keyboard.down('w');await p.waitForTimeout(2500);await p.keyboard.up('w');
  const b=await p.evaluate(()=>[__d.player.x,__d.player.z,__d.player.feet-__d.terrainH(__d.player.x,__d.player.z)]);ve(Math.hypot(b[0]-a[0],b[1]-a[1])>1&&Math.abs(b[2])<1,n+': se anda sobre el suelo ('+Math.hypot(b[0]-a[0],b[1]-a[1]).toFixed(1)+' m)');
  const vista=()=>p.evaluate(()=>document.body.innerText);let t=await vista();await p.keyboard.press('m');await p.waitForTimeout(900);
  ve(await p.evaluate(()=>{const c=document.getElementById('mapc'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,s=new Set();for(let i=0;i<d.length;i+=4000)s.add(d[i]>>4);return __d.ui()==='map'&&s.size>3;}),n+': el plano se dibuja');t+=await vista();await p.keyboard.press('Escape');await p.waitForTimeout(200);
  await p.keyboard.press('j');await p.waitForTimeout(500);t+=await vista();await p.keyboard.press('Escape');await p.waitForTimeout(200);
  const g=[...new Set(t.match(/Atenas|Ágora|óbolos?|sestercios?|a\.C\.|d\.C\.|undefined|NaN|Mediterráneo/g)||[])].filter(x=>x!=='a.C.');ve(!g.length,n+': nada de otras épocas a la vista '+g.join(', '));
  await p.evaluate(()=>__d.ev('save()'));const s=await p.evaluate(()=>[!!localStorage.getItem('tebas-1250-v1'),localStorage.getItem('atenas-386-v1')]);ve(s[0]&&s[1]===at,n+': guarda en su clave y no toca la de Atenas');
  ve(!p.errs.length,n+': sin errores '+[...new Set(p.errs)].join(' · '));await p.browser_.close();}
(async()=>{const s=process.argv[2];if(s!=='mundo')await candado();if(s!=='candado'){await mundo();if(fs.existsSync(path.join(__dirname,'../../Nóstos.html')))await mundo('N%C3%B3stos.html');}
  console.log(mal?mal+' fallo(s)':'Todo bien');process.exit(mal?1:0);})();
