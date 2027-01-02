// EL VIGILANTE (31/12, Salvar al procesador, 8): cuenta el trabajo de cada imagen (consultas de altura, llamadas de dibujo, módulos despiertos y objetos
// de la escena). Lo usa herramientas/pruebas/vigilante.js en cada subida, para que una versión nueva no vuelva a cargar el procesador sin que nadie lo
// note. Mientras no se le llama no hace nada.
const VIG={async mide(n){const c={suelo:0,llamadas:0,ganchos:0},f0=terrainH,L=[];
  terrainH=function(){c.suelo++;return f0.apply(this,arguments);};
  const cuenta=H=>{const f=H.fn;L.push([H,f]);H.fn=function(){c.ganchos++;return f.apply(this,arguments);};};for(const H of GFH.L)cuenta(H);
  const g0=GFH.frames,sig=()=>new Promise(r=>requestAnimationFrame(r));
  try{for(let i=0;i<n;i++){await sig();c.llamadas+=renderer.info.render.calls;}}finally{terrainH=f0;for(const[H,f]of L)H.fn=f;}
  const k=Math.max(1,GFH.frames-g0),r={};for(const q in c)r[q]=Math.round(c[q]/k);let o=0;scene.traverse(()=>o++);r.objetos=o;r.obra=!!(typeof G4!=='undefined'&&G4.job);r.ritmo=typeof CUH!=='undefined'?CUH.k:'';return r;}};
