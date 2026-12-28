"""python look.py PERSON.npz PICTURE.png moments turns     a grey picture of a simulation: moments 0,14 and turns 0.4,1.8 in radians"""
import sys,numpy as np
from PIL import Image,ImageDraw
# quick grey look, several frames/views
import bpy,math
D=np.load(sys.argv[1],allow_pickle=False); fr=[int(x) for x in sys.argv[3].split(',')]; ang=[float(x) for x in sys.argv[4].split(',')]
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
cols=dict(top=(.12,.2,.33,1),trousers=(.25,.22,.18,1),under=(.6,.42,.32,1))
def mat(c):
    m=bpy.data.materials.new('m'); m.diffuse_color=c; m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs[0].default_value=c; b.inputs['Roughness'].default_value=.9; return m
M={k:mat(c) for k,c in cols.items()}; n=0
for a in ang:
  for f in fr:
    for k in cols:
        x=D[k][f]; t=D[k+'_tris']
        me=bpy.data.meshes.new(k); c,s=math.cos(a),math.sin(a); y=np.c_[x[:,0]*c-x[:,1]*s+n*1.0,x[:,0]*s+x[:,1]*c,x[:,2]]; 
        y[:,0:2]-=0; me.from_pydata(y.tolist(),[],t.tolist()); me.shade_smooth(); o=bpy.data.objects.new(k,me); me.materials.append(M[k]); sc.collection.objects.link(o)
    n+=1
c=bpy.data.objects.new('c',bpy.data.cameras.new('c')); sc.collection.objects.link(c); c.location=((n-1)/2,-6,.92); c.rotation_euler=(math.pi/2,0,0); c.data.type='ORTHO'; c.data.ortho_scale=max(n*1.0,1.9*1.6); sc.camera=c
l=bpy.data.objects.new('l',bpy.data.lights.new('l','SUN')); sc.collection.objects.link(l); l.rotation_euler=(.9,0,-.8); l.data.energy=4
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.4,.45,.5,1)
sc.render.engine='CYCLES'; sc.cycles.samples=12; W=1500; sc.render.resolution_x=W; sc.render.resolution_y=int(W*1.95/c.data.ortho_scale); sc.render.filepath=sys.argv[2]; bpy.ops.render.render(write_still=True)
