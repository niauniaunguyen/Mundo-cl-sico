// ============================================================ CARTELES DE SUCESOS (v582)  ·  ?ctl=0 lo apaga
// Cuando te pasa algo que no has buscado (bandidos, un ladrón, alguien que pide dinero, un temporal…), el juego se para del todo (043: con
// ui==='cartel' no se simula ni se dibuja nada) y sale un cartel casi a pantalla completa: la escena dibujada, lo que pasa y qué puedes hacer.
// Al elegir, el mismo cartel cuenta qué ha ocurrido y qué has ganado o perdido. La escena se dibuja con código, sin archivos de imagen:
//   Atenas  como la cerámica de figuras rojas: figuras del color del barro sobre fondo negro, con los pliegues en negro y greca debajo.
//   Roma    como los mosaicos en blanco y negro de Ostia: figuras negras sobre teselas claras.
// ctlCon(escena, fn): lo que fn abra con vmS, qjSay o jmDlg sale en el cartel, y también lo que abran sus botones. Las escenas están en CTL_E (539).
// Conversaciones, oficios y Historia siguen con su ventana de siempre, y los encuentros en marcha (517) siguen sin parar a nadie.
const CTL={on:false,ok:!/[?&]ctl=0/.test(location.search),esc:null,pide:false,n:0,t0:0,ini:null,ms:0,err:null,log:{}};

