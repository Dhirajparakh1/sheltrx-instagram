import math
G0,G1,G2,G3='#0B3B2E','#1C8A57','#25A468','#35BC7B'
RED,REDD,W,SH='#D7263D','#B51B31','#FFFFFF','#E4ECF2'
def star(cx,cy,R,r): return f'<polygon fill="#FFC93C" stroke="#FFC93C" stroke-width="16" stroke-linejoin="round" points="'+' '.join(f'{cx+(R if i%2==0 else r)*math.sin(i*math.pi/5):.1f},{cy-(R if i%2==0 else r)*math.cos(i*math.pi/5):.1f}' for i in range(10))+'"/>'
def tier(top,bot,w,c,n):                      # one tree tier with a scalloped snow edge
    x0,x1=540-w,540+w; step=2*w/n
    sc=''.join(f'a{step/2:.1f} {38} 0 0 1 {-step:.1f} 0 ' for _ in range(n))
    body=f'M540 {top} C{540+w*.22:.0f} {top+(bot-top)*.5:.0f} {540+w*.6:.0f} {top+(bot-top)*.82:.0f} {x1} {bot} {sc}C{540-w*.6:.0f} {top+(bot-top)*.82:.0f} {540-w*.22:.0f} {top+(bot-top)*.5:.0f} 540 {top}Z'
    return f'<path d="{body}" fill="{c}"/>'
tree=tier(560,890,306,G1,6)+tier(430,730,262,G2,5)+tier(300,560,180,G3,4)
for x,y,c in [(500,480,RED),(588,540,'#FFC93C'),(420,650,'#FFC93C'),(548,672,RED),(664,700,'#FFC93C'),(362,832,RED),(478,812,'#FFC93C'),(606,836,RED),(706,822,'#FFC93C')]:
    tree+=f'<circle cx="{x}" cy="{y}" r="21" fill="{c}"/>'
tree+=star(540,296,58,27)
flakes=''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" opacity=".9"/>' for x,y,r in [(120,420,9),(210,640,6),(96,820,7),(250,330,6),(900,360,8),(985,560,6),(860,620,9),(960,800,7),(170,1010,8),(935,1010,8),(60,1090,5),(1020,1120,5)])
svg=f'''<svg width="1080" height="1920" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="{G0}"/>{flakes}
<path d="M-40 1920 V1560 C-20 1330 170 1235 340 1215 H740 C910 1235 1100 1330 1120 1560 V1920Z" fill="{RED}"/>
<path d="M300 1020 C300 900 780 900 780 1020 V1180 H300Z" fill="#F7C6A0"/>
<circle cx="292" cy="1062" r="42" fill="#EFB489"/><circle cx="788" cy="1062" r="42" fill="#EFB489"/>
<path d="M286 1046 C190 1106 92 1240 100 1400 C110 1590 310 1716 540 1716 C770 1716 970 1590 980 1400 C988 1240 890 1106 794 1046 C780 1116 720 1150 540 1150 C360 1150 300 1116 286 1046Z" fill="{W}"/>
<circle cx="388" cy="1098" r="40" fill="#F08A77" opacity=".55"/><circle cx="692" cy="1098" r="40" fill="#F08A77" opacity=".55"/>
<path d="M540 1140 C480 1092 380 1118 338 1206 C410 1240 500 1222 540 1172 C580 1222 670 1240 742 1206 C700 1118 600 1092 540 1140Z" fill="{SH}"/>
<ellipse cx="540" cy="1118" rx="50" ry="44" fill="#E8604C"/><ellipse cx="524" cy="1104" rx="14" ry="10" fill="#fff" opacity=".45"/>
<path d="M412 1048 q32 -38 64 0 M604 1048 q32 -38 64 0" stroke="#1B1B22" stroke-width="15" fill="none" stroke-linecap="round"/>
{tree}
<rect x="206" y="884" width="668" height="104" rx="52" fill="{W}"/></svg>'''
html=f'''<!doctype html><meta charset=utf8><style>@font-face{{font-family:SH;src:url(sh.woff2)}}*{{margin:0}}body{{width:1080px;height:1920px;position:relative;overflow:hidden}}svg{{position:absolute;inset:0}}
.t{{position:absolute;left:0;right:0;top:1276px;text-align:center;font:400 128px/1.02 SH;color:{RED}}}
.b{{position:absolute;right:64px;top:1700px;display:flex;align-items:center;gap:14px;font:600 36px Poppins;color:#fff}}.b img{{height:54px}}</style>{svg}
<div class=t>Merry<br>Christmas</div><div class=b><img src="logo_white.png">SheltrX</div>'''
open('s4.html','w').write(html)
