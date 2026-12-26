// ============================================================ GAME FEEL 10 (17/12): ideas de juegos famosos (3 de 3)
// 8 Examinar objetos: los hallazgos (y tu moneda) se ven en 3D en una ventanita; se giran arrastrando y se acercan con la rueda.
// 11 La gente comenta cómo vas: mojado, lleno de polvo, con una hidria, con un niño de la mano, a la carrera, con el plano en la mano…
// 13 El mochuelo (Roma: el gorrión) que guía: a veces aparece un pájaro que vuela a saltos hacia un lugar que aún no conoces.
// 14 Destellos de hallazgos: cada día brillan en el suelo de la ciudad unos cuantos objetos perdidos (tabas, un óstrakon, una moneda…).
// 15 Canciones de trabajo: la molienda, la golondrina y los remeros en Atenas; «rex eris» y la nana en Roma; con su fuente.
// 16 Tocar la siringa (Roma: la fístula): teclas 1-5; la gente se para a escucharte.
// 17 Aguzar el oído: durante unos segundos baja el ruido y se marcan las voces, el agua, el llanto de un niño, las canciones…
// 20 Te saludan por tu nombre: los maestros que ya te conocen te saludan con la mano al pasar; si les devuelves el saludo (gestos), se alegran.
// Prefijo gfd, objeto GFD; partida en state.gfd.
const GFD={err:'',view:null,finds:[],fTex:null,com:{t:8,last:{}},owl:null,owlT:120,songs:{},pipe:null,listen:null,greet:null,greetT:{},n:{ex:0,com:0,owl:0,find:0,song:0,note:0,listen:0,greet:0}};
function gfdz(){if(!state.gfd||typeof state.gfd!=='object')state.gfd={got:{},fd:0,picked:[],sg:{},pd:0,gd:0};return state.gfd;}
function gfdDay(){return state.day||1;}

// ---------------------------------------------------------------- 8 objetos que se examinan
function gfdCanvas(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);return t;}
function gfdCoinFace(x,W,ro,side){const C=W/2,metal=ro?['#c9a650','#8a6a28']:['#d4d4cc','#8a8a84'];const g=x.createRadialGradient(C*0.8,C*0.7,10,C,C,C);g.addColorStop(0,metal[0]);g.addColorStop(1,metal[1]);x.fillStyle=g;x.fillRect(0,0,W,W);
  x.strokeStyle='rgba(40,30,10,.55)';x.lineWidth=6;x.beginPath();x.arc(C,C,C*0.9,0,TAU);x.stroke();x.fillStyle='rgba(50,35,10,.75)';x.strokeStyle='rgba(50,35,10,.75)';
  if(side==='a'){// cabeza de perfil, mirando a la derecha (Atenea con casco en Atenas, Tito laureado en Roma)
    x.beginPath();x.moveTo(C-40,C+90);x.quadraticCurveTo(C-70,C+20,C-50,C-40);x.quadraticCurveTo(C-30,C-95,C+20,C-80);x.quadraticCurveTo(C+55,C-60,C+52,C-20);x.lineTo(C+70,C+5);x.lineTo(C+50,C+12);x.quadraticCurveTo(C+55,C+30,C+40,C+40);x.quadraticCurveTo(C+30,C+70,C+10,C+90);x.closePath();x.fill();
    x.fillStyle=ro?'#c9a650':'#d4d4cc';x.beginPath();x.arc(C+28,C-28,6,0,TAU);x.fill();
    if(ro){x.strokeStyle='rgba(60,45,10,.9)';x.lineWidth=5;for(let i=0;i<7;i++){const a=-2.6+i*0.32;x.beginPath();x.ellipse(C-10+Math.cos(a)*60,C-30+Math.sin(a)*55,13,6,a+1.2,0,TAU);x.stroke();}
      x.fillStyle='rgba(50,35,10,.85)';x.font='bold 22px Georgia';const s='IMP T CAES VESP AVG P M TR P P P COS VIII',R=C*0.78;for(let i=0;i<s.length;i++){const a=-Math.PI*0.95+i*(Math.PI*1.9/s.length);x.save();x.translate(C+Math.cos(a)*R,C+Math.sin(a)*R);x.rotate(a+Math.PI/2);x.fillText(s[i],-6,0);x.restore();}}
    else{x.beginPath();x.moveTo(C-55,C-40);x.quadraticCurveTo(C-20,C-130,C+40,C-90);x.lineTo(C+30,C-70);x.quadraticCurveTo(C-10,C-100,C-45,C-30);x.closePath();x.fill();for(let i=0;i<3;i++){x.beginPath();x.ellipse(C-30+i*16,C-70-i*8,9,4,-0.6,0,TAU);x.fill();}}}
  else if(ro){x.font='bold 130px Georgia';x.textAlign='center';x.textBaseline='middle';x.fillText('S',C-50,C+8);x.fillText('C',C+55,C+8);x.beginPath();x.arc(C+2,C+20,7,0,TAU);x.fill();}
  else{// lechuza con ΑΘΕ y ramita de olivo
    x.beginPath();x.ellipse(C-5,C+25,48,68,0,0,TAU);x.fill();x.beginPath();x.arc(C-5,C-45,40,0,TAU);x.fill();x.fillStyle=ro?'#c9a650':'#e0e0d8';x.beginPath();x.arc(C-22,C-48,13,0,TAU);x.arc(C+12,C-48,13,0,TAU);x.fill();
    x.fillStyle='rgba(30,20,5,.9)';x.beginPath();x.arc(C-22,C-48,5,0,TAU);x.arc(C+12,C-48,5,0,TAU);x.fill();x.font='bold 46px Georgia';x.textAlign='center';x.fillText('Α',C+80,C-40);x.fillText('Θ',C+80,C+8);x.fillText('Ε',C+80,C+56);
    x.lineWidth=4;x.beginPath();x.moveTo(C-95,C-95);x.quadraticCurveTo(C-80,C-60,C-65,C-50);x.stroke();for(let i=0;i<3;i++){x.beginPath();x.ellipse(C-92+i*12,C-80+i*12,10,4,0.6,0,TAU);x.fill();}}}
