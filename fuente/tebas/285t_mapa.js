// ============================================================ EL MAPA DE TEBAS (fase 1: el terreno, el Nilo y las dos orillas)
// Una sola región, con el sistema de los destinos: un cuadrado de 2,5 km (R = 1000), el norte hacia -z y el Nilo de sur a norte.
// Los monumentos van a su tamaño real; se acortan las distancias entre ellos y el ancho del río (ver 285_tebas_de_egipto.js).
ISLANDS.length=0;ISLANDS.push(Object.assign({},TB_ISL,{name:'Tebas',gr:'𓋆𓏏𓊖 · WASET',sub:'La ciudad de Amón, a las dos orillas del Nilo.',days:'',fare:0}));layoutDests();
const TEB_I=ISLANDS[0];
ZONES.length=0;ZONES.push(
 {id:'t_oeste',name:'El Occidente',gr:'𓋀 · IMENTET',sub:'La orilla de los muertos: los templos de los reyes y, detrás, la montaña.',test:x=>x-TEB_I.x<TB.nx-110},
 {id:'t_este',name:'Tebas',gr:'𓋆𓏏𓊖 · WASET',sub:'La orilla de los vivos: la ciudad de Amón.',test:x=>x-TEB_I.x>TB.nx+110},
 {id:'t_nilo',name:'El Nilo',gr:'𓇋𓏏𓂋𓅱𓈗 · ITERU',sub:'«El río»: los egipcios no le dan otro nombre.',test:()=>true});
PLACES.length=0;NPCS.length=0;
player.x=TEB_I.x+TB_CFG.arr[0];player.z=TEB_I.z+TB_CFG.arr[1];player.yaw=Math.PI/2;
const TEB_POS=[32.65,25.7];
function tebSteps(){const I=TEB_I;return[
  ['tebRelieve',()=>{defineSimple(I,TB_CFG);}],
  ['tebNilo',()=>{egNile(I,220);}],
  ['buildTerrain',()=>{buildIslandMesh(I);}],
  ['tebOrillas',()=>{if(typeof egFields==='function')try{egFields(I);}catch(e){console.warn('egFields',e);}
    const pl=[];for(let i=0;i<320;i++){const z=I.z+rr(-I.R,I.R),s=R()<0.5?-1:1,x=nileX(I,z)+s*rr(125,230);if(isFree(x,z,3)&&terrainH(x,z)>1.5)pl.push([x,z]);}egPalms(pl);}],
  ['tebCiudad',()=>{if(typeof tebCiudad==='function')tebCiudad(I);}],
  ['PLACES',()=>{PLACES.forEach(pl=>{const s=stele(pl.x,pl.z,pl.rot,pl.id);signObjs.push({kind:'sign',data:pl,g:s.g,mk:s.mk,x:pl.x,z:pl.z});});}]];}
bwSteps=function(){return tebSteps();};
