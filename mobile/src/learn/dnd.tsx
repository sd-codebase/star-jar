import { createContext, useContext, useState, type ComponentRef, type ReactNode } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";

/** Drag and drop for fingers, like the web's shared/dnd.tsx: onDrop(dragId, dropId). */
type Zone = ComponentRef<typeof View> | null;
type Area = { zones: Map<string, Zone>; drop: (dragId: string, x: number, y: number) => void };
const Ctx = createContext<Area | null>(null);

export function DragArea({ children, onDrop }: { children: ReactNode; onDrop: (dragId: string, dropId: string) => void }) {
  const [zones] = useState(() => new Map<string, Zone>());
  // The zone under the finger wins.
  const area: Area = {
    zones,
    drop: (dragId, x, y) => {
      for (const [id, view] of zones)
        view?.measureInWindow((zx, zy, w, h) => {
          if (x >= zx && x <= zx + w && y >= zy && y <= zy + h) onDrop(dragId, id);
        });
    },
  };
  return <Ctx.Provider value={area}>{children}</Ctx.Provider>;
}

export function Draggable({ id, children, style }: { id: string; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const area = useContext(Ctx)!;
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const up = useSharedValue(0);
  const pan = usePanGesture({
    runOnJS: true,
    minDistance: 4,
    onActivate: () => {
      up.set(1);
    },
    onUpdate: (e) => {
      x.set(e.translationX);
      y.set(e.translationY);
    },
    onDeactivate: (e) => {
      area.drop(id, e.absoluteX, e.absoluteY);
    },
    onFinalize: () => {
      up.set(0);
      x.set(withSpring(0));
      y.set(withSpring(0));
    },
  });
  const moving = useAnimatedStyle(() => ({
    zIndex: up.get() ? 50 : 0,
    transform: [{ translateX: x.get() }, { translateY: y.get() }, { scale: up.get() ? 1.08 : 1 }],
  }));
  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[style, moving]}>{children}</Animated.View>
    </GestureDetector>
  );
}

export function DropZone({ id, children, style }: { id: string; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const area = useContext(Ctx)!;
  return (
    <View
      collapsable={false}
      ref={(v) => {
        area.zones.set(id, v);
        return () => void area.zones.delete(id);
      }}
      style={style}
    >
      {children}
    </View>
  );
}
