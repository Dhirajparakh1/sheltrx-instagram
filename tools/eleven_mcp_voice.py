"""Turn an ElevenLabs MCP speech generation into faceless-shorts timing files (narration.wav, lines.json, words.json).

How a run uses it:
  1. Join every script.json line's "speak" (Devanagari) with spaces into ONE prompt and call the ElevenLabs MCP tool
     creative_generate_speech (voice_id FZkK3TvQ0pjyDmT8fzIW = Bunty, model_id eleven_v4, generations_count 1).
  2. Poll creative_get_flow_run_status until all_completed. Save its "words" list (media[0].words) as JSON to
     <project>/data/el_words.json and download media[0].url (elevenlabsusercontent.com, must be allowed in the
     network settings) to <project>/data/el_voice.mp3.
  3. python3 tools/eleven_mcp_voice.py <project>
Each line's start/end comes from ElevenLabs' own word timings; Roman words inside a line are spread by letters.
"""
import json, re, subprocess, sys
from pathlib import Path

P = Path(sys.argv[1]); S = json.loads((P / "script.json").read_text())
words = [w for w in json.loads((P / "data/el_words.json").read_text()) if w.get("type", "word") == "word"]
lead, outro = float(S.get("lead", 0.35)), float(S.get("outro", 1.2))
wav = P / "data/narration.wav"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(P / "data/el_voice.mp3"), "-af",
                f"adelay={int(lead*1000)}:all=1,apad=pad_dur={outro}", "-ar", "24000", "-ac", "1", str(wav)], check=True)
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(wav)],
                           capture_output=True, text=True).stdout)
k = 0; L, Wd = [], []
for i, ln in enumerate(S["lines"]):
    n = len((ln.get("speak") or ln["text"]).split())
    seg = words[k:k + n]; k += n
    # audio tags like [sighs] are in the prompt but are not caption words
    depth, keep = 0, []
    for w in seg:
        if w["text"].startswith("["): depth = 1
        if not depth: keep.append(w)
        if w["text"].endswith("]"): depth = 0
    seg = keep or seg
    if not seg: sys.exit(f"ran out of ElevenLabs words at line {i}: check that the prompt was every 'speak' joined")
    s, e = seg[0]["start"] + lead, seg[-1]["end"] + lead
    L.append({"i": i, "text": ln["text"], "start": round(s, 3), "end": round(e, 3)})
    toks = ln["text"].split()
    if len(toks) == len(seg):  # one Roman word per spoken word: use the exact times
        for w, x in zip(toks, seg): Wd.append({"w": w, "line": i, "s": round(x["start"] + lead, 3), "e": round(x["end"] + lead, 3)})
        continue
    let = [len(re.sub(r"[^A-Za-z0-9]", "", w)) or 1 for w in toks]
    unit = (e - s) / sum(l + 2.5 for l in let); tw = s
    for w, l in zip(toks, let):
        dd = (l + 2.5) * unit; Wd.append({"w": w, "line": i, "s": round(tw, 3), "e": round(tw + dd * 0.92, 3)}); tw += dd
if k != len(words): print(f"warning: {len(words) - k} ElevenLabs words left over (prompt and script differ?)")
(P / "data/lines.json").write_text(json.dumps({"duration": round(dur, 3), "estimated": False, "source": "elevenlabs mcp", "lines": L}, indent=1))
(P / "data/words.json").write_text(json.dumps(Wd, indent=1, ensure_ascii=False))
print(f"narration {dur:.2f} s")
for l in L: print(f"  {l['start']:6.2f}-{l['end']:6.2f}  {l['text']}")
