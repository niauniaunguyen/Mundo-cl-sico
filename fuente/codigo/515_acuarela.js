// ============================================================ ESTILO DE DIBUJO (29/12): CUADERNO EN ACUARELA CON CONTORNO FIRME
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
// De fábrica, acuarela ligera (v603, 03/01, a petición del usuario): quien ya había elegido otro estilo lo conserva. Menú › Ajustes › «Estilo de dibujo», o ?estilo=acuarela (?estilo=normal lo quita). Prefijo eaq; el gancho está en 400 y en 086.
// «var» a propósito: 086 y 400 preguntan por él antes de que exista.
var EAQ={ok:false,on:false,rt:null,rk:null,no:null,mk:null,mf:null,sk:null,sf:null,cam:null,v:new THREE.Vector2(),n:0,err:null,li:false,S:0.62,ri:null,ml:null,mi:null,sl:null,si:null,cmp:false};
try{EAQ.ok=renderer.capabilities.isWebGL2;const u=/[?&]estilo=(\w+)/.exec(location.search);const e=u?u[1]:(localStorage.getItem('nostos-estilo')||'ligera');EAQ.nue=!u&&!localStorage.getItem('nostos-estilo');EAQ.on=EAQ.ok&&(e==='acuarela'||e==='ligera');EAQ.li=EAQ.on&&e==='ligera';}catch(e){}
// ruido que se repite sin costura: R manchas, G grano del papel, B y A temblor de la línea
function eaqNoise(){const N=256,d=new Uint8Array(N*N*4),r=mulberry32(515);
  for(let c=0;c<4;c++){const o=new Float32Array(N*N);let amp=1;
    for(let f=c===1?64:c===0?4:8;f<=(c===1?256:64);f*=2){const g=new Float32Array(f*f);for(let i=0;i<g.length;i++)g[i]=r();
      for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x*f/N,v=y*f/N,i=u|0,j=v|0,s=u-i,t=v-j,a=s*s*(3-2*s),b=t*t*(3-2*t),i1=(i+1)%f,j1=(j+1)%f;
        o[y*N+x]+=amp*((g[j*f+i]*(1-a)+g[j*f+i1]*a)*(1-b)+(g[j1*f+i]*(1-a)+g[j1*f+i1]*a)*b);}amp*=0.5;}
    let mn=1e9,mx=-1e9;for(const q of o){if(q<mn)mn=q;if(q>mx)mx=q;}for(let i=0;i<o.length;i++)d[i*4+c]=255*(o[i]-mn)/(mx-mn);}
  const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;}
