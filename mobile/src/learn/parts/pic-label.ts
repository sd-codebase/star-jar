import { PICS } from "../ui";

/** The word for a picture: what the puzzle files take from the web's art/Pic. */
export const picLabel = (id: string): string => PICS[id]?.label ?? id;
