// El hilo grande (553): se juega entero por las conversaciones, en los tres modos; cada paso señala a alguien que existe y no hay callejones sin salida.
// Uso: node run.js "?modo=atenas#debug" hilo.js (también roma; Tebas, con tebas.js hilo)
const PR=`(()=>{const E=[],INF=[],T=[],si=(b,m)=>{if(!b)E.push(m);},bs=()=>[...$('dOpts').querySelectorAll('button')],ve=()=>T.push($('dBody').innerText+' '+$('dTitle').textContent+' '+bs().map(b=>b.textContent).join(' '));
 const pul=q=>{const b=bs().find(x=>x.textContent.includes(q));if(!b){E.push('falta «'+q+'» con '+$('dName').textContent+': '+bs().map(x=>x.textContent).join('|').slice(0,300));return false;}b.click();ve();return true;};
 const _st=window.setTimeout;window.setTimeout=(f,t,...a)=>t===60?(f(),0):_st(f,t,...a); // jmDlg contesta a los 60 ms: aquí, al momento
 const M=GHI_M[MODE],habla=(id,q)=>{const n=ghiQuien(id);if(!n){E.push('no existe '+id);return;}si(ghiOb(id),id+' no está en el mundo');openDialog(n);if(q)pul(q);};
 const paso=w=>{GHI.pT=0;const p=ghiPaso();si(p&&p.t&&p.s,w+': sin paso');if(p){T.push(p.t+' '+p.s);if(p.q)si(ghiQuien(p.q),w+': '+p.q);INF.push(p.t+(isFinite(p.x)?'':' (sin luz)'));}return p||{};};
 const cero=()=>{closeDialog();state.ghi=undefined;GHI.pT=0;};
 cero();state.lessons=[];if(typeof corN!=='function'||!corN()){GHI.pT=0;si(!ghiPaso(),'sale nada más empezar');}state.lessons=['a1','a2'].map((x,i)=>NPCS[i].id);si(ghiPuede()&&ghiToca(),'no toca');
 si(paso('antes').q===M.da,'no manda a por la carta');habla(M.da,M.llega);si(ghiz().on&&ghiz().f===1,'no empieza');si(!/undefined|NaN/.test($('dBody').innerText),'carta');closeDialog();
 const f1=ghiz().f;si(paso('1').q,'tramo 1 sin persona');
 const libre=()=>JSON.parse(JSON.stringify(state.ghi));
 if(MODE==='atenas'){
  for(const id of GHA_C){habla(id,'Preguntar por la paz');pul(GHA_V[id][id==='manes'?3:1][0]);closeDialog();}si(ghiz().f===2,'f2 '+ghiz().f);paso('2');si(GHA_L.every(id=>fareOf('atenas',ghiReg(id))===0),'viaje no pagado');
  for(const id of ['antalcidas','ismenias','filocoro_lemnos']){habla(id,'Preguntar por la paz');pul(GHA_V[id][id==='ismenias'?2:1][0]);closeDialog();}si(ghiz().f===3,'f3');paso('3');
  habla('tiribazo','leer el papel');pul('Qué pasa con las islas');pul('Con qué amenaza');pul('Quién decide');closeDialog();si(ghiz().f===4,'f4');paso('4');
  habla('paisano','Sentarte con');pul(GHA_P.b[0]);const g=ids=>{for(const id of ids)if(!pul(ghaRaz(id)[2]))return;};g(['manes','agirrio','tiribazo']);si(!ghiz().voto,'convence con cualquier cosa');si(ghiz().int===1,'no cuenta el intento');pul('Volver a intentarlo');pul(GHA_P.b[0]);g(['agirrio','ismenias','antalcidas'].map(x=>x));if(!ghiz().voto)E.push('la buena no convence');closeDialog();si(ghiz().f===5,'f5');
  // ningún callejón: con las PEORES elecciones se puede volver a preguntar; se cuenta en cuántas partidas hay alguna combinación que gana
  const g0=libre();let n=0,ok=0,cada={a:0,b:0,c:0};const tr=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)tr.push([GHA_L[i],GHA_L[j],GHA_L[k]]);
  for(const t of tr)for(let m=0;m<243;m++){let q=m;const v={tiribazo:1};for(const id of GHA_C.concat(t)){v[id]=q%3+1;q=Math.floor(q/3);}state.ghi.v=v;const L=ghaTodas();let gana=0;for(const k of'abc'){let w=0;for(let a=0;a<6&&!w;a++)for(let b=a+1;b<6&&!w;b++)for(let c=b+1;c<6&&!w;c++)if(ghaMide(k,[L[a],L[b],L[c]]).filter(x=>x>=60).length>1)w=1;if(w){gana=1;cada[k]++;}}n++;ok+=gana;if(!gana&&Object.keys(v).filter(id=>ghaRaz(id)[3]==='opinion').length<2)E.push('sin salida con una sola opinión: '+JSON.stringify(v));}
  // las que no tienen salida la encuentran volviendo a preguntar: con una sola opinión siempre hay salida, y al fallar se reabren las opiniones
  state.ghi.v={agirrio:3,manes:3,antalcidas:3,ismenias:3,nicandro:1,tiribazo:1};state.ghi.f=4;state.ghi.int=1;habla('agirrio','Preguntarle mejor');pul(GHA_V.agirrio[1][0]);closeDialog();si(ghaRaz('agirrio')[3]==='interes'&&ghiz().f===4,'no deja volver a preguntar');habla('areto_mileto','Preguntar por la paz');closeDialog();
  INF.push('elecciones con salida '+ok+'/'+n+' '+JSON.stringify(cada));state.ghi=g0;
  {const o=pjz().o;for(const q of ORIG.atenas){pjz().o=q.id;T.push(M.carta());}pjz().o=o;}
 }else if(MODE==='roma'){
  habla('scriba','tabla de mi ciudad');closeDialog();habla('satrio','Hablarle de la tabla');closeDialog();si(ghiz().f===2,'f2 '+ghiz().f);paso('2');si(GHR_L.every(id=>fareOf('atenas',ghiReg(id))===0),'viaje no pagado');
  const g0=libre();const juega=(L,fin)=>{state.ghi=JSON.parse(JSON.stringify(g0));for(const[id,q]of L){habla(id,ghiz().v[id]===2?'Hablar de las cuentas':id==='satrio'?'su hombre':'tabla de mi ciudad');pul(q);closeDialog();}si(ghiz().f===3,'f3 '+JSON.stringify(ghiz()));paso('3');habla('scriba','Escribir la petición');pul(GHR_P[fin][0]);};
  // todo a deber · todo en paz (nadie viene) · favores por delante
  juega([['flamen','quedar a deber'],['himilcon','quedar a deber'],['mensor','quedar a deber']],1);pul('Himilcón');closeDialog();si(ghiz().f===5&&ghiz().d.himilcon===-2,'deber');T.push(M.fin());
  juega([['flamen','quedar a deber'],['sacerdos','Darle antes'],['flamen','Devolverle'],['argentarius','Darle antes'],['mensor','quedar a deber'],['himilcon','Darle antes'],['mensor','Devolverle']],2);pul('Lucio');si(ghiz().f===4,'en paz y viene');pul('Porcio');pul('Himilcón');closeDialog();si(ghiz().f===5&&ghiz().d.himilcon===0,'favor');T.push(M.fin());
  juega([['flamen','quedar a deber'],['sacerdos','quedar a deber'],['sacerdos','Devolverle'],['flamen','Devolverle'],['himilcon','quedar a deber'],['mensor','Darle antes'],['himilcon','Devolverle']],0);state.ghi.d.mensor=0;closeDialog();habla('scriba','cola del Palatino');for(const q of['Porcio','Vercondaridubno','Lucio','Himilcón'])pul(q);pul('deberle un favor');closeDialog();si(ghiz().f===5&&ghiz().resp==='satrio','todo en paz: sin salida');
  for(const id in GHR_G)if(GHR_G[id].falta)si(Object.keys(GHR_G).some(k=>GHR_G[k].cosa===GHR_G[id].falta),'nadie tiene '+GHR_G[id].falta);for(const o of ORIG.roma)si(GHR_C[o.id],'sin nombre latino '+o.id);
 }else{
  habla('najt','escribir una ofrenda');pul(GHT_F[2]);for(const t of GHT_F)pul(t);closeDialog();si(ghiz().f===2,'f2 '+ghiz().f);si(isFinite(paso('2').x),'sin luz al barco');vjPatron('tebas','menfis');si(bs().some(b=>b.textContent.includes('lo pagan')),'barco no pagado');closeDialog();
  habla('jaemuaset','nombres perdidos');pul('tu padre');pul('una ruina');pul('Unas');closeDialog();si(ghiz().f===3,'f3');paso('3');habla('merire','falta en la lista');pul('acabó');pul('alguien decidió');closeDialog();si(ghiz().f===4,'f4');paso('4');
  habla('isetnofret','Poner una piedra');for(const s of GHT_S.slice(3))T.push(s[2]);pul('Vencí yo');si(ghiz().f===4,'deja mentir');for(const i of[0,1,2])pul(GHT_S[i][0]);closeDialog();si(ghiz().f===5,'f5');}
 // la piedra, el final, el diario, el regreso
 const u=paso('final');si(isFinite(u.x),'sin sitio final');const P=M.sitio();si(isFree(P[0]+Math.sin(P[2])*1.6,P[1]+Math.cos(P[2])*1.6),'no se llega a la piedra');const x0=player.x,z0=player.z;player.x=P[0]+Math.sin(P[2])*2;player.z=P[1]+Math.cos(P[2])*2;ghiMundo();si(GHI.o&&EGX_OBJS.includes(GHI.o),'no hay piedra');if(GHI.o)egxAct(GHI.o);ve();si(ghiz().fin,'no acaba');pul('Seguir');pul('Seguir');player.x=x0;player.z=z0;ghiMundo();
 T.push(fxJournal().replace(/<(svg|select|textarea)[\\s\\S]*?<\\/\\1>/g,''));si(/El hilo principal/.test(fxJournal()),'falta en el Diario');GHI.pT=0;si(!ghiPaso(),'sigue pidiendo algo');
 si(MODE==='tebas'?TR_OK():fxNostosOk(),'no abre el regreso');for(const k of['volver','quedarse']){const t=(MODE==='tebas'?trEpi:fxEpi)(k);T.push(t);si(t.includes(M.epi(k).slice(0,30)),'epílogo '+k);}
 for(const r of[[1],{f:'x',v:3},{on:1,f:3,v:{zzz:1},d:[],c:null},{on:1,f:5,fin:1,s:[99]}]){state.ghi=r;GHI.pT=0;try{ghiz();ghiPaso();ghiDiario();M.dib(document.createElement('canvas').getContext('2d'),420,560);T.push(M.fin());}catch(e){E.push('estado raro '+JSON.stringify(r)+': '+e.message);}}
 window.setTimeout=_st;cero();const f=T.join(' ').match(/.{0,50}(undefined|NaN|\\[object|null).{0,20}/g);if(f)E.push('textos: '+f.slice(0,3).join(' // '));if(GHI.err)E.push(GHI.err);return[E,INF];})()`;
module.exports=async(p)=>{await p.evaluate(()=>{const s=__d.state;s.tut=1;s.pj={name:'Nico',g:'m',o:__d.ev('MODE')==='roma'?'malaca':'mileto'};});await p.evaluate(()=>__d.startGame());await new Promise(r=>setTimeout(r,2500));
 const r=await p.evaluate(j=>__d.ev(j),PR);console.log(r[1].join(' · '));if(r[0].length)throw new Error(r[0].join('\n'));console.log('✓ hilo: se juega de la carta a la piedra');};module.exports.PR=PR;
