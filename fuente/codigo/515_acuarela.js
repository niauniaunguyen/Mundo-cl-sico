// ============================================================ ESTILO DE DIBUJO (29/12, prueba): CUADERNO EN ACUARELA CON CONTORNO FIRME
// El mundo se dibuja como siempre y dos pases lo convierten en una página de cuaderno de viaje:
//  1) a media resolución, un filtro de Kuwahara (de 4 sectores, el promedio del más liso) quita las texturas y deja manchas de borde limpio;
//  2) a resolución completa, las manchas se vuelven aguadas sobre papel y se traza la línea a tinta. La línea sale de la profundidad: 1/z es
//     recto en cualquier plano, así que su segunda diferencia solo salta en siluetas y aristas (el suelo en escorzo no se llena de rayas).
// Las manchas de la aguada van pegadas al mundo, no a la pantalla; el papel y su margen, a la pantalla.
// ACUARELA LIGERA (v556): lo mismo con menos trabajo para la tarjeta gráfica.
//  · la escena se dibuja al 62 % de la pantalla (o menos, si la calidad automática ya la había bajado) y el papel y la tinta, al 100 %;
//  · la línea se calcula en pequeño y se afila al subirla: el pase final lee 11 veces por píxel, no 32; el Kuwahara, 16 y no 64;
//  · paredes y suelo leen la textura una vez y ya borrosa (uLi, 036), sin relieve, grava, grietas ni hojas recortadas;
//  · los árboles de detalle llegan menos lejos y la sombra se rehace cada tres imágenes.
// Apagado de fábrica. Menú › Ajustes › «Estilo de dibujo», o ?estilo=acuarela (?estilo=no lo apaga). Prefijo eaq; el gancho está en 400 y en 086.
// «var» a propósito: 086 y 400 preguntan por él antes de que exista.
var EAQ={ok:false,on:false,rt:null,rk:null,no:null,mk:null,mf:null,sk:null,sf:null,cam:null,v:new THREE.Vector2(),n:0,err:null,li:false,S:0.62,ri:null,ml:null,mi:null,mg:null,sl:null,si:null,sg:null,cmp:false};
try{EAQ.ok=renderer.capabilities.isWebGL2;const u=/[?&]estilo=(\w+)/.exec(location.search);const e=u?u[1]:localStorage.getItem('nostos-estilo');EAQ.on=EAQ.ok&&(e==='acuarela'||e==='ligera');EAQ.li=EAQ.on&&e==='ligera';}catch(e){}
// ruido que se repite sin costura: R manchas, G grano del papel, B y A temblor de la línea
function eaqNoise(){const N=256,d=new Uint8Array(N*N*4),r=mulberry32(515);
  for(let c=0;c<4;c++){const o=new Float32Array(N*N);let amp=1;
    for(let f=c===1?64:c===0?4:8;f<=(c===1?256:64);f*=2){const g=new Float32Array(f*f);for(let i=0;i<g.length;i++)g[i]=r();
      for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x*f/N,v=y*f/N,i=u|0,j=v|0,s=u-i,t=v-j,a=s*s*(3-2*s),b=t*t*(3-2*t),i1=(i+1)%f,j1=(j+1)%f;
        o[y*N+x]+=amp*((g[j*f+i]*(1-a)+g[j*f+i1]*a)*(1-b)+(g[j1*f+i]*(1-a)+g[j1*f+i1]*a)*b);}amp*=0.5;}
    let mn=1e9,mx=-1e9;for(const q of o){if(q<mn)mn=q;if(q>mx)mx=q;}for(let i=0;i<o.length;i++)d[i*4+c]=255*(o[i]-mn)/(mx-mn);}
  const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;}
