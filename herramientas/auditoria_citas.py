#!/usr/bin/env python3
# Auditoría de las citas antiguas del juego (16/12).
# Recorre fuente/codigo/*.js, encuentra las referencias a los autores y obras más citados (Heródoto VIII 55, Ilíada VI 237-311,
# Livio XXII 4…) y comprueba que el libro y el capítulo o verso EXISTEN (con la extensión conocida de cada libro: capítulos de las
# ediciones de referencia y versos de las ediciones canónicas). Marca además los libros perdidos (Livio XI-XX y del XLVI en adelante,
# Dionisio de Halicarnaso del XII en adelante, Diodoro VI-X y XXI-XL, Dion Casio fragmentario) y los autores posteriores a la época de
# cada modo (386 a.C. / 80 d.C.), que en el juego solo deberían salir en la Narración o señalados como posteriores.
# No comprueba que el pasaje diga lo que el juego le atribuye: eso lo hace una persona con el texto delante; la tabla dice por dónde
# empezar. Salida: docs/auditoria_citas.md
#   python3 herramientas/auditoria_citas.py
import re, os, glob, collections
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROM={'I':1,'V':5,'X':10,'L':50,'C':100}
def rom(s):
    t=0
    for i,c in enumerate(s):
        v=ROM[c]; t+= -v if i+1<len(s) and ROM[s[i+1]]>v else v
    return t
# capítulos por libro (ediciones de referencia) y versos por canto
HER=[216,182,160,205,126,140,239,144,122]
TUC=[146,103,116,135,116,105,87,109]
PAU=[44,38,26,36,27,26,27,54,41,38]
IL=[611,877,461,544,909,529,482,565,713,579,848,471,837,522,746,867,761,617,424,503,611,515,897,804]
OD=[444,434,497,847,493,331,347,586,566,574,640,453,440,533,557,481,606,428,604,394,434,501,372,548]
EN=[756,804,718,705,871,901,817,731,818,908,915,952]
MET=[779,875,733,803,678,721,865,884,797,739,795,628,968,851,879]
SUET={'Julio César':89,'César':89,'Augusto':101,'Tiberio':76,'Calígula':60,'Claudio':46,'Nerón':57,'Galba':23,'Otón':12,'Vitelio':18,'Vespasiano':25,'Tito':11,'Domiciano':23}
# autor: (patrón, fecha aproximada en años (negativos a.C.) de su obra, comprobador(libro, num) -> problema|None, nº de libros)
def per_book(L,unit):
    def f(b,n):
        if b<1 or b>len(L): return 'no hay libro %d (tiene %d)'%(b,len(L))
        if n is not None and n>L[b-1]: return 'el libro %d tiene %d %s'%(b,L[b-1],unit)
    return f
def books(N,lost=()):
    def f(b,n):
        if b<1 or b>N: return 'no hay libro %d (tiene %d)'%(b,N)
        for a,z in lost:
            if a<=b<=z: return 'aviso: el libro %d solo se conserva en fragmentos o resúmenes'%b
    return f
