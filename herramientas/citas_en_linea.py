#!/usr/bin/env python3
# Coteja el CONTENIDO de las citas antiguas del juego con los textos de Perseus Digital Library
# (PerseusDL/canonical-greekLit y canonical-latinLit en GitHub: original y traducción inglesa con la numeración de referencia).
# auditoria_citas.py comprueba que el libro y el capítulo existen; esta mira si lo que el juego cuenta cerca de la cita
# (los nombres propios de la frase) aparece en ese pasaje. Es una criba: lo que no casa se revisa a mano (docs/citas_en_linea.md).
#
# Uso: python3 herramientas/citas_en_linea.py [--descargar]
#   --descargar clona (disperso, solo las obras citadas) los dos repositorios en $PERSEUS (por defecto, la carpeta perseusdl junto al repositorio).
import os,re,sys,glob,html,unicodedata,collections,subprocess
import xml.etree.ElementTree as ET
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import auditoria_citas as AC
ROOT=AC.ROOT
PER=os.environ.get('PERSEUS',os.path.join(os.path.dirname(ROOT),'perseusdl'))
G='canonical-greeklit/data/';L='canonical-latinlit/data/'
# obra → (ficheros, nivel del libro, nivel del número, tipo) ; tipo 'p' prosa (capítulo exacto), 'v' verso (líneas o fichas)
W={
 'Heródoto':([G+'tlg0016/tlg001/*eng2.xml',G+'tlg0016/tlg001/*grc2.xml'],'book','chapter','p'),
 'Tucídides':([G+'tlg0003/tlg001/*perseus-eng4.xml',G+'tlg0003/tlg001/*grc2.xml'],'book','chapter','p'),
 'Pausanias':([G+'tlg0525/tlg001/*eng2.xml',G+'tlg0525/tlg001/*grc2.xml'],'book','chapter','p'),
 'Homero, Ilíada':([G+'tlg0012/tlg001/*eng3.xml',G+'tlg0012/tlg001/*grc2.xml'],'book','line','v'),
 'Homero, Odisea':([G+'tlg0012/tlg002/*eng3.xml',G+'tlg0012/tlg002/*grc2.xml'],'book','line','v'),
 'Virgilio, Eneida':([L+'phi0690/phi003/*eng2.xml',L+'phi0690/phi003/*lat2.xml'],'book','line','v'),
 'Ovidio, Metamorfosis':([L+'phi0959/phi006/*eng3.xml',L+'phi0959/phi006/*lat2.xml'],'book','line','v'),
 'Ovidio, Fastos':([L+'phi0959/phi007/*lat2.xml'],'book','line','v'),
 'Apuleyo, Metamorfosis':([L+'phi1212/phi002/*eng1.xml',L+'phi1212/phi002/*lat1.xml'],'book','chapter','p'),
 'Apolodoro, Biblioteca':([G+'tlg0548/tlg001/*eng2.xml',G+'tlg0548/tlg001/*grc2.xml'],'book','chapter','p'),
 'Tito Livio':([L+'phi0914/phi001/*eng*.xml',L+'phi0914/phi001/*lat*.xml'],'book','chapter','p'),
 'Dionisio de Halicarnaso':([G+'tlg0081/tlg001/*grc2.xml'],'book','chapter','p'),
 'Diodoro Sículo':([G+'tlg0060/tlg001/*grc*.xml'],'book','chapter','p'),
 'Dion Casio':([G+'tlg0385/tlg001/*grc2.xml','gut:dio_foster/*.txt'],'book','chapter','p'),   # Perseus solo trae XXXVI-LV en griego; el resto, la traducción de H. B. Foster (1905, Project Gutenberg)
 'Plinio el Viejo, Historia natural':([L+'phi0978/phi001/*lat2.xml',L+'phi0978/phi001/*eng1.xml'],'book','chapter|section','p'),   # se cita por capítulo (Loeb o Bostock) o por parágrafo: vale cualquiera de los tres
 'Vitruvio':([L+'phi1056/phi001/*eng2.xml',L+'phi1056/phi001/*lat2.xml'],'book','chapter','p'),
 'Estrabón':([G+'tlg0099/tlg001/*eng*.xml',G+'tlg0099/tlg001/*grc2.xml'],'book','chapter','p'),
 'Jenofonte, Helénicas':([G+'tlg0032/tlg001/*eng2.xml',G+'tlg0032/tlg001/*grc2.xml'],'book','chapter','p'),
 'Jenofonte, Anábasis':([G+'tlg0032/tlg006/*eng2.xml',G+'tlg0032/tlg006/*grc2.xml'],'book','chapter','p'),
 'Arriano, Anábasis':([G+'tlg0074/tlg001/*grc2.xml'],'book','chapter','p'),
 'Tácito, Anales':([L+'phi1351/phi005/*eng2.xml',L+'phi1351/phi005/*lat2.xml'],'book','chapter','p'),
 'Tácito, Historias':([L+'phi1351/phi004/*eng2.xml',L+'phi1351/phi004/*lat2.xml'],'book','chapter','p'),
 'Juvenal':([L+'phi1276/phi001/*lat2.xml'],'poem','line','v'),
 'Marcial':([L+'phi1294/phi002/*lat2.xml'],'book','poem','p'),
 'Platón, República':([G+'tlg0059/tlg030/*eng2.xml',G+'tlg0059/tlg030/*grc2.xml'],'book','section','p'),
 'Platón, Leyes':([G+'tlg0059/tlg034/*eng2.xml',G+'tlg0059/tlg034/*grc2.xml'],'book','section','p'),
 'Aristóteles, Política':([G+'tlg0086/tlg035/*eng2.xml',G+'tlg0086/tlg035/*grc2.xml'],'book','*','p'),   # Perseus va por páginas de Bekker, no por capítulos: se coteja con el libro entero
 'Aristóteles, Constitución de los atenienses':([G+'tlg0086/tlg003/*grc2.xml'],None,'section','p'),
 'Hesíodo, Teogonía':([G+'tlg0020/tlg001/*eng2.xml',G+'tlg0020/tlg001/*grc2.xml'],None,'line','v'),
 'Hesíodo, Trabajos y días':([G+'tlg0020/tlg002/*eng2.xml',G+'tlg0020/tlg002/*grc2.xml'],None,'line','v'),
}
SUETF={'Julio César':'abo011','Augusto':'abo012','Tiberio':'abo013','Calígula':'abo014','Claudio':'abo015','Nerón':'abo016','Galba':'abo017','Otón':'abo018','Vitelio':'abo019','Vespasiano':'abo020','Tito':'abo021','Domiciano':'abo022'}
for v,a in SUETF.items(): W['Suetonio, '+v]=([L+'phi1348/%s/*eng2.xml'%a,L+'phi1348/%s/*lat2.xml'%a],None,'chapter','p')

