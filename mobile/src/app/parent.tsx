import { useTheme } from "@/lib/theme";
import DateTimePicker, { DateTimePickerAndroid } from "@react-native-community/datetimepicker";
import * as DocumentPicker from "expo-document-picker";
import { File, Paths } from "expo-file-system";
import { useRouter } from "expo-router";
import * as Sharing from "expo-sharing";
import { useEffect, useState } from "react";
import { ActivityIndicator, BackHandler, Alert, Image, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { FamilySnapshot, MeResponse } from "@shared/api-types";
import { AVATARS, COLORS } from "@shared/defaults";
import { isToday, pinFor, totalStars } from "@shared/rules";
import type { Activity, Entry, Kid, Milestone, Video } from "@shared/types";
import { youtubeId, youtubeThumb } from "@shared/youtube";
import Art, { Icon, noEmoji, plain } from "@/art";
import { PageHeader, RoundButton } from "@/components/page";
import PicturePicker, { BADGE_PICTURES, TASK_PICTURES } from "@/components/PicturePicker";
import { makeBackup, restoreBackup } from "@/lib/backup";
import ConnectFamily from "@/components/ConnectFamily";
import LegalLinks from "@/components/LegalLinks";
import PinPad from "@/components/PinPad";
import { Btn, Btn3D, BtnText, Card, Checkbox, Input, Stars, T } from "@/components/ui";
import { sounds } from "@/lib/fx";
import {
  acceptInvite,
  changeParentPin,
  deleteAccount,
  deleteKid,
  enterParentZone,
  fetchRemote,
  flushFamily,
  parentPinOf,
  getMe,
  giveBonus,
  inviteParent,
  lockParent,
  logActivity,
  logout,
  patchFamily,
  removeEntry,
  removeMember,
  resetFamily,
  revokeInvite,
  saveKid,
  setGiftGiven,
  uid,
  updateMyName,
  verifyParentPin,
  useData,
  useDemo,
  useStore,
} from "@/lib/store";
import { syncNow, useSync } from "@/lib/sync";
import { fs, tw } from "@/theme";

type AppData = FamilySnapshot;

const TABS = ["Players", "Tasks", "Gifts", "Log", "More"] as const;
type Tab = (typeof TABS)[number];
/** The pages listed under More. */
const MORE = [
  { id: "Family", art: "family", hint: "Save online, invite a co-parent" },
  { id: "Settings", art: "lock-key", hint: "Sound, tap limits, parent PIN, backup" },
] as const;
type More = (typeof MORE)[number]["id"] | null;

/** Native stand-in for `confirm()`. */
const confirm = (title: string, message?: string, destructive = true) =>
  new Promise<boolean>((resolve) =>
    Alert.alert(title, message, [
      { text: "Cancel", style: "cancel", onPress: () => resolve(false) },
      { text: "OK", style: destructive ? "destructive" : "default", onPress: () => resolve(true) },
    ], { cancelable: true, onDismiss: () => resolve(false) }),
  );

/** Latest family data, for edit handlers that must not work from a stale render. */
const latest = () => useStore.getState().data!;

const H2 = ({ children, color }: { children: React.ReactNode; color?: string }) => (
  <T w={700} style={[{ fontSize: fs["2xl"] }, color ? { color } : null]}>
    {children}
  </T>
);
const H3 = ({ children }: { children: React.ReactNode }) => (
  <T w={700} style={{ marginTop: 24, fontSize: fs.xl }}>
    {children}
  </T>
);
const Hint = ({ children }: { children: React.ReactNode }) => {
  const th = useTheme();
  return <T style={{ marginTop: 4, fontSize: fs.sm, color: th.soft }}>{children}</T>;
};

export default function ParentScreen() {
  const th = useTheme();
  const data = useData()!;
  const router = useRouter();
  const insets = useSafeAreaInsets();
  // Leaving the Parent Zone locks it, so coming back always asks for the PIN again.
  const unlocked = useStore((s) => s.parentUnlocked);
  const [tab, setTab] = useState<Tab>("Players");
  const [more, setMore] = useState<More>(null);
  // Until a number is verified, the family lives only on this phone.
  const demo = useDemo();
  // The phone's back button leaves a page under More before it leaves the Parent Zone.
  useEffect(() => {
    if (!more) return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => (setMore(null), true));
    return () => sub.remove();
  }, [more]);
  useEffect(
    () => () => {
      void flushFamily();
      lockParent();
    },
    [],
  );

  if (!unlocked) {
    const creating = !data.settings.hasParentPin;
    return (
      // No scrolling: the keypad sizes itself to the space between the system bars.
      <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: insets.top + 8, paddingBottom: insets.bottom + 12 }}>
        <PageHeader
          title={creating ? "Create a Parent PIN" : "Parents Only"}
          onBack={() => {
            sounds.close();
            router.back();
          }}
        />
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
          <Art name="lock-key" size={64} />
          <PinPad
            big
            hint={creating ? "Pick 4 digits the kids don't know" : "Enter parent PIN"}
            onSubmit={verifyParentPin}
            onUnlock={enterParentZone}
          />
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 16, paddingTop: insets.top + 8, paddingBottom: 10, width: "100%", maxWidth: 896, alignSelf: "center" }}>
        <PageHeader title="Parent Zone">
          <RoundButton label="Home" onPress={() => router.back()}>
            <Icon name="house" size={22} color={th.ink} />
          </RoundButton>
          <RoundButton
            label="Lock"
            onPress={() => {
              void flushFamily();
              lockParent();
            }}
          >
            <Icon name="lock" size={22} color={th.ink} />
          </RoundButton>
        </PageHeader>

        <View accessibilityRole="tablist" style={{ marginTop: 14, flexDirection: "row", gap: 6 }}>
          {TABS.map((t) => (
            <Pressable
              key={t}
              accessibilityRole="tab"
              accessibilityState={{ selected: tab === t }}
              onPress={() => {
                sounds.tap();
                setTab(t);
                setMore(null);
              }}
              style={{ flexGrow: 1, alignItems: "center", borderRadius: 999, paddingHorizontal: 6, paddingVertical: 8, borderWidth: 2, borderColor: tab === t ? th.main : th.line, backgroundColor: tab === t ? th.main : th.card }}
            >
              <T w={700} numberOfLines={1} style={{ fontSize: fs.sm, color: tab === t ? th.onMain : th.ink }}>
                {t}
              </T>
            </Pressable>
          ))}
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} key={`${tab}-${more}`} keyboardShouldPersistTaps="handled" contentContainerStyle={{ width: "100%", maxWidth: 896, alignSelf: "center", paddingHorizontal: 16, paddingBottom: 80 }} style={{ marginBottom: insets.bottom }}>

        {tab === "More" && !more ? (
          <View style={{ marginTop: 6, gap: 12 }}>
            {MORE.map((m) => (
              <Pressable key={m.id} accessibilityLabel={m.id} onPress={() => setMore(m.id)}>
                <Card style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 14 }}>
                  <Art name={m.art} size={40} />
                  <View style={{ flex: 1 }}>
                    <T w={700} style={{ fontSize: fs.lg }}>
                      {m.id}
                    </T>
                    <T style={{ fontSize: fs.sm, color: th.soft }}>{m.hint}</T>
                  </View>
                  <Icon name="forward" size={20} color={th.soft} />
                </Card>
              </Pressable>
            ))}
            {demo && <LegalLinks />}
          </View>
        ) : (
          <>
            {tab === "More" && (
              <Pressable accessibilityLabel="Back to More" onPress={() => setMore(null)} style={{ marginTop: 14, flexDirection: "row", alignItems: "center", gap: 6 }}>
                <Icon name="back" size={18} color={th.ink} />
                <T w={700}>More</T>
              </Pressable>
            )}
            <Card style={{ marginTop: 6, padding: 12 }}>
              {tab === "Players" && <KidsTab data={data} />}
              {tab === "Tasks" && <ActivitiesTab data={data} />}
              {tab === "Gifts" && <MilestonesTab data={data} />}
              {tab === "Log" && <LogTab data={data} />}
              {more === "Family" && (demo ? <ConnectFamily /> : <FamilyTab data={data} />)}
              {more === "Settings" && <SettingsTab data={data} />}
            </Card>
            {tab === "Gifts" && data.features?.videos === true && (
              <Card style={{ marginTop: 16, padding: 12 }}>
                <VideosTab data={data} />
              </Card>
            )}
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/* ---------------- Kids ---------------- */

function KidsTab({ data }: { data: AppData }) {
  const th = useTheme();
  const [editing, setEditing] = useState<{ kid: Kid; isNew: boolean } | null>(null);
  const blank = (): Kid => ({
    id: uid(),
    name: "",
    avatar: AVATARS[data.kids.length % AVATARS.length],
    color: COLORS[data.kids.length % COLORS.length],
    birthdate: "",
    unlocked: {},
    giftsGiven: {},
    createdAt: Date.now(),
  });

  const save = async (k: Kid) => {
    if (await saveKid(k, editing!.isNew)) setEditing(null);
  };

  return (
    <View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <H2>Players</H2>
        <Btn bg={tw.green500} label="+ Add child" onPress={() => setEditing({ kid: blank(), isNew: true })} />
      </View>
      <View style={{ marginTop: 16, gap: 12 }}>
        {data.kids.map((k) => (
          <View key={k.id} style={{ gap: 12, borderRadius: 16, padding: 12, backgroundColor: `${k.color}22` }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View style={{ width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center", backgroundColor: k.color }}>
              <Art emoji={k.avatar} size={42} />
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <T w={700} numberOfLines={1} style={{ fontSize: fs.xl }}>
                {k.name}
              </T>
              <T style={{ fontSize: fs.sm, color: th.ink }}>
                PIN <T w={700} style={{ fontSize: fs.sm, color: th.ink }}>{pinFor(k.birthdate)}</T>
              </T>
              <T style={{ fontSize: fs.sm, color: th.ink }}>
                {totalStars(data.entries.filter((e) => e.kidId === k.id))} stars
              </T>
            </View>
            </View>
            <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 10 }}>
            <Btn bg={tw.blue500} label="Edit" onPress={() => setEditing({ kid: k, isNew: false })} />
            <Btn
              bg={tw.red500}
              label="Delete"
              onPress={async () => {
                if (await confirm(`Delete ${k.name} and all their stars?`)) void deleteKid(k.id);
              }}
            />
            </View>
          </View>
        ))}
        {data.kids.length === 0 && <T style={{ color: th.soft }}>No players yet. Add your children!</T>}
      </View>

      {editing && <KidForm key={editing.kid.id} kid={editing.kid} onSave={save} onCancel={() => setEditing(null)} />}
    </View>
  );
}

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parseIso = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return y ? new Date(y, m - 1, d) : new Date(new Date().getFullYear() - 5, 0, 1);
};

const CALENDAR_WIDTH = 320;

/** Native date input (web: `<input type="date">`). */
function BirthdateField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const th = useTheme();
  const [iosOpen, setIosOpen] = useState(false);
  const [room, setRoom] = useState(0);
  const open = () => {
    if (Platform.OS === "android") {
      DateTimePickerAndroid.open({ value: parseIso(value), mode: "date", maximumDate: new Date(), onValueChange: (_, d) => onChange(iso(d)) });
    } else setIosOpen((o) => !o);
  };
  return (
    <View>
      <Pressable onPress={open} style={{ borderRadius: 12, borderWidth: 2, borderColor: th.line, backgroundColor: th.card, paddingHorizontal: 12, paddingVertical: 8 }}>
        <T style={{ color: value ? th.ink : th.soft }}>{value ? parseIso(value).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }) : "Pick a date"}</T>
      </Pressable>
      {iosOpen && Platform.OS === "ios" && (
        // The iOS calendar will not go narrower than this, so shrink it to fit a narrow form.
        <View onLayout={(e) => setRoom(e.nativeEvent.layout.width)}>
          <View style={{ width: CALENDAR_WIDTH, transformOrigin: "top left", transform: [{ scale: room ? Math.min(1, room / CALENDAR_WIDTH) : 1 }] }}>
            <DateTimePicker value={parseIso(value)} mode="date" display="inline" maximumDate={new Date()} onValueChange={(_, d) => onChange(iso(d))} />
          </View>
        </View>
      )}
    </View>
  );
}

