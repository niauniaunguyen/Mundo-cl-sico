// ============================================================ CARGA MÁS RÁPIDA SIN CAMBIAR EL MUNDO (16/12)
// Medido sin pantalla (herramientas/pruebas/carga.js y perfil_carga.js): la primera carga de Atenas tarda ~33 s y las siguientes ~21 s
// (la caché del relieve de 161 sí acierta: 104 de 104 destinos). En la primera, el relieve de los destinos (buildIslandMesh) son
// ~10,5 s, y de ellos ~6 s se van en hash(), el número «al azar» del ruido del terreno, que se pide una y otra vez con los mismos
// enteros (las esquinas de cada casilla del ruido las comparten muchos puntos vecinos).
// Aquí, dos cambios que dan exactamente el mismo resultado (ni una casa ni un árbol se mueven: la huella del mundo no cambia):
//  1. hash(x,z) recuerda su resultado cuando x y z son enteros (tabla fija de 65.536 casillas; si la casilla la ocupa otro par, se
//     calcula como siempre y se sustituye). Con números no enteros se calcula como antes.
//  2. lotSteep (¿es demasiado empinado el solar?) deja de mirar puntos en cuanto la diferencia pasa de 1,5 m: la respuesta ya es «sí».
// Se apagan con ?cr=0 (para comparar).
const CRR={on:!/[?&]cr=0/.test(location.search),hit:0,miss:0};
if(CRR.on){
  const M=(1<<16)-1,HX=new Int32Array(M+1).fill(-2147483648),HZ=new Int32Array(M+1),HV=new Float64Array(M+1);
  // sustituye a propósito a hash (000_inicio.js): misma fórmula, con memoria para los enteros
  hash=function(x,z){
    if((x|0)===x&&(z|0)===z){const k=((x*73856093)^(z*19349663))&M;if(HX[k]===x&&HZ[k]===z){CRR.hit++;return HV[k];}
      const s=Math.sin(x*127.1+z*311.7)*43758.5453,v=s-Math.floor(s);HX[k]=x;HZ[k]=z;HV[k]=v;CRR.miss++;return v;}
    const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s);};
  // sustituye a propósito a lotSteep (001_terreno.js): mismos puntos en el mismo orden, sale en cuanto la respuesta es «sí»
  lotSteep=function(cx,cz,w,d,a){let lo=Infinity,hi=-Infinity;
    for(let i=-1;i<=1;i+=0.5)for(let j=-1;j<=1;j+=0.5){const p=toW(i*w/2,j*d/2,cx,cz,a||0);const h=terrainH(p[0],p[1]);if(h<lo)lo=h;if(h>hi)hi=h;if(hi-lo>1.5)return true;}
    return false;};
}
function crrReport(){return 'Carga rápida: '+(CRR.on?'hash con memoria '+CRR.hit+' aciertos / '+CRR.miss+' cálculos':'apagada (?cr=0)');}
