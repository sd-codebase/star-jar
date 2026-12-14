import * as SecureStore from "expo-secure-store";
import { Redirect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { BackHandler, Pressable, ScrollView, StyleSheet, useWindowDimensions, View, type GestureResponderEvent } from "react-native";
import Animated, { FadeIn, FadeOut, useAnimatedStyle, useSharedValue, withDelay, withSpring, ZoomIn, ZoomOut } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { badMessage, goodMessage } from "@shared/messages";
import { checkTap, dayKey, formatWait, isToday, nextMilestone, totalStars } from "@shared/rules";
import type { Activity, Entry, Milestone } from "@shared/types";
import Art, { Icon, plain } from "@/art";
import ThemePicker, { ThemeButton } from "@/components/ThemePicker";
import TaskRow from "@/components/TaskRow";
import { PageHeader, RoundButton, TabBar } from "@/components/page";
import FeedbackOverlay, { type Feedback } from "@/components/FeedbackOverlay";
import JourneyMap from "@/components/JourneyMap";
import MilestoneOverlay from "@/components/MilestoneOverlay";
import PinPad from "@/components/PinPad";
import StarJar from "@/components/StarJar";
import { Card, Stars, T } from "@/components/ui";
import { useTheme } from "@/lib/theme";
import { burst, sounds } from "@/lib/fx";
import { checkParentPin, logActivity, removeEntry, uid, useData, useStore } from "@/lib/store";
import { fs, spring } from "@/theme";

function useNow(ms = 1000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}

type View_ = "jar" | "road" | "week";

export default function KidScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const [themes, setThemes] = useState(false);
  const data = useData()!;
  const activeKidId = useStore((s) => s.activeKidId);
  const now = useNow();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [queue, setQueue] = useState<Milestone[]>([]);
  const [showMilestone, setShowMilestone] = useState(false);
  const [removing, setRemoving] = useState<Entry | null>(null);
  const [view, setView] = useState<View_>("jar");
  // The phone's back button goes from the road or the week back to the jar.
  useEffect(() => {
    if (view === "jar") return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => (setView("jar"), true));
    return () => sub.remove();
  }, [view]);
  // One tap at a time: the server decides, so a second tap must wait for the first answer.
  const tapping = useRef(false);

  const closeRemove = () => {
    sounds.close();
    setRemoving(null);
  };

  const closeFeedback = useCallback(() => {
    setFeedback(null);
    setShowMilestone(true);
  }, []);

  const kid = data.kids.find((k) => k.id === id);
  // Gifts unlocked while the child was away (a parent's bonus) are celebrated on the next visit.
  const unlockedIds = Object.keys(kid?.unlocked ?? {}).sort().join(",");
  useEffect(() => {
    if (!kid) return;
    const key = `seen.${kid.id}`.replace(/[^\w.-]/g, "_");
    void (async () => {
      const seen = await SecureStore.getItemAsync(key).catch(() => null);
      const ids = unlockedIds ? unlockedIds.split(",") : [];
      await SecureStore.setItemAsync(key, ids.join(",")).catch(() => {});
      // Nothing saved yet: remember what is there without replaying old gifts.
      if (seen === null) return;
      const known = new Set(seen.split(","));
      const fresh = data.milestones.filter((m) => ids.includes(m.id) && !known.has(m.id));
      if (!fresh.length) return;
      setQueue((q) => [...q, ...fresh.filter((m) => !q.some((x) => x.id === m.id))]);
      setShowMilestone(true);
    })();
    // Only a change in what is unlocked matters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kid?.id, unlockedIds]);
  // Only the child who just entered their PIN on Home may be here.
  if (!kid || activeKidId !== id) return <Redirect href="/" />;

  const entries = data.entries.filter((e) => e.kidId === kid.id);
  const total = totalStars(entries);
  const { next } = nextMilestone(data.milestones, total, kid.unlocked);
  const progress = next ? total / next.points : 1;
  const today = entries.filter((e) => isToday(e.at, now)).sort((a, b) => b.at - a.at);
  const todayStars = today.reduce((s, e) => s + e.points, 0);
  const kidActivities = data.activities.filter((a) => !a.parentOnly);
  const good = kidActivities.filter((a) => a.kind === "good");
  const bad = kidActivities.filter((a) => a.kind === "bad");
  const sortedMilestones = [...data.milestones].sort((a, b) => a.points - b.points);

  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (6 - i));
    const key = dayKey(d.getTime());
    const stars = entries.filter((e) => dayKey(e.at) === key && e.points > 0).reduce((s, e) => s + e.points, 0);
    return { label: d.toLocaleDateString(undefined, { weekday: "short" }), stars, isToday: i === 6 };
  });
  const weekMax = Math.max(20, ...week.map((w) => w.stars));

  const tap = async (activity: Activity, e: GestureResponderEvent) => {
    if (tapping.current) return;
    tapping.current = true;
    const at = { x: e.nativeEvent.pageX / width, y: e.nativeEvent.pageY / height };
    const res = await logActivity(kid.id, activity.id).finally(() => (tapping.current = false));
    if (!res) return;
    if (!res.ok) {
      const c = res.check;
      const text =
        c.reason === "daily"
          ? `${activity.name}: already ${data.settings.maxPerDay} times today! Come back tomorrow.`
          : c.reason === "same"
            ? `Wait ${formatWait(c.waitMs)} to tap ${activity.name} again.`
            : `Take a tiny break! Try again in ${formatWait(c.waitMs)}.`;
      sounds.notYet();
      setFeedback({ id: uid(), kind: "blocked", emoji: c.reason === "daily" ? "🌙" : "⏳", title: c.reason === "daily" ? "All done!" : "Wait a little!", text });
      return;
    }
    if (activity.kind === "good") {
      const m = goodMessage(kid.name);
      burst(at.x, at.y);
      sounds.good();
      setFeedback({ id: uid(), kind: "good", emoji: activity.emoji, points: activity.points, ...m });
    } else {
      const m = badMessage(kid.name);
      sounds.bad();
      setFeedback({ id: uid(), kind: "bad", emoji: activity.emoji, points: activity.points, ...m });
    }
    if (res.unlocked.length) {
      setShowMilestone(false);
      setQueue((q) => [...q, ...res.unlocked.filter((m) => !q.some((x) => x.id === m.id))]);
    }
  };

  const home = () => {
    sounds.close();
    router.back();
  };
  // Days in a row with stars, counting back from today (or yesterday, before today's first).
  const starDays = new Set(entries.filter((e) => e.points > 0).map((e) => dayKey(e.at)));
  let streak = 0;
  for (const d = new Date(now); ; d.setDate(d.getDate() - 1)) {
    if (starDays.has(dayKey(d.getTime()))) streak++;
    else if (dayKey(d.getTime()) !== dayKey(now)) break;
  }

  const row = (a: Activity) => (
    <TaskRow key={a.id} activity={a} maxPerDay={data.settings.maxPerDay} doneToday={today.filter((e) => e.activityId === a.id).length} check={checkTap(entries, a, data.settings, now)} onTap={(e) => void tap(a, e)} />
  );
  const open = (v: View_) => {
    sounds.open();
    setView(v);
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 16, paddingTop: insets.top + 8, paddingBottom: 10, width: "100%", maxWidth: 640, alignSelf: "center" }}>
        {view === "jar" ? (
            <PageHeader
              title={`Hi ${plain(kid.name)}!`}
              subtitle={streak > 1 ? `${streak} days in a row` : undefined}
              left={
                <RoundButton label="Who is playing" onPress={home}>
                  <Art emoji={kid.avatar} size={36} />
                </RoundButton>
              }
            >
              <View style={{ borderRadius: 999, backgroundColor: theme.card, paddingHorizontal: 12, paddingVertical: 8 }}>
                <Stars size={17}>{total}</Stars>
              </View>
              <ThemeButton onPress={() => setThemes(true)} />
            </PageHeader>
        ) : view === "road" ? (
            <PageHeader title="My Treasure Road" subtitle={`${total} stars so far`} onBack={() => open("jar")} />
        ) : (
            <PageHeader title="My week" subtitle={plain(kid.name)} onBack={() => open("jar")} />
        )}
      </View>
      <ScrollView showsVerticalScrollIndicator={false} key={view} contentContainerStyle={{ width: "100%", maxWidth: 640, alignSelf: "center", paddingHorizontal: 16, paddingBottom: 32 }}>
        {view === "jar" ? (
          <>

            <Pressable accessibilityLabel="My Treasure Road" onPress={() => open("road")} style={{ marginTop: 6 }}>
              <Card style={{ flexDirection: "row", alignItems: "center", gap: 14, padding: 14 }}>
                <StarJar progress={progress} color={kid.color} width={96} />
                <View style={{ flex: 1, gap: 8 }}>
                  {next ? (
                    <>
                      <T w={700} style={{ fontSize: fs.lg }}>
                        Next gift: {plain(next.title)}
                      </T>
                      <ProgressBar progress={progress} />
                      <T w={600} style={{ fontSize: fs.sm, color: theme.soft }}>
                        {next.points - total} stars to go
                      </T>
                    </>
                  ) : (
                    <T w={700} style={{ fontSize: fs.lg }}>
                      You unlocked everything!
                    </T>
                  )}
                </View>
                <Icon name="forward" size={20} color={theme.soft} />
              </Card>
            </Pressable>

            <Heading>Today</Heading>
            {(() => {
              const c = good.concat(bad).map((x) => checkTap(entries, x, data.settings, now)).find((c) => !c.ok && c.reason !== "same" && c.reason !== "daily");
              return c && !c.ok && "waitMs" in c ? (
                <T w={600} style={{ marginTop: -6, marginBottom: 10, fontSize: fs.sm, color: theme.soft, fontVariant: ["tabular-nums"] }}>
                  Tiny break. Next tap in {formatWait(c.waitMs)}.
                </T>
              ) : null;
            })()}
            <View style={{ gap: 10 }}>{good.map(row)}</View>

            {bad.length > 0 && (
              <>
                <Heading>Oops moments</Heading>
                <T w={600} style={{ marginTop: -6, marginBottom: 10, fontSize: fs.sm, color: theme.soft }}>
                  Being honest is brave! Tap if this happened.
                </T>
                <View style={{ gap: 10 }}>{bad.map(row)}</View>
              </>
            )}

            <View style={{ marginTop: 24, gap: 10 }}>
              <LinkRow art="star" label="My week" hint={`Today: ${todayStars >= 0 ? `+${todayStars}` : todayStars} stars`} onPress={() => open("week")} />
              <LinkRow art="gift" label="My treasure road" hint={`${Object.keys(kid.unlocked).length} of ${data.milestones.length} unlocked`} onPress={() => open("road")} />
            </View>
          </>
        ) : view === "road" ? (
          <>
            <View style={{ marginTop: 6 }}>
              <JourneyMap kid={kid} milestones={data.milestones} total={total} />
            </View>

            <Heading>My badges</Heading>
            <View style={{ gap: 10 }}>
              {sortedMilestones.map((m) => {
                const got = !!kid.unlocked[m.id];
                return (
                  <Card key={m.id} style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 12 }}>
                    <View style={{ opacity: got ? 1 : 0.4 }}>
                      <Art emoji={m.badge} size={48} />
                    </View>
                    <View style={{ flex: 1, gap: 4 }}>
                      <T w={700}>{plain(m.title)}</T>
                      <T w={600} style={{ fontSize: fs.sm, color: theme.soft }}>
                        {m.points} stars{m.gift ? (got ? (kid.giftsGiven[m.id] ? " · gift received" : " · gift waiting") : " · gift") : ""}
                      </T>
                      {!got && <ProgressBar progress={Math.min(1, total / m.points)} />}
                    </View>
                    <Icon name={got ? "check" : "lock"} size={20} color={got ? theme.main : theme.soft} />
                  </Card>
                );
              })}
            </View>
          </>
        ) : (
          <>
            <Card style={{ marginTop: 6, height: 224, flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: 8, padding: 16 }}>
              {week.map((w, i) => (
                <View key={i} style={{ flex: 1, height: "100%", alignItems: "center", justifyContent: "flex-end" }}>
                  <T w={700} style={{ fontSize: fs.sm }}>
                    {w.stars}
                  </T>
                  <WeekBar pct={w.stars / weekMax} i={i} color={w.isToday ? kid.color : theme.main} />
                  <T w={w.isToday ? 700 : 400} style={{ marginTop: 4, fontSize: fs.sm, color: w.isToday ? theme.ink : theme.soft }}>
                    {w.label}
                  </T>
                </View>
              ))}
            </Card>

            <Heading>What I did today</Heading>
            {today.length === 0 ? (
              <Card style={{ padding: 16 }}>
                <T w={600} style={{ textAlign: "center", color: theme.soft }}>
                  Nothing yet. Tap something on your jar page to start!
                </T>
              </Card>
            ) : (
              <View style={{ gap: 10 }}>
                {today.map((e) => (
                  <Card key={e.id} style={{ flexDirection: "row", alignItems: "center", gap: 10, padding: 10 }}>
                    <Art emoji={e.emoji} size={36} />
                    <View style={{ flex: 1 }}>
                      <T w={700}>{plain(e.name)}</T>
                      <T style={{ fontSize: fs.sm, color: theme.soft }}>{new Date(e.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</T>
                    </View>
                    <Stars size={14}>{e.points > 0 ? `+${e.points}` : e.points}</Stars>
                    <Pressable accessibilityLabel={`Remove ${plain(e.name)}`} onPress={() => setRemoving(e)} hitSlop={8} style={{ flexDirection: "row", borderRadius: 999, backgroundColor: theme.line, padding: 8 }}>
                      <Icon name="lock" size={14} color={theme.ink} />
                      <Icon name="close" size={14} color={theme.ink} />
                    </Pressable>
                  </Card>
                ))}
              </View>
            )}
          </>
        )}
      </ScrollView>
      <TabBar current="jar" />

      {removing && (
        <Animated.View entering={FadeIn} exiting={FadeOut} style={[StyleSheet.absoluteFill, { zIndex: 40 }]}>
          <Pressable onPress={closeRemove} style={[StyleSheet.absoluteFill, { alignItems: "center", justifyContent: "center", padding: 16, backgroundColor: "rgba(59,7,100,0.6)" }]}>
            <Animated.View entering={ZoomIn.springify().damping(14)} exiting={ZoomOut}>
              <Pressable onPress={() => {}}>
                <Card style={{ alignItems: "center", padding: 20 }}>
                  <Pressable onPress={closeRemove} hitSlop={12} style={{ position: "absolute", right: 16, top: 12 }}>
                    <Icon name="close" size={28} color={theme.soft} />
                  </Pressable>
                  <Art name="lock-key" size={52} />
                  <T w={700} style={{ marginTop: 4, textAlign: "center", fontSize: fs["2xl"] }}>
                    Grown-ups only
                  </T>
                  <T w={600} style={{ marginTop: 4, textAlign: "center", color: theme.soft }}>
                    Remove {plain(removing.name)} ({removing.points > 0 ? `+${removing.points}` : removing.points})?
                  </T>
                  <View style={{ marginTop: 12 }}>
                    <PinPad
                      hint="Enter parent PIN"
                      onSubmit={async (pin) => {
                        if (!(await checkParentPin(pin).catch(() => false))) return false;
                        if (await removeEntry(removing.id, pin)) setRemoving(null);
                        return true;
                      }}
                    />
                  </View>
                </Card>
              </Pressable>
            </Animated.View>
          </Pressable>
        </Animated.View>
      )}

      <ThemePicker open={themes} kidId={kid.id} onClose={() => setThemes(false)} />

      <FeedbackOverlay feedback={feedback} onClose={closeFeedback} />
      <MilestoneOverlay milestone={showMilestone && !feedback ? (queue[0] ?? null) : null} kidName={kid.name} onDone={() => setQueue((q) => q.slice(1))} />
    </View>
  );
}

