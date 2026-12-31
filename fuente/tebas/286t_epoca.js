// ============================================================ LA ÉPOCA: CALENDARIO EGIPCIO, CIELO DE TEBAS, TIEMPO Y CARTEL
// El año civil egipcio tiene 365 días: tres estaciones de cuatro meses de 30 días (ajet, la inundación; peret, la salida de los campos;
// shemu, la cosecha) y cinco días más al final. No tiene bisiestos y se desliza un día cada cuatro años; hacia el 1250 a.C. casi coincide
// con el año solar: el 1.er día de ajet cae hacia finales de junio, cuando empieza a subir el río (en 1321-1318 a.C. coincidió con la
// salida de Sirio). Los años se cuentan por el reinado, y en el Imperio Nuevo cambian el día de la subida al trono: Ramsés II, el 27 del
// tercer mes de shemu.
// En el juego un mes son SEASON_DAYS días. «mo» es el mes natural (0 = enero), que mueve el sol (207); la partida empieza en julio, con el río subiendo.
const TEB_EST=[{id:'ver',e:'ajet',ev:'(ajet)',em:' mes de ajet',n:'la inundación',t:'El Nilo sale de su cauce y cubre los campos. Quien los trabaja tiene ahora tiempo para las obras del rey y para las fiestas.',fol:'#f4e6b0',ter:'#ecc88e'},
 {id:'pri',e:'peret',ev:'(peret)',em:' mes de peret',n:'la siembra',t:'El río se retira y deja la tierra negra y mojada. Hay que sembrar antes de que se seque.',fol:'#ffffff',ter:'#dcc59c'},
 {id:'oto',e:'shemu',ev:'(shemu)',em:' mes de shemu',n:'la cosecha',t:'El grano está maduro. Con la siega llegan también los escribas a medir los campos y a cobrar el impuesto.',fol:'#f0d080',ter:'#f0ca8a'}];
const TEB_ORD=['primer','segundo','tercer','cuarto'];
TEB_I.lat=25.7;
calNow=function(d){d=d||(state&&state.day)||1;const m=6+Math.floor((d-1)/SEASON_DAYS),mo=m%12,c=(mo+6)%12,s=TEB_EST[Math.floor(c/4)];   // c: mes civil, 0 = 1.º de ajet
  return{mo,mes:TEB_ORD[c%4]+' mes de '+s.n+' '+s.ev,season:s,year:30+Math.floor((m-5)/12)};};
todayEvent=function(){return null;};
hourLabel=function(){const h=clock.h,n=h<SOL.rise-1.2?'noche cerrada':h<SOL.rise+0.4?'amanecer':h<11?'mañana':h<13.5?'mediodía':h<SOL.set-1.2?'tarde':h<SOL.set+0.6?'atardecer':'noche';
  return 'día '+((state&&state.day)||1)+' · '+n+' · ~'+Math.floor(h)+' h';};
regionName=function(){return 'Tebas';};
hudTitleTick=function(){if(!state)return;const c=calNow(),k=c.season.e+c.year;if(k===hudKey)return;hudKey=k;
  const p=c.season.n;$('hudTitle').textContent='Tebas · '+p+' del año '+c.year+' de Ramsés II';applySeason(c.season);hudPeek(7);};
seasonTick=function(){hudTitleTick();const nw=performance.now();if(nw-seasonT<1000||!state)return;seasonT=nw;const c=calNow();if(!state.horas)state.horas={s:c.season.e};
  if(state.horas.s!==c.season.e){state.horas.s=c.season.e;save();toast('<span class="label">Empieza '+c.season.n+' '+c.season.ev+'</span><br>'+c.season.t);}};
