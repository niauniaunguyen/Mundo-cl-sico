// ============================================================ EL HILO GRANDE (03/01) · medida 2: un gran objetivo por modo · los tres modos
// El cordel (530) dice QUÉ hacer; esto dice PARA QUÉ. Llega una carta (o una noticia) y con ella un asunto que obliga a recorrer el mundo por tramos.
// Cada modo se juega con su verbo, y en los tres el final es el mismo objeto: una piedra o un bronce con tu nombre. Lo que cambia es por qué está ahí.
//   Atenas  «Qué le digo a mi ciudad»: escuchar voces sobre la paz del Rey y convencer con ellas a tres enviados.
//   Roma    «La tabla que ardió»: rehacer el bronce de tu ciudad con favores; si no le debes nada a nadie, nadie responde por ti.
//   Tebas   «Que alguien lo diga»: que tu nombre quede escrito. Solo se puede grabar lo que de verdad has hecho en la partida.
// No se cierra ninguna zona que ya estuviera abierta: cada tramo abre la siguiente pagándote el viaje y poniendo allí a alguien que te espera.
// Datos de cada modo: 553b (Atenas y Roma) y 553t (Tebas). GHI_M[modo]={t, da, carta(), pide, paso(), ops(n), regs(), fin(), sitio(), dib, pie(), epi(k)}.
// Partida: state.ghi = {on, f:fase, …lo propio de cada modo}. Prefijo ghi; ?hilo=0 (o ?nuevo=0) lo quita.
const GHI_OFF=/[?&](hilo|nuevo)=0/.test(location.search);
const GHI={err:null,o:null,k:'',pT:0,p:null},GHI_M={};
function ghiErr(w,e){if(!GHI.err){GHI.err=w+': '+String(e&&e.stack||e).slice(0,300);console.warn('hilo',w,e);}}
function ghiz(){let z=state.ghi;if(!z||typeof z!=='object'||Array.isArray(z))z=state.ghi={};if(typeof z.f!=='number'||!isFinite(z.f))z.f=0;for(const k of['v','d','c'])if(!z[k]||typeof z[k]!=='object'||Array.isArray(z[k]))z[k]={};return z;}
function ghiPuede(){return !GHI_OFF&&!!state&&!!GHI_M[MODE]&&!(typeof storyOn==='function'&&storyOn())&&!(typeof rtmClase==='function'&&rtmClase());}
const ghiQuien=id=>NPCS.find(n=>n.id===id),ghiOb=id=>npcObjs.find(o=>o.data.id===id&&!o.hidden);
const ghiDlg=(n,t,h,o)=>jmDlg(n.glyph,n.name,t,h,o),ghiY=t=>t.replace(/, ([^,]*)$/,' y $1');
const ghiReg=id=>{const o=npcObjs.find(q=>q.data.id===id);return o?regionOf(o.x):null;},ghiAqui=()=>regionOf(player.x);
function ghiNomReg(r){const I=ISLANDS.find(q=>q.id===r);return I?I.name:MODE==='roma'?'Roma':MODE==='tebas'?'Tebas':'Atenas';}
function ghiGuarda(){GHI.pT=0;X4_&&(X4.mcT=0);save();try{updateStats();}catch(e){}}
const X4_=typeof X4!=='undefined';
// ¿ya toca? La carta no llega en el primer minuto: antes hay que haber dado algún paso por la ciudad
function ghiToca(){const z=ghiz();return !z.on&&((state.lessons||[]).length>=2||(typeof corN==='function'&&corN()>=1));}
// un paso: {t título, s qué hacer, q a quién | p [x,z]}. Si está en otra región, la luz va al muelle o a la puerta de salida
function ghiPaso(){const now=performance.now();if(GHI.p!==null&&now-GHI.pT<900&&GHI.ps===state)return GHI.p;GHI.pT=now;GHI.ps=state;let r=null;
  try{const M=GHI_M[MODE],z=ghiz();if(ghiPuede()){if(!z.on){if(ghiToca()&&ghiOb(M.da))r={t:M.llega,s:'Habla con '+ghiQuien(M.da).name,q:M.da};}else if(!z.fin)r=M.paso();}
    if(r){r=Object.assign({},r);const o=r.q&&npcObjs.find(q=>q.data.id===r.q);if(r.q){const n=ghiQuien(r.q);r.who=n.name;}let p=o?[o.x,o.z]:r.p||null;
      if(p){const a=ghiAqui(),b=regionOf(p[0]);if(a!==b){r.lejos=b;const P=MODE==='tebas'?(typeof VJ_PU!=='undefined'?(Object.values(VJ_PU).find(v=>v.I.id===(a==='atenas'?'tebas_eg':a))||{}).at:null):(typeof PORTS!=='undefined'?PORTS[a==='atenas'&&(ISLANDS.find(q=>q.id===b)||{}).land?'atenas_n':a]:null);p=P?(Array.isArray(P)?P.slice(0,2):[P.x,P.z]):null;r.s='Viaja a '+ghiNomReg(b)+'. '+r.s;}}
      if(p&&isFinite(p[0])&&(r.q||r.lejos||Math.hypot(p[0]-player.x,p[1]-player.z)>9)){/* ya delante de la piedra, la luz estorba para leer */r.x=p[0];r.z=p[1];}}}catch(e){ghiErr('paso',e);r=null;}
  return GHI.p=r;}
