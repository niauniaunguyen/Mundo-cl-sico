// ============================================================ LA IMAGEN DE CERCA (v554; análisis del 30/12, medida 5)  ·  ?img5=0 lo apaga
// 1. Hombros. En las figuras sencillas (los personajes con nombre, casi toda Tebas, quien juega) las mangas salían rectas a la altura de la
//    barbilla, como hombreras. Aquí se corrigen las piezas de Blender ya cargadas, una vez: los hombros caen desde el cuello, son algo
//    más estrechos, y la manga se ciñe al brazo. Sirve para todo el mundo y no cuesta nada al jugar.
// 2. El suelo de los sitios donde más se mira (imcSitios): manchas de tierra pisada y roderas, piedras, matas y cacharros junto a
//    los muros. Una malla por sitio, sin sombra propia y sin choque: solo se ve de cerca.
// 3. La muralla: hiladas de adobe, desconchones y zócalo de piedras, en vez de una pared lisa.
// Prefijo imc. Prueba: imcReport().
const IMC={on:!/[?&]img5=0/.test(location.search),h:false,S:[],n:0,err:null};
function imcErr(w,e){if(!IMC.err)console.warn('imc',w,e);IMC.err=w+': '+String(e&&e.message||e).slice(0,140);}
const imcS=(v,a,b)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
// cuánto baja y se estrecha cada punto, en el espacio de la figura (metros)
function imcPt(v){const a=Math.abs(v.x),up=imcS(v.y,1.2,1.56);v.y-=0.076*up*imcS(a,0.055,0.2);if(a>0.14&&v.y>1.1)v.x-=Math.sign(v.x)*(a-0.14)*0.3*imcS(v.y,1.1,1.45);return v;}
function imcHombros(){if(IMC.h||!GLB.ok)return;IMC.h=true;const v=new THREE.Vector3(),seen=new Set();
  for(const n of['P_tunic_short','P_chiton_m','P_chiton_f','P_himation_m','P_himation_f','P_toga','P_lorica','P_sleeve_l','P_sleeve_r','P_arm_l','P_arm_r']){const P=GLB.parts[n];if(!P)continue;
    const arm=/_(l|r)$/.test(n),px=arm?(n.endsWith('_l')?-0.215:0.215):P.pos.x,py=arm?1.585:P.pos.y,pz=arm?0:P.pos.z;
    for(const m of P.meshes){const g=m.geo;if(!g||seen.has(g))continue;seen.add(g);const inv=m.mat.clone().invert(),Q=g.attributes.position,sl=/sleeve/.test(n);
      for(let i=0;i<Q.count;i++){v.fromBufferAttribute(Q,i).applyMatrix4(m.mat);
        if(sl){const k=0.86;v.z*=k;v.x*=k;if(v.y>0.02)v.y=0.02+(v.y-0.02)*0.7;}
        // el brazo se mueve entero (no solo la parte de arriba): si no, el codo se deformaría
        v.x+=px;v.y+=py;v.z+=pz;if(arm){v.x-=Math.sign(v.x)*0.02;v.y-=0.08;const a=Math.abs(v.x);if(v.y>1.5&&a<0.17)v.y+=0.03*imcS(0.17-a,0,0.08);}else imcPt(v);
        v.x-=px;v.y-=py;v.z-=pz;v.applyMatrix4(inv);Q.setXYZ(i,v.x,v.y,v.z);}
      Q.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();if(g.boundingBox)g.computeBoundingBox();}}}
if(IMC.on){const f=betterTrees;betterTrees=function(){const r=f.apply(this,arguments);try{imcHombros();}catch(e){imcErr('hombros',e);}return r;};}
// ---------------------------------------------------------------- el suelo de los sitios principales
function imcSitios(){const L=[],P=id=>{const p=typeof PLACES!=='undefined'&&PLACES.find(q=>q.id===id);if(p)L.push([id,p.x,p.z,34]);};
  if(MODE==='atenas')for(const k of['doce','ceramico','poikile','hefestion','eponimos','pompeion','academia'])P(k);
  else if(MODE==='roma')for(const k of['ro_subura','ro_emporio','ro_circo','ro_isla','ro_rostra'])P(k);
  else L.push(['mercado',12010,-130,40],['calle',12100,20,34],['muelle',12002,-70,30]);
  if(state&&player)L.unshift(['inicio',player.x,player.z,36]);return L;}
