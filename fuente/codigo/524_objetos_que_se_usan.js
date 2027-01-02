// ============================================================ OBJETOS QUE SE USAN (v546; tanda 1 de los objetos)  ·  ?uso=0 lo apaga
// Antes: la casilla útil brillaba en la barra y muchos objetos solo daban un mensaje. Ahora el SITIO donde sirve cada objeto se ve en el mundo.
//  · Señal de luz: un haz del color del objeto, con su dibujo, donde se puede usar. Si no lo tienes, sale tenue y dice cuál es. Ajustes: todas/las mías/ninguna.
//  · Una sola tecla: junto a la señal, R usa el objeto que toca aunque no sea el elegido. Si acabas de elegir otro a mano (4 s), manda el tuyo.
//  · Lejos de su sitio, R con un objeto que solo sirve en un lugar enciende la columna dorada (092) sobre el más cercano.
//  · Efectos: el objeto sale en la mano y hace un gesto; gotas, chispas, notas y polvo; sonido propio; y algo que se queda (el altar arde hasta mañana).
//  · Los que no hacían nada: el sombrero y la capa se ponen y se ven; el cayado y la siringa traen el rebaño; el resto actúa en su sitio.
// Las acciones de los barrios y del Inframundo son las de 298 (ouExtras): aquí solo se lanzan con R. Tebas tiene los suyos en tebas/527t_objetos.js, con este motor copiado (modulos.txt).
// Partida: state.uso={d:{id:día}, k:{uso:veces}, cop:{lugar:1}, w:{petaso,capa}}. Prueba: usoReport(), usoDo().
const USO={on:!/[?&]uso=0/.test(location.search),L:[],P:[],cur:null,hold:null,holdT:0,ge:null,geT:0,selT:-1e9,alt:{},herd:0,hits:[],fx:[],w:{},err:null,quiet:false};
const usoErr=(w,e)=>{if(!USO.err)console.warn('uso',w,e);USO.err=w+': '+String(e&&e.message||e).slice(0,120);};
try{USO.quiet=matchMedia('(prefers-reduced-motion:reduce)').matches;}catch(e){}
function usz(){const z=state.uso&&typeof state.uso==='object'?state.uso:(state.uso={});z.d=z.d||{};z.k=z.k||{};z.cop=z.cop||{};z.w=z.w||{};return z;}
const usoHoy=id=>usz().d[id]===(state.day||1),usoYa=id=>{usz().d[id]=state.day||1;};
const usoIt=k=>HB_ITEMS.find(i=>i.k===k),usoHas=k=>{const i=usoIt(k);return !!(i&&i.has());};
function usoLuz(){return rtmLee('nostos-luces','si');}   // si | mias | no
// color de la señal, para qué sirve (zurrón) y gesto
const USO_T={
 antorcha:['#ffb04a','Alumbra, enciende los altares con leña y ahuyenta a los ladrones de noche.','eleva'],
 tablilla:['#f0e2b0','Copia las inscripciones de estelas y monumentos.','agita'],
 bolsa:['#f0c860','Compra comida en los puestos del barrio, antorchas y cosas de viaje.','agita'],
 odre:['#6fc8f0','Se llena en fuentes y ríos. Beber quita el calor y la sed del camino.','vierte'],
 strigil:['#e0b070','En la palestra o las termas, una vez al día. Gasta aceite.','agita'],
 aceite:['#e0b070','Para el estrígilo; y enciende una lucerna si no quedan antorchas.','vierte'],
 amuleto:['#c8a4ff','En altares y encrucijadas: una ofrenda al día te protege.','eleva'],
 petaso:['#ffe08a','Póntelo (R): con sol te cansas la mitad.','eleva'],
 capa:['#b8c8e0','Póntela (R): la lluvia casi no te frena.','eleva'],
 baston:['#c8a070','Cuesta arriba vas más deprisa. R: golpeas el suelo y el rebaño viene.','golpea'],
 siringa:['#a8e89a','Calma a los perros y atrae al rebaño. En el monte, de noche, la oyen las ninfas.','eleva'],
 lira:['#ffb8d8','Toca en la plaza: la gente se para y deja monedas, una vez al día.','eleva'],
 tesera:['#e8dcc0','Fuera de tu ciudad, enséñala en los barrios: comida y techo.','eleva'],
 obolo:['#dfe6ee','Para pagar a Caronte, en el Inframundo.','eleva'],
 rama:['#ffd84a','Para la puerta de la ciudad de Dite, en el Inframundo.','eleva'],
 tortas:['#f0b860','Para Cerbero; o te comes una y recuperas el aliento.','eleva'],
 pinakion:['#d8a860','En el klērōtḗrion del Ágora: sorteo de jurados.','agita'],
 diploma:['#e8dcc0','Ante el carretero de la puerta: viajas gratis por tierra.','eleva'],
 anillo:['#ff9a7a','Sella acuerdos y cartas en las escenas de los barrios.','golpea'],
 exvoto:['#9fe8b8','En el santuario del dios médico.','eleva'],
 honda:['#c8b8a0','Lanza una piedra a donde miras.','golpea'],
 espino:['#c8a4ff','','eleva']};
const usoCol=k=>(USO_T[k]||['#f0c860'])[0];

// ---------------------------------------------------------------- las señales: haz, halo e icono (seis como mucho, reutilizadas)
function usoTexHaz(){if(USO.tH)return USO.tH;const c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d'),im=x.createImageData(64,256);
  for(let j=0;j<256;j++)for(let i=0;i<64;i++){const u=Math.abs(i-31.5)/31.5,v=j/255,a=Math.pow(Math.max(0,1-u),2.2)*Math.pow(v,1.6)*(v>0.94?(1-v)/0.06:1),p=(j*64+i)*4;im.data[p]=im.data[p+1]=im.data[p+2]=255;im.data[p+3]=a*255;}
  x.putImageData(im,0,0);return USO.tH=new THREE.CanvasTexture(c);}
const USO_IC={};
function usoTexIc(k,own){const key=k+(own?1:0);if(USO_IC[key])return USO_IC[key];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),t=new THREE.CanvasTexture(c),col=usoCol(k);USO_IC[key]=t;
  const base=()=>{x.clearRect(0,0,128,128);x.globalAlpha=own?0.92:0.6;x.beginPath();x.arc(64,64,54,0,7);x.fillStyle='#1c130c';x.fill();x.lineWidth=6;x.strokeStyle=col;if(!own)x.setLineDash([12,9]);x.stroke();x.setLineDash([]);x.globalAlpha=1;};base();
  const im=new Image();im.onload=()=>{base();x.globalAlpha=own?1:0.7;x.drawImage(im,28,28,72,72);t.needsUpdate=true;};
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="'+col+'" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+hbIcon(k)+'</svg>');return t;}
function usoLuzNueva(){const g=new THREE.Group(),A={transparent:true,depthWrite:false,fog:false,opacity:0};
  const hz=new THREE.Mesh(USO.gH||(USO.gH=new THREE.PlaneGeometry(1,1).translate(0,0.5,0)),new THREE.MeshBasicMaterial(Object.assign({map:usoTexHaz(),blending:THREE.AdditiveBlending,side:THREE.DoubleSide},A)));
  const ha=new THREE.Sprite(new THREE.SpriteMaterial(Object.assign({map:TORCH_TEX,blending:THREE.AdditiveBlending},A))),ic=new THREE.Sprite(new THREE.SpriteMaterial(Object.assign({},A)));
  g.add(hz,ha,ic);g.traverse(o=>{Object.assign(o.userData,{noMerge:1,noInst:1,noCol:1,noSeal:1,noCull:1});o.renderOrder=4;});g.visible=false;scene.add(g);return{g,hz,ha,ic,p:null,a:0};}
