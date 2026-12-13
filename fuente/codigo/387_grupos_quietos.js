// ============================================================ INFORME 25 (13/12): LOS GRUPOS QUE LLEVAN RATO QUIETOS SE REVISAN MENOS
// En el mini-PC, en el Ágora, «recolocar los objetos de la escena» (updateMatrixWorld) cuesta ~9 ms por imagen (informe 23: 4,2). Medido
// sin pantalla: de 13.552 hijos de la escena se recorren 1.046 visibles y no congelados (279/360), con 14.600 objetos dentro: grupos de
// edificios que 279 nunca congela (llevan algo que cambió alguna vez) pero que casi siempre están quietos. 374 ya no rehace sus matrices,
// pero mirar si han cambiado cuesta (~0,4 µs por objeto).
// Aquí, en vez del recorrido de 319: cada hijo de la escena cuenta cuántas imágenes seguidas lleva sin que nada de dentro cambie (374
// cuenta las matrices que rehace: ESQ.n1 y ESQ.nw). Tras QSB.Q (90) imágenes quietas, se revisa solo una de cada QSB.K (4), repartidos
// por turnos; si algo de dentro se mueve, se nota en esa revisión (como mucho 3 imágenes tarde, solo la primera vez) y vuelve a mirarse
// en cada imagen. Personas, animales, barcos, la cámara: siempre cambian, siempre se miran. ?qs=0 (o ?nuevo=0) lo apaga; QSB.off en marcha.
const QSB={url:/[?&](qs|nuevo)=0/.test(location.search),off:false,Q:90,K:4,fr:0,skip:0,run:0};
{const f=scene.updateMatrixWorld;scene.updateMatrixWorld=function(force){
  if(QSB.url||QSB.off||force||this.matrixWorldNeedsUpdate||(typeof ESQ!=='undefined'&&ESQ.off)||typeof K11F==='undefined')return f.apply(this,arguments);
  this.matrixAutoUpdate=false;const ch=this.children,fr=++QSB.fr,Q=QSB.Q,K=QSB.K;let sk=0,rn=0;
  for(let i=0;i<ch.length;i++){const c=ch[i];if(!c.visible)continue;
    if(!c.matrixAutoUpdate&&!c.matrixWorldNeedsUpdate){const S=K11F.roots.get(c);if(S&&S.fz)continue;}
    const q=c.__qs|0;if(q>=Q&&!c.matrixWorldNeedsUpdate&&((fr+(c.__qp|0))%K)!==0){sk++;continue;}
    const b=ESQ.n1+ESQ.nw;c.updateMatrixWorld(false);rn++;if(ESQ.n1+ESQ.nw!==b)c.__qs=0;else c.__qs=q+1;if(c.__qp===undefined)c.__qp=i%K;}
  QSB.skip+=sk;QSB.run+=rn;};
  // que el desglose (359) lo siga midiendo con el mismo nombre
  try{if(typeof dsgWrap==='function')scene.updateMatrixWorld=dsgWrap('dibujo: recolocar los objetos de la escena (updateMatrixWorld)',scene.updateMatrixWorld);}catch(e){}}
function qsbReport(){const t=QSB.skip+QSB.run;return 'Grupos quietos: '+(QSB.url?'no':QSB.off?'apagado':'sí')+(t?' · se saltó el '+Math.round(QSB.skip/t*100)+' % de las revisiones de grupos':'');}
