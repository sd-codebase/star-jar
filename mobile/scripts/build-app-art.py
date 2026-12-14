"""Builds src/art/app-art.json: drawings the app uses in place of emojis.

  python3 scripts/build-app-art.py   (run after build-learn-art.mjs)
"""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, "app-art-drawings.py")).read())

pics = open(os.path.join(HERE, "../../webapp/learn/src/data/pics.ts")).read()
have = json.load(open(os.path.join(HERE, "../src/learn/generated/pics.json")))
emoji = {}
for key, char in re.findall(r'^\s*"?([\w-]+)"?: \{[^}]*emoji: "([^"]+)"', pics, re.M):
    if "svg" in have.get(key, {}):
        emoji.setdefault(char.replace("️", ""), key)

# App emojis whose picture has another name, or was drawn for the app.
EXTRA = {
    "🐵": "monkey", "🐥": "chick", "🐲": "dragon", "🐇": "rabbit", "🎉": "party", "🏁": "flag", "🏅": "medal",
    "👋": "wave", "👨‍👩‍👧": "family", "🎬": "clapper", "🔐": "lock-key", "🧑": "people", "💾": "backup", "🔕": "bell-off",
    "🙈": "hide-eyes", "✨": "sparkles", "💫": "sparkles", "💖": "love", "💙": "heart", "🥳": "party-face",
    "📜": "scroll", "💬": "chat", "🍱": "lunchbox", "🍛": "curry", "🛠": "tools", "😇": "angel", "📝": "memo",
    "📵": "no-phone", "🙉": "not-listening", "😤": "huffy", "🗣": "yelling", "🎡": "ferris-wheel", "🍿": "popcorn",
    "🎢": "coaster", "🔢": "number", "🔤": "word", "🫙": "jar",
}
emoji.update(EXTRA)
ids = set(emoji.values()) | set(I)
drawn = {k: svg(k, 100, k) for k in I if k in ids}
json.dump({"emoji": emoji, "drawn": drawn}, open(os.path.join(HERE, "../src/art/app-art.json"), "w"), ensure_ascii=False)
missing = sorted(v for v in set(emoji.values()) if v not in drawn and "svg" not in have.get(v, {}))
print(len(emoji), "emojis,", len(drawn), "drawn; without a picture:", missing)