function eaqInit(){if(EAQ.mf)return;EAQ.no=eaqNoise();
  const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.0,1.0);}',o={depthTest:false,depthWrite:false,toneMapped:false,fog:false,vertexShader:V};
  EAQ.mk=new THREE.ShaderMaterial(Object.assign({uniforms:{tC:{value:null},px:{value:new THREE.Vector2()}},fragmentShader:[
    'uniform sampler2D tC;uniform vec2 px;varying vec2 v;vec3 bs;float mv;',
    'void sec(vec2 g){vec3 m=vec3(0.),s=vec3(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec3 c=texture2D(tC,v+g*vec2(float(i),float(j))*px).rgb;m+=c;s+=c*c;}m/=16.;s=abs(s/16.-m*m);float t=s.r+s.g+s.b;if(t<mv){mv=t;bs=m;}}',
    'void main(){mv=1e9;bs=vec3(0.);sec(vec2(-1.,-1.));sec(vec2(1.,-1.));sec(vec2(-1.,1.));sec(vec2(1.,1.));gl_FragColor=vec4(bs,1.);}'].join('\n')},o));
  EAQ.mf=new THREE.ShaderMaterial(Object.assign({uniforms:{tC:{value:null},tK:{value:null},tD:{value:null},tN:{value:EAQ.no},px:{value:new THREE.Vector2()},R:{value:new THREE.Vector2()},NF:{value:new THREE.Vector2()},
      IP:{value:new THREE.Matrix4()},CW:{value:new THREE.Matrix4()},no:{value:0},e:{value:1}},fragmentShader:[
    'uniform sampler2D tC,tK,tD,tN;uniform vec2 px,R,NF;uniform mat4 IP,CW;uniform float no,e;varying vec2 v;',
    'float L(vec3 c){return dot(c,vec3(.3,.59,.11));}',
    'float iz(vec2 u){float d=texture2D(tD,u).x*2.-1.;return (NF.y+NF.x-d*(NF.y-NF.x))/(2.*NF.x*NF.y);}',   // 1/z
    'float lin(vec2 u,float w,float k,float c){vec2 a=vec2(w,0.)*px,b=vec2(0.,w)*px;float x=abs(iz(u+a)+iz(u-a)-2.*c),y=abs(iz(u+b)+iz(u-b)-2.*c);return smoothstep(k,k*2.4,max(x,y)/c);}',
    'float mh(vec2 u,float w){vec2 a=vec2(max(1.3,w*.8),0.)*px;return smoothstep(.6,.98,min(texture2D(tC,u).a,min(min(texture2D(tC,u+a).a,texture2D(tC,u-a).a),min(texture2D(tC,u+a.yx*px.y/px.x).a,texture2D(tC,u-a.yx*px.y/px.x).a))));}',
    'void main(){vec2 s=v*R/e;',   // e: píxeles por punto de 900 de alto; el papel mide lo mismo en cualquier pantalla
    ' vec2 j=(texture2D(tN,s/420.).ba-.5)*3.2*e/R,u=v+j;float c=iz(u),z=1./c;bool sky=z>2600.;',
    ' vec4 q=IP*vec4(v*2.-1.,1.,1.);vec3 r=normalize((CW*vec4(q.xyz/q.w,0.)).xyz);float vz=max(.05,dot(r,-CW[2].xyz));vec3 P=CW[3].xyz+r*min(z,2600.)/vz;',
    ' float far=smoothstep(60.,1100.,z);float m1=texture2D(tN,sky?r.xz/(abs(r.y)+.3)*.11:(P.xz+P.y*vec2(.8,.55))*.021).r-.5,m2=texture2D(tN,sky?r.xz*.4:(P.zx+P.y*vec2(.6,.9))*.0043).r-.5;',
    ' float g=texture2D(tN,s/230.).g;vec3 pp=vec3(.968,.938,.866)*(.955+.075*g)*mix(vec3(1.),vec3(.47,.53,.76),no);',
    ' vec3 k0=texture2D(tK,u).rgb,h=texture2D(tC,v).rgb,k=mix(h,k0,smoothstep(1.6,7.,z)*.55+.45);float l=L(k);k=max(vec3(0.),mix(vec3(l),k,1.3+.55*far));',
    ' float l2=clamp(l/mix(1.,.38,no),0.,1.),mx=max(k.r,max(k.g,k.b));vec3 hu=pow(clamp(k/max(mx,mix(.24,.08,no)),0.,1.),vec3(1.3));',
    // aguada en cuatro capas, con el borde algo blando
    ' float dn=.17+.09*(1.-smoothstep(.80,.88,l2))*(1.-no)+.20*(1.-smoothstep(.62,.70,l2))+.25*(1.-smoothstep(.39,.46,l2))+.27*(1.-smoothstep(.19,.25,l2));',
    ' vec3 K2=texture2D(tK,u+vec2(3.*e,0.)/R).rgb-texture2D(tK,u-vec2(3.*e,0.)/R).rgb,K3=texture2D(tK,u+vec2(0.,3.*e)/R).rgb-texture2D(tK,u-vec2(0.,3.*e)/R).rgb;float bd=smoothstep(.10,.46,length(K2)+length(K3));',
    ' vec3 ink=mix(hu,vec3(.31,.28,.44),.28*(1.-l2));',
    ' if(sky){float wa=smoothstep('+(MODE==='tebas'?'-.55,.0':'-.16,.16')+',m1*.75+m2*.7);dn=mix(.5*wa*smoothstep(.02,.34,r.y)+.05,.72+.2*wa,no);ink=mix(mix(vec3(.34,.58,.80),hu,.35),vec3(.24,.30,.55),no);dn=mix(dn,max(dn-.55,0.),no*smoothstep(.35,.7,l));}',
    ' else{dn+=clamp((L(k0)-L(h)-.025)*2.2,0.,.30)*(1.-smoothstep(25.,120.,z));dn+=.34*m1*(1.-.6*far)+.20*m2+.11*bd;dn=max(dn*(1.-.12*far),.26*far)+far*(1.-no)*clamp((.80-l)*1.7,0.,.45);ink=mix(ink,vec3(.42,.55,.74),far*.40);}',
    ' vec3 o=pp*mix(vec3(1.),ink,clamp(dn*1.2,0.,1.))*(1.-.15*dn*g);o=mix(o,pp*ink*.5,clamp(dn-.74,0.,1.));',
    // la tinta: gruesa cerca, fina lejos, firme siempre; dentro de las figuras, un trazo más suave donde cambia el color
    ' float w0=mix(2.1,1.05,smoothstep(5.,80.,z))*e/(px.y*R.y),w=max(1.,w0),t=.5*(lin(u+.5*px,w,.030,iz(u+.5*px))+lin(u-.5*px,w,.030,iz(u-.5*px)));t=min(1.,t*1.35)*(.88+.24*texture2D(tN,s/300.).b)*(1.-.22*far)*mix(1.,min(1.,w0),.55);',   // (v567) si ni un píxel es tan fino como pide el trazo, se aclara la tinta en vez de engordar la línea
    ' if(!sky)t=max(t,smoothstep(.45,1.,bd)*.34*(1.-smoothstep(8.,40.,z)));t*=mh(u,w);o=mix(o,mix(vec3(.17,.105,.085),vec3(.07,.07,.13),no),clamp(t,0.,.96));',
    ' vec2 b=min(v,1.-v)*R/e;float br=smoothstep(2.,20.,min(b.x,b.y)+26.*(texture2D(tN,s/520.).r-.5));gl_FragColor=vec4(mix(pp,o,br),1.);}'].join('\n')},o));
  // ---- los tres pases de la ligera. El final sale del mismo texto que el completo: solo cambian de dónde se leen la línea y los ruidos
  const U=EAQ.mf.uniforms;
  EAQ.ml=new THREE.ShaderMaterial(Object.assign({uniforms:EAQ.mk.uniforms,fragmentShader:[
    'uniform sampler2D tC;uniform vec2 px;varying vec2 v;vec3 bs;float mv;',
    'void sec(vec2 g){vec3 m=vec3(0.),s=vec3(0.);for(int i=0;i<2;i++)for(int j=0;j<2;j++){vec3 c=texture2D(tC,v+g*(vec2(float(i),float(j))*1.5+.25)*px).rgb;m+=c;s+=c*c;}m/=4.;s=abs(s/4.-m*m);float t=s.r+s.g+s.b;if(t<mv){mv=t;bs=m;}}',
    'void main(){mv=1e9;bs=vec3(0.);sec(vec2(-1.,-1.));sec(vec2(1.,-1.));sec(vec2(-1.,1.));sec(vec2(1.,1.));gl_FragColor=vec4(bs,1.);}'].join('\n')},o));
  EAQ.mi=new THREE.ShaderMaterial(Object.assign({uniforms:{tC:U.tC,tD:U.tD,tK:U.tK,px:U.px,R:U.R,NF:U.NF,e:U.e},fragmentShader:[
    'uniform sampler2D tC,tD,tK;uniform vec2 px,R,NF;uniform float e;varying vec2 v;',
    'float iz(vec2 u){float d=texture2D(tD,u).x*2.-1.;return (NF.y+NF.x-d*(NF.y-NF.x))/(2.*NF.x*NF.y);}',
    'void main(){float c=iz(v),z=1./c,w=max(1.,mix(2.1,1.05,smoothstep(5.,80.,z))*e/(px.y*R.y));vec2 a=vec2(w,0.)*px,b=vec2(0.,w)*px;float x=abs(iz(v+a)+iz(v-a)-2.*c),y=abs(iz(v+b)+iz(v-b)-2.*c);',
    ' vec2 p=vec2(3.*e,0.)/R,q=vec2(0.,3.*e)/R;vec3 K2=texture2D(tK,v+p).rgb-texture2D(tK,v-p).rgb,K3=texture2D(tK,v+q).rgb-texture2D(tK,v-q).rgb;',
    ' float o=max(1.3,w*.8);vec2 g=vec2(o,0.)*px,h=vec2(0.,o)*px;float m=smoothstep(.6,.98,min(texture2D(tC,v).a,min(min(texture2D(tC,v+g).a,texture2D(tC,v-g).a),min(texture2D(tC,v+h).a,texture2D(tC,v-h).a))));',
    ' gl_FragColor=vec4(m*smoothstep(.030,.072,max(x,y)/c),smoothstep(.10,.46,length(K2)+length(K3)),0.,1.);}'].join('\n')},o));
  {let f=EAQ.mf.fragmentShader;const c=(a,b)=>{if(f.indexOf(a)<0)throw new Error('acuarela ligera: falta '+a.slice(0,40));f=f.replace(a,()=>b);};
    c('uniform sampler2D tC,tK,tD,tN;','uniform sampler2D tC,tK,tD,tN,tI;');
    c('vec2 j=(texture2D(tN,s/420.).ba-.5)*3.2*e/R,u=v+j;','vec4 n4=texture2D(tN,s/420.);vec2 j=(n4.ba-.5)*3.2*e/R,u=v+j;vec2 a4=.62*px,b4=vec2(a4.x,-a4.y),In=.25*(texture2D(tI,u+a4).rg+texture2D(tI,u-a4).rg+texture2D(tI,u+b4).rg+texture2D(tI,u-b4).rg);');
    c('t*=mh(u,w);','');f=f.replace(/float mh\(.*\n/,'');
    f=f.replace(/ vec3 K2=.*?float bd=[^;]*;/,' float bd=In.g;');
    f=f.replace(/ float w0=mix.*?t=min\(1\.,t\*1\.35\)/,' float w0=mix(2.1,1.05,smoothstep(5.,80.,z))*e/(px.y*R.y),t=smoothstep(.20,.62,In.r)*mix(1.,.74,smoothstep(20.,140.,z))');
    c('texture2D(tN,s/300.).b','n4.b');c('texture2D(tN,s/520.).r','n4.r');
    EAQ.mg=new THREE.ShaderMaterial(Object.assign({uniforms:Object.assign({tI:{value:null}},U),fragmentShader:f},o));}
  const mk=m=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),s=new THREE.Scene();q.frustumCulled=false;s.add(q);return s;};EAQ.sk=mk(EAQ.mk);EAQ.sf=mk(EAQ.mf);EAQ.sl=mk(EAQ.ml);EAQ.si=mk(EAQ.mi);EAQ.sg=mk(EAQ.mg);EAQ.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);}
