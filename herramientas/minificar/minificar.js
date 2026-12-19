// Quita comentarios y espacios del código del juego (datos/juego.js). No cambia nombres (mangle:false) ni reescribe expresiones
// (compress:false): el código usa eval en algún sitio y comparte un solo ámbito, así que solo se toca lo que no cambia el significado.
// Uso: node minificar.js entrada.js salida.js   ·   instalar una vez: cd herramientas/minificar && npm install
const {minify}=require('terser');const fs=require('fs');
(async()=>{const c=fs.readFileSync(process.argv[2],'utf8');
  const r=await minify(c,{compress:false,mangle:false,format:{comments:false,ascii_only:false}});
  fs.writeFileSync(process.argv[3],r.code);console.log('minificado: '+(c.length/1e6).toFixed(2)+' → '+(r.code.length/1e6).toFixed(2)+' M caracteres');
})().catch(e=>{console.error('minificar: '+e.message);process.exit(1);});
