"""Reads the head of every Rocketbox person: python heads.py K N, run in the folder that holds RB/ (microsoft-rocketbox); part K of N goes to headsK.pkl. Join the parts into one dictionary, heads.pkl."""
import sys,glob,os,numpy as np,bpy,pickle
import io,contextlib
k,n=int(sys.argv[1]),int(sys.argv[2])
avs=sorted({"/".join(f.split("/")[3:5]) for f in glob.glob("RB/Assets/Avatars/*/*/Export/*.fbx")})[k::n]
bpy.ops.wm.read_factory_settings(use_empty=True); out={}
for a in avs:
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=f"RB/Assets/Avatars/{a}/Export/{a.split('/')[1]}.fbx")
        arm=next(o for o in bpy.data.objects if o.type=="ARMATURE"); ms=[o for o in bpy.data.objects if o.type=="MESH"]; m=max(ms,key=lambda o:len(o.data.vertices)); me=m.data
        h=next(i for i,x in enumerate(me.materials) if "head" in x.name); uv=me.uv_layers[0].data; W=m.matrix_world
        T=[]; 
        me.calc_loop_triangles()
        L=[l for t in me.loop_triangles if t.material_index==h for l in t.loops]
        vi=np.array([me.loops[l].vertex_index for l in L]); U=np.array([uv[l].uv[:] for l in L],np.float32); P=np.array([(W@me.vertices[i].co)[:] for i in vi],np.float32)
        b=arm.data.bones[0].name[:5]; J={x.name[6:]:np.array((arm.matrix_world@x.head_local)[:]) for x in arm.data.bones}
        # weights
        g={v.index:v.name[6:] for v in m.vertex_groups}; w={int(i):[(g[q.group],q.weight) for q in me.vertices[int(i)].groups] for i in np.unique(vi)}
        out[a]=dict(vi=vi,uv=U,p=P,J=J,w=w)
    except Exception as e: print(a,repr(e))
pickle.dump(out,open(f"heads{k}.pkl","wb")); print(len(out))
