// ============================================================ GRÁFICOS U (19/12): diez retoques baratos que no estaban
// (Antes de hacerlos se comprobó que no existían: sombras de nubes (214), haces de luz en interiores y templos (214, 272), huellas (214),
//  hojas y pétalos (236), hierba que se aparta (156, 342), suelo mojado y charcos con reflejo del cielo (036, 217), estela de los barcos (256),
//  calima (398) y brillo del sol en el agua (107) ya estaban.)
//  U1 Neblina más clara hacia el sol: la niebla de distancia se aclara y se calienta en la dirección del sol (dispersión hacia delante),
//     sobre todo al amanecer y al atardecer. Va dentro del cálculo de la niebla de cada material: unas pocas operaciones por píxel.
//  U2 Color por hora y por época: una ligera gradación de color al final del mismo cálculo (rosada al alba, dorada al atardecer, azulada
//     de noche, más apagada con lluvia) y un matiz propio de cada modo (el Ática, más seca y ocre; el Lacio, algo más verde).
//  U3 Reflejos de luz en el fondo (cáusticas) donde el agua cubre poco: puertos, playas y desembocaduras, solo de día.
//  U4 Escarcha al amanecer en invierno: el suelo llano blanquea un poco entre las 5 y las 9 y se derrite con el sol.
//  U5 Ondas de lluvia en los charcos: anillos que se abren y se borran mientras llueve.
//  U6 Vaho en las mañanas frías de invierno: tu aliento y el de la gente cercana se ve un instante (partículas ya existentes, 064).
//  U7 Estrellas fugaces en las noches despejadas, más a mediados del verano (hoy las llamamos Perseidas). Aristóteles las explica en
//     los Meteorológicos (I 4) como exhalaciones secas que arden en lo alto.
//  U8 Halo de 22° alrededor del sol o de la luna cuando hay nubes altas y finas (Aristóteles, Meteorológicos III 2-3).
//  U9 Suelos de mármol pulido al aire libre (estilóbatos, plazas): el cielo se refleja más al mirar de lado y el sol deja un brillo.
//     Complementa el reflejo de la sala en los interiores (436 G8), que ya existía; dentro se apaga para no sumar los dos.
// U10 Rocío en la hierba al amanecer: algunas puntas de las briznas destellan un momento, salvo en el verano del Ática.
// ?g12=0 (o ?nuevo=0) lo apaga todo. Prefijo g12.
const G12_OFF=/[?&](g12|nuevo)=0/.test(location.search);
const G12={err:'',u:{fs:{x:0,y:0,z:-1,w:0},fp:{x:1,y:1,z:1,w:1},fc:{x:0,y:0,z:0,w:0},gr:{x:1,y:1,z:1,w:0}},
  t:{uG12C:{value:0},uG12F:{value:0},uG12R:{value:0},uG12T:{value:0},uG12S:{value:0},uG12M:{value:0},uG12D:{value:0}},
  v:new THREE.Vector3(),v2:new THREE.Vector2(),n:{star:0,breath:0,halo:0,mat:0,grass:0},star:null,halo:null,tB:0,tS:0,nextS:20,patched:false};
