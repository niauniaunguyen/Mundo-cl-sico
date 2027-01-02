// ============================================================ GRÁFICOS 10 (5/12): diez mejoras
// G1 · Figuras lejanas que no saltan: en los últimos 12 m antes del límite de 340 (110/180/350 m), la figura de una malla (341) se va
//      deshaciendo con una trama (y al acercarse, se va completando), en vez de aparecer o desaparecer de golpe.
// G2 · Cada edificio con la edad que tenía en ese año: en el 386 a.C. el Partenón tiene ~52 años, el Erecteion 20 (recién acabado),
//      la Stoa Basileios más de un siglo, el Olimpieion de los Pisistrátidas lleva 130 años a medio hacer; en el 80 d.C. el Anfiteatro
//      Flavio y las Termas de Tito se acaban de inaugurar, el Templo de la Paz tiene 5, el Tabularium 158, el templo de Hércules
//      Vencedor unos 200. Lo nuevo, más limpio y claro; lo viejo, con más regueros de lluvia y el mármol amarillento (181, canal rojo).
// G3 · Humo de cocina a sus horas: de los tejados de algunas casas sale humo a la hora de comer y de cenar (Atenas: ariston a mediodía,
//      deipnon al anochecer; Roma: prandium a mediodía y cena desde la hora nona, ~15 h), y en invierno también por la mañana.
// G4 · Ríos según la estación: crecidos y turbios en invierno, más claros en verano; los pequeños (el Iliso, el Erídano) casi sin agua
//      en verano, como cuando Sócrates y Fedro lo vadean descalzos (Platón, Fedro 229a).
// G5 · Figuras planas lejanas con la luz del momento: además de su brillo (259, 270), toman el tono del sol y del cielo (cálidas al
//      atardecer, azuladas de noche), así no destacan junto a las de volumen.
// G6 · Barro y salpicaduras en el pie de los muros, más en los barrios humildes y de trabajo: la Subura, el Emporio, el Velabro; en
//      Atenas, Coile, el Cerámico de los alfareros y el Pireo (181, canal verde).
// G7 · Tejas con variedad: cada tejado de un tono algo distinto, alguna teja rota u oscura, remiendos más nuevos y musgo en los viejos.
// G8 · Polvo en el aire a contraluz: con el sol bajo y de cara, unas motas brillan delante de la cámara (solo en la calle y sin lluvia).
// G9 · El velario del Anfiteatro Flavio desplegado en las horas de sol (los marineros de Miseno lo manejaban desde los 240 mástiles del
//      ático), con franjas de color como las que describe Lucrecio (IV 75-83); y debajo de los toldos de los puestos (272), la luz del
//      suelo toma el color de la lona.
// G10 · Pintura de las estatuas según su edad: la policromía (186) se ve viva en las nuevas y desvaída en las de lugares viejos.
// G2, G6 y G7 van en el sombreado de materiales de 181, que no se usa en el modo ligero (equipos modestos).
const G10={age:null,ageOK:false,smoke:[],smT:0,riv:null,rivSig:'',mot:null,vel:null,velK:0,velT:0,shade:[],stN:0,err:null};
function g10Err(e){if(!G10.err)G10.err=String(e&&e.message||e).slice(0,140);}
// ---------------------------------------------------------------- G1: trama en el límite de las figuras lejanas
const G10F={u0:{value:1e6},u1:{value:1e6+1}};
{const f=ffMat;ffMat=function(){const m=f.apply(this,arguments);if(!m.userData.g10){m.userData.g10=1;
  m.onBeforeCompile=sh=>{sh.uniforms.uF0=G10F.u0;sh.uniforms.uF1=G10F.u1;
    sh.vertexShader='varying float vG10S;varying vec3 vG10W;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvG10W=(modelMatrix*vec4(transformed,1.0)).xyz;vG10S=length(modelMatrix[1].xyz);');   /* v565: las estatuas grandes (la Prómacos) no se desvanecen: 340 no las aparta nunca */
    sh.fragmentShader='uniform float uF0,uF1;varying float vG10S;varying vec3 vG10W;\n'+sh.fragmentShader.replace('void main() {','void main() {\n{float d=length(vG10W.xz-cameraPosition.xz);float k=clamp((d-uF0)/(uF1-uF0),0.0,1.0);'+
      'vec2 q=mod(floor(gl_FragCoord.xy),4.0);float b=(mod(q.x+q.y*2.0,4.0)*4.0+mod(q.x*2.0+q.y,4.0)+0.5)/16.0;if(k>b&&vG10S<=1.5)discard;}');};
  m.customProgramCacheKey=()=>'g10fade';m.needsUpdate=true;}return m;};}
