// ============================================================ acabado: texturas procedurales y luz
// Las texturas son de detalle (casi grises): el color de cada material las tiñe. Se proyectan según la posición en el mundo
// (proyección triplanar), así que un muro de 30 m y un pilar de 1 m tienen la textura a la misma escala, sin depender de las UV:
// sirve igual para cajas, columnas instanciadas, piezas de Blender (que no tienen UV) y el terreno.
function pnoise(x,y,P,seed){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,h=(i,j)=>{const a=((i%P)+P)%P,b=((j%P)+P)%P,s=Math.sin(a*127.1+b*311.7+seed*74.7)*43758.5453;return s-Math.floor(s);};
  const u=sstep(xf),v=sstep(yf);return lerp(lerp(h(xi,yi),h(xi+1,yi),u),lerp(h(xi,yi+1),h(xi+1,yi+1),u),v);}
function pfbm(x,y,P,seed,oct){let s=0,a=0.5,f=1,n=0;for(let o=0;o<(oct||4);o++){s+=pnoise(x*f,y*f,P*f,seed+o*7)*a;n+=a;a*=0.5;f*=2;}return s/n;}
// textura de N x N px: fn(u,v) en [0,1) devuelve [r,g,b] en [0,1]
function procTex(N,fn){const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),img=x.createImageData(N,N);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const p=fn(i/N,j/N),k=(j*N+i)*4;img.data[k]=clamp(p[0],0,1)*255;img.data[k+1]=clamp(p[1],0,1)*255;img.data[k+2]=clamp(p[2],0,1)*255;img.data[k+3]=255;}
  x.putImageData(img,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;}
const g3=v=>[v,v,v];
// sillería: hiladas de bloques al tresbolillo, con juntas y vetas suaves
function ashlarTex(rows,cols,rough,veins,seed){return procTex(256,(u,v)=>{const r=Math.floor(v*rows),off=(r%2)*0.5,cu=u*cols+off,c=Math.floor(cu),fu=cu-c,fv=v*rows-r;
  const joint=Math.min(fu,1-fu)*256/cols<1.6||Math.min(fv,1-fv)*256/rows<1.6;const blk=hash(c%cols+seed,r+seed*3);
  let val=0.9+blk*0.08-(pfbm(u*8,v*8,8,seed,4)-0.5)*rough;if(veins){const w=Math.sin((u*3+v*1.3+pfbm(u*4,v*4,4,seed+9,3)*2.2)*TAU*2);val-=Math.pow(Math.abs(w),18)*0.12;}
  if(joint)val*=0.72;return g3(val);});}
