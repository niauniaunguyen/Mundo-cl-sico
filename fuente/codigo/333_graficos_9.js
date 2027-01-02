// ============================================================ GRÁFICOS 9 (5/12) · solo lo que faltaba
// G1 · Cada esfera de sueño lleva dentro un pequeño símbolo de su mito (tridente, caballo, loba…); se ve solo de cerca (menos de 45 m).
// G2 · La transición al sueño se tiñe según el tipo: azul (mito), ámbar (otra versión), morado (órfico), dorado (historia),
//      con chispas que suben y un desenfoque suave de la ciudad mientras dura.
// G3 · Hora dorada: al amanecer y al atardecer el sol se calienta un poco más y la luz del cielo azulea las sombras.
// G4 · Polvo detrás de los carros en la carrera del Circo (reutiliza las motas de polvo de 256).
// G5 · Anillos en el agua al vadear un río.
// G9 · Braseros y lámparas que brillan de noche a la puerta de tabernas y talleres.
// G10 · En tu casa, una repisa con las vasijas de tus álbumes y una vitrina con las monedas que tienes.
// (Ya existían y no se repiten: balanceo de árboles y hierba con el viento —155, 214, 256—, entablamentos con triglifos y glifos pintados —193—,
//  polvo al galopar —256—, luces de interior —256— y figurantes que llevan hidria, ánfora o cesto —009, opción carry—.)
const G9={tex:{},spr:[],ring:[],rT:0,bra:[],braOn:null,golden:0,shelf:null,ssig:''};
// ---------- G1: símbolo dentro de cada esfera
const G9_SYM=[[/atenea|poseid|tridente/i,'🔱'],[/caballo|pegaso|centaur/i,'🐎'],[/hidra|pit[oó]n|serpien|drag/i,'🐍'],[/orestes|juicio|areópago/i,'⚖'],[/diluvio|deucal|mar|europa|delf/i,'🌊'],
 [/r[oó]mulo|loba|remo/i,'🐺'],[/sabin|tarpeya/i,'🛡'],[/sibila|or[aá]culo|apolo/i,'🔮'],[/dido|eneas|ana perenna|troya/i,'⛵'],[/her[aá]cles|h[ée]rcules|geri[oó]n|le[oó]n/i,'🦁'],
 [/teseo|minotauro|ariadna|laberinto/i,'🧶'],[/orfeo|lira|musa/i,'🎵'],[/deméter|perséfone|ceres|trigo/i,'🌾'],[/dioniso|baco|vino/i,'🍇'],[/fuego|prometeo|vulcano|hefesto/i,'🔥']];
function g9Tex(ch){if(G9.tex[ch])return G9.tex[ch];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.font='44px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(ch,32,36);
  const t=new THREE.CanvasTexture(c);G9.tex[ch]=t;return t;}
function g9Sym(E){const s=(E.name||'')+' '+(E.id||'');for(const [re,ch] of G9_SYM)if(re.test(s))return ch;return E.dv?'📜':/^(orf|mis)_/.test(String(E.id))?'✶':E.hist?'🏛':'✦';}
function g9SphSync(){for(const s of EPI.spheres||[]){if(!s.g||s._g9)continue;s._g9=1;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:g9Tex(g9Sym(s.data)),transparent:true,depthWrite:false,fog:false}));
    sp.scale.set(0.42,0.42,1);sp.visible=false;s.g.add(sp);G9.spr.push({s,sp});}}