// ---- el tiempo: en Tebas casi nunca llueve (hay años enteros sin una gota). Sol, calor, el viento del norte y alguna bruma del río en invierno
wxPick=function(){const mo=calNow().mo,h=clock.h,W=mo>=10||mo<=1?{sol:8,nubes:1,viento:2,niebla:1}:mo>=2&&mo<=4?{sol:6,viento:3,calor:1.5}:{sol:5,calor:5,viento:2};
  if(!(h>=4&&h<=8))delete W.niebla;let t=0;for(const k in W)t+=W[k];let r=Math.random()*t;for(const k in W){r-=W[k];if(r<=0)return k;}return 'sol';};
{const T={lluvia:'¡Llueve! En Tebas pasan años sin que caiga una gota. La gente sale a la puerta a mirar el cielo: aquí el agua viene del río, no de las nubes.',tormenta:'Truena sobre la montaña. Es el dios Seth, el del desierto y las tormentas. Un aguacero así baja por los valles secos con mucha fuerza.',
  niebla:'Bruma sobre el Nilo. En los meses fríos, al amanecer, el río se cubre de vapor y no se ve la otra orilla hasta que sube el sol.',
  viento:'Sopla el viento del norte. Es el mejor regalo de Egipto: refresca las casas y empuja las velas río arriba. En las oraciones, los muertos piden «respirar la brisa suave del norte».',
  calor:'Un calor que tiembla sobre los campos. La gente trabaja al amanecer y a la caída de la tarde; al mediodía se busca la sombra de una palmera o del patio. Bebe agua.',
  nieve:'',nubes:'Unas nubes altas y finas. No traerán agua.',sol:'Cielo limpio, como casi siempre.'};for(const k in T)WX_TXT[k]=[T[k],T[k]];}
// ---- el cartel de arriba y los primeros pasos (los de Atenas no valen aquí; los propios llegan con la fase 3)
STEPS_ATENAS.length=0;
{const f=updateStats;updateStats=function(){f.apply(this,arguments);$('sObols').hidden=true;   // en este Egipto no hay monedas: se cambia una cosa por otra
  $('objective').innerHTML='<b>Tebas</b><br><span class="sub">'+'Lecciones: '+state.lessons.length+' de '+Object.keys(LESSONS).length+' · Estelas: '+state.places.length+' de '+PLACES.length+'.'+'</span>';};}
// el plano: aquí no hay todavía mapa del mundo al que pasar
setMed=function(){MED.on=false;drawMap();};{const b=$('mapMed');if(b)b.hidden=true;}
pjDlg=function(done){if(done)done();};pjInit=function(){};

// la leyenda del plano: sin esferas mientras no las haya
{const f=drawMap;drawMap=function(){f.apply(this,arguments);if(MED.on||EPI.spheres.length)return;const c=$('mapc'),x=c.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle='#17110d';x.fillRect(10,c.height-76,250,23);x.restore();};}
// funciones vacías de 000z cuyo resultado se escribe en pantalla o se recorre: que den texto o lista vacíos y no «undefined»
discOf=()=>[];rivalTaunt=memGreet=fastosHTML=festsHTML=guideHTML=qualHTML=rfHTML=storyJournal=fxJournal=horseName=fGrade=v2Greet=()=>'';
// la exposición de partida en cada cambio de luz (en Atenas y Roma la pone 231, que aquí no va): sin esto, 503 la multiplicaba sobre sí misma y las noches se quemaban
{const f=updateSky,C=new THREE.Color();updateSky=function(){const r=f.apply(this,arguments);if(!scene.fog)return r;const e=SUNDIR.y,low=Math.max(0,1-Math.abs(e-0.08)/0.22),n=clamp((-e+0.02)/0.15,0,1);
  renderer.toneMappingExposure=1-0.07*clamp((e-0.4)/0.4,0,1)+0.1*low;if(low>0.01)scene.fog.color.lerp(C.set('#e9b27a'),0.35*low);if(n>0.01)scene.fog.color.lerp(C.set('#2a3550'),0.25*n);return r;};}
// Los peñascos escaneados (206) son de granito oscuro: en las laderas de Tebas, de caliza dorada, parecían manchas negras.
if(typeof rkRebuild==='function'){const f=rkRebuild;rkRebuild=function(){if(RK.tpl&&!RK.teb){RK.teb=1;for(const k in RK.tpl){const m=RK.tpl[k].m;m.color.setRGB(2.5,2.05,1.45);m.emissive.set('#8a6c42');m.emissiveIntensity=0.55;m.needsUpdate=true;}}return f.apply(this,arguments);};}
