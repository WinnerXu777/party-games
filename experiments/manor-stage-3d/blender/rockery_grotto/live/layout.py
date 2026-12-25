"""Where the pictures of the grotto lie: the two sheets of scanned stones cut into four overlapping pieces each, so that a stone keeps the sharpness of its scan, and one sheet for plants, mask and go board.
Places are (left, bottom, width) in parts of a sheet, measured as Blender measures picture coordinates, from the bottom left."""
W = 0.56                                                             # width of one piece of a stone sheet: neighbours overlap, so nearly every triangle fits into one of them
ROCKS = {"rock_moss_set_01": "a", "rock_moss_set_02": "b"}           # sheet -> letter in the names below
PIECES = [(0.0, 0.0), (1 - W, 0.0), (0.0, 1 - W), (1 - W, 1 - W)]
SHEET = "grotto_small"
SMALL = {"plant_fern_02": (0.0, 0.5, 0.5), "plant_weed_plant_02": (0.5, 0.5, 0.5), "plant_grass_medium_02": (0.0, 0.0, 0.5), "mask_face": (0.5, 0.25, 0.25), "go_grid": (0.5, 0.0, 0.25)}      # material -> place
SPARE = (0.75, 0.0, 0.25, 0.5)

# Every stone gets one of these colours, so that a wall is not made of one stone. The wet ones stand at the pond.
TONES = [("#676968", 0.55), ("#535755", 0.45), ("#737168", 0.60), ("#484d50", 0.35)]
WET = [("#3a403c", 0.50), ("#2f3533", 0.40)]

def layer(sheet, piece): return f"rock_{ROCKS[sheet]}{piece}"
def stone(sheet, piece, tone): return f"{layer(sheet, piece)}_{tone}"

def stones():
    """The materials of all scanned stones, for materials.json."""
    out = {}
    for s in ROCKS:
        for p in range(len(PIECES)):
            for t, (c, sat) in enumerate(TONES + WET): wet = t >= len(TONES); out[stone(s, p, t)] = dict(col=layer(s, p), art=True, hex=c, sat=sat, bump=1.15, rough=[0.45, 0.05] if wet else [1, 0], moss=0.24 if wet else 0.32, wet=0.5 if wet else 0.0)
    return out
