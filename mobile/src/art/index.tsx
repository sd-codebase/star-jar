import Svg, { Path, SvgXml } from "react-native-svg";
import { View } from "react-native";
import PICS from "@/learn/generated/pics.json";
import ART from "./app-art.json";

const pics = PICS as Record<string, { svg?: string }>;
const drawn = ART.drawn as Record<string, string>;
const byEmoji = ART.emoji as Record<string, string>;

/** Saved avatars, tasks and gifts are emojis in the data; on screen they are our drawings. */
export const artId = (emoji: string | undefined) => byEmoji[(emoji ?? "").replace(/\uFE0F/g, "").trim()] ?? "star";

const xml = (id: string) => drawn[id] ?? pics[id]?.svg ?? pics.star.svg!;

/** One of our drawings, by id (`name`) or by the emoji saved in the data. */
export default function Art({ name, emoji, size }: { name?: string; emoji?: string; size: number }) {
  return (
    <View style={{ width: size, height: size }} pointerEvents="none">
      <SvgXml xml={xml(name ?? artId(emoji))} width={size} height={size} />
    </View>
  );
}

const LINES = {
  check: "M5 13l4 4L19 7",
  close: "M6 6l12 12M18 6L6 18",
  erase: "M9 5h12v14H9l-6-7zM12.5 9.5l5 5M17.5 9.5l-5 5",
  back: "M15 5l-7 7 7 7",
  forward: "M9 5l7 7-7 7",
  up: "M12 19V5M6 11l6-6 6 6",
  down: "M12 5v14M6 13l6 6 6-6",
  play: "M7 4l13 8-13 8z",
  pause: "M8 5v14M16 5v14",
  swap: "M7 7h13l-4-4M17 17H4l4 4",
  repeat: "M4 11a8 8 0 0 1 14-5l2 2M20 3v5h-5M20 13a8 8 0 0 1-14 5l-2-2M4 21v-5h5",
  lock: "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3",
  star: "M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.8 6.4 20l1.3-6.2L3 9.5l6.3-.7z",
  book: "M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1zM12 6v14",
  page: "M6 4h12a1 1 0 0 1 1 1v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1zM9 8h6M9 12h6",
  house: "M4 11l8-7 8 7v9H4z",
  heart: "M12 20S3 14 3 8.5C3 4 9 3 12 7c3-4 9-3 9 1.5C21 14 12 20 12 20z",
} as const;

/** A small button symbol in the theme's colour. */
export function Icon({ name, size = 20, color, fill }: { name: keyof typeof LINES; size?: number; color: string; fill?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d={LINES[name]} fill={fill ? color : "none"} stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/** Takes emojis out of text a parent typed or that came with the data ("Ice cream treat 🍦"). */
export const noEmoji = (s: string) => s.replace(/[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}\uFE0F\u200D]/gu, "");
/** For showing a name: also tidies the space an emoji leaves. Not for text boxes, where it would eat spaces as they are typed. */
export const plain = (s: string) => noEmoji(s).replace(/\s{2,}/g, " ").trim();
