// ============================================================ LAS ESFERAS MORADAS: LOS MISTERIOS, EN LOS TRES MODOS (v596)  ·  ?mis=0 lo apaga
// Antes solo eran moradas las tres esferas órficas (301). Ahora lo son todas las de los cultos de misterio:
//  · Atenas: Eleusis, Samotracia, las mujeres de Dioniso en el monte y los coribantes (549).
//  · Roma: la nave de Isis, la noche de Isis, Mitra, Atis y la Gran Madre, y Baco (549); también la de Deméter en Eleusis, que ya estaba (111).
//  · Tebas: el grano de Osiris, el pilar, la cara del dios y los nombres de las puertas (549t). En Egipto no había iniciaciones para quien
//    quisiera: los secretos eran del templo. El juego lo dice, porque esa diferencia es lo interesante.
// SE ABREN DE NOCHE: de día están apagadas y se puede esperar al lado. En el Diario, «Los misterios» las reúne y, cuando se han soñado tres de
// un modo, dice qué prometían. Lo soñado se apunta también fuera de la partida ('nostos-misterios'), para comparar entre modos.
// Nadie contó lo que pasaba dentro: cada sueño dice hasta dónde llegan las fuentes y dónde se callan.
const MIS_OFF=/[?&]mis=0/.test(location.search),MIS_COL=0x9a5ae0,MIS_DONE=0x6a5a88,MIS_RE=/^(mis_|orf_|r_eleusis$)/;
function misEs(E){return !MIS_OFF&&!!E&&MIS_RE.test(String(E.id));}
function misNoche(){const h=clock.h;return h>=19.5||h<5.5;}
function misDe(m){return EPISODES.filter(E=>E.mode===m&&MIS_RE.test(E.id));}
// el texto ocupa la parte baja de la pantalla: se mira un poco más abajo para que la escena quede encima
function misBaja(E){for(const b of E.beats)for(const k of['cam','cam2']){const c=b[k];if(c)c[4]-=Math.hypot(c[0]-c[3],c[1]-c[4],c[2]-c[5])*0.13;}return E;}
// ---------- EN TODOS LOS SUEÑOS: las lámparas de la escena no alumbraban (380 elige las luces cercanas en un gancho que no corre durante los
// sueños, así que ninguna quedaba elegida), y la lluvia de la ciudad caía dentro del sueño.
if(!MIS_OFF){const f=epiTick;epiTick=function(){const r=f.apply(this,arguments);try{if(typeof lmpTick==='function')lmpTick();}catch(e){}
  if(EPI.cur&&!EPI.cur.origin&&typeof WXS!=='undefined'){WXS.rain=0;WXS.snow=0;if(WXS.rainM)WXS.rainM.visible=false;if(WXS.snowM)WXS.snowM.visible=false;}return r;};}
// ---------- lo soñado, también entre modos
function misTodos(){try{return JSON.parse(localStorage.getItem('nostos-misterios')||'{}')||{};}catch(e){return{};}}
function misApunta(){const T=misTodos();let c=0;for(const E of misDe(MODE))if(epiDone(E)&&!T[E.id]){T[E.id]=MODE;c=1;}if(c)try{localStorage.setItem('nostos-misterios',JSON.stringify(T));}catch(e){}return T;}
const MIS_PROMESA={
 atenas:['Atenas','Te inician.','Una noche ves algo que no se puede contar, y vuelves a casa con menos miedo. No cambias de dioses, de familia ni de trabajo: cambias de esperanza. Casi todos pueden ir, también las mujeres y los esclavos.'],
 roma:['Roma','Te llaman.','Una diosa o un dios que viene de lejos te elige a ti. Se ayuna, se paga, se aprende, y al salir tienes otra familia además de la tuya. Los magistrados miran de reojo: lo que se reúne de noche les da miedo.'],
 tebas:['Tebas','No te inician.','El secreto es del templo y de los muertos. Lo que muere y vuelve no eres tú: es el grano, el sol, el país entero. A ti te toca ayudar, guardar silencio y salir a la calle cuando pasa la barca.']};
