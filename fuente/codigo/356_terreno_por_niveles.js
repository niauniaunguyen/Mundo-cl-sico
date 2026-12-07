// ============================================================ PLAN DE 30 FPS · FASE 3 ADELANTADA (10/12): EL TERRENO, MÁS SENCILLO LEJOS
// El suelo cercano (terrainInner, 011/029) es una sola malla de 2,5 km con un vértice cada 5 m: ~0,5 millones de triángulos dibujados
// en cada imagen, también los que quedan a un kilómetro. Se conservan los vértices (alturas, colores, allanamientos, lo que leen
// 116 y 233) y solo se cambia qué triángulos se dibujan: la malla se parte en bloques y cada bloque usa un paso de 1, 2, 4 (u 8)
// celdas según la distancia y cuánto se aparta su forma de la completa (error en metros, medido una vez; más lejos se admite más).
// Las celdas de paso ≥2 se dibujan en abanico desde su vértice central, y en el lado que linda con un bloque más fino usan sus
// vértices: así no se abren rendijas. Niveles bajo y medio; ?tl=0 (o ?nuevo=0, los tres cambios nuevos) lo apaga. Prefijo tn, objeto TN.
const TN={g:null,orig:null,B:0,n:0,nb:0,S:[],err:null,pv:-1,lv:null,idx:null,t:0,cx:1e9,cz:1e9,K:0.0025,NEAR:120,tri:[0,0],builds:0,ms:0,e:null};
function tnOn(){let t='alto';try{t=k9Tier();}catch(e){}return t!=='alto'&&!/[?&](tl|nuevo)=0/.test(location.search);}
// prepara una malla nueva (al empezar, y en Roma, que rehace el suelo)
function tnInit(g){const P=g.parameters,seg=P&&P.widthSegments;if(!seg||!g.index){TN.g=g;TN.B=0;return;}
  let B=0;for(const b of [20,16,8,10])if(seg%b===0){B=b;break;}
  TN.g=g;TN.orig=g.index;TN.n=seg;TN.B=B;TN.pv=-1;TN.cx=TN.cz=1e9;if(!B)return;
  TN.nb=seg/B;TN.S=[1,2,4,8].filter(s=>B%s===0);
  TN.lv=new Uint8Array(TN.nb*TN.nb);TN.idx=new THREE.Uint32BufferAttribute(new Uint32Array(seg*seg*6),1);TN.idx.setUsage(THREE.DynamicDrawUsage);
  // las normales se calculan con la malla completa (001 las rehace al allanar)
  const cvn=g.computeVertexNormals;g.computeVertexNormals=function(){const cur=this.index,dr=this.drawRange.count;this.index=TN.orig;cvn.apply(this,arguments);this.index=cur;this.drawRange.count=dr;};}
// error en metros de cada bloque con cada paso (se rehace si cambian las alturas)
function tnErr(){const g=TN.g,pos=g.attributes.position,Y=pos.array,G=TN.n+1,B=TN.B,nb=TN.nb,S=TN.S;
  TN.err=S.map(()=>new Float32Array(nb*nb));TN.box=new Float32Array(nb*nb*6);
  for(let by=0;by<nb;by++)for(let bx=0;bx<nb;bx++){const k=by*nb+bx,i0=bx*B,j0=by*B;let y0=1e9,y1=-1e9;
    for(let j=j0;j<=j0+B;j++)for(let i=i0;i<=i0+B;i++){const y=Y[(i+G*j)*3+1];if(y<y0)y0=y;if(y>y1)y1=y;}
    const a=(i0+G*j0)*3,c=(i0+B+G*(j0+B))*3;TN.box.set([Math.min(Y[a],Y[c]),y0,Math.min(Y[a+2],Y[c+2]),Math.max(Y[a],Y[c]),y1,Math.max(Y[a+2],Y[c+2])],k*6);
    for(let q=1;q<S.length;q++){const s=S[q];let m=0;
      for(let cj=j0;cj<j0+B;cj+=s)for(let ci=i0;ci<i0+B;ci+=s){const h00=Y[(ci+G*cj)*3+1],h10=Y[(ci+s+G*cj)*3+1],h01=Y[(ci+G*(cj+s))*3+1],h11=Y[(ci+s+G*(cj+s))*3+1];
        for(let v=0;v<=s;v++)for(let u=0;u<=s;u++){const fu=u/s,fv=v/s,h=(h00*(1-fu)+h10*fu)*(1-fv)+(h01*(1-fu)+h11*fu)*fv,e=Math.abs(Y[(ci+u+G*(cj+v))*3+1]-h);if(e>m)m=e;}}
      TN.err[q][k]=Math.max(m,TN.err[q-1][k]);}}
  TN.pv=pos.version;}
