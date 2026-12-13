/** A grown-up lock: a 3-digit number plus a 1-digit number, like 347 + 6. */
export type Sum = { a: number; b: number };

/** A new random sum. It is never the same as the last one. */
export function makeSum(rand: () => number = Math.random, last?: Sum): Sum {
  for (;;) {
    const a = 100 + Math.floor(rand() * 900); // 100 to 999
    const b = 1 + Math.floor(rand() * 9); // 1 to 9
    if (!last || last.a !== a || last.b !== b) return { a, b };
  }
}

/** True only when the typed answer is the right whole number. */
export function isRightAnswer(sum: Sum, typed: string): boolean {
  const t = typed.trim();
  if (!/^\d+$/.test(t)) return false;
  return Number(t) === sum.a + sum.b;
}