function eaqRT(o,w,h,dep){if(o){if(o.width!==w||o.height!==h)o.setSize(w,h);return o;}
  const t=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:!!dep,stencilBuffer:false});t.texture.generateMipmaps=false;
  if(dep){t.depthTexture=new THREE.DepthTexture(w,h);t.depthTexture.type=THREE.UnsignedIntType;t.depthTexture.minFilter=t.depthTexture.magFilter=THREE.NearestFilter;}return t;}
// lo llama el dibujo de 400, ya sin destino puesto
function eaqDraw(R,self,args){eaqInit();const v=renderer.getDrawingBufferSize(EAQ.v),li=EAQ.li,s=Math.min(ESN.act?Math.min(1,ESN.s):1,li?EAQ.S:1),w=Math.max(2,Math.round(v.x*s)),h=Math.max(2,Math.round(v.y*s));
  EAQ.rt=eaqRT(EAQ.rt,w,h,true);EAQ.rk=eaqRT(EAQ.rk,Math.max(1,w>>1),Math.max(1,h>>1));EAQ.rt.texture.encoding=renderer.outputEncoding;if(li)EAQ.ri=eaqRT(EAQ.ri,w,h);
  let r;try{renderer.setRenderTarget(EAQ.rt);r=R.apply(self,args);}finally{renderer.setRenderTarget(null);}
  const I=renderer.info,ar=I.autoReset,ac=renderer.autoClear,base=typeof RLT!=='undefined'&&RLT.L[0]?RLT.L[0].fn:R,K=EAQ.mk.uniforms,F=EAQ.mf.uniforms;I.autoReset=false;renderer.autoClear=false;
  try{K.tC.value=EAQ.rt.texture;K.px.value.set(1/EAQ.rk.width,1/EAQ.rk.height);renderer.setRenderTarget(EAQ.rk);base.call(renderer,li?EAQ.sl:EAQ.sk,EAQ.cam);renderer.setRenderTarget(null);
    F.tC.value=EAQ.rt.texture;F.tK.value=EAQ.rk.texture;F.tD.value=EAQ.rt.depthTexture;F.px.value.set(1/w,1/h);F.R.value.copy(v);F.e.value=v.y/900;F.NF.value.set(camera.near,camera.far);
    F.IP.value.copy(camera.projectionMatrixInverse);F.CW.value.copy(camera.matrixWorld);{const f=scene.fog&&scene.fog.color,q=f?f.r*0.3+f.g*0.59+f.b*0.11:1,k=clamp((0.42-q)/0.3,0,1);F.no.value=k*k*(3-2*k);}
    if(li){renderer.setRenderTarget(EAQ.ri);base.call(renderer,EAQ.si,EAQ.cam);renderer.setRenderTarget(null);EAQ.mg.uniforms.tI.value=EAQ.ri.texture;}
    base.call(renderer,li?EAQ.sg:EAQ.sf,EAQ.cam);}
  finally{renderer.setRenderTarget(null);I.autoReset=ar;renderer.autoClear=ac;}
  EAQ.n++;return r;}
