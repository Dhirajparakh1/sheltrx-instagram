"""Fit a faceless-shorts project to a voice recording, without Whisper.

  python3 tools/align_recording.py <project_dir> <recording.(m4a|mp3|wav|ogg)> [--noise -32] [--lead 0.0]

Works with Dhiraj's own phone recording or a VoiceStudio export: one take of the whole script, read line by line
with a short pause between lines. Steps:
  1. convert to 48 kHz mono WAV, trim leading/trailing silence, light clean-up (high-pass, loudness) -> data/narration.wav
  2. find pauses with ffmpeg silencedetect; the (N-1) longest pauses split the take into the N script lines
  3. words inside a line get time in proportion to their letters (like estimate.py)
  4. write data/lines.json + data/words.json, so shots, captions and cues re-time themselves
Then: node tools/capture.mjs check · cues · python3 tools/mix.py . · capture video.
If the split looks wrong (a line read without a pause, or an extra pause), re-record with a clear ~0.5 s gap
between lines, or pass --noise -28 (more sensitive) / -38 (less sensitive).
"""
import json, re, subprocess, sys, argparse
from pathlib import Path

ap = argparse.ArgumentParser()
ap.add_argument("project"); ap.add_argument("recording")
ap.add_argument("--noise", type=float, default=-32.0)
ap.add_argument("--minsil", type=float, default=0.22)
a = ap.parse_args()
P = Path(a.project); S = json.loads((P / "script.json").read_text())
lines = S["lines"]; N = len(lines)
(P / "data").mkdir(exist_ok=True)
out = P / "data/narration.wav"

# 1. clean + trim
af = ("highpass=f=80,"
      f"silenceremove=start_periods=1:start_threshold={a.noise}dB:start_silence=0.05,"
      "areverse,"
      f"silenceremove=start_periods=1:start_threshold={a.noise}dB:start_silence=0.05,"
      "areverse,loudnorm=I=-16:TP=-1.5:LRA=11")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", a.recording, "-af", af, "-ar", "48000", "-ac", "1", str(out)], check=True)
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(out)],
                           capture_output=True, text=True).stdout)

# 2. pauses
log = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(out), "-af", f"silencedetect=n={a.noise}dB:d={a.minsil}", "-f", "null", "-"],
                     capture_output=True, text=True).stderr
starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]
ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
gaps = [(e - s, s, e) for s, e in zip(starts, ends) if 0.05 < s and e < dur - 0.05]
if len(gaps) < N - 1:
    sys.exit(f"found only {len(gaps)} pauses for {N} lines: re-record with a clear pause between lines, or try --noise -28")
cuts = sorted(sorted(gaps, reverse=True)[: N - 1], key=lambda g: g[1])

# 3. line spans + word times
lead = float(S.get("lead", 0.35))
spans, prev = [], 0.0
for _, s, e in cuts:
    spans.append((prev, s)); prev = e
spans.append((prev, dur))
L, Wd = [], []
for i, (ln, (s, e)) in enumerate(zip(lines, spans)):
    toks = ln["text"].split()
    let = [len(re.sub(r"[^A-Za-z0-9]", "", w)) or 1 for w in toks]
    unit = (e - s) / sum(l + 2.5 for l in let); t = s
    for w, l in zip(toks, let):
        d = (l + 2.5) * unit
        Wd.append({"w": w, "line": i, "s": round(t + lead, 3), "e": round(t + d * 0.92 + lead, 3)}); t += d
    L.append({"i": i, "text": ln["text"], "start": round(s + lead, 3), "end": round(e + lead, 3)})
total = dur + lead + float(S.get("outro", 0.9))

# the narration starts after the lead-in silence
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(out), "-af", f"adelay={int(lead*1000)}", str(out) + ".tmp.wav"], check=True)
Path(str(out) + ".tmp.wav").replace(out)
(P / "data/lines.json").write_text(json.dumps({"duration": round(total, 3), "estimated": False, "source": "recording", "lines": L}, indent=1))
(P / "data/words.json").write_text(json.dumps(Wd, indent=1))
print(f"aligned {N} lines to the recording: {total:.2f} s")
for l in L:
    print(f"  {l['start']:6.2f}-{l['end']:6.2f}  {l['text']}")
