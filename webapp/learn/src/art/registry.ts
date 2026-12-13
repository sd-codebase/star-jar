import type { Category, ItemDef } from "./types";
import type { ColorName } from "../data/colors";

// Every file in ./items exports `item`. New files show up here by themselves.
const modules = import.meta.glob<{ item: ItemDef }>("./items/*.tsx", { eager: true });

export const ITEMS: Record<string, ItemDef> = {};
for (const m of Object.values(modules)) {
  if (m.item) ITEMS[m.item.id] = m.item;
}

export const allItems = (): ItemDef[] => Object.values(ITEMS);
export const itemsIn = (...cats: Category[]): ItemDef[] => allItems().filter((i) => cats.includes(i.category));
export const itemsWithColor = (): (ItemDef & { color: ColorName })[] =>
  allItems().filter((i): i is ItemDef & { color: ColorName } => !!i.color);
export const getItem = (id: string): ItemDef => {
  const it = ITEMS[id];
  if (!it) throw new Error(`No picture called "${id}"`);
  return it;
};
