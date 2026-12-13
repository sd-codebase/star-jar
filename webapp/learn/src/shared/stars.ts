/** Kind scoring. A few slips still get 2 stars. Finishing always gets at least 1. */
export function starsFor(mistakes: number): 1 | 2 | 3 {
  if (mistakes <= 0) return 3;
  if (mistakes <= 2) return 2;
  return 1;
}
