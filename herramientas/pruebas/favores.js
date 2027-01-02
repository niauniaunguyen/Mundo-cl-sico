// La balanza de favores (551): los tres están, las reglas se cumplen, las puertas entre unos y otros, y se llega a que los tres respondan por ti.
// Uso: node run.js "?modo=roma#debug" favores.js
module.exports=async(p,P,foto)=>{const W=ms=>new Promise(r=>setTimeout(r,ms));
 await p.evaluate(()=>{const s=__d.state;s.tut=1;s.pj={name:'Marco',g:'m',o:'roma'};});await p.evaluate(()=>__d.startGame());await W(2500);
 const r=await p.evaluate(()=>__d.ev(`(()=>{const E=[],INF=[],si=(b,m)=>{if(!b)E.push(m);},bs=()=>[...$('dOpts').querySelectorAll('button')],hay=q=>bs().find(x=>!x.disabled&&x.textContent.includes(q)),pul=q=>{const b=hay(q);if(!b){E.push('falta «'+q+'» con '+$('dName').textContent+': '+bs().map(x=>x.textContent.slice(0,34)).join('|'));return false;}b.click();return true;};
  const ve=id=>{closeDialog();openDialog(bzrQuien(id));const b=$('dOpts').querySelector('.bzrBt');if(!b){E.push(id+': sin botón');return;}b.click();},Z=id=>bzrP(id),F=(id,k,i)=>BZR_D[id][k].find(f=>f.id===i).t;
  const pide=(id,i)=>{ve(id);if(pul('Pedirle un favor'))pul(F(id,'pide',i));},da=(id,i)=>{ve(id);if(pul(Z(id).s<0?'Devolverle':'Hacerle'))pul(F(id,'da',i));};
  const cero=()=>{state.fav={};state.obols=50;state.day=10;};
  for(const id in BZR_D){const o=npcObjs.find(q=>q.data.id===id);if(!o){E.push(id+': no está');continue;}const x=o.g.position.x,z=o.g.position.z;INF.push(id+' '+Math.round(x)+','+Math.round(z));let li=0;for(let a=0;a<16;a++)if(isFree(x+1.6*Math.cos(a*Math.PI/8),z+1.6*Math.sin(a*Math.PI/8),0.35))li++;si(li>=6,id+': encajonado ('+li+'/16)');}
  // las reglas
  cero();pide('cliente','modales');si(Z('cliente').s===-1&&Z('cliente').c===1,'pedir no ata');si(/Le debes 1 favor/.test($('bzrB').textContent),'la balanza no lo dice');
  da('cliente','carta');si(Z('cliente').s===0&&Z('cliente').c===1,'devolver el mismo día mejora el trato');
  cero();pide('cliente','modales');state.day++;da('cliente','carta');si(Z('cliente').c===2,'devolver otro día no mejora');
  cero();da('hermeros','vida');si(Z('hermeros').s===1&&Z('hermeros').c===1,'dar no ata');state.day++;ve('hermeros');pul('No hacía falta');si(Z('hermeros').s===1&&Z('hermeros').c===0,'rechazar la devolución no cuesta');
  cero();da('hermeros','vida');const c0=state.obols;ve('hermeros');pul('Recordarle');si(Z('hermeros').s===0&&Z('hermeros').c===0&&state.obols===c0+4,'recordar la deuda no cuesta');
  cero();pide('hermeros','prestamo');si(state.obols===70,'el préstamo no llega');state.day++;pide('hermeros','aval');si(Z('hermeros').s===-4&&Z('hermeros').c===1,'pedir dos veces acerca');
  cero();pide('satrio','consejo');si(Z('satrio').s===0&&/cola/.test($('dBody').textContent),'el senador atiende sin modales');da('satrio','grano');si(Z('satrio').s===0,'el trigo sale sin Hermeros');
  // el camino entero, como lo haría quien lo entiende
  cero();const d0=state.day;let n=0;while(n++<40&&!Object.keys(BZR_D).every(k=>Z(k).ok)){for(const id in BZR_D){if(Z(id).ok)continue;ve(id);if(hay('Aceptarlo')){pul('Aceptarlo');pul('Seguir');}
     if(hay('responda por ti')){pul('responda por ti');continue;}
     const z=Z(id);if(z.s<0&&state.day>z.ds&&hay('Devolverle')){pul('Devolverle');const b=bs()[0];b.click();}else if(z.s===0&&!z.c&&hay('Pedirle un favor')&&(id!=='satrio'||Z('cliente').u.modales)){pul('Pedirle un favor');bs()[0].click();}else if(z.s===0&&hay('Hacerle un favor')){pul('Hacerle un favor');bs()[0].click();}}
   closeDialog();state.day++;}
  si(Object.keys(BZR_D).every(k=>Z(k).ok),'no se llega a que respondan los tres: '+JSON.stringify(state.fav).slice(0,300));INF.push('los tres responden en '+(state.day-d0)+' días');
  si(/A quién debes/.test(fxJournal()),'falta en el Diario');closeDialog();si($('bzrB').hidden,'la balanza no se quita');openDialog(bzrQuien('hermeros'));si(!$('bzrB').hidden,'no se ve al saludar');const o=NPCS.find(n=>!BZR_D[n.id]&&n.topics);openDialog(o);si($('bzrB').hidden,'sale con quien no toca');closeDialog();
  const d=state.day;ve('cliente');pul('volver mañana');si(state.day===d+1&&ui==='play','no pasa el día');
  return[E,INF];})()`));
 console.log(r[1].join(' · '));if(r[0].length)throw new Error(r[0].join('\n'));console.log('✓ favores: los tres, las reglas, las puertas y el camino entero');};