// ---------------------------------------------------------------- el pincel
// Mundo de dibujo: x de -600 a 600 con el centro en 0, suelo en y=0 y el cielo hacia arriba (negativo), 520 de alto.
function ctlPal(){return MODE==='roma'?{f:'#ece4d2',g:'#26211d',l:'#ece4d2',b:'#8d8069',r:'#7d3a2b',far:'#cabfa8',h:'#26211d',hl:'#ece4d2'}:{f:'#18110d',g:'#dc8a4c',l:'#18110d',b:'#f0e3c8',r:'#a8452a',far:'#4a2c1b',h:'#18110d',hl:'#dc8a4c'};}
function ctlKit(c,P){let sd=7;const K={c,P,ro:MODE==='roma',alto:500},al=y=>y*Math.min(1,K.alto/500);   // al(): lo del cielo y los montes se encoge si el cartel es bajo
  K.rnd=(a,b)=>{sd=(sd*16807)%2147483647;return a+(b-a)*(sd/2147483647);};
  K.poli=(L,f,s,w,abre)=>{c.beginPath();L.forEach((p,i)=>i?(p.length>4?c.bezierCurveTo(...p):p.length>2?c.quadraticCurveTo(...p):c.lineTo(p[0],p[1])):c.moveTo(p[0],p[1]));if(!abre)c.closePath();if(f){c.fillStyle=f;c.fill();}if(s){c.strokeStyle=s;c.lineWidth=(w||2)*(K.ro?1.3:1);c.lineJoin=c.lineCap='round';c.stroke();}};
  K.lin=(L,s,w)=>K.poli(L,null,s||P.g,w||3,true);
  K.cir=(x,y,r,f,s,w,ry)=>{c.beginPath();c.ellipse(x,y,r,ry||r,0,0,TAU);if(f){c.fillStyle=f;c.fill();}if(s){c.strokeStyle=s;c.lineWidth=w||2;c.stroke();}};
  K.caja=(x,y,w,h,f,s,lw)=>K.poli([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],f,s,lw);
  K.en=(x,y,s,d,a,fn)=>{c.save();c.translate(x,y);if(a)c.rotate(a);c.scale(s*(d||1),s);fn();c.restore();};
  // un miembro: dos radios y el contorno en el color de la línea, que es lo que separa una forma de otra
  K.miem=(x1,y1,r1,x2,y2,r2,f)=>{const a=Math.atan2(y2-y1,x2-x1)+Math.PI/2,C=Math.cos(a),S=Math.sin(a);c.beginPath();c.moveTo(x1+C*r1,y1+S*r1);c.lineTo(x2+C*r2,y2+S*r2);c.arc(x2,y2,r2,a,a+Math.PI,true);c.lineTo(x1-C*r1,y1-S*r1);c.arc(x1,y1,r1,a+Math.PI,a,true);c.closePath();c.strokeStyle=P.l;c.lineWidth=1.5;c.lineJoin='round';c.stroke();c.fillStyle=f||P.g;c.fill();};
  K.suelo=()=>{c.fillStyle=P.g;c.fillRect(-2000,0,4000,K.ro?5:4);};
  // persona de perfil, 100 de alto. ángulos en grados desde la vertical hacia abajo; positivo, hacia donde mira
  K.per=(x,o)=>{o=o||{};const s=(o.s||2.5),R=Math.PI/180,pt=(p,a,l)=>[p[0]+Math.sin(a*R)*l,p[1]+Math.cos(a*R)*l];K.en(x,o.y||0,s,o.d||1,0,()=>{
    const p1=o.p1||[9,0],p2=o.p2||[-9,-2],b1=o.b1||[12,24],b2=o.b2||[-10,6],lean=o.a||0;
    const fy=Math.max(...[p1,p2].map(p=>Math.cos(p[0]*R)*24+Math.cos(p[1]*R)*23))+2.4,cad=[0,-(o.cad||fy)],sh=[cad[0]+Math.sin(lean*R)*29,cad[1]-Math.cos(lean*R)*29];
    const pier=p=>{const k=pt(cad,p[0],24),t=pt(k,p[1],23);K.miem(cad[0],cad[1],5.6,k[0],k[1],3.7);K.miem(k[0],k[1],3.7,t[0],t[1],2.1);K.miem(t[0]-1.2,t[1]+1.2,1.9,t[0]+6.6,t[1]+1.9,1.2);return k;};
    const braz=(b,ob)=>{const e=pt(sh,b[0],16),m=pt(e,b[1],15.5);if(ob&&ob.atras)ob.atras(m);K.miem(sh[0],sh[1]+1,3.5,e[0],e[1],2.7);K.miem(e[0],e[1],2.7,m[0],m[1],1.8);if(ob&&ob.fn)ob.fn(m);K.cir(m[0],m[1],2.5,P.g,P.l,0.9);};
    const largo=o.ropa==='manto'||o.ropa==='peplo'||o.ropa==='toga',col=o.col==='b'?P.b:o.col==='r'?P.r:P.g;
    braz(b2,o.m2);const k2=o.busto?[-1,0]:pier(p2),k1=o.busto?[2,0]:pier(p1);const kx=[Math.min(k1[0],k2[0]),Math.max(k1[0],k2[0])];
    if(!largo){const hy=cad[1]+(o.busto?3:15),f=[sh[0]+6.5,sh[1]-1],b=[sh[0]-7,sh[1]-1];
      K.poli([f,[f[0]+2,cad[1]-14,cad[0]+6.3,cad[1]-5],[kx[1]*0.72+7.5,hy],[kx[0]*0.72-7.5,hy+1],[cad[0]-6.6,cad[1]-5],[b[0]-1,cad[1]-14,b[0],b[1]],[sh[0],sh[1]-4,f[0],f[1]]],col,P.l,1.3);
      K.lin([[cad[0]-6.4,cad[1]-5],[cad[0],cad[1]-3.4,cad[0]+6.2,cad[1]-5]],P.l,1.5);
      for(let i=-2;i<=2;i++)K.lin([[i*2.3,cad[1]-3.5],[i*2.6+(kx[0]+kx[1])*0.15,cad[1]+5,i*3.1+(kx[0]+kx[1])*0.36,hy-1]],P.l,0.8);
      for(let i=-1;i<=1;i++)K.lin([[sh[0]+i*3.4,sh[1]+2],[sh[0]*0.6+i*2.9,cad[1]-7]],P.l,0.7);
      K.lin([[kx[0]*0.72-7,hy-2],[kx[1]*0.72+7,hy-3]],P.l,0.9);}
    else{const hy=-(o.ropa==='peplo'?3.4:7.5),f=[sh[0]+7,sh[1]-1],b=[sh[0]-7.5,sh[1]-1],wf=Math.max(9,kx[1]+6),wb=Math.min(-9,kx[0]-5);
      K.poli([f,[f[0]+4,cad[1]-10,cad[0]+8,cad[1]],[wf+1,-22,wf,hy],[wb,hy+1],[cad[0]-9,cad[1],b[0]-2,cad[1]-12,b[0],b[1]],[sh[0],sh[1]-4.5,f[0],f[1]]],col,P.l,1.3);
      if(o.ropa==='peplo'){K.lin([[cad[0]-8,cad[1]-6],[cad[0],cad[1]-4,cad[0]+8,cad[1]-6]],P.l,1.4);K.lin([[cad[0]-9,cad[1]+5],[cad[0]-4,cad[1]+2],[cad[0],cad[1]+6],[cad[0]+4,cad[1]+2],[cad[0]+9,cad[1]+5]],P.l,1.1);
        for(let i=-3;i<=3;i++)K.lin([[i*2.3,cad[1]+6],[i*2.6,-20,i*(wf-wb)/7.6+(wf+wb)/2,hy-1]],P.l,0.8);}
      else{K.lin([[b[0]+1,b[1]+1],[sh[0]+6,sh[1]+14,cad[0]+8,cad[1]-4]],P.l,1.3);K.lin([[b[0],b[1]+6],[sh[0]+2,sh[1]+20,cad[0]+8.5,cad[1]+3]],P.l,1);if(o.ropa==='toga')K.lin([[b[0]-1,b[1]+12],[sh[0]-3,cad[1]+12,cad[0]+9,cad[1]+10]],P.l,1.2);
        for(let i=0;i<5;i++)K.lin([[cad[0]+7-i*2.4,cad[1]+5+i*1.5],[cad[0]+2-i*2.2,-24,wf-2-i*(wf-wb)/5.4,hy-1]],P.l,0.8);}
      K.lin([[wb+0.5,hy-1.8],[wf-0.5,hy-2.8]],P.l,0.9);}
    // la cabeza
    K.en(sh[0]+Math.sin(lean*R)*9+0.8,sh[1]-11.2,o.nino?1.18:1.05,1,(o.cab||0)*R,()=>{const fem=o.fem;
      K.poli([[-3.5,4],[-4.5,11],[3.4,11],[3,5]],P.g);
      K.poli([[-5,5],[-9,0,-8,-8,0,-8.5],[5,-8.5,6.5,-5,6.3,-3],[8.7,1],[6.7,1.8],[7.1,3.1],[6.2,4.1],[6.6,6],[5,8,2,8,0,6.5],[-2,8]],fem&&!K.ro?P.b:P.g,P.l,1);
      K.poli([[6,-4.2],[4,-10,-4,-11,-8.2,-5.5],[-10,0,-8.4,4.5,-5.4,5.6],[-3,3.4,-2.8,1.4,-1.8,-0.8],[1,-3,4,-3.6,6,-4.2]],o.cano?P.b:P.h,P.hl,0.8);
      if(fem){K.cir(-9,1.5,3.6,P.h,P.hl,0.8);K.lin([[-8.8,-4],[-1,-5.2,5.6,-6]],K.ro?P.l:P.b,1);}
      if(o.barba)K.poli([[-1.8,0.8],[0,3,3,3.9,6.4,4.3],[7.8,7,6.4,11,3.4,11.8],[-0.6,10.4,-2.4,6,-1.8,0.8]],o.cano?P.b:P.h,P.hl,0.8);
      const ln=K.ro?P.l:P.l;K.lin([[2.6,-1.3],[4,-2.3,5.6,-1.2]],ln,0.8);K.lin([[2.8,-1.1],[5.4,-1]],ln,0.7);K.cir(4.3,-1.2,K.ro?1.25:0.55,ln);K.lin([[2.4,-3.3],[4.2,-4,5.8,-3.1]],ln,0.7);
      if(o.gorro==='pilos')K.poli([[-8.6,-3.6],[-7,-11,-1,-15.5],[4,-11,7,-4.6],[0,-2.8,-8.6,-3.6]],o.cg==='r'?P.r:P.b,P.l,1);
      if(o.gorro==='petaso'){K.poli([[-5.5,-6],[-4,-12,4,-12,4.6,-6.6]],P.b,P.l,1);K.poli([[-12,-4.6],[0,-9,12,-6.4],[0,-3.6,-12,-4.6]],P.b,P.l,1);}
      if(o.gorro==='capucha')K.poli([[6.4,-4.4],[4,-12,-5,-13,-10,-6],[-11,3,-8,9,-7,12],[-1,12],[-2.6,6,-3,1,-1,-3],[3,-4,6.4,-4.4]],col,P.l,1);
      if(o.gorro==='corona')for(let i=0;i<6;i++)K.cir(-7+i*2.6,-5.6-Math.sin(i/5*Math.PI)*2.6,1.7,K.ro?P.b:P.b,P.l,0.5);});
    braz(b1,o.m1);if(o.extra)o.extra(sh,cad);});};
  // ---- lo que llevan en la mano (coordenadas de la persona)
  K.palo=(h,l)=>({atras:m=>{K.lin([[m[0]-0.6,m[1]-(h||24)],[m[0]+0.6,l==null?0:m[1]+l]],P.l,3.6);K.lin([[m[0]-0.6,m[1]-(h||24)],[m[0]+0.6,l==null?0:m[1]+l]],P.b,2.1);}});
  K.bolsa=()=>({fn:m=>{K.poli([[m[0]-1.4,m[1]+1],[m[0]-6,m[1]+9,m[0]-4,m[1]+12.5,m[0],m[1]+12.5],[m[0]+4,m[1]+12.5,m[0]+6,m[1]+9,m[0]+1.4,m[1]+1]],P.r,P.l,0.9);K.lin([[m[0]-2.4,m[1]+3.4],[m[0]+2.4,m[1]+3.4]],P.b,1);}});
  K.copa=()=>({fn:m=>{K.poli([[m[0]-6,m[1]-7],[m[0]-4,m[1]-2,m[0],m[1]-2],[m[0]+4,m[1]-2,m[0]+6,m[1]-7]],P.b,P.l,0.8);K.lin([[m[0],m[1]-2],[m[0],m[1]+1]],P.b,1.6);}});
  K.moneda=()=>({fn:m=>{for(let i=0;i<3;i++)K.cir(m[0]+1+i*1.6,m[1]-3-i*1.9,2.1,P.b,P.l,0.7);}});
  K.pan=()=>({fn:m=>{K.cir(m[0]+2,m[1]-2.5,4.8,P.b,P.l,0.9,3.2);K.lin([[m[0]-1,m[1]-3.4],[m[0]+5,m[1]-1.6]],P.l,0.7);}});
  K.hato=s=>{K.lin([[s[0]+5,s[1]+1],[s[0]-17,s[1]-13]],P.b,1.7);K.poli([[s[0]-17,s[1]-13],[s[0]-27,s[1]-7,s[0]-26,s[1]+6,s[0]-17,s[1]+5],[s[0]-9,s[1]+5,s[0]-9,s[1]-7,s[0]-17,s[1]-13]],P.r,P.l,1);};
  // ---- recostado en un lecho, apoyado en el codo
  K.lecho=(x,o)=>{o=o||{};K.en(x,0,o.s||2.5,o.d||1,0,()=>{for(const q of[-44,40])K.poli([[q,-22],[q+6,-22],[q+4.6,-11],[q+6,0],[q,0],[q+1.4,-11]],P.b,P.l,0.9);K.caja(-47,-27,96,6,P.g,P.l,1);for(let i=0;i<8;i++)K.cir(-40+i*11.4,-24,1.5,P.l);
    K.poli([[-46,-27],[-49,-39,-36,-40],[-30,-38,-31,-27]],P.r,P.l,1);if(o.solo)return;
    K.poli([[-20,-27],[-14,-43,2,-42],[16,-45,24,-38],[34,-33,45,-29],[45,-27]],o.col==='b'?P.b:P.g,P.l,1.2);for(let i=0;i<6;i++)K.lin([[-8+i*8,-40+i*1.1],[-4+i*8,-34,-10+i*8.6,-28]],P.l,0.8);});
    if(!o.solo)K.per(x-(o.d||1)*26*(o.s||2.5)/2.5*0.6,Object.assign({s:o.s||2.5,d:o.d||1,y:-27*(o.s||2.5)+47*(o.s||2.5)*0.2,a:-14,ropa:'tunica',cad:10,busto:1,b1:[62,118],b2:[-4,70]},o.p||{}));
    if(!o.solo)K.en(x,0,o.s||2.5,o.d||1,0,()=>{K.poli([[-27,-27],[-20,-44,0,-42],[16,-45,24,-38],[34,-33,46,-29],[46,-27]],o.col==='b'?P.b:P.g,P.l,1.3);for(let i=0;i<7;i++)K.lin([[-14+i*8,-41+i*1.3],[-8+i*8,-34,-14+i*8.6,-28]],P.l,0.9);});};
  // ---- animales: k = cabra, mula, perro, buey
  K.ani=(x,o)=>{const T={cabra:[30,24,6.4,17,14,8,2],mula:[52,44,10.5,27,23,13,3],perro:[26,19,4.8,13,11,7,1.7],buey:[58,42,13,20,20,15,4]}[o.k],[L,H,r,nk,hd,hr,w]=T;K.en(x,o.y||0,o.s||2.5,o.d||1,o.rot||0,()=>{
    const q=o.paso||0,pat=(px,a)=>{const k=[px+Math.sin(a)*H*0.42,-H+H*0.45],t=[k[0]-Math.sin(a)*3,-1.5];K.miem(px,-H,w*1.5,k[0],k[1],w);K.miem(k[0],k[1],w,t[0],t[1],w*0.62);K.miem(t[0],t[1],w*0.6,t[0]+w,t[1]+0.4,w*0.55);};
    pat(-L*0.42,-0.25-q);pat(L*0.36,0.3+q);pat(-L*0.34,0.25+q);pat(L*0.42,-0.15-q);
    if(o.k!=='cabra')K.lin([[-L/2,-H-2],[-L/2-6,-H+2,-L/2-7,-H*(o.k==='perro'?1.5:0.45)]],P.g,w);else K.lin([[-L/2,-H-3],[-L/2-4,-H-8]],P.g,3);
    K.poli([[-L/2-2,-H],[-L/2-2,-H-r*1.25,-L*0.2,-H-r*1.15],[0,-H-r*0.8,L*0.3,-H-r*1.2],[L/2+4,-H-r,L/2+2,-H+2],[L*0.3,-H+r*0.9,0,-H+r*0.62],[-L*0.3,-H+r*0.7,-L/2-2,-H]],P.g,P.l,1.2);
    const na=(o.cab==null?0.75:o.cab),n=[L*0.42+Math.cos(na)*nk,-H-r*0.2-Math.sin(na)*nk],h=[n[0]+hd*0.92,n[1]+hd*(o.k==='perro'?0.2:0.55)];
    K.miem(L*0.36,-H-r*0.2,r*0.72,n[0],n[1],hr*0.5);K.miem(n[0],n[1],hr*0.55,h[0],h[1],hr*0.28);K.cir(n[0]+hd*0.3,n[1],0.9,P.l);
    if(o.k==='cabra'){K.lin([[n[0]-1,n[1]-3],[n[0]-3,n[1]-13,n[0]-12,n[1]-13]],P.b,2);K.lin([[h[0]-3,h[1]+2],[h[0]-3,h[1]+7]],P.g,1.8);K.poli([[n[0]-3,n[1]-1],[n[0]-9,n[1]+1],[n[0]-3,n[1]+2]],P.g,P.l,0.7);}
    if(o.k==='mula'){for(const e of[0,4])K.poli([[n[0]-3+e,n[1]-5],[n[0]-7+e,n[1]-15,n[0]-3+e,n[1]-19],[n[0]+2+e,n[1]-13,n[0]+1+e,n[1]-5]],P.g,P.l,0.8);for(let i=0;i<7;i++)K.lin([[L*0.4+Math.cos(na)*nk*i/7-4,-H-r*0.8-Math.sin(na)*nk*i/7],[L*0.4+Math.cos(na)*nk*i/7-8,-H-r*0.9-Math.sin(na)*nk*i/7-3]],P.b,1.3);}
    if(o.k==='perro')K.poli([[n[0]-3,n[1]-2],[n[0]-4,n[1]-9],[n[0]+2,n[1]-3]],P.g,P.l,0.7);
    if(o.k==='buey')K.lin([[n[0]-1,n[1]-5],[n[0]-4,n[1]-14,n[0]+6,n[1]-16]],P.b,2.4);
    if(o.carga){K.poli([[-14,-H-r*0.6],[-16,-H-r-12,0,-H-r-13],[16,-H-r-12,14,-H-r*0.6],[10,-H+6],[-10,-H+6]],P.r,P.l,1.1);K.lin([[0,-H-r-13],[0,-H+6]],P.b,1.4);K.lin([[-15,-H-r-2],[15,-H-r-2]],P.b,1.4);}});};
  // ---- paisaje
  K.monte=(x,w,h)=>{h=al(h);const L=[[x-w/2,0]];for(let i=1;i<9;i++){const t=i/9,e=1-Math.abs(t-0.5)*2;L.push([x-w/2+w*t,-h*Math.pow(e,0.85)*K.rnd(0.86,1.06)]);}L.push([x+w/2,0]);K.poli(L,P.far);for(let i=2;i<8;i++)K.lin([[L[i][0],L[i][1]+h*0.06],[L[i][0]+(L[i][0]-x)*0.3+6,L[i][1]*0.55]],P.f,2);};
  K.olivo=(x,s,ex)=>K.en(x,0,s||1,1,0,()=>{K.poli([[-13,0],[-5,-30,-15,-62,-9,-96],[9,-96],[12,-64,3,-34,16,0]],P.g,P.l,2);K.lin([[-3,-8],[2,-40,-4,-84]],P.l,2);const R=[[-46,-118],[44,-122],[0,-160],[-70,-146],[72,-154],[-32,-182],[34,-190]];for(const q of R)K.lin([[0,-92],[q[0]*0.5,q[1]+10,q[0],q[1]]],P.g,5);
    for(const q of R)for(let i=0;i<15;i++){const a=K.rnd(0,TAU),d=K.rnd(4,34),px=q[0]+Math.cos(a)*d,py=q[1]+Math.sin(a)*d*0.7,b=K.rnd(-0.9,0.9);K.en(px,py,1,1,b,()=>K.poli([[-9,0],[0,-4.4,9,0],[0,4.4,-9,0]],i%4?P.g:P.b,P.l,0.9));}if(ex)ex();});
  K.pino=(x,s)=>K.en(x,0,s||1,1,0,()=>{K.caja(-4,-40,8,40,P.far);for(let i=0;i<4;i++)K.poli([[-34+i*6,-30-i*34],[0,-88-i*34],[34-i*6,-30-i*34]],P.far,P.f,2);});
  K.nube=(x,y,s)=>K.en(x,al(y),s||1,1,0,()=>{for(const q of[[-34,4,24],[0,-6,32],[36,4,24]])K.cir(q[0],q[1],q[2],P.b,P.f,3,q[2]*0.62);K.caja(-52,4,106,14,P.b);for(let i=-3;i<=3;i++)K.lin([[i*15-6,10],[i*15,2,i*15+6,10]],P.f,2);});
  K.rayo=(x,y,s)=>K.en(x,al(y),al(s||1),1,0.08,()=>K.poli([[0,0],[26,0],[10,46],[30,46],[-10,120],[2,66],[-16,66]],P.r,P.b,3));
  K.lluvia=(n,y0)=>{for(let i=0;i<(n||60);i++){const x=K.rnd(-640,640),y=K.rnd(y0||-470,-30);K.lin([[x,y],[x-7,y+20]],P.b,1.5);}};
  K.luna=(x,y,r)=>{y=al(y);K.cir(x,y,r,P.b);K.cir(x+r*0.45,y-r*0.15,r*0.86,P.f);for(let i=0;i<9;i++){const a=K.rnd(-560,560),b=al(K.rnd(-490,-330));K.en(a,b,K.rnd(0.5,1),1,0,()=>K.poli([[0,-9],[2,-2],[9,0],[2,2],[0,9],[-2,2],[-9,0],[-2,-2]],P.b));}};
  K.olas=(y,a,f,ph)=>{const A=a||15;c.beginPath();c.moveTo(-1400,y+400);c.lineTo(-1400,y);for(let x=-1400;x<1400;x+=A*4){const q=x+(ph||0);c.quadraticCurveTo(q+A*0.4,y-A*1.5,q+A*2.3,y-A*1.5);c.quadraticCurveTo(q+A*3.4,y-A*1.1,q+A*2.7,y-A*0.5);c.quadraticCurveTo(q+A*3.1,y+A*0.15,q+A*4,y);}c.lineTo(1400,y+400);c.closePath();c.fillStyle=f||P.f;c.fill();c.strokeStyle=P.b;c.lineWidth=3;c.stroke();};
  // ---- barcos: merc (redondo, de vela) y larga (de remos)
  K.barco=(x,y,o)=>{o=o||{};K.en(x,y,o.s||1,o.d||1,o.rot||0,()=>{const lg=o.larga,A=lg?190:150;
    if(!o.sinmastil){K.lin([[0,0],[0,-230]],P.g,8);K.lin([[-96,-212],[96,-218]],P.g,6);
      if(o.floja)K.poli([[-90,-206],[-80,-150,-96,-92],[-50,-118,-20,-86],[16,-122,50,-84],[72,-116,92,-88],[78,-150,90,-210]],o.vela==='r'?P.r:P.b,P.l,2);
      else if(o.recogida)K.poli([[-92,-208],[-60,-190,0,-194],[60,-190,92,-214]],P.b,P.l,2);
      else{K.poli([[-92,-208],[-60,-150,-78,-76],[0,-54,84,-82],[124,-150,92,-212]],o.vela==='r'?P.r:P.b,P.l,2);for(let i=1;i<6;i++)K.lin([[-92+i*31,-209-i*0.8],[-70+i*33,-150,-78+i*27,-76+(i<4?i*5:(6-i)*6)]],P.l,1.6);for(let i=1;i<4;i++)K.lin([[-84+i*2,-206+i*32],[10,-196+i*36,100+i*3,-210+i*32]],P.l,1.4);}
      K.lin([[0,-228],[-A*0.82,-44]],P.g,2);K.lin([[0,-228],[A*0.82,-40]],P.g,2);}
    if(o.gente)for(let i=0;i<o.gente;i++){const q=-A*0.5+i*A/Math.max(1,o.gente-0.5);K.per(q,{s:0.9,y:-20,d:o.mira||1,barba:i%2,gorro:i%3===1?'pilos':null,b1:[40+i*9,80],cad:30});}
    if(lg){K.poli([[-A,-18],[-A-26,-60,-A-4,-104],[-A+6,-88],[-A-4,-52,-A+34,-34],[A-30,-34],[A-6,-48,A+6,-74],[A+18,-52],[A+14,-26,A+52,-6],[A+10,2],[0,30,-A,-18]],P.g,P.l,2.4);for(let i=0;i<11;i++)K.lin([[-A+44+i*29,-10],[-A+16+i*29,46]],P.b,3.4);K.lin([[-A+20,-22],[A-16,-20]],P.l,3);}
    else{K.poli([[-A,-34],[-A-22,-66,-A+4,-96],[-A-4,-64,-A+30,-46],[A-34,-44],[A-8,-50,A+12,-82],[A+14,-40,A-30,16],[0,42,-A+34,18],[-A+4,2,-A,-34]],P.g,P.l,2.4);for(let i=0;i<3;i++)K.lin([[-A+14+i*9,-24+i*14],[0,-8+i*15,A-12-i*12,-26+i*14]],P.l,2);K.lin([[-A+16,-30],[-A-18,34]],P.b,6);}
    K.cir(A-22,-26,lg?8:10,P.b,P.l,2,lg?5:7);K.cir(A-21,-26,3,P.l);});};
  K.anfora=(x,y,s,rot,f)=>K.en(x,y,s||1,1,rot||0,()=>{K.poli([[-5,0],[-22,-28,-20,-52],[-17,-64,-7,-68],[-7,-84],[7,-84],[7,-68],[17,-64,20,-52],[22,-28,5,0]],f||P.g,P.l,2);K.lin([[-7,-80],[-20,-80,-17,-60]],f||P.g,4);K.lin([[7,-80],[20,-80,17,-60]],f||P.g,4);K.lin([[-19,-46],[0,-41,19,-46]],P.l,1.8);});
  K.colum=(x,h,s)=>K.en(x,0,s||1,1,0,()=>{K.caja(-22,-10,44,10,P.g,P.l,1.5);K.poli([[-17,-10],[-13,-h+18],[13,-h+18],[17,-10]],P.g,P.l,1.5);for(const q of[-8,-2.7,2.7,8])K.lin([[q*1.2,-12],[q,-h+20]],P.l,1.4);K.poli([[-13,-h+18],[-24,-h+8],[24,-h+8],[13,-h+18]],P.g,P.l,1.5);K.caja(-27,-h,54,8,P.g,P.l,1.5);});
  K.casa=(x,w,h,o)=>{o=o||{};K.caja(x-w/2,-h,w,h,o.f||P.far,P.f,3);K.poli([[x-w/2-14,-h],[x,-h-w*0.2],[x+w/2+14,-h]],P.g,P.l,2);const nx=Math.max(1,Math.round(w/70)),ny=Math.max(0,Math.floor((h-110)/80));for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=x-w/2+(i+0.5)*w/nx;K.caja(a-13,-h+26+j*80,26,36,P.f,P.g,2);if(o.fuego)K.fuego(a,-h+62+j*80,0.55);}if(!o.sinpuerta)K.poli([[x-24,0],[x-24,-74],[x,-98,x+24,-74],[x+24,0]],P.f,P.g,3);};
  K.fuego=(x,y,s)=>K.en(x,y,s||1,1,0,()=>{K.poli([[-28,0],[-44,-36,-20,-62],[-20,-40,-10,-38],[-16,-78,8,-112],[2,-78,18,-66],[24,-80,20,-92],[46,-58,40,-26,28,0]],P.r,P.b,2.5);K.poli([[-12,0],[-16,-26,0,-50],[4,-32,14,-30],[18,-12,12,0]],P.b);});
  K.herma=(x,s)=>K.en(x,0,s||1,1,0,()=>{K.caja(-20,-12,40,12,P.g,P.l,1.5);K.poli([[-14,-12],[-16,-104],[16,-104],[14,-12]],P.b,P.l,1.6);K.caja(-25,-96,9,8,P.b,P.l,1);K.caja(16,-96,9,8,P.b,P.l,1);});
  K.mesa=(x,w,h)=>{K.caja(x-w/2,-h,w,9,P.g,P.l,1.6);for(const q of[-1,1])K.poli([[x+q*(w/2-16)-5,-h+9],[x+q*(w/2-16)+5,-h+9],[x+q*(w/2-8)+4,0],[x+q*(w/2-8)-4,0]],P.g,P.l,1.4);};
  K.rotulo=(x,y,t,tam)=>{c.save();c.font=(tam||26)+'px Marcellus, "Palatino Linotype", Georgia, serif';c.textAlign='center';c.fillStyle=K.ro?P.g:P.b;let w=0;const L=[...t],gap=(tam||26)*0.3;for(const q of L)w+=c.measureText(q).width+gap;let px=x-w/2;c.textAlign='left';for(const q of L){c.fillText(q,px,y);px+=c.measureText(q).width+gap;}c.restore();};
  return K;}