function usoLuces(dt,t){const modo=usoLuz(),ver=USO.on&&modo!=='no'&&ui==='play'&&!document.body.classList.contains('photo')&&usoLibre();
  for(const S of USO.P){const p=S.p;let q=0;if(p&&ver&&!p.fin&&(p.own||modo==='si')){const d=Math.hypot(p.x-player.x,p.z-player.z);q=clamp((p.v-d)/8,0,1)*(p.own?1:0.42)*(p===USO.cur?1.25:1)*clamp((d-0.4)/1.2,0.25,1);}
    S.a+=(q-S.a)*Math.min(1,dt*5);if(S.a<0.02){S.g.visible=false;if(p&&p.fin)S.p=null;continue;}
    if(!p)continue;S.g.visible=true;const y=p.y!==undefined?p.y:floorAt(p.x,p.z);S.g.position.set(p.x,y,p.z);const cx=camera.position.x-p.x,cz=camera.position.z-p.z,d=Math.hypot(cx,cz),pu=USO.quiet?1:0.86+0.14*Math.sin(t*2.4+p.x);
    S.hz.rotation.y=Math.atan2(cx,cz);const h=3.2+Math.min(7,d*0.16);S.hz.scale.set(0.9+Math.min(1.1,d*0.022),h,1);S.hz.material.opacity=0.62*S.a*pu;S.ha.scale.set(1.5,0.9,1);S.ha.position.y=0.25;S.ha.material.opacity=0.55*S.a*pu;
    const s=clamp(d*0.055,0.42,1.5);S.ic.scale.set(s,s,1);S.ic.position.y=(p.h||1.9)+s*0.3+(USO.quiet?0:Math.sin(t*1.8+p.z)*0.07);S.ic.material.opacity=Math.min(1,S.a*1.15)*(d<1.5?0.55:1);
    for(const m of[S.hz,S.ha])m.material.color.set(p.c);}}
function usoPon(L){const pool=USO.P,max=typeof GX7G!=='undefined'&&GX7G.lite?4:6;while(pool.length<max)pool.push(usoLuzNueva());const keep=L.slice(0,max);
  for(const S of pool)if(S.p){const n=keep.find(p=>p.id===S.p.id);if(n){S.p=n;n.puesto=1;const tx=usoTexIc(n.k,n.own);if(S.ic.material.map!==tx){S.ic.material.map=tx;S.ic.material.needsUpdate=true;}}else S.p.fin=1;}
  for(const p of keep)if(!p.puesto){const S=pool.find(s=>!s.p||(s.p.fin&&s.a<0.05));if(!S)continue;S.p=p;S.a=0;p.puesto=1;S.ic.material.map=usoTexIc(p.k,p.own);S.ic.material.needsUpdate=true;}}

// ---------------------------------------------------------------- partículas propias: gotas, notas, chispas (sprites reutilizados)
function usoTexN(k){USO.tN=USO.tN||{};if(USO.tN[k])return USO.tN[k];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.strokeStyle='#fff';
  if(k==='nota'){x.beginPath();x.ellipse(23,48,11,8,-0.4,0,7);x.fill();x.lineWidth=5;x.beginPath();x.moveTo(32,46);x.lineTo(32,10);x.quadraticCurveTo(48,16,46,32);x.stroke();}
  else if(k==='gota'){x.beginPath();x.moveTo(32,6);x.quadraticCurveTo(52,36,32,56);x.quadraticCurveTo(12,36,32,6);x.fill();}
  else if(k==='flor'){for(let i=0;i<5;i++){x.beginPath();x.arc(32+Math.cos(i*1.257)*15,32+Math.sin(i*1.257)*15,11,0,7);x.fill();}x.fillStyle='#c98a20';x.beginPath();x.arc(32,32,8,0,7);x.fill();}
  else{const g=x.createRadialGradient(32,32,0,32,32,30);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(0.25,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);}
  return USO.tN[k]=new THREE.CanvasTexture(c);}
function usoP(tex,x,y,z,o){let P=USO.fx.find(p=>!p.on);if(!P){if(USO.fx.length>=64)return;const s=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false}));s.userData.noCull=1;s.renderOrder=5;scene.add(s);P={s};USO.fx.push(P);}
  Object.assign(P,{on:true,t:-(o.d||0),life:o.life||1,vx:o.vx||0,vy:o.vy||0,vz:o.vz||0,g:o.g||0,sz:o.s||0.2,sw:o.sw||0,x,y,z});const m=P.s.material;m.map=usoTexN(tex);m.blending=o.add?THREE.AdditiveBlending:THREE.NormalBlending;m.color.set(o.c||'#fff');m.needsUpdate=true;P.s.visible=false;}
function usoFxTick(dt){for(const P of USO.fx){if(!P.on)continue;P.t+=dt;if(P.t<0)continue;const k=P.t/P.life;if(k>=1){P.on=false;P.s.visible=false;continue;}P.vy-=P.g*dt;P.x+=P.vx*dt;P.y+=P.vy*dt;P.z+=P.vz*dt;
    P.s.visible=true;P.s.position.set(P.x+(P.sw?Math.sin(P.t*5+P.z)*P.sw:0),P.y,P.z);P.s.scale.setScalar(P.sz*(k<0.15?k/0.15:1));P.s.material.opacity=k>0.6?(1-k)/0.4:1;}}
const usoMano=()=>{const a=player.yaw;return[player.x-Math.sin(a)*0.7+Math.cos(a)*0.25,player.feet+1.25,player.z-Math.cos(a)*0.7-Math.sin(a)*0.25];};
function usoFx(k,x,y,z,n){const r=Math.random,cir=(m,f)=>{for(let i=0;i<m;i++){const a=r()*TAU;f(Math.cos(a),Math.sin(a),i);}};
  if(k==='agua'){cir(n||14,(c,s,i)=>usoP('gota',x,y,z,{c:'#bfe8ff',vx:c*(0.5+r()*0.9),vz:s*(0.5+r()*0.9),vy:1.6+r()*1.6,g:8,life:0.75,s:0.11+r()*0.07,d:i*0.03}));}
  else if(k==='fuego'){cir(n||18,(c,s,i)=>usoP('luz',x+c*0.15,y,z+s*0.15,{c:i%3?'#ffb040':'#ffe9a0',add:1,vx:c*0.5,vz:s*0.5,vy:1+r()*2.2,g:-0.6,life:0.8+r()*0.6,s:0.1+r()*0.12,d:r()*0.25}));}
  else if(k==='notas'){cir(n||9,(c,s,i)=>usoP('nota',x+c*0.3,y,z+s*0.3,{c:['#ffe2a0','#ffc0dc','#c0f0b8'][i%3],vx:c*0.35,vz:s*0.35,vy:0.7+r()*0.4,life:2,s:0.2+r()*0.08,sw:0.12,d:i*0.24}));}
  else if(k==='flores'){cir(n||12,(c,s,i)=>usoP('flor',x+c*0.2,y+0.5,z+s*0.2,{c:['#ffffff','#f6b0c4','#e8c8ff','#ffe9a0'][i%4],vx:c*0.5,vz:s*0.5,vy:0.8+r()*0.6,g:1.6,life:1.5,s:0.13,sw:0.06,d:i*0.04}));}
  else if(k==='oro'){cir(n||14,(c,s,i)=>usoP('luz',x+c*0.25,y+r()*0.4,z+s*0.25,{c:'#ffe28a',add:1,vx:c*0.3,vz:s*0.3,vy:0.5+r()*0.7,life:1.2,s:0.09+r()*0.08,d:i*0.03}));}
  else if(k==='polvo'){cir(n||10,(c,s)=>pfx(x,y+0.08,z,{col:'#b09a78',vx:c*1.6,vz:s*1.6,vy:0.35,g:0.2,life:0.7,s:0.3,a:0.5}));}}

