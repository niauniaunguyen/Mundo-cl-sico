// ============================================================ LA IMAGEN PAREJA (v555; las ocho propuestas de «la imagen es irregular»)  ·  ?img6=0 lo apaga
// Lo que se pinta sin piezas nuevas está en 036 (fachadas, copas, suelo). Aquí va lo que depende de dónde estás:
// 1. El mapa de pisadas: un lienzo de 256 m alrededor de quien juega que dice al suelo dónde se pisa (calles, plazas, entre casas), dónde
//    están las roderas y dónde hay un muro o un tronco. Se vuelve a pintar al andar 50 m.
// 2. La tierra que se amontona al pie de las casas y de los troncos: una sola malla con los bordes transparentes.
// 3. Vida en las fachadas: bancos de obra, tendederos, cestos, leña, tinajas, escaleras, esteras. Otra sola malla. Solo a menos de 60 m.
// 4. Matas y rocas en las cuestas y al pie de los muros (dos listas de copias).
// 5. La luz: sombras algo más frías, sol algo más cálido y el suelo un punto más oscuro que las paredes, con una paleta por ciudad.
// Nada usa el azar del mundo (R): las casas y los árboles no se mueven de sitio. Prefijo imf. Prueba: imfReport().
Object.assign(IMF,{L:256,cx:1e9,cz:1e9,fx:1e9,fz:1e9,t:0,n:{},ms:{},carros:new Set()});
function imfErr(w,e){if(!IMF.err)console.warn('imf',w,e);IMF.err=w+': '+String(e&&e.message||e).slice(0,140);}
const imfH=(x,z)=>{const s=Math.sin(x*12.9898+z*78.233)*43758.5453;return s-Math.floor(s);};
const IMF_PAL={atenas:{suelo:'#e6ddd0',tierra:'#c2a67c',fab:'#ab8b62',dado:'#c4ab8c',hemi:'#b7cdf0',rebote:'#80684a'},roma:{suelo:'#e2dacf',tierra:'#b2977a',fab:'#a9694c',dado:'#c0836a',hemi:'#b4caee',rebote:'#7c5f48'},tebas:{suelo:'#e2ccc0',tierra:'#c9ab7a',fab:'#93714b',dado:'#b99c78',hemi:'#dcdcd8',rebote:'#b08f5e'}};
const imfPal=()=>IMF_PAL[MODE]||IMF_PAL.atenas;
// ---------------------------------------------------------------- 5 · luz y color
function imfLuz(){if(!IMF.on)return;const p=imfPal(),d=DAYF;if(IMF.pm!==MODE){IMF.pm=MODE;IMF_U.imPal.value.set(p.suelo);IMF_U.imTierra.value.set(p.tierra);IMF_U.imFab.value.set(p.fab);IMF_U.imDado.value.set(p.dado);}
  if(typeof INT2!=='undefined'&&INT2.in)return;hemi.color.lerp(_c1.set(p.hemi),0.6*d);hemi.groundColor.lerp(_c1.set(p.rebote),0.5*d);hemi.intensity*=1-0.06*d;if(SUNDIR.y>0){sun.intensity*=1+0.1*d;sun.color.b*=1-0.07*d;}}
{const f=updateSky;updateSky=function(){const r=f.apply(this,arguments);try{imfLuz();}catch(e){imfErr('luz',e);}return r;};}
// ---------------------------------------------------------------- 1 · el mapa de pisadas
// los pavimentos de 031 (calles, plazas) leen el mismo mapa: pie de muros en todos; en la tierra y la grava, también las roderas y el borde gastado
function imfPiso(m,k){if(!IMF.on)return m;const ti=k==='gravel'||k==='earth';m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,IMF_U);
    sh.vertexShader='varying vec3 vTpPos;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvTpPos=(modelMatrix*vec4(transformed,1.0)).xyz;');
    sh.fragmentShader='varying vec3 vTpPos;\n'+IMF_SU+IMF_RUIDO+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+IMF_LEE+
      (ti?'iTr*=0.55;'+(k==='gravel'?'{float bo=iV(vTpPos.xz*0.9)*0.6+iV(vTpPos.xz*3.7)*0.4;if(iTr>0.0&&texture2D(imK,(vTpPos.xz-imC)/imL+0.5).r<0.42+0.4*bo)discard;}':''):'iTr=0.0;iRu*=0.7;')+
      'iTx=vec3(dot(diffuseColor.rgb,vec3(0.333))*1.25);'+IMF_PON);};
  m.customProgramCacheKey=()=>'imfp'+(ti?k:'');return m;}
