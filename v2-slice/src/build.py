"""Build v2-slice/index.html from src/index.html + src/game.js"""
from pathlib import Path
here = Path(__file__).resolve().parent
html = (here / 'index.html').read_text(encoding='utf-8')
js = (here / 'game.js').read_text(encoding='utf-8')
out = html.replace('<script src="__GAME__"></script>', '<script>\n' + js + '\n</script>')
assert out != html, 'placeholder <script src="__GAME__"> not found'
(here.parent / 'index.html').write_text(out, encoding='utf-8')
print('built', here.parent / 'index.html')
