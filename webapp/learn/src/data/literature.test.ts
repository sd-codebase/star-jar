import { describe, expect, it } from "vitest";
import { PICS } from "./pics";
import { PIC_SVGS } from "../art/pics";
import { hasPic } from "../art/Pic";
import { ALPHABET, LETTER_WORDS, LOOK_ALIKES } from "./alphabet";
import { ANIMAL_SOUNDS } from "./animal-sounds";
import { SIGHT_WORDS, SIGHT_WORD_PICS, SIGHT_WORD_SETS } from "./sight-words";
import { SENTENCES } from "./sentences";

// The full list printed on page 1 of "Sight Words.pdf".
const PDF_SIGHT_WORDS = `a about all am an and are as at away be been big black blue brown but by call can come could day
did do down each find first for from funny get go green had has have he help her here him his how I if in into is it its
jump like little long look made make many may me more my no not now number of on one or orange other out part people pink
play purple red run said see she so some than that the their them then there these they this three time to too two up use
was water way we were what when where which white who will with word would write yellow you your`.split(/\s+/);

// Emojis newer than Emoji 13 (2020). Older phones show a box for these.
const TOO_NEW = ["🪼", "🩻", "🪿", "🫏", "🪹", "🛝", "🩷", "🫎", "🪽", "🫐", "🫛", "🪷"];

describe("pictures", () => {
  it("every picture has an emoji or a drawn SVG", () => {
    for (const [id, p] of Object.entries(PICS)) {
      expect(!!p.emoji || id in PIC_SVGS, `${id} has no picture`).toBe(true);
    }
  });
  it("every drawn SVG is in the picture list", () => {
    for (const id of Object.keys(PIC_SVGS)) expect(PICS[id], id).toBeDefined();
  });
  it("uses no emoji that is too new", () => {
    for (const [id, p] of Object.entries(PICS)) {
      for (const bad of TOO_NEW) expect(p.emoji?.includes(bad), `${id} uses ${bad}`).toBeFalsy();
    }
  });
});

describe("alphabet", () => {
  it("has all 26 letters", () => {
    expect(ALPHABET.join("")).toBe("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  });
  it("every word starts with its letter and has a picture", () => {
    for (const [letter, words] of Object.entries(LETTER_WORDS)) {
      expect(words.length, letter).toBeGreaterThan(0);
      for (const w of words) {
        expect(hasPic(w), `${w} has no picture`).toBe(true);
        expect(PICS[w].label[0].toUpperCase(), w).toBe(letter);
      }
    }
  });
  it("no word is in two letters", () => {
    const all = Object.values(LETTER_WORDS).flat();
    expect(new Set(all).size).toBe(all.length);
  });
  it("look-alike letters are small letters and never the letter itself", () => {
    for (const [l, list] of Object.entries(LOOK_ALIKES)) {
      expect(list).not.toContain(l);
      for (const x of list) expect(x).toMatch(/^[a-z]$/);
    }
  });
});

describe("animal sounds", () => {
  it("every animal has a picture and a sound", () => {
    for (const a of ANIMAL_SOUNDS) {
      expect(hasPic(a.pic), a.pic).toBe(true);
      expect(a.sound.length).toBeGreaterThan(0);
    }
  });
  it("has 24 animals, each once", () => {
    expect(new Set(ANIMAL_SOUNDS.map((a) => a.pic)).size).toBe(24);
  });
});

describe("sight words", () => {
  it("has every word from the PDF, each once", () => {
    expect([...SIGHT_WORDS].sort()).toEqual([...new Set(PDF_SIGHT_WORDS)].sort());
  });
  it("has 4 sets", () => {
    expect(SIGHT_WORD_SETS).toHaveLength(4);
  });
  it("every picture word has a picture", () => {
    for (const [w, pic] of Object.entries(SIGHT_WORD_PICS)) {
      expect(SIGHT_WORDS, w).toContain(w);
      expect(hasPic(pic), pic).toBe(true);
    }
  });
});

describe("sentences", () => {
  it("has one sentence per letter, starting with that letter", () => {
    expect(SENTENCES.map((s) => s.letter).join("")).toBe(ALPHABET.join(""));
    for (const s of SENTENCES) {
      expect(s.text[0]).toBe(s.letter);
      expect(hasPic(s.pic), s.pic).toBe(true);
    }
  });
  it("sentences are short", () => {
    for (const s of SENTENCES) expect(s.text.split(" ").length, s.text).toBeLessThanOrEqual(8);
  });
});