// ---------------------------------------------------------------- en la mano: modelos que faltaban y el gesto
function usoModelo(k){const g=new THREE.Group(),L=lam,B=(w,h,d,c,x,y,z,rz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),L(c));m.position.set(x,y,z);m.rotation.z=rz||0;g.add(m);return m;},C=(r0,r1,h,c,x,y,z,rx,rz)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,h,12),L(c));m.position.set(x,y,z);m.rotation.set(rx||0,0,rz||0);g.add(m);return m;},E=(r,c,x,y,z,sy)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),L(c));m.position.set(x,y,z);if(sy)m.scale.y=sy;g.add(m);return m;},T=(r,t,c,x,y,z,arc)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,8,20,arc||TAU),L(c));m.position.set(x,y,z);g.add(m);return m;};
  if(k==='antorcha'){C(0.02,0.014,0.5,'#6a4a2c',0,0,0);C(0.034,0.026,0.13,'#3a2a1c',0,0.27,0);const f=new THREE.Sprite(new THREE.SpriteMaterial({map:TORCH_TEX,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));f.position.y=0.42;f.scale.set(0.3,0.45,1);g.add(f);}
  else if(k==='petaso'){C(0.2,0.21,0.012,'#b89060',0,0,0);E(0.095,'#b89060',0,0.01,0,0.8);}
  else if(k==='capa'){B(0.24,0.1,0.18,'#7a5236',0,0,0);B(0.23,0.05,0.17,'#8c6242',0,0.07,0);}
  else if(k==='baston'){C(0.015,0.018,1.3,'#7a5832',0,-0.1,0);const t=T(0.075,0.014,'#7a5832',0.075,0.55,0,Math.PI*1.25);t.rotation.z=-0.2;}
  else if(k==='siringa'){for(let i=0;i<7;i++){const h=0.2-i*0.018;C(0.011,0.011,h,i%2?'#d8b878':'#c8a462',i*0.023-0.07,-h/2+0.08,0);}B(0.17,0.018,0.03,'#7a4a2a',0,0.02,0);B(0.17,0.012,0.03,'#7a4a2a',0,-0.02,0);}
  else if(k==='aceite'){E(0.05,'#c8763c',0,0,0);C(0.012,0.018,0.04,'#c8763c',0,0.06,0);C(0.032,0.032,0.008,'#2a1810',0,0.082,0);B(0.102,0.012,0.012,'#2a1810',0,0,0.044);}
  else if(k==='tesera'){B(0.09,0.05,0.01,'#efe4c8',-0.02,0,0);B(0.03,0.02,0.01,'#efe4c8',0.035,0.012,0);for(let i=0;i<3;i++)B(0.05,0.004,0.002,'#5a4a34',-0.025,0.013-i*0.012,0.006);}
  else if(k==='obolo'){const c=C(0.03,0.03,0.006,'#d8dde2',0,0,0,Math.PI/2);T(0.026,0.003,'#a8b0b8',0,0,0.004);}
  else if(k==='rama'){for(let i=0;i<6;i++){C(0.006,0.007,0.09,'#d8a020',i*0.018-0.05,i*0.06-0.12,0,0,-0.35);for(const s of[-1,1]){const h=E(0.02,'#ffd84a',i*0.018-0.05+s*0.03,i*0.06-0.1,0,0.5);h.rotation.z=s*0.6;h.scale.x=1.5;}}}
  else if(k==='tortas'){C(0.07,0.075,0.028,'#d89a48',0,0,0);C(0.055,0.065,0.012,'#f0c060',0,0.02,0);C(0.068,0.073,0.026,'#c98a3c',0.02,-0.028,0.01);}
  else if(k==='pinakion'){B(0.16,0.034,0.004,'#b8863c',0,0,0);for(let i=0;i<7;i++)B(0.006,0.016,0.002,'#5a3a18',i*0.017-0.04,0,0.003);}
  else if(k==='diploma'){for(const s of[-1,1]){const m=B(0.13,0.17,0.006,'#c08a40',s*0.068,0,0);m.rotation.y=s*0.3;}for(let i=0;i<5;i++)B(0.09,0.004,0.002,'#5a3a18',-0.068,0.05-i*0.022,0.012);C(0.016,0.016,0.01,'#8a2a1a',0.07,-0.05,0.02,Math.PI/2);}
  else if(k==='anillo'){T(0.022,0.005,'#e0b040',0,0,0);const s=E(0.011,'#a83020',0,0.026,0);s.scale.z=0.6;}
  else if(k==='exvoto'){B(0.08,0.1,0.02,'#c8784a',0,0,0);for(let i=0;i<4;i++)C(0.008,0.009,0.06,'#c8784a',i*0.021-0.032,0.075,0);C(0.009,0.01,0.045,'#c8784a',0.05,0.02,0,0,-0.7);}
  else if(k==='lira'){E(0.1,'#8a5a30',0,-0.08,0).scale.set(1,0.85,0.45);for(const s of[-1,1]){const a=C(0.01,0.014,0.27,'#d8b070',s*0.095,0.1,0,0,s*0.14);a.position.x=s*0.1;}C(0.009,0.009,0.27,'#d8b070',0,0.22,0,0,Math.PI/2);for(let i=0;i<7;i++)C(0.0015,0.0015,0.28,'#f4ead0',i*0.018-0.054,0.07,0.045);}
  else if(k==='honda'){for(const s of[-1,1])C(0.004,0.004,0.4,'#c8b088',s*0.05,0.02,0,0,s*0.24);const m=E(0.045,'#7a4a2a',0,-0.18,0,0.6);E(0.028,'#9a9488',0,-0.16,0);}
  else if(k==='caduceo'){C(0.011,0.013,0.62,'#d8a838',0,0,0);for(let i=0;i<2;i++)T(0.045,0.008,'#e8c050',0,0.2+i*0.09,0);for(const s of[-1,1])B(0.09,0.035,0.006,'#f4ecd8',s*0.06,0.12,0,s*0.4);}
  else return null;
  g.traverse(o=>{if(o.isMesh){o.castShadow=false;o.renderOrder=2;}});return g;}
{const f=heldModel;heldModel=function(k){const m=f.apply(this,arguments);if(m||k==='pico')return m;const key='uso|'+k;return HELD.models[key]||(HELD.models[key]=usoModelo(k));};}
{const f=heldWant;heldWant=function(){if(USO.holdT>0&&USO.hold&&(ui==='play'||ui==='dialog'))return USO.hold;const k=f.apply(this,arguments);return k&&USO.on&&usz().w[k]?null:k;};}   // lo que llevas puesto no va en la mano
{const f=heldUpdate;heldUpdate=function(dt){f.apply(this,arguments);if(USO.holdT>0)USO.holdT-=dt||0;const g=HELD.g;if(!g||!USO.ge)return;USO.geT+=dt||0;const k=USO.geT/1.1;if(k>=1){USO.ge=null;return;}
  const s=Math.sin(Math.PI*k),ge=USO.ge,ag=Math.sin(k*Math.PI*6)*(1-k),go=ge==='golpea'?(k<0.35?k/0.35:Math.max(0,1-(k-0.35)*4)):0;
  const body=AVATAR.view3&&(MOUNT.riding?AVATAR.rider:AVATAR.walk),arm=body&&body.visible!==false&&body.userData.arms&&body.userData.arms[typeof TORCH!=='undefined'&&TORCH.on?1:0];
  if(arm){arm.rotation.x=-0.6-(ge==='eleva'?1.5*s:ge==='vierte'?0.7*s:ge==='golpea'?1.1*go:0.5*s+ag*0.25);body.updateMatrixWorld(true);_hv.set(0,-0.58,0.08);arm.localToWorld(_hv);g.position.copy(_hv);}
  else g.position.y+=ge==='eleva'?0.16*s:ge==='golpea'?0.2*go-(k>0.35&&k<0.6?0.1:0):0.07*s;
  if(ge==='vierte')g.rotateZ(1.9*s);else if(ge==='agita')g.rotateZ(ag*0.45);else if(ge==='golpea')g.rotateX(-0.6*go);};}
