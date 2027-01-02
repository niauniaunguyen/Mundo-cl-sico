// ============================================================ CUEVAS (1): EL MOTOR (01/01) · los tres modos
// Cada cueva es un mapa aparte al que se entra por su boca (las puertas de 204). Nada de ella existe hasta que se cruza la boca:
//  · al entrar, la ciudad se apaga y suelta la tarjeta gráfica (umSleep, 336), la cueva se construye a pantalla negra y el suelo, los
//    choques, la luz y el plano del juego se CAMBIAN por los de la cueva (cvaPon); al salir se devuelven los de siempre (cvaQuita) y se
//    borra todo lo construido (cvaLibera). Fuera no queda ni una comprobación por imagen, salvo la de las bocas cada 1,5 s.
// Una cueva son salas (N) y galerías (T) en planta, cada una con su cota y su altura. De ahí sale un campo de distancias en una rejilla:
// dónde hay hueco, a qué altura está el suelo y a qué altura el techo. La malla (suelo, techo y paredes) y los choques salen del mismo
// campo, así que no puede haber una pared que se vea y no se toque, ni al revés.
// r dice qué hay de real en el recorrido: 'R' salas y medidas publicadas (el contorno es aproximado), 'P' se sabe en parte, 'I' inventado (lo dicen los mitos, no la arqueología).
// Datos de cada cueva: 546 (Atenas), 547 (Roma) y fuente/tebas/545t (Tebas). Prefijo cva; ?cva=0 (o ?nuevo=0) las quita.
const CVA_OFF=/[?&](cva|nuevo)=0/.test(location.search);
const CVA={A:{},get L(){return CVA.A[MODE]||{};},on:null,D:null,C:null,back:null,old:null,t:0,oil:1,err:null,hud:null,map:null,stats:null,puertas:{},epi:false};
const CVA_R={R:'Salas y medidas reales; los contornos son aproximados',P:'El recorrido se conoce solo en parte; el resto es reconstrucción',I:'El recorrido es inventado'};
function cvaz(){if(!state.cva||typeof state.cva!=='object')state.cva={ob:{},pc:{},fin:{},pu:{}};return state.cva;}
function cvaErr(w,e){if(!CVA.err){CVA.err=w+': '+String(e&&e.stack||e).slice(0,300);console.warn('cuevas',w,e);}}
// ---------- dar de alta una cueva
const CVA_LEA={};   // por modo: leyenda → cueva que la tiene dentro (su portal de fuera se quita). El modo se elige después de leer los datos
function cvaLey(m){return CVA_LEA[m||MODE]||(CVA_LEA[m||MODE]={});}
function cva(D){if(CVA_OFF)return;(CVA.A[D.m]=CVA.A[D.m]||{})[D.id]=D;const k='cva_'+D.id;
  if(typeof INT2_ZN!=='undefined')INT2_ZN[k]=[D.n,D.g||'',D.f||''];
  for(const L of[].concat(D.ley||[]))cvaLey(D.m)[L.k]=D.id;
  if(D.sue&&typeof EPISODES!=='undefined'){D.ep=cvaSueno(D,D.sue);EPISODES.push(D.ep);}}
// ---------- ruido y utilidades
const cvaLerp=(a,b,k)=>a+(b-a)*k,cvaCl=(v,a,b)=>v<a?a:v>b?b:v;
function cvaN2(x,z){return vnoise(x,z)*2-1;}   // −1…1
const CVA_ROCA={   // tinte de suelo, pared y techo, y tipo de labra
 caliza:{s:'#7c6e5c',p:'#9a8a74',t:'#85765f',tex:'roca'},marmol:{s:'#85807a',p:'#aaa49a',t:'#938d84',tex:'roca'},lava:{s:'#4a4340',p:'#5c524c',t:'#4c4440',tex:'roca'},
 esquisto:{s:'#5a564e',p:'#6f6a60',t:'#5f5a51',tex:'roca'},tierra:{s:'#6a5138',p:'#80623f',t:'#6e5538',tex:'roca'},arenisca:{s:'#a8804e',p:'#bd935c',t:'#a67f4f',tex:'labra'},
 toba:{s:'#8a7150',p:'#a88a5c',t:'#94794f',tex:'labra'},tufo:{s:'#6e5c48',p:'#8a7258',t:'#776249',tex:'sillar'},caliza_labrada:{s:'#a59a84',p:'#c4b898',t:'#b3a88c',tex:'labra'},
 yeso:{s:'#b0a489',p:'#d8ccac',t:'#4a5a78',tex:'liso'},granito:{s:'#7a6560',p:'#94786e',t:'#84695f',tex:'sillar'},mar:{s:'#6f7468',p:'#8b8c7c',t:'#767868',tex:'roca'}};
function cvaTex(k){CVA.tx=CVA.tx||{};if(CVA.tx[k])return CVA.tx[k];const c=document.createElement('canvas'),n=256;c.width=c.height=n;const x=c.getContext('2d'),r=mulberry32(77+k.length);
  x.fillStyle='#d8d8d8';x.fillRect(0,0,n,n);
  const wrap=(fn)=>{for(const ox of[-n,0,n])for(const oz of[-n,0,n]){x.save();x.translate(ox,oz);fn();x.restore();}};
  for(let i=0;i<(k==='liso'?90:260);i++){const a=r()*n,b=r()*n,s=4+r()*26,g=r()<0.5?0:255,al=(k==='liso'?0.02:0.035)+r()*0.05,ro=r()*3;wrap(()=>{x.fillStyle='rgba('+g+','+g+','+g+','+al+')';x.beginPath();x.ellipse(a,b,s,s*(0.3+ro*0.2),ro,0,7);x.fill();});}
  if(k==='roca')for(let i=0;i<26;i++){const a=r()*n,b=r()*n,q=[];for(let j=0;j<5;j++)q.push([(r()-0.5)*60,(r()-0.3)*50]);wrap(()=>{x.strokeStyle='rgba(20,15,10,.28)';x.lineWidth=1.3;x.beginPath();x.moveTo(a,b);let u=a,v=b;for(const p of q){u+=p[0]*0.5;v+=p[1]*0.5;x.lineTo(u,v);}x.stroke();x.strokeStyle='rgba(255,255,255,.14)';x.translate(1.5,1.5);x.stroke();});}
  if(k==='labra')for(let i=0;i<520;i++){const a=r()*n,b=r()*n,l=8+r()*12;wrap(()=>{x.strokeStyle=i%2?'rgba(30,20,10,.16)':'rgba(255,255,255,.16)';x.lineWidth=1.6;x.beginPath();x.moveTo(a,b);x.lineTo(a+l*0.6,b+l);x.stroke();});}
  if(k==='sillar'){x.strokeStyle='rgba(20,14,8,.45)';x.lineWidth=2.4;for(let j=0;j<4;j++){x.beginPath();x.moveTo(0,j*64+1);x.lineTo(n,j*64+1);x.stroke();for(let i=0;i<2;i++){const X=i*128+(j%2?64:0);x.beginPath();x.moveTo(X,j*64);x.lineTo(X,j*64+64);x.stroke();}}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=2;CVA.tx[k]=t;return t;}
// ---------- la planta: salas, galerías y redes (laberintos con semilla para lo que nadie sabe cómo era)
// sala: [x,z,y,r | [ancho,fondo] ,alto, {rect,a}]; galería: 'a-b ancho alto opciones' (salto: escalón de bajada; esc: escalera; bov: bóveda)
function cvaPlanta(D){const N={},T=[];
  for(const k in D.N){const v=D.N[k],r=v[3];N[k]=Object.assign({k,x:v[0],z:v[1],y:v[2],rx:Array.isArray(r)?r[0]/2:r,rz:Array.isArray(r)?r[1]/2:r,rect:Array.isArray(r),h:v[4]||3,a:0},v[5]||{});}
  const tun=s=>{const p=s.trim().split(/\s+/),q=p[0].split('-'),o={a:q[0],b:q[1],w:+p[1]||1.8,h:+p[2]||2.4};for(const e of p.slice(3))o[e]=1;T.push(o);};
  for(const r of[].concat(D.red||[])){const g=mulberry32(r.seed||7),K=(i,j)=>r.id+i+'_'+j,alt=r.alto||2.6;
    for(let i=0;i<r.nx;i++)for(let j=0;j<r.nz;j++){const jx=r.recto?0:(g()-0.5)*r.p*0.42,jz=r.recto?0:(g()-0.5)*r.p*0.42,rr=(r.r||1.9)*(0.75+g()*0.9),q=r.nz>1?j/(r.nz-1):0;
      N[K(i,j)]={k:K(i,j),x:r.x+i*r.p*(r.sx||1)+jx,z:r.z-j*r.p*(r.sz||1)+jz,y:cvaLerp(r.y[0],r.y[1],q)+(g()-0.5)*(r.dy===undefined?0.8:r.dy),rx:r.recto?r.r||1.4:rr,rz:r.recto?r.r||1.4:rr*(0.8+g()*0.5),rect:!!r.recto,h:alt*(0.9+g()*0.5),a:0,red:r.id};}
    const vis=new Set(),st=[[Math.floor(r.nx/2),0]];vis.add(K(st[0][0],0));const W=()=>(r.w||1.7)*(0.85+g()*0.4);
    while(st.length){const[i,j]=st[st.length-1],c=[[1,0],[-1,0],[0,1],[0,-1]].map(d=>[i+d[0],j+d[1]]).filter(q=>q[0]>=0&&q[1]>=0&&q[0]<r.nx&&q[1]<r.nz&&!vis.has(K(q[0],q[1])));
      if(!c.length){st.pop();continue;}const q=c[Math.floor(g()*c.length)];vis.add(K(q[0],q[1]));T.push({a:K(i,j),b:K(q[0],q[1]),w:W(),h:alt*(0.8+g()*0.25),red:1});st.push(q);}
    for(let i=0;i<r.nx;i++)for(let j=0;j<r.nz;j++)for(const d of[[1,0],[0,1]]){const q=[i+d[0],j+d[1]];if(q[0]>=r.nx||q[1]>=r.nz)continue;const a=K(i,j),b=K(q[0],q[1]);if(T.some(t=>(t.a===a&&t.b===b)||(t.a===b&&t.b===a)))continue;if(g()<(r.lazos||0.14))T.push({a,b,w:W(),h:alt*0.85,red:1});}}
  for(const s of D.T||[])tun(s);
  // distancia en galerías desde la boca: los fondos de saco, del más lejano al más cercano, se llaman @1, @2…
  const ad={};for(const t of T){if(!N[t.a]||!N[t.b]){console.warn('cueva '+D.id+': galería sin sala',t.a,t.b);continue;}const l=Math.hypot(N[t.a].x-N[t.b].x,N[t.a].z-N[t.b].z);(ad[t.a]=ad[t.a]||[]).push([t.b,l]);if(!t.salto)(ad[t.b]=ad[t.b]||[]).push([t.a,l]);else(ad[t.b]=ad[t.b]||[]);}
  const ds={boca:0},Q=['boca'];while(Q.length){Q.sort((a,b)=>ds[a]-ds[b]);const a=Q.shift();for(const[b,l]of ad[a]||[])if(ds[b]===undefined||ds[a]+l<ds[b]-1e-6){ds[b]=ds[a]+l;Q.push(b);}}
  const us=new Set();const F=Object.keys(N).filter(k=>N[k].red&&ds[k]!==undefined&&T.filter(t=>t.a===k||t.b===k).length===1).sort((a,b)=>ds[b]-ds[a]);
  return {N,T:T.filter(t=>N[t.a]&&N[t.b]),ds,F,us};}
function cvaNodo(P,k){if(k[0]==='@'){const a=P.F[+k.slice(1)-1]||P.F[P.F.length-1]||Object.keys(P.N).pop();return P.N[a];}return P.N[k];}
// ---------- el campo: hueco (S, metros hasta la pared), suelo (F) y techo (C) en cada punto de la rejilla
function cvaCampo(D,P){const c=D.c||0.55,M=2.4;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const k in P.N){const n=P.N[k],r=Math.max(n.rx,n.rz)*(n.a?1.42:1);x0=Math.min(x0,n.x-r);x1=Math.max(x1,n.x+r);z0=Math.min(z0,n.z-r);z1=Math.max(z1,n.z+r);}
  x0-=M+1;z0-=M+1;x1+=M+1;z1+=M+1;const nx=Math.ceil((x1-x0)/c)+1,nz=Math.ceil((z1-z0)/c)+1,N=nx*nz,S=new Float32Array(N).fill(-9),F=new Float32Array(N),C=new Float32Array(N),W=new Float32Array(N),HM=new Float32Array(N),HW=new Float32Array(N),WD=new Float32Array(N);
  const nat=(CVA_ROCA[D.est]||CVA_ROCA.caliza).tex==='roca',am=nat?(D.ruido===undefined?0.75:D.ruido):0,sd=D.semilla||D.id.length*13.7;
  const G={D,c,x0,z0,nx,nz,S,F,C,nat,am};
  const prim=(bx0,bx1,bz0,bz1,f)=>{const i0=Math.max(0,Math.floor((bx0-M-x0)/c)),i1=Math.min(nx-1,Math.ceil((bx1+M-x0)/c)),j0=Math.max(0,Math.floor((bz0-M-z0)/c)),j1=Math.min(nz-1,Math.ceil((bz1+M-z0)/c));
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){let x=x0+i*c,z=z0+j*c;if(am){const u=x+cvaN2(x*0.23+sd,z*0.23)*am*1.25,v=z+cvaN2(x*0.23+40,z*0.23+sd)*am*1.25;x=u+cvaN2(x*0.7,z*0.7+sd)*am*0.35;z=v;}
      const r=f(x,z);if(!r||r[0]<-M)continue;const k=j*nx+i,s=r[0],w=Math.pow(s+M,3)*(r[4]||1);W[k]+=w;F[k]+=w*r[1];
      if(nat){HM[k]+=w*r[2];HW[k]+=w;}else if(s>S[k]||S[k]<-8){HM[k]=r[2];HW[k]=1;}
      if(s>S[k]){S[k]=s;WD[k]=r[3];}}};
  for(const k in P.N){const n=P.N[k],ca=Math.cos(n.a),sa=Math.sin(n.a),R=Math.max(n.rx,n.rz)*(n.a?1.42:1),mn=Math.min(n.rx,n.rz);
    prim(n.x-R,n.x+R,n.z-R,n.z+R,(x,z)=>{const dx=x-n.x,dz=z-n.z,lx=dx*ca-dz*sa,lz=dx*sa+dz*ca;let s;if(n.rect)s=Math.min(n.rx-Math.abs(lx),n.rz-Math.abs(lz));else{const q=Math.hypot(lx/n.rx,lz/n.rz);s=(1-q)*mn;}
      return [s,n.y,n.h,n.bov?mn:(nat?mn:-1),1];});}
  for(const t of P.T){const A=P.N[t.a],B=P.N[t.b],dx=B.x-A.x,dz=B.z-A.z,L=Math.hypot(dx,dz)||1;const ext=(n)=>{const ca=Math.abs(dx/L),sa=Math.abs(dz/L);return n.rect?Math.min(n.rx/Math.max(ca,0.01),n.rz/Math.max(sa,0.01)):Math.min(n.rx,n.rz);};
    const t0=Math.min(0.45,ext(A)*0.92/L),t1=Math.max(0.55,1-ext(B)*0.92/L),hw=t.w/2+(nat?0.22:0);
    prim(Math.min(A.x,B.x)-hw,Math.max(A.x,B.x)+hw,Math.min(A.z,B.z)-hw,Math.max(A.z,B.z)+hw,(x,z)=>{const u=cvaCl(((x-A.x)*dx+(z-A.z)*dz)/(L*L),0,1),d=Math.hypot(x-A.x-dx*u,z-A.z-dz*u);let w=hw;if(am)w*=1+0.16*cvaN2(u*L*0.4+A.x,B.z);
      let q=cvaCl((u-t0)/(t1-t0),0,1);if(t.salto)q=q<0.5?0:1;return [w-d,cvaLerp(A.y,B.y,q),t.h,t.bov?hw:(nat?hw:-1),t.salto?6:1];});}
  for(let k=0;k<N;k++){if(W[k]>0){F[k]/=W[k];if(HW[k]>0)HM[k]/=HW[k];}else{F[k]=NaN;}}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const k=j*nx+i;if(F[k]!==F[k]){C[k]=NaN;continue;}const x=x0+i*c,z=z0+j*c,s=Math.max(0,S[k]),w=WD[k];
    if(nat)F[k]+=fbm(x*0.35+sd,z*0.35)*0.34-0.15;
    let p=1;if(w>0){const u=Math.min(1,s/Math.max(0.8,Math.min(w,nat?3.2:9)));p=nat?0.5+0.5*Math.sqrt(1-(1-u)*(1-u)):0.62+0.38*Math.sqrt(1-(1-u)*(1-u));}
    let h=HM[k]*p;if(nat)h+=cvaN2(x*0.5+9,z*0.5+sd)*Math.min(1.4,HM[k]*0.12);C[k]=F[k]+Math.max(h,nat?1.15+Math.min(1,s)*0.95:1.9);}
  return G;}
