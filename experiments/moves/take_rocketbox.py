"""Recorded clips of Rocketbox -> the turns of our bones: python take_rocketbox.py SKELETON.json OUT_FOLDER part of   (part 0..of-1, to run several at once)
Writes NAME.npz: q [frame, bone, xyzw] turns in the person's space of the 35 recorded bones, p [frame, 3] the hips in metres, 30 a second."""
import glob, json, os, sys
import bpy
import numpy as np
S = json.load(open(sys.argv[1])); out, part, of = sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); names = S["names"][:35]
RB = os.environ.get("RB", "RB") + "/Assets/Animations/"; files = sorted(glob.glob(RB + "*/*.fbx"))[part::of]
for f in files:
    n = os.path.basename(f)[:-8].replace(" ", "_").replace("-", "_"); to = f"{out}/{n}.npz"
    if os.path.exists(to): continue
    bpy.ops.wm.read_factory_settings(use_empty=True)
    try: bpy.ops.import_scene.fbx(filepath=f)
    except Exception as e: print("not read", n, e, flush=True); continue
    arm = next(o for o in bpy.data.objects if o.type == "ARMATURE"); pre = next(b.name for b in arm.pose.bones if b.name.endswith("Pelvis"))[:-6]; B = [arm.pose.bones.get(pre + k) for k in names]
    if any(b is None for b in B[:22]): print("bones missing", n, flush=True); continue
    a = arm.animation_data.action; r = [int(x) for x in a.frame_range]; q, p = [], []
    for i in range(r[0], r[1] + 1):
        bpy.context.scene.frame_set(i); W = arm.matrix_world; row = []
        for b in B:
            if b is None: row.append((0, 0, 0, 1)); continue
            u = (W @ b.matrix).to_quaternion().normalized(); row.append((u.x, u.y, u.z, u.w))
        q.append(row); p.append((W @ B[0].matrix).translation[:])
    np.savez_compressed(to, q=np.array(q, np.float32), p=np.array(p, np.float32), has=np.array([b is not None for b in B]))