const imcR=s=>{let a=s*9301+49297;return()=>{a=(a*16807)%2147483647;return(a%100000)/100000;};};
let IMC_TX=null;
// manchas: tierra pisada, más oscura en el centro y rota en los bordes
function imcTex(){if(IMC_TX)return IMC_TX;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),r=imcR(7);
  for(let i=0;i<900;i++){const a=r()*TAU,d=Math.pow(r(),0.7)*104,s=3+r()*15*(1-d/125),k=0.1*(1-d/118);x.fillStyle='rgba(74,56,34,'+k.toFixed(3)+')';x.beginPath();x.ellipse(128+Math.cos(a)*d,128+Math.sin(a)*d,s,s*(0.4+r()*0.5),r()*3,0,TAU);x.fill();}
  for(let i=0;i<150;i++){const a=r()*TAU,d=r()*108;x.fillStyle=r()<0.5?'rgba(235,218,180,.35)':'rgba(60,46,30,.4)';x.beginPath();x.arc(128+Math.cos(a)*d,128+Math.sin(a)*d,0.6+r()*1.5,0,TAU);x.fill();}
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;return IMC_TX=t;}
// (v567) por trozos: el informe del mini-PC daba casi medio segundo de una vez al acercarse a un sitio
function* imcMonta(S){const[id,cx,cz,R]=S,r=imcR(Math.abs(Math.round(cx*3+cz*7))+1),g=new THREE.Group();let n=0;
  // manchas pegadas al suelo (siguen el terreno con una rejilla de 4 x 4)
  const pos=[],uv=[],ix=[];const man=(x,z,w,l,a)=>{const N=4,b=pos.length/3,ys=[];for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){const u=i/N-0.5,v=j/N-0.5,X=x+Math.cos(a)*u*w+Math.sin(a)*v*l,Z=z-Math.sin(a)*u*w+Math.cos(a)*v*l,y=floorAt(X,Z);ys.push(y);pos.push(X,y+0.035,Z);uv.push(i/N,j/N);}
      if(Math.max(...ys)-Math.min(...ys)>1.1){pos.length=b*3;uv.length=b*2;return;}for(let i=0;i<N;i++)for(let j=0;j<N;j++){const q=b+i*(N+1)+j;ix.push(q,q+1,q+N+1,q+1,q+N+2,q+N+1);}n++;};
  for(let i=0;i<26;i++){const a=r()*TAU,d=Math.sqrt(r())*R,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;if(isFree(x,z,0.4))man(x,z,2.5+r()*4.5,2+r()*4,r()*3);yield;}
  if(ix.length){const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.setIndex(ix);G.computeVertexNormals();
    const m=new THREE.Mesh(G,new THREE.MeshLambertMaterial({map:imcTex(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.renderOrder=1;m.receiveShadow=true;g.add(m);}
  // piedras, matas y tiestos: junto a los muros sobre todo (donde un paso más allá ya no se puede andar)
  const it={pi:[],ma:[],ti:[]},M=new THREE.Matrix4(),E=new THREE.Euler(),q=new THREE.Quaternion(),p=new THREE.Vector3(),s=new THREE.Vector3();
  for(let i=0;i<560&&it.pi.length+it.ma.length<190;i++){if((i&3)===3)yield;const a=r()*TAU,d=Math.sqrt(r())*R,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;if(d<2.5||!isFree(x,z,0.3))continue;const b=r()*TAU,mu=[0,1.57,3.14,4.71].some(k=>!isFree(x+Math.cos(b+k)*0.9,z+Math.sin(b+k)*0.9,0.25));if(!mu&&r()>0.2)continue;
    const y=floorAt(x,z),k=r(),t=k<(MODE==='tebas'?0.72:0.5)?'pi':k<0.93?'ma':'ti',e=t==='pi'?0.03+r()*r()*0.13:t==='ma'?0.16+r()*0.24:0.06+r()*0.06;
    p.set(x,y+(t==='pi'?e*0.25:0),z);q.setFromEuler(E.set(t==='ma'?0:r()*3,r()*6,t==='ma'?0:r()*3));s.set(e*(1+r()*0.6),e*(t==='pi'?0.65:1),e);it[t].push([M.compose(p,q,s).clone(),r()]);}
  const mata=()=>{const P=[],N=11,rr=imcR(3);for(let i=0;i<N;i++){const a=i/N*TAU+rr(),l=0.55+rr()*0.5,w=0.08,o=0.3+rr()*0.4,c=Math.cos(a),d=Math.sin(a);P.push(-d*w,0,c*w,d*w,0,-c*w,c*o,l,d*o,d*w,0,-c*w,-d*w,0,c*w,c*o,l,d*o);}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));const nn=[];for(let i=0;i<P.length/3;i++)nn.push(0,1,0);G.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3));return G;};
  const C=MODE==='tebas'?{pi:['#b8a078','#9a8460'],ma:['#8a9a4a','#a8a058'],ti:['#a8683e','#b87a4a']}:MODE==='roma'?{pi:['#a89c84','#8a8070'],ma:['#6f8a40','#98985a'],ti:['#a85a38','#b86a44']}:{pi:['#c0b494','#9a8e74'],ma:['#7a8a44','#a89c58'],ti:['#a8532f','#2a1e18']};
  for(const k in it){if(!it[k].length)continue;const G=k==='pi'?new THREE.DodecahedronGeometry(1,0):k==='ma'?mata():new THREE.CylinderGeometry(1,0.75,0.22,6,1,false,0,2.4),im=new THREE.InstancedMesh(G,k==='ma'?hierbaMat({color:'#ffffff'}):new THREE.MeshLambertMaterial({color:'#ffffff',side:k==='pi'?THREE.FrontSide:THREE.DoubleSide}),it[k].length),ca=new THREE.Color(C[k][0]),cb=new THREE.Color(C[k][1]),cc=new THREE.Color();
    it[k].forEach(([m,t],i)=>{im.setMatrixAt(i,m);im.setColorAt(i,cc.copy(ca).lerp(cb,t));});G.computeBoundingSphere();im.geometry.boundingSphere=new THREE.Sphere(new THREE.Vector3(cx,floorAt(cx,cz),cz),R+8);im.frustumCulled=true;im.receiveShadow=true;g.add(im);n+=it[k].length;}
  g.name='imc_'+id;g.userData.noMerge=true;scene.add(g);IMC.n+=n;return g;}