function cvaBil(G,A,x,z){const u=(x-G.x0)/G.c,v=(z-G.z0)/G.c,i=Math.floor(u),j=Math.floor(v);if(i<0||j<0||i>=G.nx-1||j>=G.nz-1)return NaN;const a=u-i,b=v-j,k=j*G.nx+i,n=G.nx,p=[A[k],A[k+1],A[k+n],A[k+n+1]],w=[(1-a)*(1-b),a*(1-b),(1-a)*b,a*b];
  let s=0,t=0;for(let q=0;q<4;q++)if(p[q]===p[q]){s+=p[q]*w[q];t+=w[q];}return t>0?s/t:NaN;}
const cvaS=(G,x,z)=>{const s=cvaBil(G,G.S,x,z);return s===s?s:-9;};
// ---------- la malla: suelo, techo y paredes, por trozos de 22 m
function cvaMalla(G,RC){const{c,x0,z0,nx,nz,S,F,C,D,nat}=G,CH=22,chs=new Map(),out=[];
  const cs=new THREE.Color(RC.s),cp=new THREE.Color(RC.p),ct=new THREE.Color(RC.t),hum=new THREE.Color(D.hum||'#5a6a48'),tmp=new THREE.Color();
  const ch=(x,z)=>{const k=Math.floor((x-x0)/CH)*1000+Math.floor((z-z0)/CH);let q=chs.get(k);if(!q){q={p:[],n:[],c:[],u:[],i:[],m:new Map()};chs.set(k,q);}return q;};
  const gr=(A,x,z)=>{const e=c,a=cvaBil(G,A,x+e,z),b=cvaBil(G,A,x-e,z),d=cvaBil(G,A,x,z+e),f=cvaBil(G,A,x,z-e);return [a===a&&b===b?(a-b)/(2*e):0,d===d&&f===f?(d-f)/(2*e):0];};
  const V=(q,key,x,y,z,nX,nY,nZ,col,k,u,v)=>{const old=key!==null?q.m.get(key):undefined;if(old!==undefined)return old;const i=q.p.length/3;q.p.push(x,y,z);q.n.push(nX,nY,nZ);q.c.push(col.r*k,col.g*k,col.b*k);q.u.push(u,v);if(key!==null)q.m.set(key,i);return i;};
  const mt=(x,z,base)=>{const n=fbm(x*0.28+31,z*0.28+7),h=D.hum===0?0:cvaCl((vnoise(x*0.09+70,z*0.09+11)-0.62)*2.4,0,0.5);tmp.copy(base).lerp(hum,nat?h:0);return 0.78+n*0.42;};
  const sue=(q,key,x,z)=>{const y=cvaBil(G,F,x,z),g=gr(F,x,z),l=1/Math.hypot(g[0],1,g[1]),s=Math.max(0,cvaS(G,x,z)),k=mt(x,z,cs)*(0.55+0.45*Math.min(1,s/0.9));return V(q,key,x,y,z,-g[0]*l,l,-g[1]*l,tmp,k,x/3.2,z/3.2);};
  const tec=(q,key,x,z)=>{const y=cvaBil(G,C,x,z),g=gr(C,x,z),l=1/Math.hypot(g[0],1,g[1]),s=Math.max(0,cvaS(G,x,z)),k=mt(x+50,z,ct)*(0.6+0.4*Math.min(1,s/0.9));return V(q,key,x,y,z,g[0]*l,-l,g[1]*l,tmp,k,x/3.2,z/3.2);};
  for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i,ks=[a,a+1,a+nx+1,a+nx],s=ks.map(k=>S[k]);let m=0;for(let q=0;q<4;q++)if(s[q]>0)m|=1<<q;if(!m)continue;
    const xs=[i,i+1,i+1,i].map(v=>x0+v*c),zs=[j,j,j+1,j+1].map(v=>z0+v*c),q=ch(xs[0],zs[0]),pol=[];
    for(let e=0;e<4;e++){const f=(e+1)%4;if(s[e]>0)pol.push([xs[e],zs[e],ks[e]*4,0]);if((s[e]>0)!==(s[f]>0)){const t=s[e]/(s[e]-s[f]),lo=Math.min(ks[e],ks[f]);pol.push([cvaLerp(xs[e],xs[f],t),cvaLerp(zs[e],zs[f],t),lo*4+(e%2?2:1),s[e]>0?1:2]);}}
    const fa=pol.map(p=>sue(q,p[2],p[0],p[1])),ta=pol.map(p=>tec(q,-p[2]-1,p[0],p[1]));
    const fan=(L,rev)=>{for(let w=1;w<L.length-1;w++)rev?q.i.push(L[0],L[w],L[w+1]):q.i.push(L[0],L[w+1],L[w]);};
    if(m===5||m===10){// dos esquinas opuestas: dos triángulos sueltos
      for(let e=0;e<pol.length;e++)if(!pol[e][3]){const b=(e+pol.length-1)%pol.length,d=(e+1)%pol.length;q.i.push(fa[b],fa[d],fa[e]);q.i.push(ta[b],ta[e],ta[d]);}}
    else{fan(fa,false);fan(ta,true);}
    // la pared: del punto donde se sale del hueco al punto donde se vuelve a entrar
    for(let e=0;e<pol.length;e++){if(pol[e][3]!==1)continue;let d=(e+1)%pol.length;if(m===5||m===10){d=(e+pol.length-2)%pol.length;}if(pol[d][3]!==2)continue;cvaPared(G,q,pol[e],pol[d],V,mt,cp,tmp);}}
  const mat=new THREE.MeshLambertMaterial({map:cvaTex(RC.tex),vertexColors:true});let tri=0;
  for(const q of chs.values()){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(q.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(q.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(q.c,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(q.u,2));g.setIndex(q.i);tri+=q.i.length/3;
    const M=new THREE.Mesh(g,mat);M.matrixAutoUpdate=false;out.push(M);}
  return {L:out,mat,tri};}
function cvaPared(G,q,p,r,V,mt,cp,tmp){const{F,C,D,nat}=G,rows=nat?4:2,P=[p,r],ix=[];
  for(const o of P){const x=o[0],z=o[1],e=G.c*0.8,gx=cvaS(G,x+e,z)-cvaS(G,x-e,z),gz=cvaS(G,x,z+e)-cvaS(G,x,z-e),l=Math.hypot(gx,gz)||1,nX=gx/l,nZ=gz/l,y0=cvaBil(G,F,x,z),y1=cvaBil(G,C,x,z),L=[];
    for(let w=0;w<=rows;w++){const t=w/rows,y=cvaLerp(y0,y1,t),b=nat?Math.sin(t*Math.PI)*(0.16+0.3*fbm(x*0.8+y,z*0.8+y*0.7)):0,sh=0.62+0.38*Math.min(1,t*2.2,(1-t)*3+0.3),k=mt(x+y,z-y,cp)*sh;
      const ny=nat?(0.5-t)*0.7:0,nl=1/Math.hypot(1,ny);L.push(V(q,o[2]*8+w+4e7*3,x-nX*b,y,z-nZ*b,nX*nl,ny*nl,nZ*nl,tmp,k,(Math.abs(nX)>Math.abs(nZ)?z:x)/3.2,y/3.2));}ix.push(L);}
  for(let w=0;w<rows;w++){const a=ix[0][w],b=ix[1][w],d=ix[0][w+1],e=ix[1][w+1];q.i.push(a,b,e,a,e,d);}}
// ---------- piezas fijas: todas en una malla de color por vértice
function cvaPz(){const B={p:[],n:[],c:[]},m=new THREE.Matrix4(),e=new THREE.Euler(),q=new THREE.Quaternion(),v=new THREE.Vector3(),nm=new THREE.Matrix3(),col=new THREE.Color(),par=new THREE.Matrix4();
  const A=(geo,hex,x,y,z,rx,ry,rz,sx,sy,sz)=>{const g=geo.index?geo.toNonIndexed():geo;e.set(rx||0,ry||0,rz||0);q.setFromEuler(e);m.compose(v.set(x,y,z),q,new THREE.Vector3(sx||1,sy||sx||1,sz||sx||1));m.premultiply(par);nm.getNormalMatrix(m);const P=g.attributes.position,N=g.attributes.normal;col.set(hex);
    for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(m);B.p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();B.n.push(v.x,v.y,v.z);B.c.push(col.r,col.g,col.b);}};
  const K=CVA_G||(CVA_G={box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(1,1,1,12),cone:new THREE.ConeGeometry(1,1,9),esf:new THREE.SphereGeometry(1,12,8),roc:new THREE.DodecahedronGeometry(1,0),tor:new THREE.TorusGeometry(1,0.16,6,18),oct:new THREE.OctahedronGeometry(1,0)});
  return {B,par,box:(w,h,d,c,x,y,z,ry,rx,rz)=>A(K.box,c,x,y+h/2,z,rx,ry,rz,w,h,d),cyl:(r,h,c,x,y,z,r2,rx,rz)=>A(r2!==undefined?new THREE.CylinderGeometry(r2,r,h,12):K.cyl,c,x,y+h/2,z,rx,0,rz,r2!==undefined?1:r,r2!==undefined?1:h,r2!==undefined?1:r),
    cone:(r,h,c,x,y,z,inv)=>A(K.cone,c,x,y+(inv?-h/2:h/2),z,inv?Math.PI:0,x*3,0,r,h,r),esf:(r,c,x,y,z,sy,sx,sz)=>A(K.esf,c,x,y,z,0,0,0,r*(sx||1),r*(sy||1),r*(sz||1)),roc:(r,c,x,y,z,sy)=>A(K.roc,c,x,y,z,x*2,z*3,x+z,r,r*(sy||0.8),r),tor:(r,c,x,y,z,rx,ry)=>A(K.tor,c,x,y,z,rx,ry,0,r),oct:(r,c,x,y,z,sy)=>A(K.oct,c,x,y,z,0,0,0,r,r*(sy||1),r),
    malla(){if(!B.p.length)return null;const g=new THREE.BufferGeometry();for(const[k,a]of[['position','p'],['normal','n'],['color','c']])g.setAttribute(k,new THREE.Float32BufferAttribute(B[a],3));return new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true}));}};}
