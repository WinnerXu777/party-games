"""Put the page and its files together in one folder that any web server can serve.

    python live/site.py --data DATA --tex TEX --raw RAW --objects objects.json --node NODE --tools T --out SITE
"""
import argparse, json, os, shutil, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))


def main():
    ap = argparse.ArgumentParser(); [ap.add_argument(f, required=True) for f in ("--data", "--tex", "--raw", "--objects", "--node", "--tools", "--out")]; o = ap.parse_args(); D = os.path.join(o.out, "data"); shutil.rmtree(o.out, ignore_errors=True); os.makedirs(os.path.join(D, "basis")); mods = os.path.join(o.node, "node_modules")
    for d, names in ((o.data, ("room.bin", "light_moon.bin", "sky_moon.webp")), (o.tex, ("col.ktx2", "nrm.ktx2", "art.ktx2"))): [shutil.copy(os.path.join(d, n), D) for n in names]
    [shutil.copy(os.path.join(mods, "three/examples/jsm/libs/basis", n), os.path.join(D, "basis")) for n in ("basis_transcoder.js", "basis_transcoder.wasm")]
    J = json.load(open(o.objects)); json.dump(J, open(os.path.join(D, "objects.json"), "w"), ensure_ascii=False, separators=(",", ":")); W = json.load(open(os.path.join(HERE, "walk.json"))); W["colliders"] += [dict(t="r", x0=a, y0=b, x1=c, y1=d) for a, b, c, d in json.load(open(os.path.join(o.raw, "solid.json")))]; json.dump(W, open(os.path.join(D, "walk.json"), "w"))
    size = sum(os.path.getsize(os.path.join(p, f)) for p, _, fs in os.walk(D) for f in fs); shutil.copy(os.path.join(HERE, "page.html"), os.path.join(o.out, "index.html"))
    subprocess.run([os.path.join(mods, ".bin/esbuild"), os.path.join(HERE, "page.js"), f"--alias:live={os.path.abspath(o.tools)}/live.js", "--bundle", "--minify", "--format=esm", "--target=es2022", "--legal-comments=eof", f"--define:SIZE={size}", f"--outfile={o.out}/page.bundle.js"], check=True, env=dict(os.environ, NODE_PATH=os.path.abspath(mods))); print(f"{size / 1e6:.1f} MB in {o.out}")


if __name__ == "__main__": main()
