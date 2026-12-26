// ============================================================ IDEAS DE JUEGOS (15/12) · N4: QUIETUD ESCALONADA AL RECOLOCAR
// Los motores con mundos grandes (las «static hierarchies» de Unity DOTS, los niveles de sueño de los motores de física) no revisan
// igual lo que lleva un segundo quieto que lo que lleva un minuto. 387 ya revisa 1 de cada 4 imágenes los grupos que llevan 90 quietos;
// en el Ágora «recolocar» seguía en ~9 ms (informe 28). Aquí, el mismo turno pero escalonado: un grupo que lleva 4×90 imágenes quieto
// se revisa 1 de cada 8, y con 10×90, 1 de cada 16, cada uno con su turno al azar (para que no coincidan todos en la misma imagen).
// Solo si queda entero a más de 40 m de la cámara (su esfera, la de 390 o calculada aquí una vez): lo cercano (una puerta que se abre,
// un toldo) se sigue mirando como antes. Si algo de dentro se mueve, se nota en la revisión siguiente (la primera vez, como mucho 15
// imágenes tarde y lejos) y el grupo vuelve a mirarse en cada imagen. ?qe=0 (o ?nuevo=0) lo apaga; QEE.off en marcha. Prefijo qee.
const QEE={off:/[?&](qe|nuevo)=0/.test(location.search),D:40,s8:0,s16:0,sph:0,bud:0,bf:-1,cf:-1,cx:0,cy:0,cz:0,err:null};
function qeeSphere(c,fr){if(c.__lpS)return c.__lpS;if(c.__qeS!==undefined)return c.__qeS;
  if(QEE.bf!==fr){QEE.bf=fr;QEE.bud=0;}if(++QEE.bud>12||typeof lplSphere!=='function')return null;
  try{c.__qeS=lplSphere(c);}catch(e){c.__qeS=null;}QEE.sph++;return c.__qeS;}
if(typeof qsbOne==='function'){const f=qsbOne;
  qsbOne=function(c,fr,Q,K,i,t){
    if(!QEE.off&&!t){const q=c.__qs|0;
      if(q<4*Q){if(c.__qeS!==undefined&&q<Q)c.__qeS=undefined;}
      else if(!c.matrixWorldNeedsUpdate&&!(c.userData&&(c.userData.legs!==undefined||c.userData.bp!==undefined))){
        try{const s=qeeSphere(c,fr);
          if(s){if(QEE.cf!==fr){QEE.cf=fr;const e=camera.matrixWorld.elements;QEE.cx=e[12];QEE.cy=e[13];QEE.cz=e[14];}
            const dx=s.center.x-QEE.cx,dy=s.center.y-QEE.cy,dz=s.center.z-QEE.cz,r=s.radius+QEE.D;
            if(dx*dx+dy*dy+dz*dz>r*r){if(c.__qe===undefined)c.__qe=(Math.random()*16)|0;const k=q>=10*Q?16:8;
              if(((fr+c.__qe)%k)!==0){QSB.skip++;if(k===16)QEE.s16++;else QEE.s8++;return;}
              c.__qp=(K-fr%K)%K;}}}   // su turno: que 387 tampoco lo salte
        catch(e){if(!QEE.err)QEE.err=String(e&&e.message||e).slice(0,120);}}}
    return f.apply(this,arguments);};}
function qeeReport(){const r='Quietud escalonada (N4): '+(QEE.off?'no':'sí')+' · revisiones ahorradas de grupos quietos lejanos: '+QEE.s8+' (1 de 8) y '+QEE.s16+' (1 de 16) · esferas calculadas '+QEE.sph+(QEE.err?' · error: '+QEE.err:'');QEE.s8=QEE.s16=0;return r;}
