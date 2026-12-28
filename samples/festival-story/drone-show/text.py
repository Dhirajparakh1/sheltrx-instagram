from playwright.sync_api import sync_playwright
import os
open('t.html','w').write('''<meta charset=utf8><style>@font-face{font-family:GV;src:url(gv.woff2)}*{margin:0}body{width:1080px;height:1920px}
div{position:absolute;left:0;right:0;top:212px;text-align:center;white-space:nowrap;font:400 104px/1.1 GV;color:#fff}</style><div>Happy New Year 2027</div>''')
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':1080,'height':1920}); g.goto('file://'+os.getcwd()+'/t.html'); g.wait_for_timeout(500)
    g.screenshot(path='text.png',omit_background=True); b.close()
