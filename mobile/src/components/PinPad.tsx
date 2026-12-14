import { useEffect, useRef, useState } from "react";
import { useWindowDimensions, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from "react-native-reanimated";
import Art, { Icon } from "@/art";
import { useTheme } from "@/lib/theme";
import { preloadSounds, sounds, UNLOCK_HOLD_MS } from "@/lib/fx";
import { fs } from "@/theme";
import { Btn3D, T } from "./ui";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", ""];

export default function PinPad({
  length = 4,
  onSubmit,
  onUnlock,
  hint,
  big,
}: {
  length?: number;
  /** Return (or resolve) true if PIN accepted. */
  onSubmit: (pin: string) => boolean | Promise<boolean>;
  /** Runs a moment after an accepted PIN, once the unlock sound has had time to play (e.g. to change screen). */
  onUnlock?: (pin: string) => void;
  hint?: string;
  /** Fills the width of a whole page. */
  big?: boolean;
}) {
  const [pin, setPinState] = useState("");
  // Taps can land before the re-render (e.g. while a sound loads); reading the ref instead of `pin`
  // makes sure every digit counts.
  const pinRef = useRef("");
  const setPin = (next: string) => {
    pinRef.current = next;
    setPinState(next);
  };
  useEffect(() => preloadSounds("key", "unlock", "denied"), []);
  const shake = useSharedValue(0);
  const shakeStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shake.value }] }));

  const press = (d: string) => {
    // Full means it's being checked; extra taps would resubmit the same PIN.
    if (pinRef.current.length >= length) return;
    sounds.key();
    const next = (pinRef.current + d).slice(0, length);
    setPin(next);
    if (next.length === length) {
      setTimeout(async () => {
        if (await onSubmit(next)) {
          sounds.unlock();
          if (onUnlock) setTimeout(() => onUnlock(next), UNLOCK_HOLD_MS);
        } else {
          sounds.denied();
          const step = (x: number) => withTiming(x, { duration: 60 });
          shake.value = withSequence(step(-18), step(18), step(-12), step(12), step(-6), step(6), step(0));
          setPin("");
        }
      }, 150);
    }
  };

  const t = useTheme();
  const { width, height } = useWindowDimensions();
  // The compact pad (in pop-ups) also shrinks on short phones.
  const keyW = big ? Math.floor((Math.min(width, 420) - 32 - 2 * 12) / 3) : Math.min(72, Math.floor((height - 420) / 4));
  // A whole page must fit without scrolling: what is left after the header, dots and system bars, in four rows.
  const keyH = big ? Math.max(44, Math.min(64, Math.floor((height - 420) / 4))) : keyW;

  return (
    <View style={{ alignItems: "center", gap: 20 }}>
      {hint && <T w={600} style={{ textAlign: "center", fontSize: fs.lg, color: t.soft }}>{hint}</T>}
      <Animated.View style={[{ flexDirection: "row", gap: 12 }, shakeStyle]}>
        {Array.from({ length }).map((_, i) => (
          <Dot key={i} filled={i < pin.length} small={big} />
        ))}
      </Animated.View>
      <View style={{ width: keyW * 3 + 12 * 2, flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
        {KEYS.map((k, i) =>
          k === "" ? (
            <View key={i} style={{ width: keyW, height: keyH }} />
          ) : (
              <Btn3D
                key={k}
                silent
                scale={0.85}
                bg={k === "⌫" ? t.line : t.card}
                style={{ width: keyW, height: keyH }}
                accessibilityLabel={k === "⌫" ? "Erase" : k}
                onPress={() => (k === "⌫" ? pinRef.current.length < length && setPin(pinRef.current.slice(0, -1)) : press(k))}
              >
                {k === "⌫" ? (
                  <Icon name="erase" size={30} color={t.ink} />
                ) : (
                  <T w={700} style={{ fontSize: fs["3xl"], color: t.ink }}>
                    {k}
                  </T>
                )}
              </Btn3D>
          ),
        )}
      </View>
    </View>
  );
}

function Dot({ filled, small }: { filled: boolean; small?: boolean }) {
  const s = useSharedValue(1);
  useEffect(() => {
    if (filled) s.value = withSequence(withTiming(1.25, { duration: 100 }), withTiming(1, { duration: 120 }));
  }, [filled, s]);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));
  const t = useTheme();
  return (
    <Animated.View
      style={[
        small
          ? { width: 22, height: 22, borderRadius: 11, backgroundColor: filled ? t.main : t.line }
          : { width: 48, height: 48, borderRadius: 24, borderWidth: 4, borderColor: t.line, backgroundColor: t.card, alignItems: "center", justifyContent: "center" },
        style,
      ]}
    >
      {filled && !small && <Art name="star" size={32} />}
    </Animated.View>
  );
}
