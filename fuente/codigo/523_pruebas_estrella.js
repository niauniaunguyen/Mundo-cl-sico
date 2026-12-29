// ============================================================ LAS PRUEBAS ESTRELLA (v545; propuesta 9 de diversión, tanda 5)
// Una por modo, con tres niveles, rivales, medallas y marcas propias:
//   Atenas: la carrera del apobátes (saltar del carro en marcha, correr con el escudo y volver a subir) por la Vía Panatenaica.
//   Roma: la carrera de cuadrigas en el Circo Máximo (sustituye a la de 175, que se corría a pie o a caballo; con ?esr=0 vuelve).
//   Tebas: la regata de las barcas del Nilo (boga al compás, corriente, bancos de arena).
// Mientras dura, el juego cree que vas en barca (BOAT.on): boatTick mueve, esrCam mira desde atrás, y salto = remar, saltar, subir.
// Nadie se hace daño: si vuelcas, los mozos enderezan el carro; si tropiezas, te levantas.
// Partida: state.esr={apobates|cuadrigas|regata:{n, lv:[{t,m,p}×3], fac}}. Prefijo esr, objeto ESR. ?esr=0 lo quita.
// Prueba: esrBot(nivel, destreza 0..1) corre una entera de golpe, sin dibujar, y da el resultado; esrReport().
const ESR={on:RTO.on&&!/[?&]esr=0/.test(location.search),E:null,N:null,v:null,ult:null,C:{x:0,y:0,z:0,a:0,k:0},G:{}};
const ESR_T={
 atenas:{id:'apobates',t:'La carrera del apobátes',at:'dipilon',n:'Teógenes',s:'dueño de un carro',look:{chiton:'#d8cfb8',beard:true,short:false},
  q:'«Mi apobátes se ha torcido el tobillo, el carro ya está enganchado y tú tienes cara de correr. Es fácil de contar: mi auriga conduce y tú vas de pie, con casco y escudo. En la raya, saltas en marcha. Corres al lado. En la otra raya, vuelves a subir. Y el último trecho, a pie hasta la meta. Con el casco puesto, nadie pregunta de quién eres.»',
  nv:[['Entrenamiento','desde el Ágora, un salto'],['Las Panateneas','desde el Dípilon, dos saltos'],['Contra los mejores','desde el Dípilon, tres saltos']],
  f:'Teógenes te quita el casco y te mira la cara. «Pues no te conocía. Pero ya te conozco».',
  h:'El <i>apobátes</i>, «el que baja», es una prueba de las Panateneas: un hombre armado salta de un carro en marcha, corre a su lado y vuelve a subir. En el friso del Partenón, tallado hace unos sesenta años, hay una fila entera de estos carros. La meta estaba en el Ágora o al pie del Eleusinion. <i>Hoy</i> sabemos por un discurso atribuido a Demóstenes, algo posterior, que solo podían competir ciudadanos: que te dejen correr a ti es cosa del juego.'},
 roma:{id:'cuadrigas',t:'Cuadrigas en el Circo Máximo',at:null,n:'Félix',s:'auriga de los Verdes',
  q:'«Hoy entrenamos, y te presto cuatro caballos y un carro que pesa menos que tú. Escucha: en la recta, látigo al aire; antes de la meta, frena; y en la curva, pegado a la espina, pero sin tocarla. Quien entra deprisa, sale abierto. Quien roza la meta, naufraga. ¿De qué color te visto?»',
  nv:[['Entrenamiento','una vuelta'],['Día de juegos','dos vueltas'],['La gran carrera','tres vueltas']],
  f:'Félix da de beber a los caballos antes que a ti. «Primero ellos. Tú solo ibas de pie».',
  h:'Las carreras de verdad son de siete vueltas, que se cuentan con siete huevos y siete delfines sobre la espina. Hay cuatro facciones: rojos, blancos, verdes y azules. El auriga se ata las riendas a la cintura y lleva un cuchillo para cortarlas si el carro vuelca, lo que la gente llama «naufragio»: muchos murieron así. En el Circo caben, según Plinio, doscientas cincuenta mil personas (<i>Historia natural</i> XXXVI 102).'},
 tebas:{id:'regata',t:'La regata del Nilo',at:'puerto',n:'Pentauret',s:'patrón de una barca de remos',look:{},
  q:'«Los de la otra orilla dicen que reman mejor. ¡Los de la otra orilla! Tengo diez remeros y me falta quien lleve el timón y marque la boga. Tú gritas, ellos reman. Si gritas a tiempo, la barca vuela. Si no, se dan con los remos en la espalda. Pasa entre los postes y ojo a la arena.»',
  nv:[['Con la corriente','río abajo'],['Ida y vuelta','río abajo y vuelta'],['La apuesta de las dos orillas','ida y vuelta, más larga']],
  f:'Los remeros se dejan caer al agua, muertos de risa. Pentauret cuenta lo ganado: tres panes y una jarra de cerveza.',
  h:'No se conoce ninguna regata con reglas en el Egipto de estos años: esta es una apuesta entre barqueros, y es inventada. Lo que sí se conserva es el orgullo de remar. En una estela junto a la Esfinge, el rey Amenhotep II presume de haber remado tres <i>iteru</i>, unos treinta kilómetros, cuando a sus doscientos hombres se les acababan las fuerzas a mitad del primero. El río corre hacia el norte: bajar cuesta poco, y subir, mucho.'}};
const ESR_F=[['rojos','#a8392b'],['blancos','#e8e2d4'],['verdes','#3f7a3a'],['azules','#2f4c86']];
const esrD=()=>ESR_T[MODE],esrP=n=>['','1.º','2.º','3.º','4.º'][n]||n+'.º',esrM=p=>p===1?3:p===2?2:p===3?1:0;
function esrZ(id){if(!state.esr||typeof state.esr!=='object')state.esr={};const z=state.esr[id]||(state.esr[id]={n:0,lv:[]});while(z.lv.length<3)z.lv.push({t:0,m:0,p:0});return z;}
const esrAbre=(z,i)=>i===0||z.lv[i-1].m>=2;

// ---------------------------------------------------------------- modelos: cada carro, cinco mallas; cada barca, tres
function esrFunde(root){root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),P=[],N=[],C=[],v=new THREE.Vector3(),nm=new THREE.Matrix3(),m=new THREE.Matrix4();
  root.traverse(o=>{if(!o.isMesh||!o.visible)return;const M=Array.isArray(o.material)?o.material[0]:o.material,g=o.geometry,p=g.attributes.position,n=g.attributes.normal,ix=g.index,c=M.color||{r:1,g:1,b:1};if(!p||M.transparent)return;
    const q=a=>!a.normalized?1:(a.array||a.data.array).BYTES_PER_ELEMENT===1?1/127:1/32767,kp=q(p),kn=n?q(n):1,vc=M.vertexColors&&g.attributes.color;m.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(m);
    for(let i=0,k=ix?ix.count:p.count;i<k;i++){const j=ix?ix.getX(i):i;v.set(p.getX(j)*kp,p.getY(j)*kp,p.getZ(j)*kp).applyMatrix4(m);P.push(v.x,v.y,v.z);if(n)v.set(n.getX(j)*kn,n.getY(j)*kn,n.getZ(j)*kn).applyMatrix3(nm).normalize();else v.set(0,1,0);N.push(v.x,v.y,v.z);
      if(vc&&!vc.normalized)C.push(c.r*vc.getX(j),c.g*vc.getY(j),c.b*vc.getZ(j));else C.push(c.r,c.g,c.b);}});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return g;}
