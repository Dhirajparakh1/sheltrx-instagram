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



def mix_audio(silent, total, voice_at, spec, out_mp4, tmp):
    """Add original music (and voice lines with ducking, if any) to a silent video."""
    # original background music (tools/make_music.py), mood from spec["music"], default lofi
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from make_music import make_music
    music = make_music(total, spec.get("music", "lofi"), os.path.join(tmp, "m.wav"), int(spec.get("seed", 7)))
    ins = ["-i", silent, "-i", music]
    if voice_at:
        # voice on top; music ducks under it (sidechain), louder when no one speaks
        parts, labels = [], []
        for k, (vp, at) in enumerate(voice_at):
            ins += ["-i", vp]
            ms = int(at * 1000)
            parts.append(f"[{k + 2}:a]aresample=44100,aformat=channel_layouts=stereo,adelay={ms}|{ms},volume=1.6[v{k}]")
            labels.append(f"[v{k}]")
        fc = ";".join(parts) + f";{''.join(labels)}amix=inputs={len(labels)}:normalize=0[vo];[vo]asplit[vo1][vo2];" \
             f"[1:a]volume=0.55[mu];[mu][vo1]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=350[duck];" \
             f"[duck][vo2]amix=inputs=2:normalize=0,alimiter=limit=0.95[a]"
    else:
        fc = "[1:a]volume=0.8,alimiter=limit=0.95[a]"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *ins, "-filter_complex", fc,
                    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-t", f"{total:.2f}",
                    "-movflags", "+faststart", out_mp4], check=True)

def main(spec_path, out):
    spec = json.load(open(spec_path, encoding="utf-8"))
    if spec.get("style", "animated") == "animated":
        # 17 Dec 2026: reels are animated shorts by default (tools/make_short.py); "style": "slides" keeps the old look
        import shutil
        from make_short import main as make_short
        make_short(spec_path, out)
        shutil.copy(os.path.join(out, "short.mp4"), os.path.join(out, "reel.mp4"))
        return
    os.makedirs(out, exist_ok=True)
    slides = [s for s in spec["slides"] if s["type"] != "sources"]
    tmp = tempfile.mkdtemp()
    vdir = os.path.join(os.path.dirname(os.path.abspath(spec_path)), "voice")
    clips, total, voice_at = [], 0.0, []
    for i, s in enumerate(slides, 1):
        img = os.path.join(out, f"scene_{i:02d}.jpg")
        shot(slide_html(spec, s, i, len(slides), story=True).replace("</style>", REEL_CSS + "</style>"), 1080, 1920, img)
        vf_path = next((os.path.join(vdir, f"scene_{i:02d}.{e}") for e in ("mp3", "wav", "m4a")
                        if os.path.exists(os.path.join(vdir, f"scene_{i:02d}.{e}"))), None)
        if vf_path:  # scene lasts as long as its voice line, plus a breath
            vlen = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", vf_path],
                                        capture_output=True, text=True).stdout.strip())
            d = vlen + 0.7
            voice_at.append((vf_path, total + 0.3))
        else:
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
    mix_audio(silent, total, voice_at, spec, os.path.join(out, "reel.mp4"), tmp)
    from PIL import Image
    Image.open(os.path.join(out, "scene_01.jpg")).save(os.path.join(out, "cover.jpg"), quality=92)
    print(f"reel.mp4 {total:.1f}s, {len(slides)} scenes, voice lines: {len(voice_at)}, music: {spec.get('music', 'lofi')}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
