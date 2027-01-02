// ============================================================ CAMINOS CON RIESGO (v544; propuesta 1 de diversión, tanda 4): ROMA Y TEBAS
// Dos caminos de aventura por modo, hermanos del sendero del Licabeto (514). Cada tramo tiene dos maneras de pasar: una segura y lenta
// y otra rápida con riesgo. No se toca el terreno: todo se pone al empezar y se quita al acabar, sobre un recorrido que calcula acxRuta.
// Tramos: alto (tablones con huecos / cascotes que frenan), isla (piedras firmes sobre barro o ceniza), salta (obstáculos bajos),
//   caen (bultos que caen de una grúa: la marca del suelo avisa), rueda (toneles o piedras que cruzan), acequia (se salta o se busca el tronco).
// Cosas que recoger por el lado del riesgo. Corriendo (reloj, medalla) o a tu ritmo (ni reloj ni golpes).
// Partida: state.cmr={id:{t,m,n,c,ct}}. Prefijo cmr, objeto CMR. ?cmr=0 lo quita. Prueba: cmrBot(id,seguro); cmrReport().
const CMR={on:RTO.on&&!/[?&]cmr=0/.test(location.search),lento:1,N:{},B:null,ult:null,V:{}};
const CMR_T={roma:[
  {id:'quemado',justo:1,t:'El barrio quemado',at:['ro_balbo','ro_argentina','ro_iseo','ro_serapeo','ro_saepta','ro_incendio80'],tr:['salta','alto','caen','isla','alto','rueda'],
   sk:{suelo:'#4a443e',cas:'#6b625a',tab:'#8a6238',ob:'viga',cae:'viga',rueda:'tambor'},c:['clavos','#e0a040'],
   n:'Vital',s:'carpintero de obra',look:{chiton:'#8a6a44',beard:true},n2:'Hilario',s2:'marmolista',look2:{chiton:'#c9c0ae'},
   q:'«Tres días ardió esto. Ahora todo son andamios, y yo aquí sin clavos. Hilario está al otro lado, junto a los Saepta: dile que el lunes llega la madera. Por los tablones irás deprisa, si no miras abajo. Y si ves clavos de bronce, recógelos: se vuelven a usar.»',
   f:'Hilario apunta el recado con carbón en un trozo de mármol. «Madera nueva para muros viejos. Así se hace Roma».',
   h:'Este año un incendio ha quemado durante tres días y tres noches buena parte del Campo de Marte: el templo de Isis, los Saepta, el Panteón… (Dion Casio LXVI 24). Tito ha destinado a las obras los adornos de sus propias villas (Suetonio, <i>Tito</i> 8).',
   av:{alto:'Por los tablones, deprisa y con huecos. Por los cascotes, seguro y despacio.',isla:'La ceniza frena: ve de sillar en sillar.',caen:'¡Bajan vigas! La marca del suelo avisa.',rueda:'Tambores de columna rodando. Espera el hueco… o salta.',salta:'Vigas quemadas: sáltalas o rodéalas.'}},
  {id:'orilla',t:'La orilla del Tíber',at:['ro_circo','ro_hercules','ro_portuno','ro_marcelo'],tr:['salta','rueda','alto','caen','isla','rueda'],
   sk:{suelo:'#6a5636',cas:'#8a7650',tab:'#9a7444',ob:'cestos',cae:'fardo',rueda:'tonel'},c:['fichas','#f0e2c0'],
   n:'Fortunato',s:'cargador del puerto',look:{chiton:'#a8763a'},n2:'Afrodisio',s2:'contador de sacos',look2:{chiton:'#d8c7a3',beard:true},
   q:'«Soy <i>saccarius</i>: cargo sacos. Cada saco, una ficha; y hoy se me ha roto la bolsa y van por toda la orilla. Llévale las que encuentres a Afrodisio, junto al teatro de Marcelo. Cuidado con los toneles, que aquí nadie avisa.»',
   f:'Afrodisio cuenta las fichas de dos en dos. «Pues sí que trabaja, Fortunato. Yo pensaba que se dormía detrás de los sacos».',
   h:'A Roma llega por el río el trigo de Egipto y de África, el aceite de la Bética y vino en toneles de la Galia. Las barcas suben desde Ostia a la sirga, tirando de ellas desde la orilla. <i>Hoy</i> se conserva un relieve de Portus, posterior, en el que los cargadores bajan las ánforas y les dan algo por cada una: quizá una ficha para llevar la cuenta.',
   av:{alto:'Por las pasarelas, deprisa y con huecos. Por el barro, seguro y despacio.',isla:'Barro de la orilla: ve de piedra en piedra.',caen:'¡Descargan fardos! La marca del suelo avisa.',rueda:'Toneles rodando hacia el almacén. Espera el hueco… o salta.',salta:'Cestos en medio: sáltalos o rodéalos.'}}],
 tebas:[
  {id:'obreros',t:'El almuerzo del cantero',at:['deir_medina','montana','valle_reyes'],tr:['salta','rueda','alto','isla','rueda','alto'],
   sk:{suelo:'#cdb88e',cas:'#e6dcc2',tab:'#c2ab80',ob:'piedra',cae:'piedra',rueda:'piedra'},c:['óstraca','#fff2d0'],
   n:'Nebnefer',s:'aprendiz de la aldea',look:{},n2:'Paneb el viejo',s2:'cantero del Valle',look2:{},
   q:'«Mi abuelo pica piedra en el Valle y se ha dejado el almuerzo. Yo no puedo ir: tengo escuela. Si ves por el camino lascas escritas, recógelas; el escriba las tira y yo copio las letras. Por las losas se va más deprisa, si no te caes.»',
   f:'El viejo parte el pan en dos y te da la mitad. «Dile al chico que estudie. A un escriba no le cae polvo en los ojos».',
   h:'Los obreros de las tumbas reales van y vienen a pie entre la aldea y el Valle. En lascas de caliza se apunta todo: las raciones, los cuentos, las ausencias. Dentro de unos años un escriba llenará una entera con los días que faltó cada uno y por qué: «le picó el escorpión», «hacía cerveza» (<i>hoy</i> en el Museo Británico).',
   av:{alto:'Por las losas, deprisa y con huecos. Por el cascajo, seguro y despacio.',isla:'Cascajo suelto: ve de losa en losa.',rueda:'Piedras que bajan de la ladera. Espera el hueco… o salta.',salta:'Muretes de piedra: sáltalos o rodéalos.'}},
  {id:'diques',t:'Los diques del oeste',at:['colosos','rameseo'],tr:['acequia','alto','salta','isla','acequia','alto'],
   sk:{suelo:'#5a4428',cas:'#7a6038',tab:'#8f7044',ob:'gavilla',cae:'fardo',rueda:'piedra'},c:['lotos','#8fb8ff'],
   n:'Iry',s:'guarda de los diques',look:{},n2:'Tamit',s2:'hija de un jardinero del templo',look2:{},
   q:'«El agua se ha ido y ha dejado lo suyo: barro negro, el mejor del mundo para el trigo y el peor para las sandalias. Por encima de los diques se pasa bien. Llévale unos lotos a Tamit, junto al templo de Ramsés, que los está esperando para una ofrenda.»',
   f:'Tamit huele los lotos uno a uno. «Se cierran al atardecer y vuelven a abrirse por la mañana. Por eso les gustan a los dioses».',
   h:'El campo se divide en estanques con diques de tierra. En la crecida se llenan y el barro se posa; luego se suelta el agua y se siembra sobre lo húmedo. El loto se abre con la luz del día: en los himnos, el sol nace de esa flor.',
   av:{alto:'Por el dique, deprisa y con huecos. Por el barro, seguro y despacio.',isla:'Barro negro: ve de terrón en terrón.',acequia:'Acequias: sáltalas corriendo, o busca el tronco de palmera.',salta:'Gavillas en medio: sáltalas o rodéalas.'}}]};
