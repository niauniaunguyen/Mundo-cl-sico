// ═══ L4 · Texturas comprimidas en la gráfica (v435) ═══
// Casi todos los juegos guardan sus imágenes en formatos que la gráfica lee comprimidos (DXT/BC, ETC, ASTC; hoy «Basis/KTX2»): ocupan
// seis veces menos memoria de vídeo y, sobre todo, la gráfica lee seis veces menos datos por píxel, que es lo que más frena a las
// gráficas integradas (comparten la memoria con el procesador). Aquí las imágenes se hacen en el propio juego (lienzos) o vienen dentro
// de los modelos, así que se comprimen al vuelo:
//  · Solo imágenes opacas, fijas (15 s sin cambiar), de lados en potencia de dos (32-2048 px, al menos 256×256 en total), usadas como color («map») en materiales opacos.
//  · Se comprimen a DXT1 (4 bits por píxel) en un trabajador aparte, con todos sus niveles de detalle, de una en una y sin prisa.
//  · Si la imagen original cambia después (un lienzo que se redibuja), se vuelve a la original y no se toca más.
//  · Solo si la gráfica lo admite (WEBGL_compressed_texture_s3tc: casi todos los ordenadores; en móviles no suele estar y no se hace).
// ?tc=0 (o ?nuevo=0) lo quita. Prefijo txc.
const TXC={age:new WeakMap(),off:/[?&](tc|nuevo)=0/.test(location.search),ext:null,w:null,busy:false,seen:new WeakSet(),bad:new WeakSet(),done:[],n:0,bytes0:0,bytes1:0,ms:0,err:'',rev:0,t:0};
function txcOk(){if(TXC.off)return false;if(TXC.ext===null){try{TXC.ext=renderer.extensions.get('WEBGL_compressed_texture_s3tc')||false;}catch(e){TXC.ext=false;}}return !!TXC.ext&&typeof Worker!=='undefined';}
const TXC_SRC=`
function c565(r,g,b){return ((r>>3)<<11)|((g>>2)<<5)|(b>>3);}
function enc(px,w,h){const bw=Math.max(1,Math.ceil(w/4)),bh=Math.max(1,Math.ceil(h/4)),out=new Uint8Array(bw*bh*8),blk=new Uint8Array(48);let o=0;
  for(let by=0;by<bh;by++)for(let bx=0;bx<bw;bx++){let mnr=255,mng=255,mnb=255,mxr=0,mxg=0,mxb=0;
    for(let y=0;y<4;y++)for(let x=0;x<4;x++){const sx=Math.min(w-1,bx*4+x),sy=Math.min(h-1,by*4+y),i=(sy*w+sx)*4,k=(y*4+x)*3,r=px[i],g=px[i+1],b=px[i+2];blk[k]=r;blk[k+1]=g;blk[k+2]=b;
      if(r<mnr)mnr=r;if(g<mng)mng=g;if(b<mnb)mnb=b;if(r>mxr)mxr=r;if(g>mxg)mxg=g;if(b>mxb)mxb=b;}
    // un poco hacia dentro de la caja de colores: menos error medio
    const ir=(mxr-mnr)>>4,ig=(mxg-mng)>>4,ib=(mxb-mnb)>>4;mnr=Math.min(255,mnr+ir);mng=Math.min(255,mng+ig);mnb=Math.min(255,mnb+ib);mxr=Math.max(0,mxr-ir);mxg=Math.max(0,mxg-ig);mxb=Math.max(0,mxb-ib);
    let c0=c565(mxr,mxg,mxb),c1=c565(mnr,mng,mnb),idx=0;
    if(c0===c1){out[o]=c0&255;out[o+1]=c0>>8;out[o+2]=c1&255;out[o+3]=c1>>8;o+=8;continue;}
    if(c0<c1){const t=c0;c0=c1;c1=t;}
    const r0=((c0>>11)&31)*255/31,g0=((c0>>5)&63)*255/63,b0=(c0&31)*255/31,r1=((c1>>11)&31)*255/31,g1=((c1>>5)&63)*255/63,b1=(c1&31)*255/31;
    const dr=r1-r0,dg=g1-g0,db=b1-b0,L=dr*dr+dg*dg+db*db||1;
    for(let p=15;p>=0;p--){const k=p*3;let t=((blk[k]-r0)*dr+(blk[k+1]-g0)*dg+(blk[k+2]-b0)*db)/L;t=t<0?0:t>1?1:t;const q=Math.round(t*3);   // 0 → c0, 1/3, 2/3, 1 → c1
      idx=(idx<<2)|(q===0?0:q===3?1:q===1?2:3);}
    out[o]=c0&255;out[o+1]=c0>>8;out[o+2]=c1&255;out[o+3]=c1>>8;out[o+4]=idx&255;out[o+5]=(idx>>>8)&255;out[o+6]=(idx>>>16)&255;out[o+7]=(idx>>>24)&255;o+=8;}
  return out;}
function half(px,w,h){const W=Math.max(1,w>>1),H=Math.max(1,h>>1),o=new Uint8ClampedArray(W*H*4);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const x0=Math.min(w-1,x*2),x1=Math.min(w-1,x*2+1),y0=Math.min(h-1,y*2),y1=Math.min(h-1,y*2+1);
    for(let c=0;c<4;c++)o[(y*W+x)*4+c]=(px[(y0*w+x0)*4+c]+px[(y0*w+x1)*4+c]+px[(y1*w+x0)*4+c]+px[(y1*w+x1)*4+c]+2)>>2;}
  return [o,W,H];}
onmessage=e=>{const {id,px,w,h,flip,mips}=e.data;let p=px;
  if(flip){const f=new Uint8ClampedArray(p.length),row=w*4;for(let y=0;y<h;y++)f.set(p.subarray((h-1-y)*row,(h-y)*row),y*row);p=f;}
  const L=[],tr=[];let W=w,H=h;for(;;){const d=enc(p,W,H);L.push({data:d,width:W,height:H});tr.push(d.buffer);if(!mips||(W===1&&H===1))break;const r=half(p,W,H);p=r[0];W=r[1];H=r[2];}
  postMessage({id,L},tr);};`;
