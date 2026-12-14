import { View } from "react-native";
import { SvgXml } from "react-native-svg";
import { Pic, PICS } from "../ui";
import { useLibrary, type Story } from "./library";
import Scene from "./Scene";

const PLACE: Record<string, [string, string]> = {
  sky: ["#d8f0ff", "#b9e59a"],
  grass: ["#dcf3ff", "#8fd566"],
  sea: ["#dcf1ff", "#4aa9de"],
  night: ["#2f2c6e", "#2f4a3a"],
  home: ["#ffefd0", "#cf9f60"],
  snow: ["#e8f1fa", "#ffffff"],
  farm: ["#e8f6e8", "#b6da62"],
  woods: ["#e2f5ff", "#7cc468"],
};

/** A picture by id: from the app, or one sent with newer stories. */
export function StoryPic({ id, size }: { id: string; size: number }) {
  const sent = useLibrary((s) => s.pics?.[id]);
  return !PICS[id] && sent ? <SvgXml xml={sent} width={size} height={size} /> : <Pic id={id} size={size} />;
}

/** The picture of one part: the drawing, else its little figures on the ground. */
export function PartPicture({ part, width, live }: { part: Story["parts"][number]; width: number; live: boolean }) {
  if (part.art) return <Scene picture={part.art} width={width} live={live} />;
  const [sky, ground] = PLACE[part.place] ?? PLACE.sky;
  const size = width * 0.2;
  return (
    <View style={{ width, height: width / 2, backgroundColor: sky, overflow: "hidden" }}>
      <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "32%", backgroundColor: ground }} />
      {part.actors.map((a, i) => (
        <View key={i} style={{ position: "absolute", left: (a.x / 100) * width - (size * (a.size ?? 1)) / 2, top: (a.y / 100) * (width / 2) - (size * (a.size ?? 1)) / 2 }}>
          <StoryPic id={a.pic} size={size * (a.size ?? 1)} />
        </View>
      ))}
    </View>
  );
}