const esrMat=()=>ESR.mat||(ESR.mat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));
function esrMalla(g){const m=new THREE.Mesh(g,esrMat());m.castShadow=true;m.userData.noMerge=m.userData.noInst=m.userData.noCol=1;return m;}
const esrAd=(g,ge,c,x,y,z,f)=>{const o=new THREE.Mesh(ge,new THREE.MeshLambertMaterial({color:c}));o.position.set(x,y,z);if(f)f(o);g.add(o);return o;};
function esrPersona(c,brazos){const p=makePerson(Object.assign({noVary:true,short:true,noHimation:true,border:null},c));const a=p.userData.arms;if(a)a.forEach((b,i)=>{b.rotation.x=brazos;b.rotation.z=(i?-1:1)*0.12;});return p;}
function esrCarro(col,o){const g=new THREE.Group(),K=new THREE.Group(),pel=['#5a3a22','#d8cfc0','#3a2a1e','#8a6a4a'],pat=[0,1,2,3].map(()=>new THREE.Group());let py=1.2,pz=[0.75,-0.75];g.userData.noMerge=1;
  for(let i=0;i<4;i++){const h=new THREE.Group(),x=-1.29+i*0.86;h.position.set(x,0,2.75);h.scale.setScalar(0.92);const co=pel[(i+(o.k||0))%4];let L;
    if(GLB.ok){L=animalGLB('A_horse',h,co,co==='#d8cfc0'?'#8a7a68':'#1e140e');}
    else{esrAd(h,new THREE.BoxGeometry(0.6,0.75,1.9),co,0,1.5,0);esrAd(h,new THREE.BoxGeometry(0.3,0.9,0.35),co,0,2.1,0.95,q=>{q.rotation.x=0.5;});L=[[0.2,0.75],[-0.2,0.75],[0.2,-0.75],[-0.2,-0.75]].map(q=>{const w=new THREE.Group();w.position.set(q[0],1.2,q[1]);esrAd(w,new THREE.BoxGeometry(0.14,1.2,0.14),'#1e140e',0,-0.6,0);h.add(w);return w;});}
    py=L[0].position.y*0.92;L.forEach((l,j)=>{const w=new THREE.Group();w.position.set(x+l.position.x*0.92,0,0);w.scale.setScalar(0.92);pz[j>>1]=2.75+l.position.z*0.92;h.remove(l);l.position.set(0,0,0);w.add(l);pat[j].add(w);});
    esrAd(h,new THREE.BoxGeometry(0.7,0.1,0.14),col,0,1.72,0.5);K.add(h);}
  // la caja: suelo, barandilla curva de cuero, lanza y yugo
  esrAd(K,new THREE.BoxGeometry(1.3,0.08,1),'#7a5230',0,0.62,0);esrAd(K,new THREE.CylinderGeometry(0.66,0.62,0.72,14,1,true,-Math.PI/2,Math.PI),col,0,1.0,0);
  for(const s of[-1,1])esrAd(K,new THREE.BoxGeometry(0.05,0.55,0.75),col,s*0.65,0.92,-0.1);esrAd(K,new THREE.TorusGeometry(0.66,0.03,5,14,Math.PI),'#c9a24a',0,1.37,0,q=>{q.rotation.x=Math.PI/2;});
  esrAd(K,new THREE.CylinderGeometry(0.045,0.05,3,6),'#6a4426',0,0.95,1.9,q=>{q.rotation.x=Math.PI/2-0.17;});esrAd(K,new THREE.CylinderGeometry(0.04,0.04,2.9,6),'#6a4426',0,1.66,3.15,q=>{q.rotation.z=Math.PI/2;});esrAd(K,new THREE.CylinderGeometry(0.05,0.05,1.7,6),'#4a3320',0,0.52,-0.1,q=>{q.rotation.z=Math.PI/2;});
  for(const x of[-0.86,0.86])esrAd(K,new THREE.CylinderGeometry(0.012,0.012,3.2,3),'#3a2618',x*0.55,1.62,1.7,q=>{q.rotation.x=Math.PI/2;q.rotation.z=x*0.25;});   // riendas
  const d=esrPersona(o.aur,-1.15);d.position.set(o.dx||0,0.66,0.1);K.add(d);g.add(esrMalla(esrFunde(K)));
  g.userData.pat=pat.map((p,i)=>{const m=esrMalla(esrFunde(p));m.position.set(0,py,pz[i>>1]);g.add(m);return m;});
  const R=new THREE.Group(),nr=MODE==='roma'?8:4;for(const s of[-1,1]){esrAd(R,new THREE.TorusGeometry(0.47,0.05,6,20),'#4a3320',s*0.82,0,0,q=>{q.rotation.y=Math.PI/2;});for(let i=0;i<nr/2;i++)esrAd(R,new THREE.BoxGeometry(0.05,0.92,0.06),'#7a5230',s*0.82,0,0,q=>{q.rotation.x=i*TAU/nr;});}
  const r=g.userData.rue=esrMalla(esrFunde(R));r.position.set(0,0.52,-0.1);g.add(r);return g;}
function esrMueveCarro(g,v,dt){const u=g.userData;u.ph=(u.ph||0)+dt*(5+v*0.62)*(v>0.6?1:0);const a=Math.min(0.75,v*0.05);[0.4,0,Math.PI+0.4,Math.PI].forEach((f,i)=>{u.pat[i].rotation.x=Math.sin(u.ph+f)*a;});u.rue.rotation.x+=v*dt/0.52;}
function esrBarca(col,k){const g=new THREE.Group(),K=new THREE.Group(),n=18,m=7,LL=12.5,W=1.05,pos=[],ix=[],bo=u=>0.5+1.15*Math.pow(Math.abs(u),3.2);g.userData.noMerge=1;
  for(let i=0;i<=n;i++){const u=2*i/n-1,w=W*Math.pow(Math.max(0,1-u*u),0.55)+0.04,q=-0.45+1.5*Math.pow(Math.abs(u),3.4),b=bo(u);for(let j=0;j<=m;j++){const a=Math.PI*(j/m-0.5);pos.push(Math.sin(a)*w,b-(b-q)*Math.cos(a),u*LL/2);}}
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;ix.push(a,a+1,b,b,a+1,b+1);}const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));h.setIndex(ix);h.computeVertexNormals();esrAd(K,h,'#a5784a',0,0,0);
  esrAd(K,new THREE.BoxGeometry(1.7,0.05,8.4),'#c09a62',0,0.2,0);for(const s of[-1,1]){esrAd(K,new THREE.BoxGeometry(0.07,0.14,7),col,s*1.02,0.55,0);esrAd(K,new THREE.ConeGeometry(0.2,0.75,7),col,0,2,s*6.25);}
  esrAd(K,new THREE.CylinderGeometry(0.03,0.03,2.6,5),'#6a4426',0,1.6,-5.1);esrAd(K,new THREE.BoxGeometry(0.03,0.5,1.1),col,0,2.6,-5.7);esrAd(K,new THREE.CylinderGeometry(0.05,0.05,4.2,5),'#6a4426',0.75,0.7,-5.6,q=>{q.rotation.x=0.85;});esrAd(K,new THREE.BoxGeometry(0.06,1.1,0.42),'#6a4426',0.75,-0.7,-7,q=>{q.rotation.x=0.85;});
  const t=esrPersona({chiton:'#f4eee0',skin:'#9a6844',hair:'#1c1612'},-0.9);t.position.set(0,0.42,-4.3);K.add(t);g.add(esrMalla(esrFunde(K)));
  if(!ESR.G.rem){const p=new THREE.Group();p.add(esrPersona({chiton:'#efe6d0',skin:'#8a5a3a',hair:'#1c1612'},-1.25));ESR.G.rem=esrFunde(p);ESR.G.rem.translate(0,-0.98,0);const r=new THREE.Group();esrAd(r,new THREE.CylinderGeometry(0.035,0.035,3.7,5),'#7a5230',1.05,0,0,q=>{q.rotation.z=Math.PI/2;});esrAd(r,new THREE.BoxGeometry(0.8,0.04,0.24),'#b98a54',2.9,0,0);ESR.G.remo=esrFunde(r);}
  const I=(ge,c)=>{const im=new THREE.InstancedMesh(ge,esrMat(),c);im.frustumCulled=false;im.castShadow=true;im.userData.noMerge=im.userData.noInst=im.userData.noCol=1;g.add(im);return im;};g.userData.gen=I(ESR.G.rem,10);g.userData.rem=I(ESR.G.remo,10);esrReman(g,0);return g;}
const _eO=new THREE.Object3D();
// una palada: ph 0..0,45 el remo va en el agua (cuerpo atrás), 0,45..1 vuelve por el aire
function esrReman(g,ph){const u=g.userData,a=ph<0.45?-0.5+ph/0.45:0.5-(ph-0.45)/0.55,agua=ph<0.45;for(let i=0;i<10;i++){const s=i%2?1:-1,z=2.6-(i>>1)*1.35;_eO.position.set(s*0.5,0.5,z);_eO.rotation.set(a*0.62,Math.PI,0,'XYZ');_eO.scale.set(1,1,1);_eO.updateMatrix();u.gen.setMatrixAt(i,_eO.matrix);   // con remos se boga mirando a popa, como en los relieves de Deir el-Bahari; quien mira a proa es el timonel
    _eO.position.set(s*1.0,0.72,z-0.5);_eO.rotation.set(0,(s<0?Math.PI:0)+s*a*0.75,agua?-0.3:-0.08,'YXZ');_eO.updateMatrix();u.rem.setMatrixAt(i,_eO.matrix);}u.gen.instanceMatrix.needsUpdate=u.rem.instanceMatrix.needsUpdate=true;}
function esrTira(g){if(g){scene.remove(g);g.traverse(o=>{if(o.isMesh&&o.geometry&&o.material===ESR.mat&&!Object.values(ESR.G).includes(o.geometry))o.geometry.dispose();});}}