const PTEX={
 marble:ashlarTex(4,2,0.08,true,3),
 stone:ashlarTex(5,3,0.22,false,11),
 brick:procTex(256,(u,v)=>{const rows=22,r=Math.floor(v*rows),off=(r%2)*0.5,cu=u*7+off,c=Math.floor(cu),fu=cu-c,fv=v*rows-r;const mortar=fv<0.24||Math.min(fu,1-fu)<0.03;
   if(mortar)return[0.98,0.95,0.9];const b=0.74+hash(c,r)*0.18-(pfbm(u*16,v*16,16,5,3)-0.5)*0.12;return[b,b*0.97,b*0.94];}),
 plaster:procTex(256,(u,v)=>{let val=0.93-(pfbm(u*5,v*5,5,21,5)-0.5)*0.22-Math.pow(pfbm(u*24,v*24,24,4,2),3)*0.06;const st=pfbm(u*2,v*9,2,33,3);val-=Math.max(0,st-0.62)*0.25;return[val,val*0.99,val*0.96];}),
 tile:procTex(256,(u,v)=>{const cols=8,rows=6,cu=u*cols,c=Math.floor(cu),fu=cu-c,fv=(v*rows)%1;let val=0.72+0.28*Math.sin(fu*Math.PI);val*=0.85+0.15*fv;val*=0.92+hash(c,Math.floor(v*rows))*0.1;return[val,val*0.96,val*0.92];}),
 wood:procTex(256,(u,v)=>{const pl=Math.floor(u*5),g=pfbm(u*5*2,v*1.2,10,pl+2,4);let val=0.78+0.18*Math.sin((u*5*12+g*6)*TAU*0.5)*0.5+hash(pl,1)*0.08;if((u*5)%1<0.04)val*=0.6;return[val,val*0.94,val*0.88];}),
 leaf:procTex(128,(u,v)=>{const val=0.7+pfbm(u*12,v*12,12,51,3)*0.38;return[val*0.95,val,val*0.9];}),
 bark:procTex(128,(u,v)=>{const val=0.68+pfbm(u*14,v*3,14,61,4)*0.42;return[val,val*0.95,val*0.9];}),
 // detalle del suelo por zonas (ver terrainMat): roca, hierba, grava y tierra cuarteada
 rock:procTex(256,(u,v)=>{const b=pfbm(u*6,v*6,6,81,5),c=Math.abs(pnoise(u*10,v*10,10,83)-0.5),c2=Math.abs(pnoise(u*22,v*22,22,85)-0.5);let val=0.66+b*0.36;if(c<0.025)val*=0.62;if(c2<0.018)val*=0.78;return[val,val*0.98,val*0.95];}),
 grass:procTex(256,(u,v)=>{const a=pnoise(u*96,v*18,96,91),b=pnoise(u*20,v*96,20,93),c=pfbm(u*8,v*8,8,95,3);const val=0.68+Math.max(a,b)*0.34+c*0.12;return[val*0.9,val,val*0.74];}),
 gravel:procTex(256,(u,v)=>{const N=26,cu=u*N,cv=v*N;let best=9,sh=0;for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const ci=Math.floor(cu)+di,cj=Math.floor(cv)+dj,a=((ci%N)+N)%N,b=((cj%N)+N)%N,px=ci+hash(a,b*7+1),py=cj+hash(a*3+5,b),r=0.22+hash(a+9,b+4)*0.25,d=Math.hypot(cu-px,cv-py)/r;if(d<best){best=d;sh=((cu-px)+(cv-py))/r;}}
   let val=0.8+(pnoise(u*60,v*60,60,97)-0.5)*0.1;if(best<1)val=best>0.82?0.6:0.92-sh*0.07+hash(Math.floor(cu),Math.floor(cv))*0.08;return[val,val*0.97,val*0.92];}),
 cracks:procTex(256,(u,v)=>{const N=12,cu=u*N,cv=v*N;let f1=9,f2=9;for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const ci=Math.floor(cu)+di,cj=Math.floor(cv)+dj,a=((ci%N)+N)%N,b=((cj%N)+N)%N,d=Math.hypot(cu-ci-hash(a,b+3),cv-cj-hash(a+7,b));if(d<f1){f2=f1;f1=d;}else if(d<f2)f2=d;}
   let val=0.9+(pfbm(u*12,v*12,12,99,3)-0.5)*0.12;const w=pfbm(u*20,v*20,20,101,2);if(f2-f1<0.02+w*0.025)val*=0.8+w*0.12;return[val,val*0.97,val*0.93];}),
 ground:procTex(256,(u,v)=>{const big=pfbm(u*4,v*4,4,71,4),fine=pnoise(u*64,v*64,64,7),peb=Math.pow(pnoise(u*40,v*40,40,9),6);let val=0.8+big*0.18+fine*0.06-peb*0.25;return[val,val*(0.98+big*0.03),val*0.95];})
};
// proyección triplanar en un MeshLambertMaterial (con o sin instancias); 'scale' son los metros que ocupa la textura; flat: solo desde arriba (terreno)
// relieve de detalle (212): la textura se «graba» con la luz del sol: más clara donde sube hacia el sol, más oscura donde baja
const GFXU={uLd:{value:LIGHTDIR},uEmb:{value:1.0},uLi:{value:0},uTi:{value:0}};   // uLi: 1 con la acuarela ligera (515): menos lecturas de textura, que la aguada iba a borrar
// ---- LA IMAGEN PAREJA (v555; ?img6=0 lo apaga). Fachadas, copas y suelos se mejoran aquí, en su sombreador: sin una sola pieza más.
//   userData.fa: 1 enlucido de casa griega o romana · 2 zócalo o ladrillo (solo suciedad) · 3 casa de Tebas (con ventanas altas y vigas) · 4 enlucido
//   suelto (sin saber dónde pisa: solo desconchones). userData.fol: copa de árbol (borde de hojas).
//   El mapa de pisadas (imK) lo pinta 533 alrededor de quien juega: R tierra pisada, G pie de muros y troncos, B roderas.
const IMF={on:!/[?&]img6=0/.test(location.search),err:null};
// three.js r128 no da cameraPosition a los materiales Lambert: valía (0,0,0), y la bruma de la lejanía (273), los charcos o el contraluz de las hojas (436)
// medían la distancia al centro del mapa y no a quien mira. Lejos del origen (Tebas, los destinos) todo el suelo salía velado de gris.
if(IMF.on)THREE.ShaderLib.lambert.uniforms.cameraPosition={value:{get x(){return camera.position.x;},get y(){return camera.position.y;},get z(){return camera.position.z;}}};
const IMF_U={imK:{value:(()=>{const t=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1,THREE.RGBAFormat);t.needsUpdate=true;return t;})()},imC:{value:new THREE.Vector2(1e7,1e7)},imL:{value:256},imPal:{value:new THREE.Color(1,1,1)},imTierra:{value:new THREE.Color('#c4a87c')},
  imFab:{value:new THREE.Color('#a98a62')},imDado:{value:new THREE.Color('#c9a483')},imNoche:{value:0}};
