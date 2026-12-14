import { useEffect, useMemo, useRef, useState } from "react";
import { View, useWindowDimensions } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming, ZoomIn } from "react-native-reanimated";
import { T } from "@/components/ui";
import { SHADOW_PAGES } from "@learn/data/quiet-book";
import { generate } from "@learn/games/shadow-match/generator";
import { DragArea, Draggable, DropZone } from "../dnd";
import { sounds } from "../sounds";
import { C, Pic, PICS } from "../ui";

export default function ShadowMatch({ seed, difficulty, onDone }: { seed: number; difficulty: number; onDone: (r: { mistakes: number }) => void }) {
  // Same page choice as the web game: the theme pages, then the mixed page.
  const k = seed % (SHADOW_PAGES.length + 1);
  const page = k < SHADOW_PAGES.length ? SHADOW_PAGES[k] : null;
  const puzzle = useMemo(
    () =>
      generate(
        seed,
        difficulty,
        page ? page.items.map((id) => ({ id, category: page.name })) : Object.entries(PICS).flatMap(([id, p]) => (p.category ? [{ id, category: p.category }] : [])),
      ),
    [seed, difficulty, page],
  );
  const names = difficulty >= 4;
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [shake, setShake] = useState<string | null>(null);
  const mistakes = useRef(0);
  const done = useRef(false);
  const { width, height } = useWindowDimensions();
  // As tall as the column allows, and wide enough to use the screen.
  const cell = Math.floor(Math.min(96, Math.max(54, (height - 330) / puzzle.items.length - (names ? 22 : 10))));
  const wide = Math.min(140, Math.floor(width * 0.36));

  const onDrop = (dragId: string, target: string) => {
    if (matched.has(dragId)) return;
    if (dragId === target) {
      sounds.good();
      const next = new Set(matched).add(dragId);
      setMatched(next);
      if (next.size === puzzle.items.length && !done.current) {
        done.current = true;
        setTimeout(() => onDone({ mistakes: mistakes.current }), 600);
      }
    } else {
      mistakes.current += 1;
      sounds.oops();
      setShake(target);
      setTimeout(() => setShake(null), 450);
    }
  };

  const box = { width: wide, height: cell, borderRadius: 18, alignItems: "center", justifyContent: "center" } as const;
  return (
    <DragArea onDrop={onDrop}>
      {page && (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#dbeafe", borderRadius: 999, paddingLeft: 8, paddingRight: 18, paddingVertical: 2 }}>
          <Pic id={page.icon} size={36} />
          <T w={700} style={{ fontSize: 24, color: C.ink }}>{page.name}</T>
        </View>
      )}
      <View style={{ flexDirection: "row", gap: Math.max(24, width * 0.1), zIndex: 1 }}>
        <View style={{ gap: names ? 22 : 10, zIndex: 2 }}>
          {puzzle.items.map((id) =>
            matched.has(id) ? (
              <View key={id} style={box} />
            ) : (
              <Draggable key={id} id={id} style={[box, { backgroundColor: C.card, boxShadow: "0 5px 0 rgba(58,46,87,0.14)" }]}>
                <Pic id={id} size={cell - 12} />
              </Draggable>
            ),
          )}
        </View>
        <View style={{ gap: names ? 22 : 10 }}>
          {puzzle.shadows.map((id) => (
            <Shaking key={id} on={shake === id}>
              <DropZone id={id} style={[box, { backgroundColor: "#eceef6", borderWidth: 3, borderStyle: "dashed", borderColor: "#e2e3ee" }]}>
                {matched.has(id) ? (
                  <Animated.View entering={ZoomIn}>
                    <Pic id={id} size={cell - 18} />
                  </Animated.View>
                ) : (
                  <Pic id={id} size={cell - 18} silhouette />
                )}
              </DropZone>
              {names && <T w={700} style={{ position: "absolute", left: -10, right: -10, bottom: -19, textAlign: "center", fontSize: 13, color: "#3f3f46" }}>{PICS[id]?.label}</T>}
            </Shaking>
          ))}
        </View>
      </View>
    </DragArea>
  );
}

function Shaking({ on, children }: { on: boolean; children: React.ReactNode }) {
  const x = useSharedValue(0);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }));
  useEffect(() => {
    if (on) x.set(withSequence(withTiming(-8, { duration: 110 }), withTiming(8, { duration: 110 }), withTiming(-4, { duration: 110 }), withTiming(0, { duration: 110 })));
  }, [on, x]);
  return <Animated.View style={style}>{children}</Animated.View>;
}
