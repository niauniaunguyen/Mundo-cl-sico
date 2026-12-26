// segunda carga (con la caché del relieve ya guardada): recarga la página y repite el desglose
module.exports=async(p,P)=>{await p.waitForTimeout(4000);await p.reload();await P.ready(p);await require('./carga.js')(p);};