let CVA_G=null;
// cada pieza: (B, x,y,z, escala, color, H = alto del techo aquí) → radio que estorba al andar
const CVA_PZ={
 estalag:(B,x,y,z,s,c)=>{B.cone(0.34*s,1.5*s,c||'#a89a80',x,y-0.05,z);B.cone(0.2*s,0.7*s,c||'#b3a58a',x+0.36*s,y-0.05,z+0.12*s);return 0.3*s;},
 estalac:(B,x,y,z,s,c,H)=>{B.cone(0.26*s,1.5*s,c||'#a3957c',x,y+H+0.1,z,1);B.cone(0.15*s,0.9*s,c||'#b0a288',x+0.3*s,y+H+0.1,z-0.2*s,1);return 0;},
 colu:(B,x,y,z,s,c,H)=>{const k=c||'#ac9e84';B.cone(0.62*s,H*0.62,k,x,y-0.05,z);B.cone(0.55*s,H*0.62,k,x,y+H+0.05,z,1);B.cyl(0.24*s,H,k,x,y,z);return 0.45*s;},
 cortina:(B,x,y,z,s,c,H)=>{for(let i=-3;i<=3;i++)B.cone(0.16*s,(1.1+0.5*Math.sin(i*2))*s,c||'#b5a78c',x+i*0.26*s,y+H+0.08,z+Math.sin(i)*0.1,1);return 0;},
 derrumbe:(B,x,y,z,s,c)=>{for(let i=0;i<8;i++)B.roc((0.25+((i*37)%10)/16)*s,c||'#8a7c68',x+Math.cos(i*2.4)*0.25*i*s*0.5,y+0.12*s,z+Math.sin(i*2.4)*0.25*i*s*0.5,0.7);return 0.9*s;},
 roca:(B,x,y,z,s,c)=>{B.roc(0.8*s,c||'#8a7c68',x,y+0.3*s,z,0.8);return 0.7*s;},
 altar:(B,x,y,z,s,c)=>{const k=c||'#b8aa8e';B.box(1.1*s,0.14*s,0.8*s,k,x,y,z);B.box(0.95*s,0.75*s,0.65*s,k,x,y+0.14*s,z);B.box(1.15*s,0.14*s,0.85*s,k,x,y+0.89*s,z);return 0.65*s;},
 mesa:(B,x,y,z,s,c)=>{const k=c||'#a8977a';for(const i of[-1,1])B.box(0.16*s,0.7*s,0.5*s,k,x+i*0.45*s,y,z);B.box(1.3*s,0.12*s,0.7*s,k,x,y+0.7*s,z);return 0.6*s;},
 estela:(B,x,y,z,s,c)=>{const k=c||'#cabfa6';B.box(0.8*s,0.18*s,0.4*s,k,x,y,z);B.box(0.66*s,1.25*s,0.16*s,k,x,y+0.18*s,z);B.box(0.76*s,0.14*s,0.22*s,k,x,y+1.43*s,z);for(let i=0;i<5;i++)B.box(0.5*s,0.025*s,0.02*s,'#7a6c56',x,y+(0.5+i*0.17)*s,z+0.085*s);return 0.4*s;},
 relieve:(B,x,y,z,s,c)=>{const k=c||'#cfc4aa';B.box(1.3*s,0.95*s,0.12*s,k,x,y+0.75*s,z);for(let i=-1;i<=2;i++){B.box(0.16*s,0.5*s,0.06*s,'#b5a888',x+(i*0.28-0.14)*s,y+0.86*s,z+0.07*s);B.esf(0.075*s,'#b5a888',x+(i*0.28-0.14)*s,y+1.44*s,z+0.08*s);}return 0.35*s;},
 estatua:(B,x,y,z,s,c)=>{const k=c||'#d2c8b2';B.box(0.7*s,0.5*s,0.6*s,'#a89c84',x,y,z);B.cyl(0.26*s,1.05*s,k,x,y+0.5*s,z,0.17*s);B.esf(0.24*s,k,x,y+1.62*s,z,0.85,1,0.7);B.cyl(0.07*s,0.14*s,k,x,y+1.76*s,z);B.esf(0.13*s,k,x,y+2*s,z,1.15);for(const i of[-1,1])B.cyl(0.06*s,0.62*s,k,x+i*0.27*s,y+1.05*s,z);return 0.42*s;},
 estatuilla:(B,x,y,z,s,c)=>{const k=c||'#b06a3c';B.cyl(0.07*s,0.2*s,k,x,y,z,0.04*s);B.esf(0.045*s,k,x,y+0.25*s,z);return 0;},
 exvotos:(B,x,y,z,s,c)=>{for(let i=0;i<7;i++){const a=i*0.9,r=0.15+0.1*(i%3),k=c||['#b06a3c','#c08a5a','#8a5a3a'][i%3];B.cyl(0.055*s,0.17*s,k,x+Math.cos(a)*r*s,y,z+Math.sin(a)*r*s,0.03*s);B.esf(0.04*s,k,x+Math.cos(a)*r*s,y+0.21*s,z+Math.sin(a)*r*s);}return 0;},
 anfora:(B,x,y,z,s,c)=>{const k=c||'#b57a4a';B.cone(0.19*s,0.35*s,k,x,y+0.34*s,z,1);B.esf(0.2*s,k,x,y+0.46*s,z,1.35);B.cyl(0.07*s,0.24*s,k,x,y+0.68*s,z);B.cyl(0.11*s,0.05*s,k,x,y+0.9*s,z);for(const i of[-1,1])B.box(0.03*s,0.2*s,0.03*s,k,x+i*0.14*s,y+0.68*s,z);return 0.22*s;},
 pithos:(B,x,y,z,s,c)=>{const k=c||'#a8693e';B.cyl(0.25*s,0.5*s,k,x,y,z,0.46*s);B.cyl(0.46*s,0.45*s,k,x,y+0.5*s,z,0.3*s);B.cyl(0.34*s,0.1*s,k,x,y+0.95*s,z);B.tor(0.45*s,k,x,y+0.52*s,z,Math.PI/2);return 0.5*s;},
 crater:(B,x,y,z,s,c)=>{const k=c||'#7a4a2c';B.cyl(0.12*s,0.12*s,k,x,y,z,0.07*s);B.cyl(0.08*s,0.34*s,k,x,y+0.12*s,z,0.32*s);B.cyl(0.34*s,0.05*s,k,x,y+0.46*s,z);return 0.3*s;},
 cuenco:(B,x,y,z,s,c)=>{B.cyl(0.07*s,0.1*s,c||'#a06038',x,y,z,0.17*s);return 0;},
 tripode:(B,x,y,z,s,c)=>{const k=c||'#a07c3a';for(let i=0;i<3;i++){const a=i*2.094;B.cyl(0.025*s,0.9*s,k,x+Math.cos(a)*0.28*s,y,z+Math.sin(a)*0.28*s);}B.cyl(0.18*s,0.24*s,k,x,y+0.72*s,z,0.34*s);B.tor(0.33*s,k,x,y+0.97*s,z,Math.PI/2);for(const i of[-1,1])B.tor(0.11*s,k,x+i*0.3*s,y+1.1*s,z,0);return 0.38*s;},
 labrys:(B,x,y,z,s,c)=>{const k=c||'#c9a64a';B.cyl(0.02*s,0.55*s,'#6a4a2a',x,y,z);B.cone(0.17*s,0.26*s,k,x-0.13*s,y+0.42*s,z);for(const i of[-1,1])B.box(0.2*s,0.26*s,0.02*s,k,x+i*0.12*s,y+0.3*s,z,0,0,i*0.12);return 0;},
 escudo:(B,x,y,z,s,c)=>{B.cyl(0.42*s,0.05*s,c||'#b08a3e',x,y+0.42*s,z,0.42*s,Math.PI/2-0.25);B.esf(0.09*s,'#d8b45a',x,y+0.46*s,z+0.06*s);return 0;},
 mesita:(B,x,y,z,s,c)=>{B.cyl(0.3*s,0.05*s,c||'#8a6238',x,y+0.5*s,z);for(let i=0;i<3;i++)B.cyl(0.03*s,0.5*s,'#6a4a2a',x+Math.cos(i*2.1)*0.2*s,y,z+Math.sin(i*2.1)*0.2*s);return 0.3*s;},
 lecho:(B,x,y,z,s,c)=>{B.box(1.9*s,0.45*s,0.8*s,c||'#8c7a5e',x,y,z);B.box(1.8*s,0.1*s,0.74*s,'#b0a07c',x,y+0.45*s,z);B.box(0.3*s,0.16*s,0.6*s,'#c8b890',x-0.75*s,y+0.55*s,z);return 0.9*s;},
 hojas:(B,x,y,z,s,c)=>{for(let i=0;i<9;i++)B.esf(0.34*s,c||['#8a7a3c','#7a6a34','#98864a'][i%3],x+Math.cos(i*2.1)*0.16*i*s*0.5,y+0.05,z+Math.sin(i*2.1)*0.16*i*s*0.5,0.28);return 0;},
 hogar:(B,x,y,z,s,c)=>{for(let i=0;i<9;i++)B.roc(0.14*s,'#6a6258',x+Math.cos(i*0.698)*0.5*s,y+0.06,z+Math.sin(i*0.698)*0.5*s);B.cyl(0.4*s,0.05,'#2a2420',x,y,z);for(let i=0;i<3;i++)B.cyl(0.05*s,0.7*s,'#4a3220',x,y+0.05,z,undefined,Math.PI/2,i*1.05);return 0.5*s;},
 viga:(B,x,y,z,s,c,H)=>{const k=c||'#6a4c30',h=Math.min(H,2.6*s);for(const i of[-1,1])B.cyl(0.1,h,k,x+i*0.95*s,y,z);B.cyl(0.11,2.2*s,k,x,y+h-1.1*s-0.1,z,undefined,0,Math.PI/2);return 0;},
 escala:(B,x,y,z,s,c,H)=>{const k=c||'#7a5a36';for(const i of[-1,1])B.cyl(0.05,H+0.4,k,x+i*0.28,y,z);for(let i=0;i<H*2.6;i++)B.cyl(0.03,0.6,k,x,y+0.3+i*0.38-0.3,z,undefined,0,Math.PI/2);return 0.35;},
 cesto:(B,x,y,z,s,c)=>{B.cyl(0.2*s,0.3*s,c||'#a5824c',x,y,z,0.27*s);B.esf(0.24*s,'#8a8078',x,y+0.28*s,z,0.5);return 0.28*s;},
 caja:(B,x,y,z,s,c)=>{B.box(0.9*s,0.5*s,0.55*s,c||'#8a6238',x,y,z,0.2);B.box(0.94*s,0.08*s,0.6*s,'#6a4826',x,y+0.5*s,z,0.2);return 0.55*s;},
 sarcofago:(B,x,y,z,s,c)=>{const k=c||'#b8a888';B.box(1.2*s,0.95*s,2.5*s,k,x,y,z);B.box(1.3*s,0.3*s,2.6*s,k,x,y+0.95*s,z);B.box(0.9*s,0.16*s,2.4*s,k,x,y+1.25*s,z);return 1.2*s;},
 nicho:(B,x,y,z,s,c)=>{B.box(1.0*s,0.8*s,0.1,c||'#2c241c',x,y+0.9*s,z);B.box(1.2*s,0.1,0.3,'#a89878',x,y+0.82*s,z);return 0;},
 pilar:(B,x,y,z,s,c,H)=>{B.box(1*s,H+0.3,1*s,c||'#c2b494',x,y-0.1,z);return 0.72*s;},
 barca:(B,x,y,z,s,c)=>{const k=c||'#7a5632';B.box(0.9*s,0.35*s,2.6*s,k,x,y,z);B.cone(0.45*s,0.9*s,k,x,y,z-1.5*s);B.cone(0.45*s,0.9*s,k,x,y,z+1.5*s);B.box(0.7*s,0.1,0.25,'#9a7444',x,y+0.34*s,z);return 1*s;},
 telar:(B,x,y,z,s,c)=>{const k=c||'#b8aa90';for(const i of[-1,1])B.box(0.14*s,1.9*s,0.16*s,k,x+i*0.7*s,y,z);B.box(1.6*s,0.14*s,0.18*s,k,x,y+1.85*s,z);for(let i=0;i<9;i++)B.box(0.03*s,1.5*s,0.03*s,'#8a6ab0',x+(i-4)*0.14*s,y+0.35*s,z);return 0.8*s;},
 colmena:(B,x,y,z,s,c)=>{for(let i=0;i<4;i++)B.cyl((0.34-i*0.07)*s,0.16*s,c||'#c09a4a',x,y+i*0.15*s,z,(0.3-i*0.07)*s);return 0.35*s;},
 red:(B,x,y,z,s,c)=>{B.esf(0.55*s,c||'#8a8468',x,y+0.05,z,0.35);for(let i=0;i<5;i++)B.esf(0.07*s,'#c8a070',x+Math.cos(i*1.3)*0.5*s,y+0.12,z+Math.sin(i*1.3)*0.5*s);return 0.3;},
 rueda:(B,x,y,z,s,c)=>{B.tor(0.6*s,c||'#7a5632',x,y+0.68*s,z,0,0);for(let i=0;i<4;i++)B.box(0.05*s,1.15*s,0.05*s,c||'#7a5632',x,y+0.1*s,z,0,0,i*0.785);return 0.4*s;},
 mineral:(B,x,y,z,s,c)=>{for(let i=0;i<6;i++)B.oct((0.12+0.05*(i%3))*s,c||'#8a93a0',x+Math.cos(i*1.9)*0.28*s,y+0.1,z+Math.sin(i*1.9)*0.28*s,1.2);return 0.3*s;},
 huesos:(B,x,y,z,s,c)=>{for(let i=0;i<5;i++)B.cyl(0.03*s,0.45*s,c||'#d8ceb4',x+Math.cos(i*1.7)*0.2*s,y-0.15*s,z+Math.sin(i*1.7)*0.25*s,undefined,Math.PI/2,i*0.8);return 0;},
 flores:(B,x,y,z,s,c)=>{for(let i=0;i<9;i++)B.esf(0.05*s,c||['#d8b0c8','#e8d8a0','#c86a6a'][i%3],x+Math.cos(i*1.1)*0.08*i*s*0.4,y+0.06,z+Math.sin(i*1.1)*0.08*i*s*0.4);return 0;},
 disco:(B,x,y,z,s,c)=>{B.cyl(1.35*s,0.06,c||'#8a7030',x,y,z);B.cyl(1.1*s,0.08,'#c9a64a',x,y,z);B.cyl(0.9*s,0.1,c||'#6a5426',x,y,z);return 0;},
 lucerna:(B,x,y,z,s,c)=>{B.cyl(0.16*s,0.55*s,'#8a7c68',x,y,z);B.esf(0.11*s,c||'#b06a3c',x,y+0.6*s,z,0.5,1,1.3);return 0.2;},
 tinaja:(B,x,y,z,s,c)=>{B.cyl(0.14*s,0.5*s,'#8a7c68',x+0.35*s,y,z);B.esf(0.11*s,'#b06a3c',x+0.35*s,y+0.55*s,z,0.5,1,1.3);B.cyl(0.14*s,0.35*s,c||'#a8693e',x-0.15*s,y,z,0.25*s);B.cyl(0.25*s,0.25*s,c||'#a8693e',x-0.15*s,y+0.35*s,z,0.13*s);return 0.4;},
 telaraña:(B,x,y,z,s)=>{for(let i=0;i<5;i++)B.box(0.01,1.4*s,0.01,'#c8c8c0',x,y+1,z,0,0,i*0.6);return 0;},
 nada:()=>0};
