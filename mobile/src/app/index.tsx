import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { BackHandler, ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withDelay, withSpring } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { pinFor, totalStars } from "@shared/rules";
import type { Kid } from "@shared/types";
import Art, { Icon, plain } from "@/art";
import PinPad from "@/components/PinPad";
import ThemePicker, { ThemeButton } from "@/components/ThemePicker";
import { PageHeader } from "@/components/page";
import SkyBackground from "@/components/SkyBackground";
import { Btn3D, BtnText, Card, Stars, T } from "@/components/ui";
import { useTheme } from "@/lib/theme";
import { kf, useLoop } from "@/lib/anim";
import { burst, sounds } from "@/lib/fx";
import { setActiveKid, useData } from "@/lib/store";
import { fs, spring } from "@/theme";

export default function Home() {
  const data = useData()!;
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [picked, setPicked] = useState<Kid | null>(null);
  const [themes, setThemes] = useState(false);
  const t = useTheme();

  // Coming back home (🏠, back button, reopening the app) logs the child out, so the PIN is always asked.
  useFocusEffect(useCallback(() => setActiveKid(null), []));

  const pick = (kid: Kid) => {
    sounds.open();
    setPicked(kid);
  };

  const closePin = () => {
    sounds.close();
    setPicked(null);
  };

  const submit = (pin: string) => {
    if (!picked || pin !== pinFor(picked.birthdate)) return false;
    burst();
    return true;
  };

  const enter = () => {
    if (!picked) return;
    setActiveKid(picked.id);
    setPicked(null);
    router.push({ pathname: "/kid/[id]", params: { id: picked.id } });
  };

  const bob = useLoop(2500);
  const starStyle = useAnimatedStyle(() => ({ transform: [{ translateY: kf(bob.value, [0, -10, 0]) }, { rotate: `${kf(bob.value, [0, -6, 6, 0])}deg` }] }));
  // The PIN page is closed by the phone's own back button too.
  useEffect(() => {
    if (!picked) return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => (setPicked(null), true));
    return () => sub.remove();
  }, [picked]);
  // Two per row on phones, three on wider screens (web: w-1/2, sm:w-1/3).
  const cols = width >= 640 ? 3 : 2;
  const cardW = (Math.min(width, 896) - 32 - 16 * (cols - 1)) / cols;

  return (
    <View style={{ flex: 1 }}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: insets.top + 68 }} contentContainerStyle={{ flexGrow: 1, alignItems: "center", paddingHorizontal: 16, paddingBottom: insets.bottom + 24 }}>
        <Animated.View style={starStyle}>
          <Art name="star" size={96} />
        </Animated.View>
        <T w={700} style={{ marginTop: 8, fontSize: fs["3xl"], lineHeight: fs["3xl"] * 1.3, textAlign: "center" }}>
          Who is playing?
        </T>

        {data.kids.length === 0 ? (
          <Card style={{ marginTop: 40, maxWidth: 448, padding: 32, alignItems: "center" }}>
            <Art name="wave" size={88} />
            <T w={600} style={{ marginTop: 12, fontSize: fs.xl, textAlign: "center" }}>
              Welcome! Ask a grown-up to add players first.
            </T>
            <Btn3D bg={t.main} onPress={() => router.push("/parent")} style={{ marginTop: 24, paddingHorizontal: 24, paddingVertical: 12 }}>
              <BtnText color={t.onMain} style={{ fontSize: fs.xl }}>
                Set up Star Jar
              </BtnText>
            </Btn3D>
          </Card>
        ) : (
          <View style={{ marginTop: 40, width: "100%", maxWidth: 896, flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 16 }}>
            {data.kids.map((kid, i) => (
              <KidButton key={kid.id} kid={kid} i={i} width={cardW} stars={totalStars(data.entries.filter((e) => e.kidId === kid.id))} onPress={() => pick(kid)} />
            ))}
          </View>
        )}
        <View style={{ flexGrow: 1, minHeight: 32 }} />
        <Btn3D bg={t.card} onPress={() => router.push("/parent")} style={{ flexDirection: "row", gap: 8, paddingHorizontal: 22, paddingVertical: 10 }}>
          <Icon name="lock" size={18} color={t.ink} />
          <BtnText color={t.ink} style={{ fontSize: fs.base }}>
            Grown-ups
          </BtnText>
        </Btn3D>
      </ScrollView>

      <View style={{ position: "absolute", left: 16, top: insets.top + 16 }}>
        <ThemeButton onPress={() => setThemes(true)} />
      </View>
      <ThemePicker open={themes} kidId="" onClose={() => setThemes(false)} />

      {picked && (
        <Animated.View entering={FadeIn.duration(150)} style={[StyleSheet.absoluteFill, { zIndex: 40 }]}>
          <SkyBackground />
          <View style={{ paddingHorizontal: 16, paddingTop: insets.top + 8 }}>
            <PageHeader title={`Hi ${plain(picked.name)}!`} onBack={closePin} />
          </View>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 16, paddingBottom: insets.bottom + 12 }}>
            <View style={{ flexGrow: 1, alignItems: "center", justifyContent: "center", gap: 16 }}>
              <View style={{ width: 124, height: 124, borderRadius: 62, alignItems: "center", justifyContent: "center", backgroundColor: picked.color }}>
                <Art emoji={picked.avatar} size={96} />
              </View>
              <T w={700} style={{ fontSize: fs.xl }}>
                Your birthday code
              </T>
              <PinPad big onSubmit={submit} onUnlock={enter} hint="Day and month" />
            </View>
          </ScrollView>
        </Animated.View>
      )}
    </View>
  );
}

function KidButton({ kid, i, width, stars, onPress }: { kid: Kid; i: number; width: number; stars: number; onPress: () => void }) {
  const y = useSharedValue(80);
  const o = useSharedValue(0);
  useEffect(() => {
    y.value = withDelay(200 + i * 120, withSpring(0, spring(0.5)));
    o.value = withDelay(200 + i * 120, withSpring(1, spring(0)));
  }, [y, o, i]);
  const enter = useAnimatedStyle(() => ({ opacity: o.value, transform: [{ translateY: y.value }] }));
  const bob = useLoop(1600, i * 300);
  const bobStyle = useAnimatedStyle(() => ({ transform: [{ translateY: kf(bob.value, [0, -8, 0]) }] }));
  const t = useTheme();

  return (
    <Animated.View style={[{ width }, enter]}>
      <Btn3D bg={t.card} scale={0.9} onPress={onPress} silent style={{ padding: 16, borderWidth: 4, borderColor: kid.color }}>
        <Animated.View style={[{ width: 96, height: 96, borderRadius: 48, alignItems: "center", justifyContent: "center", backgroundColor: t.bg }, bobStyle]}>
          <Art emoji={kid.avatar} size={76} />
        </Animated.View>
        <T w={700} numberOfLines={1} style={{ marginTop: 12, width: "100%", textAlign: "center", fontSize: fs["2xl"], }}>
          {plain(kid.name)}
        </T>
        <Stars size={fs.lg}>{stars}</Stars>
      </Btn3D>
    </Animated.View>
  );
}
