import { useState, type ReactNode } from "react";
import { View, useWindowDimensions } from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import { Shake } from "../anim";
import { DragArea, Draggable, DropZone } from "../dnd";
import { notify } from "../notify";
import { sounds } from "../sounds";
import { C } from "../ui";
import { T } from "@/components/ui";

export type SortItem = { id: string; label: string; view: (size: number) => ReactNode };
/** `head` draws the box top; `k` is below 1 when the board has to shrink to fit the screen. */
export type SortZone = { id: string; label: string; head: (width: number, k: number) => ReactNode };

/** The name on a box. A long word gets smaller instead of breaking ("astronau / t"). */
export function ZoneName({ name, width, size = 16 }: { name: string; width: number; size?: number }) {
  return (
    <T w={700} numberOfLines={name.split(" ").length} adjustsFontSizeToFit minimumFontScale={0.6} style={{ width, fontSize: size, textAlign: "center", color: C.ink }}>{name}</T>
  );
}

/** Drag each item into its zone. */
export function SortBoard({ items, zones, fits, miss, onFinish, wrongText, row }: {
  items: SortItem[];
  zones: SortZone[];
  fits: (item: string, zone: string) => boolean;
  miss: () => void;
  onFinish: () => void;
  wrongText?: (item: SortItem, zone: SortZone) => string;
  /** Head and placed item side by side, for pictures in two halves. */
  row?: boolean;
}) {
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [shake, setShake] = useState<string | null>(null);
  const { width, height } = useWindowDimensions();
  const gap = 10;
  const room = Math.min(width, 620) - 32;
  // Up to 3 boxes sit in one row; more go in two rows (four across when there are many).
  const cols = zones.length <= 3 ? zones.length : zones.length === 4 ? 2 : zones.length <= 6 ? 3 : 4;
  const zoneW = Math.floor(Math.min(200, (room - gap * (cols - 1)) / cols)); // a fraction over wraps a box on Android
  const item = Math.min(88, Math.max(64, width * 0.19));
  const perZone = Math.max(...zones.map((z) => items.filter((i) => fits(i.id, z.id)).length));
  const inner = Math.min(perZone > 2 ? 36 : 56, zoneW - 24);
  // Room for the head and every thing that belongs, so the board does not move as things drop in.
  const inRows = Math.ceil(perZone / Math.max(1, Math.floor((zoneW - 18) / (inner + 2))));
  const tall = row ? 120 : Math.max(120, 94 + inRows * (inner + 2));
  // The web shrinks a whole activity to fit (shared/fit.ts). Here the board shrinks its own pieces.
  const zoneRows = Math.ceil(zones.length / cols);
  const trayRows = Math.ceil(items.length / Math.floor((room + gap) / (item + gap)));
  const needed = zoneRows * (tall + gap) + 12 + trayRows * (item + gap);
  const k = Math.min(1, Math.max(0.6, (height - 250) / needed));
  const zoneH = tall * k;
  const itemSize = item * k;
  const inSize = inner * k;

  const onDrop = (dragId: string, zoneId: string) => {
    const item = items.find((i) => i.id === dragId);
    const zone = zones.find((z) => z.id === zoneId);
    if (!item || !zone || placed[item.id]) return;
    if (fits(item.id, zone.id)) {
      sounds.good();
      const n = { ...placed, [item.id]: zone.id };
      setPlaced(n);
      if (Object.keys(n).length === items.length) onFinish();
    } else {
      miss();
      sounds.oops();
      if (wrongText) notify(wrongText(item, zone));
      setShake(zoneId);
      setTimeout(() => setShake(null), 450);
    }
  };

  return (
    <DragArea onDrop={onDrop}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap, alignSelf: "stretch" }}>
        {zones.map((z) => {
          const inside = items.filter((i) => placed[i.id] === z.id);
          return (
            <Shake key={z.id} on={shake === z.id}>
              <DropZone id={z.id} style={{ width: zoneW, minHeight: zoneH, padding: 6, gap: 4, alignItems: "center", justifyContent: row ? "center" : "flex-start", flexDirection: row ? "row" : "column", borderRadius: 20, borderWidth: 4, borderStyle: inside.length ? "solid" : "dashed", borderColor: inside.length ? "#86efac" : "#e2e3ee", backgroundColor: inside.length ? "#f0fdf4" : C.card }}>
                <View accessibilityLabel={z.label} style={{ alignItems: "center" }}>{z.head(zoneW - 20, k)}</View>
                <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 2 }}>
                  {inside.map((i) => (
                    <Animated.View key={i.id} entering={ZoomIn.springify()}>
                      {i.view(row ? 96 * k : inSize)}
                    </Animated.View>
                  ))}
                </View>
              </DropZone>
            </Shake>
          );
        })}
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap, marginTop: 12, zIndex: 2 }}>
        {items.map((i) =>
          placed[i.id] ? (
            <View key={i.id} style={{ width: itemSize, height: itemSize }} />
          ) : (
            <Draggable key={i.id} id={i.id} style={{ width: itemSize, height: itemSize, borderRadius: 18, backgroundColor: C.card, alignItems: "center", justifyContent: "center", boxShadow: "0 6px 0 rgba(58,46,87,0.14)" }}>
              <View accessibilityLabel={i.label}>{i.view(itemSize - 12)}</View>
            </Draggable>
          ),
        )}
      </View>
    </DragArea>
  );
}
