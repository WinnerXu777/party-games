"""The hall as a room of the whole manor: the same light copy, turned into the axes that all rooms share, without the stand-in for the bridge.

    python live/game.py --tools T --raw RAW --tex TEX --node NODE --lights lights.json --objects objects.json --sky moon=sky_moon.webp lamps=sky_lamps.webp --basisu BASISU --out SET

Shared axes: x east, y north, z up, metres, zero in the middle of the Opera Stage's courtyard (MANOR in build.py says where the hall stands there). The files in SET:

    room.bin, light_moon.bin, light_lamps.bin   for loadRoom of live/live.js, packed with gzip like the courtyard's
    sky_moon.webp, sky_lamps.webp               the sky with the hall's bamboo in front of it
    add/                                        the texture layers the hall adds to the shared ones, and layers.json: `shared` says how many layers at the start of the hall's own numbering are the courtyard's scans
    walk.json, objects.json                     where one can walk, and the list of things
    doors.json                                  the ways in and out, and the point the sky was photographed from: room.uniforms.uSkyAt.value.set(x, z, -y) of `sky_from`, or the bamboo stands in the wrong place
"""
import argparse, glob, gzip, json, math, os, shutil, subprocess, sys, tempfile
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); X, Y, Z = 36.4, 1.8, 0.45                                       # MANOR in build.py, turned by -90 degrees
STAND_IN = {"bridge_end"}                                                                                          # the Opera Stage has the real one
GATE = [[-1.3, -10.35, 1.3, -6.0], [-0.55, -7.0, 0.55, -5.2]]                                                      # to walk on besides walk.json: the path to the gate, and through it
r4 = lambda v: [round(float(q), 4) for q in v]


def turn(v): v = np.asarray(v, float); return np.stack([v[..., 1], -v[..., 0], v[..., 2]], -1)
def place(v): return turn(v) + [X, Y, Z]
def spin(q): a, b, c = turn(q[:3]); return r4([a, b, c, q[3]])
def rect(a, b, c, d): p, q = place([a, b, 0]), place([c, d, 0]); return [round(float(x), 3) for x in (min(p[0], q[0]), min(p[1], q[1]), max(p[0], q[0]), max(p[1], q[1]))]
def box(lo, hi): a, b = place(lo), place(hi); return r4(np.minimum(a, b)), r4(np.maximum(a, b))


def room(d):
    """Everything in room.npz that is a place or a direction."""
    d = dict(d)
    for k in ("pos", "solidV", "rescue"): d[k] = place(d[k]).astype(np.float32)
    for k in ("nor", "moon_dir", "lamps_dir"): d[k] = turn(d[k]).astype(np.float32)
    parts = json.loads(str(d["parts"]))
    for p in parts:
        p["lo"], p["hi"] = box(p["lo"], p["hi"]); p["pivot"] = r4(place(p["pivot"]))
        if "hinge" in p: p["hinge"] = dict(p["hinge"], axis=r4(turn(p["hinge"]["axis"])))
        if "slide" in p: p["slide"] = r4(turn(p["slide"]))
        if "poses" in p: p["poses"] = {k: dict(quat=spin(q["quat"]), move=r4(turn(q["move"]))) for k, q in p["poses"].items()}
        left = set(p) - {"id", "thing", "lo", "hi", "pivot", "hinge", "slide", "poses", "can", "start", "state", "on", "shown", "hidden"}; assert not left, f"{p['id']}: turn these too? {left}"
    return dict(d, parts=np.array(json.dumps(parts)))


AT, WAY, FREE = {"at", "hinge", "peephole"}, {"axis", "normal", "slide"}, {"blocks", "can", "covers", "fits_a_person", "home", "id", "lets_see_through", "light", "loud", "marks_on", "name", "needs", "note", "on", "parts", "reach", "sound", "start", "under", "values", "writing", "faces_for_marks", "holds", "moves_with", "ms", "node", "poses", "shown", "state", "turn", "watts"}
def things(J):
    """objects.json. Sizes of whole things are boxes along the room's axes, so width and depth change places; the size of a clear surface or of a quarter-turned pose stays."""
    def go(o, inside):
        out = {}
        for k, v in o.items():
            if k in AT: out[k] = r4(place(v))
            elif k in WAY: out[k] = r4(turn(v))
            elif k == "quat": out[k] = spin(v)
            elif k == "faces": out[k] = round((v + math.pi / 2) % (2 * math.pi), 3)
            elif k == "size": out[k] = [v[1], v[0], *v[2:]] if len(v) == 3 else v
            elif k == "spots": out[k] = {n: r4(place(q)) for n, q in v.items()}
            elif k == "poses": out[k] = {n: go(q, k) for n, q in v.items()}
            elif k in ("parts", "holds", "faces_for_marks"): out[k] = [go(q, k) for q in v]
            elif k == "light": out[k] = go(v, k)
            else: assert k in FREE, f"{inside}: turn {k} too?"; out[k] = v
        return out
    return dict(room=J["room"], units="metres; x east, y north, z up, in the axes that all rooms of the manor share (zero in the middle of the courtyard)", faces=J["faces"], parts=J["parts"], objects=[go(t, "a thing") for t in J["objects"]])