function KidForm({ kid, onSave, onCancel }: { kid: Kid; onSave: (k: Kid) => Promise<void>; onCancel: () => void }) {
  const th = useTheme();
  const [k, setK] = useState(kid);
  const [saving, setSaving] = useState(false);
  const valid = !!k.name.trim() && /^\d{4}-\d{2}-\d{2}$/.test(k.birthdate);
  return (
    <View style={{ marginTop: 24, borderRadius: 16, borderWidth: 4, borderStyle: "dashed", borderColor: th.line, padding: 16 }}>
      <View style={{ gap: 12 }}>
        <View>
          <T w={600}>Name</T>
          <Input value={k.name} onChangeText={(name) => setK({ ...k, name })} maxLength={40} />
        </View>
        <View>
          <T w={600}>Birthdate (PIN = DDMM)</T>
          <BirthdateField value={k.birthdate} onChange={(birthdate) => setK({ ...k, birthdate })} />
        </View>
      </View>
      {!!k.birthdate && (
        <T style={{ marginTop: 8, color: th.ink }}>
          Login PIN: <T w={700} style={{ fontSize: fs.xl, color: th.ink }}>{pinFor(k.birthdate)}</T>
        </T>
      )}
      <T w={600} style={{ marginTop: 12 }}>
        Avatar
      </T>
      <View style={{ marginTop: 4, flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {AVATARS.map((a) => (
          <Pressable
            key={a}
            onPress={() => setK({ ...k, avatar: a })}
            style={{ width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center", backgroundColor: k.avatar === a ? th.sun : th.bg, borderWidth: k.avatar === a ? 4 : 0, borderColor: tw.purple500 }}
          >
            <Art emoji={a} size={34} />
          </Pressable>
        ))}
      </View>
      <T w={600} style={{ marginTop: 12 }}>
        Color
      </T>
      <View style={{ marginTop: 4, flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {COLORS.map((c) => (
          <Pressable key={c} onPress={() => setK({ ...k, color: c })} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: c, borderWidth: k.color === c ? 4 : 0, borderColor: th.main }} />
        ))}
      </View>
      <View style={{ marginTop: 16, flexDirection: "row", gap: 8 }}>
        <Btn
          bg={tw.green500}
          label={saving ? "Saving…" : "Save"}
          disabled={!valid || saving}
          onPress={async () => {
            setSaving(true);
            await onSave({ ...k, name: k.name.trim() });
            setSaving(false);
          }}
        />
        <Btn bg={tw.slate400} label="Cancel" onPress={onCancel} />
      </View>
    </View>
  );
}

/* ---------------- Activities ---------------- */

function ActivitiesTab({ data }: { data: AppData }) {
  const th = useTheme();
  const update = (id: string, patch: Partial<Activity>) => patchFamily({ activities: latest().activities.map((a) => (a.id === id ? { ...a, ...patch } : a)) });
  const remove = async (a: Activity) => {
    if (await confirm(`Delete "${a.name}"?`, a.custom ? "Past history keeps it." : "Past history keeps it. Built-in tasks can't be added back."))
      void patchFamily({ activities: latest().activities.filter((x) => x.id !== a.id) });
  };

  return (
    <View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <H2>Tasks</H2>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <Btn bg={tw.green500} label="+ Good" onPress={() => patchFamily({ activities: [{ id: uid(), name: "New activity", emoji: "🌟", points: 5, kind: "good", custom: true }, ...latest().activities] })} />
          <Btn bg={tw.red500} label="+ Oops" onPress={() => patchFamily({ activities: [{ id: uid(), name: "New oops", emoji: "😕", points: -5, kind: "bad", custom: true }, ...latest().activities] })} />
        </View>
      </View>
      <Hint>
        Changes save automatically. Past history keeps its old name & points. Parents only = hidden from kids (give it from Log). Built-in
        tasks (green and red) can&apos;t be edited, but you can hide or delete them. Custom ones (purple) are yours to edit or delete. Deleting only
        affects your family.
      </Hint>
      <View style={{ marginTop: 16, gap: 8 }}>
        {data.activities.map((a) =>
          a.custom ? (
            <View key={a.id} style={{ gap: 8, borderRadius: 16, padding: 8, backgroundColor: th.bg, borderWidth: 2, borderColor: th.line }}>
              <View style={{ flexDirection: "row", gap: 8 }}>
                <PicturePicker value={a.emoji} choices={TASK_PICTURES} onChange={(emoji) => update(a.id, { emoji })} />
                <Input style={{ flex: 1 }} value={noEmoji(a.name)} maxLength={60} onChangeText={(name) => update(a.id, { name })} />
              </View>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <PointsInput width={64} value={a.points} min={-100} max={100} onChange={(n) => update(a.id, { points: n, kind: n < 0 ? "bad" : "good" })} />
                <T w={700} style={{ flex: 1, fontSize: fs.sm }}>
                  {a.kind === "good" ? "good" : "oops"}
                </T>
                <Btn bg={tw.red400} label="Delete" style={{ paddingHorizontal: 12 }} onPress={() => void remove(a)} />
              </View>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <T w={700} style={{ fontSize: fs.xs, color: tw.white, backgroundColor: tw.purple600, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2, overflow: "hidden" }}>
                  Custom
                </T>
                <Checkbox checked={!!a.parentOnly} onChange={(v) => update(a.id, { parentOnly: v || undefined })} label={<T w={600} style={{ fontSize: fs.sm }}>Parents only</T>} />
              </View>
            </View>
          ) : (
            <View key={a.id} style={{ gap: 8, borderRadius: 16, padding: 10, backgroundColor: a.kind === "good" ? (th.dark ? "rgba(74,222,128,0.18)" : tw.green100) : th.dark ? "rgba(248,113,113,0.2)" : tw.red100 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                <Art emoji={a.emoji} size={40} />
                <T w={600} style={{ flex: 1 }}>
                  {a.name}
                </T>
                <T w={700}>{a.points > 0 ? `+${a.points}` : a.points}</T>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10, paddingLeft: 50 }}>
                <Checkbox checked={!!a.parentOnly} onChange={(v) => update(a.id, { parentOnly: v || undefined })} label={<T w={600} style={{ fontSize: fs.sm }}>Parents only</T>} />
                <Btn bg={tw.red400} label="Delete" style={{ paddingHorizontal: 12 }} onPress={() => void remove(a)} />
              </View>
            </View>
          ),
        )}
      </View>
    </View>
  );
}

/* ---------------- Videos ---------------- */

function VideosTab({ data }: { data: AppData }) {
  const th = useTheme();
  const [link, setLink] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const add = async () => {
    const yt = youtubeId(link);
    if (!yt) return setError("That doesn't look like a YouTube link.");
    if (latest().videos.some((v) => v.youtubeId === yt)) return setError("That video is already added.");
    setBusy(true);
    setError("");
    try {
      // YouTube's oEmbed answers with the title, and refuses videos that can't be played in other apps.
      const res = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${yt}`)}`);
      if (res.status === 401 || res.status === 403) return setError("The owner doesn't allow this video to play in other apps. Pick another one.");
      if (res.status === 404) return setError("Video not found (it may be private or deleted).");
      const title = res.ok ? String(((await res.json()) as { title?: string }).title ?? "").slice(0, 100) : "";
      patchFamily({ videos: [{ id: uid(), youtubeId: yt, title: title || "New video" }, ...latest().videos] });
      setLink("");
    } catch {
      setError("Couldn't reach YouTube. Check your internet and try again.");
    } finally {
      setBusy(false);
    }
  };

  const update = (id: string, patch: Partial<Video>) => patchFamily({ videos: latest().videos.map((v) => (v.id === id ? { ...v, ...patch } : v)) });
  const remove = async (v: Video) => {
    if (await confirm(`Remove "${v.title}"?`)) patchFamily({ videos: latest().videos.filter((x) => x.id !== v.id) });
  };

  return (
    <View>
      <H2>Videos</H2>
      <Hint>
        Paste a YouTube link (youtube.com, youtu.be or Shorts). Kids only see these videos, in the Videos page on their screen. Ads: videos play inside
        the app, and YouTube may show ads on monetised videos — your YouTube Premium doesn&apos;t apply here. Videos &quot;made for kids&quot; never get
        personalised ads.
      </Hint>
      <View style={{ marginTop: 12, flexDirection: "row", gap: 8 }}>
        <Input style={{ flex: 1 }} value={link} placeholder="https://youtu.be/…" autoCapitalize="none" autoCorrect={false} keyboardType="url" onChangeText={(t) => { setLink(t); setError(""); }} onSubmitEditing={() => void add()} />
        <Btn bg={tw.green500} label={busy ? "…" : "+ Add"} onPress={() => void add()} />
      </View>
      {busy && <ActivityIndicator style={{ marginTop: 8 }} />}
      {!!error && (
        <T w={600} style={{ marginTop: 8, color: tw.red600 }}>
          {error}
        </T>
      )}
      <View style={{ marginTop: 16, gap: 8 }}>
        {data.videos.length === 0 && <T style={{ color: th.soft }}>No videos yet.</T>}
        {data.videos.map((v) => (
          <View key={v.id} style={{ flexDirection: "row", alignItems: "center", gap: 8, borderRadius: 16, padding: 8, backgroundColor: th.bg, borderWidth: 2, borderColor: th.line }}>
            <Image source={{ uri: youtubeThumb(v.youtubeId) }} style={{ width: 96, height: 54, borderRadius: 8, backgroundColor: tw.purple300 }} />
            <Input style={{ flex: 1 }} value={v.title} maxLength={100} onChangeText={(title) => update(v.id, { title })} />
            <Btn bg={tw.red400} label="Remove" style={{ paddingHorizontal: 12 }} onPress={() => void remove(v)} />
          </View>
        ))}
      </View>
    </View>
  );
}

/** Number field that lets the parent type freely (including "-") and reports clamped integers. */
function PointsInput({ value, min, max, onChange, width = 80 }: { value: number; min: number; max: number; onChange: (n: number) => void; width?: number }) {
  const [text, setText] = useState(String(value));
  // Follow outside changes (e.g. a co-parent's edit or a reset) without fighting the parent's typing.
  const [shown, setShown] = useState(value);
  if (shown !== value) {
    setShown(value);
    if (Number(text) !== value) setText(String(value));
  }
  return (
    <Input
      style={{ width }}
      value={text}
      keyboardType={min < 0 ? "numbers-and-punctuation" : "number-pad"}
      onChangeText={(t) => {
        const clean = t.replace(min < 0 ? /[^\d-]/g : /\D/g, "");
        setText(clean);
        const n = Math.trunc(Number(clean));
        if (clean !== "" && clean !== "-" && Number.isFinite(n)) onChange(Math.max(min, Math.min(max, n)));
      }}
      onBlur={() => setText(String(value))}
    />
  );
}

/* ---------------- Milestones ---------------- */

function MilestonesTab({ data }: { data: AppData }) {
  const th = useTheme();
  const update = (id: string, patch: Partial<Milestone>) => patchFamily({ milestones: latest().milestones.map((m) => (m.id === id ? { ...m, ...patch } : m)) });
  const sorted = [...data.milestones].sort((a, b) => a.points - b.points);

  return (
    <View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <H2>Gifts</H2>
        <Btn
          bg={tw.green500}
          label="+ Add"
          onPress={() => patchFamily({ milestones: [...latest().milestones, { id: uid(), points: (sorted.at(-1)?.points ?? 0) + 100, title: "New treasure", badge: "💎", gift: "" }] })}
        />
      </View>
      <Hint>Badge (virtual) · title · stars needed · real gift (optional)</Hint>
      <View style={{ marginTop: 16, gap: 8 }}>
        {sorted.map((m) => (
          <View key={m.id} style={{ gap: 8, borderRadius: 16, padding: 8, backgroundColor: th.bg }}>
            <View style={{ flexDirection: "row", gap: 8 }}>
              <PicturePicker value={m.badge} choices={BADGE_PICTURES} onChange={(badge) => update(m.id, { badge })} />
              <Input style={{ flex: 1 }} placeholder="Title" maxLength={60} value={noEmoji(m.title)} onChangeText={(title) => update(m.id, { title })} />
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                <PointsInput width={72} value={m.points} min={1} max={100_000} onChange={(points) => update(m.id, { points })} />
                <Art name="star" size={22} />
              </View>
              <View style={{ flex: 1 }} />
              <Btn bg={tw.red400} label="Delete" style={{ paddingHorizontal: 12 }} onPress={async () => {
                if (await confirm(`Delete "${m.title}"?`, "Children who reached it lose this badge and gift from their list."))
                  void patchFamily({ milestones: latest().milestones.filter((x) => x.id !== m.id) });
              }} />
            </View>
            <Input placeholder="Real gift…" maxLength={100} value={noEmoji(m.gift)} onChangeText={(gift) => update(m.id, { gift })} />
          </View>
        ))}
      </View>
    </View>
  );
}

/* ---------------- Log ---------------- */

function ActivitySelect({ data, value, onChange }: { data: AppData; value: string; onChange: (id: string) => void }) {
  const th = useTheme();
  const [open, setOpen] = useState(false);
  const insets = useSafeAreaInsets();
  const current = data.activities.find((a) => a.id === value);
  const groups = [
    ["Parents only", data.activities.filter((a) => a.parentOnly)],
    ["Good", data.activities.filter((a) => !a.parentOnly && a.kind === "good")],
    ["Oops", data.activities.filter((a) => !a.parentOnly && a.kind === "bad")],
  ] as const;
  const label = (a: Activity) => `${plain(a.name)} (${a.points > 0 ? "+" : ""}${a.points})`;
  return (
    <>
      <Pressable onPress={() => setOpen(true)} style={{ flex: 1, flexDirection: "row", alignItems: "center", borderRadius: 12, borderWidth: 2, borderColor: th.line, backgroundColor: th.card, paddingHorizontal: 12, paddingVertical: 8 }}>
        {current && <Art emoji={current.emoji} size={28} />}
        <T numberOfLines={1} style={{ flex: 1, marginLeft: current ? 6 : 0 }}>
          {current ? label(current) : "Pick an activity"}
        </T>
        <T style={{ color: th.soft }}>▾</T>
      </Pressable>
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)} statusBarTranslucent navigationBarTranslucent>
        <Pressable onPress={() => setOpen(false)} style={{ flex: 1, backgroundColor: "rgba(59,7,100,0.5)", justifyContent: "flex-end" }}>
          <Pressable onPress={() => {}} style={{ maxHeight: "70%", borderTopLeftRadius: 32, borderTopRightRadius: 32, backgroundColor: th.card, paddingBottom: insets.bottom + 8 }}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16 }}>
              {groups.map(([g, list]) =>
                list.length ? (
                  <View key={g} style={{ marginBottom: 12 }}>
                    <T w={700} style={{ color: th.ink, marginBottom: 4 }}>
                      {g}
                    </T>
                    {list.map((a) => (
                      <Pressable
                        key={a.id}
                        onPress={() => {
                          onChange(a.id);
                          setOpen(false);
                        }}
                        style={{ flexDirection: "row", alignItems: "center", gap: 8, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: a.id === value ? th.bg : "transparent" }}
                      >
                        <Art emoji={a.emoji} size={30} />
                        <T style={{ fontSize: fs.lg, flexShrink: 1 }}>{label(a)}</T>
                      </Pressable>
                    ))}
                  </View>
                ) : null,
              )}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

function LogTab({ data }: { data: AppData }) {
  const th = useTheme();
  const [kidId, setKidId] = useState(data.kids[0]?.id ?? "");
  const [activityId, setActivityId] = useState(data.activities[0]?.id ?? "");
  const [bonusMsg, setBonusMsg] = useState("");
  const kid = data.kids.find((k) => k.id === kidId);
  if (!kid) return <T>Add a child first.</T>;

  const entries = data.entries.filter((e) => e.kidId === kid.id).sort((a, b) => b.at - a.at);
  const byDay = Object.entries(
    entries.reduce<Record<string, Entry[]>>((acc, e) => {
      const day = isToday(e.at) ? "Today" : new Date(e.at).toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" });
      (acc[day] ??= []).push(e);
      return acc;
    }, {}),
  );
  const gifts = data.milestones.filter((m) => kid.unlocked[m.id] && m.gift).sort((a, b) => a.points - b.points);

  return (
    <View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {data.kids.map((k) => (
          <Btn3D
            key={k.id}
            bg={k.color}
            onPress={() => {
              setKidId(k.id);
              setBonusMsg("");
            }}
            style={[{ paddingHorizontal: 16, paddingVertical: 8 }, k.id === kidId ? { borderWidth: 4, borderColor: th.main } : { opacity: 0.7 }]}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <Art emoji={k.avatar} size={28} />
              <BtnText>{plain(k.name)}</BtnText>
            </View>
          </Btn3D>
        ))}
      </View>

      <H3>Give a Bonus</H3>
      <View style={{ marginTop: 8, flexDirection: "row", gap: 8 }}>
        {[5, 10, 20, 50].map((n) => (
          <Btn3D
            key={n}
            bg={tw.orange500}
            onPress={async () => {
              if (await giveBonus(kid.id, n)) setBonusMsg(`+${n} bonus stars for ${kid.name}!`);
            }}
            style={{ flex: 1, paddingHorizontal: 4, paddingVertical: 8, backgroundImage: "linear-gradient(to bottom right, #facc15, #f97316)" }}
          >
            <Stars size={fs.lg} color={tw.white}>+{n}</Stars>
          </Btn3D>
        ))}
      </View>
      {!!bonusMsg && (
        <T w={600} style={{ marginTop: 8, color: tw.green700 }}>
          {bonusMsg}
        </T>
      )}

      <H3>Add an entry (no time limits)</H3>
      <View style={{ marginTop: 8, flexDirection: "row", gap: 8 }}>
        <ActivitySelect data={data} value={activityId} onChange={setActivityId} />
        <Btn bg={tw.purple600} label="Add" onPress={() => void logActivity(kid.id, activityId, true)} />
      </View>

      <H3>Gifts to hand over</H3>
      {gifts.length === 0 && <T style={{ color: th.soft }}>No real gifts unlocked yet.</T>}
      <View style={{ marginTop: 8, gap: 8 }}>
        {gifts.map((m) => {
          const given = kid.giftsGiven[m.id];
          return (
            <View key={m.id} style={{ flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 16, padding: 8, backgroundColor: th.bg }}>
              <Art emoji={m.badge} size={40} />
              <T style={{ flex: 1 }}>
                <T w={700}>{plain(m.gift)}</T> <T style={{ fontSize: fs.sm, color: th.soft }}>({m.points} stars)</T>
              </T>
              <Btn bg={given ? tw.green500 : tw.pink500} label={given ? "Given" : "Mark given"} onPress={() => void setGiftGiven(kid.id, m.id, !given)} />
            </View>
          );
        })}
      </View>

      <H3>History ({entries.length})</H3>
      <T style={{ fontSize: fs.sm, color: th.soft }}>Tapped something by accident? Remove it here. Stars update instantly.</T>
      <View style={{ marginTop: 8, gap: 12 }}>
        {byDay.map(([day, list]) => (
          <View key={day}>
            <T w={700} style={{ paddingVertical: 4, fontSize: fs.sm, color: th.ink }}>
              {day} · {list.reduce((s, e) => s + e.points, 0)} stars
            </T>
            <View style={{ gap: 4 }}>
              {list.map((e) => (
                <View key={e.id} style={{ flexDirection: "row", alignItems: "center", gap: 8, borderRadius: 12, backgroundColor: th.bg, paddingHorizontal: 12, paddingVertical: 6 }}>
                  <Art emoji={e.emoji} size={30} />
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <T w={600} style={{ lineHeight: 20 }}>
                      {e.name} {e.byParent && <T style={{ fontSize: fs.xs, color: th.soft }}>(parent)</T>}
                    </T>
                    <T style={{ fontSize: fs.xs, color: th.soft }}>{new Date(e.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</T>
                  </View>
                  <T w={700} style={{ width: 36, textAlign: "right", color: e.points > 0 ? tw.green600 : tw.red600 }}>
                    {e.points > 0 ? `+${e.points}` : e.points}
                  </T>
                  <Btn
                    bg={tw.red500}
                    label="Remove"
                    style={{ paddingHorizontal: 12, paddingVertical: 4 }}
                    textStyle={{ fontSize: fs.sm }}
                    onPress={async () => {
                      if (await confirm(`Remove "${e.name}" (${e.points > 0 ? "+" : ""}${e.points}) from ${kid.name}?`)) void removeEntry(e.id);
                    }}
                  />
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

/* ---------------- Family ---------------- */

function FamilyTab({ data }: { data: AppData }) {
  const th = useTheme();
  const [phone, setPhone] = useState("");
  const [remote, setRemote] = useState<FamilySnapshot | null>(null);
  const [myName, setMyName] = useState("");
  const [me, setMe] = useState<MeResponse | null>(null);
  const [msg, setMsg] = useState("");
  const sync = useSync();

  useEffect(() => {
    void fetchRemote().then((r) => {
      if (r) {
        setRemote(r);
        setMyName(r.me.name);
      }
    });
    getMe().then(setMe, () => {});
  }, []);

  const members = remote?.members ?? [];
  const invites = remote?.invites ?? [];
  const mine = remote?.me;

  return (
    <View style={{ gap: 24 }}>
      <View>
        <H2>Save online</H2>
        <T style={{ fontSize: fs.sm, color: th.ink }}>
          Everything is kept on this phone first, so the app works with no internet. Saving online keeps each child&apos;s total stars, treasures and your settings safe. The daily log stays only on this phone.
        </T>
        <T style={{ marginTop: 6, fontSize: fs.sm, color: th.soft }}>{sync.at ? `Last saved online: ${new Date(sync.at).toLocaleString()}` : "Not saved online yet."}</T>
        <View style={{ marginTop: 8, flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          <Btn bg={tw.green500} label={sync.busy ? "Saving…" : "Sync data to the server"} disabled={sync.busy} onPress={() => void syncNow(false, { pin: parentPinOf() })} />
          <Btn
            bg={tw.orange500}
            label="Use this phone's numbers"
            disabled={sync.busy}
            onPress={async () => {
              if (await confirm("Replace the online copy with this phone?", "The online totals, treasures and settings are overwritten by what is on this phone.")) void syncNow(false, { reset: true, pin: parentPinOf() });
            }}
          />
        </View>
        {!!sync.error && (
          <T w={600} style={{ marginTop: 8, color: tw.red600 }}>
            {sync.error}
          </T>
        )}
      </View>

      <View>
        <H2>Family</H2>
        <T w={600} style={{ marginTop: 8 }}>
          Family name
        </T>
        <Input maxLength={60} value={data.family.name} onChangeText={(name) => patchFamily({ name })} />
        <T w={600} style={{ marginTop: 12 }}>
          Your name
        </T>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <Input style={{ flex: 1 }} maxLength={40} value={myName} onChangeText={setMyName} />
          <Btn bg={tw.green500} label="Save" disabled={!remote || !myName.trim() || myName.trim() === mine?.name} onPress={() => void updateMyName(myName.trim())} />
        </View>
      </View>

      <View>
        <H2>Parents</H2>
        <T style={{ fontSize: fs.sm, color: th.ink }}>Everyone here sees the same kids and stars, and shares the parent PIN.</T>
        <View style={{ marginTop: 8, gap: 8 }}>
          {members.map((m) => (
            <View key={m.id} style={{ flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 16, backgroundColor: th.bg, padding: 8 }}>
              <Art name="people" size={34} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <T>
                  <T w={700}>{m.name || "Parent"}</T> {m.id === mine?.id && <T style={{ fontSize: fs.sm, color: th.soft }}>(you)</T>}
                </T>
                <T style={{ fontSize: fs.sm, color: th.soft }}>+91 {m.phone}</T>
              </View>
              {m.id !== mine?.id && (
                <Btn
                  bg={tw.red400}
                  label="Delete"
                  style={{ paddingHorizontal: 12 }}
                  onPress={async () => {
                    if (await confirm(`Remove ${m.name || m.phone} from this family?`)) setRemote((await removeMember(m.id)) ?? remote);
                  }}
                />
              )}
            </View>
          ))}
          {invites.map((i) => (
            <View key={i.id} style={{ flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 16, borderWidth: 2, borderStyle: "dashed", borderColor: th.line, padding: 8 }}>
              <Art emoji="✉️" size={34} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <T w={700}>+91 {i.phone}</T>
                <T style={{ fontSize: fs.sm, color: th.soft }}>Invited · joins when they verify this number</T>
              </View>
              <Btn bg={tw.slate400} label="Cancel" style={{ paddingHorizontal: 12 }} onPress={async () => setRemote((await revokeInvite(i.id)) ?? remote)} />
            </View>
          ))}
        </View>
        <View style={{ marginTop: 12, flexDirection: "row", alignItems: "center", gap: 8 }}>
          <View style={{ borderRadius: 12, backgroundColor: th.bg, paddingHorizontal: 12, paddingVertical: 8 }}>
            <T w={700} style={{ color: th.ink }}>
              +91
            </T>
          </View>
          <Input style={{ flex: 1 }} keyboardType="number-pad" placeholder="Co-parent's WhatsApp" maxLength={11} value={phone} onChangeText={(t) => setPhone(t.replace(/[^\d ]/g, ""))} />
          <Btn
            bg={tw.green500}
            label="Invite"
            disabled={phone.replace(/\D/g, "").length !== 10}
            onPress={async () => {
              const r = await inviteParent(phone);
              if (r) {
                setRemote(r);
                setMsg(`Invited +91 ${phone}. Ask them to verify that WhatsApp number in Parent Zone, More, Family.`);
                setPhone("");
              }
            }}
          />
        </View>
        {!!msg && (
          <T w={600} style={{ marginTop: 8, color: tw.green700 }}>
            {msg}
          </T>
        )}
      </View>

      {!!me?.pendingInvites.length && (
        <View>
          <H2>Invites for you</H2>
          <View style={{ marginTop: 8, gap: 8 }}>
            {me.pendingInvites.map((i) => (
              <View key={i.id} style={{ flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 16, backgroundColor: th.bg, padding: 8 }}>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <T w={700}>{i.familyName}</T>
                  {!!i.invitedBy && <T style={{ fontSize: fs.sm, color: th.soft }}>from {i.invitedBy}</T>}
                </View>
                <Btn
                  bg={tw.green500}
                  label="Join"
                  onPress={async () => {
                    if (!(await confirm(`Join ${i.familyName}?`, "You'll leave your current family.", false))) return;
                    if (await acceptInvite(i.id)) setMe({ ...me, pendingInvites: me.pendingInvites.filter((x) => x.id !== i.id) });
                  }}
                />
              </View>
            ))}
          </View>
        </View>
      )}

      <View>
        <H2>Account</H2>
        <T style={{ fontSize: fs.sm, color: th.ink }}>Verified as +91 {mine?.phone ?? "…"}. After 30 days away you&apos;ll be asked to verify again. Logging out keeps everything on this phone and the saved copy online.</T>
        <View style={{ marginTop: 8, flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          <Btn bg={tw.slate500} label="Log out" onPress={() => void logout()} />
          <Btn
            bg={tw.red600}
            label="Delete my account"
            onPress={async () => {
              const alone = members.length <= 1;
              const ok = await confirm(
                alone ? "Delete your account and ALL family data?" : "Delete your account?",
                alone ? "The online copy is erased. This phone keeps its own data. This can't be undone." : "You'll leave this family; your co-parents keep the kids and their stars. This can't be undone.",
              );
              if (ok) void deleteAccount();
            }}
          />
        </View>
        <View style={{ marginTop: 12, alignItems: "flex-start" }}>
          <LegalLinks />
        </View>
      </View>
    </View>
  );
}

/* ---------------- Settings ---------------- */

function SettingsTab({ data }: { data: AppData }) {
  const demo = useDemo();
  const th = useTheme();
  const s = data.settings;
  const set = (patch: Partial<Omit<typeof s, "hasParentPin">>) => patchFamily({ settings: patch });
  const [msg, setMsg] = useState("");
  const [changingPin, setChangingPin] = useState(false);

  const download = async () => {
    try {
      const json = await makeBackup();
      const file = new File(Paths.cache, `star-jar-backup-${new Date().toISOString().slice(0, 10)}.json`);
      file.create({ overwrite: true });
      file.write(json);
      if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(file.uri, { mimeType: "application/json", dialogTitle: "Save Star Jar backup", UTI: "public.json" });
    } catch (err) {
      setMsg(`${(err as Error).message}`);
    }
  };

  const restore = async () => {
    try {
      const picked = await DocumentPicker.getDocumentAsync({ type: ["application/json", "text/plain", "*/*"], copyToCacheDirectory: true });
      if (picked.canceled) return;
      if (!(await confirm("Replace ALL current data with this backup?", useStore.getState().signedIn ? "What is on this phone now will be lost, and the online copy is replaced too, for co-parents as well." : "What is on this phone now will be lost."))) return;
      setMsg("Restoring…");
      await restoreBackup(await new File(picked.assets[0].uri).text(), parentPinOf());
      setMsg("Backup restored!");
    } catch (err) {
      setMsg(`${(err as Error).message}`);
    }
  };

  return (
    <View style={{ gap: 24 }}>
      <View>
        <H2>Sound</H2>
        <View style={{ marginTop: 8, gap: 8 }}>
          <Checkbox size={24} checked={s.sound} onChange={(sound) => set({ sound })} label={<T style={{ fontSize: fs.lg }}>Sound effects</T>} />
        </View>
      </View>

      <View>
        <H2>Tap limits (for kids)</H2>
        <View style={{ marginTop: 8, gap: 12 }}>
          {(
            [
              ["maxPerDay", "Max per activity / day", 1, 50],
              ["sameGapMin", "Minutes between same activity", 0, 1440],
              ["anyGapMin", "Minutes between any activity", 0, 1440],
            ] as const
          ).map(([key, label, min, max]) => (
            <View key={key}>
              <T w={600}>{label}</T>
              <PointsInput width={120} value={s[key]} min={min} max={max} onChange={(n) => set({ [key]: n })} />
            </View>
          ))}
        </View>
      </View>

      <View>
        <H2>Parent PIN</H2>
        {changingPin ? (
          <View style={{ marginTop: 8, alignItems: "center", gap: 8 }}>
            <PinPad
              hint="Pick a new 4-digit PIN"
              onSubmit={async (pin) => {
                const ok = await changeParentPin(pin);
                if (ok) {
                  setChangingPin(false);
                  setMsg(demo ? "Parent PIN changed." : "Parent PIN changed for everyone in the family.");
                }
                return ok;
              }}
            />
            <Btn bg={tw.slate400} label="Cancel" onPress={() => setChangingPin(false)} />
          </View>
        ) : (
          <Btn bg={tw.purple600} label="Change parent PIN" style={{ marginTop: 8, alignSelf: "flex-start" }} onPress={() => setChangingPin(true)} />
        )}
      </View>

      <View>
        <H2>Backup</H2>
        <T style={{ fontSize: fs.sm, color: th.ink }}>
          {demo ? "Your family's data is kept only on this phone, and is lost if you remove the app. Download a backup to keep a copy." : "Your family is on this phone, and each child's totals and your settings are also saved online. The daily history is only on this phone, so a backup keeps a full copy. Moving from the old Star Jar website? Download a backup there, then restore it here."}
        </T>
        <View style={{ marginTop: 8, flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          <Btn bg={tw.blue500} label="Download backup" onPress={() => void download()} />
          <Btn bg={tw.orange500} label="Restore backup" onPress={() => void restore()} />
        </View>
        {!!msg && (
          <T w={600} style={{ marginTop: 8 }}>
            {msg}
          </T>
        )}
      </View>

      <View>
        <H2 color={tw.red600}>Danger zone</H2>
        <View style={{ marginTop: 8, flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          <Btn
            bg={tw.red400}
            label="Reset all stars"
            onPress={async () => {
              if (await confirm("Clear ALL stars & badges for every child?")) void resetFamily("stars");
            }}
          />
          <Btn
            bg={tw.red600}
            label="Factory reset"
            onPress={async () => {
              if (await confirm("Erase EVERYTHING (kids, activities, settings)?")) void resetFamily("everything");
            }}
          />
        </View>
      </View>
    </View>
  );
}
