import type { ItemDef } from "../types";
import { Cheek, Eye, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "whale", label: "whale", category: "sea", color: "blue",
  Svg: () => (
    <>
      <path d="M50 26c-4-8-12-10-14-6M50 26c4-8 12-10 14-6M50 26v-10" fill="none" stroke="#60a5fa" strokeWidth="4" strokeLinecap="round" />
      <path d="M8 60c0-20 18-30 40-30 22 0 34 14 36 26l10-14c4 4 4 18-2 24l-10-2c-6 12-20 18-36 18C20 82 8 74 8 60z" fill="#3b82f6" {...ol} />
      <path d="M12 66c10 10 28 14 50 8" fill="#bfdbfe" {...ol} />
      <Eye x={28} y={54} r={4.5} />
      <Smile x={24} y={64} w={10} />
      <Cheek x={36} y={62} />
    </>
  ),
};