def walk(W, solid):
    """walk.json. The step up to the porch becomes narrow level strips, because the pages know slopes along y only."""
    high = []
    for h in W["heights"]:
        a, b, c, d = h["rect"]
        if "ramp" not in h: high.append(dict(rect=rect(a, b, c, d), z=round(h["z"] + Z, 3))); continue
        n = 8; high += [dict(rect=rect(a, b + (d - b) * i / n, c, b + (d - b) * (i + 1) / n), z=round(h["z0"] + (h["z1"] - h["z0"]) * (i + 0.5) / n + Z, 3)) for i in range(n)]
    ground = [dict(rect=rect(-7.8, -10.4, 7.8, -6.0), z=0.0)]
    return dict(walkable=[rect(*q) for q in W["walkable"] + GATE], heights=[dict(rect=rect(-5.8, -0.9, 5.8, 10.2), z=Z)] + ground + high, colliders=[dict(t="r", **dict(zip(("x0", "y0", "x1", "y1"), rect(*q)))) for q in [[c["x0"], c["y0"], c["x1"], c["y1"]] for c in W["colliders"]] + solid + [[-1.6, -6.4, -0.75, -6.0], [0.75, -6.4, 1.6, -6.0]]])


def doors(J):
    """The ways in and out. `line` is the threshold from one jamb to the other, `to` the side that leads out of the hall."""
    leaf = {t["id"]: t["parts"][0] for t in J["objects"] if t["parts"] and "hinge" in t["parts"][0]}; line = lambda a, b, y, z: [r4(place([a, y, z])), r4(place([b, y, z]))]
    front = {k: r4(place(leaf[k]["hinge"])) for k in (f"hall.door{i}" for i in range(1, 7))}
    return dict(axes="x east, y north, z up, metres, zero in the middle of the courtyard", hall=dict(at=[X, Y, Z], turned_degrees=-90), sky_from=r4(place([0, -4, 1.2])), doors=[
        dict(id="moon gate", leads="courtyard", line=line(-1.22, 1.22, -6.2, -0.45), to="west", middle=r4(place([0, -6.2, 0.73])), radius=1.22, wall=0.34, leaves=[], note="a round opening without leaves; 0.6 m wide at the ground, 2.4 m at the waist. The hall brings the wall it is in, from y = -5.97 to 9.57 and 3.4 m high, and the path from x = 26.0 to the gate: leave the courtyard's own garden wall out between those two"),
        dict(id="front door", leads="forecourt", line=line(-1.91, 1.91, 1.8, 0.0), to="west", leaves=front, open=["hall.door3", "hall.door4"], opening=[r4(place([-0.63, 1.8, 0]))[1], r4(place([0.63, 1.8, 0]))[1]], note="six leaves; the middle two start open and leave 1.26 m"),
        dict(id="side door", leads="lane", line=line(-5.62, -5.62, 8.19, 0.0)[:1] + line(-5.62, -5.62, 9.11, 0.0)[:1], to="north", leaves={"hall.sideDoor": r4(place(leaf["hall.sideDoor"]["hinge"]))}),
        dict(id="lane end", leads="grotto", line=line(-7.56, -5.84, 11.6, -0.14), to="east", leaves=[], note="1.72 m wide, 2.02 m high. Closed by the part side_lane_end until the Rockery Grotto is loaded behind it: room.part('side_lane_end').show(false)")])


def sheets(tex, basisu, out, relief=512):
    """Only the texture layers that the courtyard's set does not have already."""
    from importlib import import_module
    M = import_module("materials"); L = json.load(open(os.path.join(tex, "layers.json"))); n = len(M.SCANS); assert L["col"][:n] == L["nrm"][:n] == list(M.SCANS); os.makedirs(out, exist_ok=True)
    run = lambda name, files, *a: subprocess.run([basisu, "-ktx2", "-tex_array", "-tex_type", "2darray", "-mipmap", *a, "-output_file", os.path.join(out, name), *sum((["-file", f] for f in files), [])], check=True, stdout=subprocess.DEVNULL)
    png = lambda kind, k: os.path.join(tex, "png", f"{kind}_{k}.png"); tmp = tempfile.mkdtemp(); uastc = ("-uastc", "-uastc_level", "1", "-uastc_rdo_l", "1.5", "-linear", "-ktx2_zstandard_level", "18")
    run("col.ktx2", [png("c", k) for k in L["col"][n:]], "-q", "190", "-comp_level", "2"); [Image.merge("RGBA", [c.resize((relief, relief), Image.BOX) for c in Image.open(png("n", k)).split()]).save(f"{tmp}/{k}.png") for k in L["nrm"][n:]]; run("nrm.ktx2", [f"{tmp}/{k}.png" for k in L["nrm"][n:]], *uastc); shutil.rmtree(tmp); shutil.copy(os.path.join(tex, "art.ktx2"), out)
    json.dump(dict(shared=n, col=L["col"][n:], nrm=L["nrm"][n:], art=L["art"], metres=L["metres"], numbers="in room.bin a col or nrm layer below `shared` is that layer of the courtyard's set; from there on it is layer minus `shared` of this one. art is the hall's alone"), open(os.path.join(out, "layers.json"), "w"), indent=1)