// ---------------------------------------------------------------- pintar la escena en un lienzo
function ctlPinta(cv,esc){const t0=performance.now(),r=cv.getBoundingClientRect(),dp=Math.min(2,window.devicePixelRatio||1),W=Math.max(200,Math.round(r.width*dp)),H=Math.max(120,Math.round(r.height*dp)),ro=MODE==='roma',P=ctlPal();cv.width=W;cv.height=H;
  const fr=Math.round(H*0.075),go=(c,w,h,pie)=>{const s=Math.min(w/1080,(h-pie*2)/415);c.fillStyle=P.f;c.fillRect(0,0,w,h);c.save();c.translate(w/2,h-pie-(h-pie*2)*0.03);c.scale(s,s);const K=ctlKit(c,P);K.alto=(h-pie*2)/s;K.ancho=w/s;const E=CTL_E[esc]||CTL_E.gente;
      try{E[0](K);}catch(e){CTL.err=esc+': '+String(e&&e.message||e).slice(0,120);}
      if(E[1])K.rotulo(0,-Math.min(470,K.alto*0.93)+12,E[1][ro?1:0]||'',ro?30:23);c.restore();};
  const x=cv.getContext('2d');
  if(!ro){go(x,W,H,fr);
    // la greca de los vasos, arriba y abajo
    const gr=y=>{x.fillStyle=P.f;x.fillRect(0,y,W,fr);x.strokeStyle=P.g;x.lineWidth=Math.max(1.4,fr*0.075);x.lineJoin='miter';const m=fr*0.16,a=fr-m*2,n=Math.max(4,Math.round(W/(a*1.25))),u=W/n;x.beginPath();for(let i=0;i<n;i++){const q=i*u;x.moveTo(q,y+m+a);x.lineTo(q+u*0.8,y+m+a);x.lineTo(q+u*0.8,y+m+a*0.25);x.lineTo(q+u*0.3,y+m+a*0.25);x.lineTo(q+u*0.3,y+m+a*0.62);x.lineTo(q+u*0.55,y+m+a*0.62);}
      for(let i=0;i<n;i++){const q=i*u;x.moveTo(q,y+m+a);x.lineTo(q,y+m);x.lineTo(q+u,y+m);x.lineTo(q+u,y+m+a);}x.stroke();};gr(0);gr(H-fr);}
  else{// teselas: se dibuja en pequeño y cada punto se convierte en una piedrecita algo torcida
    const q=Math.max(3,Math.round(Math.min(W/250,H/104))),w=Math.ceil(W/q),h=Math.ceil(H/q),o=document.createElement('canvas'),z=3;o.width=w*z;o.height=h*z;const c=o.getContext('2d',{willReadFrequently:true}),pie=6*z;go(c,w*z,h*z,pie);
    c.fillStyle=P.f;c.fillRect(0,0,w*z,pie);c.fillRect(0,h*z-pie,w*z,pie);c.fillStyle=P.g;for(const y of[0,(h-2)*z])c.fillRect(0,y,w*z,2*z);for(let i=0;i<w;i+=6)for(const s of[0,1]){c.beginPath();const y0=s?(h-2)*z:2*z,k=s?-1:1;c.moveTo(i*z,y0);c.lineTo((i+6)*z,y0);c.lineTo((i+3)*z,y0+k*3*z);c.closePath();c.fill();}
    const D=c.getImageData(0,0,w*z,h*z).data;let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){let R=0,G=0,B=0;for(let a=0;a<z;a++)for(let b=0;b<z;b++){const p=((j*z+a)*w*z+i*z+b)*4;R+=D[p];G+=D[p+1];B+=D[p+2];}const n=z*z,t=0.92+rn()*0.15;const k=(v,m,e)=>Math.min(255,v/n*m+e|0);x.fillStyle='rgb('+k(R,0.84,12)+','+k(G,0.83,11)+','+k(B,0.8,9)+')';x.fillRect(i*q,j*q,q+1,q+1);x.fillStyle='rgb('+k(R,t,0)+','+k(G,t,0)+','+k(B,t,0)+')';x.fillRect(i*q+rn()*0.7,j*q+rn()*0.7,q-0.9*dp,q-0.9*dp);}}
  CTL.ms=Math.round(performance.now()-t0);}