// el modelo con huesos que sustituye a la figura de cerca (186): los objetos seguían al brazo de la figura vieja, ya oculta, y flotaban
function usoHuesos(){const w=AVATAR.walk;if(!w||!AVATAR.view3||MOUNT.riding||!w.visible)return null;const h=w.userData.npbHold;if(!h||h.visible)return null;const root=w.children.find(c=>c!==h&&c.name==='Scene');if(!root||!root.visible)return null;
  if(USO.hR!==root){USO.hR=root;const B=USO.hB={};root.traverse(o=>{if(o.isBone&&!B[o.name])B[o.name]=o;});USO.hQ=null;}return USO.hB.handR&&USO.hB.upperarmR?USO.hB:null;}
const _uq=new THREE.Quaternion(),_up=new THREE.Quaternion(),_ua=new THREE.Vector3();
function usoGira(b,a){_ua.set(Math.cos(player.yaw),0,-Math.sin(player.yaw));_uq.setFromAxisAngle(_ua,a);b.parent.getWorldQuaternion(_up);b.quaternion.premultiply(_up.clone().invert().multiply(_uq).multiply(_up));b.updateMatrixWorld(true);}
function usoDedos(B,n){B['forearm'+n].getWorldPosition(_ua);B['hand'+n].getWorldPosition(_hv);_ua.subVectors(_hv,_ua).normalize();_hv.addScaledVector(_ua,0.09);}   // el hueso es la muñeca: la palma queda más allá
function usoBrazo(){const B=usoHuesos();if(!B)return;const tor=TORCH.g&&TORCH.g.visible,ob=HELD.g;const lado=tor?'L':'R',Q=USO.hQ=[];
  const sube=(n,a,f)=>{const u=B['upperarm'+n],fo=B['forearm'+n];if(!u||!fo)return;Q.push([u,u.quaternion.clone()],[fo,fo.quaternion.clone()]);usoGira(u,a);usoGira(fo,f);};
  if(tor){sube('R',0.55,0.75);usoDedos(B,'R');TORCH.g.position.set(_hv.x,_hv.y+0.1,_hv.z);TORCH.light.position.set(_hv.x,_hv.y+0.55,_hv.z);}
  if(ob){let e=0;if(USO.ge){const k=Math.min(1,USO.geT/1.1),s=Math.sin(Math.PI*k);e=USO.ge==='golpea'?(k<0.35?k/0.35:Math.max(0,1-(k-0.35)*4)):USO.ge==='eleva'?s*0.9:s*0.35;}sube(lado,0.4+e*0.9,0.6+e*0.5);usoDedos(B,lado);ob.position.copy(_hv);if(ob.userData.hand)ob.userData.hand.visible=false;}
  const W=AVATAR.walk.userData.usoW;if(W&&B.head){const w=AVATAR.walk;for(const k of['petaso','capa'])if(W[k].parent!==w)w.add(W[k]);B.head.getWorldPosition(_hv);w.worldToLocal(_hv);W.petaso.position.set(_hv.x,_hv.y+0.12,_hv.z);W.capa.position.set(_hv.x*0.6,_hv.y-0.02,_hv.z*0.6);W.capa.scale.set(1.26,0.95,1.16);}}
{const f=npbAnim;npbAnim=function(){if(USO.hQ){for(const[b,q]of USO.hQ)b.quaternion.copy(q);USO.hQ=null;}const r=f.apply(this,arguments);try{usoBrazo();}catch(e){usoErr('brazo',e);}return r;};}
{const f=updateTorch;updateTorch=function(){const r=f.apply(this,arguments);try{if(usoHuesos()&&(HELD.g||TORCH.on)){if(USO.hQ){for(const[b,q]of USO.hQ)b.quaternion.copy(q);USO.hQ=null;}usoBrazo();}}catch(e){usoErr('brazo',e);}return r;};}
function usoGesto(k){USO.hold=k;USO.holdT=2.4;USO.ge=(USO_T[k]||[0,0,'eleva'])[2];USO.geT=0;}

// ---------------------------------------------------------------- prendas que se ven puestas (en tercera persona)
function usoPrendas(){const w=AVATAR.walk;if(!w)return;const z=usz().w;
  if(!w.userData.usoW){const W=w.userData.usoW={};
    const h=new THREE.Group(),f=lam('#b89060'),br=new THREE.Mesh(new THREE.CylinderGeometry(0.235,0.25,0.016,20),f),cp=new THREE.Mesh(new THREE.SphereGeometry(0.115,16,8,0,TAU,0,Math.PI/2),f);cp.scale.y=0.8;h.add(br,cp);w.add(h);W.petaso=h;
    const ro=RO(),pr=ro?[[0.1,0],[0.21,-0.08],[0.3,-0.35],[0.36,-0.72],[0.4,-0.98]]:[[0.1,0],[0.22,-0.09],[0.29,-0.35],[0.34,-0.78]],c=new THREE.Mesh(new THREE.LatheGeometry(pr.map(p=>new THREE.Vector2(p[0],p[1])),20,ro?0:Math.PI*0.62,ro?TAU:Math.PI*1.2),new THREE.MeshLambertMaterial({color:ro?'#6e4a30':'#a8482e',side:THREE.DoubleSide}));c.scale.z=0.82;w.add(c);W.capa=c;
    for(const m of[h,c])m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.userData.noMerge=1;}});}
  const W=w.userData.usoW;if(!W.y){let top=0;w.updateMatrixWorld(true);const b=new THREE.Box3(),v=[];for(const m of[W.petaso,W.capa]){v.push(m.parent);w.remove(m);}b.setFromObject(w);top=(b.max.y-w.position.y)/(w.scale.y||1);v.forEach((p,i)=>w.add(i?W.capa:W.petaso));if(!(top>1.3&&top<2.3))top=1.76;W.y=top;W.petaso.position.set(0,top-0.085,0);W.capa.position.set(0,top-0.29,0);}
  W.petaso.visible=!!(z.petaso&&hbz().got.petaso);W.capa.visible=!!(z.capa&&hbz().got.capa);}
function usoViste(k){const z=usz().w,ro=RO();z[k]=z[k]?0:1;save();try{usoPrendas();}catch(e){usoErr('prendas',e);}usoGesto(k);USO.holdT=0.9;try{sfxRustle();}catch(e){}
  if(!z[k]){toast(k==='petaso'?'Te quitas el sombrero.':'Te quitas la capa y la guardas.');return;}
  if(k==='petaso'){WXS.heatE=Math.max(0,WXS.heatE-1);toast('<span class="label">'+usoIt(k).n()+'</span><br>Te lo calas: el ala ancha te da sombra y con sol te cansas la mitad.');}
  else toast('<span class="label">'+usoIt(k).n()+'</span><br>'+(ro?'Te la echas por la cabeza: lana gruesa, cerrada por delante y con capucha.':'La abrochas en el hombro derecho: así queda libre el brazo.')+' La lluvia ya casi no te frena.');usoCuenta(k);}