function gfdBuild(k){const ro=gf8Ro(),G=new THREE.Group(),std=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:0.6,metalness:0},o||{}));
  if(k==='moneda'||k==='obolo'||k==='as'){const W=512,ta=gfdCanvas(W,W,(x)=>gfdCoinFace(x,W,ro,'a')),tb=gfdCanvas(W,W,(x)=>gfdCoinFace(x,W,ro,'b')),mc=ro?'#b8913f':'#c4c4bc';
    const side=std(mc,{metalness:0.85,roughness:0.35}),top=std('#ffffff',{map:ta,bumpMap:ta,bumpScale:0.04,metalness:0.7,roughness:0.4}),bot=std('#ffffff',{map:tb,bumpMap:tb,bumpScale:0.04,metalness:0.7,roughness:0.4});
    const m=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.5,0.07,64),[side,top,bot]);m.rotation.x=Math.PI/2;G.add(m);return G;}
  if(k==='ostrakon'){const S=new THREE.Shape(),pts=[[-0.55,-0.3],[-0.2,-0.42],[0.35,-0.36],[0.6,-0.05],[0.45,0.32],[0.05,0.4],[-0.4,0.3],[-0.62,0.02]];S.moveTo(...pts[0]);pts.slice(1).forEach(p=>S.lineTo(...p));
    const geo=new THREE.ExtrudeGeometry(S,{depth:0.07,bevelEnabled:true,bevelThickness:0.015,bevelSize:0.015,bevelSegments:1});geo.translate(0,0,-0.035);
    const t=gfdCanvas(512,400,(x,W,H)=>{x.fillStyle='#b8643a';x.fillRect(0,0,W,H);for(let i=0;i<400;i++){x.fillStyle='rgba(90,40,20,'+Math.random()*0.15+')';x.fillRect(Math.random()*W,Math.random()*H,3,3);}
      x.fillStyle='rgba(60,25,10,.9)';x.font='bold 44px Georgia';x.textAlign='center';x.fillText('ΘΕΜΙΣΘΟΚΛΕΣ',W/2,H/2-18);x.fillText('ΝΕΟΚΛΕΟΣ',W/2,H/2+42);});
    t.repeat.set(1/1.24,1/0.84);t.offset.set(0.62/1.24,0.42/0.84);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;
    G.add(new THREE.Mesh(geo,[std('#ffffff',{map:t,bumpMap:t,bumpScale:0.02,roughness:0.9}),std('#9a4a2a',{roughness:0.95})]));return G;}
  if(k==='lucerna'){const prof=[[0,0],[0.28,0],[0.34,0.06],[0.36,0.14],[0.3,0.2],[0.12,0.22],[0.1,0.24],[0,0.24]].map(p=>new THREE.Vector2(p[0],p[1]));const c=ro?'#b0683a':'#1e1a18',mat=std(c,{roughness:ro?0.8:0.3});
    const b=new THREE.Mesh(new THREE.LatheGeometry(prof,40),mat);G.add(b);const n=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.1,0.42,16),mat);n.rotation.z=Math.PI/2;n.position.set(0.42,0.11,0);G.add(n);
    const hole=new THREE.Mesh(new THREE.CircleGeometry(0.045,16),std('#0a0806'));hole.rotation.x=-Math.PI/2;hole.position.set(0.58,0.165,0);G.add(hole);
    if(ro){const t=gfdCanvas(256,128,(x,W,H)=>{x.fillStyle='#a05a30';x.fillRect(0,0,W,H);x.fillStyle='rgba(50,20,5,.9)';x.font='bold 58px Georgia';x.textAlign='center';x.textBaseline='middle';x.fillText('FORTIS',W/2,H/2);});
      const p=new THREE.Mesh(new THREE.PlaneGeometry(0.4,0.2),std('#ffffff',{map:t,bumpMap:t,bumpScale:0.02}));p.rotation.x=Math.PI/2;p.position.y=-0.002;G.add(p);}
    else{const hh=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.025,6,12,Math.PI),mat);hh.position.set(-0.36,0.14,0);hh.rotation.y=Math.PI/2;G.add(hh);}G.position.y=-0.1;return G;}
  if(k==='tabas'){const m=std('#e6dcc4',{roughness:0.7}),a=new THREE.Mesh(new THREE.SphereGeometry(0.3,20,14),m);a.scale.set(1.25,0.7,0.8);G.add(a);
    const b1=new THREE.Mesh(new THREE.SphereGeometry(0.17,14,10),m);b1.position.set(-0.3,0.05,0);G.add(b1);const b2=b1.clone();b2.position.set(0.3,-0.04,0.03);G.add(b2);
    const d=new THREE.Mesh(new THREE.SphereGeometry(0.1,12,8),std('#c9bc9c'));d.scale.set(1.6,0.6,1);d.position.set(0,0.19,0);G.add(d);return G;}
  if(k==='dado'){const pip=[1,6,2,5,3,4].map(n=>gfdCanvas(128,128,(x,W)=>{x.fillStyle='#ece2c8';x.fillRect(0,0,W,W);x.fillStyle='#3a2a18';const P={1:[[.5,.5]],2:[[.28,.28],[.72,.72]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.28,.28],[.72,.28],[.28,.72],[.72,.72]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.28,.22],[.72,.22],[.28,.5],[.72,.5],[.28,.78],[.72,.78]]}[n];
      for(const p of P){x.beginPath();x.arc(p[0]*W,p[1]*W,11,0,TAU);x.fill();x.strokeStyle='#3a2a18';x.lineWidth=3;x.beginPath();x.arc(p[0]*W,p[1]*W,17,0,TAU);x.stroke();}}));
    G.add(new THREE.Mesh(new THREE.BoxGeometry(0.55,0.55,0.55),pip.map(t=>std('#ffffff',{map:t,bumpMap:t,bumpScale:0.02,roughness:0.75}))));return G;}
  if(k==='estilo'){const br=std('#8a6a3a',{metalness:0.8,roughness:0.45}),s=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.018,1.3,10),br);s.rotation.z=Math.PI/2;G.add(s);
    const tip=new THREE.Mesh(new THREE.ConeGeometry(0.018,0.12,8),br);tip.rotation.z=Math.PI/2;tip.position.x=0.71;G.add(tip);const sp=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.012,0.11),br);sp.position.x=-0.72;G.add(sp);return G;}
  if(k==='fibula'){const br=std('#9a7a3a',{metalness:0.8,roughness:0.4}),bow=new THREE.Mesh(new THREE.TorusGeometry(0.32,0.05,10,24,Math.PI),br);G.add(bow);
    const pin=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.66,6),br);pin.rotation.z=Math.PI/2;G.add(pin);const sp=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.014,6,12),br);sp.position.x=-0.33;sp.rotation.y=Math.PI/2;G.add(sp);
    const cat=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.03,0.06),br);cat.position.set(0.33,-0.01,0);G.add(cat);return G;}
  if(k==='pesa'){const m=std('#b07048',{roughness:0.95}),p=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.3,0.8,4),m);p.rotation.y=Math.PI/4;G.add(p);
    const h=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.36,10),std('#3a2010'));h.rotation.z=Math.PI/2;h.position.y=0.26;G.add(h);return G;}
  if(k==='tesera'){const t1=gfdCanvas(256,256,(x,W)=>{x.fillStyle='#e8dcc0';x.fillRect(0,0,W,W);x.fillStyle='#4a3a28';x.font='bold 96px Georgia';x.textAlign='center';x.textBaseline='middle';x.fillText('XII',W/2,W/2);}),
      t2=gfdCanvas(256,256,(x,W)=>{x.fillStyle='#e8dcc0';x.fillRect(0,0,W,W);x.fillStyle='#4a3a28';x.font='bold 110px Georgia';x.textAlign='center';x.textBaseline='middle';x.fillText('ΙΒ',W/2,W/2);});
    const m=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,0.06,40),[std('#d8ccb0'),std('#ffffff',{map:t1,bumpMap:t1,bumpScale:0.02}),std('#ffffff',{map:t2,bumpMap:t2,bumpScale:0.02})]);m.rotation.x=Math.PI/2;G.add(m);return G;}
  if(k==='cuenta'){const m=new THREE.Mesh(new THREE.TorusGeometry(0.22,0.14,16,28),std('#2a5ab0',{roughness:0.15,metalness:0.1,transparent:true,opacity:0.88}));G.add(m);return G;}
  G.add(new THREE.Mesh(new THREE.BoxGeometry(0.5,0.5,0.5),std('#888')));return G;}
