// ============================================================ SALVAR AL PROCESADOR (31/12) · 3: EL RELIEVE, SIN RODEOS
// Cada consulta de altura pasaba por una capa por cada ciudad de Italia (461-499), incluso en Atenas: 30 llamadas en cadena para acabar
// casi siempre en «no es la mía». Ahora cada ciudad se apunta aquí con su clave (SQM['tibur'] = función) y se llama solo a la suya. El
// resultado es el mismo. Dentro de la función de cada ciudad, f = sqm0 = la forma de siempre (012, 273, 285).
const SQM={};let sqm0;
{const base=sqMount;sqm0=function(k,x,z,h){return base(k,x,z,h);};
  sqMount=function(k,x,z,h){if(MODE==='roma'){const f=SQM[k];if(f)return f(k,x,z,h);}return base(k,x,z,h);};}
