// ============================================================ TEBAS, AÑO 30 DE RAMSÉS II (HACIA EL 1250 a.C.): EL PAQUETE PROPIO
// Este paquete lleva el motor común (modulos.txt) y nada del contenido griego ni romano: lo que el motor nombra y aquí no hay está vacío en
// 000z_huecos.js. Los módulos de esta carpeta se unen con los comunes por orden de nombre (por eso llevan número y una «t»).
// Elección del año: el rey reina desde 1279 a.C. (cronología baja); hacia el año 30 celebra su primer jubileo; la paz con Hatti es del
// año 21; y Deir el-Medina, la aldea de los artesanos, está en su época mejor documentada. La corte vive en Pi-Ramsés, en el delta:
// Tebas es la ciudad de Amón y de las tumbas de los reyes.
MODE='tebas';
const TEBAS={obra:true};
// materiales y texturas que el motor usa y que en Atenas y Roma nacen en módulos que aquí no van
const RING_M=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
const tebHalo=(n,a,b)=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,n,n);return new THREE.CanvasTexture(c);};
const HALO_TEX=tebHalo(128,'rgba(255,240,200,0.55)','rgba(255,230,170,0)'),EPI_TEX=tebHalo(64,'rgba(235,245,255,1)','rgba(180,210,255,0)');
let STORY=null,trial=null;
const _cBox=new THREE.Box3(),_cV=new THREE.Vector3();
function chooseMode(){}   // aquí la época ya está elegida
// los tejados (091), la barca y el mar abierto llegarán con sus fases: de momento, el suelo es el del terreno
function rfFloor(x,z){return floorAt(x,z);}
function rfMove(){return false;}
