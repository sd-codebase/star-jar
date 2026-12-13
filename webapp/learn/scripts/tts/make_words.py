"""
Makes one sound clip per story word with Indic Parler-TTS (AI4Bharat). Free and open source.
It runs only on this Mac. The app never calls it. The app plays the finished mp3 files.

Setup (once):
  - The Python env lives in ~/.cache/kids-game-tts/venv (outside the project).
  - The model is "gated": you need a free Hugging Face account and must click Agree on
    https://huggingface.co/ai4bharat/indic-parler-tts . The read token is in
    ~/.config/kids-game/hf.env as one line: HF_TOKEN=hf_...
    This script reads that file. It never prints the token.
  - ffmpeg (brew install ffmpeg).

Use:
  npm run make-word-audio
      Makes a clip for every story word that has none yet.
      -> public/audio/words/<word>.mp3 and src/stories/word-audio.json (the list of clips)
  ... make_words.py --redo bread,little     make these words again (new take)
  ... make_words.py --test                  10 test words in 4 voices -> scripts/tts/out/test/

Chosen on 13 Dec 2026 by the user: voice Mary, speed 0.85.
"""

import argparse
import json
import os
import re
import subprocess
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
OUT = HERE / "out"
STORIES = ROOT / "src" / "stories" / "data.ts"
CLIPS = ROOT / "public" / "audio" / "words"
LIST = ROOT / "src" / "stories" / "word-audio.json"

VOICE = "Mary"
SPEED = 0.85  # slowed by ffmpeg. The pitch stays the same.

# A good single word is about this long (seconds, after trimming, before slowing).
MIN_LEN, MAX_LEN = 0.22, 1.25
TAKES = 4  # tries per word, with a new seed each time

TEST_WORDS = ["the", "thirsty", "water", "crow", "three", "little", "bread", "please", "very", "asleep"]
TEST_VOICES = ["Mary", "Thoma", "Swapna", "Jatin"]

DESCRIPTION = (
    "{name}'s voice is clear and friendly, with a slightly slow speed and moderate pitch. "
    "The recording is of very high quality, with the speaker's voice sounding clear and very close up, "
    "with no background noise."
)

# ffmpeg: cut quiet start and end, same loudness for every word, tiny fade, small mp3.
TRIM = (
    "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,"
    "areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse"
)
LEVEL = "loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:d=0.01,apad=pad_dur=0.05"


def load_token() -> None:
    """Puts HF_TOKEN into the environment from ~/.config/kids-game/hf.env. Never prints it."""
    if os.environ.get("HF_TOKEN"):
        return
    f = Path.home() / ".config" / "kids-game" / "hf.env"
    if not f.exists():
        sys.exit(f"No token file. Make {f} with one line: HF_TOKEN=hf_...")
    for line in f.read_text().splitlines():
        m = re.match(r"\s*HF_TOKEN\s*=\s*(\S+)", line)
        if m:
            os.environ["HF_TOKEN"] = m.group(1).strip("'\"")
            return
    sys.exit(f"{f} has no HF_TOKEN line.")


def clean_word(w: str) -> str:
    """Same rule as cleanWord() in src/shared/speak.ts, then lower case."""
    w = re.sub(r"[^\w'-]|_", "", w)
    return w.strip("'-").lower()


def story_words() -> list[str]:
    """Every different word in src/stories/data.ts (titles and story text), in the order they first show up."""
    src = STORIES.read_text()
    seen: dict[str, None] = {}
    for m in re.finditer(r'(?:text|title): "((?:[^"\\]|\\.)*)"', src):
        for w in m.group(1).replace('\\"', '"').split():
            c = clean_word(w)
            if c:
                seen[c] = None
    return list(seen)


def length(path: Path) -> float:
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)], capture_output=True, text=True)
    return float(r.stdout.strip() or 0)


def ffmpeg(src: Path, dst: Path, filters: str, mp3: bool) -> None:
    codec = ["-c:a", "libmp3lame", "-b:a", "48k"] if mp3 else []
    subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", str(src), "-af", filters, "-ar", "24000", "-ac", "1", *codec, str(dst)], check=True)


