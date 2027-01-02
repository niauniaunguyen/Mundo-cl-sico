// ============================================================ LAS FUENTES DEL CLITUMNO EN EL AÑO 80 d.C. (21/12)  ·  ?cli80=0 vuelve al mapa anterior
// El Clitumno es un destino de naturaleza (093): el bosque (123), la fauna (124), los oficios (132), el templo, el manantial, el río,
// tres altares y dos posadas; encima (317) un estanque, otro templo y dos capillas. El terreno era un macizo de montañas de 300 a
// 500 m, y las fuentes están en el llano de un valle. Se conservan el bosque, la fauna, los oficios y las posadas, y se rehace el resto
// con la carta de Plinio el Joven (que ahora tiene dieciocho años y la escribirá unos veinticinco años después):
//  · el valle de Spoleto, llano, de norte a sur, con la Vía Flaminia; montes a los dos lados;
//  · la colina baja cubierta de cipreses viejos y, a su pie, el manantial que brota por varias venas y forma un estanque tan claro
//    que se cuentan las monedas y las piedrecitas del fondo;
//  · el templo antiguo del dios Clitumno, con capillas de otros dioses alrededor (algunas con su propia fuente);
//  · el río, ancho y navegable desde la misma fuente; el puente que separa lo sagrado (aguas arriba, solo en barca) de lo profano
//    (aguas abajo, se puede nadar); fresnos y álamos en las orillas;
//  · los baños y la posada que los de Hispellum dan gratis a los visitantes; villas en la orilla; los bueyes blancos;
//  · al sur, en su colina, Spoletium.
// Licencias: las distancias, reducidas; Spoletium, mucho más cerca; la forma del templo y de las capillas, supuesta.
// Fuentes: Plinio el Joven, Cartas VIII 8; Virgilio, Geórgicas II 146-148; Propercio II 19, 25-26; Suetonio, Calígula 43;
//   Livio XXII 9, 1-3; Plinio III 113-114.
const CLI80={on:!/[?&]cli80=0/.test(location.search),built:false,lots:0,steles:0,npc:0,mesh:0,err:null,I:null,riv:null};
const CLI_P={c:[110,-55,32,20],hill:[180,-60,90],tp:[100,-12],br:[22,66,-160],bath:[6,-205],hosp:[-24,-178],spo:[60,455],v1:[120,-255],v2:[-130,-300]};
const CLI_RIV=[[70,-60],[55,-100],[40,-180],[25,-280],[10,-400],[-5,-545]];
const CLI_ROUTES={umbria:[[-50,100],[-50,-100],[-45,-300],[-37,-524]],picenum:[[-50,30],[40,30],[120,40],[230,30],[350,10],[524,5]]};
function cliInit(){if(!CLI80.I)CLI80.I=ISLANDS.find(i=>i.id==='clitumno');return CLI80.I;}
function cliF(lz){return 285+0.035*lz;}
function cliPoolE(lx,lz){const[cx,cz,rx,rz]=CLI_P.c;return Math.hypot((lx-cx)/rx,(lz-cz)/rz);}
function cliRivD(lx,lz){let m=1e9;for(let i=0;i<CLI_RIV.length-1;i++)m=Math.min(m,ostSegD(lx,lz,CLI_RIV[i],CLI_RIV[i+1]));return m;}
function cliFlat(v,lx,lz,cx,cz,hx,hz,h,bl){const d=tibRR(lx,lz,cx,cz,hx,hz,2);return d<bl?lerp(h,v,tibSS(Math.max(0,d)/bl)):v;}
function cliShape(lx,lz,r){const P=CLI_P,F=cliF(lz);
  const we=tibSS(Math.min(1,Math.max(0,(lx-190)/280))),ww=tibSS(Math.min(1,Math.max(0,(-lx-200)/260)));
  let v=lerp(F+(fbm(lx*0.01+4.1,lz*0.01-2.7)-0.5)*2.2,r,Math.max(we,ww));
  // la colina de los cipreses
  {const[hx,hz,hr]=P.hill,d=Math.hypot(lx-hx,(lz-hz)*1.2);if(d<hr)v=Math.max(v,F+34*tibSS(1-d/hr));}
  // Spoletium en su colina, con la cumbre allanada
  {const[sx,sz]=P.spo,d=Math.hypot(lx-sx,lz-sz),top=cliF(sz)+48;if(d<110)v=Math.max(v,d<38?top:lerp(top,cliF(sz),tibSS((d-38)/72)));}
  // el estanque de las fuentes
  {const e=cliPoolE(lx,lz),Fp=cliF(P.c[1]);if(e<1.25)v=Math.min(v,lerp(Fp-3,v,tibSS(Math.max(0,(e-0.75)/0.5))));}
  // las cabezas del puente, a la altura del tablero
  {const[a,b,z]=P.br,y=cliF(z)+3.5;v=cliFlat(v,lx,lz,a-5,z,5,4,y,18);v=cliFlat(v,lx,lz,b+5,z,5,4,y,18);}
  return v;}
