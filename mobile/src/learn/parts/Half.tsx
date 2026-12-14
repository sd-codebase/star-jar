import { View } from "react-native";
import { Pic } from "../ui";

/** The left or right half of a picture. */
export function Half({ id, side, size = 80 }: { id: string; side: "left" | "right"; size?: number }) {
  return (
    <View style={{ width: size / 2, height: size, overflow: "hidden" }}>
      <View style={{ width: size, height: size, marginLeft: side === "right" ? -size / 2 : 0 }}>
        <Pic id={id} size={size} />
      </View>
    </View>
  );
}
