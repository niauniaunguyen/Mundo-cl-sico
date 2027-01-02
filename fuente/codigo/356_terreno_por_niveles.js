// ============================================================ PLAN DE 30 FPS · FASE 3 ADELANTADA (10/12): EL TERRENO, MÁS SENCILLO LEJOS
// El suelo cercano (terrainInner, 011/029) es una malla de 2,5 km con un vértice cada 5 m (~0,5 millones de triángulos). 274 lo parte
// en 4×4 trozos (los que no se ven se descartan) y la malla original ya no se dibuja (solo sirve para los rayos). Los trozos que se ven
// suman ~260.000 triángulos en el Ágora, con el mismo detalle a 1 km que a tus pies. (El informe los contaba como «piezas sueltas a
// más de 120 m»; la fila «terreno» era la malla original, que no se dibuja: 350 ya lo cuenta bien.)
// Aquí cambian solo los triángulos de cada trozo (los vértices, compartidos, no se tocan: alturas, colores, allanamientos y lo que leen
// 116 y 233 siguen igual): la malla se parte en bloques y cada bloque usa un paso de 1, 2, 4 (u 8) celdas según la distancia y cuánto
// se aparta su forma de la completa (error en metros, medido una vez; más lejos se admite más). Las celdas de paso ≥2 se dibujan en
// abanico desde su vértice central, y en el lado que linda con un bloque más fino usan sus vértices: así no se abren rendijas.
// Niveles bajo y medio; ?tl=0 (o ?nuevo=0, los tres cambios nuevos) lo apaga. Prefijo tn, objeto TN.
const TN={g:null,m:null,B:0,n:0,nb:0,S:[],err:null,box:null,pv:-1,lv:null,P:[],own:null,t:0,cx:1e9,cz:1e9,K:0.0025,NEAR:120,tri:[0,0],builds:0,ms:0,e:null,on:false};
function tnOn(){let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto'&&!/[?&](tl|nuevo)=0/.test(location.search);}
// prepara una malla nueva (al empezar, y en Roma, que rehace el suelo): sus trozos y qué bloques dibuja cada uno
function tnInit(m){const g=m.geometry,P=g.parameters,seg=P&&P.widthSegments;TN.m=m;TN.g=g;TN.B=0;TN.P=[];TN.on=false;
  if(!seg||!g.index)return;let B=0;for(const b of [20,16,8,10])if(seg%b===0){B=b;break;}if(!B)return;
  TN.n=seg;TN.B=B;TN.pv=-1;TN.cx=TN.cz=1e9;TN.nb=seg/B;TN.S=[1,2,4,8].filter(s=>B%s===0);TN.S0=TN.S.length;{const z=TN.S[TN.S.length-1];if(B>z&&B%z===0)TN.S=TN.S.concat([B]);}/* informe 23 · 7: y el bloque entero de una vez (paso B) */TN.lv=new Uint8Array(TN.nb*TN.nb);
  const pos=g.attributes.position,x0=pos.getX(0),z0=pos.getZ(0),st=P.width/seg;
  let L=m.children.filter(c=>c.isMesh&&c.userData.k9piece&&c.geometry.index&&c.geometry.attributes.position===pos);
  const whole=!L.length;if(whole)L=[m];   // sin trozos: la malla entera
  for(const c of L){const bb=c.geometry.boundingBox;let r=[0,0,seg,seg];
    if(!whole&&bb)r=[Math.round((bb.min.x-x0)/st),Math.round((bb.min.z-z0)/st),Math.round((bb.max.x-x0)/st),Math.round((bb.max.z-z0)/st)];
    TN.P.push({m:c,g:c.geometry,orig:c.geometry.index,r,idx:null,bb0:bb?bb.clone():null,bs0:c.geometry.boundingSphere?c.geometry.boundingSphere.clone():null,blocks:[]});}
  TN.own=new Int16Array(TN.nb*TN.nb).fill(-1);
  for(let by=0;by<TN.nb;by++)for(let bx=0;bx<TN.nb;bx++){const ci=bx*B+B/2,cj=by*B+B/2;
    for(let p=0;p<TN.P.length;p++){const r=TN.P[p].r;if(ci>=r[0]&&ci<r[2]&&cj>=r[1]&&cj<r[3]){TN.own[by*TN.nb+bx]=p;TN.P[p].blocks.push(by*TN.nb+bx);break;}}}
  if(TN.own.some(v=>v<0)){TN.B=0;TN.P=[];}}   // algún bloque sin trozo: no se toca
// error en metros de cada bloque con cada paso, y su caja (se rehace si cambian las alturas)
function tnErr(){const pos=TN.g.attributes.position,Y=pos.array,G=TN.n+1,B=TN.B,nb=TN.nb,S=TN.S;
  TN.err=S.map(()=>new Float32Array(nb*nb));TN.box=new Float32Array(nb*nb*6);
  for(let by=0;by<nb;by++)for(let bx=0;bx<nb;bx++){const k=by*nb+bx,i0=bx*B,j0=by*B;let y0=1e9,y1=-1e9;
    for(let j=j0;j<=j0+B;j++)for(let i=i0;i<=i0+B;i++){const y=Y[(i+G*j)*3+1];if(y<y0)y0=y;if(y>y1)y1=y;}
    const a=(i0+G*j0)*3,c=(i0+B+G*(j0+B))*3;TN.box.set([Math.min(Y[a],Y[c]),y0,Math.min(Y[a+2],Y[c+2]),Math.max(Y[a],Y[c]),y1,Math.max(Y[a+2],Y[c+2])],k*6);
    for(let q=1;q<S.length;q++){const s=S[q];let m=0;
      for(let cj=j0;cj<j0+B;cj+=s)for(let ci=i0;ci<i0+B;ci+=s){const h00=Y[(ci+G*cj)*3+1],h10=Y[(ci+s+G*cj)*3+1],h01=Y[(ci+G*(cj+s))*3+1],h11=Y[(ci+s+G*(cj+s))*3+1];
        for(let v=0;v<=s;v++)for(let u=0;u<=s;u++){const fu=u/s,fv=v/s,h=(h00*(1-fu)+h10*fu)*(1-fv)+(h01*(1-fu)+h11*fu)*fv,e=Math.abs(Y[(ci+u+G*(cj+v))*3+1]-h);if(e>m)m=e;}}
      TN.err[q][k]=Math.max(m,TN.err[q-1][k]);}}
  // la caja de cada trozo cubre sus bloques enteros (un bloque puede asomar un poco por fuera del trozo original)
  for(const T of TN.P){const b=new THREE.Box3();b.makeEmpty();for(const k of T.blocks){const o=k*6;b.expandByPoint(new THREE.Vector3(TN.box[o],TN.box[o+1]-2,TN.box[o+2]));b.expandByPoint(new THREE.Vector3(TN.box[o+3],TN.box[o+4]+2,TN.box[o+5]));}
    if(T.bb0)b.union(T.bb0);T.bb=b;T.bs=b.getBoundingSphere(new THREE.Sphere());}
  TN.pv=pos.version;}
// qué paso le toca a cada bloque desde (cx,cy,cz)
// informe 23 · 7: en los sitios lentos de fuera, el terreno eran 125.000-181.000 triángulos. Lejos se admite ahora un error 1,8 veces mayor
// y hay un paso más (el bloque entero de una vez: 20 celdas). ?tg=0 (o ?nuevo=0) lo deja como antes; TN.xOff=1 en marcha.
TN.KX=1.8;function tnX(){return !TN.xOff&&!/[?&](tg|nuevo)=0/.test(location.search);}
function tnLevels(cx,cy,cz){const nb=TN.nb,S=TN.S,L=new Uint8Array(nb*nb),x=tnX(),qn=x?S.length:Math.min(S.length,TN.S0||S.length);
  for(let k=0;k<nb*nb;k++){const b=TN.box,o=k*6,dx=Math.max(b[o]-cx,0,cx-b[o+3]),dy=Math.max(b[o+1]-cy,0,cy-b[o+4]),dz=Math.max(b[o+2]-cz,0,cz-b[o+5]),d=Math.hypot(dx,dy,dz);
    let q=0;if(d>TN.NEAR){const tol=Math.max(0.2,d*TN.K*(x?TN.KX:1));while(q+1<qn&&TN.err[q+1][k]<=tol)q++;}L[k]=q;}
  // entre bloques vecinos, como mucho un nivel de diferencia (los saltos grandes se notan)
  for(let it=0;it<3;it++)for(let by=0;by<nb;by++)for(let bx=0;bx<nb;bx++){const k=by*nb+bx;let m=9;
    if(bx>0)m=Math.min(m,L[k-1]);if(bx<nb-1)m=Math.min(m,L[k+1]);if(by>0)m=Math.min(m,L[k-nb]);if(by<nb-1)m=Math.min(m,L[k+nb]);if(L[k]>m+1)L[k]=m+1;}
  return L;}
// los triángulos de un bloque, escritos en I desde n (devuelve el nuevo n)
function tnBlock(I,n,L,k){const G=TN.n+1,B=TN.B,nb=TN.nb,S=TN.S,bx=k%nb,by=(k-bx)/nb,s=S[L[k]],i0=bx*B,j0=by*B;
  if(s===1){for(let j=j0;j<j0+B;j++)for(let i=i0;i<i0+B;i++){const a=i+G*j,b=i+G*(j+1),c=i+1+G*(j+1),d=i+1+G*j;I[n++]=a;I[n++]=b;I[n++]=d;I[n++]=b;I[n++]=c;I[n++]=d;}return n;}
  // paso en cada lado del bloque: el del vecino si es más fino
  const sl=bx>0?Math.min(s,S[L[k-1]]):s,sr=bx<nb-1?Math.min(s,S[L[k+1]]):s,sd=by>0?Math.min(s,S[L[k-nb]]):s,su=by<nb-1?Math.min(s,S[L[k+nb]]):s,lp=TN.lp||(TN.lp=[]);
  for(let cj=j0;cj<j0+B;cj+=s)for(let ci=i0;ci<i0+B;ci+=s){
    const tA=ci===i0?sl:s,tB=cj+s===j0+B?su:s,tC=ci+s===i0+B?sr:s,tD=cj===j0?sd:s;lp.length=0;
    for(let t=0;t<s;t+=tA)lp.push(ci+G*(cj+t));          // a → b (lado izquierdo)
    for(let t=0;t<s;t+=tB)lp.push(ci+t+G*(cj+s));        // b → c (arriba)
    for(let t=0;t<s;t+=tC)lp.push(ci+s+G*(cj+s-t));      // c → d (derecha, volviendo)
    for(let t=0;t<s;t+=tD)lp.push(ci+s-t+G*cj);          // d → a (abajo)
    const C=ci+s/2+G*(cj+s/2),m=lp.length;for(let q=0;q<m;q++){I[n++]=C;I[n++]=lp[q];I[n++]=lp[(q+1)%m];}}
  return n;}
function tnBuild(L){let tot=0;
  for(const T of TN.P){let ch=false;for(const k of T.blocks)if(L[k]!==TN.lv[k]||!TN.on){ch=true;break;}
    if(!ch){tot+=T.n/3;continue;}
    if(!T.idx){T.idx=new THREE.Uint32BufferAttribute(new Uint32Array(T.blocks.length*TN.B*TN.B*6),1);T.idx.setUsage(THREE.DynamicDrawUsage);}
    let n=0;for(const k of T.blocks)n=tnBlock(T.idx.array,n,L,k);T.n=n;tot+=n/3;
    T.idx.updateRange.offset=0;T.idx.updateRange.count=Math.max(n,T.idx.updateRange.count);T.idx.needsUpdate=true;const g=T.g;
    if(g.index!==T.idx){g.setIndex(T.idx);if(T.bb){g.boundingBox=T.bb;g.boundingSphere=T.bs;}}
    g.setDrawRange(0,n);}   // el índice tiene sitio para todo: se dibuja solo lo escrito
  TN.tri=[TN.n*TN.n*2,tot];TN.builds++;TN.on=true;}
function tnOff(){if(TN.on)for(const T of TN.P){const g=T.g;if(g.index===T.idx){g.setIndex(T.orig);if(T.bb0)g.boundingBox=T.bb0;if(T.bs0)g.boundingSphere=T.bs0;g.setDrawRange(0,Infinity);}}
  TN.on=false;TN.cx=TN.cz=1e9;}
function tnTick(){if(typeof terrainInner==='undefined'||!terrainInner||!terrainInner.geometry)return;const m=terrainInner;
  if(m!==TN.m||m.geometry!==TN.g||TN.P.some(T=>T.m.geometry!==T.g)){tnOff();tnInit(m);}if(!TN.B)return;
  if(!tnOn()){tnOff();return;}
  const now=performance.now();if(now<TN.t)return;TN.t=now+300;
  const pos=TN.g.attributes.position;if(pos.version!==TN.pv){const t0=performance.now();tnErr();TN.ms=Math.round(performance.now()-t0);TN.cx=1e9;}
  const c=camera.position,xx=tnX();if(xx!==TN.xw){TN.xw=xx;TN.cx=1e9;}if(TN.on&&Math.hypot(c.x-TN.cx,c.z-TN.cz)<25)return;
  const L=tnLevels(c.x,c.y,c.z);TN.cx=c.x;TN.cz=c.z;
  if(TN.on){let same=true;for(let k=0;k<L.length;k++)if(L[k]!==TN.lv[k]){same=false;break;}if(same)return;}
  tnBuild(L);TN.lv=L;}
gfHook('356_terreno_por_niveles',function(){try{if(typeof state!=='undefined'&&state)tnTick();}catch(e){if(!TN.e){TN.e=String(e&&e.message||e).slice(0,140);console.warn('tn',e);}}});
function tnReport(){const h=[0,0,0,0,0,0];if(TN.lv)for(const v of TN.lv)h[v]++;return 'Terreno por niveles: '+(TN.on?'sí':'no')+' ('+TN.P.length+' trozos) · '+Math.round(TN.tri[0]/1000)+'k → '+Math.round(TN.tri[1]/1000)+'k triángulos en total · bloques por paso '+TN.S.map((s,i)=>s+':'+h[i]).join(' ')+(tnX()?' (con el paso grande)':' (sin el paso grande)')+' · '+TN.builds+' rehechos · errores '+TN.ms+' ms'+(TN.e?' · error: '+TN.e:'');}