function g12E(e){if(!G12.err)G12.err=String(e&&e.message||e).slice(0,140);try{console.warn('g12',e);}catch(_){}}
// ---- U1 + U2: dentro del cálculo de la niebla (uniformes compartidos por referencia: three.js copia el objeto {value} pero no un objeto llano)
if(!G12_OFF)try{const C=THREE.ShaderChunk,old='gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );';
  if(C.fog_fragment.includes(old)){
    C.fog_pars_fragment+='\n#ifdef USE_FOG\nuniform vec4 uFgS;uniform vec4 uFgP;uniform vec4 uFgC;uniform vec4 uGr;\n#endif\n';
    C.fog_fragment=C.fog_fragment.replace(old,'vec3 g12F=fogColor;\n'+
      'if(uFgS.w>0.0){vec2 g12n=gl_FragCoord.xy/uFgP.zw*2.0-1.0;vec3 g12d=normalize(vec3(g12n.x/uFgP.x,g12n.y/uFgP.y,-1.0));float g12s=max(dot(g12d,uFgS.xyz),0.0);g12F+=uFgC.rgb*uFgS.w*(pow(g12s,5.0)*0.7+pow(g12s,28.0)*0.55);}\n'+
      'gl_FragColor.rgb = mix( gl_FragColor.rgb, g12F, fogFactor );\n'+
      'if(uGr.w>0.0){float g12l=dot(gl_FragColor.rgb,vec3(0.299,0.587,0.114));gl_FragColor.rgb=mix(vec3(g12l),gl_FragColor.rgb,uGr.w)*uGr.rgb;}');
    for(const k in THREE.ShaderLib){const L=THREE.ShaderLib[k];if(!L||!L.uniforms||!('fogColor' in L.uniforms))continue;
      L.uniforms.uFgS={value:G12.u.fs};L.uniforms.uFgP={value:G12.u.fp};L.uniforms.uFgC={value:G12.u.fc};L.uniforms.uGr={value:G12.u.gr};}
    G12.patched=true;}}catch(e){g12E(e);}
// el cielo (003) recibe la misma gradación, para que no haya costura en el horizonte
if(!G12_OFF&&G12.patched)try{if(typeof SKY!=='undefined'&&SKY&&SKY.fragmentShader&&SKY.uniforms){const f=SKY.fragmentShader,i=f.lastIndexOf('}');
  SKY.fragmentShader='uniform vec4 uGr;\n'+f.slice(0,i)+'\nif(uGr.w>0.0){float g12l=dot(gl_FragColor.rgb,vec3(0.299,0.587,0.114));gl_FragColor.rgb=mix(vec3(g12l),gl_FragColor.rgb,uGr.w)*uGr.rgb;}\n'+f.slice(i);
  SKY.uniforms.uGr={value:G12.u.gr};SKY.needsUpdate=true;}}catch(e){g12E(e);}
// en las fotos de lejos y otros dibujos a una imagen aparte, sin gradación ni neblina solar (si no, se aplicarían dos veces)
if(!G12_OFF&&G12.patched){const r0=renderer.render.bind(renderer);renderer.render=function(sc,cam){const t=renderer.getRenderTarget(),main=!t||(typeof ESN!=='undefined'&&ESN.rt&&t===ESN.rt);
  if(main)return r0(sc,cam);const a=G12.u.fs.w,b=G12.u.gr.w;G12.u.fs.w=0;G12.u.gr.w=0;try{return r0(sc,cam);}finally{G12.u.fs.w=a;G12.u.gr.w=b;}};}
const G12_KEY=[[0,[0.93,0.97,1.08],0.9],[5.2,[1.05,0.97,0.98],0.94],[7,[1.03,1.0,0.97],1.02],[12,[1.0,1.0,0.99],1.03],[17.2,[1.05,0.99,0.93],1.06],[19.4,[1.06,0.95,0.93],1.0],[21,[0.93,0.97,1.08],0.9],[24,[0.93,0.97,1.08],0.9]];
function g12Grade(h){let a=G12_KEY[0],b=G12_KEY[1];for(let i=0;i<G12_KEY.length-1;i++)if(h>=G12_KEY[i][0]&&h<=G12_KEY[i+1][0]){a=G12_KEY[i];b=G12_KEY[i+1];break;}
  const k=(h-a[0])/Math.max(0.001,b[0]-a[0]),m=t=>a[1][t]+(b[1][t]-a[1][t])*k;let s=a[2]+(b[2]-a[2])*k;const ro=MODE==='roma',md=ro?[0.99,1.012,1.0]:[1.012,1.0,0.982];
  let rain=0;try{rain=Math.min(1,WXS.rain||0);}catch(e){}s*=1-0.12*rain;let r=m(0)*md[0],g=m(1)*md[1],bl=m(2)*md[2];const L=(r*0.299+g*0.587+bl*0.114);return[r/L,g/L,bl/L,s];}