// ---------- pinturas y relieves pintados: un lienzo por panel (pocos)
function cvaPanel(C,o){const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');try{(CVA_PI[o.pi]||CVA_PI.bandas)(x,512,256,o);}catch(e){cvaErr('panel',e);}const t=new THREE.CanvasTexture(c);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(o.w||2.6,o.h||1.5),new THREE.MeshLambertMaterial({map:t,transparent:true,side:THREE.DoubleSide,alphaTest:0.05}));m.position.set(o.x,o.y,o.z);m.rotation.y=o.a||0;C.g.add(m);C.tx.push(t);return m;}
const CVA_PI={bandas(x,w,h,o){x.fillStyle=o.c||'#e8d8b0';x.fillRect(0,0,w,h);for(let i=0;i<4;i++){x.fillStyle=['#a8392b','#c9a24a','#3a6a6a','#2a2018'][i];x.fillRect(0,8+i*7,w,5);x.fillRect(0,h-13-i*7,w,5);}},
 // figuras sencillas en fila: o.f = lista de colores (hombres rojizos, mujeres claras)
 figuras(x,w,h,o){if(o.c!==0){x.fillStyle=o.c||'#e6d6ac';x.fillRect(0,0,w,h);}const F=o.f||['#9a4a2a','#d8b088','#9a4a2a'],n=F.length;x.strokeStyle='#3a2a1a';x.fillStyle='#a8392b';x.fillRect(0,h-16,w,6);x.fillRect(0,10,w,6);
   F.forEach((c,i)=>{const X=w*(i+0.5)/n,H=h*0.62,y=h-20;x.fillStyle=o.v&&o.v[i]||'#f0e8d0';x.beginPath();x.moveTo(X-H*0.1,y-H*0.62);x.lineTo(X+H*0.12,y-H*0.62);x.lineTo(X+H*0.17,y-H*0.08);x.lineTo(X-H*0.15,y-H*0.08);x.fill();x.fillStyle=c;x.beginPath();x.arc(X+H*0.03,y-H*0.78,H*0.1,0,7);x.fill();x.fillRect(X-H*0.02,y-H*0.7,H*0.07,H*0.1);x.lineWidth=H*0.06;x.strokeStyle=c;
     x.beginPath();x.moveTo(X+H*0.1,y-H*0.58);x.lineTo(X+H*0.26,y-H*(0.42+0.2*(i%2)));x.stroke();x.beginPath();x.moveTo(X-H*0.06,y-H*0.08);x.lineTo(X-H*0.06,y);x.moveTo(X+H*0.1,y-H*0.08);x.lineTo(X+H*0.1,y);x.stroke();x.fillStyle='#2a1e14';x.beginPath();x.arc(X+H*0.01,y-H*0.84,H*0.085,3,6.4);x.fill();});},
 letras(x,w,h,o){x.fillStyle=o.c||'rgba(0,0,0,0)';if(o.c)x.fillRect(0,0,w,h);x.fillStyle=o.tinta||'#3a2c1c';x.textAlign='center';const L=(o.t||'').split('/');const s=Math.min(h/(L.length+0.6),58);x.font='600 '+s*0.72+'px Georgia, serif';L.forEach((l,i)=>x.fillText(l,w/2,s*(i+0.95)+(h-s*L.length)/2-8,w-24));}};
// ---------- montar una cueva
function cvaBase(){const I=ISLANDS[0];return{X:I.x,Y:2400,Z:I.z+11000};}
function cvaMonta(id){const D=CVA.L[id],t0=performance.now();cvaLibera();const P=cvaPlanta(D),G=cvaCampo(D,P),B0=cvaBase(),RC=CVA_ROCA[D.est]||CVA_ROCA.caliza;
  const C={D,P,G,X:B0.X,Y:B0.Y,Z:B0.Z,g:new THREE.Group(),sol:[],egx:[],ppl:[],tx:[],an:[],lu:[],sph:null,ob:[],pu:[],ag:[],n:0,t:0,egx0:EGX_OBJS.length};
  C.g.position.set(C.X,C.Y,C.Z);C.g.userData.noMerge=1;C.g.userData.umKeep=1;C.g.userData.cva=1;scene.add(C.g);CVA.C=C;CVA.D=D;
  const M=cvaMalla(G,RC);C.tri=M.tri;for(const m of M.L)C.g.add(m);C.mat=M.mat;
  const pz=cvaPz(),k=CVA_ROCA[D.est]&&RC.tex!=='roca';
  // adorno natural repartido por semilla: estalactitas, estalagmitas, cantos y charcos pegados a las paredes
  const r=mulberry32(Math.round((D.semilla||3)*100)+D.id.length*7),den=D.den===undefined?1:D.den;C.ag=[];
  if(!k&&den>0){let n=0;const paso=3.2/Math.sqrt(den);for(let z=G.z0;z<G.z0+G.nz*G.c&&n<520;z+=paso)for(let x=G.x0;x<G.x0+G.nx*G.c;x+=paso){const a=x+(r()-0.5)*paso,b=z+(r()-0.5)*paso,s=cvaS(G,a,b);if(s<0.25)continue;const y=cvaBil(G,G.F,a,b),H=cvaBil(G,G.C,a,b)-y,q=r();if(Math.hypot(a,b)<3.4)continue;n++;
      if(q<0.34&&H>2.7)CVA_PZ.estalac(pz,a,y,b,0.5+r()*Math.min(1.5,H*0.18),RC.t,H);else if(q<0.52&&s<1.1){const R=CVA_PZ.estalag(pz,a,y,b,0.35+r()*0.7,RC.p);if(s>0.7)C.sol.push([a,b,R*0.8]);}
      else if(q<0.6&&H>4&&s>1&&s<2.4){CVA_PZ.colu(pz,a,y,b,0.7+r()*0.6,RC.p,H);C.sol.push([a,b,0.4]);}else if(q<0.78)pz.roc(0.08+r()*0.2,RC.p,a,y+0.04,b);else if(q<0.84&&D.seco!==1&&s>0.9)C.ag.push([a,b,0.5+r()*0.8,y]);}}
  for(const p of D.P||[])cvaPon1(C,pz,p);
  cvaLuces(C,pz);cvaObjetos(C,pz);cvaPuertas(C,pz);cvaBichos(C);
  const pm=pz.malla();if(pm){pm.matrixAutoUpdate=false;C.g.add(pm);C.pm=pm;}
  // agua: charcos y lagos (de un solo material)
  const AG=D.A||[];const wm=new THREE.MeshPhongMaterial({color:D.agua||'#1f4a50',shininess:90,specular:new THREE.Color('#9fc0c0'),transparent:true,opacity:0.82});C.wm=wm;
  for(const a of C.ag){const m=new THREE.Mesh(new THREE.CircleGeometry(a[2],14),wm);m.rotation.x=-Math.PI/2;m.position.set(a[0],a[3]+0.05,a[1]);C.g.add(m);}
  for(const a of AG){const n=cvaNodo(P,a[0]);if(!n)continue;const m=new THREE.Mesh(new THREE.PlaneGeometry(a[3]||n.rx*2.4,a[4]||n.rz*2.4),wm);m.rotation.x=-Math.PI/2;m.position.set(n.x+(a[1]||0),n.y+(a[5]===undefined?0.35:a[5]),n.z+(a[2]||0));C.g.add(m);}
  // la salida: la luz del día en la boca
  const b=P.N.boca,sa=D.sal===undefined?0:D.sal,ex=b.x+Math.sin(sa)*(b.rect?b.rz:Math.min(b.rx,b.rz))*0.62,ez=b.z+Math.cos(sa)*(b.rect?b.rz:Math.min(b.rx,b.rz))*0.62;
  const R={cva:1,g:C.g,X:C.X,Y:C.Y,Z:C.Z,exit:{x:C.X+ex,z:C.Z+ez,a:sa+Math.PI},spawn:[b.x-Math.sin(sa)*Math.min(1.2,b.rz*0.4),b.z-Math.cos(sa)*Math.min(1.2,b.rz*0.4),sa+Math.PI]};C.R=R;
  const eg=new THREE.Group();eg.position.set(ex,cvaBil(G,G.F,ex,ez),ez);eg.rotation.y=sa+Math.PI;C.g.add(eg);const Au=int2Aura(eg,2.2,2.6,false);R.exitA=Au;R.exitG=eg;
  const lu=new THREE.PointLight('#dfe8f0',0.6,16,1.3);lu.position.set(ex,eg.position.y+2,ez);C.g.add(lu);
  cvaObj(C,ex-Math.sin(sa)*0.7,ez-Math.cos(sa)*0.7,()=>int2Leave(),'Salir de la cueva','',2.2);
  // la lámpara de quien entra
  C.lamp=new THREE.PointLight('#ffc98a',1.5,15,1.15);C.g.add(C.lamp);
  // plano: casillas vistas
  C.mc=1.1;C.mx=Math.ceil(G.nx*G.c/C.mc);C.mz=Math.ceil(G.nz*G.c/C.mc);C.seen=new Uint8Array(C.mx*C.mz);C.hue=new Uint8Array(C.mx*C.mz);C.tot=0;for(let j=0;j<C.mz;j++)for(let i=0;i<C.mx;i++)if(cvaS(G,G.x0+(i+0.5)*C.mc,G.z0+(j+0.5)*C.mc)>-0.1){C.hue[j*C.mx+i]=1;C.tot++;}
  C.hilo=[];{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(3*1600),3));g.setDrawRange(0,0);const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:'#e0b85a',transparent:true,opacity:0.8}));l.frustumCulled=false;C.g.add(l);C.hg=l;}
  CVA.stats={id,ms:Math.round(performance.now()-t0),tri:M.tri,trozos:M.L.length,rejilla:G.nx+'x'+G.nz,salas:Object.keys(P.N).length,galerias:P.T.length};
  return R;}
// dónde cae una pieza o un objeto: nodo + desplazamiento (o pegado a la pared con 'n','s','e','o')
function cvaSitio(C,at,d){const n=cvaNodo(C.P,at);if(!n){cvaErr('sitio',at+' en '+C.D.id);return null;}let x=n.x,z=n.z,a=0;
  if(typeof d==='string'){const v={n:[0,-1],s:[0,1],e:[1,0],o:[-1,0]}[d[0]],q=d.slice(1).split(',').map(Number),l=q[0]||0,m=q[1]||0.55;x+=v[1]?l:0;z+=v[0]?l:0;let k=0;while(k<40&&cvaS(C.G,x+v[0]*0.25,z+v[1]*0.25)>m){x+=v[0]*0.25;z+=v[1]*0.25;k++;}a=Math.atan2(-v[0],-v[1]);}
  else if(d){x+=d[0]||0;z+=d[1]||0;a=d[2]||0;for(let k=0;k<30&&cvaS(C.G,x,z)<0.3;k++){x+=(n.x-x)*0.12;z+=(n.z-z)*0.12;}}
  const y=cvaBil(C.G,C.G.F,x,z);return{x,z,a,y,H:cvaBil(C.G,C.G.C,x,z)-y};}
// pieza suelta: ['estalag','sala',[dx,dz,giro]|'n2',escala,color]
function cvaPon1(C,pz,p){const q=cvaSitio(C,p[1],p[2]);if(!q)return;const f=CVA_PZ[p[0]];if(!f){cvaErr('pieza',p[0]);return;}
  pz.par.makeRotationY(q.a).setPosition(q.x,0,q.z);const r=f(pz,0,q.y,0,p[3]||1,p[4],q.H);pz.par.identity();if(r>0.15)C.sol.push([q.x,q.z,r]);return q;}
