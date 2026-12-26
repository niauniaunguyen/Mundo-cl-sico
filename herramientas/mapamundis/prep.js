// Recorta cada territorio por la costa (land-110m), calcula el punto más interior (polylabel) y el área.
const fs=require('fs'),pc=require('polygon-clipping'),polylabel=require('polylabel'),topo=require('topojson-client');
const [,,inF,landF,outF]=process.argv;const D=JSON.parse(fs.readFileSync(inF)),L=JSON.parse(fs.readFileSync(landF));
const lf=topo.feature(L,L.objects.land),gs=lf.features?lf.features.map(f=>f.geometry):[lf.geometry];const LM=[];for(const g of gs){if(g.type==='Polygon')LM.push(g.coordinates);else LM.push(...g.coordinates);}
const close=r=>{const c=r.map(p=>[+p[0],+p[1]]);const a=c[0],b=c[c.length-1];if(a[0]!==b[0]||a[1]!==b[1])c.push(a.slice());return c;};
const ringA=r=>{let s=0;for(let i=0;i<r.length-1;i++)s+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];return Math.abs(s/2);};
const polyA=p=>{const c=Math.cos(p[0].reduce((s,q)=>s+q[1],0)/p[0].length*Math.PI/180);return (ringA(p[0])-p.slice(1).reduce((s,h)=>s+ringA(h),0))*c;};
const r2=v=>Math.round(v*100)/100;
for(const era of ['386','80'])for(const r of D[era].r){
 const reg=r.g.map(g=>[close(g)]);let k=[];try{k=pc.intersection(reg,LM);}catch(e){console.warn('fallo',r.n,e.message);}
 k=k.filter(p=>polyA(p)>0.02);
 if(!k.length){console.warn('sin tierra',r.n);r.k=reg;r.a=0;continue;}
 const areas=k.map(polyA);r.a=Math.round(areas.reduce((a,b)=>a+b,0)*10)/10;
 const big=k[areas.indexOf(Math.max(...areas))];const lat0=big[0].reduce((s,q)=>s+q[1],0)/big[0].length,c=Math.cos(lat0*Math.PI/180);
 const pl=polylabel(big.map(ring=>ring.map(p=>[p[0]*c,p[1]])),0.02);r.l=[r2(pl[0]/c),r2(pl[1])];
 r.k=k.map(p=>p.map(ring=>ring.map(q=>[r2(q[0]),r2(q[1])])));
}
fs.writeFileSync(outF,JSON.stringify(D));console.log('ok',(fs.statSync(outF).size/1024|0)+' KB');