function g12Inside(){return (typeof INT2!=='undefined'&&INT2.in)||(typeof cavIn==='function'&&cavIn())||(typeof fzIn==='function'&&fzIn());}
gfHook('457-g12',function(dt){if(G12_OFF||typeof camera==='undefined')return;try{const U=G12.u,h=typeof clock!=='undefined'?clock.h:12;
  if(G12.patched){if(typeof ESN!=='undefined'&&ESN.act&&ESN.rt){U.fp.z=ESN.rt.width;U.fp.w=ESN.rt.height;}else{renderer.getDrawingBufferSize(G12.v2);U.fp.z=G12.v2.x;U.fp.w=G12.v2.y;}
    const e=camera.projectionMatrix.elements;U.fp.x=e[0];U.fp.y=e[5];
    const sd=typeof SUNDIR!=='undefined'?SUNDIR:null,ins=g12Inside();let cl=0,rain=0;try{cl=WXS.cl||0;rain=WXS.rain||0;}catch(_){}
    if(sd&&!ins){G12.v.copy(sd).transformDirection(camera.matrixWorldInverse);U.fs.x=G12.v.x;U.fs.y=G12.v.y;U.fs.z=G12.v.z;const day=Math.max(0,Math.min(1,(sd.y+0.03)*5)),low=1-Math.min(1,Math.max(0,sd.y)*1.6);
      U.fs.w=day*(0.22+0.3*low)*(1-0.7*Math.min(1,cl))*(1-0.8*Math.min(1,rain));U.fc.x=0.95;U.fc.y=0.78-0.2*low;U.fc.z=0.55-0.3*low;}else U.fs.w=0;
    const G=g12Grade(((h%24)+24)%24),q=ins?0.4:1;U.gr.x=1+(G[0]-1)*q;U.gr.y=1+(G[1]-1)*q;U.gr.z=1+(G[2]-1)*q;U.gr.w=1+(G[3]-1)*q;}
  const T=G12.t,now=performance.now()/1000;T.uG12T.value=now%1000;try{T.uG12S.value=(typeof SEA!=='undefined'&&SEA)?SEA.position.y:0;}catch(_){}
  let season='pri',rain=0;try{season=calNow().season.id;}catch(_){}try{rain=WXS.rain||0;}catch(_){}
  const sun=typeof SUNDIR!=='undefined'?SUNDIR.y:0.5,med=typeof gqOn!=='function'||gqOn('medio');
  T.uG12C.value=med&&sun>0.05&&rain<0.2?Math.min(1,sun*2.5)*0.9:0;
  T.uG12F.value=season==='inv'&&rain<0.2?Math.max(0,Math.min(1,(9.2-h)/1.8))*Math.min(1,Math.max(0,(h-4.2)/0.8)):0;
  T.uG12R.value=rain>0.15?Math.min(1,rain*1.3):0;
  T.uG12M.value=med&&!g12Inside()?1:0;   // dentro, los suelos ya reflejan la sala (436 G8)
  T.uG12D.value=med&&rain<0.2&&!(season==='ver'&&MODE!=='roma')?Math.max(0,Math.min(1,(8.6-h)/1.4))*Math.min(1,Math.max(0,(h-5)/0.6)):0;
  g12Breath(dt,h,season);g12Star(dt,h);g12Halo();}catch(e){g12E(e);}});
