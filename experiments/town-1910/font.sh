#!/bin/sh
# font.sh LXGWWenKaiTC-Bold.ttf: cuts out the characters that the town writes (paint.js) and puts them into font.js. Needs fonttools and brotli. The font: LXGW WenKai TC, SIL Open Font License 1.1.
cd "$(dirname "$0")" && python3 - "$1" <<'P'
import re, sys, base64, subprocess, glob
t = set(re.findall('[一-鿿]', open('paint.js').read())); [t.update(re.findall('[一-鿿]', open(f).read())) for f in glob.glob('../*/look.js')]
subprocess.run(['pyftsubset', sys.argv[1], '--text=' + ''.join(sorted(t)), '--flavor=woff2', '--layout-features=', '--output-file=/tmp/kai.woff2'], check=True)
b = open('/tmp/kai.woff2', 'rb').read(); open('font.js', 'w').write('// LXGW WenKai TC Bold, only the characters the town needs. SIL Open Font License 1.1, see FONT-LICENSE.txt. Made by font.sh\nexport const FONT = "data:font/woff2;base64,' + base64.b64encode(b).decode() + '";\n'); print(len(t), 'characters,', len(b), 'bytes')
P