// ---------------------------------------------------------------- el cartel
function ctlDOM(){let o=$('cartel');if(o)return o;const s=document.createElement('style');s.textContent=
 '#cartel{position:fixed;inset:0;z-index:66;display:grid;place-items:center;background:rgba(10,7,5,.72);pointer-events:auto}#cartel[hidden]{display:none}'+
 '#cartel .hoja{width:min(96%,1680px);height:94%;display:grid;grid-template-rows:auto minmax(150px,1fr) auto;background:#1a130e;border:2px solid var(--clay);box-shadow:0 18px 60px rgba(0,0,0,.6);overflow:hidden;animation:ctlIn .28s ease-out}'+
 '@keyframes ctlIn{from{opacity:0;transform:scale(.965)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){#cartel .hoja{animation:none}}'+
 '#cartel .cab{display:flex;align-items:baseline;gap:14px;padding:12px 22px 10px;flex-wrap:wrap}#cartel h2{font-family:var(--f-display);font-size:clamp(1.3rem,2.5vw,2.1rem);color:var(--bone);margin:0;font-weight:400}#cartel .de{color:var(--clay-soft);font-style:italic;font-size:1.05rem}'+
 '#cartel .oir{margin-left:auto;background:none;border:1px solid rgba(217,135,74,.4);color:var(--bone);font-size:1.05rem;padding:2px 9px;cursor:pointer}'+
 '#cartel canvas{display:block;width:100%;height:100%;min-height:0}#cartel .vi{min-height:0;position:relative;overflow:hidden;border-block:1px solid rgba(217,135,74,.35)}#cartel .vi canvas{position:absolute;inset:0}'+
 '#cartel .pie{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:8px 30px;padding:14px 22px 18px;max-height:50vh;min-height:0;align-items:start}'+
 '#cartel .tx{overflow:auto;max-height:calc(50vh - 34px);line-height:1.5;font-size:1.12rem;color:var(--bone)}#cartel .tx p{margin:0 0 8px;max-width:72ch}#cartel .tx .sub{color:var(--clay-soft);font-size:.95rem;font-style:italic}'+
 '#cartel .op{display:flex;flex-direction:column;gap:8px;overflow:auto;max-height:calc(50vh - 34px);padding:2px}'+
 '#cartel .op button{text-align:left;display:flex;gap:12px;align-items:baseline;min-height:46px;padding:10px 14px;font-family:var(--f-body);font-size:1.1rem;line-height:1.3;color:var(--bone);background:rgba(241,232,216,.06);border:1px solid rgba(217,135,74,.5);cursor:pointer}'+
 '#cartel .op button:hover,#cartel .op button:focus-visible{background:rgba(217,135,74,.26);border-color:var(--clay);outline:none}#cartel .op .n{font-family:var(--f-display);color:var(--clay);min-width:1em}#cartel .op .sub{opacity:.75;font-size:.88em}'+
 '#cartel .op.quieto{opacity:.45;pointer-events:none}#cartel .ef{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 8px}#cartel .ef span{padding:3px 11px;border:1px solid rgba(207,224,168,.5);color:#cfe0a8;font-size:1rem}#cartel .ef .me{border-color:rgba(232,150,120,.6);color:#f0b49c}'+
 '@media (max-width:760px),(orientation:portrait){#cartel .pie{grid-template-columns:1fr;max-height:62vh;overflow:auto}#cartel .tx,#cartel .op{max-height:none;overflow:visible}#cartel .hoja{grid-template-rows:auto minmax(120px,1fr) auto}}'+
 '@media (max-height:520px) and (orientation:landscape){#cartel .hoja{width:99%;height:98%;grid-template-columns:1.05fr 1fr;grid-template-rows:auto minmax(0,1fr)}#cartel .cab{grid-column:1/-1;padding:6px 14px 4px}#cartel .pie{grid-template-columns:1fr;max-height:none;overflow:auto;padding:8px 14px}#cartel .tx,#cartel .op{max-height:none;overflow:visible;font-size:1rem}}';
  document.head.appendChild(s);o=document.createElement('div');o.id='cartel';o.hidden=true;o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-labelledby','ctlH');
  o.innerHTML='<div class="hoja"><div class="cab"><h2 id="ctlH"></h2><span class="de" id="ctlD"></span><button type="button" class="oir" id="ctlOir" title="Leer en voz alta" aria-label="Leer en voz alta">🔊</button></div><div class="vi"><canvas id="ctlV" aria-hidden="true"></canvas></div><div class="pie"><div class="tx" id="ctlB" aria-live="polite"></div><div class="op" id="ctlO"></div></div></div>';
  document.body.appendChild(o);   // fuera de #app: por encima de todos los letreros del juego y por debajo de la tarjeta de nivel
  $('ctlOir').onclick=()=>{try{accSpeak($('ctlH').textContent+'. '+$('ctlB').innerText);}catch(e){}};
  let rt=0;window.addEventListener('resize',()=>{if(!CTL.on)return;CTL.pide=true;clearTimeout(rt);rt=setTimeout(()=>{if(CTL.on)ctlPinta($('ctlV'),CTL.esc);},120);});return o;}