// ---- U3 + U4 + U5: terreno
const G12_TER='{float g12y=vTpPos.y;\n'+
 'if(uG12C>0.0){float dep=uG12S-g12y;if(dep>0.05&&dep<7.0){vec2 q=wp*0.55;float t=uG12T;float c1=tV(q+vec2(t*0.35,t*0.21)),c2=tV(q*1.3-vec2(t*0.27,-t*0.33)+4.1);float ca=pow(1.0-abs(c1-c2),9.0);col+=col*ca*uG12C*(1.0-smoothstep(1.0,7.0,dep))*1.4;}}\n'+
 'if(uG12F>0.0){float fl=smoothstep(0.8,0.95,nn.y);float frs=uG12F*fl*(0.55+0.45*tV(wp*1.7+2.3))*(1.0-rockW*0.6);col=mix(col,vec3(0.86,0.9,0.95),frs*0.5);}\n'+
 'if(uG12R>0.0&&uWet>0.0){float fl0=smoothstep(0.82,0.97,nn.y);float pdl=fl0*smoothstep(0.6,0.68,tV(wp*0.33+7.1))*(1.0-rockW)*(1.0-grassW);if(pdl>0.01){vec2 cel=floor(wp*1.6);vec2 fr=fract(wp*1.6)-0.5;float ph=fract(uG12T*0.9+tH(cel)*7.0);vec2 oo=vec2(tH(cel+3.1),tH(cel+5.7))-0.5;float dd=length(fr-oo*0.5);float ring=smoothstep(0.05,0.0,abs(dd-ph*0.45))*(1.0-ph);col+=vec3(0.45)*ring*pdl*uG12R;}}}\n';
if(!G12_OFF&&typeof terrainMat==='function'){const f=terrainMat;terrainMat=function(){const m=f.apply(this,arguments);try{const prev=m.onBeforeCompile,pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>'';
  m.onBeforeCompile=function(sh,r){if(prev)prev.call(this,sh,r);if(!sh.fragmentShader.includes('diffuseColor.rgb*=col;'))return;Object.assign(sh.uniforms,{uG12C:G12.t.uG12C,uG12F:G12.t.uG12F,uG12R:G12.t.uG12R,uG12T:G12.t.uG12T,uG12S:G12.t.uG12S});
    sh.fragmentShader='uniform float uG12C,uG12F,uG12R,uG12T,uG12S;\n'+sh.fragmentShader.replace('diffuseColor.rgb*=col;',G12_TER+'diffuseColor.rgb*=col;');};
  m.customProgramCacheKey=()=>pk()+'|g12';m.needsUpdate=true;}catch(e){g12E(e);}return m;};}
// ---- U9: mármol pulido (mfx 'm', 181)
if(!G12_OFF&&typeof mfx==='function'){const f=mfx;mfx=function(mat,kind){const m=f.apply(this,arguments);try{if(kind==='m'&&m&&m.type==='MeshLambertMaterial'&&!m.userData.g12m){m.userData.g12m=1;G12.n.mat++;
  const prev=m.onBeforeCompile,pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>'';
  m.onBeforeCompile=function(sh,r){if(prev)prev.call(this,sh,r);if(!sh.fragmentShader.includes('vMfN')||!sh.fragmentShader.includes('#include <envmap_fragment>'))return;sh.uniforms.uG12M=G12.t.uG12M;
    sh.fragmentShader='uniform float uG12M;\n'+sh.fragmentShader.replace('#include <envmap_fragment>','if(uG12M>0.0){vec3 N2=normalize(vMfN);if(N2.y>0.85&&gl_FrontFacing){vec3 V2=normalize(cameraPosition-vMfP);float fr2=pow(1.0-max(V2.y,0.0),4.0);vec3 R2=reflect(-V2,N2);'+
      'vec3 sk=mix(uSkyC*0.9,uSkyC*1.25,clamp(R2.y,0.0,1.0));float s2=pow(max(dot(R2,uSunD),0.0),140.0)*step(0.0,uSunD.y);outgoingLight=mix(outgoingLight,sk*0.85,fr2*0.32*uG12M)+uSunC*s2*0.45*uG12M;}}\n#include <envmap_fragment>');};
  m.customProgramCacheKey=()=>pk()+'|g12m';m.needsUpdate=true;}}catch(e){g12E(e);}return m;};}