if(CLI80.on){const f=sqm0;SQM['clitumno']=function(k,x,z,h){const r=f(k,x,z,h);if(k!=='clitumno'||MODE!=='roma')return r;const I=cliInit();if(!I)return r;
  const lx=x-I.x,lz=z-I.z,m=Math.max(Math.abs(lx),Math.abs(lz));if(m>=550)return r;const v=cliShape(lx,lz,r);return m>490?lerp(v,r,tibSS((m-490)/60)):v;};}
// cambios en la definición del destino (093): el templo en su sitio, sin estelas junto a la llegada (se rehacen aquí), sin casas sueltas
if(CLI80.on&&typeof SIMPLE_RO!=='undefined'&&SIMPLE_RO.clitumno){const o=SIMPLE_RO.clitumno;
  o.site=[CLI_P.tp[0],CLI_P.tp[1],14];o.rtemple={name:'Templo del dios Clitumno',W:9,L:15,pod:2.2,colD:0.6,colH:6,nW:4,deep:2,rot:-Math.PI/2};
  o.steles=[];o.houses=1;o.spread=4;o.tx=-120;o.tz=-140;o.tr=20;
  if(typeof NAT_NY!=='undefined'&&NAT_NY.clitumno){NAT_NY.clitumno.dx=88;NAT_NY.clitumno.dz=-26;}
  // el «extra» de 093 hacía el manantial, el río y tres altares: se calla eso y se deja el bosque, las posadas y el miliario
  const ex=o.extra;o.extra=function(I){if(MODE!=='roma'||!I||I.id!=='clitumno')return ex?ex.apply(this,arguments):undefined;
    const R=[],rs=(x,z,w,d)=>R.push({x:I.x+x,z:I.z+z,w,d,a:0,reserve:true,noFlat:true});
    rs(115,-55,120,100);rs(100,-12,40,30);rs(0,-190,110,90);rs(60,455,130,130);rs(CLI_P.v1[0],CLI_P.v1[1],60,50);rs(CLI_P.v2[0],CLI_P.v2[1],60,50);rs(-160,-20,140,140);
    for(let i=0;i<CLI_RIV.length-1;i++){const a=CLI_RIV[i],b=CLI_RIV[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<L;t+=8)rs(lerp(a[0],b[0],t/L),lerp(a[1],b[1],t/L),26,26);}
    for(const q of Object.values(CLI_ROUTES))for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<L;t+=8)rs(lerp(a[0],b[0],t/L),lerp(a[1],b[1],t/L),12,12);}
    const s0=natSpring,s1=natAltar,s2=addRiver;natSpring=()=>{};natAltar=()=>{};addRiver=()=>null;const n0=footprints.length;footprints.push(...R);
    try{if(ex)ex.apply(this,arguments);}finally{natSpring=s0;natAltar=s1;addRiver=s2;footprints.splice(n0,R.length);}
    try{cli80(I);}catch(e){CLI80.err='mapa: '+String(e.message||e).slice(0,80);}};}
if(CLI80.on){const f=defineSimple;defineSimple=function(I,o){const r=f.apply(this,arguments);try{if(I.id==='clitumno'&&MODE==='roma'&&I.arrive){const a=I.arrive;a.h=islandBase(I,a.x,a.z);}}catch(e){CLI80.err='def: '+String(e.message||e).slice(0,80);}return r;};}
{const f=typeof SQ_PATH_FIX==='function'?SQ_PATH_FIX:null;SQ_PATH_FIX=function(I,path,hs){if(f)f(I,path,hs);if(!CLI80.on||!I||I.id!=='clitumno'||MODE!=='roma'||!path.length)return;
  const e=path[path.length-1],ex=e[0]-I.x,ez=e[1]-I.z;let best=null,bd=1e9;for(const k in CLI_ROUTES){const q=CLI_ROUTES[k],l=q[q.length-1],d=Math.hypot(l[0]-ex,l[1]-ez);if(d<bd){bd=d;best=q.slice();}}
  if(!best||bd>60)return;best[best.length-1]=[ex,ez];const P=[];for(let i=0;i<best.length-1;i++){const a=best[i],b=best[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/12));for(let k=0;k<n;k++)P.push([I.x+lerp(a[0],b[0],k/n),I.z+lerp(a[1],b[1],k/n)]);}
  P.push([e[0],e[1]]);path.length=0;hs.length=0;for(const p of P){path.push(p);hs.push(terrainH(p[0],p[1]));}};}
if(CLI80.on&&typeof MF!=='undefined'&&MF.clitumno)MF.clitumno.build=function(){};
Object.assign(OSTC,{cyp:'#2e4a2c',pop:'#5d7a3c',frax:'#6f8c4c',coin:'#d8b04a',peb:'#cfc9bb',foam:'#eef6f4',field:OSTC.field||'#b9a865',grn:OSTC.grn||'#7d8f4a',
  olv:OSTC.olv||'#6c7a4a',bark:OSTC.bark||'#5a4632',trav:OSTC.trav||'#e3dccb',mar:OSTC.mar||'#e8e3d8'});

