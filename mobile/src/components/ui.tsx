import { createContext, useContext, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, TextInput, View, type PressableProps, type StyleProp, type TextInputProps, type TextProps, type TextStyle, type ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import Art, { Icon } from "@/art";
import { sounds } from "@/lib/fx";
import { useTheme } from "@/lib/theme";
import { btn3dShadow, btn3dShadowPressed, font, fs, tw, type Weight } from "@/theme";

/** The colour of text that names none. A pale page inside a dark theme sets its own. */
export const TextColor = createContext<string | null>(null);

/** Text in Playpen Sans with Tailwind-like weight. */
export function T({ w = 400, style, ...p }: TextProps & { w?: Weight }) {
  const theme = useTheme();
  const over = useContext(TextColor);
  // Playpen Sans has long tails: a tighter line than this cuts the bottom off g, j, p and y on Android.
  const flat = StyleSheet.flatten(style);
  const least = Math.ceil((flat?.fontSize ?? fs.base) * 1.45);
  const room = flat?.lineHeight && flat.lineHeight < least ? { lineHeight: least } : null;
  return <Text {...p} allowFontScaling={false} style={[{ fontFamily: font[w], color: over ?? theme.ink, fontSize: fs.base }, style, room]} />;
}

/** A page or section heading, in the theme's ink whatever colour the style asks for. */
export function OutlineText({ children, style, numberOfLines }: { children: React.ReactNode; style?: StyleProp<TextStyle>; shadow?: number; numberOfLines?: number }) {
  const theme = useTheme();
  return (
    <T w={700} numberOfLines={numberOfLines} style={[style, { color: theme.ink }]}>
      {children}
    </T>
  );
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/** framer `whileTap={{ scale }}` for anything pressable. */
export function PressScale({ to = 0.9, style, children, onPressIn, onPressOut, ...p }: PressableProps & { to?: number; style?: StyleProp<ViewStyle>; children?: React.ReactNode }) {
  const s = useSharedValue(1);
  const a = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));
  return (
    <AnimatedPressable
      {...p}
      onPressIn={(e) => {
        s.set(withSpring(to, { dampingRatio: 0.6, duration: 250 }));
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        s.set(withSpring(1, { dampingRatio: 0.5, duration: 400 }));
        onPressOut?.(e);
      }}
      style={[style, a]}
    >
      {children}
    </AnimatedPressable>
  );
}

/**
 * `.btn3d` chunky candy button: sinks 5px and its shadow shrinks while pressed.
 * `scale` adds framer's `whileTap={{ scale }}` on top.
 */
export function Btn3D({
  bg,
  style,
  children,
  disabled,
  onPress,
  silent,
  scale = 1,
  ...p
}: Omit<PressableProps, "style" | "children"> & { bg: string; style?: StyleProp<ViewStyle>; children: React.ReactNode; silent?: boolean; scale?: number }) {
  const [pressed, setPressed] = useState(false);
  const sc = useSharedValue(1);
  const sink = useSharedValue(0);
  const down = pressed && !disabled;
  const a = useAnimatedStyle(() => ({ transform: [{ translateY: sink.value }, { scale: sc.value }] }));
  return (
    <AnimatedPressable
      {...p}
      disabled={disabled}
      onPressIn={(e) => {
        setPressed(true);
        sink.set(5);
        if (scale !== 1) sc.set(withSpring(scale, { dampingRatio: 0.6, duration: 250 }));
        p.onPressIn?.(e);
      }}
      onPressOut={(e) => {
        setPressed(false);
        sink.set(0);
        if (scale !== 1) sc.set(withSpring(1, { dampingRatio: 0.5, duration: 400 }));
        p.onPressOut?.(e);
      }}
      onPress={(e) => {
        if (!silent) sounds.tap();
        onPress?.(e);
      }}
      style={[s.btn, { backgroundColor: bg, boxShadow: down ? btn3dShadowPressed : btn3dShadow }, disabled && { opacity: 0.4 }, style, a]}
    >
      {children}
    </AnimatedPressable>
  );
}

