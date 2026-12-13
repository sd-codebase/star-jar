import { Pic } from "../../art/Pic";
import type { Place } from "./generator";

/** A table or a box, with an animal in the right place. Drawn in a 200 x 170 box. */
export function Scene({ place, animal }: { place: Place; animal: string }) {
  const thing = (x: number, y: number) => (
    <g transform={`translate(${x} ${y})`}>
      <Pic id={animal} size={44} inSvg />
    </g>
  );
  const ground = <rect x="0" y="160" width="200" height="10" fill="#d9c7a3" rx="4" />;
  if (place === "in" || place === "behind" || place === "in front of") {
    const open = place === "in";
    const box = (
      <g>
        {open && (
          <>
            <polygon points="62,106 50,88 80,106" fill="#c08a52" />
            <polygon points="138,106 150,88 120,106" fill="#c08a52" />
          </>
        )}
        {!open && <rect x="62" y="100" width="76" height="8" fill="#b07a42" rx="2" />}
        <rect x="64" y="106" width="72" height="54" fill="#d4a373" stroke="#8b5a2b" strokeWidth="2" />
        <line x1="64" y1="122" x2="136" y2="122" stroke="#8b5a2b" strokeWidth="1.5" opacity="0.5" />
      </g>
    );
    return (
      <svg viewBox="0 0 200 170" className="wi-scene" aria-hidden="true">
        {ground}
        {place === "in" && thing(78, 80)}
        {place === "behind" && thing(104, 66)}
        {box}
        {place === "in front of" && thing(76, 120)}
      </svg>
    );
  }
  const table = (
    <g>
      <rect x="44" y="94" width="112" height="9" fill="#a16207" rx="3" />
      <rect x="52" y="103" width="7" height="57" fill="#854d0e" />
      <rect x="141" y="103" width="7" height="57" fill="#854d0e" />
    </g>
  );
  const pos: Record<string, [number, number]> = { on: [78, 52], under: [78, 116], "next to": [152, 116], above: [78, 0] };
  const [x, y] = pos[place];
  return (
    <svg viewBox="0 0 200 170" className="wi-scene" aria-hidden="true">
      {ground}
      {table}
      {thing(x, y)}
    </svg>
  );
}
