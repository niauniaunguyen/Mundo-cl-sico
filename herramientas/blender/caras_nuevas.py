# Caras nuevas (Personajes 9, 5/12): veinte cabezas nuevas hechas con las deformaciones de MakeHuman (CC0).
# Cada cara es una mezcla de deformaciones de la malla base de MakeHuman (nariz, boca, mentón, pómulos, cejas, ojos, orejas, cráneo,
# frente, origen, edad, niño). La diferencia entre esa cabeza y la cabeza neutra del juego se guarda como un CAMPO DE DESPLAZAMIENTO 3D
# (una rejilla de 1 cm alrededor de la cabeza, relativa al centro de los ojos): el juego (344_personajes_9.js) la lee en el sombreador
# y mueve cada vértice de la cabeza de la figura de una malla (y con ella pelo, barba, ojos y orejas) sin tocar el archivo del modelo.
# Así la misma cara vale para todos los tipos de figura (ciudadano, obrero, togado, mujer, romana…).
# Uso:  /opt/bvenv/bin/python -I herramientas/blender/caras_nuevas.py RUTA/targets.npz
#       (targets.npz: paquete de PyPI «makehuman» 1.3.2, makehuman/data/targets.npz; ver makehuman/LEEME.md)
# Escribe modelos/caras_nuevas.bin (int8) y modelos/caras_nuevas.json (fichas y medidas de la rejilla) y fuente/codigo/344_personajes_9_datos.js (lo mismo para el juego).
import sys,os,json,numpy as np
from scipy.spatial import cKDTree
RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
TN=np.load(sys.argv[1],allow_pickle=False)
# ---------------------------------------------------------------- malla base: cabeza, cuello y globos oculares
V=[];F=[];cur=None
for l in open(os.path.join(RAIZ,'herramientas','blender','makehuman','base.obj')):
    if l.startswith('v '):V.append([float(x) for x in l.split()[1:4]])
    elif l.startswith('g '):cur=l.split()[1]
    elif l.startswith('f '):F.append((cur,[int(x.split('/')[0])-1 for x in l.split()[1:]]))
V=np.array(V);top=V[:,1].max()
GR={'body':0,'helper-l-eye':1,'helper-r-eye':2}
fs=[(GR[g],f) for g,f in F if g in GR and min(V[k,1] for k in f)>top-3.6]
used=np.array(sorted(set(k for _,f in fs for k in f)));m=-np.ones(len(V),int);m[used]=np.arange(len(used))
grp=np.zeros(len(used),int)
for g,f in fs:
    for k in f:
        if g:grp[m[k]]=g
def T(n):
    i=TN['targets/'+n+'.index'];v=TN['targets/'+n+'.vector'];d=np.zeros((len(used),3));k=m[i]>=0;d[m[i][k]]=v[k]*1e-3;return d
P0=V[used].copy()
def macro(sex,old,eth=(0.74,0.13,0.13),child=0.0):
    d=np.zeros_like(P0)
    for e,we in zip(('caucasian','african','asian'),eth):
        for age,wa in (('young',(1-old)*(1-child)),('old',old*(1-child)),('child',child)):
            if we*wa>0:d+=T('macrodetails/%s-%s-%s'%(e,sex,age))*we*wa
    return d
BASE={'male':macro('male',0.3),'female':macro('female',0.1)}
# ---------------------------------------------------------------- medidas: escala y centro de los ojos (como mh_head en personajes.py)
def frame(sex):
    P=P0+BASE[sex];eyes=[np.where(grp==g)[0] for g in (1,2)];em=(P[eyes[0]].mean(0)+P[eyes[1]].mean(0))/2
    bv=np.where(grp==0)[0];u=1.0/0.122*(P[:,1].max()-em[1]);band=bv[np.abs(P[bv,1]-em[1]-0.025*u)<0.008*u]
    s=(0.196 if sex=='male' else 0.188)/np.ptp(P[band,2])
    sk=bv[np.abs(P[bv,0]-em[0])<0.2];nose=sk[np.argmax(P[sk,2])]
    return P,em,s,nose
