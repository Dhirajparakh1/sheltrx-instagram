"""Hindi/Hinglish narration for a faceless-shorts project with ElevenLabs (paid plan = commercial licence). Drop-in for
tools/hindi_voice.py: writes the same data/narration.wav, data/lines.json, data/words.json.

  ELEVENLABS_API_KEY=... python3 tools/eleven_voice.py <project> [--voice <voice_id>] [--model eleven_multilingual_v2] [--roman]

Needs: ELEVENLABS_API_KEY in the environment, api.elevenlabs.io allowed in the session's network settings.
Voice id: --voice, else script.json "eleven_voice", else env ELEVENLABS_VOICE_ID.
Each line is spoken separately (with previous_text/next_text so the tone flows), trimmed, and joined with short pauses,
so line times are exact; words inside a line are timed by their letters. Uses "speak" (Devanagari) unless --roman.
"""
import argparse, json, os, re, sys, urllib.request
from pathlib import Path
import numpy as np
from scipy.io import wavfile

ap = argparse.ArgumentParser()
ap.add_argument("project"); ap.add_argument("--voice"); ap.add_argument("--model", default="eleven_multilingual_v2")
ap.add_argument("--roman", action="store_true"); ap.add_argument("--stability", type=float, default=0.45)
ap.add_argument("--style", type=float, default=0.35); ap.add_argument("--speed", type=float, default=1.0)
a = ap.parse_args()
P = Path(a.project); S = json.loads((P / "script.json").read_text())
KEY = os.environ.get("ELEVENLABS_API_KEY") or sys.exit("ELEVENLABS_API_KEY is not set")
VOICE = a.voice or S.get("eleven_voice") or os.environ.get("ELEVENLABS_VOICE_ID") or sys.exit("no voice id (--voice, script.json eleven_voice or ELEVENLABS_VOICE_ID)")
SR = 24000
lead, outro = float(S.get("lead", 0.35)), float(S.get("outro", 1.2))
say = lambda ln: ln["text"] if a.roman else (ln.get("speak") or ln["text"])

def tts(text, prev, nxt):
    body = {"text": text, "model_id": a.model, "previous_text": prev, "next_text": nxt,
            "voice_settings": {"stability": a.stability, "similarity_boost": 0.8, "style": a.style, "use_speaker_boost": True, "speed": a.speed}}
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=pcm_{SR}",
                                 data=json.dumps(body).encode(), headers={"xi-api-key": KEY, "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return np.frombuffer(r.read(), dtype="<i2").astype(np.float32) / 32768

def trim(x, thr=0.012):
    idx = np.where(np.abs(x) > thr)[0]
    if not len(idx): return x
    return x[max(0, idx[0] - int(0.03 * SR)): idx[-1] + int(0.06 * SR)]

lines = S["lines"]; audio = [np.zeros(int(lead * SR), np.float32)]; t = lead; L, Wd = [], []
for i, ln in enumerate(lines):
    prev = " ".join(say(x) for x in lines[max(0, i - 2):i]); nxt = say(lines[i + 1]) if i + 1 < len(lines) else ""
    x = trim(tts(say(ln), prev, nxt)); d = len(x) / SR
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
(P / "data/lines.json").write_text(json.dumps({"duration": round(dur, 3), "estimated": False, "source": f"elevenlabs {VOICE} {a.model}", "lines": L}, indent=1))
(P / "data/words.json").write_text(json.dumps(Wd, indent=1, ensure_ascii=False))
print(f"narration {dur:.2f} s, elevenlabs voice {VOICE}")
for l in L: print(f"  {l['start']:6.2f}-{l['end']:6.2f}  {l['text']}")
