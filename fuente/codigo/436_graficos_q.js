// ============================================================ GRÁFICOS Q (17/12)
// De las diez propuestas gráficas del 17/12, varias ya estaban hechas (TRASPASO lo detalla). Aquí, lo que faltaba:
//  G6 MÁRMOL TRANSLÚCIDO. El mármol del Pentélico y el de Luni dejan pasar un poco la luz: a contraluz, los cantos de columnas,
//     cornisas y estatuas se encienden con un tono cálido. Se añade al sombreado del mármol de 181 (no en el modo ligero).
//  G8 SUELOS PULIDOS QUE REFLEJAN. En los interiores (204), los suelos de mármol reflejan un poco la sala: un reflejo fijo, cálido
//     abajo y más oscuro arriba (como una cella con su techo de casetones), sin coste por imagen.
//  G9 LLUVIA EN LOS TEMPLOS. A lo largo de la sima de los templos, gárgolas con cabeza de león (en el Partenón solo en las esquinas;
//     en otros, como el templo de Zeus en Olimpia, en todo el lado largo). Cuando llueve fuerte, de cada una cae un chorro hasta el
//     suelo. Gárgolas y chorros: dos dibujos en total (copias instanciadas). ?gq=0 lo apaga.
// Prefijo gq, objeto GQQ.
const GQQ={off:/[?&](gq|nuevo)=0/.test(location.search),tm:[],sp:null,st:null,n:0,mar:0,flo:0,env:null,err:null};
function gqErr(e){if(!GQQ.err)GQQ.err=String(e&&e.message||e).slice(0,140);}

// ---------------------------------------------------------------- G6 mármol translúcido
const GQQ_U={uGqSun:{value:(typeof LIGHTDIR!=='undefined'?LIGHTDIR:new THREE.Vector3(0.4,0.8,0.3))},uGqK:{value:0.0}};
{const f=mfx;mfx=function(mat,kind){const r=f.apply(this,arguments);if(kind==='m'&&!GQQ.off&&mat&&!mat.userData.gq6){mat.userData.gq6=1;GQQ.mar++;const prev=mat.onBeforeCompile;
    mat.onBeforeCompile=function(sh,rr){if(prev)prev.call(this,sh,rr);Object.assign(sh.uniforms,GQQ_U);
      if(sh.vertexShader.indexOf('#include <project_vertex>')<0||sh.fragmentShader.indexOf('#include <dithering_fragment>')<0)return;
      sh.vertexShader='varying vec3 vGqW;varying vec3 vGqN;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{vec4 gw=vec4(transformed,1.0);vec3 gn=objectNormal;\n#ifdef USE_INSTANCING\ngw=instanceMatrix*gw;gn=mat3(instanceMatrix)*gn;\n#endif\nvGqW=(modelMatrix*gw).xyz;vGqN=normalize(mat3(modelMatrix)*gn);}');
      sh.fragmentShader='uniform vec3 uGqSun;uniform float uGqK;varying vec3 vGqW;varying vec3 vGqN;\n'+sh.fragmentShader.replace('#include <dithering_fragment>',
        '{vec3 V=normalize(cameraPosition-vGqW),L=normalize(uGqSun);float back=pow(clamp(dot(-V,L),0.0,1.0),3.0);float edge=1.0-abs(dot(normalize(vGqN),V));'+
        'gl_FragColor.rgb+=vec3(1.0,0.78,0.55)*back*(0.25+0.75*edge*edge)*uGqK;}\n#include <dithering_fragment>');};
    const ck=mat.customProgramCacheKey;mat.customProgramCacheKey=function(){return (ck?ck.call(this):'')+'|gq6';};mat.needsUpdate=true;}return r;};}
// fuerza según la luz del día (de noche, nada)
slowTick(()=>{try{const sunUp=Math.max(0,(typeof LIGHTDIR!=='undefined'?LIGHTDIR.y:0.5));GQQ_U.uGqK.value=GQQ.off?0:0.22*Math.min(1,sunUp*3)*(1-Math.min(1,((typeof WXS!=='undefined'&&WXS.cl)||0)*0.8));}catch(e){}},1000,'436_marmol');

// ---------------------------------------------------------------- G8 suelos pulidos en los interiores
function gqEnv(){if(GQQ.env)return GQQ.env;const S=64,faces=[];for(let i=0;i<6;i++){const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');
    if(i===2){x.fillStyle='#4a3a2c';x.fillRect(0,0,S,S);x.strokeStyle='#2e241a';x.lineWidth=3;for(let k=0;k<=S;k+=16){x.beginPath();x.moveTo(k,0);x.lineTo(k,S);x.moveTo(0,k);x.lineTo(S,k);x.stroke();}}   // techo de casetones
    else if(i===3){x.fillStyle='#8a7a66';x.fillRect(0,0,S,S);}
    else{const g=x.createLinearGradient(0,0,0,S);g.addColorStop(0,'#3a2e24');g.addColorStop(0.55,'#9a8670');g.addColorStop(1,'#c8b49a');x.fillStyle=g;x.fillRect(0,0,S,S);x.fillStyle='rgba(255,220,160,.35)';x.fillRect(S*0.4,S*0.45,S*0.2,S*0.4);}   // paredes con la puerta luminosa
    faces.push(c);}
  GQQ.env=new THREE.CubeTexture(faces);GQQ.env.needsUpdate=true;return GQQ.env;}