// ---------- la carta
function ghiCarta(){const M=GHI_M[MODE],z=ghiz(),n=ghiQuien(M.da);const nu=!z.on;if(nu){z.on=1;z.f=1;z.dia=state.day||1;ghiGuarda();try{nlog('hilo','carta');}catch(e){}}
  ghiDlg(n,M.t,M.carta()+(nu?'<p class="sub">'+M.pide+'</p>':''),[['Seguir',closeDialog]]);}
// ---------- la piedra: tu nombre, en el mundo
function ghiLienzo(){const M=GHI_M[MODE],c=document.createElement('canvas');c.width=M.ancho||420;c.height=560;const x=c.getContext('2d');x.textAlign='center';M.dib(x,c.width,560);return c;}
const ghiFoto=()=>'<p style="text-align:center;margin:0 0 8px"><img alt="'+GHI_M[MODE].alt+'" src="'+ghiLienzo().toDataURL('image/jpeg',0.9)+'" style="max-height:44vh;max-width:100%;border-radius:4px"></p>';
function ghiNombre(){const p=typeof pjz==='function'&&pjz();return p&&p.name||'Nadie';}
function ghiMundo(){const z=ghiPuede()&&ghiz(),M=GHI_M[MODE],hay=!!(z&&z.f>=M.pone);let k='';if(hay){const P=M.sitio();if(P&&Math.hypot(player.x-P[0],player.z-P[1])<900)k=P.map(v=>Math.round(v*10)).join()+ghiNombre()+(z.sello||'')+(state.jero?state.jero.g:'');}
  if(k===GHI.k)return;if(GHI.o){const i=EGX_OBJS.indexOf(GHI.o);if(i>=0)EGX_OBJS.splice(i,1);if(GHI.o.lb)scene.remove(GHI.o.lb);scene.remove(GHI.g);GHI.g.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(o.material.map){o.material.map.dispose();o.material.dispose();}}});GHI.o=GHI.g=null;}GHI.k=k;if(!k)return;
  const[x,zz,a]=M.sitio(),y=floorAt(x,zz),g=new THREE.Group(),w=(M.ancho||420)/560*1.9;g.position.set(x,y,zz);g.rotation.y=a||0;const t=new THREE.CanvasTexture(ghiLienzo());t.anisotropy=4;
  const b=new THREE.Mesh(new THREE.BoxGeometry(w+0.12,2.05,0.2),new THREE.MeshLambertMaterial({color:M.piedra}));b.position.y=1.15;b.castShadow=true;g.add(b);const q=new THREE.Mesh(new THREE.BoxGeometry(w+0.5,0.3,0.55),b.material);q.position.y=0.1;g.add(q);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,1.9),new THREE.MeshLambertMaterial({map:t,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:0.18}));m.position.set(0,1.16,0.108);g.add(m);g.traverse(o=>{o.userData.noMerge=1;o.userData.noInst=1;o.userData.noCol=1;});scene.add(g);GHI.g=g;
  GHI.o=egxObj(x+Math.sin(a||0)*1.2,zz+Math.cos(a||0)*1.2,undefined,ghiLee,M.obj,'leer tu nombre',3);}
function ghiLee(){const M=GHI_M[MODE],z=ghiz(),nu=!z.fin;if(nu){z.fin=1;qAdd('kl',2,M.t);qAdd('so',2);ghiGuarda();try{sfxLyre(294,[0,5,7,12,17,19],0.07,0.16);}catch(e){}try{nlog('hilo','fin');}catch(e){}}
  jmDlg(M.gl,M.obj,nu?M.t+' · final':'Tu nombre',ghiFoto()+M.lee(nu),[['Seguir',()=>nu?jmDlg(M.gl,M.t,'Lo que queda',M.fin()+'<p class="sub">Puedes seguir jugando. '+ghiQuien(M.da).name+' ya puede hablarte del regreso.</p>',[['Seguir',closeDialog]]):closeDialog()]]);}
