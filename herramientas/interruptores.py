#!/usr/bin/env python3
# Inventario de los interruptores de la dirección (?xx=0, ?xx=1) y de las envolturas (16/12).
# Con tantas optimizaciones por tandas, cada módulo nuevo trae su interruptor para la prueba A/B y para apagarlo si algo va mal.
# Este inventario dice cuáles hay, en qué módulo, qué apagan (el título del módulo) y cuáles caen también con ?nuevo=0; y qué funciones
# llevan más envolturas encima (candidatas a reescribirse de una vez, con calma, cuando se toque esa parte).
# Salida: docs/interruptores.md
#   python3 herramientas/interruptores.py
import re, os, glob, collections
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOG=re.compile(r"\[\?&\]\(?([a-z0-9|]+)\)?=([01])")
WR=re.compile(r"\{const ([A-Za-z_$][\w$]*)=([A-Za-z_$][\w$.]*);\2=function")
def title(lines):
    for l in lines[:3]:
        m=re.match(r'//\s*=+\s*(.*)',l)
        if m: return m.group(1).strip()
    return ''
def main():
    T=collections.OrderedDict();W=collections.Counter();Wf=collections.defaultdict(set)
    for f in sorted(glob.glob(os.path.join(ROOT,'fuente','codigo','*.js'))):
        name=os.path.basename(f);L=open(f,encoding='utf-8').read().split('\n');tt=title(L)
        for i,l in enumerate(L,1):
            for m in TOG.finditer(l):
                keys=m.group(1).split('|');v=m.group(2)
                for k in keys:
                    if k=='nuevo': continue
                    key='?%s=%s'%(k,v)
                    e=T.setdefault(key,{'files':[],'nuevo':False,'t':tt})
                    if (name,i) not in e['files']: e['files'].append((name,i))
                    if 'nuevo' in keys: e['nuevo']=True
            for m in WR.finditer(l): W[m.group(2)]+=1;Wf[m.group(2)].add(name)
    out=['# Interruptores de la dirección y envolturas','','Generado por `herramientas/interruptores.py`. Un interruptor se añade a la dirección del juego (por ejemplo `atenas.html?modo=atenas&fl=0`). '
         'Los marcados con **nuevo** también se apagan todos a la vez con `?nuevo=0`, que deja el juego como antes de las optimizaciones de diciembre: es la primera prueba cuando algo se ve mal '
         '(así se localizaron las manchas negras de las colinas el 16/12).','',
         '## Interruptores (%d)'%len(T),'','| Interruptor | Con ?nuevo=0 | Módulo | Qué es |','|---|---|---|---|']
    for k in sorted(T,key=lambda k:(T[k]['files'][0][0],k)):
        e=T[k];fs=', '.join('`%s:%d`'%x for x in e['files'][:3])+(' …' if len(e['files'])>3 else '')
        out.append('| `%s` | %s | %s | %s |'%(k,'sí' if e['nuevo'] else '',fs,e['t'].replace('|','/')[:140]))
    out+=['','## Funciones con más envolturas','','Cada `{const f=X;X=function(…){…f(…)…}}` añade una capa. Muchas capas sobre la misma función hacen más difícil seguir lo que pasa en cada imagen; '
          'cuando se toque una de estas partes, conviene juntar las capas en una sola función (y medir antes y después).','','| Función | Envolturas | Módulos |','|---|---|---|']
    for k,n in W.most_common(30): out.append('| `%s` | %d | %s |'%(k,n,', '.join(sorted(Wf[k]))[:220]))
    out+=['','Total: %d envolturas sobre %d funciones.'%(sum(W.values()),len(W))]
    open(os.path.join(ROOT,'docs','interruptores.md'),'w',encoding='utf-8').write('\n'.join(out)+'\n')
    print('%d interruptores, %d envolturas sobre %d funciones -> docs/interruptores.md'%(len(T),sum(W.values()),len(W)))
if __name__=='__main__': main()