def descargar():
    os.makedirs(PER,exist_ok=True)
    for repo,pre in (('greeklit','tlg'),('latinlit','phi')):
        d=os.path.join(PER,'canonical-'+repo)
        if not os.path.isdir(d):
            subprocess.check_call(['git','clone','-q','--depth','1','--filter=blob:none','--sparse','https://github.com/PerseusDL/canonical-'+repo,d],env=dict(os.environ,GIT_LFS_SKIP_SMUDGE='1'))
        dirs=sorted({re.match(r'canonical-%s/data/(%s\d+)/'%(repo,pre),f).group(1) for fs,_,_,_ in W.values() for f in fs if f.startswith('canonical-'+repo)})
        subprocess.check_call(['git','-C',d,'sparse-checkout','set','--no-cone']+['/data/%s/'%x for x in dirs])
    d=os.path.join(PER,'dio_foster');os.makedirs(d,exist_ok=True)
    import urllib.request
    for n in (18047,11607,10162,10883,10890):
        f=os.path.join(d,'%d.txt'%n)
        if not os.path.exists(f):
            rq=urllib.request.Request('https://www.gutenberg.org/cache/epub/%d/pg%d.txt'%(n,n),headers={'User-Agent':'NostosEdu/1.0 (educational non-commercial)'})
            open(f,'wb').write(urllib.request.urlopen(rq).read())