function cliSt(I,id,name,gr,text,lx,lz,src){try{mfStele(id,name,gr,text,lx,lz,I,src);CLI80.steles++;}catch(e){CLI80.err='estela '+id+': '+String(e.message||e).slice(0,80);}}
// una capilla: podio, celda, dos columnas y tejado; algunas con su fuentecilla delante
function cliSacellum(B,I,lx,lz,ry,spring){const x=I.x+lx,z=I.z+lz,gy=ostGY(x,z,5,6),fx=Math.sin(ry),fz=Math.cos(ry);
  B.bx('trav',x,gy+0.3,z,4.4,1.2,5.6,ry);B.bx('pla',x-fx*0.8,gy+2.2,z-fz*0.8,3.6,2.8,3.4,ry);B.bx('dark',x+fx*0.93,gy+1.85,z+fz*0.93,1.1,1.9,0.06,ry);
  for(const s of[-1,1]){const cx=x+fx*1.9+fz*s*1.5,cz=z+fz*1.9-fx*s*1.5;B.cy('mar',cx,gy+2.05,cz,0.18,2.9);}
  B.bx('tile',x,gy+3.85,z,4.4,0.4,5.8,ry);B.bx('trav',x+fx*2.75,gy+4.25,z+fz*2.75,4.2,0.8,0.25,ry+Math.PI/2);addBox(x,z,4.4,5.6,ry);
  if(spring){const bx=x+fx*4.4,bz=z+fz*4.4;B.bx('trav',bx,gy+0.25,bz,2.6,0.5,1.8,ry);B.bx('foam',bx,gy+0.47,bz,2.1,0.06,1.3,ry);addBox(bx,bz,2.6,1.8,ry);}
  ostOcc(lx,lz,7,9);}