// (v580) Repaso a fondo. Tres pases, los mismos en los dos estilos (la ligera cambia el primero y el tamaño):
//  mk/ml  manchas: Kuwahara de ocho sectores redondos con pesos (la ligera, cuatro sectores de 4 lecturas) a media resolución;
//  mi     tinta: la línea y los cambios de color, a un canal cada uno; el pase final la sube borrosa y la afila, así no se ve en escalera;
//  mf     papel, aguadas y tinta.
// Lo que se repinta con el mundo (temblor de la línea, nubes) va pegado a la DIRECCIÓN en que se mira, no a la pantalla: al girar la cabeza no nada.
const EAQ_G=['float L(vec3 c){return dot(c,vec3(.3,.59,.11));}','float iz(vec2 u){float d=texture2D(tD,u).x*2.-1.;return (NF.y+NF.x-d*(NF.y-NF.x))/(2.*NF.x*NF.y);}'].join('\n');   // 1/z
function eaqInit(){if(EAQ.mf)return;EAQ.no=eaqNoise();
  const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.0,1.0);}',o={depthTest:false,depthWrite:false,toneMapped:false,fog:false,vertexShader:V,extensions:{derivatives:true}};
  EAQ.mk=new THREE.ShaderMaterial(Object.assign({uniforms:{tC:{value:null},px:{value:new THREE.Vector2()}},fragmentShader:[
    'uniform sampler2D tC;uniform vec2 px;varying vec2 v;',
    // cada lectura cuenta en los sectores hacia los que mira; al final pesan más los sectores lisos (sin escoger uno solo: eso dejaba cuadraditos)
    'void main(){vec4 m[8];vec3 s[8];for(int k=0;k<8;k++){m[k]=vec4(0.);s[k]=vec3(0.);}',
    ' for(int y=-3;y<=3;y++)for(int x=-3;x<=3;x++){vec2 q=vec2(float(x),float(y))/3.25;float d=dot(q,q);if(d>1.)continue;vec3 c=texture2D(tC,v+q*3.4*px).rgb;float w[8];float sm=0.,z,vx,vy;',
    '  vx=.33-1.1*q.x*q.x;vy=.33-1.1*q.y*q.y;z=max(0.,q.y+vx);w[0]=z*z;z=max(0.,-q.x+vy);w[2]=z*z;z=max(0.,-q.y+vx);w[4]=z*z;z=max(0.,q.x+vy);w[6]=z*z;',
    '  vec2 t=.70711*vec2(q.x-q.y,q.x+q.y);vx=.33-1.1*t.x*t.x;vy=.33-1.1*t.y*t.y;z=max(0.,t.y+vx);w[1]=z*z;z=max(0.,-t.x+vy);w[3]=z*z;z=max(0.,-t.y+vx);w[5]=z*z;z=max(0.,t.x+vy);w[7]=z*z;',
    '  for(int k=0;k<8;k++)sm+=w[k];float g=exp(-2.4*d)/max(sm,1e-4);for(int k=0;k<8;k++){float p=w[k]*g;m[k]+=vec4(c*p,p);s[k]+=c*c*p;}}',
    ' vec4 r=vec4(0.);for(int k=0;k<8;k++){float n=max(m[k].w,1e-4);vec3 a=m[k].rgb/n,b=abs(s[k]/n-a*a);float e=b.r+b.g+b.b,w=1./(1.+pow(900.*e,4.));r+=vec4(a*w,w);}gl_FragColor=vec4(r.rgb/max(r.w,1e-5),1.);}'].join('\n')},o));
  EAQ.ml=new THREE.ShaderMaterial(Object.assign({uniforms:EAQ.mk.uniforms,fragmentShader:[
    'uniform sampler2D tC;uniform vec2 px;varying vec2 v;vec4 bs;',
    'void sec(vec2 g){vec3 m=vec3(0.),s=vec3(0.);for(int i=0;i<2;i++)for(int j=0;j<2;j++){vec3 c=texture2D(tC,v+g*(vec2(float(i),float(j))*1.5+.25)*px).rgb;m+=c;s+=c*c;}m/=4.;s=abs(s/4.-m*m);float e=s.r+s.g+s.b,w=1./(1.+pow(700.*e,3.));bs+=vec4(m*w,w);}',
    'void main(){bs=vec4(0.);sec(vec2(-1.,-1.));sec(vec2(1.,-1.));sec(vec2(-1.,1.));sec(vec2(1.,1.));gl_FragColor=vec4(bs.rgb/max(bs.w,1e-5),1.);}'].join('\n')},o));
  const U={tC:{value:null},tK:{value:null},tD:{value:null},tI:{value:null},tN:{value:EAQ.no},px:{value:new THREE.Vector2()},R:{value:new THREE.Vector2()},NF:{value:new THREE.Vector2()},
    cP:{value:new THREE.Vector3()},cF:{value:new THREE.Vector3()},cX:{value:new THREE.Vector3()},cY:{value:new THREE.Vector3()},no:{value:0},e:{value:1},ga:{value:1},du:{value:0}};
  // ---- la tinta. 1/z es recto en cualquier plano: su segunda diferencia solo salta en siluetas y aristas
  EAQ.mi=new THREE.ShaderMaterial(Object.assign({uniforms:U,fragmentShader:[
    'uniform sampler2D tC,tD,tK;uniform vec2 px,R,NF;uniform vec3 cP,cF,cX,cY;uniform float e;varying vec2 v;',EAQ_G,
    'float al(vec2 u){return cP.y+(cF.y+(u.x*2.-1.)*cX.y+(u.y*2.-1.)*cY.y)/iz(u);}',
    'void main(){float c=iz(v),z=1./c,w=max(1.,mix(1.7,.9,smoothstep(5.,55.,z))*e/(px.y*R.y));vec2 a=vec2(w,0.)*px,b=vec2(0.,w)*px;',
    ' float r=iz(v+a),l=iz(v-a),t=iz(v+b),d=iz(v-b),k=max(abs(r+l-2.*c),abs(t+d-2.*c))/c,o=smoothstep(.030,.072,k);',
    // suelo contra suelo (el borde de un camino, una orilla): el escalón es de centímetros y los dos lados son llanos; ahí no hay línea, solo cambia el color
    ' if(o>.0&&z<140.){float h=al(v),ht=al(v+b),hd=al(v-b),t2=al(v+2.*b),d2=al(v-2.*b),zt=1./t,zd=1./d,s=2.*w*px.y*length(cY)*z,dz=abs(zt-zd);',
    '  float ll=step(abs(ht-t2),.3*s+.5*abs(zt-1./iz(v+2.*b)))*step(abs(hd-d2),.3*s+.5*abs(zd-1./iz(v-2.*b)))*step(max(max(abs(ht-h),abs(hd-h)),max(abs(al(v+a)-h),abs(al(v-a)-h))),.22+.25*dz)*step(dz,.55*z);o*=1.-ll*(1.-smoothstep(90.,140.,z));}',
    // un tallo o una hoja más finos que el trazo: con línea a los dos lados quedaban en palo negro
    ' o*=1.-.62*max(smoothstep(.02,.06,min(c-r,c-l)/c),smoothstep(.02,.06,min(c-t,c-d)/c));',
    ' float ow=max(1.3,w*.8);vec2 g=vec2(ow,0.)*px,h2=vec2(0.,ow)*px;o*=smoothstep(.6,.98,min(texture2D(tC,v).a,min(min(texture2D(tC,v+g).a,texture2D(tC,v-g).a),min(texture2D(tC,v+h2).a,texture2D(tC,v-h2).a))));',
    ' vec2 p=vec2(3.*e,0.)/R,q=vec2(0.,3.*e)/R;vec3 k0=texture2D(tK,v).rgb,A=texture2D(tK,v+p).rgb,B=texture2D(tK,v-p).rgb,C=texture2D(tK,v+q).rgb,D=texture2D(tK,v-q).rgb;',
    // el pigmento se posa en el borde de la mancha, por dentro: donde el centro es más oscuro que su alrededor
    ' gl_FragColor=vec4(o,smoothstep(.10,.46,length(A-B)+length(C-D)),clamp(L(A+B+C+D)*.25-L(k0),0.,.25)*4.,1.);}'].join('\n')},o));
  EAQ.mf=new THREE.ShaderMaterial(Object.assign({uniforms:U,fragmentShader:[
    'uniform sampler2D tC,tK,tD,tN,tI;uniform vec2 px,R,NF;uniform vec3 cP,cF,cX,cY;uniform float no,e,ga,du;varying vec2 v;',EAQ_G,
    // con poca luz (amanecer, atardecer, lluvia) el pintor no oscurece el papel: aclara los tonos y cambia los colores
    'vec3 G(vec3 c,float g){float q=L(c);return min(vec3(1.),c*(1.-pow(1.-min(q,.99),g))/max(q,.003));}',
    'vec3 RY(vec2 q){return cF+(q.x*2.-1.)*cX+(q.y*2.-1.)*cY;}float S(float a,float b,float x){return 1.-smoothstep(a,b,x);}',
    'void main(){vec2 s=v*R/e;',   // e: píxeles por punto de 900 de alto; el papel mide lo mismo en cualquier pantalla
    ' vec3 D=cF+(v.x*2.-1.)*cX+(v.y*2.-1.)*cY,r=normalize(D);float a1=atan(r.z,r.x)*.15915494,a2=fract(a1);vec2 sp=vec2(fwidth(a1)<=fwidth(a2)+1e-5?a1:a2,asin(clamp(r.y,-1.,1.))*.15915494);',
    ' vec4 nj=texture2D(tN,sp*12.);vec2 u=v+(nj.ba-.5)*2.6*e/R;float dp=texture2D(tD,u).x,c=iz(u),z=1./c;bool sky=dp>.9999995;vec3 P=cP+D*z;',
    ' float far=sky?1.:smoothstep(60.,1100.,z),g=texture2D(tN,s/230.).g,g2=texture2D(tN,s/97.).g;',
    ' float gn=sky?1.:ga;vec3 nb=sky?vec3(0.):mix(vec3(.050,.042,.050),vec3(.022,.026,.038),no),k0=G(texture2D(tK,u).rgb,gn)+nb,h=G(texture2D(tC,v).rgb,gn)+nb,k=mix(h,k0,(smoothstep(2.2,9.,z)*.55+.45)*mix(1.,.72,smoothstep(40.,160.,z)));float l=L(k);k=max(vec3(0.),mix(vec3(l),k,mix(1.16+.34*far,.72,no)));',
    ' float mx=max(k.r,max(k.g,k.b));vec3 hu=pow(clamp(k/max(mx,.08),0.,1.),vec3(1.15));',
    // los verdes, de tierra y savia: el verde lima de las praderas no existe en una caja de acuarelas
    ' hu=mix(hu,hu*vec3(.92,.86,.80)+vec3(.07,.02,.09),smoothstep(.02,.30,hu.g-max(hu.r*.96,hu.b)));hu=mix(hu,vec3(.80,.77,.50),.72*smoothstep(.22,.55,min(hu.r,hu.g)-hu.b)*smoothstep(-.10,.04,hu.g-hu.r));',
    // de noche, papel azul; donde llega una luz de aceite, el papel vuelve a ser cálido
    ' float wl=no*smoothstep(.03,.22,k.r-k.b)*smoothstep(.16,.50,l);vec3 pp=vec3(.968,.938,.866)*(.955+.075*g)*mix(vec3(1.),mix(vec3(.45,.51,.68),vec3(1.,.86,.60),wl),no),o;',
    ' vec4 In=vec4(0.);{vec2 a4=.62*px,b4=vec2(a4.x,-a4.y);In=.25*(texture2D(tI,u+a4)+texture2D(tI,u-a4)+texture2D(tI,u+b4)+texture2D(tI,u-b4));}',
    ' if(sky){float n1=texture2D(tN,sp*vec2(6.,9.)).r,n2=texture2D(tN,sp*vec2(17.,23.)+.3).r,nb=n1*.7+n2*.3+.10*(nj.r-.5),up=smoothstep(-.02,.60,r.y);',
    // cielo: aguada mojada que se carga hacia lo alto, y nubes que son papel sin pintar, con la panza gris
    '  float cl=smoothstep(.47,.66,nb)*smoothstep(.0,.10,r.y),pa=smoothstep(.40,.56,nb)*(1.-cl);vec3 bl=mix(mix(vec3(.62,.78,.88),vec3(.30,.54,.80),up),mix(vec3(.97,.72,.52),vec3(.56,.56,.78),smoothstep(.0,.75,up)),du*.85);float gr=(1.-smoothstep(.02,.16,mx-min(k.r,min(k.g,k.b))))*(1.-smoothstep(.60,.78,l));',
    '  vec3 ik=mix(mix(bl,hu,.10+.66*smoothstep(.05,.26,k.r-k.b)),vec3(.66,.68,.74),gr*.7);float dd=(.20+.48*up+.16*(n2-.5))*(1.-.88*cl)+.10*pa;ik=mix(ik,vec3(.62,.62,.74),.5*pa*(1.-gr));',
    '  float st=no*smoothstep(.05,.30,l-L(k0)*.9+.5*max(0.,L(h)-L(k0)));vec3 ni=mix(vec3(.20,.25,.44),vec3(.34,.40,.58),(1.-up)*.8);float dn2=.80+.10*up-.12*cl+.10*(n2-.5);',
    '  o=pp*mix(vec3(1.),mix(ik,ni,no),clamp(mix(dd,dn2,no),0.,1.));o=mix(o,vec3(.98,.95,.84),clamp(max(st,no*smoothstep(.30,.75,L(h))),0.,1.));In.r*=.0;}',
    ' else{vec4 w4=texture2D(tN,(P.xz+P.y*vec2(.8,.55))*.021);float m1=w4.r-.5,m3=texture2D(tN,(P.zx+P.y*vec2(.7,-.6))*.083+.4).r-.5,m2=texture2D(tN,(P.zx+P.y*vec2(.6,.9))*.0043).r-.5,l2=clamp(l/mix(1.,.40,no),0.,1.)+(.12*m1+.06*m2+.05*m3*(1.-far))*(1.-.5*far);',
    // la aguada en cuatro capas: el borde de cada una es irregular porque lo mueve la mancha del papel, no la pantalla
    '  float dn=.15+.09*S(.82,.89,l2)*(1.-no)+.16*S(.61,.68,l2)+.18*S(.39,.46,l2)+.17*S(.16,.24,l2);',
    // y charcos de aguada que secaron con borde: el suelo y las paredes lisas dejan de ser un plano vacío
    '  {float q1=abs(m1-.03),q3=abs(m3-.05);dn+=(1.-.75*far)*(.09*smoothstep(.015,.04,m1)+.07*smoothstep(-.10,-.14,m1)+.07*smoothstep(.04,.07,m3)*(1.-smoothstep(30.,90.,z))+.08*S(.0,.022,q1)*(1.-smoothstep(50.,160.,z))+.055*S(.0,.02,q3)*(1.-smoothstep(20.,60.,z)));}',
    '  float oc=0.;if(z<260.){vec2 o1=vec2(13.,0.)*e/R,o2=vec2(8.,8.)*e/R,o3=vec2(8.,-8.)*e/R;oc=(smoothstep(.03,.40,(iz(u+o1)+iz(u-o1)-2.*c)/c)*.4+smoothstep(.03,.40,(iz(u+o2)+iz(u-o2)-2.*c)/c)*.3+smoothstep(.03,.40,(iz(u+o3)+iz(u-o3)-2.*c)/c)*.3)*(1.-smoothstep(120.,260.,z));}',
    '  float cla=smoothstep(.55,.80,l2)*(1.-no),lr=L(texture2D(tK,u).rgb);dn+=cla*(.13*S(.58,.84,lr)+.30*oc)+(1.-cla)*.10*oc;',
    '  vec3 ink=mix(hu*mix(vec3(1.),vec3(1.04,.90,.88),du*.7),mix(vec3(.42,.42,.60),vec3(.50,.38,.58),du),(.40+.16*S(.04,.26,l2)*(1.-no))*S(.10,.60,l2));ink=mix(ink,vec3(.52,.54,.62),(1.-no)*S(.03,.16,mx-min(k.r,min(k.g,k.b)))*S(.45,.86,l2)*.8);if(cla>.01){vec2 c0=(floor(v/px)+.5)*px,c1=c0+vec2(2.*px.x,0.),c2=c0+vec2(0.,2.*px.y);vec3 p0=RY(c0)/iz(c0),nn=cross(RY(c1)/iz(c1)-p0,RY(c2)/iz(c2)-p0);float su=smoothstep(.84,.96,abs(nn.y)/max(length(nn),1e-9))*(1.-smoothstep(90.,240.,z))*step(.6,length(p0));ink=mix(ink,hu*vec3(.84,.79,.76),cla*.8);ink=mix(ink,hu*vec3(.90,.76,.56),cla*su*.9);dn+=cla*su*.20;ink=mix(ink,vec3(.56,.53,.60),.6*oc*cla);}',   // la sombra es azul y violeta, no negra
    '  float jt=clamp((L(k0)-L(h)-.010)*mix(2.7,4.2,cla),0.,mix(.34,.27,cla))*(1.-smoothstep(40.,160.,z));ink=mix(ink,vec3(.56,.47,.41),clamp(jt*4.,0.,.7)*cla);dn+=jt+.26*m1*(1.-.6*far)+.16*m2+(.10*In.g+.30*In.b)*(1.-.6*far);',
    '  dn=min(max(dn,.24*far),mix(mix(.84,.80,no),.52,smoothstep(40.,420.,z)))+far*(1.-no)*clamp((.80-l)*.7,0.,.16);ink=mix(ink,mix(vec3(.46,.58,.74),vec3(.30,.36,.56),no),far*.46);',
    '  dn*=1.-.26*(g2-.5)*(1.+dn);o=pp*mix(vec3(1.),ink,clamp(dn*1.16,0.,1.));o*=1.-.30*(1.-.6*no)*S(.03,.18,l2)*(1.-smoothstep(15.,220.,z))-.10*dn*g;o+=wl*vec3(.10,.05,.0)*(1.-dn);}',
    // la tinta: sepia, con presión que varía, más clara cuanto más lejos
    ' float t=smoothstep(.20,.64,In.r)*(.72+.42*texture2D(tN,sp*5.+.37).r)*mix(mix(.96,.60,smoothstep(10.,70.,z)),.40,smoothstep(70.,300.,z));float ve=sky?0.:smoothstep(.02,.14,hu.g-max(hu.r*.97,hu.b))*(1.-no);t*=1.-.45*ve;if(!sky)t=max(t,smoothstep(.45,1.,In.g)*.26*(1.-smoothstep(8.,40.,z)));',
    // donde todo es borde (matas, hierba, juncos) la tinta se apelmazaba en un erizo negro: ahí, medio trazo
    ' {vec2 f1=5.*e/R,f2=vec2(f1.x,-f1.y);vec4 f4=vec4(texture2D(tI,u+f1).r,texture2D(tI,u-f1).r,texture2D(tI,u+f2).r,texture2D(tI,u-f2).r);t*=(1.-.72*smoothstep(.10,.42,min(min(f4.x,f4.y),min(f4.z,f4.w))))*(1.-.62*smoothstep(.22,.55,dot(f4,vec4(.25))));}',
    '  if(sky)t=max(t,(1.-no)*smoothstep(.12,.40,L(k0)-L(h)));',   // los letreros y señales que no dejan profundidad (el «!» de un encargo), también a tinta
    ' o=mix(o,mix(mix(vec3(.20,.135,.105),hu*vec3(.34,.36,.30),ve*.8),vec3(.07,.075,.14),no),clamp(t,0.,.94));',
    // las letras (554): su superficie llega con el canal alfa a 0,25. Se comparan con el color de su alrededor y se repasan a pincel:
    // las oscuras, con su propio color cargado de tinta; las claras (dorado o blanco sobre piedra oscura), dejando el papel
    ' float ta=texture2D(tC,v).a;if(!sky&&ta<.46&&z<48.){vec2 f=mix(4.5,3.,smoothstep(6.,20.,z))*px,f2=vec2(f.x,-f.y);vec3 q=G(.25*(texture2D(tK,v+f)+texture2D(tK,v-f)+texture2D(tK,v+f2)+texture2D(tK,v-f2)).rgb,gn)+nb;',
    '  float lq=L(q),lh=L(h),w=(1.-smoothstep(.30,.46,ta))*smoothstep(.06,.16,ta)*(1.-smoothstep(26.,48.,z)),dl=(lq-lh)/max(lq,.12),sa=max(h.r,max(h.g,h.b));vec3 tn=mix(vec3(.16,.11,.085),pow(h/max(sa,.05),vec3(2.2))*.62,smoothstep(.25,.6,(sa-min(h.r,min(h.g,h.b)))/max(sa,.05)));',
    '  o=mix(o,tn,w*smoothstep(.035,.17,dl)*.93);o=mix(o,pp*mix(vec3(1.),hu,.35),w*smoothstep(.07,.26,-dl)*.85);}',
    // el margen: la aguada se acaba antes de llegar al borde del papel, como en un cuaderno
    ' vec2 b=min(v,1.-v)*R/e;float bn=texture2D(tN,s/520.).r-.5,bf=min(b.x,b.y)+30.*bn+7.*(g2-.5),br=smoothstep(3.,15.,bf);o*=1.-.10*(1.-no)*smoothstep(3.,9.,bf)*S(9.,24.,bf);gl_FragColor=vec4(mix(pp,o,br),1.);}'].join('\n')},o));
  const mk=m=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),s=new THREE.Scene();q.frustumCulled=false;s.add(q);return s;};EAQ.sk=mk(EAQ.mk);EAQ.sl=mk(EAQ.ml);EAQ.si=mk(EAQ.mi);EAQ.sf=mk(EAQ.mf);EAQ.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);}