# ---------- lectura de los TEI: trozos de texto con sus niveles (libro, capítulo, línea, ficha…)
TEI='{http://www.tei-c.org/ns/1.0}'
LEVELS=('book','poem','chapter','section','page','card','line')
def num(s):
    if s is None: return None
    m=re.match(r'\d+',str(s)); return int(m.group()) if m else None
def chunks(path):
    out=[];cur={}
    try: root=ET.parse(path).getroot()
    except ET.ParseError: return out
    body=root.find('.//'+TEI+'body')
    if body is None: body=root.find('.//body')   # TEI P4 sin espacio de nombres (Bostock)
    if body is None: return out
    def setlev(k,n):
        if k not in LEVELS: return
        i=LEVELS.index(k);cur[k]=n
        for j in LEVELS[i+1:]:
            if j!='line' or k in ('book','poem','card'): cur.pop(j,None)
    def walk(e):
        tag=e.tag.replace(TEI,'')
        if tag in ('note','bibl','head','ref'):   # notas del traductor fuera
            if e.tail: out.append((dict(cur),e.tail))
            return
        if tag in ('div1','div2','div3') and e.get('type') in LEVELS:
            n=num(e.get('n'))
            if n is not None: setlev(e.get('type'),n)
        elif tag=='div' and e.get('type')=='textpart':
            st=e.get('subtype');n=num(e.get('n'))
            if st=='subsection' and 'section' not in cur: st='section'
            if n is not None: setlev(st,n)
            if st=='card' and n is not None: cur['line']=n
        elif tag=='milestone' and e.get('unit') in LEVELS:
            n=num(e.get('n'))
            if n is not None: setlev(e.get('unit'),n)
            if e.get('unit')=='card' and n is not None: cur['line']=n
        elif tag in ('l','lb'):
            n=num(e.get('n'))
            if n is not None: cur['line']=n
            elif tag=='l' and 'line' in cur: cur['line']+=1
        if e.text: out.append((dict(cur),e.text))
        for c in e: walk(c)
        if e.tail: out.append((dict(cur),e.tail))
    walk(body);return out
def gutdio(path):
    # Dio's Rome (trad. H. B. Foster, Project Gutenberg 18047, 11607, 10162, 10883, 10890): «DIO'S ROMAN HISTORY / 61» abre cada libro
    # y «[Sidenote:--21--]» cada capítulo
    t=open(path,encoding='utf-8',errors='replace').read();out=[]
    parts=re.split(r"DIO'S ROMAN HISTORY\s*\n\s*(\d+)\s*\n",t)
    for i in range(1,len(parts),2):
        b=int(parts[i])
        for m in re.finditer(r"\[Sidenote:\s*--(\d+)--\]((?:(?!\[Sidenote:\s*--\d+--\]).)*)",parts[i+1],re.S):
            out.append(({'book':b,'chapter':int(m.group(1))},m.group(2)))
    return out
_CACHE={}
def texts(work):
    if work in _CACHE: return _CACHE[work]
    fs,bl,nl,ty=W[work];R=[]
    for pat in fs:
        if pat.startswith('gut:'):
            for p in sorted(glob.glob(os.path.join(PER,pat[4:]))): R.extend(gutdio(p))
            continue
        for p in sorted(glob.glob(os.path.join(PER,pat))): R.extend(chunks(p))
    _CACHE[work]=R;return R
def passage(work,b,n,m,slack):
    fs,bl,nl,ty=W[work];R=texts(work)
    if not R: return None
    lo=(n or 0)-slack;hi=(m or n or 0)+slack
    if ty=='v': lo-=6;hi+=6
    out=[]
    for lev,t in R:
        if bl and lev.get(bl)!=b: continue
        if nl=='*': out.append(t);continue
        xs=[lev.get(a) for a in nl.split('|')]
        if nl=='section' and xs[0] is None: xs=[lev.get('chapter')]
        if any(x is not None and lo<=x<=hi for x in xs): out.append(t)
    return ' '.join(out)

