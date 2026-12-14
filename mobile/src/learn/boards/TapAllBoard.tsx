import { useState, type ReactNode } from "react";
import { Pressable, View, useWindowDimensions } from "react-native";
import { T } from "@/components/ui";
import { Shake } from "../anim";
import { notify } from "../notify";
import { sounds } from "../sounds";
import { C } from "../ui";

export type TapThing = { id: string; label: string; good: boolean; view: (size: number) => ReactNode };

/** Tap every right thing. A wrong tap wobbles and adds a mistake. */
export function TapAllBoard({ things, cols, miss, onFinish, wrongText }: { things: TapThing[]; cols: number; miss: () => void; onFinish: () => void; wrongText?: (t: TapThing) => string }) {
  const [found, setFound] = useState<Set<string>>(new Set());
  const [shake, setShake] = useState<string | null>(null);
  const { width, height } = useWindowDimensions();
  const gap = 10;
  const rows = Math.ceil(things.length / cols);
  const cell = Math.floor(Math.min(104, (width - 32 - gap * (cols - 1)) / cols, (height - 360) / rows - gap));
  const goal = things.filter((t) => t.good).length;

  const tap = (t: TapThing) => {
    if (found.size === goal || found.has(t.id)) return;
    if (t.good) {
      sounds.good();
      const n = new Set(found).add(t.id);
      setFound(n);
      if (n.size === goal) onFinish();
    } else {
      miss();
      sounds.oops();
      if (wrongText) notify(wrongText(t));
      setShake(t.id);
      setTimeout(() => setShake(null), 450);
    }
  };

  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap, width: cols * cell + (cols - 1) * gap + 1 }}>
      {things.map((t) => (
        <Shake key={t.id} on={shake === t.id}>
          <Pressable
            accessibilityLabel={t.label}
            onPress={() => tap(t)}
            style={({ pressed }) => ({ width: cell, height: cell, borderRadius: 18, borderWidth: 4, borderColor: found.has(t.id) ? C.go : "#e4e5f0", backgroundColor: found.has(t.id) ? "#dcfce7" : C.card, alignItems: "center", justifyContent: "center", transform: [{ scale: pressed ? 0.94 : 1 }], boxShadow: "0 6px 0 rgba(58,46,87,0.14)" })}
          >
            {t.view(cell * 0.76)}
            {found.has(t.id) && (
              <View style={{ position: "absolute", top: -8, right: -8, width: 28, height: 28, borderRadius: 14, backgroundColor: C.go, alignItems: "center", justifyContent: "center" }}>
                <T w={700} style={{ color: "#fff", fontSize: 16 }}>✔</T>
              </View>
            )}
          </Pressable>
        </Shake>
      ))}
    </View>
  );
}
