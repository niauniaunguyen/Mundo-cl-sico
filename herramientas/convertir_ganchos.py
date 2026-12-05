# Convierte, una sola vez, las envolturas de gfTick con la forma estándar
#   {const f=gfTick;gfTick=function(dt){const r=f.apply(this,arguments);CUERPO;return r;};}
# en ganchos registrados:  gfHook('archivo:línea',function(dt){CUERPO});
# Dentro del cuerpo, «return r» pasa a «return». Las envolturas con otra forma se dejan como están y se listan.
# Convierte también los setInterval de nivel superior (línea que empieza por «setInterval(» y acaba en «,N);») en slowTick.
import re,sys,pathlib
D=pathlib.Path(__file__).resolve().parent.parent/'fuente'/'codigo'
PRE='{const f=gfTick;gfTick=function(dt){const r=f.apply(this,arguments);'
nh=ns=0;skip=[]
for p in sorted(D.glob('*.js')):
    s=p.read_text(encoding='utf-8');o=s;tag=p.name[:3]
    i=0
    while True:
        k=s.find(PRE,i)
        if k<0:break
        b=k+len('{const f=gfTick;gfTick=function(dt)')  # posición de la llave del cuerpo
        d=0;j=b
        while j<len(s):
            c=s[j]
            if c in '\'"`':
                q=c;j+=1
                while j<len(s) and s[j]!=q:
                    if s[j]=='\\':j+=1
                    j+=1
            elif c=='/' and s[j+1:j+2]=='/':
                j=s.index('\n',j)
                continue
            elif c=='{':d+=1
            elif c=='}':
                d-=1
                if d==0:break
            j+=1
        body=s[b+1:j]   # const r=...;CUERPO;return r;
        tail=s[j+1:j+4]
        inner=body[len('const r=f.apply(this,arguments);'):]
        if not inner.rstrip().endswith('return r;') or tail!=';}' and not s[j+1:j+3]==';}':
            skip.append(p.name+':'+str(s.count('\n',0,k)+1));i=k+1;continue
        inner=inner.rstrip()[:-len('return r;')]
        inner=re.sub(r'\breturn r\b','return',inner)
        line=s.count('\n',0,k)+1
        end=j+1
        if s[end:end+2]==';}':end+=2
        new="gfHook('%s:%d',function(dt){%s});"%(p.stem[:24],line,inner)
        s=s[:k]+new+s[end:];i=k+len(new);nh+=1
    L=s.split('\n')
    for n,l in enumerate(L):
        m=re.match(r'^setInterval\((.*),(\d+)\);\s*$',l)
        if m and p.name!='000_planificador.js':
            L[n]="slowTick(%s,%s,'%s:%d');"%(m.group(1),m.group(2),p.stem[:24],n+1);ns+=1
    s='\n'.join(L)
    if s!=o:p.write_text(s,encoding='utf-8')
print('ganchos convertidos',nh,'· setInterval convertidos',ns,'· sin convertir',len(skip),skip)
