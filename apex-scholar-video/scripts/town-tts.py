"""Voice for an "In this town" story: one WAV per line plus a manifest of
durations that the Remotion composition reads to time every shot.

  .venv-tts/bin/python scripts/town-tts.py [--story s1] [--voice am_liam] [--speed 1.1] [--pitch 2]

Kokoro (Apache-2.0) runs locally; model files live in tts-models/ (gitignored).
Kokoro has no pitch control, so ffmpeg raises the pitch by --pitch semitones
afterwards and stretches the time back, keeping the length.
Lines come from src/town/<story>.json and land in public/town/<story>/; `say` is the spoken text (spelled for
pronunciation), `text` is the caption.
"""
import argparse, json, pathlib, re, subprocess
import soundfile as sf
from kokoro_onnx import Kokoro

# AP jargon the phonemizer gets wrong ("AP" -> "ap", "DBQs" -> "D-B-Q-S",
# "LEQ" -> "lek", "SAQ" -> "sack"), voiced from these phonemes instead.
# Check new words with: k.tokenizer.phonemize("word", "en-us")
LEXICON = {
    "AP": "ˈeɪpˈiː", "APUSH": "ˈeɪpˌʊʃ",
    "DBQ": "dˌiːbˌiːkjˈuː", "DBQs": "dˌiːbˌiːkjˈuːz",
    "FRQ": "ˌɛfˌɑːɹkjˈuː", "FRQs": "ˌɛfˌɑːɹkjˈuːz",
    "LEQ": "ˌɛlˌiːkjˈuː", "LEQs": "ˌɛlˌiːkjˈuːz",
    "SAQ": "ˌɛsˌeɪkjˈuː", "SAQs": "ˌɛsˌeɪkjˈuːz",
    "MCQ": "ˌɛmsˌiːkjˈuː", "MCQs": "ˌɛmsˌiːkjˈuːz",
    "SAT": "ˌɛsˌeɪtˈiː",
}
WORD = re.compile(r"\b(" + "|".join(sorted(LEXICON, key=len, reverse=True)) + r")\b")

def phonemes(k, text):
    """The line as phonemes: lexicon words spliced into the phonemizer's output."""
    text = re.sub(r"(\d+)\s*/\s*(\d+)", r"\1 out of \2", text)  # "6/7" -> "6 out of 7", not "slash"
    out = []
    for piece in WORD.split(text):
        if piece in LEXICON:
            out.append(LEXICON[piece])
        elif piece:
            # Keep the spaces around a lexicon word; the phonemizer strips its own edges.
            ph = k.tokenizer.phonemize(piece, "en-us")
            out.append((" " if piece[:1] == " " else "") + ph + (" " if piece[-1:] == " " else ""))
    return re.sub(r" {2,}", " ", "".join(out))

def voice(k, text, args):
    return k.create(phonemes(k, text), voice=args.voice, speed=args.speed, is_phonemes=True)

root = pathlib.Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser()
ap.add_argument("--story", default="s1")
ap.add_argument("--voice", default="am_liam")
ap.add_argument("--speed", type=float, default=1.1)
ap.add_argument("--pitch", type=float, default=2.0, help="semitones up")
args = ap.parse_args()

k = Kokoro(str(root / "tts-models/kokoro-v1.0.onnx"), str(root / "tts-models/voices-v1.0.bin"))
out = root / "public/town" / args.story
out.mkdir(parents=True, exist_ok=True)
lines = json.loads((root / "src/town" / f"{args.story}.json").read_text())
ratio = 2 ** (args.pitch / 12)
durations = {}
beats = {}
import numpy as np
for line in lines:
    if line.get("beats"):
        # A rhythmic line ("Huss! Huss! Huss!"): each beat voiced alone, then
        # spaced `gap` seconds apart (onset to onset) so shots can cut on them.
        parts = [voice(k, b, args) for b in line["beats"]]
        sr = parts[0][1]
        step = int(line.get("gap", 0.5) * sr)
        audio = np.zeros(step * (len(parts) - 1) + max(len(a) for a, _ in parts), dtype=np.float32)
        for j, (a, _) in enumerate(parts):
            a = np.trim_zeros(a, "f")
            audio[j * step: j * step + len(a)] += a
        beats[line["id"]] = [round(j * line.get("gap", 0.5), 3) for j in range(len(parts))]
    else:
        audio, sr = voice(k, line.get("say") or line["text"], args)
    dest = out / f"{line['id']}.wav"
    raw = out / f"{line['id']}.raw.wav"
    sf.write(raw, audio, sr)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw,
                    "-af", f"asetrate={sr * ratio:.0f},aresample={sr},atempo={1 / ratio:.5f}", dest], check=True)
    raw.unlink()
    info = sf.info(dest)
    durations[line["id"]] = round(info.frames / info.samplerate, 3)
    print(line["id"], durations[line["id"]], "s")
(out / "manifest.json").write_text(json.dumps(
    {"voice": args.voice, "speed": args.speed, "pitch": args.pitch, "durations": durations, "beats": beats}, indent=2))
print("total", round(sum(durations.values()), 1), "s")