const CMR_L={alto:46,isla:26,salta:28,altoc:32,caen:30,rueda:30,acequia:30};
const cmrL=()=>CMR_T[MODE]||[];
function cmrZ(){if(!state.cmr||typeof state.cmr!=='object')state.cmr={};return state.cmr;}
// un punto del camino, corrido a un lado: [x, z, rumbo]
function cmrAt(E,s,l){const q=acxEn(E.P,s);return[q[0]+Math.cos(q[2])*(l||0),q[1]-Math.sin(q[2])*(l||0),q[2]];}

// acxRuta va de sitio en sitio y a veces entra en uno y vuelve sobre sus pasos: aquí se quitan las idas y vueltas
function cmrLimpia(P){const libre=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/0.5);let y=floorAt(a[0],a[1]);for(let i=1;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n,h=floorAt(x,z);if(acxToca(x,z)||Math.abs(h-y)>0.5||h<-1)return false;y=h;}return true;},R=[P[0]];
  for(let i=0;i<P.length-1;){let k=i+1,l=0;for(let j=i+1;j<P.length&&l<70;j++){l+=Math.hypot(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1]);if(j>i+1&&libre(P[i],P[j]))k=j;}R.push(P[k]);i=k;}return R;}

// ---------------------------------------------------------------- elegir dónde va cada tramo: suelo llano, recto y con sitio a los lados
function cmrSitios(E,D){const L=E.L,ok=[];for(let s=0;s<=L;s+=2){let b=2;const q=acxEn(E.P,s),y=floorAt(q[0],q[1]);for(const l of[-3,-1.5,0,1.5,3]){const a=cmrAt(E,s,l),h=floorAt(a[0],a[1]);if(acxToca(a[0],a[1])||Math.abs(h-y)>0.8||h-terrainH(a[0],a[1])>0.3||riverWater(a[0],a[1])!==null)b=Math.min(b,Math.abs(l)>2?1:0);}
    const n=acxEn(E.P,Math.min(L,s+2)),v=floorAt(n[0],n[1]);if(Math.abs(wrapA(n[2]-q[2]))>0.4||Math.abs(v-y)>0.7)b=0;ok.push(b);}   // 2: ancho; 1: justo para los tramos sencillos
  const cabe=(s,l,t)=>{const m=D.justo&&/salta|caen|rueda/.test(t)?1:2;for(let i=Math.ceil(s/2);i<=Math.floor((s+l)/2);i++)if(ok[i]<m)return false;return s+l<L-12;};let k=0;const T=[];
  for(let s=14;s<L-26;){let n=null,c=0;for(let j=0;j<D.tr.length&&!n;j++){const t=D.tr[(k+j)%D.tr.length];if(T.length&&T[T.length-1].t===t)continue;if(cabe(s,CMR_L[t],t)){n=t;k+=j+1;}else if(t==='alto'&&cabe(s,CMR_L.altoc,t)){n=t;k+=j+1;c=1;}}
    if(n){const l=c?CMR_L.altoc:CMR_L[n];T.push({t:n,c,s0:s,s1:s+l,l:T.length%2?1:-1});s+=l+9;}else s+=2;}return T;}

