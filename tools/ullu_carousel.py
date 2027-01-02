"""Ullu mat bano carousel look (26 Dec 2026): same navy/purple burst, gold and Bunty as the reels.
Used by make_carousel.py when spec has "theme": "ullu".

Slides: {"type":"cover","tag","l1","l2","sub","alert":[..3 lines]}
        cover can take "contacts":[[name, number],..4] instead of "alert"/"sub" (phone shows a contact list)
        {"type":"steps","steps":[{"n","title","body"}...],"mood","note"}
        {"type":"chat","n","title","bubble","reply","body"}
        {"type":"card","title","items":[...],"box_title","box","cta"}
*word* = gold/purple emphasis.
"""
import html, math
NAVY, IND, GOLD, PAPER, INK, PUR = "#22304A", "#303566", "#F2B33D", "#F6F4EE", "#1C1B22", "#7C5CFC"


def rich(t):
    out, on = "", False
    for p in html.escape(t).split("*"):
        out += f"<em>{p}</em>" if on else p
        on = not on
    return out.replace("\n", "<br>")


def burst(cx, cy):
    s = f'<rect width="1080" height="1350" fill="{NAVY}"/>'
    for k in range(0, 24, 2):
        a, b = math.radians(k * 15), math.radians(k * 15 + 15)
        s += f'<path d="M{cx} {cy}L{cx+2200*math.cos(a):.0f} {cy+2200*math.sin(a):.0f}L{cx+2200*math.cos(b):.0f} {cy+2200*math.sin(b):.0f}Z" fill="{IND}"/>'
    return s


ARMS = {  # left arm, right arm (elbow, hand) from the shoulder
    "panic": ("M0 0L-95 -10L-62 -120", "M0 0L95 -10L62 -120"),
    "call": ("M0 0L-75 85L-20 165", "M0 0L100 30L72 -95"),
    "stop": ("M0 0L-75 85L-20 165", "M0 0L90 50L180 -20"),
    "cheer": ("M0 0L-90 -50L-120 -160", "M0 0L90 -50L120 -160"),
}


def bunty(x, y, s, pose, mood, glow=False):
    """(x, y) = neck. Total height about 560*s."""
    a, b = ARMS[pose]
    mouth = {"o": '<ellipse cx="10" cy="-42" rx="11" ry="15" fill="#fff"/>',
             "smile": '<path d="M-16 -50Q10 -20 36 -50" stroke="#fff" stroke-width="8" fill="none"/>',
             "flat": '<path d="M-12 -42H32" stroke="#fff" stroke-width="8"/>'}[mood]
    brow = {"o": "M-38 -128L-8 -138M28 -138L58 -128", "smile": "M-36 -134L-8 -138M28 -138L56 -134",
            "flat": "M-38 -138L-6 -122M26 -122L58 -138"}[mood]
    phone = '<g transform="translate(74 -112) rotate(12)"><rect x="-17" y="-38" width="34" height="66" rx="8" fill="#7C5CFC"/></g>' if pose == "call" else ""
    f = ' style="filter:drop-shadow(0 0 9px #f3dfae)"' if glow else ""
    return f'''<g transform="translate({x} {y}) scale({s})"><g{f} stroke="{INK}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M0 0V215M0 215L-45 375L-70 520M0 215L45 375L75 520"/><path transform="translate(0 22)" d="{a}"/><path transform="translate(0 22)" d="{b}"/>
<circle cx="4" cy="-84" r="62" fill="{INK}"/><path d="M-28 -150L-66 -166M0 -160L-14 -212M30 -154L58 -188" stroke-width="10"/></g>
<ellipse cx="-20" cy="-92" rx="20" ry="27" fill="#fff"/><ellipse cx="40" cy="-92" rx="20" ry="27" fill="#fff"/><circle cx="-14" cy="-90" r="8" fill="{INK}"/><circle cx="44" cy="-90" r="8" fill="{INK}"/>
<path d="{brow}" stroke="#fff" stroke-width="7" stroke-linecap="round"/><g stroke-linecap="round" fill="none">{mouth}</g>
<path d="M-32 4H40M-28 8L-46 70" stroke="{PUR}" stroke-width="27" stroke-linecap="round" fill="none"/>{phone}</g>'''


CSS = f"""*{{margin:0;padding:0;box-sizing:border-box}}body{{width:1080px;height:1350px;position:relative;overflow:hidden;background:{PAPER};color:{NAVY};font-family:Inter}}
svg.bg{{position:absolute;inset:0}}.a{{position:absolute}}em{{font-style:normal;color:{PUR}}}.dk{{color:#fff}}.dk em{{color:{GOLD}}}
.tag{{background:{GOLD};color:{NAVY};font:900 44px Inter;padding:14px 34px;border-radius:16px;transform:rotate(-2deg);display:inline-block}}
.foot{{position:absolute;left:80px;right:80px;bottom:56px;display:flex;justify-content:space-between;font:700 30px Inter}}.foot b{{color:{PUR}}}.dk .foot b{{color:{GOLD}}}
.n{{flex:none;width:112px;height:112px;border-radius:50%;background:{GOLD};color:{NAVY};font:900 66px/112px Inter;text-align:center}}
.st{{display:flex;gap:36px;margin-bottom:64px}}h2{{font:900 66px/1.1 Inter;letter-spacing:-1.5px}}p{{font:500 40px/1.4 Inter;margin-top:18px;color:#45536b}}"""


