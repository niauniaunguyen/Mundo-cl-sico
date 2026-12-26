module.exports=async(p)=>{await p.waitForTimeout(3000);
 const r=await p.evaluate(()=>new Promise(res=>{const o=indexedDB.open('nostos-cache',1);o.onsuccess=()=>{const db=o.result;const g=db.transaction('c','readonly').objectStore('c').getAll();g.onsuccess=()=>{const out={};for(const m of g.result){let n=0,H=0,C=0,N=0,Y=0;for(const k in m){const c=m[k];n++;if(c.H)H+=c.H.byteLength;if(c.Y)Y+=c.Y.byteLength;if(c.C)C+=c.C.byteLength;if(c.N)N+=c.N.byteLength;}out['e'+Object.keys(out).length]={n,H,Y,C,N};}res(out);};};}));
 console.log(JSON.stringify(r));};