// ---------------------------------------------------------------- lo que se ve y lo que se pisa
function cmrPlat(E,s,l,w,d,h){const q=cmrAt(E,s,l),y=floorAt(q[0],q[1]);return cmrPlatY(E,q,w,d,y+h);}
function cmrPlatY(E,q,w,d,top){const n=platforms.length;addPlat(q[0],q[1],w,d,q[2],top);E.pl.push(platforms[n]);return top;}
function cmrCaja(E,q,w,h,d,y,m,ry){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(q[0],y+h/2,q[1]);b.rotation.y=q[2]+(ry||0);b.castShadow=b.receiveShadow=true;E.gr.add(b);return b;}
function cmrMat(E,c){return E.mt[c]||(E.mt[c]=new THREE.MeshLambertMaterial({color:c}));}
// el suelo malo: una tira pegada al terreno, con trozos sueltos encima
function cmrTira(E,s0,s1,a,b,col,dy){const v=[],cl=[],ix=[],c=new THREE.Color(col),n=Math.ceil(s1-s0),m=Math.ceil(b-a);for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const e=(i===0||i===n)?0:Math.sin(i*0.55)*0.4+Math.sin(i*1.3+s0)*0.14,q=cmrAt(E,s0+(s1-s0)*i/n,a+(b-a)*j/m+(j===0?-e:j===m?e:0));v.push(q[0],terrainH(q[0],q[1])+(dy||0.07),q[1]);{const k=dy?1:0.78+hash(q[0]*1.7,q[1]*1.3)*0.44;cl.push(c.r*k,c.g*k,c.b*k);}if(i<n&&j<m){const k=i*(m+1)+j;ix.push(k,k+m+1,k+1,k+1,k+m+1,k+m+2);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));g.setIndex(ix);g.computeVertexNormals();const t=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));t.receiveShadow=true;E.gr.add(t);return t;}
function cmrCascotes(E,s0,s1,a,b,n,r){const g=new THREE.DodecahedronGeometry(1,0),im=new THREE.InstancedMesh(g,cmrMat(E,E.D.sk.cas),n),o=new THREE.Object3D();for(let i=0;i<n;i++){const q=cmrAt(E,s0+r()*(s1-s0),a+r()*(b-a)),k=0.1+r()*0.17;o.position.set(q[0],terrainH(q[0],q[1])+k*0.3,q[1]);o.rotation.set(r()*3,r()*6,r()*3);o.scale.set(k*1.4,k*0.8,k);o.updateMatrix();im.setMatrixAt(i,o.matrix);}im.castShadow=true;im.frustumCulled=false;im.userData.noMerge=1;E.gr.add(im);}
const cmrM=(E,k)=>{const g=new THREE.Group(),m=c=>cmrMat(E,c),ad=(ge,c,f)=>{const o=new THREE.Mesh(ge,m(c));if(f)f(o);o.castShadow=true;g.add(o);return o;};
  if(k==='tonel'){ad(new THREE.CylinderGeometry(0.42,0.42,1.3,12),'#8a5c30',o=>{o.rotation.z=Math.PI/2;});for(const x of[-0.4,0.4])ad(new THREE.CylinderGeometry(0.45,0.45,0.08,12),'#4a3a28',o=>{o.rotation.z=Math.PI/2;o.position.x=x;});}
  else if(k==='tambor')ad(new THREE.CylinderGeometry(0.5,0.5,1.1,16),'#d8d0c0',o=>{o.rotation.z=Math.PI/2;});
  else if(k==='piedra')ad(new THREE.DodecahedronGeometry(0.6,0),'#c9b68c');
  else if(k==='viga')ad(new THREE.BoxGeometry(2,0.34,0.34),'#6a4a2c');
  else ad(new THREE.BoxGeometry(1.2,0.8,0.9),'#c2a468');
  g.visible=false;g.userData.noMerge=1;E.gr.add(g);return g;};