function eaqErr(e){EAQ.err=String(e&&e.message||e).slice(0,160);EAQ.on=false;console.warn('acuarela',e);}
function eaqFree(){for(const k of['rt','rk','ri'])if(EAQ[k]){if(EAQ[k].depthTexture)EAQ[k].depthTexture.dispose();EAQ[k].dispose();EAQ[k]=null;}}
function eaqModo(){return !EAQ.on?'normal':EAQ.li?'ligera':'acuarela';}
const EAQ_N={normal:'normal',acuarela:'acuarela',ligera:'acuarela ligera'};
// lo que cambia al poner un estilo, sin avisos ni guardar nada (lo usan también las comparaciones)
function eaqPon(m){EAQ.on=EAQ.ok&&m!=='normal';EAQ.li=EAQ.on&&m==='ligera';EAQ.err=null;if(!EAQ.on)eaqFree();eaqLi();}
// v576 (informe 31): el ajuste automático (189) solo se llama si es él quien manda. En el modo ligero, o antes de que empiece, aqApply
// ponía su nivel de partida: con la acuarela guardada, el primer cambio de estilo encendía las sombras (y con ellas se apagaban el descarte
// por casillas, la lista plana, las fotos de lejos y el fondo lejano). Ahora, en ese caso, solo se tocan los árboles de detalle.
const EAQ_T={};
{const f=aqBase;aqBase=function(){const n=!AQ.base,b=f.apply(this,arguments);if(n&&EAQ_T.R){b.tlR=EAQ_T.R;b.tlMax=EAQ_T.m;}return b;};}
function eaqLi(){GFXU.uLi.value=EAQ.on&&EAQ.li?1:0;GFXU.uTi.value=EAQ.on?1:0;
  try{if(AQ.started&&!ACC.lite)aqApply();else{if(!EAQ_T.R){EAQ_T.R=TLOD.R;EAQ_T.m=TLOD.max;}const k=EAQ.on&&EAQ.li?0.6:1;TLOD.R=EAQ_T.R*k;TLOD.max=Math.round(EAQ_T.m*k);}}catch(e){}}
{const f=aqApply;aqApply=function(){const r=f.apply(this,arguments);try{if(EAQ.on&&EAQ.li){TLOD.R*=0.6;TLOD.max=Math.round(TLOD.max*0.6);}}catch(e){}return r;};}
if(EAQ.on)eaqLi();
function eaqSet(m){m=m===true?'acuarela':m||'normal';if(!EAQ.ok)m='normal';eaqPon(m);try{localStorage.setItem('nostos-estilo',m);}catch(e){}
  toast(m==='normal'?'Dibujo normal.':'<span class="label">'+(m==='ligera'?'Acuarela ligera':'Cuaderno en acuarela')+'</span><br>'+(m==='ligera'?'La misma página con menos trabajo para el ordenador. ':'')+'Es una prueba. Para cambiarlo: Menú, Ajustes, «Estilo de dibujo».');}
