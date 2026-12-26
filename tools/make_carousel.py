"""Render a SheltrX editorial carousel (LOCKED look, 27 Nov 2026).

Usage: python3 -I make_carousel.py spec.json out_dir
Writes 01.jpg, 02.jpg ... (1080x1350 JPEG) and story.jpg (1080x1920, from the cover).

spec = {
  "series": "GHAR TAK" | "SACH YA JHOOTH" | "EK NUMBER",
  "slides": [
    {"type": "cover", "kicker": "...", "title": "...", "sub": "..."},          # mascot added
    {"type": "text", "title": "...", "body": "..."},
    {"type": "stat", "stat": "41%", "title": "...", "body": "...", "src": "Source name"},
    {"type": "chain", "title": "...", "steps": ["Hormuz", "Tanker ka bhaada", "..."]},
    {"type": "verdict", "claim": "...", "verdict": "JHOOTH" | "SACH" | "AADHA SACH", "body": "..."},
    {"type": "takeaway", "title": "...", "body": "..."},                       # mascot added
    {"type": "sources", "items": ["Publisher, headline, date", ...]}
  ]
}
The mascot (Shelu with glasses and a pointer stick) is small and appears only on the
cover and the takeaway slide. The product is never shown.
"""
import html, json, os, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shel import teacher_svg

PURPLE, NAVY, PAPER, INK2, RULE = "#6856E6", "#18293D", "#F6F4EE", "#4a5568", "#d9d4c7"
VERDICT_COL = {"JHOOTH": "#e5484d", "SACH": "#2f9e66", "AADHA SACH": "#e8a33d"}

CSS = f"""
*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1080px;height:HPX;background:{PAPER};color:{NAVY};font-family:Inter,sans-serif;position:relative;overflow:hidden}}
body.dark{{background:{NAVY};color:#fff}}
.top{{position:absolute;left:96px;right:96px;top:84px;display:flex;justify-content:space-between;align-items:center;
  font:600 26px Inter;letter-spacing:4px;text-transform:uppercase}}
.tag{{color:{PURPLE}}} .dark .tag{{color:#a99cff}}
.num{{color:#9aa1ab;letter-spacing:2px}}
.rule{{position:absolute;left:96px;right:96px;top:140px;height:3px;background:{NAVY}}}
.dark .rule{{background:#fff}}
.wrap{{position:absolute;left:96px;right:96px;top:220px;bottom:200px;display:flex;flex-direction:column;justify-content:center}}
h1{{font:800 92px/1.08 Poppins;letter-spacing:-2.5px}}
em{{font-style:normal;color:{PURPLE}}} .dark em{{color:#a99cff}}
h2{{font:700 64px/1.15 Poppins;letter-spacing:-1.5px}}
.kicker{{font:600 30px Inter;color:{PURPLE};margin-bottom:34px;letter-spacing:1px}}
.dark .kicker{{color:#a99cff}}
p{{font:400 40px/1.45 Inter;color:{INK2};margin-top:36px}}
.dark p{{color:#c9cfdb}}
.stat{{font:800 230px/0.95 Poppins;color:{PURPLE};letter-spacing:-8px;margin-bottom:30px}}
.src{{font:500 24px Inter;color:#9aa1ab;margin-top:40px;letter-spacing:.5px}}
.chain{{margin-top:50px;display:flex;flex-direction:column;gap:0}}
.step{{display:flex;align-items:center;gap:30px;font:600 44px Inter}}
.dot{{width:30px;height:30px;border-radius:50%;background:{PURPLE};flex:none}}
.step.last .dot{{background:{NAVY};box-shadow:0 0 0 8px #d6d0ff}}
.line{{width:4px;height:46px;background:#cfc9f7;margin-left:13px}}
.claim{{font:600 50px/1.3 Inter;border-left:10px solid {RULE};padding-left:36px;color:{INK2}}}
.stamp{{display:inline-block;margin-top:50px;font:800 76px Poppins;padding:10px 40px;border:8px solid;border-radius:18px;transform:rotate(-4deg);align-self:flex-start}}
.srcs{{list-style:none;margin-top:40px}}
.srcs li{{font:400 30px/1.4 Inter;padding:22px 0;border-bottom:2px solid {RULE};color:{INK2}}}
.foot{{position:absolute;left:96px;right:96px;bottom:84px;display:flex;justify-content:space-between;align-items:flex-end}}
.brand{{font:700 32px Poppins;letter-spacing:.5px}}
.brand span{{font:500 24px Inter;color:#9aa1ab;margin-left:12px}}
.mascot{{position:absolute;right:70px;bottom:120px}}
"""


def esc(t):
    return html.escape(t).replace("\n", "<br>").replace("*", "")