function cmrMarca(E){const g=new THREE.CircleGeometry(1.05,20);g.rotateX(-Math.PI/2);const o=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:'#4a1408',transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6}));o.visible=false;E.gr.add(o);return o;}
function cmrMonta(E){const D=E.D,K=D.sk,r=rtoRnd(D.id.length*733+41);E.gr=new THREE.Group();E.gr.userData.noMerge=1;E.pl=[];E.co=[];E.pe=[];E.mt={};E.ag=[];E.T=cmrSitios(E,D);
  const alza=[];   // las plataformas se miden todas antes de poner ninguna: si no, una taparía el suelo de la siguiente
  const pon=(s,l,w,d,h,f)=>{const q=cmrAt(E,s,l);alza.push([q,w,d,terrainH(q[0],q[1])+h,f,s,l]);};
  for(const T of E.T){const a=T.s0,l=T.l*1.45;
    if(T.t==='alto'){cmrTira(E,a+2,T.s1-2,-3.6,3.6,K.suelo);cmrCascotes(E,a+3,T.s1-3,-3.4,3.4,46,r);   // sube, tres huecos, baja
      (T.c?[[2,2.2,0.55],[4.2,2.2,1.05],[7.9,5.2,1.55],[15.6,4.6,1.55],[22.6,4,1.55],[25.7,2.2,1.05],[27.9,2.2,0.55]]:[[2,2.2,0.55],[4.2,2.2,1.05],[8.4,6.2,1.55],[17,5.2,1.55],[25.2,5.4,1.55],[33.6,5.6,1.55],[37.5,2.2,1.05],[39.7,2.2,0.55]]).forEach(p=>pon(a+p[0],l,1.9,p[1],p[2],'tab'));T.hu=T.c?[a+10.5,a+17.9]:[a+11.5,a+19.6,a+27.9];
      for(let i=0;i<(T.c?5:8);i++)T.co=(T.co||[]).concat([[a+7+i*4,l]]);}
    else if(T.t==='isla'){cmrTira(E,a+1,T.s1-1,-3.6,3.6,K.suelo);cmrCascotes(E,a+2,T.s1-2,-3.4,3.4,20,r);T.is=[];for(let i=0;i<7;i++){const y=(i%2?1:-1)*(0.7+r()*0.7);T.is.push([a+2.6+i*3.4,y]);pon(a+2.6+i*3.4,y,1.5,1.5,0.42,'firme');}T.co=T.is.map(q=>[q[0],q[1]]);}
    else if(T.t==='salta'){T.ob=[a+5,a+14,a+23];T.ob.forEach((s,i)=>{const y=(i%2?1:-1)*0.9;pon(s,y,3.4,0.75,0.74,'ob');});T.co=T.ob.map((s,i)=>[s,(i%2?1:-1)*0.9,1]);}
    else if(T.t==='acequia'){T.aq=[a+5,a+14,a+23];T.aq.forEach((s,i)=>{const w=cmrTira(E,s-1.4,s+1.4,-7,7,'#3f6f7a',0.09);w.material.transparent=true;w.material.opacity=0.9;for(const e of[-1.7,1.7])cmrTira(E,s+e-0.35,s+e+0.35,-7,7,K.suelo,0.08);E.ag.push([s-1.25,s+1.25]);pon(s,(i%2?1:-1)*4.6,0.8,4,0.24,'tronco');});T.co=T.aq.map(s=>[s,0,0.7]);}
    else if(T.t==='caen'){cmrGrua(E,a+15,T.l*3.9);for(let i=0;i<4;i++)for(let j=0;j<2;j++){const lt=[-1.7,0,1.7][(i+j)%3];E.pe.push({k:'cae',s:a+4+i*7.2,l:lt,t:-1,f:i*0.7+j*0.25,per:3.1,m:cmrM(E,K.cae),mk:cmrMarca(E),T});}T.co=[0,1,2,3].map(i=>[a+4+i*7.2,[-1.7,0,1.7][i%3]]);}
    else{for(let i=0;i<4;i++)E.pe.push({k:'rueda',s:a+4.5+i*7,l:0,u:i%2?1:-1,t:-1,f:i*1.1,per:3,m:cmrM(E,K.rueda),mk:cmrMarca(E),T});T.co=[0,1,2].map(i=>[a+8+i*7,0]);}}
  for(const[q,w,d,top,f,s,l]of alza){cmrPlatY(E,q,w,d,top);const g=terrainH(q[0],q[1]);
    if(f==='tab'&&MODE==='tebas')cmrCaja(E,q,w,top-g+0.3,d,g-0.3,cmrMat(E,K.tab));   // aquí no hay tablones: diques de tierra y losas
    else if(f==='tab'){cmrCaja(E,q,w,0.14,d,top-0.14,cmrMat(E,K.tab));for(const i of[-1,1])for(const j of[-1,1]){const x=q[0]+Math.cos(q[2])*i*w*0.42+Math.sin(q[2])*j*(d/2-0.25),z=q[1]-Math.sin(q[2])*i*w*0.42+Math.cos(q[2])*j*(d/2-0.25),y=terrainH(x,z)-0.2;cmrCaja(E,[x,z,q[2]],0.16,top-0.14-y,0.16,y,cmrMat(E,K.tab));}}
    else if(f==='firme')cmrCaja(E,q,w,top-g+0.3,d,g-0.3,cmrMat(E,K.cas));
    else if(f==='tronco'){const t=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.34,d+0.8,9),cmrMat(E,'#7a5c38'));t.position.set(q[0],top-0.28,q[1]);t.rotation.set(Math.PI/2,q[2],0,'YXZ');E.gr.add(t);}
    else cmrObst(E,q,w,d,g,top-g);}
  E.nc=0;for(const T of E.T)for(const c of T.co||[])E.co.push({s:c[0],l:c[1],h:c[2]||0});
  scene.add(E.gr);PLGR.n=-1;for(const c of E.co){const q=cmrAt(E,c.s,c.l);c.x=q[0];c.z=q[1];c.y=floorAt(q[0],q[1])+0.6+c.h;c.v=1;}
  const im=E.im=new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.17,0),new THREE.MeshBasicMaterial({color:D.c[1]}),Math.max(1,E.co.length));im.frustumCulled=false;im.userData.noMerge=1;E.gr.add(im);cmrPintaCo(E);}
