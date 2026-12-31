"""Three skies from CC0 panoramas (Poly Haven). python3 skies.py SRC OUT
name.webp: the picture for the eye, from straight up down to 12 degrees under the horizon, sun turned to its place.
name.json: a small copy with its full brightness, for the light that comes from the sky."""
import sys, cv2, json, numpy as np
S, O = sys.argv[1], sys.argv[2]
for name, src, compass, white in (('day', 'kloofendal_38d_partly_cloudy_puresky', 208, 2.6), ('evening', 'kloppenheim_06_puresky', 236, 2.4), ('night', 'qwantani_moon_noon_puresky', 160, 2.2)):
    a = cv2.imread(f'{S}/{src}.hdr', -1)[:, :, ::-1]; H, W = a.shape[:2]; L = a @ np.float32([.2126, .7152, .0722]); y, x = np.unravel_index(cv2.GaussianBlur(L, (0, 0), 6).argmax(), L.shape)
    c = np.radians(compass); u = (np.arctan2(-np.cos(c), np.sin(c)) / 2 / np.pi + .5) % 1; a = np.roll(a, int(round(u * W)) - x, 1); L = np.roll(L, int(round(u * W)) - x, 1)
    el = np.pi / 2 - (np.arange(H) + .5) / H * np.pi; up = np.cos(el) * (el > 0); mean = np.median(L[:H // 2]); a = a / mean
    pic = a[:int(H * (90 + 12) / 180)] / white; pic = np.where(pic < .6, pic, .6 + .4 * (1 - np.exp(-(pic - .6) / .4)))
    pic = np.where(pic <= .0031308, pic * 12.92, 1.055 * np.clip(pic, 0, 1) ** (1 / 2.4) - .055); cv2.imwrite(f'{O}/{name}.webp', (np.clip(pic, 0, 1) * 255 + .5).astype('u1')[:, :, ::-1], [cv2.IMWRITE_WEBP_QUALITY, 84])
    s = cv2.resize(np.minimum(a, 14), (128, 64), interpolation=cv2.INTER_AREA); json.dump({'w': 128, 'h': 64, 'sun': [compass, float(np.degrees(el[y]))], 'rgb': [round(float(v), 3) for v in s.reshape(-1)]}, open(f'{O}/{name}.json', 'w')); print(name, mean, np.degrees(el[y]), s[:32].mean((0, 1)))