# ---------- nombres: comparación tolerante (acentos, transliteración griega, latín/inglés/español)
GR={'α':'a','β':'b','γ':'g','δ':'d','ε':'e','ζ':'z','η':'e','θ':'t','ι':'i','κ':'c','λ':'l','μ':'m','ν':'n','ξ':'x','ο':'o','π':'p','ρ':'r','σ':'s','ς':'s','τ':'t','υ':'u','φ':'f','χ':'c','ψ':'ps','ω':'o'}
def norm(s):
    s=unicodedata.normalize('NFD',s.lower());s=''.join(c for c in s if unicodedata.category(c)!='Mn')
    s=''.join(GR.get(c,c) for c in s)
    for a,b in (('ph','f'),('th','t'),('ch','c'),('rh','r'),('k','c'),('y','i'),('ae','e'),('oe','e'),('ou','u'),('j','i'),('v','u'),('w','u'),('qu','cu')): s=s.replace(a,b)
    s=re.sub(r'([a-z])\1',r'\1',s)
    return s
def stem(w):
    w=norm(w);return w[:max(4,min(6,len(w)-2))] if len(w)>4 else w
SYN={'zeus':['iupiter','iouis','iou','iuppiter','dios','dii'],'atenea':['atena','atene','minerua','paladi','palas','atenaie'],'hercules':['heracl','alcid'],'heracles':['hercul','alcid'],
 'ulises':['odise','uliss','uixe'],'hera':['iuno','iunon'],'afrodita':['uenus','uener','cipri','citer'],'ares':['mars','mart'],'hermes':['mercur'],'artemis':['diana'],'apolo':['apol','febo','phoeb','pito','loxi'],
 'poseidon':['neptun','posid','enosi'],'dioniso':['bacc','liber','dioni','iaco'],'hades':['pluto','dis','aido','aides'],'persefone':['proserp','core','persep'],'demeter':['ceres','cerer','deo'],'hefesto':['uulcan','hefai','hephae'],
 'cronos':['saturn','crono'],'eneas':['aenea','enea'],'troya':['troi','ilio','ilium','pergam'],'grecia':['hellas','grai','greec','achai','danai','argiu'],'griegos':['grai','greec','achai','danai','argiu','helen'],
 'cartago':['cartag','carth','poen','puni'],'roma':['roma','rome','urbs','quirit'],'ceres':['demet'],'venus':['afrod'],'minerva':['aten','palas'],'juno':['hera'],'jupiter':['zeus','iou','iuppi'],'marte':['ares','mars','mart'],
 'aquiles':['acil','pelid','aecid'],'egipto':['egipt','aegypt'],'persas':['pers','medes','medo','medi'],'persia':['pers','medes','medi'],'espartanos':['lacedaem','spart','lacon'],'esparta':['lacedaem','spart','lacon'],
 'atenienses':['atenia','atenai','atens'],'macedonia':['macedo'],'tebas':['teba','tebe','tebai','cadme'],'delfos':['delf','pito','pitia','pytho'],'olimpia':['olimpi','pisa','elis','alfeo'],'italia':['itali','ausoni','hesperi'],
 'sicilia':['sicil','sicel','trinac'],'creta':['cret','cnos'],'ninfas':['nimf'],'musas':['mus','camen'],'furias':['erini','eumeni','dira','furi'],'parcas':['moir','fata','parc'],'cupido':['amor','eros'],'eros':['amor','cupid'],
 'harpias':['arpi','harpi'],'sirenas':['siren','seiren'],'ciclope':['cicl','polife'],'ciclopes':['cicl'],'centauro':['centa'],'centauros':['centa'],'gigantes':['gigan'],'titanes':['titan'],'helios':['sol','sun','eli'],'sol':['helio','sun','sol']}