// qué paso le toca a cada bloque desde (cx,cy,cz)
function tnLevels(cx,cy,cz){const nb=TN.nb,S=TN.S,L=new Uint8Array(nb*nb);
  for(let k=0;k<nb*nb;k++){const b=TN.box,o=k*6,dx=Math.max(b[o]-cx,0,cx-b[o+3]),dy=Math.max(b[o+1]-cy,0,cy-b[o+4]),dz=Math.max(b[o+2]-cz,0,cz-b[o+5]),d=Math.hypot(dx,dy,dz);
    let q=0;if(d>TN.NEAR){const tol=Math.max(0.2,d*TN.K);while(q+1<S.length&&TN.err[q+1][k]<=tol)q++;}L[k]=q;}
  // entre bloques vecinos, como mucho un nivel de diferencia (los saltos grandes se notan)
  for(let it=0;it<3;it++)for(let by=0;by<nb;by++)for(let bx=0;bx<nb;bx++){const k=by*nb+bx;let m=9;
    if(bx>0)m=Math.min(m,L[k-1]);if(bx<nb-1)m=Math.min(m,L[k+1]);if(by>0)m=Math.min(m,L[k-nb]);if(by<nb-1)m=Math.min(m,L[k+nb]);if(L[k]>m+1)L[k]=m+1;}
  return L;}
function tnBuild(L){const G=TN.n+1,B=TN.B,nb=TN.nb,S=TN.S,I=TN.idx.array;let n=0;const lp=[];
  for(let by=0;by<nb;by++)for(let bx=0;bx<nb;bx++){const k=by*nb+bx,s=S[L[k]],i0=bx*B,j0=by*B;
    if(s===1){for(let j=j0;j<j0+B;j++)for(let i=i0;i<i0+B;i++){const a=i+G*j,b=i+G*(j+1),c=i+1+G*(j+1),d=i+1+G*j;I[n++]=a;I[n++]=b;I[n++]=d;I[n++]=b;I[n++]=c;I[n++]=d;}continue;}
    // paso en cada lado del bloque: el del vecino si es más fino
    const sl=bx>0?Math.min(s,S[L[k-1]]):s,sr=bx<nb-1?Math.min(s,S[L[k+1]]):s,sd=by>0?Math.min(s,S[L[k-nb]]):s,su=by<nb-1?Math.min(s,S[L[k+nb]]):s;
    for(let cj=j0;cj<j0+B;cj+=s)for(let ci=i0;ci<i0+B;ci+=s){
      const tA=ci===i0?sl:s,tB=cj+s===j0+B?su:s,tC=ci+s===i0+B?sr:s,tD=cj===j0?sd:s;lp.length=0;
      for(let t=0;t<s;t+=tA)lp.push(ci+G*(cj+t));          // a → b (lado izquierdo, subiendo)
      for(let t=0;t<s;t+=tB)lp.push(ci+t+G*(cj+s));        // b → c (arriba)
      for(let t=0;t<s;t+=tC)lp.push(ci+s+G*(cj+s-t));      // c → d (derecha, bajando)
      for(let t=0;t<s;t+=tD)lp.push(ci+s-t+G*cj);          // d → a (abajo)
      const C=ci+s/2+G*(cj+s/2),m=lp.length;for(let q=0;q<m;q++){I[n++]=C;I[n++]=lp[q];I[n++]=lp[(q+1)%m];}}}
  const g=TN.g;TN.idx.updateRange.offset=0;TN.idx.updateRange.count=n;TN.idx.needsUpdate=true;if(g.index!==TN.idx)g.setIndex(TN.idx);g.setDrawRange(0,n);
  TN.tri=[TN.n*TN.n*2,n/3];TN.builds++;}
function tnOff(){const g=TN.g;if(g&&TN.orig&&g.index!==TN.orig){g.setIndex(TN.orig);g.setDrawRange(0,Infinity);}TN.cx=TN.cz=1e9;TN.lv&&TN.lv.fill(0);}
function tnTick(){if(typeof terrainInner==='undefined'||!terrainInner||!terrainInner.geometry)return;const g=terrainInner.geometry;
  if(g!==TN.g){if(TN.g)tnOff();tnInit(g);}if(!TN.B)return;
  if(!tnOn()){tnOff();return;}
  const now=performance.now();if(now<TN.t)return;TN.t=now+300;
  const pos=g.attributes.position;if(pos.version!==TN.pv){const t0=performance.now();tnErr();TN.ms=Math.round(performance.now()-t0);TN.cx=1e9;}
  const c=camera.position;if(Math.hypot(c.x-TN.cx,c.z-TN.cz)<25&&g.index===TN.idx)return;
  const L=tnLevels(c.x,c.y,c.z);TN.cx=c.x;TN.cz=c.z;
  if(g.index===TN.idx){let same=true;for(let k=0;k<L.length;k++)if(L[k]!==TN.lv[k]){same=false;break;}if(same)return;}
  TN.lv=L;tnBuild(L);}
gfHook('356_terreno_por_niveles',function(){try{if(typeof state!=='undefined'&&state)tnTick();}catch(e){if(!TN.e){TN.e=String(e&&e.message||e).slice(0,140);console.warn('tn',e);}}});
function tnReport(){const h=[0,0,0,0];if(TN.lv)for(const v of TN.lv)h[v]++;return 'Terreno por niveles: '+(TN.g&&TN.g.index===TN.idx?'sí':'no')+' · '+Math.round(TN.tri[0]/1000)+'k → '+Math.round(TN.tri[1]/1000)+'k triángulos · bloques por paso '+TN.S.map((s,i)=>s+':'+h[i]).join(' ')+' · '+TN.builds+' rehechos'+(TN.e?' · error: '+TN.e:'');}
