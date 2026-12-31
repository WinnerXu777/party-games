"""All clips for the page: python bake.py OUT_FOLDER [names...]   (RBF: folder of take_rocketbox.py, CMU: the recordings; see README)

Writes clips.json (what there is) and clips_M.bin.gz, clips_F.bin.gz: one row for each moment, 58 bones, each as 4 x int16 turn in the person's space (/ 32767) and 3 x int16 place (/ 8000, metres).
Made pieces are kept in OUT_FOLDER/made, so that only the named ones are made again.
"""
import gzip, json, os, sys
from multiprocessing import Pool
import numpy as np
from body import *
from cloth import everything, join
import walks, jobs

EVERY = {"walk": 1, "stand": 4, "job": 2}                                          # which frames are kept: walks 30 a second, jobs 15, standing 8


def ends(name, sk):                                                                # what sitting down begins and ends in, so that the cloth has no jump there
    if name in jobs.ride.JOINS: return [(k, None if n is None else everything(jobs.JOBS[n](sk))[0][0]) for k, n in zip((0, -1), jobs.ride.JOINS[name])]
    if "." not in name or name.split(".")[0] in walks.GAITS: return []
    seat, way = name.split("."); a = [(None if seat == "sleep_side" else "stand"), seat]; a = a if way == "in" else a[::-1]; return [(k, None if n is None else everything(jobs.JOBS[n](sk))[0][0]) for k, n in zip((0, -1), a)]


def pack(c, step, joined=()):
    G, X = everything(c)
    for k, G0 in joined:
        if G0 is not None: u = np.arange(len(c)) if k == 0 else np.arange(len(c))[::-1]; u = np.clip(1 - u / (.35 * len(c)), 0, 1); G, X = join(G, X, c.sk, k, G0, u * u * (3 - 2 * u))
    n = len(c); back = yaw(-c.way[:, 2]); xy = np.c_[c.way[:, :2], np.zeros(n)]; B = G.shape[1]; G = np.stack([(back * R.from_quat(G[:, b])).as_quat() for b in range(B)], 1); X = np.stack([back.apply(X[:, b] - xy) for b in range(B)], 1)
    many = max(2, round(n / step)) if c.loop else max(2, round((n - 1) / step) + 1); f = np.arange(many) * n / many if c.loop else np.linspace(0, n - 1, many); i = np.floor(f).astype(int); j = (i + 1) % n if c.loop else np.minimum(i + 1, n - 1); k = f - i; G = slerp(G[i], G[j], k); X = X[i] * (1 - k)[:, None, None] + X[j] * k[:, None, None]
    way = np.vstack([c.way, c.way[:1] + [*c.stride, 0]]) if c.loop else c.way; g = np.linspace(0, len(way) - 1, many + 1 if c.loop else many); way = np.stack([np.interp(g, np.arange(len(way)), way[:, a]) for a in range(3)], 1)
    return np.round(G * 32767).astype("<i2"), np.round(X * 8000).astype("<i2"), way, (n if c.loop else n - 1) / FPS


def make(a):
    name, sex, out = a; sk = SK[sex]; got = walks.gait(name, sk) if name in walks.GAITS else {name: jobs.JOBS[name](sk)}; tools = walks.TOOLS.get(name) or jobs.TOOLS.get(name, [])
    for k, c in got.items():
        step = EVERY["stand"] if k.endswith(".stand") else EVERY["walk"] if name in walks.GAITS and k == name else 2 if name in walks.GAITS else EVERY["stand"] if name in jobs.daily.QUIET else 1 if name in jobs.ride.HORSE or name in ("child_run", "adze", "beat_drum", "thresh", "pound_grain", "ram_earth", "saw", "winnow", "juggle", "kick_ball", "dragon_boat_paddle", "whirl_dance", "sword_practice", "clap_cheer", "lion_dance", "spit_roast") else EVERY["job"]; step = 1 if name in ("chop_wood", "hoe", "hammer_forge", "wash_clothes") else step; G, X, way, sec = pack(c, step, ends(name, sk)); meta = dict(id=k, count=len(G), loop=c.loop, seconds=round(sec, 4), tools=[t for t, _ in tools], stage=jobs.STAGE.get(name))
        if c.loop and c.stride.any(): meta["stride"] = round(float(-c.stride[1]), 4)
        for key, t in (("seat", jobs.SEAT), ("shown", jobs.SHOWN), ("together", jobs.times.TOGETHER), ("from", jobs.work.FROM)):
            q = name.split(".")[0] if key == "from" else name
            if q in t and (key != "from" or "." in name): meta[key] = t[q]
        if name in jobs.ride.HORSE: meta |= dict(horse=jobs.ride.HORSE[name], rounds=jobs.ride.ROUNDS.get(name, 1))
        if name in jobs.ride.MOUNTED: meta["mounted"] = jobs.ride.MOUNTED[name]
        if name.startswith("sleep_side"): meta["eyes"] = "closed" if name == "sleep_side" else "closing" if name.endswith(".in") else "opening"
        if hasattr(c, "meta"): meta |= c.meta
        np.savez_compressed(f"{out}/made/{k}_{sex}.npz", G=G, X=X, way=way, meta=json.dumps(meta))
    return name, sex, len(got)


if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out + "/made", exist_ok=True); want = sys.argv[2:] or [*walks.GAITS, *jobs.JOBS]
    with Pool(int(os.environ.get("JOBS_AT_ONCE", 4))) as p:
        for r in p.imap_unordered(make, [(n, s, out) for n in want for s in "MF"]): print(*r, flush=True)
    from glob import glob
    order = [k for n in [*walks.GAITS, *jobs.JOBS] for k in ([n] + [f"{n}.{a}" for a in ("stand", "start", "stop", "left", "right", "back", "back_r")] if n in walks.GAITS else [n]) if os.path.exists(f"{out}/made/{k}_F.npz") and os.path.exists(f"{out}/made/{k}_M.npz")]; table, first, rows = [], 0, {"M": [], "F": []}
    for k in order:
        d = {s: np.load(f"{out}/made/{k}_{s}.npz") for s in "MF"}; m = json.loads(str(d["M"]["meta"])); f = json.loads(str(d["F"]["meta"])); assert m["count"] == f["count"], (k, m["count"], f["count"]); m["first"] = first; first += m["count"]; still = not np.ptp(d["M"]["way"], axis=0).any()
        if not still: m["way"] = {s: np.round(d[s]["way"], 4).tolist() for s in "MF"}
        if "stride" in m: m["stride"] = {"M": m["stride"], "F": f["stride"]}
        table.append(m); [rows[s].append(np.concatenate([d[s]["G"], d[s]["X"]], 2)) for s in "MF"]
    for s in "MF":
        a = np.concatenate(rows[s]); b = a.reshape(len(a), -1); e = b.copy(); e[1:] -= b[:-1]                # differences from row to row pack better
        open(f"{out}/clips_{s}.bin.gz", "wb").write(gzip.compress(e.astype("<i2").tobytes(), 9))
    json.dump(dict(version=1, bones=58, rows=first, sockets={"pole": "R Shoulder", "load": "L Shoulder", "load2": "Back"}, clips=table), open(out + "/clips.json", "w"), separators=(",", ":")); print(first, "rows,", len(table), "clips, MB", [round(os.path.getsize(f"{out}/clips_{s}.bin.gz") / 1e6, 2) for s in "MF"])
