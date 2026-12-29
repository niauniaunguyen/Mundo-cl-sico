// ============================================================ ESTILO DE DIBUJO (29/12, prueba): CUADERNO EN ACUARELA CON CONTORNO FIRME
// El mundo se dibuja como siempre y dos pases lo convierten en una página de cuaderno de viaje:
//  1) a media resolución, un filtro de Kuwahara (de 4 sectores, el promedio del más liso) quita las texturas y deja manchas de borde limpio;
//  2) a resolución completa, las manchas se vuelven aguadas sobre papel y se traza la línea a tinta. La línea sale de la profundidad: 1/z es
//     recto en cualquier plano, así que su segunda diferencia solo salta en siluetas y aristas (el suelo en escorzo no se llena de rayas).
// Las manchas de la aguada van pegadas al mundo, no a la pantalla; el papel y su margen, a la pantalla.
// Apagado de fábrica. Menú › Ajustes › «Estilo de dibujo», o ?estilo=acuarela (?estilo=no lo apaga). Prefijo eaq; el gancho está en 400 y en 086.
// «var» a propósito: 086 y 400 preguntan por él antes de que exista.
var EAQ={ok:false,on:false,rt:null,rk:null,no:null,mk:null,mf:null,sk:null,sf:null,cam:null,v:new THREE.Vector2(),n:0,err:null};
try{EAQ.ok=renderer.capabilities.isWebGL2;const u=/[?&]estilo=(\w+)/.exec(location.search);EAQ.on=EAQ.ok&&(u?u[1]==='acuarela':localStorage.getItem('nostos-estilo')==='acuarela');}catch(e){}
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
    ' if(sky){float wa=smoothstep(-.16,.16,m1*.75+m2*.7);dn=mix(.5*wa*smoothstep(.02,.34,r.y)+.05,.72+.2*wa,no);ink=mix(mix(vec3(.34,.58,.80),hu,.35),vec3(.24,.30,.55),no);dn=mix(dn,max(dn-.55,0.),no*smoothstep(.35,.7,l));}',
    ' else{dn+=clamp((L(k0)-L(h)-.025)*2.2,0.,.30)*(1.-smoothstep(25.,120.,z));dn+=.34*m1*(1.-.6*far)+.20*m2+.11*bd;dn=max(dn*(1.-.12*far),.26*far)+far*(1.-no)*clamp((.80-l)*1.7,0.,.45);ink=mix(ink,vec3(.42,.55,.74),far*.40);}',
    ' vec3 o=pp*mix(vec3(1.),ink,clamp(dn*1.2,0.,1.))*(1.-.15*dn*g);o=mix(o,pp*ink*.5,clamp(dn-.74,0.,1.));',
    // la tinta: gruesa cerca, fina lejos, firme siempre; dentro de las figuras, un trazo más suave donde cambia el color
    ' float w=max(1.,mix(2.1,1.05,smoothstep(5.,80.,z))*e*px.y*R.y),t=.5*(lin(u+.5*px,w,.030,iz(u+.5*px))+lin(u-.5*px,w,.030,iz(u-.5*px)));t=min(1.,t*1.35)*(.88+.24*texture2D(tN,s/300.).b)*(1.-.22*far);',
    ' if(!sky)t=max(t,smoothstep(.45,1.,bd)*.34*(1.-smoothstep(8.,40.,z)));o=mix(o,mix(vec3(.17,.105,.085),vec3(.07,.07,.13),no),clamp(t,0.,.96));',
    ' vec2 b=min(v,1.-v)*R/e;float br=smoothstep(2.,20.,min(b.x,b.y)+26.*(texture2D(tN,s/520.).r-.5));gl_FragColor=vec4(mix(pp,o,br),1.);}'].join('\n')},o));
  const mk=m=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),s=new THREE.Scene();q.frustumCulled=false;s.add(q);return s;};EAQ.sk=mk(EAQ.mk);EAQ.sf=mk(EAQ.mf);EAQ.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);}
function eaqRT(o,w,h,dep){if(o){if(o.width!==w||o.height!==h)o.setSize(w,h);return o;}
  const t=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:!!dep,stencilBuffer:false});t.texture.generateMipmaps=false;
  if(dep){t.depthTexture=new THREE.DepthTexture(w,h);t.depthTexture.type=THREE.UnsignedIntType;t.depthTexture.minFilter=t.depthTexture.magFilter=THREE.NearestFilter;}return t;}