A=collections.OrderedDict([
 ('Heródoto',(r'Heródoto',-430,per_book(HER,'capítulos'))),
 ('Tucídides',(r'Tucídides',-400,per_book(TUC,'capítulos'))),
 ('Pausanias',(r'(?<!regente )(?<!rey )(?<!general )Pausanias',170,per_book(PAU,'capítulos'))),
 ('Homero, Ilíada',(r'Ilíada',-700,per_book(IL,'versos'))),
 ('Homero, Odisea',(r'Odisea',-700,per_book(OD,'versos'))),
 ('Virgilio, Eneida',(r'Eneida',-19,per_book(EN,'versos'))),
 ('Ovidio, Metamorfosis',(r'(?<!Apuleyo, )Metamorfosis',8,per_book(MET,'versos'))),
 ('Ovidio, Fastos',(r'Fastos',8,books(6))),
 ('Apuleyo, Metamorfosis',(r'Apuleyo, Metamorfosis',170,books(11))),
 ('Apolodoro, Biblioteca',(r'Apolodoro(?:, Biblioteca)?',150,books(3))),
 ('Tito Livio',(r'(?:Tito )?Livio',10,books(142,[(11,20),(46,142)]))),
 ('Dionisio de Halicarnaso',(r'Dionisio de Halicarnaso(?:, Antigüedades romanas)?',-7,books(20,[(12,20)]))),
 ('Diodoro Sículo',(r'Diodoro(?: Sículo| de Sicilia)?',-30,books(40,[(6,10),(21,40)]))),
 ('Dion Casio',(r'Dion Casio',229,books(80,[(1,35)]))),
 ('Plinio el Viejo, Historia natural',(r'(?:Plinio(?: el Viejo)?, )?Historia natural',77,books(37))),
 ('Vitruvio',(r'Vitruvio',-20,books(10))),
 ('Estrabón',(r'Estrabón',20,books(17))),
 ('Jenofonte, Helénicas',(r'Helénicas',-355,books(7))),
 ('Jenofonte, Anábasis',(r'Jenofonte, Anábasis',-370,books(7))),
 ('Arriano, Anábasis',(r'Arriano, Anábasis',140,books(7))),
 ('Tácito, Anales',(r'Anales',116,books(16,[(7,10)]))),
 ('Tácito, Historias',(r'Tácito, Historias',105,books(5))),
 ('Juvenal',(r'Juvenal(?:, Sátiras)?',120,books(16))),
 ('Marcial',(r'Marcial(?:, Epigramas)?',95,books(14))),
 ('Platón, República',(r'República',-375,books(10))),
 ('Platón, Leyes',(r'Leyes',-348,books(12))),
 ('Aristóteles, Política',(r'Aristóteles, Política',-330,books(8))),
])
# patrón de la referencia: AUTOR[,] [(]LIBRO NÚM[ -NÚM]
NUMS=r'(?P<b>[IVXLC]+)(?:[ ,.]+(?P<n>\d+)(?:[.,]\s?\d+)?(?:\s?[-–]\s?(?P<m>\d+))?)?'
SPECIAL=[]  # (autor, regex compilado)
for k,(p,_,_) in A.items(): SPECIAL.append((k,re.compile(r'\b'+p+r'[,]?\s\(?'+NUMS+r'\b')))
SUET_RE=re.compile(r'Suetonio,\s(?:Vida de\s)?(Julio César|César|Augusto|Tiberio|Calígula|Claudio|Nerón|Galba|Otón|Vitelio|Vespasiano|Tito|Domiciano)\s(\d+)(?:[.,]\d+)?(?:\s?[-–]\s?(\d+))?')
TEO_RE=re.compile(r'Hesíodo,\s(Teogonía|Trabajos y días)\s(\d+)(?:\s?[-–]\s?(\d+))?')
ARIST_ATH=re.compile(r'Constitución de los atenienses\s(\d+)')
def scan():
    rows=[];files=sorted(glob.glob(os.path.join(ROOT,'fuente','codigo','*.js')))
    for f in files:
        name=os.path.basename(f)
        for ln,line in enumerate(open(f,encoding='utf-8'),1):
            com=line.lstrip().startswith('//')
            for k,R in SPECIAL:
                for m in R.finditer(line):
                    b=rom(m.group('b')); n=m.group('n'); n=int(n) if n else None; mm=m.group('m'); mm=int(mm) if mm else None
                    rows.append((k,m.group(0).strip(),b,n,mm,name,ln,com))
            for m in SUET_RE.finditer(line):
                rows.append(('Suetonio, '+m.group(1).replace('César','Julio César') if m.group(1)=='César' else 'Suetonio, '+m.group(1),m.group(0),0,int(m.group(2)),int(m.group(3)) if m.group(3) else None,name,ln,com))
            for m in TEO_RE.finditer(line):
                rows.append(('Hesíodo, '+m.group(1),m.group(0),0,int(m.group(2)),int(m.group(3)) if m.group(3) else None,name,ln,com))
            for m in ARIST_ATH.finditer(line):
                rows.append(('Aristóteles, Constitución de los atenienses',m.group(0),0,int(m.group(1)),None,name,ln,com))
    return rows
