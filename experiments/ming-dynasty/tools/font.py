"""python3 tools/font.py LXGWWenKaiTC-Bold.ttf : cuts the lettering down to the characters that art.js uses. Run it when a new sign has a new character. The font: github.com/google/fonts, ofl/lxgwwenkaitc. Needs fonttools and brotli."""
import sys, os
from fontTools.ttLib import TTFont
from fontTools import subset
here = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
need = {ord(c) for c in open(os.path.join(here, 'art.js'), encoding='utf8').read() if ord(c) > 0x2e80} | set(range(0x20, 0x7f))
f = TTFont(sys.argv[1]); print('missing in the font:', [chr(c) for c in need if c not in f.getBestCmap()])
o = subset.Options(); o.layout_features = []; o.name_IDs = ['*']; o.notdef_outline = True
q = subset.Subsetter(o); q.populate(unicodes=need); q.subset(f); f.flavor = 'woff2'; f.save(os.path.join(here, 'tex/ming-kai.woff2')); print(len(need), 'characters')
