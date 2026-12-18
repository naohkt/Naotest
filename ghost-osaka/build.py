#!/usr/bin/env python3
"""Bundle src/ into a single self-contained index.html (no build tools needed)."""
from pathlib import Path
root = Path(__file__).parent
src = root / 'src'
html = (src / 'index.html').read_text()
css = (src / 'style.css').read_text()
js_files = ['vendor/gsap.min.js', 'vendor/ScrollTrigger.min.js', 'vendor/lenis.min.js', 'vendor/qrcode.js', 'i18n.js', 'data.js', 'app.js']
scripts = '\n'.join(f'<script>/* {f} */\n' + (src / f).read_text().replace('</script', '<\\/script') + '\n</script>' for f in js_files)
out = html.replace('/*{{STYLE}}*/', css).replace('<!--{{SCRIPTS}}-->', scripts)
(root / 'index.html').write_text(out)
print('index.html', len(out.encode()) // 1024, 'KB')