// ---------- el diario: dónde estás y qué falta
function ghiDiario(){if(!ghiPuede())return'';const M=GHI_M[MODE],z=ghiz();if(!z.on&&!ghiToca())return'';const p=ghiPaso();
  return '<div class="entry"><span class="label">El hilo principal'+(z.on?' · '+(z.fin?'terminado':'tramo '+Math.min(M.nf,z.f)+' de '+M.nf):'')+'</span><h3>'+(z.on?M.t:M.llega)+'</h3>'+(z.on?'<p>'+M.resumen+'</p>'+M.lista():'')+(p?'<p><b>Ahora:</b> '+p.t+'. <span class="sub">'+p.s+'.</span></p>':'')+'</div>';}
if(!GHI_OFF){
 egxAct=(f=>function(o){return o&&o.act===ghiLee?ghiLee():f.apply(this,arguments);})(egxAct);
 {const f=fxOpts;fxOpts=function(n,add){f.apply(this,arguments);try{if(!n||!ghiPuede())return;const M=GHI_M[MODE],z=ghiz();if(n.id===M.da&&(!z.on?ghiToca():true))add(z.on?M.otra:M.llega,'quiz',ghiCarta);if(z.on)for(const o of M.ops(n)||[])add(o[0],'quiz',o[1]);}catch(e){ghiErr('opciones',e);}};}
 // un solo paso arriba: si hay hilo, manda el hilo. Con el cordel, dentro de él; sin él (partidas viejas), igual que los cabos
 const libre=()=>{try{if(typeof x4Tracked==='function'&&typeof X4!=='undefined'&&x4Tracked())return false;}catch(e){}try{if(typeof miStep==='function'&&miStep())return false;if(MODE==='tebas'&&(TVJ.ruta||VJ.on||typeof cabSg==='function'&&cabSg()))return false;const q=hz().q;if(q==='on'||q==='caught')return false;}catch(e){}return true;};
 const mio=()=>ghiPuede()&&libre()?ghiPaso():null;
 if(typeof corSig==='function'){const f=corSig;corSig=function(){const r=f.apply(this,arguments);if(r&&r.k==='regreso')return r;const p=ghiPuede()?ghiPaso():null;return p?{k:'hilo',t:p.t,s:p.s,x:p.x,z:p.z,who:p.lejos?null:p.who}:r;};}
 {const f=updateStats;updateStats=function(){const r=f.apply(this,arguments);try{if(state&&!(typeof corOn==='function'&&corOn())){const p=mio();if(p)$('objective').innerHTML='<b>'+p.t+'</b><br><span class="sub">'+p.s+'</span>';}}catch(e){ghiErr('arriba',e);}return r;};}
 {const f=guideTarget;guideTarget=function(){try{if(state&&!(typeof corOn==='function'&&corOn())){const p=mio();if(p)return isFinite(p.x)?{x:p.x,z:p.z}:null;}}catch(e){}return f.apply(this,arguments);};}
 if(X4_&&X4.extra)X4.extra.push(()=>{const p=ghiPuede()&&ghiPaso();return p?{id:'ghi',k:'El hilo principal',t:p.t,s:p.s.replace(/<[^>]+>/g,''),at:isFinite(p.x)?()=>({x:p.x,z:p.z}):null}:null;});
 // el viaje del tramo, pagado (en Tebas, 553t)
 if(typeof fareOf==='function'){const f=fareOf;fareOf=function(a,b){const r=f.apply(this,arguments);try{if(r>0&&ghiPuede()&&ghiz().on&&!ghiz().fin&&GHI_M[MODE].regs().includes(b))return 0;}catch(e){}return r;};}
 {const f=fxJournal;fxJournal=function(){const h=f.apply(this,arguments);let m='';try{m=ghiDiario();}catch(e){ghiErr('diario',e);}return m?h.replace(/<div class="entry">/,()=>m+'<div class="entry">'):h;};}
 if(typeof fxNostosOk==='function'){const f=fxNostosOk;fxNostosOk=function(){return f.apply(this,arguments)||(!!state&&!!(state.ghi&&state.ghi.fin));};}
 if(typeof fxEpi==='function'&&MODE!=='tebas'){const f=fxEpi;fxEpi=function(k){let t=f.apply(this,arguments);try{if(state.ghi&&state.ghi.fin)t+=' '+GHI_M[MODE].epi(k);}catch(e){ghiErr('final',e);}return t;};}
 slowTick(function(){if(!state||ui==='start')return;try{ghiMundo();}catch(e){ghiErr('piedra',e);GHI.k='x';}
  if(ui==='play'&&ghiPuede()&&ghiToca()&&!ghiz().av){const n=ghiQuien(GHI_M[MODE].da);ghiz().av=1;save();try{MSG.lastIn=performance.now();}catch(e){}toast('<span class="label">'+GHI_M[MODE].llega+'</span><br>Te la guarda '+n.name+'. '+(n.where||'')+'.');try{updateStats();}catch(e){}}},1500,'553-hilo');
}
