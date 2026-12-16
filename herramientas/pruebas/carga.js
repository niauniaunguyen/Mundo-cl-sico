// node run.js '?modo=atenas#debug' carga.js — desglose de la carga: archivos descargados, marcas y pasos más lentos
module.exports=async(p)=>{
  const r=await p.evaluate(()=>{
    const res=performance.getEntriesByType('resource').map(e=>({n:e.name.split('/').pop().slice(0,40),kb:Math.round((e.transferSize||e.encodedBodySize)/1024),ini:Math.round(e.startTime),fin:Math.round(e.responseEnd)}));
    let dur={};try{dur=JSON.parse(localStorage.getItem('nostos-carga-'+(location.search.includes('roma')?'roma':'atenas'))||'{}');}catch(e){}
    const marks=(window.__d&&__d.PROF?__d.PROF.marks:[]);
    return {res,dur,marks,now:Math.round(performance.now())};});
  console.log('listo a los',r.now,'ms');
  console.log('marcas:',JSON.stringify(r.marks));
  r.res.sort((a,b)=>b.kb-a.kb);console.log('archivos (KB, inicio→fin ms):');r.res.slice(0,25).forEach(e=>console.log('  ',e.kb,e.ini+'→'+e.fin,e.n));
  const d=Object.entries(r.dur).sort((a,b)=>b[1]-a[1]);console.log('pasos (ms):',d.reduce((s,x)=>s+x[1],0));d.slice(0,30).forEach(x=>console.log('  ',x[1],x[0]));
};