const GFD_OBJ={
  tabas:{n:()=>gf8Ro()?'Unas tabas (tali)':'Unas tabas (astrágaloi)',ic:'🦴',t:()=>'Huesos del tobillo de cordero o de cabra. Se tiraban cuatro y cada cara valía distinto; la mejor tirada, con las cuatro caras diferentes, se llamaba «Afrodita» (en Roma, «Venus»).',src:'Pólux, Onomástico IX 99-100; Suetonio, Augusto 71'},
  ostrakon:{n:()=>'Un óstrakon',ic:'🏺',t:()=>'Un tiesto con un nombre rayado: «Temístocles, hijo de Neocles». En el ostracismo cada ciudadano escribía en un trozo de vasija el nombre de quien quería desterrar diez años. Este es viejo: Temístocles fue desterrado hacia el 471. En la ladera norte de la Acrópolis aparecieron 190 tiestos con su nombre escritos por muy pocas manos, preparados de antemano.',src:'Plutarco, Arístides 7; O. Broneer, Hesperia 7 (1938)'},
  obolo:{n:()=>'Un óbolo de plata',ic:'🪙',coin:1,t:()=>'La sexta parte de una dracma, con la cabeza de Atenea y, detrás, la lechuza con ΑΘΕ. Era tan pequeño que en el mercado se llevaba en la boca.',src:'Aristófanes, Avispas 787-791'},
  as:{n:()=>'Un as de Tito',ic:'🪙',coin:1,t:()=>'La moneda de cobre de cada día: cuatro ases hacen un sestercio. En el anverso, la cabeza laureada del emperador y sus títulos; en el reverso, S·C, «por decreto del Senado».',src:'RIC II² (Tito)'},
  moneda:{n:()=>gf8Ro()?'Tu sestercio':'Tu dracma',ic:'🪙',t:()=>gf8Ro()?'Un sestercio de oricalco, un latón dorado. Con el emperador laureado y la leyenda IMP T CAES VESP AVG P M TR P P P COS VIII; en el reverso, S·C.':'Plata de las minas del Laurión, con Atenea y la lechuza: la moneda más fiable del Mediterráneo.',src:gf8Ro()?'RIC II² (Tito)':'Jenofonte, Poros III 2'},
  lucerna:{n:()=>gf8Ro()?'Una lucerna con la marca FORTIS':'Una lucerna de barniz negro',ic:'🪔',t:()=>gf8Ro()?'Lámpara de aceite hecha a molde. En la base lleva la marca FORTIS: un taller del norte de Italia cuyas lámparas se vendían por todo el Imperio.':'Lámpara de aceite hecha a torno en los talleres del Cerámico, con barniz negro brillante. Por el pico asoma la mecha de lino.',src:gf8Ro()?'Lucernas firmadas FORTIS, de los talleres de la llanura del Po':'R. H. Howland, The Athenian Agora IV (1958)'},
  estilo:{n:()=>gf8Ro()?'Un estilo (stilus)':'Un estilo de bronce',ic:'✒️',t:()=>'Con la punta se escribe en la cera de la tablilla; con la paleta del otro extremo se alisa la cera para borrar.',src:'Horacio, Sátiras I 10.72 («saepe stilum vertas»: da la vuelta al estilo a menudo, es decir, borra)'},
  fibula:{n:()=>'Una fíbula',ic:'📎',t:()=>'El imperdible antiguo: sujeta el manto en el hombro. El muelle y la aguja funcionan igual que hoy.',src:'Homero, Odisea XIX 226-231 (la fíbula de oro de Ulises)'},
  pesa:{n:()=>'Una pesa de telar',ic:'🧶',t:()=>'De barro cocido. En el telar vertical colgaban decenas de ellas para tensar los hilos de la urdimbre. Aparecen a montones en las casas excavadas.',src:'Homero, Odisea II 94-105 (el telar de Penélope)'},
  dado:{n:()=>gf8Ro()?'Un dado de hueso (tessera)':'Un dado de hueso (kýbos)',ic:'🎲',t:()=>'Casi siempre, como hoy, las caras opuestas suman siete.',src:'Suetonio, Augusto 71; Platón, Fedro 274d'},
  tesera:{n:()=>'Una ficha de hueso',ic:'🎟️',t:()=>'Con un número romano en una cara (XII) y el mismo en letras griegas en la otra (ΙΒ). Quizá una ficha de juego, o una entrada para el teatro: se discute.',src:'Hallazgos de Pompeya y de Roma'},
  cuenta:{n:()=>'Una cuenta de vidrio azul',ic:'🔵',t:()=>'De un collar roto. Con el vidrio soplado, inventado hace unos cien años, el vidrio se ha vuelto barato.',src:'Plinio, Historia natural XXXVI 193'}};
const GFD_FIND={atenas:['tabas','ostrakon','obolo','lucerna','estilo','fibula','pesa','dado'],roma:['tabas','dado','as','lucerna','estilo','fibula','tesera','cuenta']};
function gfdExamine(k){const O=GFD_OBJ[k];if(!O)return;gfdExClose();GFD.n.ex++;
  const d=document.createElement('div');d.id='gfdEx';d.className='gf6Card';d.style.cssText+=';top:46%;padding:14px 16px;width:min(420px,92vw)';
  d.innerHTML='<b>'+O.n()+'</b><div class="cv" style="margin:8px auto;width:300px;max-width:80vw;height:260px;touch-action:none;cursor:grab"></div><div style="font-size:.95rem;text-align:left">'+O.t()+'</div><div style="opacity:.7;font-size:.8rem;margin-top:4px;text-align:left">'+O.src+'</div><div style="opacity:.6;font-size:.78rem;margin-top:4px">Arrastra para girarlo · rueda para acercarlo</div><button type="button" style="margin-top:8px">Guardar</button>';
  document.body.appendChild(d);try{releasePointer();}catch(e){}d.querySelector('button').onclick=gfdExClose;
  let R=null;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true});}catch(e){d.querySelector('.cv').innerHTML='<div style="font-size:64px;line-height:260px">'+O.ic+'</div>';GFD.view={d};return;}
  const W=300,H=260;R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(W,H);R.outputEncoding=THREE.sRGBEncoding;d.querySelector('.cv').appendChild(R.domElement);R.domElement.style.width='100%';R.domElement.style.height='100%';
  const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(32,W/H,0.05,20);C.position.set(0,0.35,2.6);C.lookAt(0,0,0);S.add(new THREE.HemisphereLight(0xfff2e0,0x3a2a1a,0.75));const L=new THREE.DirectionalLight(0xffffff,1.1);L.position.set(1.5,2,2);S.add(L);const L2=new THREE.DirectionalLight(0xffd8a0,0.4);L2.position.set(-2,0.5,-1);S.add(L2);
  const obj=gfdBuild(k);S.add(obj);const V={d,R,S,C,obj,rx:0.3,ry:0,drag:null,z:2.6,auto:true,raf:0};GFD.view=V;
  const el=R.domElement;el.addEventListener('pointerdown',e=>{V.drag=[e.clientX,e.clientY];V.auto=false;el.setPointerCapture(e.pointerId);el.style.cursor='grabbing';});
  el.addEventListener('pointermove',e=>{if(!V.drag)return;V.ry+=(e.clientX-V.drag[0])*0.012;V.rx+=(e.clientY-V.drag[1])*0.012;V.drag=[e.clientX,e.clientY];});
  el.addEventListener('pointerup',()=>{V.drag=null;el.style.cursor='grab';});el.addEventListener('wheel',e=>{e.preventDefault();V.z=Math.max(1.2,Math.min(4.5,V.z+Math.sign(e.deltaY)*0.25));},{passive:false});
  const loop=()=>{if(GFD.view!==V)return;if(V.auto)V.ry+=0.008;obj.rotation.set(V.rx,V.ry,0);C.position.set(0,0.35*V.z/2.6,V.z);C.lookAt(0,0,0);R.render(S,C);V.raf=requestAnimationFrame(loop);};loop();}
