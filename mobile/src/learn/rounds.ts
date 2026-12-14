import { useRef, useState } from "react";

/** A few short questions in a row: counts rounds and mistakes, calls onDone after the last one. */
export function useRounds(total: number, onDone: (r: { mistakes: number }) => void) {
  const [round, setRound] = useState(0);
  const mistakes = useRef(0);
  return {
    round,
    total,
    miss: () => {
      mistakes.current += 1;
    },
    /** Call after a right answer. Waits a moment so the child sees it. */
    next: (delay = 700) =>
      new Promise<void>((done) => {
        setTimeout(() => {
          if (round + 1 >= total) onDone({ mistakes: mistakes.current });
          else setRound(round + 1);
          done();
        }, delay);
      }),
  };
}