function eaqRT(o,w,h,dep){if(o){if(o.width!==w||o.height!==h)o.setSize(w,h);return o;}
  const t=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:!!dep,stencilBuffer:false});t.texture.generateMipmaps=false;
  if(dep){t.depthTexture=new THREE.DepthTexture(w,h);t.depthTexture.type=THREE.UnsignedIntType;t.depthTexture.minFilter=t.depthTexture.magFilter=THREE.NearestFilter;}return t;}
// lo llama el dibujo de 400, ya sin destino puesto
function eaqDraw(R,self,args){eaqInit();const v=renderer.getDrawingBufferSize(EAQ.v),li=EAQ.li,s=Math.min(ESN.act?Math.min(1,ESN.s):1,li?EAQ.S:1),w=Math.max(2,Math.round(v.x*s)),h=Math.max(2,Math.round(v.y*s));
  EAQ.rt=eaqRT(EAQ.rt,w,h,true);EAQ.rk=eaqRT(EAQ.rk,Math.max(1,w>>1),Math.max(1,h>>1));EAQ.rt.texture.encoding=renderer.outputEncoding;EAQ.ri=eaqRT(EAQ.ri,w,h);
  let r;try{renderer.setRenderTarget(EAQ.rt);r=R.apply(self,args);}finally{renderer.setRenderTarget(null);}
  const I=renderer.info,ar=I.autoReset,ac=renderer.autoClear,base=typeof RLT!=='undefined'&&RLT.L[0]?RLT.L[0].fn:R,K=EAQ.mk.uniforms,F=EAQ.mf.uniforms;I.autoReset=false;renderer.autoClear=false;
  try{K.tC.value=EAQ.rt.texture;K.px.value.set(1/EAQ.rk.width,1/EAQ.rk.height);renderer.setRenderTarget(EAQ.rk);base.call(renderer,li?EAQ.sl:EAQ.sk,EAQ.cam);renderer.setRenderTarget(null);
    F.tC.value=EAQ.rt.texture;F.tK.value=EAQ.rk.texture;F.tD.value=EAQ.rt.depthTexture;F.px.value.set(1/w,1/h);F.R.value.copy(v);F.e.value=v.y/900;F.NF.value.set(camera.near,camera.far);
    {const m=camera.matrixWorld.elements,p=camera.projectionMatrix.elements,a=1/p[0],b=1/p[5],q=p[8]*a,t=p[9]*b;F.cP.value.set(m[12],m[13],m[14]);F.cX.value.set(m[0]*a,m[1]*a,m[2]*a);F.cY.value.set(m[4]*b,m[5]*b,m[6]*b);F.cF.value.set(-m[8]+m[0]*q+m[4]*t,-m[9]+m[1]*q+m[5]*t,-m[10]+m[2]*q+m[6]*t);}
    {const f=scene.fog&&scene.fog.color,q=f?f.r*0.3+f.g*0.59+f.b*0.11:1,k=clamp((0.42-q)/0.3,0,1);let n=k*k*(3-2*k);try{if(INT2.in)n=scene.fog.far<60?Math.max(n,0.8):n*0.3;}catch(e){}F.no.value=n;
     // luz que recibe un suelo llano: con la de mediodía, 1; con menos, ga aclara el dibujo. du: sol a ras del horizonte
     const Y=c=>c.r*0.3+c.g*0.59+c.b*0.11,E=(hemi.intensity*Y(hemi.color)+sun.intensity*Y(sun.color)*Math.max(0,LIGHTDIR.y))*renderer.toneMappingExposure,fu=!INT2.in;
     F.ga.value=fu?1+(clamp(Math.pow(1.5/Math.max(0.1,E),0.75),1,4)-1)*(1-n):1;F.du.value=fu?clamp(1-Math.abs(SUNDIR.y-0.03)/(SUNDIR.y<0.03?0.34:0.22),0,1)*(1-n):0;}   // un interior o una leyenda con niebla gris no es de noche
    renderer.setRenderTarget(EAQ.ri);F.tI.value=null;base.call(renderer,EAQ.si,EAQ.cam);renderer.setRenderTarget(null);F.tI.value=EAQ.ri.texture;
    base.call(renderer,EAQ.sf,EAQ.cam);}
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
function eaqLi(){GFXU.uLi.value=EAQ.on?1:0;   // (v580) también en la completa: el grano y el relieve de las texturas, de cerca, se veían como una foto debajo de la aguada
  GFXU.uTi.value=EAQ.on?1:0;
  try{if(AQ.started&&!ACC.lite)aqApply();else{if(!EAQ_T.R){EAQ_T.R=TLOD.R;EAQ_T.m=TLOD.max;}const k=EAQ.on&&EAQ.li?0.6:1;TLOD.R=EAQ_T.R*k;TLOD.max=Math.round(EAQ_T.m*k);}}catch(e){}}
{const f=aqApply;aqApply=function(){const r=f.apply(this,arguments);try{if(EAQ.on&&EAQ.li){TLOD.R*=0.6;TLOD.max=Math.round(TLOD.max*0.6);}}catch(e){}return r;};}
if(EAQ.on)eaqLi();
function eaqSet(m){m=m===true?'acuarela':m||'normal';if(!EAQ.ok)m='normal';eaqPon(m);try{localStorage.setItem('nostos-estilo',m);}catch(e){}
  toast(m==='normal'?'Dibujo normal.':'<span class="label">'+(m==='ligera'?'Acuarela ligera':'Cuaderno en acuarela')+'</span><br>'+(m==='ligera'?'La misma página con menos trabajo para el ordenador. ':'')+(MODE==='tebas'?'Para cambiarlo: al pie del Diario, «Estilo de dibujo».':'Para cambiarlo: Menú, Ajustes, «Estilo de dibujo».'));}
// a quien ya jugaba con el dibujo normal sin haberlo elegido, se le dice una vez
if(EAQ.on&&EAQ.nue){const h=setInterval(()=>{if(!state||ui!=='play')return;clearInterval(h);try{localStorage.setItem('nostos-estilo',eaqModo());}catch(e){}if((state.day||1)>1||(state.lessons||[]).length>3)toast('<span class="label">El mundo, en acuarela</span><br>Ahora el juego empieza así. Si prefieres el dibujo de antes: '+(MODE==='tebas'?'al pie del Diario':'Menú, Ajustes')+', «Estilo de dibujo».');},4000);}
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
  l.insertBefore(B('1','Estilo de dibujo: '+EAQ_N[eaqModo()],()=>{eaqSet(M[(M.indexOf(eaqModo())+1)%3]);gmRender();}),l.firstChild);}catch(e){console.warn('acuarela menú',e);}return r;};}
