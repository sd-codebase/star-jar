import { useEffect, useState } from "react";
import { Alert, TextInput, View } from "react-native";
import LegalLinks from "@/components/LegalLinks";
import { Btn, T } from "@/components/ui";
import { cancelOnline, sendOtp, switchOnline, verifyOtp, type Online } from "@/lib/store";
import { useTheme } from "@/lib/theme";
import { font, fs, tw } from "@/theme";

/** Parent Zone only: verify a WhatsApp number to save the family online and share it. */
export default function ConnectFamily() {
  const th = useTheme();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [resendIn, setResendIn] = useState(0);
  /** Both this phone and the number have children: the parent picks one. */
  const [choice, setChoice] = useState<Online | null>(null);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const attempt = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const send = () =>
    attempt(async () => {
      await sendOtp(phone);
      setSent(true);
      setOtp("");
      setResendIn(30);
    });

  const verify = () => attempt(async () => setChoice(await verifyOtp(phone, otp)));
  const keep = (which: "online" | "phone") => attempt(() => switchOnline(choice!, which));

  const input = {
    borderRadius: 12,
    borderWidth: 2,
    borderColor: th.line,
    backgroundColor: th.card,
    color: th.ink,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: fs.xl,
    fontFamily: font[400],
  } as const;

  if (choice)
    return (
      <View style={{ gap: 12 }}>
        <T w={700} style={{ fontSize: fs["2xl"] }}>
          Which family do you want to keep?
        </T>
        <T style={{ fontSize: fs.sm, color: th.ink }}>
          Saved on +91 {phone}: {choice.family.kids.map((k) => k.name).join(", ")}. On this phone: {choice.phoneKids} {choice.phoneKids === 1 ? "child" : "children"}. They can&apos;t be mixed.
        </T>
        <Btn bg={tw.green500} label="Keep the saved family" disabled={busy} onPress={() => void keep("online")} />
        <Btn
          bg={tw.orange500}
          label="Keep this phone's family"
          disabled={busy}
          onPress={() =>
            Alert.alert("Replace the saved family?", "Its children and stars are erased, for co-parents too. This can't be undone.", [
              { text: "Cancel", style: "cancel" },
              { text: "Replace", style: "destructive", onPress: () => void keep("phone") },
            ])
          }
        />
        <Btn
          bg={tw.slate400}
          label="Cancel"
          disabled={busy}
          onPress={() => {
            cancelOnline(choice);
            setChoice(null);
            setSent(false);
          }}
        />
        {!!error && (
          <T w={600} style={{ color: tw.red600 }}>
            {error}
          </T>
        )}
      </View>
    );

  return (
    <View style={{ gap: 12 }}>
      <T w={700} style={{ fontSize: fs["2xl"] }}>
        Save your family online
      </T>
      <T style={{ fontSize: fs.sm, color: th.ink }}>
        Optional. Verify your WhatsApp number to keep your kids and stars safe, get them back on a new phone and share them with a co-parent. Used Star Jar before? Verify the same number.
      </T>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <T w={700} style={{ fontSize: fs.xl }}>
          +91
        </T>
        <TextInput
          style={[input, { flex: 1 }]}
          keyboardType="number-pad"
          autoComplete="tel-national"
          placeholder="WhatsApp number"
          placeholderTextColor={th.soft}
          maxLength={10}
          editable={!sent}
          value={phone}
          onChangeText={(t) => setPhone(t.replace(/\D/g, ""))}
        />
      </View>
      {!sent ? (
        <Btn bg={tw.green500} label={busy ? "Sending…" : "Send code on WhatsApp"} disabled={busy || phone.length !== 10} onPress={() => void send()} />
      ) : (
        <>
          <TextInput
            style={[input, { textAlign: "center", letterSpacing: 6 }]}
            keyboardType="number-pad"
            autoComplete="one-time-code"
            textContentType="oneTimeCode"
            placeholder="Code"
            placeholderTextColor={th.soft}
            maxLength={6}
            value={otp}
            onChangeText={(t) => setOtp(t.replace(/\D/g, ""))}
          />
          <Btn bg={tw.green500} label={busy ? "Checking…" : "Verify"} disabled={busy || otp.length < 4} onPress={() => void verify()} />
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <T w={600} style={{ color: th.soft, textDecorationLine: "underline" }} onPress={() => setSent(false)}>
              Change number
            </T>
            <T
              w={600}
              onPress={busy || resendIn > 0 ? undefined : () => void send()}
              style={{ color: th.soft, textDecorationLine: resendIn > 0 ? "none" : "underline", opacity: resendIn > 0 ? 0.5 : 1 }}
            >
              {resendIn > 0 ? `Resend in ${resendIn}s` : "Resend code"}
            </T>
          </View>
        </>
      )}
      {!!error && (
        <T w={600} style={{ color: tw.red600 }}>
          {error}
        </T>
      )}
      <LegalLinks prefix="By continuing you agree to the" />
    </View>
  );
}
