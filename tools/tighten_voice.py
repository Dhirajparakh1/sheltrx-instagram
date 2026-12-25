"""Shorten an ElevenLabs take without buying a new one: trims the middle of long silences, then speeds it up slightly.

  python3 tools/tighten_voice.py <src_data_dir> <out_data_dir> [tempo=1.07] [keep=0.17] [hold="14.75,25.02"]
src holds el_voice.mp3 + el_words.json; out gets edited copies (word times moved to match). Silences that start within
0.1 s of a "hold" time are left at full length (comic beats). Then run tools/eleven_mcp_voice.py on the project.
"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
src, out = Path(sys.argv[1]), Path(sys.argv[2])
tempo = float(sys.argv[3]) if len(sys.argv) > 3 else 1.07
keep = float(sys.argv[4]) if len(sys.argv) > 4 else 0.17
hold = [float(x) for x in sys.argv[5].split(",")] if len(sys.argv) > 5 else []
SR = 44100
log = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(src / "el_voice.mp3"), "-af", "silencedetect=noise=-38dB:d=0.2", "-f", "null", "-"], capture_output=True, text=True).stderr
sil = list(zip(map(float, re.findall(r"silence_start: ([\d.]+)", log)), map(float, re.findall(r"silence_end: ([\d.]+)", log))))
cuts = [(a + keep / 2, b - keep / 2) for a, b in sil if b - a > keep + 0.03 and not any(abs(a - h) < 0.1 for h in hold)]
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(src / "el_voice.mp3"), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
a = np.frombuffer(raw, np.float32); parts, p = [], 0.0
for s, e in cuts + [(len(a) / SR, None)]:
    x = a[int(p * SR):int(s * SR)].copy(); f = min(220, len(x) // 2)
    x[:f] *= np.linspace(0, 1, f); x[len(x) - f:] *= np.linspace(1, 0, f); parts.append(x); p = e
y = np.concatenate(parts)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"atempo={tempo}", "-b:a", "192k", str(out / "el_voice.mp3")], input=y.tobytes(), check=True)
def m(t): return round((t - sum(max(0, min(t, e) - s) for s, e in cuts if t > s)) / tempo, 3)
W = json.loads((src / "el_words.json").read_text())
for w in W: w["start"], w["end"] = m(w["start"]), m(w["end"])
(out / "el_words.json").write_text(json.dumps(W, ensure_ascii=False, indent=0))
print(f"{len(a)/SR:.2f} s -> {len(y)/SR/tempo:.2f} s, {len(cuts)} silences trimmed")