// ---------------------------------------------------------------- empezar, acabar, dejarlo
function esrGo(nv,bot){const D=esrD();if(!D||!ESR.on||ACX.act||ui!=='play')return false;const z=esrZ(D.id),E={id:'estrella',D,nv,soft:acxCaza()!=='si',bot:bot||null,f:0,c:3.2,c0:0,t:0,msg:'',mt:0,rv:[],gr:new THREE.Group(),v0:{x:player.x,z:player.z,yaw:player.yaw,v3:AVATAR.view3},tick(dt){if(E.f===3)E.c-=dt;esrPanel(E);},fin(){esrQuita(E);}};
  if(D.id==='cuadrigas'&&!ROMA.circus)return false;ACX.act=E;E.gr.userData.noMerge=1;const pon=()=>{if(ACX.act!==E)return;try{if(MOUNT.riding)dismount();}catch(e){}if(!bot&&(clock.h<6.5||clock.h>18.5)){addHours((8-clock.h+24)%24);toast('De noche no se corre. Esperas a que amanezca.');}
    scene.add(E.gr);({apobates:apoMonta,cuadrigas:cuaMonta,regata:regMonta})[D.id](E,z);FLY.on=false;Object.assign(BOAT,{on:true,sea:false,r:null,g:null});AVATAR.view3=true;keys.w=keys.a=keys.s=keys.d=false;player.vy=0;ESR.E=E;document.body.classList.add('esrOn');ESR.C.k=0;E.paso(E,0);esrLleva(E);E.f=1;};
  bot?pon():rtoFade(pon);return true;}
function esrQuita(E){document.body.classList.remove('esrOn');if(ESR.E===E){ESR.E=null;BOAT.on=false;AVATAR.view3=E.v0.v3;const p=player,q=findFree(E.v0.x,E.v0.z,0.6);p.x=q[0];p.z=q[1];p.feet=floorAt(p.x,p.z);p.camY=p.feet+p.eye;p.vy=0;p.yaw=E.v0.yaw;p.pitch=0;try{GF.vx=GF.vz=0;AVATAR.lx=null;}catch(e){}if(E.sale)E.sale();}esrTira(E.gr);}
function esrDi(E,t,s){E.msg=t;E.mt=E.t+(s||2.6);}
// quién va delante: la distancia hecha; quien ya ha llegado, por orden de llegada
function esrPuesto(E){return 1+E.rv.filter(r=>r.fin?!E.fin1||r.fin<E.fin1:!E.fin1&&r.pr>E.pr).length;}
function esrLlega(E){E.fin1=E.t;const p=esrPuesto(E),m=esrM(p),z=esrZ(E.D.id),a=z.lv[E.nv],t=Math.round(E.t*10)/10,rec=!a.t||t<a.t,prim=!z.n,antes=esrAbre(z,Math.min(2,E.nv+1));E.f=3;E.c=20;E.pos=p;
  if(E.bot){ESR.ult={nv:E.nv,p,t,rv:E.rv.map(r=>r.fin?+r.fin.toFixed(1):'~'+Math.round(r.pr)),pr:Math.round(E.pr),g:E.gol||0};acxPara();return;}
  const up=Math.max(0,m-a.m);z.n++;if(rec)a.t=t;a.m=Math.max(a.m,m);a.p=a.p?Math.min(a.p,p):p;try{if(E.D.id==='cuadrigas'){const q=dynz();q.circ=(q.circ||0)+1;}}catch(e){}
  acxPaga((prim?4:0)+up*(2+E.nv),E.D.id==='regata'?'so':'ar',Math.max(1,up),E.D.t);E.res='Llegas '+esrP(p)+(m?' · '+rtoN(m):'');const ab=E.nv<2&&!antes&&esrAbre(z,E.nv+1);
  E.msg=(rec&&!prim?'Tu mejor marca. ':a.t?'Tu mejor: '+rtoT(a.t)+'. ':'')+(ab?'Se abre el nivel «'+E.D.nv[E.nv+1][0]+'».':m<2&&E.nv<2?'Para abrir el nivel siguiente, llega 1.º o 2.º.':'');
  try{m>1?sfxLyre(330,[0,4,7,12,16],0.07,0.13):sfxWhistle();}catch(e){}try{nlog('estrella',E.D.id+' · '+E.D.nv[E.nv][0]+' · '+esrP(p)+' · '+rtoT(t));}catch(e){}
  toast('<span class="label">'+E.D.t+'</span><br>'+E.D.f+(prim?'<br><small>'+E.D.h+'</small>':''));try{save();}catch(e){}}
function esrPanel(E){if(E.f===0){acxHud({t:E.D.t,m:'Preparando la salida…'});return;}const dejar=['3','Dejarlo',()=>acxPara()];
  if(E.f===3){acxHud({t:E.res,n:rtoT(E.fin1),m:E.msg,b:[['1','Otra vez',()=>{const n=E.nv;acxPara();esrGo(n);}],['2','Elegir nivel',()=>{acxPara();esrDlg();}],['3','Acabar',()=>acxPara()]]});if(E.c<=0)acxPara();return;}
  const h=E.panel(E);if(E.f===1){const n=Math.ceil(E.c);acxHud({t:E.D.t,n:n>0?String(Math.min(3,n)):'¡Ya!',m:h.ini,b:[dejar]});return;}
  acxHud({t:esrP(esrPuesto(E))+' de '+(E.rv.length+1)+' · '+rtoT(E.t),n:h.n,g:h.g,m:E.t<E.mt?E.msg:h.m||'',b:(h.b||[]).concat([dejar])});}
const esrGiro=()=>clamp((keys.d?1:0)-(keys.a?1:0)+(typeof joy!=='undefined'?joy.x:0),-1,1),esrGas=()=>clamp((keys.w?1:0)-(keys.s?1:0)-(typeof joy!=='undefined'?joy.y:0),-1,1);
function esrLleva(E){const p=player,V=E.V;p.x=V.x;p.z=V.z;p.feet=V.y;BOAT.y=V.y;p.vy=0;p.grounded=true;p.yaw=wrapA(V.a+Math.PI);p.pitch=0;}
function esrTick(E,dt){if(E.f===1){E.c-=dt;const n=Math.ceil(E.c);if(n!==E.c0&&n>0&&n<4){E.c0=n;try{sfxTap();}catch(e){}}if(E.c<=0){E.f=2;try{sfxWhistle();}catch(e){}}E.paso(E,0);}
  else{if(E.f===2){E.t+=dt;if(E.t>420){acxPara();return;}if(E.bot)E.robot(E,dt);}E.paso(E,dt);}if(ESR.E===E)esrLleva(E);}
function esrPulsa(){const E=ESR.E;if(!E||E.f!==2)return;if(E.pulsa)E.pulsa(E);}
// la cámara, desde atrás y un poco alta; llega suave
function esrCam(E){const C=ESR.C,V=E.V,k=C.k?0.12:1,b=E.cam[0],u=E.cam[1];C.k=1;C.a+=wrapA(V.a-C.a)*(k===1?1:0.09);C.x=V.x-Math.sin(C.a)*b;C.z=V.z-Math.cos(C.a)*b;const y=Math.max(V.y+u,terrainH(C.x,C.z)+1.4);C.y=k===1?y:C.y+(y-C.y)*0.15;camera.position.set(C.x,C.y,C.z);camera.lookAt(V.x+Math.sin(V.a)*5,V.y+1.1,V.z+Math.cos(V.a)*5);}

// ---------------------------------------------------------------- ROMA: la cuadriga
const CUA={L:172,r0:20,ri:8.8,ro:39};
function cuaS(x,z){const L=CUA.L,A=Math.PI*CUA.r0;if(Math.abs(x)<=L)return z>0?x+L:2*L+A+L-x;if(x>L)return 2*L+(Math.PI/2-Math.atan2(z,x-L))*CUA.r0;const p=((-Math.PI/2-Math.atan2(z,x+L))%TAU+TAU)%TAU;return 4*L+A+p*CUA.r0;}
const CUA_P=4*CUA.L+TAU*CUA.r0;
function cuaEn(s,r){const L=CUA.L,A=Math.PI*CUA.r0;s=((s%CUA_P)+CUA_P)%CUA_P;if(s<2*L)return[-L+s,r,Math.PI/2,0];s-=2*L;if(s<A){const t=Math.PI/2-s/CUA.r0;return[L+Math.cos(t)*r,Math.sin(t)*r,Math.atan2(Math.sin(t),-Math.cos(t)),1];}s-=A;if(s<2*L)return[L-s,-r,-Math.PI/2,0];s-=2*L;const t=-Math.PI/2-s/CUA.r0;return[-L+Math.cos(t)*r,Math.sin(t)*r,Math.atan2(Math.sin(t),-Math.cos(t)),1];}
const cuaR=(x,z)=>Math.hypot(x-clamp(x,-CUA.L,CUA.L),z);
function cuaMonta(E,z){const f=z.fac===undefined?2:z.fac,G=ROMA.circus;E.vu=E.nv+1;E.cam=[9,4.3];E.cq=ROMA.chariots.map(c=>c.g.visible);const orden=[f,...[0,1,2,3].filter(i=>i!==f)];
  const mk=(i,r,k)=>{const g=esrCarro(ESR_F[i][1],{k,aur:{chiton:ESR_F[i][1],hair:'#2a1e16',skin:'#b07a50'}});E.gr.add(g);return{g,i,r,s:0,v:0,cr:0};};
  const lin=[19,13,25,31];const me=mk(orden[0],lin[0],0);E.k=me;E.x=-150;E.z=19;E.a=Math.PI/2;E.d=E.a;E.v=0;E.st=1;E.cr=0;E.su=cuaS(E.x,E.z);E.s00=E.su;E.pr=0;E.vl=0;
  const top=[[15.6,16.3,17],[17,17.8,18.6],[17.8,18.7,19.6]][E.nv];E.rv=[1,2,3].map(j=>Object.assign(mk(orden[j],lin[j],j),{s:E.su,pr:0,vt:top[j-1]*(E.soft?0.93:1),ln:lin[j],obj:11+j*2.4,ph:j*2.1}));
  E.V={x:0,y:0,z:0,a:0};E.paso=cuaPaso;E.panel=cuaPanel;E.robot=cuaRobot;E.sale=()=>{};}
