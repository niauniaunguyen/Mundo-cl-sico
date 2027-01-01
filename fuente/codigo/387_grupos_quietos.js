// ============================================================ INFORME 25 (13/12): LOS GRUPOS QUE LLEVAN RATO QUIETOS SE REVISAN MENOS
// En el mini-PC, en el Ágora, «recolocar los objetos de la escena» (updateMatrixWorld) cuesta ~9 ms por imagen (informe 23: 4,2). Medido
// sin pantalla: de 13.552 hijos de la escena se recorren 1.046 visibles y no congelados (279/360), con 14.600 objetos dentro: grupos de
// edificios que 279 nunca congela (llevan algo que cambió alguna vez) pero que casi siempre están quietos. 374 ya no rehace sus matrices,
// pero mirar si han cambiado cuesta (~0,4 µs por objeto).
// Aquí, en vez del recorrido de 319: cada hijo de la escena cuenta cuántas imágenes seguidas lleva sin que nada de dentro cambie (374
// cuenta las matrices que rehace: ESQ.n1 y ESQ.nw). Tras QSB.Q (90) imágenes quietas, se revisa solo una de cada QSB.K (4), repartidos
// por turnos; si algo de dentro se mueve, se nota en esa revisión (como mucho 3 imágenes tarde, solo la primera vez) y vuelve a mirarse
// en cada imagen. Personas, animales, barcos, la cámara: siempre cambian, siempre se miran. ?qs=0 (o ?nuevo=0) lo apaga; QSB.off en marcha.
const QSB={url:/[?&](qs|nuevo)=0/.test(location.search),off:false,Q:90,K:4,fr:0,skip:0,run:0,deep:!/[?&]qh=0/.test(location.search),minCh:1,dn:0,pp:!/[?&]qp=0/.test(location.search),pOn:false,ps:0,pr:0,cx:0,cy:0,cz:0,fx:0,fy:0,fz:0};
// INFORME 27: en el Ágora casi ningún grupo llega a 90 imágenes quieto: la gente (piernas, brazos) va dentro de grupos grandes (uno de 2.660
// objetos) mezclada con edificios quietos. Ahora, si un grupo cambia, no se repasa entero: se baja a sus hijos (los que tienen ≥ QSB.minCh
// hijos, por niveles) y cada uno lleva su propia cuenta de imágenes quieto. Así lo que se mueve se mira siempre y lo quieto de al lado, 1
// de cada 4. ?qh=0 deja solo el primer nivel.
// Y LA GENTE LEJANA: el 70 % de lo que se repasa en el Ágora son piezas de personas (piernas, brazos, cabeza…; ~45 por figura). En los
// niveles bajo y medio, una persona a más de 40 m se recoloca 1 imagen de cada 2, a más de 80 m 1 de cada 3, y si queda detrás de la
// cámara 1 de cada 4 (por turnos; a esa distancia el paso a saltos no se nota). ?qp=0 lo apaga.
function qsbPerson(c,fr){const e=c.matrixWorld.elements,dx=e[12]-QSB.cx,dy=e[13]-QSB.cy,dz=e[14]-QSB.cz,d2=dx*dx+dy*dy+dz*dz;if(d2<1600)return false;if(c.__ph>0&&typeof pwOcultas==='function'&&pwOcultas(c)!==c.__ph)return false;   // algo escondido acaba de encenderse: en esta misma imagen
  const n=(dx*QSB.fx+dy*QSB.fy+dz*QSB.fz<0)?4:d2>6400?3:2;if(c.__qp===undefined)c.__qp=(Math.random()*12)|0;if((fr+c.__qp)%n===0)return false;QSB.ps++;return true;}
function qsbOne(c,fr,Q,K,i,t){
  if(!t&&QSB.pOn&&(c.userData.legs!==undefined||c.userData.bp!==undefined)&&!c.matrixWorldNeedsUpdate){if(qsbPerson(c,fr))return;QSB.pr++;if(typeof pwPersonUpd==='function')pwPersonUpd(c);else c.updateMatrixWorld(false);return;}
  const q=c.__qs|0;if(!t&&q>=Q&&!c.matrixWorldNeedsUpdate&&((fr+(c.__qp|0))%K)!==0){QSB.skip++;return;}
  if(c.__qp===undefined)c.__qp=i%K;QSB.run++;const b=ESQ.n1+ESQ.nw;
  if(QSB.deep&&!t&&c.children.length>=QSB.minCh&&c.updateMatrixWorld===THREE.Object3D.prototype.updateMatrixWorld&&q<Q){
    // baja un nivel: la matriz propia y luego cada hijo por su cuenta
    const t2=esqSelf(c,false);const ch=c.children;QSB.dn++;
    for(let j=0;j<ch.length;j++){const d=ch[j];if(t2)d.updateMatrixWorld(true);else qsbOne(d,fr,Q,K,j,false);}
  }else c.updateMatrixWorld(t);
  if(ESQ.n1+ESQ.nw!==b)c.__qs=0;else c.__qs=q+1;}
{const f=scene.updateMatrixWorld;scene.updateMatrixWorld=function(force){
  if(QSB.url||QSB.off||force||this.matrixWorldNeedsUpdate||(typeof ESQ!=='undefined'&&ESQ.off)||typeof K11F==='undefined'||typeof esqSelf!=='function')return f.apply(this,arguments);
  this.matrixAutoUpdate=false;const ch=this.children,fr=++QSB.fr,Q=QSB.Q,K=QSB.K;
  if(QSB.pp&&(fr&31)===1){let tr='alto';try{tr=k9Tier();}catch(e){}QSB.pOn=tr!=='alto';}
  if(QSB.pOn){const cp=camera.getWorldPosition?camera.matrixWorld.elements:null;if(cp){QSB.cx=cp[12];QSB.cy=cp[13];QSB.cz=cp[14];QSB.fx=-cp[8];QSB.fy=-cp[9];QSB.fz=-cp[10];}}
  for(let i=0;i<ch.length;i++){const c=ch[i];if(!c.visible)continue;
    if(!c.matrixAutoUpdate&&!c.matrixWorldNeedsUpdate){const S=K11F.roots.get(c);if(S&&S.fz)continue;}
    qsbOne(c,fr,Q,K,i,false);}};
  // que el desglose (359) lo siga midiendo con el mismo nombre
  try{if(typeof dsgWrap==='function')scene.updateMatrixWorld=dsgWrap('dibujo: recolocar los objetos de la escena (updateMatrixWorld)',scene.updateMatrixWorld);}catch(e){}}
function qsbReport(){const t=QSB.skip+QSB.run;return 'Grupos quietos: '+(QSB.url?'no':QSB.off?'apagado':'sí')+(t?' · se saltó el '+Math.round(QSB.skip/t*100)+' % de las revisiones de grupos'+(QSB.deep?' (por niveles)':'')+(QSB.ps+QSB.pr?' · gente lejana: se saltó el '+Math.round(QSB.ps/(QSB.ps+QSB.pr)*100)+' %':''):'');}
