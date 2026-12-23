import random,math
random.seed(11)
snow=''.join(f'<circle cx="{random.randint(0,1080)}" cy="{random.randint(0,1880)}" r="{random.choice([3,4,5,7,9])}" fill="#fff" opacity="{random.choice([.3,.45,.65,.85])}"/>' for _ in range(120))
def star(cx,cy,R,r,f): return '<polygon fill="%s" stroke="%s" stroke-width="12" stroke-linejoin="round" points="%s"/>'%(f,f,' '.join(f'{cx+(R if i%2==0 else r)*math.sin(i*math.pi/5):.1f},{cy-(R if i%2==0 else r)*math.cos(i*math.pi/5):.1f}' for i in range(10)))
# tree: tiers from bottom to top, base centre (0,0)
def tier(y,h,w,c,d): return f'<path d="M0 {y-h} C{w*.25} {y-h*.55} {w*.6} {y-h*.2} {w} {y} Q{w*.75} {y+42} {w*.5} {y+8} Q{w*.25} {y+52} 0 {y+12} Q{-w*.25} {y+52} {-w*.5} {y+8} Q{-w*.75} {y+42} {-w} {y} C{-w*.6} {y-h*.2} {-w*.25} {y-h*.55} 0 {y-h} Z" fill="{c}"/><path d="M0 {y-h} C{w*.25} {y-h*.55} {w*.6} {y-h*.2} {w} {y} Q{w*.75} {y+42} {w*.5} {y+8} Q{w*.32} {y+40} {w*.18} {y+34} C{w*.3} {y-h*.3} {w*.15} {y-h*.7} 0 {y-h} Z" fill="{d}"/>'
tree='<rect x="-42" y="-110" width="84" height="130" rx="12" fill="#7A4B2E"/>'+tier(-110,330,330,'#1F7A4D','#18643F')+tier(-300,310,272,'#26905B','#1E774A')+tier(-480,290,210,'#2FA56A','#268A58')+tier(-640,240,146,'#3DB97A','#30A067')
tree+='<g fill="none" stroke="#FFE3A0" stroke-width="7" stroke-linecap="round" opacity=".9"><path d="M-92 -705 Q0 -640 92 -712"/><path d="M-145 -545 Q10 -455 150 -560"/><path d="M-200 -365 Q10 -260 205 -380"/><path d="M-250 -180 Q10 -70 255 -195"/></g>'
for x,y,c in [(-40,-745,'#E8483F'),(46,-655,'#F7C948'),(-92,-590,'#5BB8E8'),(76,-490,'#E8483F'),(-30,-440,'#F7C948'),(-150,-400,'#E8483F'),(150,-330,'#5BB8E8'),(20,-300,'#E8483F'),(-120,-250,'#F7C948'),(-215,-160,'#5BB8E8'),(100,-190,'#F7C948'),(215,-140,'#E8483F'),(-60,-130,'#E8483F')]:
    tree+=f'<circle cx="{x}" cy="{y}" r="25" fill="{c}"/><circle cx="{x-8}" cy="{y-9}" r="7" fill="#fff" opacity=".7"/>'
