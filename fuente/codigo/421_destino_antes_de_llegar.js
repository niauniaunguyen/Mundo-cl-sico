// ============================================================ IDEAS DE JUEGOS (15/12) · N7: EL DESTINO SE PREPARA DETRÁS DE LA PANTALLA DEL VIAJE
// Los juegos con viajes rápidos (Spider-Man de PS5, Horizon, Zelda) aprovechan la pantalla de viaje para cargar el destino: cuando la
// imagen se aparta, todo está listo. Aquí el viaje en barco o por tierra (sail, 016) muestra una pantalla opaca 3,4 s y solo al final
// pone al jugador en el puerto: el destino se compilaba y se fundía después, ya jugando (Egina, informe 28: tirón de 4,7 s).
// Ahora, cuando la pantalla ya es opaca (0,9 s), el jugador se coloca en el puerto de llegada (sin pasar horas, sin aviso de llegada:
// eso lo sigue haciendo la llegada de siempre) y durante los ~2,5 s que quedan la escena de destino se prepara detrás: fusión por
// casillas, figuras, sombras y sombreadores (394 y 420 tienen más tiempo porque no se está jugando). Si es la travesía con el sueño de
// Ulises (Atenas, salvo Egina), no se toca: esa escena usa el mar. ?dv=0 (o ?nuevo=0) lo apaga. Prefijo dav.
const DAV={off:/[?&](dv|nuevo)=0/.test(location.search),n:0,skip:0,err:null};
{const f=sail;sail=function(from,to,land){const r=f.apply(this,arguments);
  try{if(!DAV.off&&ui==='voyage'&&(land||!seaEligible(from,to))){
    const P=PORTS[land&&to==='atenas'?'atenas_n':(land&&PORTS[to+'_n']?to+'_n':to)];
    if(P)setTimeout(()=>{try{if(ui!=='voyage'){DAV.skip++;return;}const v=$('voyage');if(!v||v.hidden||!v.classList.contains('show')){DAV.skip++;return;}
      player.x=P.x;player.z=P.z;player.feet=floorAt(P.x,P.z);player.camY=player.feet+player.eye;player.vy=0;player.yaw=P.yaw;player.pitch=0;
      try{PCL.jump=performance.now()+12000;PCL.jumps++;}catch(e){}DAV.n++;}catch(e){if(!DAV.err)DAV.err=String(e&&e.message||e).slice(0,120);}},900);}}
  catch(e){if(!DAV.err)DAV.err=String(e&&e.message||e).slice(0,120);}
  return r;};}
function davReport(){return 'Destino antes de llegar (N7): '+(DAV.off?'no':'sí')+' · '+DAV.n+' viajes con el destino preparado detrás de la pantalla'+(DAV.skip?' ('+DAV.skip+' no se pudo)':'')+(DAV.err?' · error: '+DAV.err:'');}
