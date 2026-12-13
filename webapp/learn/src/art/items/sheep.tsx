import type { ItemDef } from "../types";
import { Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "sheep", label: "sheep", category: "animal", color: "white",
  Svg: () => (
    <>
      <path d="M30 80v14M44 82v12M58 82v12M72 80v14" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      {[[24,48],[36,36],[52,32],[68,36],[80,48],[78,64],[64,76],[46,78],[30,72],[20,60],[50,56]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="14" fill="#fff" {...ol} />
      ))}
      <circle cx="50" cy="56" r="20" fill="#fff" />
      <ellipse cx="24" cy="44" rx="14" ry="16" fill="#52525b" {...ol} />
      <Eye x={20} y={42} r={3.5} />
      <Eye x={30} y={42} r={3.5} />
      <Smile x={25} y={52} w={7} />
    </>
  ),
};