function cli80(I){if(!CLI80.on||CLI80.built||!I||I.id!=='clitumno'||MODE!=='roma')return;CLI80.built=true;CLI80.I=I;OST80.occ.length=0;OST80.roads.length=0;
  const B=ostBuilder(),X=lx=>I.x+lx,Z=lz=>I.z+lz,P=CLI_P,G=(lx,lz)=>terrainH(X(lx),Z(lz));const c0={ins:OST80.ins,dom:OST80.dom,mesh:OST80.mesh};
  let seed=477080;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const S={umbria:[-37,-524],picenum:[524,5]};try{const E=edgeSlots('clitumno');for(const k in S)if(E[k])S[k]=[E[k].x-I.x,E[k].z-I.z];}catch(e){}
  if(I.arrive)ostOcc(I.arrive.x-I.x,I.arrive.z-I.z,30,30);
  const[pcx,pcz,prx,prz]=P.c,Fp=cliF(pcz),wy=Fp-0.6;
  // --- el estanque: agua clarísima, con piedrecitas y monedas en el fondo y las venas del manantial que borbotean
  try{const w=new THREE.Mesh(new THREE.CircleGeometry(1,48),new THREE.MeshPhongMaterial({color:'#5aa4ac',shininess:90,specular:'#d4eaee',transparent:true,opacity:0.62,depthWrite:false}));
    w.scale.set(prx*1.08,prz*1.08,1);w.rotation.x=-Math.PI/2;w.position.set(X(pcx),wy,Z(pcz));w.renderOrder=1;scene.add(w);CLI80.mesh++;}catch(e){CLI80.err='estanque: '+String(e.message||e).slice(0,80);}
  for(let i=0;i<28;i++){const a=i/28*TAU;addCirc(X(pcx+Math.cos(a)*prx*0.78),Z(pcz+Math.sin(a)*prz*0.78),Math.min(prx,prz)*0.3);}addCirc(X(pcx),Z(pcz),prz*0.7);
  for(let i=0;i<220;i++){const a=rnd()*TAU,r=Math.sqrt(rnd())*0.95,lx=pcx+Math.cos(a)*prx*r,lz=pcz+Math.sin(a)*prz*r,y=G(lx,lz);if(y>wy-0.15)continue;
    if(i%3===0)B.cy('coin',X(lx),y+0.04,Z(lz),0.14,0.04);else B.bx('peb',X(lx),y+0.08,Z(lz),0.3+rnd()*0.4,0.16,0.25+rnd()*0.3,rnd()*3);}
  for(const[a,r]of[[-0.3,0.8],[0.15,0.86],[0.5,0.75],[-0.7,0.7],[0.9,0.6]]){const lx=pcx+Math.cos(a)*prx*r,lz=pcz+Math.sin(a)*prz*r;for(const k of[0,1])B.cy('foam',X(lx+k*0.6),wy+0.02,Z(lz-k*0.4),1.4-k*0.6,0.05);}
  ostOcc(pcx,pcz,prx*2+6,prz*2+6);
  // --- el río: ancho desde la fuente y navegable
  try{CLI80.riv=addRiver(CLI_RIV.map(p=>[X(p[0]),Z(p[1])]),15,{dep:1.7,name:'El Clitumno'});}catch(e){CLI80.err='río: '+String(e.message||e).slice(0,80);}
  const rivY=(lz)=>{const r=CLI80.riv;if(!r||!r.L)return cliF(lz)-1;let k=0,bd=1e9;for(let i=0;i<r.pts.length;i++){const d=Math.abs(r.pts[i][1]-Z(lz));if(d<bd){bd=d;k=i;}}return r.L[k]-0.25;};
  for(let i=0;i<CLI_RIV.length-1;i++)ostOcc((CLI_RIV[i][0]+CLI_RIV[i+1][0])/2,(CLI_RIV[i][1]+CLI_RIV[i+1][1])/2,Math.abs(CLI_RIV[i][0]-CLI_RIV[i+1][0])+26,Math.abs(CLI_RIV[i][1]-CLI_RIV[i+1][1]));
  // --- el puente: separa lo sagrado (arriba, solo en barca) de lo profano (abajo, se puede nadar)
  {const[a,b,z]=P.br,y=cliF(z)+3.5;try{ascBridge(B,I,[a,z],[b,z],y,[[(b-a)/2,5.2]],6);}catch(e){CLI80.err='puente: '+String(e.message||e).slice(0,80);}ostOcc((a+b)/2,z,b-a+10,10);
   praRoad(B,I,[[-50,z],[a-12,z]],3.5);praRoad(B,I,[[b+12,z],[120,-160],[150,-200]],3);}
  // --- barcas en la parte sagrada y un embarcadero de madera para bañarse en la profana
  for(const[lz,ry]of[[-115,0.35],[-140,0.2]]){const t=(lz+100)/-80,lx=lerp(55,40,t),y=rivY(lz);B.bx('wood',X(lx),y+0.25,Z(lz),1.6,0.6,5.2,ry);B.bx('dark',X(lx),y+0.5,Z(lz),1.2,0.06,4.6,ry);B.bx('wood',X(lx),y+0.62,Z(lz),1.4,0.1,0.4,ry);}
  {const lz=-215,lx=28,y=rivY(lz);B.bx('wood',X(lx-5),y+0.5,Z(lz),7,0.25,3);for(const s of[-1,1])for(const k of[0,1])B.cy('wood',X(lx-8+k*5),y-0.4,Z(lz+s*1.3),0.12,2);addPlat(X(lx-5),Z(lz),7,3,0,y+0.62);}
  // --- la Flaminia, el camino de la llegada y el de Spoletium
  praRoad(B,I,CLI_ROUTES.umbria.slice(0,-1).concat([S.umbria]),5.5);praRoad(B,I,CLI_ROUTES.picenum.slice(0,-1).concat([S.picenum]),4);
  praRoad(B,I,[[-50,100],[-55,300],[-10,400],[30,415]],5.5);if(I.arrive)praRoad(B,I,[[I.arrive.x-I.x+14,I.arrive.z-I.z],[-200,30],[-50,30]],4);
  praRoad(B,I,[[-50,-12],[60,-12],[86,-12]],3.5);
  for(const lz of[-200,200])try{natMile(X(-57),Z(lz));}catch(e){}
  // --- el templo (lo levanta 093 en su sitio) con su altar delante; las capillas alrededor del estanque
  {const[tx,tz]=P.tp;ostOcc(tx,tz,20,14);for(const k of[0,1]){const ax=tx-18,az=tz-3+k*6;B.bx('trav',X(ax),G(ax,az)+0.55,Z(az),1.6,1.1,1.1);B.bx('trav',X(ax),G(ax,az)+1.15,Z(az),1.9,0.15,1.3);addBox(X(ax),Z(az),1.6,1.1,0);}}
  cliSacellum(B,I,95,-92,Math.PI,true);cliSacellum(B,I,136,-16,0,false);cliSacellum(B,I,152,-96,-Math.PI*0.75,true);cliSacellum(B,I,52,-24,-Math.PI/2,false);cliSacellum(B,I,120,-100,Math.PI,false);
  // --- la colina de los cipreses viejos
  for(let i=0;i<190;i++){const a=rnd()*TAU,r=Math.sqrt(rnd())*P.hill[2]*0.95,lx=P.hill[0]+Math.cos(a)*r,lz=P.hill[1]+Math.sin(a)*r/1.2;if(cliPoolE(lx,lz)<1.35||!ostFree(lx,lz,2,2,0.5))continue;
    const x=X(lx),z=Z(lz),y=terrainH(x,z),s=0.8+rnd()*0.6;B.cy('bark',x,y+0.8*s,z,0.25*s,1.6*s);B.co('cyp',x,y+1.2*s+5*s,z,1.2*s,10*s);addCirc(x,z,0.3);}
  // --- fresnos y álamos en las orillas
  {const r=CLI80.riv;if(r&&r.pts)for(let i=0;i<r.pts.length-1;i++){const a=r.pts[i],b=r.pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;
    for(let t=4;t<L;t+=11)for(const s of[-1,1]){const x=a[0]+ux*t-uz*s*(16+rnd()*4),z=a[1]+uz*t+ux*s*(16+rnd()*4);if(!ostFree(x-I.x,z-I.z,2,2,1)||ostRoadD(x-I.x,z-I.z)<4||rnd()<0.25)continue;const y=terrainH(x,z);
      if(rnd()<0.55){B.cy('bark',x,y+1.5,z,0.2,3);B.co('pop',x,y+7.5,z,1.3,10);}else{B.cy('bark',x,y+2,z,0.25,4);for(const[ox,oz,oy,rr]of[[0,0,6.4,2.2],[1.1,0.6,4.8,1.6],[-1,-0.7,5.2,1.7]])B.co('frax',x+ox,y+oy,z+oz,rr,3.4);}addCirc(x,z,0.3);}}}
  // --- los baños y la posada que da Hispellum
  {const[bx,bz]=P.bath,y=ostGY(X(bx),Z(bz),18,12);B.bx('pla',X(bx),y+2.6,Z(bz),18,5.2,12);B.bx('tile',X(bx),y+5.4,Z(bz),18.6,0.5,12.6);B.cy('pla',X(bx+5),y+5.8,Z(bz),3.6,1.2);B.co('pla',X(bx+5),y+7.2,Z(bz),3.6,1.6);
   B.cy('brk',X(bx-7.5),y+6.8,Z(bz-4.5),0.45,3);B.bx('dark',X(bx-9.03),y+1.6,Z(bz),0.06,3.2,2);for(let i=0;i<3;i++)B.bx('dark',X(bx-6+i*6),y+3.8,Z(bz+6.03),1.4,1,0.06);
   addBox(X(bx),Z(bz),18,12,0);footprints.push({x:X(bx),z:Z(bz),w:18,d:12,a:0});ostOcc(bx,bz,22,16);
   for(let k=0;k<6;k++)B.bx('wood',X(bx-20),y+0.4+k*0.35,Z(bz-3+((k%2)*0.6)),1.2,0.3,3.8);}   // la leña del horno
  {const[hx,hz]=P.hosp;try{ostCourt(B,I,hx,hz,22,18,5,5,{gate:1,col:'pla'});}catch(e){CLI80.err='posada: '+String(e.message||e).slice(0,80);}ostOcc(hx,hz,24,20);}
  for(const[lx,lz,w,d]of[[-30,-232,9,8],[-18,-145,8,7],[-4,-238,8,7]])if(ostFree(lx,lz,w,d,1)){ostInsula(B,I,lx,lz,w,d,1,true,false);ostOcc(lx,lz,w,d);CLI80.lots++;}
  praRoad(B,I,[[-45,-190],[-24,-190],[-4,-200]],3);
  // --- las villas de la orilla
  for(const[vx,vz]of[P.v1,P.v2]){if(!ostFree(vx,vz,26,18,1))continue;ostDomus(B,I,vx,vz,26,18,false);ostOcc(vx,vz,26,18);CLI80.lots++;const y=ostGY(X(vx),Z(vz+13),24,5);
    for(let i=0;i<7;i++)B.cy('mar',X(vx-11+i*22/6),y+1.5,Z(vz+11.5),0.22,3);B.bx('tile',X(vx),y+3.2,Z(vz+11.5),24,0.35,3.4);addSeg(X(vx-12),Z(vz+10),X(vx+12),Z(vz+10),0.4);ostOcc(vx,vz+12,26,5);
    praRoad(B,I,[[vx,vz-12],[vx<0?-45:40,vz-16]],3);}
  // --- Spoletium, en su colina al sur
  {const[sx,sz]=P.spo,top=cliF(sz)+48,R=34,n=22;
   for(let i=0;i<n;i++){const a0=i/n*TAU,a1=(i+1)/n*TAU;if(i===Math.floor(n*0.75))continue;const ax=sx+Math.cos(a0)*R,az=sz+Math.sin(a0)*R,bx=sx+Math.cos(a1)*R,bz=sz+Math.sin(a1)*R,mx=(ax+bx)/2,mz=(az+bz)/2,L=Math.hypot(bx-ax,bz-az);
     const y=Math.min(G(ax,az),G(bx,bz));B.bx('tuf',X(mx),y+3,Z(mz),2.2,7,L+0.3,Math.atan2(bx-ax,bz-az));addSeg(X(ax),Z(az),X(bx),Z(bz),1.1);if(i%4===0){B.bx('tuf',X(ax),y+4,Z(az),4.5,9,4.5);addBox(X(ax),Z(az),4.5,4.5,0);}}
   try{romanTemple({x:X(sx+6),z:Z(sz+4),gy:top-0.2,rot:-Math.PI/2,W:9,L:15,pod:2,colD:0.6,colH:6,nW:4,deep:2,name:'Templo de Spoletium'});}catch(e){}ostOcc(sx+6,sz+4,18,12);
   for(let gx=-28;gx<=28;gx+=9)for(let gz=-28;gz<=28;gz+=9){const lx=sx+gx+(rnd()-0.5)*2,lz=sz+gz+(rnd()-0.5)*2,w=6+rnd()*2,d=6+rnd()*2;if(Math.hypot(gx,gz)>R-7||!ostFree(lx,lz,w,d,1.2))continue;
     ostInsula(B,I,lx,lz,w,d,rnd()<0.3?2:1,false,false);ostOcc(lx,lz,w,d);CLI80.lots++;}
   praRoad(B,I,[[30,415],[sx+Math.cos(TAU*0.75)*R,sz+Math.sin(TAU*0.75)*R+2]],4);}
  // --- bueyes blancos en el prado, campos y huertos al oeste de la Flaminia, olivos en las laderas
  for(let i=0;i<7;i++){const lx=-150+(rnd()-0.5)*60,lz=-20+(rnd()-0.5)*60;try{const g=grp(X(lx),G(lx,lz),Z(lz),rnd()*TAU);oxGeo(g,'#efe9dc');addCirc(X(lx),Z(lz),1.2);}catch(e){}}
  for(let gx=-250;gx<=-80;gx+=10)for(let gz=-420;gz<=380;gz+=10){const lx=gx+5,lz=gz+5;if(Math.hypot(lx+150,lz+20)<55||!ostFree(lx,lz,10,10,0)||ostRoadD(lx,lz)<6)continue;
    const n=fbm(lx*0.02+1.3,lz*0.02+8.1);if(n<0.45)continue;B.bx(n<0.58?'field':'grn',X(lx),G(lx,lz)+0.08,Z(lz),9.6,0.2,9.6);}
  for(let gx=-340;gx<=-250;gx+=9)for(let gz=-300;gz<=300;gz+=9){const lx=gx+(rnd()-0.5)*3,lz=gz+(rnd()-0.5)*3;if(rnd()<0.35||!ostFree(lx,lz,3,3,0.5)||ostRoadD(lx,lz)<5)continue;
    const x=X(lx),z=Z(lz),y=terrainH(x,z),s=0.9+rnd()*0.3;B.cy('bark',x,y+0.8*s,z,0.22*s,1.6*s);B.cy('olv',x,y+2.1*s,z,1.5*s,1.1*s);B.co('olv',x,y+3.1*s,z,1.2*s,1*s);addCirc(x,z,0.3);}
  B.flush();
  CLI80.mesh+=OST80.mesh-c0.mesh;OST80.ins=c0.ins;OST80.dom=c0.dom;OST80.mesh=c0.mesh;
  cli80Steles(I);}