// los colisionadores (muros, columnas, troncos) de un cuadrado de lado 2R
function imfTopes(x,z,R){const S=new Set();for(let i=Math.floor((x-R)/CELL);i<=Math.floor((x+R)/CELL);i++)for(let j=Math.floor((z-R)/CELL);j<=Math.floor((z+R)/CELL);j++){const a=cgrid.get(ck(i,j));if(a)for(const o of a)S.add(o);}return S;}
function imfCasas(x,z,R){return footprints.filter(f=>f.house&&f.w&&f.d&&Math.abs(f.x-x)<R+f.w&&Math.abs(f.z-z)<R+f.d);}
function imfCalles(){if(MODE!=='tebas'||typeof TB==='undefined'||!TB.route||player.x<8000)return ROADS;const I=ISLANDS[0];return ROADS.concat([{w:6,pts:TB.route.map(p=>[I.x+p[0],I.z+p[1]])}]);}
function imfMapa(){const t0=performance.now(),N=(typeof ACC!=='undefined'&&ACC.lite)?512:1024,L=IMF.L;if(!IMF.cv){IMF.cv=document.createElement('canvas');IMF.cv.width=IMF.cv.height=N;const t=IMF.tex=new THREE.CanvasTexture(IMF.cv);t.flipY=false;t.generateMipmaps=false;t.minFilter=t.magFilter=THREE.LinearFilter;}
  if(IMF.cv.width!==N){IMF.cv.width=IMF.cv.height=N;IMF.tex.dispose();}   // al pasar al modo ligero (o salir) a media partida cambia el tamaño: antes se dibujaba en una esquina del lienzo viejo y las manchas salían descolocadas
  const cx=Math.round(player.x/4)*4,cz=Math.round(player.z/4)*4,k=N/L,c=IMF.cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.fillStyle='#000';c.fillRect(0,0,N,N);c.globalCompositeOperation='lighter';
  c.setTransform(k,0,0,k,N/2-cx*k,N/2-cz*k);c.lineCap='round';c.lineJoin='round';
  const casas=imfCasas(cx,cz,L/2),eg=MODE==='tebas',caja=(f,m)=>{c.save();c.translate(f.x,f.z);c.rotate(-(f.a||0));c.fillRect(-f.w/2-m,-f.d/2-m,f.w+2*m,f.d+2*m);c.restore();};
  // R: entre las casas se pisa; por el centro de las calles, más
  c.fillStyle=eg?'rgba(80,0,0,1)':'rgba(48,0,0,1)';c.globalCompositeOperation='lighten';for(const f of casas)caja(f,eg?4.2:3);c.fillStyle=eg?'rgba(150,0,0,1)':'rgba(92,0,0,1)';for(const f of casas)caja(f,eg?2.9:1.7);
  c.globalCompositeOperation='lighter';const tr=(p,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();};
  // la fachada: la senda por delante de las puertas
  for(const f of casas){const s=Math.sin(f.a||0),q=Math.cos(f.a||0),o=f.d/2+2.1,e=f.w/2;tr([[f.x-e*q+o*s,f.z+e*s+o*q],[f.x+e*q+o*s,f.z-e*s+o*q]],2.6,'rgb(50,0,0)');}
  for(const r of imfCalles()){const p=r.pts;if(!p||!p.some((q,i)=>i&&Math.min(q[0],p[i-1][0])<cx+L/2&&Math.max(q[0],p[i-1][0])>cx-L/2&&Math.min(q[1],p[i-1][1])<cz+L/2&&Math.max(q[1],p[i-1][1])>cz-L/2))continue;const w=r.w||4;
    for(const m of[2.6,1.2,0,-1.4])tr(p,Math.max(1,w+m),'rgb(62,0,0)');
    if(!eg)for(const s of[-0.72,0.72])for(let i=0;i+1<p.length;i++){const a=p[i],b=p[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l*s,nz=(b[0]-a[0])/l*s;tr([[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz]],0.42,'rgb(0,0,110)');tr([[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz]],0.2,'rgb(0,0,120)');}}
  // G: el pie de los muros y de los troncos
  const T=imfTopes(cx,cz,L/2);let n=0;for(const[m,g]of[[2.6,26],[1.5,48],[0.8,70]]){c.strokeStyle=c.fillStyle='rgb(0,'+g+',0)';c.globalCompositeOperation=m===2.6?'lighten':'lighter';
    c.beginPath();for(const o of T){if(o.s){if(Math.abs(o.x2-o.x1)+Math.abs(o.z2-o.z1)<0.05)continue;c.moveTo(o.x1,o.z1);c.lineTo(o.x2,o.z2);n++;}}c.lineWidth=m;c.stroke();
    c.beginPath();for(const o of T)if(!o.s&&o.r<2.2){c.moveTo(o.x+o.r+m*0.36,o.z);c.arc(o.x,o.z,o.r+m*0.36,0,TAU);}c.fill();}
  IMF.tex.needsUpdate=true;IMF_U.imK.value=IMF.tex;IMF_U.imC.value.set(cx,cz);IMF_U.imL.value=L;IMF.cx=player.x;IMF.cz=player.z;IMF.n.topes=n;IMF.ms.mapa=Math.round(performance.now()-t0);}
// ---------------------------------------------------------------- 2, 3 y 4 · lo de cerca
// un montón de piezas con color por vértice en una sola malla
function imfMonton(){const P=[],N=[],C=[],v=new THREE.Vector3(),n3=new THREE.Matrix3(),col=new THREE.Color();
  return{P,N,C,pon(g,m,hex,k){const G=g.index?(g.userData.ni||(g.userData.ni=g.toNonIndexed())):g,A=G.attributes.position,B=G.attributes.normal;n3.getNormalMatrix(m);col.set(hex);if(k)col.multiplyScalar(k);for(let i=0;i<A.count;i++){v.fromBufferAttribute(A,i).applyMatrix4(m);P.push(v.x,v.y,v.z);v.fromBufferAttribute(B,i).applyMatrix3(n3).normalize();N.push(v.x,v.y,v.z);C.push(col.r,col.g,col.b);}},
    malla(old,mat){const g=old?old.geometry:new THREE.BufferGeometry();if(old)g.dispose();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,C.length/P.length>1.2?4:3));g.boundingSphere=new THREE.Sphere(new THREE.Vector3(player.x,player.feet,player.z),95);
      const m=old||new THREE.Mesh(g,mat);m.visible=P.length>0;m.receiveShadow=true;m.userData.noMerge=1;m.userData.noSeal=1;if(m.parent!==scene)scene.add(m);return m;}};}
