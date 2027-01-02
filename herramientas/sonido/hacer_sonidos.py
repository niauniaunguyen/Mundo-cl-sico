#!/usr/bin/env python3
"""Hace modelos/sonidos.bin: las grabaciones de naturaleza, animales y talleres que usa 505_sonidos_de_verdad.js.

Todas las grabaciones son de Freesound y de dominio público (CC0), sacadas de la copia de FSD50K en huggingface.co. Aunque la CC0 no
obliga, se apunta el título, el número y quién la grabó (modelos/sonidos_creditos.json), y el juego lo enseña.
Uso: python3 herramientas/sonido/hacer_sonidos.py CARPETA_DE_TRABAJO      (necesita ffmpeg y numpy)
Formato de sonidos.bin: 4 bytes (largo de la cabecera), cabecera JSON {nombre:[posición, largo, bucle_s]}, y los MP3 seguidos.
 · bucles: el archivo es periódico (un periodo y un poco más), así que se puede repetir cualquier ventana de un periodo aunque el
   descompresor del navegador meta silencio al principio. bucle_s es ese periodo.
 · sueltos: se cortan solos por los silencios; cada trozo es una variante (cabra0, cabra1…)."""
import sys,json,csv,struct,subprocess,wave,pathlib,urllib.request
import numpy as np
W=pathlib.Path(sys.argv[1]);W.mkdir(parents=True,exist_ok=True);R=pathlib.Path(__file__).resolve().parents[2]
B='https://huggingface.co/datasets/Fhrozen/FSD50k/resolve/main/';UA={'User-Agent':'NostosEdu/1.0 (educational non-commercial)'}
SR=32000
def baja(u,f):
    if not f.exists() or not f.stat().st_size: f.write_bytes(urllib.request.urlopen(urllib.request.Request(B+u,headers=UA),timeout=120).read())
    return f
INF={}
for s in('dev','eval'):
    for k,v in json.load(open(baja(f'metadata/{s}_clips_info_FSD50K.json',W/f'{s}_clips_info_FSD50K.json'))).items(): v['_s']=s;INF[k]=v
# nombre: (Freesound, filtro de ffmpeg, desde, hasta)  → BUCLES, normalizados a -24 dB de media
BUCLES={'olas':(400660,'highpass=f=70',0.5,21),'muelle':(55041,'highpass=f=110,lowpass=f=9000',2.5,17.5),'arroyo':(43152,'highpass=f=150',1,13),'rio':(411844,'highpass=f=100,lowpass=f=9000',2,14),
 'cascada':(406065,'highpass=f=80,lowpass=f=9000',2,10),'fuente':(276279,'highpass=f=250',0.5,8.6),'gentio':(260123,'highpass=f=140,lowpass=f=1500',1,20),
 'fuego':(70895,'highpass=f=250',1,13.5),'abejas':(421726,'highpass=f=130,lowpass=f=7000',0.2,6),'ranas':(348266,'highpass=f=350,lowpass=f=6000',0.8,13),
 'cencerros':(157398,'highpass=f=500',1,21),'viento':(371719,'highpass=f=250,lowpass=f=6000',1,13)}
# nombre: (Freesound, filtro, desde, hasta, variantes, hueco mínimo entre trozos)  → SUELTOS, pico a -3 dB
SUELTOS={'cabra':(200333,'highpass=f=250',0,8.1,4,0.25),'cabrito':(188182,'highpass=f=300',0,0.9,1,1),'oveja':(414541,'highpass=f=130,lowpass=f=5000',0,4.5,3,0.3),'vaca':(401636,'highpass=f=130,lowpass=f=5000',0,5.5,2,0.3),
 'cerdo':(352698,'highpass=f=120',0,8.1,3,0.25),'gallina':(353252,'highpass=f=350',0,7.3,[(0.1,1.45),(1.9,3.2),(4.2,5.6)],0),'gallo':(385820,'highpass=f=350',0,2.1,1,1),'gallo_lejos':(398733,'highpass=f=500,lowpass=f=5000',5,24,2,0.5),
 'corneja':(418181,'highpass=f=450',0,12.2,3,0.8),'cuervo':(66763,'highpass=f=400,lowpass=f=6000',0,2.1,2,0.25),'gaviota':(73497,'highpass=f=700',0,3.7,1,1),'gaviotas':(331685,'highpass=f=900',4,24,3,0.5),
 'alondra':(244357,'highpass=f=1800',0,9,1,9),'mirlo':(397061,'highpass=f=1200',0,21.8,[(2.8,5.7),(7.8,10.2),(11.2,13.8)],0),'vencejo':(395629,'highpass=f=2000',0,18.8,2,1.2),'paloma':(319512,'highpass=f=250,lowpass=f=1500',0,7,1,3),
 'autillo':(429185,'highpass=f=900,lowpass=f=2200',0,20.6,2,0.6),'ganso':(407490,'highpass=f=400,lowpass=f=6000',7,14,1,5),'pato':(416519,'highpass=f=350,lowpass=f=6000',0,21.2,3,0.5),'perro':(418156,'highpass=f=150',0,15.8,3,0.45),
 'yunque':(420102,'highpass=f=400',0,20,4,0.4),'golpe':(386126,'highpass=f=200',0,0.8,1,1),'mazo':(154465,'highpass=f=90',0,5.3,3,0.25),'hacha':(419928,'highpass=f=80',0,8.6,3,0.5),
 'sierra':(333288,'highpass=f=120',0.5,3.7,1,3),'cincel':(389692,'asetrate=%d*0.42,aresample=%d,highpass=f=300',0,15,4,0.35),'lija':(420061,'highpass=f=300',7,11.7,1,3),
 'carro':(53488,'highpass=f=170,lowpass=f=7000',1.5,12.5,1,20),'remo':(316596,'highpass=f=120',0,1.4,1,1),'remo_suave':(316598,'highpass=f=150',0,1.5,1,1),'esquila':(350707,'highpass=f=300',0,2.9,1,1)}