gfHook('342_trama',function(){try{const D=flDist();G10F.u1.value=D-1;G10F.u0.value=D-13;}catch(e){}});
// ---------------------------------------------------------------- G2 + G6: mapa de edad y de suciedad de cada zona
// [id del lugar, años en ese momento, radio]; suciedad: [id, 0-1, radio]
const G10_AGE={atenas:[['partenon',52,45],['erecteion',20,22],['propileos',50,32],['hefestion',30,25],['poikile',80,28],['basileios',115,20],['bouleuterion',25,22],['metroon',115,22],
    ['odeion',50,40],['pompeion',15,30],['olimpieion',130,60],['teatro',60,45],['asklepieion',34,25],['eleusinion',100,25],['ceca',15,18],['fuente',145,15],['bema',17,30],['dipilon',93,30],
    ['estrategeion',45,18],['pir_agora',60,60]],
  roma:[['ro_coliseo',0,110],['ro_termas',0,60],['ro_paz',5,60],['ro_coloso',15,15],['ro_julio',109,20],['ro_curia',109,20],['ro_saturno',122,22],['ro_castor',74,22],['ro_vesta',15,15],
    ['ro_basilica_julia',68,50],['ro_basilica_emilia',58,50],['ro_tabularium',158,40],['ro_panteon',105,35],['ro_pompeyo',135,90],['ro_marcelo',93,55],['ro_mausoleo',108,45],
    ['ro_arapacis',89,15],['ro_piramide',92,15],['ro_hercules',200,15],['ro_portuno',150,15],['ro_cesar',126,60],['ro_augusto',82,60],['ro_apolo',108,30],['ro_acueducto',28,40],['ro_rostra',120,15]]};
const G10_DIRT={atenas:[['demo_koile',0.75,220],['demo_kerameis',0.6,220],['ceramico',0.45,120],['pireo',0.5,260],['pir_agora',0.45,160],['demo_diomeia',0.4,180],['demo_skambonidai',0.3,160],['mercado',0.35,90]],
  roma:[['ro_subura',0.85,230],['ro_emporio',0.65,180],['ro_isla',0.35,120],['ro_circo',0.3,160],['ro_hercules',0.45,120],['ro_portuno',0.45,100]]};