function gfdExClose(){const V=GFD.view;if(!V)return;GFD.view=null;try{cancelAnimationFrame(V.raf);}catch(e){}try{if(V.S)V.S.traverse(o=>{if(o.geometry)o.geometry.dispose();const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];for(const m of ms){if(m.map)m.map.dispose();m.dispose();}});if(V.R){V.R.dispose();V.R.forceContextLoss();}}catch(e){}if(V.d)V.d.remove();}
tecla('examinar',80,'keydown',e=>{if(GFD.view&&e.code==='Escape'){e.preventDefault();e.stopPropagation();gfdExClose();}},true);
function gfdBag(){gfdExClose();let d=$('gfdBag');if(d){d.remove();return;}const z=gfdz(),ks=Object.keys(z.got).filter(k=>GFD_OBJ[k]);d=document.createElement('div');d.id='gfdBag';d.className='gf6Card';
  d.innerHTML='<b>Tus hallazgos</b><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0">'+['moneda'].concat(ks).map(k=>'<button type="button" data-k="'+k+'" style="min-width:110px">'+GFD_OBJ[k].ic+' '+GFD_OBJ[k].n()+(z.got[k]>1?' ×'+z.got[k]:'')+'</button>').join('')+'</div>'+(ks.length?'':'<div style="opacity:.7;font-size:.9rem">Aún no has encontrado nada. Busca destellos en el suelo de la ciudad.</div>')+'<button type="button" class="x">Cerrar</button>';
  d.querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{d.remove();gfdExamine(b.dataset.k);});d.querySelector('.x').onclick=()=>d.remove();document.body.appendChild(d);try{releasePointer();}catch(e){}}
gf8MenuAdd('🔍','Mis hallazgos (examinarlos)',gfdBag);

// ---------------------------------------------------------------- 14 destellos de hallazgos
function gfdStarTex(){if(GFD.fTex)return GFD.fTex;GFD.fTex=gfdCanvas(64,64,(x,W)=>{const g=x.createRadialGradient(32,32,0,32,32,30);g.addColorStop(0,'rgba(255,255,240,1)');g.addColorStop(0.2,'rgba(255,240,180,.8)');g.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=g;x.fillRect(0,0,64,64);
  x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.moveTo(32,2);x.lineTo(35,29);x.lineTo(62,32);x.lineTo(35,35);x.lineTo(32,62);x.lineTo(29,35);x.lineTo(2,32);x.lineTo(29,29);x.closePath();x.fill();});return GFD.fTex;}
function gfdFindsSetup(){if(GF8_OFF||!gf8Opt('hallazgos'))return;const z=gfdz(),d=gfdDay();if(z.fd!==d){z.fd=d;z.picked=[];}for(const F of GFD.finds){scene.remove(F.s);}GFD.finds=[];
  const L=GFD_FIND[gf8Ro()?'roma':'atenas'],P=PLACES.filter(p=>isFinite(p.x)&&p.x<8000&&gf9City(p.x,p.z)&&!/^domus_/.test(p.id));if(!P.length)return;let seed=d*9301+(gf8Ro()?7:3);const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  for(let i=0;i<8;i++){if(z.picked.includes(i))continue;const p=P[Math.floor(rnd()*P.length)],a=rnd()*TAU,r=8+rnd()*18,f=findFree(p.x+Math.cos(a)*r,p.z+Math.sin(a)*r,0.4);if(!f)continue;
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:gfdStarTex(),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:0xfff0c0}));s.scale.set(0.45,0.45,1);s.position.set(f[0],floorAt(f[0],f[1])+0.12,f[1]);s.visible=false;scene.add(s);
    GFD.finds.push({i,k:L[Math.floor(rnd()*L.length)],x:f[0],z:f[1],s,ph:rnd()*10});}}
function gfdFindTick(dt){if(!GFD.finds.length)return;const P=player,t=performance.now()/1000;
  for(let j=GFD.finds.length-1;j>=0;j--){const F=GFD.finds[j],d=Math.hypot(F.x-P.x,F.z-P.z);F.s.visible=d<32&&ui==='play'&&P.x<8000;if(!F.s.visible)continue;
    const tw=Math.max(0,Math.sin(t*2.1+F.ph))**6;F.s.material.opacity=0.25+0.75*tw;F.s.scale.setScalar(0.25+0.35*tw);if(d<1.0&&gf6Foot())gfdPick(F);}}
function gfdPick(F){const z=gfdz(),O=GFD_OBJ[F.k];scene.remove(F.s);F.s.material.dispose();GFD.finds.splice(GFD.finds.indexOf(F),1);z.picked.push(F.i);const first=!z.got[F.k];z.got[F.k]=(z.got[F.k]||0)+1;GFD.n.find++;
  if(O.coin)qjPay(1);if(first)qAdd('so',1,'Un hallazgo nuevo');save();try{sfxChime();}catch(e){}gf6Buzz(15,0.2);
  const d=document.createElement('div');d.className='gf6Card';d.id='gfdFound';d.innerHTML='<div style="font-size:48px">'+O.ic+'</div><b>'+O.n()+'</b><div style="font-size:.92rem;margin:6px 0">'+O.t()+'</div><div style="opacity:.7;font-size:.8rem">'+O.src+'</div><div style="margin-top:10px;display:flex;gap:8px;justify-content:center"><button type="button" class="e">🔍 Examinarlo</button><button type="button" class="x">Guardar</button></div>';
  const old=$('gfdFound');if(old)old.remove();document.body.appendChild(d);d.querySelector('.e').onclick=()=>{d.remove();gfdExamine(F.k);};d.querySelector('.x').onclick=()=>d.remove();setTimeout(()=>{try{d.remove();}catch(e){}},20000);}