def pcm(k,fl,a,b):
    k=str(k);v=INF[k];assert 'publicdomain/zero' in v['license'],k+' no es CC0: '+v['license']
    f=baja(f"clips/{v['_s']}/{k}.wav",W/f'{k}.wav')
    if '%d' in fl:
        with wave.open(str(f)) as w: fl=fl%(w.getframerate(),SR)
    d=subprocess.run(['ffmpeg','-v','error','-i',str(f),'-ac','1','-af',fl,'-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(d,np.float32).astype(float);return x[int(a*SR):int(b*SR)]
def mp3(x,kb):
    p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a',f'{kb}k','-map_metadata','-1','-f','mp3','-'],input=np.clip(x,-0.98,0.98).astype(np.float32).tobytes(),capture_output=True,check=True).stdout
    return p
def rms(x): return float(np.sqrt((x**2).mean()))
def corta(y):
    y=y.copy();fi=int((0.35 if len(y)>2*SR else 0.012)*SR);fo=min(len(y)//2,int((0.6 if len(y)>2*SR else 0.16)*SR));y[:fi]*=np.linspace(0,1,fi);y[-fo:]*=np.linspace(1,0,fo)**1.5;return y*0.7/np.abs(y).max()
def trozos(x,n,hueco,golpes=False):
    if isinstance(n,list): return [corta(x[int(a*SR):int(b*SR)]) for a,b in n]
    h=SR//50;m=len(x)//h;e=np.sqrt((x[:m*h].reshape(m,h)**2).mean(1)+1e-12);db=20*np.log10(e);fondo=np.percentile(db,20);u=max(db.max()-24,min(fondo+7,db.max()-9))
    on=db>u;seg=[];i=0
    while i<m:
        if on[i]:
            j=i
            while j+1<m and on[j+1:j+1+int(hueco*50)+1].any(): j+=1
            seg.append((i,j+1));i=j+1
        else: i+=1
    seg=[s for s in seg if s[1]-s[0]>=2];seg.sort(key=lambda s:-float((e[s[0]:s[1]]**2).sum()));out=[]
    for a,b in sorted(seg[:n]):
        a=max(0,a*h-int(0.03*SR));b=min(len(x),b*h+int(0.18*SR));y=x[a:b]
        if b-a>2*SR and not golpes: out.append(corta(y));continue
        y=y.copy();fi=min(len(y)//4,int(0.012*SR));fo=min(len(y)//2,int(0.16*SR));y[:fi]*=np.linspace(0,1,fi);y[-fo:]*=np.linspace(1,0,fo)**1.5;out.append(y*0.7/np.abs(y).max())
    return out
cab={};dat=b'';cre=[]
def mete(n,b,L):
    global dat
    cab[n]=[len(dat),len(b),round(L,4)];dat+=b
for n,(k,fl,a,b) in BUCLES.items():
    x=pcm(k,fl,a,b);c=int(min(1.5,len(x)/SR/4)*SR);r=np.linspace(0,1,c);L=len(x)-c     # el final se funde con el principio
    y=x[:L].copy();y[:c]=x[:c]*np.sin(r*np.pi/2)+x[L:]*np.cos(r*np.pi/2);y*=0.063/rms(y);pk=np.abs(y).max()
    if pk>0.9: y=np.tanh(y/0.6)*0.6 if pk>1.4 else y*0.9/pk
    p=int(0.25*SR);mete(n,mp3(np.concatenate([y[-p:],y,y[:p]]),40),L/SR);print('%-12s bucle %5.1f s · media %.1f dB · pico %.1f dB'%(n,L/SR,20*np.log10(rms(y)),20*np.log10(np.abs(y).max())))
    cre.append([n,k,INF[str(k)]['title'],INF[str(k)]['uploader']])
for n,(k,fl,a,b,v,h) in SUELTOS.items():
    t=trozos(pcm(k,fl,a,b),v,h,n in('yunque','cincel','sierra','lija','cerdo'));print('%-12s %d variantes: %s s'%(n,len(t),' '.join('%.2f'%(len(y)/SR) for y in t)))
    for i,y in enumerate(t): mete(n+str(i),mp3(y,48),0)
    cre.append([n,k,INF[str(k)]['title'],INF[str(k)]['uploader']])
c=json.dumps(cab,separators=(',',':')).encode();(R/'modelos'/'sonidos.bin').write_bytes(struct.pack('<I',len(c))+c+dat)
(R/'modelos'/'sonidos_creditos.json').write_text(json.dumps(cre,ensure_ascii=False,indent=0),encoding='utf-8')
print(len(cab),'sonidos,',round((len(c)+len(dat))/1e6,2),'MB')
