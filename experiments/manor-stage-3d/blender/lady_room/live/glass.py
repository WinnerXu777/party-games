"""The glass of the mirror stays clean. Run it after phone.py, then phone.py again with --from pack.

    python live/glass.py --work OUT/work

The night begins with the cloth over the mirror, so the shading in the corners (phone.py, `ao`) takes the glass for the bottom of a deep crack. The game's shader puts dust and grease into cracks, and the picture in the mirror would look milky once the cloth is off."""
import argparse, os
import numpy as np

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--work", required=True); path = os.path.join(ap.parse_args().work, "baked.npz"); d = dict(np.load(path)); glass = d["mat"] == list(d["names"]).index("lady_mirror")
    print(f"{glass.sum()} points of glass, open to the light {d['ao'][glass].mean():.2f} before, 0.90 now"); d["ao"][glass] = 0.90; np.savez(path, **d)

if __name__ == "__main__": main()