function cuaPon(g,x,z,a){const G=ROMA.circus,w=G.cr(x,z);g.position.set(w[0],floorAt(w[0],w[1]),w[1]);g.rotation.y=a+G.CA;return w;}
function cuaPaso(E,dt){for(const c of ROMA.chariots)c.g.visible=false;const run=E.f===2,r=cuaR(E.x,E.z),B=E.bot;
  if(E.cr>0){E.cr-=dt;E.v=0;if(E.cr<=0){const q=cuaEn(cuaS(E.x,E.z),r<20?13:33);E.x=q[0];E.z=q[1];E.a=E.d=q[2];esrDi(E,'¡Arriba otra vez!',1.6);}}
  else if(dt){const gi=run?(B?B.g:esrGiro()):0,ga=run?(B?B.p:esrGas()):-1,lat=ga>0.3&&E.st>0.02&&run,fr=ga<-0.3;E.lat=lat;
    let o=E.f===3?6:fr?8.5:lat?23:16.8;E.v+=(o-E.v)*Math.min(1,dt*(fr?1.9:lat?0.85:0.8));E.st=clamp(E.st+(lat?-0.2:fr?0.1:0.07)*dt,0,1);
    E.a=wrapA(E.a-gi*(1.75-E.v*0.036)*dt);   // girar a la izquierda es subir el ángulo
    E.d=wrapA(E.d+wrapA(E.a-E.d)*Math.min(1,dt*(4.6-E.v*0.13)));   // el carro tarda en seguir a los caballos: cuanto más deprisa, más se abre
    E.v-=Math.min(E.v,Math.abs(wrapA(E.a-E.d))*E.v*0.35*dt);E.x+=Math.sin(E.d)*E.v*dt;E.z+=Math.cos(E.d)*E.v*dt;
    if(Math.abs(wrapA(E.a-E.d))>0.33&&E.v>17&&!E.de){E.de=1;esrDi(E,'¡Te abres! Frena antes de la curva.');}else if(Math.abs(wrapA(E.a-E.d))<0.1)E.de=0;
    const q=cuaR(E.x,E.z);if(q<CUA.ri||q>CUA.ro){const cx=clamp(E.x,-CUA.L,CUA.L),k=(q<CUA.ri?CUA.ri+0.1:CUA.ro-0.1)/(q||1),nx=(E.x-cx)/(q||1),nz=E.z/(q||1),de=q<CUA.ri,g=Math.abs(Math.sin(E.d)*nx+Math.cos(E.d)*nz)*E.v;E.x=cx+(E.x-cx)*k;E.z*=k;
      if(g>7.5&&run){E.cr=E.soft?1.4:2.4;E.gol=(E.gol||0)+1;esrDi(E,de?'¡Naufragio! Has rozado la meta. Cortas las riendas y los mozos enderezan el carro.':'¡Contra el muro! Los mozos enderezan el carro.',3);try{gfPulse();sfxLand(10);}catch(e){}}
      else{const t=cuaEn(cuaS(E.x,E.z),q)[2];E.v*=1-0.8*dt;E.a=wrapA(E.a+wrapA(t-E.a)*Math.min(1,dt*6));E.d=wrapA(E.d+wrapA(t-E.d)*Math.min(1,dt*8));if(!E.ro){E.ro=1;esrDi(E,de?'Rozas la espina.':'Rozas el muro.',1.4);}}}else E.ro=0;}
  let su=cuaS(E.x,E.z),ds=su-E.su;if(ds<-CUA_P/2)ds+=CUA_P;if(ds>CUA_P/2)ds-=CUA_P;E.su=su;if(run||E.f===3)E.pr+=ds;
  // las curvas del interior son más cortas: el camino se mide por el ángulo, así que quien va pegado a la espina avanza más
  const tot=E.vu*CUA_P;const yo={x:E.x,z:E.z};
  for(const R of E.rv){const q=cuaEn(R.s,R.r),cur=q[3],prox=cuaEn(R.s+16,R.r)[3];let vt=R.vt*(1+0.03*Math.sin(E.t*0.37+R.ph));if(cur||prox)vt*=0.84;const dif=R.pr-E.pr;vt*=dif>45?0.95:dif<-45?1.045:1;if(R.cr>0){R.cr-=dt;vt=0;}if(!run&&E.f!==3)vt=0;if(R.fin)vt=7;
    R.v+=(vt-R.v)*Math.min(1,dt*(R.cr>0?3:0.9));let ob=(cur||prox)?R.obj:R.obj+4;for(const O of E.rv.concat([null])){if(O===R)continue;const s=O?O.pr-R.pr:E.pr-R.pr,rr=O?O.r:r;if(s>-3&&s<12&&Math.abs(rr-R.r)<3.6)ob=Math.max(ob,rr+4.2);}
    R.r+=clamp(ob-R.r,-2.6*dt,2.6*dt);const a=R.v*dt*(cur?CUA.r0/R.r:1);R.s+=a;R.pr+=a;
    if(E.nv>0&&!R.nau&&run&&cur&&E.t>30&&R.vt>17&&R.pr>E.pr+4&&Math.sin(E.t*3.1+R.ph*7)>0.997){R.nau=1;R.cr=3;R.t0=E.t;esrDi(E,'¡Los '+ESR_F[R.i][0]+' rozan la meta! Rodéalos.',2.6);}
    if(!R.fin&&R.pr>=tot)R.fin=E.t;const p=cuaEn(R.s,R.r);cuaPon(R.g,p[0],p[1],p[2]);R.g.rotation.z=R.cr>0?0.3:0;esrMueveCarro(R.g,R.v,dt);
    // choque de lado: los dos se separan y pierden algo
    const dx=p[0]-E.x,dz=p[1]-E.z,d=Math.hypot(dx,dz);if(d<3.5&&E.cr<=0&&dt){const k=(3.5-d)/(d||1);E.x-=dx*k*0.6;E.z-=dz*k*0.6;R.r=clamp(R.r+(R.r>r?1:-1)*k*0.6,CUA.ri+0.5,CUA.ro-1);if(Math.abs(R.pr-E.pr)>2){if(R.pr>E.pr)E.v=Math.min(E.v,R.v*0.96);}else E.v*=1-0.25*dt;}}
  const vl=Math.floor(Math.max(0,E.pr)/CUA_P);if(run&&vl>E.vl){E.vl=vl;if(vl<E.vu)esrDi(E,'Vuelta '+(vl+1)+' de '+E.vu+'. En la espina bajan un huevo de madera.',2.8);try{sfxLyre(440,[0,7],0.05,0.1);}catch(e){}}
  const w=cuaPon(E.k.g,E.x,E.z,E.a),G=ROMA.circus;E.k.g.rotation.z=E.cr>0?0.32:clamp(-wrapA(E.a-E.d)*0.22,-0.12,0.12);esrMueveCarro(E.k.g,E.v,dt);if(dt&&E.v>9&&!E.bot&&Math.random()<dt*9)try{pfx(w[0]-Math.sin(E.a+G.CA)*1.4,E.V.y+0.3,w[1]-Math.cos(E.a+G.CA)*1.4,{col:'#d8c49a',life:0.7,s:0.7,grow:3,a:0.35,vy:0.5});}catch(e){}
  E.so=(E.so||0)-dt*(E.v/7);if(dt&&E.so<0&&E.v>4&&!E.bot){E.so=1;try{sfxHoofThud();}catch(e){}}
  E.V.x=w[0];E.V.z=w[1];E.V.y=floorAt(w[0],w[1]);E.V.a=wrapA(E.a+G.CA);if(run&&E.pr>=tot)esrLlega(E);}
