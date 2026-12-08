// ============================================================ PRUEBA DE RENDIMIENTO: MECÁNICAS (pedido del 6/12, tras el sexto informe del mini-PC)
// Después de los sitios, la prueba (219) recorre sola las mecánicas que mueven mucho el mundo o cargan cosas nuevas: correr por la
// ciudad, galopar, volar con las alas de Dédalo, subir con Pegaso, remar en mar abierto, bucear, llegar a otros destinos (que se
// construyen al acercarse), bajar al Inframundo, la noche con sus luces y la tormenta. En cada una mide dos cosas: los primeros
// 3 s («entrada»: el tirón de cargar o construir) y luego 7 s seguidos moviéndose. Nada se guarda en la partida mientras dura
// (se tapa save) y al acabar todo vuelve a su sitio: posición, hora, tiempo, caballo, alas, barca. Prefijo rm, objeto RM.
const RM={on:false,iv:null,list:[]};
// mientras se mide no se guarda nada (alas, barca, mar visitado, Inframundo…: son pruebas, no logros)
{const f=save;save=function(){if(RM.on)return;return f.apply(this,arguments);};}
function rmKeys(){try{keys.w=keys.s=keys.a=keys.d=keys.run=keys.jump=keys.down=false;}catch(e){}try{SW.diveHold=false;}catch(e){}}
// moverse solo: hacia delante, esquivando paredes a pie; volando o en barca, en un círculo amplio
function rmMove(mode,run){if(RM.iv){clearInterval(RM.iv);RM.iv=null;}rmKeys();if(!mode)return;keys.w=true;keys.run=!!run;const B={};
  RM.iv=setInterval(()=>{try{if(ui!=='play')return;if(mode==='andar'){if(typeof czSteer==='function')player.yaw=czSteer(player,player.yaw,B);}else player.yaw+=0.05;}catch(e){}},250);}
function rmPlay(){try{closeDialog();}catch(e){}try{const lv=$('lvup');if(lv&&!lv.hidden){const b=lv.querySelector('button');if(b)b.click();}}catch(e){}if(typeof ui!=='undefined'&&ui==='dialog')ui='play';}
// deja todo como estaba antes de cada mecánica
function rmReset(S){rmMove(null);
  try{if(BOAT.on&&BOAT.sea&&typeof swLeaveBoat==='function')swLeaveBoat();}catch(e){}try{BOAT.on=false;BOAT.sea=false;SW.swim=false;SW.depth=0;if(typeof swUnder==='function')swUnder(false);}catch(e){}
  try{if(MOUNT.riding)dismount();if(MOUNT.g&&S.horseAway){MOUNT.g.visible=false;MOUNT.st='away';}}catch(e){}
  try{if(typeof PEGR!=='undefined'){PEGR.on=false;if(PEGR.g)PEGR.g.visible=false;}}catch(e){}try{FLY.on=false;}catch(e){}
  try{wxz().man=S.wx;}catch(e){}clock.h=11;
  const P=player;P.x=S.x;P.z=S.z;P.yaw=S.yaw;P.pitch=0.03;P.vy=0;try{P.feet=floorAt(P.x,P.z);P.camY=P.feet+P.eye;}catch(e){}curZone=null;try{updateSky();}catch(e){}rmPlay();}
function rmDests(){const I=typeof ISLANDS!=='undefined'?ISLANDS:[],out=[],nrm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
  const re=MODE==='roma'?[/pompe/,/ostia/,/alejandr/,/cartag/]:[/esparta/,/corint/,/delfos/,/creta|cnos|knos/];
  for(const r of re){const d=I.find(q=>r.test(nrm(q.id))||r.test(nrm(q.name)));if(d&&!out.includes(d))out.push(d);}
  for(const d of I){if(out.length>=4)break;if(!out.includes(d)&&d.id)out.push(d);}return out.slice(0,4);}
// en la barca amarrada aún se está en el puerto: se pasa al primer tramo de mar abierto, lejos de la costa
function rmSea(){if(SW.seg)return;const D=swD(),id=D&&Object.keys(D.segs)[0];if(!id)return;swEnterSeg(id,0,0,true);player.feet=swSeaY()+0.4;player.camY=player.feet+player.eye;SW.h=0;}
// las mecánicas: [nombre, preparar (devuelve una nota si no se puede), cómo moverse, correr]
function rmList(){const L=[],ro=MODE==='roma';
  L.push(['Corriendo por la ciudad',async()=>{},'andar',true]);
  L.push(['A caballo, al galope',async()=>{if(!MOUNT.g)return 'no hay caballo en este modo';MOUNT.g.visible=true;MOUNT.g.position.set(player.x,player.feet,player.z);mountHorse();},'andar',true]);
  L.push(['Volando con las alas de Dédalo (60 m)',async()=>{FLY.on=true;player.feet=terrainH(player.x,player.z)+60;player.vy=0;player.grounded=false;player.pitch=-0.18;},'circulo',true]);
  L.push(['A lomos de Pegaso (250 m)',async()=>{if(!PEGR.g){const Q=(typeof crbHas==='function'&&crbHas('pegaso'))?crbQuad({g:scene},'pegaso',1.0):null;PEGR.g=Q?Q.g:herSimple({g:scene},'#f0f0ee',1.2,1.1).g;PEGR.Q=Q;}
    PEGR.on=true;FLY.on=true;PEGR.g.visible=true;player.feet=terrainH(player.x,player.z)+250;player.vy=0;player.grounded=false;player.pitch=-0.3;},'circulo',true]);
  L.push(['Remando en mar abierto',async()=>{if(typeof swBoard!=='function'||!SW.bg)return 'no hay barca de mar abierto';const P=PORTS[swz().at]||PORTS.atenas;if(P){player.x=P.x;player.z=P.z;}swBoard();await rndWait(1500);if(!BOAT.on)return 'no se pudo subir a la barca';rmSea();},'circulo',true]);
  L.push(['Buceando',async()=>{if(typeof swBoard!=='function'||!SW.bg)return 'no hay barca de mar abierto';const P=PORTS[swz().at]||PORTS.atenas;if(P){player.x=P.x;player.z=P.z;}swBoard();await rndWait(1500);if(!BOAT.on)return 'no se pudo subir a la barca';
    rmSea();SW.swim=true;SW.depth=0;SW.air=30;SW.diveHold=true;},'circulo',false]);
  for(const d of rmDests())L.push(['Llegada a '+(d.name||d.id),async()=>{if(!czGoDest(d.id))return 'no se encontró el destino';},'andar',false,d.id]);
  L.push(['El Inframundo',async()=>{if(typeof buildInf!=='function')return 'no hay Inframundo';buildInf();player.x=INF.X;player.z=INF.Z+150;player.yaw=0;player.feet=INF.Y;player.camY=player.feet+player.eye;player.vy=0;player.pitch=0.05;curZone=null;},'andar',false]);
  L.push([ro?'De noche en el Foro (lámparas y antorchas)':'De noche en el Ágora (lámparas y antorchas)',async()=>{clock.h=22;updateSky();},'andar',false]);
  L.push(['Tormenta',async()=>{wxz().man='tormenta';},'andar',false]);
  return L;}