slowTick(()=>{if(typeof EPI==='undefined'||ui==='start')return;g9SphSync();for(const o of G9.spr){const v=o.s.g.visible!==false&&Math.hypot(o.s.x-player.x,o.s.z-player.z)<45;if(o.sp.visible!==v)o.sp.visible=v;}},700,'333-simbolos');
// ---------- G2: transición teñida
function g9Kind(E){return E.dv?['rgba(214,150,40,.45)','#ffcf7a']:/^(orf|mis)_/.test(String(E.id))?['rgba(130,70,200,.45)','#d6b8ff']:E.hist?['rgba(200,170,90,.35)','#fff0c0']:['rgba(70,120,220,.42)','#cfe0ff'];}
function g9Voyage(E){try{const v=$('voyage');if(!v)return;let o=v.querySelector('.g9v');if(o)o.remove();const [bg,sp]=g9Kind(E);o=document.createElement('div');o.className='g9v';
  o.style.cssText='position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 60%,'+bg+',transparent 70%);overflow:hidden';
  let h='';for(let i=0;i<18;i++){const l=(j10RndG(i)*100).toFixed(1),d=(1.2+j10RndG(i+50)*1.6).toFixed(2),dl=(j10RndG(i+99)*1.2).toFixed(2);h+='<i style="position:absolute;left:'+l+'%;bottom:-10px;width:4px;height:4px;border-radius:50%;background:'+sp+';box-shadow:0 0 8px '+sp+';animation:g9up '+d+'s '+dl+'s linear infinite"></i>';}
  o.innerHTML=h;v.appendChild(o);if(!document.getElementById('g9css')){const st=document.createElement('style');st.id='g9css';st.textContent='@keyframes g9up{from{transform:translateY(0);opacity:0}20%{opacity:1}to{transform:translateY(-110vh);opacity:0}}';document.head.appendChild(st);}
  const cv=renderer&&renderer.domElement;if(cv&&!(typeof AQ!=='undefined'&&AQ.lvl===0)){cv.style.transition='filter .8s';cv.style.filter='blur(3px) saturate(1.2)';setTimeout(()=>{cv.style.filter='';},2300);}
  setTimeout(()=>{try{o.remove();}catch(e){}},3200);}catch(e){}}
function j10RndG(i){const x=Math.sin(i*12.9898+78.233)*43758.5453;return x-Math.floor(x);}
{const f=epiStart;epiStart=function(E){const r=f.apply(this,arguments);try{if(E&&!E.walk)g9Voyage(E);}catch(e){}return r;};}
// ---------- G3: hora dorada
{const f=updateSky;updateSky=function(){const r=f.apply(this,arguments);try{const e=SUNDIR.y;const k=clamp(1-Math.abs(e-0.06)/0.16,0,1);G9.golden=k;
  if(k>0.01&&player.x<8000){sun.color.r=Math.min(1,sun.color.r);sun.color.g*=1-0.10*k;sun.color.b*=1-0.22*k;hemi.color.lerp(_g9c.set('#8fa6d8'),0.35*k);}}catch(e){}return r;};}
const _g9c=new THREE.Color();
// ---------- G4: polvo de los carros del Circo
gfHook('333-polvo-carros',function(dt){if(typeof DYN==='undefined'||!DYN.race||!DYN.race.riv||typeof G6==='undefined')return;G9.rT+=dt;if(G9.rT<0.12)return;G9.rT=0;
  for(const r of DYN.race.riv){if(!r.g||G6.dust.length>=30)continue;const d=g6Sprite('#c8b088',0.35,false);d.scale.set(1.6,1.6,1);const p=r.g.position;d.position.set(p.x+(Math.random()-0.5),p.y+0.4,p.z+(Math.random()-0.5));scene.add(d);G6.dust.push({s:d,t:1.4});}});
// ---------- G5: anillos al vadear
const G9_RG=new THREE.RingGeometry(0.25,0.32,20);G9_RG.rotateX(-Math.PI/2);
gfHook('333-anillos',function(dt){for(let i=G9.ring.length-1;i>=0;i--){const o=G9.ring[i];o.t+=dt;const k=o.t/1.6;o.m.scale.setScalar(1+k*4);o.m.material.opacity=0.45*(1-k);if(k>=1){scene.remove(o.m);o.m.material.dispose();G9.ring.splice(i,1);}}
  if(typeof riverWater!=='function'||player.x>8000||BOAT.on||FLY.on)return;G9.rw=(G9.rw||0)+dt;if(G9.rw<0.35)return;G9.rw=0;
  const mv=Math.hypot(player.x-(G9.lx||0),player.z-(G9.lz||0));G9.lx=player.x;G9.lz=player.z;if(mv<0.15||G9.ring.length>8)return;
  const w=riverWater(player.x,player.z);if(w===null||w-terrainH(player.x,player.z)<0.15)return;
  const m=new THREE.Mesh(G9_RG,new THREE.MeshBasicMaterial({color:0xe8f2f8,transparent:true,opacity:0.45,depthWrite:false}));m.position.set(player.x,w+0.03,player.z);scene.add(m);G9.ring.push({m,t:0});});