// ---------------------------------------------------------------- la muralla de Atenas
function imcMuro(tipo){const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d'),r=imcR(tipo==='pi'?21:11);
  if(tipo==='pi'){x.fillStyle='#8f836c';x.fillRect(0,0,512,256);for(let y=0;y<256;){const h=34+r()*22;for(let X=-r()*60;X<512;){const w=46+r()*64,v=150+r()*50;x.fillStyle='rgb('+(v|0)+','+((v*0.92)|0)+','+((v*0.78)|0)+')';x.beginPath();x.moveTo(X+3+r()*5,y+2+r()*3);x.lineTo(X+w-3-r()*5,y+2+r()*4);x.lineTo(X+w-3-r()*3,y+h-3-r()*4);x.lineTo(X+3+r()*4,y+h-2-r()*3);x.fill();x.fillStyle='rgba(255,245,215,.16)';x.fillRect(X+7,y+4,w-14,2);X+=w;}y+=h;}}
  else{x.fillStyle='#c6ab84';x.fillRect(0,0,512,256);for(let y=0,k=0;y<256;y+=16,k++){for(let X=-(k%2)*24;X<512;X+=48){const v=r();x.fillStyle=v<0.5?'rgba(120,90,56,'+(v*0.32).toFixed(2)+')':'rgba(238,220,184,'+((v-0.5)*0.4).toFixed(2)+')';x.fillRect(X+1,y+1,46,14);}x.fillStyle='rgba(84,62,38,.34)';x.fillRect(0,y,512,1.4);for(let X=-(k%2)*24;X<512;X+=48)x.fillRect(X,y,1.2,16);}
    // revoque de barro que aún queda, y chorreones de lluvia
    for(let i=0;i<9;i++){const X=r()*512,Y=r()*200,w=50+r()*90;x.fillStyle='rgba(204,180,142,.38)';x.beginPath();for(let k=0;k<=14;k++){const a=k/14*TAU,q=0.7+r()*0.5;x.lineTo(X+Math.cos(a)*w*0.6*q,Y+Math.sin(a)*w*0.3*q);}x.fill();}
    for(let i=0;i<26;i++){const X=r()*512,h=40+r()*150,gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(80,58,36,.2)');gr.addColorStop(1,'rgba(80,58,36,0)');x.fillStyle=gr;x.fillRect(X,0,3+r()*9,h);}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;}
// la textura se pone por la posición en el mundo: así no se estira en los tramos largos
function imcMat(tex,esc){const m=new THREE.MeshLambertMaterial({color:'#ffffff'});m.onBeforeCompile=sh=>{sh.uniforms.imT={value:tex};
    sh.vertexShader='varying vec3 imP;varying vec3 imN;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmat4 imM=modelMatrix;\n#ifdef USE_INSTANCING\nimM=modelMatrix*instanceMatrix;\n#endif\nimP=(imM*vec4(position,1.0)).xyz;vec3 im0=vec3(length(imM[0].xyz),length(imM[1].xyz),length(imM[2].xyz));imN=mat3(imM[0].xyz/im0.x,imM[1].xyz/im0.y,imM[2].xyz/im0.z)*normal;');
    sh.fragmentShader='uniform sampler2D imT;varying vec3 imP;varying vec3 imN;\n'+sh.fragmentShader.replace('#include <map_fragment>','vec3 imA=abs(imN);float imU=dot(imP.xz,normalize(vec2(imN.z,-imN.x)+vec2(1e-5)));vec4 imC=imA.y>0.7?texture2D(imT,imP.xz*'+esc.toFixed(3)+'):texture2D(imT,vec2(imU*'+esc.toFixed(3)+',imP.y*'+(esc*2).toFixed(3)+'));diffuseColor.rgb*=pow(imC.rgb,vec3(0.85));');};
  m.customProgramCacheKey=()=>'imc'+esc;return m;}
if(IMC.on&&typeof buildWalls==='function'&&MODE!=='tebas'){const f=buildWalls;buildWalls=function(){const n0=scene.children.length,r=f.apply(this,arguments);try{const L=scene.children.slice(n0).filter(o=>o.isInstancedMesh);if(L.length>=3&&MODE!=='roma'){const pi=imcMat(imcMuro('pi'),0.16),ad=imcMat(imcMuro('ad'),0.16);L[0].material=pi;L[1].material=ad;L[2].material=ad;}}catch(e){imcErr('muralla',e);}return r;};}
if(IMC.on){let t=0;gfHook('531_hombros_y_calles',function(dt){if(!state||ui==='start')return;
  if(IMC.job){try{const t0=performance.now();do{const q=IMC.job.next();if(q.done){IMC.jS.g=q.value;IMC.job=null;break;}}while(performance.now()-t0<1.5);}catch(e){IMC.job=null;IMC.jS.g=new THREE.Group();imcErr('suelo',e);}return;}
  t+=dt;if(t<0.7)return;t=0;try{if(!IMC.S.length||IMC.M!==MODE){IMC.M=MODE;IMC.S=imcSitios();}
  for(const S of IMC.S){const d=Math.hypot(S[1]-player.x,S[2]-player.z);if(!S.g){if(d<140&&!(ACX.act&&S[0]!=='inicio')){IMC.jS=S;IMC.job=imcMonta(S);return;}}else S.g.visible=d<200;}}catch(e){imcErr('suelo',e);}});}
function imcReport(){return 'Imagen de cerca: '+(IMC.on?(IMC.h?'hombros sí':'hombros no')+' · sitios '+IMC.S.filter(s=>s.g).map(s=>s[0]).join(',')+' · '+IMC.n+' piezas'+(IMC.err?' · error: '+IMC.err:''):'apagada (?img5=0)');}
