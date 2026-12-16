"""Animated Shorts/Reels for @sheltrx (motion graphics, no paid credits).

Same spec.json as make_reel.py (series, slides[cover|text|stat|takeaway...], music, seed).
Optional per-slide "mood": neutral|happy|shocked|tired|annoyed|sad|thinking.
Optional voice/scene_XX.mp3 next to spec.json: scene length follows the line, words appear
while it is spoken, music ducks under it (shared mix_audio from make_reel.py).

Shelu (glasses + stick) bounces, blinks and waves his stick; words pop in one by one,
*highlighted* words get a purple marker, numbers spin in, confetti on the last scene,
a progress bar on top. 1080x1920, 30 fps.

CLI: python3 tools/make_short.py <spec.json> <out_dir>   ->  out_dir/short.mp4, cover.jpg
"""
import json, os, re, subprocess, sys, tempfile, html

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shel import shel, EXPR, NAVY, PURPLE, DARK
from make_reel import mix_audio

W, H, FPS = 1080, 1920, 30
PAPER = "#F6F4EE"
DEFAULT_MOOD = {"cover": "shocked", "takeaway": "happy", "stat": "shocked", "verdict": "thinking"}
POINT_MOODS = ["thinking", "neutral", "happy", "annoyed", "neutral", "happy"]


def mascot_svg(expr):
    """Return (body svg group, blink svg group, stick group) for Shelu with glasses."""
    body = shel(expr, 0, 0, 1.0, ("glasses",))
    if EXPR[expr].get("arc"):
        blink = body
    else:
        saved = dict(EXPR[expr]); EXPR[expr]["lid"] = 0.97
        blink = shel(expr, 0, 0, 1.0, ("glasses",))
        EXPR[expr].clear(); EXPR[expr].update(saved)
    stick = ('<line x1="150" y1="150" x2="330" y2="-170" stroke="#b9793f" stroke-width="16" stroke-linecap="round"/>'
             '<circle cx="330" cy="-170" r="12" fill="#18293D"/>'
             f'<circle cx="150" cy="150" r="30" fill="{PURPLE}" stroke="{DARK}" stroke-width="6"/>')
    return body, blink, stick


def words_html(text, cls):
    """Split text into word spans; *x y* -> highlighted; newline -> <br>."""
    out, n = [], 0
    for li, line in enumerate(text.split("\n")):
        if li:
            out.append("<br>")
        for k, part in enumerate(re.split(r"\*", line)):
            hl = k % 2 == 1
            chunks = [part.strip()] if hl and part.strip() else part.split()
            for w in chunks:
                out.append(f'<span class="w {cls}{" hl" if hl else ""}" data-i="{n}">{html.escape(w)}</span> ')
                n += 1
    return "".join(out), n