// ---------------------------------------------------------------- los altares con leña preparada: se encienden con la antorcha y arden hasta el día siguiente
function usoAltares(){if(!USO.aL||USO.aM!==MODE){USO.aM=MODE;USO.aL=[];for(const p of PLACES){if(p.x>8000||USO.aL.length>=8||p.id==='ro_vesta'||!/^(Templo|Santuario|Altar|Ara |Hefesteion|Partenón)/.test(p.name||''))continue;if(USO.aL.some(q=>Math.hypot(q.x-p.x,q.z-p.z)<55))continue;USO.aL.push({id:p.id,n:p.name,x:p.x,z:p.z});}}
  for(const a of USO.aL)if(!a.g&&!a.no&&Math.hypot(a.x-player.x,a.z-player.z)<130){const p=findFree(a.x+4,a.z+4,1.4);if(!p||Math.hypot(p[0]-a.x,p[1]-a.z)>40){a.no=1;continue;}usoAltar(a,p[0],p[1]);}}
function usoAltar(a,x,z){const y=floorAt(x,z),g=new THREE.Group();box(1.3,0.16,1.05,lam('#c9beaa'),0,0.08,0,g);box(0.98,0.7,0.74,lam('#e0d6c4'),0,0.5,0,g);box(1.14,0.11,0.9,lam('#d2c7b2'),0,0.9,0,g);for(const s of[-1,1])box(0.12,0.09,0.86,lam('#d2c7b2'),s*0.5,0.99,0,g);
  for(let i=0;i<4;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.045,0.62,7),lam(i%2?'#7a5a38':'#5e432a'));l.rotation.set(i<2?Math.PI/2:0,0,i<2?0:Math.PI/2);l.position.set(i<2?(i?0.13:-0.13):0,i<2?0.99:1.07,i<2?0:(i===2?0.13:-0.13));g.add(l);}
  const m=new THREE.Mesh(esrFunde(g),esrMat());m.castShadow=m.receiveShadow=true;m.position.set(x,y,z);m.userData.noMerge=m.userData.noInst=m.userData.noCol=1;scene.add(m);addBox(x,z,1.3,1.05,0);
  const f=new THREE.Sprite(new THREE.SpriteMaterial({map:TORCH_TEX,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));f.position.set(x,y+1.45,z);f.visible=false;f.userData.noCull=1;scene.add(f);const h=f.clone();h.material=f.material.clone();h.material.opacity=0.35;h.scale.set(3.4,3,1);h.position.y=y+1.2;h.userData.noCull=1;scene.add(h);Object.assign(a,{g:m,f,h,ax:x,az:z,y});}
function usoFuegos(dt,t){if(!USO.aL)return;for(const a of USO.aL){if(!a.g)continue;const on=usoHoy('alt:'+a.id)&&Math.abs(a.ax-player.x)<260&&Math.abs(a.az-player.z)<260;a.f.visible=a.h.visible=on;if(!on)continue;const k=1+Math.sin(t*10+a.ax)*0.08+Math.sin(t*23)*0.05;a.f.scale.set(0.85*k,1.25*k,1);a.h.material.opacity=(0.18+0.3*(1-DAYF))*k;
    a.s=(a.s||0)-dt;if(a.s<0&&Math.hypot(a.ax-player.x,a.az-player.z)<45){a.s=0.45;pfx(a.ax,a.y+1.9,a.az,{col:'#8a857c',vx:0.25,vy:0.8,vz:(Math.random()-0.5)*0.2,life:2.4,s:0.35,grow:2.6,a:0.28});if(Math.random()<0.5)usoP('luz',a.ax,a.y+1.3,a.az,{c:'#ffb040',add:1,vx:(Math.random()-0.5)*0.5,vy:1.3,vz:(Math.random()-0.5)*0.5,life:1.2,s:0.06});}}}
function usoEnciende(a){const u=uxz();if(!TORCH.on&&u.burn<=0&&u.antor<=0){toast('No te quedan antorchas. Se compran con la bolsa (casilla 3).');return false;}
  if(!TORCH.on){if(u.burn<=0){u.antor--;u.burn=3;}u.burn=Math.max(0,u.burn-0.15);}usoYa('alt:'+a.id);usoFx('fuego',a.ax,a.y+1.15,a.az,26);usoSopla();
  const n=USO.aL.filter(q=>usoHoy('alt:'+q.id)).length,N=USO.aL.length,ro=RO();qAdd('eu',1);
  toast('<span class="label">Enciendes el altar</span><br>'+(n===1?'Los altares están fuera, delante del templo: dentro vive la estatua del dios. Echas unos granos de incienso y el humo sube.':'La leña prende enseguida.')+' <span class="sub">Hoy arden '+n+' de '+N+'.</span>');
  if(n===N&&N>2){try{momento('done','Todos los altares arden',ro?'Roma huele a incienso':'Atenas huele a incienso');sfxLyre(392,[0,4,7,12],0.055,0.14);}catch(e){}qAdd('eu',2);state.obols+=3;updateStats();}return true;}
function usoSopla(){try{if(!aOK()||!AUD.noise)return;const c=AUD.ctx,t=c.currentTime,s=c.createBufferSource(),f=c.createBiquadFilter(),e=c.createGain();s.buffer=AUD.noise;f.type='bandpass';f.Q.value=0.8;f.frequency.setValueAtTime(260,t);f.frequency.exponentialRampToValueAtTime(1500,t+0.25);f.frequency.exponentialRampToValueAtTime(320,t+0.9);e.gain.setValueAtTime(0.0001,t);e.gain.exponentialRampToValueAtTime(0.16,t+0.16);e.gain.exponentialRampToValueAtTime(0.0001,t+1);s.connect(f);f.connect(e);e.connect(AUD.master||c.destination);s.start(t);s.stop(t+1.05);}catch(e){}}

// ---------------------------------------------------------------- dónde se puede usar cada cosa ahora mismo
const usoAlto=y=>y===undefined||Math.abs(y-player.feet)<6;
function usoLibre(){try{if(MOUNT.riding||FLY.on||BOAT.on)return false;if(typeof ACX!=='undefined'&&ACX.act)return false;if(typeof legIn==='function'&&legIn())return false;}catch(e){}return true;}
const USO_KW=[[/óbolo/,'obolo'],[/torta/,'tortas'],[/espino|laminilla/,'amuleto'],[/pétaso/,'petaso'],[/lira/,'lira'],[/rama/,'rama'],[/honda/,'honda'],[/Comprar/,'bolsa'],[/odre/,'odre'],[/fiador|Sellar/,'anillo'],[/testigo/,'pinakion'],[/tésera/,'tesera']];
let USO_VB=null;function usoVB(n){if(!USO_VB){USO_VB={};try{for(const c in VB_SC)for(const s of VB_SC[c])USO_VB[s[2]]=s[5][1];}catch(e){}}return USO_VB[n]||n;}
function usoFuentes(){if(USO.fL&&USO.fM===MODE+PLACES.length+GB8.spouts.length)return USO.fL;USO.fM=MODE+PLACES.length+GB8.spouts.length;const L=[];const add=(x,z)=>{if(!L.some(q=>Math.hypot(q[0]-x,q[1]-z)<7))L.push([x,z]);};
  for(const s of GB8.spouts)add(s.x,s.z);try{for(const p of needFountains())add(p.x,p.z);}catch(e){}for(const p of PLACES)if(/^(La )?(Fuente|fuente|Krene|Lacus)/.test(p.name||''))add(p.x,p.z);return USO.fL=L;}
