// ============================================================ PLAN «COMO SKYRIM» · FASE 2 (13/12): LA FUSIÓN TAMBIÉN EN LO LEJANO
// Medido sin pantalla en el Ágora (nivel bajo): de 419 llamadas de «piezas sueltas», 335 eran piezas que la fusión por casillas (341,
// MG6) acepta pero nunca procesaba: 399 de sus grupos estaban a más de 520 m (MG6.R), hasta donde llega la fusión; se dibujaban pieza a
// pieza hasta el horizonte. Simulado: con casillas de 64, 128 o 256 m quedan 244, 216 o 195 llamadas: lo que importa es el radio.
// Como la versión lejana de Skyrim (lo cercano detallado, lo lejano en pocas piezas grandes): entre MG6.R y MGL.R (1.600 m) los grupos
// se funden en casillas de MGL.S (128 m), con clave «L…». Una casilla lejana se hace si su centro está a más de MG6.R−40 m y se deshace
// si te acercas a menos de MG6.R−100 (entonces sus grupos pasan a las casillas de 64 m de siempre) o te alejas a más de MGL.R+150.
// Mismas piezas, misma validación (mg6Valid: si un grupo se mueve, se oculta o sale, la casilla se deshace), mismo material único.
// Este mg6Tick sustituye al de 341: es el mismo más la franja lejana. ?fl=0 (o ?nuevo=0) la apaga; MGL.off=true en marcha esconde
// las mallas lejanas y vuelve a mostrar sus piezas al instante (para la prueba alterna), sin deshacerlas. Prefijo mgl.
const MGL={noHu:/[?&](cp|nuevo)=0/.test(location.search),bud:4,rush:0,hurry:false,R:1600,S:128,off:false,url:/[?&](fl|nuevo)=0/.test(location.search),shown:true,n:0,built:0,undone:0,ms:0,maxMs:0};
function mglOn(){return !MGL.url;}
// FASE 7 (13/12): antes la fusión solo funcionaba a menos de 6 km del centro (Atenas o Roma); los destinos (Corinto, Esparta, Delfos,
// Alejandría…) están más lejos y se dibujaban pieza a pieza. Ahora vale en todas partes menos en los sitios «aparte», donde todo
// cambia al entrar y salir: interiores (Y 2.400), Hades (Y 4.200), leyendas y esferas. ?dz=0 (o ?nuevo=0) vuelve a la regla de 6 km.
const MGZ={url:/[?&](dz|nuevo)=0/.test(location.search)};
function mg6Zona(){if(MGZ.url)return Math.abs(player.x)<=6000&&Math.abs(player.z)<=6000;
  try{if(player.y>1000||camera.position.y>1000)return false;}catch(e){}
  try{if(typeof INT2!=='undefined'&&INT2.in)return false;}catch(e){}try{if(typeof INF2!=='undefined'&&INF2.in)return false;}catch(e){}
  try{if(typeof legIn==='function'&&legIn())return false;}catch(e){}return true;}
