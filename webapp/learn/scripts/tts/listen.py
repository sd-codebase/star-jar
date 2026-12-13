"""
Builds scripts/tts/out/test/index.html: a page to listen to the test words.
One row per word, one column per voice. Speed buttons slow the clip down without
changing the pitch, so we can pick the best voice and the best speed.

Use: python3 scripts/tts/listen.py
"""

from pathlib import Path

TEST = Path(__file__).resolve().parent / "out" / "test"
voices = sorted(p.name for p in TEST.iterdir() if p.is_dir())
words = sorted({f.stem for v in voices for f in (TEST / v).glob("*.mp3")}, key=lambda w: w)

head = "".join(f"<th>{v}</th>" for v in voices)
rows = "".join(
    "<tr><td class=w>{w}</td>{cells}</tr>".format(
        w=w,
        cells="".join(
            f'<td><button onclick="play(\'{v}/{w}.mp3\', this)">▶</button></td>' if (TEST / v / f"{w}.mp3").exists() else "<td>–</td>"
            for v in voices
        ),
    )
    for w in words
)

html = f"""<!doctype html><meta charset=utf-8><title>Word voice test</title>
<style>
body{{font:18px system-ui;background:#fff8e7;color:#3a2e39;padding:20px}}
table{{border-collapse:collapse;background:#fff;border-radius:12px}}
td,th{{padding:8px 14px;border-bottom:1px solid #f1e3c6;text-align:center}}
.w{{font-weight:800;text-align:left}}
button{{font-size:18px;border:0;border-radius:10px;padding:6px 14px;background:#e0f2fe;cursor:pointer}}
button.on{{background:#fde047}}
.speed button{{background:#ede9fe}} .speed button.sel{{background:#7c3aed;color:#fff}}
</style>
<h1>Pick a voice</h1>
<p>Tap ▶ to hear a word. Try each voice. Then try a slower speed.</p>
<p class=speed>Speed:
 <button onclick="setRate(1,this)" class=sel>1.0 normal</button>
 <button onclick="setRate(0.85,this)">0.85</button>
 <button onclick="setRate(0.7,this)">0.7</button>
 <button onclick="setRate(0.6,this)">0.6</button></p>
<table><tr><th>Word</th>{head}</tr>{rows}</table>
<script>
let rate=1, a=new Audio();
function setRate(r,b){{rate=r;document.querySelectorAll('.speed button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel')}}
function play(src,b){{a.pause();a=new Audio(src);a.preservesPitch=true;a.playbackRate=rate;
 document.querySelectorAll('button.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 a.onended=()=>b.classList.remove('on');a.play()}}
</script>"""

(TEST / "index.html").write_text(html)
print("Wrote", TEST / "index.html", f"({len(voices)} voices, {len(words)} words)")