function g10AgeBake(){if(G10.ageOK||typeof PLACES==='undefined'||!PLACES.length)return;const ro=MODE==='roma',A=G10_AGE[ro?'roma':'atenas'],D=G10_DIRT[ro?'roma':'atenas'];
  const pts=[];for(const [id,v,r] of A){const p=PLACES.find(q=>q.id===id);if(p&&Math.abs(p.x)<6000&&Math.abs(p.z)<6000)pts.push({x:p.x,z:p.z,v:Math.min(1,v/200),r,c:0});}
  for(const [id,v,r] of D){const p=PLACES.find(q=>q.id===id);if(p&&Math.abs(p.x)<6000&&Math.abs(p.z)<6000)pts.push({x:p.x,z:p.z,v,r,c:1});}
  if(pts.length<3)return;G10.ageOK=true;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const p of pts){x0=Math.min(x0,p.x-p.r);x1=Math.max(x1,p.x+p.r);z0=Math.min(z0,p.z-p.r);z1=Math.max(z1,p.z+p.r);}
  const S=Math.max(x1-x0,z1-z0)+400,N=256,cx=(x0+x1)/2-S/2,cz=(z0+z1)/2-S/2,d=new Uint8Array(N*N*4),R=new Float32Array(N*N).fill(0.45),G=new Float32Array(N*N).fill(0.12);
  for(const p of pts){const rr=p.r*1.35,i0=Math.max(0,Math.floor((p.x-rr-cx)/S*N)),i1=Math.min(N-1,Math.ceil((p.x+rr-cx)/S*N)),j0=Math.max(0,Math.floor((p.z-rr-cz)/S*N)),j1=Math.min(N-1,Math.ceil((p.z+rr-cz)/S*N));
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=cx+(i+0.5)*S/N,z=cz+(j+0.5)*S/N,dd=Math.hypot(x-p.x,z-p.z);const w=1-sstep(clamp((dd-p.r*0.7)/(p.r*0.65),0,1));if(w<=0)continue;
      const k=j*N+i;if(p.c)G[k]=Math.max(G[k],G[k]+(p.v-G[k])*w);else R[k]=R[k]+(p.v-R[k])*w;}}
  for(let k=0;k<N*N;k++){d[k*4]=Math.round(R[k]*255);d[k*4+1]=Math.round(G[k]*255);d[k*4+3]=255;}
  const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;G10.age=t;
  try{const U=mfxU();U.uAge.value=t;U.uAgeB.value.set(cx,cz,S,1);}catch(e){g10Err(e);}}
function g10AgeAt(x,z){try{const U=mfxU(),B=U.uAgeB.value,t=G10.age;if(!t||B.w<0.5)return 0.45;const N=t.image.width,i=Math.floor((x-B.x)/B.z*N),j=Math.floor((z-B.y)/B.z*N);if(i<0||j<0||i>=N||j>=N)return 0.45;return t.image.data[(j*N+i)*4]/255;}catch(e){return 0.45;}}
slowTick(()=>{if(typeof state==='undefined'||!state||ui==='start')return;try{g10AgeBake();}catch(e){g10Err(e);}},3000,'342-edad');
// ---------------------------------------------------------------- G3: humo de cocina
function g10Meal(){const h=clock.h,ro=MODE==='roma';let mo=3;try{mo=calNow().mo;}catch(e){}const win=mo===11||mo===0||mo===1;
  if(h>=11&&h<13.3)return 1;if(ro?(h>=14.5&&h<17.5):(h>=17.5&&h<20.5))return 1;if(win&&h>=6.5&&h<9)return 0.7;return 0;}
function g10Hash(x,z){const s=Math.sin(x*12.9898+z*78.233)*43758.5453;return s-Math.floor(s);}
function g10SmokeTick(dt){const L=G10.smoke;for(let i=L.length-1;i>=0;i--){const o=L[i];o.t+=dt;const k=o.t/o.life;if(k>=1){scene.remove(o.s);o.s.material.dispose();L.splice(i,1);continue;}
    o.s.position.y=o.y+k*9;o.s.position.x=o.x+k*2.5;const sc=1.2+k*4;o.s.scale.set(sc,sc,1);o.s.material.opacity=0.3*Math.sin(Math.PI*Math.min(1,k*1.3));}
  G10.smT-=dt;if(G10.smT>0)return;G10.smT=0.5;if(player.x>8000)return;const meal=g10Meal();if(!meal||L.length>60)return;
  if(!G10.hs||Math.hypot(player.x-G10.hx,player.z-G10.hz)>40){G10.hx=player.x;G10.hz=player.z;const C=[],v=new THREE.Vector3();
    const M=new THREE.Matrix4(),src=[];try{for(const im of scene.children){if(!im.isInstancedMesh||im.userData.veg||!im.visible)continue;const g=im.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,hh=bb.max.y-bb.min.y,w1=Math.min(bb.max.x-bb.min.x,bb.max.z-bb.min.z),w2=Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z);if(hh<1.8||hh>14||w1<2||w2<4)continue;   // casas (no muros, árboles ni piedras)
      const bs=im.userData.chunk&&im.geometry.boundingSphere;if(bs&&Math.hypot(bs.center.x-player.x,bs.center.z-player.z)>bs.radius+200)continue;for(let i=0;i<im.count;i++){im.getMatrixAt(i,M);src.push({im,m:M.clone()});}}}catch(e){}
    let nn=0;for(const r of src){v.setFromMatrixPosition(r.m);const d=Math.hypot(v.x-player.x,v.z-player.z);if(d<=170)nn++;if(d>170||d<12||g10Hash(Math.round(v.x),Math.round(v.z))>0.22)continue;
      const G=r.im.geometry;if(!G.boundingBox)G.computeBoundingBox();const sy=new THREE.Vector3().setFromMatrixScale(r.m).y;C.push({x:v.x,z:v.z,y:v.y+G.boundingBox.max.y*sy-0.3,d});}
    C.sort((a,b)=>a.d-b.d);G10.hs=C.slice(0,10);G10.dbg=src.length+'/'+nn+'/'+C.length+' @'+Math.round(player.x)+','+Math.round(player.z);}
  for(const c of G10.hs){if(Math.random()>0.55*meal)continue;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:HALO_TEX,color:'#6e6862',transparent:true,opacity:0,depthWrite:false}));
    s.position.set(c.x,c.y,c.z);scene.add(s);L.push({s,x:c.x+(Math.random()-0.5)*0.6,y:c.y,z:c.z,t:0,life:4+Math.random()*2});}}