tecla('hallazgo',40,'keydown',e=>{if(e.code!=='KeyE'||ui!=='play'||!GFD.finds.length||e.repeat)return;let best=null,bd=1.9;for(const F of GFD.finds){const d=Math.hypot(F.x-player.x,F.z-player.z);if(d<bd){bd=d;best=F;}}if(best){e.preventDefault();e.stopPropagation();gfdPick(best);}},true);

// ---------------------------------------------------------------- 11 la gente comenta cómo vas
function gfdState(){const L=[];const ro=gf8Ro();try{if(GF9.hand&&GF9.hand.hold)L.push(['nino',ro?['¿Es tu hermanito?','¡Qué bien, ya has encontrado a alguien de su familia!','No le sueltes la mano, que hay mucho carro.']:['¿Es tu hermanito?','No le sueltes la mano, que hay mucha gente.','¡Ese se ha escapado de su pedagogo, seguro!']]);}catch(e){}
  try{if(GF9.carry)L.push(['agua',['¡Cuidado, que se derrama!','Despacio, que el agua pesa.','¿No tenéis esclava para eso?']]);}catch(e){}
  try{if(typeof VIV!=='undefined'&&VIV.carry)L.push(['anfora',['¡Buen porteador!','¡No la rompas, que es vino del bueno!']]);}catch(e){}
  try{if(GFD.pipe)L.push(['musica',['¡Qué bien suena!','¡Toca otra!','Así tocaba mi abuelo en el campo.']]);}catch(e){}
  try{if(GF8.map.hold)L.push(['plano',['¿Te has perdido?','Si buscas algo, pregunta: aquí todos lo sabemos todo.']]);}catch(e){}
  try{if(typeof GF7!=='undefined'&&GF7.wet>0.55)L.push(['mojado',['¡Estás calado hasta los huesos!','¡Ponte a cubierto, que te vas a resfriar!']]);}catch(e){}
  try{if(GF9.dust>0.55)L.push(['polvo',ro?['Vienes de lejos, ¿eh? Traes media Vía Apia encima.','Unas termas no te vendrían mal.']:['Vienes de lejos, ¿eh? Traes medio camino encima.','Pásate por el gimnasio, que vas hecho un adobe.']]);}catch(e){}
  try{if(MOUNT.riding&&GF9.hd>0.5)L.push(['caballo',['Ese caballo pide un cepillo.']]);}catch(e){}
  try{if(keys.run&&gf8Speed()>6&&!MOUNT.riding)L.push(['prisa',['¿Adónde vas con tanta prisa?','¡Eh, que no es una carrera!']]);}catch(e){}return L;}
function gfdComTick(dt){const C=GFD.com;if(!gf8Opt('comentarios')||ui!=='play')return;C.t-=dt;if(C.t>0)return;C.t=4;const S=gfdState();if(!S.length)return;const now=performance.now();
  const s=S.find(x=>now-(C.last[x[0]]||-1e9)>90000);if(!s)return;let best=null,bd=8;for(const w of walkers){const g=w.g;if(!g||!g.visible||w.home)continue;const d=Math.hypot(g.position.x-player.x,g.position.z-player.z);if(d<bd&&d>1.2){bd=d;best=w;}}if(!best)return;
  C.last[s[0]]=now;C.t=18;GFD.n.com++;const g=best.g;try{g.rotation.y=Math.atan2(player.x-g.position.x,player.z-g.position.z);if(best.wait!==undefined)best.wait=Math.max(best.wait||0,2.5);}catch(e){}gf8Bubble(g,s[1][(Math.random()*s[1].length)|0],4,2.3);}

// ---------------------------------------------------------------- 13 el mochuelo / el gorrión que guía
function gfdBird(){const ro=gf8Ro(),G=new THREE.Group(),body=new THREE.Mesh(new THREE.SphereGeometry(0.12,12,10),lam(ro?'#8a6a4a':'#7a6248'));body.scale.set(1,ro?0.85:1.2,ro?1.3:1);G.add(body);
  const head=new THREE.Mesh(new THREE.SphereGeometry(ro?0.075:0.095,12,10),lam(ro?'#6a6a68':'#7a6248'));head.position.set(0,ro?0.1:0.16,ro?-0.1:-0.02);G.add(head);
  if(ro){const bk=new THREE.Mesh(new THREE.ConeGeometry(0.02,0.06,6),lam('#3a2a1a'));bk.rotation.x=-Math.PI/2;bk.position.set(0,0.1,-0.18);G.add(bk);const tail=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.01,0.12),lam('#5a4430'));tail.position.set(0,0.02,0.16);G.add(tail);}
  else{for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.03,8,6),new THREE.MeshBasicMaterial({color:'#e8c040'}));e.position.set(s*0.04,0.17,-0.09);G.add(e);const p=new THREE.Mesh(new THREE.SphereGeometry(0.014,6,4),new THREE.MeshBasicMaterial({color:'#111'}));p.position.set(s*0.04,0.17,-0.115);G.add(p);}
    for(let i=0;i<6;i++){const sp=new THREE.Mesh(new THREE.SphereGeometry(0.012,4,3),new THREE.MeshBasicMaterial({color:'#e8dcc0'}));sp.position.set((Math.random()-0.5)*0.15,0.05+Math.random()*0.12,-0.1);G.add(sp);}}
  const wm=lam(ro?'#6a5038':'#6a5440'),wl=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.012,0.1),wm),wr=wl.clone();wl.geometry=wl.geometry.clone();wl.geometry.translate(-0.1,0,0);wr.geometry=wr.geometry.clone();wr.geometry.translate(0.1,0,0);wl.position.set(-0.08,0.06,0);wr.position.set(0.08,0.06,0);G.add(wl);G.add(wr);G.userData.w=[wl,wr];G.scale.setScalar(ro?0.9:1.1);return G;}
