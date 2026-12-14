import { memo, useEffect } from "react";
import { Image, StyleSheet, View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import { source, useLibrary, type Layer, type Motion, type Picture } from "./library";

type Moving = Extract<Layer, { move: string[] }>;

/** A story picture made of images (webapp/scripts/story-pack.mjs). Its parts move while `live`. */
export default memo(function Scene({ picture, width, live }: { picture: Picture; width: number; live?: boolean }) {
  return (
    <View style={{ width, height: (width * picture.h) / picture.w, overflow: "hidden" }}>
      <Layers layers={picture.layers} k={width / picture.w} live={!!live} />
    </View>
  );
});

function Layers({ layers, k, live }: { layers: Layer[]; k: number; live: boolean }) {
  const motions = useLibrary((s) => s.motions);
  return layers.map((l, i) => {
    if ("img" in l) return <Image key={i} source={source(l.img, "webp")} fadeDuration={0} style={{ position: "absolute", left: l.x * k, top: l.y * k, width: l.w * k, height: l.h * k }} />;
    const motion = l.move.map((m) => motions[m]).find(Boolean);
    return motion && live ? <Mover key={i} layer={l} motion={motion} k={k} /> : <Layers key={i} layers={l.layers} k={k} live={live} />;
  });
}

function Mover({ layer, motion, k }: { layer: Moving; motion: Motion; k: number }) {
  const { delay, sx: ax, sy: ay, box } = layer;
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(0);
    t.set(withRepeat(withTiming(1, { duration: motion.d * 1000, easing: Easing.linear }), -1, motion.alternate));
  }, [motion, t]);

  const style = useAnimatedStyle(() => {
    const p = (t.get() + 1 - ((delay / motion.d) % 1)) % 1;
    const f = motion.frames;
    let i = 0;
    while (i < f.length - 2 && p > f[i + 1].at) i++;
    const a = f[i];
    const b = f[i + 1];
    let q = Math.min(1, Math.max(0, (p - a.at) / (b.at - a.at || 1)));
    // CSS eases each step between two key frames.
    q = motion.ease === "linear" ? q : motion.ease === "in" ? q * q : motion.ease === "out" ? 1 - (1 - q) * (1 - q) : q * q * (3 - 2 * q);
    const mix = (u: number | undefined, v: number | undefined, base: number) => (u ?? base) + ((v ?? base) - (u ?? base)) * q;
    const flip = Math.sign(ax * ay) || 1;
    return {
      opacity: mix(a.o, b.o, 1),
      transform: [
        { translateX: mix(a.x, b.x, 0) * ax * k },
        { translateY: mix(a.y, b.y, 0) * ay * k },
        { rotate: `${mix(a.r, b.r, 0) * flip}deg` },
        { skewX: `${mix(a.skx, b.skx, 0) * flip}deg` },
        { scaleX: mix(a.sx, b.sx, 1) },
        { scaleY: mix(a.sy, b.sy, 1) },
      ],
    };
  });

  // CSS "transform-box: fill-box": the point to turn about comes from the part's own box.
  const [ox, oy] = motion.origin ?? [0.5, 1];
  return (
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { transformOrigin: [(box[0] + box[2] * ox) * k, (box[1] + box[3] * oy) * k, 0] }, style]}>
      <Layers layers={layer.layers} k={k} live />
    </Animated.View>
  );
}