STOP=set(norm(w) for w in '''el la los las lo un una unos unas del al de en por para con sin segun como cuando donde aqui alli hoy ayer no si es son era fue pero y o que quien cual cada este esta estos estas ese esa eso aquel todo toda todos todas
tu su sus mi mis nuestro vuestra yo el ella ellos nosotros os les le se ya mas muy tambien asi entonces luego despues antes ahora aun hasta desde sobre entre tras dice dicen cuenta cuentan escribe escribio narra recuerda
libro canto verso capitulo vida vidas obra obras historia historias fuente fuentes cita ver vease cf mira oye fijate sabes mito mitos dios dioses diosa diosas rey reina heroe heroes ciudad templo santuario
pausanias herodoto tucidides homero iliada odisea virgilio eneida ovidio metamorfosis fastos apuleyo apolodoro biblioteca tito livio dionisio halicarnaso diodoro siculo dion casio plinio viejo natural vitruvio estrabon jenofonte
helenicas anabasis arriano tacito anales historias juvenal satiras marcial epigramas platon republica leyes aristoteles politica constitucion atenienses suetonio hesiodo teogonia trabajos dias augusto claudio neron
tiberio caligula galba oton vitelio vespasiano domiciano julio cesar demostenes plutarco aristofanes sofocles euripides esquilo pindaro safo cicerón ciceron horacio catulo propercio tibulo lucrecio seneca
a.c d.c siglo ano anos enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre lunes'''.split())
NAME=re.compile(r"\b([A-ZÁÉÍÓÚÑ][a-záéíóúñü]{2,}(?:\s(?:de|del)\s[A-ZÁÉÍÓÚ][a-záéíóúñ]+)?)")
CIT=re.compile(r'\b(?:'+'|'.join(p for _,(p,_,_) in AC.A.items())+r'|Suetonio|Hesíodo|Constitución de los atenienses)\b')
REFSEG=re.compile(r"^\s*(?:>?Fuentes:\s*)?[A-ZÁÉÍÓÚ][^;()]{0,80}?\b(?:[IVXLC]+|\d+[a-f]?)(?:[\s.,\-–]|$)")
def limpia(ctx):
    # quita las entradas de listas de fuentes («Autor, Obra XII 3;») y el autor suelto que precede a la cita («Aristóteles,»)
    out=[]
    for sg in re.split(r';',ctx):
        if '(' not in sg and REFSEG.match(sg): continue
        out.append(sg)
    t=';'.join(out)
    t=re.sub(r'(?:^|[;>]\s*)(?:>?Fuentes:\s*)?[A-ZÁÉÍÓÚ][\wáéíóúñ ]{0,40},\s*$','',t)
    return t
def keys(ctx):
    ctx=limpia(ctx)
    ks=[]
    for m in NAME.finditer(ctx):
        w=m.group(1).split()[0];n=norm(w)
        if n in STOP or len(n)<4: continue
        if n not in [norm(x) for x in ks]: ks.append(w)
    return ks
def found(k,blob):
    n=norm(k);cands=[stem(k)]+SYN.get(n,[])
    return any(c in blob for c in cands)
def context(line,pos,ref=''):
    # 1) en las listas de fuentes la descripción va detrás, entre paréntesis: «Tucídides VII 29.5 (una escuela en Micaleso)»
    e=pos+len(ref);m=re.match(r'\s*\(([^()]{3,200})\)',line[e:e+210])
    if m: return m.group(1)
    # 2) si no, la frase o frases que la preceden (hasta la cita anterior o 320 caracteres), dentro de la misma cadena
    a=max(0,pos-320);seg=line[a:pos]
    q=max(seg.rfind("'"),seg.rfind('"'),seg.rfind('`'))
    if q>=0: seg=seg[q+1:]
    prev=[m.end() for m in CIT.finditer(seg)]
    if prev and len(seg)-prev[-1]>40: seg=seg[prev[-1]:]
    return seg
