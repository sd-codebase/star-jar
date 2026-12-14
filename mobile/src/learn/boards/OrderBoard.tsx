import { useMemo, useState, type ReactNode } from "react";
import { Pressable, View, useWindowDimensions } from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import { T } from "@/components/ui";
import { makeRng } from "@learn/shared/random";
import { Shake } from "../anim";
import { notify } from "../notify";
import { sounds } from "../sounds";
import { C } from "../ui";

export type OrderCard = { id: string; label: string; view: (size: number) => ReactNode; slot?: (size: number) => ReactNode };

/** Put cards in order: tap the one that comes next. `cards` are given in the right order. */
export function OrderBoard({ cards, seed, miss, onFinish, wrongText, wide }: { cards: OrderCard[]; seed: number; miss: () => void; onFinish: () => void; wrongText?: (next: OrderCard, placed: number) => string; wide?: boolean }) {
  const mixed = useMemo(() => {
    let m = makeRng(seed).shuffle(cards);
    // Never start already in order.
    if (m.every((c, i) => c.id === cards[i].id) && cards.length > 1) m = [...m.slice(1), m[0]];
    return m;
  }, [cards, seed]);
  const [done, setDone] = useState(0);
  const [shake, setShake] = useState<string | null>(null);
  const { width } = useWindowDimensions();
  const room = Math.min(width, 680) - 32;
  const cols = cards.length > 5 ? Math.ceil(cards.length / 2) : cards.length;
  const slot = Math.floor(Math.min(100, (room - (cols - 1) * 8) / cols));
  const card = Math.min(104, Math.max(70, (room - 30) / 4));
  const tall = wide ? 1.25 : 1;
  const placed = (c: OrderCard) => cards.slice(0, done).some((x) => x.id === c.id);

  const tap = (c: OrderCard) => {
    if (done >= cards.length || placed(c)) return;
    if (c.id === cards[done].id) {
      sounds.good();
      setDone(done + 1);
      if (done + 1 === cards.length) onFinish();
    } else {
      miss();
      sounds.oops();
      if (wrongText) notify(wrongText(cards[done], done));
      setShake(c.id);
      setTimeout(() => setShake(null), 450);
    }
  };

  return (
    <View style={{ alignItems: "center", gap: 18 }}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8, width: cols * slot + (cols - 1) * 8 + 1 }}>
        {cards.map((c, i) => (
          <View key={c.id} style={{ width: slot, height: slot * tall, borderRadius: 16, borderWidth: 4, borderStyle: i < done ? "solid" : "dashed", borderColor: i < done ? "#86efac" : i === done ? C.sun : "#e2e3ee", backgroundColor: i < done ? "#f0fdf4" : C.card, alignItems: "center", justifyContent: "center" }}>
            {i < done && <Animated.View entering={ZoomIn}>{(c.slot ?? c.view)(slot - 12)}</Animated.View>}
            <View style={{ position: "absolute", top: -8, left: -8, width: 22, height: 22, borderRadius: 11, backgroundColor: "#3b2f4a", alignItems: "center", justifyContent: "center" }}>
              <T w={700} style={{ fontSize: 12, color: "#fff" }}>{i + 1}</T>
            </View>
          </View>
        ))}
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 10, maxWidth: room }}>
        {mixed.map((c) => (
          <Shake key={c.id} on={shake === c.id}>
            <Pressable accessibilityLabel={c.label} disabled={placed(c)} onPress={() => tap(c)} style={({ pressed }) => ({ width: card, height: card * tall, borderRadius: 18, borderWidth: 4, borderColor: "#e4e5f0", backgroundColor: C.card, alignItems: "center", justifyContent: "center", overflow: "hidden", opacity: placed(c) ? 0 : 1, transform: [{ scale: pressed ? 0.94 : 1 }], boxShadow: "0 6px 0 rgba(58,46,87,0.14)" })}>
              {c.view(card - 12)}
            </Pressable>
          </Shake>
        ))}
      </View>
    </View>
  );
}