// ---------- G9: braseros a la puerta de tabernas y talleres
const G9_BRA_RE=/taberna|popina|thermopol|caupona|taller|fragua|herrer|panader|alfar|fullonica|tinte|curtid|zapater|cerámic|forja/i;
function g9BraBuild(){if(G9.bra.length||typeof PLACES==='undefined')return;
  const L=PLACES.filter(p=>p.x<8000&&p.name&&G9_BRA_RE.test(p.name+' '+(p.sub||''))).map(p=>[p.x+3,p.z+3]);
  try{for(const o of INT2.doors)if(o.x<8000&&!o.cave&&G9_BRA_RE.test((o.name||'')+' '+(o.sub||'')))L.push([o.x+Math.sin(o.a)*1.6+Math.cos(o.a)*1.4,o.z+Math.cos(o.a)*1.6-Math.sin(o.a)*1.4]);}catch(e){}
  if(!L.length)return;for(const p of L.slice(0,30)){const a=jpFree(p[0],p[1],0.8),y=floorAt(a[0],a[1]);const g=new THREE.Group();g.position.set(a[0],y,a[1]);
    const legs=lam('#3a3030');box(0.5,0.08,0.5,legs,0,0.55,0,g);for(const [dx,dz] of [[0.2,0.2],[-0.2,0.2],[0.2,-0.2],[-0.2,-0.2]])box(0.04,0.55,0.04,legs,dx,0.27,dz,g);
    const em=new THREE.Mesh(new THREE.IcosahedronGeometry(0.16,0),new THREE.MeshBasicMaterial({color:0xff7a2a}));em.position.y=0.66;g.add(em);
    const gl=g6Sprite('#ffa040',0.0,true);gl.scale.set(2.4,2.4,1);gl.position.y=0.9;g.add(gl);g.userData.noInst=1;scene.add(g);G9.bra.push({g,gl,em});}}
slowTick(()=>{if(typeof state==='undefined'||!state||ui==='start')return;try{g9BraBuild();}catch(e){}const night=typeof DAYF!=='undefined'?DAYF<0.35:false;if(night===G9.braOn)return;G9.braOn=night;
  for(const b of G9.bra){b.gl.material.opacity=night?0.55:0;b.em.material.color.setHex(night?0xff7a2a:0x5a4a40);}},2000,'333-braseros');
// ---------- G10: repisa de vasijas y vitrina de monedas en casa
function g9Shelf(){if(typeof HUE==='undefined'||!HUE.g)return;let nv=0,nc=0;try{nv=Object.keys(albz().ves||{}).length;}catch(e){}try{const z=coz();nc=coinList().filter(c=>z.have[c[0]]).length;}catch(e){}
  const sig=nv+':'+nc+':'+HUE.g.uuid;if(sig===G9.ssig)return;G9.ssig=sig;if(G9.shelf&&G9.shelf.parent)G9.shelf.parent.remove(G9.shelf);const g=new THREE.Group();G9.shelf=g;HUE.g.add(g);
  const wood=typeof roleMat==='function'?roleMat('wood'):lam('#6a4a2a');box(0.4,0.06,2.6,wood,5.5,1.25,8.8,g);box(0.4,0.06,2.6,wood,5.5,1.85,8.8,g);box(0.4,1.9,0.06,wood,5.5,0.95,7.5,g);box(0.4,1.9,0.06,wood,5.5,0.95,10.1,g);
  const cols=['#b8603a','#1a1614','#c87a4a','#e8dcc0','#9a4a2a'];for(let i=0;i<Math.min(nv,12);i++){const row=i<6?0:1,k=i%6,h=0.22+0.06*(i%3);
    const m=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.1,h,8),lam(cols[i%5]));m.position.set(5.5,1.28+row*0.6+h/2,7.75+k*0.42);g.add(m);}
  if(nc>0){box(0.5,0.9,0.7,wood,5.4,0.45,11.6-3.4,g);const gm=new THREE.MeshLambertMaterial({color:0xd8c8a0,emissive:0x2a2010});
    for(let i=0;i<Math.min(nc,16);i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.012,10),gm);c.position.set(5.3+(i%4)*0.06,0.92,8.0+Math.floor(i/4)*0.12);g.add(c);}}}
{const f=hueBuild;hueBuild=function(){const r=f.apply(this,arguments);try{g9Shelf();}catch(e){}return r;};}
slowTick(()=>{try{g9Shelf();}catch(e){}},3000,'333-repisa');
function g9Report(){return 'Gráficos 9: símbolos '+G9.spr.length+' · braseros '+G9.bra.length+(G9.braOn?' (encendidos)':'')+' · hora dorada '+G9.golden.toFixed(2)+' · repisa '+G9.ssig;}