function usoMira(){const L=[],px=player.x,pz=player.z,d2=(x,z)=>Math.hypot(x-px,z-pz),h=hbz(),z=usz(),ro=RO();
  // v: a qué distancia se ve la luz · r: a qué distancia se usa · u: qué dice el botón
  const add=(id,k,x,zz,o)=>{const d=d2(x,zz);if(d>o.v||!usoAlto(o.y))return;const own=o.own!==undefined?o.own:usoHas(k);if(!own&&d>Math.min(o.v,20))return;L.push(Object.assign({id,k,x,z:zz,d,own,c:usoCol(k)},o));};
  usoAltares();for(const a of USO.aL||[])if(a.g&&!usoHoy('alt:'+a.id))add('alt:'+a.id,'antorcha',a.ax,a.az,{v:55,r:2.6,h:2.3,u:'Encender el altar',f:()=>usoEnciende(a),own:true});
  if((h.odre||0)<3)for(const[x,zz]of usoFuentes())add('ag:'+(x|0)+(zz|0),'odre',x,zz,{v:45,r:4.2,u:'Llenar el odre',f:usoLlena});
  if(h.str!==(state.day||1))for(const[x,zz]of(HB_GYM(),HB_GYMP||[]))add('gy:'+(x|0),'strigil',x,zz,{v:45,r:9,u:hbCnt('aceite')>0?'Aceite y estrígilo':'Te falta aceite',f:()=>{const n=hbCnt('aceite');hbStrigil();if(n<=0)return false;usoFx('oro',...usoMano());try{sfxRustle();}catch(e){}}});
  if(uxz().prot!==(state.day||1)){for(const o of EGX_OBJS)if(typeof o.act==='string'&&/^(sp:(compitum|hecate)|amb:(compitum|hekataion))/.test(o.act))add('of:'+(o.x|0)+(o.z|0),'amuleto',o.x,o.z,{v:32,r:3.2,y:o.y,u:'Dejar unas flores',f:()=>usoOfrenda(o)});}
  try{if(objAsclep()){const I=islandOf(px),p=I?PLACES.filter(q=>/ascl/i.test(q.id+q.name)&&d2(q.x,q.z)<400).sort((a,b)=>d2(a.x,a.z)-d2(b.x,b.z))[0]:PLACES.find(q=>q.id==='ro_isla');if(p)add('ex',"exvoto",p.x,p.z,{v:70,r:9,u:'Dejar el exvoto',f:()=>{usoFx('oro',...usoMano());objExvoto();}});}}catch(e){}
  if(USO.herd<=0){let b=null;for(const F of FAUNA){if(F.sp!=='goat'&&F.sp!=='sheep')continue;const g=F.A.g.position,d=d2(g.x,g.z);if(d<30&&(!b||d<b.d)&&Math.abs(g.y-player.feet)<14)b={d,g};}
    if(b){const k=usoHas('siringa')?'siringa':usoHas('baston')?'baston':'siringa';add('re',k,b.g.x,b.g.z,{v:30,r:20,h:1.4,g:b.g,u:k==='baston'?'Llamar al rebaño con el cayado':'Tocar para el rebaño',f:()=>usoRebano(k)});}}
  for(const o of EGX_OBJS){if(d2(o.x,o.z)>30||!usoAlto(o.y))continue;
    if(o.act==='cy:klero'){if(!ro&&(cyz().jur!==(state.day||1)))add('kl','pinakion',o.x,o.z,{v:30,r:3.4,u:'Meter tu pinákion',f:()=>{sfxTok();usoFx('oro',o.x,floorAt(o.x,o.z)+1.4,o.z,8);egxAct(o);}});continue;}
    if(o.act==='hd:caronte'||o.act==='hd:cerbero'){const c=o.act==='hd:caronte';if(hdz().st===(c?1:2))add(o.act,c?'obolo':'tortas',o.x,o.z,{v:30,r:5,y:o.y,u:c?'Pagar al barquero':'Echarle una torta',f:()=>{sfxCoins();egxAct(o);}});continue;}
    if(typeof o.act!=='function')continue;const nm=usoVB(o.data.name),X=ouExtras(nm);for(const[q,fn]of X){const w=USO_KW.find(w=>w[0].test(q)),id='ou:'+nm+(w?w[1]:'');if(!w||!String(q).startsWith('★ ')||typeof fn==='string'||usoHoy(id))continue;
      add(id,w[1],o.x,o.z,{v:28,r:3.6,y:o.y,h:2.2,u:q.slice(2),own:true,f:()=>{const t=String(fn);usoYa(id);usoFx(w[1]==='lira'?'notas':w[1]==='odre'?'agua':'oro',...usoMano());try{w[1]==='anillo'?sfxTok():w[1]==='lira'?0:sfxCoins();}catch(e){}toast(t);}});break;}}
  if(ro&&usoHas('diploma'))for(const c of captains)if(c.mode==='tierra')add('di:'+(c.x|0),'diploma',c.x,c.z,{v:26,r:4,u:'Enseñar el diploma',f:()=>{sfxTok();focus=c;interact();}});
  if(!z.d.lira||z.d.lira!==(state.day||1)){const p=usoPlaza();if(p&&usoHas('lira')&&clock.h>8&&clock.h<20)add('li','lira',p[0],p[1],{v:50,r:4,u:'Tocar para la gente',f:()=>{usoYa('lira');usoToca('lira');}});}
  if(usoHas('tablilla'))for(const s of signObjs)if(s.data.text&&!z.cop[s.data.id])add('es:'+s.data.id,'tablilla',s.x,s.z,{v:13,r:3.2,h:2.4,u:'Copiar la inscripción',f:()=>usoCopia(s)});
  // sin sitio fijo: el tiempo que hace y el agua del río
  const aq=(k,u,f)=>L.push({id:'aq:'+k,k,x:px,z:pz,d:3,own:true,v:0,r:9,c:usoCol(k),u,f,aire:1});
  if(WXS.heat>0.5&&h.got.petaso&&!z.w.petaso)aq('petaso','Ponerte el sombrero',()=>usoViste('petaso'));
  if(WX_T[wxK()].rain&&h.got.capa&&!z.w.capa)aq('capa','Ponerte la capa',()=>usoViste('capa'));
  if(h.got.odre&&(h.odre||0)<3&&!L.some(p=>p.k==='odre'&&p.d<=p.r)&&hbNearWater())aq('odre','Llenar el odre',usoLlena);
  L.sort((a,b)=>(b.own-a.own)*6+(a.d-b.d)+((a.k==='tablilla')-(b.k==='tablilla'))*8);return L;}
function usoPlaza(){if(USO.pM===MODE)return USO.pl;USO.pM=MODE;let p=null;try{p=RO()?artAnchor('ro_rostra',6,6)||artAnchor('ro_castor',8,8):artAnchor('doce',9,-6);}catch(e){}return USO.pl=p;}

// ---------------------------------------------------------------- lo que hace cada cosa
function usoCuenta(k){const z=usz();z.k[k]=(z.k[k]||0)+1;save();}
function usoLlena(){const h=hbz();h.odre=3;uxz().odreC='agua';save();const[x,y,z]=usoMano();usoFx('agua',x,y-0.2,z,18);try{sfxSplash(false);}catch(e){}hbRender(true);
  toast('<span class="label">Odre lleno</span><br>'+(usz().k.odre?'Tres tragos de agua fresca.':RO()?'Agua corriente: Roma tiene cientos de fuentes públicas, y el agua sobrante limpia las cloacas.':'En Atenas el agua buena es un tesoro: cada fuente se cuida entre todos.'));}