const IMF_G={};function imfGeo(){if(IMF_G.ok)return IMF_G;IMF_G.ok=1;const b=IMF_G.caja=new THREE.BoxGeometry(1,1,1);b.translate(0,0.5,0);const c=IMF_G.palo=new THREE.CylinderGeometry(0.5,0.5,1,6);c.translate(0,0.5,0);
  IMF_G.cesto=new THREE.CylinderGeometry(0.5,0.36,1,9);IMF_G.cesto.translate(0,0.5,0);IMF_G.bulto=new THREE.SphereGeometry(0.5,8,5);const V=[[0,0],[0.2,0],[0.42,0.4],[0.46,0.62],[0.3,0.86],[0.2,0.9],[0.24,1],[0,0.97]].map(p=>new THREE.Vector2(p[0],p[1]));IMF_G.tinaja=new THREE.LatheGeometry(V,9);
  // paño colgado: con la panza de la caída y el bajo en onda
  const t=IMF_G.pano=new THREE.PlaneGeometry(1,1,6,3);t.translate(0,-0.5,0);const p=t.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,Math.sin(x*13)*0.05*-y);p.setY(i,y+Math.cos(x*9)*0.03*(y<-0.9?1:0)-0.05*(1-4*x*x));}t.computeVertexNormals();return IMF_G;}
