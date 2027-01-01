"""Three skies from CC0 panoramas (Poly Haven). python3 skies.py SRC OUT
name.webp: from straight up down to 12 degrees under the horizon, the sun turned to its place. name.json: a small copy with its full brightness, for the light of the sky."""
import sys, cv2, json, numpy as np
S, O = sys.argv[1], sys.argv[2]
for name, src, compass, white in (('day', 'kloofendal_48d_partly_cloudy_puresky', 214, 2.7), ('evening', 'belfast_sunset_puresky', 244, 2.6), ('night', 'qwantani_moonrise_puresky', 150, 2.3)):
    a = cv2.imread(f'{S}/{src}.hdr', -1)[:, :, ::-1]; H, W = a.shape[:2]; L = cv2.GaussianBlur(a @ np.float32([.2126, .7152, .0722]), (0, 0), 6); L[H // 2 + 10:] = 0; y, x = np.unravel_index(L.argmax(), L.shape); c = np.radians(compass); u = (np.arctan2(-np.cos(c), np.sin(c)) / 2 / np.pi + .5) % 1; a = np.roll(a, int(round(u * W)) - x, 1)
    a = a / np.median(a[:H // 2] @ np.float32([.2126, .7152, .0722])); p = a[:int(H * 102 / 180)] / white; p = np.where(p < .6, p, .6 + .4 * (1 - np.exp(-(p - .6) / .4))); p = np.where(p <= .0031308, p * 12.92, 1.055 * np.clip(p, 0, 1) ** (1 / 2.4) - .055); cv2.imwrite(f'{O}/{name}.webp', (np.clip(p, 0, 1) * 255 + .5).astype('u1')[:, :, ::-1], [cv2.IMWRITE_WEBP_QUALITY, 86])
    s = cv2.resize(np.minimum(a, 14), (128, 64), interpolation=cv2.INTER_AREA); json.dump({'w': 128, 'h': 64, 'rgb': [round(float(v), 3) for v in s.reshape(-1)]}, open(f'{O}/{name}.json', 'w')); print(name, 90 - y / H * 180, s[:32].mean((0, 1)))