function gfdOwlCall(x,z){gfAt(x,z,()=>{if(!aOK())return;if(gf8Ro()){try{sfxBird();}catch(e){}return;}const c=AUD.ctx,t=c.currentTime+0.02,o=c.createOscillator();o.type='sine';o.frequency.setValueAtTime(1250,t);o.frequency.exponentialRampToValueAtTime(900,t+0.28);o.connect(envGain(t,0.05,0.03,0.3));o.start(t);o.stop(t+0.4);});}
function gfdOwlTick(dt){const O=GFD.owl,P=player;if(!O){if(!gf8Opt('lechuza')||ui!=='play'||!gf6Foot()||P.x>8000||(GF9.hand&&GF9.hand.hold))return;GFD.owlT-=dt;if(GFD.owlT>0)return;GFD.owlT=30;if(Math.random()>0.3)return;
    let best=null,bd=320;for(const p of PLACES){if(!isFinite(p.x)||p.x>8000||state.places.includes(p.id)||/^domus_|^fuente_ciudad|^prog|^ro_prog/.test(p.id))continue;const d=Math.hypot(p.x-P.x,p.z-P.z);if(d>50&&d<bd){bd=d;best=p;}}if(!best)return;
    const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),f=findFree(P.x+fx*7,P.z+fz*7,0.3);if(!f)return;const g=gfdBird();g.position.set(f[0],floorAt(f[0],f[1]),f[1]);scene.add(g);
    GFD.owl={g,p:best,st:'perch',t:0,from:null,to:null,far:0,life:0};GFD.n.owl++;gfdOwlCall(f[0],f[1]);GFD.owlT=300;
    const z=gfdz();if(!z.owlTold){z.owlTold=1;save();toast(gf8Ro()?'<span class="label">Un gorrión</span><br>Te mira de lado y salta unos pasos más allá. ¿Lo sigues? (El gorrión, passer, era el pájaro de la amada de Catulo: Catulo 2 y 3).':'<span class="label">Un mochuelo</span><br>Te mira con sus ojos amarillos y vuela unos pasos más allá. ¿Lo sigues? El mochuelo, ave de Atenea, sale de día, y está en las monedas de la ciudad.');}return;}
  O.life+=dt;const g=O.g,dP=Math.hypot(g.position.x-P.x,g.position.z-P.z);O.far=dP>45?O.far+dt:0;if(O.far>30||O.life>240){O.st='leave';}
  if(O.st==='perch'){O.t+=dt;g.rotation.y=Math.atan2(P.x-g.position.x,P.z-g.position.z)+Math.PI;g.userData.w.forEach(w=>w.rotation.z=0);if(Math.random()<dt*0.5)g.children[1].rotation.y=(Math.random()-0.5)*1.2;
    const dT=Math.hypot(O.p.x-g.position.x,O.p.z-g.position.z);if(dT<12){O.st='leave';toast((gf8Ro()?'El gorrión':'El mochuelo')+' te ha traído hasta <b>'+O.p.name+'</b>.');return;}
    if(dP<5.5){const ux=(O.p.x-g.position.x)/dT,uz=(O.p.z-g.position.z)/dT,step=Math.min(dT-6,13+Math.random()*5);let f=findFree(g.position.x+ux*step,g.position.z+uz*step,0.3)||[g.position.x+ux*step,g.position.z+uz*step];
      O.from=g.position.clone();O.to=new THREE.Vector3(f[0],floorAt(f[0],f[1]),f[1]);O.st='fly';O.t=0;O.dur=Math.max(1.2,O.from.distanceTo(O.to)/7);gfdOwlCall(g.position.x,g.position.z);}}
  else if(O.st==='fly'){O.t+=dt;const k=Math.min(1,O.t/O.dur);g.position.lerpVectors(O.from,O.to,k);g.position.y+=Math.sin(k*Math.PI)*Math.min(4,O.dur*1.5);g.rotation.y=Math.atan2(O.to.x-O.from.x,O.to.z-O.from.z)+Math.PI;
    const fl=Math.sin(O.t*28)*0.9;g.userData.w[0].rotation.z=fl;g.userData.w[1].rotation.z=-fl;if(k>=1){O.st='perch';O.t=0;}}
  else if(O.st==='leave'){O.t=(O.t||0)+dt;g.position.y+=dt*4;g.position.x+=dt*6;const fl=Math.sin(performance.now()/36)*0.9;g.userData.w[0].rotation.z=fl;g.userData.w[1].rotation.z=-fl;if(g.position.y>floorAt(g.position.x,g.position.z)+30){scene.remove(g);GFD.owl=null;}}}

// ---------------------------------------------------------------- 15 canciones de trabajo
const GFD_SONG={atenas:[
   {k:'molienda',at:['demo_melite','demo_koile','demo_kollytos','demo_kydathenaion','simon','casa','demo_skambonidai'],when:()=>clock.h>=6&&clock.h<12,look:{female:true,chiton:'#c9b48a',veil:true},who:'Una mujer muele grano y canta',
    txt:'«Muele, molino, muele: que también muele Pítaco, el que reina en la gran Mitilene».',src:'Plutarco, Banquete de los siete sabios 14 (157e)',mel:[0,2,4,2,0,2,4,4]},
   {k:'golondrina',at:['pireo','pir_agora','pir_cuadricula'],when:()=>{try{return calNow().season.id==='pri'&&clock.h>8&&clock.h<18;}catch(e){return false;}},look:{chiton:'#d8cdb4',short:true,noHimation:true,scale:0.62},who:'Unos niños rodios van de puerta en puerta',
    txt:'«Ha venido, ha venido la golondrina, trayendo buenas estaciones y buenos años…». Piden higos, pan y queso a cambio de la canción. Es una costumbre de Rodas; en el Pireo viven muchos rodios.',src:'Ateneo, Banquete de los sabios VIII 360b-d',mel:[4,4,2,4,5,4,2,0]},
   {k:'remeros',at:['pir_zea','pireo'],when:()=>clock.h>7&&clock.h<19,look:{chiton:'#b8a888',short:true,noHimation:true},who:'Los remeros de una trirreme marcan el ritmo',
    txt:'«¡Óop, op! ¡Rippapái!». El grito con el que los remeros atenienses acompasaban la boga.',src:'Aristófanes, Ranas 208 y 1073',mel:[0,0,4,0,0,4]}],
 roma:[
   {k:'rexeris',at:['ro_ludus','ro_grammaticus','ro_insulae','ro_circo','ro_subura'],when:()=>clock.h>8&&clock.h<18,look:{chiton:'#d8cdb4',short:true,noHimation:true,scale:0.62},who:'Unos niños juegan y cantan',
    txt:'«¡Rex eris, si recte facies!»: «¡Serás rey si lo haces bien!». Lo cantaban los niños jugando, y Horacio lo cita como lección para los mayores.',src:'Horacio, Epístolas I 1.59-60',mel:[4,4,5,4,2,0]},
   {k:'nana',at:['ro_insulae','ro_subura','ro_compitum'],when:()=>clock.h>=19&&clock.h<23.5,look:{female:true,chiton:'#b48a6a',veil:true},who:'Desde una ventana, una nodriza canta una nana',
    txt:'«Lalla, lalla, lalla: o duérmete o mama».',src:'Escolios a Persio, Sátiras 3.18',mel:[2,0,2,0,4,2,0]}]};
function gfdHum(x,z,mel,vol){gfAt(x,z,()=>{if(!aOK())return;const c=AUD.ctx;let t=c.currentTime+0.05;const base=gf8Ro()?220:233;for(const s of mel){const f=base*Math.pow(2,[0,2,3,5,7,8][s]/12),o=c.createOscillator(),v=c.createOscillator(),vg=c.createGain();o.type='triangle';o.frequency.value=f;v.frequency.value=5.2;vg.gain.value=f*0.012;v.connect(vg).connect(o.frequency);
  const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=900;bp.Q.value=1.2;o.connect(bp).connect(envGain(t,vol||0.03,0.08,0.5));o.start(t);v.start(t);o.stop(t+0.62);v.stop(t+0.62);t+=0.46;}});}
