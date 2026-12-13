import type { ComponentType } from "react";
import { ANT_ART } from "./ant";
import { BONE_ART } from "./bone";
import { CROC_ART } from "./croc";
import { CROW_ART } from "./crow";
import { DUCK_ART } from "./duck";
import { GOLDI_ART } from "./goldi";
import { GRAPES_ART } from "./grapes";
import { HEN_ART } from "./hen";
import { LION_ART } from "./lion";
import { MICE_ART } from "./mice";
import { RACE_ART } from "./race";
import { THREE_PIGS_ART } from "./three-pigs";

/**
 * Hand-drawn story pictures, by id. A story part with `art` shows one of these.
 * A part without `art` still shows its emoji scene.
 */
export const STORY_ART: Record<string, ComponentType> = {
  ...CROW_ART,
  ...LION_ART,
  ...ANT_ART,
  ...HEN_ART,
  ...RACE_ART,
  ...THREE_PIGS_ART,
  ...GOLDI_ART,
  ...DUCK_ART,
  ...GRAPES_ART,
  ...MICE_ART,
  ...BONE_ART,
  ...CROC_ART,
};
