"""Whose faces these are: numbers for the face controls of the base mesh."""
from faces import CANON
from human import both, macro


def blend(a, b, k): return {n: a.get(n, 0) * (1 - k) + b.get(n, 0) * k for n in {**a, **b}}


PLAYER = CANON                                                                     # the friends, all alike under their veils
# the Stand-In: between man and woman, narrow, high cheekbones, eyes a little too large and too open, a mouth held shut
STAND_IN = {**blend(macro("male", "asian", .15, .25, -.5), macro("female", "asian", .15, .25, -.5), .45), **both("cheek/cheek-bones-incr", .35), **both("cheek/cheek-volume-decr", .35), **both("eyes/eye-corner2-up", .45), **both("eyes/eye-scale-incr", .35),
            "eyebrows/eyebrows-angle-up": .4, "expression/units/asian/eye-left-opened-up": .25, "expression/units/asian/eye-right-opened-up": .25, "expression/units/asian/mouth-compression": .25, "head/head-oval": .7, "head/head-scale-horiz-decr": .35, "head/head-fat-decr": .5,
            "nose/nose-scale-horiz-decr": .45, "nose/nose-volume-decr": .35, "chin/chin-width-decr": .5, "chin/chin-height-incr": .25, "neck/neck-scale-horiz-decr": .3}
# a guest of the front row: old, thin, eyes shut
GUEST = {**blend(macro("male", "asian", .85, .25, -.6), macro("female", "asian", .85, .25, -.6), .4), **both("cheek/cheek-volume-decr", .7), **both("cheek/cheek-bones-incr", .5), "head/head-fat-decr": .8, "expression/units/asian/eye-left-closure": 1.0, "expression/units/asian/eye-right-closure": 1.0, "neck/neck-scale-horiz-decr": .4}