function cuaPanel(E){return{ini:isTouch?'Palanca: a los lados giras, arriba látigo, abajo frenas.':'A y D, girar · W, látigo · S, frenar. Frena antes de las curvas.',n:'vuelta '+Math.min(E.vu,E.vl+1)+'/'+E.vu,g:[0,E.st,E.st],m:E.st<0.08?'Los caballos están sin aliento.':E.t<9?'La barra es el aliento de los caballos: guárdalo para las rectas.':''};}
// conduce bien o mal según la destreza: entra abierto, frena, se pega a la espina y sale con látigo
function cuaRobot(E){const B=E.bot,k=B.k,q=cuaEn(E.su+E.v*0.75,0),cur=q[3],lej=cuaEn(E.su+E.v*1.9,0)[3],yo=cuaEn(E.su,0)[3];let r=(cur||yo)?11.5+(1-k)*5:14;for(const R of E.rv){const s=R.pr-E.pr;if(s>-2&&s<14&&Math.abs(R.r-cuaR(E.x,E.z))<3.8&&R.v<E.v+1)r=Math.max(r,R.r+4.4);}
  const p=cuaEn(E.su+Math.max(7,E.v*0.62),r),d=wrapA(Math.atan2(p[0]-E.x,p[1]-E.z)-E.a);B.g=clamp(-d*4,-1,1);const tope=yo||cur?12.5+k*2:lej?15+k*2:30;B.p=E.v>tope?-1:tope>20&&E.st>0.1&&k>0.4?1:0;}

// ---------------------------------------------------------------- TEBAS: la barca
const REG={per:1.35,W:108};
function regEn(l,z){const I=TEB_I;return[nileX(I,I.z+z)+l,I.z+z];}
function regMonta(E){const I=TEB_I,z0=170,z1=[-230,-120,-190][E.nv],Q=[],V=E.nv>0;E.cam=[15,7];
  // postes de paso (río abajo, por el lado del este; de vuelta, por el del oeste), y en medio de cada tramo, un banco de arena
  const dz=(z1-z0)/4;for(let i=1;i<=4;i++)Q.push([52+(i%2?16:-14),z0+dz*i,0]);if(V){Q.push([18,z1-34,1]);for(let i=1;i<=4;i++)Q.push([-46+(i%2?-15:12),z1-dz*i,2]);}
  E.q=Q.map(q=>{const p=regEn(q[0],q[1]);return{x:p[0],z:p[1],k:q[2]};});E.ban=[];const S=regEn(52,z0+26),r=rtoRnd(91+E.nv);let ant={x:S[0],z:S[1]};E.ruta=[[ant.x,ant.z]];
  E.q.forEach((q,i)=>{if(i&&q.k!==1&&(E.nv===2||i%2)){const s=i%4<2?1:-1,mx=(ant.x+q.x)/2,mz=(ant.z+q.z)/2;E.ban.push({x:mx,z:mz,r:9+r()*4});E.ruta.push([mx+s*21,mz]);}E.ruta.push([q.x,q.z]);ant=q;});
  const agua=E.y0=(riverWater(S[0],S[1])||-1.25);
  for(const b of E.ban){const g=new THREE.SphereGeometry(1,20,8),m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:'#d8c08a'}));m.scale.set(b.r*0.8,0.55,b.r*1.25);m.position.set(b.x,agua-0.05,b.z);E.gr.add(m);const h=new THREE.Mesh(new THREE.CircleGeometry(1,24),new THREE.MeshBasicMaterial({color:'#e6d29a',transparent:true,opacity:0.32,depthWrite:false}));h.rotation.x=-Math.PI/2;h.scale.set(b.r*1.25,b.r*1.8,1);h.position.set(b.x,agua+0.3,b.z);E.gr.add(h);}
  E.mp=[new THREE.MeshLambertMaterial({color:'#8a5a32'}),new THREE.MeshLambertMaterial({color:'#ffcf5a',emissive:'#6a4a08'})];
  E.q.forEach(q=>{q.o=new THREE.Group();const n=q.k===1?1:2;for(let i=0;i<n;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.2,7,6),E.mp[0]),b=new THREE.Mesh(new THREE.BoxGeometry(0.08,1.2,2.4),E.mp[0]);const x=n===1?0:i?12:-12;p.position.set(x,2,0);b.position.set(x,4.8,1.2);q.o.add(p,b);}q.o.position.set(q.x,agua,q.z);E.gr.add(q.o);});
  if(V){const p=E.q[4];const i=E.ruta.findIndex(q=>q[0]===p.x&&q[1]===p.z);E.ruta.splice(i,1,[p.x+15,p.z+4],[p.x+2,p.z-15],[p.x-15,p.z+2]);}
  {const u=E.ruta[E.ruta.length-1];E.ruta.push([u[0],u[1]+(V?40:-40)]);}   // se cruza la meta remando, no se para en ella
  const c=ESR_F;E.rv=(E.nv?[-1,1,2]:[-1,1]).map((s,j)=>{const g=esrBarca([c[0][1],c[3][1],'#e0b040'][j],j);E.gr.add(g);return{g,x:S[0]+s*13,z:S[1],a:Math.PI,v:0,i:1,qi:0,ph:j*0.3,off:s*5,pr:0,vt:[[4.9,5.3],[4.9,5.2,5.5],[5.2,5.6,5.95]][E.nv][j]*(E.soft?0.92:1)};});
  const me=E.k=esrBarca('#3f7a5a',0);E.gr.add(me);E.x=S[0];E.z=S[1];E.a=Math.PI;E.v=0;E.ph=0;E.co=0;E.qi=0;E.pl=9;E.La=[0];for(let i=1;i<E.q.length;i++)E.La[i]=E.La[i-1]+Math.hypot(E.q[i].x-E.q[i-1].x,E.q[i].z-E.q[i-1].z);E.L0=Math.hypot(E.q[0].x-S[0],E.q[0].z-S[1]);
  E.V={x:0,y:0,z:0,a:0};E.paso=regPaso;E.panel=regPanel;E.robot=regRobot;E.pulsa=regBoga;}
const regCorr=(x,z)=>{const l=(x-nileX(TEB_I,z))/REG.W;return 0.3+1.3*Math.max(0,1-l*l);};
const regPr=(E,o)=>o.qi>=E.q.length?1e6:E.L0+E.La[o.qi]-Math.hypot(E.q[o.qi].x-o.x,E.q[o.qi].z-o.z);
function regBoga(E){if(E.pl<0.35)return;const f=E.ph/REG.per,d=Math.abs(f-0.5),b=E.soft?0.15:0.12;if(E.pl<REG.per*0.55)return;E.pl=0;if(d<b){E.co=Math.min(8,E.co+1);E.v+=1.72+E.co*0.055+(d<0.04?0.12:0);E.bo=1;if(!E.bot)try{sfxSplash(false);}catch(e){}if(E.co===8&&!E.v8){E.v8=1;esrDi(E,'¡Los diez a la vez! La barca vuela.');}}
  else{E.co=0;E.v8=0;E.v+=1.1;E.gol=(E.gol||0)+1;esrDi(E,f<0.5?'¡Pronto! Los remos se enredan.':'¡Tarde! Los remos se enredan.',1.1);if(!E.bot)try{sfxTap();}catch(e){}}}