const GQQ_FM=new Map();
function gqFloor(R){if(GQQ.off||!R||!R.g||R.gq8)return;R.gq8=1;const ro=MODE==='roma',bb=new THREE.Box3(),sz=new THREE.Vector3(),c=new THREE.Color();
  R.g.traverse(o=>{if(!o.isMesh||Array.isArray(o.material)||!o.geometry)return;const m=o.material;if(!m.color||m.transparent||m.envMap)return;
    if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();bb.copy(o.geometry.boundingBox);bb.getSize(sz);sz.multiply(o.scale);
    if(sz.y>0.45||sz.x<2||sz.z<2||o.position.y>0.3)return;c.copy(m.color);const lum=c.r*0.3+c.g*0.55+c.b*0.15;if(lum<0.55||Math.abs(c.r-c.b)>0.25)return;   // claro y poco saturado: mármol o estuco pulido
    let m2=GQQ_FM.get(m);if(!m2){m2=m.clone();m2.envMap=gqEnv();m2.reflectivity=ro?0.16:0.12;if('combine' in m2)m2.combine=THREE.MixOperation;m2.userData=Object.assign({},m.userData,{gq8:1});GQQ_FM.set(m,m2);}o.material=m2;GQQ.flo++;});}
{const f=int2Room;int2Room=function(room){const R=f.apply(this,arguments);try{gqFloor(R);}catch(e){gqErr(e);}return R;};}

// ---------------------------------------------------------------- G9 gárgolas con cabeza de león y chorros con la lluvia
{const f=temple;temple=function(o){const r=f.apply(this,arguments);try{if(r&&o&&!GQQ.off)GQQ.tm.push({x:o.x,z:o.z,W:o.W,L:o.L,a:o.rot||0,y:r.gy+(r.top||0),g:r.gy,all:!/Partenón|Parthenon/i.test(o.name||'')});}catch(e){gqErr(e);}return r;};}
// juntar formas sencillas (posición y normal) en una sola
function gqMerge(L){const P=[],N=[];for(const g0 of L){const g=g0.index?g0.toNonIndexed():g0;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.computeBoundingSphere();return G;}
function gqBuild(){if(GQQ.sp||GQQ.off||!GQQ.tm.length)return;const pts=[];
  for(const T of GQQ.tm){if(!(T.W>4&&T.L>6&&T.y>T.g+3)||T.x>8000)continue;   // solo en la ciudad (los destinos se ven de lejos)
    const hw=T.W/2+0.25,n=T.all?Math.max(2,Math.round(T.L/6)):2;
    for(const s of[-1,1])for(let i=0;i<n;i++){const lz=n===2?(i?1:-1)*(T.L/2-0.6):-T.L/2+0.6+i*(T.L-1.2)/(n-1),p=toW(s*hw,lz,T.x,T.z,T.a);pts.push({x:p[0],z:p[1],y:T.y-0.25,ry:T.a+(s>0?Math.PI/2:-Math.PI/2),gy:T.g});}}
  if(!pts.length)return;GQQ.n=pts.length;
  // cabeza de león sencilla: hocico, melena y boca abierta (una forma)
  const parts=[new THREE.BoxGeometry(0.34,0.3,0.26),new THREE.SphereGeometry(0.22,8,6),new THREE.BoxGeometry(0.16,0.08,0.18)];parts[0].translate(0,0,0.1);parts[1].translate(0,0.02,-0.02);parts[2].translate(0,-0.06,0.26);
  const geo=gqMerge(parts);
  const lm=(typeof M!=='undefined'&&M.marble)||lam('#efe7d8');const sp=new THREE.InstancedMesh(geo,lm,pts.length);
  const sg=new THREE.CylinderGeometry(0.045,0.07,1,5,1,true);sg.translate(0,-0.5,0);
  const sm=new THREE.MeshBasicMaterial({color:'#cfe0ee',transparent:true,opacity:0.5,depthWrite:false});const st=new THREE.InstancedMesh(sg,sm,pts.length);
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),s=new THREE.Vector3(1,1,1);
  pts.forEach((p,i)=>{e.set(0,p.ry,0);q.setFromEuler(e);m4.compose(v.set(p.x,p.y,p.z),q,s);sp.setMatrixAt(i,m4);
    const fw=0.45,dx=Math.sin(p.ry)*fw,dz=Math.cos(p.ry)*fw,h=Math.max(0.5,p.y-0.1-p.gy);m4.compose(v.set(p.x+dx,p.y-0.08,p.z+dz),q.identity(),s.set(1,h,1));st.setMatrixAt(i,m4);s.set(1,1,1);});
  for(const m of[sp,st]){m.userData.noInst=1;m.userData.noMerge=1;m.userData.noCull=1;m.frustumCulled=false;m.raycast=()=>{};scene.add(m);}
  sp.castShadow=true;st.visible=false;GQQ.sp=sp;GQQ.st=st;GQQ.pts=pts;}
slowTick(()=>{if(GQQ.off)return;try{if(!GQQ.sp&&typeof state!=='undefined'&&state&&ui!=='start')gqBuild();if(!GQQ.st)return;const r=(typeof WXS!=='undefined'&&WXS.rain)||0,near=player.x<8000;
  GQQ.st.visible=near&&r>0.35;if(GQQ.st.visible)GQQ.op=0.25+0.4*Math.min(1,(r-0.35)/0.5);GQQ.sp.visible=near;}catch(e){gqErr(e);}},700,'436_lluvia');
// el chorro tiembla un poco (una sola escala para todos: barato)
gfHook('436_chorros',function(dt){if(!GQQ.st||!GQQ.st.visible)return;GQQ.st.material.opacity=(GQQ.op||0.4)*(0.9+0.2*Math.random());});
function gqReport(){return 'Gráficos Q: mármoles translúcidos '+GQQ.mar+' · suelos pulidos '+GQQ.flo+' · gárgolas '+GQQ.n+(GQQ.err?' · error: '+GQQ.err:'');}