// la tierra al pie: del muro (dentro, un poco más alta) a nada (fuera)
function imfPie(casas,x0,z0,R){const S=imfMonton(),p=imfPal(),c=new THREE.Color(p.tierra).multiplyScalar(0.5),q=(a,b,d,e)=>{for(const v of[a,b,d,b,e,d]){S.P.push(v[0],v[1],v[2]);S.N.push(0,1,0);S.C.push(c.r*v[4],c.g*v[4],c.b*v[4],v[3]);}};
  const pt=(X,Z,al,up)=>{const y=floorAt(X,Z);return[X,y+up,Z,al,0.82+0.36*imfH(Math.round(X*3),Math.round(Z*3))];};
  for(const f of casas){if(Math.hypot(f.x-x0,f.z-z0)>R+8)continue;const s=Math.sin(f.a||0),k=Math.cos(f.a||0),W=(a,b)=>[f.x+a*k+b*s,f.z-a*s+b*k],w=f.w/2,d=f.d/2,V=[[-w,-d,0,-1],[w,-d,1,0],[w,d,0,1],[-w,d,-1,0]];
    for(let i=0;i<4;i++){const A=V[i],B=V[(i+1)%4],L=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.max(2,Math.round(L/1.1));let pa=null;for(let j=0;j<=n;j++){const t=j/n,lx=A[0]+(B[0]-A[0])*t,lz=A[1]+(B[1]-A[1])*t,h=imfH(lx+f.x,lz+f.z),e=j===0?[A[2]+V[(i+3)%4][2],A[3]+V[(i+3)%4][3]]:j===n?[A[2]+V[(i+1)%4][2],A[3]+V[(i+1)%4][3]]:[A[2],A[3]],u=0.35+0.6*h,
      p0=W(lx-e[0]*0.12,lz-e[1]*0.12),p1=W(lx+e[0]*u*0.4,lz+e[1]*u*0.4),p2=W(lx+e[0]*u*1.25,lz+e[1]*u*1.25),r=[pt(p0[0],p0[1],0.95,0),pt(p1[0],p1[1],0.62,0.035),pt(p2[0],p2[1],0,0.012)];r[0][1]=r[1][1]+0.06+0.16*h*h;
      if(pa&&Math.abs(r[1][1]-pa[1][1])<0.7){q(pa[0],r[0],pa[1],r[1]);q(pa[1],r[1],pa[2],r[2]);}pa=r;}}}
  // troncos y pies de poste
  for(const o of imfTopes(x0,z0,Math.min(R,36))){if(o.s||o.r>0.9||o.r<0.2)continue;const y0=terrainH(o.x,o.z);if(Math.abs(floorAt(o.x+o.r+0.3,o.z)-y0)>0.4)continue;let pa=null;for(let j=0;j<=9;j++){const a=j/9*TAU,h=imfH((j%9)+o.x,o.z),e=[Math.cos(a),Math.sin(a)],r=[0.7,1.25,2+h].map((m,i)=>pt(o.x+e[0]*(o.r*m+i*0.08),o.z+e[1]*(o.r*m+i*0.08),[0.9,0.55,0][i],[0.12,0.04,0.012][i]));if(pa){q(pa[0],r[0],pa[1],r[1]);q(pa[1],r[1],pa[2],r[2]);}pa=r;}}
  if(!IMF.mPie)IMF.mPie=new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
  IMF.pie=S.malla(IMF.pie,IMF.mPie);IMF.pie.renderOrder=1;IMF.n.pie=S.P.length/9;}
