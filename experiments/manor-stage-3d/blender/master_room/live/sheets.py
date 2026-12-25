"""The room's own pictures, as ../../family_house/live/sheets.py makes them, except that a picture with a painted relief of its own, sheets/relief/NAME.png, keeps it: normal x, normal y, roughness, and in the alpha channel where there is something (materials with "cut") or nothing.

    python live/sheets.py --own sheets --tex TEX --node NPM --out OUT/tex"""
import importlib.util, os
import numpy as np
from PIL import Image
at = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "family_house", "live", "sheets.py"); spec = importlib.util.spec_from_file_location("house_sheets", at); house = importlib.util.module_from_spec(spec); spec.loader.exec_module(house); plain = house.sheet

def sheet(path, png, k, size=1024):
    plain(path, png, k, size); own = os.path.join(os.path.dirname(path), "relief", os.path.basename(path))
    if os.path.exists(own): house.save(np.asarray(Image.open(own).resize((size // 2, size // 2), Image.LANCZOS), np.float32) / 255, f"{png}/a_{k}.png")

house.sheet = sheet
if __name__ == "__main__": house.main()