PAGE = """<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;background:%(paper)s;font-family:Poppins,Inter,sans-serif;color:%(navy)s;position:relative}
.blob{position:absolute;border-radius:50%%;opacity:.13}
#wipe{position:absolute;left:0;top:0;width:1080px;height:1920px;background:%(purple)s;transform-origin:left}
#bar{position:absolute;left:70px;top:150px;width:940px;height:10px;border-radius:6px;background:#e4e0f5;overflow:hidden}
#bar i{display:block;height:100%%;background:%(purple)s;border-radius:6px}
#series{position:absolute;left:70px;top:196px;font:700 34px Poppins;letter-spacing:3px;color:%(purple)s}
#content{position:absolute;left:70px;top:330px;width:940px;transform-origin:50%% 30%%}
.kicker{font:600 44px Inter,Poppins;color:#5b6575;margin-bottom:34px}
.title{font:800 %(tsize)spx/1.12 Poppins;letter-spacing:-1px}
.body{font:500 50px/1.38 Inter,Poppins;color:#3a4657;margin-top:46px;max-width:900px}
.w{display:inline-block;opacity:0;white-space:nowrap}
.hl{color:#fff;padding:0 12px;margin:0 -4px;border-radius:12px;background-image:linear-gradient(%(purple)s,%(purple)s);background-repeat:no-repeat;background-size:0%% 100%%;color:%(navy)s}
#badge{width:170px;height:170px;border-radius:50%%;background:%(navy)s;color:#fff;font:800 100px/170px Poppins;text-align:center;margin-bottom:40px}
#stat{font:800 250px/1 Poppins;color:%(purple)s;margin:10px 0 20px}
#foot{position:absolute;left:0;width:1080px;top:1588px;text-align:center;font:600 32px Inter,Poppins;color:#7a8494}
#mascot{position:absolute;left:250px;top:980px;width:580px;height:560px}
#conf{position:absolute;left:0;top:0;width:1080px;height:1920px}
</style></head><body>
<div class="blob" id="b1" style="width:520px;height:520px;background:%(purple)s"></div>
<div class="blob" id="b2" style="width:380px;height:380px;background:#ffb547"></div>
<div id="bar"><i id="barfill"></i></div>
<div id="series">%(series)s</div>
<div id="content">%(content)s</div>
<svg id="mascot" viewBox="-230 -230 620 480"><g id="mroot"><ellipse cx="0" cy="222" rx="190" ry="20" fill="#000" opacity=".08" id="shadow"/>
<g id="mbody"><g id="eyesopen">%(body)s</g><g id="eyesshut" style="display:none">%(blink)s</g>
<g id="stick">%(stick)s</g></g></g></svg>
<svg id="conf" viewBox="0 0 1080 1920"></svg>
<div id="foot">sheltrx &middot; adulting ka unofficial guide</div>
<div id="wipe"></div>
<script>
(()=>{
const D=%(dur)s, FIRST=%(first)s, IDX=%(idx)s, N=%(n)s, NT=%(nt)s, NB=%(nb)s, REVEAL=%(reveal)s, CONF=%(conf)s, TYPE="%(type)s";
const ease=x=>1-Math.pow(1-Math.min(Math.max(x,0),1),3);
const back=x=>{x=Math.min(Math.max(x,0),1);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const words=[...document.querySelectorAll('.w')];
let seed=IDX*977+13; const rnd=()=>{seed=(seed*16807)%%2147483647;return seed/2147483647};
const parts=[]; if(CONF){for(let i=0;i<70;i++){parts.push({x:rnd()*1080,d:rnd()*0.9,v:500+rnd()*500,s:10+rnd()*16,r:rnd()*360,c:['%(purple)s','#ffb547','#18293D','#47c6a8','#ff7a7a'][i%%5],w:rnd()*2-1})}}
function render(t){
  // background drift + scene wipe
  document.getElementById('b1').style.transform=`translate(${-160+40*Math.sin(t*.5+IDX)}px,${260+30*Math.cos(t*.4)}px)`;
  document.getElementById('b2').style.transform=`translate(${820+30*Math.cos(t*.6+IDX)}px,${900+40*Math.sin(t*.5)}px)`;
  const wp=t/0.38; const wipe=document.getElementById('wipe');
  wipe.style.transform= wp<1 ? `translateX(${ease(wp)*1080}px)` : 'translateX(1080px)';
  document.getElementById('barfill').style.width=(((IDX-1)+Math.min(t/D,1))/N*100)+'%%';
  // words pop in
  const start=0.3, step=Math.max(0.06,Math.min(0.2,(REVEAL-start)/Math.max(1,words.length)));
  words.forEach((w,i)=>{const p=(t-start-i*step)/0.28; const s=0.55+0.45*back(p);
    w.style.opacity=Math.min(1,Math.max(0,p*2.2)); w.style.transform=`translateY(${(1-ease(p))*36}px) scale(${s})`;
    if(w.classList.contains('hl')){const q=(t-start-i*step-0.12)/0.3; w.style.backgroundSize=`${ease(q)*100}%% 100%%`; w.style.color=q>0.5?'#fff':'%(navy)s'}});
  const bd=document.getElementById('badge'); if(bd){const p=(t-0.15)/0.45; bd.style.transform=`rotate(${(1-back(p))*-200}deg) scale(${back(p)})`; bd.style.opacity=Math.min(1,p*3)}
  const st=document.getElementById('stat'); if(st){const p=(t-0.2)/0.5; st.style.transform=`scale(${0.3+0.7*back(p)})`; st.style.opacity=Math.min(1,p*3)}
  const k=document.querySelector('.kicker'); if(k){const p=(t-0.12)/0.35; k.style.opacity=ease(p); k.style.transform=`translateX(${(1-ease(p))*-60}px)`}
  // exit: content shrinks/fades in the last 0.25s
  const ex=(t-(D-0.25))/0.25; const c=document.getElementById('content');
  c.style.opacity=ex>0?1-ease(ex):1; c.style.transform=ex>0?`scale(${1-0.06*ease(ex)})`:'none';
  // mascot: enter (first scene), bounce, squash, blink, stick wave
  const enter=FIRST?ease((t-0.1)/0.6):1; const hop=Math.abs(Math.sin(t*Math.PI*1.5));
  const y=(1-enter)*520 - 26*hop; const sq=1-0.05*(1-hop);
  document.getElementById('mbody').setAttribute('transform',`translate(0,${y}) scale(${1/sq*0.98+0.02},${sq})`);
  document.getElementById('shadow').setAttribute('rx',190-50*hop);
  const bl=((t+IDX*0.7)%%2.6)<0.13; document.getElementById('eyesopen').style.display=bl?'none':''; document.getElementById('eyesshut').style.display=bl?'':'none';
  document.getElementById('stick').setAttribute('transform',`rotate(${16*Math.sin(t*Math.PI*1.3)} 150 150)`);
  // confetti
  if(CONF){const svg=document.getElementById('conf'); let h='';
    for(const p of parts){const tt=t-0.3-p.d; if(tt<0)continue; const yy=-40+p.v*tt; if(yy>1960)continue;
      h+=`<rect x="${p.x+60*p.w*Math.sin(tt*3)}" y="${yy}" width="${p.s}" height="${p.s*0.6}" fill="${p.c}" transform="rotate(${p.r+tt*240*p.w} ${p.x} ${yy})"/>`}
    svg.innerHTML=h}
}
window.render=render; render(0);
})();
</script></body></html>"""