// la vida en las fachadas: cada casa tiene siempre las mismas cosas (salen de su posición)
function imfVida(casas,x0,z0,R){const G=imfGeo(),S=imfMonton(),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),V=new THREE.Vector3(),K=new THREE.Vector3(),eg=MODE==='tebas',ro=MODE==='roma';let n=0;
  const pin=eg?['#efe6d2','#e2d2ae','#f4eee0']:ro?['#e8dcc4','#a8503c','#d8b070','#8f9a78']:['#e8dcc4','#b06a48','#7f8fa0','#d8b868'],ad=imfPal().fab,barro=eg?'#b4683f':'#a9603c',mad='#7a5a3a',paja='#c0a064';
  for(const f of casas){const D=Math.hypot(f.x-x0,f.z-z0);if(D>R)continue;const h=k=>imfH(f.x*1.7+k*13.1,f.z*2.3-k*7.7),a=f.a||0,s=Math.sin(a),k=Math.cos(a),W=(lx,lz)=>[f.x+lx*k+lz*s,f.z-lx*s+lz*k],w=f.w,fr=f.d/2,hH=f.h||(ro?9:3.4),px=f.px!==undefined?f.px:w*0.15;
    const pon=(g,lx,y,lz,sx,sy,sz,col,rx,ry,rz)=>{const p=W(lx,lz);M.compose(V.set(p[0],y,p[1]),Q.setFromEuler(E.set(rx||0,a+(ry||0),rz||0,'YXZ')),K.set(sx,sy,sz));S.pon(g,M,col,0.88+0.24*h(lx+y));n++;},
      // un tramo de fachada libre (sin puerta, sin nada ya puesto y con suelo a la altura de la calle)
      oc=[[px-1,px+1]],hueco=(an)=>{for(let i=0;i<7;i++){const x=(h(40+i+an)-0.5)*(w-an-0.8);if(oc.some(o=>x+an/2>o[0]&&x-an/2<o[1]))continue;const p=W(x,fr+0.45),q=W(x,fr+0.9);if(!isFree(q[0],q[1],0.2))continue;oc.push([x-an/2-0.2,x+an/2+0.2]);return[x,floorAt(p[0],p[1])];}return null;};
    let c;
    if(h(1)<0.42&&(c=hueco(1.9))){pon(G.caja,c[0],c[1]-0.1,fr+0.24,1.8,0.52,0.42,ro?'#b8a890':ad);if(h(2)<0.4)pon(G.bulto,c[0]+0.5,c[1]+0.47,fr+0.24,0.34,0.16,0.3,paja);}
    if(h(3)<(ro?0.3:0.36)&&hH>2.6&&(c=hueco(2.8))){const y=c[1]+2.25;pon(G.palo,c[0]-1.35,y,fr-0.05,0.05,0.42,0.05,mad,Math.PI/2);pon(G.palo,c[0]+1.35,y,fr-0.05,0.05,0.42,0.05,mad,Math.PI/2);pon(G.caja,c[0],y-0.012,fr+0.32,2.7,0.018,0.018,'#8a7a5c');
      let x=c[0]-1.2;for(let i=0;i<4&&x<c[0]+0.9;i++){const an=0.42+h(20+i)*0.4;pon(G.pano,x+an/2,y,fr+0.32,an,0.7+h(24+i)*0.55,1,pin[Math.floor(h(28+i)*pin.length)]);x+=an+0.1;}}
    if(h(5)<0.4&&(c=hueco(1.1))){pon(G.cesto,c[0]-0.25,c[1],fr+0.35,0.5,0.36,0.5,paja);pon(G.bulto,c[0]-0.25,c[1]+0.36,fr+0.35,0.42,0.2,0.42,eg?'#d8c070':ro?'#7a8a4a':'#5f6a34');if(h(6)<0.5)pon(G.cesto,c[0]+0.32,c[1],fr+0.28,0.36,0.26,0.36,'#a88850');}
    if(h(7)<0.34&&(c=hueco(1.2))){pon(G.tinaja,c[0]-0.3,c[1]-0.04,fr+0.36,0.62,0.95,0.62,barro);pon(G.tinaja,c[0]+0.32,c[1]-0.04,fr+0.32,0.46,0.68,0.46,barro);}
    if(h(8)<0.2&&(c=hueco(1.5))){const le=eg?'#9a8a5c':'#7d5f40';for(let i=0;i<9;i++)pon(G.palo,c[0]-0.65,c[1]+0.07+Math.floor(i/4)*0.12,fr+0.12+(i%4)*0.12,0.11,1.3,0.11,le,0,0,-Math.PI/2);}
    if(eg&&h(9)<0.26&&hH<5&&(c=hueco(0.9))){const L=hH+0.9,in0=0.2;for(const e of[-0.24,0.24])pon(G.palo,c[0]+e,c[1],fr+0.85,0.06,L/Math.cos(in0),0.06,mad,-in0);for(let i=1;i<L/0.36;i++)pon(G.caja,c[0],c[1]+i*0.36,fr+0.85-Math.tan(in0)*i*0.36,0.5,0.035,0.035,mad);}
    if(eg&&h(10)<0.3&&hH>2.8){const y=floorAt(...W(px,fr+0.8))+2.45;pon(G.caja,px,y,fr+0.55,1.9,0.05,1.15,'#c8a868',0.16);for(const e of[-0.85,0.85])pon(G.palo,px+e,y-0.02,fr-0.02,0.05,1.1,0.05,mad,Math.PI/2+0.16);}
    if(!eg&&h(11)<0.16&&(c=hueco(1)))for(let i=0;i<2;i++)pon(G.palo,c[0]+i*0.18,c[1],fr+0.42-i*0.06,0.045,1.5+0.3*i,0.045,mad,-0.24,0,(i-0.5)*0.12);   // cañas y aperos apoyados
    // un carro a la puerta de alguna casa (Atenas y Roma): se queda puesto, con su choque
    if(!eg&&h(12)<0.07&&D<R*0.8){const id=Math.round(f.x)+','+Math.round(f.z);if(!IMF.carros.has(id)){IMF.carros.add(id);const p=W(-w*0.3,fr+2);if(isFree(p[0],p[1],1.7)&&roadDist(p[0],p[1])>0.6&&!PLACES.some(q=>Math.hypot(q.x-p[0],q.z-p[1])<6)){IMF.car=IMF.car||[];IMF.car.push([p[0],p[1],a+Math.PI/2+(h(13)-0.5)*0.3]);addCirc(p[0],p[1],1.0);}}}}
  for(const[x,z,a]of IMF.car||[]){if(Math.hypot(x-x0,z-z0)>R)continue;const y=floorAt(x,z),pz=(g,lx,ly,lz,sx,sy,sz,col,rx,ry,rz)=>{const s=Math.sin(a),k=Math.cos(a);M.compose(V.set(x+lx*k+lz*s,y+ly,z-lx*s+lz*k),Q.setFromEuler(E.set(rx||0,a+(ry||0),rz||0,'YXZ')),K.set(sx,sy,sz));S.pon(g,M,col);};
    pz(G.caja,0,0.62,0,1.15,0.07,1.9,mad);for(const e of[-0.55,0.55])pz(G.caja,e,0.69,0,0.05,0.34,1.9,'#8a6844');for(const e of[-0.72,0.72]){pz(G.palo,e+0.04,0.5,0,1,0.08,1,'#6b4c30',0,0,Math.PI/2);pz(G.palo,e+0.06,0.5,0,0.24,0.12,0.24,'#4a3422',0,0,Math.PI/2);}pz(G.palo,0,0.62,0.9,0.08,1.7,0.08,mad,Math.PI/2+0.24);pz(G.bulto,0.1,0.82,-0.2,0.9,0.5,1.2,paja);n+=8;}
  if(!IMF.mVida)IMF.mVida=new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true,side:THREE.DoubleSide});
  IMF.vida=S.malla(IMF.vida,IMF.mVida);IMF.n.vida=n;IMF.n.vidaTri=S.P.length/9;}
