// ==================================================================== REVISIÓN DE RENDIMIENTO (v453, 19/12)
// La barra de objetos se repintaba sola en cada fotograma: 091 y 097 la envuelven y, aunque nada hubiera cambiado, tocaban la página
// (buscar casillas, poner sombras y contadores) 60 veces por segundo. Ahora, sin forzar, se mira 4 veces por segundo. ?hbr=0 lo quita.
const HBR={t:0,off:/[?&]hbr=0/.test(location.search),skip:0};
{const f=hbRender;hbRender=function(force){if(!force&&!HBR.off){const n=performance.now();if(n-HBR.t<250){HBR.skip++;return;}HBR.t=n;}return f.apply(this,arguments);};}
function hbrReport(){return 'Revisión v453: barra de objetos '+(HBR.off?'en cada fotograma':'4 veces por segundo ('+HBR.skip+' repasos saltados)')+
  (typeof K11F!=='undefined'?' · congelados mirados por encima: '+K11F.skip:'')+(typeof IMB!=='undefined'?' · siluetas: subida parcial '+(IMB.rng?'sí':'no'):'');}
