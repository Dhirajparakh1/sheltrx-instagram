"""Original background music for reels (no samples, no copyright).

make_music(seconds, mood, out_wav, seed) -> writes a 44.1 kHz stereo WAV.
Moods: lofi (chill, default), upbeat (pop-ish, faster), warm (soft, emotional, for GHAR KI YAAD),
       curious (light pluck, for KYA AAP JAANTE HO).
CLI: python3 tools/make_music.py <seconds> <mood> <out.wav> [seed]
"""
import sys, wave
import numpy as np

SR = 44100
MOODS = {
    #        bpm  progression (root midi, minor?)                  drums  swing
    "lofi":    (80, [(57, 1), (53, 0), (48, 0), (55, 0)], 1, 0.12),   # Am F C G
    "upbeat":  (112, [(48, 0), (55, 0), (57, 1), (53, 0)], 2, 0.0),   # C G Am F
    "warm":    (70, [(53, 0), (48, 0), (57, 1), (55, 0)], 0, 0.0),    # F C Am G
    "curious": (96, [(50, 1), (55, 0), (48, 0), (57, 1)], 1, 0.06),   # Dm G C Am
}


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def env(n, a=0.01, r=0.3):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)
    return e


def keys(f, n, bright=0.35):
    """Soft electric-piano-ish tone."""
    t = np.arange(n) / SR
    mod = np.sin(2 * np.pi * f * 2 * t) * bright * np.exp(-t * 3)
    return np.sin(2 * np.pi * f * t + mod) * env(n, 0.008, 1.2)


def pluck(f, n):
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * env(n, 0.003, 0.18)


def kick(n):
    t = np.arange(n) / SR
    return np.sin(2 * np.pi * (50 + 90 * np.exp(-t * 30)) * t) * np.exp(-t * 9)


def noise_hit(n, decay, rng, hp=True):
    x = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * decay)
    if hp:
        x = np.diff(np.concatenate([[0], x]))
    return x


def lowpass(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    from scipy.signal import lfilter
    return lfilter([1 - a], [1, -a], x)


def make_music(seconds, mood="lofi", out="music.wav", seed=7):
    bpm, prog, drums, swing = MOODS.get(mood, MOODS["lofi"])
    rng = np.random.default_rng(seed)
    beat = 60.0 / bpm
    total = int((seconds + 1) * SR)
    L = np.zeros(total); R = np.zeros(total)

    def add(buf, start_s, sig, gain):
        i = int(start_s * SR)
        if i >= total:
            return
        j = min(total, i + len(sig))
        buf[i:j] += sig[: j - i] * gain

    bar = 4 * beat
    nbars = int(np.ceil(seconds / bar)) + 1
    for b in range(nbars):
        root, minor = prog[b % len(prog)]
        third = 3 if minor else 4
        chord = [root, root + third, root + 7, root + (10 if minor else 11)]
        t0 = b * bar
        # chord pad (two hits per bar), slightly spread in stereo
        for k, hit in enumerate((0, 2.5 if mood != "warm" else 2)):
            for v, m in enumerate(chord):
                sig = keys(hz(m), int(bar * SR), 0.25 if mood == "warm" else 0.4)
                g = 0.10 if k == 0 else 0.06
                add(L, t0 + hit * beat + v * 0.012, sig, g * (1.1 - v * 0.1))
                add(R, t0 + hit * beat + v * 0.016, sig, g * (0.8 + v * 0.1))
        # bass
        bsig = np.sin(2 * np.pi * hz(root - 12) * np.arange(int(bar * SR * 0.9)) / SR) * env(int(bar * SR * 0.9), 0.02, 1.5)
        add(L, t0, bsig, 0.16); add(R, t0, bsig, 0.16)
        # melody: pentatonic notes on off-beats, seeded so each reel differs
        scale = [0, 3, 5, 7, 10] if minor else [0, 2, 4, 7, 9]
        steps = 8
        for s in range(steps):
            if rng.random() < (0.45 if mood in ("upbeat", "curious") else 0.3):
                m = root + 12 + scale[rng.integers(len(scale))] + (12 if rng.random() < 0.25 else 0)
                st = t0 + s * beat / 2 + (swing * beat if s % 2 else 0)
                sig = pluck(hz(m), int(0.6 * SR)) if mood in ("curious", "upbeat") else keys(hz(m), int(0.9 * SR), 0.5)
                pan = rng.uniform(0.3, 0.7)
                add(L, st, sig, 0.07 * (1 - pan) * 2); add(R, st, sig, 0.07 * pan * 2)
        # drums
        if drums:
            for q in range(4):
                tb = t0 + q * beat
                if q in (0, 2) or (drums == 2):
                    k = kick(int(0.4 * SR)); add(L, tb, k, 0.35 if drums == 2 else 0.28); add(R, tb, k, 0.35 if drums == 2 else 0.28)
                if q in (1, 3):
                    sn = lowpass(noise_hit(int(0.25 * SR), 18, rng), 3500)
                    add(L, tb, sn, 0.10); add(R, tb, sn, 0.10)
                for h in (0, 1):
                    hh = noise_hit(int(0.05 * SR), 80, rng)
                    st = tb + h * beat / 2 + (swing * beat if h else 0)
                    add(L, st, hh, 0.035); add(R, st, hh, 0.045)

    # lo-fi warmth: gentle low-pass + vinyl crackle for lofi
    cut = {"lofi": 5000, "warm": 4200, "curious": 7000, "upbeat": 9000}[mood if mood in MOODS else "lofi"]
    L = lowpass(L, cut); R = lowpass(R, cut)
    if mood == "lofi":
        crackle = (rng.random(total) < 0.0008) * rng.uniform(-0.05, 0.05, total)
        L += crackle; R += crackle
    n = int(seconds * SR)
    L, R = L[:n], R[:n]
    fade_in, fade_out = int(0.8 * SR), int(1.5 * SR)
    ramp = np.ones(n); ramp[:fade_in] = np.linspace(0, 1, fade_in); ramp[-fade_out:] = np.linspace(1, 0, fade_out)
    st = np.stack([L * ramp, R * ramp], 1)
    st = st / (np.abs(st).max() + 1e-9) * 0.85
    pcm = (st * 32767).astype(np.int16)
    with wave.open(out, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    return out


if __name__ == "__main__":
    make_music(float(sys.argv[1]), sys.argv[2], sys.argv[3], int(sys.argv[4]) if len(sys.argv) > 4 else 7)