def check(k,b,n,mm):
    if k.startswith('Suetonio, '):
        v=k.split(', ',1)[1];L=SUET.get(v)
        for x in (n,mm):
            if L and x and x>L: return 'la vida de %s tiene %d capítulos'%(v,L)
        return None
    if k=='Hesíodo, Teogonía':
        return 'la Teogonía tiene 1022 versos' if max(n or 0,mm or 0)>1022 else None
    if k=='Hesíodo, Trabajos y días':
        return 'Trabajos y días tiene 828 versos' if max(n or 0,mm or 0)>828 else None
    if k=='Aristóteles, Constitución de los atenienses':
        return 'tiene 69 capítulos' if n>69 else None
    f=A[k][2];r=f(b,n)
    if r: return r
    if mm and n and mm<n: return None
    return f(b,mm) if mm else None
# revisión a mano (16/12) del contenido de las citas más repetidas: de qué trata el pasaje
VERIF=[('Aristóteles, Constitución de los atenienses 51','los magistrados del mercado: agoránomos, metrónomos, sitofílaces y vigilantes del puerto'),
 ('Aristóteles, Política II 10','la constitución de Creta comparada con la de Esparta'),
 ('Heródoto VIII 55','el templo de Erecteo en la Acrópolis, con el olivo y el «mar» de Atenea y Poseidón; el olivo rebrota tras el incendio persa'),
 ('Aristóteles, Constitución de los atenienses 60','los atlotetas de las Panateneas y el aceite de los olivos sagrados para los premios'),
 ('Heródoto VI 105','Filípides corre a Esparta y se encuentra con Pan en el monte Partenio'),
 ('Suetonio, Tito 7 y 8','la fama de Tito y Berenice; sus obras, la inauguración del Anfiteatro, la erupción del Vesubio, el incendio y la peste'),
 ('Platón, República X','el mito de Er'),
 ('Estrabón XVII 1.6-1.10','Alejandría: el Faro, los puertos, los palacios y el Museo'),
 ('Dion Casio LXVI 21-25','el Vesubio (79), el incendio de Roma (80) y los juegos de inauguración del Anfiteatro'),
 ('Tucídides I 4','la talasocracia de Minos'),
 ('Tácito, Anales XI 24 y XI 15','el discurso de Claudio sobre los galos en el Senado; el colegio de los harúspices'),
 ('Suetonio, Augusto 49, 71 y 101','el ejército y la guardia; Augusto y los dados; su testamento, guardado por las vestales'),
 ('Ovidio, Metamorfosis VIII 183-235','Dédalo e Ícaro'),
 ('Homero, Ilíada IX 529-599','Fénix cuenta la historia de Meleagro'),
 ('Suetonio, Claudio 20','las obras públicas de Claudio: acueductos y el puerto de Ostia'),
 ('Jenofonte, Helénicas V 1, 31','el texto de la Paz del Rey (386 a.C.), el año del juego'),
 ('Hesíodo, Teogonía 477-484','Rea da a luz a Zeus en Creta, junto a Licto'),
 ('Estrabón XVII 1.46 y III 4, 8','Tebas de Egipto y el coloso de Memnón; Emporion'),
 ('Heródoto VII 43','Jerjes en Ilión: sube a la Pérgamo de Príamo y sacrifica mil bueyes a Atenea Ilíade'),
 ('Tucídides III 104','la purificación de Delos y su fiesta, con el himno homérico'),
 ('Heródoto I 23-24','Arión y el delfín'),
 ('Ovidio, Metamorfosis XII 210-535','lápitas y centauros en la boda de Pirítoo; Ceneo'),
 ('Heródoto VI 117','los muertos de Maratón: 6.400 persas y 192 atenienses; Epicelo'),
 ('Homero, Odisea XII 39-54','Circe advierte a Ulises de las Sirenas')]
