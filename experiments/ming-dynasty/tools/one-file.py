# one-file.py SITE OUT.html : puts a built SITE into one page that carries its pictures inside
import base64, json, pathlib, re, sys
site, out = pathlib.Path(sys.argv[1]), sys.argv[2]
kind = {'.jpg': 'image/jpeg', '.woff2': 'font/woff2'}
own = {str(f.relative_to(site)): f"data:{kind[f.suffix]};base64,{base64.b64encode(f.read_bytes()).decode()}" for d in ('tex', 'sky') for f in sorted((site / d).iterdir()) if f.suffix in kind}
code = (site / 'page.bundle.js').read_text().replace('</script', '<\\/script')
page = (site / 'index.html').read_text()
cut = re.search(r'<script src="page\.bundle\.js[^"]*"></script>', page)
open(out, 'w').write(page[:cut.start()] + '<script>window.MING=' + json.dumps(own) + '</script><script>' + code + '</script>' + page[cut.end():])