function gfdSongTick(dt){if(!gf8Opt('canciones')||ui!=='play'||player.x>8000)return;if((GFD.sgT=(GFD.sgT||0)-dt)>0)return;GFD.sgT=3;const z=gfdz(),d=gfdDay(),P=player;
  for(const S of GFD_SONG[gf8Ro()?'roma':'atenas']){if(z.sg[S.k]===d||!S.when())continue;const p=S.at.map(id=>PLACES.find(q=>q.id===id)).find(q=>q&&isFinite(q.x)&&Math.hypot(q.x-P.x,q.z-P.z)<32);if(!p)continue;
    z.sg[S.k]=d;save();GFD.n.song++;const f=findFree(P.x+(Math.random()<0.5?-1:1)*5,P.z+4,0.5);if(!f)return;const g=makePerson(S.look);g.position.set(f[0],floorAt(f[0],f[1]),f[1]);g.rotation.y=Math.atan2(P.x-f[0],P.z-f[1]);scene.add(g);
    GFD.songs[S.k]={g,x:f[0],z:f[1]};let rep=0;const sing=()=>{if(rep++>=3||!g.parent)return;gfdHum(f[0],f[1],S.mel,0.035);if(rep===1)gf8Bubble(g,S.txt.replace(/^«([^»]*)».*$/,'«$1»'),6,2.3);setTimeout(sing,S.mel.length*460+1800);};sing();
    if(S.k==='molienda'){gf8Arm(g,-0.9,-0.9,12,0,0);}
    toast('<span class="label">'+S.who+'</span><br>'+S.txt+'<br><span class="sub">'+S.src+'</span>');
    setTimeout(()=>{try{scene.remove(g);delete GFD.songs[S.k];}catch(e){}},40000);return;}}

// ---------------------------------------------------------------- 16 tocar la siringa
const GFD_PIPE=[329.6,392,440,493.9,587.3];
function gfdPipeOpen(){if(GFD.pipe){gfdPipeClose();return;}const ro=gf8Ro();const d=document.createElement('div');d.id='gfdPipe';
  d.style.cssText='position:fixed;left:50%;bottom:calc(86px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:33;display:flex;gap:6px;align-items:flex-end;padding:8px 12px;border-radius:12px;background:rgba(26,18,12,.86);border:1px solid #d9874a;color:#f1e8d8;font:13px Alegreya,Georgia,serif';
  d.innerHTML=GFD_PIPE.map((f,i)=>'<button type="button" data-i="'+i+'" style="width:38px;height:'+(84-i*11)+'px;border-radius:6px 6px 14px 14px;border:1px solid #a57a46;background:linear-gradient(90deg,#8a6a3a,#d8b878,#8a6a3a);color:#2a1a0a;font-weight:bold;cursor:pointer;touch-action:none">'+(i+1)+'</button>').join('')+'<div style="margin-left:8px;max-width:150px;line-height:1.2">'+(ro?'Fístula (siringa)':'Siringa de Pan')+'<br><span style="opacity:.7">teclas 1-5 · Esc para guardarla</span></div>';
  document.body.appendChild(d);GFD.pipe={d,v:{},notes:0,heard:new Set()};d.querySelectorAll('button').forEach(b=>{const i=+b.dataset.i;b.onpointerdown=e=>{e.preventDefault();gfdNoteOn(i);};b.onpointerup=b.onpointerleave=()=>gfdNoteOff(i);});
  const w=AVATAR.walk;if(AVATAR.view3&&w)gf8Arm(w,-1.95,-1.95,999,0.35,-0.35);const z=gfdz();if(!z.pipeTold){z.pipeTold=1;save();toast('<span class="label">'+(ro?'La fístula':'La siringa')+'</span><br>Cañas de distinto largo unidas con cera. Según el mito, la ninfa Siringe, huyendo de Pan, se convirtió en caña, y Pan hizo con ella su flauta (Ovidio, Metamorfosis I 689-712).');}}
function gfdPipeClose(){const Q=GFD.pipe;if(!Q)return;for(const i in Q.v)gfdNoteOff(+i);Q.d.remove();GFD.pipe=null;if(GF8.arm.g===AVATAR.walk)gf8ArmFree();}
function gfdNoteOn(i){const Q=GFD.pipe;if(!Q||Q.v[i]||!aOK())return;const c=AUD.ctx,t=c.currentTime,f=GFD_PIPE[i],o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;o2.type='triangle';o2.frequency.value=f*2;const g2=c.createGain();g2.gain.value=0.08;
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.085,t+0.06);o.connect(g);o2.connect(g2).connect(g);g.connect(AUD.master);o.start(t);o2.start(t);try{gfNoise(t,'bandpass',f*3,2,0.02,0.02,0.15);}catch(e){}
  Q.v[i]={o,o2,g};Q.notes++;GFD.n.note++;const b=Q.d.querySelector('[data-i="'+i+'"]');if(b)b.style.filter='brightness(1.35)';
  for(const w of walkers){const gg=w.g;if(!gg||!gg.visible||w.home)continue;const d=Math.hypot(gg.position.x-player.x,gg.position.z-player.z);if(d<14){try{gg.rotation.y=Math.atan2(player.x-gg.position.x,player.z-gg.position.z);if(w.wait!==undefined)w.wait=Math.max(w.wait||0,4);}catch(e){}Q.heard.add(w);}}
  const z=gfdz(),day=gfdDay();if(Q.notes>=12&&Q.heard.size>=2&&z.pd!==day){z.pd=day;qAdd('kl',1,'Tocar para la gente');toast('La gente se para a escucharte. Alguien aplaude.');try{const w=[...Q.heard][0];gf8Bubble(w.g,'¡Muy bien!',3,2.3);}catch(e){}}}
function gfdNoteOff(i){const Q=GFD.pipe;if(!Q||!Q.v[i])return;const V=Q.v[i],t=AUD.ctx.currentTime;V.g.gain.cancelScheduledValues(t);V.g.gain.setValueAtTime(Math.max(0.0001,V.g.gain.value),t);V.g.gain.exponentialRampToValueAtTime(0.0001,t+0.25);V.o.stop(t+0.3);V.o2.stop(t+0.3);delete Q.v[i];
  const b=Q.d.querySelector('[data-i="'+i+'"]');if(b)b.style.filter='';}
tecla('siringa',72,'keydown',e=>{if(!GFD.pipe)return;const m=/^(Digit|Numpad)([1-5])$/.exec(e.code);if(m){e.preventDefault();e.stopPropagation();if(!e.repeat)gfdNoteOn(+m[2]-1);return;}if(e.code==='Escape'||e.code==='Comma'){e.preventDefault();e.stopPropagation();gfdPipeClose();}},true);
tecla('siringa',72,'keyup',e=>{if(!GFD.pipe)return;const m=/^(Digit|Numpad)([1-5])$/.exec(e.code);if(m){e.preventDefault();e.stopPropagation();gfdNoteOff(+m[2]-1);}},true);
gf8MenuAdd('🎶',()=>gf8Ro()?'Tocar la fístula':'Tocar la siringa',gfdPipeOpen);