function cli80Steles(I){
  cliSt(I,'clitumno_plinio','Las fuentes del Clitumno','FONS CLITVMNI','Al pie de una colina baja, cubierta de cipreses viejos, brota el agua por varias venas desiguales y forma un estanque ancho. Es tan clara que se pueden contar las monedas que echan los visitantes y las piedrecitas del fondo. Desde aquí el agua corre ya como un río, y se puede navegar. Plinio el Joven, que ahora es un muchacho de dieciocho años, lo contará así en una carta.',40,-40,I,R_(['Plinio el Joven, Cartas VIII 8'],[]));
  cliSt(I,'cli_fuente','Una fuente que es un dios','CLITVMNVS','Para los romanos, el agua que brota de la tierra es sagrada, y esta fuente es un dios: Clitumno. Nadie se baña aquí arriba. Los visitantes echan una moneda y miran cómo baja girando hasta el fondo. El agua está tan fría que no se aguanta mucho rato con la mano dentro. Nota de hoy: un terremoto del siglo V cambió el manantial, que hoy echa mucha menos agua.',66,-34,I,R_(['Plinio el Joven, Cartas VIII 8'],['Fonti del Clitunno (Campello sul Clitunno)'],['Nota de hoy: el caudal es hoy mucho menor.']));
  cliSt(I,'cli_templo','El templo del dios','AEDES CLITVMNI','El templo es antiguo y muy venerado. Dentro está la estatua del dios Clitumno, vestido con la toga de borde púrpura de los magistrados. El dios responde: sus «suertes», unas tablillas con frases escritas que se sacan al azar, dan oráculos a quien pregunta. Nota de hoy: el «tempietto del Clitunno», cerca de aquí, es una iglesia cristiana construida siglos después con piedras romanas.',82,-2,I,R_(['Plinio el Joven, Cartas VIII 8'],['UNESCO, Los lombardos en Italia (Tempietto del Clitunno)'],['La forma del templo es supuesta.']));
  cliSt(I,'cli_capillas','Las capillas','SACELLA','Alrededor del templo hay muchas capillas pequeñas, cada una con su dios, su nombre y su culto. Algunas tienen además su propia fuentecilla: porque, además del padre Clitumno, hay otros manantiales menores, que luego se juntan con el río.',110,-112,I,R_(['Plinio el Joven, Cartas VIII 8'],[],['El número y la forma de las capillas son supuestos.']));
  cliSt(I,'cli_paredes','Lo que escriben los visitantes','TITVLI','Las paredes y las columnas del templo están llenas de inscripciones: los visitantes escriben alabanzas a la fuente y al dios. Plinio dirá que se leen muchas con gusto y que de algunas uno se ríe. Es como el libro de firmas de un lugar famoso.',96,-28,I,R_(['Plinio el Joven, Cartas VIII 8'],[]));
  cliSt(I,'cli_puente','El puente','PONS','Este puente marca la frontera entre lo sagrado y lo profano. Aguas arriba, hacia la fuente, solo se puede ir en barca; aguas abajo se permite nadar. La corriente es tan fuerte que las barcas bajan solas, sin remos, y para subir hay que remar y empujar con pértigas.',12,-148,I,R_(['Plinio el Joven, Cartas VIII 8'],[]));
  cliSt(I,'cli_barcas','Un río navegable desde la fuente','NAVIGIA','Por el Clitumno bajan barcas hasta Mevania, y de allí el agua sigue hacia el Tíber y Roma. Las orillas están cubiertas de fresnos y álamos, que se reflejan en el agua tan clara que parecen dos bosques, uno encima del otro.',26,-120,I,R_(['Plinio el Joven, Cartas VIII 8'],[]));
  cliSt(I,'cli_banos','Baños y posada de Hispellum','BALINEVM','El emperador Augusto regaló este lugar a la colonia de Hispellum. Los de Hispellum, a cambio, ofrecen gratis a los visitantes unos baños públicos y una posada. Hay quien viene de lejos solo para ver la fuente y bañarse río abajo.',-30,-206,I,R_(['Plinio el Joven, Cartas VIII 8','Plinio III 114'],[],['La forma de los edificios es supuesta.']));
  cliSt(I,'cli_bueyes','Los bueyes blancos del Clitumno','ALBI GREGES','Virgilio canta los rebaños blancos que se bañan en el río sagrado: de aquí salen los toros blancos que se sacrifican a Júpiter en el Capitolio cuando un general celebra un triunfo. Hay quien dice que es el agua del río la que les blanquea el pelo.',-140,22,I,R_(['Virgilio, Geórgicas II 146-148','Propercio II 19, 25-26'],[]));
  cliSt(I,'cli_flaminia','La Flaminia por el valle','VIA FLAMINIA','La Vía Flaminia, de Roma a Ariminum, pasa junto a las fuentes. Por eso tantos viajeros se paran aquí: para beber, para dejar una moneda al dios y para descansar a la sombra de los álamos. Al sur queda Spoletium; al norte, Fulginiae y la subida a los Apeninos.',-64,60,I,R_(['Estrabón V 2, 10'],[]));
  cliSt(I,'cli_spoletium','Spoletium','SPOLETIVM','Spoletium es colonia latina desde el 241 a.C. En el 217 a.C., después de vencer junto al lago Trasimeno, Aníbal intentó tomarla, pero los colonos lo rechazaron desde las murallas, y él se apartó hacia el Piceno. Nota de hoy: una de sus puertas se llama aún «Porta Fuga», por ese día.',22,388,I,R_(['Livio XXII 9, 1-3'],['Comune di Spoleto'],['Spoletium está dibujada mucho más cerca de las fuentes.']));
  cliSt(I,'cli_caligula','Un emperador de excursión','CALIGVLA','Hace unos cuarenta años, el emperador Calígula vino hasta aquí, cerca de Mevania, solo para ver el bosque y el río del Clitumno. Allí le recordaron que tenía que completar su guardia de bátavos, y de pronto decidió salir hacia la frontera del Rin. Así empezó una de sus expediciones más extrañas.',76,-146,I,R_(['Suetonio, Calígula 43'],[]));
  cliSt(I,'cli_villas','Villas en la orilla','VILLAE','A lo largo del río hay villas de familias ricas, con pórticos que miran al agua. En verano, los dueños vienen a descansar al fresco y reciben a sus amigos. Muchas son de gente de Hispellum, de Spoletium y de la propia Roma.',100,-232,I,R_(['Plinio el Joven, Cartas VIII 8'],[]));}