function regPaso(E,dt){const run=E.f===2,B=E.bot,y=E.y0;E.pl+=dt;if(run){const a=E.ph;E.ph=(E.ph+dt)%REG.per;if(E.ph<a){if(E.pl>REG.per*0.9)E.co=Math.max(0,E.co-2);}if(!B&&esrGas()>0.3&&E.ph>REG.per*0.5&&a<=REG.per*0.5&&E.pl>REG.per*0.55){E.pl=0;E.v+=E.soft?1.62:1.36;E.co=0;}}   // con W los remeros van solos: se llega, pero más despacio
  if(dt){const gi=run?(B?B.g:esrGiro()):0;E.a=wrapA(E.a-gi*(0.3+Math.min(E.v,6)*0.055)*dt);E.v-=E.v*(0.235+(esrGas()<-0.3&&!B?0.5:0))*dt;const c=run?regCorr(E.x,E.z):0;let nx=E.x+Math.sin(E.a)*E.v*dt,nz=E.z+(Math.cos(E.a)*E.v-c)*dt;
    for(const b of E.ban){const dx=nx-b.x,dz=nz-b.z,d=Math.hypot(dx/0.95,dz/1.35);if(d<b.r){const k=b.r/(d||1);nx=b.x+dx*k;nz=b.z+dz*k;E.v*=1-0.9*dt;if(!b.t||E.t-b.t>4){E.gol=(E.gol||0)+1;esrDi(E,'¡Arena! El agua clara es agua baja.');}b.t=E.t;}}
    const l=nx-nileX(TEB_I,nz);if(Math.abs(l)>REG.W-8){nx=nileX(TEB_I,nz)+Math.sign(l)*(REG.W-8);E.v*=1-1.2*dt;}
    if(acxToca(nx+Math.sin(E.a)*5,nz+Math.cos(E.a)*5)){const s=Math.sign(wrapA(E.a-Math.atan2(nileX(TEB_I,nz)-nx,-1)))||1;E.a+=s*dt*0.8;E.v*=1-1.5*dt;}
    for(const R of E.rv){const dx=nx-R.x,dz=nz-R.z,d=Math.hypot(dx*1.6,dz);if(d<11&&d>0){nx+=dx/(Math.abs(dx)||1)*dt*2.4;E.v*=1-0.3*dt;}}E.x=nx;E.z=nz;}
  const paso=(o,yo)=>{const q=E.q[o.qi];if(!q)return;const dx=o.x-q.x,dz=o.z-q.z;if(q.k===1){if(o.x<q.x+3&&o.z<q.z+6&&(yo?o.x<q.x:true)&&Math.hypot(dx,dz)<42)o.qi++;return;}const lado=q.k===2?dz>0:dz<0;if(lado&&Math.abs(dz)<30){if(!yo||Math.abs(dx)<12.6){o.qi++;if(yo&&!B)try{sfxLyre(520,[E.qi%3*2],0.05,0.05);}catch(e){}}else if(!q.f){q.f=1;E.t+=4;o.qi++;E.gol=(E.gol||0)+1;esrDi(E,'Fuera de los postes: cuatro segundos más.');}}};
  if(run)paso(E,true);E.pr=regPr(E,E);
  for(const R of E.rv){const q=E.ruta[Math.min(R.i,E.ruta.length-1)],tx=q[0]+(R.fin?0:R.off),tz=q[1],an=Math.atan2(tx-R.x,tz-R.z);if((run||E.f===3)&&dt){R.a=wrapA(R.a+clamp(wrapA(an-R.a),-0.75*dt,0.75*dt));const dif=R.pr-E.pr,vt=R.fin?2:R.vt*(dif>40?0.95:dif<-40?1.05:1)*(1+0.04*Math.sin(E.t*0.3+R.ph*9));R.v+=(vt-R.v)*Math.min(1,dt*0.6);R.x+=Math.sin(R.a)*R.v*dt;R.z+=(Math.cos(R.a)*R.v-regCorr(R.x,R.z))*dt;R.ph=(R.ph+dt/REG.per)%1;
      for(const O of E.rv.concat([null])){if(O===R)continue;const dx=R.x-(O?O.x:E.x),dz=R.z-(O?O.z:E.z);if(Math.abs(dx)<8.5&&Math.abs(dz)<12)R.x+=(dx||R.off)/Math.abs(dx||R.off)*dt*1.7;}   // cada barca guarda sitio para sus remos
      if(Math.hypot(tx-R.x,tz-R.z)<11&&R.i<E.ruta.length)R.i++;paso(R,false);if(!R.fin&&(R.qi>=E.q.length||R.i>=E.ruta.length-1)){R.fin=E.t;R.qi=E.q.length;}}
    R.pr=R.fin?1e6:regPr(E,R);R.g.position.set(R.x,y+0.3+Math.sin(E.t*1.6+R.off)*0.03,R.z);R.g.rotation.y=R.a;esrReman(R.g,R.ph);}
  const t=performance.now()/1000;E.k.g=E.k;E.k.position.set(E.x,y+0.3+Math.sin(t*1.6)*0.03,E.z);E.k.rotation.set(0,E.a,Math.sin(t*1.2)*0.015);esrReman(E.k,E.pl<REG.per?clamp(E.pl/REG.per,0,0.999):0.999);
  E.q.forEach((q,i)=>{const m=E.mp[i===E.qi?1:0];if(q.o.children[0].material!==m)for(const c of q.o.children)c.material=m;q.o.visible=i>=E.qi-1;});
  E.V.x=E.x;E.V.z=E.z;E.V.y=y+0.5;E.V.a=E.a;if(run&&E.qi>=E.q.length)esrLlega(E);}
function regPanel(E){const f=E.ph/REG.per,b=E.soft?0.15:0.12,q=E.q[E.qi];return{ini:isTouch?'Toca «¡Boga!» cuando la raya cruce la franja. La palanca, a los lados, es el timón.':'Espacio cuando la raya cruce la franja: ¡boga! · A D, el timón. Con W reman solos, más despacio.',n:(E.co>1?'×'+E.co+' · ':'')+'paso '+Math.min(E.q.length,E.qi+1)+'/'+E.q.length,g:[0.5-b,0.5+b,f],m:q&&q.k===1?'Rodea el poste dorado por fuera y da la vuelta.':E.t<7?'Pasa entre los postes dorados.':'',b:isTouch?[['1','¡Boga!',()=>esrPulsa()]]:[]};}
function regRobot(E,dt){const B=E.bot;if(B.i===undefined)B.i=1;let q=E.ruta[Math.min(B.i,E.ruta.length-1)];if(Math.hypot(q[0]-E.x,q[1]-E.z)<8&&B.i<E.ruta.length-1)q=E.ruta[++B.i];B.g=clamp(-wrapA(Math.atan2(q[0]-E.x,q[1]-E.z)-E.a)*3,-1,1);const f=E.ph/REG.per;if(f>0.5&&E.pl>REG.per*0.6&&!B.e){B.e=1;B.m=Math.random()<0.45*(1-B.k)?0.18:0;}if(B.e&&f>0.5+B.m){B.e=0;regBoga(E);}}

// ---------------------------------------------------------------- ATENAS: el apobátes
// Camino: la Vía Panatenaica, del Dípilon al pie del Eleusinion. c(s) es el centro libre de la calle (se aparta de árboles y esquinas)
function apoVia(){if(ESR.via)return ESR.via;const R=ROADS.find(r=>/Panaten/.test(r.name)),P=R.pts,c=[],lib=(s,l)=>{const q=acxEn(P,s),x=q[0]+Math.cos(q[2])*l,z=q[1]-Math.sin(q[2])*l;return!acxToca(x,z)&&Math.abs(floorAt(x,z)-floorAt(q[0],q[1]))<1.4&&!npcObjs.some(n=>Math.hypot(n.x-x,n.z-z)<1.6);};
  for(let s=0;s<=880;s+=4){let a=0,b=0;while(a<11&&lib(s,-a-0.7))a+=0.7;while(b<11&&lib(s,b+0.7))b+=0.7;c.push(clamp((b-a)/2,-6,6));}for(let k=0;k<6;k++)for(let i=1;i<c.length-1;i++)c[i]=(c[i-1]+c[i]*2+c[i+1])/4;return ESR.via={P,c};}
function apoEn(s,l){const V=ESR.via,k=clamp(s/4,0,V.c.length-1.01),i=Math.floor(k),c=V.c[i]+(V.c[i+1]-V.c[i])*(k-i),a=acxEn(V.P,s-3),b=acxEn(V.P,s+5),an=Math.atan2(b[0]-a[0],b[1]-a[1]),q=acxEn(V.P,s),d=(l||0)+c;return[q[0]+Math.cos(an)*d,q[1]-Math.sin(an)*d,an];}
function apoMonta(E){apoVia();E.cam=[8.8,4.1];const st=[330,62,62][E.nv],fin=E.meta=800,n=E.nv+1,u=(fin-120-st)/n;E.s0=st;E.mk=[];for(let i=0;i<n;i++){E.mk.push({s:st+u*(i+0.42),k:'baja'},{s:st+u*(i+0.42)+62,k:'sube'});}E.mk.push({s:fin-112,k:'baja',u:1});
  const cal=new THREE.MeshLambertMaterial({color:'#f2ecdc'}),pal=new THREE.MeshLambertMaterial({color:'#7a5230'}),ro=new THREE.MeshLambertMaterial({color:'#b0402c'}),az=new THREE.MeshLambertMaterial({color:'#2f5d8a'}),
  raya=(s,m)=>{const q=apoEn(s,0),g=new THREE.Group();for(let i=-5;i<=5;i++){const p=apoEn(s,i*1.05),b=new THREE.Mesh(new THREE.BoxGeometry(1.08,0.06,0.5),cal);b.position.set(p[0],floorAt(p[0],p[1])+0.03,p[1]);b.rotation.y=q[2];g.add(b);}for(const l of[-5.9,5.9]){const p=apoEn(s,l),y=floorAt(p[0],p[1]),t=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.07,3.2,6),pal),f=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.7,0.04),m);t.position.set(p[0],y+1.6,p[1]);f.position.set(p[0]+Math.cos(q[2])*0.6,y+2.8,p[1]-Math.sin(q[2])*0.6);f.rotation.y=q[2];g.add(t,f);}E.gr.add(g);};
  for(const m of E.mk)raya(m.s,m.k==='baja'?ro:az);raya(fin,cal);apoGente(E,st,fin);
  const mk=(l,col,k,ch)=>{const g=esrCarro(col,{k,dx:-0.26,aur:{short:false,chiton:'#f4efe4',hair:'#3b2a1e'}}),p=makePerson({noVary:true,short:true,noHimation:true,chiton:ch,helmet:'attic',attrs:['P_shield'],border:null,noBlender:1});p.userData.noMerge=p.userData.noSnap=p.userData.noBlender=1;E.gr.add(g,p);return{g,p,l,cs:st,cv:0,s:st,v:0,m:'carro',i:0,ph:0,h:0};};
  Object.assign(E,{k:mk(0,'#8a3a2a',0,'#c9502f'),b:0,bv:0,lk:0,lt:9});const Vc=[[11.2,11.5],[11.7,12.1],[12.2,12.6]][E.nv],Vp=[[6.6,6.9],[7.2,7.6],[7.8,8.2]][E.nv],kk=E.soft?0.94:1;
  E.rv=[-4.1,4.1].map((l,j)=>Object.assign(mk(l,['#2f5d8a','#c9a24a'][j],j+1,['#2f5d8a','#d8b04a'][j]),{vc:Vc[j]*kk,vp:Vp[j]*kk,pr:0,er:j}));E.pr=0;E.V={x:0,y:0,z:0,a:0};E.paso=apoPaso;E.panel=apoPanel;E.robot=apoRobot;E.pulsa=apoSalto;}
