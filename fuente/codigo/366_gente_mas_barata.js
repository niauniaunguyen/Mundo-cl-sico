// ============================================================ PLAN DE 20 FPS · 2 (9/12): LA GENTE, MÁS BARATA EN EL PROCESADOR
// Informe 20, Ágora: el repaso de las figuras de piezas (341, gancho 341_figuras_de_una_malla) 5,6 ms por imagen y los pasos de los
// paseantes con choques (npcStep) 4,7 ms. En el nivel bajo:
//  · 341 repasa 15 figuras por imagen en vez de 60 (FF.per): cada figura cambia de copia cerca/lejos algo más tarde (1-2 s).
//  · los paseantes a más de GMB.D m (25) del jugador andan sin consultar las paredes (van por calles y plazas libres; si al
//    acercarse estuvieran dentro de algo, npcStep ya les deja salir).
//  · Menú › Accesibilidad › «Gente en las calles» (ACC.crowd): mucha (todos), normal (automático: 75 % en el nivel bajo, todos en
//    los demás) o poca (50 %). Usa el ritmo del día de 056: los que «sobran» están en casa (ocultos y quietos), siempre los mismos.
// ?gm=0 (o ?nuevo=0) lo apaga. Prefijo gmb, objeto GMB.
const GMB={D:25,far:0,near:0,err:null};
function gmbOff(){return /[?&](gm|nuevo)=0/.test(location.search);}
function gmbLow(){let t='alto';try{t=k9Tier();}catch(e){}return t==='bajo'&&!gmbOff();}
function gmbCrowd(){if(gmbOff())return 1;let c='';try{c=ACC.crowd||'';}catch(e){}if(c==='mucha')return 1;if(c==='poca')return 0.5;return gmbLow()?0.75:1;}
{const f=vuAct;vuAct=function(h){return f.apply(this,arguments)*gmbCrowd();};}
{const f=npcStep;npcStep=function(g,ux,uz,st){if(GMB.lo){const dx=g.position.x-player.x,dz=g.position.z-player.z;if(dx*dx+dz*dz>GMB.D*GMB.D){g.position.x+=ux*st;g.position.z+=uz*st;GMB.far++;return true;}}GMB.near++;return f.apply(this,arguments);};}
gfHook('366_gente_mas_barata',function(){try{GMB.lo=gmbLow();if(typeof FF!=='undefined')FF.per=GMB.lo?15:60;}catch(e){if(!GMB.err)GMB.err=String(e).slice(0,140);}});
function gmbReport(){return 'Gente más barata: '+(GMB.lo?'sí':'no')+' · gente en las calles '+Math.round(gmbCrowd()*100)+' % · pasos sin consultar paredes '+GMB.far+' / con consulta '+GMB.near+(GMB.err?' · ERROR '+GMB.err:'');}