// ---- U10: rocío en la hierba (156)
{let g12dT=0;gfHook('457-dew',()=>{const now=performance.now();if(now-g12dT<3000)return;g12dT=now;if(G12_OFF||typeof GR==='undefined'||!GR.mesh||!GR.mesh.material)return;const m=GR.mesh.material;if(m.userData.g12)return;m.userData.g12=1;try{
  const prev=m.onBeforeCompile,pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>'';
  m.onBeforeCompile=function(sh,r){if(prev)prev.call(this,sh,r);sh.uniforms.uG12D=G12.t.uG12D;sh.uniforms.uG12T=G12.t.uG12T;
    sh.vertexShader='varying vec3 vG12;\n'+sh.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\n#ifdef USE_INSTANCING\nvG12=(modelMatrix*instanceMatrix*vec4(position,1.0)).xyz;\n#else\nvG12=(modelMatrix*vec4(position,1.0)).xyz;\n#endif');
    sh.fragmentShader='uniform float uG12D,uG12T;varying vec3 vG12;\n'+sh.fragmentShader.replace('#include <tonemapping_fragment>','#ifdef USE_COLOR\nif(uG12D>0.0){float tip=smoothstep(0.93,1.0,vColor.r);float hh=fract(sin(dot(floor(vG12*16.0),vec3(12.9898,78.233,37.719)))*43758.5453);float tw=fract(hh*13.0+uG12T*0.6);gl_FragColor.rgb+=vec3(1.0,0.98,0.9)*step(0.985,hh)*smoothstep(0.7,1.0,tw)*tip*uG12D*1.5;}\n#endif\n#include <tonemapping_fragment>');};
  m.customProgramCacheKey=()=>pk()+'|g12d';m.needsUpdate=true;G12.n.grass++;}catch(e){g12E(e);}});}
// ---- U6: vaho
function g12Breath(dt,h,season){if(season!=='inv'||!(h<9.5||h>20)||g12Inside()||typeof pfx!=='function'||ui!=='play')return;let rain=0;try{rain=WXS.rain||0;}catch(_){}
  G12.tB+=dt;if(G12.tB<1.7)return;G12.tB=0;const d=new THREE.Vector3();camera.getWorldDirection(d);const p=camera.position;
  pfx(p.x+d.x*0.45,p.y-0.16+d.y*0.45,p.z+d.z*0.45,{col:'#eef2f6',vx:d.x*0.35,vy:0.12,vz:d.z*0.35,s:0.07,grow:3,a:0.22,life:1.3});G12.n.breath++;
  try{let k=0;for(const w of (typeof walkers!=='undefined'?walkers:[])){if(k>=3)break;if(!w.g||!w.g.visible)continue;const q=w.g.position;if(Math.abs(q.x-p.x)>10||Math.abs(q.z-p.z)>10)continue;
    const a=w.g.rotation.y;pfx(q.x+Math.sin(a)*0.3,q.y+1.52,q.z+Math.cos(a)*0.3,{col:'#eef2f6',vx:Math.sin(a)*0.3,vy:0.1,vz:Math.cos(a)*0.3,s:0.07,grow:3,a:0.2,life:1.2});k++;}}catch(_){}}
// ---- U7: estrellas fugaces
function g12Star(dt,h){if(typeof SUNDIR==='undefined'||SUNDIR.y>-0.12||g12Inside()||(typeof gqOn==='function'&&!gqOn('medio'))){if(G12.star&&G12.star.l.visible)G12.star.l.visible=false;return;}
  let cl=0;try{cl=(WXS.cl||0)+(WXS.rain||0);}catch(_){}if(cl>0.4)return;let S=G12.star;
  if(!S){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,0,0,0],3));g.setAttribute('color',new THREE.Float32BufferAttribute([1,1,1,0,0,0],3));
    const l=new THREE.Line(g,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));l.frustumCulled=false;l.visible=false;l.renderOrder=-5;scene.add(l);S=G12.star={l,t:0,life:0,a:new THREE.Vector3(),b:new THREE.Vector3()};}
  if(!S.l.visible){G12.tS+=dt;if(G12.tS<G12.nextS)return;G12.tS=0;let mo=0;try{mo=calNow().mo;}catch(_){}const aug=mo===7||(mo===6&&Math.random()<0.3);G12.nextS=(aug?8:35)*(0.5+Math.random());
    const az=Math.random()*Math.PI*2,el=0.5+Math.random()*0.6,D=700,dx=Math.cos(az)*Math.cos(el),dy=Math.sin(el),dz=Math.sin(az)*Math.cos(el);
    S.a.set(dx*D,dy*D,dz*D);const ang=Math.random()*Math.PI*2;S.b.set(Math.cos(ang)*90,-30-Math.random()*40,Math.sin(ang)*90);S.t=0;S.life=0.5+Math.random()*0.5;S.l.visible=true;G12.n.star++;}
  S.t+=dt;const k=S.t/S.life;if(k>=1){S.l.visible=false;return;}const p=camera.position,P=S.l.geometry.attributes.position.array;
  const hx=S.a.x+S.b.x*k,hy=S.a.y+S.b.y*k,hz=S.a.z+S.b.z*k,tl=Math.max(0,k-0.25);P[0]=p.x+hx;P[1]=p.y+hy;P[2]=p.z+hz;P[3]=p.x+S.a.x+S.b.x*tl;P[4]=p.y+S.a.y+S.b.y*tl;P[5]=p.z+S.a.z+S.b.z*tl;
  S.l.geometry.attributes.position.needsUpdate=true;S.l.material.opacity=Math.sin(k*Math.PI);}