function cmrObst(E,q,w,d,g,h){const k=E.D.sk.ob,c=new THREE.Group();c.position.set(q[0],g,q[1]);c.rotation.y=q[2];const ad=(ge,m,x,y,z,f)=>{const o=new THREE.Mesh(ge,cmrMat(E,m));o.position.set(x,y,z);if(f)f(o);o.castShadow=true;c.add(o);};
  if(k==='viga'){ad(new THREE.BoxGeometry(w,0.4,0.5),'#2e2622',0,h-0.2,0);for(const i of[-1,1])ad(new THREE.BoxGeometry(0.7,h-0.4,0.7),'#8a8076',i*w*0.36,(h-0.4)/2,0);}
  else if(k==='cestos')for(let i=0;i<4;i++)ad(new THREE.CylinderGeometry(0.42,0.32,h,10),'#b98a54',(i-1.5)*w/4,h/2,0);
  else if(k==='gavilla')for(let i=0;i<3;i++)ad(new THREE.CylinderGeometry(h/2,h/2,w/3-0.06,9),'#d8b85c',(i-1)*w/3,h/2,0,o=>{o.rotation.z=Math.PI/2;});
  else for(let r=0;r<2;r++)for(let i=0;i<4;i++)ad(new THREE.BoxGeometry(w/4-0.05,h/2-0.02,d-(r?0.12:0)),r?'#cdbb94':'#bba980',(i-1.5)*w/4,h/4+r*h/2,0);
  E.gr.add(c);}
function cmrGrua(E,s,l){const q=cmrAt(E,s,l),g=terrainH(q[0],q[1]),m=cmrMat(E,'#7a5a36'),n=(x,y,z,X,Y,Z,r)=>{const a=new THREE.Vector3(x,y,z),b=new THREE.Vector3(X,Y,Z),d=b.clone().sub(a),o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),7),m);o.position.copy(a).add(b).multiplyScalar(0.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());o.castShadow=true;E.gr.add(o);},c=Math.cos(q[2]),S=Math.sin(q[2]),k=-Math.sign(l);
  const T=[q[0]+c*k*3.6,g+9.2,q[1]-S*k*3.6];for(const i of[-1,1])n(q[0]+S*i*1.6,g,q[1]+c*i*1.6,T[0],T[1],T[2],0.14);n(q[0],g+3,q[1],T[0],T[1],T[2],0.05);n(T[0],T[1],T[2],T[0],T[1]-1.6,T[2],0.03);}
const _cmrO=new THREE.Matrix4();
function cmrPintaCo(E){E.co.forEach((c,i)=>{if(c.v){_cmrO.makeRotationY(i+(E.t||0)*2);_cmrO.setPosition(c.x,c.y+Math.sin((E.t||0)*2.4+i)*0.07,c.z);}else _cmrO.makeScale(0,0,0);E.im.setMatrixAt(i,_cmrO);});E.im.instanceMatrix.needsUpdate=true;}
function cmrQuita(E){CMR.lento=1;if(!E.gr)return;scene.remove(E.gr);E.gr.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.isMesh&&o.material&&o.material.dispose)o.material.dispose();});for(const p of E.pl){const i=platforms.indexOf(p);if(i>=0)platforms.splice(i,1);}PLGR.n=-1;E.gr=null;}

// ---------------------------------------------------------------- la partida
function cmrGo(id,soft,bot){const D=cmrL().find(d=>d.id===id);if(!D||!CMR.on||ACX.act||ui!=='play')return false;const E={id:'camino',D,soft:!!soft,f:0,t:0,s:0,k:0,n:0,g:0,av:{},msg:'',mt0:0,tick(dt){cmrTick(E,dt);},fin(){cmrQuita(E);rtoHuellas(null);acxQuita(E.b);acxQuita(E.g2);if(CMR.B){keys.w=keys.run=false;CMR.B=null;}if(E.v3!==undefined)AVATAR.view3=E.v3;}};ACX.act=E;CMR.B=bot?{m:bot}:null;
  rtoCamino(D,P=>{if(ACX.act!==E)return;if(!P){acxPara();toast('<span class="label">'+D.t+'</span><br>Hoy no se puede pasar por ahí.');return;}E.P=P=cmrLimpia(P);E.L=acxLargo(P);E.oro=E.L/CMR_V.oro;E.plata=E.L/CMR_V.plata;const pon=()=>{if(ACX.act!==E)return;cmrMonta(E);cmrSale(E);};bot?pon():rtoFade(pon);});return true;}
const CMR_V={oro:8.8,plata:7};
function cmrSale(E){const p=player;try{if(MOUNT.riding)dismount();}catch(e){}cmrLleva(E,0);GF.vx=GF.vz=0;RIT.R=0;E.f=1;E.c=3;E.c0=0;E.t=0;E.v3=AVATAR.view3;AVATAR.view3=true;const q=cmrAt(E,E.L-1,1.8);E.g2=acxGente(q[0],q[1],E.D.look2);try{const l=labelSprite(E.D.n2,E.D.s2,true);l.position.y=2.35;E.g2.add(l);}catch(e){}rtoHuellas(E);{const o={P:E.P,o:[]};enmMeta(o);E.b=o.o[0]||null;}
  p.pitch=-0.08;}