// Tebas no tiene el menú de Ajustes: los dos botones van al pie del diario (J)
if(EAQ.ok){const f=renderJournal;renderJournal=function(){const r=f.apply(this,arguments);if(MODE!=='tebas')return r;try{const B=$('jBody');if(B&&!B.querySelector('[data-eaq]')){const p=document.createElement('p');p.setAttribute('data-eaq','1');p.className='sub';p.style.cssText='border-top:1px solid rgba(160,120,60,.35);margin-top:18px;padding-top:10px';
  const b=(t,fn)=>{const x=document.createElement('button');x.type='button';x.style.cssText='font:inherit;padding:4px 12px;margin:0 8px 6px 0';x.textContent=t;x.onclick=fn;p.appendChild(x);},M=['normal','acuarela','ligera'];
  b('Estilo de dibujo: '+EAQ_N[eaqModo()],()=>{eaqSet(M[(M.indexOf(eaqModo())+1)%3]);renderJournal();});b('Comparar la fluidez de los tres estilos (1 minuto)',()=>{closeModals();eaqCompara();});B.appendChild(p);}}catch(e){console.warn('acuarela diario',e);}return r;};}
// los rótulos sin caja eran blancos sobre cielo: sobre papel van en tinta
{const st=document.createElement('style');st.textContent='body.eaqOn #zone,body.eaqOn #zone *,body.eaqOn #hud .top,body.eaqOn #clock,body.eaqOn #clock *{color:#2a1a12!important;text-shadow:0 0 3px #f6eedb,0 0 8px #f6eedb,0 0 14px #f6eedb!important}';document.head.appendChild(st);
 setInterval(()=>{document.body.classList.toggle('eaqOn',!!(EAQ.on&&EAQ.no&&state&&EAQ.mf.uniforms.no.value<0.5));},500);}
