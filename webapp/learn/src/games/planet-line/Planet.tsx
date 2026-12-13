import { PLANETS } from "../../data/orders";

const byName = Object.fromEntries(PLANETS.map((p) => [p.name, p]));

/** A planet drawn as a circle. Saturn has a ring. Earth and Jupiter have bands. */
export function Planet({ name, small }: { name: string; small?: boolean }) {
  const p = byName[name];
  const r = 34 * p.size + 8;
  return (
    <svg viewBox="0 0 100 100" className={small ? "pl-small" : "pl-svg"} aria-hidden="true">
      {p.ring && <ellipse cx="50" cy="50" rx={r + 14} ry={r / 3.2} fill="none" stroke="#a16207" strokeWidth="5" />}
      <circle cx="50" cy="50" r={r} fill={p.color} stroke="#3b2f4a33" strokeWidth="2" />
      {p.band && name === "Earth" && <path d={`M${50 - r * 0.5} ${50 - r * 0.3} q${r * 0.4} ${-r * 0.4} ${r * 0.7} 0 q${-r * 0.1} ${r * 0.5} ${-r * 0.5} ${r * 0.6} z`} fill={p.band} />}
      {p.band && name === "Jupiter" && (
        <>
          <rect x={50 - r} y={50 - r * 0.35} width={r * 2} height={r * 0.18} fill={p.band} opacity="0.6" />
          <rect x={50 - r} y={50 + r * 0.2} width={r * 2} height={r * 0.18} fill={p.band} opacity="0.6" />
        </>
      )}
      {p.ring && <path d={`M${50 - r - 14} 50 A ${r + 14} ${r / 3.2} 0 0 0 ${50 + r + 14} 50`} fill="none" stroke="#a16207" strokeWidth="5" />}
    </svg>
  );
}
