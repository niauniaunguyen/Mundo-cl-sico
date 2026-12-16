// node perfil_carga.js '?modo=atenas#debug' — perfil de CPU de la carga: tiempo inclusivo por función (top 60)
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const NM=path.join(__dirname,'../qa_visual/node_modules/three');
(async()=>{const q=process.argv[2]||'?modo=atenas#debug';
 const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1280,height:800}});
 await p.route('**/three.min.js',r=>r.fulfill({body:fs.readFileSync(NM+'/build/three.min.js'),contentType:'text/javascript'}));
 await p.route('**/GLTFLoader.js',r=>r.fulfill({body:fs.readFileSync(NM+'/examples/js/loaders/GLTFLoader.js'),contentType:'text/javascript'}));
 if(process.env.DOS){await p.goto('http://localhost:8386/atenas.html'+q);await p.waitForFunction(()=>!document.getElementById('go').disabled,null,{timeout:300000});await p.waitForTimeout(4000);}
 const c=await p.context().newCDPSession(p);await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:500});await c.send('Profiler.start');
 const t0=Date.now();if(process.env.DOS)await p.reload();else await p.goto('http://localhost:8386/atenas.html'+q);await p.waitForFunction(()=>!document.getElementById('go').disabled,null,{timeout:300000});console.log('carga',Date.now()-t0,'ms');
 const {profile}=await c.send('Profiler.stop');
 const N=new Map(profile.nodes.map(n=>[n.id,n]));const dt=profile.timeDeltas,s=profile.samples;const self=new Map();
 for(let i=0;i<s.length;i++)self.set(s[i],(self.get(s[i])||0)+(dt[i]||0)/1000);
 const par=new Map();for(const n of profile.nodes)for(const ch of (n.children||[]))par.set(ch,n.id);
 const incl=new Map();// inclusivo por nombre, sin contar dos veces recursión
 for(const [id,ms] of self){let cur=id;const seen=new Set();while(cur!=null){const n=N.get(cur);const k=(n.callFrame.functionName||'(anon)')+(process.env.LOC?'@'+n.callFrame.lineNumber+':'+n.callFrame.columnNumber:'');if(!seen.has(k)){seen.add(k);incl.set(k,(incl.get(k)||0)+ms);}cur=par.get(cur);}}
 const top=[...incl].sort((a,b)=>b[1]-a[1]).slice(0,90);for(const[k,v]of top)console.log(Math.round(v).toString().padStart(7),k);
 await b.close();})();