def slide_html(s, i, n):
    t = s["type"]; dk = t in ("cover", "chat")
    if t == "cover":
        if s.get("contacts"):
            rows = "".join(f'<div style="background:#fff;color:{NAVY};border-radius:20px;padding:8px 12px 10px;margin-bottom:12px"><div style="font:700 27px/1.2 Inter;color:#55617a">{rich(a)}</div><div style="font:900 52px/1.05 Inter">{rich(b)}</div></div>' for a, b in s["contacts"])
            screen, pad = rows, "30px 22px"
        else:
            al = s["alert"]; pad = "70px 26px"
            screen = (f'<div style="background:#fff;color:{NAVY};border-radius:22px;padding:26px 14px"><div style="font:700 28px Inter;color:#6b7686">{rich(al[0])}</div><div style="font:900 60px/1.25 Inter;color:#D8453A">{rich(al[1])}</div><div style="font:700 28px Inter;color:#6b7686">{rich(al[2])}</div></div>'
                      f'<div style="font:800 36px/1.3 Inter;margin-top:44px;white-space:nowrap;margin-left:-20px;margin-right:-20px">{rich(s["sub"])}</div>')
        body = (f'<svg class="bg" viewBox="0 0 1080 1350">{burst(540,900)}{bunty(310,790,.8,"panic","o",True)}</svg>'
                f'<div class="a" style="left:0;right:0;top:84px;text-align:center"><div class="tag">{rich(s["tag"])}</div>'
                f'<div style="font:900 138px/1.06 Inter;letter-spacing:-4px;margin-top:26px">{rich(s["l1"])}</div>'
                f'<div style="font:900 72px/1.15 Inter;letter-spacing:-1.5px;margin-top:14px;color:{GOLD}">{rich(s["l2"])}</div></div>'
                f'<div class="a" style="left:560px;top:640px;width:390px;height:560px;background:{NAVY};border:22px solid {INK};border-radius:58px;transform:rotate(4deg);padding:{pad};text-align:center">{screen}</div>')
    elif t == "steps":
        body = "".join(f'<div class="st"><div class="n">{x["n"]}</div><div><h2>{rich(x["title"])}</h2><p>{rich(x["body"])}</p></div></div>' for x in s["steps"])
        body = (f'<div class="a" style="left:80px;right:80px;top:110px">{body}</div><svg class="bg" viewBox="0 0 1080 1350">{bunty(880,905,.58,s["pose"],s["mood"])}</svg>'
                f'<div class="a" style="left:80px;width:620px;bottom:180px;background:#fff;border:6px solid {NAVY};border-radius:34px;padding:30px 36px;font:800 40px/1.3 Inter">{rich(s["note"])}</div>')
    elif t == "chat":
        body = (f'<svg class="bg" viewBox="0 0 1080 1350">{burst(540,700)}{bunty(230,840,.7,"stop","flat",True)}</svg>'
                f'<div class="a" style="left:80px;right:80px;top:100px;display:flex;gap:34px;align-items:center"><div class="n">{s["n"]}</div><h2 style="font-size:68px;white-space:nowrap">{rich(s["title"])}</h2></div>'
                f'<div class="a" style="right:80px;top:350px;width:790px;background:#fff;color:{NAVY};border-radius:36px 36px 8px 36px;padding:36px 42px"><div style="font:700 30px Inter;color:#D8453A;margin-bottom:10px">Unknown number</div><div style="font:700 46px/1.3 Inter">{rich(s["bubble"])}</div></div>'
                f'<div class="a" style="right:80px;top:705px;width:540px;background:{GOLD};color:{NAVY};border-radius:36px 36px 36px 8px;padding:32px 38px;font:900 46px/1.25 Inter">{rich(s["reply"])}</div>'
                f'<div class="a" style="right:80px;top:960px;width:540px;font:700 42px/1.4 Inter">{rich(s["body"])}</div>')
    else:
        items = "".join(f'<div style="display:flex;gap:26px;align-items:center;padding:{17 if len(s["items"]) > 4 else 27}px 0;border-bottom:3px solid #e2ddd0;font:800 43px/1.2 Inter"><div class="n" style="width:66px;height:66px;font:900 40px/66px Inter">{k}</div><div>{rich(x)}</div></div>' for k, x in enumerate(s["items"], 1))
        body = (f'<div class="a" style="left:80px;right:80px;top:84px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:22px"><h2 style="font-size:58px;white-space:nowrap">{rich(s["title"])}</h2><div class="tag" style="font-size:32px;white-space:nowrap;padding:12px 24px">SAVE KARO</div></div>{items}'
                f'<div style="background:{NAVY};color:#fff;border-radius:34px;padding:34px 40px;margin-top:38px" class="dk"><div style="font:900 42px/1.25 Inter;color:{GOLD}">{rich(s["box_title"])}</div><div style="font:600 35px/1.42 Inter;margin-top:14px">{rich(s["box"])}</div></div>'
                f'<div style="font:800 40px/1.3 Inter;margin-top:30px;text-align:center">{rich(s["cta"])}</div></div>')
    return (f'<!doctype html><meta charset=utf-8><style>{CSS}</style><body class="{"dk" if dk else ""}">{body}'
            f'<div class="foot"><div>sheltrx <b>· {s.get("tagline", "satark raho")}</b></div><div style="opacity:.6">{i}/{n}</div></div></body>')
