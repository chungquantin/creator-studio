#!/usr/bin/env python3
"""Render a 1080x1350 Threads card: python3 -I render.py spec.json out.png

spec keys (plain text): title1, title2 (orange), label, number, sub, credit1, credit2
hero, one of:
  image: path to photo (absolute, or relative to the spec); optional image_pos ("50% 40%"),
         image_size ("cover", "contain", "125%"), image_bg ("#111")
  terminal: list of lines; prefix "#" = grey note, "+" = green, "!" = orange
inset (optional): path to a second photo for the circle; inset_pos, inset_size
"""
import html, json, pathlib, subprocess, sys, tempfile
K = pathlib.Path(__file__).resolve().parent
spec = pathlib.Path(sys.argv[1]).resolve(); out = pathlib.Path(sys.argv[2]).resolve()
d = json.loads(spec.read_text()); e = lambda k: html.escape(str(d.get(k, "")))
def uri(k):
    p = (spec.parent / d[k]).resolve()
    if not p.is_file(): sys.exit(f"missing image: {p}")
    return p.as_uri()
css = '''@font-face{font-family:B;src:url(FONT/Medium.ttf);font-weight:500}@font-face{font-family:B;src:url(FONT/ExtraBold.ttf);font-weight:800}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;background:#fff;font:500 28px/1.35 B;color:#6b6862;position:relative;overflow:hidden}
.t{position:absolute;left:60px;top:62px;font-weight:800;font-size:80px;line-height:1.2;letter-spacing:-.035em;color:#111;white-space:nowrap}.t span{color:#d9480f}
.h{position:absolute;left:0;top:298px;width:1080px;height:682px}
.l{position:absolute;left:60px;top:1012px;font-size:30px}.n{position:absolute;left:56px;top:1040px;font-weight:800;font-size:124px;line-height:1.2;letter-spacing:-.045em;color:#111;white-space:nowrap}
.s{position:absolute;left:60px;top:1194px;font-size:30px}.c{position:absolute;left:60px;top:1254px;font-size:20px;line-height:1.4}.a{position:absolute;right:60px;top:1254px;font-weight:800;font-size:20px;color:#111}
.o{position:absolute;right:56px;top:936px;width:254px;height:254px;border-radius:50%;border:9px solid #fff;box-shadow:0 8px 22px #0004}
.tm{background:#14161a;color:#d6d9de;font:33px/1.62 Menlo,monospace;padding:46px 60px;overflow:hidden}.tm p{white-space:pre;min-height:1.62em}.g{color:#868d97}.p{color:#8ccf7e}.x{color:#ff8a4c;font-weight:700}'''.replace('FONT', (K / 'font').as_uri())
if 'terminal' in d:
    cls = {'#': 'g', '+': 'p', '!': 'x'}
    hero = '<div class="h tm">' + ''.join(f'<p class="{cls[l[0]]}">{html.escape(l[1:].lstrip())}</p>' if l[:1] in cls else f'<p>{html.escape(l)}</p>' for l in d['terminal']) + '</div>'
else:
    st = f"background:{d.get('image_bg', '#fff')} url('{uri('image')}') {d.get('image_pos', 'center')}/{d.get('image_size', 'cover')} no-repeat"
    hero = f'<div class="h" style="{html.escape(st)}"></div>'
inset = ''
if d.get('inset'):
    st = f"background:url('{uri('inset')}') {d.get('inset_pos', 'center')}/{d.get('inset_size', 'cover')} no-repeat"
    inset = f'<div class="o" style="{html.escape(st)}"></div>'
page = f'<!doctype html><meta charset=utf-8><style>{css}</style><div class=t>{e("title1")}<br><span>{e("title2")}</span></div>{hero}<div class=l>{e("label")}</div><div class=n>{e("number")}</div><div class=s>{e("sub")}</div><div class=c>{e("credit1")}<br>{e("credit2")}</div><div class=a>@chunggtin</div>{inset}'
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as t:
    f = pathlib.Path(t) / 'card.html'; f.write_text(page)
    out.unlink(missing_ok=True)
    subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '--headless', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', f'--user-data-dir={t}/p', '--window-size=1080,1350', f'--screenshot={out}', f.as_uri()], stderr=subprocess.DEVNULL, timeout=60)
if not out.is_file(): sys.exit('render failed')
print(out)