const IMF_RUIDO='float iH(vec2 p){p=mod(p,289.0);return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat iV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(iH(i),iH(i+vec2(1.0,0.0)),f.x),mix(iH(i+vec2(0.0,1.0)),iH(i+vec2(1.0,1.0)),f.x),f.y);}\n';
// (v580) con la acuarela (uLi) hay menos desconchones y más claros: pintados, parecían manchas de sangre
// pared: enlucido gastado que deja ver el adobe o el ladrillo, chorreones, zócalo pintado en parte de las casas y tierra al pie
function imfPared(fa){const b=fa!==4;return '\n{vec3 fN=normalize(vTpNor);float fD=length(vTpPos-cameraPosition);if(abs(fN.y)<0.5&&fD<150.0){float fF=1.0-smoothstep(90.0,150.0,fD);vec2 fT=normalize(vec2(fN.z,-fN.x)+vec2(1e-5));float fu=dot(vTpPos.xz,fT),fy='+(b?'vTpPos.y-vFaO.y':'vTpPos.y')+';float fs='+(b?'fract(sin(dot(floor(vFaO.xz*0.5),vec2(12.9898,78.233)))*43758.5453)':'0.4')+';vec2 fq=vec2(fu,fy);'+
  'float fr=iV(fq*3.1+fs*31.0);'+
  (fa===2?'':'float n1=iV(fq*0.42+fs*57.0)*0.55+iV(fq*1.5+fs*19.0)*0.3+fr*0.1+iV(fq*9.0)*0.05;float th='+(b?'mix(0.6,0.74,smoothstep(0.1,2.4,fy))+(fs-0.5)*0.1':'0.7')+'+uLi*0.05;float pa=smoothstep(th,th+0.012,n1),lip=smoothstep(th-0.035,th,n1)*(1.0-pa);'+
   // la fábrica que asoma: hiladas con sus juntas
   'if(pa>0.0){float hy=fy*'+(fa===3?'8.0':'9.5')+',ro=floor(hy),hx=fu*'+(fa===3?'2.9':'3.3')+'+mod(ro,2.0)*0.5;float jy=abs(fract(hy)-0.5),jx=abs(fract(hx)-0.5);float ju=max(smoothstep(0.38,0.47,jy),smoothstep(0.44,0.48,jx));float tn=0.78+0.34*iH(vec2(floor(hx),ro)+3.0);vec3 fb=imFab*tn*(1.0-0.3*ju)*(0.9+0.2*iV(fq*14.0));diffuseColor.rgb=mix(diffuseColor.rgb,fb,pa*(0.88-0.45*uLi)*fF);}'+
   'diffuseColor.rgb*=1.0-0.2*lip*fF;'+
   'diffuseColor.rgb*=1.0-0.13*fF*smoothstep(0.62,0.9,iV(vec2(fu*2.3+fs*9.0,fy*0.16)))*(1.0-pa);'+
   (b?'if(fs>0.52){float za='+(fa===3?'0.62':'1.05')+'+0.05*(fr-0.5);float zo=1.0-smoothstep(za,za+0.02,fy);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*imDado,zo*(1.0-pa)*(0.65+0.35*fr)*fF);}':''))+
  (fa===3?'if(vFaL.y>1.9){float pi0=floor((vFaL.y-0.35)/3.7),wy=vFaL.y-pi0*3.7-2.55,cu=fu/2.7+fs*7.0,ci=floor(cu),wx=(fract(cu)-0.5)*2.7;if(iH(vec2(ci,pi0+fs*50.0))>0.42){float mk=step(abs(wx),0.36)*step(abs(wy),0.27),hu=step(abs(wx),0.29)*step(abs(wy),0.2),ba=step(0.32,abs(fract(wx*8.6)-0.5));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.42,0.3,0.19),mk*fF);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.06,0.045,0.035),hu*(1.0-ba*0.75)*fF);diffuseColor.rgb*=1.0-0.35*fF*step(abs(wx),0.4)*step(abs(wy+0.31),0.03);}'+
    'float vy=vFaL.y-pi0*3.7-3.32;vec2 vg=vec2((fract(fu*1.55)-0.5)/1.55,vy);float vr=length(vg);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.36,0.24,0.14)*(0.75+0.5*smoothstep(0.02,0.07,vr)),(1.0-smoothstep(0.075,0.085,vr))*fF);diffuseColor.rgb*=1.0-0.25*fF*(1.0-smoothstep(0.05,0.1,length(vg+vec2(0.03,0.1))))*step(0.08,vr);}':'')+
  (b?'float su=1.0-smoothstep(0.0,0.32+0.4*fr,fy),sa=(1.0-smoothstep(0.2,1.1,fy))*smoothstep(0.35,0.8,fr);su*=step(-0.6,fy);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(0.62,0.54,0.43),clamp(su*0.8+sa*0.35,0.0,0.85));':'')+'}}';}