// lo que cambia con una decisión: dinero, horas y cualidades
function ctlFoto(){const q={};try{for(const k in qz())q[k]=qz()[k];}catch(e){}return{o:state.obols||0,h:(state.day||1)*24+clock.h,q};}
function ctlEfec(a){const b=ctlFoto(),L=[],ro=MODE==='roma',d=b.o-a.o,h=Math.round((b.h-a.h)*2)/2;
  if(d)L.push([(d>0?'+':'−')+Math.abs(d)+(ro?(Math.abs(d)===1?' sestercio':' sestercios'):(Math.abs(d)===1?' óbolo':' óbolos')),d<0]);
  if(h>0)L.push([(h===0.5?'media hora':h===1?'1 hora':String(h).replace('.',',')+' horas')+' más tarde',true]);
  for(const Q of QUAL){const n=(b.q[Q.k]||0)-(a.q[Q.k]||0);if(n>0)L.push(['+'+n+' '+qName(Q),false]);}
  return L.length?'<div class="ef">'+L.map(l=>'<span'+(l[1]?' class="me"':'')+'>'+l[0]+'</span>').join('')+'</div>':'';}
// jm: el botón cierra él solo si su función no abre nada (jmDlg); si no, cierra quien quiera cerrar (vmS)
function ctlSay(name,sub,html,btns,jm){const o=ctlDOM(),nuevo=!CTL.on;releasePointer();try{joy.x=joy.y=0;keys.run=keys.jump=false;}catch(e){}
  if(nuevo){CTL.on=true;CTL.ini=ctlFoto();CTL.log[CTL.esc]=(CTL.log[CTL.esc]||0)+1;CTL.tit=['',''];try{$('prompt').hidden=true;}catch(e){}}
  ui='cartel';CTL.n++;const ef=nuevo?'':ctlEfec(CTL.ini);if(!nuevo)CTL.ini=ctlFoto();
  let t=String(name||'').trim(),s=String(sub||'').trim();if(t==='·')t='';if(!t&&s){t=s;s='';}if(t)CTL.tit=[t,s];$('ctlH').textContent=CTL.tit[0];$('ctlD').textContent=CTL.tit[1];
  $('ctlB').innerHTML=ef+html;$('ctlB').scrollTop=0;const O=$('ctlO');O.innerHTML='';let k=1;
  for(const b of btns){if(!b)continue;const e=document.createElement('button');e.type='button';e.innerHTML='<span class="n">'+(k++)+'</span><span>'+(b[1]===(typeof vmBye!=='undefined'&&vmBye[1])?'Seguir':b[0])+'</span>';
    e.onclick=()=>{if(performance.now()-CTL.t0<420)return;const n=CTL.n;try{b[1]();}catch(x){CTL.err=String(x&&x.message||x).slice(0,120);console.warn(x);}if(CTL.on&&CTL.n===n&&(jm||ui==='play'))ctlCierra();};O.appendChild(e);}
  // un momento de espera: que la tecla o el clic con que andabas no elija por ti
  CTL.t0=performance.now();O.classList.add('quieto');const n=CTL.n;setTimeout(()=>{if(CTL.n!==n)return;O.classList.remove('quieto');const b=O.querySelector('button');if(b)b.focus({preventScroll:true});},450);
  o.hidden=false;if(nuevo){ctlPinta($('ctlV'),CTL.esc);try{if(aOK()){const t=AUD.ctx.currentTime;pluck(LYRE[1],t+0.01,0.06);pluck(LYRE[3],t+0.14,0.05);}}catch(e){}}
  try{acc3Dice(CTL.tit[0]+'. '+$('ctlB').innerText+' Opciones. '+[...O.children].map((b,i)=>(i+1)+': '+b.lastChild.textContent).join('. '));if(ACC.auto)accSpeak(CTL.tit[0]+'. '+$('ctlB').innerText);}catch(e){}}