// (v580) el polvo, las hojas y las chispas eran cuadraditos: los puntos sin imagen llevan ahora una redonda, en los tres estilos
{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');const d=g.createRadialGradient(16,16,5,16,16,15);d.addColorStop(0,'rgba(255,255,255,1)');d.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=d;g.fillRect(0,0,32,32);const t=new THREE.CanvasTexture(c);
 const f=()=>{for(const o of scene.children)if(o.isPoints&&o.material.isPointsMaterial&&!o.material.map&&o.material.sizeAttenuation&&!o.userData.eaqR){o.userData.eaqR=1;o.material.map=t;if(!o.material.transparent)o.material.alphaTest=0.4;o.material.needsUpdate=true;}};setInterval(()=>{try{if(state&&!document.hidden)f();}catch(e){}},4000);}
function eaqReport(){return'Estilo acuarela: '+(!EAQ.ok?'este equipo no puede (falta WebGL2)':EAQ.on?EAQ_N[eaqModo()]:'apagado')+(EAQ.res?' · comparación (FPS): '+JSON.stringify(EAQ.res):'')+' · imágenes '+EAQ.n+(EAQ.rt?' · '+EAQ.rt.width+'×'+EAQ.rt.height:'')+(EAQ.err?' · error: '+EAQ.err:'');}