function usoOfrenda(o){const y=(o.y!==undefined?o.y:floorAt(o.x,o.z));uxz().prot=state.day||1;qAdd('eu',1);usoFx('flores',o.x,y+1.1,o.z,14);try{sfxChime();}catch(e){}const ro=RO();
  toast('<span class="label">'+(ro?'Para los Lares de la encrucijada':'Para la diosa de los caminos')+'</span><br>'+(ro?'Dejas unas flores en el altar del cruce: Augusto mandó adornarlos dos veces al año, en primavera y en verano (Suetonio, <i>Augusto</i> 31).':'Dejas unas flores a Hécate, que mira a los tres caminos a la vez.')+' <span class="sub">Hoy te protege de los ladrones.</span>');}
function usoCopia(s){const z=usz();z.cop[s.data.id]=1;qAdd('so',1);try{sfxTok();sfxRustle();}catch(e){}usoFx('oro',s.x,floorAt(s.x,s.z)+1.5,s.z,10);save();setTimeout(()=>{if(ui==='play')readSign(s);},650);}
function usoMiran(r,s){for(const w of walkers){const g=w.g;if(!g||!g.visible)continue;const d=Math.hypot(g.position.x-player.x,g.position.z-player.z);if(d<r){w.wait=Math.max(w.wait===Infinity?0:w.wait||0,s);w.moving=false;w.usoA=1;USO.mir=USO.mir||[];USO.mir.push([g,performance.now()+s*1000]);}}}
function usoToca(k){const[x,y,z]=usoMano();usoGesto(k);usoFx('notas',x,y+0.2,z,k==='lira'?12:8);objPlay(k);if(k==='lira')usoMiran(11,7);else usoLlama(22);}
function usoLlama(r){let n=0;USO.herd=14;USO.hL=[];for(const F of FAUNA){if(F.sp!=='goat'&&F.sp!=='sheep')continue;const g=F.A.g.position;if(Math.hypot(g.x-player.x,g.z-player.z)<r+8&&F.beh==='wander'){USO.hL.push([F,n*2.4]);n++;}}return n;}
function usoRebano(k){if(k==='siringa'){usoToca('siringa');}else{const a=player.yaw,x=player.x-Math.sin(a)*0.7,z=player.z-Math.cos(a)*0.7;setTimeout(()=>{usoFx('polvo',x,floorAt(x,z),z,14);try{sfxKnock(0.2);sfxWhistle();}catch(e){}},380);usoLlama(22);}
  setTimeout(()=>{if((USO.hL||[]).length)toast('El rebaño levanta la cabeza y viene hacia ti.');},900);}
function usoGolpe(){const a=player.yaw,x=player.x-Math.sin(a)*0.7,z=player.z-Math.cos(a)*0.7;usoGesto('baston');setTimeout(()=>{usoFx('polvo',x,floorAt(x,z),z,12);try{sfxKnock(0.2);}catch(e){}},380);const n=usoLlama(22);toast(n?'Golpeas el suelo y silbas: el rebaño viene hacia ti.':'Golpeas el suelo con el cayado. Cerca de cabras u ovejas, vendrían.');}
function usoPiedra(){const a=player.yaw,p=player.pitch||0,v=26;usoGesto('honda');const m=new THREE.Mesh(USO.gP||(USO.gP=new THREE.SphereGeometry(0.06,8,6)),lam('#8a8478'));m.position.set(player.x,player.feet+1.7,player.z);m.userData.noCull=m.userData.noMerge=1;scene.add(m);
  USO.hits.push({m,x:-Math.sin(a)*v*Math.cos(p),y:v*Math.sin(p)+3.2,z:-Math.cos(a)*v*Math.cos(p),t:0});try{sfxFlap();}catch(e){}const z=natz(),d=state.day||1;if(z.honN!==d){z.honN=d;qAdd('ar',1);}
  if(!usz().k.honda)toast('La piedra sale silbando. Los pastores la usan para espantar al lobo y guiar el rebaño; los honderos de Rodas y de las Baleares tenían fama en todo el mar.');usoCuenta('honda');}
function usoPiedras(dt){for(let i=USO.hits.length-1;i>=0;i--){const H=USO.hits[i],p=H.m.position;H.t+=dt;H.y-=9.8*dt;const n=Math.max(1,Math.ceil(26*dt/0.35));let hit=false;for(let k=0;k<n&&!hit;k++){p.x+=H.x*dt/n;p.y+=H.y*dt/n;p.z+=H.z*dt/n;if(p.y<=floorAt(p.x,p.z)+0.05||(H.t>0.06&&p.y<floorAt(p.x,p.z)+4&&acxToca(p.x,p.z)))hit=true;}
    if(H.t<4&&!hit){if(Math.random()<0.7)pfx(p.x,p.y,p.z,{col:'#d8cdb8',life:0.35,s:0.1,a:0.4});continue;}
    scene.remove(H.m);USO.hits.splice(i,1);const w=riverWater(p.x,p.z);if(w!==null&&w>=p.y-0.4){splash(p.x,p.z,true);try{sfxSplash(true);}catch(e){}}else if(hit){usoFx('polvo',p.x,p.y,p.z,8);try{sfxTok();}catch(e){}}}}
// sin sitio delante: qué hace el objeto elegido
const USO_LEJOS={strigil:()=>(HB_GYM(),HB_GYMP||[]).map(p=>[p[0],p[1],RO()?'las termas':'la palestra']),pinakion:()=>EGX_OBJS.filter(o=>o.act==='cy:klero').map(o=>[o.x,o.z,'el klērōtḗrion']),diploma:()=>captains.filter(c=>c.mode==='tierra').map(c=>[c.x,c.z,'el carretero']),
 exvoto:()=>RO()?PLACES.filter(p=>p.id==='ro_isla').map(p=>[p.x,p.z,'la isla Tiberina, con el templo de Esculapio']):[],odre:()=>hbz().odre>0?[]:usoFuentes().map(p=>[p[0],p[1],'una fuente'])};
function usoSolo(it){const k=it.k,[x,y,z]=usoMano();
  if(k==='petaso'||k==='capa'){usoViste(k);return true;}if(k==='baston'){usoGolpe();usoCuenta(k);return true;}if(k==='honda'){usoPiedra();return true;}if(k==='siringa'||k==='lira'){usoToca(k);usoCuenta(k);return true;}
  if(k==='tortas'){hbAddCnt('tortas',-1);usoGesto(k);try{sfxRustle();}catch(e){}usoFx('oro',x,y,z,6);if(typeof AGL!=='undefined'){AGL.st=1;AGL.ex=false;}WXS.heatE=0;toast('Te comes una torta de miel: recuperas el aliento. <span class="sub">Quedan '+hbCnt('tortas')+'. Guarda una si vas a ver a Cerbero.</span>');usoCuenta(k);return true;}
  const f=USO_LEJOS[k],L=f?f():[];if(L.length&&!(k==='strigil'&&HB_GYM())){const q=L.map(p=>[Math.hypot(p[0]-player.x,p[1]-player.z),p]).filter(p=>p[0]<4000).sort((a,b)=>a[0]-b[0])[0];if(q&&q[0]>8){usoGesto(k);mtBeacon(q[1][0],q[1][1]);toast('<span class="label">'+it.n()+'</span><br>Se usa en '+q[1][2]+', a unos '+Math.round(q[0]/10)*10+' m. Sigue la columna de luz.');return true;}}
  if(['obolo','rama','tesera','pinakion','diploma','exvoto','aceite'].includes(k)){usoGesto(k);usoFx('oro',x,y,z,8);}else if(k!=='antorcha'&&k!=='caballo'&&k!=='alas')usoGesto(k);
  if(k==='odre'&&hbz().odre>0){usoFx('agua',x,y+0.2,z,7);try{sfxSplash(false);}catch(e){}}return false;}
