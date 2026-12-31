"""The one skeleton of everybody in every city: python skeleton.py OUT.json   (RB: microsoft-rocketbox; needs pip install bpy)

58 bones: 22 of the body, 12 of the hands, the jaw, 16 that carry cloth and hair, 7 places to hold or carry things. Two sets of lengths, M and F; a child is M or F drawn smaller.
Body, hands and jaw keep the names (without "Bip01 ") and the axes of Rocketbox, so its recorded clips fit as they are. The other bones stand along the axes of the bone they hang on (rest turn = identity from the parent).
Metres, z up, looking along -y, left hand at +x. In three.js turn the whole person by -90 degrees round x: y up, looking along +z.
off: from the parent's joint, in the parent's own axes; rest: turn in the person's space (x, y, z, w); at: place in the person's space.
"""
import json, os, sys
import bpy
import numpy as np
from mathutils import Vector

RB = os.environ.get("RB", "RB") + "/Assets/Avatars/Professions/"
BODY = ["Pelvis", "Spine", "Spine1", "Spine2", "Neck", "Head"] + [f"{s} {b}" for s in "LR" for b in ("Clavicle", "UpperArm", "Forearm", "Hand")] + [f"{s} {b}" for s in "LR" for b in ("Thigh", "Calf", "Foot", "Toe0")]
HANDS = [f"{s} Finger{k}" for s in "LR" for k in ("0", "01", "1", "11", "2", "21")]          # thumb, first finger, and the other three together, two joints each
ROUND = {"FL": 25, "SL": 90, "BL": 155, "BR": 205, "SR": 270, "FR": 335}                     # where the skirt's bones stand round the hips, degrees from the front towards the left


def bones(avatar):
    old = set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=f"{RB}{avatar}/Export/{avatar}.fbx"); arm = next(o for o in bpy.data.objects if o not in old and o.type == "ARMATURE"); W = arm.matrix_world; B = {b.name[6:]: b for b in arm.data.bones}
    names, par, at, rest = [], [], [], []
    def add(k, p, x, q): names.append(k); par.append(names.index(p) if p else -1); at.append([float(v) for v in x]); rest.append(q)
    for k in BODY + HANDS + ["MJaw"]: b = B[k]; M = W @ b.matrix_local; add(k, b.parent.name[6:] if b.parent and k != "Pelvis" else None, M.translation, M.to_quaternion().normalized())
    X = lambda k: Vector(at[names.index(k)]); Q = lambda k: rest[names.index(k)]
    hang = lambda k, p, x: add(k, p, x, Q(p))
    hip, knee = X("L Thigh").z, X("L Calf").z
    for k, a in ROUND.items():                                                    # a skirt hangs in six strips of two bones: from the hips, and from just above the knees
        a = np.radians(a); d = Vector((np.sin(a) * .155, -np.cos(a) * .125 + X("Pelvis").y, 0)); hang(f"Skirt {k}", "Pelvis", d + Vector((0, 0, hip + .06))); hang(f"Skirt {k}1", f"Skirt {k}", d * 1.12 + Vector((0, 0, (hip + knee) / 2 + .02)))
    for s in "LR": hang(f"{s} Sleeve", f"{s} Forearm", X(f"{s} Hand").lerp(X(f"{s} Forearm"), .35))      # the bag of a wide sleeve, below the wrist
    hang("Tail", "Head", X("Head") + Vector((0, .10, .06))); hang("Tail1", "Tail", X("Head") + Vector((0, .13, -.16)))      # a plait, ribbons, the tails of a hat
    for s in "LR": add(f"{s} Hold", f"{s} Hand", X(f"{s} Hand").lerp(X(f"{s} Finger2"), .95) + Vector((0, -.02, 0)), Q(f"{s} Hand"))      # the middle of the closed hand
    for s in "LR": sh = X(f"{s} UpperArm"); hang(f"{s} Shoulder", f"{s} Clavicle", Vector((sh.x * .72, sh.y, sh.z + .075)))      # a pole or a yoke
    hang("Back", "Spine2", X("Spine2") + Vector((0, .15, 0))); hang("Crown", "Head", X("Head") + Vector((0, -.01, .235))); hang("Belt", "Pelvis", X("Spine") + Vector((0, -.14, 0)))
    off = [list(rest[p].inverted() @ (Vector(at[i]) - Vector(at[p]))) if p >= 0 else [0, 0, 0] for i, p in enumerate(par)]; r = lambda a: np.round(np.array(a, float), 6).tolist()
    return names, par, dict(off=r(off), rest=r([[q.x, q.y, q.z, q.w] for q in rest]), at=r(at))


if __name__ == "__main__":
    bpy.ops.wm.read_factory_settings(use_empty=True); n, p, M = bones("Sports_Male_01"); n2, p2, F = bones("Sports_Female_01"); assert n == n2 and p == p2
    json.dump(dict(version=1, names=n, par=p, M=M, F=F), open(sys.argv[1], "w"), separators=(",", ":")); print(len(n), "bones"); print(n)
