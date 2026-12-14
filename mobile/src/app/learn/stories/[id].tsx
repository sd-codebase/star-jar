import { Redirect, useLocalSearchParams, useRouter } from "expo-router";
import { useLibrary } from "@/learn/story/library";
import StoryReader from "@/learn/story/StoryReader";
import { Screen } from "@/learn/ui";

export default function StoryPage() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const stories = useLibrary((s) => s.stories);
  const i = stories.findIndex((s) => s.id === id);
  if (i < 0) return <Redirect href="/learn/stories" />;
  const story = stories[i];
  return (
    <Screen title={story.title} paper="cards" onBack={() => router.back()}>
      <StoryReader key={story.id} story={story} onShelf={() => router.back()} onNext={() => router.replace(`/learn/stories/${stories[(i + 1) % stories.length].id}`)} />
    </Screen>
  );
}
