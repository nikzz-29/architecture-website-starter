import { createSelection } from "../../lib/selection";

export const residences = [
  {
    id: "house-08",
    aspect: 1199 / 901,
    direction: "screen",
    studies: [
      { id: "Screen", position: "43% 27%", camera: 10 },
      { id: "Porch", position: "20% 64%", camera: 90 },
    ],
    position: "50% 50%",
  },
  {
    id: "house-07",
    aspect: 736 / 865,
    direction: "depth",
    studies: [
      { id: "Bay", position: "89% 36%", camera: 24 },
      { id: "Entry", position: "23% 68%", camera: 82 },
    ],
    position: "50% 14%",
  },
  {
    id: "house-02",
    aspect: 825 / 1024,
    direction: "vertical",
    studies: [
      { id: "Pier", position: "30% 44%", camera: 38 },
      { id: "Garden", position: "18% 83%", camera: 100 },
    ],
    position: "50% 40%",
  },
  {
    id: "house-03",
    aspect: 1152 / 1160,
    direction: "horizontal",
    studies: [
      { id: "Eaves", position: "68% 20%", camera: 4 },
      { id: "Balcony", position: "36% 51%", camera: 50 },
    ],
    position: "50% 50%",
  },
] as const;
export const { initialSelection, select } =
  createSelection<(typeof residences)[number]>(residences);
