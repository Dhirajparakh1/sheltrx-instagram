import re
src=open('gen2.py').read().split("html=f'''")[0]
exec(src)
# simpler tree: no string lights, fewer baubles
t=tree.split('<g fill="none" stroke="#FFE3A0"')[0]
for x,y,c in [(-34,-735,'#E03C36'),(62,-600,'#F2C14E'),(-86,-520,'#F2C14E'),(30,-420,'#E03C36'),(-150,-330,'#E03C36'),(140,-300,'#F2C14E'),(-30,-235,'#F2C14E'),(205,-145,'#E03C36'),(-190,-130,'#F2C14E'),(40,-120,'#E03C36')]:
    t+=f'<circle cx="{x}" cy="{y}" r="22" fill="{c}"/>'
t+=star(0,-890,56,25,'#F2C14E')
s=re.sub(r'<path d="M150 -330 C260.*?stroke-linecap="round"/>','',santa,count=1,flags=re.S)   # no sack
html=f'''<!doctype html><meta charset=utf8><style>@font-face{{font-family:DM;src:url(dm.woff2)}}*{{margin:0}}body{{width:1080px;height:1920px;position:relative;overflow:hidden;background:#FBF6EC;text-align:center}}svg{{position:absolute;inset:0}}.t{{position:absolute;left:0;right:0}}
.b{{position:absolute;right:72px;top:1622px;display:flex;align-items:center;gap:16px;font:700 38px Poppins;color:#18293D}}.b img{{height:58px;mix-blend-mode:multiply}}</style>
<svg width="1080" height="1920" viewBox="0 0 1080 1920">
<ellipse cx="540" cy="1512" rx="400" ry="20" fill="#EADFCB"/>
<g transform="translate(410 1508) scale(.82)">{t}</g>
<g transform="translate(745 1512) scale(.74)">{s}</g></svg>
<div class=t style="top:310px;font:400 168px/1 DM;color:#B4232A;letter-spacing:-1px">Merry<br>Christmas</div>
<div class=b><img src="logo.png">SheltrX</div>'''
open('s3.html','w').write(html)