def main():
    if '--descargar' in sys.argv: descargar()
    rows=AC.scan();res=collections.Counter();bad=[];near=[];nok=collections.Counter();tot=collections.Counter();notext=collections.Counter()
    lines={}
    for k,ref,b,n,mm,f,ln,com in rows:
        if com or n is None or k not in W: continue
        tot[k]+=1
        if f not in lines: lines[f]=open(os.path.join(ROOT,'fuente','codigo',f),encoding='utf-8').read().split('\n')
        line=lines[f][ln-1];pos=line.find(ref);ctx=context(line,pos if pos>=0 else 0,ref);ks=keys(ctx)
        if not ks: res['sin nombres']+=1;continue
        p=passage(k,b,n,mm,0)
        if p is None or not p.strip(): res['sin texto']+=1;notext[k]+=1;continue
        blob=norm(p)
        hit=[x for x in ks if found(x,blob)]
        if hit: res['casa']+=1;nok[k]+=1;continue
        p2=passage(k,b,n,mm,3 if W[k][3]=='p' else 40);blob2=norm(p2 or '')
        hit2=[x for x in ks if found(x,blob2)]
        if hit2: res['casa cerca']+=1;near.append((k,ref,f,ln,ks,hit2,ctx));continue
        res['no casa']+=1;bad.append((k,ref,f,ln,ks,ctx))
    o=['# Citas cotejadas con los textos de Perseus','',
       'Generado por `herramientas/citas_en_linea.py`. Para cada cita del juego (fuera de comentarios del código) se toman los nombres propios',
       'de la frase que la precede y se buscan en el pasaje citado de Perseus Digital Library (traducción inglesa y original griego o latino,',
       'con la numeración de referencia; nombres comparados sin acentos y con la transliteración y las equivalencias habituales:',
       'Zeus/Júpiter, Atenea/Minerva…). Es una criba automática: «no casa» no prueba un error, pero obliga a revisarla a mano.','',
       '## Revisión a mano (16/12/2026)','',
       'Se leyeron una a una las 163 que «no casan» y las 45 que «casan cerca». Casi todas son fallos de la criba, no del juego:',
       'el texto de Perseus solo está en griego o latín y el nombre no se reconoce (Lequeo/Λέχαιον, Escilunte/Σκιλλοῦς), el nombre de la',
       'frase no está en el pasaje aunque el hecho sí (Pericles en su propio discurso), la cita remite a un autor distinto del que la criba',
       'supone (Pseudo-Jenofonte frente a Aristóteles) o el «nombre» es una palabra del rótulo («Leyenda ·»). Errores reales encontrados y',
       'corregidos: la sacerdotisa del Hereo de Argos que provocó el incendio del 423 se llama Crisis (Χρυσίς, Tucídides IV 133), no Criseida.',
       'Plinio se coteja con el latín de Mayhoff (capítulo y parágrafo) y el inglés de Bostock (su propio capítulo): vale cualquiera de las tres',
       'numeraciones. Dion Casio, con el griego de Perseus (libros XXXVI-LV) y la traducción completa de H. B. Foster (1905, Project Gutenberg).',
       'Las 179 citas de los dos se revisaron además a mano, una a una, también las «sin nombres». Error encontrado y corregido: los jinetes',
       'del Gránico de Lisipo que Metelo llevó a Roma están en Plinio XXXIV 64, no en XXXVI 43 (113, templo de Júpiter Estátor).','',
       '| Resultado | Citas |','|---|---|']+['| %s | %d |'%(a,c) for a,c in res.most_common()]+['','## Por obra','','| Obra | Cotejadas | Casan en el pasaje exacto | Sin texto en Perseus |','|---|---|---|---|']
    o+=['| %s | %d | %d | %d |'%(k,tot[k],nok[k],notext[k]) for k in tot]
    o+=['','## No casan (revisar)','']
    for k,ref,f,ln,ks,ctx in bad: o.append('- `%s:%d` **%s** — nombres: %s — «%s»'%(f,ln,ref,', '.join(ks),html.unescape(ctx.strip())[-220:].replace('|','/')))
    o+=['','## Casan solo en los capítulos o versos vecinos (posible número desplazado)','']
    for k,ref,f,ln,ks,h,ctx in near: o.append('- `%s:%d` **%s** — está(n) cerca: %s'%(f,ln,ref,', '.join(h)))
    open(os.path.join(ROOT,'docs','citas_en_linea.md'),'w',encoding='utf-8').write('\n'.join(o)+'\n')
    print(dict(res),'→ docs/citas_en_linea.md')
if __name__=='__main__': main()