function cmrLleva(E,s){const q=cmrAt(E,s,0),n=cmrAt(E,Math.min(E.L,s+4),0),P=player;P.x=q[0];P.z=q[1];P.feet=floorAt(P.x,P.z);P.camY=P.feet+P.eye;P.vy=0;P.grounded=true;P.yaw=Math.atan2(P.x-n[0],P.z-n[1]);}
function cmrDi(E,t,ms){E.msg=t;E.mt0=E.t+(ms||4200)/1000;}
function cmrGolpe(E,t){if(E.soft||E.t<(E.inm||0))return;E.inm=E.t+2.4;E.g++;PEL.aton=1;RIT.R=0;const n=Math.min(E.n,3);E.n-=n;try{gfPulse();sfxLand(9);gf6Dust(8,'#cdb791',1.3);}catch(e){}cmrDi(E,t+(n?' Pierdes '+n+' '+E.D.c[0]+'.':''),3000);}
function cmrTick(E,dt){const P=player,D=E.D;if(E.f===0){acxHud({t:D.t,m:'Preparando el camino…'});return;}
  const dejar=['3','Dejarlo',()=>acxPara()];
  if(E.f===1){E.c-=dt;const n=Math.ceil(E.c);if(n!==E.c0&&n>0){E.c0=n;try{sfxTap();}catch(e){}}const a=E.P[0];P.x=a[0];P.z=a[1];GF.vx=GF.vz=0;acxHud({t:D.t,n:n>0?String(n):'¡Ya!',m:E.soft?'A tu ritmo: sin reloj y sin golpes.':'Oro '+rtoT(E.oro)+' · plata '+rtoT(E.plata)+'. Lo que brilla está por el lado del riesgo.',b:[dejar]});if(E.c<=0){E.f=2;try{sfxWhistle();}catch(e){}}return;}
  if(E.f===3){E.c-=dt;if(E.g2)acxMira(E.g2);acxHud({t:E.res,n:E.soft?'':rtoT(E.t),m:E.msg,b:[['1','Otra vez',()=>{const s=E.soft;acxPara();cmrGo(D.id,s);}],dejar]});if(E.c<=0)acxPara();return;}
  E.t+=dt;if(CMR.B)cmrBotTick(E,dt);
  let bs=E.s,bd=1e9;for(let s=Math.max(0,E.s-6);s<Math.min(E.L,E.s+9);s+=0.6){const q=acxEn(E.P,s),d=Math.hypot(q[0]-P.x,q[1]-P.z);if(d<bd-0.01){bd=d;bs=s;}}
  if(bd<8&&bs>E.s)E.s=bs;E.off=bd;const q0=acxEn(E.P,bs);E.lat=(P.x-q0[0])*Math.cos(q0[2])-(P.z-q0[1])*Math.sin(q0[2]);E.sa=bs;
  if(Math.floor(E.s/2.6)!==E.k){E.k=Math.floor(E.s/2.6);rtoHuellas(E);}
  try{if(keys.run&&!AGL.ex)AGL.st=Math.min(1,AGL.st+dt*0.55/agMax());}catch(e){}
  // el suelo malo solo frena si lo pisas; por muy lejos que se rodee, también
  const T=E.T.find(T=>bs>=T.s0&&bs<=T.s1),bajo=P.feet-terrainH(P.x,P.z)<0.2;let v=1;if(T&&bajo&&bd<16){if((T.t==='alto'&&bs>T.s0+2.5&&bs<T.s1-2.5)||(T.t==='isla'&&bs>T.s0+1.5&&bs<T.s1-1.5))v=0.5;}
  const ag=bajo&&bd<7&&E.ag.some(a=>bs>a[0]&&bs<a[1]);if(ag){v=0.38;if(!E.moja){E.moja=1;RIT.R=0;try{sfxSplash(false);}catch(e){}if(!E.av.moja){E.av.moja=1;cmrDi(E,'¡Al agua! No cubre, pero frena.',2400);}}}else E.moja=0;CMR.lento=v;
  if(T&&!E.av[T.t]){E.av[T.t]=1;cmrDi(E,D.av[T.t]||'',5200);}
  E.pt=(E.pt||0)-dt;for(const c of E.co)if(c.v&&Math.abs(c.x-P.x)<1.25&&Math.abs(c.z-P.z)<1.25&&Math.abs(c.y-0.6-P.feet)<1.5){c.v=0;E.n++;E.pt=0;try{sfxLyre(520,[[0,2,4,7,9][E.n%5]],0.03,0.05);}catch(e){}}if(E.pt<=0){E.pt=0.05;cmrPintaCo(E);}
  for(const p of E.pe)cmrPeligro(E,p,dt);
  const m=E.P[E.P.length-1];if(E.s>E.L-8&&Math.hypot(P.x-m[0],P.z-m[1])<3.4){cmrFin(E);return;}
  if(!E.soft&&E.t>E.L/1.8){acxPara();toast('<span class="label">'+D.t+'</span><br>Sin prisa también se llega: prueba a hacerlo a tu ritmo.');return;}
  const B=[];if(bd>16)B.push(['1','Volver al camino',()=>rtoFade(()=>ACX.act===E&&cmrLleva(E,Math.max(0,E.s-3)))],dejar);
  acxHud({t:E.soft?D.t:rtoT(E.t),n:'◆ '+E.n+' · '+Math.max(0,Math.round(E.L-E.s))+' m',m:bd>16?'Te has salido: vuelve a las huellas doradas.':E.t<E.mt0?E.msg:'',b:B});}