def scene_page(spec, s, idx, n, dur, reveal):
    t = s.get("type")
    kicker = s.get("kicker", "")
    title = s.get("title", "") or s.get("claim", "") or ""
    body = s.get("body", "") or s.get("sub", "") or ""
    badge = ""
    m = re.match(r"^\s*(\d+)[.)]\s*(.*)$", title, re.S)
    if m and t == "text":
        badge, title = m.group(1), m.group(2)
    th, nt = words_html(title, "t")
    bh, nb = words_html(body, "b")
    bh = re.sub(r'data-i="(\d+)"', lambda mm: f'data-i="{int(mm.group(1)) + nt}"', bh)
    parts = []
    if kicker:
        parts.append(f'<div class="kicker">{html.escape(kicker)}</div>')
    if badge:
        parts.append(f'<div id="badge">{badge}</div>')
    if t == "stat" and s.get("stat"):
        parts.append(f'<div id="stat">{html.escape(str(s["stat"]))}</div>')
    parts.append(f'<div class="title">{th}</div>')
    if bh:
        parts.append(f'<div class="body">{bh}</div>')
    nwords = len(title.split())
    tsize = 104 if nwords <= 6 else 92 if nwords <= 10 else 80
    mood = s.get("mood") or DEFAULT_MOOD.get(t) or POINT_MOODS[(idx - 2) % len(POINT_MOODS)]
    body_svg, blink, stick = mascot_svg(mood)
    return PAGE % dict(paper=PAPER, navy=NAVY, purple=PURPLE, tsize=tsize, series=html.escape(spec.get("series", "")),
                       content="".join(parts), body=body_svg, blink=blink, stick=stick, dur=f"{dur:.3f}",
                       first="true" if idx == 1 else "false", idx=idx, n=n, nt=nt, nb=nb, reveal=f"{reveal:.3f}",
                       conf="true" if t == "takeaway" else "false", type=t)


def main(spec_path, out):
    from playwright.sync_api import sync_playwright
    spec = json.load(open(spec_path, encoding="utf-8"))
    os.makedirs(out, exist_ok=True)
    slides = [s for s in spec["slides"] if s["type"] != "sources"]
    tmp = tempfile.mkdtemp()
    vdir = os.path.join(os.path.dirname(os.path.abspath(spec_path)), "voice")
    clips, total, voice_at = [], 0.0, []
    with sync_playwright() as p:
        br = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--disable-gpu"])
        pg = br.new_page(viewport={"width": W, "height": H})
        for i, s in enumerate(slides, 1):
            nwords = len(re.sub(r"[*]", "", (s.get("title", "") or "") + " " + (s.get("body", "") or s.get("sub", "") or "")).split())
            vf = next((os.path.join(vdir, f"scene_{i:02d}.{e}") for e in ("mp3", "wav", "m4a")
                       if os.path.exists(os.path.join(vdir, f"scene_{i:02d}.{e}"))), None)
            if vf:
                vlen = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", vf],
                                            capture_output=True, text=True).stdout.strip())
                d = vlen + 0.7
                reveal = 0.3 + vlen * 0.85
                voice_at.append((vf, total + 0.3))
            else:
                d = float(s.get("secs") or min(5.5, max(2.8, 1.6 + 0.24 * nwords)))
                reveal = min(d * 0.6, 0.3 + 0.16 * nwords)
            pg.set_content(scene_page(spec, s, i, len(slides), d, reveal), wait_until="load")
            pg.evaluate("document.fonts.ready")
            part = os.path.join(tmp, f"s{i:02d}.part.mp4")
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg",
                                   "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
                                   "-r", str(FPS), "-f", "mp4", part], stdin=subprocess.PIPE)
            frames = int(round(d * FPS))
            for f in range(frames):
                pg.evaluate(f"render({f / FPS:.4f})")
                ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
                if i == 1 and f == min(frames - 1, int(1.6 * FPS)):
                    pg.screenshot(path=os.path.join(out, "cover.jpg"), type="jpeg", quality=92)
            ff.stdin.close()
            if ff.wait() != 0:
                raise SystemExit(f"ffmpeg failed on scene {i}")
            final = os.path.join(tmp, f"s{i:02d}.mp4"); os.replace(part, final)
            clips.append(final); total += frames / FPS
            print(f"scene {i}/{len(slides)} {frames / FPS:.1f}s", flush=True)
        br.close()
    lst = os.path.join(tmp, "list.txt")
    open(lst, "w").write("".join(f"file '{c}'\n" for c in clips))
    silent = os.path.join(tmp, "v.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", silent], check=True)
    mix_audio(silent, total, voice_at, spec, os.path.join(out, "short.mp4"), tmp)
    print(f"short.mp4 {total:.1f}s, {len(slides)} scenes, voice lines: {len(voice_at)}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