function acc3Dice(t){if(ACC.sr&&typeof acc3Say==='function')acc3Say(t);}
function ctlCierra(){if(!CTL.on)return;const ef=ctlEfec(CTL.ini);CTL.on=false;$('cartel').hidden=true;CTL.ini=null;if(ui==='cartel')ui='play';try{updateStats();}catch(e){}if(ef)toast(ef.replace(/<\/span><span[^>]*>/g,' · ').replace(/<[^>]+>/g,''));}
// Esc: la última opción, que siempre es la de no comprometerse
function ctlTecla(e){if(!CTL.on)return;const B=$('ctlO').querySelectorAll('button'),n=parseInt(e.key,10);if(performance.now()-CTL.t0<420){e.preventDefault();return;}
  if(n>=1&&n<=9&&B[n-1]){e.preventDefault();B[n-1].click();return;}if(e.code==='Escape'&&B.length){e.preventDefault();B[B.length-1].click();return;}
  if(/^(Arrow(Up|Down)|KeyW|KeyS)$/.test(e.code)&&B.length){e.preventDefault();const i=[...B].indexOf(document.activeElement),d=/Up|KeyW/.test(e.code)?-1:1;B[(i+d+B.length)%B.length].focus();return;}
  if(e.code==='KeyE'&&!e.repeat){const b=document.activeElement;if(b&&b.parentNode===$('ctlO')){e.preventDefault();b.click();}}}
