import Art from "@/art";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, ScrollView, Switch, TextInput, View } from "react-native";
import Constants from "expo-constants";
import { T } from "@/components/ui";
import { ACTIVITIES } from "@/learn/registry";
import { FACES, removeChild, saveChild, setReading, useAdded, useChild, useProgress, useReading, type Child } from "@/learn/store";
import { C, Screen } from "@/learn/ui";
import { isRightAnswer, makeSum } from "@learn/app/parent-sum";
import { totalStars } from "@learn/shared/progress-merge";

const input = { borderWidth: 2, borderColor: C.line, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, fontSize: 20, color: C.ink, backgroundColor: C.card, fontFamily: "PlaypenSans_500Medium" } as const;

function Button({ label, onPress, color = C.go, text = "#fff", middle }: { label: string; onPress: () => void; color?: string; text?: string; middle?: boolean }) {
  return (
    <Pressable onPress={onPress} style={{ alignSelf: middle ? "center" : "flex-start", borderRadius: 999, backgroundColor: color, paddingHorizontal: 18, paddingVertical: 10 }}>
      <T w={700} style={{ color: text, fontSize: 16 }}>{label}</T>
    </Pressable>
  );
}

/** A grown-up answers a sum like 347 + 6, then sees the children, the sound switch and progress. */
export default function GrownUps() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  return (
    <Screen paper="sheet" title="Grown-ups" onBack={() => router.back()}>
      {open ? <Pages /> : <SumLock onOpen={() => setOpen(true)} />}
    </Screen>
  );
}

function SumLock({ onOpen }: { onOpen: () => void }) {
  const [sum, setSum] = useState(() => makeSum());
  const [answer, setAnswer] = useState("");
  const [wrong, setWrong] = useState(false);
  const check = () => {
    if (!answer) return;
    if (isRightAnswer(sum, answer)) return onOpen();
    setWrong(true);
    setAnswer("");
    setSum((s) => makeSum(Math.random, s));
  };
  // At the top of the page, so the number keyboard does not cover the button.
  return (
    <View style={{ alignSelf: "stretch", flex: 1, paddingTop: 12 }}>
      <View style={{ gap: 12, backgroundColor: C.card, borderRadius: 22, padding: 20 }}>
      <T w={600} style={{ fontSize: 17, color: C.ink, textAlign: "center" }}>For grown-ups. What is this sum?</T>
      <T w={700} style={{ fontSize: 34, color: C.ink, textAlign: "center" }}>{sum.a} + {sum.b} = ?</T>
      <TextInput accessibilityLabel="Answer" keyboardType="number-pad" maxLength={4} value={answer} onChangeText={(v) => setAnswer(v.replace(/\D/g, ""))} onSubmitEditing={check} style={[input, { textAlign: "center" }]} />
      <Button label="Open" onPress={check} middle />
      {wrong && <T w={600} style={{ color: "#dc2626", textAlign: "center" }}>Not right. Try this new sum.</T>}
      </View>
    </View>
  );
}

const Panel = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <View style={{ alignSelf: "stretch", gap: 10, backgroundColor: C.card, borderRadius: 22, padding: 16 }}>
    <T w={700} style={{ fontSize: 20, color: C.ink }}>{title}</T>
    {children}
  </View>
);

function Pages() {
  const added = useAdded((s) => s.added);
  const sound = useReading((s) => s.sound);
  const child = useChild();
  const { progress } = useProgress();
  const [editing, setEditing] = useState<Child | "new" | null>(null);
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ alignSelf: "stretch" }} contentContainerStyle={{ gap: 14, paddingVertical: 12 }} keyboardShouldPersistTaps="handled">
      <Panel title="Children">
        <T w={500} style={{ fontSize: 14, color: C.muted }}>Star Jar children show by themselves. Others added here keep their stars on this phone.</T>
        {added.map((c) => (
          <View key={c.id} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Art emoji={c.emoji} size={36} />
            <T w={600} style={{ flex: 1, fontSize: 18, color: C.ink }}>{c.name}</T>
            <Button label="Change" color="#eef2ff" text={C.ink} onPress={() => setEditing(c)} />
            <Button
              label="Remove"
              color="#fee2e2"
              text="#b91c1c"
              onPress={() =>
                Alert.alert(`Remove ${c.name}?`, "Their stars, hearts and stories will be deleted. This cannot be undone.", [
                  { text: "Cancel", style: "cancel" },
                  { text: "Remove", style: "destructive", onPress: () => removeChild(c.id) },
                ])
              }
            />
          </View>
        ))}
        {editing ? <ChildForm key={editing === "new" ? "new" : editing.id} start={editing === "new" ? undefined : editing} done={() => setEditing(null)} /> : <Button label="＋ Add a child" onPress={() => setEditing("new")} />}
      </Panel>
      <Panel title="Sound">
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <T w={500} style={{ flex: 1, fontSize: 15, color: C.ink }}>Sounds: right and wrong sounds, the win tune and story voices</T>
          <Switch value={sound} onValueChange={(v) => setReading({ sound: v })} />
        </View>
      </Panel>
      <Panel title={`Progress of ${child.name}`}>
        <T w={600} style={{ fontSize: 16, color: C.ink }}>Play stars: {totalStars(progress)}</T>
        {ACTIVITIES.filter((a) => progress.games[a.id]).map((a) => (
          <View key={a.id} style={{ flexDirection: "row", gap: 8 }}>
            <T w={500} style={{ flex: 1, color: C.ink }}>{a.title}</T>
            <T w={500} style={{ color: C.muted }}>{Object.keys(progress.games[a.id].levels).length} / 10 levels</T>
          </View>
        ))}
      </Panel>
      <T w={500} style={{ fontSize: 13, color: C.muted, textAlign: "center" }}>App version {Constants.expoConfig?.version}</T>
    </ScrollView>
  );
}

function ChildForm({ start, done }: { start?: Child; done: () => void }) {
  const [name, setName] = useState(start?.name ?? "");
  const [emoji, setEmoji] = useState(start?.emoji ?? FACES[0]);
  const [error, setError] = useState<string | null>(null);
  return (
    <View style={{ gap: 10 }}>
      <TextInput accessibilityLabel="Child's name" placeholder="Name" value={name} maxLength={30} onChangeText={(v) => (setName(v), setError(null))} style={input} />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
        {FACES.map((f) => (
          <Pressable key={f} onPress={() => setEmoji(f)} style={{ padding: 4, borderRadius: 12, borderWidth: 3, borderColor: f === emoji ? C.go : "transparent" }}>
            <Art emoji={f} size={34} />
          </Pressable>
        ))}
      </View>
      {error && <T w={600} style={{ color: "#dc2626" }}>{error}</T>}
      <View style={{ flexDirection: "row", gap: 8 }}>
        <Button
          label={start ? "Save" : "Add child"}
          onPress={() => {
            const no = saveChild(name, emoji, start?.id);
            if (no) setError(no);
            else done();
          }}
        />
        <Button label="Cancel" color={C.line} text={C.ink} onPress={done} />
      </View>
    </View>
  );
}
