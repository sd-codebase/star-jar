import { Pressable, View } from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import Svg, { Circle, Rect } from "react-native-svg";
import { T } from "@/components/ui";
import { C, Pic } from "../ui";

/** n dots in a frame, top row first. */
export const filled = (n: number): boolean[] => Array.from({ length: 10 }, (_, i) => i < n);

/** A ten frame: 2 rows of 5 boxes. */
export function TenFrame({ on, color = "#ef4444", width, onTap, colors, crossed, pic }: { on: boolean[]; color?: string; width: number; onTap?: (i: number) => void; colors?: (string | undefined)[]; crossed?: boolean[]; pic?: string }) {
  const border = width > 200 ? 4 : 2;
  const cell = (width - border * 2) / 5;
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", width, borderWidth: border, borderColor: C.ink, borderRadius: 8, overflow: "hidden", backgroundColor: C.card }}>
      {on.map((has, i) => (
        <Pressable key={i} disabled={!onTap} onPress={() => onTap?.(i)} style={{ width: cell, height: cell, alignItems: "center", justifyContent: "center", borderRightWidth: i % 5 === 4 ? 0 : border / 2 + 0.5, borderBottomWidth: i < 5 ? border / 2 + 0.5 : 0, borderColor: C.ink }}>
          {has && (
            <Animated.View entering={ZoomIn.springify()}>
              {pic ? (
                <Pic id={pic} size={cell * 0.8} />
              ) : (
                <View style={{ width: cell * 0.74, height: cell * 0.74, borderRadius: cell, backgroundColor: colors?.[i] ?? color, opacity: crossed?.[i] ? 0.45 : 1, alignItems: "center", justifyContent: "center" }}>
                  {crossed?.[i] && <T w={700} style={{ fontSize: cell * 0.45, lineHeight: cell * 0.55, color: C.ink }}>✖</T>}
                </View>
              )}
            </Animated.View>
          )}
        </Pressable>
      ))}
    </View>
  );
}

const SPOTS: Record<number, [number, number][]> = {
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[25, 25], [50, 50], [75, 75]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]],
  6: [[28, 22], [72, 22], [28, 50], [72, 50], [28, 78], [72, 78]],
};
export function DiceFace({ n, size }: { n: number; size: number }) {
  return (
    <Svg viewBox="0 0 100 100" width={size} height={size}>
      <Rect x={4} y={4} width={92} height={92} rx={18} fill="#fff" stroke="#3a2e39" strokeWidth={5} />
      {SPOTS[n].map(([x, y], i) => (
        <Circle key={i} cx={x} cy={y} r={9} fill="#3a2e39" />
      ))}
    </Svg>
  );
}