// ---- comparar la fluidez de los tres estilos aquí mismo: cuatro vueltas de 3 s por estilo, en orden alterno (una tendencia del equipo se anula)
async function eaqCompara(){if(EAQ.cmp)return;EAQ.cmp=true;const m0=eaqModo(),aq=AQ.on,M=['normal','acuarela','ligera'],T={normal:[],acuarela:[],ligera:[]},W=ms=>new Promise(r=>setTimeout(r,ms));
  const mide=ms=>new Promise(r=>{let n=0,t0=0;const f=t=>{if(!t0)t0=t;else n++;if(t-t0>=ms)r((t-t0)/Math.max(1,n));else requestAnimationFrame(f);};requestAnimationFrame(f);});
  const b=document.createElement('div');b.id='eaqCmp';b.setAttribute('role','status');b.style.cssText='position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:9999;background:rgba(30,22,14,.92);color:#f3e6c8;font:15px Georgia,serif;padding:10px 16px;border-radius:8px;border:1px solid #b8955a;max-width:90vw;text-align:center';document.body.appendChild(b);
  let mal='';try{AQ.on=false;for(let k=0;k<4;k++)for(const m of k%2?[...M].reverse():M){b.textContent='Comparando estilos: vuelta '+(k+1)+' de 4 · '+EAQ_N[m]+'. No toques nada.';eaqPon(m);await W(EAQ.dbg||1200);T[m].push(await mide(EAQ.dbg||3000));if(EAQ.err)mal=EAQ.err;}}
  catch(e){mal=String(e&&e.message||e).slice(0,120);}finally{AQ.on=aq;eaqPon(m0);EAQ.cmp=false;}
  const f=m=>{const a=T[m];return a.length?1000/(a.reduce((x,y)=>x+y,0)/a.length):0;},n=v=>v.toFixed(1).replace('.',',');EAQ.res=M.map(m=>[m,+f(m).toFixed(1)]);
  const d=f('ligera')/Math.max(0.1,f('normal'))-1,tope=M.every(m=>f(m)>56);
  b.innerHTML='<b>Imágenes por segundo aquí</b><br>'+M.map(m=>EAQ_N[m]+': <b>'+n(f(m))+'</b>').join(' · ')+'<br>'+(mal?'Hubo un error: '+mal.replace(/[<>&]/g,''):tope?'Los tres llegan al tope de la pantalla: aquí no se nota la diferencia.':Math.abs(d)<0.05?'La ligera va igual que el dibujo normal.':'La ligera va un '+Math.round(Math.abs(d)*100)+' % '+(d>0?'más rápida':'más lenta')+' que el dibujo normal.')+'<br><button type="button" style="margin-top:8px;font:inherit;padding:4px 14px">Cerrar</button>';b.querySelector('button').onclick=()=>b.remove();}