// ---------- luces: lucernas encendidas (D.L) y tinajas de aceite (D.ac), donde se rellena la lámpara
function cvaLlama(C,x,y,z,s,col){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:TORCH_TEX,color:col||'#ffb24a',transparent:true,opacity:0.85,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));sp.scale.set(0.5*(s||1),0.75*(s||1),1);sp.position.set(x,y,z);C.g.add(sp);C.an.push(t=>{const f=1+Math.sin(t*11+x*3)*0.1+Math.sin(t*19+z)*0.06;sp.scale.set(0.5*(s||1)*f,0.75*(s||1)*f,1);});return sp;}
function cvaLuces(C,pz){const D=C.D;const luz=(q,col,d,i)=>{const l=new THREE.PointLight(col||'#ffb060',(i||1.1)*0.5,d||9,1.3);   // (v596) a la mitad: se ajustaron cuando ninguna lámpara alumbraba (ver 380)
  l.position.set(q.x,q.y+1,q.z);C.g.add(l);C.lu.push(l);};
  for(const a of D.ac||[]){const q=cvaPon1(C,pz,['tinaja',a[0]||a,Array.isArray(a)?a[1]:'e']);if(!q)continue;const c=Math.cos(q.a),s=Math.sin(q.a);cvaLlama(C,q.x+0.35*c,q.y+0.74,q.z-0.35*s);luz(q);
    cvaObj(C,q.x,q.z,()=>{CVA.oil=1;try{gfNoise(AUD.ctx.currentTime,'bandpass',900,2,0.05,0.05,0.5);}catch(e){}toast('<span class="label">Aceite</span><br>Llenas la lámpara y despabilas la mecha. Vuelves a ver bien.');cvaHud();},'Llenar la lámpara','una tinaja de aceite',2);}
  for(const a of D.L||[]){const q=cvaPon1(C,pz,['lucerna',a[0],a[1]]);if(!q)continue;cvaLlama(C,q.x,q.y+0.78,q.z,a[3]||1,a[2]);luz(q,a[2],a[4]);}
  for(const a of D.rayo||[]){// un rayo de luz que entra por el techo: [nodo,[dx,dz],radio,color]
    const q=cvaSitio(C,a[0],a[1]);if(!q)continue;const R=a[2]||1.2,m=new THREE.Mesh(new THREE.CylinderGeometry(R*0.7,R*1.25,q.H+0.5,16,1,true),new THREE.MeshBasicMaterial({color:a[3]||'#cfe0ee',transparent:true,opacity:0.13,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));m.position.set(q.x,q.y+q.H/2,q.z);C.g.add(m);
    const l=new THREE.PointLight(a[3]||'#cfe0ee',0.7,Math.max(14,q.H*2.2),1.1);l.position.set(q.x,q.y+Math.min(4,q.H*0.7),q.z);C.g.add(l);C.lu.push(l);}}
// ---------- objetos: cosas que mirar, coger u ofrecer. {g,at,d,p,s,c,n,su,t,x,f,da,pi}
function cvaObj(C,x,z,act,name,sub,r){const y=cvaBil(C.G,C.G.F,x,z),o=egxObj(C.X+x,C.Z+z,C.Y+(y===y?y:0),act,name,sub,r||2.4);C.egx.push(o);return o;}
function cvaObjetos(C,pz){const D=C.D,z=cvaz();(D.O||[]).forEach((o,i)=>{const k=D.id+':'+i;let q;
    if(o.per){q=cvaSitio(C,o.at,o.d);if(!q)return;const p=makePerson(Object.assign({noVary:true},o.per));p.position.set(C.X+q.x,C.Y+q.y,C.Z+q.z);p.rotation.y=o.a!==undefined?o.a:q.a;scene.add(p);p.userData.umKeep=1;if(o.pose)try{personPose(p,o.pose);}catch(e){}C.sol.push([q.x,q.z,0.4]);C.ppl.push(p);INT2.ppl.push(p);o._g=p;}
    else q=cvaPon1(C,pz,[o.p||'nada',o.at,o.d,o.s,o.c]);
    if(!q)return;if(o.pi)cvaPanel(C,Object.assign({x:q.x,y:q.y+(o.pi.y||1.5),z:q.z,a:q.a},o.pi));
    if(o.per&&o.a===undefined)C.an.push(()=>{const dx=player.x-o._g.position.x,dz=player.z-o._g.position.z;if(dx*dx+dz*dz<30)o._g.rotation.y+=wrapA(Math.atan2(dx,dz)-o._g.rotation.y)*0.06;});
    const br=new THREE.Sprite(new THREE.SpriteMaterial({map:TORCH_TEX,color:'#ffe6a8',transparent:true,opacity:0.5,blending:THREE.AdditiveBlending,depthWrite:false}));br.scale.set(0.5,0.5,1);const by=q.y+(o.per?2.15:o.pi?(o.pi.y||1.5)+0.95:(o.luz||1.1)*(o.s||1)+0.25);br.position.set(q.x,by,q.z);br.visible=!z.ob[k];C.g.add(br);C.an.push(t=>{br.position.y=by+Math.sin(t*2+i)*0.06;});
    const e=cvaObj(C,q.x,q.z,()=>cvaMira(C,o,k,br),o.n,o.su||'',o.r||2.4);C.ob.push({o,k,q,br,e});});C.n=C.ob.length;}
function cvaGl(){return MODE==='roma'?'S':MODE==='tebas'?'𓉔':'Σ';}
function cvaHallados(D){const z=cvaz();return(D.O||[]).filter((o,i)=>z.ob[D.id+':'+i]).length;}
function cvaMira(C,o,k,br){const z=cvaz(),nu=!z.ob[k],D=C.D;let pr='';
  if(nu){z.ob[k]=1;if(br)br.visible=false;try{qAdd(o.q||'so',1);}catch(e){}sfxCoin();
    if(o.da){for(const it in o.da){if(typeof tvDa==='function')tvDa(it,o.da[it]);else if(it==='obolo'){state.obols+=o.da[it];updateStats();}else if(typeof hbAddCnt==='function')hbAddCnt(it,o.da[it]);}pr='<p class="sub">Te llevas: '+o.daT+'.</p>';}
    save();}
  const op=[['Seguir',closeDialog]];if(o.q2){op.unshift([o.q2[0],()=>jmDlg(o.g||cvaGl(),o.n,o.t||'','<p>'+o.q2[1]+'</p>',[['Seguir',closeDialog]])]);}
  jmDlg(o.g||cvaGl(),o.n,o.t||D.n,(/^<p/.test(o.x)?o.x:'<p>'+o.x+'</p>')+pr+(o.f?'<p class="sub">'+o.f+'</p>':''),op);
  if(nu){cvaHud();if(cvaHallados(D)===(D.O||[]).length)setTimeout(()=>cvaFin(D),900);}}
function cvaFin(D){const z=cvaz();if(z.fin[D.id])return;z.fin[D.id]=1;if(typeof tvDa==='function'){tvDa('cobre',1);toast('<span class="label">Cueva completa</span><br>Lo has visto todo en «'+D.n+'». Un trozo de cobre, para el camino.');}else{state.obols+=6;updateStats();}try{qAdd('eu',2,'Has recorrido por completo «'+D.n+'».');}catch(e){}save();
  const n=Object.keys(z.fin).length,T=Object.values(CVA.L).length;try{rwDiscover(D.n+', al completo','cueva '+n+' de '+T);}catch(e){}
  if(n%4===0)toast('<span class="label">Buena mano con la mecha</span><br>Llevas '+n+' cuevas completas: la lámpara te dura más.');}
// ---------- puertas de piedra: galería cerrada hasta que se responde, se ofrece algo o se mueve una palanca
function cvaPuertas(C,pz){const D=C.D,z=cvaz();(D.G||[]).forEach((u,i)=>{const[a,b]=u.t.split('-'),A=C.P.N[a],B=C.P.N[b],k=D.id+':'+i;if(!A||!B){cvaErr('puerta',u.t);return;}
    const T=C.P.T.find(t=>(t.a===a&&t.b===b)||(t.a===b&&t.b===a)),L=Math.hypot(B.x-A.x,B.z-A.z),ra=Math.min(A.rx,A.rz),q=u.q||cvaCl((ra+0.9)/L,0.2,0.6),x=cvaLerp(A.x,B.x,q),z0=cvaLerp(A.z,B.z,q),an=Math.atan2(B.x-A.x,B.z-A.z),y=cvaBil(C.G,C.G.F,x,z0),H=cvaBil(C.G,C.G.C,x,z0)-y,w=(T?T.w:2)+0.8;
    if(z.pu[k])return;const m=new THREE.Mesh(new THREE.BoxGeometry(w,H+0.3,0.35),new THREE.MeshLambertMaterial({color:u.c||'#8f8069',map:cvaTex('labra')}));m.position.set(x,y+H/2,z0);m.rotation.y=an;C.g.add(m);
    const s=[x-Math.cos(an)*w/2,z0+Math.sin(an)*w/2,x+Math.cos(an)*w/2,z0-Math.sin(an)*w/2,0.3],P={m,s,k,ab:0};C.pu.push(P);
    const abre=()=>{z.pu[k]=1;save();P.ab=0.001;closeDialog();try{gfNoise(AUD.ctx.currentTime,'lowpass',160,1,0.3,0.1,1.6);}catch(e){}if(P.e)P.e.forEach(cvaObjFuera);toast('<span class="label">'+(u.n||'La losa')+'</span><br>'+(u.ab||'La piedra se hunde despacio en el suelo. El paso queda abierto.'));};
    const act=()=>{if(u.o){const L=[].concat(u.o),ok=L.every(j=>z.ob[D.id+':'+j]);jmDlg(u.g||'Θ',u.n||'La losa',u.ti||'Un paso cerrado','<p>'+u.x+'</p>'+(ok?'':'<p class="sub">'+(u.no||'Aún te falta algo. Sigue buscando por la cueva.')+'</p>'),ok?[[u.b||'Dejar la ofrenda',abre],['Ahora no',closeDialog]]:[['Volver',closeDialog]]);return;}
      const op=u.a.map((t,j)=>[t,()=>{if(j===(u.ok||0))abre();else{jmDlg(u.g||'Θ',u.n||'La losa',u.ti||'Un paso cerrado','<p>'+(u.ko||'La piedra no se mueve.')+'</p><p class="sub">'+(u.pi||'La respuesta está en la cueva: busca y vuelve a leer.')+'</p>',[['Volver',closeDialog]]);}}]);op.push(['Ahora no',closeDialog]);
      jmDlg(u.g||'Θ',u.n||'La losa',u.ti||'Un paso cerrado','<p>'+u.x+'</p>',op);};
    const nx=Math.sin(an),nz=Math.cos(an);P.e=[cvaObj(C,x-nx*0.6,z0-nz*0.6,act,u.n||'Una losa cierra el paso',u.su||'',2.2)];if(u.dos)P.e.push(cvaObj(C,x+nx*0.6,z0+nz*0.6,act,u.n||'Una losa cierra el paso',u.su||'',2.2));});}
function cvaObjFuera(o){const i=EGX_OBJS.indexOf(o);if(i>=0)EGX_OBJS.splice(i,1);if(o.lb){if(o.lb.parent)o.lb.parent.remove(o.lb);try{o.lb.material.map&&o.lb.material.map.dispose();o.lb.material.dispose();}catch(e){}}if(typeof focus!=='undefined'&&focus===o)focus=null;}
// ---------- criaturas: se mueven, no hacen daño, y cada una trae la cita del autor que la nombra
function cvaBichos(C){const D=C.D,z=cvaz();(D.B||[]).forEach((b,i)=>{const q=cvaSitio(C,b.at,b.d);if(!q)return;const n=b.num||1;
    if(b.k==='murci'){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0.12,0,0,-0.12,0.34,0.05,-0.02, 0,0,0.12,-0.34,0.05,-0.02,0,0,-0.12],3));g.computeVertexNormals();const N=n>1?n:14,M=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({color:'#2a221e',side:THREE.DoubleSide}),N);M.frustumCulled=false;C.g.add(M);const m4=new THREE.Matrix4(),e=new THREE.Euler(),qq=new THREE.Quaternion(),p=new THREE.Vector3(),s=new THREE.Vector3();
      C.an.push(t=>{const d=Math.hypot(player.x-C.X-q.x,player.z-C.Z-q.z);M.visible=d<34;if(!M.visible)return;for(let j=0;j<N;j++){const w=t*(0.8+j*0.05)+j*2.1,r=0.8+(j%5)*0.45;p.set(q.x+Math.cos(w)*r,q.y+q.H*0.72+Math.sin(w*1.7+j)*0.35,q.z+Math.sin(w*0.9)*r);e.set(0,-w,Math.sin(w)*0.3);qq.setFromEuler(e);const f=0.45+0.75*Math.abs(Math.sin(t*13+j*1.3));s.set(f,1,1);M.setMatrixAt(j,m4.compose(p,qq,s));}M.instanceMatrix.needsUpdate=true;});}
    else if(b.k==='serpiente'){const N=16,M=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),lam(b.c||'#5a6a3a'),N);M.frustumCulled=false;C.g.add(M);const m4=new THREE.Matrix4(),sz=b.s||1;
      C.an.push(t=>{if(Math.hypot(player.x-C.X-q.x,player.z-C.Z-q.z)>30)return;for(let j=0;j<N;j++){const w=t*0.35-j*0.13,r=0.9*sz+0.25*sz*Math.sin(w*5),k=(0.11-j*0.0045)*sz;m4.makeScale(k*(j?1:1.35),k*(j?0.8:0.9),k*1.5);m4.setPosition(q.x+Math.cos(w)*r,q.y+k*0.8+(j?0:0.1*sz),q.z+Math.sin(w)*r);M.setMatrixAt(j,m4);}M.instanceMatrix.needsUpdate=true;});}
    else if(b.k==='sombra'||b.k==='luz'){const c=b.c||(b.k==='luz'?'#ffe9b0':'#a8b8d8');for(let j=0;j<n;j++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:TORCH_TEX,color:c,transparent:true,opacity:0.4,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));s.scale.set(0.9*(b.s||1),2*(b.s||1),1);C.g.add(s);const w0=j*2.4;C.an.push(t=>{s.position.set(q.x+Math.cos(t*0.23+w0)*(1.1+j*0.25),q.y+1.25+Math.sin(t*0.8+w0)*0.16,q.z+Math.sin(t*0.19+w0)*(1.1+j*0.25));s.material.opacity=0.28+0.16*Math.sin(t*1.3+w0);});}}
    else if(b.k==='bestia'){const g=new THREE.Group();g.position.set(q.x,q.y,q.z);C.g.add(g);const A=makeBeast(b.sp||'lobo',g,0,0,b.a||0);A.scale.setScalar(b.s||1);C.sol.push([q.x,q.z,0.7*(b.s||1)]);C.an.push(t=>{A.position.y=Math.sin(t*1.4)*0.012;});}
    else if(b.k==='animal'){for(let j=0;j<n;j++){const A=animal(b.sp,{s:b.s||1});if(!A.body){scene.remove(A.g);continue;}const w=j*2.3,ax=q.x+Math.cos(w)*j*0.6,az=q.z+Math.sin(w)*j*0.6,y=cvaBil(C.G,C.G.F,ax,az);A.g.position.set(C.X+ax,C.Y+(y===y?y:q.y),C.Z+az);A.g.rotation.y=(b.a||0)+j*1.7;A.g.userData.umKeep=1;C.ppl.push(A.g);C.sol.push([ax,az,0.3*(b.s||1)]);if(A.head)C.an.push(t=>{A.head.rotation.x=Math.sin(t*0.7+j)*0.12;});}}
    if(b.n){const k=D.id+':b'+i;cvaObj(C,q.x,q.z,()=>{const nu=!z.ob[k];if(nu){z.ob[k]=1;try{qAdd('so',1);}catch(e){}save();}jmDlg(b.g||'Ζ',b.n,b.t||'Criaturas de las cuevas','<p>'+b.x+'</p>'+(b.f?'<p class="sub">'+b.f+'</p>':''),[['Seguir',closeDialog]]);},b.n,b.su||'',b.r||3);}});}