// ---------------------------------------------------------------- 17 aguzar el oído
function gfdListen(){if(GFD.listen)return;GFD.n.listen++;const P=player,S=[];const add=(x,y,z,ic,t)=>{if(Math.hypot(x-P.x,z-P.z)<85)S.push({x,y,z,ic,t});};
  try{const H=GF9.hand;if(H&&!H.hold&&!H.done)add(H.P.g.position.x,H.P.g.position.y+1.2,H.P.g.position.z,'😢','un niño llora');}catch(e){}
  for(const n of npcObjs){if(n.hidden||!n.g||!n.g.visible)continue;add(n.x,(n.g.position.y||0)+2,n.z,'🗣',n.data&&n.data.name||'una voz');}
  try{for(const p of gf9Fountains())add(p.x,floorAt(p.x,p.z)+1.5,p.z,'💧','agua');}catch(e){}
  for(const k in GFD.songs){const s=GFD.songs[k];add(s.x,floorAt(s.x,s.z)+2,s.z,'🎵','canción');}
  try{if(GFD.owl)add(GFD.owl.g.position.x,GFD.owl.g.position.y+0.5,GFD.owl.g.position.z,gf8Ro()?'🐦':'🦉',gf8Ro()?'un gorrión':'un mochuelo');}catch(e){}
  try{if(MOUNT.g&&MOUNT.g.visible&&!MOUNT.riding)add(MOUNT.g.position.x,MOUNT.g.position.y+2,MOUNT.g.position.z,'🐴','tu caballo');}catch(e){}
  try{let n=0;for(const w of walkers){if(n>=5)break;const g=w.g;if(!g||!g.visible||!w.barks)continue;if(Math.hypot(g.position.x-P.x,g.position.z-P.z)<40){add(g.position.x,g.position.y+2,g.position.z,'💬','conversación');n++;}}}catch(e){}
  const box=document.createElement('div');box.id='gfdEar';box.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:22;background:radial-gradient(ellipse at 50% 50%,transparent 45%,rgba(10,8,20,.45) 100%)';document.body.appendChild(box);
  for(const s of S){s.el=document.createElement('div');s.el.style.cssText='position:absolute;transform:translate(-50%,-50%);text-align:center;color:#f1e8d8;font:12px Alegreya,Georgia,serif;text-shadow:0 1px 3px #000;transition:opacity .3s';s.el.innerHTML='<div style="font-size:22px">'+s.ic+'</div>'+s.t;box.appendChild(s.el);}
  if(AUD.master&&aOK())AUD.master.gain.setTargetAtTime(0.25,AUD.ctx.currentTime,0.3);GFD.listen={box,S,t:7};
  try{const H=GF9.hand;if(H&&!H.hold&&!H.done)gfAt(H.P.g.position.x,H.P.g.position.z,()=>{const c=AUD.ctx,t=c.currentTime+0.3;for(let i=0;i<3;i++){const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(520,t+i*0.35);o.frequency.linearRampToValueAtTime(380,t+i*0.35+0.3);const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=1100;o.connect(f).connect(envGain(t+i*0.35,0.04,0.03,0.3));o.start(t+i*0.35);o.stop(t+i*0.35+0.4);}});}catch(e){}
  if(!S.length)toast('Escuchas con atención… pero aquí solo se oye el viento.');}
function gfdListenTick(dt){const L=GFD.listen;if(!L)return;L.t-=dt;const v=new THREE.Vector3();for(const s of L.S){v.set(s.x,s.y,s.z).project(camera);const on=v.z<1&&Math.abs(v.x)<1.1&&Math.abs(v.y)<1.1;s.el.style.opacity=on?String(Math.max(0.35,1-Math.hypot(s.x-player.x,s.z-player.z)/90)):'0';s.el.style.left=((v.x+1)/2*innerWidth)+'px';s.el.style.top=((1-v.y)/2*innerHeight)+'px';}
  if(L.t<=0||ui!=='play'){L.box.remove();GFD.listen=null;if(AUD.master&&AUD.ctx)AUD.master.gain.setTargetAtTime(AUD_ON?0.6:0,AUD.ctx.currentTime,0.4);}}
gf8MenuAdd('👂','Aguzar el oído',gfdListen);

// ---------------------------------------------------------------- 20 te saludan por tu nombre
function gfdGreetTick(dt){if(!gf8Opt('saludos')||ui!=='play')return;if((GFD.grT=(GFD.grT||0)-dt)>0)return;GFD.grT=1;const nm=state.pj&&state.pj.name;if(!nm)return;const now=performance.now(),ro=gf8Ro();if(now-(GFD.grLast||0)<20000)return;
  for(const n of npcObjs){if(n.hidden||!n.g||!n.g.visible||!n.data||!(state.lessons||[]).includes(n.data.id))continue;const d=Math.hypot(n.x-player.x,n.z-player.z);if(d>7||d<1.5)continue;if(now-(GFD.greetT[n.data.id]||-1e9)<240000)continue;
    GFD.greetT[n.data.id]=now;GFD.grLast=now;GFD.n.greet++;GFD.greet={n,t:now};try{n.g.rotation.y=Math.atan2(player.x-n.x,player.z-n.z);gf8Arm(n.g,null,-2.6,1.4,0,-0.25);}catch(e){}
    const L=ro?['¡Salve, '+nm+'!','¡'+nm+'! ¡Salve! ¿Qué tal todo?','¡Ave, '+nm+'!']:['¡Khaîre, '+nm+'!','¡'+nm+'! ¡Alégrate!','¡Salud, '+nm+'! ¿Qué te trae por aquí?'];gf8Bubble(n.g,L[(Math.random()*L.length)|0],3.5,2.4);return;}}
{const f=gf6Wave;gf6Wave=function(){const r=f.apply(this,arguments);try{const G=GFD.greet;if(G&&performance.now()-G.t<8000&&Math.hypot(G.n.x-player.x,G.n.z-player.z)<10){GFD.greet=null;gf8Arm(G.n.g,-2.6,null,1.2,0.25,0);gf8Bubble(G.n.g,gf8Ro()?'¡Me alegra verte!':'¡Me alegra verte!',3,2.4);
  const z=gfdz(),d=gfdDay();if(z.gd!==d){z.gd=d;qAdd('eu',1,'Devolver un saludo');save();}}}catch(e){}return r;};}

// ---------------------------------------------------------------- arranque y bucle
QJ_SETUP.push(['gfd',()=>{gfdFindsSetup();}]);
slowTick(function(){try{if(gf8On()&&QJ.ready&&gfdz().fd!==gfdDay())gfdFindsSetup();}catch(e){}},30000,'441_hallazgos');
gfHook('441_game_feel_10',function(dt){if(!gf8On()||!dt)return;try{gfdFindTick(dt);gfdComTick(dt);gfdOwlTick(dt);gfdSongTick(dt);gfdListenTick(dt);gfdGreetTick(dt);if(GFD.pipe&&ui!=='play')gfdPipeClose();}catch(e){GFD.err=String(e&&e.message||e).slice(0,140);}});
function gfdReport(){if(GF8_OFF)return 'Game feel 10: apagado';const N=GFD.n,z=state?gfdz():{got:{}};return 'Game feel 10: examinados '+N.ex+' · hallazgos '+N.find+' (en el suelo '+GFD.finds.length+', tipos '+Object.keys(z.got||{}).length+') · comentarios '+N.com+' · pájaro guía '+N.owl+(GFD.owl?' ('+GFD.owl.st+')':'')+' · canciones '+N.song+' · notas '+N.note+' · oído '+N.listen+' · saludos '+N.greet+(GFD.err?' · error: '+GFD.err:'');}