if(EAQ.ok){const g0=gmRight;gmRight=function(d){const r=g0.apply(this,arguments);try{if(GM.page!=='ajustes')return r;const g=d.querySelector('.gr'),l=g&&(g.querySelector('.list')||g);if(!l||l.querySelector('[data-eaq]'))return r;
  const B=(k,t,fn)=>{const b=document.createElement('button');b.className='wide';b.setAttribute('data-eaq',k);b.innerHTML='<span class="t">'+t+'</span>';b.onclick=fn;return b;},M=['normal','acuarela','ligera'];
  l.insertBefore(B('2','Comparar la fluidez de los tres estilos (1 minuto)',()=>{gmClose();eaqCompara();}),l.firstChild);
  l.insertBefore(B('1','Estilo de dibujo (prueba): '+EAQ_N[eaqModo()],()=>{eaqSet(M[(M.indexOf(eaqModo())+1)%3]);gmRender();}),l.firstChild);}catch(e){console.warn('acuarela menú',e);}return r;};}
// Tebas no tiene el menú de Ajustes: los dos botones van al pie del diario (J)
if(EAQ.ok){const f=renderJournal;renderJournal=function(){const r=f.apply(this,arguments);if(MODE!=='tebas')return r;try{const B=$('jBody');if(B&&!B.querySelector('[data-eaq]')){const p=document.createElement('p');p.setAttribute('data-eaq','1');p.className='sub';p.style.cssText='border-top:1px solid rgba(160,120,60,.35);margin-top:18px;padding-top:10px';
  const b=(t,fn)=>{const x=document.createElement('button');x.type='button';x.style.cssText='font:inherit;padding:4px 12px;margin:0 8px 6px 0';x.textContent=t;x.onclick=fn;p.appendChild(x);},M=['normal','acuarela','ligera'];
  b('Estilo de dibujo (prueba): '+EAQ_N[eaqModo()],()=>{eaqSet(M[(M.indexOf(eaqModo())+1)%3]);renderJournal();});b('Comparar la fluidez de los tres estilos (1 minuto)',()=>{closeModals();eaqCompara();});B.appendChild(p);}}catch(e){console.warn('acuarela diario',e);}return r;};}
// los rótulos sin caja eran blancos sobre cielo: sobre papel van en tinta
{const st=document.createElement('style');st.textContent='body.eaqOn #zone,body.eaqOn #zone *,body.eaqOn #hud .top,body.eaqOn #clock,body.eaqOn #clock *{color:#2a1a12!important;text-shadow:0 0 3px #f6eedb,0 0 8px #f6eedb,0 0 14px #f6eedb!important}';document.head.appendChild(st);
 setInterval(()=>{document.body.classList.toggle('eaqOn',!!(EAQ.on&&EAQ.no&&state&&EAQ.mf.uniforms.no.value<0.5));},500);}
function eaqReport(){return'Estilo acuarela: '+(!EAQ.ok?'este equipo no puede (falta WebGL2)':EAQ.on?EAQ_N[eaqModo()]:'apagado')+(EAQ.res?' · comparación (FPS): '+JSON.stringify(EAQ.res):'')+' · imágenes '+EAQ.n+(EAQ.rt?' · '+EAQ.rt.width+'×'+EAQ.rt.height:'')+(EAQ.err?' · error: '+EAQ.err:'');}
