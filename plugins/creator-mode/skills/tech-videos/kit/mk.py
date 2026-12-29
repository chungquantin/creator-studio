# writes the small html page for a video: mk.py n look 'line one' 'line two' [extra css] [extra html]
import sys
n,look,a,b=sys.argv[1:5];css=sys.argv[5] if len(sys.argv)>5 else '';ex=sys.argv[6] if len(sys.argv)>6 else ''
L={'dark':'--bg:#07090c;--fg:#fff;--ac:#ff7a3d','city':'--bg:#dccfb9;--fg:#26211c;--ac:#b83a08','ink':'--bg:#f4efe4;--fg:#1d1b18;--ac:#c23f0a'}[look]
open(f'v{n}.html','w').write(f'''<!doctype html><meta charset=utf-8><link rel=icon href=data:,><link rel=stylesheet href=base.css><style>body{{{L}}}.hud b{{display:block;font:800 76px/1.08 B;letter-spacing:-.04em}}.hud span{{font-size:30px}}.panel{{opacity:0}}{css}</style><script type=importmap>{{"imports":{{"three":"./node_modules/three/build/three.module.js","three/addons/":"./node_modules/three/examples/jsm/"}}}}</script><body><svg id=lead></svg><div class=ft>Mô hình minh hoạ · @tn.quan.chung</div><h1 id=ti><span>{a}<br><em>{b}</em></span></h1>{ex}<div id=cap></div><script type=module src=v{n}.js></script>''')