// ---------- leyendas y ensayo dentro de la cueva; la esfera de sueño
function cvaRetos(C){const D=C.D;
  for(const L of[].concat(D.ley||[])){if(typeof LEG==='undefined'||!LEG[L.k])continue;const q=cvaSitio(C,L.at,L.d);if(!q)continue;const g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=q.a;C.g.add(g);const A=int2Aura(g,2,2.7,false);A.m.color.set(LEY_RED);A.sm.color.set(LEY_RED);leyHalo(g);const l=new THREE.PointLight('#ff4a30',1.2,11,1.3);l.position.set(q.x,q.y+1.4,q.z);C.g.add(l);
    cvaObj(C,q.x,q.z,()=>cvaLeyenda(L.k),'Portal de leyenda',LEG[L.k].title(),2.6);}
  for(const E of[].concat(D.ens||[])){if(typeof LEG==='undefined')continue;const q=cvaSitio(C,E.at,E.d);if(!q)continue;const pz=cvaPz();CVA_PZ.disco(pz,q.x,q.y,q.z,1);const m=pz.malla();C.g.add(m);cvaLlama(C,q.x,q.y+1.2,q.z,1.6,'#ffe08a');const l=new THREE.PointLight('#ffd890',0.9,8,1.3);l.position.set(q.x,q.y+1.2,q.z);C.g.add(l);
    cvaObj(C,q.x,q.z,()=>cvaEnsayo(E),leyN('El círculo de Niké','El círculo de Victoria'),'un sitio para ensayar',2.4);}
  if(D.ep){const q=cvaSitio(C,D.sue.at,D.sue.d);if(q){const E=D.ep,g=grp(C.X+q.x,C.Y+q.y+1.7,C.Z+q.z,0);g.userData.umKeep=1;const core=new THREE.Mesh(new THREE.SphereGeometry(0.42,18,12),new THREE.MeshBasicMaterial({color:epiDone(E)?0x9fb0c8:0xbfd8ff,transparent:true,opacity:0.5,depthWrite:false,fog:false}));g.add(core);
      const inner=new THREE.Mesh(new THREE.IcosahedronGeometry(0.2,1),new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,opacity:0.8,fog:false}));g.add(inner);const ring=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.015,6,36),new THREE.MeshBasicMaterial({color:0xd9e6ff,transparent:true,opacity:0.7,fog:false}));g.add(ring);
      const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:EPI_TEX,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));halo.scale.set(2.6,2.6,1);g.add(halo);const lb=labelSprite(E.name,'Esfera de sueño');lb.position.y=1.05;lb.visible=false;g.add(lb);
      const l=new THREE.PointLight('#a8c8ff',1,10,1.3);g.add(l);C.sph={kind:'sphere',data:E,x:C.X+q.x,z:C.Z+q.z,g,core,inner,ring,halo,lb,gy:C.Y+q.y};EPI.spheres.push(C.sph);}}}
// ---------- cambiar el suelo, los choques, la luz y el plano del juego por los de la cueva, y devolverlos
function cvaFloor(x,z){const C=CVA.C,y=cvaBil(C.G,C.G.F,x-C.X,z-C.Z);if(y===y)return C.Y+y;return Math.abs(x-C.X)<700&&Math.abs(z-C.Z)<700?C.Y+60:CVA.old.floorAt(x,z);}
function cvaResolve(p,rad){const C=CVA.C,G=C.G;rad=Math.min(rad,0.32);if(Math.abs(p.x-C.X)>700||Math.abs(p.z-C.Z)>700)return CVA.old.resolve(p,rad);let x=p.x-C.X,z=p.z-C.Z;
  for(let it=0;it<4;it++){let mv=false;const s=cvaS(G,x,z);if(s<rad){const e=G.c*0.6,gx=cvaS(G,x+e,z)-cvaS(G,x-e,z),gz=cvaS(G,x,z+e)-cvaS(G,x,z-e),l=Math.hypot(gx,gz);if(l>1e-4){const k=Math.min(0.6,rad-s);x+=gx/l*k;z+=gz/l*k;mv=true;}}
    for(const o of C.sol){const dx=x-o[0],dz=z-o[1],R=o[2]+rad,d=dx*dx+dz*dz;if(d<R*R){const l=Math.sqrt(d)||0.01;x=o[0]+dx/l*R;z=o[1]+dz/l*R;mv=true;}}
    for(const P of C.pu){if(P.ab>0.6)continue;const o=P.s,dx=o[2]-o[0],dz=o[3]-o[1],L=dx*dx+dz*dz,t=cvaCl(((x-o[0])*dx+(z-o[1])*dz)/L,0,1),cx=o[0]+dx*t,cz=o[1]+dz*t,R=o[4]+rad,d=Math.hypot(x-cx,z-cz);if(d<R){const l=d||0.01;x=cx+(x-cx)/l*R;z=cz+(z-cz)/l*R;mv=true;}}
    if(!mv)break;}p.x=C.X+x;p.z=C.Z+z;}
function cvaFree(x,z,r){const C=CVA.C;if(Math.abs(x-C.X)>700||Math.abs(z-C.Z)>700)return CVA.old.isFree(x,z,r);return cvaS(C.G,x-C.X,z-C.Z)>r+0.1;}
function cvaPon(){if(CVA.on||!CVA.C)return;CVA.old={floorAt,resolve,isFree,drawMini,updateSky,fog:[scene.fog.near,scene.fog.far],sky:skyMesh.visible};CVA.on=CVA.C;CVA.C.g.visible=true;floorAt=cvaFloor;resolve=cvaResolve;isFree=cvaFree;drawMini=cvaMini;updateSky=cvaSky;cvaSky();if(!CVA.C.ret){cvaRetos(CVA.C);CVA.C.ret=1;}cvaHud();}
function cvaQuita(){if(!CVA.on)return;const O=CVA.old;CVA.on=null;floorAt=O.floorAt;resolve=O.resolve;isFree=O.isFree;drawMini=O.drawMini;updateSky=O.updateSky;scene.fog.near=O.fog[0];scene.fog.far=O.fog[1];skyMesh.visible=true;STARS.visible=true;if(CVA.C)CVA.C.g.visible=false;try{updateSky();}catch(e){}if(CVA.hud)CVA.hud.hidden=true;}
function cvaLibera(){cvaQuita();const C=CVA.C;if(!C)return;CVA.C=null;CVA.D=null;for(const o of C.egx)cvaObjFuera(o);if(C.sph){const i=EPI.spheres.indexOf(C.sph);if(i>=0)EPI.spheres.splice(i,1);scene.remove(C.sph.g);}
  for(const p of C.ppl){scene.remove(p);const i=INT2.ppl.indexOf(p);if(i>=0)INT2.ppl.splice(i,1);}
  const keep=new Set(CVA_G?Object.values(CVA_G):[]);C.g.traverse(o=>{if(o.isLight&&typeof LMP!=='undefined')LMP.all.delete(o);if(o.geometry&&!keep.has(o.geometry)&&!o.isSprite)o.geometry.dispose();});
  if(C.sph)C.sph.g.traverse(o=>{if(o.isLight&&typeof LMP!=='undefined')LMP.all.delete(o);});
  for(const t of C.tx)t.dispose();if(C.mat)C.mat.dispose();if(C.pm)C.pm.material.dispose();if(C.wm)C.wm.dispose();scene.remove(C.g);if(typeof LEY!=='undefined'&&LEY.halos)LEY.halos=LEY.halos.filter(s=>{let p=s;while(p.parent)p=p.parent;return p===scene||s.parent&&!C.g.getObjectById(s.id);});}
// la luz de dentro: ni sol ni cielo; un resto de claridad que crece cerca de la boca y una niebla negra que hace de alcance de la lámpara
const CVA_COL={n:null},CVA_OSC={tufo:1.6,lava:1.6,toba:1.25,tierra:1.35,esquisto:1.5,granito:1.35,caliza:1.25,mar:1.15};   // las piedras oscuras piden más claridad
function cvaSky(){const C=CVA.on;if(!C||EPI.cur){if(CVA.old)CVA.old.updateSky();return;}cvaLuz();}
function cvaLuz(){const C=CVA.on,D=C.D,P=player,d=Math.hypot(P.x-C.R.exit.x,P.z-C.R.exit.z),k=Math.exp(-d/11),am=(D.amb||0.62)*(CVA_OSC[D.est]||1.12),day=clock.h>6&&clock.h<19?1:0.35;
  sun.intensity=0;hemi.intensity=am+0.45*k*day;hemi.color.set(D.luzT||'#b8a890');hemi.groundColor.set(D.luzS||'#7a6450');const F=scene.fog;F.color.set(D.nie||'#0b0907');const o=CVA.oil,v=D.vista||1;F.near=(3+5*o)*v;F.far=(20+24*o)*v+22*k;
  if(scene.background&&scene.background.isColor)scene.background.copy(F.color);skyMesh.visible=false;STARS.visible=false;
  const L=C.lamp;if(L){const t=performance.now()/1000,f=1+Math.sin(t*9.1)*0.05+Math.sin(t*23.7)*0.03;L.intensity=(0.3+0.65*o)*f;L.distance=13+13*o;const a=P.yaw;L.position.set(P.x-C.X+Math.cos(a)*0.3-Math.sin(a)*0.25,P.camY-C.Y-0.1,P.z-C.Z-Math.sin(a)*0.3-Math.cos(a)*0.25);}}
// ---------- cada imagen, solo dentro
gfHook('545_cuevas',function(dt){const C=CVA.C;if(!C)return;try{const In=INT2.in;
  if(CVA.back){return;}                                            // en una leyenda abierta desde la cueva: la cueva espera apagada
  if(!In||!In.o||!In.o.cva){if(!INT2.busy||!In)cvaLibera();return;}
  if(!CVA.on)cvaPon();
  const ep=!!EPI.cur;if(ep!==CVA.epi){CVA.epi=ep;C.g.visible=!ep;skyMesh.visible=ep;STARS.visible=ep;if(CVA.hud)CVA.hud.hidden=ep;if(ep)CVA.old.updateSky();else cvaSky();}
  if(ep)return;if(Math.hypot(player.x-C.X,player.z-C.Z)>760){INT2.in=null;cvaLibera();return;}
  cvaLuz();const t=(C.t+=dt);for(const f of C.an)f(t,dt);
  const lx=player.x-C.X,lz=player.z-C.Z,cy=cvaBil(C.G,C.G.C,lx,lz);if(cy===cy&&player.feet+1.78>C.Y+cy&&!player.grounded){player.feet=Math.max(floorAt(player.x,player.z),C.Y+cy-1.78);if(player.vy>0)player.vy=0;}
  {const c=camera.position,y=cvaBil(C.G,C.G.C,c.x-C.X,c.z-C.Z);if(y===y&&c.y>C.Y+y-0.18)c.y=C.Y+y-0.18;}
  for(const P of C.pu)if(P.ab>0&&P.ab<1){P.ab=Math.min(1,P.ab+dt*0.55);P.m.position.y-=dt*0.55*3.6;if(P.ab>=1)P.m.visible=false;}
  if(ui==='play'){const n=Object.keys(cvaz().fin).length;CVA.oil=Math.max(0,CVA.oil-dt/(420*(1+Math.floor(n/4)*0.25)));if(CVA.oil<0.18&&!C.av){C.av=1;toast('<span class="label">La lámpara se apaga</span><br>Queda poco aceite. Busca una tinaja: su llama se ve de lejos.');}if(CVA.oil>0.5)C.av=0;
    cvaHilo(C,lx,lz);cvaGota(C,dt);if((C.tm=(C.tm||0)+dt)>0.25){C.tm=0;cvaVe(C,lx,lz);}if((C.th=(C.th||0)+dt)>1.5){C.th=0;cvaHud();}}
 }catch(e){cvaErr('imagen',e);}});
function cvaHilo(C,x,z){const H=C.hilo,l=H[H.length-1];if(l&&(x-l[0])**2+(z-l[1])**2<1.2)return;if(H.length>=1600)return;H.push([x,z]);const A=C.hg.geometry.attributes.position,i=H.length-1;A.setXYZ(i,x,cvaBil(C.G,C.G.F,x,z)+0.06,z);A.needsUpdate=true;C.hg.geometry.setDrawRange(0,H.length);}
function cvaGota(C,dt){if((C.tg=(C.tg===undefined?2:C.tg)-dt)>0)return;C.tg=C.D.seco?6+Math.random()*9:1.6+Math.random()*4.5;if(!aOK())return;try{const c=AUD.ctx,t=c.currentTime;if(C.D.seco){gfNoise(t,'lowpass',220,1,0.02,0.6,1.8);return;}
  const f=900+Math.random()*1300,v=0.025+Math.random()*0.02;for(let i=0;i<4;i++){const o=c.createOscillator();o.type='sine';o.frequency.setValueAtTime(f*1.5,t+i*0.17);o.frequency.exponentialRampToValueAtTime(f,t+i*0.17+0.03);o.connect(envGain(t+i*0.17,v*Math.pow(0.45,i),0.002,0.12));o.start(t+i*0.17);o.stop(t+i*0.17+0.16);}}catch(e){}}
