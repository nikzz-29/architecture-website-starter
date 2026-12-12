import { createSelection } from "../../lib/selection";

export const residences = [
  {
    id: "house-08",
    position: "50% 50%",
    name: "Timber canopy",
    detail: "Deep porch",
    caption:
      "A timber frame stretches across the porch and turns up towards the roof.",
    alt: "A wide shaded porch beside a pale masonry wing.",
  },
  {
    id: "house-07",
    position: "50% 14%",
    name: "Brick corner",
    detail: "Projecting bay",
    caption:
      "The bay reflects the trees. Image marked “Brickland Architecture”.",
    alt: "Red brick walls with a projecting window above a terrace.",
  },
  {
    id: "house-02",
    position: "50% 40%",
    name: "Stone spine",
    detail: "Recessed doorway",
    caption:
      "A narrow column of stone rises past the roof, just to the left of the door.",
    alt: "A tall stone pier set against charcoal walls and a clipped lawn.",
  },
  {
    id: "house-03",
    position: "50% 50%",
    name: "Evening light",
    detail: "Glazed balcony",
    caption: "A strip of light traces the upper roof above a glass balcony.",
    alt: "A house at dusk with stacked horizontal overhangs and warm lights.",
  },
] as const;
export const { initialSelection, select } =
  createSelection<(typeof residences)[number]>(residences);