function misDiario(){const L=misDe(MODE),T=misApunta(),n=L.filter(epiDone).length;if(!L.length)return'';
  let h='<div class="entry"><span class="label">Los misterios · '+n+' de '+L.length+'</span><h3>Las esferas moradas</h3><p>'+L.map(E=>(epiDone(E)?'✓ ':'')+'<b>'+(epiDone(E)||!/^orf_/.test(E.id)?E.name:'Una esfera de los órficos')+'</b>'+(E.donde&&!epiDone(E)?': '+E.donde:'')).join('<br>')+'</p><p class="sub">Solo se abren de noche.</p>';
  const P=['atenas','roma','tebas'].filter(m=>Object.values(T).filter(v=>v===m).length>=3);
  if(P.length)h+='<p>'+P.map(m=>'<b>'+MIS_PROMESA[m][0]+': '+MIS_PROMESA[m][1].toLowerCase().replace(/\.$/,'')+'.</b> '+MIS_PROMESA[m][2]).join('</p><p>')+'</p>'+(P.length<3?'<p class="sub">Sueña tres misterios en otro modo y aquí podrás comparar qué prometía cada uno.</p>':'<p class="sub">Tres ciudades, tres noches. ¿Cuál de las tres promesas te habría convencido a ti?</p>');
  return h+'</div>';}
if(!MIS_OFF){
 // de día duermen
 {const f=openSphere;openSphere=function(s){const E=s&&s.data;if(!misEs(E)||misNoche()||epiDone(E))return f.apply(this,arguments);
   jmDlg('☾',E.name,'Esfera de los misterios · dormida','<p>La esfera es morada y está casi apagada. Acercas la mano: está fría. Dentro no se mueve nada.</p><p>Los misterios se celebran de noche. Esta solo se abre cuando se va la luz.</p>',
    [['Esperar aquí a que anochezca',()=>{clock.h=20.5;updateSky();save();toast('<span class="label">Se ha hecho de noche</span><br>La esfera vuelve a brillar.');setTimeout(()=>{if(ui==='play')openSphere(s);},900);}],['Volver más tarde',()=>{}]]);};}
 // moradas, y más apagadas de día
 slowTick(function(){if(typeof EPI==='undefined'||!state||ui==='start')return;const nx=misNoche();for(const s of EPI.spheres){const E=s.data;if(!misEs(E))continue;const c=epiDone(E)?MIS_DONE:MIS_COL;if(s.core.material.color.getHex()!==c)s.core.material.color.setHex(c);
   if(!s.pur&&!/^orf_/.test(E.id)){s.pur=1;const t=(o,h)=>{o.material=o.material.clone();o.material.color.setHex(h);};t(s.ring,0xd2a8ff);t(s.inner,0xead6ff);t(s.halo,0xb070ff);const lb=labelSprite(E.name,'Esfera de los misterios');lb.position.copy(s.lb.position);lb.visible=s.lb.visible;s.g.remove(s.lb);s.g.add(lb);s.lb=lb;}
   const v=nx||epiDone(E);if(s.misV!==v){s.misV=v;s.halo.visible=v;s.core.material.opacity=v?0.5:0.2;s.inner.material.opacity=v?0.8:0.3;}}},1500,'548-moradas');
 {const f=epiReward;epiReward=function(E){const pri=misEs(E)&&!epiDone(E),r=f.apply(this,arguments);if(pri){misApunta();const n=misDe(MODE).filter(epiDone).length;if(n===3)setTimeout(()=>{if(ui==='play')jmDlg('☾','Los misterios','lo que prometían','<p>Ya has soñado tres misterios de '+MIS_PROMESA[MODE][0]+'. Empiezan a parecerse.</p><p><b>'+MIS_PROMESA[MODE][1]+'</b> '+MIS_PROMESA[MODE][2]+'</p><p class="sub">Queda en el Diario. En los otros dos modos la promesa es distinta.</p>',[['Seguir',()=>{}]]);},2600);}return r;};}
 {const f=fxJournal;fxJournal=function(){const h=f.apply(this,arguments);if(typeof storyOn==='function'&&storyOn())return h;const m=misDiario();return m?h.replace(/<\/div>$/,'')+m+'</div>':h;};}
}
