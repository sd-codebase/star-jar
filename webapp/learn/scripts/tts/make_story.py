"""
Makes "Read to me" audio for whole stories, one clip per sentence, in Mary's voice.
It uses the same model and token as make_words.py. It runs only on this Mac.

Use:
  npm run make-story-audio -- ant-and-dove            make clips for one story
  npm run make-story-audio -- ant-and-dove --redo 2-3 make part 2, sentence 3 again (new take)

Output:
  public/audio/stories/<story id>/<part>-<sentence>.mp3   (both counted from 1)
  src/stories/narration.json   { "<story id>": [sentences in part 1, sentences in part 2, ...] }

How a story is split into sentences (must match sentencesOf() in src/stories/parts.tsx):
  split the text on spaces into words. A word ends a sentence if it ends with . ! or ?,
  maybe followed by a closing quote mark, and the next word does not start with a small letter.
"""

import argparse
import json
import re
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import make_words as mw  # noqa: E402

ROOT = mw.ROOT
AUDIO = ROOT / "public" / "audio" / "stories"
LIST = ROOT / "src" / "stories" / "narration.json"
RAW = mw.OUT / "stories"

VOICE = "Mary"
SPEED = 0.9  # a little slower than normal. The pitch stays the same.
TAKES = 4  # tries per sentence, with a new seed each time

DESCRIPTION = (
    "{name} speaks in a warm, gentle and expressive voice, like a mother reading a bedtime story to a small child, "
    "with a slow speed and moderate pitch. The recording is of very high quality, with the speaker's voice "
    "sounding clear and very close up, with no background noise."
)

# Between sentences the app adds its own pause, so cut long quiet bits at both ends.
TRIM = (
    "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,"
    "areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse"
)
LEVEL = "loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:d=0.02,apad=pad_dur=0.1"


def sentences_of(text: str) -> list[str]:
    words = text.split()
    out, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        nxt = words[i + 1] if i + 1 < len(words) else ""
        # "Help!" she cried. stays one sentence: the next word starts with a small letter.
        if re.search(r"[.!?][\"'”]?$", w) and not re.match(r"[\"'“]?[a-z]", nxt):
            out.append(" ".join(cur))
            cur = []
    if cur:
        out.append(" ".join(cur))
    return out


def story_parts(story_id: str) -> list[str]:
    src = mw.STORIES.read_text()
    m = re.search(r'id: "' + re.escape(story_id) + r'",(.*?)\n  \},\n', src, re.S)
    if not m:
        sys.exit(f"No story with id {story_id} in {mw.STORIES}")
    return [t.replace('\\"', '"') for t in re.findall(r'text: "((?:[^"\\]|\\.)*)"', m.group(1))]


def ok_length(text: str, secs: float) -> bool:
    """A sane length for this many letters. Very short means words were dropped. Very long means babble."""
    n = len(re.sub(r"[^A-Za-z]", "", text))
    return 0.045 * n <= secs <= 0.13 * n + 1.0


def say(v: "mw.Voice", text: str, seed: int, wav: Path) -> None:
    import soundfile as sf

    d = v.desc_tok(DESCRIPTION.format(name=VOICE), return_tensors="pt").to(v.device)
    v.torch.manual_seed(seed)
    p = v.tok(text, return_tensors="pt").to(v.device)
    audio = v.model.generate(
        input_ids=d.input_ids, attention_mask=d.attention_mask, prompt_input_ids=p.input_ids, prompt_attention_mask=p.attention_mask
    )
    sf.write(wav, audio.cpu().numpy().squeeze(), v.rate)


def make_sentence(v: "mw.Voice", text: str, key: str, first_seed: int, dst: Path) -> tuple[bool, float]:
    RAW.mkdir(parents=True, exist_ok=True)
    best: tuple[float, Path] | None = None
    for i in range(TAKES):
        wav, trimmed = RAW / f"{key}.{i}.wav", RAW / f"{key}.{i}.trim.wav"
        say(v, text, first_seed + i * 101, wav)
        mw.ffmpeg(wav, trimmed, TRIM, mp3=False)
        n = mw.length(trimmed)
        if ok_length(text, n):
            best = (n, trimmed)
            break
        if best is None:
            best = (n, trimmed)
    n, trimmed = best
    mw.ffmpeg(trimmed, dst, f"atempo={SPEED},{LEVEL}", mp3=True)
    return ok_length(text, n), mw.length(dst)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("story", help="story id, like ant-and-dove")
    ap.add_argument("--redo", default="", help="comma list like 2-3,4-1 (part-sentence) to make again")
    ap.add_argument("--cpu", action="store_true", help="do not use the Mac GPU")
    a = ap.parse_args()
    redo = {r.strip() for r in a.redo.split(",") if r.strip()}

    parts = [sentences_of(t) for t in story_parts(a.story)]
    folder = AUDIO / a.story
    folder.mkdir(parents=True, exist_ok=True)
    todo = [
        (pi, si, s)
        for pi, sents in enumerate(parts, 1)
        for si, s in enumerate(sents, 1)
        if f"{pi}-{si}" in redo or not (folder / f"{pi}-{si}.mp3").exists()
    ]
    print(f"{a.story}: {sum(len(p) for p in parts)} sentences. {len(todo)} to make.", flush=True)
    odd = []
    if todo:
        v = mw.Voice(a.cpu)
        start = time.time()
        for i, (pi, si, s) in enumerate(todo, 1):
            key = f"{a.story}-{pi}-{si}"
            ok, n = make_sentence(v, s, key, 11 + (1000 if f"{pi}-{si}" in redo else 0), folder / f"{pi}-{si}.mp3")
            if not ok:
                odd.append(f"{pi}-{si}")
            print(f"[{i}/{len(todo)}] {pi}-{si} {n:5.2f}s  {s}{'' if ok else '   <- check this one'}", flush=True)
        print(f"Made {len(todo)} clips in {time.time() - start:.0f}s.")

    data = json.loads(LIST.read_text()) if LIST.exists() else {}
    data[a.story] = [len(p) for p in parts]
    LIST.write_text(json.dumps(data, indent=2, sort_keys=True) + "\n")
    print(f"List: {LIST.relative_to(ROOT)}")
    if odd:
        print("These may sound wrong. Listen, then use --redo:", ",".join(odd))


if __name__ == "__main__":
    main()