let ctlGo=0;
function ctlCon(esc,fn){if(typeof CVA!=='undefined'&&CVA.C)return;   /* (545) los sucesos de la ciudad no bajan a las cuevas */
  if(!CTL.ok||CTL.on)return fn();const lv=$('lvup');if(lv&&!lv.hidden){setTimeout(()=>{if(ui==='play'||lv&&!lv.hidden)ctlCon(esc,fn);},500);return;}   // antes se cierra la tarjeta de nivel, que tapa todo y se queda el teclado
  CTL.esc=esc;ctlGo=1;try{return fn();}finally{ctlGo=0;}}
if(CTL.ok){
  if(MODE!=='tebas'){const f=vmS;vmS=function(g,name,sub,html,btns){if(ctlGo||CTL.on)return ctlSay(name,sub,html,btns,false);return f.apply(this,arguments);};}
  {const f=jmDlg;jmDlg=function(g,name,title,html,opts){if(ctlGo||CTL.on)return ctlSay(title||name,title?name:'',html,opts,true);return f.apply(this,arguments);};}
  {const f=closeDialog;closeDialog=function(){const r=f.apply(this,arguments);ctlCierra();return r;};}}
function ctlReport(){return CTL.ok?'Carteles de sucesos: '+(Object.keys(CTL.log).map(k=>k+' ×'+CTL.log[k]).join(', ')||'ninguno todavía')+(CTL.ms?' · último dibujo '+CTL.ms+' ms':'')+(CTL.err?' · error: '+CTL.err:''):'Carteles de sucesos: apagados (?ctl=0)';}