function usoDo(){const p=USO.cur;if(!p)return false;if(!p.own){const it=usoIt(p.k);toast('<span class="label">Aquí se usa: '+it.n()+'</span><br>'+it.how);return true;}
  const k0=p.k;usoGesto(k0);let r;try{gfPulse();r=p.f();}catch(e){usoErr('usar '+p.id,e);}if(r!==false&&k0!=='petaso'&&k0!=='capa')usoCuenta(k0);USO.next=0;if(r!==false)p.fin=1;USO.cur=null;hbRender(true);return true;}

// ---------------------------------------------------------------- el botón, el bucle y las envolturas
function usoCSS(){const s=document.createElement('style');s.id='usoCSS';s.textContent='#usoP{position:fixed;left:50%;top:calc(58% + 46px);transform:translateX(-50%);z-index:31;display:flex;gap:8px;align-items:center;padding:7px 14px 7px 9px;border:1px solid var(--uc,#f0c860);border-radius:22px;background:rgba(22,15,10,.86);color:#f6ead6;font:600 1rem Alegreya,Georgia,serif;white-space:nowrap;cursor:pointer;box-shadow:0 0 14px -4px var(--uc,#f0c860)}#usoP[hidden]{display:none}#usoP svg{width:24px;height:24px;fill:none;stroke:var(--uc,#f0c860);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}#usoP kbd{background:var(--uc,#f0c860);color:#1c120a;border-radius:5px;padding:0 7px;font:inherit}#usoP.no{opacity:.8;border-style:dashed}#usoP.no kbd{display:none}'+
  'body.tm #usoP{top:auto;bottom:calc(150px + env(safe-area-inset-bottom,0px));min-height:44px}body.tm #usoP kbd{display:none}body.photo #usoP,body.vuelo #usoP,body.esrOn #usoP,body.atOn #usoP{display:none!important}@media (max-width:620px){#usoP{white-space:normal;max-width:62vw;font-size:.92rem}}';document.head.appendChild(s);}
function usoBoton(){let b=$('usoP');if(!b){usoCSS();b=document.createElement('button');b.id='usoP';b.type='button';b.hidden=true;b.addEventListener('click',e=>{e.stopPropagation();if(ui==='play')usoDo();});document.body.appendChild(b);}
  const p=ui==='play'&&$('hud')&&!$('hud').hidden?USO.cur:null,key=p?p.id+p.own+p.u:'';if(key===USO.bk)return;USO.bk=key;b.hidden=!p;if(!p)return;b.className=p.own?'':'no';b.style.setProperty('--uc',p.c);b.innerHTML='<svg viewBox="0 0 24 24">'+hbIcon(p.k)+'</svg>'+(p.own?'<kbd>R</kbd>'+p.u:'Aquí se usa: '+usoIt(p.k).n());
  if(p.own&&!usz().k._av){usz().k._av=1;save();toast('<span class="label">Señales de luz</span><br>Donde veas un haz de color con un dibujo, llevas algo que sirve ahí. Acércate y pulsa <b>R</b>'+(isTouch?' (o toca el botón)':'')+': el objeto sale solo del zurrón.');}}
function usoElige(){let b=null;if(usoLibre()&&ui==='play')for(const p of USO.L){if(p.g){p.x=p.g.x;p.z=p.g.z;}p.d=p.aire?3:Math.hypot(p.x-player.x,p.z-player.z);if(p.d>p.r)continue;if(!b||(p.own-b.own)*20+(b.d-p.d)+((b.k==='tablilla')-(p.k==='tablilla'))*2>0)b=p;}USO.cur=b;}
gfHook('524_objetos_que_se_usan',function(dt){if(!USO.on||!state)return;try{const t=performance.now()/1000;if(t>=(USO.next||0)&&ui==='play'){USO.next=t+0.8;USO.L=usoLibre()?usoMira():[];usoPon(USO.L.filter(p=>!p.aire));usoPrendas();}
  usoElige();usoBoton();usoLuces(dt,t);usoFxTick(dt);usoFuegos(dt,t);usoPiedras(dt);
  if(USO.herd>0){USO.herd-=dt;for(const[F,a]of USO.hL||[]){const r=2.6+(a%3)*0.7;F.w=0;F.tx=player.x+Math.sin(a)*r;F.tz=player.z+Math.cos(a)*r;if(Math.hypot(F.tx-F.A.g.position.x,F.tz-F.A.g.position.z)<0.6)F.w=1;}if(USO.herd<=0)USO.hL=[];}
  if(USO.mir&&USO.mir.length){const n=performance.now();USO.mir=USO.mir.filter(([g,q])=>{const a=Math.atan2(player.x-g.position.x,player.z-g.position.z);g.rotation.y+=wrapA(a-g.rotation.y)*Math.min(1,dt*4);return n<q;});}}catch(e){usoErr('bucle',e);}});
if(USO.on){
  {const f=hbSelect;hbSelect=function(){USO.selT=performance.now();return f.apply(this,arguments);};}
  {const f=hbUse;hbUse=function(){try{if(ui==='play'&&state&&usoLibre()){usoElige();const it=hbSlots()[HBAR.sel],mio=performance.now()-USO.selT<4000&&it.has()&&USO.cur&&it.k!==USO.cur.k;if(USO.cur&&!mio&&(USO.cur.own||!it.has())&&usoDo())return;if(it.has()&&usoSolo(it)){setTimeout(()=>hbRender(true),60);return;}}}catch(e){usoErr('R',e);}return f.apply(this,arguments);};}
  // el zurrón dice para qué sirve lo que ya llevas (antes solo decía cómo se consigue lo que falta)
  {const pinta=()=>{const o=$('zurron');if(!o)return;o.querySelectorAll('[data-k]').forEach(b=>{const T=USO_T[b.dataset.k];if(!T||!T[1]||b.disabled||b.querySelector('.usoD'))return;const s=b.querySelector('span');if(!s)return;const n=usz().k[b.dataset.k];s.querySelectorAll('br,span').forEach(e=>e.remove());s.insertAdjacentHTML('beforeend','<br><span class="usoD" style="opacity:.8;font-size:13px">'+T[1]+(n?' <i style="opacity:.7">Usado '+n+(n===1?' vez':' veces')+'.</i>':'')+'</span>');b.style.borderLeft='3px solid '+T[0];});};
   const f=objZurron;objZurron=function(){const r=f.apply(this,arguments);try{pinta();const o=$('zurron');if(o&&!o.usoL){o.usoL=1;o.addEventListener('click',()=>setTimeout(pinta,0));}}catch(e){usoErr('zurrón',e);}return r;};}
  if(typeof gmRight==='function'){const f=gmRight;gmRight=function(d){const r=f.apply(this,arguments);try{if(GM.page!=='ajustes')return r;const g=d.querySelector('.gr'),l=g&&(g.querySelector('.list')||g);if(!l||l.querySelector('[data-uso]'))return r;const v=usoLuz(),b=document.createElement('button');b.className='wide';b.dataset.uso='1';
      b.innerHTML='<span class="t">Señales de los objetos: '+{si:'todas',mias:'solo lo que llevo',no:'ninguna'}[v]+'</span><span class="k">luces donde puedes usar algo del zurrón; el botón R sale siempre</span>';b.onclick=()=>{rtmPon('nostos-luces',{si:'mias',mias:'no',no:'si'}[v]);try{gmRender();}catch(e){}};l.appendChild(b);}catch(e){usoErr('ajustes',e);}return r;};}
}
function usoReport(){return 'Objetos que se usan: '+USO.L.length+' sitios cerca ('+USO.L.map(p=>p.k+(p.own?'':'?')+' '+Math.round(p.d)+' m').join(', ')+') · altares '+(USO.aL||[]).filter(a=>a.g).length+'/'+(USO.aL||[]).length+' · usos '+JSON.stringify(usz().k)+(USO.err?' · ERROR '+USO.err:'');}