// (en las paredes de más de 48° no: las rocas quedaban flotando) matas y rocas por casillas de 3 m: siempre las mismas en el mismo sitio (en cinco pasos, uno por imagen, para no dar tirones)
function imfMatas(x0,z0,R,parte,de){parte=parte||0;de=de||1;const eg=MODE==='tebas';if(!IMF.ima){const P=[],n=13;for(let i=0;i<n;i++){const a=i/n*TAU+imfH(i,3),l=0.5+imfH(i,5)*0.6,o=0.22+imfH(i,7)*0.5,c=Math.cos(a),d=Math.sin(a),w=0.055;P.push(-d*w,0,c*w,d*w,0,-c*w,c*o,l,d*o);}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((v,i)=>i%3===1?1:0),3));
      const r=new THREE.IcosahedronGeometry(1,1),q=r.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),k=0.72+0.5*imfH(Math.round(x*5),Math.round(y*5)+Math.round(z*5)*7);q.setXYZ(i,x*k,y*k*0.7,z*k);}r.computeVertexNormals();
      const b=matojoGeo();const mk=(G,m,N)=>{const i=new THREE.InstancedMesh(G,m,N);i.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(N*3),3);i.count=0;i.frustumCulled=false;i.receiveShadow=true;i.userData.noMerge=1;return i;};
      IMF.ima=mk(g,hierbaMat({color:'#ffffff'}),420);IMF.iro=mk(r,triplanar(new THREE.MeshLambertMaterial({color:'#ffffff'}),PTEX.rock,2.2),160);IMF.iar=mk(b,whiteRole('foliage'),160);}
  const T=parte?IMF.mT:(IMF.mT={a:[IMF.ima,0],r:[IMF.iro,0],b:[IMF.iar,0]}),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),V=new THREE.Vector3(),K=new THREE.Vector3(),C=new THREE.Color(),pon=(t,x,y,z,s,sy,col,h)=>{const o=T[t];if(o[1]>=o[0].instanceMatrix.count)return;M.compose(V.set(x,y,z),Q.setFromEuler(E.set(t==='r'?h*3:0,h*40,t==='r'?h*5:0)),K.set(s,s*sy,s*(0.8+0.4*h)));o[0].setMatrixAt(o[1],M);o[0].setColorAt(o[1]++,C.set(col).multiplyScalar(0.82+0.36*h));};
  const G=3,i0=Math.floor((x0-R)/G),i1=Math.floor((x0+R)/G),j0=Math.floor((z0-R)/G),j1=Math.floor((z0+R)/G);
  for(let i=i0+parte;i<=i1;i+=de)for(let j=j0;j<=j1;j++){const h=imfH(i,j),h2=imfH(j+0.5,i),x=(i+h2)*G,z=(j+imfH(i+7,j+3))*G;if((x-x0)**2+(z-z0)**2>R*R||h>0.62)continue;const y=terrainH(x,z);if(!isFinite(y)||y<0.8||Math.abs(floorAt(x,z)-y)>0.05)continue;
    const sl=Math.hypot(terrainH(x+1.5,z)-terrainH(x-1.5,z),terrainH(x,z+1.5)-terrainH(x,z-1.5))/3;if(sl>1.1||roadDist(x,z)<0.8)continue;const seco=eg&&(sl>0.05||!(typeof nileX==='function'));
    if(sl>0.13){if(!isFree(x,z,0.5)||riverWater(x,z)!==null)continue;if(h<0.16+sl*0.3)pon('r',x,y+0.02,z,0.14+h2*h2*(0.5+sl),1,eg?'#b89a70':'#b8b0a0',h2);else if(h<0.4&&!eg)pon('b',x,y,z,0.6+h2*0.8,1,'#74824a',h2);else pon('a',x,y-0.02,z,0.3+h2*0.35,1,eg?'#a89a5c':'#98985a',h2);}
    else if(h<0.2){const mu=isFree(x,z,0.25)&&!isFree(x,z,1.1);if(mu||(h<0.035&&isFree(x,z,0.4)))pon('a',x,y-0.02,z,0.2+h2*0.3,0.9,eg?'#8f9a4e':'#87964c',h2);}}
  if(parte<de-1)return;for(const k in T){const[o,n]=T[k];o.count=n;o.visible=n>0;o.instanceMatrix.needsUpdate=true;o.instanceColor.needsUpdate=true;if(o.parent!==scene)scene.add(o);}IMF.n.matas=T.a[1];IMF.n.rocas=T.r[1];IMF.n.arbustos=T.b[1];}