tree+='<circle cx="0" cy="-890" r="120" fill="url(#glow)"/>'+star(0,-890,62,28,'#FFD34E')
def gift(x,y,w,h,c,r): return f'<g transform="translate({x} {y})"><rect x="{-w/2}" y="{-h}" width="{w}" height="{h}" rx="10" fill="{c}"/><rect x="-14" y="{-h}" width="28" height="{h}" fill="{r}"/><rect x="{-w/2-8}" y="{-h-6}" width="{w+16}" height="36" rx="10" fill="{c}"/><rect x="-14" y="{-h-6}" width="28" height="36" fill="{r}"/><path d="M0 {-h-6} C-70 {-h-80} -90 {-h-10} 0 {-h-6} C70 {-h-80} 90 {-h-10} 0 {-h-6}" fill="none" stroke="{r}" stroke-width="14" stroke-linejoin="round"/></g>'
# santa: feet at (0,0)
R,RD,SK,W='#E03C36','#BD2D2B','#F6C9A4','#FFFFFF'
santa=f'''
<path d="M150 -330 C260 -340 262 -120 215 -40 C190 10 110 5 95 -40 Z" fill="#8C5A35"/><path d="M150 -330 q34 -40 62 -6" stroke="#6E4527" stroke-width="16" fill="none" stroke-linecap="round"/>
<rect x="-104" y="-110" width="84" height="90" fill="{RD}"/><rect x="20" y="-110" width="84" height="90" fill="{RD}"/>
<path d="M-116 -46 h100 v46 h-124 q-8 -34 24 -46Z" fill="#23232B"/><path d="M116 -46 h-100 v46 h124 q8 -34 -24 -46Z" fill="#23232B"/>
<path d="M-128 -352 C-196 -260 -196 -140 -150 -84 H150 C196 -140 196 -260 128 -352 Z" fill="{R}"/>
<rect x="-164" y="-112" width="328" height="46" rx="23" fill="{W}"/><rect x="-24" y="-352" width="48" height="250" fill="{W}"/>
<path d="M-176 -218 H176 L178 -170 H-178 Z" fill="#23232B"/><rect x="-42" y="-226" width="84" height="64" rx="12" fill="#F7C948"/><rect x="-22" y="-208" width="44" height="28" rx="5" fill="#23232B"/>
<path d="M-128 -318 C-210 -350 -240 -430 -232 -486" stroke="{R}" stroke-width="74" fill="none" stroke-linecap="round"/><path d="M-270 -478 L-196 -470" stroke="{W}" stroke-width="42" stroke-linecap="round"/><circle cx="-234" cy="-530" r="40" fill="#23232B"/><circle cx="-200" cy="-514" r="17" fill="#23232B"/>
<path d="M124 -318 C186 -300 206 -250 176 -212" stroke="{RD}" stroke-width="74" fill="none" stroke-linecap="round"/><circle cx="160" cy="-208" r="38" fill="#23232B"/>
<circle cx="0" cy="-440" r="112" fill="{SK}"/><circle cx="-110" cy="-436" r="22" fill="{SK}"/><circle cx="110" cy="-436" r="22" fill="{SK}"/>
<path d="M-118 -440 C-150 -330 -96 -232 0 -220 C96 -232 150 -330 118 -440 C96 -392 60 -398 0 -398 C-60 -398 -96 -392 -118 -440 Z" fill="{W}"/>
<path d="M-26 -362 Q0 -330 26 -362 Z" fill="#B5403A"/>
<path d="M0 -394 C-28 -414 -72 -402 -84 -372 C-52 -358 -16 -366 0 -386 C16 -366 52 -358 84 -372 C72 -402 28 -414 0 -394 Z" fill="#F1F3F6" stroke="#DDE2E9" stroke-width="4"/>
<circle cx="0" cy="-414" r="22" fill="#E98F72"/>
<circle cx="-66" cy="-408" r="18" fill="#F09E86" opacity=".6"/><circle cx="66" cy="-408" r="18" fill="#F09E86" opacity=".6"/>
<path d="M-56 -446 q16 -20 32 0 M24 -446 q16 -20 32 0" stroke="#23232B" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M-60 -478 q20 -14 38 -4 M22 -482 q20 -10 38 4" stroke="{W}" stroke-width="13" fill="none" stroke-linecap="round"/>
<path d="M-112 -506 C-96 -640 30 -690 118 -630 C170 -594 184 -540 178 -486 C160 -536 134 -556 104 -556 L112 -506 Z" fill="{R}"/><path d="M104 -556 C134 -556 160 -536 178 -486 C184 -540 170 -594 118 -630 C130 -600 124 -576 104 -556Z" fill="{RD}"/>
<rect x="-130" y="-536" width="260" height="56" rx="28" fill="{W}"/><circle cx="178" cy="-474" r="34" fill="{W}"/>'''
html=f'''<!doctype html><meta charset=utf8><style>*{{margin:0}}body{{width:1080px;height:1920px;position:relative;overflow:hidden;color:#fff;text-align:center;background:#12263F}}svg{{position:absolute;inset:0}}.t{{position:absolute;left:0;right:0}}</style>
<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#0F2038"/><stop offset="1" stop-color="#2F5583"/></linearGradient><radialGradient id="glow"><stop stop-color="#FFE9A8" stop-opacity=".75"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient></defs>
<rect width="1080" height="1920" fill="url(#s)"/>
{snow}<path d="M0 1400 Q250 1240 560 1340 T1080 1270 V1920 H0Z" fill="#C9DBEE"/>
<path d="M0 1490 Q300 1420 600 1470 T1080 1450 V1920 H0Z" fill="#F7FAFD"/>
<ellipse cx="385" cy="1568" rx="300" ry="24" fill="#D3DFEC"/><ellipse cx="800" cy="1598" rx="230" ry="22" fill="#D3DFEC"/>
<g transform="translate(385 1560)">{tree}</g>{gift(190,1610,130,110,'#5BB8E8','#FFFFFF')}{gift(330,1640,150,94,'#E8483F','#F7C948')}{gift(478,1618,110,120,'#F7C948','#E8483F')}
<g transform="translate(800 1598) scale(1.02)">{santa}</g></svg>
<div class=t style="top:290px;font:800 124px/1 Poppins;letter-spacing:-2px;white-space:nowrap;font-size:112px;text-shadow:0 4px 0 #0c1a2e55">Merry Christmas</div>
<div class=t style="top:430px;font:500 44px Poppins;color:#DCE7F5">Aapko aur aapke parivaar ko</div>'''
open('s2.html','w').write(html)
