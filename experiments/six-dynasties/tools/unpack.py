"""Takes the Rocketbox files (MIT, see LICENSE-Rocketbox.md) apart into plain numbers. python unpack.py ASSETS OUT  file.fbx ...   (needs bpy)
Bodies and animals: points, triangles, picture places, bones and weights. Recorded movements: where every bone is in every frame."""
import bpy, sys, os, numpy as np
R, O = sys.argv[1], sys.argv[2]
for p in sys.argv[3:]:
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=f'{R}/{p}'); name = os.path.basename(p).split('.')[0]
    arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); bones = [b.name for b in arm.data.bones]; short = [b.split(' ', 1)[-1] for b in bones]; parent = [bones.index(b.parent.name) if b.parent else -1 for b in arm.data.bones]; W = np.array(arm.matrix_world)
    meshes = [o for o in bpy.data.objects if o.type == 'MESH']
    if meshes and 'Animations' not in p:
        rest = np.array([np.array(arm.matrix_world @ b.matrix_local) for b in arm.data.bones]); V, T, UV, M, WI, WW = [], [], [], [], [], []; o0 = 0; mats = []
        for o in meshes:
            me = o.data; me.calc_loop_triangles(); w = np.array(o.matrix_world); v = np.array([q.co for q in me.vertices]); v = v @ w[:3, :3].T + w[:3, 3]; uv = np.array([l.uv for l in me.uv_layers[0].data]); names = [g.name for g in o.vertex_groups]
            wi = np.zeros((len(v), 4), int); ww = np.zeros((len(v), 4))
            for i, q in enumerate(me.vertices):
                g = sorted(((e.weight, bones.index(names[e.group])) for e in q.groups if names[e.group] in bones), reverse=True)[:4]
                for k, (a, b) in enumerate(g): ww[i, k], wi[i, k] = a, b
            V.append(v); T.append(np.array([t.vertices for t in me.loop_triangles]) + o0); UV.append(np.array([[uv[l] for l in t.loops] for t in me.loop_triangles])); M.append(np.array([t.material_index for t in me.loop_triangles]) + len(mats)); mats += [m.name for m in me.materials]; WI.append(wi); WW.append(ww); o0 += len(v)
        ww = np.vstack(WW); ww /= np.maximum(ww.sum(1, keepdims=True), 1e-9); np.savez_compressed(f'{O}/{name}.npz', v=np.vstack(V), t=np.vstack(T), uv=np.vstack(UV), m=np.hstack(M), mats=mats, wi=np.vstack(WI), ww=ww, bones=short, parent=parent, rest=rest); print('OK', name, o0, mats)
    else:
        a = next(a for a in bpy.data.actions if a.name.startswith('Bip01|')); f0, f1 = (int(round(v)) for v in a.frame_range); keep = [i for i, s in enumerate(short) if not s.endswith('Nub') and (parent[i] < 0 or not short[parent[i]].startswith(('Head', 'MJaw')))]; F = []
        for f in range(f0, f1 + 1): bpy.context.scene.frame_set(f); F.append([W @ np.array(arm.pose.bones[bones[i]].matrix) for i in keep])
        np.savez_compressed(f'{O}/{name}.npz', bones=[short[i] for i in keep], frames=np.array(F, 'f4')); print('OK', name, len(F))