// copa: el borde se deshace en hojas de cerca, y dentro hay manojos claros y oscuros
// briznas de dos caras: las dos reciben la misma luz (la de atrás salía negra) y, con la acuarela (uTi), el canal alfa a 0 les quita la tinta
function hierbaMat(o){const m=new THREE.MeshLambertMaterial(Object.assign({side:THREE.DoubleSide},o));m.onBeforeCompile=sh=>{sh.uniforms.uTi=GFXU.uTi;sh.fragmentShader='uniform float uTi;\n'+sh.fragmentShader.split('gl_FrontFacing').join('true').replace('#include <dithering_fragment>','#include <dithering_fragment>\nif(uTi>0.5)gl_FragColor.a=0.0;');};m.customProgramCacheKey=()=>'hierbaM';return m;}
const IMF_COPA='\n{float cD=length(vTpPos-cameraPosition);if(cD<130.0&&uLi<0.5){vec3 cV=(cameraPosition-vTpPos)/cD,cN=normalize(vTpNor);float cf=abs(dot(cV,cN));vec3 cp=vTpPos;float n0=iV(cp.xy*2.1+cp.z*1.3)*0.5+iV(cp.zy*2.3-cp.x*1.1)*0.5,n2=iV(cp.xy*9.0+cp.z*5.0)*0.5+iV(cp.zy*8.0+cp.x*6.0)*0.5;float ck=1.0-smoothstep(70.0,130.0,cD);if(cD<95.0&&cf<0.04+0.44*n2*n2+0.36*n0)discard;float cb=(1.0-smoothstep(0.15,0.75,cf))*ck;diffuseColor.rgb*=mix(1.0,(0.66+0.5*n0+0.38*n2)*(0.88+0.18*cN.y),ck)*(1.0+0.55*cb);diffuseColor.rgb+=vec3(0.05,0.065,0.01)*cb;}}';
// suelo: mapa de pisadas. Primero se lee (imLee) y, con el color ya puesto, se aplica (imPon)
const IMF_LEE='{vec2 iq=(vTpPos.xz-imC)/imL;float ie=1.0-smoothstep(0.42,0.49,max(abs(iq.x),abs(iq.y)));if(ie>0.0){vec3 ik=texture2D(imK,iq+0.5).rgb*ie;float ir=iV(vTpPos.xz*0.55)*0.6+iV(vTpPos.xz*2.3)*0.4;iTr=smoothstep(0.3,0.72,ik.r+(ir-0.5)*0.55);iCo=ik.g*(0.75+0.5*ir);iRu=ik.b*smoothstep(0.25,0.6,ir);}}';
const IMF_PON='{float il=clamp(dot(iTx,vec3(0.36)),0.45,1.35);float dt=iV(vTpPos.xz*6.0);diffuseColor.rgb=mix(diffuseColor.rgb,imTierra*il*(0.9+0.16*dt),iTr*0.72);diffuseColor.rgb*=(1.0-0.3*iRu)*(1.0-clamp(iCo,0.0,1.0)*0.5);{float lu=dot(diffuseColor.rgb,vec3(0.299,0.587,0.114));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(lu*1.07,lu,lu*0.88),0.34*(1.0-0.6*iVe));}diffuseColor.rgb*=imPal;}';
const IMF_SU='uniform sampler2D imK;uniform vec2 imC;uniform float imL;uniform vec3 imPal,imTierra;float iTr=0.0,iCo=0.0,iRu=0.0,iVe=0.0;vec3 iTx=vec3(1.0);\n';
function triplanar(mat,tex,scale,flat){
  mat.map=tex;mat.customProgramCacheKey=()=>'tp'+(flat?'f':'')+(mat.userData.grime?'g':'')+(IMF.on?(mat.userData.fa||'')+(mat.userData.fol?'h':''):'');mat.userData.tpScale=1/scale;
  mat.onBeforeCompile=sh=>{sh.uniforms.tpScale={value:mat.userData.tpScale};sh.uniforms.uLd=GFXU.uLd;sh.uniforms.uEmb=GFXU.uEmb;sh.uniforms.uLi=GFXU.uLi;
    sh.vertexShader='varying vec3 vTpPos;\nvarying vec3 vTpNor;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 tpw=vec4(transformed,1.0);vec3 tpn=objectNormal;\n#ifdef USE_INSTANCING\ntpw=instanceMatrix*tpw;tpn=mat3(instanceMatrix)*tpn;\n#endif\ntpw=modelMatrix*tpw;vTpPos=tpw.xyz;vTpNor=normalize(mat3(modelMatrix)*tpn);'+(mat.userData.grime?'vec4 tpo=vec4(0.0,0.0,0.0,1.0);\n#ifdef USE_INSTANCING\ntpo=instanceMatrix*tpo;\n#endif\nvTpBase=(modelMatrix*tpo).y;':''));if(mat.userData.grime)sh.vertexShader='varying float vTpBase;\n'+sh.vertexShader;
    sh.fragmentShader='uniform float tpScale,uEmb,uLi;uniform vec3 uLd;\nvarying vec3 vTpPos;\nvarying vec3 vTpNor;\n'+sh.fragmentShader.replace('#include <map_fragment>',flat?
      'vec4 tc=texture2D(map,vTpPos.xz*tpScale);diffuseColor*=tc;':
      'vec3 tb=pow(abs(normalize(vTpNor)),vec3(4.0));tb/=(tb.x+tb.y+tb.z);tb=max(tb-0.006,0.0);tb/=(tb.x+tb.y+tb.z);vec3 pB=vTpPos+uLd*0.035/max(tpScale*3.0,0.2);vec4 tc=vec4(0.0),tB=vec4(0.0);if(uLi>0.5){vec2 q=tb.x>tb.y&&tb.x>tb.z?vTpPos.zy:tb.y>tb.z?vTpPos.xz:vTpPos.xy;tc=texture2D(map,q*tpScale,0.7);tB=tc;}else{if(tb.x>0.0){tc+=texture2D(map,vTpPos.zy*tpScale)*tb.x;tB+=texture2D(map,pB.zy*tpScale)*tb.x;}if(tb.y>0.0){tc+=texture2D(map,vTpPos.xz*tpScale)*tb.y;tB+=texture2D(map,pB.xz*tpScale)*tb.y;}if(tb.z>0.0){tc+=texture2D(map,vTpPos.xy*tpScale)*tb.z;tB+=texture2D(map,pB.xy*tpScale)*tb.z;}}diffuseColor*=tc*(1.0+clamp((dot(tc.rgb,vec3(0.333))-dot(tB.rgb,vec3(0.333)))*uEmb*1.6,-0.22,0.22));'+(mat.userData.grime?'\n{float gh=vTpPos.y-vTpBase;float gn=fract(sin(dot(floor(vTpPos.xz*1.7+vTpPos.y*0.4),vec2(12.9898,78.233)))*43758.5453);float wav=0.55+0.25*sin(vTpPos.x*2.3+vTpPos.z*1.9)+0.2*gn;float damp=(1.0-smoothstep(0.0,wav,gh))*step(abs(normalize(vTpNor).y),0.6);diffuseColor.rgb*=1.0-damp*0.28;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(0.92,0.9,0.84),smoothstep(0.55,0.95,gn)*0.25);}':''));if(mat.userData.grime)sh.fragmentShader='varying float vTpBase;\n'+sh.fragmentShader;
    if(IMF.on&&(mat.userData.fa||mat.userData.fol)){const fa=mat.userData.fa;sh.uniforms.imFab=IMF_U.imFab;sh.uniforms.imDado=IMF_U.imDado;let cab=IMF_RUIDO;
      if(fa){cab='uniform vec3 imFab,imDado;\nvarying vec3 vFaO,vFaL;\n'+cab;sh.vertexShader='varying vec3 vFaO,vFaL;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvFaL=position;\n#ifdef USE_INSTANCING\nvFaO=(modelMatrix*instanceMatrix[3]).xyz;\n#else\nvFaO=vec3(modelMatrix[3].x,-1000.0,modelMatrix[3].z);\n#endif\n');}
      sh.fragmentShader=cab+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>'+(fa?imfPared(fa):IMF_COPA));}};
  mat.needsUpdate=true;return mat;}
