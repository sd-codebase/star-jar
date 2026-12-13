/** Number words, like the flash cards in "Numbers 1-100.pdf". */
const ONES = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

/** 0 to 100 as words. 43 is "Forty Three". */
export function numberWord(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 100) throw new Error(`No word for ${n}`);
  if (n === 100) return "One Hundred";
  if (n < 20) return ONES[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o === 0 ? TENS[t] : `${TENS[t]} ${ONES[o]}`;
}

/** Numbers a child mixes up with n: swapped digits, 6 and 9, one more or less. */
export function nearNumbers(n: number, max = 100): number[] {
  const out = new Set<number>();
  const s = String(n);
  if (s.length === 2 && s[1] !== "0") out.add(Number(s[1] + s[0]));
  if (s.includes("6")) out.add(Number(s.replace(/6/g, "9")));
  if (s.includes("9")) out.add(Number(s.replace(/9/g, "6")));
  for (const d of [1, -1, 10, -10, 2, -2]) out.add(n + d);
  return [...out].filter((k) => k !== n && k >= 0 && k <= max);
}
