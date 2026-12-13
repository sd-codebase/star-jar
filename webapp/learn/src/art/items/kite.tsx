import type { ItemDef } from "../types";
import { INK, ol } from "../parts";

export const item: ItemDef = {
  id: "kite", label: "kite", category: "thing",
  Svg: () => (
    <>
      <path d="M50 66c-4 10 6 14 0 22s4 10 2 10" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M46 78l-6-4v8zM50 90l6-4v8z" fill="#ef4444" />
      <path d="M50 4l30 28-30 34-30-34z" fill="#facc15" {...ol} />
      <path d="M50 4L20 32h30zM50 66l30-34H50z" fill="#3b82f6" />
      <path d="M50 4l30 28-30 34-30-34z" fill="none" {...ol} />
      <path d="M50 4v62M20 32h60" stroke={INK} strokeWidth="2" />
    </>
  ),
};
