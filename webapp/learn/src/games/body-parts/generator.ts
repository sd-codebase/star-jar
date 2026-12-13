import { makeRng } from "../../shared/random";
import { BODY_PICTURES, type BodyPart, type BodyPicture } from "./pictures";

export type BodyPuzzle = { picture: BodyPicture; parts: BodyPart[]; labels: string[] };

const PARTS_BY_LEVEL = [3, 3, 4, 4, 5, 5, 6, 6, 7, 7];

export function partCount(difficulty: number): number {
  return PARTS_BY_LEVEL[Math.max(1, Math.min(10, difficulty)) - 1];
}

export function generate(seed: number, difficulty: number, pictures: BodyPicture[] = BODY_PICTURES): BodyPuzzle {
  const rng = makeRng(seed);
  const n = partCount(difficulty);
  const ok = pictures.filter((p) => p.parts.length >= n);
  const picture = rng.pick(ok.length ? ok : pictures);
  const parts = rng.sample(picture.parts, n);
  return { picture, parts, labels: rng.shuffle(parts.map((p) => p.word)) };
}