function mglCenter(k){const[i,j]=k.slice(1).split('+')[0].split(',').map(Number);return [(i+0.5)*MGL.S,(j+0.5)*MGL.S];}
function mglKeyDist(k){if(k[0]==='L'){const c=mglCenter(k);return (c[0]-player.x)**2+(c[1]-player.z)**2;}const[i,j]=k.split('+')[0].split(',').map(Number);return((i+0.5)*MG6.S-player.x)**2+((j+0.5)*MG6.S-player.z)**2;}
// enseñar u ocultar las casillas lejanas sin deshacerlas (prueba alterna)
function mglShow(on){MGL.shown=on;for(const C of MG6.cells.values()){if(!C.L)continue;for(const M of C.M)M.visible=on;for(const m of C.pieces)lySet(m,4,on);}}
// IDEAS DE JUEGOS (13/12) · J3: LO QUE LLEGA TARDE A UNA CASILLA YA HECHA. Como las «copias» de Horizon o Far Cry (todo lo repetido y quieto
// en pocas listas), aquí con la fusión por casillas: medido en el Ágora, ~270 piezas quietas y aptas seguían sueltas (una llamada cada
// una) porque su casilla ya estaba hecha cuando llegaron (destinos bajo demanda, interiores, épocas): a las cercanas solo les quedaban
// 3 casillas «extra» y las lejanas (L) ninguna. Ahora hasta MGX.n (8) extra en las dos (solo con grupos que se pueden fundir).
// ?ex=0 lo deja como antes.
const MGX={off:/[?&](ex|nuevo)=0/.test(location.search),n:8,c:0,l:0};
// Y la marca «k11t» (279: «ya mirada para quitarle la sombra si es diminuta») no dice nada de si una pieza se puede fundir, pero como
// no estaba entre las permitidas (MEM_UD) dejaba fuera ~210 piezas a la vista en el Ágora (90 de ellas de varios materiales).
if(!MGX.off){try{MEM_UD.add('k11t');}catch(e){}}
mg6Tick=function(dt){let tier='alto';try{tier=k9Tier();}catch(e){}
  if(tier==='alto'){if(MG6.cells.size)for(const C of [...MG6.cells.values()])mg6Undo(C,false);return;}
  const want=!MGL.off;if(want!==MGL.shown)mglShow(want);
  // vigilar las casillas hechas (cada medio segundo)
  MG6.chk-=dt;if(MG6.chk<=0){MG6.chk=0.5;for(const C of [...MG6.cells.values()]){if(C.far||C.stf)continue;let far=false;
      try{if(C.L){const c=mglCenter(C.key),d=Math.hypot(c[0]-player.x,c[1]-player.z);far=d<MG6.R-100||d>MGL.R+150||!mglOn()||(!MG6F.off&&mg6Cerca(C,MG6.R-100));}else{const s=mg6Sitio(C.src[0].g);far=Math.hypot(s.x-player.x,s.z-player.z)>MG6.R+60;}}catch(e){}
      if(far){mg6Undo(C,false);if(C.L)MGL.undone++;}else{const r=mg6Valid(C);if(r!==true){mg6Undo(C,r!=='fuera'&&r!=='movido');if(r==='movido')MG6.cx=null;}else mg6Asoma(C);}}}
  if(!mg6Zona())return;
  MG6.t-=dt;if(MG6.t>0)return;MG6.t=MG6.q.length&&MG6.tq?MG6.tq:0.7;const S=MG6.S;if(!MG6.q.length){MG6.re-=0.7;if(MG6.re<=0){MG6.re=5;MG6.cx=null;}}
  if(MG6.cx===null||Math.hypot(player.x-MG6.cx,player.z-MG6.cz)>60){MG6.cx=player.x;MG6.cz=player.z;const R2=MG6.R*MG6.R,L=mglOn(),RL2=MGL.R*MGL.R,dl=(MG6.R-40)**2,byC=new Map();
    for(const o of scene.children){if(!(o.isGroup||o.isMesh))continue;const p=mg6Sitio(o),d2=(p.x-player.x)**2+(p.z-player.z)**2;let k=null;
      if(L&&d2>R2*0.25&&d2<=RL2&&(!p.r||Math.sqrt(d2)-p.r>MG6.R-40)){const kl='L'+Math.floor(p.x/MGL.S)+','+Math.floor(p.z/MGL.S);const c=mglCenter(kl);if((c[0]-player.x)**2+(c[1]-player.z)**2>dl){if(MG6.cells.has(kl)){if(MGX.off||MG6.claim.has(o)||!mg6Top(o))continue;let i=0;const k0=kl;let kk=kl;while(MG6.cells.has(kk)&&i<MGX.n)kk=k0+'+'+(++i);if(MG6.cells.has(kk))continue;k=kk;MGX.l++;}else k=kl;}}
      if(k===null){if(d2>R2||p.r>120)continue;   /* (v570) lo muy grande, suelto: fundido se dibujaría siempre entero */k=Math.floor(p.x/S)+','+Math.floor(p.z/S);if(MG6.cells.has(k)){if(!MG6.extra||MG6.claim.has(o)||(!MGX.off&&!mg6Top(o)))continue;let i=0,k0=k;const nx=MGX.off?3:MGX.n;while(MG6.cells.has(k)&&i<nx)k=k0+'+'+(++i);if(MG6.cells.has(k))continue;if(i>3)MGX.c++;}}
      let A=byC.get(k);if(!A)byC.set(k,A=[]);A.push(o);}
    MG6.q=[...byC.entries()].sort((a,b)=>mglKeyDist(b[0])-mglKeyDist(a[0]));}
  mglWork(5);};
