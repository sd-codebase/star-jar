/** Shapes with their corner points, in a 100 x 100 box. A circle has no corners and no straight sides. */
export const SIDED: { name: string; points: [number, number][]; from: number }[] = [
  { name: "triangle", from: 1, points: [[50, 10], [92, 86], [8, 86]] },
  { name: "square", from: 1, points: [[16, 16], [84, 16], [84, 84], [16, 84]] },
  { name: "rectangle", from: 1, points: [[6, 28], [94, 28], [94, 72], [6, 72]] },
  { name: "pentagon", from: 4, points: [[50, 8], [92, 40], [76, 90], [24, 90], [8, 40]] },
  { name: "hexagon", from: 4, points: [[28, 10], [72, 10], [94, 50], [72, 90], [28, 90], [6, 50]] },
  { name: "diamond", from: 4, points: [[50, 6], [90, 50], [50, 94], [10, 50]] },
  { name: "octagon", from: 8, points: [[34, 6], [66, 6], [94, 34], [94, 66], [66, 94], [34, 94], [6, 66], [6, 34]] },
  { name: "arrow", from: 8, points: [[6, 36], [56, 36], [56, 14], [94, 50], [56, 86], [56, 64], [6, 64]] },
  { name: "L shape", from: 8, points: [[16, 8], [44, 8], [44, 64], [86, 64], [86, 92], [16, 92]] },
];
