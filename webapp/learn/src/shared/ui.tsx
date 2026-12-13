import { motion } from "motion/react";
import { useCallback, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { sounds } from "./sounds";

/** A big round-cornered button. At least 64px tall for small fingers. */
export function BigButton({ className = "", children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button className={`big-btn ${className}`} {...rest}>
      {children}
    </button>
  );
}

/**
 * A choice the child can tap. It wobbles when wrong and pops when right.
 * Use with useChoice().
 */
export function ChoiceButton({
  state,
  onClick,
  children,
  className = "",
  label,
}: {
  state: "idle" | "right" | "wrong";
  onClick: () => void;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      className={`choice ${state} ${className}`}
      onClick={onClick}
      animate={
        state === "wrong"
          ? { x: [0, -10, 10, -6, 6, 0] }
          : state === "right"
            ? { scale: [1, 1.15, 1] }
            : { x: 0, scale: 1 }
      }
      transition={{ duration: 0.4 }}
      whileTap={{ scale: 0.94 }}
    >
      {children}
    </motion.button>
  );
}

/**
 * Tracks right and wrong taps for a set of choices.
 * wrong taps add a mistake and wobble for a moment.
 */
export function useChoice<K extends string | number>() {
  const [wrong, setWrong] = useState<K | null>(null);
  const [right, setRight] = useState<K | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const stateOf = useCallback((k: K): "idle" | "right" | "wrong" => (right === k ? "right" : wrong === k ? "wrong" : "idle"), [right, wrong]);

  const markWrong = useCallback((k: K) => {
    sounds.oops();
    setWrong(k);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setWrong(null), 500);
  }, []);

  const markRight = useCallback((k: K) => {
    sounds.good();
    setRight(k);
  }, []);

  const reset = useCallback(() => {
    setWrong(null);
    setRight(null);
  }, []);

  return { stateOf, markWrong, markRight, reset, locked: right !== null };
}

/** Small dots that show how many rounds are done. */
export function RoundDots({ total, done }: { total: number; done: number }) {
  return (
    <div className="round-dots" aria-label={`${done} of ${total} done`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < done ? "on" : ""} />
      ))}
    </div>
  );
}

export function wait(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}