// lo que cae y lo que rueda: siempre avisa antes con una marca en el suelo
function cmrPeligro(E,p,dt){const d=p.s-E.s;if(d>46||d<-12){p.m.visible=p.mk.visible=false;p.t=-1;return;}if(p.t<0)p.t=p.f%p.per;p.t+=dt;if(p.t>=p.per){p.t-=p.per;p.hit=0;p.so=0;}const P=player;
  if(p.k==='cae'){const q=cmrAt(E,p.s,p.l),y=floorAt(q[0],q[1]),a=p.t/1.15;p.mk.visible=p.t<1.6;p.mk.position.set(q[0],y+0.09,q[1]);p.mk.scale.setScalar(0.45+0.55*Math.min(1,a));p.mk.material.opacity=0.2+0.45*Math.min(1,a);
    if(p.t<1.15){p.m.visible=false;return;}const e=(p.t-1.15)/0.45,h=Math.max(0,8*(1-e*e));p.m.visible=p.t<2.5;p.m.position.set(q[0],y+0.4+h,q[1]);p.m.rotation.y=q[2]+p.f;if(e>=1&&!p.so){p.so=1;if(Math.hypot(P.x-q[0],P.z-q[1])<26)try{sfxHoofThud();gf6Dust&&pfx(q[0],y+0.3,q[1],{col:'#d8c8a4',life:0.8,s:0.6,grow:3,a:0.5,vy:0.6});}catch(e){}}
    if(!p.hit&&e>0.6&&e<1.5&&Math.hypot(P.x-q[0],P.z-q[1])<1.25&&P.feet<y+1.2){p.hit=1;cmrGolpe(E,'Un bulto cae a tus pies y te tira. Mira la marca del suelo.');}return;}
  const c=cmrAt(E,p.s,0),yc=floorAt(c[0],c[1]);p.mk.visible=p.t<1.9;p.mk.position.set(c[0],yc+0.09,c[1]);p.mk.scale.setScalar(0.8);p.mk.material.opacity=p.t<1?0.15+0.4*p.t:0.5;
  if(p.t<0.9){p.m.visible=false;return;}const e=(p.t-0.9)/1.9;if(e>1){p.m.visible=false;return;}const l=p.u*(6.5-13*e),q=cmrAt(E,p.s,l),y=floorAt(q[0],q[1])+0.5;p.m.visible=true;p.m.position.set(q[0],y,q[1]);p.m.rotation.set(0,q[2]+Math.PI/2,0);const o=p.m.children;p.g=(p.g||0)+dt*8*p.u;p.m.rotateX(p.g);
  if(!p.hit&&Math.hypot(P.x-q[0],P.z-q[1])<1.05&&P.feet<y+0.35){p.hit=1;cmrGolpe(E,'Te barre los pies. Espera a que pase, o salta.');}}
function cmrFin(E){const D=E.D,z=cmrZ(),a=z[D.id]||(z[D.id]={t:0,m:0,n:0,c:0}),tot=E.co.length,med=E.soft?0:E.t<=E.oro?3:E.t<=E.plata?2:1,prim=!a.n,rec=!E.soft&&(!a.t||E.t<a.t),up=med-a.m,todo=E.n===tot&&a.c<tot;CMR.lento=1;
  if(CMR.B){CMR.ult={id:D.id,m:CMR.B.m,t:+E.t.toFixed(1),L:Math.round(E.L),v:+(E.L/E.t).toFixed(1),n:E.n+'/'+tot,g:E.g};acxPara();return;}
  a.n++;a.c=Math.max(a.c,E.n);a.ct=tot;if(rec)a.t=Math.round(E.t*10)/10;if(up>0)a.m=med;const pg=(prim?4:0)+Math.max(0,up)*2+(todo?4:0);acxPaga(pg,'ar',Math.max(1,up),D.t);try{sfxLyre(330,[0,4,7,12,16],0.07,0.13);}catch(e){}try{nlog('camino',D.id+(E.soft?' · a su ritmo':' · '+rtoT(E.t)+' · '+rtoN(med)));}catch(e){}
  rtoHuellas(null);acxQuita(E.b);E.f=3;E.c=18;E.res=E.soft?'Has llegado':'¡'+rtoN(med)[0].toUpperCase()+rtoN(med).slice(1)+'!';E.msg=E.n+' de '+tot+' '+D.c[0]+'. '+(E.soft?'':(prim?'':rec?'Tu mejor marca. ':'Tu mejor: '+rtoT(a.t)+'. ')+(med<3?'Para '+(med===2?'el oro':'la plata')+': '+rtoT(med===2?E.oro:E.plata)+'.':''));
  toast('<span class="label">'+D.t+'</span><br>'+D.f+(prim?'<br><small>'+D.h+'</small>':''));try{save();}catch(e){}}
