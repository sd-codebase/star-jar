import { StyleSheet, useWindowDimensions, View } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import Svg, { Circle, Ellipse, Path } from "react-native-svg";
import { kf, useLoop } from "@/lib/anim";
import { useTheme, type ThemeName } from "@/lib/theme";

/** The picture behind every page: sweets for Candy Pop, water for Ocean Splash, stars for Space Night. */
export default function SkyBackground() {
  const t = useTheme();
  const { width, height } = useWindowDimensions();
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: t.bg }]}>
      {/* Kept as one picture, so the moving dots above it don't redraw it every frame. */}
      <View renderToHardwareTextureAndroid shouldRasterizeIOS style={StyleSheet.absoluteFill}>
        <Svg width={width} height={height} viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">
          <Scene name={t.name} />
        </Svg>
      </View>
      {FLOATERS.map((f, i) => (
        <Floater key={i} {...f} name={t.name} />
      ))}
    </View>
  );
}

function Scene({ name }: { name: ThemeName }) {
  if (name === "ocean")
    return (
      <>
        <Path d="M0 0h390v110c-60 40-130-20-200 10S60 165 0 125z" fill="#BDE9F5" />
        <Path d="M0 786c60-30 130 20 200-5s130-30 190-5v68H0z" fill="#BDE9F5" />
      </>
    );
  if (name === "space")
    return (
      <>
        {Array.from({ length: 46 }, (_, i) => (
          <Circle key={i} cx={(i * 97) % 390} cy={(i * 173 + 31) % 844} r={1 + (i % 3) * 0.6} fill="#FFFFFF" opacity={0.35 + (i % 4) * 0.15} />
        ))}
        <Circle cx={6} cy={700} r={64} fill="#1F2E66" />
        <Ellipse cx={382} cy={150} rx={62} ry={14} fill="none" stroke="#8C7BE0" strokeWidth={5} transform="rotate(-18 382 150)" />
        <Circle cx={382} cy={150} r={32} fill="#3D2F7A" />
      </>
    );
  return (
    <>
      {[[360, 70, 46], [20, 250, 28], [380, 420, 22], [30, 640, 52], [350, 760, 34], [195, 20, 16]].map(([x, y, r], i) => (
        <Circle key={i} cx={x} cy={y} r={r} fill="#FFCBE4" />
      ))}
    </>
  );
}

const FLOATERS = Array.from({ length: 6 }, (_, i) => ({
  left: (i * 83 + 9) % 92,
  top: (i * 47 + 11) % 90,
  size: 8 + ((i * 5) % 12),
  dur: (5 + (i % 5)) * 1000,
  delay: i * 400,
}));

const DOTS = ["#FF8AB8", "#FFD23F", "#8ED8C8", "#B79CFF"];

function Floater({ left, top, size, dur, delay, name }: (typeof FLOATERS)[number] & { name: ThemeName }) {
  const p = useLoop(dur, delay);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: kf(p.value, [0, -24, 0]) }, { scale: kf(p.value, [1, 1.15, 1]) }] }));
  const look =
    name === "ocean"
      ? { borderWidth: 3, borderColor: "#8FD3E8" }
      : name === "space"
        ? { backgroundColor: "#FFD54A", opacity: 0.55, width: size / 2, height: size / 2 }
        : { backgroundColor: DOTS[size % DOTS.length], opacity: 0.6 };
  return <Animated.View style={[{ position: "absolute", left: `${left}%`, top: `${top}%`, width: size, height: size, borderRadius: size }, look, style]} />;
}