function txcWorker(){if(TXC.w)return TXC.w;const u=URL.createObjectURL(new Blob([TXC_SRC],{type:'text/javascript'}));TXC.w=new Worker(u);
  TXC.w.onmessage=e=>{try{txcDone(e.data);}catch(x){TXC.err=String(x&&x.message||x).slice(0,140);}TXC.busy=false;};
  TXC.w.onerror=e=>{TXC.err='trabajador: '+(e.message||'error');TXC.off=true;TXC.busy=false;};return TXC.w;}
const _txcPow=n=>n>=32&&n<=2048&&(n&(n-1))===0;
// ¿qué imágenes se pueden comprimir? las de «map» de materiales opacos, que no se usan en otra cosa
// (31/12) a trozos: recorrer la escena entera cada 0,7 s eran de 10 a 17 ms de golpe. Y si no hay nada que comprimir, no se vuelve a mirar en 6 s
function* txcFind(){const use=new Map(),no=new Set();
  const mira=o=>{if(!o.material||!(o.isMesh)||o.isSkinnedMesh)return;for(const m of(Array.isArray(o.material)?o.material:[o.material])){if(!m)continue;
    for(const k of['map','alphaMap','normalMap','bumpMap','emissiveMap','aoMap','lightMap','roughnessMap','metalnessMap','specularMap','displacementMap']){const t=m[k];if(!t||!t.isTexture)continue;
      if(k!=='map'||m.transparent||m.alphaTest>0||m.type==='ShaderMaterial'||m.type==='RawShaderMaterial')no.add(t);else{let L=use.get(t);if(!L){L=new Set();use.set(t,L);}L.add(m);}}
    if(m.uniforms)for(const k in m.uniforms){const v=m.uniforms[k]&&m.uniforms[k].value;if(v&&v.isTexture)no.add(v);}}};
  const RT=scene.children.slice();for(let i=0;i<RT.length;i++){if((i&63)===63)yield;if(RT[i].parent===scene)RT[i].traverse(mira);}
  for(const[t,L]of use){if(no.has(t)||TXC.seen.has(t)||TXC.bad.has(t)||t.isCompressedTexture||t.isVideoTexture||t.isDataTexture||t.isCubeTexture||t.isRenderTargetTexture)continue;
    const im=t.image;if(!im||!_txcPow(im.width)||!_txcPow(im.height)||t.format!==THREE.RGBAFormat&&t.format!==THREE.RGBFormat)continue;
    if(im.width*im.height<65536||im.isConnected)continue;   // las pequeñas no compensan
    {const A=TXC.age.get(t);if(!A||A.v!==t.version){TXC.age.set(t,{v:t.version,t:performance.now()});continue;}if(performance.now()-A.t<15000)continue;}   // solo si lleva 15 s sin cambiar
    return [t,L];}
  return null;}
