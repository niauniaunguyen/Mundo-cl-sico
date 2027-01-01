// ============================================================ SOLTAR LO QUE YA NO VUELVE (v587)
// Medido: cuatro idas y vueltas Atenas–Egina, +12 MB cada una, sin fin. No eran los destinos: cada día de fiesta (y los viajes pasan días)
// evCrowd (014), la procesión (194) y la asamblea o el Senado (151) hacen otra multitud, y la anterior sale de la escena pero sigue apuntada
// en las listas de personas, figuras, descarte y oclusión. Esas listas no pueden borrar por su cuenta lo que está fuera: el descarte por
// distancia (113) y la gente lejana (401) también sacan cosas de la escena, y esas sí vuelven.
// Aquí, solo lo que se sabe que no vuelve: se apunta al quitarlo y, unos segundos después, si sigue fuera, se borra de todas las listas y se
// sueltan sus formas de la tarjeta gráfica. Una multitud por vez. ?sol=0 (o ?nuevo=0) lo apaga. Prefijo slt, objeto SLT.
const SLT={off:/[?&](sol|nuevo)=0/.test(location.search),q:[],n:0,ppl:0,err:null};
function sltErr(e){if(!SLT.err){SLT.err=String(e&&e.message||e).slice(0,140);console.warn('soltar',e);}}
function sltApunta(g){if(!SLT.off&&g&&g.isObject3D&&!SLT.q.some(e=>e.g===g)){g.userData.retirado=1;SLT.q.push({g,t:performance.now()});}}
// borra de un arreglo sin cambiarlo por otro (hay quien guarda el arreglo)
function sltQuita(L,f){let w=0;for(let i=0;i<L.length;i++){const e=L[i];if(!f(e))L[w++]=e;}const n=L.length-w;if(n)L.length=w;return n;}
function sltSuelta(raiz){const S=new Set(),pend=[raiz];
  // también la figura sencilla que quedó detrás de una de Blender (184 la guarda aparte)
  while(pend.length)pend.pop().traverse(o=>{if(S.has(o))return;S.add(o);const v=o.userData&&o.userData.old;if(v&&v.isObject3D&&!S.has(v)&&!v.parent)pend.push(v);});
  const de=o=>S.has(o),n0=SLT.ppl;
  if(typeof PEOPLE!=='undefined')SLT.ppl+=sltQuita(PEOPLE,de);
  for(const g of FF.reg)if(S.has(g)){FF.reg.delete(g);if(typeof PEOPLE==='undefined')SLT.ppl++;}
  sltQuita(FF.list,de);
  // las copias de una malla de cada figura (341, 389) son compartidas por su clave: no se tocan
  for(const e of NPB.list)if(e.f&&S.has(e.g))NPB.nb--;
  sltQuita(NPB.all,de);sltQuita(NPB.list,e=>S.has(e.g));sltQuita(NPB.vis,f=>f&&S.has(f.root));
  sltQuita(STB.list,e=>S.has(e.g));sltQuita(BP.list,de);
  if(typeof BPF!=='undefined')sltQuita(BPF.list,de);
  if(typeof CB3!=='undefined'){sltQuita(CB3.list,e=>S.has(e.g));for(const o of S)CB3.set.delete(o);}
  if(typeof PPL!=='undefined')sltQuita(PPL.list,e=>S.has(e.g));
  if(typeof GCC!=='undefined')for(const o of S)GCC.set.delete(o);
  if(typeof CSZ!=='undefined')sltQuita(CSZ.L,e=>S.has(e.g));
  if(typeof FSN!=='undefined')sltQuita(FSN.L,de);
  for(const o of S){K11F.roots.delete(o);MG6.claim.delete(o);}
  sltQuita(DC.list,e=>S.has(e.m));sltQuita(DC.topL,T=>S.has(T.o));
  sltQuita(OQ.topL,de);
  for(const C of OQ.cl){const n=C.items.length;if(n){sltQuita(C.items,it=>S.has(it.top)||S.has(it.o));if(C.items.length!==n){OQ.items-=n-C.items.length;C.dirty=true;C.bv=(C.bv||0)+1;if(C.blk)C.blk.d=1;}}}
  if(typeof RF!=='undefined'&&RF.ok)for(const[k,a]of RF.grid){if(!a.some(e=>S.has(e.o)))continue;const b=a.filter(e=>!S.has(e.o));if(b.length)RF.grid.set(k,b);else RF.grid.delete(k);}
  // de la tarjeta gráfica: los huesos son de cada figura; las formas compartidas three.js las vuelve a subir solo (292)
  for(const o of S)if(o.isSkinnedMesh&&o.skeleton)try{o.skeleton.dispose();}catch(e){}
  try{frRelease(raiz,performance.now()/1000);}catch(e){}
  UNA.d=true;SLT.n++;return SLT.ppl-n0;}
slowTick(()=>{if(!SLT.q.length||ui==='start')return;const e=SLT.q[0];if(performance.now()-e.t<8000)return;SLT.q.shift();
  let r=e.g;while(r.parent)r=r.parent;if(r===scene){delete e.g.userData.retirado;return;}   // alguien lo ha vuelto a poner: se queda
  try{sltSuelta(e.g);}catch(x){sltErr(x);}},1000,'542-soltar');
// quién retira: la multitud del día, la procesión, la asamblea o el Senado, los actores de la Historia y las escenas
if(!SLT.off){
  {const f=evCrowd;evCrowd=function(){const g=typeof TVF!=='undefined'?TVF.g:EVC.g,o=g&&g.userData.off;const r=f.apply(this,arguments);if(g&&g!==(typeof TVF!=='undefined'?TVF.g:EVC.g)){sltApunta(g);sltApunta(o);}return r;};}
  if(typeof procOff==='function'){const f=procOff;procOff=function(){const g=PROC.g;const r=f.apply(this,arguments);if(g)sltApunta(g);return r;};}
  if(typeof dzCivicTick==='function'){const f=dzCivicTick;dzCivicTick=function(){const g=DZ.crowd;const r=f.apply(this,arguments);if(g&&g!==DZ.crowd)sltApunta(g);return r;};}
  if(typeof clearActors==='function'){const f=clearActors;clearActors=function(){const L=storyActors.map(a=>a.g);const r=f.apply(this,arguments);for(const g of L)sltApunta(g);return r;};}
  if(typeof epiEnd==='function'){const f=epiEnd;epiEnd=function(){const g=EPI.S&&EPI.S.g;const r=f.apply(this,arguments);if(g)sltApunta(g);return r;};}
}
function sltReport(){return 'Soltar lo retirado: '+(SLT.off?'no':'sí')+' · '+SLT.n+' grupos, '+SLT.ppl+' personas · en espera '+SLT.q.length+(SLT.err?' · ERROR '+SLT.err:'');}