# el modelo del juego tiene la cabeza algo menor que la de personajes.py (medido en personaje_ciudadano_uno.glb: ojos a 1,5692 m,
# punta de la nariz 4,14 cm más abajo y 4,2 cm más adelante): se corrige la escala con esa distancia.
P,em,s,nose=frame('male');d=(P[nose]-em)*s;K=0.0590/np.hypot(d[1],d[2])
print('escala MH→juego %.4f m/u, corrección %.3f, nariz-ojos %s'%(s,K,np.round(d*K,4)))
FR={sx:frame(sx) for sx in ('male','female')}
NOSE={sx:((FR[sx][0][FR[sx][3]]-FR[sx][1])*FR[sx][2]*K).round(4).tolist() for sx in FR}
# ---------------------------------------------------------------- las veinte caras
# w: deformaciones (nombre de MakeHuman: peso); eth: origen (caucásico, africano, asiático) frente a la mezcla del juego (0,74/0,13/0,13);
# old: edad (0 joven … 1 viejo) frente a la del juego; child: cuánto de niño. Pesos moderados: son personas, no caricaturas.
C=[
 dict(id='persa',n='Embajador persa',sx='male',m='a',w=2,old=0.4,src='Relieves de Persépolis; Heródoto I 135; el año de la Paz del Rey (386 a.C.)',
   d={'nose/nose-hump-incr':0.45,'nose/nose-scale-vert-incr':0.35,'nose/nose-point-down':0.3,'eyebrows/eyebrows-trans-down':0.35,'head/head-oval':0.3,'cheek/l-cheek-bones-incr':0.2,'cheek/r-cheek-bones-incr':0.2,'mouth/mouth-upperlip-volume-incr':0.2},
   sk=[0.93,0.86,0.78],pelo='#1c1410',barba=2),
 dict(id='macedonio',n='Macedonio',sx='male',m='a',w=2,old=0.25,src='Retratos macedonios del siglo IV a.C.; la corte de Amintas III',
   d={'chin/chin-prominent-incr':0.45,'head/head-square':0.3,'nose/nose-greek-incr':0.5,'cheek/l-cheek-bones-incr':0.3,'cheek/r-cheek-bones-incr':0.3,'mouth/mouth-scale-horiz-decr':0.2,'forehead/forehead-trans-forward':0.2},
   sk=[1.0,0.95,0.9],pelo='#5a3e2a',barba=1),
 dict(id='cario',n='Cario de Halicarnaso',sx='male',m='a',w=2,old=0.35,src='Retratos del entorno de Mausolo (Halicarnaso, s. IV a.C.)',
   d={'nose/nose-curve-convex':0.35,'nose/nose-width1-incr':0.3,'mouth/mouth-lowerlip-volume-incr':0.3,'mouth/mouth-upperlip-volume-incr':0.25,'head/head-round':0.35,'eyebrows/eyebrows-angle-up':0.3,'chin/chin-height-incr':0.2},
   sk=[0.95,0.88,0.8],pelo='#2b1f17',barba=1),
 dict(id='pugil',n='Púgil veterano',sx='male',m='b',w=1,old=0.45,src='El Púgil de las Termas (bronce, s. II-I a.C., Museo Nacional Romano): nariz rota, orejas hinchadas',
   d={'asym/asym-nose-2-l':0.9,'nose/nose-width2-incr':0.6,'nose/nose-compression-compress':0.5,'nose/nose-greek-decr':0.5,'l-ear-scale-depth-incr':0.8,'r-ear-scale-depth-incr':0.8,'l-ear-flap-incr':0.7,'r-ear-flap-incr':0.9,'l-ear-wing-incr':0.5,'r-ear-wing-incr':0.4,
      'eyebrows/eyebrows-trans-forward':0.5,'eyes/l-eye-bag-incr':0.5,'eyes/r-eye-bag-incr':0.6,'chin/chin-width-incr':0.4,'neck/neck-scale-horiz-incr':0.4,'asym/asym-mouth-1-l':0.4},
   sk=[0.94,0.86,0.78],pelo='#2b1f17',barba=1),
 dict(id='verista',n='Anciano de retrato verista',sx='male',m='r',w=2,old=1.0,src='Bustos veristas romanos (s. I a.C. - I d.C.): mejillas hundidas, boca sin dientes',
   d={'l-cheek-volume-decr':0.8,'r-cheek-volume-decr':0.8,'l-cheek-inner-decr':0.5,'r-cheek-inner-decr':0.5,'mouth/mouth-trans-backward':0.55,'mouth/mouth-upperlip-volume-decr':0.7,'mouth/mouth-lowerlip-volume-decr':0.5,
      'chin/chin-prognathism-incr':0.35,'chin/chin-height-decr':0.35,'eyes/l-eye-bag-incr':0.6,'eyes/r-eye-bag-incr':0.6,'forehead/forehead-temple-decr':0.6,'nose/nose-scale-vert-incr':0.3,'l-ear-scale-incr':0.3,'r-ear-scale-incr':0.3,'mouth/mouth-laugh-lines-in':0.5},
   sk=[0.98,0.92,0.86],pelo='#c8c0b4',barba=0),
 dict(id='judeo',n='Judío de Judea',sx='male',m='r',w=1,old=0.4,src='Cautivos y libertos en Roma tras la toma de Jerusalén (70 d.C.); Flavio Josefo vive en Roma; relieves del arco de Tito',
   d={'head/head-oval':0.35,'cheek/l-cheek-bones-incr':0.25,'cheek/r-cheek-bones-incr':0.25,'eyebrows/eyebrows-trans-down':0.25,'nose/nose-scale-vert-incr':0.2,'mouth/mouth-lowerlip-volume-incr':0.25,'eyes/l-eye-height2-decr':0.2,'eyes/r-eye-height2-decr':0.2},
   sk=[0.94,0.87,0.79],pelo='#1c1410',barba=2),
 dict(id='britano',n='Britano',sx='male',m='r',w=1,old=0.3,src='Britania, conquistada desde el 43 d.C.; campañas de Agrícola (77-84): Tácito, Agrícola 11',
   d={'head/head-rectangular':0.4,'forehead/forehead-scale-vert-incr':0.3,'nose/nose-point-up':0.3,'mouth/mouth-scale-horiz-incr':0.2,'chin/chin-width-incr':0.3,'eyes/l-eye-eyefold-down':0.2,'eyes/r-eye-eyefold-down':0.2,'cheek/l-cheek-volume-incr':0.2,'cheek/r-cheek-volume-incr':0.2},
   eth=(0.95,0.0,0.05),sk=[1.06,1.0,0.95],pelo='#9a5a2a',barba=3),
 dict(id='nabateo',n='Nabateo de Petra',sx='male',m='r',w=1,old=0.35,src='Mercaderes del incienso; estatuaria y monedas nabateas (s. I d.C.)',
   d={'head/head-oval':0.4,'cheek/l-cheek-bones-incr':0.4,'cheek/r-cheek-bones-incr':0.4,'nose/nose-scale-vert-incr':0.25,'nose/nose-point-width-decr':0.3,'eyes/l-eye-corner2-up':0.2,'eyes/r-eye-corner2-up':0.2,'mouth/mouth-lowerlip-volume-incr':0.25},
   eth=(0.66,0.24,0.10),sk=[0.86,0.77,0.68],pelo='#1c1410',barba=1),
 dict(id='dacio',n='Dacio',sx='male',m='r',w=1,old=0.4,src='Relieves y estatuas de dacios (pileati y comati); el reino de Decébalo',
   d={'head/head-square':0.4,'forehead/forehead-trans-backward':0.3,'nose/nose-hump-incr':0.3,'nose/nose-width1-incr':0.3,'chin/chin-prominent-incr':0.3,'eyebrows/eyebrows-trans-down':0.4,'eyes/l-eye-height1-decr':0.2,'eyes/r-eye-height1-decr':0.2},
   eth=(0.9,0.02,0.08),sk=[1.02,0.96,0.9],pelo='#4a3020',barba=2),
 dict(id='nino',n='Niño',sx='male',m='b',w=3,old=0.0,child=0.75,src='Estelas funerarias de niños (Atenas, s. IV a.C.; Roma, s. I d.C.)',
   d={'head/head-round':0.3,'nose/nose-point-up':0.3,'cheek/l-cheek-volume-incr':0.3,'cheek/r-cheek-volume-incr':0.3},sk=[1.03,0.98,0.94],pelo='#5a3e2a',barba=0,nino=1),
 dict(id='palmirena',n='Palmirena',sx='female',m='r',w=1,old=0.2,src='Retratos funerarios de Palmira (s. I d.C.): ojos grandes, cejas marcadas',
   d={'head/head-oval':0.45,'eyes/l-eye-scale-incr':0.3,'eyes/r-eye-scale-incr':0.3,'cheek/l-cheek-volume-incr':0.2,'cheek/r-cheek-volume-incr':0.2,'nose/nose-scale-vert-incr':0.2,'mouth/mouth-scale-horiz-decr':0.3,'chin/chin-prominent-decr':0.2,'eyebrows/eyebrows-trans-down':0.15},
   eth=(0.7,0.2,0.1),sk=[0.92,0.85,0.77],pelo='#1c1410'),
 dict(id='lidia',n='Lidia de Sardes',sx='female',m='a',w=1,old=0.15,src='Estelas y retratos de Lidia (Sardes, s. V-IV a.C.)',
   d={'head/head-round':0.3,'eyes/l-eye-corner2-up':0.2,'eyes/r-eye-corner2-up':0.2,'cheek/l-cheek-bones-incr':0.3,'cheek/r-cheek-bones-incr':0.3,'mouth/mouth-cupidsbow-incr':0.4,'nose/nose-point-up':0.2,'chin/chin-width-decr':0.2},
   sk=[0.96,0.9,0.83],pelo='#2b1f17'),
 dict(id='macedonia',n='Macedonia',sx='female',m='a',w=1,old=0.15,src='Retratos femeninos macedonios del siglo IV a.C. (tumbas de Vergina)',
   d={'nose/nose-greek-incr':0.5,'chin/chin-prominent-incr':0.2,'head/head-oval':0.2,'mouth/mouth-lowerlip-volume-incr':0.3,'l-cheek-inner-decr':0.2,'r-cheek-inner-decr':0.2,'forehead/forehead-trans-forward':0.15},
   sk=[1.02,0.96,0.9],pelo='#6a4a2a'),
 dict(id='persa_f',n='Noble persa',sx='female',m='a',w=1,old=0.2,src='Sellos y relieves aqueménidas; mujeres de la nobleza persa en Asia Menor',
   d={'eyebrows/eyebrows-angle-up':0.2,'eyes/l-eye-scale-incr':0.2,'eyes/r-eye-scale-incr':0.2,'nose/nose-hump-incr':0.3,'nose/nose-scale-vert-incr':0.2,'head/head-oval':0.3,'mouth/mouth-upperlip-volume-incr':0.3,'chin/chin-width-decr':0.3},
   sk=[0.94,0.87,0.8],pelo='#1c1410'),
 dict(id='judea',n='Judía',sx='female',m='r',w=1,old=0.2,src='Comunidad judía de Roma (Trastévere), creciente tras el año 70 d.C.',
   d={'head/head-oval':0.4,'cheek/l-cheek-bones-incr':0.3,'cheek/r-cheek-bones-incr':0.3,'mouth/mouth-lowerlip-volume-incr':0.3,'mouth/mouth-upperlip-volume-incr':0.2,'eyebrows/eyebrows-trans-down':0.2,'eyes/l-eye-height2-decr':0.15,'eyes/r-eye-height2-decr':0.15},
   sk=[0.94,0.87,0.79],pelo='#1c1410'),
 dict(id='britana',n='Britana',sx='female',m='r',w=1,old=0.15,src='Lápidas romanas de Britania (s. I-II d.C.)',
   d={'head/head-rectangular':0.3,'forehead/forehead-scale-vert-incr':0.3,'nose/nose-point-up':0.3,'cheek/l-cheek-volume-incr':0.3,'cheek/r-cheek-volume-incr':0.3,'chin/chin-width-incr':0.2,'mouth/mouth-scale-horiz-incr':0.2},
   eth=(0.95,0.0,0.05),sk=[1.07,1.0,0.96],pelo='#b06a32'),
 dict(id='nabatea',n='Nabatea',sx='female',m='r',w=1,old=0.15,src='Estatuaria nabatea (Petra, s. I d.C.)',
   d={'head/head-oval':0.5,'cheek/l-cheek-bones-incr':0.4,'cheek/r-cheek-bones-incr':0.4,'eyes/l-eye-corner2-up':0.2,'eyes/r-eye-corner2-up':0.2,'nose/nose-point-width-decr':0.3,'mouth/mouth-lowerlip-volume-incr':0.35,'mouth/mouth-upperlip-volume-incr':0.3},
   eth=(0.66,0.24,0.10),sk=[0.86,0.77,0.68],pelo='#1c1410'),
 dict(id='cretense',n='Cretense de Gortina',sx='female',m='a',w=1,old=0.2,src='Estatuaria y estelas cretenses del siglo IV a.C.; el código de Gortina',
   d={'nose/nose-greek-incr':0.3,'head/head-diamond':0.3,'cheek/l-cheek-bones-incr':0.3,'cheek/r-cheek-bones-incr':0.3,'chin/chin-triangle':0.3,'eyebrows/eyebrows-angle-down':0.2,'mouth/mouth-scale-horiz-decr':0.15},
   sk=[0.95,0.89,0.82],pelo='#2b1f17'),
 dict(id='dacia',n='Dacia',sx='female',m='r',w=1,old=0.2,src='Relieves romanos con mujeres dacias',
   d={'head/head-square':0.3,'cheek/l-cheek-bones-incr':0.4,'cheek/r-cheek-bones-incr':0.4,'eyebrows/eyebrows-trans-down':0.2,'nose/nose-width1-incr':0.2,'mouth/mouth-scale-horiz-incr':0.2,'chin/chin-width-incr':0.2},
   eth=(0.9,0.02,0.08),sk=[1.03,0.97,0.91],pelo='#5a3e2a'),
 dict(id='nina',n='Niña',sx='female',m='b',w=3,old=0.0,child=0.75,src='Estelas áticas de niñas con su muñeca o su paloma (s. IV a.C.); retratos de niñas de época flavia',
   d={'head/head-round':0.3,'eyes/l-eye-scale-incr':0.2,'eyes/r-eye-scale-incr':0.2,'cheek/l-cheek-volume-incr':0.3,'cheek/r-cheek-volume-incr':0.3},sk=[1.04,0.99,0.95],pelo='#6a4a2a',nino=1),
]
def full(n):   # nombres cortos de orejas y mejillas
    if '/' in n:return n
    for g in ('ears','cheek'):
        if 'targets/%s/%s.index'%(g,n) in TN.files:return g+'/'+n
    raise KeyError(n)
