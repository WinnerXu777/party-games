"""Bake another evening into a finished set, straight from its room.bin: no Blender file and no scans needed.

    python relight.py web/garden/v1 --beside web/stage/v1 web/hall/v1 --node NODE --set moon --look looks/moon.json [--lights lights.json]

Writes light_<set>.bin into the first folder. `--beside`: finished sets in the same axes that keep light away and throw some back. The colour that surfaces throw back is the one of the material table; a scan without a tint counts as grey.
"""
import argparse, gzip, json, os, struct, subprocess, sys, tempfile
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import bake, parts


def opened(folder, node):
    d = tempfile.mkdtemp(); subprocess.run(["node", os.path.join(HERE, "unpack.mjs"), "open", os.path.join(folder, "room.bin"), d], env=dict(os.environ, NODE_MODULES_AT=node), check=True); h = json.load(open(f"{d}/head.json")); n = h["vertices"]
    g = np.fromfile(f"{d}/geo", np.uint16).reshape(n, 8); o = np.fromfile(f"{d}/nor", np.uint8).reshape(n, 4); I = np.fromfile(f"{d}/idx", np.uint32); P = g[:, :3] * (h["size"] / 65535) + h["lo"]; q = o[:, :2].astype(np.int8) / 127.0; z = 1 - np.abs(q).sum(1); s = np.where(q >= 0, 1.0, -1.0); low = z < 0; q = np.where(low[:, None], (1 - np.abs(q[:, ::-1])) * s, q); N = np.column_stack([q, z]); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
    hidden = np.array([False] + [bool(p.get("hidden")) for p in h.get("things") or []])[g[:, 7]]; T = np.concatenate([I[c["start"]:c["start"] + c["count"]] for c in h["cells"]]).reshape(-1, 3); up = lambda a: np.column_stack([a[:, 0], -a[:, 2], a[:, 1]]); return h, up(P), up(N), T, g[:, 3] % 256, hidden


def table(h):
    s = lambda c: 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055; return [dict(col="", hex="#" + "".join(f"{round(255 * min(1, max(0, s(0.25 * v)))):02x}" for v in m[1][:3]), **({"glow": 1} if max(m[4][:3]) > 0 else {})) for m in h["materials"]]


def main():
    ap = argparse.ArgumentParser(); a = ap.add_argument; a("room"); a("--beside", nargs="*", default=[]); a("--node", required=True); a("--set", default="moon"); a("--look", required=True); a("--lights"); a("--rays", type=int, default=64); o = ap.parse_args()
    h, P, N, T, M, _ = opened(o.room, o.node); mats = table(h); V, S, K = [P], [T], [M[T[:, 0]]]; off = len(P)
    for f in o.beside:
        h2, p, _, t, m, hidden = opened(f, o.node); t = t[~hidden[t[:, 0]]]; V.append(p); S.append(t + off); K.append(m[t[:, 0]] + len(mats)); off += len(p); mats += table(h2)
    names = [str(i) for i in range(len(mats))]; parts.materials = lambda extra=None: dict(zip(names, mats)); tmp = tempfile.mkdtemp(); room = os.path.join(tmp, "room.npz"); used = np.zeros(len(P), bool); used[T] = True      # corners of the rough version only get the light of their neighbours
    np.savez(room, pos=P.astype(np.float32), nor=N.astype(np.float32), tri=T, mat=M.astype(np.int64), names=np.array(names), solidV=np.vstack(V).astype(np.float32), solidT=np.concatenate(S).astype(np.int64), solidM=np.concatenate(K).astype(np.int64)); print(f"{len(P):,} vertices, {len(np.concatenate(S)):,} triangles round them, {(~used).sum():,} vertices unused", flush=True)
    bake.ao(argparse.Namespace(room=room, rays=24, far=2.2)); lights = o.lights
    if not lights: lights = os.path.join(tmp, "none.json"); open(lights, "w").write("[]")
    bake.light(argparse.Namespace(room=room, look=o.look, lights=lights, tex=None, materials=None, set=o.set, rays=o.rays, smooth=2)); d = np.load(room); E, D = d[o.set], d[o.set + "_dir"]; scale = float(np.percentile(E, 99.95)); n = len(E)
    u8 = lambda v: np.clip(np.round(v * 255), 0, 255).astype(np.uint8); s8 = lambda v: np.clip(np.round(v * 127), -127, 127).astype(np.int8); z = np.zeros(n, np.uint8); np.column_stack([u8(np.sqrt(np.clip(E / scale, 0, 1))), z, s8(np.column_stack([D[:, 0], D[:, 2], -D[:, 1]])).view(np.uint8), z]).tofile(f"{tmp}/light")
    subprocess.run(["node", os.path.join(HERE, "unpack.mjs"), "shut", f"{tmp}/light", str(n), f"{tmp}/enc"], env=dict(os.environ, NODE_MODULES_AT=o.node), check=True); blob = open(f"{tmp}/enc", "rb").read(); head = json.dumps(dict(vertices=n, scale=scale, parts={o.set: [0, len(blob)]}), separators=(",", ":")).encode(); head += b" " * (-len(head) % 4)
    out = os.path.join(o.room, f"light_{o.set}.bin"); open(out, "wb").write(gzip.compress(struct.pack("<I", len(head)) + head + blob, 9, mtime=0)); print(out, round(os.path.getsize(out) / 1e6, 2), "MB")


if __name__ == "__main__": main()
