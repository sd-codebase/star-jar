import type { FC } from "react";
import { Eye, INK, Smile, ol } from "../../art/parts";

// Original pictures for the body parts game. Drawn inside x 24..76 so the
// label spots around the edge never cover them.

export type BodyPart = {
  word: string;
  /** The point on the body the line goes to. */
  at: [number, number];
  /** Where the label circle sits (outside the picture). */
  spot: [number, number];
};

export type BodyPicture = { id: string; name: string; parts: BodyPart[]; Svg: FC };

const L1: [number, number] = [11, 12], L2: [number, number] = [11, 37], L3: [number, number] = [11, 62], L4: [number, number] = [11, 87];
const R1: [number, number] = [89, 12], R2: [number, number] = [89, 37], R3: [number, number] = [89, 62], R4: [number, number] = [89, 87];
const TOP: [number, number] = [50, 10];

const SKIN = "#f5c99b";

export const BODY_PICTURES: BodyPicture[] = [
  {
    id: "child",
    name: "child",
    parts: [
      { word: "hair", at: [44, 16], spot: L1 },
      { word: "eye", at: [45, 30], spot: L2 },
      { word: "nose", at: [50, 34], spot: R1 },
      { word: "ear", at: [64, 31], spot: R2 },
      { word: "arm", at: [67, 56], spot: R3 },
      { word: "hand", at: [27, 66], spot: L3 },
      { word: "leg", at: [46, 80], spot: L4 },
      { word: "foot", at: [57, 92], spot: R4 },
    ],
    Svg: () => (
      <>
        <rect x="43" y="70" width="6" height="21" fill="#3b82f6" {...ol} strokeWidth={1.4} />
        <rect x="51" y="70" width="6" height="21" fill="#3b82f6" {...ol} strokeWidth={1.4} />
        <ellipse cx="44" cy="92" rx="6" ry="3.5" fill="#7c2d12" {...ol} strokeWidth={1.4} />
        <ellipse cx="57" cy="92" rx="6" ry="3.5" fill="#7c2d12" {...ol} strokeWidth={1.4} />
        <path d="M38 48L27 64M62 48L73 64" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <path d="M38 48L27 64M62 48L73 64" stroke={SKIN} strokeWidth="4.4" strokeLinecap="round" />
        <circle cx="27" cy="66" r="4.5" fill={SKIN} {...ol} strokeWidth={1.4} />
        <circle cx="73" cy="66" r="4.5" fill={SKIN} {...ol} strokeWidth={1.4} />
        <path d="M37 47Q50 42 63 47L65 74H35Z" fill="#ef4444" {...ol} strokeWidth={1.4} />
        <circle cx="36" cy="31" r="3.5" fill={SKIN} {...ol} strokeWidth={1.4} />
        <circle cx="64" cy="31" r="3.5" fill={SKIN} {...ol} strokeWidth={1.4} />
        <circle cx="50" cy="30" r="14" fill={SKIN} {...ol} strokeWidth={1.4} />
        <path d="M36 27Q37 12 50 13Q63 12 64 27Q57 19 50 21Q42 19 36 27Z" fill="#713f12" {...ol} strokeWidth={1.4} />
        <Eye x={45} y={30} r={2.2} />
        <Eye x={55} y={30} r={2.2} />
        <path d="M50 32q-2 3 0 3.5" fill="none" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
        <Smile x={50} y={38} w={6} />
      </>
    ),
  },
  {
    // A big face, for the face words on the Posters "My Body" page (forehead, eyebrow, cheek, chin).
    id: "face",
    name: "face",
    parts: [
      { word: "forehead", at: [50, 36], spot: TOP },
      { word: "eyebrow", at: [41, 42], spot: L1 },
      { word: "eye", at: [41, 48], spot: L2 },
      { word: "cheek", at: [36, 59], spot: L3 },
      { word: "chin", at: [50, 77], spot: L4 },
      { word: "nose", at: [50, 55], spot: R1 },
      { word: "ear", at: [76, 52], spot: R2 },
      { word: "mouth", at: [55, 66], spot: R3 },
    ],
    Svg: () => (
      <>
        <ellipse cx="24.5" cy="52" rx="4" ry="6" fill={SKIN} {...ol} strokeWidth={1.4} />
        <ellipse cx="75.5" cy="52" rx="4" ry="6" fill={SKIN} {...ol} strokeWidth={1.4} />
        <ellipse cx="50" cy="52" rx="25" ry="28" fill={SKIN} {...ol} strokeWidth={1.4} />
        <path d="M25 46Q24 22 50 22Q76 22 75 46Q70 32 50 31Q31 32 25 46Z" fill="#713f12" {...ol} strokeWidth={1.4} />
        <path d="M36 42Q41 39 46 42M54 42Q59 39 64 42" fill="none" stroke="#713f12" strokeWidth="2.2" strokeLinecap="round" />
        <Eye x={41} y={48} r={2.8} />
        <Eye x={59} y={48} r={2.8} />
        <path d="M50 50q-3 6 0 7" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="36" cy="59" r="4" fill="#f9a8d4" opacity="0.7" />
        <circle cx="64" cy="59" r="4" fill="#f9a8d4" opacity="0.7" />
        <path d="M43 65Q50 71 57 65" fill="#ef4444" {...ol} strokeWidth={1.4} />
      </>
    ),
  },
  {
    id: "dog",
    name: "dog",
    parts: [
      { word: "tail", at: [27, 44], spot: L1 },
      { word: "ear", at: [56, 44], spot: TOP },
      { word: "eye", at: [63, 41], spot: R1 },
      { word: "nose", at: [74, 45], spot: R2 },
      { word: "body", at: [42, 58], spot: L3 },
      { word: "leg", at: [40, 74], spot: L4 },
      { word: "paw", at: [55, 81], spot: R4 },
    ],
    Svg: () => (
      <>
        <path d="M30 56Q22 46 25 37Q29 47 33 51Z" fill="#c08a4a" {...ol} strokeWidth={1.4} />
        {[31, 39, 47, 53].map((x) => (
          <g key={x}>
            <rect x={x} y="64" width="5" height="16" fill="#d6a46b" {...ol} strokeWidth={1.4} />
            <ellipse cx={x + 2.5} cy="81" rx="4" ry="2.5" fill="#f5deb3" {...ol} strokeWidth={1.4} />
          </g>
        ))}
        <ellipse cx="44" cy="60" rx="16" ry="10" fill="#d6a46b" {...ol} strokeWidth={1.4} />
        <circle cx="62" cy="44" r="10" fill="#d6a46b" {...ol} strokeWidth={1.4} />
        <ellipse cx="70" cy="47" rx="5.5" ry="4" fill="#f5deb3" {...ol} strokeWidth={1.4} />
        <circle cx="74.5" cy="45.5" r="2" fill={INK} />
        <path d="M55 37Q50 47 55 52Q59 45 58 37Z" fill="#a16207" {...ol} strokeWidth={1.4} />
        <Eye x={63} y={41} r={2} />
      </>
    ),
  },
  {
    id: "fish",
    name: "fish",
    parts: [
      { word: "eye", at: [34, 48], spot: L2 },
      { word: "mouth", at: [27, 56], spot: L3 },
      { word: "fin", at: [47, 33], spot: TOP },
      { word: "tail", at: [72, 52], spot: R3 },
      { word: "scales", at: [54, 50], spot: R1 },
      { word: "body", at: [44, 60], spot: L4 },
    ],
    Svg: () => (
      <>
        <path d="M64 52L76 39L76 65Z" fill="#fb923c" {...ol} strokeWidth={1.4} />
        <path d="M37 39Q46 25 57 39Z" fill="#facc15" {...ol} strokeWidth={1.4} />
        <path d="M43 65Q48 74 55 65Z" fill="#facc15" {...ol} strokeWidth={1.4} />
        <ellipse cx="46" cy="52" rx="20" ry="15" fill="#fb923c" {...ol} strokeWidth={1.4} />
        <path d="M39 42Q44 52 39 62" fill="none" stroke="#ea580c" strokeWidth="1.6" />
        {[[50, 46], [56, 46], [53, 52], [59, 52], [50, 58], [56, 58]].map(([x, y]) => (
          <path key={`${x}${y}`} d={`M${x - 2.5} ${y}q2.5 3 5 0`} fill="none" stroke="#ea580c" strokeWidth="1.3" />
        ))}
        <Eye x={34} y={48} r={2.6} />
        <path d="M27 55q2 2 4 0" fill="none" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: "bird",
    name: "bird",
    parts: [
      { word: "beak", at: [28, 36], spot: L2 },
      { word: "eye", at: [42, 31], spot: [30, 8] },
      { word: "head", at: [50, 28], spot: R1 },
      { word: "wing", at: [60, 58], spot: R3 },
      { word: "tail", at: [70, 76], spot: R4 },
      { word: "leg", at: [47, 82], spot: L4 },
      { word: "body", at: [46, 62], spot: L3 },
    ],
    Svg: () => (
      <>
        <path d="M48 73L46 87M56 73V87M42 88H50M52 88H60" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" />
        <path d="M62 66L76 77L71 82L58 72Z" fill="#1d4ed8" {...ol} strokeWidth={1.4} />
        <ellipse cx="52" cy="57" rx="16" ry="18" fill="#60a5fa" {...ol} strokeWidth={1.4} />
        <ellipse cx="47" cy="63" rx="8" ry="10" fill="#dbeafe" />
        <path d="M50 50Q66 46 67 66Q57 67 50 58Z" fill="#2563eb" {...ol} strokeWidth={1.4} />
        <circle cx="44" cy="34" r="11" fill="#60a5fa" {...ol} strokeWidth={1.4} />
        <path d="M34 32L25 36L34 40Z" fill="#facc15" {...ol} strokeWidth={1.4} />
        <Eye x={41} y={31} r={2.4} />
      </>
    ),
  },
  {
    id: "cat",
    name: "cat",
    parts: [
      { word: "ear", at: [40, 24], spot: L1 },
      { word: "eye", at: [45, 37], spot: L2 },
      { word: "nose", at: [50, 42], spot: R1 },
      { word: "whiskers", at: [62, 44], spot: R2 },
      { word: "tail", at: [72, 64], spot: R3 },
      { word: "paw", at: [44, 85], spot: L4 },
      { word: "body", at: [42, 66], spot: L3 },
    ],
    Svg: () => (
      <>
        <path d="M63 78Q78 74 74 57Q72 70 61 70Z" fill="#fb923c" {...ol} strokeWidth={1.4} />
        <ellipse cx="50" cy="67" rx="16" ry="18" fill="#fb923c" {...ol} strokeWidth={1.4} />
        <ellipse cx="44" cy="85" rx="5" ry="3" fill="#fed7aa" {...ol} strokeWidth={1.4} />
        <ellipse cx="56" cy="85" rx="5" ry="3" fill="#fed7aa" {...ol} strokeWidth={1.4} />
        <path d="M39 32L37 17L48 26ZM61 32L63 17L52 26Z" fill="#fb923c" {...ol} strokeWidth={1.4} />
        <circle cx="50" cy="38" r="13" fill="#fb923c" {...ol} strokeWidth={1.4} />
        <Eye x={45} y={36} r={2.2} />
        <Eye x={55} y={36} r={2.2} />
        <path d="M48 41h4l-2 2.4z" fill="#f472b6" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
        <path d="M45 44L33 42M45 46L33 47M55 44L67 42M55 46L67 47" stroke={INK} strokeWidth="1" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: "elephant",
    name: "elephant",
    parts: [
      { word: "trunk", at: [27, 66], spot: L3 },
      { word: "eye", at: [32, 42], spot: L2 },
      { word: "ear", at: [47, 44], spot: TOP },
      { word: "tusk", at: [33, 60], spot: L4 },
      { word: "leg", at: [60, 76], spot: R4 },
      { word: "tail", at: [74, 58], spot: R3 },
      { word: "body", at: [62, 52], spot: R1 },
    ],
    Svg: () => (
      <>
        <path d="M72 52Q77 57 75 64" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        {[43, 55, 65].map((x) => (
          <rect key={x} x={x} y="62" width="7" height="20" rx="2" fill="#a1a1aa" {...ol} strokeWidth={1.4} />
        ))}
        <ellipse cx="57" cy="55" rx="17" ry="14" fill="#a1a1aa" {...ol} strokeWidth={1.4} />
        <path d="M27 50Q21 66 28 77L33 75Q28 64 33 55Z" fill="#a1a1aa" {...ol} strokeWidth={1.4} />
        <circle cx="36" cy="46" r="12" fill="#a1a1aa" {...ol} strokeWidth={1.4} />
        <path d="M30 56Q29 62 36 62L34 57Z" fill="#fff" {...ol} strokeWidth={1.2} />
        <path d="M40 36Q55 33 53 52Q45 58 41 50Z" fill="#d4d4d8" {...ol} strokeWidth={1.4} />
        <Eye x={32} y={42} r={2.2} />
      </>
    ),
  },
];
