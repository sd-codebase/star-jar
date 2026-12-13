import type { GameDef } from "../types";
import { makePickPlay } from "../../shared/pickGame";
import { WEATHER } from "../../data/world";

/** Weather, Placemats p32, Posters p16, Science p27-p29 (dress for the weather). */
export const game: GameDef = {
  id: "weather-watch",
  title: "Weather Watch",
  instruction: "Look at the weather. Tap the things you need today.",
  group: "world",
  order: 22,
  icon: "rain-umbrella",
  Play: makePickPlay({
    scenes: WEATHER,
    ask: (s) => `It is ${s.label.toLowerCase()}!`,
    wrong: (t, s) => `We do not need a ${t} when it is ${s.label.toLowerCase()}.`,
    done: "Ready to go out!",
  }),
};
