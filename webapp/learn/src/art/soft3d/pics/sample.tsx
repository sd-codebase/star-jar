import type { FC } from "react";
import { Box, Circle, Eyes, INK, Part, Shine } from "../kit";

/** The 6 approved samples. Copy this look. */
export const DRAWINGS: Record<string, FC> = {
  tree: () => (
    <g>
      <Part d="M44 54 L42 88 Q50 92 58 88 L56 54 Z" c="brown" />
      <Part d="M30 58 C12 58 8 38 22 31 C20 14 40 6 52 15 C64 5 86 13 82 32 C96 38 90 60 72 58 C64 66 40 66 30 58 Z" c="green" />
      <g fill="#ff6b78">
        <circle cx="34" cy="40" r="4.5" />
        <circle cx="62" cy="30" r="4.5" />
        <circle cx="66" cy="50" r="4.5" />
      </g>
    </g>
  ),
  cat: () => (
    <g>
      <Part d="M70 84 C90 86 96 66 84 58 C79 56 76 61 79 64 C86 70 82 80 70 78 Z" c="orange" />
      <Part d="M28 88 C22 68 30 54 50 54 C70 54 78 68 72 88 Q50 93 28 88 Z" c="orange" />
      <Part d="M29 30 L30 6 L46 18 Z M71 30 L70 6 L54 18 Z" c="orange" />
      <Part d="M27 36 C27 20 38 14 50 14 C62 14 73 20 73 36 C73 52 62 58 50 58 C38 58 27 52 27 36 Z" c="orange" />
      <Eyes x={50} y={35} />
      <path d="M47 43 L53 43 L50 46.5 Z" fill="#f075a6" />
    </g>
  ),
  car: () => (
    <g>
      <Part d="M8 66 C8 54 14 48 24 46 L32 30 C34 26 38 24 44 24 L62 24 C68 24 72 27 75 32 L82 46 C90 48 94 54 94 66 Q51 71 8 66 Z" c="blue" />
      <path d="M37 29 L50 29 L50 44 L30 44 Z M55 29 L64 29 C66 29 68 30 69 32 L75 44 L55 44 Z" fill="#e6f3ff" />
      <Circle cx={30} cy={66} r={11} c="black" />
      <Circle cx={72} cy={66} r={11} c="black" />
      <circle cx="30" cy="66" r="4" fill="#c6cbd6" />
      <circle cx="72" cy="66" r="4" fill="#c6cbd6" />
    </g>
  ),
  apple: () => (
    <g>
      <Box x={47} y={10} w={6} h={20} r={3} c="brown" />
      <Part d="M50 28 C34 16 12 28 16 54 C20 80 40 90 50 82 C60 90 80 80 84 54 C88 28 66 16 50 28 Z" c="red" />
      <Part d="M54 18 C60 6 76 5 80 9 C74 20 62 23 54 18 Z" c="green" />
      <Shine x={30} y={42} />
    </g>
  ),
  sun: () => (
    <g>
      {Array.from({ length: 8 }, (_, i) => (
        <Part key={i} d="M50 4 C55 4 57 8 56 12 L54 20 Q50 23 46 20 L44 12 C43 8 45 4 50 4 Z" c="orange" t={`rotate(${i * 45} 50 48)`} />
      ))}
      <Circle cx={50} cy={48} r={27} c="yellow" />
    </g>
  ),
  fish: () => (
    <g>
      <Part d="M66 48 C76 36 88 29 94 31 C91 42 91 54 94 65 C88 67 76 60 66 48 Z" c="teal" />
      <Part d="M32 34 C38 18 58 18 62 36 Z" c="teal" />
      <Part d="M6 48 C18 26 52 22 72 48 C52 74 18 70 6 48 Z" c="teal" />
      <ellipse cx="22" cy="44" rx="3.5" ry="4.5" fill={INK} />
      <path d="M42 34 C48 42 48 54 42 62" fill="none" stroke="#2ea6a1" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
};