def rich(t):
    # *word* -> purple emphasis
    out, on = "", False
    for part in html.escape(t).split("*"):
        out += (f"<em>{part}</em>" if on else part)
        on = not on
    return out.replace("\n", "<br>")


def slide_html(spec, s, i, n, story=False):
    H = 1920 if story else 1350
    t = s["type"]
    dark = t in ("cover", "takeaway")
    m = ""
    if t == "cover":
        inner = (f'<div class="kicker">{esc(s.get("kicker",""))}</div><h1>{rich(s["title"])}</h1>'
                 + (f'<p>{esc(s["sub"])}</p>' if s.get("sub") else ""))
        m = f'<div class="mascot">{teacher_svg("happy", 230)}</div>'
    elif t == "text":
        inner = f'<h2>{rich(s["title"])}</h2><p>{esc(s.get("body",""))}</p>'
    elif t == "stat":
        fs = 230 if len(s["stat"]) <= 5 else (160 if len(s["stat"]) <= 8 else 120)
        inner = (f'<div class="stat" style="font-size:{fs}px">{esc(s["stat"])}</div><h2>{rich(s["title"])}</h2>'
                 + (f'<p>{esc(s["body"])}</p>' if s.get("body") else "")
                 + (f'<div class="src">Source: {esc(s["src"])}</div>' if s.get("src") else ""))
    elif t == "chain":
        steps = s["steps"]; parts = []
        for k, st in enumerate(steps):
            last = " last" if k == len(steps) - 1 else ""
            parts.append(f'<div class="step{last}"><div class="dot"></div>{esc(st)}</div>')
            if not last:
                parts.append('<div class="line"></div>')
        inner = f'<h2>{rich(s["title"])}</h2><div class="chain">{"".join(parts)}</div>'
    elif t == "verdict":
        c = VERDICT_COL.get(s["verdict"], PURPLE)
        inner = (f'<div class="kicker">Viral claim</div><div class="claim">“{esc(s["claim"])}”</div>'
                 f'<div class="stamp" style="color:{c};border-color:{c}">{esc(s["verdict"])}</div>'
                 + (f'<p>{esc(s["body"])}</p>' if s.get("body") else ""))
    elif t == "takeaway":
        inner = f'<div class="kicker">{esc(s.get("kicker", "Yaad rakhna"))}</div><h1 style="font-size:78px">{rich(s["title"])}</h1>' + (
            f'<p>{esc(s["body"])}</p>' if s.get("body") else "")
        m = f'<div class="mascot">{teacher_svg("neutral", 230)}</div>'
    elif t == "sources":
        items = "".join(f"<li>{esc(x)}</li>" for x in s["items"])
        inner = f'<h2>Sources</h2><ul class="srcs">{items}</ul>'
    num = "" if story else f"{i:02d} / {n:02d}"
    foot = f'<div class="foot"><div class="brand">sheltrx<span>adulting ka unofficial guide</span></div></div>'
    wrap_style = ' style="top:300px;bottom:420px"' if story else ""
    mstyle = m.replace('class="mascot"', 'class="mascot" style="bottom:330px"') if story else m
    return (f"<!doctype html><html><head><meta charset='utf-8'><style>{CSS.replace('HPX', str(H) + 'px')}</style></head>"
            f"<body class='{'dark' if dark else ''}'><div class='top'><div class='tag'>{esc(spec['series'])}</div><div class='num'>{num}</div></div>"
            f"<div class='rule'></div><div class='wrap'{wrap_style}>{inner}</div>{mstyle}{foot}</body></html>")


def shot(h, W, H, out):
    tmp = tempfile.mkdtemp(); f = os.path.join(tmp, "s.html"); png = os.path.join(tmp, "s.png")
    open(f, "w", encoding="utf-8").write(h)
    subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                    "--force-device-scale-factor=1", f"--window-size={W},{H}", f"--screenshot={png}", "file://" + f],
                   check=True, capture_output=True)
    from PIL import Image
    Image.open(png).convert("RGB").save(out, quality=92)


def main(spec_path, out):
    spec = json.load(open(spec_path, encoding="utf-8"))
    os.makedirs(out, exist_ok=True)
    n = len(spec["slides"])
    if spec.get("theme") == "ullu":  # current look (26 Dec 2026), see ullu_carousel.py; story.jpg comes from story_from_slide.py
        import ullu_carousel
        for i, s in enumerate(spec["slides"], 1):
            shot(ullu_carousel.slide_html(s, i, n), 1080, 1350, os.path.join(out, f"{i:02d}.jpg"))
        return
    for i, s in enumerate(spec["slides"], 1):
        shot(slide_html(spec, s, i, n), 1080, 1350, os.path.join(out, f"{i:02d}.jpg"))
    shot(slide_html(spec, spec["slides"][0], 1, n, story=True), 1080, 1920, os.path.join(out, "story.jpg"))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