// ---------------------------------------------------------------- a su tiempo: una cosa por fotograma, y solo cuando te has movido
if(IMF.on)gfHook('533_imagen_pareja',function(dt){if(!state||!player||ui==='start'||(IMF.t-=dt)>0)return;IMF.t=0.25;if(typeof INT2!=='undefined'&&INT2.in)return;const li=typeof ACC!=='undefined'&&ACC.lite,R=li?38:60;
  try{if(IMF.cola&&IMF.cola.length){IMF.t=0;IMF.cola.shift()();return;}
    if(Math.hypot(player.x-IMF.cx,player.z-IMF.cz)>50||IMF.md!==MODE){IMF.md=MODE;imfMapa();return;}
    if(Math.hypot(player.x-IMF.fx,player.z-IMF.fz)>14||!IMF.pie||IMF.pie.parent!==scene){const x=IMF.fx=player.x,z=IMF.fz=player.z,c=imfCasas(x,z,R+8),t=(k,f)=>()=>{const t0=performance.now();try{f();}catch(e){imfErr(k,e);}IMF.ms[k]=Math.round(performance.now()-t0);};
      IMF.cola=[t('pie',()=>imfPie(c,x,z,R)),t('vida',()=>imfVida(c,x,z,R)),...[0,1,2,3,4].map(i=>t('matas',()=>imfMatas(x,z,li?30:46,i,5)))];}}
  catch(e){imfErr('cerca',e);IMF.t=5;}});
function imfReport(){return 'Imagen pareja: '+(IMF.on?JSON.stringify(IMF.n)+' · ms '+JSON.stringify(IMF.ms)+(IMF.err?' · error: '+IMF.err:''):'apagada (?img6=0)');}