// ---------------------------------------------------------------- cuatro personajes inventados (la náyade y la mujer de Hispellum ya estaban)
const CLI_NPC={
 edi:{at:['cli_templo'],dx:-3,dz:4,ic:'🏛️',name:'Atilio, guardián del templo',sub:'cuida el templo y las suertes',look:{chiton:'#e8dcc4',himation:'#8a7a5a',hair:'#8a8278',beard:true},
  hi:'«Silencio junto al estanque, por favor: es la casa del dios».',
  t:[['¿Cómo funcionan las suertes?','Tengo una caja con tablillas de madera; en cada una hay una frase escrita. Quien pregunta hace una ofrenda, se lava las manos y saca una sin mirar. Luego le ayudo a entender lo que el dios le quiere decir. A veces la respuesta es clarísima; otras, hay que pensarla mucho.'],
     ['¿Qué ofrenda prefiere el dios?','Monedas al agua, flores, pasteles de harina y miel. En las fiestas se le sacrifica algún animal en el altar. Lo que no soporta es que alguien se bañe aquí arriba: el agua de la fuente es suya.']],src:'Plinio el Joven, Cartas VIII 8. Nombre inventado.'},
 ban:{at:['cli_banos'],dx:4,dz:3,ic:'♨️',name:'Sabina, encargada de los baños',sub:'de Hispellum',look:{female:true,chiton:'#b8a07a',himation:'#6a4a3a',hair:'#3a2618',veil:true},
  hi:'«Pasa, que es gratis: los baños los paga la colonia de Hispellum».',
  t:[['¿Por qué es gratis?','Porque el divino Augusto regaló este lugar a nuestra colonia, y nosotros, en agradecimiento al dios, recibimos bien a quien viene. Además, los visitantes compran en la posada, en los puestos y dejan dinero en la ciudad. Todos salimos ganando.'],
     ['¿Cómo se calienta el agua?','Con un horno de leña bajo el suelo: el aire caliente corre por debajo y por dentro de las paredes. Yo me encargo de que el esclavo del horno no se duerma. Después del baño caliente, mucha gente prefiere zambullirse en el río, río abajo del puente, que está helado.']],src:'Plinio el Joven, Cartas VIII 8. Nombre inventado.'},
 bar:{at:['cli_barcas','cli_puente'],dx:-4,dz:-3,ic:'🛶',name:'Opio, barquero',sub:'pasea visitantes por el río',look:{short:true,noHimation:true,chiton:'#8a7a5a',hair:'#3b2a1d'},
  hi:'«¿Un paseo hasta la fuente? Subir cuesta, pero bajar es un regalo: la corriente nos lleva sola».',
  t:[['¿Por qué no se puede nadar arriba?','Porque aguas arriba del puente el río es sagrado. Solo se puede ir en barca, con respeto. Aguas abajo cada uno hace lo que quiere: nadar, pescar truchas, dar de beber a los bueyes.'],
     ['¿Hasta dónde llega el río?','Hasta Mevania, y allí se junta con otros ríos que van al Tíber. Por el agua bajan también algunas barcas con mercancías, aunque casi todo va por la Flaminia, en carro.']],src:'Plinio el Joven, Cartas VIII 8. Nombre inventado.'},
 via:{at:['cli_paredes','clitumno_plinio'],dx:4,dz:-3,ic:'✍️',name:'Lucio, viajero',sub:'escribe una alabanza en la pared',look:{chiton:'#efe6d4',himation:'#4a6a8a',hair:'#4a3626'},
  hi:'«Estoy buscando un hueco en la pared para mis versos. ¡Está todo escrito!».',
  t:[['¿Qué vas a escribir?','Algo así: «Lucio, de Roma, bebió de tu agua, Clitumno, y nunca vio nada más claro». No es gran poesía, pero el dios no es exigente. Lo que no haré es lo que hacen algunos: escribir tonterías o insultar a otros visitantes.'],
     ['¿Adónde vas?','A Ariminum por la Flaminia, a ver a mi hermano. Me paro en todos los sitios famosos del camino. Esta noche duermo en la posada de Hispellum, que es gratis, y mañana sigo hacia los Apeninos.']],src:'Plinio el Joven, Cartas VIII 8. Nombre inventado.'}};