class Voice:
    def __init__(self, cpu: bool):
        load_token()
        import torch
        from parler_tts import ParlerTTSForConditionalGeneration
        from transformers import AutoTokenizer

        self.torch = torch
        self.device = "mps" if torch.backends.mps.is_available() and not cpu else "cpu"
        print(f"Loading the model on {self.device}...", flush=True)
        self.model = ParlerTTSForConditionalGeneration.from_pretrained("ai4bharat/indic-parler-tts").to(self.device)
        self.tok = AutoTokenizer.from_pretrained("ai4bharat/indic-parler-tts")
        self.desc_tok = AutoTokenizer.from_pretrained(self.model.config.text_encoder._name_or_path)
        self.rate = self.model.config.sampling_rate

    def say(self, word: str, name: str, seed: int, wav: Path) -> None:
        import soundfile as sf

        d = self.desc_tok(DESCRIPTION.format(name=name), return_tensors="pt").to(self.device)
        self.torch.manual_seed(seed)
        # A full stop helps the model say one word as a whole, finished word.
        p = self.tok(f"{word.capitalize()}.", return_tensors="pt").to(self.device)
        audio = self.model.generate(
            input_ids=d.input_ids, attention_mask=d.attention_mask, prompt_input_ids=p.input_ids, prompt_attention_mask=p.attention_mask
        )
        sf.write(wav, audio.cpu().numpy().squeeze(), self.rate)


def make_word(v: Voice, word: str, first_seed: int) -> tuple[bool, float]:
    """Tries up to TAKES seeds. Keeps the first take with a normal length. Returns (ok, length)."""
    raw = OUT / "words"
    raw.mkdir(parents=True, exist_ok=True)
    best: tuple[float, Path] | None = None
    mid = (MIN_LEN + MAX_LEN) / 2
    for i in range(TAKES):
        wav, trimmed = raw / f"{word}.{i}.wav", raw / f"{word}.{i}.trim.wav"
        v.say(word, VOICE, first_seed + i * 101, wav)
        ffmpeg(wav, trimmed, TRIM, mp3=False)
        n = length(trimmed)
        if best is None or abs(n - mid) < abs(best[0] - mid):
            best = (n, trimmed)
        if MIN_LEN <= n <= MAX_LEN:
            break
    n, trimmed = best
    ffmpeg(trimmed, CLIPS / f"{word}.mp3", f"atempo={SPEED},{LEVEL}", mp3=True)
    return MIN_LEN <= n <= MAX_LEN, n


def write_list() -> list[str]:
    have = sorted(p.stem for p in CLIPS.glob("*.mp3"))
    LIST.write_text(json.dumps(have, indent=0) + "\n")
    return have


def run_all(cpu: bool, redo: list[str]) -> None:
    CLIPS.mkdir(parents=True, exist_ok=True)
    words = story_words()
    todo = [w for w in words if w in redo or not (CLIPS / f"{w}.mp3").exists()]
    print(f"{len(words)} story words. {len(todo)} to make.", flush=True)
    odd: list[str] = []
    if todo:
        v = Voice(cpu)
        start = time.time()
        for i, w in enumerate(todo, 1):
            # A new take for --redo words. The same seed each run for the rest.
            ok, n = make_word(v, w, 7 + (1000 if w in redo else 0))
            if not ok:
                odd.append(w)
            print(f"[{i}/{len(todo)}] {w:12} {n:4.2f}s{'' if ok else '  <- check this one'}", flush=True)
        print(f"Made {len(todo)} clips in {time.time() - start:.0f}s.")
    have = write_list()
    print(f"{len(have)} clips in {CLIPS.relative_to(ROOT)}. List: {LIST.relative_to(ROOT)}")
    if odd:
        print("These may sound wrong. Listen, then use --redo:", ",".join(odd))


def run_test(cpu: bool) -> None:
    import soundfile  # noqa: F401  (fail early if missing)

    v = Voice(cpu)
    for name in TEST_VOICES:
        folder = OUT / "test" / name
        folder.mkdir(parents=True, exist_ok=True)
        for w in TEST_WORDS:
            v.say(w, name, 7, folder / f"{w}.wav")
            print(f"{name:7} {w}", flush=True)
    print("Done.", OUT / "test")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--test", action="store_true", help="10 test words in 4 voices")
    ap.add_argument("--redo", default="", help="comma list of words to make again")
    ap.add_argument("--cpu", action="store_true", help="do not use the Mac GPU")
    a = ap.parse_args()
    if a.test:
        run_test(a.cpu)
    else:
        run_all(a.cpu, [clean_word(w) for w in a.redo.split(",") if w.strip()])


if __name__ == "__main__":
    main()
