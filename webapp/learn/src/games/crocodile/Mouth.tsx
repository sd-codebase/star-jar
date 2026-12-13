import type { Sign } from "./generator";

/**
 * The sign drawn as a crocodile mouth. The mouth opens towards the bigger number.
 * "<" opens to the right. ">" opens to the left. "=" is a closed mouth: two green bars.
 */
export function Mouth({ sign, size }: { sign: Sign; size: string }) {
  if (sign === "=") {
    return (
      <svg viewBox="0 0 100 100" style={{ width: size, height: size }} aria-hidden="true">
        <rect x="14" y="30" width="72" height="14" rx="7" fill="#16a34a" />
        <rect x="14" y="58" width="72" height="14" rx="7" fill="#16a34a" />
      </svg>
    );
  }
  // Drawn as ">" (open to the left). "<" is the same drawing flipped.
  return (
    <svg viewBox="0 0 100 100" style={{ width: size, height: size, transform: sign === "<" ? "scaleX(-1)" : undefined }} aria-hidden="true">
      <path d="M14 14 L84 50 L14 86" fill="none" stroke="#16a34a" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      {/* Teeth */}
      <path d="M26 26 l6 9 l4 -6 M42 34 l6 9 l4 -6 M58 42 l5 6" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      <path d="M26 74 l6 -9 l4 6 M42 66 l6 -9 l4 6 M58 58 l5 -6" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      {/* Eye */}
      <circle cx="70" cy="34" r="7" fill="#fff" stroke="#14532d" strokeWidth="2" />
      <circle cx="71" cy="34" r="3" fill="#14532d" />
    </svg>
  );
}