const CLI_PN={};
QJ.h.cli=function(arg){const D=CLI_NPC[arg];if(!D)return;const main=()=>hjSay(D.ic,D.name,D.sub,'<p>'+D.hi+'</p>',[...D.t.map(([q,a])=>[q,()=>hjSay(D.ic,D.name,D.sub,'<p>«'+a+'»</p>'+hjSrc(D.src),[['Otra pregunta',main],vmBye])]),vmBye]);main();};
QJ_SETUP.push(['cli80',()=>{if(!CLI80.on||!qjRO()||HJ_OFF)return;for(const k in CLI_NPC){const D=CLI_NPC[k];if(CLI_PN[k])continue;CLI_PN[k]=hjPerson(D.at,D.dx,D.dz,D.look,'qj:cli:'+k,D.name,D.sub);if(CLI_PN[k])CLI80.npc++;}}]);

function cli80Report(){if(!CLI80.on)return 'Clitumno del 80: apagado (?cli80=0)';if(MODE!=='roma')return 'Clitumno del 80: solo en el modo Roma';
  return 'Clitumno del 80: '+(CLI80.built?'construido':'sin construir')+' · '+CLI80.lots+' casas · '+CLI80.steles+' estelas · '+CLI80.npc+'/4 personajes · '+CLI80.mesh+' mallas'+(CLI80.err?' · error: '+CLI80.err:'');}