const ROLE_TEX={wall:['plaster',5],plaster:['plaster',5],brick:['brick',2.6],roof:['tile',3],foliage:['leaf',2.2],travertine:['stone',3.4],socle:['stone',2.6],stone:['stone',2],bark:['bark',1.6],wood:['wood',2],marble:['marble',4],granite:['marble',3],vine:['leaf',1.5]};
const WHITE_ROLE={},ROLE_MAT={};
const GRIME_ROLES=['wall','plaster','brick','socle'];   // paredes con historia (217): humedad que sube del suelo y manchas
function imfRol(m,role){if(role==='wall'||role==='plaster')m.userData.fa=1;else if(role==='socle'||role==='brick')m.userData.fa=2;else if(role==='foliage')m.userData.fol=1;}
function whiteRole(role){const t=ROLE_TEX[role];if(!t)return WHITE_M;if(!WHITE_ROLE[role]){WHITE_ROLE[role]=triplanar(new THREE.MeshLambertMaterial({color:0xffffff}),PTEX[t[0]],t[1]);if(GRIME_ROLES.includes(role))WHITE_ROLE[role].userData.grime=1;imfRol(WHITE_ROLE[role],role);}return WHITE_ROLE[role];}
function roleMat(role){const c=ROLE_C[role]||'#999999',t=ROLE_TEX[role];if(!t)return lam(c);if(!ROLE_MAT[role]){ROLE_MAT[role]=triplanar(new THREE.MeshLambertMaterial({color:c}),PTEX[t[0]],t[1]);if(GRIME_ROLES.includes(role))ROLE_MAT[role].userData.grime=1;imfRol(ROLE_MAT[role],role);}return ROLE_MAT[role];}
// los mapas y escalas del suelo son uniformes compartidos (TERR_U): 209 los cambia por los escaneos de Poly Haven cuando llegan
const TERR_U={uLd:GFXU.uLd,uEmb:GFXU.uEmb,uLi:GFXU.uLi,tpScale:{value:1/9},groundMap:{value:PTEX.ground},rockMap:{value:PTEX.rock},grassMap:{value:PTEX.grass},gravMap:{value:PTEX.gravel},crackMap:{value:PTEX.cracks},rS:{value:0.2},hS:{value:0.6},vS:{value:0.42},cS:{value:0.11},cShK:{value:0},cShC:{value:0.6},cShO:{value:new THREE.Vector2()},uWet:{value:0},uWetSky:{value:new THREE.Color('#b8c4cc')}};
function terrainMat(){const m=new THREE.MeshLambertMaterial({vertexColors:true,color:'#e2c99e'});TERR_MATS.push(m);triplanar(m,PTEX.ground,9,true);m.customProgramCacheKey=()=>'terr2';
  // el suelo cambia según el sitio: roca en las pendientes, hierba donde el color es verde, grava y tierra cuarteada a manchas,
  // y grandes manchas de color (tierra roja, zonas más claras u oscuras) para que no se repita la misma textura cada 9 m
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,TERR_U,IMF_U);
    sh.vertexShader='varying vec3 vTpPos;\nvarying vec3 vTpNor;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 tpw=modelMatrix*vec4(transformed,1.0);vTpPos=tpw.xyz;vTpNor=normalize(mat3(modelMatrix)*objectNormal);');
    sh.fragmentShader='uniform float tpScale,rS,hS,vS,cS,uEmb,uLi,cShK,cShC,uWet;uniform vec2 cShO;uniform vec3 uWetSky;uniform vec3 uLd;uniform sampler2D groundMap,rockMap,grassMap,gravMap,crackMap;\nvarying vec3 vTpPos;\nvarying vec3 vTpNor;\n'+IMF_SU+IMF_RUIDO+
     'float tH(vec2 p){p=mod(p,289.0);return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat tV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(tH(i),tH(i+vec2(1.0,0.0)),f.x),mix(tH(i+vec2(0.0,1.0)),tH(i+vec2(1.0,1.0)),f.x),f.y);}\n'+
     sh.fragmentShader.replace('#include <map_fragment>',[
      'vec2 wp=vTpPos.xz;float m1=tV(wp*0.006),m2=tV(wp*0.021+3.7)*0.7+tV(wp*0.06+9.1)*0.3,m3=tV(wp*0.08+11.3);',
      'vec2 rw=mat2(0.8,-0.6,0.6,0.8)*wp;vec3 col=texture2D(groundMap,wp*tpScale,uLi*2.0).rgb;if(uLi<0.5)col=mix(col,texture2D(groundMap,rw*tpScale*0.31).rgb,0.3+0.3*m3);',   // dos escalas giradas: sin repetición visible
      'vec3 nn=abs(normalize(vTpNor));float slope=1.0-nn.y;',
      'vec3 rk=vec3(0.0);',
      '#ifdef USE_COLOR\nfloat green=smoothstep(0.0,0.05,vColor.g-vColor.r*0.93);\n#else\nfloat green=0.0;\n#endif',
      'float rockW=smoothstep(0.2,0.48,slope+(m2-0.5)*0.22);',
      'float grassW=green*(0.5+0.5*m3)*(1.0-rockW);',
      ''+(IMF.on?IMF_LEE+'grassW*=1.0-iTr*0.85;':''),
      'float dry=(1.0-green)*(1.0-rockW);float gravW=dry*smoothstep(0.62,0.78,m2)*0.5;float crackW=dry*smoothstep(0.7,0.88,m1)*(1.0-gravW)*0.25;',
      'if(uLi>0.5){gravW=0.0;crackW=0.0;}if(gravW>0.003)col=mix(col,texture2D(gravMap,wp*vS).rgb,gravW);if(crackW>0.003)col=mix(col,texture2D(crackMap,wp*cS).rgb,crackW);if(grassW>0.004)col=mix(col,texture2D(grassMap,wp*hS).rgb,grassW*0.8);if(rockW>0.003){rk=nn.x>nn.z?texture2D(rockMap,vTpPos.zy*rS).rgb:texture2D(rockMap,vTpPos.xy*rS).rgb;if(nn.y>0.003)rk=mix(rk,texture2D(rockMap,wp*rS).rgb,nn.y);col=mix(col,rk,rockW);}',
      'if(uLi<0.5){vec2 eo=normalize(uLd.xz+vec2(1e-4))*0.012/tpScale;float eA=dot(texture2D(groundMap,wp*tpScale).rgb,vec3(0.333)),eB=dot(texture2D(groundMap,(wp+eo)*tpScale).rgb,vec3(0.333));col*=1.0+clamp((eA-eB)*uEmb*(1.6-uLd.y),-0.3,0.3)*(1.0-rockW);}',   // relieve (212)
      'col*=0.86+0.26*m1;',   // manchas grandes más claras u oscuras
      'col=mix(col,col*vec3(1.08,0.95,0.84),smoothstep(0.55,0.82,m2)*0.55*dry);',   // tierra rojiza (terra rossa) a manchas
      'col=mix(col,col*vec3(0.9,0.97,1.0),smoothstep(0.62,0.88,m3)*0.25);',
      'if(cShK>0.0){vec2 cq=wp*0.0045+cShO*60.0;float cn=tV(cq)*0.62+tV(cq*2.7+5.3)*0.38;col*=1.0-cShK*smoothstep(cShC,cShC+0.14,cn);}',   // sombras de nubes (214)
      'if(uWet>0.0){float flat0=smoothstep(0.82,0.97,nn.y);float pd=uWet*smoothstep(0.9865,0.9985,nn.y)*smoothstep(0.58,0.76,tV(wp*0.33+7.1)*0.82+tV(wp*1.7)*0.18)*(1.0-rockW)*(1.0-grassW);col*=1.0-uWet*0.28*(1.0-grassW*0.5);vec3 vd=normalize(cameraPosition-vTpPos);float fr=pow(1.0-clamp(vd.y,0.0,1.0),3.0);col=mix(col,uWetSky*0.9,clamp(pd*(0.45+0.5*fr)+uWet*flat0*fr*0.12,0.0,0.8));}',   // suelo mojado y charcos (217)
      'diffuseColor.rgb*=col;iTx=col;iVe=green;'].join('\n')).replace('#include <color_fragment>','#include <color_fragment>'+(IMF.on?'\n'+IMF_PON:''));};
  m.needsUpdate=true;return m;}   // tinte cálido: compensa la desaturación del mapeo tonal
