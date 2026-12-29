// ============================================================ IDEAS DE JUEGOS (14/12) · K6: MENOS RESOLUCIÓN SIN QUE SE VEA BORROSO
// AMD FidelityFX Super Resolution 1 (FSR 1), usado en cientos de juegos, dibuja la escena con menos píxeles y la escala a la pantalla
// con un pase que devuelve la nitidez a los bordes (RCAS, «robust contrast-adaptive sharpening»). Hasta ahora, cuando la calidad
// automática (189) o el nivel bajo (258/309) bajaban la resolución, el navegador estiraba el lienzo sin más: borroso.
// Ahora, si la resolución pedida queda por debajo de 0,95: el lienzo se queda a resolución completa (hasta 1 por píxel), la escena se
// dibuja en una imagen aparte del tamaño pedido y un último pase la escala (filtro bilineal) y le aplica RCAS (la fórmula de FSR 1,
// con su límite de 0,1875 para no crear halos). La interfaz es HTML y no pasa por aquí. Con esto, la calidad automática puede bajar
// la resolución hasta 0,5 (antes 0,6) cuando ya no le queda otra cosa.
// No se usa con los efectos de imagen (GFX, 086), que llevan su propio pase. ?en=0 (o ?nuevo=0) lo apaga. Prefijo esn.
const ESN={off:/[?&](en|nuevo)=0/.test(location.search),want:null,act:false,s:1,out:1,rt:null,sc:null,cam:null,mat:null,v:new THREE.Vector2(),
  sharp:0.3,busy:false,n:0,sw:0,err:null};
const _esnSP=renderer.setPixelRatio.bind(renderer),_esnGP=renderer.getPixelRatio.bind(renderer);
function esnOut(){return Math.min(window.devicePixelRatio||1,1);}
function esnShould(){if(ESN.off||ESN.want===null)return false;try{if(typeof GFX!=='undefined'&&GFX.on)return false;if(typeof PH!=='undefined'&&PH.on&&typeof DOF!=='undefined'&&DOF.on)return false;}catch(e){}
  return ESN.want<esnOut()*0.95;}
function esnApply(){const a=esnShould();if(a!==ESN.act){ESN.act=a;ESN.sw++;}
  if(a){ESN.out=esnOut();ESN.s=ESN.want/ESN.out;if(Math.abs(_esnGP()-ESN.out)>1e-3)_esnSP(ESN.out);}
  else if(ESN.want!==null&&Math.abs(_esnGP()-ESN.want)>1e-3)_esnSP(ESN.want);}
renderer.setPixelRatio=function(v){ESN.want=v;try{esnApply();}catch(e){_esnSP(v);}};
renderer.getPixelRatio=function(){return ESN.act&&ESN.want!==null?ESN.want:_esnGP();};
ESN.want=_esnGP();
function esnInit(){if(ESN.mat)return;
  ESN.mat=new THREE.ShaderMaterial({uniforms:{tD:{value:null},px:{value:new THREE.Vector2(1,1)},sharp:{value:ESN.sharp}},depthTest:false,depthWrite:false,toneMapped:false,fog:false,
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}',
    fragmentShader:[
      'uniform sampler2D tD;uniform vec2 px;uniform float sharp;varying vec2 vUv;',
      'vec3 T(vec2 o){return texture2D(tD,vUv+o*px).rgb;}',
      'void main(){vec3 b=T(vec2(0.,1.)),d=T(vec2(-1.,0.)),e=T(vec2(0.)),f=T(vec2(1.,0.)),h=T(vec2(0.,-1.));',
      ' vec3 mn4=min(min(b,d),min(f,h)),mx4=max(max(b,d),max(f,h));',
      ' vec3 hitMin=mn4/(4.0*mx4+1e-4);vec3 hitMax=(1.0-mx4)/(4.0*mn4-4.0-1e-4);',
      ' vec3 lobeRGB=max(-hitMin,hitMax);float lobe=max(-0.1875,min(max(lobeRGB.r,max(lobeRGB.g,lobeRGB.b)),0.0))*exp2(-sharp);',
      ' gl_FragColor=vec4(clamp((lobe*(b+d+f+h)+e)/(4.0*lobe+1.0),0.0,1.0),1.0);}'].join('\n')});
  const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),ESN.mat);q.frustumCulled=false;ESN.sc=new THREE.Scene();ESN.sc.add(q);ESN.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);}
{const R=renderer.render;renderer.render=function(sc,cam){
  if(typeof EAQ!=='undefined'&&EAQ.on&&!ESN.busy&&sc===scene&&cam===camera&&renderer.getRenderTarget()===null){   // 515: el estilo de dibujo pone su propio pase final
    ESN.busy=true;try{return eaqDraw(R,this,arguments);}catch(e){eaqErr(e);}finally{ESN.busy=false;}}
  if(!ESN.act||ESN.busy||sc!==scene||cam!==camera||renderer.getRenderTarget()!==null)return R.apply(this,arguments);
  try{esnInit();const v=renderer.getDrawingBufferSize(ESN.v),w=Math.max(1,Math.round(v.x*ESN.s)),h=Math.max(1,Math.round(v.y*ESN.s));
    if(!ESN.rt){ESN.rt=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:true,stencilBuffer:false});ESN.rt.texture.generateMipmaps=false;}
    else if(ESN.rt.width!==w||ESN.rt.height!==h)ESN.rt.setSize(w,h);
    ESN.rt.texture.encoding=renderer.outputEncoding;
    ESN.busy=true;let r;try{renderer.setRenderTarget(ESN.rt);r=R.apply(this,arguments);}finally{renderer.setRenderTarget(null);ESN.busy=false;}
    // en la pantalla: escalar y devolver la nitidez (una llamada más, que se suma a las de la escena)
    const I=renderer.info,ar=I.autoReset,ac=renderer.autoClear;I.autoReset=false;renderer.autoClear=false;
    ESN.mat.uniforms.tD.value=ESN.rt.texture;ESN.mat.uniforms.px.value.set(1/v.x,1/v.y);ESN.mat.uniforms.sharp.value=ESN.sharp;
    try{(typeof RLT!=='undefined'&&RLT.L[0]?RLT.L[0].fn:R).call(this,ESN.sc,ESN.cam);}finally{I.autoReset=ar;renderer.autoClear=ac;}ESN.n++;return r;}
  catch(e){if(!ESN.err)ESN.err=String(e&&e.message||e).slice(0,120);ESN.off=true;try{esnApply();}catch(x){}return R.apply(this,arguments);}};}
// la calidad automática puede bajar hasta 0,5 cuando ya no le queda nada más que bajar
try{const f=aqStep;aqStep=function(fps){const r=f.apply(this,arguments);try{if(r===''&&fps<30&&!ESN.off&&AQ.lvl===0&&AQ.pr>0.5+1e-3&&AQ.pr<=0.6+1e-3){AQ.pr=0.5;aqApply();return 'pr-';}}catch(e){}return r;};}catch(e){}
gfHook('400_escalado',function(){try{if(esnShould()!==ESN.act)esnApply();}catch(e){}});
function esnReport(){return 'Escalado con nitidez (K6, RCAS de FSR 1): '+(ESN.off?'no':ESN.act?'sí, escena a '+Math.round(ESN.s*100)+' % de la pantalla':'no hace falta (resolución completa)')+' · imágenes '+ESN.n+' · cambios '+ESN.sw+(ESN.err?' · error: '+ESN.err:'');}
