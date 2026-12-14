import type { ComponentType } from "react";
import type { GameDef, GroupId, PlayProps } from "@learn/games/types";
import * as boards from "./games/boards";
import * as choices from "./games/choices";
import META from "./generated/games.json";
import ShadowMatch from "./games/ShadowMatch";
import TraceLetter from "./games/TraceLetter";
import { PLAYS as packA } from "./games/pack-a";
import { PLAYS as packB } from "./games/pack-b";
import { PLAYS as packE } from "./games/pack-e";
import { PLAYS as packC } from "./games/pack-c";
import { PLAYS as packD } from "./games/pack-d";

export type Activity = { id: string; title: string; instruction: string; group: GroupId; order: number };
export const ACTIVITIES = META as Activity[];
export const activity = (id: string) => ACTIVITIES.find((a) => a.id === id);

/* eslint-disable @typescript-eslint/no-require-imports */
// Activities that are only set-up on a shared board: the web file itself (metro.config.js swaps the
// board). require() keeps TypeScript out of the web files.
const shared = (game: { game: GameDef }) => game.game.Play;

/** The activities converted so far. */
export const PLAYS: Record<string, ComponentType<PlayProps>> = {
  ...packA,
  ...packB,
  ...packE,
  ...packC,
  ...packD,
  "shadow-match": ShadowMatch,
  "trace-letter": TraceLetter,
  "abc-order": boards.AbcOrder,
  "days-months": boards.DaysMonths,
  "first-next-last": boards.FirstNextLast,
  "planet-line": boards.PlanetLine,
  "story-order": boards.StoryOrder,
  "find-twins": boards.FindTwins,
  "five-senses": boards.FiveSenses,
  "my-family": boards.MyFamily,
  "number-cards": boards.NumberCards,
  "sight-words": choices.SightWords,
  "who-said": choices.WhoSaid,
  "feelings": choices.Feelings,
  "who-says": choices.WhoSays,
  "pick-small": choices.PickSmall,
  "first-sound": choices.FirstSound,
  "opposites": choices.Opposites,
  "good-choice": choices.GoodChoice,
  "blend-start": choices.BlendStart,
  "vowel-gap": choices.VowelGap,
  "number-names": choices.NumberNames,
  "odd-one": choices.OddOne,
  "rhyme-time": choices.RhymeTime,
  "count-tap": choices.CountTap,
  "animal-homes": shared(require("@learn/games/animal-homes/index")),
  "colour-hunt": shared(require("@learn/games/colour-hunt/index")),
  "day-night": shared(require("@learn/games/day-night/index")),
  "four-seasons": shared(require("@learn/games/four-seasons/index")),
  "fruit-veg": shared(require("@learn/games/fruit-veg/index")),
  "go-together": shared(require("@learn/games/go-together/index")),
  "job-match": shared(require("@learn/games/job-match/index")),
  "land-sea-air": shared(require("@learn/games/land-sea-air/index")),
  "letter-number": shared(require("@learn/games/letter-number/index")),
  "other-half": shared(require("@learn/games/other-half/index")),
  "pack-bag": shared(require("@learn/games/pack-bag/index")),
  "science-sort": shared(require("@learn/games/science-sort/index")),
  "shape-hunt": shared(require("@learn/games/shape-hunt/index")),
  "sort-it": shared(require("@learn/games/sort-it/index")),
  "tidy-up": shared(require("@learn/games/tidy-up/index")),
  "weather-watch": shared(require("@learn/games/weather-watch/index")),
  "whose-coat": shared(require("@learn/games/whose-coat/index")),
};