function mglWork(bud){const t0=performance.now();while(MG6.q.length&&performance.now()-t0<bud){const[k,A]=MG6.q.pop();if(MG6.cells.has(k))continue;const bt=MG6.bad.get(k);if(bt&&performance.now()-bt<60000)continue;
    try{const ok=A.filter(o=>mg6Top(o)&&!MG6.claim.has(o));if(ok.length){const tb=performance.now(),C=mg6Build(k,ok);
        if(C&&k[0]==='L'){C.L=1;MGL.built++;const ms=performance.now()-tb;MGL.ms+=ms;if(ms>MGL.maxMs)MGL.maxMs=ms;if(!MGL.shown){for(const M of C.M)M.visible=false;for(const m of C.pieces)lySet(m,4,false);}}
        else if(!C&&MG6.extra)MG6.bad.set(k,performance.now()-(MG6F.off?0:48000));   /* (v570) no había qué fundir: otra vez en 12 s (al llegar, los grupos van entrando) */
        }}catch(e){op6Err(e);}}}
function mglReport(){let n=0,m=0,p=0;try{for(const C of MG6.cells.values())if(C.L){n++;m+=C.M.length;p+=C.pieces.length;}}catch(e){}
  return 'Fusión lejana: '+(mglOn()?(MGL.off?'escondida':'sí'):'no')+' · '+n+' casillas de '+MGL.S+' m entre '+(typeof MG6!=='undefined'?MG6.R:'?')+' y '+MGL.R+' m · '+p+' piezas en '+m+' mallas · hechas '+MGL.built+', deshechas '+MGL.undone+' · al hacerlas '+(MGL.built?Math.round(MGL.ms/MGL.built):0)+' ms de media, la más lenta '+Math.round(MGL.maxMs)+' ms';}

// informe 25: la cola de casillas iba despacio (al acabar la prueba, 20 casillas en el Ágora): el gancho de 341 va por turnos (378: una
// imagen de cada 3 en el bajo) y cada vez trabaja 5 ms. Mientras la cola tenga más de MGL.qMin grupos por hacer, o durante 15 s tras un
// salto de más de 200 m (llegar a un sitio), aquí se trabaja además en CADA imagen, MGL.bud ms (4). ?cp=0 (o ?nuevo=0) lo apaga.
MGL.qMin=10;MGL.hn=0;
gfHook('382_prisa',function(){try{if(MGL.noHu||typeof state==='undefined'||!state||ui==='start'||ui==='episode')return;let t='alto';try{t=k9Tier();}catch(e){}if(t==='alto')return;
  const now=performance.now();if(MGL.px===undefined||Math.hypot(player.x-MGL.px,player.z-MGL.pz)>200)MGL.rush=now+15000;MGL.px=player.x;MGL.pz=player.z;
  MGL.hurry=MG6.q.length>0&&(MG6.q.length>MGL.qMin||now<MGL.rush)&&mg6Zona();if(MGL.hurry){mglWork(MGL.bud);MGL.hn++;}}catch(e){}});
function mgxReport(){return 'Copias repetidas sueltas (J3): '+(MGX.off?'no':'sí')+' · hasta '+MGX.n+' casillas de más por sitio · extra cercanas '+MGX.c+' · extra lejanas '+MGX.l;}
