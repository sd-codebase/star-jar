/** Plain text rules, shared with the phone app. No web code here. */

/**
 * Which sentence each word of a text is in, counted from 0.
 * Same rule as sentences_of() in scripts/tts/make_story.py:
 * a word ends a sentence if it ends with . ! or ? (maybe then a closing quote),
 * and the next word does not start with a small letter. So "Help!" she cried. stays one sentence.
 */
export function sentenceOfWords(text: string): number[] {
  const words = text.split(/\s+/).filter(Boolean);
  let s = 0;
  return words.map((w, i) => {
    const mine = s;
    const next = words[i + 1] ?? "";
    if (/[.!?]["'”]?$/.test(w) && !/^["'“]?[a-z]/.test(next)) s++;
    return mine;
  });
}

/** The sentences of a text. */
export function sentencesOf(text: string): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const of = sentenceOfWords(text);
  const out: string[][] = [];
  words.forEach((w, i) => (out[of[i]] ??= []).push(w));
  return out.map((s) => s.join(" "));
}