// materiales de los edificios
triplanar(M.marble,PTEX.marble,4);triplanar(M.marbleShade,PTEX.marble,4);triplanar(M.stone,PTEX.stone,3);triplanar(M.limestone,PTEX.stone,3);
triplanar(M.tile,PTEX.tile,3);triplanar(M.wood,PTEX.wood,2);
triplanar(TRAV,PTEX.stone,3.6);triplanar(TRAV2,PTEX.stone,3.6);triplanar(BRICK,PTEX.brick,2.6);triplanar(PLAST,PTEX.plaster,5).userData.fa=4;triplanar(TUFA,PTEX.stone,3);
triplanar(RING_M,PTEX.stone,3);
for(const c of['#e8dfcc','#e6dcc6','#e3d8c2','#d9c7a8'])triplanar(lam(c),PTEX.plaster,5).userData.fa=4;   // enlucidos de casas griegas, escuelas y palestra
// luz: mapeo tonal filmico (los blancos ya no se queman), sombras más nítidas y amplias
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
{const sm=2048;sun.shadow.mapSize.set(sm,sm);}   // 4096 costaba mucho en escritorio y apenas se notabaObject.assign(sun.shadow.camera,{left:-130,right:130,top:130,bottom:-130,far:700});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.5;

// (v581) con la acuarela, el brillo del agua y del bronce baja: un arroyo mirado a contraluz era una tira de papel en blanco
{const L=THREE.ShaderLib.phong,a='reflectedLight.directSpecular';if(L.fragmentShader.indexOf(a)>=0){L.uniforms.eaqS={value:{get x(){return typeof EAQ!=='undefined'&&EAQ&&EAQ.on?0.12:1;},y:0}};
  L.fragmentShader='uniform vec2 eaqS;\n'+L.fragmentShader.replace(a,a+'*eaqS.x');}}