// ---- U8: halo de 22°
function g12HaloTex(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,128);
  g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(0.78,'rgba(255,255,255,0)');g.addColorStop(0.84,'rgba(255,170,140,0.55)');g.addColorStop(0.87,'rgba(255,255,240,0.8)');g.addColorStop(0.9,'rgba(180,210,255,0.45)');g.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=g;x.fillRect(0,0,256,256);const t=new THREE.CanvasTexture(c);return t;}
function g12Halo(){let cl=0,rain=1;try{cl=WXS.cl||0;rain=WXS.rain||0;}catch(_){}const med=typeof gqOn!=='function'||gqOn('medio');const sd=typeof SUNDIR!=='undefined'?SUNDIR:null;
  let dir=null,str=0;if(sd&&med&&!g12Inside()&&rain<0.05&&cl>0.22&&cl<0.6){if(sd.y>0.12){dir=sd;str=0.2;}else if(sd.y<-0.12&&typeof SKY!=='undefined'&&SKY.uniforms&&SKY.uniforms.moonD){const m=SKY.uniforms.moonD.value;if(m.y>0.15){dir=m;str=0.12;}}}
  let H=G12.halo;if(!dir){if(H)H.visible=false;return;}
  if(!H){H=G12.halo=new THREE.Sprite(new THREE.SpriteMaterial({map:g12HaloTex(),transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));H.renderOrder=-4;scene.add(H);G12.n.halo++;}
  const D=650,s=2*D*Math.tan(22*Math.PI/180)/0.87;H.position.set(camera.position.x+dir.x*D,camera.position.y+dir.y*D,camera.position.z+dir.z*D);H.scale.set(s,s,1);
  H.material.opacity=str*Math.min(1,(cl-0.22)*6)*Math.min(1,(0.6-cl)*6);H.visible=true;}
function g12Report(){if(G12_OFF)return 'Gráficos U: apagados (?g12=0)';const U=G12.u;
  return 'Gráficos U: niebla y gradación '+(G12.patched?'sí':'NO')+' (neblina solar '+U.fs.w.toFixed(2)+', saturación '+U.gr.w.toFixed(2)+') · cáusticas '+G12.t.uG12C.value.toFixed(2)+' · escarcha '+G12.t.uG12F.value.toFixed(2)+' · ondas '+G12.t.uG12R.value.toFixed(2)+
    ' · rocío '+G12.t.uG12D.value.toFixed(2)+' (hierba '+G12.n.grass+') · mármoles '+G12.n.mat+(typeof MFX!=='undefined'&&!MFX.on?' (181 apagado: modo ligero)':'')+' · vaho '+G12.n.breath+' · fugaces '+G12.n.star+' · halo '+(G12.halo&&G12.halo.visible?'visible':'no')+(G12.err?' · error: '+G12.err:'');}