gfHook('342_humo',function(dt){try{if(typeof state!=='undefined'&&state&&ui!=='start')g10SmokeTick(dt);}catch(e){g10Err(e);}});
// ---------------------------------------------------------------- G4: ríos según la estación
function g10Rivers(){if(typeof CARVE==='undefined')return;let mo=3;try{mo=calNow().mo;}catch(e){}const se=mo===11||mo===0||mo===1?'inv':mo<=4?'pri':mo<=7?'ver':'oto';
  const sig=se+':'+CARVE.rivers.length;if(sig===G10.rivSig)return;G10.rivSig=sig;
  for(const r of CARVE.rivers){const m=r.mesh;if(!m||!m.material||!m.material.color)continue;const u=m.userData;if(!u.g10c){u.g10c=m.material.color.clone();u.g10o=m.material.opacity;u.g10y=m.position.y;}
    const small=r.w<9,mud=new THREE.Color('#77704e');m.material.color.copy(u.g10c);
    if(se==='inv'){m.material.color.lerp(mud,0.38);m.material.opacity=Math.min(0.96,u.g10o+0.06);m.position.y=u.g10y;}
    else if(se==='pri'){m.material.color.lerp(mud,0.16);m.material.opacity=u.g10o;m.position.y=u.g10y;}
    else if(se==='ver'){m.material.color.offsetHSL(0,0.03,0.03);m.material.opacity=small?Math.max(0.45,u.g10o-0.3):u.g10o;m.position.y=u.g10y-(small?0.14:0);}
    else{m.material.color.lerp(mud,0.08);m.material.opacity=u.g10o;m.position.y=u.g10y-(small?0.06:0);}}}
slowTick(()=>{try{if(typeof state!=='undefined'&&state&&ui!=='start')g10Rivers();}catch(e){g10Err(e);}},5000,'342-rios');
// ---------------------------------------------------------------- G5: tono de las figuras planas
const G10T=new THREE.Color(1,1,1),_g10a=new THREE.Color(),_g10b=new THREE.Color();
gfHook('342_tono_impostores',function(){try{_g10a.copy(sun.color).multiplyScalar(sun.intensity||0);_g10b.copy(hemi.color).multiplyScalar((hemi.intensity||0)*0.8);_g10a.add(_g10b);
  const mx=Math.max(_g10a.r,_g10a.g,_g10a.b,1e-3);_g10a.multiplyScalar(1/mx);G10T.lerp(_g10a.lerp(_g10b.setRGB(1,1,1),0.35),0.1);
  const set=m=>{if(m&&m.material&&m.material.uniforms&&m.material.uniforms.uTint)m.material.uniforms.uTint.value.copy(G10T);};
  if(typeof IMP!=='undefined')set(IMP.mesh);if(typeof IMB!=='undefined')for(const k in IMB.mesh)set(IMB.mesh[k]);}catch(e){}});