def fecha(y): return ('%d a.C.'%-y) if y<0 else ('%d d.C.'%y)
def main():
    rows=scan();by=collections.OrderedDict();bad=[];warn=[]
    for r in rows:
        k=r[0];by.setdefault(k,[]).append(r)
        p=check(k,r[2],r[3],r[4])
        if p and p.startswith('aviso: '): warn.append((r,p[7:]))
        elif p: bad.append((r,p))
    date={k:v[1] for k,v in A.items()};date.update({'Hesíodo, Teogonía':-700,'Hesíodo, Trabajos y días':-700,'Aristóteles, Constitución de los atenienses':-330})
    out=['# Auditoría de las citas antiguas','',
     'Generada por `herramientas/auditoria_citas.py` a partir de `fuente/codigo/*.js`. Comprueba que el libro y el capítulo o verso citados **existen** '
     '(capítulos de las ediciones de referencia; versos de las ediciones canónicas) y señala los libros perdidos. No comprueba que el pasaje diga lo que '
     'el juego le atribuye: para eso, la columna de ejemplos indica dónde mirar (texto griego e inglés en Perseus, latino en The Latin Library, '
     'traducción española en la Biblioteca Clásica Gredos).','',
     '**Fecha** es la de la obra (aproximada). Las obras posteriores al 386 a.C. no pueden salir en boca de un personaje del modo Atenas, ni las posteriores '
     'al 80 d.C. en el modo Roma: ahí solo deben aparecer en la Narración, en las fuentes al pie o señaladas como posteriores (sueños del porvenir).','',
     '## Resumen','','| Obra | Fecha | Citas | Posterior al 386 a.C. | Posterior al 80 d.C. | Problemas |','|---|---|---|---|---|---|']
    nb=collections.Counter(r[0][0] for r in bad)
    keys=sorted(by,key=lambda k:-len(by[k]))
    for k in keys:
        y=date.get(k)
        if y is None and k.startswith('Suetonio'): y=121
        out.append('| %s | %s | %d | %s | %s | %s |'%(k,fecha(y) if y is not None else '—',len(by[k]),'sí' if y is not None and y>-386 else 'no','sí' if y is not None and y>80 else 'no',nb.get(k,0) or ''))
    out+=['','Total: **%d** referencias comprobadas en %d obras; **%d** con problemas y %d avisos.'%(len(rows),len(by),len(bad),len(warn)),'']
    out+=['## Problemas encontrados','']
    if not bad: out.append('Ninguno.')
    else:
        out+=['| Cita | Problema | Dónde |','|---|---|---|']
        seen=set()
        for r,p in bad:
            key=(r[1],r[5],r[6])
            if key in seen: continue
            seen.add(key);out.append('| %s | %s | `%s:%d`%s |'%(r[1].replace('|','/'),p,r[5],r[6],' (comentario)' if r[7] else ''))
    out+=['','## Avisos: libros que solo se conservan en fragmentos o resúmenes','',
     'No son errores si la cita sigue la numeración de los fragmentos (Diodoro VI-X y XXI-XL, Livio XI-XX y XLVI-CXLII en las Periochae, '
     'Dionisio XII-XX, Dion Casio I-XXXV). Los libros LXI-LXXX de Dion Casio se conservan en el resumen de Xifilino y se citan así con normalidad. '
     'Conviene decir «según el resumen de…» cuando el juego se apoya en ellos.','']
    if not warn: out.append('Ninguno.')
    else:
        out+=['| Cita | Aviso | Dónde |','|---|---|---|']
        for r,p in warn: out.append('| %s | %s | `%s:%d` |'%(r[1].replace('|','/'),p,r[5],r[6]))
    out+=['','Dion Casio LXI-LXXX (resumen de Xifilino): %d citas, sobre todo del libro LXVI (Vespasiano y Tito, el incendio del 80 y la inauguración del Anfiteatro).'%sum(1 for r in rows if r[0]=='Dion Casio' and r[2]>=61)]
    out+=['','## Contenido revisado a mano','','Las citas más repetidas, leídas una a una el 16/12: el pasaje trata de lo que el juego dice. ✓ en todas.','','| Cita | De qué trata el pasaje |','|---|---|']
    for c,t in VERIF: out.append('| %s | %s ✓ |'%(c,t))
    out+=['','## Citas más repetidas (las primeras que conviene leer)','','| Cita | Veces |','|---|---|']
    c=collections.Counter(r[1].rstrip(' ,.(') for r in rows if not r[7])
    for t,n in c.most_common(40): out.append('| %s | %d |'%(t.replace('|','/'),n))
    open(os.path.join(ROOT,'docs','auditoria_citas.md'),'w',encoding='utf-8').write('\n'.join(out)+'\n')
    print('%d citas, %d obras, %d con problemas, %d avisos -> docs/auditoria_citas.md'%(len(rows),len(by),len(bad),len(warn)))
    for r,p in bad[:60]: print(' ',r[1],'·',p,'·',r[5]+':'+str(r[6]))
if __name__=='__main__': main()