/** White label used inside the coloured `btn3d` buttons (`px-4 py-2 text-white font-bold`). */
export function BtnText({ children, style, color = tw.white }: { children: React.ReactNode; style?: StyleProp<TextStyle>; color?: string }) {
  return (
    <T w={700} style={[{ color, textAlign: "center" }, style]}>
      {children}
    </T>
  );
}

/** Simple coloured button: `${btn} bg-…` on the web. */
export function Btn({ bg, label, onPress, disabled, style, textStyle }: { bg: string; label: string; onPress?: () => void; disabled?: boolean; style?: StyleProp<ViewStyle>; textStyle?: StyleProp<TextStyle> }) {
  return (
    <Btn3D bg={bg} onPress={onPress} disabled={disabled} style={[{ paddingHorizontal: 16, paddingVertical: 8 }, style]}>
      <BtnText style={textStyle}>{label}</BtnText>
    </Btn3D>
  );
}

export function Card({ style, children }: { style?: StyleProp<ViewStyle>; children: React.ReactNode }) {
  const t = useTheme();
  // Candy sits on a chunky edge, Ocean on a soft shadow, Space has a lit rim.
  const edge = t.name === "candy" ? { boxShadow: `0 6px 0 ${t.line}` } : t.name === "ocean" ? { boxShadow: "0 8px 18px rgba(4,108,142,0.18)" } : { borderWidth: 2, borderColor: t.line };
  return <View style={[s.card, { backgroundColor: t.card }, edge, style]}>{children}</View>;
}

/** `rounded-xl border-2 border-purple-200 bg-white px-3 py-2 focus:border-purple-500` */
export function Input({ style, onFocus, onBlur, ...p }: TextInputProps) {
  const [focused, setFocused] = useState(false);
  const t = useTheme();
  return (
    <TextInput
      placeholderTextColor={t.soft}
      allowFontScaling={false}
      // Android scrolls an unfocused long value to its end; keep the start in view like the web.
      selection={focused || Platform.OS !== "android" ? undefined : { start: 0 }}
      {...p}
      onFocus={(e) => {
        setFocused(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        setFocused(false);
        onBlur?.(e);
      }}
      style={[s.input, { backgroundColor: t.card, color: t.ink, borderColor: focused ? t.main : t.line }, style]}
    />
  );
}

export function Checkbox({ checked, onChange, label, size = 20 }: { checked: boolean; onChange: (v: boolean) => void; label: React.ReactNode; size?: number }) {
  const t = useTheme();
  return (
    <Pressable
      onPress={() => {
        sounds.tap();
        onChange(!checked);
      }}
      style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
      hitSlop={6}
    >
      <View
        style={{
          width: size,
          height: size,
          borderRadius: 4,
          borderWidth: 2,
          borderColor: checked ? t.main : t.soft,
          backgroundColor: checked ? t.main : t.card,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {checked && <Icon name="check" size={size * 0.7} color={t.onMain} />}
      </View>
      <View style={{ flexShrink: 1 }}>{typeof label === "string" ? <T>{label}</T> : label}</View>
    </Pressable>
  );
}

const s = StyleSheet.create({
  btn: { borderRadius: 24, alignItems: "center", justifyContent: "center" },
  card: { borderRadius: 28 },
  input: {
    borderRadius: 14,
    borderWidth: 2,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontFamily: font[400],
    fontSize: fs.base,
  },
});

/** "12" with our star drawing after it. */
export function Stars({ children, size = 16, color, w = 700, style }: { children: React.ReactNode; size?: number; color?: string; w?: Weight; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 4 }, style]}>
      <T w={w} style={[{ fontSize: size, lineHeight: size * 1.35 }, color ? { color } : null]}>
        {children}
      </T>
      <Art name="star" size={size * 1.15} />
    </View>
  );
}