// la gente a los dos lados, en tres mallas repetidas
function apoGente(E,s0,s1){const r=rtoRnd(77),L=[[],[],[]];for(let s=s0-10;s<s1+16;s+=3.1)for(const d of[-1,1]){if(r()<0.35)continue;const l=d*(7.4+r()*2.2),q=apoEn(s+r()*2,l);if(acxToca(q[0],q[1])||Math.abs(floorAt(q[0],q[1])-floorAt(...apoEn(s,0).slice(0,2)))>1.5)continue;_eO.position.set(q[0],floorAt(q[0],q[1]),q[1]);_eO.rotation.set(0,q[2]-d*Math.PI/2+(r()-0.5)*0.7,0,'XYZ');_eO.scale.setScalar(0.93+r()*0.12);_eO.updateMatrix();L[Math.floor(r()*3)].push(_eO.matrix.clone());}
  if(!ESR.G.pub)ESR.G.pub=0;L.forEach((M,i)=>{if(!M.length)return;const k='pub'+i;if(!ESR.G[k]){const w=new THREE.Group(),p=makePerson([{chiton:'#efe6d2',himation:'#b98a54',beard:true,noVary:true},{female:true,chiton:'#d9a07a',himation:'#8a4a3a',noVary:true},{short:true,noHimation:true,chiton:'#a8b08a',noVary:true}][i]);if(p.userData.arms&&i===2)p.userData.arms[1].rotation.x=-2.7;w.add(p);ESR.G[k]=esrFunde(w);}const im=new THREE.InstancedMesh(ESR.G[k],esrMat(),M.length);M.forEach((m,j)=>im.setMatrixAt(j,m));im.frustumCulled=false;im.userData.noMerge=im.userData.noInst=im.userData.noCol=1;E.gr.add(im);});}
const apoZona=E=>E.soft?4:2.9;
function apoSalto(E){const K=E.k,m=E.mk[K.i];if(!m)return;if(K.m==='carro'){const d=K.cs-m.s;if(m.k!=='baja'||d<-15)return;apoBaja(E,Math.abs(d)<1.3?2:Math.abs(d)<apoZona(E)?1:0);}
  else if(K.m==='pie'&&m.k==='sube'){if(K.s<m.s-1){esrDi(E,'Todavía no: pasada la raya azul.',1.2);return;}const d=K.s-K.cs+0.6;if(Math.abs(d)<(E.soft?2.2:1.5)){K.m='carro';K.i++;K.h=0.45;E.b=0;E.bv=0;K.cv=Math.max(K.cv,9);esrDi(E,'¡Arriba! El auriga suelta las riendas.',1.8);if(!E.bot)try{sfxLand(3);sfxLyre(440,[0,7],0.05,0.08);}catch(e){}}else{K.v*=0.72;E.gol=(E.gol||0)+1;esrDi(E,d<0?'Te falta un poco: alcanza la caja del carro.':'Te has pasado: afloja un paso.',1.4);}}}
function apoBaja(E,q){const K=E.k;K.m='pie';K.i++;K.s=K.cs-0.4;K.h=0.4;K.v=q===2?9:q===1?7.2:3;E.lk=0;E.lt=9;if(!q)E.gol=(E.gol||0)+1;esrDi(E,q===2?'¡Salto limpio!':q===1?'Buen salto.':'Tropiezas, pero sigues.',1.6);if(!E.bot)try{sfxLand(q?3:7);}catch(e){}}
// un paso: alternando A y D al compás de la carrera; con W se corre sin más, algo más despacio
function apoPie(E,k){if(E.k.m!=='pie')return;const i=E.lt;if(k===E.lk){E.k.v-=0.35;return;}E.lk=k;E.lt=0;E.k.v+=i>0.17&&i<0.46?1.5:0.6;}
function apoPaso(E,dt){const run=E.f===2,K=E.k,m=E.mk[K.i],B=E.bot;
  if(run&&!B){const gi=esrGiro(),d=gi>0.4?1:gi<-0.4?-1:0;if(d&&d!==E.gi)apoPie(E,d);E.gi=d;}
  if(dt&&run){E.lt+=dt;if(K.m==='carro'){const gi=B?B.g||0:esrGiro();if(!E.soft){E.bv+=(E.b*2.1+Math.sin(E.t*2.3)*0.5+Math.sin(E.t*5.7+1)*0.45-gi*-3.1-E.bv*1.4)*dt;E.b+=E.bv*dt;}if(Math.abs(E.b)>1){E.b=0;E.bv=0;K.cv*=0.62;E.gol=(E.gol||0)+1;esrDi(E,'Te agarras a la barandilla y el auriga frena.',1.8);}
      const cer=m&&m.k==='baja'&&m.s-K.cs<24;const o=cer?9.4:Math.abs(E.b)<0.4?13.2:11.4;K.cv+=(o-K.cv)*Math.min(1,dt*1.1);K.cs+=K.cv*dt;K.s=K.cs;if(m&&K.cs>m.s+12){apoBaja(E,0);esrDi(E,'«¡Abajo!», grita el auriga. Casi se te pasa.',1.8);}}
    else{if(B?false:esrGas()>0.3)K.v+=(7.5-K.v)*Math.min(1,dt*2.4)*(K.v<7.5?1:0);K.v-=Math.max(0,K.v-3)*0.88*dt;K.v=clamp(K.v,1.6,9.9);K.s+=K.v*dt;const fin=!m,o=fin?5:clamp(7.6+(K.s-K.cs)*0.5,5.6,8.8);K.cv+=(o-K.cv)*Math.min(1,dt*1.5);K.cs+=K.cv*dt;
      if(m&&m.k==='sube'&&E.mk[K.i+1]&&K.s>E.mk[K.i+1].s){K.i+=2;esrDi(E,'Sin tiempo de subir: sigue a pie.',2);}}}
  else if(E.f===3&&dt){K.v*=1-dt;K.s+=K.v*dt*0.5;K.cv*=1-dt;K.cs+=K.cv*dt;}
  E.pr=K.s-E.s0;
  for(const R of E.rv){const q=E.mk[R.i],dif=R.pr-E.pr,g=(dif>25?0.95:dif<-25?1.05:1)*(1+0.03*Math.sin(E.t*0.5+R.er*3));if(dt&&run||E.f===3&&dt){if(R.m==='carro'){const o=(q&&q.s-R.cs<22?9.2:R.vc)*g;R.cv+=(o-R.cv)*Math.min(1,dt*1.1);R.cs+=R.cv*dt;R.s=R.cs;if(q&&R.cs>=q.s){R.m='pie';R.i++;R.h=0.4;R.v=Math.random()<0.25?4:8;}}
      else{const o=R.fin?1.5:R.vp*g;R.v+=(o-R.v)*Math.min(1,dt*1.4);R.s+=R.v*dt;R.cv+=((R.fin||!q?4:clamp(7.3+(R.s-R.cs)*0.5,5,8.6))-R.cv)*Math.min(1,dt*1.5);R.cs+=R.cv*dt;if(q&&q.k==='sube'&&R.s>q.s+6&&Math.abs(R.s-R.cs)<1.8){R.m='carro';R.i++;R.h=0.45;}}
      if(!R.fin&&R.s>=E.meta)R.fin=E.t;}R.pr=R.s-E.s0;apoPon(E,R,dt);}
  apoPon(E,K,dt);const pie=K.m==='pie',q=apoEn(K.s,pie?1.95:0);E.V.x=q[0];E.V.z=q[1];E.V.a=q[2];E.V.y=floorAt(q[0],q[1])+(pie?0:0.5);E.so=(E.so||0)-dt*(K.cv/7);if(dt&&E.so<0&&!B&&K.cv>4){E.so=1;try{sfxHoofThud();}catch(e){}}if(run&&K.s>=E.meta)esrLlega(E);}
