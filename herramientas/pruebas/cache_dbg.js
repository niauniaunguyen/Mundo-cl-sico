module.exports=async(p,P)=>{const g=()=>p.evaluate(()=>{const I=__d.RFX().ICACHE();return {hits:I.hits,miss:I.miss,nHit:I.nHit,ms:Math.round(I.ms),keys:I.map?Object.keys(I.map).length:-1,db:!!I.db,dirty:I.dirty};});
 console.log('1ª',JSON.stringify(await g()));await p.waitForTimeout(4000);await p.reload();await P.ready(p);console.log('2ª',JSON.stringify(await g()));};
