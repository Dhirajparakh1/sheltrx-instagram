"""Hindi/Hinglish narration for a faceless-shorts project with Kokoro (free, local), no Whisper needed.

  ~/.faceless-shorts/venv/bin/python tools/hindi_voice.py <project> [--voice hm_omega] [--speed 1.05]

Each script.json line needs "speak": the line in Devanagari (Kokoro's Hindi voices read Devanagari far better than
Roman Hinglish). "text"/"caps" stay in Roman Hinglish for the captions and for Wd() word lookups.
Each line is spoken separately, trimmed, and joined with short pauses (shorter inside a sentence, longer after one),
so line times are exact; words inside a line are timed by their letters.
Writes data/narration.wav, data/lines.json, data/words.json. Then: capture.mjs check, cues, mix.py, video.
LOCKED voice for @sheltrx: hm_omega (chosen by Dhiraj, 17 Dec 2026).
"""
import argparse, json, os, re
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from kokoro_onnx import Kokoro

ap = argparse.ArgumentParser()
ap.add_argument("project"); ap.add_argument("--voice", default="hm_omega"); ap.add_argument("--speed", type=float, default=1.05)
a = ap.parse_args()
P = Path(a.project); S = json.loads((P / "script.json").read_text())
H = Path(os.environ.get("FACELESS_HOME", Path.home() / ".faceless-shorts")) / "kokoro"
k = Kokoro(str(H / "kokoro-v1.0.onnx"), str(H / "voices-v1.0.bin"))
SR = 24000
lead, outro = float(S.get("lead", 0.35)), float(S.get("outro", 1.2))

def trim(x, thr=0.012):
    idx = np.where(np.abs(x) > thr)[0]
    if not len(idx): return x
    return x[max(0, idx[0] - int(0.03 * SR)): idx[-1] + int(0.06 * SR)]

audio = [np.zeros(int(lead * SR), np.float32)]; t = lead; L, Wd = [], []
for i, ln in enumerate(S["lines"]):
    x, sr = k.create(ln.get("speak") or ln["text"], voice=a.voice, speed=a.speed, lang="hi")
    assert sr == SR
    x = trim(x.astype(np.float32)); d = len(x) / SR
    toks = ln["text"].split(); let = [len(re.sub(r"[^A-Za-z0-9]", "", w)) or 1 for w in toks]
    unit = d / sum(l + 2.5 for l in let); tw = t
    for w, l in zip(toks, let):
        dd = (l + 2.5) * unit; Wd.append({"w": w, "line": i, "s": round(tw, 3), "e": round(tw + dd * 0.92, 3)}); tw += dd
    L.append({"i": i, "text": ln["text"], "start": round(t, 3), "end": round(t + d, 3)})
    gap = float(ln.get("gap", 0.34 if re.search(r"[.?!]$", ln["text"].strip()) else 0.14))
    audio += [x, np.zeros(int(gap * SR), np.float32)]; t += d + gap
audio.append(np.zeros(int(outro * SR), np.float32))
y = np.concatenate(audio); y = y / (np.abs(y).max() + 1e-9) * 0.9
(P / "data").mkdir(exist_ok=True)
wavfile.write(P / "data/narration.wav", SR, (y * 32767).astype(np.int16))
dur = len(y) / SR
(P / "data/lines.json").write_text(json.dumps({"duration": round(dur, 3), "estimated": False, "source": f"kokoro {a.voice}", "lines": L}, indent=1))
(P / "data/words.json").write_text(json.dumps(Wd, indent=1, ensure_ascii=False))
print(f"narration {dur:.2f} s, voice {a.voice}")
for l in L: print(f"  {l['start']:6.2f}-{l['end']:6.2f}  {l['text']}")
