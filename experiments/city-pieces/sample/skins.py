"""The skins that several pieces share, made from the 2K scans: python skins.py SCANS OUT  ->  OUT/<skin>_{col,nor,arm}.jpg"""
import sys, numpy as np
from PIL import Image
from walls import SCANS, OUT, img, lin, srgb, smooth
def save(a, name, q=88): Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)).save(f'{OUT}/{name}.jpg', quality=q)
def grey(c, keep, tone): g = c.mean(2, keepdims=True); return (g + (c - g) * keep) * np.float32(tone)
def skin(name, scan, col, rough=lambda r: r):
    save(srgb(col), name + '_col'); save(img(scan + '_nor'), name + '_nor'); a = img(scan + '_arm').copy(); a[..., 1] = np.clip(rough(a[..., 1]), 0, 1); a[..., 2] = 0; save(a, name + '_arm', 85)
c = lin(img('rough_wood_diff')); skin('timber', 'rough_wood', grey(c, 0.8, [0.60, 0.48, 0.39]), lambda r: 0.55 + 0.45 * r)
c = lin(img('wood_trunk_wall_diff')); skin('board', 'wood_trunk_wall', grey(c, 0.72, [1.12, 1.04, 0.98]), lambda r: 0.35 + 0.6 * r)
c = lin(img('rock_08_diff')); skin('stone', 'rock_08', grey(c, 0.3, [0.86, 0.855, 0.83]))
c = lin(img('rock_surface_diff')); l = lin(img('rock_boulder_dry_diff')).mean(2); d = img('rock_surface_disp')[..., 0]
g = grey(c, 0.2, [1.0, 1.05, 1.09]); lichen = smooth(0.36, 0.55, l)[..., None]; g = g * (0.8 + 0.5 * (l / l.mean())[..., None] * 0.4) * (1 - 0.55 * lichen) + np.float32([0.21, 0.22, 0.18]) * 0.55 * lichen; skin('tile', 'rock_surface', g, lambda r: 0.72 + 0.25 * r)
skin('mud', 'brown_mud_rocks_01', grey(lin(img('brown_mud_rocks_01_diff')), 0.55, [0.62, 0.62, 0.6]))
