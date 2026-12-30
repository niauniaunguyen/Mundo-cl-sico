// ============================================================ TU CUERPO EN TERCERA PERSONA (v550)
// Se construye en el arranque (900t, buildAvatar) con playerLook de 295t. Aquí se rehace si cambia tu aspecto: al cargar una partida,
// al elegir quién eres o al conseguir ropa de lino por cualquier camino.
const TCU={sig:'',t:0};
gfHook('528t_cuerpo',function(dt){if(!state||!AVATAR.walk||ui==='start'||(TCU.t-=dt)>0)return;TCU.t=0.5;let s='';try{s=JSON.stringify(playerLook());}catch(e){return;}if(s===TCU.sig)return;TCU.sig=s;pjAvatar();});