RM.maxS=90;
function rmStopBtn(on){let b=RM.btn;if(!on){if(b)b.remove();RM.btn=null;return;}if(b)return;b=RM.btn=document.createElement('button');b.textContent='Terminar ya con lo medido';
  b.style.cssText='position:fixed;right:16px;bottom:16px;z-index:10000;background:#5a2a1a;color:#f3e6c8;font:15px Georgia,serif;padding:10px 16px;border-radius:8px;border:1px solid #b8955a;cursor:pointer';
  b.onclick=()=>{RM.stop=true;b.textContent='Terminando…';b.disabled=true;if(RM.stopRes)RM.stopRes();};document.body.appendChild(b);}
async function rmRun(){RM.list=[];const P=player,S={x:P.x,z:P.z,yaw:P.yaw,wx:(()=>{try{return wxz().man;}catch(e){return 'auto';}})(),horseAway:!!(MOUNT.g&&!MOUNT.g.visible),h:clock.h};
  // se sale siempre desde el primer sitio de la prueba (el Ágora o el Foro)
  try{const st=rndStations()[0];if(st){rndGo(st,[18,18]);S.x=P.x;S.z=P.z;S.yaw=P.yaw;}}catch(e){}
  RM.on=true;const L=rmList();
  // 8/12 (informe con ?nuevo=0 parado en la mecánica 18): cada mecánica tiene 90 s como mucho (si no, se apunta «se atascó» y se
  // sigue), y el botón «Terminar ya» da el informe con lo medido hasta ese momento
  RM.stop=false;rmStopBtn(true);
  try{for(let i=0;i<L.length&&!RM.stop;i++){const[n,prep,mode,run]=L[i];RND.errAt='mecánica: '+n;rndBanner('Prueba de rendimiento · mecánicas '+(i+1)+' de '+L.length+': '+n+'<br>No toques nada.');
      const one=async()=>{rmReset(S);await rndWait(1500);const pg0=(renderer.info.programs||[]).length;const cl0=RND.ctxLost||0;let note=null;try{note=await prep();}catch(e){note='error: '+String(e&&e.message||e).slice(0,120);}
        if(note)return {mec:n,nota:note};rmPlay();rmMove(mode,run);
        const e=await rndMeasure(3000);await rndWait(1000);const r=await rndMeasure(7000);
        r.mec=n;if((RND.ctxLost||0)>cl0)r.nota='la tarjeta gráfica se reinició (contexto perdido)';r.programasNuevos=(renderer.info.programs||[]).length-pg0;r.entradaPeorMs=e.msPeor;r.entradaFps=e.fps;try{r.y=Math.round(player.feet);}catch(x){}return r;};
      const t0=performance.now();let tm=null;const r=await Promise.race([one(),new Promise(res=>{tm=setTimeout(()=>res({mec:n,nota:'se atascó (más de '+RM.maxS+' s): se pasa a la siguiente'}),RM.maxS*1000);}),new Promise(res=>{RM.stopRes=()=>res({mec:n,nota:'prueba terminada a mano aquí'});})]);
      clearTimeout(tm);RM.stopRes=null;r.segundos=Math.round((performance.now()-t0)/1000);RM.list.push(r);if(!r.nota||r.fps!==undefined)await rndShot('Mecánica: '+n,420);}}
  catch(e){RM.list.push({mec:'(error)',nota:String(e&&e.message||e)});}
  finally{rmStopBtn(false);rmReset(S);clock.h=S.h;try{updateSky();}catch(e){}RM.on=false;}
  RND.mec=RM.list;}
// se mete al final de la prueba, justo antes del informe
{const f=rndReport;rndReport=async function(sys){try{RND.on=true;await rmRun();}catch(e){RND.mec=[{mec:'(error)',nota:String(e&&e.message||e)}];}finally{RND.on=false;rndBanner('');}return f.apply(this,arguments);};}
