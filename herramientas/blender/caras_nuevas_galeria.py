# Galería de las caras nuevas: aplica a la figura del juego (personaje_<tipo>_uno.glb) el mismo campo de desplazamiento que usa
# 345_personajes_9.js (modelos/caras_nuevas.bin + modelos/caras_nuevas.json) y renderiza cada cara de frente y de tres cuartos.
# Uso: /opt/bvenv/bin/python herramientas/blender/caras_nuevas_galeria.py -- carpeta_salida [ids…]
import bpy,sys,os,json,math,numpy as np
from mathutils import Vector
from scipy.interpolate import RegularGridInterpolator
A=sys.argv[sys.argv.index('--')+1:];OUT=A[0];ONLY=set(A[1:]);os.makedirs(OUT,exist_ok=True)
RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
J=json.load(open(os.path.join(RAIZ,'modelos','caras_nuevas.json'),encoding='utf-8'));G=J['grid']
B=np.fromfile(os.path.join(RAIZ,'modelos','caras_nuevas.bin'),np.int8).reshape(len(J['caras']),G['ny'],G['nz'],G['nx'],3).astype(float)/127*G['amp']
ys=G['y0']+np.arange(G['ny'])*G['h'];zs=G['z0']+np.arange(G['nz'])*G['h'];xs=G['x0']+np.arange(G['nx'])*G['h']
def scene(kind):
    bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=os.path.join(RAIZ,'modelos','personaje_%s_uno.glb'%kind))
    me=[o for o in bpy.data.objects if o.type=='MESH' and len(o.data.vertices)>1000][0]
    for o in bpy.data.objects:
        if o.type=='ARMATURE':o.data.pose_position='REST'
    for mt in bpy.data.materials:   # solo la textura (el color de los vértices del juego son marcas para el sombreador, no colores)
        if not mt.use_nodes:continue
        nt=mt.node_tree;im=[n for n in nt.nodes if n.type=='TEX_IMAGE'];bs=[n for n in nt.nodes if n.type=='BSDF_PRINCIPLED']
        if im and bs:nt.links.new(im[0].outputs['Color'],bs[0].inputs['Base Color']);bs[0].inputs['Roughness'].default_value=0.8
    sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=16;sc.render.resolution_x=320;sc.render.resolution_y=360
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(0.75,0.72,0.68,1);w.node_tree.nodes['Background'].inputs[1].default_value=0.9
    l=bpy.data.lights.new('s','SUN');l.energy=3.2;lo=bpy.data.objects.new('s',l);lo.rotation_euler=(math.radians(55),0,math.radians(-35));sc.collection.objects.link(lo)
    c=bpy.data.cameras.new('c');c.lens=110;co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co
    return sc,co,me
def eye_center(me,sx):
    P=np.array([v.co[:] for v in me.data.vertices]);col=me.data.color_attributes[0];C=np.zeros((len(P),4))
    if col.domain=='POINT':
        for i,d in enumerate(col.data):C[i]=d.color[:]
    else:
        for l in me.data.loops:C[l.vertex_index]=col.data[l.index].color[:]
    sk=np.where((C[:,2]<0.75)&(C[:,1]>0.75)&(P[:,2]>1.3)&(np.abs(P[:,0])<0.02))[0];n=P[sk[np.argmin(P[sk,1])]]   # blender: la cara mira a -Y
    no=J['nose'][sx];return P,Vector((n[0]-no[0],n[1]+no[2],n[2]-no[1]))   # juego (x, y arriba, z delante) → blender (x, -z, y)
def apply(me,P,E,fi):
    rel=np.stack([P[:,0]-E.x,P[:,2]-E.z,-(P[:,1]-E.y)],1)   # juego relativo a los ojos
    if fi is None:D=np.zeros_like(rel)
    else:
        D=np.zeros_like(rel)
        for k in range(3):D[:,k]=RegularGridInterpolator((ys,zs,xs),B[fi][...,k],bounds_error=False,fill_value=0)(rel[:,[1,2,0]])
    for i,v in enumerate(me.data.vertices):v.co=Vector((P[i,0]+D[i,0],P[i,1]-D[i,2],P[i,2]+D[i,1]))
for sx,kind in (('male','ciudadano'),('female','mujer')):
    L=[(None,'neutra')]+[(i,c['id']) for i,c in enumerate(J['caras']) if c['sx']==sx and (not ONLY or c['id'] in ONLY)]
    sc,co,me=scene(kind);P,E=eye_center(me,sx)
    for fi,nm in L:
        apply(me,P,E,fi)
        for view,ang in ((0,0),(1,38)):
            a=math.radians(ang);d=0.95;co.location=Vector((E.x+math.sin(a)*d,E.y-math.cos(a)*d,E.z-0.015));co.rotation_euler=(math.radians(90),0,a)
            sc.render.filepath=os.path.join(OUT,'%s_%s_%d.png'%(sx,nm,view));bpy.ops.render.render(write_still=True)
print('hecho')
