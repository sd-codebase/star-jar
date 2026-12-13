import { useRouter } from "expo-router";
import { useCallback } from "react";
import LearnGames from "@/components/LearnGames";
import { useData, useStore } from "@/lib/store";

export default function LearnScreen() {
  const router = useRouter();
  const data = useData();
  const activeKidId = useStore((s) => s.activeKidId);
  const exit = useCallback(() => router.back(), [router]);
  return <LearnGames kid={data?.kids.find((k) => k.id === activeKidId)} family={data?.kids} onExit={exit} />;
}