// ---------------------------------------------------------------- G8: polvo a contraluz
function g10Motes(){const N=70,P=new Float32Array(N*3);for(let i=0;i<N;i++){P[i*3]=(Math.random()-0.5)*10;P[i*3+1]=(Math.random()-0.3)*4;P[i*3+2]=-1-Math.random()*8;}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));
  const m=new THREE.PointsMaterial({color:'#ffe2a8',size:0.035,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});
  const pts=new THREE.Points(g,m);pts.frustumCulled=false;pts.userData.noCull=1;pts.userData.noSeal=1;camera.add(pts);if(!camera.parent)scene.add(camera);G10.mot=pts;}
const _g10v=new THREE.Vector3();
gfHook('342_polvo_contraluz',function(dt){try{if(typeof state==='undefined'||!state||ui==='start')return;if(!G10.mot)g10Motes();const M=G10.mot;
  let k=0;const e=SUNDIR.y;if(e>0.02&&e<0.42&&player.x<8000&&!(typeof WXS!=='undefined'&&WXS.rain>0.05)&&!(typeof INT!=='undefined'&&INT.in)&&!(typeof FLY!=='undefined'&&FLY.on)){
    camera.getWorldDirection(_g10v);const al=_g10v.x*SUNDIR.x+_g10v.y*SUNDIR.y+_g10v.z*SUNDIR.z;k=clamp((al-0.55)/0.35,0,1)*clamp((0.42-e)/0.2,0,1);}
  M.material.opacity+=(k*0.75-M.material.opacity)*Math.min(1,dt*2);M.visible=M.material.opacity>0.01;if(!M.visible)return;
  const P=M.geometry.attributes.position,t=performance.now()/1000;for(let i=0;i<P.count;i++){let y=P.getY(i)+dt*(0.05+0.04*Math.sin(i+t*0.3));let x=P.getX(i)+dt*0.06*Math.sin(i*1.7+t*0.2);if(y>2.6)y=-1.3;if(x>5)x=-5;P.setXY(i,x,y);}P.needsUpdate=true;}catch(e){g10Err(e);}});
// ---------------------------------------------------------------- G9: velario y luz de color bajo los toldos
function g10VelGeo(f){const C=ROMA.col,A=94,B=78,ai=A-1-f*46,bi=B-1-f*46,N=80,pos=[],col=[],idx=[],gy=2;   // f: 0 recogido … 1 desplegado (deja abierta la arena)
  const cols=[new THREE.Color('#efe4c8'),new THREE.Color('#d9a441'),new THREE.Color('#efe4c8'),new THREE.Color('#b9583e')];
  for(let i=0;i<=N;i++){const t=i/N*TAU,c=cols[Math.floor(i/2)%4];for(const [a,b,y] of [[A-1,B-1,47.6],[(A-1+ai)/2,(B-1+bi)/2,46.2-2.2*f],[ai,bi,45.6-3*f]]){pos.push(C.x+a*Math.cos(t),gy+y,C.z+b*Math.sin(t));col.push(c.r,c.g,c.b);}}
  for(let i=0;i<N;i++)for(let k=0;k<2;k++){const a=i*3+k,b=(i+1)*3+k;idx.push(a,b,a+1,b,b+1,a+1);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();return g;}
function g10VelTick(dt){if(MODE!=='roma'||typeof ROMA==='undefined'||!ROMA.col)return;const want=(clock.h>=9&&clock.h<17.5&&DAYF>0.5&&!(typeof WXS!=='undefined'&&WXS.rain>0.2))?1:0;
  if(!G10.vel){const m=new THREE.Mesh(g10VelGeo(0.02),new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true,opacity:0.93}));m.castShadow=true;m.receiveShadow=false;
    m.userData.noMerge=1;m.userData.noInst=1;m.userData.noRoof=1;scene.add(m);G10.vel=m;G10.velK=0.02;}
  const k=G10.velK,nk=k+Math.sign(want-k)*Math.min(Math.abs(want-k),dt/30);if(Math.abs(nk-k)>1e-4){G10.velT+=Math.abs(nk-k);G10.velK=nk;if(G10.velT>0.04||nk===want){G10.velT=0;const o=G10.vel.geometry;G10.vel.geometry=g10VelGeo(Math.max(0.02,nk));o.dispose();}}}