// lo que se ve desde aquí: inundación de 9 m por dentro del hueco (no se ve a través de la roca)
function cvaVe(C,x,z){const i0=Math.floor((x-C.G.x0)/C.mc),j0=Math.floor((z-C.G.z0)/C.mc),k0=j0*C.mx+i0;if(C.k0===k0)return;C.k0=k0;if(!C.hue[k0])return;const R=9/C.mc,vis=new Map([[k0,0]]),Q=[k0];for(let q=0;q<Q.length;q++){const k=Q[q],d=vis.get(k);if(!C.seen[k]){C.seen[k]=1;C.n1=(C.n1||0)+1;C.sucio=1;}if(d>R)continue;for(const e of[1,-1,C.mx,-C.mx]){const w=k+e;if(w>=0&&w<C.hue.length&&C.hue[w]&&!vis.has(w)){vis.set(w,d+1);Q.push(w);}}}
  const p=Math.round(100*(C.n1||0)/C.tot),Z=cvaz();if(p>(Z.pc[C.D.id]||0))Z.pc[C.D.id]=p;}
function cvaLienzo(C){if(!C.cv){C.cv=document.createElement('canvas');C.cv.width=C.mx*3;C.cv.height=C.mz*3;C.sucio=1;}if(!C.sucio)return C.cv;C.sucio=0;const x=C.cv.getContext('2d');x.clearRect(0,0,C.cv.width,C.cv.height);for(let j=0;j<C.mz;j++)for(let i=0;i<C.mx;i++){const k=j*C.mx+i;if(!C.seen[k])continue;const b=!C.hue[k-1]||!C.hue[k+1]||!C.hue[k-C.mx]||!C.hue[k+C.mx];x.fillStyle=b?'#6a5236':'#d8c294';x.fillRect(i*3,j*3,3,3);}return C.cv;}
function cvaMini(){const c=$('mini'),C=CVA.on;if(!c||!C||EPI.cur)return;const x=c.getContext('2d'),W=c.width,R0=34,k=W/2/R0,lx=player.x-C.X,lz=player.z-C.Z,cv=cvaLienzo(C),s=C.mc/3;
  x.save();x.clearRect(0,0,W,W);x.beginPath();x.arc(W/2,W/2,W/2-3,0,TAU);x.clip();x.fillStyle='#1c1510';x.fillRect(0,0,W,W);x.imageSmoothingEnabled=false;x.drawImage(cv,W/2+(C.G.x0-lx)*k,W/2+(C.G.z0-lz)*k,cv.width*s*k,cv.height*s*k);
  const P=(a,b)=>[W/2+(a-lx)*k,W/2+(b-lz)*k];x.strokeStyle='#c98a1a';x.lineWidth=2;x.beginPath();C.hilo.slice(-500).forEach((h,i)=>{const p=P(h[0],h[1]);i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]);});x.stroke();cvaMarcas(C,x,P,4);
  x.translate(W/2,W/2);x.rotate(-player.yaw);x.fillStyle='#a8392b';x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(0,-11);x.lineTo(7,8);x.lineTo(0,4);x.lineTo(-7,8);x.closePath();x.fill();x.stroke();x.restore();
  x.beginPath();x.arc(W/2,W/2,W/2-3,0,TAU);x.strokeStyle='rgba(217,135,74,.9)';x.lineWidth=4;x.stroke();}
function cvaVisto(C,x,z){const i=Math.floor((x-C.G.x0)/C.mc),j=Math.floor((z-C.G.z0)/C.mc);return!!C.seen[j*C.mx+i];}
function cvaMarcas(C,x,P,r){const z=cvaz();const pt=(a,b,c)=>{if(!cvaVisto(C,a,b))return;const p=P(a,b);x.beginPath();x.arc(p[0],p[1],r,0,TAU);x.fillStyle=c;x.fill();x.strokeStyle='#1c1510';x.lineWidth=1;x.stroke();};
  for(const o of C.ob)pt(o.q.x,o.q.z,z.ob[o.k]?'#7a8a5a':'#f0b45c');pt(C.R.exit.x-C.X,C.R.exit.z-C.Z,'#e8f0f4');if(C.sph)pt(C.sph.x-C.X,C.sph.z-C.Z,'#9fc4ff');}
// ---------- marcador y plano grande (M)
function cvaHud(){const C=CVA.on;if(!C)return;let d=CVA.hud;if(!d){d=document.createElement('div');d.id='cvaHud';d.style.cssText='position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:29;pointer-events:none;background:rgba(20,14,10,.72);color:#ecdcb8;border:1px solid rgba(201,166,74,.55);border-radius:8px;padding:4px 12px;font:600 13px/1.35 var(--text,system-ui);display:flex;gap:14px;white-space:nowrap';document.body.appendChild(d);CVA.hud=d;}
  d.hidden=ui!=='play'&&ui!=='dialog';const w=Math.round(CVA.oil*100);d.innerHTML='<span>Aceite <span style="display:inline-block;width:54px;height:8px;border:1px solid #c9a64a;border-radius:4px;vertical-align:middle;background:linear-gradient(90deg,'+(w<20?'#c0562e':'#e6b45a')+' '+w+'%,transparent '+w+'%)"></span></span><span>Hallazgos '+cvaHallados(C.D)+'/'+C.n+'</span><span>Recorrido '+Math.round(100*(C.n1||0)/C.tot)+' %</span><span style="opacity:.75">M: plano</span>';}
function cvaMapa(){const C=CVA.on;if(!C)return;const D=C.D,z=cvaz(),L=(D.O||[]).map((o,i)=>z.ob[D.id+':'+i]?'<li>'+o.n+'</li>':'').join('');
  jmDlg(cvaGl(),D.n,CVA_R[D.r],'<div id="cvaPl" style="text-align:center"></div><p>'+D.sabe+'</p>'+(L?'<p><b>Has encontrado</b> ('+cvaHallados(D)+' de '+C.n+'):</p><ul>'+L+'</ul>':'<p class="sub">Aún no has encontrado nada.</p>')+(D.fu?'<p class="sub">'+D.fu+'</p>':''),[['Seguir explorando',closeDialog],['Ver mis cuevas',cvaCuaderno]]);
  const cv=cvaLienzo(C),o=document.createElement('canvas'),s=Math.min(3,520/C.cv.width*1,300/C.cv.height*1);o.width=Math.round(cv.width*s);o.height=Math.round(cv.height*s);o.style.cssText='max-width:100%;background:#1c1510;border-radius:6px;border:1px solid #8a6a3a';const x=o.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(cv,0,0,o.width,o.height);const k=3*s/C.mc,P=(a,b)=>[(a-C.G.x0)*k,(b-C.G.z0)*k];
  x.strokeStyle='#c98a1a';x.lineWidth=1.5;x.beginPath();C.hilo.forEach((h,i)=>{const p=P(h[0],h[1]);i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]);});x.stroke();cvaMarcas(C,x,P,4);{const p=P(player.x-C.X,player.z-C.Z);x.fillStyle='#a8392b';x.beginPath();x.arc(p[0],p[1],5,0,TAU);x.fill();x.strokeStyle='#fff';x.stroke();}const h=$('cvaPl');if(h)h.appendChild(o);}
function cvaCuaderno(){const z=cvaz(),L=Object.values(CVA.L).map(D=>{const s=z.pc[D.id]!==undefined||(state.int2&&state.int2.seen&&state.int2.seen['cva_'+D.id]);return '<tr><td>'+(s?'<b>'+D.n+'</b>':D.n)+'</td><td>'+(D.donde||'')+'</td><td>'+(s?cvaHallados(D)+'/'+(D.O||[]).length:'—')+(z.fin[D.id]?' ✓':'')+'</td></tr>';}).join('');
  jmDlg(cvaGl(),'Mis cuevas','Cuevas de este viaje','<table class="ley"><tr><td><b>Cueva</b></td><td><b>Dónde está</b></td><td><b>Hallazgos</b></td></tr>'+L+'</table>',[['Cerrar',closeDialog]]);}
tecla('cuevas',72,'keydown',e=>{if(!CVA.on||ui!=='play'||e.code!=='KeyM'||e.repeat)return;e.stopImmediatePropagation();e.preventDefault();cvaMapa();},true);
// ---------- entrar: la puerta de 204 con la habitación 'cva_…'
if(!CVA_OFF&&typeof int2Room==='function'){
 {const f=int2Room;int2Room=function(room){if(typeof room==='string'&&room.startsWith('cva_')){CVA.oil=Math.max(CVA.oil,0.9);return cvaMonta(room.slice(4));}return f.apply(this,arguments);};}
 {const f=int2Enter;int2Enter=function(o){const r=f.apply(this,arguments);if(o&&o.cva&&INT2.busy){const D=CVA.L[o.cva],z=cvaz();z.pc[D.id]=z.pc[D.id]||0;if(!z.nota){z.nota=1;setTimeout(()=>toast('<span class="label">Dentro de la cueva</span><br>Llevas una lámpara de aceite y un hilo que marca por dónde has venido. Con <b>M</b> ves el plano, que se dibuja según andas.'),4200);}else setTimeout(()=>toast('<span class="label">'+D.n+'</span><br>'+CVA_R[D.r]+'.'),4200);}return r;};}
 slowTick(function(){if(!state||ui!=='play'||INT2.in||INT2.busy)return;for(const id in CVA.L){if(CVA.puertas[id])continue;const D=CVA.L[id];
    if(D.puerta){const d=EGX_OBJS.find(q=>q.act===undefined&&q.id===D.puerta)||(INT2.doors||[]).find(q=>q.id===D.puerta);if(d){d.cva=id;d.room='cva_'+id;d.name=D.n;CVA.puertas[id]=d;}continue;}
    const p=cvaBoca(D);if(!p)continue;
    const o=int2Door({cva:id,cave:true,id:'cva_'+id,room:'cva_'+id,x:p[0],z:p[1],a:p[2],name:D.n,sub:D.su||'una cueva'});CVA.puertas[id]=o;cvaBocaRoca(o,D);
    if(typeof UM!=='undefined'&&!cvaz().av)cvaz().av={};const A=cvaz().av||(cvaz().av={});if(!A[id]){A[id]=1;save();const d=Math.round(Math.hypot(p[0]-player.x,p[1]-player.z)/10)*10,an=Math.atan2(p[0]-player.x,-(p[1]-player.z)),R=['norte','nordeste','este','sureste','sur','suroeste','oeste','noroeste'][(Math.round(an/(Math.PI/4))+8)%8];
      if(d>30)setTimeout(()=>toast('<span class="label">Hay una cueva cerca</span><br>'+D.n+': a unos '+d+' pasos, hacia el '+R+'. Su boca brilla.'),3500);}}},1500,'cuevas-bocas');}
const CVA_BR={caliza:'#b8ad98',marmol:'#d0ccc0',lava:'#7a6a60',esquisto:'#8f8a84',tierra:'#b08058',arenisca:'#c8a070',toba:'#b89868',tufo:'#b09068',caliza_labrada:'#cfc4a8',yeso:'#d8d0c0',granito:'#a89890',mar:'#a8a890'};
function cvaBocaRoca(o,D){const c=CVA_BR[D.est]||CVA_BR.caliza,m=new THREE.MeshLambertMaterial({color:c,emissive:new THREE.Color(c).multiplyScalar(0.3),flatShading:true});   // la cara que se ve suele quedar a contraluz
  for(const q of o.g.children)if(q.isMesh&&q.geometry.type==='DodecahedronGeometry'){q.material=m;q.castShadow=false;}}
function cvaBoca(D){let b=null;if(D.en){const p=typeof D.en==='function'?D.en():PLACES.find(q=>q.id===D.en);if(!p)return null;b=Array.isArray(p)?p:[p.x,p.z];if(!isFinite(b[0]))return null;if(Math.hypot(player.x-b[0],player.z-b[1])>520)return null;}
  else{const I=ISLANDS.find(q=>q.id===D.isla);if(!I||Math.hypot(player.x-I.x,player.z-I.z)>I.R*1.4)return null;const c=I.town||I;b=[c.x,c.z];}
  const x=b[0]+(D.off?D.off[0]:0),z=b[1]+(D.off?D.off[1]:0);let f=null;try{f=findFree(x,z,1.8);}catch(e){}if(!f)f=[x,z];return[f[0],f[1],D.giro!==undefined?D.giro:Math.atan2(b[0]-f[0],b[1]-f[1])||0];}
// ---------- de la cueva a una leyenda y de vuelta a la cueva
function cvaLeyenda(k){if(INT2.busy||!CVA.on)return;const C=CVA.on;CVA.back={in:INT2.in,x:player.x,z:player.z,yaw:player.yaw};INT2.busy=true;if(typeof UM!=='undefined')UM.pausa=true;
  const o={id:'ley_cva',room:k,cvaB:1,x:player.x,z:player.z,a:0,name:LEG[k].title()};if(typeof UM!=='undefined'){UM.o=o;UM.dir='in';}
  int2Fade('Cruzas el portal…',()=>{cvaQuita();for(const p of C.ppl)p.visible=false;if(C.sph)C.sph.g.visible=false;const R=int2Room(k);INT2.in={o,R};player.x=R.X+R.spawn[0];player.z=R.Z+R.spawn[1];player.yaw=R.spawn[2]+Math.PI;player.feet=R.Y;if(typeof UM!=='undefined'){if(UM.hib)UM.hib.R=R;UM.pausa=false;}});}
if(!CVA_OFF&&typeof int2Leave==='function'){const f=int2Leave;int2Leave=function(){const In=INT2.in,B=CVA.back;if(!B||!In||!In.o.cvaB)return f.apply(this,arguments);if(INT2.busy)return;INT2.busy=true;if(typeof UM!=='undefined'){UM.pausa=true;UM.o=In.o;UM.dir='out';}
  int2Fade('Vuelves a la cueva…',()=>{INT2.in=B.in;CVA.back=null;const C=CVA.C;if(typeof UM!=='undefined'){if(UM.hib)UM.hib.R=B.in.R;UM.pausa=false;}for(const p of C.ppl)p.visible=true;if(C.sph)C.sph.g.visible=true;player.x=B.x;player.z=B.z;player.yaw=B.yaw;cvaPon();player.feet=floorAt(B.x,B.z);if(typeof LEY!=='undefined')LEY.GOAL=20;});};}
