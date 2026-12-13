import type { ComponentType } from "react";
import { AntCover } from "./ant";
import { BoneCover } from "./bone";
import { CrocCover } from "./croc";
import { CrowCover } from "./crow";
import { DuckCover } from "./duck";
import { GoldiCover } from "./goldi";
import { GrapesCover } from "./grapes";
import { HenCover } from "./hen";
import { LionCover } from "./lion";
import { MiceCover } from "./mice";
import { PigsCover } from "./pigs";
import { RaceCover } from "./race";

/**
 * Book covers, by story id. A story without a cover here shows its emoji on a coloured book.
 * Each cover file lives in this folder and exports one component.
 */
export const STORY_COVERS: Record<string, ComponentType> = {
  "thirsty-crow": CrowCover,
  "lion-and-mouse": LionCover,
  "ant-and-dove": AntCover,
  "little-red-hen": HenCover,
  "tortoise-and-hare": RaceCover,
  "three-little-pigs": PigsCover,
  goldilocks: GoldiCover,
  "ugly-duckling": DuckCover,
  "fox-and-grapes": GrapesCover,
  "town-and-country-mouse": MiceCover,
  "dog-and-bone": BoneCover,
  "monkey-and-crocodile": CrocCover,
};
