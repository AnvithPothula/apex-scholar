"""Rank Kokoro's male voices (with pitch and speed settings) by how close they
sound to a reference clip: pitch level and range, brightness, spectral shape
and pace. It picks among stock voices; it does not clone anyone's voice.

  .venv-tts/bin/python scripts/voice-match.py ref.m4a [--text "In this town..."]

Use a clip of plain narration (little or no music under it), 5-30 s.
"""
import argparse, itertools, pathlib, subprocess, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

SR = 24000
root = pathlib.Path(__file__).resolve().parent.parent

def load(path):
    with tempfile.NamedTemporaryFile(suffix=".wav") as t:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(path), "-ac", "1", "-ar", str(SR), t.name], check=True)
        return sf.read(t.name)[0].astype(np.float32)

def shift(audio, semis):
    if not semis: return audio
    r = 2 ** (semis / 12)
    with tempfile.TemporaryDirectory() as d:
        a, b = f"{d}/a.wav", f"{d}/b.wav"
        sf.write(a, audio, SR)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a, "-af", f"asetrate={SR * r:.0f},aresample={SR},atempo={1 / r:.5f}", b], check=True)
        return sf.read(b)[0].astype(np.float32)

def features(x):
    """Median F0 (semitones re 100 Hz), F0 spread, spectral centroid (log Hz),
    22-band log spectrum shape, and syllable-ish peaks per second."""
    n, hop = 1024, 240
    frames = np.lib.stride_tricks.sliding_window_view(x, n)[::hop] * np.hanning(n)
    energy = (frames ** 2).mean(1)
    voiced = energy > np.percentile(energy, 60) * 0.3
    f0 = []
    for fr in frames[voiced]:
        ac = np.fft.irfft(np.abs(np.fft.rfft(fr, 2 * n)) ** 2)[:n]
        lo, hi = SR // 400, SR // 70  # 70-400 Hz
        k = lo + np.argmax(ac[lo:hi])
        if ac[k] > 0.35 * ac[0]: f0.append(SR / k)
    f0 = 12 * np.log2(np.array(f0) / 100) if f0 else np.array([0.0])
    spec = np.abs(np.fft.rfft(frames[voiced], axis=1)) + 1e-9
    freqs = np.fft.rfftfreq(n, 1 / SR)
    centroid = np.log(np.median((spec * freqs).sum(1) / spec.sum(1)))
    edges = np.geomspace(80, 8000, 23)
    bands = np.log([spec[:, (freqs >= a) & (freqs < b)].mean() for a, b in zip(edges, edges[1:])])
    env = np.convolve(np.sqrt(energy), np.ones(5) / 5, "same")
    peaks = ((env[1:-1] > env[:-2]) & (env[1:-1] > env[2:]) & (env[1:-1] > env.mean())).sum()
    return dict(f0=np.median(f0), spread=np.subtract(*np.percentile(f0, [75, 25])), centroid=centroid,
                bands=bands - bands.mean(), rate=peaks / (len(x) / SR))

def distance(a, b):
    return (abs(a["f0"] - b["f0"]) / 2 + abs(a["spread"] - b["spread"]) / 2 + abs(a["centroid"] - b["centroid"]) / 0.1
            + np.linalg.norm(a["bands"] - b["bands"]) / 2 + abs(a["rate"] - b["rate"]) / 1.5)

ap = argparse.ArgumentParser()
ap.add_argument("ref")
ap.add_argument("--text", default="In this town, everybody goes out partying. Except me. Every night, his light stays on.")
args = ap.parse_args()
ref = features(load(args.ref))
k = Kokoro(str(root / "tts-models/kokoro-v1.0.onnx"), str(root / "tts-models/voices-v1.0.bin"))
voices = [v for v in k.get_voices() if v[:2] in ("am", "bm")]
results = []
for v, speed in itertools.product(voices, (1.0, 1.1, 1.2)):
    base, _ = k.create(args.text, voice=v, speed=speed, lang="en-us")
    for semis in (0, 1, 2, 3, 4, 5):
        results.append((distance(ref, features(shift(base, semis))), v, speed, semis))
results.sort()
print(f"reference: F0 {100 * 2 ** (ref['f0'] / 12):.0f} Hz, pace {ref['rate']:.1f}/s")
for d, v, speed, semis in results[:8]:
    print(f"{d:6.2f}  --voice {v} --speed {speed} --pitch {semis}")
