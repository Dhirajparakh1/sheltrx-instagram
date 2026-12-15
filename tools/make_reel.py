"""Render a SheltrX text reel (1080x1920 MP4, H.264 + AAC) in the locked look.

Usage: python3 -I make_reel.py spec.json out_dir
Writes reel.mp4, cover.jpg (first scene, used as the reel cover) and scene_XX.jpg.

The spec is the same as tools/make_carousel.py (series + slides), rendered at 9:16.
Each slide becomes one scene. Optional per-slide "secs" sets its duration; otherwise
it is 1.4s + 0.2s per word (min 2.5s, max 5s). Keep reels at 4-6 scenes, 15-30s total,
and do NOT include a "sources" slide in a reel (put sources in the caption instead).
Audio: a soft, quiet original pad (generated here, no copyrighted music).
"""
import json, os, re, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_carousel import slide_html, shot

FADE = 0.35
REEL_CSS = ("h1{font-size:104px!important} h2{font-size:100px!important;line-height:1.08!important}"
            "p{font-size:54px!important;margin-top:44px!important} .kicker{font-size:38px!important}"
            ".stat{font-size:260px!important} .step{font-size:56px!important} .claim{font-size:60px!important}")


def words(s):
    txt = " ".join(str(v) for k, v in s.items() if k in ("kicker", "title", "sub", "body", "claim", "stat") or k == "steps")
    return len(re.findall(r"\w+", txt))


def main(spec_path, out):
    spec = json.load(open(spec_path, encoding="utf-8"))
    os.makedirs(out, exist_ok=True)
    slides = [s for s in spec["slides"] if s["type"] != "sources"]
    tmp = tempfile.mkdtemp()
    clips, total = [], 0.0
    for i, s in enumerate(slides, 1):
        img = os.path.join(out, f"scene_{i:02d}.jpg")
        shot(slide_html(spec, s, i, len(slides), story=True).replace("</style>", REEL_CSS + "</style>"), 1080, 1920, img)
        d = float(s.get("secs") or min(5.0, max(2.5, 1.4 + 0.2 * words(s))))
        clip = os.path.join(tmp, f"c{i:02d}.mp4")
        vf = (f"scale=1080:1920,format=yuv420p,"
              f"fade=t=in:st=0:d={FADE},fade=t=out:st={d - FADE:.2f}:d={FADE}")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-loop", "1", "-t", f"{d:.2f}", "-i", img,
                        "-vf", vf, "-r", "30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", clip], check=True)
        clips.append(clip); total += d
    lst = os.path.join(tmp, "list.txt")
    open(lst, "w").write("".join(f"file '{c}'\n" for c in clips))
    silent = os.path.join(tmp, "v.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", silent], check=True)
    # soft original pad: three quiet sine tones with a slow swell, faded in/out
    pad = ("aevalsrc='0.05*sin(2*PI*220*t)*(0.6+0.4*sin(2*PI*0.25*t))"
           "+0.035*sin(2*PI*277.18*t)+0.03*sin(2*PI*329.63*t)':s=44100:d=" + f"{total:.2f}")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-f", "lavfi", "-i", pad,
                    "-filter_complex", f"[1:a]afade=t=in:d=1,afade=t=out:st={max(0, total - 1.2):.2f}:d=1.2[a]",
                    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-shortest",
                    "-movflags", "+faststart", os.path.join(out, "reel.mp4")], check=True)
    from PIL import Image
    Image.open(os.path.join(out, "scene_01.jpg")).save(os.path.join(out, "cover.jpg"), quality=92)
    print(f"reel.mp4 {total:.1f}s, {len(slides)} scenes")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