FUERZA=2.6   # los pesos de arriba, multiplicados (con 1,0 las caras salían demasiado parecidas a la neutra en la galería)
# ---------------------------------------------------------------- rejilla
G=dict(x0=-0.11,y0=-0.17,z0=-0.20,h=0.01,nx=23,ny=33,nz=29,amp=0.03)
xs=G['x0']+np.arange(G['nx'])*G['h'];ys=G['y0']+np.arange(G['ny'])*G['h'];zs=G['z0']+np.arange(G['nz'])*G['h']
Y,Z,X=np.meshgrid(ys,zs,xs,indexing='ij');CELLS=np.stack([X.ravel(),Y.ravel(),Z.ravel()],1)   # orden: y, z, x (filas de la textura)
def sst(a,b,t):x=np.clip((t-a)/(b-a),0,1);return x*x*(3-2*x)
out=[];meta=[]
for c in C:
    sx=c['sx'];P,em,s,_=FR[sx];sc=s*K
    D=np.zeros_like(P0)
    for n,wt in c['d'].items():D+=T(full(n))*min(1.3,wt*FUERZA)
    D+=macro(sx,c.get('old',0.3),c.get('eth',(0.74,0.13,0.13)),c.get('child',0.0))-BASE[sx]
    # sin mover el centro de los ojos (la cabeza no se desplaza, solo cambia de forma); en los niños, además, a la misma longitud de
    # cabeza que la neutra: el tamaño de la cabeza de los niños ya lo pone 339, aquí solo la forma (frente, mejillas, nariz pequeña)
    Q=P+D;eyes=[np.where(grp==g)[0] for g in (1,2)];e2=(Q[eyes[0]].mean(0)+Q[eyes[1]].mean(0))/2
    bv=np.where(grp==0)[0];u=1.0/0.122*(P[:,1].max()-em[1]);band=bv[np.abs(P[bv,1]-em[1]-0.025*u)<0.008*u]
    r=np.ptp(P[band,2])/max(1e-6,np.ptp(Q[band,2])) if c.get('child') else 1.0
    Q=em+(Q-e2)*r;D=Q-P
    G0=(P-em)*sc;D=D*sc   # metros del juego (x derecha, y arriba, z hacia delante), relativos al centro de los ojos
    tr=cKDTree(G0);dd,ii=tr.query(CELLS,k=16)
    w=np.exp(-(dd/0.007)**2)+1e-12;f=(w[...,None]*D[ii]).sum(1)/w.sum(1)[:,None]
    f*=(1-sst(0.015,0.045,dd[:,0]))[:,None]
    f*=sst(-0.15,-0.115,CELLS[:,1])[:,None]   # el cuello no se mueve: la cabeza sigue cosida al cuerpo
    q=np.clip(np.round(f/G['amp']*127),-127,127).astype(np.int8)
    out.append(q.reshape(G['ny'],G['nz'],G['nx'],3));mx=np.abs(f).max()
    meta.append({k:c[k] for k in ('id','n','sx','m','w','src','sk','pelo') if k in c}|{'barba':c.get('barba',0),'nino':c.get('nino',0),'old':c.get('old',0.3)})
    print('%-28s máx %.1f mm'%(c['n'],mx*1000))
A=np.stack(out);A.tofile(os.path.join(RAIZ,'modelos','caras_nuevas.bin'))
J={'grid':G,'nose':NOSE,'caras':meta};json.dump(J,open(os.path.join(RAIZ,'modelos','caras_nuevas.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
open(os.path.join(RAIZ,'fuente','codigo','344_personajes_9_datos.js'),'w',encoding='utf-8').write('// ============================================================ PERSONAJES 9: fichas de las 20 caras nuevas (generado por herramientas/blender/caras_nuevas.py)\n// El campo de desplazamiento de cada cara está en modelos/caras_nuevas.bin (int8, [cara][y][z][x][3], amp metros = 127).\nconst CN9='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n')
print('escrito',A.nbytes//1024,'KB')
