import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView } from "react-native";
import { useActivities } from "@/learn/ages";
import { Cards } from "@/learn/screens";
import { Screen } from "@/learn/ui";
import { GROUPS } from "@learn/games/types";

export default function GroupScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const mine = useActivities();
  return (
    <Screen title={GROUPS.find((g) => g.id === id)?.title ?? ""} onBack={() => router.back()}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ alignSelf: "stretch" }} contentContainerStyle={{ paddingVertical: 12 }}>
        <Cards list={mine.filter((a) => a.group === id)} />
      </ScrollView>
    </Screen>
  );
}