function apoPon(E,K,dt){const c=apoEn(K.cs,K.l),y=floorAt(c[0],c[1]),f=apoEn(K.cs+3,K.l);K.g.position.set(c[0],y,c[1]);K.g.rotation.set(-Math.atan2(floorAt(f[0],f[1])-y,3),c[2],0,'YXZ');esrMueveCarro(K.g,K.cv,dt);K.h=Math.max(0,K.h-dt);const al=Math.sin(Math.min(1,K.h/0.4)*Math.PI)*0.5,p=K.p;
  if(K.m==='carro'){const w=K===E.k?E.b*0.35:0;p.position.set(c[0]+Math.cos(c[2])*0.3-Math.sin(c[2])*0.25,y+0.66+al,c[1]-Math.sin(c[2])*0.3-Math.cos(c[2])*0.25);p.rotation.set(0,c[2],-w,'YXZ');if(K.an!==0){K.an=0;try{personWalk(p,0,0);}catch(e){}}}
  else{const q=apoEn(K.s,K.l+1.95),v=K.v;K.an=1;K.ph+=v*dt*1.45;p.position.set(q[0],floorAt(q[0],q[1])+al+Math.abs(Math.sin(K.ph))*0.06,q[1]);p.rotation.set(0.09,q[2],0,'YXZ');try{personWalk(p,K.ph,v>4?1.5:v>0.4?0.9:0);}catch(e){}}}
function apoPanel(E){const K=E.k,m=E.mk[K.i],z=apoZona(E),t=isTouch,B=[],o={ini:t?'En la raya roja, salta. Corre con la palanca, alternando a los lados. En la azul, sube.':'Raya roja: Espacio y saltas. Corre alternando A y D. Raya azul: Espacio y subes al carro.',n:Math.max(0,Math.round(E.meta-K.s))+' m',b:B};
  if(K.m==='carro'){const d=m?K.cs-m.s:-99;if(d>-15){o.g=[0.5-z/30,0.5+z/30,clamp(0.5+d/30,0,1)];o.m='¡Salta en la raya roja!';if(t)B.push(['1','¡Salta!',()=>esrPulsa()]);}else if(!E.soft){o.g=[0.3,0.7,clamp(0.5+E.b*0.5,0,1)];o.m=E.t<8?'Guarda el equilibrio con A y D: en el centro, el auriga va más deprisa.':'';}}
  else if(m&&m.k==='sube'){const d=K.s-K.cs+0.6,w=(E.soft?2.2:1.5)/14;if(K.s<m.s-1)o.m='Corre: A, D, A, D… Sube después de la raya azul.';else{o.g=[0.5-w,0.5+w,clamp(0.5+d/14,0,1)];o.m='Ponte a la altura de la caja y sube.';if(t)B.push(['1','¡Arriba!',()=>esrPulsa()]);}}
  else o.m='¡El último trecho, a pie! A, D, A, D…';return o;}
function apoRobot(E,dt){const B=E.bot,K=E.k,m=E.mk[K.i];if(K.m==='carro'){B.g=-(E.b*1.6+E.bv*0.8)*(-1);B.g=clamp(-(E.b*1.8+E.bv),-1,1);if(m&&m.k==='baja'){if(B.o===undefined)B.o=(Math.random()-0.5)*2*(0.8+(1-B.k)*4.5);if(K.cs>=m.s+B.o){B.o=undefined;apoSalto(E);}}}
  else{B.t=(B.t||0)+dt;if(B.t>0.3+(1-B.k)*0.2){B.t=0;B.l=-(B.l||1);apoPie(E,B.l);}if(m&&m.k==='sube'&&K.s>m.s&&Math.abs(K.s-K.cs+0.6)<1.2)apoSalto(E);}}

// ---------------------------------------------------------------- quien lo propone, y las piezas que se enganchan
function esrDlg(){const D=esrD(),z=esrZ(D.id),lv=D.nv.map((n,i)=>{const a=z.lv[i];return esrAbre(z,i)?['<b>'+n[0]+'</b> <small style="opacity:.8">· '+n[1]+(a.t?' · '+rtoN(a.m)+' · '+rtoT(a.t):'')+'</small>',()=>esrGo(i)]:null;}).filter(Boolean),cer=D.nv.findIndex((n,i)=>!esrAbre(z,i));
  const op=lv.slice();if(D.id==='cuadrigas')op.push(['Correr con los '+ESR_F[z.fac===undefined?2:z.fac][0]+' <small style="opacity:.8">· cambiar de color</small>',()=>{z.fac=((z.fac===undefined?2:z.fac)+1)%4;save();setTimeout(esrDlg,30);}]);if(z.n)op.push(['¿Qué se sabe de esto?',()=>toast('<span class="label">'+D.t+'</span><br>'+D.h)]);op.push(['Ahora no',()=>{}]);
  jmDlg('🏆',D.n,D.s,'<p>'+D.q+'</p>'+(cer>0?'<p class="sub">Llega 1.º o 2.º para abrir «'+D.nv[cer][0]+'».</p>':''),op);}
if(ESR.on){
  {const s=document.createElement('style');s.textContent='body.esrOn #prompt{display:none!important}';document.head.appendChild(s);}
  {const f=boatTick;boatTick=function(dt){const E=ESR.E;if(!E)return f.apply(this,arguments);if(E.bot&&!E.vista)return;try{esrTick(E,dt);}catch(e){acxErr('estrella',e);acxPara();}};}
  {const f=boatExit;boatExit=function(){if(ESR.E)return;return f.apply(this,arguments);};}
  {const f=jump;jump=function(){if(ESR.E){esrPulsa();return;}return f.apply(this,arguments);};}
  {const f=placeCamera;placeCamera=function(){const r=f.apply(this,arguments),E=ESR.E;if(E&&E.V&&ui==='play'){if(AVATAR.walk)AVATAR.walk.visible=false;esrCam(E);}return r;};}
  if(typeof circStart==='function'){const f=circStart;circStart=function(){if(DYN.race||!ROMA.circus)return;if(!acxLibre()){toast('Acaba primero lo que tienes entre manos.');return;}return esrDlg();};circStart.vieja=f;}
  slowTick(()=>{const D=esrD();if(!state||ui!=='play'||rtmClase()||!D||!D.at||ESR.N)return;const p=rtoSit(D.at);if(!p||Math.hypot(p.x-player.x,p.z-player.z)>130)return;const f=findFree(p.x+7,p.z-6,1.2),g=ESR.N=acxGente(f[0],f[1],D.look);try{const l=labelSprite(D.n,D.s,true);l.position.y=2.35;g.add(l);}catch(e){}},1500,'estrella');
  gfHook('523_estrella',function(dt){const g=ESR.N;if(!g||!state||ui!=='play'||ACX.act){if(ACX.act)ESR.v=null;return;}const d=Math.hypot(g.position.x-player.x,g.position.z-player.z);if(d<16)acxMira(g);const c=d<3.4&&!focus&&acxLibre();if(c){if(!ESR.v){ESR.v=1;acxHud({t:esrD().n,b:[['E',esrD().t,()=>{acxHud(null);ESR.v=null;esrDlg();}]]});}}else if(ESR.v){ESR.v=null;acxHud(null);}});
  {const f=rtoMenu;rtoMenu=function(){const j=jmDlg;try{jmDlg=function(a,b,c,d,op){const D=esrD();if(D){const z=esrZ(D.id),m=Math.max(...z.lv.map(l=>l.m));op=[['<b>'+D.t+'</b> <small style="opacity:.75">· prueba estrella'+(z.n?' · '+rtoN(m):'')+'</small>',()=>esrDlg()]].concat(op);}return j.call(this,a,b,c,d,op);};return f.apply(this,arguments);}finally{jmDlg=j;}};}}
function esrBot(nv,k){if(!esrGo(nv,{k:k===undefined?0.8:k}))return'no';const E=ESR.E;ESR.ult=null;for(let i=0;i<13000&&ACX.act===E;i++)esrTick(E,1/30);if(ACX.act===E){const s=JSON.stringify({sin:1,t:+E.t.toFixed(1),pr:Math.round(E.pr),qi:E.qi,rv:E.rv.map(r=>Math.round(r.pr)),x:E.x,z:E.z});acxPara();return s;}return JSON.stringify(ESR.ult);}
function esrReport(){const E=ESR.E;return 'Pruebas estrella: '+JSON.stringify((state&&state.esr)||{})+(E?' · en marcha '+E.D.id+' '+E.nv+' '+E.t.toFixed(1)+' s, '+Math.round(E.pr)+' m':'')+(ESR.ult?' · bot '+JSON.stringify(ESR.ult):'');}