function cmrDlg(D){const a=cmrZ()[D.id];jmDlg('🏃',D.n,D.s,'<p>'+D.q+'</p><p class="sub">Dos maneras de pasar por casi todo: una segura y lenta, y otra rápida, con riesgo. Tú eliges en cada tramo.'+(a&&a.n?' '+(a.t?'Tu mejor: '+rtoT(a.t)+' ('+rtoN(a.m)+'), ':'')+a.c+' de '+a.ct+' '+D.c[0]+'.':'')+'</p>',[['Corriendo, con reloj',()=>cmrGo(D.id,acxCaza()==='no')],['A mi ritmo',()=>cmrGo(D.id,true)],...(a&&a.n?[['¿Qué se sabe de esto?',()=>toast('<span class="label">'+D.t+'</span><br>'+D.h)]]:[]),['Ahora no',()=>{}]]);}

// ---------------------------------------------------------------- el corredor automático: por arriba (riesgo) o por abajo (seguro)
function cmrBot(id,seg){return cmrGo(id,false,seg?'seguro':'riesgo');}
function cmrBotTick(E,dt){const P=player,B=CMR.B,s=E.sa===undefined?0:E.sa,T=E.T.find(T=>s>T.s0-1&&s<T.s1-1);let l=0,ja=false,pa=false;const v=Math.hypot(GF.vx||0,GF.vz||0),seg=B.m==='seguro';
  if(T){if(T.t==='alto'){l=seg?-T.l*2.4:T.l*1.45;if(!seg&&T.hu.some(h=>s>h-1.3&&s<h+0.5))ja=true;}
    else if(T.t==='isla')l=seg?0:(T.is.find(q=>q[0]>s+0.6)||[0,0])[1];
    else if(T.t==='salta'){const i=T.ob.findIndex(o=>o>s-0.8);if(i>=0){l=(i%2?1:-1)*0.9*(seg?-2.6:1);if(!seg&&T.ob[i]-s<2.1)ja=true;}}
    else if(T.t==='acequia'){if(T.aq.some(a=>a-1.4-s<1.1&&a-1.4-s>-0.4))ja=!seg;}
    else for(const p of E.pe)if(p.T===T&&p.s-s>0.4&&p.s-s<4.2&&p.m){const vi=p.k==='cae'?p.t>0.5&&p.t<1.9:p.t>1.15&&p.t<2.15;if(vi&&(p.k==='rueda'||Math.abs(p.l-E.lat)<1.5))pa=true;}}
  B.p=(B.p||0)+dt;if(B.p>0.5){B.k=Math.hypot(P.x-(B.x||0),P.z-(B.z||0))<0.8&&!pa?(B.k||0)+1:0;B.p=0;B.x=P.x;B.z=P.z;}
  const q=cmrAt(E,Math.min(E.L,B.k?Math.max(0,s+1.4-(B.k%4)*1.1):s+2.2),l);P.yaw=Math.atan2(P.x-q[0],P.z-q[1]);keys.w=!pa;keys.run=true;if((ja||B.k>1)&&P.grounded&&v>(B.k>1?-1:3))jump();}

// ---------------------------------------------------------------- quien lo propone, y el menú de retos
if(CMR.on){{const f=v2Spd;v2Spd=function(){const k=f.apply(this,arguments);return CMR.lento<1?k*CMR.lento:k;};}
  slowTick(()=>{if(!state||ui!=='play'||rtmClase())return;for(const D of cmrL()){if(CMR.N[D.id])continue;const p=rtoSit(D.at[0]);if(!p||Math.hypot(p.x-player.x,p.z-player.z)>130)continue;const f=findFree(p.x-5,p.z+4,1.2),g=CMR.N[D.id]=acxGente(f[0],f[1],D.look);g.userData.cmr=D;try{const l=labelSprite(D.n,D.s,true);l.position.y=2.35;g.add(l);}catch(e){}}},1400,'caminos');
  gfHook('522_caminos',function(dt){if(!state||ui!=='play'||ACX.act){CMR.v=ACX.act?null:CMR.v;return;}let c=null;for(const k in CMR.N){const g=CMR.N[k],d=Math.hypot(g.position.x-player.x,g.position.z-player.z);if(d<16)acxMira(g);if(d<3.4)c=g;}if(c&&(focus||!acxLibre()))c=null;if(c){if(CMR.v!==c){CMR.v=c;const D=c.userData.cmr;acxHud({t:D.n,b:[['E',D.t,()=>{acxHud(null);CMR.v=null;cmrDlg(D);}]]});}}else if(CMR.v){CMR.v=null;acxHud(null);}});
  {const f=rtoMenu;rtoMenu=function(){const j=jmDlg;try{jmDlg=function(a,b,c,d,op){const z=cmrZ();if(cmrL().length)op=cmrL().map(D=>{const q=z[D.id];return['<b>'+D.t+'</b> <small style="opacity:.75">· camino con riesgo'+(q&&q.t?' · '+rtoN(q.m)+' · '+rtoT(q.t):'')+'</small>',()=>cmrDlg(D)];}).concat(op);return j.call(this,a,b,c,d,op);};return f.apply(this,arguments);}finally{jmDlg=j;}};}}
function cmrReport(){const E=ACX.act&&ACX.act.id==='camino'?ACX.act:null;return 'Caminos: '+Object.keys((state&&state.cmr)||{}).join(', ')+(E&&E.T?' · tramos '+E.T.map(T=>T.t+'@'+T.s0).join(' ')+' · s '+E.s.toFixed(0)+'/'+E.L.toFixed(0):'')+(CMR.ult?' · bot '+JSON.stringify(CMR.ult):'');}
