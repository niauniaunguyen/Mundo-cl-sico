// ═══ L7 · Límite de voces de sonido (v435) ═══
// Como los motores de sonido de los juegos (voces «virtuales»): cuando suenan demasiadas cosas a la vez, las nuevas que no se
// oirían entre las demás no se llegan a crear. Todo el sonido del juego es sintetizado (osciladores y ruido filtrado) y lo
// lanzan unos cuarenta módulos distintos; en lugar de tocarlos uno a uno, se vigila el arranque de cada fuente:
//  · Fuentes de ruido (pasos, cascos, viento corto…): como mucho VOZ.maxB sonando a la vez (24, 16 en el nivel bajo).
//  · Osciladores (pájaros, campanas, voces…): como mucho VOZ.maxO arranques cada cuarto de segundo (48, 32 en el nivel bajo);
//    los que se pasan se descartan. Una ráfaga de pájaros o una multitud saludando ya no ahoga el procesador en un instante.
//  · Los sonidos en bucle (viento, multitud, olas) y lo que el jugador pulsa no se limitan nunca.
// ?vz=0 lo quita.
const VOZ={maxB:24,maxO:48,b:0,o:[],dropB:0,dropO:0,ok:0};
function vozOn(){return !(typeof location!=='undefined'&&/[?&]vz=0/.test(location.search));}
function vozLow(){try{return typeof cb3Low==='function'&&cb3Low();}catch(e){return false;}}
(function(){if(typeof window==='undefined'||!window.AudioBufferSourceNode||!window.OscillatorNode)return;
  const BS=AudioBufferSourceNode.prototype,OS=OscillatorNode.prototype,bs=BS.start,os=OS.start;
  let userT=0;try{addEventListener('pointerdown',()=>{userT=performance.now();},true);tecla('observa',200,'keydown',()=>{userT=performance.now();},true);}catch(e){}
  const user=()=>performance.now()-userT<120;   // lo que suena justo al pulsar o tocar
  BS.start=function(){if(!vozOn()||this.loop||user())return bs.apply(this,arguments);
    const mx=vozLow()?16:VOZ.maxB;if(VOZ.b>=mx){VOZ.dropB++;this._voz0=true;return;}
    VOZ.b++;VOZ.ok++;let done=false;const fin=()=>{if(!done){done=true;VOZ.b--;}};try{this.addEventListener('ended',fin);}catch(e){}
    // por si nunca llega el final (contexto parado): se libera la plaza a los 6 s
    setTimeout(fin,6000);return bs.apply(this,arguments);};
  OS.start=function(){if(!vozOn()||user())return os.apply(this,arguments);const now=performance.now(),L=VOZ.o;while(L.length&&now-L[0]>250)L.shift();
    const mx=vozLow()?32:VOZ.maxO;if(L.length>=mx){VOZ.dropO++;this._voz0=true;return;}L.push(now);VOZ.ok++;return os.apply(this,arguments);};
  // una voz descartada (_voz0) no llegó a arrancar y no se puede parar: stop() no hace nada
  for(const P of[BS,OS]){const st=P.stop;P.stop=function(){if(this._voz0)return;try{return st.apply(this,arguments);}catch(e){}};}})();
function vozReport(){return 'L7 · voces: '+VOZ.ok+' sonaron · '+(VOZ.dropB+VOZ.dropO)+' descartadas por exceso ('+VOZ.dropB+' de ruido, '+VOZ.dropO+' de osciladores)'+(vozOn()?'':' · (quitado con ?vz=0)');}