function txcStart(){if(TXC.busy||!txcOk()||performance.now()<(TXC.dor||0))return;if(!TXC.fg)TXC.fg=txcFind();const l0=performance.now();let g;do g=TXC.fg.next();while(!g.done&&performance.now()-l0<2);if(!g.done)return;TXC.fg=null;
  const r=g.value;TXC.dor=performance.now()+(r?600:6000);if(!r)return;const[t,L]=r;if(t.version!==(TXC.age.get(t)||{}).v)return;TXC.seen.add(t);
  let px;const t0=performance.now();
  try{const im=t.image,c=TXC.cv||(TXC.cv=document.createElement('canvas'));c.width=im.width;c.height=im.height;const x=c.getContext('2d',{willReadFrequently:true});x.clearRect(0,0,c.width,c.height);x.drawImage(im,0,0);
    const D=x.getImageData(0,0,c.width,c.height);px=D.data;
    for(let i=3;i<px.length;i+=4*97)if(px[i]<250){TXC.bad.add(t);return;}}   // con transparencia: no
  catch(e){TXC.bad.add(t);return;}
  const mips=t.generateMipmaps!==false&&t.minFilter!==THREE.LinearFilter&&t.minFilter!==THREE.NearestFilter;
  TXC.busy=true;TXC.cur={t,L:[...L],mips,v:t.version};TXC.ms+=performance.now()-t0;
  txcWorker().postMessage({id:t.uuid,px,w:t.image.width,h:t.image.height,flip:!!t.flipY,mips},[px.buffer]);}
function txcDone(d){const C=TXC.cur;TXC.cur=null;if(!C||d.id!==C.t.uuid)return;const t=C.t;if(t.version!==C.v){TXC.bad.add(t);return;}
  const ct=new THREE.CompressedTexture(d.L,t.image.width,t.image.height,THREE.RGB_S3TC_DXT1_Format,t.type);
  ct.image=t.image;   // la imagen original sigue a mano para quien la lea (colores medios, etc.); la gráfica usa los niveles comprimidos
  for(const k of['wrapS','wrapT','magFilter','anisotropy','encoding','matrixAutoUpdate','rotation','name'])ct[k]=t[k];
  ct.minFilter=C.mips?t.minFilter:(t.minFilter===THREE.NearestFilter?THREE.NearestFilter:THREE.LinearFilter);
  ct.repeat.copy(t.repeat);ct.offset.copy(t.offset);ct.center.copy(t.center);ct.matrix.copy(t.matrix);ct.flipY=false;ct.generateMipmaps=false;ct.needsUpdate=true;
  try{if(typeof MGV!=='undefined'&&MGV.avg&&typeof mgvAvg==='function')MGV.avg.set(ct,mgvAvg(t));}catch(e){}
  let n=0;for(const m of C.L){if(m.map===t){m.map=ct;n++;}}if(!n)return;
  const w=t.image.width,h=t.image.height;TXC.bytes0+=w*h*4*(C.mips?4/3:1);TXC.bytes1+=d.L.reduce((s,l)=>s+l.data.length,0);
  TXC.done.push({t,ct,L:C.L,v:t.version});TXC.n++;
  // la original se suelta de la gráfica (si alguien la vuelve a usar, three la sube otra vez)
  setTimeout(()=>{try{t.dispose();}catch(e){}},3000);}
// si la original cambia, se deshace
function txcCheck(){for(let i=TXC.done.length-1;i>=0;i--){const D=TXC.done[i];if(D.t.version===D.v)continue;for(const m of D.L)if(m.map===D.ct)m.map=D.t;try{D.ct.dispose();}catch(e){}TXC.bad.add(D.t);TXC.done.splice(i,1);TXC.rev++;}}
slowTick(()=>{if(TXC.off||typeof ui==='undefined'||ui==='start'||!state)return;try{txcCheck();txcStart();}catch(e){TXC.err=String(e&&e.message||e).slice(0,140);TXC.busy=false;TXC.fg=null;}},100,'L4 texturas');
addEventListener('pagehide',()=>{try{if(TXC.w)TXC.w.terminate();TXC.w=null;TXC.busy=false;}catch(e){}});
function txcReport(){return 'L4 · texturas comprimidas: '+(TXC.off?'no':TXC.ext===false?'la gráfica no lo admite':TXC.n+' imágenes · memoria de vídeo '+(TXC.bytes0/1048576).toFixed(1)+' → '+(TXC.bytes1/1048576).toFixed(1)+' MB · '+Math.round(TXC.ms)+' ms en el bucle'+(TXC.rev?' · deshechas '+TXC.rev:''))+(TXC.err?' · error: '+TXC.err:'');}