def main():
    ap = argparse.ArgumentParser(); [ap.add_argument(f, required=True) for f in ("--tools", "--raw", "--tex", "--node", "--lights", "--objects", "--basisu", "--out")]; ap.add_argument("--sky", nargs="+", default=[]); o = ap.parse_args()
    sys.path.insert(0, o.tools); tmp = tempfile.mkdtemp(); raw = os.path.join(tmp, "raw"); os.makedirs(raw); os.makedirs(o.out, exist_ok=True); mats = os.path.join(HERE, "materials.json"); tool = lambda name, *a: subprocess.run([sys.executable, os.path.join(o.tools, name), *map(str, a)], check=True)
    for f in glob.glob(os.path.join(os.path.abspath(o.raw), "*")):
        if os.path.basename(f)[:-4] not in STAND_IN: os.symlink(f, os.path.join(raw, os.path.basename(f)))
    W = json.load(open(os.path.join(HERE, "walk.json"))); json.dump(dict(W, walkable=W["walkable"] + GATE), open(f"{tmp}/walk.json", "w")); R = f"{tmp}/room.npz"
    tool("mesh.py", "--raw", raw, "--tex", o.tex, "--rules", f"{raw}/rules.json", "--node", os.path.abspath(o.node), "--walk", f"{tmp}/walk.json", "--parts", f"{raw}/parts.json", "--materials", mats, "--out", R); tool("bake.py", "ao", "--room", R, "--far", 0.8)
    for s in ("moon", "lamps"): tool("bake.py", "light", "--room", R, "--set", s, "--look", os.path.join(HERE, s + ".json"), "--lights", o.lights, "--tex", o.tex, "--materials", mats)
    np.savez(f"{tmp}/turned.npz", **room(np.load(R))); A = json.load(open(os.path.join(HERE, "about.json"))); up = lambda v: [v[0], v[2], -v[1]]; down = lambda v: [v[0], -v[2], v[1]]
    a, b = (place(down(q)) for q in A["box"]); json.dump(dict(probe=r4(up(place(down(A["probe"])))), box=[r4(np.minimum(up(a), up(b))), r4(np.maximum(up(a), up(b)))], moon=[r4(up(place(down(A["moon"][0])))), *A["moon"][1:]]), open(f"{tmp}/about.json", "w"))      # the moon stands where the courtyard's does: no moonDir
    tool("pack.py", "--room", f"{tmp}/turned.npz", "--tex", o.tex, "--node", os.path.abspath(o.node), "--out", o.out, "--sets", "moon,lamps", "--materials", mats, "--about", f"{tmp}/about.json")
    for f in glob.glob(os.path.join(o.out, "*.bin")): b = open(f, "rb").read(); open(f, "wb").write(gzip.compress(b, 9, mtime=0)); print(os.path.basename(f), f"{os.path.getsize(f) / 1e6:.2f} MB packed")
    for q in o.sky: k, f = q.split("="); im = np.asarray(Image.open(f).convert("RGB")); Image.fromarray(np.roll(im, im.shape[1] // 4, 1)).save(os.path.join(o.out, f"sky_{k}.webp"), quality=90, method=6)      # sky.py rolled it the other way
    J = json.load(open(o.objects)); put = lambda a, f, **k: json.dump(a, open(os.path.join(o.out, f), "w"), ensure_ascii=False, **k); put(things(J), "objects.json", separators=(",", ":")); put(walk(W, json.load(open(f"{raw}/solid.json"))), "walk.json"); put(doors(J), "doors.json", indent=1); sheets(o.tex, o.basisu, os.path.join(o.out, "add")); shutil.rmtree(tmp)
    print(f"{sum(os.path.getsize(os.path.join(p, f)) for p, _, fs in os.walk(o.out) for f in fs) / 1e6:.1f} MB in {o.out}")


if __name__ == "__main__": main()
