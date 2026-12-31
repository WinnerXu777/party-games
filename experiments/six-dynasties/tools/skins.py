"""The skins of the heads, hands and animals as small pictures. python3 skins.py ROCKETBOX/Assets OUT_TEX PEOPLE_DIR"""
import sys, glob, json, os; from PIL import Image
A, O, D = sys.argv[1:4]; os.makedirs(O + '/skin', exist_ok=True)
SRC = dict(men=('Sports_Male_01', 'body'), women=('Sports_Female_02', 'body'), wang=('Male_Adult_09', 'head'), gu=('Male_Adult_10', 'head'), xie=('Business_Male_02', 'head'), tao=('Male_Adult_14', 'head'), lu=('Male_Adult_15', 'head'), elder=('Male_Adult_05', 'head'), old=('Business_Male_07', 'head'), monk=('Business_Male_04', 'head'), mei=('Female_Adult_11', 'head'), lan=('Sports_Female_02', 'head'), boy=('Male_Child_01', 'head'))
def go(src, part, out, n):
    f = [p for p in glob.glob(f'{A}/**/{src}/Textures/*_color.tga', recursive=True) if part in os.path.basename(p) and 'reins' not in p][0]; im = Image.open(f).convert('RGB').resize((n, n), Image.LANCZOS); im.save(f'{O}/skin/{out}.webp', quality=82, method=6); print(out, os.path.basename(f), os.path.getsize(f'{O}/skin/{out}.webp') // 1024, 'KB')
for k in json.load(open(D + '/people.json'))['layers']: go(*SRC[k], k, 1024)
for k in json.load(open(D + '/beasts.json'))['layers']: go(k, '', k, 512)