const Heading = ({ children }: { children: React.ReactNode }) => (
  <T w={700} style={{ marginTop: 22, marginBottom: 10, fontSize: fs.xl }}>
    {children}
  </T>
);

function LinkRow({ art, label, hint, onPress }: { art: string; label: string; hint: string; onPress: () => void }) {
  const t = useTheme();
  return (
    <Pressable accessibilityLabel={label} onPress={onPress}>
      <Card style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 12 }}>
        <Art name={art} size={40} />
        <View style={{ flex: 1 }}>
          <T w={700}>{label}</T>
          <T w={600} style={{ fontSize: fs.sm, color: t.soft }}>{hint}</T>
        </View>
        <Icon name="forward" size={20} color={t.soft} />
      </Card>
    </Pressable>
  );
}

function ProgressBar({ progress }: { progress: number }) {
  const w = useSharedValue(0);
  useEffect(() => {
    w.value = withSpring(progress > 0 ? Math.max(5, progress * 100) : 0, spring(0.3, 1200));
  }, [w, progress]);
  const style = useAnimatedStyle(() => ({ width: `${w.value}%` }));
  return (
    <View style={{ height: 18, width: "100%", overflow: "hidden", borderRadius: 999, borderWidth: 3, borderColor: "#2b1055", backgroundColor: "#ffffff" }}>
      <Animated.View style={[{ height: "100%", borderRadius: 999, backgroundImage: "linear-gradient(90deg,#ffbe0b,#fb5607,#ff006e,#8338ec)" }, style]} />
    </View>
  );
}

function WeekBar({ pct, i, color }: { pct: number; i: number; color: string }) {
  const h = useSharedValue(0);
  useEffect(() => {
    h.value = withDelay(i * 70, withSpring(pct * 100, spring(0.4)));
  }, [h, pct, i]);
  const style = useAnimatedStyle(() => ({ height: `${h.value}%` }));
  return (
    <View style={{ width: "100%", flex: 1, justifyContent: "flex-end" }}>
      <Animated.View style={[{ width: "100%", minHeight: 4, borderTopLeftRadius: 12, borderTopRightRadius: 12, backgroundColor: color }, style]} />
    </View>
  );
}
