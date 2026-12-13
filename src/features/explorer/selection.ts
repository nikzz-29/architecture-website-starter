import { createSelection } from "../../lib/selection";

export const residences = [
  {
    id: "house-08",
    studies: [
      [
        "Screen",
        "43% 24%",
        "Vertical fins break up the band of wood between the upper windows.",
      ],
      [
        "Porch",
        "20% 65%",
        "The porch ceiling casts a deep shadow over the glazed doors.",
      ],
    ],
    position: "50% 50%",
    name: "Timber canopy",
    detail: "Deep porch",
    caption:
      "A timber frame stretches across the porch and turns up towards the roof.",
    alt: "A wide shaded porch beside a pale masonry wing.",
  },
  {
    id: "house-07",
    studies: [
      [
        "Bay",
        "92% 34%",
        "The deep surround catches sunlight along its inner edge.",
      ],
      [
        "Entry",
        "23% 68%",
        "A shaft of sunlight falls across the recessed timber door.",
      ],
    ],
    position: "50% 14%",
    name: "Brick corner",
    detail: "Projecting bay",
    caption:
      "The bay reflects the trees. Image marked “Brickland Architecture”.",
    alt: "Red brick walls with a projecting window above a terrace.",
  },
  {
    id: "house-02",
    studies: [
      [
        "Pier",
        "30% 37%",
        "Thin courses of stone catch the light beside a dark wall lamp.",
      ],
      [
        "Garden",
        "18% 83%",
        "Rounded shrubs repeat along the base of the straight wall.",
      ],
    ],
    position: "50% 40%",
    name: "Stone spine",
    detail: "Recessed doorway",
    caption:
      "A narrow column of stone rises past the roof, just to the left of the door.",
    alt: "A tall stone pier set against charcoal walls and a clipped lawn.",
  },
  {
    id: "house-03",
    studies: [
      [
        "Eaves",
        "85% 19%",
        "Warm light fills the narrow gap between two roof planes.",
      ],
      [
        "Balcony",
        "36% 48%",
        "The window frames remain visible through the glass railing.",
      ],
    ],
    position: "50% 50%",
    name: "Evening light",
    detail: "Glazed balcony",
    caption: "A strip of light traces the upper roof above a glass balcony.",
    alt: "A house at dusk with stacked horizontal overhangs and warm lights.",
  },
] as const;
export const { initialSelection, select } =
  createSelection<(typeof residences)[number]>(residences);