gfHook('342_velario',function(dt){try{if(typeof state!=='undefined'&&state&&ui!=='start')g10VelTick(dt);}catch(e){g10Err(e);}});
// luz de color bajo los toldos de los puestos
{const f=placeModules;placeModules=function(prefix,items,opt){const r=f.apply(this,arguments);try{if(/^K2_puesto/.test(prefix))for(const it of items){if(!it.cr)continue;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(3.3,2.6),new THREE.MeshBasicMaterial({color:it.cr.clone().lerp(new THREE.Color(1,1,1),0.35),transparent:true,opacity:0,blending:THREE.MultiplyBlending,premultipliedAlpha:true,depthWrite:false}));
  m.rotation.x=-Math.PI/2;m.rotation.z=it.a||0;m.position.set(it.x,(it.y||0)+0.04,it.z);m.renderOrder=2;m.userData.noMerge=1;m.userData.noInst=1;m.userData.noRoof=1;scene.add(m);G10.shade.push(m);}}catch(e){g10Err(e);}return r;};}
slowTick(()=>{if(!G10.shade.length)return;let k=0;try{k=clamp(DAYF*(sun.intensity||0)/1.2,0,1)*(typeof WXS!=='undefined'&&WXS.rain>0.1?0.3:1);}catch(e){}
  for(const m of G10.shade){m.material.opacity=k;m.visible=k>0.02;}},1500,'342-toldos');
// ---------------------------------------------------------------- G10: pintura de las estatuas según la edad del lugar
const G10S=new Map();
function g10StMat(m,lv){const key=m.uuid+':'+lv;let n=G10S.get(key);if(n)return n;n=m.clone();const ob=m.onBeforeCompile,f=lv===1?0.72:0.42,gr=new THREE.Color('#d8d0c0');
  n.onBeforeCompile=function(sh,r){ob.call(this,sh,r);try{sh.uniforms.uPaint.value*=f;sh.uniforms.uCloth.value.lerp(gr,lv===1?0.25:0.5);}catch(e){}};
  n.customProgramCacheKey=m.customProgramCacheKey;G10S.set(key,n);return n;}
slowTick(()=>{if(typeof STB==='undefined'||!G10.ageOK)return;let n=0;for(const s of STB.list){if(!s.bp||s.g10)continue;s.g10=1;if(n++>12)break;
    const p=new THREE.Vector3();s.g.getWorldPosition(p);const ag=g10AgeAt(p.x,p.z),lv=ag<0.3?0:ag<0.55?1:2;if(!lv)continue;
    s.bp.traverse(o=>{if(!o.isMesh||Array.isArray(o.material))return;const m=o.material;if(m.customProgramCacheKey&&m.customProgramCacheKey()==='stPaint2')o.material=g10StMat(m,lv);});G10.stN++;}},1000,'342-estatuas');
function g10Report(){return 'Gráficos 10: edad '+(G10.ageOK?'sí':'no')+' · humo '+G10.smoke.length+' · velario '+(G10.vel?Math.round(G10.velK*100)+' %':'—')+' · luz de toldos '+G10.shade.length+' · estatuas envejecidas '+G10.stN+' · ríos '+G10.rivSig+(G10.err?' · ERROR '+G10.err:'')+' · tareas '+SLOW.L.filter(T=>/^342/.test(T.name)).map(T=>T.name+':'+T.n+(T.err?'✗'+T.err:'')).join(',');}
