import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "sock", label: "sock", category: "thing",
  Svg: () => (
    <>
      <path d="M34 8h32v48l14 14c8 8 4 22-8 22-6 0-10-2-14-6L36 72c-2-2-2-4-2-8z" fill="#fff" {...ol} />
      <path d="M34 8h32v14H34z" fill="#ef4444" {...ol} />
      <path d="M34 30h32M34 40h32" stroke="#60a5fa" strokeWidth="5" />
      <path d="M66 68c6 0 14 4 14 10 0 8-4 14-10 14-6 0-10-2-14-6z" fill="#ef4444" {...ol} />
    </>
  ),
};