// lo llama el dibujo de 400, ya sin destino puesto
function eaqDraw(R,self,args){eaqInit();const v=renderer.getDrawingBufferSize(EAQ.v),s=ESN.act?Math.min(1,ESN.s):1,w=Math.max(2,Math.round(v.x*s)),h=Math.max(2,Math.round(v.y*s));
  EAQ.rt=eaqRT(EAQ.rt,w,h,true);EAQ.rk=eaqRT(EAQ.rk,Math.max(1,w>>1),Math.max(1,h>>1));EAQ.rt.texture.encoding=renderer.outputEncoding;
  let r;try{renderer.setRenderTarget(EAQ.rt);r=R.apply(self,args);}finally{renderer.setRenderTarget(null);}
  const I=renderer.info,ar=I.autoReset,ac=renderer.autoClear,base=typeof RLT!=='undefined'&&RLT.L[0]?RLT.L[0].fn:R,K=EAQ.mk.uniforms,F=EAQ.mf.uniforms;I.autoReset=false;renderer.autoClear=false;
  try{K.tC.value=EAQ.rt.texture;K.px.value.set(1/EAQ.rk.width,1/EAQ.rk.height);renderer.setRenderTarget(EAQ.rk);base.call(renderer,EAQ.sk,EAQ.cam);renderer.setRenderTarget(null);
    F.tC.value=EAQ.rt.texture;F.tK.value=EAQ.rk.texture;F.tD.value=EAQ.rt.depthTexture;F.px.value.set(1/w,1/h);F.R.value.copy(v);F.e.value=v.y/900;F.NF.value.set(camera.near,camera.far);
    F.IP.value.copy(camera.projectionMatrixInverse);F.CW.value.copy(camera.matrixWorld);{const f=scene.fog&&scene.fog.color,q=f?f.r*0.3+f.g*0.59+f.b*0.11:1,k=clamp((0.42-q)/0.3,0,1);F.no.value=k*k*(3-2*k);}
    base.call(renderer,EAQ.sf,EAQ.cam);}
  finally{renderer.setRenderTarget(null);I.autoReset=ar;renderer.autoClear=ac;}
  EAQ.n++;return r;}
function eaqErr(e){EAQ.err=String(e&&e.message||e).slice(0,160);EAQ.on=false;console.warn('acuarela',e);}
function eaqFree(){for(const k of['rt','rk'])if(EAQ[k]){if(EAQ[k].depthTexture)EAQ[k].depthTexture.dispose();EAQ[k].dispose();EAQ[k]=null;}}
function eaqSet(on){on=!!on&&EAQ.ok;EAQ.on=on;EAQ.err=null;try{localStorage.setItem('nostos-estilo',on?'acuarela':'normal');}catch(e){}if(!on)eaqFree();
  toast(on?'<span class="label">Cuaderno en acuarela</span><br>Es una prueba. Para volver al dibujo de siempre: Menú, Ajustes, «Estilo de dibujo».':'Dibujo normal.');}
if(EAQ.ok){const g0=gmRight;gmRight=function(d){const r=g0.apply(this,arguments);try{if(GM.page!=='ajustes')return r;const g=d.querySelector('.gr'),l=g&&(g.querySelector('.list')||g);if(!l||l.querySelector('[data-eaq]'))return r;
  const b=document.createElement('button');b.className='wide';b.setAttribute('data-eaq','1');b.innerHTML='<span class="t">Estilo de dibujo (prueba): '+(EAQ.on?'acuarela':'normal')+'</span>';b.onclick=()=>{eaqSet(!EAQ.on);gmRender();};l.insertBefore(b,l.firstChild);}catch(e){console.warn('acuarela menú',e);}return r;};}
// los rótulos sin caja eran blancos sobre cielo: sobre papel van en tinta
{const st=document.createElement('style');st.textContent='body.eaqOn #zone,body.eaqOn #zone *,body.eaqOn #hud .top,body.eaqOn #clock,body.eaqOn #clock *{color:#2a1a12!important;text-shadow:0 0 3px #f6eedb,0 0 8px #f6eedb,0 0 14px #f6eedb!important}';document.head.appendChild(st);
 setInterval(()=>{document.body.classList.toggle('eaqOn',!!(EAQ.on&&EAQ.no&&state&&EAQ.mf.uniforms.no.value<0.5));},500);}
function eaqReport(){return'Estilo acuarela: '+(!EAQ.ok?'este equipo no puede (falta WebGL2)':EAQ.on?'encendido':'apagado')+' · imágenes '+EAQ.n+(EAQ.rt?' · '+EAQ.rt.width+'×'+EAQ.rt.height:'')+(EAQ.err?' · error: '+EAQ.err:'');}
