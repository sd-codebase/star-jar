/** "a cat", "an onion", "a unicorn". Pass capital for the start of a sentence. */
export function aThing(word: string, capital = false): string {
  const a = /^[aeiou]/i.test(word) && !/^uni/i.test(word) ? "an" : "a";
  return `${capital ? a.replace("a", "A") : a} ${word}`;
}
