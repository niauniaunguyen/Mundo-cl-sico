// ============================================================ PERSONAS MÁS VIVAS Y MÁS VARIADAS (4/12, ronda 12 de los modelos)
// 1. Variantes de Blender (personajes.py, VAR): en Atenas, el anciano (canoso, barba larga, bastón), el joven afeitado, el esclavo
//    (descalzo, sin pilos) y la anciana; en Roma, el anciano (senex) y el esclavo (servus). Cada transeúnte que tendría la figura de
//    ciudadano, obrero, mujer, togado o tunicado puede llevar en su lugar una variante (siempre la misma para la misma persona).
//    Quien lleva bastón (cfg.staff) pasa a ser el anciano, que lo trae en la mano.
// 2. La ropa se mueve con el viento: el código ya estaba (269) pero dentro de «#ifdef USE_COLOR_ALPHA», que con colores de vértice sin
//    transparencia no se define nunca: no se movía. Ahora sí, y el bajo de los mantos algo más.
// 3. Al hablar con alguien, mueve la boca mientras aparece texto nuevo (solo esa persona: se le da una copia de su material).
const PJV={atenas:{ciudadano:[['anciano',0.22],['joven',0.22]],obrero:[['esclavo',0.35]],mujer:[['anciana',0.2]]},roma:{togado:[['senex',0.25]],tunicado:[['servus',0.3]]}};
const PJV_BASE={anciano:'ciudadano',joven:'ciudadano',esclavo:'obrero',anciana:'mujer',senex:'togado',servus:'tunicado'};
const PVV={t:{value:0},talk:null,until:0,n:0,talkN:0};
try{for(const m in PJV)for(const b in PJV[m])for(const[v]of PJV[m][b]){if(BP_MODE[m].indexOf(v)<0)BP_MODE[m].push(v);if(typeof BP_CAP!=='undefined'&&BP_CAP[b]!==undefined)BP_CAP[v]=BP_CAP[b];}}catch(e){console.warn('pjv',e);}
function pjvHash(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h;}
{const f=bpKind;bpKind=function(c){const r=f.apply(this,arguments);try{if(!r)return r;const L=(PJV[MODE]||{})[r];
  if(c&&c.staff&&r==='ciudadano'&&MODE==='atenas')return 'anciano';
  if(!L)return r;let x=(pjvHash(r+JSON.stringify(c||{}))%1000)/1000;for(const[v,p]of L){if(x<p)return v;x-=p;}}catch(e){}return r;};}
// las figuras planas de lejos (270): la variante usa la de su tipo base
setInterval(()=>{try{if(typeof IMB==='undefined')return;for(const v in PJV_BASE){const b=PJV_BASE[v];if(!IMB.tex[v]&&IMB.tex[b])IMB.tex[v]=IMB.tex[b];}}catch(e){}},3000);
// ---------- sombreador de la figura de una malla: viento arreglado y boca
function pvFemale(k){return k==='mujer'||k==='romana'||k==='anciana';}
{const f=bp1Mat;bp1Mat=function(kind,c){const m=f.apply(this,arguments);try{if(m&&!m.userData.pvOK){m.userData.pvOK=1;const f0=m.onBeforeCompile;
  m.userData.uTalk={value:0};m.userData.uMY={value:pvFemale(kind)?1.455:1.50};
  m.onBeforeCompile=function(sh,r){f0.call(this,sh,r);const u=this.userData;sh.uniforms.uTalk=u.uTalk;sh.uniforms.uMY=u.uMY;sh.uniforms.uTT=PVV.t;
    sh.vertexShader='uniform float uTalk;uniform float uMY;uniform float uTT;\n'+sh.vertexShader.replace('#ifdef USE_COLOR_ALPHA\nif(color.r>0.25)','#if defined(USE_COLOR)||defined(USE_COLOR_ALPHA)\nif(color.r>0.25)')
      .replace('*0.03*(0.35+uWS)','*0.04*(0.45+uWS)')
      .replace('#include <skinning_vertex>','#include <skinning_vertex>\n#if defined(USE_COLOR)\nif(uTalk>0.0&&color.b<0.75&&color.g>0.75&&abs(position.x)<0.045&&position.z>0.03){float d=uMY-position.y;if(d>-0.004&&d<0.04){transformed.y-=uTalk*(0.5+0.5*sin(uTT*15.0))*0.008*clamp(1.0-abs(d-0.014)/0.03,0.0,1.0);}}\n#endif');};
  m.customProgramCacheKey=()=>'bp1pv';PVV.n++;}}catch(e){console.warn('pv',e);}return m;};}
function pvMesh(o){let me=null;if(o&&o.g)o.g.traverse(x=>{if(!me&&x.isSkinnedMesh&&x.material&&x.material.userData&&x.material.userData.pvOK)me=x;});return me;}
function pvStart(n){pvStop();try{const o=npcObjs.find(q=>q.data===n);const me=pvMesh(o);if(!me)return;const m=me.material,c=m.clone();
  c.userData=Object.assign({},m.userData,{uTalk:{value:0}});c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;
  me.material=c;PVV.talk={me,orig:m,c};PVV.until=performance.now()+3500;PVV.talkN++;}catch(e){}}
function pvStop(){const T=PVV.talk;if(!T)return;try{T.me.material=T.orig;T.c.dispose();}catch(e){}PVV.talk=null;}
{const f=openDialog;openDialog=function(n){const r=f.apply(this,arguments);try{if(dlg&&dlg.n===n)pvStart(n);}catch(e){}return r;};}
{const f=closeDialog;closeDialog=function(){pvStop();return f.apply(this,arguments);};}
try{const d=$('dialog');if(d)new MutationObserver(()=>{if(PVV.talk)PVV.until=performance.now()+3000;}).observe(d,{childList:true,subtree:true,characterData:true});}catch(e){}
{const f=gfTick;gfTick=function(dt){const r=f.apply(this,arguments);try{PVV.t.value+=dt;const T=PVV.talk;if(T){const on=performance.now()<PVV.until;T.c.userData.uTalk.value+=((on?1:0)-T.c.userData.uTalk.value)*Math.min(1,dt*8);}}catch(e){}return r;};}
function pvReport(){return 'Personas vivas: '+PVV.n+' materiales con viento y boca, '+PVV.talkN+' conversaciones con boca'+(PVV.talk?' (hablando ahora)':'');}