// ---------- el ensayo: una versión corta de un combate de leyenda, para coger la mano
const CVA_ENS={k:'leon',n:0,o:null};
if(!CVA_OFF&&typeof LEG!=='undefined'){
 LEG.ensayo={title:()=>leyN('El círculo de Niké','El círculo de Victoria'),get rule(){return 'Es un ensayo: ocho orbes y nadie lo apunta. '+((LEG[CVA_ENS.k]&&LEG[CVA_ENS.k].rule)||'');},lose:'Esto es un ensayo: puedes repetirlo cuando quieras.',win:'«Ya tienes el paso cogido. Cuando quieras, entra en la leyenda de verdad.»',get myth(){return (LEG[CVA_ENS.k]&&LEG[CVA_ENS.k].myth)||'';},
  build(){const R=legArena('ensayo','#4a4036','#2a241e');legRocks(R,34,LEY_RA+2,LEY_RA+12,'#4a4038',11);INT2_ZN.ensayo=[leyN('El círculo de Niké','El círculo de Victoria'),MODE==='tebas'?'SEBAIT':'ΑΣΚΗΣΙΣ','un ensayo'];for(let i=0;i<10;i++){const a=i/10*TAU,f=new THREE.Sprite(new THREE.SpriteMaterial({map:TORCH_TEX,color:'#ffb050',transparent:true,opacity:0.7,blending:THREE.AdditiveBlending,depthWrite:false}));f.scale.set(1.2,1.9,1);f.position.set(Math.cos(a)*(LEY_RA+1.2),1.3,Math.sin(a)*(LEY_RA+1.2));R.g.add(f);}return R;},
  reset(R){const E=CVA_ENS;if(E.add)for(const a of E.add)R.g.remove(a);const o=Object.create(LEG[E.k]);for(const q of['lion','U','G','D','S','F','A','P','E','T','W','H','mares','marks','dog','birds','glow','cones','fires','smoke','giant','cows','heads'])if(Object.prototype.hasOwnProperty.call(LEG[E.k],q))o[q]=undefined;const n0=R.g.children.length;try{o.reset(R);}catch(e){cvaErr('ensayo',e);}E.add=R.g.children.slice(n0);E.o=o;if(o.onOrb)for(let i=1;i<=E.n;i++)try{o.onOrb(i*4);}catch(e){}LEY.GOAL=8;},
  tick(dt,t,act){const o=CVA_ENS.o;if(o&&o.tick)o.tick(dt*(CVA_ENS.n?1:0.85),t,act);},hitTest(P){const o=CVA_ENS.o;return !!(o&&o.hitTest&&o.hitTest(P));},orbOk:(x,z)=>{const o=CVA_ENS.o;return !(o&&o.orbOk&&!o.orbOk(x,z));}};
 LEY_ROOMS.push('ensayo');
 if(typeof legStart==='function'){const f=legStart;legStart=function(){const r=f.apply(this,arguments);if(LEY.kind==='ensayo'){LEY.GOAL=8;leyHud();}return r;};}}   // 253 vuelve a poner 20 al empezar
function cvaEnsayo(E){const L=[].concat(E.de||'leon').filter(k=>LEG[k]&&LEG[k].reset);if(!L.length)return;const go=(k,n)=>()=>{closeDialog();CVA_ENS.k=k;CVA_ENS.n=n;cvaLeyenda('ensayo');};const op=[];for(const k of L){op.push([LEG[k].title()+', despacio',go(k,0)]);op.push([LEG[k].title()+', en serio',go(k,2)]);}op.push(['Ahora no',closeDialog]);
  jmDlg(MODE==='tebas'?'𓅝':'Ν',leyN('Niké','Victoria'),'Un sitio para ensayar','<p>«Aquí no hay corona que ganar ni nadie que lleve la cuenta. Ocho orbes, un escudo y tiempo para equivocarte. ¿Con quién quieres practicar?»</p><p class="sub">Escudo: mantén <b>Q</b> o el botón derecho del ratón.</p>',op);}
// las leyendas que viven en una cueva ya no tienen portal al aire libre
function cvaMudaPortales(){if(CVA_OFF||typeof LEY_DEST==='undefined')return;for(const m of['atenas','roma']){const L=LEY_DEST[m]||[],Y=cvaLey(m);for(let i=L.length-1;i>=0;i--){const c=Y[L[i][1]];if(!c)continue;const D=CVA.A[m][c];if(D.isla===L[i][0]||(D.quita||[]).includes(L[i][0]))L.splice(i,1);}}}
// ---------- esferas de sueño de las cuevas: escena con figuras y textos; las cámaras se ponen solas
// sue:{at,d,n,te,hist,h,s:color del suelo,gr:1 (dentro de una gruta),f:[[x,z,giro,aspecto,postura,escala]],p:[[pieza,x,z,escala,color]],an:[[i,x,z]],b:[textos o [texto,{foco:i,cerca:1}]]}
function cvaSueno(D,s){const B=s.b.map((b,i)=>{const t=Array.isArray(b)?b[0]:b,o=Array.isArray(b)?b[1]||{}:{},f=o.foco!==undefined?s.f[o.foco]:null,cx=f?f[0]:(s.c?s.c[0]:0),cz=f?f[1]:(s.c?s.c[1]:0),r=(o.cerca||f?4.6:10)*(s.z||1),a=[0.35,-0.5,0.8,-0.15,-0.9,0.5][i%6],q=a+(i%2?-0.28:0.28),y=f||o.cerca?1.9:3.2+(i%3)*0.9;
   return{d:12,cam:[cx+Math.sin(a)*r,y,cz+Math.cos(a)*r,cx,f?1.35:1.5,cz],cam2:[cx+Math.sin(q)*r*0.82,y*0.9,cz+Math.cos(q)*r*0.82,cx,f?1.45:1.6,cz],txt:t,enter:S=>{for(const m of o.an||[])S.a.mv.push({g:S.a.f[m[0]],a:[S.a.f[m[0]].position.x,S.a.f[m[0]].position.z],b:[m[1],m[2]],t:0,d:m[3]||7});}};});
  return{id:'cva_'+D.id,mode:D.m,name:s.n,at:()=>null,h:s.h===undefined?10:s.h,hist:!!s.hist,teaser:s.te,
   build(S){S.a.mv=[];S.ground(s.s||'#6a5c48',s.gr?60:900);if(s.gr){const m=new THREE.Mesh(new THREE.SphereGeometry(1,24,14,0,TAU,0,Math.PI/2),new THREE.MeshLambertMaterial({color:s.gr===1?'#5a4e40':s.gr,side:THREE.BackSide,map:cvaTex('roca')}));m.scale.set(21*(s.z||1),11*(s.z||1),21*(s.z||1));m.position.y=-0.2;S.g.add(m);const l=new THREE.PointLight('#ffb870',1.6,34,1.1);l.position.set(1,4,3);S.g.add(l);}
     else for(const[x,z,r,h,c]of s.mo||[[-60,-120,70,34],[70,-140,80,26]])S.hill(x,z,r,h,c);
     const pz=cvaPz();for(const p of s.p||[])if(CVA_PZ[p[0]]){pz.par.makeRotationY(p[5]||0).setPosition(p[1],0,p[2]);CVA_PZ[p[0]](pz,0,0,0,p[3]||1,p[4],8);pz.par.identity();}const m=pz.malla();if(m)S.g.add(m);
     if(s.h!==undefined&&(s.h>=18.5||s.h<6)&&!s.gr){const l=new THREE.PointLight('#ffcf98',1.5,46,1);l.position.set(2,5,6);S.g.add(l);S.g.add(new THREE.HemisphereLight('#a0b0e0','#4a4650',0.55));}   // de noche, un resto de luz para ver las caras
     S.a.f=s.f.map(f=>{const p=typeof f[3]==='function'?f[3](S,f[0],f[1],f[2]):typeof f[3]==='string'?S.beast(f[3],f[0],f[1],f[2]):S.person(f[3],f[0],f[1],f[2]);if(f[5])p.scale.setScalar(f[5]);if(f[4])try{personPose(p,f[4]);}catch(e){}return p;});
     for(const w of s.ag||[])S.water(w[0],w[1],w[2],w[3]);for(const t of s.ar||[])S.tree(t[0],t[1],t[2],t[3]);if(s.fn)s.fn(S);},
   upd(t,dt,S){for(const m of S.a.mv)if(m.t<m.d){m.t+=dt;walkTo(m.g,m.a,m.b,0,m.d,Math.min(m.t,m.d));}},beats:B};}
// dentro no se abren solos los consejos de la ciudad
if(!CVA_OFF&&typeof mtPathAsk==='function'){const f=mtPathAsk;mtPathAsk=function(){if(CVA.C){setTimeout(()=>mtPathAsk(),15000);return;}return f.apply(this,arguments);};}
if(!CVA_OFF&&MODE!=='tebas'&&typeof premAll==='function'){const f=premAll;premAll=function(){const L=f.apply(this,arguments);for(const k in cvaLey())if(LEG[k]&&!PREM_NOT.includes(k)&&!L.includes(k))L.push(k);return L;};}   // las leyendas de dentro cuentan igual
// el odre se llena en las charcas de la cueva, no en cualquier rincón
if(!CVA_OFF&&typeof hbNearWater==='function'){const f=hbNearWater;hbNearWater=function(){const C=CVA.on;if(!C)return f.apply(this,arguments);const x=player.x-C.X,z=player.z-C.Z;return C.ag.some(a=>Math.hypot(a[0]-x,a[1]-z)<a[2]+1)||(C.D.A||[]).some(a=>{const n=cvaNodo(C.P,a[0]);return n&&Math.hypot(n.x+(a[1]||0)-x,n.z+(a[2]||0)-z)<Math.max(a[3]||n.rx*2,a[4]||n.rz*2)/2+1;});};}
// ---------- comprobación: ¿se llega andando desde la boca a todo lo que hay?
function cvaCheck(id){const D=CVA.L[id],P=cvaPlanta(D),G=cvaCampo(D,P),out=[],nx=G.nx,ok=new Uint8Array(nx*G.nz),b=P.N.boca,k0=Math.round((b.z-G.z0)/G.c)*nx+Math.round((b.x-G.x0)/G.c),Q=[k0];ok[k0]=1;const C={P,G,D};
  for(let q=0;q<Q.length;q++){const k=Q[q];for(const e of[1,-1,nx,-nx]){const w=k+e;if(w<0||w>=ok.length||ok[w]||G.S[w]<0.3)continue;if(G.F[w]-G.F[k]>0.6)continue;ok[w]=1;Q.push(w);}}
  let m2=0,hm=0;for(let k=0;k<ok.length;k++){if(G.S[k]>0.34){m2++;if(!ok[k])hm++;}}
  const ve=(w,at,d)=>{const q=cvaSitio(C,at,d);if(!q){out.push('sin sitio: '+w+' '+at);return;}let r=false;for(let i=-3;i<=3&&!r;i++)for(let j=-3;j<=3;j++){const k=Math.round((q.z-G.z0)/G.c+j)*nx+Math.round((q.x-G.x0)/G.c+i);if(ok[k]){r=true;break;}}if(!r)out.push('no se llega: '+w+' ('+at+')');};
  for(const o of D.O||[])ve(o.n,o.at,o.d);for(const o of D.B||[])ve(o.k,o.at,o.d);if(D.sue)ve('esfera',D.sue.at,D.sue.d);for(const o of[].concat(D.ley||[]))ve('portal',o.at,o.d);for(const o of[].concat(D.ens||[]))ve('ensayo',o.at,o.d);for(const o of D.ac||[])ve('aceite',Array.isArray(o)?o[0]:o,Array.isArray(o)?o[1]:'e');for(const p of D.P||[])if(!CVA_PZ[p[0]])out.push('pieza '+p[0]);else if(!cvaNodo(P,p[1]))out.push('nodo '+p[1]);for(const o of D.O||[])if(o.p&&!CVA_PZ[o.p])out.push('pieza '+o.p);for(const k in P.N)if(P.ds[k]===undefined)out.push('sala suelta '+k);
  for(const u of D.G||[]){const[a,b2]=u.t.split('-');if(!P.T.some(t=>(t.a===a&&t.b===b2)||(t.a===b2&&t.b===a)))out.push('puerta sin galería '+u.t);}
  let volver='';if(P.T.some(t=>t.salto)){const r=new Uint8Array(ok.length),q=[k0];r[k0]=1;for(let i=0;i<q.length;i++){const k=q[i];for(const e of[1,-1,nx,-nx]){const w=k+e;if(w<0||w>=r.length||r[w]||G.S[w]<0.3||G.F[k]-G.F[w]>0.6)continue;r[w]=1;q.push(w);}}let n=0;for(let k=0;k<ok.length;k++)if(ok[k]&&!r[k])n++;if(n>12)volver=' · SIN VUELTA desde '+Math.round(n*G.c*G.c)+' m²';}
  return id+' ['+D.r+'] '+Math.round(m2*G.c*G.c)+' m² · '+G.nx+'x'+G.nz+' · '+Object.keys(P.N).length+' salas · aislado '+Math.round(hm*G.c*G.c)+' m²'+volver+' · '+(D.O||[]).length+' objetos'+(out.length?'\n   ✗ '+out.join('\n   ✗ '):' ✓');}
function cvaReport(){const z=state&&state.cva;return 'Cuevas: '+Object.keys(CVA.L).length+' en este modo · '+(CVA.on?'dentro de '+CVA.D.id+' '+JSON.stringify(CVA.stats):'ninguna montada')+(z?' · completas '+Object.keys(z.fin||{}).length:'')+(CVA.err?' · ERROR '+CVA.err:'');}
