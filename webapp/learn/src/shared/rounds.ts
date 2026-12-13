import { useCallback, useRef, useState } from "react";
import { wait } from "./ui";

/**
 * Many games are a few short questions in a row.
 * This hook counts rounds and mistakes. It calls onDone after the last round.
 */
export function useRounds(total: number, onDone: (r: { mistakes: number }) => void) {
  const [round, setRound] = useState(0);
  const roundRef = useRef(0);
  const mistakes = useRef(0);
  const finished = useRef(false);

  const miss = useCallback(() => {
    mistakes.current += 1;
  }, []);

  /** Call after a right answer. Waits a moment so the child sees it. */
  const next = useCallback(
    async (delay = 700) => {
      await wait(delay);
      const n = roundRef.current + 1;
      if (n >= total) {
        if (!finished.current) {
          finished.current = true;
          onDone({ mistakes: mistakes.current });
        }
        return;
      }
      roundRef.current = n;
      setRound(n);
    },
    [total, onDone],
  );

  return { round, total, miss, next };
}
